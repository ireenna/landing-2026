/* Перлини на стику відгуків і «Програми» (22.12). Перлини — ті самі, що в seam.js.
   LINES — нитки в координатах телефона (ширина 375), 0 по висоті = верхній край «Програми».
   Варіанти: хвиля — prog-pearls_v4_wave.js, рівна смуга — prog-pearls_v5_line.js. */
(function(){
  const even = l => {                      /* рівномірні точки кожні 3 px, щоб перлини лягали рівно */
    const r = [l[0]]; let d = 0;
    for (let i = 1; i < l.length; i++){
      let a = l[i-1], b = l[i], seg = Math.hypot(b[0]-a[0], b[1]-a[1]), t = 3 - d;
      while (t <= seg){ r.push([a[0]+(b[0]-a[0])*t/seg, a[1]+(b[1]-a[1])*t/seg]); t += 3; }
      d = seg - (t - 3);
    }
    return r.map(p => [Math.round(p[0]*10)/10, Math.round(p[1]*10)/10]);
  };
  /* нитка, яку намалював Олександр (22.12); UP — на скільки px піднято */
  const UP = 8, HIS = [[-10,-.2],[-1,-.2],[1.9,-.1],[2.2,5.9],[2.7,11.9],[3.3,17.8],[4.4,23.7],[5.8,29.6],[7.4,35.4],[9.1,41.1],[10.5,46.9],[11.4,52.9],[12.1,58.8],[12.8,64.8],[14.1,70.6],[15.4,76.5],[16.5,82.4],[17.3,85.3],[18.3,88.1],[19.8,90.7],[21.7,93],[24.3,94.4],[27.2,95],[30.2,95.1],[33.2,95],[36.2,94.4],[38.9,93.3],[41.3,91.4],[43.3,89.2],[45,86.7],[48,81.6],[50.9,76.3],[53.6,71],[56.1,65.5],[58.5,60],[60.6,54.4],[62.9,48.8],[65.2,43.3],[67.5,37.7],[69.4,32.1],[71.2,26.3],[73,20.6],[74.4,14.8],[75.3,8.8],[75.7,5.9],[76.7,3.1],[79.6,2.9],[82.3,4.2],[87.6,6.9],[93.1,9.2],[98.8,11.1],[107.4,13.7],[116.3,15.3],[128.2,16.9],[140,18.8],[151.9,20.8],[163.6,23.4],[175.2,26.4],[187,28.6],[198.8,30.4],[210.7,32.3],[222.5,34.2],[234.5,35.5],[246.4,36.5],[285.4,36.5],[300.4,36],[312.4,35],[324.3,33.5],[336.1,31.4],[347.9,29.2],[359.4,25.9],[371,22.8],[382.2,19],[396,13.5]];
  const LINES = [even(HIS.map(p => [p[0], p[1]-UP]))], SIZE = 11;
  const sec = document.getElementById('program');
  if (!sec || !window.seamStrand) return;
  const wrap = document.createElement('div'); wrap.className = 'seam seam-prog'; wrap.setAttribute('aria-hidden', 'true');
  wrap.style.clipPath = 'inset(-600px 0 -3000px 0)';
  sec.parentNode.insertBefore(wrap, sec);
  function draw(){
    const s = sec.offsetWidth / 375;
    wrap.innerHTML = LINES.filter(l => l.length > 1).map(l => window.seamStrand(l.map(p => [p[0]*s, p[1]*s]), SIZE*s)).join('');
  }
  let lastW = 0;
  function render(){ const W = sec.offsetWidth; if (W === lastW) return; lastW = W; draw(); }
  render(); addEventListener('resize', render);
})();
