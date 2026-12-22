/* Намисто на фінальному овалі «а далі». Дані — HOW_LAYOUT.beads (how-layout.js): нитки в частках ширини/висоти овалу.
   drape: true — кожна нитка вільно провисає між першою й останньою точкою (глибина = найнижча точка, яку намалювали). */
(function(){
  const box = document.querySelector('.how [data-k="finish"] .note.e-oval'); if (!box) return;
  const layer = document.createElement('div'); layer.className = 'oval-pearls'; layer.setAttribute('aria-hidden','true'); box.appendChild(layer);
  function drape(s){
    const A = s[0], B = s[s.length-1]; let sag = 0;
    const dx = B[0]-A[0];
    s.forEach(p => { const t = Math.abs(dx) > 1e-6 ? (p[0]-A[0])/dx : 0; sag = Math.max(sag, p[1] - (A[1] + (B[1]-A[1])*t)); });
    const out = []; for (let i = 0; i <= 60; i++){ const t = i/60; out.push([A[0]+dx*t, A[1]+(B[1]-A[1])*t + sag*4*t*(1-t)]); } return out;
  }
  function smooth(s, w){ return s.map((p,i) => { let x=0,y=0,n=0; for (let j=Math.max(0,i-w); j<=Math.min(s.length-1,i+w); j++){x+=s[j][0];y+=s[j][1];n++;} return [x/n,y/n]; }); }
  let cur = null;
  function render(){
    if (!cur) return; if (!window.seamStrand) return setTimeout(render, 100);
    const w = box.offsetWidth, h = box.offsetHeight; if (!w) return;
    layer.innerHTML = (cur.s || []).filter(s => s.length > 1).map(s => {
      let p = cur.drape ? drape(s) : smooth(s, 4);
      return window.seamStrand(p.map(q => [q[0]*w, q[1]*h]), Math.max(3, w * cur.b));
    }).join('');
  }
  window.ovalPearls = d => { cur = d; render(); };
  if (window.HOW_LAYOUT) cur = window.HOW_LAYOUT.beads;
  addEventListener('load', render); addEventListener('resize', render); render();
})();
