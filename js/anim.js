// トップの動き（2026-12-18 作り直し）。index.html だけで読み込む。隠すのは css/site.css（.js-anim）で最初から。
// 冒頭の順番：悩みが1つずつ浮かぶ → 「退職手続きをしたくない社労士に、ご相談ください。」 → 線が引かれる → 「辞めてからでは、遅い。」の話
(function(){
  var q=function(sel){return Array.prototype.slice.call(document.querySelectorAll(sel))};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 冒頭（読み込んだらすぐ、時間差で） ----
  var pains=q('.hero .pains li');
  var P_START=0.5, P_STEP=0.6;
  pains.forEach(function(li,i){li.style.transitionDelay=(P_START+i*P_STEP)+'s'});
  var tH1=P_START+pains.length*P_STEP+0.3;
  var h1=document.querySelector('.hero .hn');
  var mk=h1?h1.querySelector('.mk'):null;
  var story=document.querySelector('.hero .hstory');
  var mk3=story?story.querySelector('.mk3'):null;
  if(h1) h1.style.transitionDelay=tH1+'s';
  if(mk){ if(mk.classList.contains('sumi')){ setTimeout(function(){mk.classList.add('in')},(tH1+1.3)*1000); } else mk.style.transitionDelay=(tH1+1.2)+'s'; }
  if(story) story.style.transitionDelay=(tH1+1.6)+'s';
  if(mk3) mk3.style.transitionDelay=(tH1+2.8)+'s';
  var toc=document.querySelector('.hero .toc'); if(toc) toc.style.transitionDelay=(tH1+2.6)+'s';
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    pains.forEach(function(li){li.classList.add('in')});
    [h1,story,mk3,toc].forEach(function(e){if(e)e.classList.add('in')}); if(mk&&!mk.classList.contains('sumi'))mk.classList.add('in');
  })});

  // ---- 下の節（見えたら出す） ----
  var els=[];
  q('#change .chg-row:not(.chg-hd)').forEach(function(r){els.push(r)});
  q('main > section:not(.hero) h2').forEach(function(h){h.classList.add('a-up');els.push(h)});
  var spRows=q('.sp-row'); var spLoop=document.querySelector('.sp-loop'); var spMk=document.querySelector('.sp-end .mk3');
  if(spRows.length) els.push(spRows[0]);
  if(spMk) els.push(spMk);
  q('.fit-box').forEach(function(box){
    Array.prototype.slice.call(box.querySelectorAll('.fit-l li')).forEach(function(li,i){li.style.transitionDelay=(0.2+i*0.22)+'s';els.push(li)});
  });
  var img=document.querySelector('.pf figure img'); if(img) els.push(img);
  var pmk=document.querySelector('.pf .mk'); if(pmk) els.push(pmk);
  // 輪：1つ目が見えたら、1→2→3→4の順に出て光り、最後に↻が回る
  var runSpiral=function(){
    spRows.forEach(function(r,i){
      setTimeout(function(){r.classList.add('in')},i*1100);
      setTimeout(function(){spRows.forEach(function(x){x.classList.remove('lit');if(x!==r&&spRows.indexOf(x)<i)x.classList.add('done')});r.classList.add('lit')},i*1100+500);
    });
    setTimeout(function(){if(spLoop)spLoop.classList.add('in')},spRows.length*1100+300);
    setTimeout(function(){spRows.forEach(function(x){x.classList.remove('lit');x.classList.add('done')})},spRows.length*1100+1900);
  };
  var show=function(e){
    if(e===spRows[0]){runSpiral();return}
    e.classList.add('in');
    if(e.classList.contains('mae-card')){
      var m=e.querySelector('.mk4'); if(m){m.style.transitionDelay=(parseFloat(e.style.transitionDelay||0)+1.0)+'s';m.classList.add('in')}
    }
  };
  if(reduce||!('IntersectionObserver' in window)){els.forEach(show);return}
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -18% 0px'});
    els.forEach(function(e){io.observe(e)});
  })});
})();
