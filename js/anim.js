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
  q('.fit-box').forEach(function(box){
    Array.prototype.slice.call(box.querySelectorAll('.fit-l li')).forEach(function(li,i){li.style.transitionDelay=(0.2+i*0.22)+'s';els.push(li)});
  });
  var img=document.querySelector('.pf figure img'); if(img) els.push(img);
  var pmk=document.querySelector('.pf .mk'); if(pmk) els.push(pmk);
  // 輪：スクロールに合わせて。画面の6割の高さの線を越えた段が出て光り、前の段は金のふちで残る。最後の段を越えると↻がスクロールに合わせて回る。戻れば戻る。
  var spIdx=-2;
  var spUpdate=function(){
    if(!spRows.length) return;
    var line=window.innerHeight*0.6, cur=-1;
    spRows.forEach(function(r,i){var t=r.getBoundingClientRect(); if(t.top+t.height*0.35<line) cur=i});
    var loopOn=false, rot=0;
    if(spLoop){var lr=spLoop.getBoundingClientRect(); loopOn=lr.top+lr.height/2<line;
      // ↻は、↻の行が線を越えてから画面の35%ぶんスクロールする間に1回転
      var prog=Math.max(0,Math.min(1,(line-(lr.top+lr.height/2))/(window.innerHeight*0.35))); rot=prog*360;
      var ring=spLoop.querySelector('.sp-ring'); if(ring) ring.style.transform='rotate('+rot+'deg)';
      // ↻が1回転し終わってから、「辞めると言われる前に動きます。」の線を引く
      if(spMk&&prog>=1) spMk.classList.add('in');}
    var key=cur+(loopOn?100:0); if(key===spIdx) return; spIdx=key;
    spRows.forEach(function(r,i){
      r.classList.toggle('in',i<=cur);
      r.classList.toggle('lit',i===cur&&!loopOn);
      r.classList.toggle('done',i<cur||(loopOn&&i<=cur));
    });
    if(spLoop) spLoop.classList.toggle('in',loopOn);
  };
  var show=function(e){
    e.classList.add('in');
    if(e.classList.contains('mae-card')){
      var m=e.querySelector('.mk4'); if(m){m.style.transitionDelay=(parseFloat(e.style.transitionDelay||0)+1.0)+'s';m.classList.add('in')}
    }
  };
  if(reduce||!('IntersectionObserver' in window)){els.forEach(show);spRows.forEach(function(r){r.classList.add('in','done')});if(spLoop)spLoop.classList.add('in');if(spMk)spMk.classList.add('in');return}
  var spTick=false; window.addEventListener('scroll',function(){if(spTick)return;spTick=true;requestAnimationFrame(function(){spTick=false;spUpdate()})},{passive:true});
  window.addEventListener('resize',spUpdate); spUpdate();
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -18% 0px'});
    els.forEach(function(e){io.observe(e)});
  })});
})();
// 2026-12-19 「AIがあれば、社労士はいらない」ボタン：画面に入ったら出てきて1回ちらつく。PCでマウスをのせると、まわりが少し暗くなる
(function(){var q=document.querySelector('.aiq-btn');if(!q)return;
if(!('IntersectionObserver' in window)){q.classList.add('in')}else{
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){q.classList.add('in');o.disconnect()}})},{threshold:.6});o.observe(q)}
if(!window.matchMedia||!matchMedia('(hover:hover)').matches)return;
var d=document.createElement('div');d.className='aiq-dim';document.body.appendChild(d);
q.addEventListener('mouseenter',function(){var r=q.getBoundingClientRect();d.style.setProperty('--x',(r.left+r.width/2)+'px');d.style.setProperty('--y',(r.top+r.height/2)+'px');d.classList.add('on')});
q.addEventListener('mouseleave',function(){d.classList.remove('on')});
})();
