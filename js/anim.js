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
// 2026-12-19 冒頭の3つの悩みを、太い筆でまとめて大きな×で潰す。線は書道の筆づかい（入りで押さえ、終わりは「はらい」で細く抜ける）
(function(){
  var ul=document.querySelector('.hero .pains'); if(!ul||!document.documentElement.classList.contains('js-anim')) return;
  var lis=Array.prototype.slice.call(ul.querySelectorAll('li'));
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS='http://www.w3.org/2000/svg';
  var mk=function(n,at){var e=document.createElementNS(NS,n);for(var k in at)e.setAttribute(k,at[k]);return e};
  var uid=0;
  // 2次ベジェの中心線に沿って、太さが変わる筆の形（塗り）をつくる
  function qpt(p0,p1,p2,t){var u=1-t;return [u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]}
  function qtan(p0,p1,p2,t){var x=2*(1-t)*(p1[0]-p0[0])+2*t*(p2[0]-p1[0]),y=2*(1-t)*(p1[1]-p0[1])+2*t*(p2[1]-p1[1]),l=Math.hypot(x,y)||1;return [x/l,y/l]}
  function width(t){ // 入り（押さえ）→ 太い胴 → はらいで細く抜ける
    if(t<0.08) return 0.55+t/0.08*0.5;
    if(t<0.30) return 1.05-(t-0.08)*0.25;
    var k=(t-0.30)/0.70; return Math.max(0.02,(1-Math.pow(k,1.35))*1.0);
  }
  function shape(p0,p1,p2,sw){
    var L=[],R=[],N=48;
    for(var i=0;i<=N;i++){var t=i/N,p=qpt(p0,p1,p2,t),d=qtan(p0,p1,p2,t),w=sw*width(t)/2,nx=-d[1],ny=d[0];
      // 書道らしく、はらいは片側に少しそらす
      var bias=t>0.6?(t-0.6)*sw*0.35:0;
      L.push([p[0]+nx*(w+bias*0.2),p[1]+ny*(w+bias*0.2)]);R.push([p[0]-nx*(w-bias),p[1]-ny*(w-bias)])}
    var s0=qpt(p0,p1,p2,0),d0=qtan(p0,p1,p2,0),r0=sw*width(0)/2;
    var dd='M'+L[0].join(' ');
    for(var j=1;j<L.length;j++) dd+=' L'+L[j][0].toFixed(1)+' '+L[j][1].toFixed(1);
    for(var k=R.length-1;k>=0;k--) dd+=' L'+R[k][0].toFixed(1)+' '+R[k][1].toFixed(1);
    // 入りの丸み（筆を置いたところ）
    dd+=' Q '+(s0[0]-d0[0]*r0*1.6).toFixed(1)+' '+(s0[1]-d0[1]*r0*1.6).toFixed(1)+' '+L[0][0].toFixed(1)+' '+L[0][1].toFixed(1)+' Z';
    return dd;
  }
  function build(){
    var old=ul.querySelector('.px-svg'); if(old) old.remove();
    var ur=ul.getBoundingClientRect(), L=1e9,T=1e9,R=-1e9,B=-1e9;
    lis.forEach(function(li){var r=document.createRange(),pq=li.querySelector('.pq');r.setStartAfter(pq||li.firstChild);r.setEndAfter(li.lastChild);var t=r.getBoundingClientRect();L=Math.min(L,t.left);T=Math.min(T,t.top);R=Math.max(R,t.right);B=Math.max(B,t.bottom)});
    var pad=18, x=L-ur.left-pad, y=T-ur.top-pad, w=R-L+pad*2, h=B-T+pad*2;
    var sw=Math.max(22,Math.min(40,h*0.22)); var id='px'+(++uid);
    var s=mk('svg',{'class':'px-svg',width:w,height:h,viewBox:'0 0 '+w+' '+h,'aria-hidden':'true'});
    s.style.left=x+'px'; s.style.top=y+'px';
    s.innerHTML='<defs><filter id="'+id+'f" x="-10%" y="-20%" width="120%" height="140%">'+
      '<feTurbulence type="fractalNoise" baseFrequency="0.6 0.03" numOctaves="2" seed="7" result="n"/>'+
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.4 3.05" result="k"/>'+
      '<feComposite in="SourceGraphic" in2="k" operator="in" result="ink"/>'+
      '<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="3" result="n2"/>'+
      '<feDisplacementMap in="ink" in2="n2" scale="'+(sw*0.35)+'"/></filter></defs>';
    var strokes=[
      {p0:[w*0.06,h*0.10],p1:[w*0.45,h*0.40],p2:[w*0.97,h*0.94]},   // 左上 → 右下（右はらい）
      {p0:[w*0.93,h*0.08],p1:[w*0.52,h*0.46],p2:[w*0.03,h*0.95]}    // 右上 → 左下（左はらい）
    ];
    var out=[];
    strokes.forEach(function(st,n){
      var cl='M'+st.p0.join(' ')+' Q '+st.p1.join(' ')+' '+st.p2.join(' ');
      var m=mk('mask',{id:id+'m'+n,maskUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h});
      var mp=mk('path',{d:cl,fill:'none',stroke:'#fff','stroke-width':sw*2.6,'stroke-linecap':'round'}); m.appendChild(mp);
      s.querySelector('defs').appendChild(m);
      var g=mk('g',{mask:'url(#'+id+'m'+n+')'});
      g.appendChild(mk('path',{d:shape(st.p0,st.p1,st.p2,sw),fill:'#141821',opacity:.92,filter:'url(#'+id+'f)'}));
      s.appendChild(g);
      var guide=mk('path',{d:cl,fill:'none',stroke:'none'}); s.appendChild(guide);
      out.push({mask:mp,guide:guide});
    });
    var br=mk('g',{'class':'px-brush',opacity:0});
    br.innerHTML='<g transform="rotate(-32) scale(2.4)"><rect x="-2.6" y="-50" width="5.2" height="32" rx="2.4" fill="#8B5A2B"/><rect x="-3.2" y="-20" width="6.4" height="5.5" fill="#C9A961"/><path d="M-3.6 -14.5 Q -5 -5 0 0 Q 5 -5 3.6 -14.5 Z" fill="#141821"/></g>';
    s.appendChild(br); ul.appendChild(s);
    return {st:out,brush:br};
  }
  function done(){lis.forEach(function(li){li.classList.add('px-done')})}
  function run(){
    var o=build();
    if(reduce){done();return}
    o.st.forEach(function(x){var Ln=x.mask.getTotalLength();x.mask.style.strokeDasharray=Ln;x.mask.style.strokeDashoffset=Ln});
    o.brush.setAttribute('opacity',1);
    var i=0;
    (function stroke(){
      if(i>=o.st.length){setTimeout(function(){o.brush.setAttribute('opacity',0)},120);done();return}
      var x=o.st[i], Ln=x.mask.getTotalLength(), t0=null, D=420;
      var p=x.guide.getPointAtLength(0); o.brush.setAttribute('transform','translate('+p.x+' '+p.y+')');
      requestAnimationFrame(function f(ts){
        if(!t0)t0=ts; var k=Math.min(1,(ts-t0)/D), e=k<.25?k*k*4*0.25:0.25+(1-Math.pow(1-(k-.25)/.75,1.6))*0.75;
        x.mask.style.strokeDashoffset=Ln*(1-e);
        var pt=x.guide.getPointAtLength(Ln*e); o.brush.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
        if(k<1) requestAnimationFrame(f); else {i++; setTimeout(stroke,120)}
      });
    })();
  }
  var tStart=(0.5+lis.length*0.6+0.3+1.3+0.15)*1000;
  setTimeout(run, reduce?0:tStart);
  var rt; window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(ul.querySelector('.px-svg')){build()}},200)});
})();
// 2026-12-19 「変わること」のカード：見えたら表（これまで）を少し見せてから、くるっと裏（私がやること）へ。押すとまた返る
(function(){
  var cards=Array.prototype.slice.call(document.querySelectorAll('.fl-grid .fl')); if(!cards.length) return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 霧：押した札のところだけ、めくれると同時に晴れる。戻すとまた霧がかかる
  var fog=document.querySelector('.fl-fog'), k=cards.map(function(){return 0}), raf=0;
  var EDGE='linear-gradient(to right,transparent,#000 40px,#000 calc(100% - 40px),transparent),linear-gradient(to bottom,transparent,#000 40px,#000 calc(100% - 40px),transparent)';
  var fogDraw=function(){ if(!fog) return; var L=[];
    cards.forEach(function(c,i){ if(k[i]<=0.001) return; var e=k[i]*k[i]*(3-2*k[i]);
      var x=c.offsetLeft+28+c.offsetWidth/2, y=c.offsetTop+28+c.offsetHeight/2, rx=c.offsetWidth*0.95*e, ry=c.offsetHeight*0.95*e;
      L.push('radial-gradient(ellipse '+rx.toFixed(0)+'px '+ry.toFixed(0)+'px at '+x.toFixed(0)+'px '+y.toFixed(0)+'px,transparent 62%,#000 100%)'); });
    var m=(L.length?L.join(',')+',':'')+EDGE, n=L.length+2;
    fog.style.webkitMaskImage=m; fog.style.maskImage=m;
    fog.style.webkitMaskComposite=Array(n).fill('source-in').join(','); fog.style.maskComposite=Array(n).fill('intersect').join(','); };
  var fogGo=function(){ if(raf) return; var last=performance.now();
    (function tick(t){ var dt=Math.min(64,t-last)/1000; last=t; var moving=false;
      cards.forEach(function(c,i){ var goal=c.classList.contains('on')?1:0; if(k[i]===goal) return;
        k[i]=goal? Math.min(1,k[i]+dt/(reduce?0.01:1.1)) : Math.max(0,k[i]-dt/(reduce?0.01:1.4)); moving=true; });
      fogDraw(); raf=moving?requestAnimationFrame(tick):0; })(last); };
  window.addEventListener('resize',fogDraw);
  cards.forEach(function(c){
    c.addEventListener('click',function(e){ if(e.target.closest('a')) return; c.classList.toggle('on'); c.setAttribute('aria-pressed',c.classList.contains('on')); fogGo(); });
    c.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('on');fogGo()} });
  });
  // 2026-12-19 自動ではめくらない。カルタのように、押した札だけがめくれる
  if(reduce||!('IntersectionObserver' in window)){cards.forEach(function(c){c.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting) return; var c=e.target, i=cards.indexOf(c);
    setTimeout(function(){c.classList.add('in')},(i%3)*140);
    io.unobserve(c);
  })},{threshold:.3});
  cards.forEach(function(c){io.observe(c)});
})();
// 2026-12-19 輪（事務所案内と同じ形）：見えたら 1→矢印→2→…→4→矢印 の順に灯り、最後に金の点が輪を回り続ける。その後「辞めると言われる前に動きます。」に線
(function(){
  var rg=document.querySelector('.rg'); if(!rg) return;
  var ns=Array.prototype.slice.call(rg.querySelectorAll('.rg-n'));
  var mk=document.querySelector('.sp-end .mk3');
  var setTrack=function(){ if(!ns.length) return; var r=rg.getBoundingClientRect(), a=ns[0].getBoundingClientRect(), b=ns[ns.length-1].getBoundingClientRect();
    rg.style.setProperty('--rg-top',(a.top-r.top+a.height/2)+'px'); rg.style.setProperty('--rg-bot',(r.bottom-b.bottom+b.height/2)+'px'); };
  setTrack(); window.addEventListener('resize',setTrack);
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finish=function(){ var m=rg.querySelector('animateMotion'); if(m&&m.beginElement) try{m.beginElement()}catch(e){} if(mk) setTimeout(function(){mk.classList.add('in')},900); };
  if(reduce||!('IntersectionObserver' in window)){ ns.forEach(function(n){n.classList.add('lit')}); rg.classList.add('s1','s2','s3','s4','s5'); finish(); return; }
  var io=new IntersectionObserver(function(es){ if(!es[0].isIntersecting) return; io.disconnect();
    var step=0; (function go(){ if(step<4) ns[step].classList.add('lit'); step++; rg.classList.add('s'+step);
      if(step<5) setTimeout(go,step===4?700:850); else finish(); })();
  },{threshold:.45});
  io.observe(rg);
})();
(function(){
  var s=document.querySelector('.fl-sam'); if(!s) return;
  if(!('IntersectionObserver' in window)){s.classList.add('in');return}
  var io=new IntersectionObserver(function(es){ if(es[0].isIntersecting){s.classList.add('in');io.disconnect()} },{threshold:.5}); io.observe(s);
})();

// 2026-12-20 代表紹介の一問一答：押した質問だけ答えが出る（もう一度押すと閉じる）
(function(){
  document.querySelectorAll('.qa-q').forEach(function(b){
    b.addEventListener('click',function(){ var it=b.parentNode, on=!it.classList.contains('on'); it.classList.toggle('on',on); b.setAttribute('aria-expanded',on); });
  });
})();

// 2026-12-20 飼い犬：見えたら、下からひょっこり出てくる
(function(){var d=document.querySelector('.pf-inu');if(!d)return;if(!('IntersectionObserver' in window)){d.classList.add('in');return}
 var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){setTimeout(function(){d.classList.add('in')},400);io.disconnect()}},{threshold:.4});io.observe(d)})();
