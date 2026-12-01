/* =========================================================
   섬지기 안내 (튜토리얼 코치마크)
   ========================================================= */
function tutorial(force){ if(!force&&D.tutDone) return; if(NAV.tab!=='home'){ NAV.tab='home'; replaceAll('home',null,false); }
  const P=pet(); const nm=P?P.name:'우리 아이';
  const ST=[
    {t:`안녕하세요, 저는 이 바다의 <b>섬지기</b>예요.\nAFTER LIFE는 ${esc(nm)}${J.wa(nm)} 함께한 시간을 천천히 기억하는 섬이에요. 섬들을 짧게 소개해 드릴게요.`,go:'둘러보기 시작'},
    {sel:'.hm-isl',pad:-6,t:`가운데 섬은 <b>${esc(nm)}의 섬</b>이에요.\n${esc(nm)}${J.eul(nm)} 눌러 보면 추억 재생, 앨범, 모습 꾸미기를 바로 열 수 있어요.\n간식을 주거나 공을 던져 함께 놀 수도 있어요.`},
    {t:`하루에 한 번 <b>마음의 날씨</b>를 남겨 주세요.\n기록을 읽고 섬 아래에서 <b>오늘 해 볼 일</b>을 골라 드릴게요.`},
    {sel:'#tabbar [data-k=comm]',pad:6,t:`<b>커뮤니티</b>는 함께 기억하는 섬이에요.\n다른 보호자들과 이야기를 나누고 서로에게 꽃을 남길 수 있어요.`},
    {sel:'#tabbar [data-k=store]',pad:6,t:`<b>저장소</b>에는 사진과 앨범이 모여요.\n추억 재생으로 함께한 순간을 다시 꺼내 볼 수 있어요.`},
    {sel:'#tabbar [data-k=emo]',pad:6,t:`<b>감정 기록</b>에서는 달력으로 한 달의 마음을 돌아보고, 나에게만 보이는 글을 남길 수 있어요.`},
    {sel:'#tabbar [data-k=set]',pad:6,t:`길을 잃으면 <b>우리 집</b>을 찾아 주세요.\n아이 정보와 공동 보호자, 알림을 바꿀 수 있고 저를 다시 부를 수도 있어요.`,go:'시작하기',last:1},
  ];
  let i=0; const app=$('#app');
  const ov=h(`<div class="tut"><div class="tut-dim"></div><div class="tut-spot"></div><div class="tut-box"><div class="tut-card"><span class="tut-tag">섬지기</span><p class="tut-tx"></p><div class="tut-ft"><span class="sp" style="flex:1"></span><button class="tut-sk">건너뛰기</button><button class="tut-go"></button></div></div><div class="tut-kp"><i class="tut-glow"></i><img src="img/keeper.png" alt="섬지기"></div></div></div>`);
  app.appendChild(ov); app.classList.add('tut-on'); $('#tabbar').style.zIndex=30;
  const k=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fit'))||1;
  const draw=()=>{ const s=ST[i]; const spot=$('.tut-spot',ov), dim=$('.tut-dim',ov), box=$('.tut-box',ov);
    $('.tut-tx',ov).innerHTML=s.t.replace(/\n/g,'<br>');
    $('.tut-go',ov).textContent=(s.go||'다음')+(s.last?'':' →'); $('.tut-sk',ov).hidden=!!s.last;
    const t=s.sel&&$(s.sel); const AH=app.getBoundingClientRect().height/k(); const ch=$('.tut-card',ov).offsetHeight;
    if(t){ const a=app.getBoundingClientRect(), r=t.getBoundingClientRect(), f=k(), p=s.pad||0;
        const x=(r.left-a.left)/f-p, y=(r.top-a.top)/f-p, w=r.width/f+p*2, hh=r.height/f+p*2;
        Object.assign(spot.style,{left:x+'px',top:y+'px',width:w+'px',height:hh+'px',opacity:1,borderRadius:s.sel.includes('tabbar')?'50%':'28px'}); dim.style.opacity=0;
        const above=y-ch-30>60; box.classList.add('top'); box.classList.toggle('below',!above);
        box.style.setProperty('--ax',Math.max(24,Math.min(330,386-(x+w/2)-9))+'px');
        box.style.bottom=above?(AH-y+(s.sel.includes('tabbar')?30:22))+'px':(AH-(y+hh)-ch-26)+'px'; }
    else { spot.style.opacity=0; dim.style.opacity=1; box.classList.remove('top','below'); box.style.bottom=''; }
    const c=$('.tut-card',ov); anim(c,[{opacity:0,transform:'translateY(8px) scale(.98)'},{opacity:1,transform:'none'}],{duration:320,fill:'none'}); };
  const done=()=>{ D.tutDone=1; save(); app.classList.remove('tut-on'); anim(ov,[{opacity:1},{opacity:0}],{duration:260}).then(()=>ov.remove()); };
  $('.tut-go',ov).onclick=()=>{ if(ST[i].last) return done(); i++; draw(); };
  $('.tut-sk',ov).onclick=done;
  anim(ov,[{opacity:0},{opacity:1}],{duration:360,fill:'none'}); setTimeout(draw,30); }
