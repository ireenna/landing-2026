/* Старі браузери (iPhone з iOS 15 і нижче, Chrome до 105) не знають одиниці cqw, і вставки на сайті роз'їхалися б.
   Лише для них: беремо style.css і рахуємо cqw у пікселях від ширини блоку-контейнера. Сучасні цей файл не вантажать. */
(function(){
  var BOX='.tm-card,.fit-art,.p1,.iba,.pen-anchor,.how-art,.why .why-list,.why .wrap,.faq';
  function unit(el){ var p=el&&el.parentElement, b=p&&p.closest(BOX); return (b?b.clientWidth:document.body.clientWidth)/100; }
  function px(s,u){ return s.replace(/(-?\d*\.?\d+)cqw/g,function(_,n){ return +(n*u).toFixed(3)+'px'; }); }
  var link=document.querySelector('link[href*="style.css"]'); if(!link) return;
  fetch(link.href).then(function(r){ return r.text(); }).then(function(css){
    var base=link.href.replace(/[^\/]*$/,'');
    css=css.replace(/\/\*[\s\S]*?\*\//g,'').replace(/url\((["']?)(?!data:|["']|#)([^)"']+)\1\)/g,'url("'+base+'$2")');
    css=css.replace(/([^{}]+)\{([^{}]*cqw[^{}]*)\}/g,function(_,sel,body){
      var el=null;
      try{ el=document.querySelector(sel.replace(/::?(before|after|-webkit-[\w-]+)/g,'')); }catch(e){}
      var u=unit(el);
      return sel+'{'+px(body,u).replace(/calc\(([^;]*?)\*\s*1cqw/g,'calc($1*'+u+'px')+'}';
    });
    var st=document.createElement('style'); st.textContent=css; link.after(st); link.disabled=true;
    document.querySelectorAll('[style*="cqw"]').forEach(function(e){ e.setAttribute('style',px(e.getAttribute('style'),unit(e))); });
    dispatchEvent(new Event('resize'));
  }).catch(function(){});
})();
