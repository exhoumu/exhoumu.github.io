// トップの動き（2026-12-16）。index.html だけで読み込む
(function(){
  var q=function(sel){return Array.prototype.slice.call(document.querySelectorAll(sel))};
  var img=document.querySelector('.hero figure img'); if(img) img.classList.add('a-photo');
  var b=document.querySelector('.hero .bubble'); if(b) b.classList.add('a-bubble');
  q('.hero ul li').forEach(function(li,i){li.classList.add('a-li');li.style.transitionDelay=(0.9+i*0.32)+'s'});
  q('#change .chg-row:not(.chg-hd)').forEach(function(r){r.classList.add('a-row')});
  q('main > section:not(.hero):not(#change) h2, main > section:not(.hero):not(#change) .sec-title').forEach(function(h){h.classList.add('a-up')});
  var els=q('.a-photo,.a-bubble,.a-li,.a-row,.a-up');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -22% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
