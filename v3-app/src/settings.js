/* =========================================================
   설정 — 프로필 · 아이 관리 · 공동 보호자 · 알림 · 설치 · 계정
   ========================================================= */
const petSub=P=>P.state==='star'?`무지개다리를 건넜어요${P.starDate?' · '+fmtD(P.starDate):''}`:P.met?`함께한 지 ${dday(P.met).toLocaleString()}일째`:'함께 지내고 있어요';
SCREENS.set=()=>{ const {el,body}=scr({title:'우리 집',back:false,large:true,tab:true,actions:bellBtn()}); wireBell(el);
  const draw=()=>{ const mine=D.posts.filter(p=>p.u==='me'); const fl=mine.reduce((a,p)=>a+p.likes,0);
    body.innerHTML=`<button class="st-pf card">${avEl(D.me.av,'l')}<div><b>${esc(D.me.name||'이름을 정해 주세요')}</b><small>${D.pets.length?esc(D.pets.map(p=>p.name).join(' · '))+' 보호자':'프로필을 꾸며 보세요'}</small></div>${IC.chev}</button>
      <div class="st-act card"><button data-s="mine"><b>${mine.length}</b><small>내가 쓴 글</small></button><button data-s="saved"><b>${Object.keys(D.saved).length}</b><small>저장한 글</small></button><button data-s="mine"><b>${fl}</b><small>받은 꽃</small></button></div>
      <div class="sec-t">우리 아이</div><div class="grp">${D.pets.map((p,i)=>`<button class="row pt" data-i="${i}"><span class="pet-av">${petL(p.look)}</span><span class="tx"><b>${esc(p.name)}${p.shared?' <span class="badge" style="height:20px;font-size:11px">공동 보호</span>':''}</b><small>${petSub(p)}</small></span>${IC.chev}</button>`).join('')}
        <button class="row add"><span class="ic">${IC.plus}</span><span class="tx"><b>아이 추가하기</b></span></button></div>
      <div class="sec-t">함께하기</div><div class="grp"><button class="row inv"><span class="ic">${IC.users}</span><span class="tx"><b>공동 보호자로 참여하기</b><small>초대 코드로 함께 기억해요</small></span>${IC.chev}</button></div>
      <div class="sec-t">앱 설정</div><div class="grp"><button class="row nt"><span class="ic">${IC.bell}</span><span class="tx"><b>알림 설정</b></span>${IC.chev}</button><button class="row tut-r"><span class="ic">${IC.sparkle}</span><span class="tx"><b>섬지기 안내 다시 보기</b><small>섬 곳곳을 다시 소개받아요</small></span>${IC.chev}</button><button class="row ins"><span class="ic">${IC.phone}</span><span class="tx"><b>앱으로 설치하기</b><small>홈 화면에 AFTER LIFE 추가</small></span>${IC.chev}</button></div>
      <div class="sec-t">계정</div><div class="grp"><button class="row acc"><span class="ic">${IC.user}</span><span class="tx"><b>${D.authed?'로그아웃':'Google로 로그인하기'}</b><small>${D.authed?'기록은 이 기기에 그대로 남아요':'다른 기기에서도 기록을 이어 볼 수 있어요'}</small></span></button><button class="row rs"><span class="ic" style="color:var(--danger)">${IC.trash}</span><span class="tx"><b style="color:var(--danger)">모든 기록 지우기</b></span></button></div>
      <p class="st-ver">AFTER LIFE · 버전 3.0</p>`;
    $('.st-pf',body).onclick=()=>push('profile'); $$('.st-act button',body).forEach(b=>b.onclick=()=>push('myPosts',{seg:b.dataset.s}));
    $$('.pt',body).forEach(r=>r.onclick=()=>push('petInfo',{pet:D.pets[+r.dataset.i].id})); $('.add',body).onclick=()=>{ if(D.pets.length>=4) return toast('지금은 네 마리까지 함께할 수 있어요'); push('reg',{add:true}); };
    $('.inv',body).onclick=()=>push('invite'); $('.nt',body).onclick=()=>push('notiSet'); $('.ins',body).onclick=()=>push('install'); $('.tut-r',body).onclick=()=>{ NAV.tab='home'; replaceAll('home'); setTimeout(()=>tutorial(true),500); };
    $('.acc',body).onclick=async()=>{ if(D.authed){ if(await dialog({title:'로그아웃할까요?',msg:'기록은 이 기기에 그대로 남아요.',ok:'로그아웃'})){ D.authed=false; save(); draw(); toast('로그아웃했어요'); } } else { toast('Google 계정에 연결하는 중…',900); await wait(900); D.authed=true; save(); draw(); toast('Google 계정으로 로그인했어요'); } };
    $('.rs',body).onclick=async()=>{ if(await dialog({title:'모든 기록을 지울까요?',msg:'아이 정보, 사진, 감정 기록, 내가 쓴 글이\n이 기기에서 모두 사라지고 되돌릴 수 없어요.',ok:'모두 지우기',danger:true})){ try{ localStorage.removeItem(KEY); indexedDB.deleteDatabase('afterlife-v3'); }catch(e){} location.reload(); } }; };
  draw(); el._refresh=draw; el._shown=draw; return el; };
SCREENS.profile=()=>{ const C=Object.assign(GP(),JSON.parse(JSON.stringify(D.me.av||{}))); const S0=JSON.stringify(C)+D.me.name; let T='basic';
  const {el,body}=scr({title:'내 프로필'}); const foot=h('<div class="foot"><button class="btn">저장하기</button></div>'); el.appendChild(foot);
  body.innerHTML=`<div class="pf-stage"><div class="pf-full"></div><span class="av xl pf-head"></span><button class="ce-dice pf-rd" aria-label="랜덤">${IC.dice}<span>랜덤</span></button></div>
    <div class="pad"><label class="fld" style="margin-top:18px"><span>닉네임</span><input class="in nk" maxlength="12" placeholder="커뮤니티에서 보일 이름이에요" value="${esc(D.me.name)}"></label></div>
    <div class="pad"><div class="ce-tabs pf-tabs"></div><div class="pf-panel"></div></div><div style="height:24px"></div>`;
  const nk=$('.nk',body);
  const opt=(title,arr,key)=>`<p class="ce-lb">${title}</p><div class="pf-chips">${arr.map(([v,n])=>`<button class="chip ${String(C[key])===String(v)?'on':''}" data-k="${key}" data-v="${v}">${n}</button>`).join('')}</div>`;
  const sw=(title,arr,key)=>`<p class="ce-lb">${title}</p><div class="ce-sw">${arr.map(c=>`<button class="${C[key]===c?'on':''}" data-k="${key}" data-c="${c}"><i style="background:${c}"></i></button>`).join('')}</div>`;
  const draw=()=>{ $('.pf-full',body).innerHTML=renderP(C); $('.pf-stage',body).style.background=`radial-gradient(circle at 50% 120%,${C.bg||'#FBE3D6'} 0,#FFFDFB 85%)`; const hd=$('.pf-head',body); hd.innerHTML=renderHead(C); hd.style.background=C.bg||'#FBE3D6';
    $('.pf-tabs',body).innerHTML=[['basic','기본'],['face','얼굴'],['hair','머리'],['cloth','옷'],['acc','소품']].map(([k,n])=>`<button data-t="${k}" class="${T===k?'on':''}">${n}</button>`).join('');
    let H=''; if(T==='basic') H=opt('방향',[[false,'정면'],[true,'옆모습']],'side')+opt('키',[['short','작은 편'],['mid','보통'],['tall','큰 편']],'tall')+sw('피부색',SKIN,'skin')+sw('프로필 배경',AVBG,'bg');
    if(T==='face') H=opt('표정',FACE,'face'); if(T==='hair') H=opt('머리 모양',HAIRS,'hair')+sw('머리 색',HAIRC,'hairC')+opt('모자',HATS,'hat');
    if(T==='cloth') H=opt('옷',OUTFIT,'outfit')+sw('옷 색',CLOTH,'cloth')+opt('무늬',PAT,'pat'); if(T==='acc') H=opt('들고 있는 것',HOLD,'hold')+opt('목도리',[[true,'두르기'],[false,'안 함']],'scarf');
    $('.pf-panel',body).innerHTML=H; };
  const bump=()=>anim($('.pf-full svg',body),[{transform:'scale(.95)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:300,fill:'none'});
  $('.pf-tabs',body).onclick=e=>{ const b=e.target.closest('button'); if(b){ T=b.dataset.t; draw(); } };
  $('.pf-panel',body).onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const k=b.dataset.k; if(b.dataset.c) C[k]=b.dataset.c; else { const v=b.dataset.v; C[k]=v==='true'?true:v==='false'?false:v; } draw(); bump(); };
  $('.pf-rd',body).onclick=()=>{ const r=a=>a[Math.floor(Math.random()*a.length)]; Object.assign(C,{skin:r(SKIN),hair:r(HAIRS)[0],hairC:r(HAIRC),outfit:r(OUTFIT)[0],cloth:r(CLOTH),pat:r(PAT)[0],hat:r(HATS)[0],face:r(FACE)[0],hold:r(HOLD)[0],scarf:Math.random()<.3,side:Math.random()<.3,bg:r(AVBG)}); draw(); bump(); };
  $('.btn',foot).onclick=()=>{ const n=nk.value.trim(); if(!n){ nk.focus(); return toast('닉네임을 적어 주세요'); } D.me.name=n; D.me.av=C; save(); toast('프로필을 저장했어요'); pop(); setTimeout(refreshTop,380); };
  el._back=async()=>{ if(JSON.stringify(C)+nk.value.trim()===S0||await dialog({title:'바꾼 내용을 저장하지 않고 나갈까요?',ok:'나가기',cancel:'계속 꾸미기'})) pop(); };
  draw(); return el; };
SCREENS.petInfo=(prm)=>{ const {el,body}=scr({title:''}); const draw=()=>{ const P=D.pets.find(p=>p.id===prm.pet); if(!P){ pop(); return; } const ty=P.species==='etc'?(P.etc||'다른 친구'):P.species==='cat'?'고양이':'강아지'; const br=(BREEDS.find(b=>b[2]===P.look.br)||[])[1]||'';
    const cnt=D.photos.filter(x=>x.pet===P.id).length, al=D.albums.filter(a=>a.pet===P.id).length;
    body.innerHTML=`<div class="pi-hero"><div class="pi-pv">${petL(P.look)}</div><button class="pi-lk">${IC.sparkle}모습 꾸미기</button></div><div class="pad" style="text-align:center"><h2 class="h1">${esc(P.name)}</h2><p class="cap" style="margin-top:4px">${petSub(P)}</p></div>
      <div class="mo-st" style="margin-top:18px"><div><b>${P.met?dday(P.met).toLocaleString():'—'}</b><small>함께한 날</small></div><div><b>${cnt}</b><small>사진</small></div><div><b>${al}</b><small>앨범</small></div></div>
      <div class="sec-t">아이 정보<button class="ed">수정</button></div><div class="grp"><div class="row"><span class="tx"><b>동물</b></span><span class="v">${esc(ty)}${br?' · '+esc(br):''}</span></div><div class="row"><span class="tx"><b>처음 만난 날</b></span><span class="v">${fmtD(P.met)}</span></div><div class="row"><span class="tx"><b>지금</b></span><span class="v">${P.state==='star'?'무지개다리를 건넜어요':'곁에서 함께'}</span></div>${P.state==='star'?`<div class="row"><span class="tx"><b>별이 된 날</b></span><span class="v">${fmtD(P.starDate)}</span></div>`:''}</div>
      <div class="sec-t">공동 보호자</div><div class="grp pad" style="padding:18px"><p class="p" style="font-size:14px">초대 코드를 받은 가족이나 친구가 ${esc(P.name)}의 정보와 사진, 앨범을 함께 볼 수 있어요. 감정 기록은 공유되지 않아요.</p><div class="pi-code"><b>${P.code}</b><button class="btn sm sec cp">${IC.copy}복사</button></div><button class="btn sh" style="margin-top:10px">${IC.share}초대 코드 보내기</button></div>
      <div class="pad" style="margin-top:24px"><button class="btn ghost del" style="color:var(--danger)">${esc(P.name)} 정보 삭제하기</button></div><div style="height:30px"></div>`;
    $('.pi-lk',body).onclick=()=>push('petLook',{pet:P.id}); $('.ed',body).onclick=()=>push('petEdit',{pet:P.id});
    $('.cp',body).onclick=()=>copyText(P.code,'초대 코드를 복사했어요'); $('.sh',body).onclick=()=>shareText({title:'AFTER LIFE 초대',text:`AFTER LIFE에서 ${P.name}${J.eul(P.name)} 함께 기억해요. 우리 집 → 공동 보호자로 참여하기에서 초대 코드 ${P.code}를 입력해 주세요.`});
    $('.del',body).onclick=async()=>{ if(await dialog({title:`${P.name} 정보를 삭제할까요?`,msg:'아이와 연결된 앨범도 함께 지워져요.\n사진은 저장소에 남아요.',ok:'삭제',danger:true})){ D.pets=D.pets.filter(x=>x!==P); D.albums=D.albums.filter(a=>a.pet!==P.id); D.cur=0; save(); toast('삭제했어요'); pop(); } }; };
  draw(); el._refresh=draw; el._shown=draw; return el; };
SCREENS.petLook=(prm)=>{ const P=D.pets.find(p=>p.id===prm.pet); const L=JSON.parse(JSON.stringify(P.look)); const S0=JSON.stringify(L);
  const {el,body}=scr({title:`${P.name}의 모습`}); body.innerHTML='<div class="pad"></div>'; $('.pad',body).appendChild(charEditor(L,P.species,null));
  const foot=h('<div class="foot"><button class="btn">이 모습으로 할게요</button></div>'); el.appendChild(foot);
  $('.btn',foot).onclick=()=>{ P.look=Object.assign(L,{halo:P.state==='star'?1:0}); save(); toast('모습을 바꿨어요'); pop(); setTimeout(refreshTop,380); };
  el._back=async()=>{ if(JSON.stringify(L)===S0||await dialog({title:'바꾼 모습을 저장하지 않고 나갈까요?',ok:'나가기',cancel:'계속 꾸미기'})) pop(); }; return el; };
SCREENS.petEdit=(prm)=>{ const P=D.pets.find(p=>p.id===prm.pet); const E={name:P.name,met:P.met||'',state:P.state,starDate:P.starDate||''};
  const {el,body}=scr({title:'아이 정보 수정'}); const foot=h('<div class="foot"><button class="btn">저장하기</button></div>'); el.appendChild(foot);
  const draw=()=>{ body.innerHTML=`<div class="pad" style="padding-top:10px"><label class="fld"><span>이름</span><input class="in nm" maxlength="12" value="${esc(E.name)}"></label><div class="fld mt-w"><span>처음 만난 날</span>${dateBtn(E.met,'기억나지 않아요')}</div>
    <p class="rg-lb">지금</p><div class="seg" style="margin:0 0 18px">${[['with','곁에서 함께'],['star','무지개다리를 건넜어요']].map(([k,n])=>`<button data-k="${k}" class="${E.state===k?'on':''}">${n}</button>`).join('')}</div>
    ${E.state==='star'?`<div class="fld sd-w"><span>별이 된 날 · 선택</span>${dateBtn(E.starDate)}</div>`:''}</div>`;
    $('.nm',body).oninput=e=>E.name=e.target.value; $('.mt-w .dbtn',body).onclick=async()=>{ const v=await datePick({title:'처음 만난 날',value:E.met,clear:'기억나지 않아요'}); if(v!==undefined){ E.met=v; draw(); } }; const sd=$('.sd-w .dbtn',body); if(sd) sd.onclick=async()=>{ const v=await datePick({title:'별이 된 날',value:E.starDate,clear:'날짜 지우기'}); if(v!==undefined){ E.starDate=v; draw(); } };
    $('.seg',body).onclick=e=>{ const b=e.target.closest('button'); if(b){ E.state=b.dataset.k; draw(); } }; };
  $('.btn',foot).onclick=()=>{ if(!E.name.trim()) return toast('이름을 적어 주세요'); Object.assign(P,{name:E.name.trim(),met:E.met||null,state:E.state,starDate:E.state==='star'?(E.starDate||null):null}); P.look.halo=E.state==='star'?1:0; save(); toast('아이 정보를 저장했어요'); pop(); };
  draw(); return el; };
SCREENS.invite=()=>{ const {el,body}=scr({title:'공동 보호자로 참여하기'}); const foot=h('<div class="foot"><button class="btn" disabled>초대 확인하기</button></div>'); el.appendChild(foot); const ok=$('.btn',foot);
  body.innerHTML=`<div class="pad"><h2 class="h1" style="margin-top:14px">초대 코드를<br>입력해 주세요</h2><p class="p" style="margin-top:10px">아이를 등록한 보호자에게 받은 코드예요.</p><label class="fld" style="margin-top:28px"><input class="in cd" maxlength="7" placeholder="AL-0000" autocapitalize="characters" autocomplete="off" style="text-align:center;font:700 22px var(--sans);letter-spacing:3px;height:64px"></label><p class="hint"><span class="er"></span></p>
    <div class="info-b">${IC.info}<span>함께 보는 것 · 아이 정보, 사진, 앨범<br>나에게만 보이는 것 · 마음의 날씨, 감정 기록</span></div><p class="cap" style="margin-top:14px;text-align:center">체험용 코드: AL-BORI</p></div>`;
  const cd=$('.cd',body), er=$('.er',body); cd.oninput=()=>{ let v=cd.value.toUpperCase().replace(/[^A-Z0-9]/g,''); if(v.startsWith('AL')) v=v.slice(2); cd.value=v?('AL-'+v).slice(0,7):''; er.textContent=''; cd.classList.remove('bad'); ok.disabled=cd.value.length<7; };
  ok.onclick=async()=>{ const c=cd.value; if(D.pets.some(p=>p.code===c)){ er.textContent='이미 함께하고 있는 아이의 코드예요'; er.className='er err'; return; }
    if(c!=='AL-BORI'){ er.textContent='사용할 수 없는 코드예요. 코드를 다시 확인해 주세요'; er.className='er err'; anim(cd,[{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:300,fill:'none'}); return; }
    const u=UD('u1'); if(await dialog({title:'보리를 함께 기억할까요?',msg:`${u.nick}님이 보리의 공동 보호자로 초대했어요.`,ok:'함께하기',cancel:'다음에'})){ D.pets.push({id:'pet'+uid(),name:'보리',species:'dog',etc:'',look:Object.assign({},u.pet.look),met:'2019-04-12',state:'with',starDate:null,code:'AL-BORI',created:Date.now(),shared:true}); save(); toast('보리의 공동 보호자가 되었어요'); pop(); } };
  setTimeout(()=>cd.focus(),420); return el; };
SCREENS.notiSet=()=>{ const {el,body}=scr({title:'알림 설정'}); const L=[['mood','오늘의 마음 알림','하루 한 번, 마음의 날씨를 남기도록 알려 드려요'],['day','기념일 알림','처음 만난 날과 함께한 날을 챙겨 드려요'],['mem','추억 알림','예전 사진을 다시 꺼내 보여 드려요'],['comm','커뮤니티 알림','내 이야기에 남겨진 꽃과 댓글을 알려 드려요']];
  body.innerHTML=`<div class="grp" style="margin-top:8px">${L.map(([k,t,s])=>`<div class="row"><span class="tx"><b>${t}</b><small>${s}</small></span><button class="tgl ${D.set[k]?'on':''}" role="switch" aria-checked="${!!D.set[k]}" aria-label="${t}" data-k="${k}"></button></div>`).join('')}</div><p class="cap pad" style="margin-top:14px">알림을 꺼도 감정 기록과 커뮤니티는 그대로 쓸 수 있어요.</p>`;
  $$('.tgl',body).forEach(t=>t.onclick=()=>{ const k=t.dataset.k; D.set[k]=!D.set[k]; t.classList.toggle('on',D.set[k]); t.setAttribute('aria-checked',D.set[k]); save(); }); return el; };
const APP_URL='https://afterlife-liard.vercel.app/';
SCREENS.install=()=>{ const ua=navigator.userAgent, ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1), and=/Android/.test(ua);
  const sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone; const {el,body}=scr({title:'앱으로 설치하기'});
  const steps=ios?['Safari로 이 페이지를 열어 주세요.','아래쪽 공유 버튼을 눌러 주세요.','“홈 화면에 추가”를 누르고 “추가”를 눌러 주세요.']:and?['Chrome으로 이 페이지를 열어 주세요.','오른쪽 위 ⋮ 메뉴를 눌러 주세요.','“앱 설치” 또는 “홈 화면에 추가”를 눌러 주세요.']:['Chrome이나 Edge로 이 페이지를 열어 주세요.','주소창 오른쪽의 설치 아이콘을 눌러 주세요.','“설치”를 누르면 앱처럼 따로 열려요.'];
  body.innerHTML=`<div class="pad" style="text-align:center"><img src="img/logo-s.png" alt="" style="width:170px;margin:30px auto 22px"><h2 class="h2">${sa?'이미 앱으로 보고 있어요':'홈 화면에 AFTER LIFE를<br>추가해 보세요'}</h2><p class="p" style="margin-top:8px">${sa?'홈 화면 아이콘으로 언제든 다시 들어올 수 있어요.':'앱처럼 바로 열리고, 화면 전체로 볼 수 있어요.'}</p></div>
    ${sa?'':`<div class="sec-t">${ios?'iPhone · iPad':and?'Android':'컴퓨터'}에서 설치하는 방법</div><div class="grp">${steps.map((s,i)=>`<div class="row"><span class="ic" style="font:800 14px var(--sans)">${i+1}</span><span class="tx"><b style="font-weight:500;white-space:normal">${s}</b></span></div>`).join('')}</div>
    <div class="pad" style="margin-top:20px"><button class="btn go">${window.__bip?'지금 설치하기':'설치 주소 복사하기'}</button></div>`}`;
  const go=$('.go',body); if(go) go.onclick=async()=>{ if(window.__bip){ window.__bip.prompt(); try{ await window.__bip.userChoice; }catch(e){} window.__bip=null; } else copyText(APP_URL,'설치 주소를 복사했어요'); }; return el; };
addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); window.__bip=e; });
