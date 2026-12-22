/* Оплата monobank: просимо в сервісу Іри рахунок і відкриваємо сторінку оплати */
(function(){
  var URL_CREATE='https://mono-telegram-access.irina-kbts.workers.dev/create', TIMEOUT=10000, ATTEMPTS=2;
  var buttons=document.querySelectorAll('[data-pay]'), toast=document.getElementById('toast'), busy=false, toastTimer, resetTimer;
  if(!buttons.length) return;
  function sleep(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
  function setBusy(v){ busy=v; buttons.forEach(function(b){ b.classList.toggle('is-loading',v); b.setAttribute('aria-busy',String(v)); }); }
  function showError(t){ toast.textContent=t; toast.classList.add('is-visible'); clearTimeout(toastTimer); toastTimer=setTimeout(function(){ toast.classList.remove('is-visible'); },5000); }
  function isSafe(u){ try{ return new URL(u).protocol==='https:'; }catch(e){ return false; } }

  // повторюємо лише збої мережі, таймаут, 429 і 5xx
  async function createInvoice(){
    var last;
    for(var n=1;n<=ATTEMPTS;n++){
      var c=new AbortController(), t=setTimeout(c.abort.bind(c),TIMEOUT);
      try{
        var r=await fetch(URL_CREATE,{method:'POST',cache:'no-store',credentials:'omit',signal:c.signal});
        if(r.ok){ var d=await r.json(); if(isSafe(d.pageUrl)) return d.pageUrl; last=new Error('Invalid response'); }
        else if(r.status<500&&r.status!==429) throw Object.assign(new Error('HTTP '+r.status),{fatal:true});
        else last=new Error('HTTP '+r.status);
      }catch(e){ if(e.fatal) throw e; last=e; }
      finally{ clearTimeout(t); }
      if(n<ATTEMPTS) await sleep(400);
    }
    throw last;
  }

  buttons.forEach(function(b){ b.addEventListener('click',async function(e){
    e.preventDefault();
    if(busy) return;
    setBusy(true);
    try{
      location.assign(await createInvoice());
      resetTimer=setTimeout(function(){ setBusy(false); },15000);
    }catch(err){
      console.error('MonoPay create failed:',err);
      setBusy(false);
      showError('не вдалося відкрити оплату. спробуй ще раз');
    }
  }); });

  // «назад» зі сторінки оплати: кнопка знову активна
  addEventListener('pageshow',function(e){ if(e.persisted){ clearTimeout(resetTimer); setBusy(false); } });
})();
