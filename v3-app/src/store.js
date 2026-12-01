/* =========================================================
   저장소 — 앨범 · 사진 · 뷰어 · 추억 재생
   ========================================================= */
let SF={pet:'all',seg:'alb'};
const albCover=a=>a.cover&&PH[a.cover]?a.cover:(a.ids.find(i=>PH[i])||null);
const fmtShort=t=>{ const d=new Date(t); return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`; };
function petCardHTML(P,bg=0){ return `<span class="sc-pet" style="background:${CARD_BG[bg%6]}">${P?petL(P.look):''}</span>`; }
SCREENS.store=()=>{ const {el,body}=scr({title:'저장소',back:false,large:true,tab:true,actions:`<button class="ib im" aria-label="사진 불러오기">${IC.plus}</button>${bellBtn()}`}); wireBell(el);
  $('.im',el).onclick=async()=>{ if(!D.pets.length) return toast('먼저 우리 아이를 등록해 주세요'); const P=SF.pet==='all'?pet():D.pets.find(p=>p.id===SF.pet); await importPhotos(P.id); SF.seg='ph'; draw(); };
  const draw=()=>{ const pets=D.pets; const fP=SF.pet==='all'?null:SF.pet;
    const albs=D.albums.filter(a=>!fP||a.pet===fP).sort((a,b)=>b.created-a.created); const phs=D.photos.filter(p=>(!fP||p.pet===fP)&&PH[p.id]).sort((a,b)=>new Date(b.at)-new Date(a.at));
    let H=`${pets.length>1?`<div class="chips" style="padding-top:2px">${[['all','모두']].concat(pets.map(p=>[p.id,p.name])).map(([k,n])=>`<button class="chip ${SF.pet===k?'on':''}" data-p="${k}">${esc(n)}</button>`).join('')}</div>`:''}
      <div class="seg" style="margin-top:8px"><button data-s="alb" class="${SF.seg==='alb'?'on':''}">앨범 ${albs.length}</button><button data-s="ph" class="${SF.seg==='ph'?'on':''}">사진 ${phs.length}</button></div>`;
    if(SF.seg==='alb'){ H+=`<div class="al-grid"><button class="al new"><span class="al-cv">${IC.plus}</span><b>새 앨범</b><small>사진으로 추억을 엮어요</small></button>${albs.map(a=>{ const P=D.pets.find(p=>p.id===a.pet); const cv=albCover(a);
        return `<button class="al" data-id="${a.id}"><span class="al-cv" ${cv?`style="background-image:url(${phSrc(cv)})"`:''}>${cv?'':petCardHTML(P,a.title.length)}<i>${a.ids.length}</i></span><b>${esc(a.title)}</b><small>${P&&pets.length>1?esc(P.name)+' · ':''}${fmtShort(a.created)}</small></button>`; }).join('')}</div>`;
      if(!albs.length&&!phs.length) H+=`<div class="empty" style="padding-top:10px"><img src="img/isl2.png" alt="" style="width:230px"><b>기억을 저장하는 섬</b><p>사진을 불러오고 앨범을 만들면<br>이곳에 차곡차곡 쌓여요.</p></div>`; }
    else { if(!phs.length) H+=`<div class="empty"><img src="img/guardian.png" alt="" style="width:130px"><b>아직 불러온 사진이 없어요</b><p>오른쪽 위 + 버튼으로 사진을 불러와 주세요.</p><button class="btn sm imp" style="margin:18px auto 0">사진 불러오기</button></div>`;
      else { const g={}; phs.forEach(p=>{ const d=new Date(p.at); const k=`${d.getFullYear()}년 ${d.getMonth()+1}월`; (g[k]=g[k]||[]).push(p); });
        H+=Object.entries(g).map(([k,L])=>`<div class="sec-t">${k}<small>${L.length}장</small></div><div class="ph-grid">${L.map(p=>`<button class="ph" data-id="${p.id}" style="background-image:url(${phSrc(p.id)})">${p.cap?'<i></i>':''}</button>`).join('')}</div>`).join(''); } }
    body.innerHTML=H;
    $$('.chip',body).forEach(c=>c.onclick=()=>{ SF.pet=c.dataset.p; draw(); }); $$('.seg button',body).forEach(b=>b.onclick=()=>{ SF.seg=b.dataset.s; draw(); });
    const n=$('.al.new',body); if(n) n.onclick=()=>newAlbum(fP); $$('.al[data-id]',body).forEach(b=>b.onclick=()=>push('album',{id:b.dataset.id}));
    const im=$('.imp',body); if(im) im.onclick=()=>$('.im',el).click();
    $$('.ph',body).forEach(b=>b.onclick=()=>{ const ids=phs.map(p=>p.id); push('viewer',{ids,i:ids.indexOf(b.dataset.id)}); }); };
  draw(); el._refresh=draw; el._shown=draw; return el; };
function newAlbum(petId){ if(!D.pets.length) return toast('먼저 우리 아이를 등록해 주세요'); let pid=petId||pet().id;
  const b=h(`<div class="pad"><label class="fld"><span>앨범 이름</span><input class="in t" maxlength="20" placeholder="예: 바다에 간 날"></label>${D.pets.length>1?`<p class="rg-lb" style="margin-top:0">누구의 앨범인가요?</p><div class="chips" style="padding:0;flex-wrap:wrap">${D.pets.map(p=>`<button class="chip ${p.id===pid?'on':''}" data-p="${p.id}">${esc(p.name)}</button>`).join('')}</div>`:''}</div>`);
  const ok=h('<button class="btn" disabled>사진 고르기</button>'); const s=sheet({title:'새 앨범 만들기',body:b,foot:ok}); const t=$('.t',b);
  t.oninput=()=>ok.disabled=!t.value.trim(); setTimeout(()=>t.focus(),400);
  $$('.chip',b).forEach(c=>c.onclick=()=>{ pid=c.dataset.p; $$('.chip',b).forEach(x=>x.classList.toggle('on',x===c)); });
  ok.onclick=()=>{ const title=t.value.trim(); s.close(); setTimeout(()=>push('pick',{pet:pid,title:'사진 고르기',cta:'앨범 만들기',done:ids=>{ const a={id:'al'+uid(),pet:pid,title,ids,cover:ids[0],created:Date.now()}; D.albums.push(a); save(); pop(); setTimeout(()=>{ push('album',{id:a.id}); toast('앨범을 만들었어요'); },380); }}),250); }; }
SCREENS.pick=(prm)=>{ const sel=new Set(prm.pre||[]); const {el,body}=scr({title:prm.title||'사진 고르기'}); const foot=h(`<div class="foot"><button class="btn" disabled></button></div>`); el.appendChild(foot); const ok=$('.btn',foot);
  const draw=()=>{ const L=D.photos.filter(p=>PH[p.id]&&(!prm.pet||p.pet===prm.pet||!p.pet)).sort((a,b)=>b.added-a.added);
    body.innerHTML=`<p class="cap pad" style="margin:4px 0 12px">사진을 눌러 고르거나 해제할 수 있어요.</p><div class="ph-grid pk"><button class="ph add">${IC.camera}<span>불러오기</span></button>${L.map(p=>`<button class="ph ${sel.has(p.id)?'on':''}" data-id="${p.id}" style="background-image:url(${phSrc(p.id)})"><i>${sel.has(p.id)?[...sel].indexOf(p.id)+1:''}</i></button>`).join('')}</div>${L.length?'':'<div class="empty"><p>아직 불러온 사진이 없어요.<br>왼쪽 위 칸을 눌러 사진을 불러와 주세요.</p></div>'}`;
    $('.add',body).onclick=async()=>{ const ids=await importPhotos(prm.pet); ids.forEach(i=>sel.add(i)); draw(); };
    $$('.ph[data-id]',body).forEach(b=>b.onclick=()=>{ const id=b.dataset.id; sel.has(id)?sel.delete(id):sel.add(id); draw(); });
    ok.disabled=!sel.size; ok.textContent=sel.size?`${sel.size}장 ${prm.cta||'담기'}`:'사진을 골라 주세요'; };
  ok.onclick=()=>prm.done([...sel]); draw(); return el; };
SCREENS.album=(prm)=>{ const a=D.albums.find(x=>x.id===prm.id); const {el,body}=scr({title:'',actions:`<button class="ib mr" aria-label="더보기">${IC.more}</button>`}); el.classList.add('alb-s');
  if(!a){ body.innerHTML='<div class="empty" style="padding-top:140px"><b>앨범을 찾을 수 없어요</b></div>'; return el; }
  const draw=()=>{ const ids=a.ids.filter(i=>PH[i]); const cv=albCover(a); const P=D.pets.find(p=>p.id===a.pet);
    body.innerHTML=`<div class="ab-hero" ${cv?`style="background-image:url(${phSrc(cv)})"`:''}>${cv?'':petCardHTML(P,2)}<div class="ab-tx"><h2 class="h2">${esc(a.title)}</h2><small>${P?esc(P.name)+' · ':''}사진 ${ids.length}장 · ${fmtShort(a.created)}</small></div></div>
      <div class="ab-act"><button class="btn pl" ${ids.length?'':'disabled'}>${IC.play}추억 재생</button><button class="btn sec ad">${IC.plus}사진 추가</button></div>
      ${ids.length?`<div class="ph-grid" style="margin-top:6px">${ids.map(i=>{ const ph=D.photos.find(x=>x.id===i); return `<button class="ph" data-id="${i}" style="background-image:url(${phSrc(i)})">${ph&&ph.cap?'<i></i>':''}</button>`; }).join('')}</div>`:'<div class="empty"><p>아직 담긴 사진이 없어요.</p></div>'}<div style="height:30px"></div>`;
    $('.pl',body).onclick=()=>push('player',{album:a.id}); $('.ad',body).onclick=()=>push('pick',{pet:a.pet,pre:a.ids,title:'사진 추가',cta:'담기',done:s=>{ const before=a.ids.length; a.ids=s; if(!a.cover||!s.includes(a.cover)) a.cover=s[0]; save(); pop(); toast(s.length>before?`사진 ${s.length-before}장을 더 담았어요`:'앨범을 정리했어요'); }});
    $$('.ph',body).forEach(b=>b.onclick=()=>push('viewer',{ids,i:ids.indexOf(b.dataset.id),album:a.id})); };
  $('.mr',el).onclick=()=>menu([['edit','앨범 이름 바꾸기',()=>{ const b=h(`<div class="pad"><input class="in" maxlength="20" value="${esc(a.title)}"></div>`); const ok=h('<button class="btn">저장</button>'); const s=sheet({title:'앨범 이름',body:b,foot:ok}); ok.onclick=()=>{ const v=$('input',b).value.trim(); if(!v) return; a.title=v; save(); s.close(); draw(); toast('이름을 바꿨어요'); }; }],
    ['share','앨범 공유하기',()=>shareText({title:a.title,text:`AFTER LIFE에서 ‘${a.title}’ 앨범을 함께 봐요.`,url:location.href.split('#')[0]})],
    ['trash','앨범 삭제하기',async()=>{ if(await dialog({title:'앨범을 삭제할까요?',msg:'앨범만 지워지고 사진은 저장소에 남아요.',ok:'삭제',danger:true})){ D.albums=D.albums.filter(x=>x!==a); save(); pop(); toast('앨범을 삭제했어요'); } },true]]);
  draw(); el._refresh=draw; el._shown=draw; return el; };
SCREENS.viewer=(prm)=>{ let ids=prm.ids.slice(), i=Math.max(0,prm.i||0);
  const el=h(`<section class="vw"><header class="vw-h"><button class="ib x">${IC.close}</button><span class="vw-n"></span>${prm.ro?'<span style="width:42px"></span>':`<button class="ib mr">${IC.more}</button>`}</header><div class="vw-tr">${ids.map(id=>`<div class="vw-sl"><img src="${phSrc(id)}" alt=""></div>`).join('')}</div>${prm.ro?'':'<div class="vw-cap"><input maxlength="60" placeholder="이 사진에 한 줄 기억 남기기"></div>'}</section>`);
  const tr=$('.vw-tr',el), n=$('.vw-n',el), cap=$('.vw-cap input',el);
  const sync=()=>{ n.textContent=`${i+1} / ${ids.length}`; if(cap){ const p=D.photos.find(x=>x.id===ids[i]); cap.value=p&&p.cap||''; } };
  tr.addEventListener('scroll',()=>{ const k=Math.round(tr.scrollLeft/tr.clientWidth); if(k!==i){ i=k; sync(); } },{passive:true});
  setTimeout(()=>{ tr.scrollLeft=i*tr.clientWidth; sync(); },10);
  if(cap) cap.onchange=()=>{ const p=D.photos.find(x=>x.id===ids[i]); if(p){ p.cap=cap.value.trim(); save(); toast('한 줄 기억을 남겼어요'); } };
  $('.x',el).onclick=()=>pop(); el._back=()=>pop();
  const mr=$('.mr',el); if(mr) mr.onclick=()=>menu([prm.album&&['image','앨범 표지로 정하기',()=>{ const a=D.albums.find(x=>x.id===prm.album); a.cover=ids[i]; save(); toast('표지로 정했어요'); }],
    prm.album&&['eyeOff','앨범에서 빼기',()=>{ const a=D.albums.find(x=>x.id===prm.album); a.ids=a.ids.filter(x=>x!==ids[i]); save(); toast('앨범에서 뺐어요'); pop(); }],
    ['trash','사진 삭제하기',async()=>{ if(await dialog({title:'사진을 삭제할까요?',msg:'모든 앨범에서 함께 지워져요.',ok:'삭제',danger:true})){ const id=ids[i]; D.photos=D.photos.filter(x=>x.id!==id); D.albums.forEach(a=>{ a.ids=a.ids.filter(x=>x!==id); if(a.cover===id) a.cover=a.ids[0]; }); delete PH[id]; idbDel(id); save(); toast('사진을 삭제했어요'); pop(); } },true]]);
  return el; };
SCREENS.player=(prm)=>{ const a=D.albums.find(x=>x.id===prm.album); const ids=a.ids.filter(i=>PH[i]); const P=D.pets.find(p=>p.id===a.pet); let i=0, paused=false, t0=0, el2;
  const DUR=4200;
  const el=h(`<section class="pl"><div class="pl-bars">${ids.map(()=>'<i><b></b></i>').join('')}</div><header class="pl-h"><span class="pet-av" style="width:34px;height:34px;padding:4px 2px 1px">${P?petL(P.look):''}</span><div><b>${esc(a.title)}</b><small>${P?esc(P.name)+'와의 추억':''}</small></div><button class="ib pp">${IC.pause}</button><button class="ib x">${IC.close}</button></header><div class="pl-st"></div><p class="pl-cap"></p><div class="pl-tap"><button class="l" aria-label="이전"></button><button class="r" aria-label="다음"></button></div></section>`);
  const st=$('.pl-st',el), bars=$$('.pl-bars b',el), cp=$('.pl-cap',el);
  const show=k=>{ i=k; const im=h(`<div class="pl-im" style="background-image:url(${phSrc(ids[i])})"></div>`); const old=$('.pl-im',st); st.appendChild(im); im.animate([{opacity:0,transform:'scale(1.12)'},{opacity:1,transform:'scale(1.04)'}],{duration:900,easing:'ease-out',fill:'forwards'}).finished.then(()=>im.animate([{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:DUR,easing:'linear',fill:'forwards'}));
    if(old) old.animate([{opacity:1},{opacity:0}],{duration:700,fill:'forwards'}).finished.then(()=>old.remove());
    const ph=D.photos.find(x=>x.id===ids[i]); const c=ph&&ph.cap||(i===0?`${P?P.name:'우리 아이'}${J.wa(P?P.name:'아이')} 함께한 순간들`:''); cp.textContent=c; cp.classList.remove('on'); void cp.offsetWidth; if(c) cp.classList.add('on');
    bars.forEach((b,k)=>{ b.style.transition='none'; b.style.width=k<i?'100%':'0'; }); t0=performance.now(); };
  const end=()=>{ cancelAnimationFrame(el2); const fin=h(`<div class="pl-end"><h2 class="h2">추억 재생을 마쳤어요</h2><p class="p">${ids.length}장의 순간을 함께 돌아봤어요.</p><button class="btn">처음부터 다시 보기</button><button class="btn ghost" style="color:#F4ECE6">닫기</button></div>`); el.appendChild(fin); $('.btn',fin).onclick=()=>{ fin.remove(); show(0); loop(); }; $('.ghost',fin).onclick=()=>pop(); };
  const loop=()=>{ el2=requestAnimationFrame(t=>{ if(!el.isConnected) return; if(!paused){ const p=Math.min(1,(t-t0)/DUR); bars[i].style.width=(p*100)+'%'; if(p>=1){ if(i<ids.length-1) show(i+1); else return end(); } } loop(); }); };
  $('.l',el).onclick=()=>show(Math.max(0,i-1)); $('.r',el).onclick=()=>{ if(i<ids.length-1) show(i+1); else { bars[i].style.width='100%'; end(); } };
  $('.pp',el).onclick=()=>{ paused=!paused; $('.pp',el).innerHTML=paused?IC.play:IC.pause; if(!paused) t0=performance.now()-parseFloat(bars[i].style.width||0)/100*DUR; };
  $('.x',el).onclick=()=>pop(); el._back=()=>pop();
  setTimeout(()=>{ show(0); loop(); },350); return el; };
