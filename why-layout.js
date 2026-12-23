/* Розкладка вставок блоку «чому саме цей інтенсив?».
   Редагується в why_editor.html (зберігається в localStorage, сайт підхоплює одразу).
   Коли Олександр надсилає «WHY {...}» — переносимо в WHY_DEFAULT і піднімаємо WHY_VERSION. */
(function(){
  const WHY_KEY = 'hr-why-layout-v1', WHY_VERSION = '2026-12-23-n';
  const WHY_DEFAULT = {"items":{"pubmed3":{"dx":0,"dy":0,"r":0,"s":1,"z":3},"pubmed1":{"dx":0,"dy":0,"r":0,"s":1,"z":2},"pubmed2":{"dx":0,"dy":0,"r":0,"s":1},"reliz":{"dx":0,"dy":0,"r":0,"s":1,"z":2},"patent":{"dx":0,"dy":0,"r":0,"s":1},"polytsia":{"dx":0,"dy":0,"r":0,"s":1},"rozbir":{"dx":0,"dy":0,"r":0,"s":1},"tablytsia":{"dx":0,"dy":0,"r":0,"s":1},"arkush":{"dx":-1.6,"dy":0.2,"r":7,"s":1},"zatysk":{"dx":0.5,"dy":0.4,"r":0,"s":1},"bulavka":{"dx":76.9,"dy":-0.1,"r":9,"s":1}},"line":{"s":[[[1.8,33.4],[2.26,34.33],[2.73,35.27],[3.2,36.19],[3.69,37.11],[4.2,38.03],[4.72,38.93],[5.27,39.81],[5.85,40.68],[6.46,41.52],[7.1,42.35],[7.77,43.14],[8.48,43.9],[9.23,44.63],[10.01,45.32],[10.83,45.97],[11.68,46.57],[12.56,47.12],[13.48,47.62],[14.42,48.07],[15.38,48.47],[16.37,48.8],[17.37,49.08],[18.39,49.3],[19.42,49.46],[20.46,49.56],[21.5,49.6],[22.54,49.57],[23.58,49.47],[24.6,49.3],[25.61,49.04],[26.6,48.7],[27.54,48.25],[28.41,47.68],[29.19,46.99],[29.83,46.17],[30.29,45.24],[30.52,44.23],[30.48,43.19],[30.12,42.21],[29.48,41.4],[28.6,40.85],[27.58,40.65],[26.56,40.83],[25.67,41.36],[25.02,42.17],[24.66,43.14],[24.61,44.18],[24.85,45.19],[25.31,46.13],[25.94,46.95],[26.69,47.67],[27.53,48.3],[28.41,48.85],[29.32,49.35],[30.25,49.83],[31.18,50.3],[32.1,50.78],[33.02,51.28],[33.91,51.82],[34.79,52.38],[35.63,52.99],[36.45,53.64],[37.23,54.33],[37.98,55.05],[38.7,55.81],[39.38,56.6],[40.02,57.42],[40.64,58.26],[41.22,59.12],[41.77,60.0],[42.31,60.9],[42.81,61.81],[43.31,62.73],[43.78,63.66],[44.25,64.59],[44.71,65.52],[44.8,65.7]],[[47.76,86.87],[47.15,87.7],[46.52,88.53],[45.88,89.35],[45.21,90.14],[44.51,90.91],[43.78,91.65],[43.0,92.33],[42.18,92.97],[41.31,93.54],[40.4,94.03],[39.44,94.42],[38.44,94.71],[37.41,94.86],[36.38,94.85],[35.36,94.66],[34.4,94.26],[33.57,93.64],[32.95,92.81],[32.61,91.84],[32.64,90.8],[33.05,89.86],[33.8,89.15],[34.77,88.81],[35.8,88.9],[36.7,89.39],[37.36,90.19],[37.71,91.16],[37.74,92.19],[37.51,93.2],[37.08,94.15],[36.51,95.01],[35.84,95.81],[35.12,96.55],[34.37,97.27],[33.61,97.99],[32.87,98.71],[32.14,99.45],[31.43,100.2],[30.75,100.99],[30.09,101.79],[29.45,102.61],[28.82,103.44],[28.21,104.27],[28.06,104.48]],[[28.7,131.3],[29.17,132.22],[29.67,133.13],[30.21,134.01],[30.81,134.86],[31.48,135.64],[32.24,136.35],[33.07,136.96],[33.97,137.47],[34.93,137.87],[35.92,138.17],[36.94,138.36],[37.97,138.46],[39.0,138.51],[40.04,138.51],[41.07,138.49],[42.11,138.49],[43.14,138.53],[44.17,138.63],[45.19,138.81],[46.19,139.09],[47.14,139.49],[48.05,139.99],[48.89,140.59],[49.65,141.29],[50.33,142.07],[50.94,142.91],[51.49,143.79],[51.99,144.69],[52.46,145.62],[52.5,145.7]],[[56.12,173.13],[55.61,174.05],[55.1,174.97],[54.56,175.87],[53.99,176.75],[53.38,177.6],[52.71,178.41],[52.0,179.17],[51.22,179.88],[50.38,180.51],[49.47,181.03],[48.51,181.44],[47.49,181.69],[46.45,181.74],[45.42,181.55],[44.48,181.08],[43.74,180.35],[43.32,179.39],[43.32,178.35],[43.76,177.41],[44.58,176.76],[45.59,176.55],[46.61,176.78],[47.45,177.39],[48.03,178.27],[48.32,179.27],[48.37,180.31],[48.23,181.35],[47.96,182.37],[47.6,183.35],[47.19,184.32],[46.76,185.27],[46.3,186.21],[45.83,187.15],[45.67,187.46]],[[9.0,8.7],[9.44,7.75],[9.91,6.8],[10.43,5.89],[11.01,5.01],[11.68,4.2],[12.43,3.46],[13.27,2.83],[14.18,2.31],[15.15,1.91],[16.17,1.63],[17.21,1.47],[18.26,1.42],[19.31,1.44],[20.36,1.52],[21.4,1.64],[22.45,1.76],[23.49,1.85],[24.55,1.89],[25.6,1.85],[26.64,1.71],[27.66,1.45],[28.64,1.08],[29.57,0.58],[30.42,-0.04],[31.19,-0.75],[31.87,-1.55],[32.47,-2.42],[33.0,-3.33],[33.47,-4.27],[33.92,-5.22],[34.0,-5.4]]],"o":0.38,"w":0.9,"b":0},"pick":{"kutyk":"kutyk-merezhyvo.png"},"photo":{"w":76,"ar":1.16,"z":104.4,"x":0,"y":-23.2},"note":{"edge":"fest","r":4,"g":8,"bg":"#f1eae3","tx":"#F5ECE7","fr":0,"fi":4,"f2":0,"rot":-2.25,"op":0.96,"sh":1,"fs":14.5,"fw":800,"mx":-3,"py":16,"px":14,"rrot":2.25,"rdx":-1,"rdy":-1,"rw":3,"rpy":17,"ndx":-2,"ndy":5.5,"cop":1}};  /* розкладка й лінія Олександра 22.12 */
  let L = WHY_DEFAULT;
  try { const v = JSON.parse(localStorage.getItem(WHY_KEY) || 'null'); if (v && v.version === WHY_VERSION) L = v; } catch(e){}
  window.WHY_LAYOUT = JSON.parse(JSON.stringify(L));
  window.WHY_KEY = WHY_KEY; window.WHY_VERSION = WHY_VERSION; window.WHY_DEFAULT = WHY_DEFAULT;
  window.whyApply = function(lay){
    const box = document.querySelector('.why'); if (!box) return;
    box.querySelectorAll('[data-k]').forEach(el => { const v = lay.items[el.dataset.k];
      if (!v){ ['--dx','--dy','--rr','--ss','z-index'].forEach(p => el.style.removeProperty(p)); return; }
      el.style.setProperty('--dx', v.dx + 'cqw'); el.style.setProperty('--dy', v.dy + 'cqw');
      el.style.setProperty('--rr', v.r + 'deg'); el.style.setProperty('--ss', v.s);
      if (v.z) el.style.zIndex = v.z; else el.style.removeProperty('z-index'); });
    window.whyPhoto(lay); window.whyNote(lay);
    const kf = (lay.pick && lay.pick.kutyk) || 'kutyk.png';                // варіант кутиків на фото
    box.querySelectorAll('.kutyk').forEach(k => { if (getComputedStyle(k).display !== 'none' && !k.src.endsWith('/' + kf)) k.src = 'img/decor/' + kf; k.classList.toggle('lace', kf === 'kutyk-merezhyvo.png'); });
  };
  /* Фото Іри: рамка (w — % ширини блоку, ar — висота/ширина) і кадрування всередині
     (z — ширина фото у % рамки, x/y — зсув фото у % ширини рамки). Налаштовує Олександр у редакторі → «фото». */
  const PH_DEF = {w: 73.8, ar: 1.2444, z: 111.15, x: 0, y: -23.8}, PH_K = 1316/987;   // пропорція самого знімка
  window.WHY_PHOTO_DEF = Object.assign({}, PH_DEF, WHY_DEFAULT.photo || {}); window.WHY_PHOTO_K = PH_K;
  window.whyPhoto = function(lay){
    const f = document.querySelector('.why .why-photo'), im = f && f.querySelector('img'); if (!im) return;
    const p = Object.assign({}, PH_DEF, WHY_DEFAULT.photo || {}, lay.photo || {});
    f.style.width = p.w + '%'; f.style.aspectRatio = (1/p.ar).toFixed(5);
    const fw = f.offsetWidth;
    Object.assign(im.style, {width: p.z + '%', left: (p.x/100*fw).toFixed(1) + 'px', top: (p.y/100*fw).toFixed(1) + 'px', bottom: 'auto'});
  };
  addEventListener('resize', () => window.whyPhoto(window.WHY_CUR || window.WHY_LAYOUT));
  /* Нижній аркуш «тому цей інтенсив…»: налаштовує Олександр у редакторі → «аркуш» */
  const NOTE_DEF = {edge:'marka', r:4.5, g:16, bg:'#F7EEE3', tx:'#6B1A2C', fr:.55, fi:11, f2:1, rot:-1.5, op:1, sh:1, fs:16, fw:700, mx:6, py:28, px:30, rrot:-2.6, rdx:-4, rdy:1, rw:8, rpy:18, ndx:0, ndy:0, cop:1};
  window.WHY_NOTE_DEF = Object.assign({}, NOTE_DEF, WHY_DEFAULT.note || {});
  window.whyNote = function(lay){
    const n = document.querySelector('.why .why-note'), pp = n && n.querySelector('.why-paper:not(.shade-paper)'); if (!pp) return;
    /* тінь аркуша — на окремому «двійнику» без тексту: фільтр поверх тексту робив його розмитим */
    let sh = n.querySelector('.why-shade'); if (!sh){ sh = document.createElement('span'); sh.className = 'why-shade'; sh.setAttribute('aria-hidden','true'); sh.innerHTML = '<span class="why-paper shade-paper"></span>'; n.insertBefore(sh, pp); }
    const sp2 = sh.firstChild;
    const c = Object.assign({}, NOTE_DEF, WHY_DEFAULT.note || {}, lay.note || {});   // «як було» = зафіксована версія
    pp.classList.remove('e-marka','e-fest','e-plain'); pp.classList.add('e-' + c.edge);
    const sp = (k, v) => pp.style.setProperty(k, v);                       // CSS-змінні — тільки через setProperty
    sp('--r', c.r + 'px'); sp('--g', c.g + 'px'); sp('--fr', c.fr); sp('--fi', c.fi + 'px'); sp('--f2', c.f2 ? .3 : 0);
    pp.style.backgroundColor = c.bg; pp.style.padding = c.py + 'px ' + c.px + 'px ' + (c.py - 2) + 'px';
    sp2.className = 'why-paper shade-paper e-' + c.edge; ['--r','--g'].forEach(k => sp2.style.setProperty(k, pp.style.getPropertyValue(k))); sp2.style.backgroundColor = c.bg; sp2.style.opacity = c.cop; pp.style.backgroundColor = 'transparent';   // кремовий папір малює двійник позаду — його прозорість окремо від прямокутника
    n.style.transform = 'rotate(' + c.rot + 'deg)'; n.style.opacity = c.op; n.style.marginLeft = n.style.marginRight = c.mx + 'px';
    sh.style.filter = 'drop-shadow(.12cqw .28cqw .18cqw rgba(60,15,25,' + Math.min(1,.5*c.sh).toFixed(2) + ')) drop-shadow(.25cqw .9cqw 1cqw rgba(110,40,55,' + Math.min(1,.22*c.sh).toFixed(2) + '))';   // помітна тінь аркуша на бордо   // та сама тінь, що у вставок блоку (sh=1)
    n.style.filter = 'none';
    const m = pp.querySelector('.why-mark'); m.style.fontSize = c.fs + 'px'; m.style.color = c.tx;
    m.style.transform = 'rotate(' + c.rrot + 'deg) translate(' + c.rdx + 'px,' + c.rdy + 'px)';      // бордовий прямокутник
    m.style.margin = '0 ' + (-c.rw) + 'px'; m.style.padding = c.rpy + 'px 14px ' + (c.rpy + 1) + 'px';
    n.style.translate = c.ndx + 'px ' + c.ndy + 'px';
    m.querySelectorAll('b').forEach(b => { b.style.fontWeight = c.fw; b.style.color = c.tx; });
  };
  /* Розкладку зроблено в редакторі на телефоні 375 (список 335 px). На ширших екранах (ПК-колонка 420, великі телефони)
     список і нижня фраза масштабуються цілком, щоб текст, вставки й лінія не роз'їжджалися. */
  window.whyFit = function(){
    const l = document.querySelector('.why .why-list'); if (!l) return;
    const els = [l];   // нижня фраза тепер на аркуші (whyNote), її не масштабуємо — інакше злітає нахил прямокутника
    els.forEach(e => { e.style.zoom = ''; e.style.width = ''; e.style.transform = ''; e.style.transformOrigin = ''; e.style.marginBottom = ''; });
    const K = l.offsetWidth / 335, z = Math.abs(K - 1) >= .005;          // природна ширина списку на цьому екрані
    window.WHY_K = z ? K : 1; window.WHY_W = z ? 335 : l.offsetWidth;
    if (!z) return;
    els.forEach(e => { const w0 = e.offsetWidth, mb = parseFloat(getComputedStyle(e).marginBottom) || 0;
      e.style.width = (w0 / K).toFixed(2) + 'px'; e.style.transformOrigin = '0 0'; e.style.transform = 'scale(' + K.toFixed(4) + ')';
      e.style.marginBottom = (mb + e.offsetHeight * (K - 1)).toFixed(1) + 'px'; });
  };
  /* ледь помітний пунктирний «шлях» із закарлючками: від пункту до пункту і до нижньої фрази */
  window.whyPath = function(){
    const box = document.querySelector('.why .why-list'); if (!box) return;
    let svg = box.querySelector('svg.why-path');
    if (!svg){ svg = document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('class','why-path'); svg.setAttribute('aria-hidden','true');
      svg.innerHTML = '<path/>'; box.prepend(svg); }
    window.whyFit();
    const b = box.getBoundingClientRect(), K = window.WHY_K || 1;
    const cur = window.WHY_CUR || window.WHY_LAYOUT;
    if (cur && cur.line){ const pth = svg.querySelector('path'); if (cur.line.o) pth.style.stroke = 'rgba(251,246,239,' + cur.line.o + ')'; if (cur.line.w) pth.style.strokeWidth = cur.line.w; }
    if (cur && cur.line && cur.line.s && cur.line.s.length){            // лінія, намальована Олександром у редакторі
      const k = (window.WHY_W || box.offsetWidth) / 100, P = a => [a[0]*k, a[1]*k];
      let d = '';
      cur.line.s.forEach(st => { if (st.length < 2) return; const q = st.map(P);
        d += 'M' + q[0][0].toFixed(1) + ' ' + q[0][1].toFixed(1);
        for (let i = 0; i < q.length - 1; i++){ const p0 = q[i-1] || q[i], p1 = q[i], p2 = q[i+1], p3 = q[i+2] || p2;
          d += ' C' + (p1[0] + (p2[0]-p0[0])/6).toFixed(1) + ' ' + (p1[1] + (p2[1]-p0[1])/6).toFixed(1) + ' ' + (p2[0] - (p3[0]-p1[0])/6).toFixed(1) + ' ' + (p2[1] - (p3[1]-p1[1])/6).toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1); } });
      svg.querySelector('path').setAttribute('d', d);
      // міні-буси замість лінії: ті самі перлини, що на швах (seam.js), уздовж тих самих ліній
      const bs = +cur.line.b || 0; let bx = box.querySelector('.why-beads');
      svg.style.display = '';
      if (bs > 0 && window.seamStrand){ const pth = svg.querySelector('path');      // тонка ниточка, на якій тримаються рідкі буси
        pth.style.stroke = 'rgba(251,246,239,' + ((cur.line.o || .5) * .5).toFixed(2) + ')'; pth.style.strokeWidth = .5; }
      if (bs > 0 && window.seamStrand){
        if (!bx){ bx = document.createElement('div'); bx.className = 'why-beads'; bx.setAttribute('aria-hidden', 'true'); box.prepend(bx); }
        const CR = q => { const o = []; for (let i = 0; i < q.length - 1; i++){ const p0 = q[i-1] || q[i], p1 = q[i], p2 = q[i+1], p3 = q[i+2] || p2;
            for (let t = 0; t < 1; t += .125){ const t2 = t*t, t3 = t2*t;
              o.push([0,1].map(j => .5*((2*p1[j]) + (-p0[j]+p2[j])*t + (2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2 + (-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3))); } }
          o.push(q[q.length-1]); return o; };
        bx.style.opacity = cur.line.o || .5;                                   // «видимість» з редактора
        bx.innerHTML = cur.line.s.filter(st => st.length > 1).map(st => window.seamStrand(CR(st.map(P)), bs, 1)).join('');
      } else if (bx) bx.remove();
      return;
    }
    const txt = el => { const r = document.createRange(); r.selectNodeContents(el); const rs = [...r.getClientRects()].filter(x => x.width > 2);
      return {l: Math.min(...rs.map(x => x.left)) - b.left, t: Math.min(...rs.map(x => x.top)) - b.top, btm: Math.max(...rs.map(x => x.bottom)) - b.top}; };
    const ps = [...box.querySelectorAll('.ov > p')].map(txt);
    const mk = document.querySelector('.why .why-mark mark');
    if (mk){ const r = mk.getClientRects()[0]; if (r) ps.push({l: r.left - b.left + 4, t: r.top - b.top - 4, btm: 0}); }
    let d = '', dir = 1;
    for (let i = 0; i < ps.length - 1; i++){
      const x1 = ps[i].l + 6, y1 = ps[i].btm + 10, x2 = ps[i+1].l + 4, y2 = ps[i+1].t - 10;
      const mx = (x1 + x2)/2 + dir*18, my = (y1 + y2)/2, h = (my - y1)*0.6, h2 = (y2 - my)*0.6, r = 7;
      if (!d) d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1);
      d += ' C' + x1.toFixed(1) + ' ' + (y1+h).toFixed(1) + ' ' + mx.toFixed(1) + ' ' + (my-h).toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1);
      const q = -dir;                                                          // закарлючка-розчерк, як петля в прописі
      d += ' c0 9 ' + (9*q) + ' 15 ' + (15*q) + ' 8 c' + (5*q) + ' -6 ' + (-2*q) + ' -14 ' + (-9*q) + ' -8 c' + (-6*q) + ' 5 ' + (-6*q) + ' 15 ' + (-6*q) + ' 22';
      const my2 = my + 22, mx2 = mx; 
      d += ' C' + mx2.toFixed(1) + ' ' + (my2+h2*0.7).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + (y2-h2*0.7).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      if (i < ps.length - 2) d += ' M' + (ps[i+1].l + 6).toFixed(1) + ' ' + (ps[i+1].btm + 10).toFixed(1);
      dir = -dir;
    }
    svg.querySelector('path').setAttribute('d', d);
  };
  const _apply = window.whyApply;
  window.whyApply = function(lay){ window.WHY_CUR = lay; _apply(lay); setTimeout(window.whyPath, 0); };
  window.addEventListener('resize', () => window.whyPath());
  window.addEventListener('load', () => window.whyPath());
  if (document.fonts) document.fonts.ready.then(() => window.whyPath());
  const go = () => window.whyApply(window.WHY_LAYOUT);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
