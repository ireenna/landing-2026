/* Розкладка блоку «Що всередині».
   Координати — у відсотках від рожевої картки: x/y — лівий верхній кут, w — ширина, r — поворот у градусах.
   Типи: text (напис), image (фото), note (підпис з номером у кружечку), arrow (мальована стрілка).
   Сайт бере розкладку з редактора (localStorage), а якщо її немає — TM_DEFAULT. */
const TM_KEY = 'hr-inside-layout-v4';
/* Версія розкладки у файлах. Збережене в браузері береться, лише якщо зроблене на цій же версії;
   старі збереження з інших браузерів більше не перекривають файли сайту. Міняти при кожному оновленні TM_DEFAULT. */
const TM_VERSION = '2026-12-17-l';

const TM_DEFAULT = [  /* розкладка Олександра, 17.12 вечір: Sloop-заголовок, без «інтенсиву» */
  {"id": "title1", "type": "image", "frame": "lettering", "src": "img/titles/sloop_shcho.png", "alt": "Що", "x": 16, "y": 2.4, "w": 34.5, "r": 0, "clip": false, "tape": false, "ar": 1.7740384615384615},
  {"id": "title2", "type": "image", "frame": "lettering", "src": "img/titles/sloop_vseredyni.png", "alt": "всередині", "x": 41.1, "y": 10.7, "w": 52.7, "r": 0, "clip": false, "tape": false, "ar": 2.5753424657534247},
  {"id": "note1", "type": "note", "num": "1", "title": "8 відеоуроків", "sub": "від шампунів до масок", "x": 8.5, "y": 24.4, "w": 36.3, "r": 0, "size": 4.6, "align": "left"},
  {"id": "shampoo", "type": "image", "frame": "none", "src": "img/src/shampoo-page.webp?v=hq", "ar": 0.707, "crop": {"t": 6.5, "r": 1, "b": 0, "l": 1}, "x": -17.9, "y": 48.4, "w": 51.1, "r": 19.7, "clip": false, "tape": false, "fan": {"to": "products", "n": 3}},
  {"id": "phone", "type": "image", "frame": "phone", "src": "img/inside-video-wide.webp?v=hq", "x": 50, "y": 24, "w": 64, "r": 0, "clip": false, "tape": false},
  {"id": "arrow2", "type": "arrow", "variant": 2, "x": 31.5, "y": 49.8, "w": 8.6, "r": 154.4, "flip": true},
  {"id": "products", "type": "image", "frame": "none", "src": "img/src/products-page.webp?v=hq", "ar": 0.707, "crop": {"t": 4, "r": 0, "b": 0, "l": 0}, "x": -27.7, "y": 46.1, "w": 53, "r": 4, "clip": false, "tape": true},
  {"id": "note2", "type": "note", "num": "2", "title": "підбірка засобів", "sub": "під різний бюджет", "x": 44.7, "y": 47.4, "w": 42, "r": 0, "size": 4.6, "align": "left"},
  {"id": "porosity", "type": "image", "frame": "none", "src": "img/src/porosity-page.webp?v=hq", "ar": 0.9899, "crop": {"t": 12, "r": 0, "b": 0, "l": 0}, "x": 42.1, "y": 84.4, "w": 58, "r": 8.5, "clip": false, "tape": false, "fan": {"to": "guide", "n": 3}},
  {"id": "arrow1", "type": "arrow", "variant": 2, "x": 38.8, "y": 27.4, "w": 10.2, "r": 22.6, "flip": false},
  {"id": "guide", "type": "image", "frame": "none", "src": "img/src/guide-page.webp?v=hq", "ar": 0.707, "crop": {"t": 35, "r": 0, "b": 0, "l": 0}, "x": 17.3, "y": 81.5, "w": 58, "r": -2.8, "clip": false, "tape": false},
  {"id": "note3", "type": "note", "num": "3", "title": "гайд-діагностика", "sub": "твій тип і стан волосся", "x": 53.5, "y": 63.8, "w": 47, "r": 0, "size": 4.6, "align": "left"},
  {"id": "arrow3", "type": "arrow", "variant": 2, "x": 44.5, "y": 72.8, "w": 8.1, "r": 101.1, "flip": true}
];

const TM_HEART = '<svg class="tm-clip" viewBox="0 0 60 70" aria-hidden="true"><path d="M30 66 L30 30 C30 14 8 10 8 26 C8 40 30 46 30 58 C30 46 52 40 52 26 C52 10 30 14 30 30" fill="none" stroke="#a9a9ae" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* мальований кружечок навколо цифри: незамкнений, з нахлестом, як ручкою */
const TM_RING = '<svg class="tm-ring" viewBox="0 0 60 60" aria-hidden="true"><filter id="tmInk"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="1.8"/></filter><path filter="url(#tmInk)" transform="rotate(-22 30 30)" d="M43 11 C57 16 59 38 44 49 C30 58 8 53 4 37 C0 21 15 9 31 8 C38 8 44 10 49 15" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/></svg>';

/* стрілки: 1 — майже пряма, 2 — дуга, 3 — з петелькою */
const TM_ARROWS = {
  1: 'M6 32 C26 29 50 27 88 30 M74 19 C80 24 85 27 90 30 C84 33 79 37 75 43',
  2: 'M6 50 C20 22 50 10 86 22 M71 11 C77 16 82 19 88 23 C82 26 77 30 74 36',
  3: 'M6 44 C18 46 30 40 30 30 C30 20 18 20 18 30 C18 42 46 48 86 34 M72 25 C78 29 83 32 88 34 C82 37 78 41 75 47'
};

/* готові мальовані цифри в кружечках (img/num/N.png); для інших номерів — намальований кодом кружечок */
const TM_NUM_IMG = ['1','2','3'];

function tmLoad(){
  try{ const s = JSON.parse(localStorage.getItem(TM_KEY)); if (s && s.v === TM_VERSION && Array.isArray(s.layout) && s.layout.length) return s.layout; }catch(e){}
  return JSON.parse(JSON.stringify(TM_DEFAULT));
}

function tmEsc(t){ return String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

function tmElementHTML(it){
  if (it.type === 'text') return `<div class="tm-txt tm-t-${it.style}" style="font-size:${it.size}cqw;text-align:${it.align||'left'}">${tmEsc(it.text)}</div>`;
  if (it.type === 'note') return `<div class="tm-note" style="font-size:${it.size}cqw;text-align:${it.align||'left'}">`
      + (TM_NUM_IMG.includes(String(it.num)) ? `<img loading="lazy" class="tm-numimg" src="img/num/${it.num}.png" alt="${tmEsc(it.num)}" draggable="false">` : it.num ? `<span class="tm-numc">${TM_RING}<i>${tmEsc(it.num)}</i></span>` : '')
      + `<b>${tmEsc(it.title)}</b>` + (it.sub ? `<span class="tm-sub">${tmEsc(it.sub)}</span>` : '') + `</div>`;
  if (it.type === 'arrow') return `<svg class="tm-arrow" viewBox="0 0 96 60" aria-hidden="true"><path d="${TM_ARROWS[it.variant] || TM_ARROWS[1]}"/></svg>`;
  let inner;
  if (it.frame === 'phone') inner = `<div class="tm-iphone"><div class="tm-iscr"><img loading="lazy" src="${tmEsc(it.src)}" alt="" draggable="false"><span class="tm-play"></span></div><img loading="lazy" class="tm-ifrm" src="img/phone-frame.webp" alt="" draggable="false"></div>`;
  else if (it.frame === 'lettering') inner = `<img loading="lazy" class="tm-letter" src="${tmEsc(it.src)}" alt="${tmEsc(it.alt||'')}" draggable="false">`;
  else inner = `<div class="tm-frame tm-f-${it.frame||'none'}">${tmCropHTML(it)}</div>`;
  const stack = it.stack ? '<span class="tm-stack">' + '<i></i>'.repeat(Math.min(+it.stack, 6)) + '</span>' : '';
  return stack + (it.clip ? TM_HEART : '') + (it.tape ? '<span class="tm-tape"></span>' : '') + inner;
}

/* кадрування: crop = {t,r,b,l} — скільки відрізати з кожного боку, у % від картинки; ar — пропорція оригіналу (ширина/висота) */
function tmCropHTML(it){
  const img = `<img loading="lazy" src="${tmEsc(it.src)}" alt="" draggable="false">`;
  const c = it.crop;
  if (!c || !it.ar || !(c.t||c.r||c.b||c.l)) return img;
  const kw = 100 - c.l - c.r, kh = 100 - c.t - c.b;
  const ar = it.ar * kw / kh;
  return `<div class="tm-crop" style="aspect-ratio:${ar.toFixed(4)}"><img loading="lazy" src="${tmEsc(it.src)}" alt="" draggable="false" style="width:${(1e4/kw).toFixed(3)}%;height:${(1e4/kh).toFixed(3)}%;left:${(-c.l*100/kw).toFixed(3)}%;top:${(-c.t*100/kh).toFixed(3)}%"></div>`;
}

/* пропорція видимої (кадрованої) картинки: ширина/висота */
function tmShownAr(it){
  const c = it.crop;
  if (!it.ar) return 0.707;
  if (!c) return it.ar;
  return it.ar * (100 - c.l - c.r) / (100 - c.t - c.b);
}

/* віяло: it.fan = {to:'id верхнього аркуша', n:кількість}. Чисті аркуші лежать ПІД цим (нижнім) аркушем,
   а їх положення й кут — проміжні між нижнім і верхнім, тож вони стирчать у щілині між двома сторінками. */
function tmFanHTML(card, layout, it, i){
  const top = it.fan && layout.find(x => x.id === it.fan.to);
  const n = Math.min(+(it.fan && it.fan.n) || 0, 8);
  if (!top || !n) return;
  const a0 = tmShownAr(it), a1 = tmShownAr(top);
  /* «випадковість», що не змінюється між перезавантаженнями: залежить від id аркуша й номера */
  let seed = 0; for (const ch of String(it.id) + (it.fan.seed || '')) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  /* нерівні проміжки між аркушами: випадкові частки шляху від нижнього до верхнього, відсортовані */
  const ts = Array.from({length: n}, () => 0.12 + rnd() * 0.8).sort((a, b) => a - b);
  for (let k = n; k >= 1; k--){
    const t = ts[k - 1], L = (a, b) => a + (b - a) * t;
    const jr = (rnd() - 0.5) * 7;           /* додатковий поворот ±3.5° */
    const jx = (rnd() - 0.5) * 3.2, jy = (rnd() - 0.5) * 2.4;   /* зсув ±1.6% / ±1.2% */
    const jw = 1 + (rnd() - 0.5) * 0.05;    /* розмір ±2.5% */
    const sh = document.createElement('div');
    sh.className = 'tm-sheet';
    tmPlace(sh, {x: L(it.x, top.x) + jx, y: L(it.y, top.y) + jy, w: L(it.w, top.w) * jw, r: L(it.r||0, top.r||0) + jr}, i);
    sh.style.zIndex = (i + 1) * 10 - k;
    sh.innerHTML = `<i style="aspect-ratio:${L(a0, a1).toFixed(4)}"></i>`;
    card.appendChild(sh);
  }
}

function tmRender(card, layout){
  card.innerHTML = '';
  layout.forEach((it, i) => {
    if (it.fan) tmFanHTML(card, layout, it, i);
    const el = document.createElement('div');
    el.className = 'tm-el tm-el-' + it.type;
    el.dataset.id = it.id;
    tmPlace(el, it, i);
    el.innerHTML = tmElementHTML(it);
    card.appendChild(el);
  });
}

function tmPlace(el, it, i){
  el.style.left = it.x + '%';
  el.style.top = it.y + '%';
  el.style.width = it.w + '%';
  el.style.transform = `rotate(${it.r||0}deg)` + (it.flip ? ' scaleY(-1)' : '');
  el.style.zIndex = ((i ?? 0) + 1) * 10;
}
