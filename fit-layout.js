/* Розкладка блоку «Цей інтенсив для тебе, якщо…» (ярлички на шторі).
   Усі числа — у cqw, тобто у відсотках від ширини полотна .fit-art (як у «Що всередині»).
   photo: x/y — лівий верхній кут фото, w — ширина фото (висота рахується сама з пропорцій 1800×1500).
   h — висота блоку. tags: x/y — лівий верхній кут ярличка, w — ширина, r — поворот у градусах.
   Сайт бере розкладку з редактора (localStorage), якщо вона збережена на цій же версії, інакше FIT_DEFAULT. */
const FIT_KEY = 'hr-fit-layout-v1';
const FIT_VERSION = '2026-12-18-b';
const FIT_PHOTO_AR = 1500 / 1800;

const FIT_DEFAULT = {  /* розкладка Олександра з редактора, 18.12 */
  h: 284,
  photo: { x: -100, y: 1.3, w: 340.8 },
  tags: [
    { x: -1.2, y: 50.5,  w: 48,   r: -3 },
    { x: 56.2, y: 45.1,  w: 44,   r: 2.5 },
    { x: 22.2, y: 93.5,  w: 47.5, r: 2 },
    { x: -4,   y: 135.8, w: 45.5, r: -2.5 },
    { x: 25.8, y: 171.6, w: 46.5, r: -2 },
    { x: -3.9, y: 219.2, w: 49.5, r: -10 }
  ]
};

function fitLoad(){
  try{
    const s = JSON.parse(localStorage.getItem(FIT_KEY));
    if (s && s.v === FIT_VERSION && s.layout && s.layout.tags) return s.layout;
  }catch(e){}
  return JSON.parse(JSON.stringify(FIT_DEFAULT));
}

function fitSave(layout){
  localStorage.setItem(FIT_KEY, JSON.stringify({ v: FIT_VERSION, layout }));
}

function fitApply(doc, L){
  const inn = doc.querySelector('.fit-in'); if (!inn) return;
  inn.style.height = L.h + 'cqw';
  const ph = inn.querySelector('.fit-photo');
  ph.style.left = L.photo.x + 'cqw';
  ph.style.top = L.photo.y + 'cqw';
  ph.style.width = L.photo.w + 'cqw';
  ph.style.height = (L.photo.w * FIT_PHOTO_AR) + 'cqw';
  inn.querySelectorAll('.tag').forEach((t, i) => {
    const g = L.tags[i]; if (!g) return;
    t.style.setProperty('--x', g.x);
    t.style.setProperty('--y', g.y);
    t.style.setProperty('--r', g.r);
    t.style.setProperty('--w', g.w);
  });
}

/* ПК: скільки місця є збоку від полотна (у cqw) — щоб розсунуті вліво ярлички не вилазили за екран */
function fitSide(doc){
  const art = doc.querySelector('.fit-art'), sec = doc.querySelector('.fit'); if (!art || !sec) return;
  const a = art.getBoundingClientRect().width, s = sec.getBoundingClientRect().width;
  doc.querySelector('.fit-in').style.setProperty('--side', ((s - a) / 2 / a * 100).toFixed(2));
}

if (typeof document !== 'undefined' && document.querySelector('.fit-in')){
  fitApply(document, fitLoad());
  fitSide(document);
  addEventListener('resize', () => fitSide(document));
}
