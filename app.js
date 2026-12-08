(() => {
  'use strict';

  const sections=window.practiceSections;
  const questions=sections.flatMap(section=>section.questions.map((q,i)=>{
    q.section=section.id;
    q.key=`q-${section.id.replace('.','-')}-${i+1}`;
    q.level=i;
    return q;
  }));
  questions.forEach((q,i)=>{q.number=i+1;});
  const answerTests={
    'q-10-1-2':{label:['Gradien','Gradient'],value:1/4},
    'q-10-1-3':{label:['Nilai $k$','Value of $k$'],value:3},
    'q-10-4-1':{label:['Gradien di $x=1$','Gradient at $x=1$'],value:1},
    'q-11-2-3':{label:['Nilai integral','Value of the integral'],value:3/40},
    'q-11-3-1':{label:['Luas total, tanpa satuan','Total area, without units'],value:2},
    'q-11-3-2':{label:['Jarak total dalam meter, tanpa satuan','Total distance in metres, without units'],value:1},
    'q-mixed-3':{label:['Perpindahan dalam meter, tanpa satuan','Displacement in metres, without units'],value:2}
  };

  const storeKey='calc-homework-ch10-11-v1';
  const read=()=>{
    try {
      const data=JSON.parse(localStorage.getItem(storeKey));
      return data&&typeof data==='object'&&!Array.isArray(data)?data:{};
    } catch {return {};}
  };
  let state=read();
  state.work=state.work??{};
  let storageFailed=false;
  const save=()=>{
    try {localStorage.setItem(storeKey,JSON.stringify(state));}
    catch {storageFailed=true;}
  };
  let language=state.lang==='en'?'en':'id', filter=false, activeSection;
  const idMode=()=>language==='id';
  const L=(id,en)=>idMode()?id:en;
  const B=pair=>pair[idMode()?1:0];
  const el=id=>document.getElementById(id);
  const main=el('main'), rail=el('rail');
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const formula=(tex,displayMode=false)=>{
    try {return window.katex.renderToString(tex,{displayMode,throwOnError:true,strict:'ignore'});}
    catch {return `<span class="math-fallback">${escape(tex)}</span>`;}
  };
  const rich=(content)=>String(content).split(/\$([^$]+)\$/).map((part,i)=>i%2===0?escape(part):formula(part)).join('');
  const workOf=key=>state.work[key]??(state.work[key]={});
  const readSection=()=>sections.find(s=>`#${s.id}`===location.hash)??sections[0];
  const selectedCount=()=>questions.filter(q=>state.work[q.key]?.done).length;

  function setChrome() {
    document.documentElement.lang=language;
    document.title=L('PR Kalkulus Lanjutan · Bab 10–11','Calculus Homework · Limits to Integrals');
    el('skip').textContent=L('Ke latihan','Skip to practice');
    el('brand').textContent=L('Ruang Latihan','Practice Desk');
    el('hero-kicker').textContent=L('BAB 10–11 · 27 SOAL','CHAPTERS 10–11 · 27 QUESTIONS');
    el('hero-title').textContent=L('PR Kalkulus Lanjutan','Calculus Homework');
    el('hero-lead').textContent=L('Limit, turunan, dan integral. Kerjakan dulu, lalu bandingkan langkahnya dengan pembahasan.','Limits, derivatives, and integrals. Try each problem first, then compare your steps with the worked solution.');
    el('languages').setAttribute('aria-label',L('Bahasa','Language'));
    rail.setAttribute('aria-label',L('Navigasi latihan','Practice navigation'));
    el('footer-copy').textContent=storageFailed?L('Browser ini memblokir penyimpanan progres.','This browser is blocking progress storage.'):L('Progres dan catatan tersimpan di browser ini.','Progress and notes are saved in this browser.');
    document.querySelectorAll('[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===language)));
  }

  function renderRail() {
    const count=selectedCount();
    const navLink=s=>`<a class="rail-link${s.id==='mixed'?' mixed':''}" href="#${s.id}" ${s===activeSection?'aria-current="page"':''}>${s.id==='mixed'?'':`<span class="number">${s.id}</span>`}<span>${escape(B(s.short))}</span></a>`;
    const options=sections.map(s=>`<option value="${s.id}" ${s===activeSection?'selected':''}>${s.id==='mixed'?'':s.id+' · '}${escape(B(s.short))}</option>`).join('');
    rail.innerHTML=`<section class="sidebar-card progress-card">
      <h2 class="rail-title">${L('Progres latihan','Practice progress')}</h2>
      <div class="progress-label"><strong id="progress-value">${count} / ${questions.length}</strong><span>${L('selesai','complete')}</span></div>
      <progress id="progress-meter" max="${questions.length}" value="${count}" aria-label="${L('Soal selesai','Questions complete')}"></progress>
      <label class="filter-toggle"><input id="filter-review" type="checkbox" ${filter?'checked':''}> ${L('Soal ditandai saja','Flagged questions only')}</label>
      </section>
      <nav class="sidebar-card" aria-label="${L('Topik','Topics')}">
        <h2 class="rail-title">${L('Pilih topik','Choose a topic')}</h2>
        <h3 class="rail-heading">${L('Bab 10 · Limit dan turunan','Chapter 10 · Limits and derivatives')}</h3>
        <div class="rail-links">${sections.slice(0,4).map(navLink).join('')}</div>
        <h3 class="rail-heading">${L('Bab 11 · Integral','Chapter 11 · Integration')}</h3>
        <div class="rail-links">${sections.slice(4).map(navLink).join('')}</div>
        <div class="mobile-nav"><label class="sr-only" for="topic-select">${L('Pilih topik','Choose a topic')}</label><select id="topic-select">${options}</select></div>
      </nav>`;
  }

  const labelDone=done=>done?L('✓ Selesai','✓ Complete'):L('Tandai selesai','Mark complete');
  const labelFlag=flag=>flag?L('★ Ditandai','★ Flagged'):L('☆ Ulangi nanti','☆ Review later');

  function quickCheck(q,work) {
    const numerical=answerTests[q.key];
    if (!q.check&&!numerical) return '';
    const controls=q.check?`<fieldset class="chooser"><legend>${rich(B(q.check.prompt))}</legend>
      ${q.check.options.map((option,i)=>`<label class="option"><input type="radio" name="${q.key}-option" value="${i}" ${String(i)===work.quick?'checked':''}><span>${rich(B(option))}</span></label>`).join('')}</fieldset>`
      :`<div class="chooser"><label for="${q.key}-num">${rich(numerical.label[idMode()?0:1])}</label><div><input id="${q.key}-num" class="check-input" autocomplete="off" placeholder="${L('Mis. 5/8 atau 0,625','E.g. 5/8 or 0.625')}" value="${escape(work.quick??'')}" data-number></div></div>`;
    return `<details class="disclosure" id="${q.key}-quick">
      <summary>${L('Cek cepat','Quick check')}</summary><div class="detail-content">
      ${controls}<div class="check-row"><button class="button" type="button" data-check>${L('Cek','Check')}</button><span class="check-feedback" role="status"></span></div>
      </div></details>`;
  }

  function card(q) {
    const work=workOf(q.key);
    const level=['Core','Challenge','Advanced'][q.level];
    return `<article class="exercise" id="${q.key}" aria-labelledby="${q.key}-title">
      <div class="exercise-meta">
        <span class="exercise-number">${L('Soal','Question')} ${String(q.number).padStart(2,'0')}</span>
        <span class="level ${level.toLowerCase()}">${level}</span>
        <span class="badge" data-done-label>${work.done?L('Selesai','Complete'):''}</span>
      </div>
      <h3 id="${q.key}-title">${escape(B(q.name))}</h3>
      <p class="prompt">${rich(B(q.prompt))}</p>
      ${q.graph?`<figure class="graph" data-graph="${q.graph}"></figure>`:''}
      <div class="disclosures">
        <details class="disclosure" id="${q.key}-notes"><summary>${L('Catatan kerja','Working notes')}</summary>
          <div class="detail-content"><label class="sr-only" for="${q.key}-draft">${L('Catatan kerja','Working notes')} ${q.number}</label><textarea id="${q.key}-draft" class="notes" maxlength="2500" rows="3" placeholder="${L('Tulis langkah atau jawaban sementara di sini.','Write your working or a draft answer here.')}" data-draft>${escape(work.draft??'')}</textarea></div>
        </details>
        <details class="disclosure" id="${q.key}-hint"><summary>${L('Petunjuk','Hint')}</summary><div class="detail-content">
          <p>${rich(B(q.hints[0]))}</p>
          <details class="disclosure inner" id="${q.key}-hint2"><summary>${L('Petunjuk berikutnya','Next hint')}</summary>
            <div class="detail-content"><p>${rich(B(q.hints[1]))}</p></div></details>
        </div></details>
        ${quickCheck(q,work)}
        <details class="disclosure" id="${q.key}-solution"><summary>${L('Pembahasan','Worked solution')}</summary><div class="detail-content">
          <ol>${q.steps.map(step=>`<li>${rich(B(step))}</li>`).join('')}</ol><p class="answer">${rich(B(q.answer))}</p>
        </div></details>
      </div>
      <div class="action-row">
        <button class="button" type="button" data-done aria-pressed="${!!work.done}">${labelDone(work.done)}</button>
        <button class="button bookmark" type="button" data-flag aria-pressed="${!!work.flag}">${labelFlag(work.flag)}</button>
      </div>
    </article>`;
  }

  function render({focus=false,keepOpen=false}={}) {
    const opened=keepOpen?new Set([...main.querySelectorAll('details[open]')].map(x=>x.id)):new Set();
    activeSection=readSection();
    setChrome();
    renderRail();
    const index=sections.indexOf(activeSection);
    const cards=filter?activeSection.questions.filter(q=>state.work[q.key]?.flag):activeSection.questions;
    const matched=activeSection.id!=='mixed';
    const rule=activeSection.id==='11.3'
      ?L('\\text{Luas total}','\\text{Total area}')+'=\\int_a^b|f(x)-g(x)|\\,dx'
      :activeSection.rule;
    main.innerHTML=`<section class="section-head" aria-labelledby="section-heading">
      <span class="section-code">${matched?L('Subbab','Section')+' '+activeSection.id:L('Bab 10–11','Chapters 10–11')}</span>
      <h2 id="section-heading" tabindex="-1">${escape(B(activeSection.title))}</h2>
      <details class="review" id="recap"><summary>${L('Ingat sebentar','Quick refresher')}</summary>
      <p>${rich(B(activeSection.review))}</p>
      ${rule?`<div class="formula-scroll">${formula(rule,true)}</div>`:''}</details>
    </section>
    <div class="question-list">${cards.length?cards.map(card).join(''):`<div class="empty"><p>${L('Belum ada soal yang ditandai di topik ini.','There are no flagged questions in this topic.')}</p><button type="button" class="button" data-clear-filter>${L('Tampilkan semua soal','Show all questions')}</button></div>`}</div>
    ${filter?'':`<nav class="section-pagination" aria-label="${L('Topik sebelumnya atau berikutnya','Previous or next topic')}">
      ${index>0?`<a href="#${sections[index-1].id}" class="button">${L('Topik sebelumnya','Previous topic')}</a>`:''}
      ${index<sections.length-1?`<a href="#${sections[index+1].id}" class="button primary next">${L('Topik berikutnya','Next topic')}</a>`:''}
    </nav>`}`;
    main.querySelectorAll('[data-graph]').forEach(g=>window.mountPracticeGraph(g,g.dataset.graph,idMode()?0:1,g.closest('article').id));
    main.querySelectorAll('details').forEach(d=>{if(opened.has(d.id)) d.open=true;});
    if(focus) {
      const heading=el('section-heading');
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    }
  }

  function parseNumber(input) {
    const decimal=/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/;
    const parts=input.trim().replace(/^−/,'-').split('/').map(s=>s.trim());
    if(parts.length>2||parts.some(s=>!decimal.test(s))) return NaN;
    const numbers=parts.map(s=>Number(s.replace(',','.')));
    return numbers.length===2?numbers[0]/numbers[1]:numbers[0];
  }

  function doCheck(q,article) {
    const panel=article.querySelector('[data-check]').closest('details');
    const field=q.check?panel.querySelector(':checked'):panel.querySelector('[data-number]');
    const feedback=panel.querySelector('.check-feedback');
    feedback.classList.remove('good','retry');
    if(!field?.value.trim()) {
      feedback.textContent=q.check?L('Pilih satu jawaban dulu.','Choose an answer first.'):L('Isi nilai dulu.','Enter a value first.');
      return;
    }
    const num=q.check?Number(field.value):parseNumber(field.value);
    if(!Number.isFinite(num)){
      feedback.textContent=L('Gunakan bilangan desimal atau pecahan, misalnya 0,625 atau 5/8.','Use a decimal or fraction, such as 0.625 or 5/8.');
      return;
    }
    const correct=q.check?num===q.check.correct:Math.abs(num-answerTests[q.key].value)<1e-7;
    feedback.textContent=correct?L('Tepat. Cek juga langkahnya.','Correct. Check your reasoning too.'):L('Coba lagi. Petunjuk bisa membantu.','Try again. Use the hint if needed.');
    feedback.classList.add(correct?'good':'retry');
  }

  function record(event) {
    const target=event.target;
    if(!target.matches('[data-draft], [data-number], input[type="radio"]')) return;
    const work=workOf(target.closest('article').id);
    if(target.matches('[data-draft]')) work.draft=target.value;
    else {
      work.quick=target.value;
      const feedback=target.closest('details').querySelector('.check-feedback');
      if(feedback) feedback.textContent='';
    }
    save();
  }

  main.addEventListener('input',record);
  main.addEventListener('keydown',event=>{
    if(event.key==='Enter'&&event.target.matches('[data-number]')) event.target.closest('details').querySelector('[data-check]').click();
  });
  main.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button) return;
    if(button.matches('[data-clear-filter]')) {
      filter=false;
      render({keepOpen:true});
      el('filter-review').focus();
      return;
    }
    const article=button.closest('article');
    const q=questions.find(item=>item.key===article?.id);
    if(!q) return;
    const work=workOf(q.key);
    if(button.matches('[data-check]')) {
      doCheck(q,article);
      return;
    }
    if(button.matches('[data-done]')) {
      work.done=!work.done;
      button.setAttribute('aria-pressed',String(work.done));
      button.textContent=labelDone(work.done);
      article.querySelector('[data-done-label]').textContent=work.done?L('Selesai','Complete'):'';
      const count=selectedCount();
      el('progress-value').textContent=`${count} / ${questions.length}`;
      el('progress-meter').value=count;
      el('announce').textContent=L(`${count} dari ${questions.length} soal selesai.`,`${count} of ${questions.length} questions complete.`);
    }
    if(button.matches('[data-flag]')) {
      work.flag=!work.flag;
      button.setAttribute('aria-pressed',String(work.flag));
      button.textContent=labelFlag(work.flag);
      if(filter){
        render({keepOpen:true});
        el('filter-review').focus();
      }
    }
    save();
  });
  rail.addEventListener('change',event=>{
    if(event.target.id==='filter-review'){
      filter=event.target.checked;
      render({keepOpen:true});
      el('filter-review').focus();
    }
    if(event.target.id==='topic-select') location.hash=event.target.value;
  });
  el('languages').addEventListener('click',event=>{
    const target=event.target.closest('[data-lang]');
    if(!target||target.dataset.lang===language) return;
    language=target.dataset.lang;
    state.lang=language;
    save();
    render({keepOpen:true});
  });
  el('skip').addEventListener('click',event=>{
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  });
  window.addEventListener('hashchange',()=>render({focus:true}));
  render();
})();
