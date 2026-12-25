/* 손정숙 디지털세상 공통 스크립트: 큰 글씨, 따라 하기 체크, 복사, 사기 문자 점검 */
(function(){
  var h=document.documentElement;
  try{ if(localStorage.getItem('bigText')==='1') h.classList.add('big'); }catch(e){}
  function ready(f){ if(document.readyState!=='loading') f(); else document.addEventListener('DOMContentLoaded',f); }
  ready(function(){
    // 큰 글씨 버튼
    var b=document.createElement('button'); b.type='button'; b.className='bigtoggle';
    function sb(){ var on=h.classList.contains('big'); b.textContent=on?'가 보통 글씨':'가+ 큰 글씨'; b.setAttribute('aria-pressed',on?'true':'false'); }
    sb(); b.onclick=function(){ h.classList.toggle('big'); try{localStorage.setItem('bigText',h.classList.contains('big')?'1':'0');}catch(e){} sb(); };
    document.body.appendChild(b);
    // 휴대폰 화면(아래 막대가 보일 때)에서는 단추를 아래 막대 안으로 옮겨 본문을 가리지 않게 함
    var mbar=document.querySelector('.mobile-bar'), mq=window.matchMedia?window.matchMedia('(max-width:860px)'):null;
    function place(){ if(mbar && mq && mq.matches){ if(b.parentNode!==mbar){ mbar.appendChild(b); mbar.classList.add('has-big'); } } else if(b.parentNode!==document.body){ document.body.appendChild(b); if(mbar) mbar.classList.remove('has-big'); } }
    place(); if(mq){ if(mq.addEventListener) mq.addEventListener('change',place); else if(mq.addListener) mq.addListener(place); }

  // 사진 모음 넘겨보기 (2026-12-18): .live-gal 사진을 누르면 크게 열리고 좌우로 넘겨 볼 수 있어요
  (function(){
    var gals=[].slice.call(document.querySelectorAll('.live-gal')); if(!gals.length) return;
    var box=document.createElement('div'); box.className='lb'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','사진 크게 보기'); box.hidden=true;
    box.innerHTML='<button type="button" class="lb-x" aria-label="닫기">✕ 닫기</button><div class="lb-cnt"></div><img class="lb-img" alt=""><p class="lb-cap"></p><button type="button" class="lb-p" aria-label="이전 사진">‹</button><button type="button" class="lb-n" aria-label="다음 사진">›</button><p class="lb-tip">옆으로 밀거나 ‹ › 를 눌러 넘겨 보세요</p>';
    document.body.appendChild(box);
    var img=box.querySelector('.lb-img'), cap=box.querySelector('.lb-cap'), cnt=box.querySelector('.lb-cnt'), list=[], i=0;
    function show(k){ i=(k+list.length)%list.length; var a=list[i]; img.src=a.getAttribute('href'); var im=a.querySelector('img'); img.alt=im?im.alt:''; cap.textContent=img.alt; cnt.textContent=(i+1)+' / '+list.length; var nx=new Image(); nx.src=list[(i+1)%list.length].getAttribute('href'); }
    function open(g,k){ list=[].slice.call(g.querySelectorAll('a')); box.hidden=false; document.documentElement.classList.add('lb-on'); show(k); }
    function close(){ box.hidden=true; document.documentElement.classList.remove('lb-on'); img.src=''; }
    gals.forEach(function(g){ [].slice.call(g.querySelectorAll('a')).forEach(function(a,k){ a.addEventListener('click',function(e){ e.preventDefault(); open(g,k); }); }); });
    box.querySelector('.lb-x').onclick=close; box.querySelector('.lb-p').onclick=function(e){e.stopPropagation();show(i-1)}; box.querySelector('.lb-n').onclick=function(e){e.stopPropagation();show(i+1)};
    img.onclick=function(e){e.stopPropagation();show(i+1)};
    box.addEventListener('click',function(e){ if(e.target===box) close(); });
    document.addEventListener('keydown',function(e){ if(box.hidden) return; if(e.key==='Escape') close(); else if(e.key==='ArrowLeft') show(i-1); else if(e.key==='ArrowRight') show(i+1); });
    var sx=null; box.addEventListener('touchstart',function(e){ sx=e.touches[0].clientX; },{passive:true});
    box.addEventListener('touchend',function(e){ if(sx===null) return; var dx=e.changedTouches[0].clientX-sx; sx=null; if(Math.abs(dx)>40) show(dx<0?i+1:i-1); });
  })();


    // 따라 하기 '해 봤어요'
    var KEY='learnDone', done={};
    try{ done=JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){}
    var lessons=[].slice.call(document.querySelectorAll('.lesson'));
    function paint(){
      lessons.forEach(function(l){ var on=!!done[l.id]; l.classList.toggle('done',on); var d=l.querySelector('.did'); if(d) d.textContent=on?'✔ 해 봤어요 (다시 누르면 취소)':'✅ 해 봤어요'; });
      var p=document.querySelector('.progress'); if(p){ var all=lessons.length, n=lessons.filter(function(l){return done[l.id];}).length;
        p.querySelector('.cnt').textContent=n+' / '+all; p.querySelector('.pbar i').style.width=(all?n/all*100:0)+'%'; }
    }
    lessons.forEach(function(l){ var d=l.querySelector('.did'); if(d) d.onclick=function(){ if(done[l.id]) delete done[l.id]; else done[l.id]=1; try{localStorage.setItem(KEY,JSON.stringify(done));}catch(e){} paint(); }; });
    paint();
    if(location.hash){ var t=document.getElementById(location.hash.slice(1)); if(t && t.classList.contains('lesson')) t.open=true; }

    // 분류 버튼
    var fb=[].slice.call(document.querySelectorAll('.lfilters button'));
    fb.forEach(function(btn){ btn.onclick=function(){ fb.forEach(function(x){x.classList.remove('on');}); btn.classList.add('on'); var c=btn.getAttribute('data-f');
      lessons.forEach(function(l){ l.style.display=(c==='all'||l.getAttribute('data-cat')===c)?'':'none'; }); }; });

    // 질문 복사
    [].slice.call(document.querySelectorAll('.copy')).forEach(function(c){ c.onclick=function(){
      var txt=c.parentNode.querySelector('q').textContent;
      function ok(){ c.textContent='✔ 복사됐어요. ChatGPT에 붙여넣으세요'; c.classList.add('ok'); setTimeout(function(){c.textContent='📋 이 질문 복사하기'; c.classList.remove('ok');},2500); }
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(ok,function(){fallback();}); } else fallback();
      function fallback(){ var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');}catch(e){} document.body.removeChild(ta); ok(); }
    }; });

    // 사기 문자 점검
    [].slice.call(document.querySelectorAll('.sq')).forEach(function(q){
      var ans=q.getAttribute('data-a'); var box=q.querySelector('.ans');
      [].slice.call(q.querySelectorAll('.yn button')).forEach(function(btn){ btn.onclick=function(){
        var pick=btn.getAttribute('data-v'); q.querySelectorAll('.yn button').forEach(function(x){x.className='';});
        btn.className=(pick==='ok')?'sel-ok':'sel-no'; q.classList.add('show');
        var right=(pick===ans); box.className='ans '+(right?'right':'wrong');
        box.querySelector('.r').textContent=right?'⭕ 맞았어요!':'❗ 다시 한번 볼까요?';
      }; });
    });
  });
})();


/* 12월이면 첫 화면을 크리스마스 배경 + 내리는 눈으로 */
(function(){function xmasInit(){var h=document.querySelector('.hero');if(!h)return;var d=new Date();if(d.getMonth()!==11)return;h.classList.add('xmas');
var k=h.querySelector('.kicker');if(k&&!k.querySelector('.xmas-hi')){var s=document.createElement('span');s.className='xmas-hi';s.textContent='🎄 Merry Christmas';k.appendChild(s);}
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var box=document.createElement('div');box.className='snow';box.setAttribute('aria-hidden','true');var n=window.innerWidth<700?28:55;
for(var i=0;i<n;i++){var f=document.createElement('i');var z=2+Math.random()*5;f.style.width=f.style.height=z+'px';f.style.left=(Math.random()*100)+'%';f.style.opacity=(.45+Math.random()*.5).toFixed(2);f.style.animationDuration=(7+Math.random()*9).toFixed(1)+'s';f.style.animationDelay=(-Math.random()*14).toFixed(1)+'s';box.appendChild(f);}
h.insertBefore(box,h.firstChild);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',xmasInit);else xmasInit();})();

/* 개인 서재: 접근 권한은 Google 웹 앱에서 확인합니다. */
(function(){
  function addShelf(){
    var admin=document.querySelector('header .admin-link');
    if(!admin||document.querySelector('.shelf-link'))return;
    var style=document.createElement('style');
    style.textContent='.private-nav{display:grid;gap:3px;flex:none}.private-nav a{display:flex;align-items:center;justify-content:center;gap:4px;padding:3px 9px;min-height:27px;line-height:1.25;font-size:13px;font-weight:700;white-space:nowrap;border-radius:20px;text-decoration:none}.private-nav .shelf-link{background:#164e43;color:white;border:1px solid #164e43;font-size:14px}.private-nav .shelf-link:hover,.private-nav .shelf-link:focus-visible{background:#0c372f;outline:2px solid #dfa84b}.shelf-link svg{width:14px;height:14px}@media(max-width:1100px){header .wrap.nav{padding-inline:14px;gap:6px}header .menu a{padding-inline:4px}}@media(max-width:540px){header .cta-top{display:none}}@media(max-width:355px){header .logo .mark{display:none}header .logo b{font-size:17px}}';
    document.head.appendChild(style);
    var group=document.createElement('div'),a=document.createElement('a');group.className='private-nav';
    a.className='shelf-link';a.href='https://script.google.com/macros/s/AKfycbx4L3oPzn8cyep23KUan52ByvRjTO4aTcCQ7df-UEL70JU9PYb52z_0tninDzdnWU2K0g/exec';a.rel='noreferrer noopener nofollow';a.target='_blank';a.title='나의서재 (본인 전용, 새 창)';
    a.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="8" width="12" height="10" rx="2"/><path d="M6 8V6a4 4 0 0 1 8 0v2M10 12v3"/></svg>나의서재';
    admin.parentNode.insertBefore(group,admin);group.appendChild(a);group.appendChild(admin);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addShelf);else addShelf();
})();
