// до/після: повзунок + одноразовий показ, коли блок з'являється на екрані
document.querySelectorAll('.iba-frame').forEach(f=>{
  const r=f.querySelector('.iba-range');
  const set=v=>{f.style.setProperty('--p',v+'%'); r.value=v};
  let touched=false, anim=0;
  const stop=()=>{touched=true; cancelAnimationFrame(anim); f.classList.remove('iba-hint')};
  r.addEventListener('input',()=>{stop(); set(r.value)});   // клавіатура
  const to=x=>{ const b=f.getBoundingClientRect(); stop(); set(Math.round(Math.max(0,Math.min(100,(x-b.left)/b.width*100))*10)/10) };
  // палець: напрямок вирішується на початку руху. вбік — рухається лише повзунок і сторінка стоїть; вгору-вниз — звичайне гортання
  let sx=0, sy=0, mode='';
  f.addEventListener('touchstart',e=>{
    if(e.touches.length>1){ mode='scroll'; return }
    const t=e.touches[0], k=f.querySelector('.iba-knob').getBoundingClientRect();
    sx=t.clientX; sy=t.clientY;
    mode=Math.hypot(sx-(k.left+k.right)/2, sy-(k.top+k.bottom)/2)<k.width*.8 ? 'drag' : '';   // взялась за кружечок — одразу тягнемо
  },{passive:true});
  f.addEventListener('touchmove',e=>{
    const t=e.touches[0], dx=Math.abs(t.clientX-sx), dy=Math.abs(t.clientY-sy);
    if(!mode && dx+dy>2) mode = dx>=dy*.7 ? 'drag' : 'scroll';
    if(mode==='drag'){ if(e.cancelable) e.preventDefault(); to(t.clientX) }
  },{passive:false});
  // миша
  f.addEventListener('pointerdown',e=>{ if(e.pointerType==='touch'||e.button) return; e.preventDefault(); f.setPointerCapture(e.pointerId); to(e.clientX) });
  f.addEventListener('pointermove',e=>{ if(e.pointerType!=='touch' && f.hasPointerCapture(e.pointerId)) to(e.clientX) });
  f.addEventListener('click',e=>{ if(mode!=='scroll') to(e.clientX) });   // дотик без руху
  set(60);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // м'яко: 60 → ледь 62 → 55 (праворуч видно ~40%, у кінці ~45%)
  const keys=[[0,60],[.22,62],[1,55]], dur=1400;
  const ease=t=>(1-Math.cos(Math.PI*t))/2;
  function play(){
    f.classList.add('iba-hint'); const t0=performance.now();
    const step=now=>{ if(touched) return;
      const t=Math.min((now-t0)/dur,1);
      let i=0; while(i<keys.length-2 && t>keys[i+1][0]) i++;
      const [ta,va]=keys[i],[tb,vb]=keys[i+1], k=ease((t-ta)/(tb-ta));
      set(Math.round((va+(vb-va)*k)*10)/10);
      if(t<1) anim=requestAnimationFrame(step); else f.classList.remove('iba-hint');
    };
    anim=requestAnimationFrame(step);
  }
  const io=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting && e.intersectionRatio>=.6){ io.disconnect(); setTimeout(()=>{ if(!touched) play() },150) } }) },{threshold:[.6]});
  io.observe(f);
});
