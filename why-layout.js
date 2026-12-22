/* Розкладка вставок блоку «чому саме цей інтенсив?».
   Редагується в why_editor.html (зберігається в localStorage, сайт підхоплює одразу).
   Коли Олександр надсилає «WHY {...}» — переносимо в WHY_DEFAULT і піднімаємо WHY_VERSION. */
(function(){
  const WHY_KEY = 'hr-why-layout-v1', WHY_VERSION = '2026-12-23-d';
  const WHY_DEFAULT = {"items":{"pubmed3":{"dx":0.8,"dy":2.4,"r":0,"s":0.97,"z":3},"pubmed1":{"dx":-0.7,"dy":13.9,"r":0,"s":1,"z":3},"pubmed2":{"dx":1.8,"dy":-0.5,"r":0,"s":1},"reliz":{"dx":0,"dy":0,"r":0,"s":0.94},"patent":{"dx":-1.6,"dy":-4.8,"r":0,"s":0.94},"polytsia":{"dx":0,"dy":-0.3,"r":0,"s":0.91},"rozbir":{"dx":-0.2,"dy":-5.6,"r":0,"s":0.94},"tablytsia":{"dx":-0.2,"dy":2.6,"r":0,"s":0.94},"arkush":{"dx":-1.6,"dy":0.2,"r":7,"s":1},"zatysk":{"dx":0.5,"dy":0.4,"r":0,"s":1},"bulavka":{"dx":76.9,"dy":-0.1,"r":9,"s":1}},"line":{"s":[[[1.7,29.1],[2.7,31.3],[3.6,32.4],[6.6,34.3],[11.1,35.5],[20,36.7],[23.4,38.1],[25,39.8],[25.4,41.5],[25.3,42.2],[24.7,43],[24.1,43.3],[23.2,43.2],[22.3,42.3],[22.5,41],[23.9,39.9],[25.8,39.5],[30,40.1],[34.6,42.2],[37.8,44.8],[40.4,47.9],[42.4,51.8],[44.9,58.1]],[[48,77.8],[47.2,80.3],[45.7,83.1],[44.1,85.2],[42.1,87.1],[39.9,88.3],[38.1,88.5],[37,87.8],[36.9,86.6],[37.7,86.1],[38.5,86.5],[39.1,87.4],[39.4,88.8],[38.9,91],[36.8,94],[32.1,97.9],[22.8,103.6]],[[27.3,124.6],[32.5,126.5],[37.1,129.1],[41.9,132.6],[45.3,135.9],[47.5,138.8],[49.1,142.1],[49.8,145.6],[49.9,150]],[[54.2,173.3],[54.4,175.5],[54.1,176.8],[52.9,178.9],[51.8,179.7],[50.2,180.3],[49,180.1],[48.6,179.5],[49.4,178.9],[50.4,178.9],[51.4,179.5],[52.2,180.6],[52.6,182.8],[51.7,186],[49.7,188.8],[45.4,192.8],[43.3,195.2],[42.2,197.3],[41.5,200.1]],[[8.9,6.2],[10.3,3.6],[11.7,2.4],[13.9,1.5],[17.3,0.8],[26.3,0.3],[29.7,-0.7],[32.7,-2.9],[33.9,-4.4],[35.1,-6.7]]],"o":0.38,"w":0.9,"b":0},"pick":{"kutyk":"kutyk-merezhyvo.png"},"photo":{"w":76,"ar":1.16,"z":104.4,"x":0,"y":-23.2},"note":{"edge":"fest","r":4,"g":8,"bg":"#f1eae3","tx":"#F5ECE7","fr":0,"fi":4,"f2":0,"rot":-2.25,"op":0.96,"sh":1,"fs":14.5,"fw":800,"mx":2,"py":11,"px":14,"rrot":2.25,"rdx":-1,"rdy":-1,"rw":8,"rpy":19,"ndx":-2,"ndy":5.5,"cop":1}};  /* розкладка й лінія Олександра 22.12 */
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
