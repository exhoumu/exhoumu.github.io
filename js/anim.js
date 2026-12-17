// トップの動き（2026-12-16）。index.html だけで読み込む。隠すのは css/site.css（.js-anim）で最初から。
// 順番：7つの一覧が出きる → 顔写真がくるっと → 写真がほぼ正面で「それが、私です！」
(function(){
  var q=function(sel){return Array.prototype.slice.call(document.querySelectorAll(sel))};
  var els=[];
  var lis=q('.hero ul li');
  var LI_START=0.9, LI_STEP=0.32, LI_DUR=1.4;
  lis.forEach(function(li,i){li.style.transitionDelay=(LI_START+i*LI_STEP)+'s';els.push(li)});
  var listEnd=null; // 一覧が出きる時刻（ミリ秒）
  var img=document.querySelector('.hero figure img');
  var b=document.querySelector('.hero .bubble');
  if(img) els.push(img);
  q('#change .chg-row:not(.chg-hd)').forEach(function(r){els.push(r)});
  q('main > section:not(.hero):not(#change) h2').forEach(function(h){h.classList.add('a-up');els.push(h)});
  var showPhoto=function(){
    if(!img||img.classList.contains('in')) return;
    var wait=0;
    if(lis.length){
      if(listEnd===null) listEnd=performance.now()+(LI_START+(lis.length-1)*LI_STEP+LI_DUR)*1000;
      wait=Math.max(0,(listEnd-performance.now())/1000);
    }
    img.style.transitionDelay=wait+'s';
    img.classList.add('in');
    if(b){b.style.transitionDelay=(wait+2.2)+'s';b.classList.add('in')}
  };
  var show=function(e){
    if(e===img){showPhoto();return}
    e.classList.add('in');
    if(lis.length&&e===lis[0]&&listEnd===null) listEnd=performance.now()+(LI_START+(lis.length-1)*LI_STEP+LI_DUR)*1000;
  };
  if(!('IntersectionObserver' in window)){els.forEach(show);if(b)b.classList.add('in');return}
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -22% 0px'});
    // 一覧を先に見張る（写真より先に出す順番を決めるため）
    els.sort(function(a,c){return (lis.indexOf(c)>=0)-(lis.indexOf(a)>=0)});
    els.forEach(function(e){io.observe(e)});
  })});
})();

// パソコン：吹き出しの頭を、一覧の頭より少し上（60px）にそろえる。一覧を読み終えても吹き出しと写真が画面に残るように
(function(){
  var g=document.querySelector('.hero-grid'), ul=document.querySelector('.hero ul'), fig=document.querySelector('.hero figure');
  if(!g||!ul||!fig) return;
  var fit=function(){
    if(window.innerWidth<861){fig.style.marginTop='';return}
    fig.style.marginTop='0px';
    var d=ul.getBoundingClientRect().top-fig.getBoundingClientRect().top-60;
    fig.style.marginTop=Math.max(0,Math.round(d))+'px';
  };
  fit();
  window.addEventListener('load',fit);
  window.addEventListener('resize',fit);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);
})();

// 「熱量とフットワーク」：見えたら線を引く
(function(){
  var m=document.querySelector('.hero .mk'); if(!m) return;
  if(!('IntersectionObserver' in window)){m.classList.add('in');return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){m.classList.add('in');io.disconnect()}})},{rootMargin:'0px 0px -20% 0px'});
  requestAnimationFrame(function(){requestAnimationFrame(function(){io.observe(m)})});
})();
