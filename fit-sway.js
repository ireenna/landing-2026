/* Ярлички легенько гойдаються на нитках при появі.
   Щоразу, коли ярличок виїжджає на екран (після того як повністю зникав з нього,
   напр. людина повернулась на перший екран і знову гортає вниз), він отримує один поштовх
   і, як маятник (підвішений за отвір), кілька разів хитається й завмирає приблизно за 1.5 с.
   (До 22.12 — лише перша поява: fit-sway_v7_once.js.) Вимикається при «менше руху». */
(function(){
  const fit = document.querySelector('.fit'); if (!fit) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tags = [...fit.querySelectorAll('.tag')]; if (!tags.length || !('IntersectionObserver' in window)) return;

  const live = new Set();
  let raf = 0;

  function step(){
    live.forEach(s => {
      s.v += -s.a * s.k;          /* пружина назад до рівноваги */
      s.v *= s.d;                 /* затухання */
      s.a += s.v;
      s.t.style.setProperty('--sw', s.a.toFixed(3));
      if (Math.abs(s.a) < 0.02 && Math.abs(s.v) < 0.004){ s.t.style.setProperty('--sw', 0); live.delete(s); }
    });
    raf = live.size ? requestAnimationFrame(step) : 0;
  }

  const armed = new Set(tags);                     /* ярлички, що чекають на поштовх */
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      const t = e.target;
      if (!e.isIntersecting){ armed.add(t); return; }   /* зник з екрана — наступна поява знову гойдне */
      if (e.intersectionRatio < 0.6 || !armed.has(t)) return;
      armed.delete(t);
      const i = tags.indexOf(t);
      live.forEach(s => { if (s.t === t) live.delete(s); });
      live.add({ t, a: 0, v: (i % 2 ? -1 : 1) * (0.33 + (i % 3) * 0.04), k: 0.014 + i * 0.0012, d: 0.942 });
      if (!raf) raf = requestAnimationFrame(step);
    });
  }, { threshold: [0, 0.6] });
  tags.forEach(t => io.observe(t));
})();
