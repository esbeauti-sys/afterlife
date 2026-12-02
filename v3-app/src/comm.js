/* =========================================================
   커뮤니티 — 함께 기억하는 섬
   ========================================================= */
const ME=()=>({id:'me',nick:D.me.name||'보호자',av:D.me.av,pet:pet()?{name:pet().name,look:pet().look}:null});
const author=uidv=>uidv==='me'?ME():UD(uidv)||RUSER(uidv)||{nick:'알 수 없음',av:'f0'};
const likeN=p=>p.likes+(D.likes[p.id]?1:0);
const cmtN=p=>p.cm.length;
const visiblePosts=()=>D.posts.filter(p=>!D.hidden[p.id]);
function mediaHTML(p,full){ if(!p.media.length) return ''; const n=p.media.length;
  return `<div class="pm n${Math.min(n,4)} ${full?'full':''}">${p.media.slice(0,4).map((m,i)=>{ if(m.t==='img') return `<span class="pm-i" data-i="${i}" style="background-image:url('${esc(m.url)}')"></span>`; if(m.t==='ph') return `<span class="pm-i" data-i="${i}" style="background-image:url(${phSrc(m.id)})"></span>`;
    const a=author(m.u||p.u); const look=m.look||(a.pet&&a.pet.look); return `<span class="pm-i pet" data-i="${i}" style="background:${CARD_BG[(m.bg||0)%CARD_BG.length]}"><span class="pm-pv">${petL(look)}</span><small>${esc(m.name||(a.pet&&a.pet.name)||'')}</small></span>`; }).join('')}</div>`; }
function postCard(p,{compact,hl}={}){ const a=author(p.u); const B=BD(p.b); let tx=esc(p.text); if(hl){ const re=new RegExp('('+hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'); tx=tx.replace(re,'<mark>$1</mark>'); }
  return `<article class="pc" data-id="${p.id}"><header>${avEl(a.av)}<div class="pc-a"><b>${esc(a.nick)}${p.u==='me'?'<span class="me">나</span>':''}</b><small><i style="background:${B.c}"></i>${esc(B.short)} · ${ago(p.at)}</small></div><button class="ib pc-more" aria-label="더보기">${IC.more}</button></header>
    <div class="pc-tx ${compact?'c3':''}">${tx}</div>${compact?'':mediaHTML(p)}
    <footer><button class="pa like ${D.likes[p.id]?'on':''}" aria-label="꽃 남기기">${D.likes[p.id]?IC.flowerF:IC.flower}<span>${likeN(p)}</span></button><button class="pa cm" aria-label="댓글">${IC.chat}<span>${cmtN(p)}</span></button><span class="sp"></span><button class="pa sv ${D.saved[p.id]?'on':''}" aria-label="저장">${D.saved[p.id]?IC.markF:IC.mark}</button><button class="pa sh" aria-label="공유">${IC.share}</button></footer></article>`; }
function toggleLike(p,btn){ if(needLogin('꽃을 남기려면')) return; D.likes[p.id]=!D.likes[p.id]; if(!D.likes[p.id]) delete D.likes[p.id]; save(); CLX.like(p);
  if(btn){ btn.classList.toggle('on',!!D.likes[p.id]); btn.innerHTML=(D.likes[p.id]?IC.flowerF:IC.flower)+`<span>${likeN(p)}</span>`; if(D.likes[p.id]){ anim($('svg',btn),[{transform:'scale(.6) rotate(-20deg)'},{transform:'scale(1.35) rotate(10deg)'},{transform:'scale(1)'}],{duration:480,fill:'none'}); for(let i=0;i<5;i++){ const s=h('<i class="petal"></i>'); s.style.setProperty('--a',(i*72)+'deg'); btn.appendChild(s); setTimeout(()=>s.remove(),700); } } } }
function toggleSave(p,btn){ D.saved[p.id]=!D.saved[p.id]; if(!D.saved[p.id]) delete D.saved[p.id]; save(); if(btn){ btn.classList.toggle('on',!!D.saved[p.id]); btn.innerHTML=D.saved[p.id]?IC.markF:IC.mark; anim(btn,[{transform:'scale(.7)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:320,fill:'none'}); } toast(D.saved[p.id]?'저장한 글에 담았어요':'저장을 취소했어요'); }
function sharePost(p){ shareText({title:'AFTER LIFE · 함께 기억하는 섬',text:p.text.slice(0,60)+'…',url:location.href.split('#')[0]+'#post-'+p.id}); }
function postMenu(p,after){ const mine=p.u==='me';
  menu(mine?[['edit','글 수정하기',()=>push('write',{edit:p.id})],['share','공유하기',()=>sharePost(p)],['trash','글 삭제하기',async()=>{ if(await dialog({title:'이 글을 삭제할까요?',msg:'삭제한 글과 댓글은 되돌릴 수 없어요.',ok:'삭제',danger:true})){ D.posts=D.posts.filter(x=>x.id!==p.id); save(); CLX.delPost(p); toast('글을 삭제했어요'); after&&after('del'); } },true]]
    :[['mark',D.saved[p.id]?'저장 취소하기':'저장하기',()=>toggleSave(p)],['share','공유하기',()=>sharePost(p)],['eyeOff','이 글 숨기기',()=>{ D.hidden[p.id]=1; save(); toast('이 글을 숨겼어요'); after&&after('hide'); }],['flag','신고하기',()=>report(p,after),true]]); }
function report(p,after){ const R=['욕설이나 비하하는 내용이에요','광고나 홍보 글이에요','아이를 학대하는 내용이에요','개인정보가 담겨 있어요','기타']; let pick=null;
  const b=h(`<div class="pad rp">${R.map((r,i)=>`<button data-i="${i}"><i></i>${r}</button>`).join('')}</div>`); const ok=h('<button class="btn" disabled>신고하기</button>');
  const s=sheet({title:'신고하는 이유를 알려 주세요',sub:'신고 내용은 작성자에게 알려지지 않아요',body:b,foot:ok});
  b.onclick=e=>{ const x=e.target.closest('button'); if(!x) return; pick=+x.dataset.i; $$('button',b).forEach(y=>y.classList.toggle('on',y===x)); ok.disabled=false; };
  ok.onclick=()=>{ s.close(); D.hidden[p.id]=1; save(); CLX.report(p,R[pick]); toast('신고가 접수됐어요. 검토 후 조치할게요'); after&&after('hide'); }; }
function wireCards(root,rerender){ root.onclick=e=>{ const c=e.target.closest('.pc'); if(!c) return; const p=D.posts.find(x=>x.id===c.dataset.id); if(!p) return;
    if(e.target.closest('.like')) return toggleLike(p,e.target.closest('.like'));
    if(e.target.closest('.sv')) return toggleSave(p,e.target.closest('.sv'));
    if(e.target.closest('.sh')) return sharePost(p);
    if(e.target.closest('.pc-more')) return postMenu(p,()=>rerender());
    if(e.target.closest('.cm')) return push('post',{id:p.id,focus:1});
    push('post',{id:p.id}); }; }

/* ---------- root ---------- */
let CF={b:'all',sort:'new'};
SCREENS.comm=()=>{ const {el,body}=scr({title:'커뮤니티',back:false,large:true,tab:true,actions:`<button class="ib sr" aria-label="검색">${IC.search}</button>${bellBtn()}`}); wireBell(el); $('.sr',el).onclick=()=>push('csearch');
  const total=BOARDS.reduce((a,b)=>a+D.posts.filter(p=>p.b===b.id).length,0);
  body.innerHTML=`<div class="cm-hero"><div class="cm-sky"></div><img src="img/isl3.png" alt="함께 기억하는 섬"><div class="cm-ht"><b>함께 기억하는 섬</b><small>${CL.on?'같은 마음의 보호자들이 함께 기억하고 있어요':`오늘도 ${(1135+D.posts.length).toLocaleString()}명의 보호자가 함께 기억하고 있어요`}</small></div></div>
    <div class="cm-sticky"><div class="chips">${[['all','전체']].concat(BOARDS.map(b=>[b.id,b.short])).map(([k,n])=>`<button class="chip ${CF.b===k?'on':''}" data-b="${k}">${esc(n)}</button>`).join('')}</div></div>
    <div class="cm-bar"><span class="cm-n"></span><button class="cm-sort">${IC.sort}<span></span></button></div><div class="cm-feed"></div><div class="cm-end"></div>`;
  const feed=$('.cm-feed',body);
  const draw=()=>{ let L=visiblePosts(); if(CF.b!=='all') L=L.filter(p=>p.b===CF.b);
    L.sort(CF.sort==='hot'?(a,b)=>likeN(b)+cmtN(b)*3-(likeN(a)+cmtN(a)*3):CF.sort==='cm'?(a,b)=>cmtN(b)-cmtN(a):(a,b)=>b.at-a.at);
    $('.cm-n',body).innerHTML=CF.b==='all'?`이야기 <b>${L.length}</b>개`:`<b>${esc(BD(CF.b).name)}</b> · ${L.length}개`;
    $('.cm-sort span',body).textContent={new:'최신순',hot:'인기순',cm:'댓글 많은 순'}[CF.sort];
    feed.innerHTML=L.length?L.map(p=>postCard(p)).join(''):`<div class="empty"><img src="img/isl3.png" alt="" style="width:200px"><b>아직 이야기가 없어요</b><p>첫 번째 이야기를 남겨 주세요.</p></div>`;
    $$('.chips .chip',body).forEach(c=>c.classList.toggle('on',c.dataset.b===CF.b)); };
  const setB=b=>{ CF.b=b; draw(); const st=$('.cm-sticky',body); const y=st.offsetTop; if(body.scrollTop>y) body.scrollTo({top:y,behavior:'smooth'}); const c=$(`.chips .chip[data-b="${b}"]`,body); c&&c.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'}); };
  $('.chips',body).onclick=e=>{ const c=e.target.closest('.chip'); if(c) setB(c.dataset.b); };
    $('.cm-sort',body).onclick=()=>menu([['sort','최신순',()=>{ CF.sort='new'; draw(); }],['flower','인기순',()=>{ CF.sort='hot'; draw(); }],['chat','댓글 많은 순',()=>{ CF.sort='cm'; draw(); }]]);
  wireCards(feed,draw);
  const fab=h(`<button class="fab">${IC.pen}<span>글쓰기</span></button>`); el.appendChild(fab); fab.onclick=()=>push('write',{b:CF.b!=='all'?CF.b:null});
  let ly=0; body.addEventListener('scroll',()=>{ const y=body.scrollTop; fab.classList.toggle('mini',y>ly&&y>120); ly=y; el.classList.toggle('scrolled',y>150); },{passive:true});
  draw(); const sync=()=>{ if(CL.on) feedFetch().then(ok=>{ if(ok&&el.isConnected) draw(); }); }; sync(); el._refresh=draw; el._shown=()=>{ draw(); sync(); }; return el; };

/* ---------- post detail ---------- */
SCREENS.post=(prm)=>{ const p=D.posts.find(x=>x.id===prm.id); const B=p?BD(p.b):BOARDS[0];
  const {el,body}=scr({title:B.name,actions:`<button class="ib mr" aria-label="더보기">${IC.more}</button>`}); el.classList.add('pd-s');
  if(!p){ body.innerHTML='<div class="empty" style="padding-top:140px"><b>삭제되었거나 볼 수 없는 글이에요</b></div>'; return el; }
  let reply=null;
  const bar=h(`<div class="cmt-bar"><div class="cmt-rp" hidden><span></span><button>${IC.close}</button></div><div class="cmt-in">${avEl(D.me.av,'s')}<textarea rows="1" maxlength="300" placeholder="따뜻한 댓글을 남겨 주세요"></textarea><button class="cmt-send" disabled aria-label="보내기">${IC.send}</button></div></div>`); el.appendChild(bar);
  const ta=$('textarea',bar), sd=$('.cmt-send',bar);
  const grow=()=>{ ta.style.height='auto'; ta.style.height=Math.min(ta.scrollHeight,110)+'px'; sd.disabled=!ta.value.trim(); }; ta.oninput=grow;
  const draw=()=>{ const a=author(p.u);
    body.innerHTML=`<article class="pd" data-id="${p.id}"><header>${avEl(a.av,'m')}<div class="pc-a"><b>${esc(a.nick)}${p.u==='me'?'<span class="me">나</span>':''}</b><small>${a.pet?`${esc(a.pet.name)} 보호자 · `:''}${ago(p.at)}</small></div></header>
      <div class="pd-tx">${esc(p.text)}</div>${mediaHTML(p,true)}
      <footer class="pd-act"><button class="pa like ${D.likes[p.id]?'on':''}">${D.likes[p.id]?IC.flowerF:IC.flower}<span>${likeN(p)}</span></button><button class="pa cm">${IC.chat}<span>${cmtN(p)}</span></button><span class="sp"></span><button class="pa sv ${D.saved[p.id]?'on':''}">${D.saved[p.id]?IC.markF:IC.mark}</button><button class="pa sh">${IC.share}</button></footer>
      ${likeN(p)?`<p class="pd-who">${IC.flowerF}<span><b>${likeN(p)}명</b>이 꽃을 남겼어요</span></p>`:''}</article>
      <div class="cmts"><div class="sec-t" style="padding:18px 20px 6px">댓글 ${cmtN(p)}</div>${p.cm.length?p.cm.map(c=>{ const u=author(c.u); const lk=D.cLikes[c.id];
        return `<div class="cmt" data-id="${c.id}">${avEl(u.av,'s')}<div class="cmt-b"><div class="cmt-h"><b>${esc(u.nick)}</b>${c.u===p.u?'<span class="wr">작성자</span>':''}<small>${ago(c.at)}</small></div><p>${esc(c.text).replace(/^(@\S+)/,'<span class="at">$1</span>')}</p><div class="cmt-f"><button class="rp-b">답글 달기</button>${c.u==='me'?'<button class="del-b">삭제</button>':''}</div></div><button class="cl ${lk?'on':''}" aria-label="좋아요">${IC.heart}<span>${(c.likes||0)+(lk?1:0)||''}</span></button></div>`; }).join(''):'<div class="cmt-empty">첫 댓글로 마음을 전해 주세요.</div>'}</div><div style="height:24px"></div>`;
    $('.pd-act',body).onclick=e=>{ if(e.target.closest('.like')) toggleLike(p,e.target.closest('.like')), setTimeout(draw,520); if(e.target.closest('.sv')) toggleSave(p,e.target.closest('.sv')); if(e.target.closest('.sh')) sharePost(p); if(e.target.closest('.cm')) ta.focus(); };
    $$('.pm-i',body).forEach(m=>m.onclick=()=>{ const md=p.media[+m.dataset.i]; if(md.t==='ph') push('viewer',{ids:p.media.filter(x=>x.t==='ph').map(x=>x.id),i:p.media.filter(x=>x.t==='ph').findIndex(x=>x.id===md.id),ro:1}); });
    $('.cmts',body).onclick=async e=>{ const c=e.target.closest('.cmt'); if(!c) return; const cm=p.cm.find(x=>x.id===c.dataset.id);
      if(e.target.closest('.cl')){ D.cLikes[cm.id]=!D.cLikes[cm.id]; save(); const b=e.target.closest('.cl'); b.classList.toggle('on'); $('span',b).textContent=(cm.likes||0)+(D.cLikes[cm.id]?1:0)||''; anim(b,[{transform:'scale(.7)'},{transform:'scale(1.2)'},{transform:'scale(1)'}],{duration:300,fill:'none'}); }
      if(e.target.closest('.rp-b')){ reply=author(cm.u).nick; $('.cmt-rp',bar).hidden=false; $('.cmt-rp span',bar).textContent=`${reply}님에게 답글 남기는 중`; ta.focus(); }
      if(e.target.closest('.del-b')&&await dialog({title:'댓글을 삭제할까요?',ok:'삭제',danger:true})){ p.cm=p.cm.filter(x=>x.id!==cm.id); save(); CLX.delComment(p,cm); draw(); toast('댓글을 삭제했어요'); } }; };
  $('.cmt-rp button',bar).onclick=()=>{ reply=null; $('.cmt-rp',bar).hidden=true; };
  sd.onclick=()=>{ const t=ta.value.trim(); if(!t) return; if(needLogin('댓글을 남기려면')) return; const nc={id:p.id+'c'+uid(),u:'me',text:(reply?`@${reply} `:'')+t,at:Date.now(),likes:0}; p.cm.push(nc); save(); CLX.comment(p,nc); ta.value=''; grow(); reply=null; $('.cmt-rp',bar).hidden=true; draw(); setTimeout(()=>body.scrollTo({top:body.scrollHeight,behavior:'smooth'}),50); };
  $('.mr',el).onclick=()=>postMenu(p,k=>{ if(k==='del'||k==='hide') pop(); else draw(); });
  draw(); el._refresh=draw; if(prm.focus) setTimeout(()=>{ body.scrollTo({top:$('.cmts',body).offsetTop-20,behavior:'smooth'}); },380); return el; };

/* ---------- composer ---------- */
SCREENS.write=(prm)=>{ const ed=prm.edit?D.posts.find(x=>x.id===prm.edit):null; const dr=!ed&&D.drafts.w;
  const W0=ed?{b:ed.b,text:ed.text,media:JSON.parse(JSON.stringify(ed.media))}:{b:prm.b||null,text:'',media:[]};
  const S0=JSON.stringify(W0);
  const {el,body}=scr({title:ed?'글 수정하기':'이야기 남기기',actions:'<button class="wr-go" disabled>올리기</button>'}); el.classList.add('wr-s'); $('.bk',el).innerHTML=IC.close;
  const dirty=()=>JSON.stringify(W0)!==S0;
  el._back=async()=>{ if(!dirty()) return pop(); if(ed){ if(await dialog({title:'수정을 그만할까요?',msg:'바꾼 내용은 저장되지 않아요.',ok:'그만하기',cancel:'계속 쓰기'})) pop(); return; }
    const r=await dialog({title:'작성 중인 글을 임시 저장할까요?',msg:'다음에 글쓰기를 열면 이어서 쓸 수 있어요.',ok:'임시 저장',cancel:'삭제하고 나가기'}); if(r){ D.drafts.w=W0; save(); toast('임시 저장했어요'); } else { delete D.drafts.w; save(); } pop(); };
  const go=$('.wr-go',el);
  const draw=()=>{ const B=W0.b?BD(W0.b):null;
    body.innerHTML=`<div class="pad"><p class="wr-lb">어디에 남길까요?</p><div class="wr-bd">${BOARDS.map(b=>`<button class="chip ${W0.b===b.id?'on':''}" data-b="${b.id}"><i style="background:${b.c}"></i>${esc(b.name)}</button>`).join('')}</div>
      <div class="wr-me">${avEl(D.me.av,'s')}<b>${esc(D.me.name||'보호자')}</b>${pet()?`<span>${esc(pet().name)} 보호자</span>`:''}</div>
      <textarea class="wr-ta" maxlength="1000" placeholder="${esc(B?B.ph:'게시판을 고르고 이야기를 남겨 주세요.')}">${esc(W0.text)}</textarea>
      <div class="wr-att">${W0.media.map((m,i)=>`<span class="wr-th" style="${m.t==='ph'?`background-image:url(${phSrc(m.id)})`:`background:${CARD_BG[(m.bg||0)%6]}`}">${m.t==='pet'?`<span class="pm-pv">${petL(m.look)}</span>`:''}<button data-i="${i}" aria-label="빼기">${IC.close}</button></span>`).join('')}</div>
      <p class="wr-guide">${IC.info}<span>서로의 마음을 존중하는 이야기를 나눠 주세요. 아이를 잃은 보호자도 함께 읽는 공간이에요.</span></p></div>`;
    const ta=$('.wr-ta',body); ta.oninput=()=>{ W0.text=ta.value; upd(); }; ta.style.height='auto';
    $('.wr-bd',body).onclick=e=>{ const c=e.target.closest('.chip'); if(!c) return; W0.b=c.dataset.b; const t=ta.value; draw(); const n=$('.wr-ta',body); n.focus(); n.setSelectionRange(t.length,t.length); };
    $('.wr-att',body).onclick=e=>{ const x=e.target.closest('button[data-i]'); if(x){ W0.media.splice(+x.dataset.i,1); draw(); } };
    upd(); };
  const tools=h(`<div class="wr-tools"><button class="wt-ph">${IC.image}<span>사진</span></button><button class="wt-pet">${IC.sparkle}<span>우리 아이 카드</span></button><span class="sp"></span><span class="wr-cn">0 / 1000</span></div>`); el.appendChild(tools);
  const upd=()=>{ const t=W0.text.trim(); go.disabled=!(W0.b&&t.length>=5); $('.wr-cn',tools).textContent=`${W0.text.length} / 1000`; };
  $('.wt-ph',tools).onclick=async()=>{ if(W0.media.length>=4) return toast('사진은 네 장까지 올릴 수 있어요'); const ids=await importPhotos(pet()?pet().id:null); ids.slice(0,4-W0.media.length).forEach(id=>W0.media.push({t:'ph',id})); draw(); };
  $('.wt-pet',tools).onclick=()=>{ const P=pet(); if(!P) return toast('먼저 우리 아이를 등록해 주세요'); if(W0.media.length>=4) return toast('첨부는 네 개까지 할 수 있어요'); W0.media.push({t:'pet',look:P.look,name:P.name,bg:Math.floor(Math.random()*6)}); draw(); toast(`${P.name} 카드를 붙였어요`); };
  go.onclick=async()=>{ if(go.disabled) return; if(needLogin('이야기를 남기려면')) return;
    if(CL.on&&!ed){ go.disabled=true; const t=toast('이야기를 올리는 중이에요…',0); const p=await CLX.newPost(W0); t.close(); go.disabled=false; if(!p) return; delete D.drafts.w; save(); NAV.stack.splice(NAV.stack.length-1,1)[0].el.remove(); push('post',{id:p.id}); toast('이야기를 남겼어요'); CF.b='all'; CF.sort='new'; return; }
    if(ed){ ed.b=W0.b; ed.text=W0.text.trim(); ed.media=W0.media; ed.edited=Date.now(); save(); if(CL.on&&ed.srv) CLX.editPost(ed).then(()=>{ save(); refreshTop(); }); toast('글을 수정했어요'); pop(); setTimeout(refreshTop,400); return; }
    const p={id:'m'+uid(),u:'me',b:W0.b,at:Date.now(),text:W0.text.trim(),likes:0,media:W0.media,cm:[]}; D.posts.unshift(p); delete D.drafts.w; save();
    NAV.stack.splice(NAV.stack.length-1,1)[0].el.remove(); push('post',{id:p.id}); toast('이야기를 남겼어요'); CF.b='all'; CF.sort='new'; simulate(p); };
  if(dr){ setTimeout(async()=>{ if(await dialog({title:'임시 저장된 글이 있어요',msg:'이어서 작성할까요?',ok:'이어 쓰기',cancel:'새로 쓰기'})){ Object.assign(W0,dr); draw(); } else { delete D.drafts.w; save(); } },420); }
  draw(); setTimeout(()=>{ if(W0.b) $('.wr-ta',body).focus(); },450); return el; };
function simulate(p){ if(CL.on) return; const pick=()=>USERS[Math.floor(Math.random()*USERS.length)];
  setTimeout(()=>{ p.likes+=1; save(); const u=pick(); notify('like',`${u.nick}님이 내 이야기에 꽃을 남겼어요`,{post:p.id}); refreshTop(); },6000);
  setTimeout(()=>{ const u=pick(); const L=AUTO_REPLY[p.b]||AUTO_REPLY.b0; p.cm.push({id:p.id+'c'+uid(),u:u.id,text:L[Math.floor(Math.random()*L.length)],at:Date.now(),likes:0}); p.likes+=2; save(); notify('comment',`${u.nick}님이 댓글을 남겼어요`,{post:p.id}); refreshTop(); },14000); }

/* ---------- search ---------- */
SCREENS.csearch=()=>{ const {el,body,head}=scr({title:''}); $('.t',head).remove(); $('.sp',head).remove();
  head.insertAdjacentHTML('beforeend',`<div class="sr-box">${IC.search}<input type="search" placeholder="이야기, 닉네임 검색" enterkeyhint="search"><button class="sr-x" hidden>${IC.close}</button></div>`);
  const inp=$('input',head), x=$('.sr-x',head); let q='';
  const draw=()=>{ if(!q){ body.innerHTML=`${D.recent.length?`<div class="sec-t">최근 검색<button class="clr">모두 지우기</button></div><div class="chips" style="flex-wrap:wrap">${D.recent.map(r=>`<button class="chip rc">${esc(r)}</button>`).join('')}</div>`:''}
      <div class="sec-t">추천 검색어</div><div class="chips" style="flex-wrap:wrap">${['산책','무지개다리','간식','생일','목욕','빗질'].map(r=>`<button class="chip rc">${r}</button>`).join('')}</div>`;
      $$('.rc',body).forEach(c=>c.onclick=()=>{ inp.value=c.textContent; run(true); }); const cl=$('.clr',body); if(cl) cl.onclick=()=>{ D.recent=[]; save(); draw(); }; return; }
    const ql=q.toLowerCase(); const L=visiblePosts().filter(p=>p.text.toLowerCase().includes(ql)||author(p.u).nick.toLowerCase().includes(ql)||BD(p.b).name.includes(q));
    body.innerHTML=L.length?`<div class="sec-t"><span>검색 결과 <b>${L.length}</b></span></div><div class="cm-feed">${L.map(p=>postCard(p,{compact:true,hl:q})).join('')}</div>`:`<div class="empty" style="padding-top:90px"><b>‘${esc(q)}’에 대한 이야기가 없어요</b><p>다른 단어로 찾아보거나 직접 이야기를 남겨 보세요.</p></div>`;
    const f=$('.cm-feed',body); f&&wireCards(f,draw); };
  const run=commit=>{ q=inp.value.trim(); x.hidden=!q; if(commit&&q){ D.recent=[q].concat(D.recent.filter(r=>r!==q)).slice(0,8); save(); inp.blur(); } draw(); };
  let t; inp.oninput=()=>{ clearTimeout(t); t=setTimeout(()=>run(false),180); }; inp.onkeydown=e=>{ if(e.key==='Enter') run(true); };
  x.onclick=()=>{ inp.value=''; run(false); inp.focus(); }; draw(); setTimeout(()=>inp.focus(),420); el._refresh=draw; return el; };

/* ---------- my activity ---------- */
SCREENS.myPosts=(prm)=>{ let seg=prm.seg||'mine'; const {el,body}=scr({title:'내 활동'});
  const draw=()=>{ const L=seg==='mine'?D.posts.filter(p=>p.u==='me'):seg==='saved'?visiblePosts().filter(p=>D.saved[p.id]):visiblePosts().filter(p=>p.u!=='me'&&p.cm.some(c=>c.u==='me'));
    body.innerHTML=`<div class="seg" style="margin-top:6px">${[['mine','내가 쓴 글'],['saved','저장한 글'],['cmt','댓글 단 글']].map(([k,n])=>`<button data-k="${k}" class="${seg===k?'on':''}">${n}</button>`).join('')}</div>
      ${L.length?`<div class="cm-feed" style="margin-top:12px">${L.map(p=>postCard(p,{compact:true})).join('')}</div>`:`<div class="empty" style="padding-top:80px"><b>${seg==='mine'?'아직 쓴 글이 없어요':seg==='saved'?'저장한 글이 없어요':'댓글을 단 글이 없어요'}</b><p>${seg==='mine'?'커뮤니티에서 첫 이야기를 남겨 보세요.':'마음에 남는 이야기를 저장해 보세요.'}</p></div>`}`;
    $('.seg',body).onclick=e=>{ const b=e.target.closest('button'); if(b){ seg=b.dataset.k; draw(); } }; const f=$('.cm-feed',body); f&&wireCards(f,draw); };
  draw(); el._refresh=draw; el._shown=draw; return el; };
