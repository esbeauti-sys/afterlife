/* =========================================================
   나의 섬 — 살아 있는 섬 (산책 · 간식 · 공놀이 · 유리병 편지 · 물결 · 구름 · 나비/반딧불)
   ========================================================= */
const SV={
  bone:'<svg viewBox="0 0 40 24"><path d="M9 4.5a4.6 4.6 0 0 1 8.2 2.6h5.6A4.6 4.6 0 1 1 31 9.6a4.6 4.6 0 1 1 0 4.8 4.6 4.6 0 1 1-8.2 2.5h-5.6A4.6 4.6 0 1 1 9 14.4a4.6 4.6 0 1 1 0-4.8 4.6 4.6 0 0 1 0-5.1z" fill="#FFF3E2" stroke="#6B5148" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  ball:'<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="#F4A98C" stroke="#6B5148" stroke-width="1.6"/><path d="M4.5 10.5c5 2.8 15.8 2.8 21 0M4.5 19.5c5-2.8 15.8-2.8 21 0" fill="none" stroke="#FFF3E2" stroke-width="2.2" stroke-linecap="round"/><circle cx="10.5" cy="9" r="2" fill="#fff" opacity=".55"/></svg>',
  bottle:'<svg viewBox="0 0 64 40"><g transform="rotate(-14 32 20)"><rect x="6" y="11" width="40" height="20" rx="9" fill="#DDF0EE" fill-opacity=".92" stroke="#6B5148" stroke-width="1.6"/><path d="M46 15h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6" fill="#DDF0EE" stroke="#6B5148" stroke-width="1.6"/><rect x="54" y="16.5" width="6" height="9" rx="2" fill="#D9A57C" stroke="#6B5148" stroke-width="1.4"/><rect x="13" y="15.5" width="24" height="11" rx="5.5" fill="#FFF6E6" stroke="#C9A48A" stroke-width="1.1"/><path d="M17 21h16" stroke="#E2B49A" stroke-width="1.6" stroke-linecap="round"/><path d="M11 15.5c3-2.4 8-2.6 11-2.2" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></g></svg>',
  fly:'<svg viewBox="0 0 30 24"><g class="w1"><path d="M15 12C11 3 3 1 2.5 6s4.5 7 12.5 6z" fill="#F6C4B0" stroke="#6B5148" stroke-width="1.2"/><path d="M15 12c-6 2-9 6-6 8.5s6-3.5 6-8.5z" fill="#F9DCC8" stroke="#6B5148" stroke-width="1.2"/></g><g class="w2"><path d="M15 12c4-9 12-11 12.5-6s-4.5 7-12.5 6z" fill="#F6C4B0" stroke="#6B5148" stroke-width="1.2"/><path d="M15 12c6 2 9 6 6 8.5s-6-3.5-6-8.5z" fill="#F9DCC8" stroke="#6B5148" stroke-width="1.2"/></g><path d="M15 7.5v10" stroke="#6B5148" stroke-width="1.8" stroke-linecap="round"/></svg>'
};
const LETTERS={with:['오늘도 내 이름 불러 줘서 고마워. 그 목소리를 들으면 하루가 다 좋아져.','오늘 창밖에 새가 왔었어. 너한테 제일 먼저 말해 주고 싶었어.','네가 바쁜 날에도 난 기다리는 게 좋아. 문 열리는 소리가 제일 좋거든.','오늘은 사진 많이 찍어 줘. 제일 예쁜 얼굴로 기다리고 있을게.','가끔은 아무것도 안 하고 옆에 누워 있자. 그게 나한테는 제일 큰 놀이야.'],
  star:['여기는 따뜻하고 조용해. 네가 웃는 날이면 이 섬에 꽃이 하나 더 피어.','울어도 괜찮아. 대신 다 울고 나면 맛있는 거 꼭 챙겨 먹어.','나 잘 지내고 있어. 우리가 같이 걷던 길을 지날 때 가끔 내 생각 해 줘.','고마웠던 거 하나만 말할게. 나를 골라 줘서, 끝까지 안아 줘서 고마워.','오늘 하늘 봤어? 제일 반짝이는 쪽이 나야.']};
const rnd=(a,b)=>a+Math.random()*(b-a);
function playDay(){ if(!D.play||D.play.day!==TODAY()) D.play={day:TODAY(),treat:0,ball:0}; return D.play; }

function homeLife(el,st,P,sky){
  const sea=$('.hm-sea',st), amb=$('.hm-amb',st), pets=$('.hm-pets',st);
  /* 물결 */
  sea.addEventListener('pointerdown',e=>{ if(e.target.closest('.hm-bot')) return; const r=sea.getBoundingClientRect(), k=r.width/sea.offsetWidth;
    for(let i=0;i<2;i++){ const w=h('<i class="hm-rip"></i>'); w.style.left=((e.clientX-r.left)/k)+'px'; w.style.top=((e.clientY-r.top)/k)+'px'; w.style.animationDelay=(i*.18)+'s'; sea.appendChild(w); setTimeout(()=>w.remove(),1500); } });
  /* 구름 */
  $$('.hm-cl',el).forEach(c=>c.addEventListener('click',()=>{ anim(c,[{scale:1},{scale:'1.18 .86'},{scale:'.94 1.08'},{scale:1}],{duration:520,fill:'none'});
    for(let i=0;i<5;i++){ const d=h(`<i class="hm-drop"></i>`); d.style.left=rnd(20,90)+'%'; d.style.animationDelay=(i*.07)+'s'; c.appendChild(d); setTimeout(()=>d.remove(),1200); } }));
  /* 나비 · 반딧불 */
  if(sky==='night'||sky==='miss'){ for(let i=0;i<7;i++){ const f=h('<button class="hm-ff" aria-label="반딧불"></button>'); f.style.left=rnd(40,360)+'px'; f.style.top=rnd(-60,110)+'px'; f.style.animationDuration=rnd(5,9)+'s,'+rnd(1.6,3)+'s'; f.style.animationDelay=-rnd(0,8)+'s,'+-rnd(0,3)+'s'; amb.appendChild(f);
      f.onclick=()=>{ f.classList.add('pop'); setTimeout(()=>{ f.classList.remove('pop'); f.style.left=rnd(40,360)+'px'; f.style.top=rnd(-60,110)+'px'; },1600); }; } }
  else { const b=h(`<button class="hm-fly" aria-label="나비">${SV.fly}</button>`); amb.appendChild(b);
    b.onclick=()=>{ if(b._away) return; b._away=1; anim(b,[{transform:'none',opacity:1},{transform:'translate(160px,-260px) scale(.6)',opacity:0}],{duration:1400,easing:'cubic-bezier(.4,0,.6,1)'}).then(()=>setTimeout(()=>{ anim(b,[{transform:'translate(-200px,-200px) scale(.6)',opacity:0},{transform:'none',opacity:1}],{duration:1600}).then(()=>{ b._away=0; }); },7000)); }; }
  if(!P) return;
  const pe=el._pe, bub=el._bub; let busy=0;
  const place=(x,ms)=>{ pe.style.transitionDuration=ms+'ms'; pe.style.left=x+'px'; if(bub){ bub.style.transitionDuration=ms+'ms'; bub.style.left=(x+50)+'px'; } const hn=$('.hm-hint',pets); if(hn){ hn.style.transitionDuration=ms+'ms'; hn.style.left=(x+48)+'px'; } };
  const walk=(x)=>{ const dx=x-pe._x; if(Math.abs(dx)<4) return Promise.resolve(); const ms=Math.min(1500,Math.max(500,Math.abs(dx)*9)); const pw=$('.hm-pw',pe);
    pw.classList.toggle('fl',dx<0); pe._x=x; place(x,ms);
    const hops=Math.max(2,Math.round(ms/260)); anim($('.pv',pe),[{transform:'none'},{transform:'translateY(-7px) rotate(-2deg)'},{transform:'none'}],{duration:ms/hops,iterations:hops,fill:'none',easing:'ease-in-out'});
    return new Promise(r=>setTimeout(r,ms)); };
  const hearts=(n)=>{ for(let i=0;i<n;i++){ const ht=h(`<i class="hm-ht">${IC.heart}</i>`); ht.style.left=(30+Math.random()*40)+'px'; ht.style.animationDelay=(i*.12)+'s'; pe.appendChild(ht); setTimeout(()=>ht.remove(),1600); } };
  const hop=()=>anim($('.pv',pe),[{transform:'none'},{transform:'translateY(-16px) scale(1.04,.96)'},{transform:'translateY(0) scale(.98,1.03)'},{transform:'none'}],{duration:520,fill:'none'});
  /* 혼자 산책 */
  const iv=setInterval(()=>{ if(!el.isConnected){ clearInterval(iv); return; } if(busy||topS().el!==el||$('.sheet')||!D.petTapped||document.hidden) return;
    const r=Math.random(); if(r<.55){ let x=pe._x+(Math.random()<.5?-1:1)*rnd(30,80); x=Math.max(56,Math.min(236,x)); busy=1; walk(x).then(()=>{ busy=0; if(Math.random()<.5) el._say(); }); }
    else if(r<.8) el._say(); },6500);
  /* 놀아 주기 */
  const pl=h(`<div class="hm-play"><button class="tr" aria-label="간식 주기">${SV.bone}<span>간식</span></button><button class="bl" aria-label="공 던지기">${SV.ball}<span>공놀이</span></button></div>`); el.appendChild(pl);
  const star=P.state==='star';
  $('.tr',pl).onclick=async()=>{ if(busy) return; const pd=playDay(); if(pd.treat>=3){ el._say(star?'마음만으로도 배불러':'배불러! 내일 또 줘'); hop(); return; } busy=1; pd.treat++; save();
    const dir=Math.random()<.5?-1:1; let bx=pe._x+48+dir*rnd(60,100); bx=Math.max(60,Math.min(320,bx)); const fy=pe._y+88;
    const bo=h(`<i class="hm-treat">${SV.bone}</i>`); bo.style.left=bx+'px'; bo.style.top=fy+'px'; pets.appendChild(bo);
    await anim(bo,[{transform:'translate(-50%,-320px) rotate(-40deg)',opacity:0},{transform:'translate(-50%,-320px) rotate(-40deg)',opacity:1,offset:.1},{transform:'translate(-50%,-100%) rotate(10deg)',offset:.8},{transform:'translate(-50%,-130%) rotate(-6deg)',offset:.9},{transform:'translate(-50%,-100%) rotate(0)'}],{duration:800,easing:'ease-in'});
    await walk(Math.max(50,Math.min(236,bx-48-dir*30)));
    $('.hm-pw',pe).classList.toggle('fl',dir<0);
    anim($('.pv',pe),[{transform:'none'},{transform:'scale(1.03,.95)'},{transform:'none'}],{duration:260,iterations:3,fill:'none'});
    for(const s of [.75,.5,.25]){ await new Promise(r=>setTimeout(r,260)); bo.style.scale=s; }
    bo.remove(); hearts(4); el._say(star?'고마워, 잘 먹을게':['냠냠, 맛있어!','하나 더 없어?','최고의 간식이야!'][pd.treat-1]||'냠냠!'); busy=0; };
  $('.bl',pl).onclick=async()=>{ if(busy) return; busy=1; const pd=playDay(); pd.ball++; save();
    let bx=pe._x+48+(pe._x>150?-1:1)*rnd(90,140); bx=Math.max(50,Math.min(330,bx)); const fy=pe._y+90;
    const ba=h(`<i class="hm-ball">${SV.ball}</i>`); ba.style.left=bx+'px'; ba.style.top=fy+'px'; pets.appendChild(ba);
    const sx=380-bx; anim(ba,[{transform:`translate(calc(-50% + ${sx}px),-60px) rotate(0)`,opacity:0},{opacity:1,offset:.08},{transform:`translate(calc(-50% + ${sx*.5}px),-230px) rotate(-200deg)`,offset:.45},{transform:'translate(-50%,-100%) rotate(-400deg)',offset:.8},{transform:'translate(-50%,-160%) rotate(-440deg)',offset:.9},{transform:'translate(-50%,-100%) rotate(-470deg)'}],{duration:1000,easing:'linear'});
    await new Promise(r=>setTimeout(r,560)); const dir=bx>pe._x+48?1:-1;
    await walk(Math.max(50,Math.min(236,bx-48-dir*22)));
    await anim(ba,[{transform:'translate(-50%,-100%)'},{transform:'translate(-50%,-260%) scale(.9)'},{transform:'translate(-50%,-150%) scale(.5)',opacity:0}],{duration:460});
    ba.remove(); hop(); hearts(2); el._say(star?'같이 놀아 줘서 좋아':['잡았다!','또 던져 줘!','한 번만 더!'][Math.floor(Math.random()*3)]); busy=0; };
  /* 유리병 편지 */
  if(!D.bottle||D.bottle.day!==TODAY()){ const bt=h(`<button class="hm-bot" aria-label="유리병 편지">${SV.bottle}<i class="hm-glint"></i></button>`); sea.appendChild(bt);
    bt.onclick=()=>{ const L=LETTERS[star?'star':'with'], n=Math.floor(Date.now()/864e5); D.bottle={day:TODAY(),i:(n+D.cur)%L.length}; save();
      anim(bt,[{transform:'none'},{transform:'translateY(-30px) scale(1.2)',opacity:0}],{duration:420}).then(()=>bt.remove()); setTimeout(()=>letterSheet(P,L[D.bottle.i]),300); }; } }

function letterSheet(P,txt){ const me=D.me.name;
  const mine=()=>(D.letters||[]).filter(l=>l.pet===P.id);
  const b=h(`<div class="pad"><div class="lt-paper"><small>${TODAY().replace(/-/g,'. ')}</small><p>${me?esc(me)+'에게,<br>':''}${esc(txt)}</p><b>— ${esc(P.name)}</b></div>${mine().length?`<button class="lt-old">띄워 보낸 편지 ${mine().length}통 보기</button>`:''}</div>`);
  const ok=h('<button class="btn">답장 띄우기</button>'); const s=sheet({title:'바다에서 온 유리병',sub:`${P.name}${J.ga(P.name)} 보낸 편지가 떠내려왔어요`,body:b,foot:ok});
  const old=$('.lt-old',b); if(old) old.onclick=()=>{ s.close(); setTimeout(()=>lettersList(P),260); };
  ok.onclick=()=>{ s.close(); setTimeout(()=>{ const bb=h(`<div class="pad"><label class="fld"><textarea class="in lt-in" maxlength="200" placeholder="${esc(P.name)}에게 하고 싶은 말을 적어 주세요"></textarea></label><p class="hint"><span>${IC.lock.replace('<svg','<svg width="13" height="13" style="vertical-align:-2px;margin-right:3px"')}나에게만 보이는 편지예요</span><span class="cn">0/200</span></p></div>`);
    const go=h('<button class="btn" disabled>바다에 띄우기</button>'); const s2=sheet({title:`${P.name}에게 답장`,body:bb,foot:go}); const ta=$('textarea',bb), cn=$('.cn',bb);
    ta.oninput=()=>{ cn.textContent=ta.value.length+'/200'; go.disabled=!ta.value.trim(); }; setTimeout(()=>ta.focus(),300);
    go.onclick=()=>{ (D.letters=D.letters||[]).push({id:uid(),pet:P.id,at:Date.now(),txt:ta.value.trim()}); save(); s2.close(); toast(`${P.name}에게 편지를 띄웠어요`);
      const t=topS(); const sea=t&&$('.hm-sea',t.el); if(sea){ const bt=h(`<i class="hm-bot away">${SV.bottle}</i>`); sea.appendChild(bt); setTimeout(()=>bt.remove(),3600); } }; },260); }; }
function lettersList(P){ const L=(D.letters||[]).filter(l=>l.pet===P.id).slice().reverse();
  const b=h(`<div class="pad lt-list">${L.map(l=>{ const d=new Date(l.at); return `<div class="lt-it"><small>${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.</small><p>${esc(l.txt)}</p></div>`; }).join('')}</div>`);
  sheet({title:`${P.name}에게 띄운 편지`,body:b}); }
