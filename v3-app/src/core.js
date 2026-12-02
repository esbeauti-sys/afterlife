/* =========================================================
   AFTER LIFE v3 — core (frame · state · storage · nav · ui kit)
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const h=(html)=>{ const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; };
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const jong=w=>{ const c=String(w||'').trim().slice(-1).charCodeAt(0); if(c<0xAC00||c>0xD7A3) return false; return (c-0xAC00)%28>0; };
const J={eul:w=>jong(w)?'을':'를',eun:w=>jong(w)?'은':'는',ga:w=>jong(w)?'이':'가',wa:w=>jong(w)?'과':'와',a:w=>jong(w)?'아':'야',i:w=>jong(w)?'이':''};
const ymd=d=>{ d=new Date(d); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const TODAY=()=>ymd(new Date());
const kd=k=>{ const [y,m,d]=k.split('-').map(Number); return new Date(y,m-1,d); };
const fmtD=k=>{ if(!k) return '기억나지 않아요'; const d=kd(k); return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`; };
const DOW=['일','월','화','수','목','금','토'];
const ago=t=>{ const s=(Date.now()-new Date(t))/1000; if(s<60) return '방금'; if(s<3600) return `${Math.floor(s/60)}분 전`; if(s<86400) return `${Math.floor(s/3600)}시간 전`; if(s<172800) return '어제'; const d=new Date(t); return `${d.getMonth()+1}월 ${d.getDate()}일`; };
const dday=k=>Math.floor((new Date().setHours(0,0,0,0)-kd(k))/864e5)+1;
const num=n=>n>=10000?(n/10000).toFixed(1).replace('.0','')+'만':n>=1000?n.toLocaleString():String(n);

/* ---------- icons ---------- */
const S=(p,v='0 0 24 24',x='')=>`<svg viewBox="${v}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${x}>${p}</svg>`;
const IC={
  back:S('<path d="M15 4 7 12l8 8"/>'),
  close:S('<path d="M6 6l12 12M18 6 6 18"/>'),
  bell:S('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>'),
  search:S('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>'),
  more:S('<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>'),
  plus:S('<path d="M12 5v14M5 12h14"/>'),
  pen:S('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
  flower:'<svg viewBox="0 0 24 24"><circle cx="12.00" cy="7.70" r="3.7" fill="currentColor"/><circle cx="16.09" cy="10.67" r="3.7" fill="currentColor"/><circle cx="14.53" cy="15.48" r="3.7" fill="currentColor"/><circle cx="9.47" cy="15.48" r="3.7" fill="currentColor"/><circle cx="7.91" cy="10.67" r="3.7" fill="currentColor"/><circle cx="12" cy="12" r="2.7" fill="#FFFEFB"/></svg>',
  flowerF:'<svg viewBox="0 0 24 24"><circle cx="12.00" cy="7.70" r="3.7" fill="#F2B37E"/><circle cx="16.09" cy="10.67" r="3.7" fill="#F2B37E"/><circle cx="14.53" cy="15.48" r="3.7" fill="#F2B37E"/><circle cx="9.47" cy="15.48" r="3.7" fill="#F2B37E"/><circle cx="7.91" cy="10.67" r="3.7" fill="#F2B37E"/><circle cx="12" cy="12" r="2.7" fill="#FCE7A8"/></svg>',
  chat:S('<path d="M4 12a8 7 0 1 1 3.4 5.7L4 19l1.1-3.2A6.8 6.8 0 0 1 4 12z"/>'),
  mark:S('<path d="M7 4h10v16l-5-3.6L7 20z"/>'),
  markF:'<svg viewBox="0 0 24 24"><path d="M7 4h10v16l-5-3.6L7 20z" fill="#D99B82" stroke="#B9765D" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  share:S('<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>'),
  image:S('<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>'),
  camera:S('<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8L10 4h4l1.7 2h1.8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/>'),
  check:S('<path d="m5 12.5 4.5 4.5L19 7.5"/>',undefined,'stroke-width="2.4"'),
  chev:'<svg class="chev" viewBox="0 0 8 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m1.5 1.5 5 5.5-5 5.5"/></svg>',
  chevD:S('<path d="m6 9 6 6 6-6"/>'),
  chevL:S('<path d="m14.5 6-6 6 6 6"/>'),chevR:S('<path d="m9.5 6 6 6-6 6"/>'),
  play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><rect x="7" y="5.5" width="3.6" height="13" rx="1.2" fill="currentColor"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1.2" fill="currentColor"/></svg>',
  trash:S('<path d="M5 7h14M10 7V5h4v2M7 7l.8 12h8.4L17 7"/>'),
  edit:S('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
  copy:S('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  flag:S('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  eyeOff:S('<path d="M3 3l18 18M10.6 6.2A9.6 9.6 0 0 1 12 6c5 0 8.5 4.5 9 6-.3.8-1.2 2.3-2.6 3.6M6.5 7.6C4.6 8.9 3.4 10.8 3 12c.5 1.5 4 6 9 6 1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  cal:S('<rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3.5v4M15 3.5v4"/>'),
  user:S('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-3.8 3.8-5.8 7.5-5.8s6.7 2 7.5 5.8"/>'),
  users:S('<circle cx="9" cy="9" r="3.4"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="8" r="2.6"/><path d="M16.5 13.2c2.5.1 4.2 1.7 4.6 4.3"/>'),
  key:S('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>'),
  dl:S('<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19h14"/>'),
  lock:S('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
  dice:S('<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.1" fill="currentColor"/><circle cx="15" cy="15" r="1.1" fill="currentColor"/><circle cx="15" cy="9" r="1.1" fill="currentColor"/><circle cx="9" cy="15" r="1.1" fill="currentColor"/>'),
  send:S('<path d="M4.5 12 20 4.5 15.5 20l-3.2-6.3z"/><path d="m12.3 13.7 3.6-3.6"/>'),
  heart:S('<path d="M12 19.5s-7.5-4.3-7.5-9.7A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6c0 5.4-7.5 9.7-7.5 9.7z"/>'),
  info:S('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>'),
  sparkle:S('<path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.5 6.5l2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5"/>'),
  music:S('<path d="M9 17V6l10-2v11"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>'),
  refresh:S('<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M19 4v4.5h-4.5"/>'),
  sort:S('<path d="M7 5v14M4 16l3 3 3-3M17 19V5M14 8l3-3 3 3"/>'),
  hand:S('<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a5 5 0 0 1-3.9-1.9L5 15.3a1.6 1.6 0 0 1 2.4-2L9 15"/>'),
  phone:S('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>'),
};
const TABI={
  set:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M11.2 3.2a1.3 1.3 0 0 1 1.6 0l8 6.4c.9.7.4 2.1-.7 2.1H19v7.1a2 2 0 0 1-2 2h-3.2v-5h-3.6v5H7a2 2 0 0 1-2-2v-7.1H3.9c-1.1 0-1.6-1.4-.7-2.1z"/></svg>',
  comm:'<svg viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M12 3.5c4.9 0 8.6 3.2 8.6 7.4s-3.7 7.4-8.6 7.4c-1 0-2-.1-2.9-.4L5 20l.9-3.6C4.3 15 3.4 13 3.4 10.9 3.4 6.7 7.1 3.5 12 3.5zM8.3 9.7a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm3.7 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm3.7 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="15.6" rx="4.6" ry="3.9"/><ellipse cx="6.1" cy="10.6" rx="1.9" ry="2.4" transform="rotate(-18 6.1 10.6)"/><ellipse cx="9.6" cy="6.9" rx="1.9" ry="2.5" transform="rotate(-6 9.6 6.9)"/><ellipse cx="14.4" cy="6.9" rx="1.9" ry="2.5" transform="rotate(6 14.4 6.9)"/><ellipse cx="17.9" cy="10.6" rx="1.9" ry="2.4" transform="rotate(18 17.9 10.6)"/></svg>',
  store:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 7.2A2.2 2.2 0 0 1 5.2 5h4.1l2 2.2h7.5A2.2 2.2 0 0 1 21 9.4v8.4a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 17.8z"/></svg>',
  emo:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8.6" cy="8.6" r="3.3"/><rect x="7.9" y="1.6" width="1.4" height="2.6" rx=".7"/><rect x="1.6" y="7.9" width="2.6" height="1.4" rx=".7"/><rect x="3.2" y="3.6" width="1.4" height="2.6" rx=".7" transform="rotate(-45 3.9 4.9)"/><rect x="12.6" y="3.6" width="1.4" height="2.6" rx=".7" transform="rotate(45 13.3 4.9)"/><path d="M8.6 20.4a3.6 3.6 0 0 1-.2-7.2 4.9 4.9 0 0 1 9.3 1.3 3 3 0 0 1-.2 5.9z"/></svg>',
};
/* ---------- weather / mood ---------- */
const W={
  sun:{img:'img/sun.png',label:'평온해요',adj:'평온한',sky:'calm'},
  cloud:{img:'img/cloud.png',label:'무덤덤해요',adj:'무덤덤한',sky:'base'},
  rain:{img:'img/rain.png',label:'무기력해요',adj:'무기력한',sky:'base'},
  moon:{img:'img/moon.png',label:'그리워요',adj:'그리운',sky:'night'},
};
const WK=['sun','cloud','rain','moon'];

/* ---------- avatars ---------- */
const PPL=['f0','f1','f2','f3','f4','f5','f6','f7','s0','s1','s2','s3','s4','s5','s6','s7'];
const avStyle=a=>`background-image:url(img/ppl/${a||'f0'}.png)`;
const avEl=(a,cls='')=>{ if(a&&typeof a==='object'){ const bg=AVBG[(JSON.stringify(a).length)%AVBG.length]; return `<span class="av svg ${cls}" style="background:${a.bg||bg}">${renderHead(a)}</span>`; } return `<span class="av ${cls}" style="${avStyle(a)}"></span>`; };

/* ---------- state ---------- */
const KEY='afterlife.v3.1'; const OLD_KEYS=['afterlife.v3'];
let D=null;
function freshDB(){ return {v:1,onboarded:false,authed:false,me:{name:'',av:null},pets:[],cur:0,photos:[],albums:[],moods:{},journal:{},posts:[],likes:{},saved:{},cLikes:{},hidden:{},noti:[],set:{mood:true,day:true,mem:true,comm:true},recent:[],drafts:{},promptDay:null,seedAt:Date.now()}; }
function load(){ try{ const s=localStorage.getItem(KEY); if(s) return JSON.parse(s); }catch(e){} return null; }
let _saveT=0; function save(){ if(typeof cloudDirty==='function') cloudDirty(); clearTimeout(_saveT); _saveT=setTimeout(()=>{ try{ localStorage.setItem(KEY,JSON.stringify(D)); }catch(e){} },120); }
const pet=()=>D.pets[D.cur]||D.pets[0]||null;

/* ---------- photo storage (IndexedDB) ---------- */
const PH={}; let IDB=null;
function idb(){ return new Promise(res=>{ try{ const r=indexedDB.open('afterlife-v3',1); r.onupgradeneeded=()=>r.result.createObjectStore('ph'); r.onsuccess=()=>{ IDB=r.result; res(IDB); }; r.onerror=()=>res(null); }catch(e){ res(null); } }); }
function idbPut(k,v){ try{ if(!IDB) return; IDB.transaction('ph','readwrite').objectStore('ph').put(v,k); }catch(e){} }
function idbDel(k){ if(typeof cloudDelPhoto==='function') cloudDelPhoto(k); try{ if(!IDB) return; IDB.transaction('ph','readwrite').objectStore('ph').delete(k); }catch(e){} }
function idbAll(){ return new Promise(res=>{ try{ if(!IDB) return res(); const st=IDB.transaction('ph').objectStore('ph'); const rq=st.openCursor(); rq.onsuccess=()=>{ const c=rq.result; if(c){ PH[c.key]=c.value; c.continue(); } else res(); }; rq.onerror=()=>res(); }catch(e){ res(); } }); }
function shrink(file,max=1080){ return new Promise(res=>{ const u=URL.createObjectURL(file); const im=new Image(); im.onload=()=>{ const k=Math.min(1,max/Math.max(im.width,im.height)); const c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg',.84)); }; im.onerror=()=>{ URL.revokeObjectURL(u); res(null); }; im.src=u; }); }
function pickFiles(multi=true){ return new Promise(res=>{ const i=document.createElement('input'); i.type='file'; i.accept='image/*'; i.multiple=multi; i.style.display='none'; document.body.appendChild(i); i.onchange=()=>{ res([...i.files]); i.remove(); }; i.addEventListener('cancel',()=>{ res([]); i.remove(); }); i.click(); }); }
async function importPhotos(petId,multi=true){ const fs=await pickFiles(multi); if(!fs.length) return []; const t=toast(`사진 ${fs.length}장을 불러오는 중이에요…`,0); const ids=[];
  for(const f of fs){ const d=await shrink(f); if(!d) continue; const id='p'+uid(); PH[id]=d; idbPut(id,d); D.photos.push({id,pet:petId,at:new Date(f.lastModified||Date.now()).toISOString(),added:Date.now(),cap:''}); ids.push(id); }
  t.close(); save(); if(ids.length) toast(`사진 ${ids.length}장을 불러왔어요`); if(ids.length&&typeof photoSweep==='function') setTimeout(photoSweep,800); return ids; }
const phSrc=id=>PH[id]||'';

/* ---------- frame fit ---------- */
function fit(){ const vw=innerWidth, vh=innerHeight, R=document.documentElement;
  if(vw<500){ const k=vw/402; R.classList.add('full'); R.style.setProperty('--fit',k); R.style.setProperty('--apph',(vh/k)+'px'); return; }
  R.classList.remove('full'); const k=Math.min((vw-32)/402,(vh-32)/874); R.style.setProperty('--fit',k); }
fit(); addEventListener('resize',fit);

/* ---------- navigation ---------- */
const NAV={stack:[],tab:'home'}; const SCREENS={};
const stage=()=>$('#stage'); const topS=()=>NAV.stack[NAV.stack.length-1];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function anim(el,kf,o){ if(reduce||!el) return Promise.resolve(); return el.animate(kf,Object.assign({duration:360,easing:'cubic-bezier(.22,.8,.24,1)',fill:'both'},o)).finished.catch(()=>{}); }
function mount(name,params){ const el=SCREENS[name](params||{}); el.classList.add('scr'); el.dataset.name=name; return el; }
function push(name,params){ const prev=topS(); const el=mount(name,params); stage().appendChild(el); NAV.stack.push({name,el,params});
  syncTab(); anim(el,[{transform:'translateX(100%)'},{transform:'translateX(0)'}]).then(()=>{ el.getAnimations().forEach(a=>a.cancel()); });
  if(prev){ prev.el.classList.add('dim'); anim(prev.el,[{transform:'translateX(0)'},{transform:'translateX(-28%)'}]).then(()=>{ prev.el.style.visibility='hidden'; }); }
  el._shown&&el._shown(); return el; }
function pop(n=1){ if(NAV.stack.length<2) return; for(let i=0;i<n-1&&NAV.stack.length>2;i++){ const x=NAV.stack.splice(NAV.stack.length-2,1)[0]; x.el.remove(); }
  const cur=NAV.stack.pop(), prev=topS(); prev.el.style.visibility=''; prev.el.getAnimations().forEach(a=>a.cancel());
  anim(prev.el,[{transform:'translateX(-28%)'},{transform:'translateX(0)'}]).then(()=>{ prev.el.getAnimations().forEach(a=>a.cancel()); prev.el.classList.remove('dim'); });
  anim(cur.el,[{transform:'translateX(0)'},{transform:'translateX(100%)'}]).then(()=>cur.el.remove()); prev.el._shown&&prev.el._shown(); syncTab(); }
function replaceAll(name,params,fade=true){ const old=NAV.stack.slice(); NAV.stack=[]; const el=mount(name,params); stage().appendChild(el); NAV.stack.push({name,el,params}); syncTab();
  if(fade) anim(el,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320}).then(()=>el.getAnimations().forEach(a=>a.cancel()));
  old.forEach(o=>{ if(fade) anim(o.el,[{opacity:1},{opacity:0}],{duration:200}).then(()=>o.el.remove()); else o.el.remove(); }); el._shown&&el._shown(); return el; }
function refreshTop(){ const t=topS(); if(t&&t.el._refresh) t.el._refresh(); }
const TABS=[['set','우리 집'],['comm','커뮤니티'],['home','나의 섬'],['store','저장소'],['emo','감정 기록']];
function tab(k){ NAV.tab=k; replaceAll(k); }
function buildTabbar(){ const tb=$('#tabbar'); tb.innerHTML='<i class="blob"></i>'+TABS.map(([k,n])=>`<button data-k="${k}" aria-label="${n}">${TABI[k]}<span>${n}</span></button>`).join('');
  tb.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const k=b.dataset.k; if(k===NAV.tab&&NAV.stack.length===1){ const bd=$('.body',topS().el); bd&&bd.scrollTo({top:0,behavior:'smooth'}); return; } NAV.tab=k; placeBlob(true); setTimeout(()=>tab(k),180); }; }
function placeBlob(pop){ const tb=$('#tabbar'), b=$(`button[data-k="${NAV.tab}"]`,tb), bl=$('.blob',tb); if(!b||!bl) return; $$('button',tb).forEach(x=>x.classList.toggle('on',x===b)); const w=Math.min(68,b.offsetWidth-4); bl.style.width=w+'px'; bl.style.left=(b.offsetLeft+(b.offsetWidth-w)/2)+'px'; if(pop){ bl.classList.remove('pop'); void bl.offsetWidth; bl.classList.add('pop'); } }
function syncTab(){ const t=topS(); const show=t&&t.el.classList.contains('has-tab'); $('#tabbar').classList.toggle('hide',!show); placeBlob(); syncChrome(); }
const META_TC=()=>document.querySelector('meta[name=theme-color]');
function syncChrome(){ const t=topS(); if(!t) return; const c=t.el.dataset.chrome||getComputedStyle(t.el).backgroundColor; const m=META_TC(); if(m&&c) m.setAttribute('content',c); }
/* edge swipe back */
(function(){ let sx=0,sy=0,act=false,el=null,pv=null,dx=0;
  document.addEventListener('touchstart',e=>{ const t=e.touches[0]; const r=$('#app').getBoundingClientRect(); const k=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fit'))||1; if((t.clientX-r.left)/k>22||NAV.stack.length<2||$('.sheet.on,.dlg.on')) return; act=true; sx=t.clientX; sy=t.clientY; el=topS().el; pv=NAV.stack[NAV.stack.length-2].el; dx=0; },{passive:true});
  document.addEventListener('touchmove',e=>{ if(!act) return; const t=e.touches[0]; dx=Math.max(0,t.clientX-sx); if(Math.abs(t.clientY-sy)>40&&dx<20){ act=false; el.style.transform=''; return; } el.style.transform=`translateX(${dx}px)`; pv.style.visibility=''; pv.style.transform=`translateX(${-28+dx/402*28}%)`; },{passive:true});
  document.addEventListener('touchend',()=>{ if(!act) return; act=false; el.style.transform=''; pv.style.transform=''; if(dx>110){ (el._back||pop)(); } else { pv.style.visibility='hidden'; } }); })();

/* ---------- screen scaffold ---------- */
function scr({title='',back=true,large=false,actions='',tab=false,cls='',onBack=null}={}){
  const el=h(`<section class="${tab?'has-tab ':''}${cls}"><header class="hd">${back?`<button class="ib bk" aria-label="뒤로가기">${IC.back}</button>`:''}<div class="t${large?' l':''}">${esc(title)}</div>${large?'':'<div class="sp"></div>'}<div class="acts" style="display:flex">${actions}</div></header><div class="body"></div></section>`);
  if(back){ el._back=onBack||(()=>pop()); $('.bk',el).onclick=()=>el._back(); }
  return {el,body:$('.body',el),head:$('.hd',el)}; }
function bellBtn(){ const n=D.noti.filter(x=>!x.read).length; return `<button class="ib bell" aria-label="알림">${IC.bell}${n?`<span class="dot">${n>9?'9+':n}</span>`:''}</button>`; }
function wireBell(el){ const b=$('.bell',el); if(b) b.onclick=()=>push('noti'); }
function updateBells(){ $$('.bell').forEach(b=>{ const n=D.noti.filter(x=>!x.read).length; const d=$('.dot',b); if(n){ if(d) d.textContent=n>9?'9+':n; else b.insertAdjacentHTML('beforeend',`<span class="dot">${n}</span>`); } else d&&d.remove(); }); }

/* ---------- sheet / dialog / toast ---------- */
function sheet({title='',sub='',body='',foot='',cls='',onClose}={}){
  const bg=h('<div class="dim-bg"></div>'); const sh=h(`<div class="sheet ${cls}" role="dialog"><div class="grab"></div>${title?`<div class="st">${esc(title)}</div>`:''}${sub?`<div class="ss">${esc(sub)}</div>`:''}<div class="sb"></div>${foot?'<div class="sf"></div>':''}</div>`);
  const sb=$('.sb',sh); if(typeof body==='string') sb.innerHTML=body; else if(body) sb.appendChild(body);
  if(foot){ const sf=$('.sf',sh); if(typeof foot==='string') sf.innerHTML=foot; else sf.appendChild(foot); }
  $('#app').append(bg,sh); requestAnimationFrame(()=>{ bg.classList.add('on'); sh.classList.add('on'); });
  let closed=false; const close=()=>{ if(closed) return; closed=true; bg.classList.remove('on'); sh.classList.remove('on'); setTimeout(()=>{ bg.remove(); sh.remove(); },380); onClose&&onClose(); };
  bg.onclick=close;
  let sy=0,dy=0,drag=false; const g=$('.grab',sh);
  const st=e=>{ drag=true; sy=(e.touches?e.touches[0]:e).clientY; dy=0; sh.style.transition='none'; };
  const mv=e=>{ if(!drag) return; dy=Math.max(0,(e.touches?e.touches[0]:e).clientY-sy); sh.style.transform=`translateY(${dy}px)`; };
  const en=()=>{ if(!drag) return; drag=false; sh.style.transition=''; sh.style.transform=''; if(dy>90) close(); };
  g.addEventListener('touchstart',st,{passive:true}); g.addEventListener('touchmove',mv,{passive:true}); g.addEventListener('touchend',en);
  sh.close=close; sh.body=sb; return sh; }
function menu(items){ const b=h('<div class="menu"></div>'); let s; items.filter(Boolean).forEach(([ic,label,fn,danger])=>{ const x=h(`<button class="${danger?'danger':''}">${IC[ic]||''}<span>${esc(label)}</span></button>`); x.onclick=()=>{ s.close(); setTimeout(fn,180); }; b.appendChild(x); }); s=sheet({body:b}); return s; }
function dialog({title,msg='',ok='확인',cancel='취소',danger=false}){ return new Promise(res=>{ const bg=h('<div class="dim-bg" style="z-index:60"></div>'); const d=h(`<div class="dlg" role="alertdialog"><h4>${esc(title)}</h4>${msg?`<p>${esc(msg)}</p>`:''}<div class="bt">${cancel?`<button class="btn sec c">${esc(cancel)}</button>`:''}<button class="btn o ${danger?'danger':''}">${esc(ok)}</button></div></div>`);
  $('#app').append(bg,d); requestAnimationFrame(()=>{ bg.classList.add('on'); d.classList.add('on'); }); const done=v=>{ bg.classList.remove('on'); d.classList.remove('on'); setTimeout(()=>{ bg.remove(); d.remove(); },260); res(v); };
  $('.o',d).onclick=()=>done(true); const c=$('.c',d); if(c) c.onclick=()=>done(false); bg.onclick=()=>done(false); }); }
function toast(msg,ms=2200){ const t=h(`<div class="toast">${esc(msg)}</div>`); $('#toasts').appendChild(t); const close=()=>{ t.classList.add('out'); setTimeout(()=>t.remove(),300); }; if(ms) setTimeout(close,ms); return {close}; }
async function copyText(t,msg='복사했어요'){ try{ await navigator.clipboard.writeText(t); toast(msg); }catch(e){ toast('길게 눌러 직접 복사해 주세요'); } }
async function shareText(o){ if(navigator.share){ try{ await navigator.share(o); return; }catch(e){ return; } } copyText(o.url||o.text,'링크를 복사했어요'); }

/* ---------- notifications ---------- */
function notify(type,txt,go,silent){ D.noti.unshift({id:uid(),type,txt,at:Date.now(),read:false,go}); D.noti=D.noti.slice(0,60); save(); updateBells(); if(!silent&&D.set.comm) toast(txt); }

/* ---------- 날짜 고르기 (우리 톤 달력 시트) ---------- */
function datePick({title='날짜 고르기',value='',max=TODAY(),clear=''}={}){ return new Promise(res=>{ let sel=value||'', base=kd(value||max); let y=base.getFullYear(), m=base.getMonth(), mode='d';
  const b=h('<div class="dp"></div>'); const ok=h(`<div class="dp-ft">${clear?`<button class="btn sec cl">${esc(clear)}</button>`:''}<button class="btn ok">이 날로 할게요</button></div>`);
  const s=sheet({title,body:b,foot:ok,onClose:()=>res(done?out:undefined)}); let done=false, out;
  const draw=()=>{ const mx=kd(max), canNext=new Date(y,m+1,1)<=mx;
    if(mode==='y'){ const ys=[]; for(let k=mx.getFullYear();k>=mx.getFullYear()-30;k--) ys.push(k); b.innerHTML=`<div class="dp-ys">${ys.map(k=>`<button class="${k===y?'on':''}" data-y="${k}">${k}년</button>`).join('')}</div>`;
      $$('[data-y]',b).forEach(x=>x.onclick=()=>{ y=+x.dataset.y; if(new Date(y,m,1)>mx) m=mx.getMonth(); mode='d'; draw(); }); const on=$('.dp-ys .on',b); on&&on.scrollIntoView({block:'center'}); return; }
    const first=new Date(y,m,1).getDay(), n=new Date(y,m+1,0).getDate(); let g=''; for(let i=0;i<first;i++) g+='<span></span>';
    for(let d=1;d<=n;d++){ const k=ymd(new Date(y,m,d)); g+=`<button data-k="${k}" class="${k===sel?'on':''} ${k===TODAY()?'td':''}" ${k>max?'disabled':''}>${d}</button>`; }
    b.innerHTML=`<div class="dp-hd"><button class="ib pv">${IC.chevL}</button><button class="dp-ym">${y}년 ${m+1}월 ${IC.chevD}</button><button class="ib nx" ${canNext?'':'disabled'}>${IC.chevR}</button></div><div class="em-wk">${DOW.map((d,i)=>`<span class="${i===0?'su':''}">${d}</span>`).join('')}</div><div class="dp-days">${g}</div>`;
    $('.pv',b).onclick=()=>{ m--; if(m<0){ m=11; y--; } draw(); }; $('.nx',b).onclick=()=>{ if(!canNext) return; m++; if(m>11){ m=0; y++; } draw(); };
    $('.dp-ym',b).onclick=()=>{ mode='y'; draw(); };
    $$('.dp-days button',b).forEach(x=>x.onclick=()=>{ sel=x.dataset.k; draw(); $('.ok',ok).disabled=false; }); $('.ok',ok).disabled=!sel; };
  $('.ok',ok).onclick=()=>{ done=true; out=sel; s.close(); }; const cl=$('.cl',ok); if(cl) cl.onclick=()=>{ done=true; out=''; s.close(); };
  draw(); }); }
function dateBtn(value,ph='날짜를 골라 주세요'){ return `<button type="button" class="in dbtn ${value?'':'ph'}">${IC.cal}<span>${value?fmtD(value):esc(ph)}</span></button>`; }
