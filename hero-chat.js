/* Перший екран: «живі» коментарі (21.12).
   При завантаженні по черзі з'являються три коментарі. Потім знизу Іра «друкує…»
   (крапки на рівні низу її відповіді) і відповідає; коментарі стоять на місці. Програється один раз і зупиняється.
   Боки чергуються: білий зліва, рожевий справа. Без JS або з prefers-reduced-motion
   лишаються три статичні коментарі з HTML. */
(function(){
  var stage = document.querySelector('.hero-stage');
  if(!stage) return;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Поява сторінки: усе приховане, крім паперу; далі по черзі (див. style.css «Поява сайту»)
  var root = document.documentElement;
  root.classList.add('intro');
  setTimeout(function(){ root.classList.add('intro-stage'); }, 60);
  var revealed = false;
  function reveal(){
    if(revealed) return; revealed = true;
    root.classList.add('intro-stage', 'intro-go');
    setTimeout(function(){ root.classList.remove('intro', 'intro-stage', 'intro-go'); }, 2600);
  }
  // людина вже гортає чи тисне — показуємо все одразу, не змушуємо чекати
  ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function(ev){
    window.addEventListener(ev, reveal, { once: true, passive: true });
  });
  setTimeout(reveal, 4500);   // запобіжник

  var SLOTS = [189, 248, 288, 347];    // висоти місць (px у 375-макеті); четверте — відповідь Іри
  var IRA = 'знайомо 🤍 давай розберемося, що підходить саме тобі';   // відповідь Іри наприкінці
  var IRA_HTML = '<small>Іра</small><span class="hc-t">' + IRA + '</span>';
  var first = [].slice.call(stage.querySelectorAll('.msg'));
  var pool = first.map(function(m){ return m.querySelector('.hc-t').textContent.trim(); });
  first.forEach(function(m){ m.remove(); });

  var live = [];      // видимі коментарі, згори донизу
  var next = 0;       // який текст наступний у pool
  var side = 0;       // 0 — зліва білий, 1 — справа рожевий

  function make(html, cls){
    var el = document.createElement('div');
    el.className = 'msg hc ' + cls + (side ? ' me' : '');
    el.innerHTML = html;
    stage.appendChild(el);
    return el;
  }
  function place(el, slot){ el.style.top = SLOTS[slot] + 'px'; }
  function show(el){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ el.classList.add('in'); }); }); }

  function addComment(){
    var el = make('<small>з коментарів</small><span class="hc-t">' + pool[next] + '</span>', 'hc-msg');
    next = (next + 1) % pool.length;
    side = 1 - side;
    place(el, live.length);
    live.push(el);
    show(el);
  }

  function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  var visible = true;
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(e){ visible = e[0].isIntersecting; }).observe(stage);
  }
  function whenVisible(){
    return new Promise(function(r){ (function chk(){ (visible && !document.hidden) ? r() : setTimeout(chk, 400); })(); });
  }

  async function run(){
    await wait(500);
    for(var i = 0; i < 3; i++){ addComment(); await wait(i < 2 ? 320 : 160); }
    reveal();      // коментарі на місці — плавно з'являється заголовок і все нижче
    await whenVisible();
    // знизу друкує Іра
    side = 1;
    var typing = make('<span class="hc-dots"><i></i><i></i><i></i></span>', 'hc-typing');
    // крапки стоять там, де буде низ відповіді Іри (вирівняні по нижньому краю)
    var probe = make(IRA_HTML, 'hc-msg hc-ira');
    var iraH = probe.offsetHeight; probe.remove();
    stage.appendChild(typing);
    typing.style.top = (SLOTS[3] + iraH - typing.offsetHeight) + 'px';
    show(typing);
    await wait(480);
    typing.classList.remove('in');
    setTimeout(function(){ typing.remove(); }, 300);
    await wait(100);
    var ira = make(IRA_HTML, 'hc-msg hc-ira');
    place(ira, 3);
    show(ira);     // Іра відповідає через ~1,9 с після відкриття; на цьому анімація зупиняється
  }
  run();
})();
