// Програма: плавне розгортання уроків, та сама логіка, що у faq.js; відкрита лише одна картка (22.12)
(function(){
  var ease='cubic-bezier(.4,0,.2,1)', all=[].slice.call(document.querySelectorAll('.les'));

  function open(d){
    var p=d.querySelector('.les-in'), from=d.open?p.offsetHeight:0;
    if(d._anim){d._anim.cancel();d._anim=null;}
    d.classList.remove('les-closing'); d.open=true;
    d._anim=p.animate([{height:from+'px',paddingBottom:'0px',opacity:from?1:0},{height:p.scrollHeight+'px',paddingBottom:'0px',opacity:1}],{duration:440,easing:ease});
    d._anim.onfinish=function(){d._anim=null;};
  }
  function close(d){
    var p=d.querySelector('.les-in'), from=p.offsetHeight;
    if(d._anim){d._anim.cancel();d._anim=null;}
    d.classList.add('les-closing');
    d._anim=p.animate([{height:from+'px',paddingBottom:'0px',opacity:1},{height:'0px',paddingBottom:'0px',opacity:0}],{duration:440,easing:ease,fill:'forwards'});
    d._anim.onfinish=function(){d.open=false;d.classList.remove('les-closing');d._anim.cancel();d._anim=null;};
  }
  /* сторінка під час анімації стоїть, картки складаються самі. Прокручуємо, лише якщо натиснута картка
     після закриття верхньої опинилася б за верхнім краєм екрана */
  var root=document.documentElement, tm;
  function settle(s,others){
    root.style.overflowAnchor='none'; clearTimeout(tm); tm=setTimeout(function(){root.style.overflowAnchor='';},700);
    var top=s.getBoundingClientRect().top, end=top;
    others.forEach(function(o){ if(o.getBoundingClientRect().top<top) end-=o.querySelector('.les-in').getBoundingClientRect().height; });
    if(end<16) window.scrollBy({top:end-16,behavior:'smooth'});
  }

  all.forEach(function(d){
    if(!d.querySelector('.les-in')) return;
    var s=d.querySelector('summary');
    s.addEventListener('click',function(e){
      e.preventDefault();
      if(d.open&&!d.classList.contains('les-closing')){close(d);return;}
      var others=all.filter(function(o){return o!==d&&o.open&&!o.classList.contains('les-closing');});
      if(others.length) settle(s,others);
      others.forEach(close);
      open(d);
    });
  });
})();
