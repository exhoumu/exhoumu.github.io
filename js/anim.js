// トップの動き（2026-12-16）。index.html だけで読み込む。隠すのは css/site.css（.js-anim）で最初から。
(function(){
  var q=function(sel){return Array.prototype.slice.call(document.querySelectorAll(sel))};
  var els=[];
  var img=document.querySelector('.hero figure img'); if(img) els.push(img);
  var b=document.querySelector('.hero .bubble'); if(b) els.push(b);
  q('.hero ul li').forEach(function(li,i){li.style.transitionDelay=(0.9+i*0.32)+'s';els.push(li)});
  q('#change .chg-row:not(.chg-hd)').forEach(function(r){els.push(r)});
  q('main > section:not(.hero):not(#change) h2').forEach(function(h){h.classList.add('a-up');els.push(h)});
  var show=function(e){e.classList.add('in')};
  if(!('IntersectionObserver' in window)){els.forEach(show);return}
  // 隠れた状態をいったん描いてから動かす（開いた瞬間に出てしまわないように）
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -22% 0px'});
    els.forEach(function(e){io.observe(e)});
  })});
})();
