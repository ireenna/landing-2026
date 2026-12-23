/* Лише для Samsung Internet: його темний режим перефарбовує кольори, але не картинки.
   Тому бордові написи й цифри малюємо кольором крізь маску з тієї ж картинки: у світлому режимі вони бордові, у темному світлішають. */
(function(){
  var NS='http://www.w3.org/2000/svg', W='#6B1A2C';
  function ink(url,w,h){
    /* великі елементи браузер вважає тлом і не освітлює, тому напис складаємо з малих, по 36 px, з нахлистом */
    var s=document.createElement('span'), m='url("'+url+'") center/100% 100% no-repeat', x, y, c, r;
    for(x=0;x<w;x+=36) for(y=0;y<h;y+=36){
      c=document.createElementNS(NS,'svg'); r=document.createElementNS(NS,'rect');
      c.style.cssText='position:absolute;width:37px;height:37px;left:'+x+'px;top:'+y+'px';
      r.setAttribute('width',37); r.setAttribute('height',37); r.setAttribute('fill',W); c.appendChild(r); s.appendChild(c);
    }
    s.style.webkitMask=m; s.style.mask=m; return s;
  }
  function load(url,f){ var i=new Image(); i.onload=f; i.src=url; }
  var P=['display','position','left','top','right','bottom','width','height','margin','transform','zIndex','opacity'];
  document.querySelectorAll('img[src*="titles/sloop_"],img.tm-numimg').forEach(function(i){
    if(/_rozh|_light/.test(i.src)) return;
    load(i.src,function(){
      function go(){
        var c=getComputedStyle(i), s=ink(i.src,parseFloat(c.width)||i.width,parseFloat(c.height)||i.height);
        P.forEach(function(p){ s.style[p]=c[p]; });
        if(c.position==='static') s.style.position='relative';
        if(c.display==='inline') s.style.display='inline-block';
        s.style.overflow='hidden';
        if(i.alt){ s.setAttribute('role','img'); s.setAttribute('aria-label',i.alt); }
        i.replaceWith(s);
      }
      i.loading='eager'; i.complete&&i.naturalWidth ? go() : i.addEventListener('load',go,{once:true});
    });
  });
  document.querySelectorAll('.tag:not(.wine) .tag-num').forEach(function(n){
    var u=n.style.backgroundImage.replace(/^url\(["']?|["']?\)$/g,'');
    load(u,function(){ var s=ink(u,n.offsetWidth,n.offsetHeight); s.style.cssText+=';position:relative;overflow:hidden;display:block;width:100%;height:100%'; n.style.backgroundImage='none'; n.appendChild(s); });
  });
  document.querySelectorAll('.fq-x').forEach(function(x){
    x.innerHTML='<svg viewBox="0 0 20 20" style="display:block;width:100%;height:100%"><path d="M0 10H20M10 0V20" stroke="'+(x.closest('.les')?'#F7E3E6':W)+'" stroke-width="1.3"/></svg>';
  });
})();
