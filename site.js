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
      lessons.forEach(function(l){ var on=!!done[l.id||l.getAttribute('data-lid')]; l.classList.toggle('done',on); var d=l.querySelector('.did'); if(d) d.textContent=on?'✔ 해 봤어요 (다시 누르면 취소)':'✅ 해 봤어요'; });
      var lc=document.querySelector('.lp-count'); if(lc){ var k=Object.keys(done).length, al=+lc.getAttribute('data-all'); lc.textContent=k?'지금까지 '+al+'가지 중 '+Math.min(k,al)+'가지를 해 봤어요':''; }
      var p=document.querySelector('.progress'); if(p){ var all=lessons.length, n=lessons.filter(function(l){return done[l.id];}).length;
        p.querySelector('.cnt').textContent=n+' / '+all; p.querySelector('.pbar i').style.width=(all?n/all*100:0)+'%'; }
    }
    lessons.forEach(function(l){ var d=l.querySelector('.did'); if(d) d.onclick=function(){ if(done[l.id]) delete done[l.id]; else done[l.id]=1; try{localStorage.setItem(KEY,JSON.stringify(done));}catch(e){} paint(); }; });
    paint();
    function openHash(){ if(!location.hash) return; var t=document.getElementById(decodeURIComponent(location.hash.slice(1))); if(t && t.tagName==='A' && t.classList.contains('lesson') && /^\/learn/.test(location.pathname)) location.replace(t.href); /* 예전 주소 /learn#이름 → 새 쪽 */ }
    openHash(); window.addEventListener('hashchange',openHash);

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


/* 12월 1~26일: 크리스마스 배경 + 눈 / 12월 27일~1월 7일: 새해 인사 (2026-12-30 날짜 구분) */
(function(){function xmasInit(){var h=document.querySelector('.hero');if(!h)return;var d=new Date(),mo=d.getMonth(),da=d.getDate();
if((mo===11&&da>26)||(mo===0&&da<8)){var kk=h.querySelector('.kicker');if(kk&&!kk.querySelector('.greet')){var g=document.createElement('span');g.className='greet';g.textContent='🌅 '+(d.getFullYear()+(mo===11?1:0))+'년 새해 복 많이 받으세요';kk.appendChild(g);}return;}
if(mo!==11)return;h.classList.add('xmas');
var k=h.querySelector('.kicker');if(k&&!k.querySelector('.xmas-hi')){var s=document.createElement('span');s.className='xmas-hi';s.textContent='🎄 Merry Christmas';k.appendChild(s);}
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var box=document.createElement('div');box.className='snow';box.setAttribute('aria-hidden','true');var n=window.innerWidth<700?28:55;
for(var i=0;i<n;i++){var f=document.createElement('i');var z=2+Math.random()*5;f.style.width=f.style.height=z+'px';f.style.left=(Math.random()*100)+'%';f.style.opacity=(.45+Math.random()*.5).toFixed(2);f.style.animationDuration=(7+Math.random()*9).toFixed(1)+'s';f.style.animationDelay=(-Math.random()*14).toFixed(1)+'s';box.appendChild(f);}
h.insertBefore(box,h.firstChild);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',xmasInit);else xmasInit();})();

/* 휴대폰 위쪽 메뉴: 지금 보는 메뉴가 화면 안에 보이도록 (2026-12-30) */
(function(){function mv(){var n=document.querySelector('.mnav'),a=n&&n.querySelector('.on');if(!a||!n.offsetWidth)return;n.scrollLeft=a.offsetLeft-n.offsetLeft-(n.offsetWidth-a.offsetWidth)/2;}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mv);else mv();window.addEventListener('load',mv);})();
