// FAQ: можна відкрити кілька питань; плавне відкриття/закриття висоти й прозорості (21.12)
(function(){
  var ease='cubic-bezier(.4,0,.2,1)';
  [].forEach.call(document.querySelectorAll('.fq'),function(d){
    var p=d.querySelector('p'); if(!p) return;
    d.querySelector('summary').addEventListener('click',function(e){
      e.preventDefault();
      var closing=d.classList.contains('fq-closing');
      var willOpen=!d.open||closing;
      var from=d.open?p.getBoundingClientRect().height:0;
      if(d._anim){d._anim.cancel();d._anim=null;}
      if(willOpen){
        d.classList.remove('fq-closing'); d.open=true;
        var to=p.scrollHeight;
        d._anim=p.animate([{height:from+'px',paddingBottom:(from?18:0)+'px',opacity:from?1:0},{height:to+'px',paddingBottom:'18px',opacity:1}],{duration:520,easing:ease});
        d._anim.onfinish=function(){d._anim=null;};
      }else{
        d.classList.add('fq-closing');
        d._anim=p.animate([{height:from+'px',paddingBottom:'18px',opacity:1},{height:'0px',paddingBottom:'0px',opacity:0}],{duration:440,easing:ease,fill:'forwards'});
        d._anim.onfinish=function(){d.open=false;d.classList.remove('fq-closing');d._anim.cancel();d._anim=null;};
      }
    });
  });
})();
