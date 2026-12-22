// до/після: повзунок + одноразовий показ, коли блок з'являється на екрані
document.querySelectorAll('.iba-frame').forEach(f=>{
  const r=f.querySelector('.iba-range');
  const set=v=>{f.style.setProperty('--p',v+'%'); r.value=v};
  let touched=false, anim=0;
  r.addEventListener('input',()=>{touched=true; cancelAnimationFrame(anim); f.classList.remove('iba-hint'); set(r.value)});
  r.addEventListener('pointerdown',()=>{touched=true; cancelAnimationFrame(anim); f.classList.remove('iba-hint')});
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
