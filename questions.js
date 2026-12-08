(() => {
  'use strict';

  const b = strings => strings.raw[0].split('\n').map(line => line.trim()).filter(Boolean).reverse();
  const m = strings => strings.raw[0];
  const q = (name, prompt, hints, steps, answer, extras = {}) => ({name, prompt, hints, steps, answer, ...extras});
  const section = (id, title, short, review, rule, questions) => ({id, title, short, review, rule, questions});

  window.practiceSections = [
    section('10.1', b`Limit dan gradien
      Limits and gradients`, b`Limit & gradien
      Limits & gradients`,
      b`Geser titik kedua makin dekat ke titik tetap. Gradien garis sekan dari kiri dan kanan harus mendekati angka yang sama agar turunan ada.
      Move the second point closer to the fixed point. The secant slopes must approach the same number from the left and right for the derivative to exist.`,
      m`f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}`, [
      q(b`Lubang pada grafik
        A hole in the graph`,
        b`Hitung $\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$. Jelaskan kenapa limitnya bisa ada walaupun fungsi ini tidak terdefinisi di $x=3$.
        Find $\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$. Explain how the limit can exist even though this function is undefined at $x=3$.`,
        [b`Pembilang adalah selisih dua kuadrat.
          The numerator is a difference of two squares.`,
         b`Saat mencari limit, $x$ mendekati $3$ dengan $x\ne3$. Faktor apa yang bisa disederhanakan?
          While taking the limit, $x$ approaches $3$ with $x\ne3$. Which factor can you cancel?`],
        [b`Faktorkan $x^2-9=(x-3)(x+3)$.
          Factor $x^2-9=(x-3)(x+3)$.`,
         b`Untuk $x\ne3$, pecahannya sama dengan $x+3$. Nilai itulah yang kita ikuti saat $x$ mendekati $3$.
          For $x\ne3$, the fraction equals $x+3$. Follow those values as $x$ approaches $3$.`,
         b`Dari kiri dan kanan, $x+3$ mendekati $6$. Pada grafik, lingkaran kosong menunjukkan titik yang tidak termasuk.
          From either side, $x+3$ approaches $6$. The open circle marks the excluded point.`],
        b`Limitnya $6$.
          The limit is $6$.`, {graph:'hole', check:{
          prompt:b`Kapan faktor $x-3$ boleh dicoret?
            When can you cancel the factor $x-3$?`,
          options:[b`Setelah memasukkan $x=3$.
            After substituting $x=3$.`, b`Saat $x$ dekat dengan $3$ dan $x\ne3$.
            While $x$ is near $3$ and $x\ne3$.`, b`Hanya saat $x>3$.
            Only when $x>3$.`], correct:1}}),
      q(b`Gradien dari definisi
        Gradient from first principles`,
        b`Gunakan definisi turunan untuk mencari gradien $f(x)=\sqrt{x}$ di $x=4$.
        Use the definition of the derivative to find the gradient of $f(x)=\sqrt{x}$ at $x=4$.`,
        [b`Mulai dari $\frac{\sqrt{4+h}-2}{h}$.
          Start with $\frac{\sqrt{4+h}-2}{h}$.`,
         b`Kalikan pembilang dan penyebut dengan $\sqrt{4+h}+2$.
          Multiply the numerator and denominator by $\sqrt{4+h}+2$.`],
        [b`Selisih tinggi dari $4$ ke $4+h$ adalah $\sqrt{4+h}-2$.
          The change in height from $4$ to $4+h$ is $\sqrt{4+h}-2$.`,
         b`Kalikan dengan bentuk sekawan. Pembilangnya menjadi $(4+h)-4=h$.
          Multiply by the conjugate. The numerator becomes $(4+h)-4=h$.`,
         b`Saat $h\ne0$, gradien sekan menjadi $\frac{1}{\sqrt{4+h}+2}$. Saat $h\to0$, penyebutnya mendekati $4$.
          For $h\ne0$, the secant slope simplifies to $\frac{1}{\sqrt{4+h}+2}$. As $h\to0$, the denominator approaches $4$.`],
        b`Gradiennya $\frac14$.
          The gradient is $\frac14$.`, {graph:'secant'}),
      q(b`Sambungkan dua potongan
        Join two pieces smoothly`,
        b`Untuk $x<1$, $f(x)=x^2+x$. Untuk $x\ge1$, $f(x)=2+k(x-1)$. Tentukan $k$ agar $f'(1)$ ada. Bandingkan gradien sekan dari kiri dan kanan.
        For $x<1$, $f(x)=x^2+x$. For $x\ge1$, $f(x)=2+k(x-1)$. Find $k$ so that $f'(1)$ exists. Compare left and right secant slopes.`,
        [b`Titik tetapnya $(1,2)$. Gunakan $h<0$ untuk kiri dan $h>0$ untuk kanan.
          The fixed point is $(1,2)$. Use $h<0$ on the left and $h>0$ on the right.`,
         b`Pembilang dari kiri adalah $3h+h^2$. Sederhanakan sebelum mengambil limit.
          The left-hand numerator is $3h+h^2$. Simplify before taking the limit.`],
        [b`Untuk $h<0$, $f(1+h)-2=(1+h)^2+(1+h)-2=3h+h^2$.
          For $h<0$, $f(1+h)-2=(1+h)^2+(1+h)-2=3h+h^2$.`,
         b`Maka gradien kiri adalah $3+h\to3$. Dari kanan, $f(1+h)-2=kh$, jadi gradiennya $k$.
          The left-hand slope is $3+h\to3$. On the right, $f(1+h)-2=kh$, so the slope is $k$.`,
         b`Agar ada satu gradien di sambungan, kedua limit harus sama.
          The two limits must agree for there to be one slope at the join.`],
        b`$k=3$, sehingga $f'(1)=3$.
          $k=3$, giving $f'(1)=3$.`)
    ]),
    section('10.2', b`Turunan trigonometri
      Trigonometric derivatives`, b`Turunan trigonometri
      Trig derivatives`,
      b`Gunakan radian. Pertahankan sudut di dalam fungsi, lalu kalikan dengan turunan sudutnya. Saat menurunkan kosinus, perhatikan tanda minus.
      Use radians. Keep the angle, then multiply by its derivative. Watch for the minus sign when differentiating cosine.`,
      m`(\sin u)'=u'\cos u,\qquad (\cos u)'=-u'\sin u`, [
      q(b`Tanda gradien
        The sign of a gradient`,
        b`Turunkan $y=4\cos(2x-\frac{\pi}{3})$. Hitung gradien di $x=\frac{\pi}{3}$ dan tentukan apakah kurva sedang naik atau turun.
        Differentiate $y=4\cos(2x-\frac{\pi}{3})$. Find the gradient at $x=\frac{\pi}{3}$ and decide whether the curve is rising or falling there.`,
        [b`Apa turunan fungsi luar $\cos u$?
          What is the derivative of the outer function $\cos u$?`,
         b`Turunan sudutnya $2$. Substitusikan nilai $x$ sesudah menurunkan.
          The derivative of the angle is $2$. Substitute the value of $x$ after differentiating.`],
        [b`Turunan kosinus memberi $-\sin(2x-\frac{\pi}{3})$.
          Differentiating cosine gives $-\sin(2x-\frac{\pi}{3})$.`,
         b`Kalikan dengan $4$ dan turunan sudut $2$, sehingga $y'=-8\sin(2x-\frac{\pi}{3})$.
          Multiply by $4$ and the angle derivative $2$ to get $y'=-8\sin(2x-\frac{\pi}{3})$.`,
         b`Di $x=\frac{\pi}{3}$, sudut di dalam sinus adalah $\frac{\pi}{3}$. Pakai $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$.
          At $x=\frac{\pi}{3}$, the angle is $\frac{\pi}{3}$. Use $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$.`],
        b`Gradiennya $-4\sqrt3$. Kurva sedang turun.
          The gradient is $-4\sqrt3$. The curve is falling.`),
      q(b`Tulis persamaan garis singgung
        Write the tangent equation`,
        b`Cari persamaan garis singgung kurva $y=3\sin(2x)$ di $x=\frac{\pi}{6}$.
        Find the equation of the tangent to $y=3\sin(2x)$ at $x=\frac{\pi}{6}$.`,
        [b`Garis singgung perlu satu titik dan satu gradien. Cari $y$ dari fungsi asal.
          A tangent needs a point and a slope. Find $y$ using the original function.`,
         b`Cari $y'$ dengan aturan rantai, lalu gunakan $y-y_0=m(x-x_0)$.
          Use the chain rule for $y'$, then use $y-y_0=m(x-x_0)$.`],
        [b`Titiknya $(\frac{\pi}{6},\frac{3\sqrt3}{2})$ karena $3\sin\frac{\pi}{3}=\frac{3\sqrt3}{2}$.
          The point is $(\frac{\pi}{6},\frac{3\sqrt3}{2})$ because $3\sin\frac{\pi}{3}=\frac{3\sqrt3}{2}$.`,
         b`Turunannya $6\cos(2x)$. Di titik itu, nilainya $6\cdot\frac12=3$.
          The derivative is $6\cos(2x)$. At the point it is $6\cdot\frac12=3$.`,
         b`Masukkan titik dan gradien ke bentuk $y-y_0=m(x-x_0)$.
          Substitute the point and slope into $y-y_0=m(x-x_0)$.`],
        b`$y-\frac{3\sqrt3}{2}=3(x-\frac{\pi}{6})$.
          $y-\frac{3\sqrt3}{2}=3(x-\frac{\pi}{6})$.`, {graph:'sine'}),
      q(b`Dua frekuensi, satu titik stasioner
        Two frequencies, one stationary point`,
        b`Untuk $f(x)=\cos x-\cos(2x)$ pada $0<x<\pi$, tunjukkan bahwa $f'(x)=\sin x(4\cos x-1)$. Gunakan hasil itu untuk mencari dan mengklasifikasikan titik stasioner.
        For $f(x)=\cos x-\cos(2x)$ on $0<x<\pi$, show that $f'(x)=\sin x(4\cos x-1)$. Hence find and classify the stationary point.`,
        [b`Sesudah menurunkan, gunakan $\sin(2x)=2\sin x\cos x$.
          After differentiating, use $\sin(2x)=2\sin x\cos x$.`,
         b`Pada interval ini $\sin x>0$. Perubahan tanda ditentukan oleh $4\cos x-1$.
          On this interval $\sin x>0$. The sign change comes from $4\cos x-1$.`],
        [b`$f'(x)=-\sin x+2\sin(2x)=-\sin x+4\sin x\cos x$. Keluarkan faktor $\sin x$.
          $f'(x)=-\sin x+2\sin(2x)=-\sin x+4\sin x\cos x$. Factor out $\sin x$.`,
         b`Karena kosinus turun dari $1$ ke $-1$ pada interval ini, $4\cos x-1$ berubah dari positif ke negatif di $x=\arccos(\frac14)$. Jadi titiknya maksimum.
          Cosine decreases from $1$ to $-1$ on this interval, so $4\cos x-1$ changes from positive to negative at $x=\arccos(\frac14)$. This is a maximum.`,
         b`Di titik itu, $\cos(2x)=2(\frac14)^2-1=-\frac78$. Maka $f(x)=\frac14+\frac78=\frac98$.
          There, $\cos(2x)=2(\frac14)^2-1=-\frac78$. So $f(x)=\frac14+\frac78=\frac98$.`],
        b`Maksimum di $(\arccos(\frac14),\frac98)$.
          Maximum at $(\arccos(\frac14),\frac98)$.`)
    ]),
    section('10.3', b`Turunan eksponen dan logaritma
      Exponential and logarithmic derivatives`, b`Eksponen & logaritma
      Exponentials & logs`,
      b`Untuk eksponen, pertahankan bentuk luar lalu kalikan dengan turunan pangkat. Untuk logaritma real, periksa dulu kapan bagian dalamnya positif.
      For an exponential, keep the outer expression and multiply by the derivative of the exponent. For a real logarithm, first check when its argument is positive.`,
      m`(e^u)'=u'e^u,\qquad (\ln u)'=\frac{u'}{u}\quad(u>0)`, [
      q(b`Turunan dan domain
        Derivative and domain`,
        b`Tentukan domain real dan turunan $f(x)=e^{1-3x}+\ln(2x-5)$.
        Find the real domain and derivative of $f(x)=e^{1-3x}+\ln(2x-5)$.`,
        [b`Eksponen terdefinisi untuk semua $x$ real. Syarat domain datang dari logaritma.
          The exponential is defined for every real $x$. The logarithm determines the domain.`,
         b`Turunan bagian dalam kedua fungsi berturut-turut $-3$ dan $2$.
          The inner derivatives are $-3$ and $2$, respectively.`],
        [b`Bagian dalam logaritma harus positif. Dari $2x-5>0$, diperoleh $x>\frac52$.
          The logarithm needs a positive argument. From $2x-5>0$, get $x>\frac52$.`,
         b`Turunan eksponennya $-3e^{1-3x}$. Turunan logaritmanya $\frac{2}{2x-5}$.
          The exponential derivative is $-3e^{1-3x}$. The logarithmic derivative is $\frac{2}{2x-5}$.`],
        b`Domain $x>\frac52$, dengan $f'(x)=-3e^{1-3x}+\frac{2}{2x-5}$.
          Domain $x>\frac52$, with $f'(x)=-3e^{1-3x}+\frac{2}{2x-5}$.`),
      q(b`Garis singgung logaritma
        A logarithmic tangent`,
        b`Cari persamaan garis singgung $y=\ln(4-x)$ di $x=3$. Jelaskan tanda gradiennya lewat perubahan $4-x$ saat $x$ bertambah.
        Find the tangent equation for $y=\ln(4-x)$ at $x=3$. Explain the sign of its slope by describing how $4-x$ changes as $x$ increases.`,
        [b`Jarak antara $x$ dan $4$ makin kecil saat $x$ bergerak ke kanan.
          The gap between $x$ and $4$ shrinks as $x$ moves to the right.`,
         b`Di $x=3$, bagian dalam logaritma adalah $1$.
          At $x=3$, the logarithm has argument $1$.`],
        [b`Titik singgungnya $(3,0)$ karena $\ln(1)=0$.
          The point of tangency is $(3,0)$ because $\ln(1)=0$.`,
         b`Dengan aturan rantai, $y'=-\frac1{4-x}$. Di $x=3$, gradiennya $-1$.
          By the chain rule, $y'=-\frac1{4-x}$. At $x=3$, the slope is $-1$.`,
         b`Saat $x$ naik, $4-x$ turun. Karena $\ln u$ naik terhadap $u>0$, tinggi kurvanya ikut turun saat $u=4-x$ mengecil.
          As $x$ increases, $4-x$ falls. Since $\ln u$ increases with $u>0$, the curve falls as $u=4-x$ gets smaller.`],
        b`Garis singgungnya $y=-(x-3)=3-x$.
          The tangent is $y=-(x-3)=3-x$.`, {graph:'log'}),
      q(b`Laju pendinginan
        How fast is it cooling?`,
        b`Suhu teh dimodelkan oleh $T(t)=20+48e^{-kt}$ dalam $^\circ\mathrm C$, dengan $t$ dalam menit dan $k>0$. Setelah $4$ menit suhunya $44^\circ\mathrm C$. Cari $k$ dan tentukan seberapa cepat suhu turun pada menit ke-$8$.
        Tea temperature is modelled by $T(t)=20+48e^{-kt}$ in $^\circ\mathrm C$, with $t$ in minutes and $k>0$. After $4$ minutes it is $44^\circ\mathrm C$. Find $k$ and determine how fast the temperature is falling at $t=8$.`,
        [b`Kurangi suhu dengan $20$ sebelum mencari nilai eksponennya.
          Subtract $20$ from the temperature before finding the exponential factor.`,
         b`Jika $e^{-4k}=\frac12$, berapa $e^{-8k}$? Laju sesaat diukur dengan $T'(8)$.
          If $e^{-4k}=\frac12$, what is $e^{-8k}$? The instantaneous rate is measured by $T'(8)$.`],
        [b`Dari $44=20+48e^{-4k}$ diperoleh $e^{-4k}=\frac12$. Ambil logaritma: $-4k=-\ln 2$.
          From $44=20+48e^{-4k}$ get $e^{-4k}=\frac12$. Taking logs gives $-4k=-\ln 2$.`,
         b`$T'(t)=-48ke^{-kt}$. Karena $e^{-8k}=(\frac12)^2$, maka $T'(8)=-12k=-3\ln 2$.
          $T'(t)=-48ke^{-kt}$. Since $e^{-8k}=(\frac12)^2$, we get $T'(8)=-12k=-3\ln 2$.`,
         b`Tanda negatif menunjukkan suhu turun. Besar laju penurunannya $3\ln 2$.
          The negative sign shows the temperature is falling. The magnitude of the rate is $3\ln 2$.`],
        b`$k=\frac{\ln 2}{4}\,\mathrm{min}^{-1}$. Suhu turun $3\ln 2\,{}^\circ\mathrm C/\mathrm{min}$, sekitar $2.08\,{}^\circ\mathrm C/\mathrm{min}$.
          $k=\frac{\ln 2}{4}\,\mathrm{min}^{-1}$. It cools at $3\ln 2\,{}^\circ\mathrm C/\mathrm{min}$, about $2.08\,{}^\circ\mathrm C/\mathrm{min}$.`)
    ]),
    section('10.4', b`Aturan hasil kali dan hasil bagi
      Product and quotient rules`, b`Hasil kali & hasil bagi
      Products & quotients`,
      b`Tandai dua fungsi yang sedang dikali atau dibagi. Sesudah menurunkan, cari faktor yang membantu membaca tanda turunan.
      Identify the two functions being multiplied or divided. After differentiating, look for factors that make the sign of the derivative easy to read.`,
      m`(uv)'=u'v+uv',\qquad \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}\quad(v\ne0)`, [
      q(b`Satu hasil kali, dua suku
        One product, two terms`,
        b`Turunkan $y=x^2\ln x$ untuk $x>0$. Sederhanakan dan cari gradien di $x=1$.
        Differentiate $y=x^2\ln x$ for $x>0$. Simplify and find the gradient at $x=1$.`,
        [b`Ambil $u=x^2$ dan $v=\ln x$.
          Let $u=x^2$ and $v=\ln x$.`,
         b`Masing-masing suku dalam aturan hasil kali menurunkan satu faktor.
          Each term in the product rule differentiates one factor.`],
        [b`Turunan kedua faktor adalah $u'=2x$ dan $v'=\frac1x$.
          The two factor derivatives are $u'=2x$ and $v'=\frac1x$.`,
         b`Gabungkan: $y'=2x\ln x+x^2\cdot\frac1x=2x\ln x+x$.
          Combine them: $y'=2x\ln x+x^2\cdot\frac1x=2x\ln x+x$.`,
         b`Masukkan $x=1$ dan gunakan $\ln 1=0$.
          Substitute $x=1$ and use $\ln 1=0$.`],
        b`$y'=2x\ln x+x$ dan gradien di $x=1$ adalah $1$.
          $y'=2x\ln x+x$ and the gradient at $x=1$ is $1$.`),
      q(b`Cari dan klasifikasikan
        Locate and classify`,
        b`Tentukan koordinat dan jenis titik stasioner dari $y=\frac{x+1}{e^x}$. Gunakan tanda $y'$ di kedua sisi titik.
        Find the coordinates and type of the stationary point of $y=\frac{x+1}{e^x}$. Use the sign of $y'$ on each side.`,
        [b`Dengan aturan hasil bagi, kedua suku pembilang memiliki faktor $e^x$.
          With the quotient rule, both terms in the numerator have a factor of $e^x$.`,
         b`$e^x$ selalu positif. Bagian mana dari $y'$ yang menentukan tandanya?
          $e^x$ is always positive. Which part of $y'$ determines its sign?`],
        [b`$y'=\frac{e^x-(x+1)e^x}{e^{2x}}=-\frac{x}{e^x}$.
          $y'=\frac{e^x-(x+1)e^x}{e^{2x}}=-\frac{x}{e^x}$.`,
         b`Turunan nol hanya di $x=0$. Saat $x<0$, $y'>0$. Saat $x>0$, $y'<0$. Kurva berubah dari naik menjadi turun.
          The derivative is zero only at $x=0$. When $x<0$, $y'>0$. When $x>0$, $y'<0$. The curve changes from rising to falling.`,
         b`Gunakan fungsi asal untuk mencari tinggi titik itu: $y(0)=\frac11=1$.
          Use the original function for the height: $y(0)=\frac11=1$.`],
        b`Maksimum di $(0,1)$.
          Maximum at $(0,1)$.`),
      q(b`Puncak pada domain terbuka
        A peak on an open domain`,
        b`Cari nilai terbesar $f(x)=\frac{\ln x}{x^2}$ pada $x>0$. Beri alasan yang berlaku untuk seluruh domain.
        Find the greatest value of $f(x)=\frac{\ln x}{x^2}$ for $x>0$. Justify your answer across the entire domain.`,
        [b`Pakai aturan hasil bagi. Untuk membaca tanda, usahakan penyebutnya berupa pangkat $x$.
          Use the quotient rule. To read the sign, simplify the denominator to a power of $x$.`,
         b`Bandingkan $\ln x$ dengan $\frac12$. Logaritma naik terus pada $x>0$.
          Compare $\ln x$ with $\frac12$. The logarithm is increasing on $x>0$.`],
        [b`$f'(x)=\frac{x-2x\ln x}{x^4}=\frac{1-2\ln x}{x^3}$.
          $f'(x)=\frac{x-2x\ln x}{x^4}=\frac{1-2\ln x}{x^3}$.`,
         b`Turunan nol saat $\ln x=\frac12$, yaitu $x=\sqrt e$. Karena $x^3>0$, turunan positif pada $(0,\sqrt e)$ dan negatif pada $(\sqrt e,\infty)$.
          The derivative is zero at $\ln x=\frac12$, so $x=\sqrt e$. Because $x^3>0$, the derivative is positive on $(0,\sqrt e)$ and negative on $(\sqrt e,\infty)$.`,
         b`Seluruh kurva naik menuju titik itu dan turun sesudahnya. Tingginya $\frac{1/2}{e}$.
          The curve rises all the way to that point and falls afterwards. Its height is $\frac{1/2}{e}$.`],
        b`Nilai terbesar $\frac1{2e}$, dicapai di $x=\sqrt e$.
          The greatest value is $\frac1{2e}$, attained at $x=\sqrt e$.`)
    ]),
    section('11.1', b`Antiturunan fungsi baru
      New antiderivatives`, b`Antiturunan
      Antiderivatives`,
      b`Turunkan hasil integral untuk mengeceknya. Faktor dari aturan rantai harus kembali ke bentuk soal. Untuk integral tak tentu, tambahkan $C$.
      Differentiate your integral to check it. The chain-rule factor should bring you back to the integrand. Include $C$ for an indefinite integral.`,
      m`\int \frac{1}{x}\,dx=\ln|x|+C\quad (x\ne0)`, [
      q(b`Balik aturan rantai
        Reverse the chain rule`,
        b`Hitung $\displaystyle\int (4\cos(3x)-6e^{-2x})\,dx$. Cek hasilnya dengan menurunkan kedua suku.
        Find $\displaystyle\int (4\cos(3x)-6e^{-2x})\,dx$. Check by differentiating both terms.`,
        [b`Turunan $\sin(3x)$ menghasilkan faktor $3$.
          The derivative of $\sin(3x)$ brings down a factor of $3$.`,
         b`Turunan $e^{-2x}$ menghasilkan faktor $-2$. Koefisien apa yang mengembalikan $-6$?
          The derivative of $e^{-2x}$ brings down $-2$. Which coefficient gives $-6$ back?`],
        [b`Turunan $\frac43\sin(3x)$ adalah $\frac43\cdot3\cos(3x)=4\cos(3x)$.
          The derivative of $\frac43\sin(3x)$ is $\frac43\cdot3\cos(3x)=4\cos(3x)$.`,
         b`Turunan $3e^{-2x}$ adalah $3\cdot(-2)e^{-2x}=-6e^{-2x}$.
          The derivative of $3e^{-2x}$ is $3\cdot(-2)e^{-2x}=-6e^{-2x}$.`],
        b`$\frac43\sin(3x)+3e^{-2x}+C$.
          $\frac43\sin(3x)+3e^{-2x}+C$.`),
      q(b`Kenapa perlu nilai mutlak?
        Why use absolute value?`,
        b`Cari $\displaystyle\int\frac{3}{2x+1}\,dx$ pada $x<-\frac12$. Jelaskan bagaimana bentuk logaritmanya tetap terdefinisi.
        Find $\displaystyle\int\frac{3}{2x+1}\,dx$ on $x<-\frac12$. Explain how the logarithm stays defined.`,
        [b`Pada interval ini $2x+1<0$. Berapa $|2x+1|$?
          On this interval $2x+1<0$. What does $|2x+1|$ equal?`,
         b`Coba turunkan $\ln(-2x-1)$ dan sederhanakan hasilnya.
          Try differentiating $\ln(-2x-1)$ and simplify.`],
        [b`Karena $2x+1<0$, nilai mutlaknya $-2x-1>0$. Itulah yang masuk ke dalam $\ln$.
          Since $2x+1<0$, its absolute value is $-2x-1>0$. That is the argument of $\ln$.`,
         b`Turunan $\ln(-2x-1)$ adalah $\frac{-2}{-2x-1}=\frac{2}{2x+1}$. Kalikan dengan $\frac32$ supaya pembilangnya $3$.
          The derivative of $\ln(-2x-1)$ is $\frac{-2}{-2x-1}=\frac{2}{2x+1}$. Multiply by $\frac32$ to get numerator $3$.`],
        b`$\frac32\ln|2x+1|+C$, atau $\frac32\ln(-2x-1)+C$ pada interval ini.
          $\frac32\ln|2x+1|+C$, or $\frac32\ln(-2x-1)+C$ on this interval.`, {check:{
          prompt:b`Argumen logaritma mana yang positif pada $x<-\frac12$?
            Which logarithm has a positive argument on $x<-\frac12$?`,
          options:[b`$\ln(2x+1)$
            $\ln(2x+1)$`, b`$\ln(-2x-1)$
            $\ln(-2x-1)$`, b`$\ln x$
            $\ln x$`], correct:1}}),
      q(b`Temukan fungsi asal
        Recover the original function`,
        b`Diketahui $F'(x)=3\sin(2x)+\frac{4}{x+2}$ untuk $x>-2$ dan $F(0)=1$. Tentukan $F(x)$.
        Given $F'(x)=3\sin(2x)+\frac{4}{x+2}$ for $x>-2$ and $F(0)=1$, find $F(x)$.`,
        [b`Integralkan kedua suku untuk memperoleh satu keluarga fungsi.
          Integrate both terms to obtain a family of functions.`,
         b`Gunakan $F(0)=1$ untuk memilih nilai konstanta $C$.
          Use $F(0)=1$ to choose the constant $C$.`],
        [b`$F(x)=-\frac32\cos(2x)+4\ln(x+2)+C$. Karena $x+2>0$, bentuk logaritma ini berlaku di seluruh domain.
          $F(x)=-\frac32\cos(2x)+4\ln(x+2)+C$. Since $x+2>0$, the logarithm works throughout the domain.`,
         b`$1=-\frac32+4\ln2+C$, sehingga $C=\frac52-4\ln2$.
          $1=-\frac32+4\ln2+C$, so $C=\frac52-4\ln2$.`,
         b`Gabungkan $\ln(x+2)-\ln2=\ln\frac{x+2}{2}$.
          Combine $\ln(x+2)-\ln2=\ln\frac{x+2}{2}$.`],
        b`$F(x)=-\frac32\cos(2x)+4\ln\frac{x+2}{2}+\frac52$.
          $F(x)=-\frac32\cos(2x)+4\ln\frac{x+2}{2}+\frac52$.`)
    ]),
    section('11.2', b`Substitusi integral
      Integration by substitution`, b`Substitusi
      Substitution`,
      b`Cari bagian dalam fungsi dan turunannya. Setelah mengganti variabel pada integral tentu, ubah kedua batas ke variabel baru dan pertahankan urutannya.
      Look for an inner expression and its derivative. When changing variable in a definite integral, convert both bounds and keep their order.`,
      m`\int_a^b g(u(x))u'(x)\,dx=\int_{u(a)}^{u(b)} g(u)\,du`, [
      q(b`Cari bagian dalam
        Find the inner expression`,
        b`Hitung $\displaystyle\int 2x(x^2+4)^5\,dx$ dengan substitusi.
        Evaluate $\displaystyle\int 2x(x^2+4)^5\,dx$ by substitution.`,
        [b`Pilih bagian yang dipangkatkan sebagai $u$.
          Choose the expression being raised to a power as $u$.`,
         b`Jika $u=x^2+4$, maka $du=2x\,dx$. Kedua faktor di dalam integral sudah punya pasangan dalam variabel $u$.
          If $u=x^2+4$, then $du=2x\,dx$. Both factors in the integrand now have a match in $u$.`],
        [b`Ambil $u=x^2+4$. Faktor $2x\,dx$ menjadi $du$, sehingga integral berubah menjadi $\int u^5\,du$.
          Let $u=x^2+4$. The factor $2x\,dx$ becomes $du$, giving $\int u^5\,du$.`,
         b`Gunakan aturan pangkat untuk memperoleh $\frac{u^6}{6}+C$. Kembalikan $u$ ke bentuk $x$.
          Use the power rule to get $\frac{u^6}{6}+C$. Substitute back for $u$.`],
        b`$\frac{(x^2+4)^6}{6}+C$.
          $\frac{(x^2+4)^6}{6}+C$.`),
      q(b`Ubah dua batas
        Change both bounds`,
        b`Hitung $\displaystyle\int_0^1\frac{6x}{1+3x^2}\,dx$. Tulis batas baru setelah substitusi.
        Evaluate $\displaystyle\int_0^1\frac{6x}{1+3x^2}\,dx$. Write the new bounds after substitution.`,
        [b`Turunan penyebutnya sudah ada di pembilang.
          The derivative of the denominator is already in the numerator.`,
         b`Hitung nilai $1+3x^2$ di $x=0$ dan $x=1$.
          Evaluate $1+3x^2$ at $x=0$ and $x=1$.`],
        [b`Ambil $u=1+3x^2$, sehingga $du=6x\,dx$. Batas $x=0$ menjadi $u=1$, dan $x=1$ menjadi $u=4$.
          Let $u=1+3x^2$, so $du=6x\,dx$. The bound $x=0$ becomes $u=1$, and $x=1$ becomes $u=4$.`,
         b`Hitung $\int_1^4\frac1u\,du=\ln4-\ln1$.
          Evaluate $\int_1^4\frac1u\,du=\ln4-\ln1$.`],
        b`$\ln4$ dengan batas baru dari $1$ ke $4$.
          $\ln4$ with new bounds from $1$ to $4$.`),
      q(b`Batas berjalan mundur
        When the bounds run backwards`,
        b`Hitung $\displaystyle\int_0^{\pi/3}\frac{\sin(2x)}{(3+\cos(2x))^2}\,dx$. Gunakan $u=3+\cos(2x)$ dan jelaskan kenapa hasilnya positif.
        Evaluate $\displaystyle\int_0^{\pi/3}\frac{\sin(2x)}{(3+\cos(2x))^2}\,dx$. Use $u=3+\cos(2x)$ and explain why the answer is positive.`,
        [b`$du=-2\sin(2x)\,dx$. Catat faktor minusnya.
          $du=-2\sin(2x)\,dx$. Keep track of the negative factor.`,
         b`Saat $x=\frac\pi3$, gunakan $\cos\frac{2\pi}{3}=-\frac12$.
          At $x=\frac\pi3$, use $\cos\frac{2\pi}{3}=-\frac12$.`],
        [b`Batas baru berjalan dari $4$ ke $\frac52$, jadi integralnya $-\frac12\int_4^{5/2}u^{-2}\,du$.
          The new bounds go from $4$ to $\frac52$, giving $-\frac12\int_4^{5/2}u^{-2}\,du$.`,
         b`Balik batas dan serap tanda minusnya: $\frac12\int_{5/2}^4u^{-2}\,du$. Sekarang fungsi positif dan batas berjalan maju.
          Reverse the bounds to absorb the minus sign: $\frac12\int_{5/2}^4u^{-2}\,du$. The function is positive and the bounds run forwards.`,
         b`Antiturunan $u^{-2}$ adalah $-u^{-1}$. Hasilnya $\frac12(\frac25-\frac14)$.
          An antiderivative of $u^{-2}$ is $-u^{-1}$. The result is $\frac12(\frac25-\frac14)$.`],
        b`$\frac3{40}$.
          $\frac3{40}$.`)
    ]),
    section('11.3', b`Luas, perpindahan, dan jarak
      Area, displacement and distance`, b`Luas & gerak
      Area & motion`,
      b`Integral tentu membawa tanda. Untuk luas atau jarak, bagi interval saat tanda berubah. Untuk luas antara kurva, gunakan kurva atas dikurangi kurva bawah pada tiap bagian.
      A definite integral keeps the sign. For area or distance, split when the sign changes. Between curves, subtract the lower curve from the upper curve on each part.`,
      m`\text{Total area}=\int_a^b|f(x)-g(x)|\,dx`, [
      q(b`Luas dan integral bertanda
        Area and signed integral`,
        b`Pada $0\le x\le\pi$, hitung (a) $\displaystyle\int_0^\pi\cos x\,dx$ dan (b) luas total antara $y=\cos x$ dan sumbu-$x$.
        On $0\le x\le\pi$, find (a) $\displaystyle\int_0^\pi\cos x\,dx$ and (b) the total area between $y=\cos x$ and the $x$-axis.`,
        [b`Cari titik tempat kurva memotong sumbu-$x$. Di sana tanda $\cos x$ berubah.
          Find where the curve crosses the $x$-axis. That is where $\cos x$ changes sign.`,
         b`Untuk luas, kurangi hasil integral pada bagian yang berada di bawah sumbu.
          For area, subtract the integral of the part below the axis.`],
        [b`Potong di $x=\frac\pi2$. Dengan antiturunan $\sin x$, integral bagian pertama $1$ dan bagian kedua $-1$.
          Split at $x=\frac\pi2$. Using $\sin x$ as the antiderivative, the first integral is $1$ and the second is $-1$.`,
         b`Integral bertanda menjumlahkan $1+(-1)$. Untuk luas total, kedua bagian menyumbang luas sebesar $1$.
          The signed integral adds $1+(-1)$. For total area, each part contributes an area of $1$.`],
        b`(a) $0$. (b) $2$ satuan luas.
          (a) $0$. (b) $2$ square units.`, {graph:'cosArea'}),
      q(b`Saat arah gerak berbalik
        When motion changes direction`,
        b`Kecepatan partikel adalah $v(t)=e^t-2$ m/s untuk $0\le t\le\ln4$. Kapan arah gerak berubah? Hitung perpindahan dan jarak total.
        A particle has velocity $v(t)=e^t-2$ m/s for $0\le t\le\ln4$. When does it change direction? Find the displacement and total distance.`,
        [b`Cari saat $v(t)=0$. Lalu periksa tanda kecepatan sebelum dan sesudahnya.
          Solve $v(t)=0$. Check the sign of velocity before and after.`,
         b`Antiturunan $v(t)$ adalah $e^t-2t$. Untuk jarak, beri tanda minus pada integral saat $v<0$.
          An antiderivative of $v(t)$ is $e^t-2t$. For distance, negate the integral over the part where $v<0$.`],
        [b`$e^t=2$ di $t=\ln2$. Kecepatan negatif sebelumnya dan positif sesudahnya.
          $e^t=2$ at $t=\ln2$. Velocity is negative before that time and positive afterwards.`,
         b`Dengan $F(t)=e^t-2t$, perpindahan adalah $F(\ln4)-F(0)=3-4\ln2$.
          With $F(t)=e^t-2t$, displacement is $F(\ln4)-F(0)=3-4\ln2$.`,
         b`Jarak bagian pertama $F(0)-F(\ln2)=2\ln2-1$. Jarak bagian kedua $F(\ln4)-F(\ln2)=2-2\ln2$.
          The first distance is $F(0)-F(\ln2)=2\ln2-1$. The second is $F(\ln4)-F(\ln2)=2-2\ln2$.`],
        b`Berbalik di $t=\ln2$ s. Perpindahan $3-4\ln2$ m dan jarak total $1$ m.
          Direction changes at $t=\ln2$ s. Displacement is $3-4\ln2$ m and total distance is $1$ m.`, {graph:'velocity'}),
      q(b`Kurva atas berganti
        The upper curve changes`,
        b`Tentukan luas antara $y=\sin x$ dan $y=\cos x$ untuk $0\le x\le\frac\pi2$. Tunjukkan di mana urutan kedua kurva berubah.
        Find the area between $y=\sin x$ and $y=\cos x$ for $0\le x\le\frac\pi2$. Show where the order of the curves changes.`,
        [b`Di titik potong, $\sin x=\cos x$. Bandingkan kedua fungsi dekat $x=0$.
          At the crossing, $\sin x=\cos x$. Compare the two functions near $x=0$.`,
         b`Gunakan $\cos x-\sin x$ pada bagian pertama, lalu tukar urutannya setelah titik potong.
          Use $\cos x-\sin x$ on the first part, then reverse the order after the crossing.`],
        [b`Kedua kurva bertemu di $x=\frac\pi4$. Kosinus di atas sebelum titik itu, lalu sinus di atas sesudahnya.
          The curves cross at $x=\frac\pi4$. Cosine is above before that point, and sine is above afterwards.`,
         b`Luas kiri adalah $[\sin x+\cos x]_0^{\pi/4}=\sqrt2-1$.
          The left area is $[\sin x+\cos x]_0^{\pi/4}=\sqrt2-1$.`,
         b`Luas kanan adalah $[-\cos x-\sin x]_{\pi/4}^{\pi/2}=\sqrt2-1$.
          The right area is $[-\cos x-\sin x]_{\pi/4}^{\pi/2}=\sqrt2-1$.`],
        b`Luas total $2(\sqrt2-1)$.
          The total area is $2(\sqrt2-1)$.`, {graph:'between'})
    ]),
    section('11.4', b`Integral parsial dan pecahan parsial
      Integration by parts and partial fractions`, b`Dua teknik integral
      Two integration methods`,
      b`Untuk integral parsial, pilih $u$ yang lebih sederhana setelah diturunkan. Untuk pecahan parsial, faktorkan penyebut dan uraikan menjadi pecahan yang lebih mudah diintegralkan.
      For integration by parts, choose a $u$ that simplifies when differentiated. For partial fractions, factor the denominator and split the fraction into easier pieces.`,
      m`\int u\,dv=uv-\int v\,du`, [
      q(b`Pilih faktor yang menyederhana
        Choose the factor that simplifies`,
        b`Gunakan integral parsial untuk menghitung $\displaystyle\int x\cos(2x)\,dx$.
        Use integration by parts to evaluate $\displaystyle\int x\cos(2x)\,dx$.`,
        [b`Pilih faktor yang menjadi konstanta setelah diturunkan.
          Choose the factor that becomes constant when differentiated.`,
         b`Jika $dv=\cos(2x)\,dx$, maka $v=\frac12\sin(2x)$.
          If $dv=\cos(2x)\,dx$, then $v=\frac12\sin(2x)$.`],
        [b`Ambil $u=x$, sehingga $du=dx$. Integralkan $dv=\cos(2x)\,dx$ untuk memperoleh $v=\frac12\sin(2x)$.
          Let $u=x$, so $du=dx$. Integrate $dv=\cos(2x)\,dx$ to obtain $v=\frac12\sin(2x)$.`,
         b`Rumus memberi $\frac{x}{2}\sin(2x)-\frac12\int\sin(2x)\,dx$.
          The formula gives $\frac{x}{2}\sin(2x)-\frac12\int\sin(2x)\,dx$.`,
         b`Integral sinus memberi $-\frac12\cos(2x)$. Dua tanda minus membuat suku terakhir positif.
          The sine integral gives $-\frac12\cos(2x)$. The two minus signs make the last term positive.`],
        b`$\frac{x}{2}\sin(2x)+\frac14\cos(2x)+C$.
          $\frac{x}{2}\sin(2x)+\frac14\cos(2x)+C$.`),
      q(b`Uraikan lalu integralkan
        Split the fraction, then integrate`,
        b`Hitung $\displaystyle\int_0^1\frac{3x+5}{(x+1)(x+2)}\,dx$ dengan menguraikan integran menjadi pecahan parsial.
        Evaluate $\displaystyle\int_0^1\frac{3x+5}{(x+1)(x+2)}\,dx$ by writing the integrand in partial fractions.`,
        [b`Tulis bentuk $\frac A{x+1}+\frac B{x+2}$.
          Start with $\frac A{x+1}+\frac B{x+2}$.`,
         b`Kalikan dengan penyebut bersama. Pada persamaan pembilang, $x=-1$ dan $x=-2$ membantu mencari konstanta.
          Multiply by the common denominator. In the numerator equation, $x=-1$ and $x=-2$ help find the constants.`],
        [b`Persamaan pembilangnya $3x+5=A(x+2)+B(x+1)$. Di $x=-1$ diperoleh $A=2$. Di $x=-2$ diperoleh $B=1$.
          The numerator equation is $3x+5=A(x+2)+B(x+1)$. At $x=-1$ get $A=2$. At $x=-2$ get $B=1$.`,
         b`Antiturunannya $2\ln(x+1)+\ln(x+2)$ pada interval $[0,1]$.
          An antiderivative is $2\ln(x+1)+\ln(x+2)$ on $[0,1]$.`,
         b`Masukkan batas atas lalu kurangi batas bawah: $2\ln2+\ln3-\ln2$.
          Evaluate the upper bound and subtract the lower bound: $2\ln2+\ln3-\ln2$.`],
        b`$\ln6$.
          $\ln6$.`),
      q(b`Logaritma menjadi lebih sederhana
        Simplify a logarithm by differentiating`,
        b`Hitung $\displaystyle\int_1^e\frac{\ln x}{x^2}\,dx$. Jelaskan pilihan $u$ dan $dv$.
        Evaluate $\displaystyle\int_1^e\frac{\ln x}{x^2}\,dx$. Explain your choice of $u$ and $dv$.`,
        [b`Menurunkan $\ln x$ mengubahnya menjadi satu pangkat dari $x$.
          Differentiating $\ln x$ turns it into a single power of $x$.`,
         b`Jika $dv=x^{-2}\,dx$, berapa $v$? Perhatikan tanda minus di rumus.
          If $dv=x^{-2}\,dx$, what is $v$? Watch the minus sign in the formula.`],
        [b`Ambil $u=\ln x$ dan $dv=x^{-2}\,dx$. Maka $du=\frac1x\,dx$ dan $v=-\frac1x$. Integral sisanya hanya memuat pangkat $x$.
          Let $u=\ln x$ and $dv=x^{-2}\,dx$. Then $du=\frac1x\,dx$ and $v=-\frac1x$. The remaining integrand is a power of $x$.`,
         b`Hasilnya $[-\frac{\ln x}{x}]_1^e+\int_1^e x^{-2}\,dx=[-\frac{\ln x+1}{x}]_1^e$.
          This gives $[-\frac{\ln x}{x}]_1^e+\int_1^e x^{-2}\,dx=[-\frac{\ln x+1}{x}]_1^e$.`,
         b`Nilai di batas atas $-\frac2e$ dan di batas bawah $-1$.
          The values at the upper and lower bounds are $-\frac2e$ and $-1$.`],
        b`$1-\frac2e$.
          $1-\frac2e$.`)
    ]),
    section('mixed', b`Soal campuran
      Mixed practice`, b`Soal campuran
      Mixed practice`,
      b`Kenali bentuk fungsi, pilih metode, lalu cek hasilnya. Tulis alasan untuk perubahan tanda dan tunjukkan langkah yang menghubungkan tiap bagian.
      Identify the form, choose a method, and check your result. Explain changes of sign and show how one part leads to the next.`,
      '', [
      q(b`Gelombang yang mereda
        A fading wave`,
        b`Diketahui $f(x)=e^{-x}\sin x$ pada $0\le x\le\frac\pi2$. (a) Tunjukkan $f'(x)=e^{-x}(\cos x-\sin x)$. (b) Cari koordinat titik tertinggi dan jelaskan kenapa itu maksimum pada interval ini. (c) Cari garis singgung di $x=0$.
        Let $f(x)=e^{-x}\sin x$ on $0\le x\le\frac\pi2$. (a) Show $f'(x)=e^{-x}(\cos x-\sin x)$. (b) Find the highest point and explain why it is a maximum on the interval. (c) Find the tangent at $x=0$.`,
        [b`Ini hasil kali. Turunkan kedua faktor secara terpisah sebelum menggabungkannya.
          This is a product. Differentiate each factor before combining them.`,
         b`Faktor eksponen positif. Cari tempat sinus dan kosinus bernilai sama.
          The exponential factor is positive. Find where sine and cosine are equal.`],
        [b`(a) Aturan hasil kali memberi $-e^{-x}\sin x+e^{-x}\cos x$.
          (a) The product rule gives $-e^{-x}\sin x+e^{-x}\cos x$.`,
         b`(b) $f'$ positif sebelum $\frac\pi4$ dan negatif sesudahnya karena urutan kosinus dan sinus bertukar. Maka maksimum tercapai di $x=\frac\pi4$.
          (b) $f'$ is positive before $\frac\pi4$ and negative after because cosine and sine swap order. So the maximum occurs at $x=\frac\pi4$.`,
         b`(c) $f(0)=0$ dan $f'(0)=1$. Garis singgung melalui titik asal dengan gradien $1$.
          (c) $f(0)=0$ and $f'(0)=1$. The tangent passes through the origin with slope $1$.`],
        b`(b) Titik tertinggi $(\frac\pi4,\frac{e^{-\pi/4}}{\sqrt2})$. (c) Garis singgung $y=x$.
          (b) Highest point $(\frac\pi4,\frac{e^{-\pi/4}}{\sqrt2})$. (c) Tangent $y=x$.`),
      q(b`Dari turunan kembali ke integral
        From derivative back to integral`,
        b`Misalkan $g(x)=\ln(1+x^2)$. (a) Cari $g'(x)$ dan garis singgung di $x=1$. (b) Gunakan $g'(x)$ untuk menghitung $\displaystyle\int_0^1\frac{x}{1+x^2}\,dx$.
        Let $g(x)=\ln(1+x^2)$. (a) Find $g'(x)$ and the tangent at $x=1$. (b) Use $g'(x)$ to evaluate $\displaystyle\int_0^1\frac{x}{1+x^2}\,dx$.`,
        [b`Turunkan fungsi luar logaritma, lalu kalikan dengan turunan $1+x^2$.
          Differentiate the outer logarithm, then multiply by the derivative of $1+x^2$.`,
         b`Bandingkan pembilang pada integral dengan pembilang $g'(x)$.
          Compare the numerator of the integrand with that of $g'(x)$.`],
        [b`(a) $g'(x)=\frac{2x}{1+x^2}$. Gradien di $x=1$ adalah $1$ dan tingginya $\ln2$.
          (a) $g'(x)=\frac{2x}{1+x^2}$. The slope at $x=1$ is $1$, and the height is $\ln2$.`,
         b`(b) Integran sama dengan $\frac12g'(x)$. Maka integralnya $\frac12[g(1)-g(0)]=\frac12(\ln2-\ln1)$.
          (b) The integrand is $\frac12g'(x)$. So the integral is $\frac12[g(1)-g(0)]=\frac12(\ln2-\ln1)$.`],
        b`(a) $y=x-1+\ln2$. (b) $\frac12\ln2$.
          (a) $y=x-1+\ln2$. (b) $\frac12\ln2$.`),
      q(b`Dari kecepatan ke posisi
        From velocity to position`,
        b`Kecepatan sebuah benda adalah $v(t)=(t-1)e^t$ m/s untuk $0\le t\le2$. (a) Tunjukkan $F(t)=(t-2)e^t$ adalah antiturunan $v$. (b) Hitung perpindahan. (c) Hitung jarak total dan jelaskan kenapa hasil (b) dan (c) berbeda.
        An object has velocity $v(t)=(t-1)e^t$ m/s for $0\le t\le2$. (a) Show that $F(t)=(t-2)e^t$ is an antiderivative of $v$. (b) Find the displacement. (c) Find the total distance and explain why (b) and (c) differ.`,
        [b`Untuk (a), turunkan $F$ dengan aturan hasil kali.
          For (a), differentiate $F$ with the product rule.`,
         b`Untuk jarak, cari kapan $t-1$ berubah tanda. Hitung integral tiap bagian secara terpisah.
          For distance, locate the sign change of $t-1$. Evaluate the integral on each part separately.`],
        [b`(a) $F'(t)=e^t+(t-2)e^t=(t-1)e^t$. Di tiga titik pembatas, $F(0)=-2$, $F(1)=-e$, dan $F(2)=0$.
          (a) $F'(t)=e^t+(t-2)e^t=(t-1)e^t$. At the three bounds, $F(0)=-2$, $F(1)=-e$, and $F(2)=0$.`,
         b`(b) Perpindahan $F(2)-F(0)=2$.
          (b) Displacement is $F(2)-F(0)=2$.`,
         b`(c) Benda bergerak ke arah negatif sampai $t=1$, lalu ke arah positif. Jarak menjumlahkan kedua besar perpindahan: $(e-2)+e$.
          (c) The object moves in the negative direction up to $t=1$, then in the positive direction. Distance adds both magnitudes: $(e-2)+e$.`],
        b`(b) $2$ m. (c) $(2e-2)$ m.
          (b) $2$ m. (c) $(2e-2)$ m.`)
    ])
  ];
})();
