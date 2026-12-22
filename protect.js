/* Фото й тексти не виділяються, не копіюються й не зберігаються правою кнопкою чи довгим натисканням.
   Виділення та меню iPhone вимкнені у style.css (user-select, -webkit-touch-callout). */
(function(){
  function stop(e){ e.preventDefault(); }
  ['contextmenu','selectstart','copy','cut','dragstart'].forEach(function(t){ document.addEventListener(t,stop); });
  // Ctrl/Cmd + S (зберегти сторінку), A (виділити все); e.code — щоб працювало і на українській розкладці
  document.addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.code==='KeyS'||e.code==='KeyA')) e.preventDefault();
  });
})();
