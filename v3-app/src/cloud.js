/* =========================================================
   클라우드 (Supabase) — 로그인 · 기록 동기화 · 사진 · 커뮤니티 · 공동 보호자 · AI
   /api/config 가 없으면(미리보기 등) 전부 건너뛰고 지금처럼 기기 안에서만 동작해요.
   ========================================================= */
const CL={on:false,sb:null,user:null,ai:false,ready:null,quiet:0,pushT:0,pushing:false,sweeping:false,RU:{}};
const cloudOn=()=>CL.on&&!!CL.user;
const LOCAL_ONLY=['posts','likes','_dirty','_editAt','_syncAt','_loginFlow','_seenCm'];
function loadScript(src){ return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); }
const withTO=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
const isoNow=()=>new Date().toISOString();

async function cloudInit(){
  try{ const r=await withTO(fetch('/api/config',{cache:'no-store'}),2500); if(!r||!r.ok) return; const c=await r.json(); if(!c||!c.url||!c.key) return;
    if(!window.supabase) await loadScript('/vendor/supabase.js');
    CL.sb=window.supabase.createClient(c.url,c.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce',storageKey:'afterlife.auth'}});
    CL.on=true; CL.ai=!!c.ai; CL.url=c.url; CL.key=c.key;
    const g=await withTO(CL.sb.auth.getSession(),8000); CL.user=g&&g.data&&g.data.session?g.data.session.user:null;
    if(/[?&](code|error|error_description)=/.test(location.search)){ const q=new URLSearchParams(location.search); if(q.get('error')) setTimeout(()=>toast('로그인을 완료하지 못했어요. 다시 시도해 주세요'),3400); history.replaceState(null,'',location.pathname+location.hash); }
    CL.sb.auth.onAuthStateChange((ev,s)=>{ CL.user=s?s.user:null; if(ev==='SIGNED_OUT'){ D.authed=false; save(); } });
  }catch(e){ console.warn('[cloud] off',e); CL.on=false; }
}

/* ---------- 로그인 ---------- */
async function googleReady(){ try{ const r=await withTO(fetch(CL.url+'/auth/v1/settings',{headers:{apikey:CL.key},cache:'no-store'}),5000); if(!r||!r.ok) return true; const j=await r.json(); return !!(j.external&&j.external.google); }catch(e){ return true; } }
async function cloudLogin(){ if(!CL.on) return false; if(!await googleReady()){ toast('구글 로그인을 준비하고 있어요. 조금만 기다려 주세요'); return false; } D._loginFlow=1; try{ localStorage.setItem(KEY,JSON.stringify(D)); }catch(e){}
  const {error}=await CL.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});
  if(error){ delete D._loginFlow; save(); toast('구글 로그인을 시작하지 못했어요'); return false; } return true; }
async function cloudLogout(){ if(!CL.on) return; try{ await CL.sb.auth.signOut(); }catch(e){} CL.user=null; D.authed=false; save(); }
function needLogin(why){ if(!CL.on||CL.user) return false;
  dialog({title:'로그인이 필요해요',msg:(why||'커뮤니티에 함께하려면')+' 구글 계정으로 로그인해 주세요.\n지금까지의 기록은 그대로 이어져요.',ok:'구글로 로그인',cancel:'다음에'}).then(ok=>{ if(ok) cloudLogin(); }); return true; }

/* ---------- 개인 기록 동기화 ---------- */
function docOf(){ const o={}; for(const k in D){ if(!LOCAL_ONLY.includes(k)) o[k]=D[k]; } return o; }
function cloudDirty(){ if(CL.quiet||!cloudOn()) return; D._dirty=true; D._editAt=Date.now(); clearTimeout(CL.pushT); CL.pushT=setTimeout(pushUser,2500); }
function adopt(data,at){ const keep={posts:D.posts,likes:D.likes,_seenCm:D._seenCm}; CL.quiet++; D=Object.assign(freshDB(),data,keep); D._syncAt=at; D._dirty=false; D.authed=true; localStorage.setItem(KEY,JSON.stringify(D)); CL.quiet--; }
async function pushUser(){ if(!cloudOn()||CL.pushing) return; CL.pushing=true; clearTimeout(CL.pushT);
  try{ const at=isoNow(); const {error}=await CL.sb.from('user_data').upsert({user_id:CL.user.id,data:docOf(),updated_at:at},{onConflict:'user_id'});
    if(!error){ CL.quiet++; D._syncAt=new Date(at).getTime(); D._dirty=false; save(); CL.quiet--; }
    const P=D.pets.find(p=>!p.shared); await CL.sb.from('profiles').upsert({id:CL.user.id,nick:(D.me.name||'보호자').slice(0,20),av:D.me.av,pet:P?{name:P.name,look:P.look,species:P.species}:null,updated_at:at},{onConflict:'id'});
    publishShared(); photoSweep();
  }catch(e){ console.warn('[cloud] push',e); } CL.pushing=false; }
/* 로그인 직후·앱으로 돌아올 때: 서버 기록과 맞추기 */
async function pullUser(){ if(!cloudOn()) return 'off';
  const {data,error}=await CL.sb.from('user_data').select('data,updated_at').eq('user_id',CL.user.id).maybeSingle(); if(error) return 'err';
  if(!data){ if(D.onboarded) await pushUser(); return 'pushed'; }
  const st=new Date(data.updated_at).getTime(); if(st<=(D._syncAt||0)){ if(D._dirty) pushUser(); return 'same'; }
  if(!D.onboarded||!D.pets.length){ adopt(data.data,st); return 'adopted'; }
  if(D._loginFlow&&!D._syncAt){ CL.conflict={data:data.data,at:st}; return 'conflict'; }  // 로그인 없이 쓰던 기록 + 이미 있는 계정
  if(D._dirty&&(D._editAt||0)>st){ pushUser(); return 'pushed'; }
  adopt(data.data,st); return 'adopted'; }
async function resolveConflict(){ const c=CL.conflict; if(!c) return; CL.conflict=null;
  const useServer=await dialog({title:'이 계정에 이미 기록이 있어요',msg:'계정에 저장된 기록을 불러올까요?\n‘이 기기 기록 유지’를 고르면 계정 기록이 이 기기의 기록으로 바뀌어요.',ok:'계정 기록 불러오기',cancel:'이 기기 기록 유지'});
  if(useServer){ adopt(c.data,c.at); NAV.tab='home'; replaceAll('home'); photoPull(); toast('계정의 기록을 불러왔어요'); } else { D._syncAt=c.at; D._dirty=true; pushUser(); toast('이 기기의 기록을 계정에 저장했어요'); } }
/* 부팅 시 실행: 로그인 상태 확인 → 기록 맞추기 → 공동 보호자 · 사진 · 커뮤니티 */
async function cloudBoot(){ await cloudInit(); if(!CL.on) return;
  D.posts=(D.posts||[]).filter(p=>p.srv);
  if(CL.user){ D.authed=true; try{ await withTO(pullUser(),6000); }catch(e){} refreshShared(); photoPull(); photoSweep(); }
  else if(D.authed){ D.authed=false; }
  CL.quiet++; save(); CL.quiet--; feedFetch();
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&cloudOn()){ pullUser().then(r=>{ if(r==='adopted') refreshTop(); }); refreshShared(); } else if(document.visibilityState==='hidden'&&cloudOn()&&D._dirty){ pushUser(); } }); }

/* ---------- 사진 ---------- */
function dataToBlob(d){ const [h0,b64]=d.split(','); const mt=(h0.match(/data:([^;]+)/)||[])[1]||'image/jpeg'; const bin=atob(b64); const u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return new Blob([u],{type:mt}); }
function blobToData(b){ return new Promise(r=>{ const f=new FileReader(); f.onload=()=>r(f.result); f.onerror=()=>r(null); f.readAsDataURL(b); }); }
async function photoSweep(){ if(!cloudOn()||CL.sweeping) return; CL.sweeping=true; let n=0;
  try{ for(const p of D.photos){ if(p.up||p.owner||!PH[p.id]) continue; const {error}=await CL.sb.storage.from('photos').upload(`${CL.user.id}/${p.id}.jpg`,dataToBlob(PH[p.id]),{upsert:true,contentType:'image/jpeg'}); if(!error){ p.up=1; n++; } else break; } }catch(e){}
  CL.sweeping=false; if(n){ save(); } }
async function photoPull(){ if(!cloudOn()) return; let n=0;
  for(const p of D.photos){ if(PH[p.id]) continue; try{ const {data}=await CL.sb.storage.from('photos').download(`${p.owner||CL.user.id}/${p.id}.jpg`); if(!data) continue; const d=await blobToData(data); if(d){ PH[p.id]=d; idbPut(p.id,d); n++; } }catch(e){} }
  if(n) refreshTop(); }
function cloudDelPhoto(id){ if(!cloudOn()) return; CL.sb.storage.from('photos').remove([`${CL.user.id}/${id}.jpg`]).catch(()=>{}); }

/* ---------- 공동 보호자 ---------- */
async function publishShared(){ if(!cloudOn()) return; const mine=D.pets.filter(p=>!p.shared&&p.code);
  for(const P of mine){ const row={code:P.code,owner:CL.user.id,pet:{id:P.id,name:P.name,species:P.species,etc:P.etc||'',look:P.look,met:P.met,state:P.state,starDate:P.starDate||null},
      photos:D.photos.filter(x=>x.pet===P.id&&x.up&&!x.owner).map(x=>({id:x.id,at:x.at,cap:x.cap||''})),albums:D.albums.filter(a=>a.pet===P.id),updated_at:isoNow()};
    const {error}=await CL.sb.from('shared_pets').upsert(row,{onConflict:'code'});
    if(error&&/row-level|duplicate|violates/i.test(error.message||'')){ P.code=newCode(); save(); } }
  const codes=mine.map(p=>p.code); let q=CL.sb.from('shared_pets').delete().eq('owner',CL.user.id); if(codes.length) q=q.not('code','in',`(${codes.map(c=>`"${c}"`).join(',')})`); await q; }
function newCode(){ const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s=''; for(let i=0;i<4;i++) s+=A[Math.floor(Math.random()*A.length)]; return 'AL-'+s; }
function applyShared(r){ const sp=r.pet; let P=D.pets.find(p=>p.code===r.code&&p.shared);
  if(!P){ P={id:sp.id||('pet'+uid()),created:Date.now()}; D.pets.push(P); }
  Object.assign(P,{name:sp.name,species:sp.species,etc:sp.etc||'',look:sp.look,met:sp.met,state:sp.state,starDate:sp.starDate,code:r.code,shared:true,owner:r.owner,ownerNick:r.owner_nick||P.ownerNick||''});
  const have=new Set(D.photos.map(x=>x.id)); (r.photos||[]).forEach(x=>{ if(!have.has(x.id)) D.photos.push({id:x.id,pet:P.id,at:x.at,added:Date.now(),cap:x.cap||'',owner:r.owner}); });
  const ids=new Set((r.photos||[]).map(x=>x.id)); D.photos=D.photos.filter(x=>!(x.owner===r.owner&&x.pet===P.id&&!ids.has(x.id)));
  D.albums=D.albums.filter(a=>!(a.pet===P.id&&a.shared)).concat((r.albums||[]).map(a=>Object.assign({},a,{pet:P.id,shared:true}))); return P; }
async function refreshShared(){ if(!cloudOn()) return; const codes=D.pets.filter(p=>p.shared&&p.owner).map(p=>p.code); if(!codes.length) return;
  const {data}=await CL.sb.from('shared_pets').select('*').in('code',codes); if(!data) return;
  const live=new Set(data.map(r=>r.code)); data.forEach(applyShared);
  D.pets.filter(p=>p.shared&&p.owner&&!live.has(p.code)).forEach(p=>{ p.gone=true; });
  save(); photoPull(); }
async function cloudJoin(code){ const {data,error}=await CL.sb.rpc('join_pet',{p_code:code});
  if(error){ const m=error.message||''; return {err:/not_found/.test(m)?'사용할 수 없는 코드예요. 코드를 다시 확인해 주세요':/own_pet/.test(m)?'내가 등록한 아이의 코드예요':'참여하지 못했어요. 잠시 후 다시 시도해 주세요'}; }
  return {row:data}; }

/* ---------- 커뮤니티 ---------- */
const RUSER=id=>CL.RU[id];
function srvPost(r,mine){ const me=CL.user&&r.user_id===CL.user.id; const liked=mine.has(r.id);
  return {id:r.id,u:me?'me':r.user_id,b:r.board,at:new Date(r.created_at).getTime(),text:r.body,likes:Math.max(0,r.flower_count-(liked?1:0)),media:r.media||[],srv:1,edited:r.edited_at?new Date(r.edited_at).getTime():0,
    cm:(r.comments||[]).sort((a,b)=>a.created_at<b.created_at?-1:1).map(c=>({id:c.id,u:CL.user&&c.user_id===CL.user.id?'me':c.user_id,text:c.body,at:new Date(c.created_at).getTime(),likes:0}))}; }
async function loadProfiles(ids){ ids=[...new Set(ids)].filter(id=>id&&id!=='me'&&!CL.RU[id]); if(!ids.length) return;
  const {data}=await CL.sb.from('profiles').select('id,nick,av,pet').in('id',ids); (data||[]).forEach(p=>{ CL.RU[p.id]={id:p.id,nick:p.nick||'보호자',av:p.av||'f0',pet:p.pet}; });
  ids.forEach(id=>{ if(!CL.RU[id]) CL.RU[id]={id,nick:'보호자',av:'f0',pet:null}; }); }
let _feedP=null;
function feedFetch(){ if(!CL.on) return Promise.resolve(false); if(_feedP) return _feedP;
  _feedP=(async()=>{ try{ const {data,error}=await CL.sb.from('posts').select('id,user_id,board,body,media,flower_count,comment_count,created_at,edited_at,comments(id,user_id,body,created_at)').order('created_at',{ascending:false}).limit(150);
      if(error||!data) return false; let mine=new Set();
      if(CL.user){ const f=await CL.sb.from('flowers').select('post_id').eq('user_id',CL.user.id); mine=new Set((f.data||[]).map(x=>x.post_id)); }
      await loadProfiles(data.flatMap(r=>[r.user_id].concat((r.comments||[]).map(c=>c.user_id))));
      const L=data.map(r=>srvPost(r,mine)); L.forEach(p=>{ if(mine.has(p.id)) D.likes[p.id]=true; else delete D.likes[p.id]; });
      /* 내 글에 새로 달린 댓글 알림 */
      const first=!D._seenCm; D._seenCm=D._seenCm||{};
      L.filter(p=>p.u==='me').forEach(p=>{ const seen=D._seenCm[p.id]||0; const others=p.cm.filter(c=>c.u!=='me'); if(!first&&others.length>seen){ const c=others[others.length-1]; notify('comment',`${(CL.RU[c.u]||{}).nick||'보호자'}님이 댓글을 남겼어요`,{post:p.id},true); } D._seenCm[p.id]=others.length; });
      CL.quiet++; D.posts=L; save(); CL.quiet--; return true; }catch(e){ console.warn('[cloud] feed',e); return false; } finally{ setTimeout(()=>{ _feedP=null; },1500); } })();
  return _feedP; }
async function uploadCommunity(m){ if(m.t!=='ph') return m; const d=PH[m.id]; if(!d) return null; const path=`${CL.user.id}/${m.id}.jpg`;
  const {error}=await CL.sb.storage.from('community').upload(path,dataToBlob(d),{upsert:true,contentType:'image/jpeg'}); if(error) return null;
  return {t:'img',url:CL.sb.storage.from('community').getPublicUrl(path).data.publicUrl}; }
const CLX={
  async newPost(W0){ const media=(await Promise.all(W0.media.map(uploadCommunity))).filter(Boolean);
    const {data,error}=await CL.sb.from('posts').insert({board:W0.b,body:W0.text.trim(),media}).select('id,user_id,board,body,media,flower_count,comment_count,created_at,edited_at').single();
    if(error){ toast('글을 올리지 못했어요. 잠시 후 다시 시도해 주세요'); return null; }
    const p=srvPost(Object.assign(data,{comments:[]}),new Set()); D.posts.unshift(p); D._seenCm=D._seenCm||{}; D._seenCm[p.id]=0; save(); return p; },
  async editPost(ed){ const media=(await Promise.all(ed.media.map(uploadCommunity))).filter(Boolean); ed.media=media;
    const {error}=await CL.sb.from('posts').update({board:ed.b,body:ed.text,media,edited_at:isoNow()}).eq('id',ed.id); if(error) toast('수정 내용을 저장하지 못했어요'); },
  delPost(p){ if(!p.srv) return; CL.sb.from('posts').delete().eq('id',p.id).then(({error})=>{ if(error) toast('글을 삭제하지 못했어요'); }); },
  like(p){ if(!p.srv||!cloudOn()) return; const q=D.likes[p.id]?CL.sb.from('flowers').insert({post_id:p.id}):CL.sb.from('flowers').delete().eq('post_id',p.id).eq('user_id',CL.user.id); q.then(({error})=>{ if(error&&!/duplicate/i.test(error.message)) console.warn(error); }); },
  async comment(p,c){ if(!p.srv) return; const {data,error}=await CL.sb.from('comments').insert({post_id:p.id,body:c.text.slice(0,300)}).select('id').single(); if(error){ p.cm=p.cm.filter(x=>x!==c); save(); toast('댓글을 남기지 못했어요'); refreshTop(); return; } c.id=data.id; save(); },
  delComment(p,cm){ if(!p.srv) return; CL.sb.from('comments').delete().eq('id',cm.id).then(()=>{}); },
  report(p,reason){ if(!p.srv||!cloudOn()) return; CL.sb.from('reports').insert({post_id:p.id,reason}).then(()=>{}); }
};

/* ---------- AI (서버 경유) ---------- */
async function aiCloud(digest,prev){ if(!cloudOn()||!CL.ai) return null;
  try{ const s=await CL.sb.auth.getSession(); const tk=s.data.session&&s.data.session.access_token; if(!tk) return null;
    const r=await withTO(fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tk},body:JSON.stringify({digest,prev})}),15000);
    if(!r||!r.ok) return null; const v=await r.json(); return v&&Array.isArray(v.todos)?v:null; }catch(e){ return null; } }
