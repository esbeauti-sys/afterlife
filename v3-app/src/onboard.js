/* =========================================================
   Onboarding · Character editor
   ========================================================= */
const SPECIES=[['dog','강아지',{br:0,col:'#FEE3C2',pat:'none',acc2:-1,eye:1}],['cat','고양이',{br:13,col:'#C7B8BB',pat:'spot',pc:'#6E6464',acc2:-1,eye:1}],['etc','다른 친구',{br:19,eye:1}]];
const defLook=sp=>JSON.parse(JSON.stringify((SPECIES.find(s=>s[0]===sp)||SPECIES[0])[2]));

/* ---------- character editor ---------- */
function charEditor(look,species,onChange){
  if(!species||!BREEDS.some(b=>b[0]===species)) species=(BREEDS.find(b=>b[2]===(look.br|0))||BREEDS[0])[0];
  const L=look; let T='br';
  const el=h(`<div class="ce"><div class="ce-stage"><div class="ce-pv"></div><button class="ce-dice" aria-label="랜덤으로 꾸미기">${IC.dice}<span>랜덤</span></button></div><div class="ce-tabs"></div><div class="ce-panel"></div></div>`);
  const tabs=()=>isEtc(L.br)?[['br','동물'],['col',(EML[L.br]||['몸 색'])[0]]].concat(EML[L.br]&&EML[L.br][1]?[['pc2',EML[L.br][1]]]:[]).concat([['eye','눈']]):[['br','종류'],['col','털색'],['pat','무늬'],['eye','눈'],['acc2','소품']];
  const draw=()=>{ $('.ce-pv',el).innerHTML=petL(L); const tb=$('.ce-tabs',el); if(!tabs().some(t=>t[0]===T)) T='br';
    tb.innerHTML=tabs().map(([k,n])=>`<button data-k="${k}" class="${k===T?'on':''}">${n}</button>`).join(''); tb.onclick=e=>{ const b=e.target.closest('button'); if(b){ T=b.dataset.k; draw(); } };
    const p=$('.ce-panel',el); let H='';
    if(T==='br'){ const list=BREEDS.filter(b=>species==='all'||b[0]===species); H=`<div class="ce-grid">${list.map(([t,n,i])=>`<button class="ce-br ${L.br===i?'on':''}" data-v="${i}"><span class="ce-th">${petL(Object.assign({},L,{br:i,acc2:-1,halo:0}))}</span><small>${n}</small></button>`).join('')}</div>`; }
    if(T==='col'&&!isEtc(L.br)) H=`<div class="ce-sw">${PCOL.map(([c,n])=>`<button class="${L.col===c?'on':''}" data-v="${c}"><i style="background:${c}"></i><small>${n}</small></button>`).join('')}</div>`;
    if((T==='col'||T==='pc2')&&isEtc(L.br)){ const cur=T==='col'?L.col:L.pc2; H=`<div class="ce-sw"><button class="${!cur?'on':''}" data-v=""><i class="orig" style="background:url(img/pet2/${L.br}_o.png) 50% 40%/cover #fff"></i><small>원래 색</small></button>${ECOL.map(([c,n])=>`<button class="${cur===c?'on':''}" data-v="${c}"><i style="background:${c}"></i><small>${n}</small></button>`).join('')}</div>`; }
    if(T==='pat') H=`<div class="ce-row">${PPAT.map(([k,n])=>`<button class="ce-op ${(L.pat||'none')===k?'on':''}" data-v="${k}"><span class="ce-th">${petL(Object.assign({},L,{pat:k,pc:L.pc||'#E5B6A4',acc2:-1}))}</span><small>${n}</small></button>`).join('')}</div>${L.pat&&L.pat!=='none'?`<p class="ce-lb">무늬 색</p><div class="ce-sw">${PPC.map(c=>`<button class="pc ${L.pc===c?'on':''}" data-pc="${c}"><i style="background:${c}"></i></button>`).join('')}</div>`:''}`;
    if(T==='eye') H=`<div class="ce-row">${[[1,'뜬 눈'],[0,'감은 눈']].map(([v,n])=>`<button class="ce-op ${(L.eye?1:0)===v?'on':''}" data-v="${v}"><span class="ce-th">${petL(Object.assign({},L,{eye:v,acc2:-1}))}</span><small>${n}</small></button>`).join('')}</div>`;
    if(T==='acc2') H=`<div class="ce-grid">${PACC2.map(([v,n])=>`<button class="ce-br ${L.acc2===v?'on':''}" data-v="${v}"><span class="ce-th">${petL(Object.assign({},L,{acc2:v}))}</span><small>${n}</small></button>`).join('')}</div>`;
    p.innerHTML=H;
    p.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.pc){ L.pc=b.dataset.pc; } else { const v=b.dataset.v; if(T==='br') L.br=+v; else if(T==='col') L.col=v||undefined; else if(T==='pc2') L.pc2=v||undefined; else if(T==='pat'){ L.pat=v; if(!L.pc) L.pc='#E5B6A4'; } else if(T==='eye') L.eye=+v; else if(T==='acc2') L.acc2=+v; }
      const sc=p.scrollTop; draw(); $('.ce-panel',el).scrollTop=sc; bump(); onChange&&onChange(L); };
  };
  const bump=()=>{ const pv=$('.ce-pv .pv',el); pv&&anim(pv,[{transform:'scale(.92)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:320,fill:'none'}); };
  $('.ce-dice',el).onclick=()=>{ const list=BREEDS.filter(b=>species==='all'||b[0]===species); const r=a=>a[Math.floor(Math.random()*a.length)];
    L.br=r(list)[2]; L.col=r(PCOL)[0]; L.pat=r(PPAT)[0]; L.pc=r(PPC); L.acc2=r(PACC2)[0]; L.eye=Math.random()<.6?1:0;
    const d=$('.ce-dice',el); anim(d,[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:500,fill:'none'}); draw(); bump(); onChange&&onChange(L); };
  draw(); return el; }

/* ---------- splash ---------- */
SCREENS.splash=()=>{ const el=h(`<section class="splash" data-chrome="#F6E5DE"><div class="sp-img"></div><div class="sp-veil"></div><p class="sp-tag">우리 아이와 함께한 시간이 머무는 섬</p></section>`);
  let gone=false; const next=async()=>{ if(gone) return; gone=true; await withTO(CL.ready||Promise.resolve(),4500);
    const lf=D._loginFlow; if(lf){ delete D._loginFlow; save(); }
    if(D.onboarded) { NAV.tab='home'; replaceAll('home'); if(!D.tutDone) setTimeout(()=>tutorial(),900); if(CL.conflict) setTimeout(resolveConflict,700); else if(lf&&cloudOn()) setTimeout(()=>toast('구글 계정으로 로그인했어요'),600); }
    else if(lf&&cloudOn()){ replaceAll('login'); setTimeout(()=>push('reg',{}),60); }
    else replaceAll('intro'); };
  el.onclick=next; setTimeout(next,2900); return el; };

/* ---------- intro pager ---------- */
SCREENS.intro=()=>{ const S3=[
    ['img/isl1.png','우리 아이와의 시간을\n작은 섬에 담아 두어요','함께한 사진과 매일의 마음을 한곳에 모아\n언제든 다시 꺼내 볼 수 있어요.'],
    ['img/isl2.png','사진은 앨범이 되고\n하루는 기록이 돼요','추억을 앨범으로 엮고, 마음의 날씨를 남기면\n달력에 차곡차곡 쌓여요.'],
    ['img/isl3.png','같은 마음을 가진\n보호자들과 함께해요','자랑하고 싶은 날도, 그리운 날도\n함께 기억하는 섬에서 나눌 수 있어요.']];
  const el=h(`<section class="intro"><button class="in-skip">건너뛰기</button><div class="in-track">${S3.map(([img,t,p],i)=>`<div class="in-sl"><div class="in-art"><div class="in-sun"></div><img src="${img}" alt="" style="animation-delay:${-i*.8}s"></div><h2 class="h1">${esc(t).replace(/\n/g,'<br>')}</h2><p class="p">${esc(p).replace(/\n/g,'<br>')}</p></div>`).join('')}</div><div class="in-foot"><div class="in-dots">${S3.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div><button class="btn in-go">다음</button></div></section>`);
  const tr=$('.in-track',el), go=$('.in-go',el); let i=0;
  const set=n=>{ i=n; $$('.in-dots i',el).forEach((d,k)=>d.classList.toggle('on',k===i)); go.textContent=i===2?'시작하기':'다음'; };
  tr.addEventListener('scroll',()=>{ const n=Math.round(tr.scrollLeft/tr.clientWidth); if(n!==i) set(n); },{passive:true});
  go.onclick=()=>{ if(i<2) tr.scrollTo({left:(i+1)*tr.clientWidth,behavior:'smooth'}); else push('login'); };
  $('.in-skip',el).onclick=()=>push('login'); return el; };

/* ---------- login ---------- */
SCREENS.login=()=>{ const el=h(`<section class="login"><img class="lg-logo fu" src="img/logo.png" alt="AFTER LIFE"><p class="lg-tag fu" style="animation-delay:.1s">함께한 시간은 사라지지 않고<br>이 섬에 머물러요.</p><div class="lg-art fu" style="animation-delay:.2s"></div>
    <div class="lg-foot"><button class="btn white g">${'<svg viewBox="0 0 48 48" width="22" height="22"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>'}Google로 시작하기</button>
    <button class="btn ghost nl">로그인 없이 시작하기</button><p class="lg-terms">시작하면 서비스 이용약관과 개인정보 처리방침에 동의하게 돼요.</p></div></section>`);
  $('.g',el).onclick=async()=>{ const b=$('.g',el); if(CL.on){ if(CL.user){ D.authed=true; save(); push('reg'); return; } b.disabled=true; b.lastChild.textContent=' 연결하는 중…'; if(!await cloudLogin()){ b.disabled=false; b.lastChild.textContent='Google로 시작하기'; } return; } b.disabled=true; b.lastChild.textContent=' 연결하는 중…'; await wait(700); D.authed=true; save(); push('reg'); b.disabled=false; b.lastChild.textContent='Google로 시작하기'; };
  $('.nl',el).onclick=()=>{ D.authed=false; save(); push('reg'); }; return el; };

/* ---------- registration (4 steps) ---------- */
SCREENS.reg=(p)=>{ const edit=!!p.add; const R={name:'',species:'dog',etc:'',met:'',metUnknown:false,look:defLook('dog'),state:'with',starDate:'',starUnknown:true}; let step=1;
  const {el,body}=scr({title:'',back:true}); el.classList.add('reg');
  const prog=h('<div class="rg-prog"><i></i></div>'); $('.hd',el).appendChild(h('<span class="rg-step">1 / 4</span>')); el.insertBefore(prog,body);
  const foot=h('<div class="foot"><button class="btn nx">다음</button></div>'); el.appendChild(foot); const nx=$('.nx',foot);
  el._back=()=>{ if(step>1){ step--; draw(-1); } else pop(); };
  const valid=()=>step===1?R.name.trim().length>0:step===2?(R.metUnknown||!!R.met):true;
  const sync=()=>{ nx.disabled=!valid(); nx.textContent=step===4?'섬으로 데려가기':'다음'; };
  const draw=(dir=1)=>{ $('.rg-step',el).textContent=`${step} / 4`; $('i',prog).style.width=`${step*25}%`; const nm=R.name.trim()||'우리 아이';
    const box=h('<div class="rg-box"></div>');
    if(step===1){ box.innerHTML=`<h2 class="h1">우리 아이의 이름을<br>알려 주세요</h2><label class="fld" style="margin-top:28px"><input class="in nm" maxlength="12" placeholder="예: 콩이, 보리, 나비" value="${esc(R.name)}" autocomplete="off"></label>
      <p class="rg-lb">어떤 친구인가요?</p><div class="rg-sp">${SPECIES.map(([k,n,lk])=>`<button data-k="${k}" class="${R.species===k?'on':''}"><span class="rg-spv">${petL(lk)}</span><b>${n}</b></button>`).join('')}</div>
      ${R.species==='etc'?`<label class="fld" style="margin-top:14px"><input class="in et" maxlength="12" placeholder="어떤 친구인지 적어 주세요 (예: 햄스터)" value="${esc(R.etc)}"></label>`:''}`;
      const ni=$('.nm',box); ni.oninput=()=>{ R.name=ni.value; sync(); }; ni.onkeydown=e=>{ if(e.key==='Enter'&&valid()) nx.click(); };
      $('.rg-sp',box).onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(R.species!==b.dataset.k){ R.species=b.dataset.k; R.look=defLook(R.species); } draw(0); };
      const et=$('.et',box); if(et) et.oninput=()=>{ R.etc=et.value; }; }
    if(step===2){ box.innerHTML=`<h2 class="h1">${esc(nm)}${J.wa(nm)} 처음 만난 날은<br>언제인가요?</h2><p class="p" style="margin-top:10px">함께한 날을 세고, 기념일을 챙겨 드릴게요.</p>
      <div class="fld dt-w ${R.metUnknown?'off':''}" style="margin-top:28px">${dateBtn(R.met)}</div>
      <button class="rg-unk ${R.metUnknown?'on':''}"><i>${IC.check}</i>정확한 날짜가 기억나지 않아요</button><div class="rg-dd">${R.met&&!R.metUnknown?`<b>D+${dday(R.met).toLocaleString()}</b><span>오늘은 함께한 지 ${dday(R.met).toLocaleString()}일째 되는 날이에요</span>`:''}</div>`;
      $('.dbtn',box).onclick=async()=>{ if(R.metUnknown) return; const v=await datePick({title:'처음 만난 날',value:R.met}); if(v!==undefined){ R.met=v; draw(0); } };
      $('.rg-unk',box).onclick=()=>{ R.metUnknown=!R.metUnknown; if(R.metUnknown) R.met=''; draw(0); }; }
    if(step===3){ box.innerHTML=`<h2 class="h1">${esc(nm)}의 모습을<br>만들어 주세요</h2><p class="p" style="margin-top:10px">나중에 우리 집에서 언제든 바꿀 수 있어요.</p>`; box.appendChild(charEditor(R.look,R.species,null)); }
    if(step===4){ box.innerHTML=`<h2 class="h1">${esc(nm)}${J.eun(nm)} 지금<br>어디에 있나요?</h2><p class="p" style="margin-top:10px">어떤 상황이든 이 섬은 늘 함께 기억해요.</p>
      <div class="rg-st">${[['with','곁에서 함께 지내고 있어요','매일의 순간을 차곡차곡 모아요'],['star','무지개다리를 건넜어요','그리운 마음을 천천히 돌봐요']].map(([k,t,s])=>`<button data-k="${k}" class="${R.state===k?'on':''}"><span class="rg-stv">${petL(Object.assign({},R.look,{halo:k==='star'?1:0}))}</span><span><b>${t}</b><small>${s}</small></span><i class="ck">${IC.check}</i></button>`).join('')}</div>
      ${R.state==='star'?`<div class="fld" style="margin-top:18px"><span>별이 된 날 · 선택</span>${dateBtn(R.starDate)}</div>`:''}`;
      $('.rg-st',box).onclick=e=>{ const b=e.target.closest('button'); if(b){ R.state=b.dataset.k; draw(0); } }; const sd=$('.dbtn',box); if(sd) sd.onclick=async()=>{ const v=await datePick({title:'별이 된 날',value:R.starDate,clear:'날짜 지우기'}); if(v!==undefined){ R.starDate=v; draw(0); } }; }
    const old=$('.rg-box',body); body.appendChild(box); body.scrollTop=0;
    if(old){ if(dir===0) old.remove(); else { anim(old,[{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-40*dir}px)`}],{duration:220}).then(()=>old.remove()); anim(box,[{opacity:0,transform:`translateX(${40*dir}px)`},{opacity:1,transform:'none'}],{duration:340,delay:120}); } }
    sync(); if(step===1&&dir!==0) setTimeout(()=>{ const n=$('.nm',box); n&&!R.name&&n.focus(); },420); };
  nx.onclick=()=>{ if(!valid()) return; if(step<4){ step++; draw(1); return; }
    const P={id:'pet'+uid(),name:R.name.trim(),species:R.species,etc:R.etc.trim(),look:Object.assign({},R.look,{halo:R.state==='star'?1:0}),met:R.metUnknown?null:R.met,state:R.state,starDate:R.state==='star'?(R.starDate||null):null,code:newCode(),_c:'AL-'+Math.random().toString(36).slice(2,6).toUpperCase(),created:Date.now()};
    D.pets.push(P); D.cur=D.pets.length-1; save(); push('regPhotos',{pet:P.id,add:edit}); };
  draw(0); return el; };

SCREENS.regPhotos=(p)=>{ const P=D.pets.find(x=>x.id===p.pet); let ids=[];
  const {el,body}=scr({title:'',back:false}); const foot=h('<div class="foot"><button class="btn nx">사진 불러오기</button><button class="btn ghost sk">나중에 할게요</button></div>'); el.appendChild(foot);
  const draw=()=>{ body.innerHTML=`<div class="pad"><h2 class="h1" style="margin-top:18px">${esc(P.name)}의 사진을<br>불러올까요?</h2><p class="p" style="margin-top:10px">고른 사진만 섬에 담겨요. 불러온 사진은<br>앨범과 추억 재생에 사용돼요.</p></div>
    ${ids.length?`<div class="rp-grid">${ids.map(i=>`<span style="background-image:url(${phSrc(i)})"><button class="rp-x" data-id="${i}" aria-label="사진 빼기">${IC.close}</button></span>`).join('')}<button class="rp-add" aria-label="사진 더 불러오기">${IC.plus}</button></div><p class="cap" style="text-align:center;margin-top:12px">사진 ${ids.length}장을 골랐어요</p>`
      :`<div class="rp-art"><img src="img/guardian.png" alt=""></div>`}`;
    $('.nx',foot).textContent=ids.length?'다음':'사진 불러오기'; const a=$('.rp-add',body); if(a) a.onclick=add; $$('.rp-x',body).forEach(x=>x.onclick=()=>{ const id=x.dataset.id; ids=ids.filter(v=>v!==id); D.photos=D.photos.filter(v=>v.id!==id); delete PH[id]; idbDel(id); save(); draw(); }); };
  const add=async()=>{ const n=await importPhotos(P.id); ids=ids.concat(n); draw(); };
  $('.nx',foot).onclick=()=>{ if(!ids.length){ add(); return; } D.albums.push({id:'al'+uid(),pet:P.id,title:`${P.name}의 첫 앨범`,ids:ids.slice(),cover:ids[0],created:Date.now()}); save(); push('arrive',{pet:P.id,add:p.add}); };
  $('.sk',foot).onclick=()=>push('arrive',{pet:P.id,add:p.add}); draw(); return el; };

SCREENS.arrive=(p)=>{ const P=D.pets.find(x=>x.id===p.pet);
  const el=h(`<section class="arrive"><div class="ar-sky"></div><div class="ar-sea"></div><div class="ar-isl"><img src="img/isl1.png" alt=""><div class="ar-pet">${petL(P.look)}</div><i class="ar-sp s1"></i><i class="ar-sp s2"></i><i class="ar-sp s3"></i></div>
    <div class="ar-tx"><h2 class="h1">${esc(P.name)}${J.ga(P.name)} 섬에<br>도착했어요</h2><p class="p">이제 이곳에서 함께한 시간을<br>천천히 모아 가요.</p></div><div class="foot"><button class="btn">섬으로 가기</button></div></section>`);
  $('.btn',el).onclick=()=>{ const first=!D.onboarded; D.onboarded=true; save(); NAV.tab='home'; replaceAll('home'); if(first&&!D.tutDone) setTimeout(()=>tutorial(),900); };
  return el; };
