/* =========================================================
   나의 섬 · 오늘의 마음 · 알림
   ========================================================= */
const SPOTS=[[78,52],[212,40],[150,62],[262,58]];
function skyOf(){ const m=D.moods[TODAY()]; const hr=new Date().getHours(); if(m) return W[m.w].sky; if(hr>=20||hr<5) return 'night'; if(hr>=17) return 'sunset'; return 'base'; }
SCREENS.home=()=>{ const {el,body}=scr({back:false,tab:true}); el.classList.add('home-s'); body.remove();
  const P=pet(); const sky=skyOf();
  el.insertAdjacentHTML('afterbegin',`<div class="hm-sky" style="background-image:url(img/bg-${sky}.jpg)"></div><div class="hm-cl c1"></div><div class="hm-cl c2"></div>${D.moods[TODAY()]&&D.moods[TODAY()].w==='rain'?'<div class="hm-rain"></div>':''}`);
  $('.hd',el).innerHTML=`${P?'':'<span style="width:42px"></span>'}<button class="hm-pet" ${P?'':'hidden'} ${D.pets.length>1?'':'disabled'}>${P?`<span class="pet-av" style="width:30px;height:30px;padding:3px 2px 1px">${petL(P.look)}</span><b>${esc(P.name)}</b>${D.pets.length>1?IC.chevD:''}`:''}</button><img class="hm-logo" src="img/logo-s.png" alt="AFTER LIFE"><div class="sp"></div>${bellBtn()}`;
  wireBell(el); if(sky==='night') el.classList.add('night'); el.dataset.chrome={day:'#8EC8F2',night:'#3E4C82',sunset:'#F7D2B6',base:'#F3E4DE'}[sky]||'#F3E4DE';
  const stageEl=h(`<div class="hm-stage"><div class="hm-date">${new Date().getMonth()+1}월 ${new Date().getDate()}일 ${DOW[new Date().getDay()]}요일</div>
    ${P?`<div class="hm-dd">${P.met?`${esc(P.name)}${J.wa(P.name)} 함께한 지 <b>${dday(P.met).toLocaleString()}</b>일째`:`${esc(P.name)}의 섬`}</div>`:''}
    <div class="hm-isl"><img src="img/isl1.png" alt=""><div class="hm-pets"></div></div></div>`);
  el.appendChild(stageEl);
  const pets=$('.hm-pets',stageEl);
  D.pets.forEach((p,i)=>{ const s=SPOTS[i%4]; const pe=h(`<button class="hm-p ${i===D.cur?'cur':''}" style="left:${s[0]}px;top:${s[1]}px;z-index:${i===D.cur?3:2}" aria-label="${esc(p.name)}">${petL(p.look)}</button>`);
    pe.onclick=()=>{ if(i!==D.cur){ D.cur=i; save(); replaceAll('home',null,false); return; } petTap(pe,p); }; pets.appendChild(pe); });
  if(P){ const b=h(`<div class="hm-say"></div>`); const cur=$('.hm-p.cur',pets); pets.appendChild(b); const pos=SPOTS[D.cur%4]; b.style.left=(pos[0]+50)+'px'; b.style.top=(pos[1]-46)+'px'; say(b,P); el._say=()=>say(b,P); }
  $('.hm-pet',el).onclick=()=>{ if(D.pets.length<2) return; const s=sheet({title:'어떤 아이의 섬을 볼까요?',body:h(`<div class="menu">${D.pets.map((p,i)=>`<button data-i="${i}"><span class="pet-av">${petL(p.look)}</span><span style="flex:1">${esc(p.name)}</span>${i===D.cur?`<i style="color:var(--sel-bd);width:22px">${IC.check}</i>`:''}</button>`).join('')}</div>`)});
    $('.menu',s).onclick=e=>{ const b=e.target.closest('button'); if(!b) return; D.cur=+b.dataset.i; save(); s.close(); replaceAll('home',null,false); }; };
  /* bottom: today card */
  const card=h('<div class="hm-card"></div>'); el.appendChild(card);
  const drawCard=()=>{ const m=D.moods[TODAY()];
    if(m){ card.innerHTML=`<img src="${W[m.w].img}" alt=""><div class="tx"><small>오늘의 마음</small><b>${W[m.w].adj} 하루를 보내고 있어요</b>${m.line?`<p>${esc(m.line)}</p>`:''}</div><button class="hm-more" aria-label="오늘 기록 보기">${IC.chevR}</button>`;
      card.onclick=()=>dayDetail(TODAY()); }
    else { card.innerHTML=`<div class="tx" style="width:100%"><small>${P?esc(P.name)+'에게 들려주세요':'오늘의 마음'}</small><b>오늘 마음의 날씨는 어떤가요?</b><div class="hm-q">${WK.map(k=>`<button data-w="${k}"><img src="${W[k].img}" alt=""><span>${W[k].label}</span></button>`).join('')}</div></div>`;
      card.onclick=e=>{ const b=e.target.closest('[data-w]'); if(b) moodSheet(TODAY(),b.dataset.w); }; } };
  drawCard(); el._refresh=()=>replaceAll('home',null,false);
  if(P){ const seen=D.aiSeen===TODAY(); const ab=h(`<button class="hm-ai"><span class="ai-kp"><img src="img/keeper.png" alt=""></span>섬지기의 오늘 추천${seen?'':'<i></i>'}</button>`); el.appendChild(ab);
    ab.onclick=()=>{ D.aiSeen=TODAY(); save(); const d=$('i',ab); d&&d.remove(); aiSheet(); }; requestAnimationFrame(()=>el.style.setProperty('--cardh',card.offsetHeight+'px')); }
  if(!P){ const em=h('<div class="hm-empty"><b>섬이 아이를 기다려요</b><p>우리 아이를 등록하면 이 섬에서<br>함께한 시간을 모아 갈 수 있어요.</p><button class="btn">우리 아이 등록하기</button></div>'); el.appendChild(em); $('.btn',em).onclick=()=>push('reg',{add:true}); card.remove(); }
  return el; };
function say(b,P){ const L=PET_LINES[P.state==='star'?'star':'with']; b.textContent=L[Math.floor(Math.random()*L.length)]; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
function petTap(pe,P){ anim($('.pv',pe),[{transform:'translateY(0) scale(1)'},{transform:'translateY(-18px) scale(1.04,.96)'},{transform:'translateY(0) scale(.98,1.03)'},{transform:'none'}],{duration:560,fill:'none'});
  for(let i=0;i<3;i++){ const ht=h(`<i class="hm-ht">${IC.heart}</i>`); ht.style.left=(30+Math.random()*40)+'px'; ht.style.animationDelay=(i*.12)+'s'; pe.appendChild(ht); setTimeout(()=>ht.remove(),1500); }
  const t=topS(); t&&t.el._say&&t.el._say();
  clearTimeout(pe._t); pe._n=(pe._n||0)+1; if(pe._n>=2){ pe._n=0; petSheet(P); } pe._t=setTimeout(()=>pe._n=0,700); }
function petSheet(P){ const alb=D.albums.filter(a=>a.pet===P.id); const cnt=D.photos.filter(x=>x.pet===P.id).length;
  const b=h(`<div><div class="ps-hero"><div class="ps-pv">${petL(P.look)}</div><h3 class="h2">${esc(P.name)}</h3><p class="cap">${P.met?`함께한 지 ${dday(P.met).toLocaleString()}일째 · `:''}사진 ${cnt}장 · 앨범 ${alb.length}개</p></div>
    <div class="ps-acts"><button data-a="play">${IC.play}<span>추억 재생</span></button><button data-a="alb">${IC.image}<span>앨범 보기</span></button><button data-a="look">${IC.sparkle}<span>모습 꾸미기</span></button><button data-a="info">${IC.info}<span>아이 정보</span></button></div></div>`);
  const s=sheet({body:b}); $('.ps-acts',b).onclick=e=>{ const x=e.target.closest('button'); if(!x) return; s.close(); const a=x.dataset.a;
    setTimeout(()=>{ if(a==='play'){ const al=alb[alb.length-1]; if(al&&al.ids.length) push('player',{album:al.id}); else { toast('앨범을 만들면 추억을 재생할 수 있어요'); NAV.tab='store'; replaceAll('store'); } }
      if(a==='alb'){ NAV.tab='store'; replaceAll('store'); } if(a==='look') push('petLook',{pet:P.id}); if(a==='info') push('petInfo',{pet:P.id}); },200); }; }

/* ---------- mood sheet ---------- */
function moodSheet(k,pre){ const d=kd(k); let sel=pre||(D.moods[k]&&D.moods[k].w)||null; const isT=k===TODAY();
  const b=h(`<div class="pad"><div class="md-grid">${WK.map(w=>`<button data-w="${w}" class="${sel===w?'on':''}"><img src="${W[w].img}" alt=""><b>${W[w].label}</b></button>`).join('')}</div>
    <label class="fld" style="margin:16px 0 0"><input class="in ln" maxlength="40" placeholder="한 줄로 남기기 (선택)" value="${esc(D.moods[k]?D.moods[k].line:'')}"></label><p class="hint"><span>${IC.lock.replace('<svg','<svg width="13" height="13" style="vertical-align:-2px;margin-right:3px"')}나에게만 보이는 기록이에요</span><span class="cn">0/40</span></p></div>`);
  const ok=h('<button class="btn">마음 남기기</button>'); const s=sheet({title:`${d.getMonth()+1}월 ${d.getDate()}일${isT?' 오늘':''}의 마음`,sub:'지금 마음과 가장 가까운 날씨를 골라 주세요',body:b,foot:ok});
  const ln=$('.ln',b), cn=$('.cn',b); const upd=()=>{ cn.textContent=`${ln.value.length}/40`; ok.disabled=!sel; }; ln.oninput=upd; upd();
  $('.md-grid',b).onclick=e=>{ const x=e.target.closest('button'); if(!x) return; sel=x.dataset.w; $$('.md-grid button',b).forEach(y=>y.classList.toggle('on',y===x)); anim($('img',x),[{transform:'scale(.8)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:380,fill:'none'}); upd(); };
  ok.onclick=()=>{ if(!sel) return; D.moods[k]={w:sel,line:ln.value.trim(),at:Date.now()}; save(); s.close(); toast(isT?`오늘의 마음을 남겼어요`:`${d.getMonth()+1}월 ${d.getDate()}일의 마음을 남겼어요`); setTimeout(refreshTop,250); };
  return s; }

/* ---------- notifications ---------- */
SCREENS.noti=()=>{ const {el,body}=scr({title:'알림',actions:'<button class="ib rd" aria-label="모두 읽음">'+IC.check+'</button>'});
  const NI={like:IC.flowerF,comment:IC.chat,remind:IC.cal,day:IC.heart,info:IC.info};
  const draw=()=>{ if(!D.noti.length){ body.innerHTML='<div class="empty" style="padding-top:120px"><img src="img/dachs.png" alt=""><b>아직 알림이 없어요</b><p>커뮤니티 소식과 기념일을 이곳에서 알려 드릴게요.</p></div>'; return; }
    const nw=D.noti.filter(n=>!n.read), old=D.noti.filter(n=>n.read);
    const sec=(t,L)=>L.length?`<div class="sec-t">${t}</div><div class="grp">${L.map(n=>`<button class="row nt ${n.read?'':'new'}" data-id="${n.id}"><span class="ic">${NI[n.type]||IC.bell}</span><span class="tx"><b style="font-weight:${n.read?500:600};white-space:normal;line-height:1.5">${esc(n.txt)}</b><small>${ago(n.at)}</small></span></button>`).join('')}</div>`:'';
    body.innerHTML=sec('새 알림',nw)+sec('지난 알림',old)+'<div style="height:30px"></div>';
    $$('.nt',body).forEach(r=>r.onclick=()=>{ const n=D.noti.find(x=>x.id===r.dataset.id); n.read=true; save(); updateBells(); const g=n.go; if(!g) return draw();
      if(g.post) push('post',{id:g.post}); else if(g.tab){ NAV.tab=g.tab; replaceAll(g.tab); } }); };
  $('.rd',el).onclick=()=>{ D.noti.forEach(n=>n.read=true); save(); updateBells(); draw(); toast('모두 읽음으로 표시했어요'); };
  draw(); el._refresh=draw; return el; };
