(() => {
  'use strict';

  const pi = Math.PI, ln2 = Math.log(2), blue = '#3159ba', orange = '#a65225';
  const zero = () => 0;
  const sin = Math.sin, cos = Math.cos;
  const velocity = t => Math.exp(t) - 2;
  const graphs = {
    hole:{
      title:['Grafik dengan titik kosong','Graph with an open point'], control:['Geser x ke dekat lubang','Move x towards the hole'],
      note:['Nilai fungsi di dekat x = 3','Function values near x = 3'], x:[1,5], y:[3.4,8.6],
      lines:[x=>x+3], ticks:[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5']], hole:[3,6], start:18,
      move:[1,5], read:(x,n)=>x===3?'f(3)  —':`x = ${n(x)} · f(x) = ${n(x+3)}`
    },
    secant:{
      title:['Dua titik, satu garis sekan','Two points, one secant line'], control:['Ubah langkah h dari x = 4','Move the step h from x = 4'],
      note:['Gradien sekan menuju garis singgung','Secant slope approaching the tangent slope'], x:[1,7], y:[.8,2.95],
      lines:[Math.sqrt], ticks:[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6'],[7,'7']], fixed:4, start:79, move:[-2.5,2.5],
      read:(h,n,l)=>h===0?(l===0?'h = 0 · titik berimpit':'h = 0 · points coincide'):`h = ${n(h)} · m = ${n(1/(Math.sqrt(4+h)+2),4)}`
    },
    sine:{
      title:['Gelombang sinus','Sine wave'], control:['Geser titik sepanjang kurva','Move the point along the curve'],
      note:['Grafik y = 3 sin(2x)','Graph of y = 3 sin(2x)'], x:[0,pi], y:[-3.4,3.55],
      lines:[x=>3*sin(2*x)], ticks:[[0,'0'],[pi/6,'π/6'],[pi/4,'π/4'],[pi/2,'π/2'],[pi,'π']],
      fixed:pi/6, start:38, move:[0,pi],
      read:(x,n)=>`x ≈ ${n(x)} · y ≈ ${n(3*sin(2*x))}`
    },
    log:{
      title:['Grafik logaritma','Logarithm graph'], control:['Geser titik menuju batas domain','Move the point towards the edge of the domain'],
      note:['Grafik y = ln(4 − x), untuk x < 4','Graph of y = ln(4 − x), for x < 4'], x:[.5,4.25], y:[-2.65,1.6],
      lines:[x=>x>=3.99?NaN:Math.log(4-x)], ticks:[[1,'1'],[2,'2'],[3,'3'],[4,'4']],
      fixed:3, asymptote:4, start:53, move:[.5,3.92],
      read:(x,n)=>`x ≈ ${n(x)} · y ≈ ${n(Math.log(4-x))}`
    },
    cosArea:{
      title:['Daerah di atas dan di bawah sumbu','Regions above and below the axis'], control:['Geser batas kanan daerah yang diarsir','Move the right boundary of the shading'],
      note:['Grafik y = cos x dengan dua daerah yang berbeda tanda','Graph of y = cos x with regions of opposite signs'],
      x:[0,pi],y:[-1.22,1.23], lines:[cos], ticks:[[0,'0'],[pi/2,'π/2'],[pi,'π']],
      start:100, move:[0,pi], regions:[[0,pi/2,cos,zero,blue],[pi/2,pi,cos,zero,orange]],
      legend:[['Di atas sumbu','Above the axis'],['Di bawah sumbu','Below the axis']],
      read:(x,n,l)=>`${l===0?'Batas kanan':'Right boundary'} ≈ ${n(x)}`
    },
    velocity:{
      title:['Kecepatan terhadap waktu','Velocity against time'], control:['Geser waktu akhir untuk melihat perubahan tanda','Move the end time to see the sign change'],
      note:['Kecepatan v(t) = eᵗ − 2 berubah dari negatif ke positif','Velocity v(t) = eᵗ − 2 changes from negative to positive'],
      x:[0,2*ln2],y:[-1.24,2.3], lines:[velocity], ticks:[[0,'0'],[ln2,'ln 2'],[2*ln2,'ln 4']],
      start:100, move:[0,2*ln2],regions:[[0,ln2,velocity,zero,orange],[ln2,2*ln2,velocity,zero,blue]],
      axis:'t', vertical:'v', legend:[['Kecepatan positif','Positive velocity'],['Kecepatan negatif','Negative velocity']],
      read:(t,n)=>`t ≈ ${n(t)} s · v(t) ≈ ${n(velocity(t))} m/s`
    },
    between:{
      title:['Luas di antara dua kurva','Area between two curves'], control:['Geser batas kanan dan amati kurva yang berada di atas','Move the right boundary and watch which curve is on top'],
      note:['Grafik y = sin x dan y = cos x dengan dua daerah yang diarsir','Graphs of y = sin x and y = cos x with two shaded regions'],
      x:[0,pi/2],y:[-.12,1.14], lines:[sin,cos], ticks:[[0,'0'],[pi/4,'π/4'],[pi/2,'π/2']],
      start:100, move:[0,pi/2],regions:[[0,pi/4,sin,cos,orange],[pi/4,pi/2,sin,cos,blue]],
      legend:[['y = sin x','y = sin x'],['y = cos x','y = cos x']],
      read:(x,n,l)=>`${l===0?'Batas kanan':'Right boundary'} ≈ ${n(x)}`
    }
  };

  function makePlot(g,value,language,id) {
    const left=43, top=15, w=478, h=176;
    const X=x=>left+(x-g.x[0])*w/(g.x[1]-g.x[0]);
    const Y=y=>top+(g.y[1]-y)*h/(g.y[1]-g.y[0]);
    const P=(x,y)=>`${X(x).toFixed(2)},${Y(y).toFixed(2)}`;
    const n=(x,digits=2)=>new Intl.NumberFormat(language===0?'id':'en',{maximumFractionDigits:digits}).format(x);
    const sample=(fn,a,b,steps=90)=>Array.from({length:steps+1},(_,i)=>{
      const x=a+(b-a)*i/steps;
      return [x,fn(x)];
    }).filter(([,y])=>Number.isFinite(y)).map(([x,y])=>P(x,y)).join(' ');
    const hasXAxis=g.y[0]<=0 && g.y[1]>=0;
    const hasYAxis=g.x[0]<=0 && g.x[1]>=0;
    const yAxis=hasXAxis?Y(0):top+h;
    const strip=g.regions?.map(([a,b,fn,ref,color])=>value<=a?'':`<polygon points="${sample(fn,a,Math.min(b,value))} ${sample(ref,Math.min(b,value),a)}" fill="${color}" opacity=".20"/>`).join('')??'';
    const grid=g.ticks.map(([x,c])=>`<line x1="${X(x)}" x2="${X(x)}" y1="${top}" y2="${top+h}" stroke="#dce6f6"/><text x="${X(x)}" y="211" text-anchor="middle">${c}</text>`).join('');
    const ticks=Math.abs(g.y[1]-g.y[0])>4?[Math.ceil(g.y[0]),0,Math.floor(g.y[1])]:[Math.ceil(g.y[0]),0,1];
    const yGrid=[...new Set(ticks)].filter(y=>y>=g.y[0]&&y<=g.y[1]).map(y=>`<line x1="${left}" x2="${left+w}" y1="${Y(y)}" y2="${Y(y)}" stroke="#dce6f6"/><text x="33" y="${Y(y)+4}" text-anchor="end">${y}</text>`).join('');
    const marker=(x,y,color)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${color}" stroke="white" stroke-width="1.5"/>`;
    let overlay='';
    if (g.asymptote) overlay+=`<path d="M${X(g.asymptote)} ${top}V${top+h}" stroke="#80674f" stroke-dasharray="5 4"/>`;
    if (g.hole) overlay+=`<circle cx="${X(g.hole[0])}" cy="${Y(g.hole[1])}" r="5" fill="#f2f6fd" stroke="${blue}" stroke-width="2"/>`;
    let x=value;
    if (g===graphs.secant) {
      x=g.fixed+value;
      if (value!==0) {
        const slope=1/(Math.sqrt(x)+2);
        overlay+=`<path d="M${P(g.x[0],2+slope*(g.x[0]-4))} L${P(g.x[1],2+slope*(g.x[1]-4))}" stroke="${orange}" stroke-width="2" stroke-dasharray="6 3"/>`;
      }
    }
    if (g.fixed) overlay+=marker(g.fixed,g.lines[0](g.fixed),blue);
    if (!g.hole || value!==g.hole[0]) {
      overlay+=`<path d="M${X(x)} ${top}V${top+h}" stroke="#7b8fab" stroke-dasharray="3 4" opacity=".75"/>`;
      overlay+=g.lines.map((line,i)=>marker(x,line(x),i===1?orange:'#1d8b68')).join('');
    }
    const curves=g.lines.map((fn,i)=>`<polyline points="${sample(fn,g.x[0],g.x[1])}" fill="none" stroke="${i===1?orange:blue}" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    return {
      svg:`<svg viewBox="0 0 554 221" role="img" aria-labelledby="plot-title-${id}">
        <title id="plot-title-${id}">${g.note[language]}</title>
        <defs><clipPath id="clip-${id}"><rect x="${left}" y="${top}" width="${w}" height="${h}"/></clipPath></defs>
        <g fill="#4c5e79" font-family="system-ui" font-size="12">${grid}${yGrid}
        <text x="533" y="${yAxis+4}">${g.axis??'x'}</text><text x="24" y="20">${g.vertical??'y'}</text></g>
        <g clip-path="url(#clip-${id})">${strip}
          <path d="M${left} ${yAxis} H${left+w}${hasYAxis?` M${X(0)} ${top} V${top+h}`:''}" fill="none" stroke="#8498b7" stroke-width="1.35"/>
          ${curves}${overlay}
        </g></svg>`,
      output:g.read(value,n,language)
    };
  }

  window.mountPracticeGraph = (container,name,language,id) => {
    const g=graphs[name];
    const legend=g.legend?.map((label,i)=>`<span><i class="swatch" style="background:${i===0?blue:orange}"></i>${label[language]}</span>`).join('')??'';
    container.innerHTML=`<div class="graph-head"><strong>${g.title[language]}</strong><span class="graph-legend">${legend}</span></div>
      <div data-plot></div>
      <div class="graph-control"><label for="slider-${id}">${g.control[language]}</label>
        <input id="slider-${id}" type="range" min="0" max="100" step="1" value="${g.start}">
        <output for="slider-${id}" aria-live="off"></output>
      </div>`;
    const slider=container.querySelector('input');
    const plot=container.querySelector('[data-plot]');
    const output=container.querySelector('output');
    const update=()=>{
      const val=g.move[0]+(g.move[1]-g.move[0])*Number(slider.value)/100;
      const fig=makePlot(g,val,language,id);
      plot.innerHTML=fig.svg;
      output.textContent=fig.output;
      slider.setAttribute('aria-valuetext',fig.output);
    };
    slider.addEventListener('input',update);
    update();
  };
})();
