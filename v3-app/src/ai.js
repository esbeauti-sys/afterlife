/* =========================================================
   섬지기 추천 — 감정 기록을 읽고 오늘 해 볼 일 3가지
   ========================================================= */
let SAMPLE=null; (async()=>{ try{ if(window.claude&&claude.use) SAMPLE=await claude.use('sample'); }catch(e){ SAMPLE=null; } })();
const AIACT={
  journal:{ic:'pen',label:'글 쓰기',go:()=>push('journal',{k:TODAY()})},
  mood:{ic:'sparkle',label:'마음 남기기',go:()=>moodSheet(TODAY())},
  album:{ic:'image',label:'앨범 보기',go:()=>{ NAV.tab='store'; replaceAll('store'); }},
  play:{ic:'play',label:'추억 재생',go:()=>{ const P=pet(); const al=P&&D.albums.filter(a=>a.pet===P.id&&a.ids.some(i=>PH[i])).pop(); if(al) push('player',{album:al.id}); else { toast('앨범을 만들면 추억을 재생할 수 있어요'); NAV.tab='store'; replaceAll('store'); } }},
  comm:{ic:'flower',label:'커뮤니티',go:()=>{ NAV.tab='comm'; replaceAll('comm'); }},
  write:{ic:'chat',label:'이야기 남기기',go:()=>push('write',{})},
  walk:{ic:'heart',label:'산책',go:()=>toast('잠깐 바깥 공기를 마시고 와요')},
  rest:{ic:'heart',label:'쉬어 가기',go:()=>toast('오늘은 천천히 쉬어 가도 괜찮아요')},
  help:{ic:'phone',label:'상담 연결',go:()=>dialog({title:'이야기를 들어줄 곳이 있어요',msg:'자살예방상담전화 109 (24시간)\n정신건강위기상담 1577-0199\n\n혼자 견디지 않아도 괜찮아요.',ok:'109에 전화하기',cancel:'닫기'}).then(ok=>{ if(ok) location.href='tel:109'; })},
};
function aiDigest(){ const P=pet(); const days=[]; for(let i=13;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); const k=ymd(d); const m=D.moods[k], j=D.journal[k]; if(m||j) days.push({date:k,weather:m?W[m.w].label:null,line:m&&m.line||'',journal:j?j.body.slice(0,120):''}); }
  return {pet:P?{name:P.name,species:P.species==='etc'?(P.etc||'다른 친구'):P.species==='cat'?'고양이':'강아지',state:P.state==='star'?'무지개다리를 건넘':'함께 지내는 중',daysTogether:P.met?dday(P.met):null,starDate:P.starDate||null}:null,
    recent:days, albums:D.albums.length, photos:D.photos.length, myPosts:D.posts.filter(p=>p.u==='me').length, today:D.moods[TODAY()]?W[D.moods[TODAY()].w].label:null}; }
const AIPOOL={
  heavy:[['journal','{n}에게 짧은 편지 쓰기'],['rest','따뜻한 차 한 잔과 쉬어 가기'],['comm','같은 마음의 보호자 글 읽기'],['play','{n}의 사진 천천히 보기'],['walk','바깥 공기 10분 마시기'],['mood','지금 마음을 한 줄로 남기기'],['write','커뮤니티에 마음 털어놓기'],['rest','오늘은 일찍 잠자리에 들기'],['journal','고마웠던 순간 하나 적기']],
  light:[['play','{n}{wa}의 추억 다시 보기'],['walk','{n}{wa} 새로운 길 산책하기'],['write','커뮤니티에 오늘 이야기 남기기'],['album','오늘 사진으로 앨범 엮기'],['comm','다른 보호자에게 꽃 보내기'],['journal','오늘 웃었던 순간 적어 두기'],['walk','좋아하는 간식 들고 나들이'],['album','예전 사진 다시 정리하기'],['journal','{n}에게 고맙다고 적기']],
  star:[['journal','오늘 떠오른 {n} 이야기 적기'],['play','{n}{wa} 함께한 장면 다시 보기'],['comm','무지개다리 편지 읽어 보기'],['write','{n}에게 편지 남기기'],['walk','{n}{wa} 걷던 길 걸어 보기'],['rest','오늘은 마음을 쉬게 하기'],['album','{n}의 사진으로 앨범 만들기']]};
function aiFallback(prev){ const P=pet(), nm=P?P.name:'아이', star=P&&P.state==='star'; const L=Object.entries(D.moods).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,7).map(x=>x[1].w);
  const cnt={}; L.forEach(w=>cnt[w]=(cnt[w]||0)+1); const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]; const tw=D.moods[TODAY()]&&D.moods[TODAY()].w;
  const heavy=tw==='rain'||tw==='moon'||(cnt.rain||0)+(cnt.moon||0)>=Math.max(2,L.length/2);
  const fill=t=>t.replace(/\{n\}/g,nm).replace(/\{wa\}/g,J.wa(nm));
  let pool=(heavy?AIPOOL.heavy:AIPOOL.light).concat(star?AIPOOL.star:[]).map(([a,t])=>({action:a,title:fill(t)}));
  const fresh=pool.filter(t=>!(prev||[]).includes(t.title)); if(fresh.length>=3) pool=fresh;
  pool.sort(()=>Math.random()-.5); const T=[]; const used=new Set(); for(const t of pool){ if(used.has(t.action)&&pool.length>5) continue; used.add(t.action); T.push(t); if(T.length===3) break; }
  if(!D.moods[TODAY()]) T.unshift({action:'mood',title:'오늘 마음의 날씨 남기기'});
  const G=heavy?[`요즘 ${nm} 생각이 많이 나는 날이 이어지고 있네요.`,`오늘은 마음이 조금 무거운 날이네요.`,`그리운 마음이 큰 날엔 천천히 가도 괜찮아요.`]:[`오늘도 ${nm}${J.ga(nm)} 기다리는 섬에 와 주셨네요.`,`${W[tw||top||'sun'].adj} 하루, ${nm}${J.wa(nm)} 함께 보내 볼까요?`,`오늘 하루도 ${nm}의 이야기를 모아 봐요.`];
  return {greeting:G[Math.floor(Math.random()*G.length)],insight:L.length?`최근 ${L.length}번의 기록 중 '${W[top].label}' 날이 가장 많았어요.`:'',todos:T.slice(0,3),src:'basic'}; }
const aiKey=()=>JSON.stringify([TODAY(),D.moods,Object.entries(D.journal).map(([k,j])=>k+':'+j.updated)]).length+'|'+TODAY()+'|'+Object.keys(D.moods).length+'|'+Object.keys(D.journal).length+'|'+JSON.stringify(D.moods[TODAY()]||{})+'|'+Object.values(D.journal).reduce((a,j)=>Math.max(a,j.updated||0),0);
async function aiRecs(force){ const key=aiKey(); if(!force&&D.ai&&D.ai.key===key) return D.ai.v; const prev=(D.ai&&D.ai.v&&D.ai.v.todos||[]).map(t=>t.title);
  let v=null; if(!SAMPLE&&typeof aiCloud==='function'){ v=await aiCloud(aiDigest(),prev); if(v){ v.todos=v.todos.filter(t=>AIACT[t.action]).slice(0,3); v.src='ai'; if(v.todos.length<3) v=null; } }
  if(!v&&SAMPLE){ const prompt=`당신은 반려동물과 함께하거나 떠나보낸 보호자의 마음을 돌보는 앱 'AFTER LIFE'의 섬지기입니다. 아래 기록(JSON)을 읽고 오늘 하루를 위한 짧은 쪽지를 만드세요.
규칙: 한국어, 따뜻하고 담백한 존댓말. 진단·훈계·과장 금지. 슬픔을 서둘러 극복하라고 하지 말 것. 기록에 없는 사실을 지어내지 말 것.
자해나 극단적인 생각의 신호가 보이면 todos 첫 항목을 action "help"로 하고 전문 상담 연결을 부드럽게 권할 것.
todos는 정확히 3개, action은 journal|mood|album|play|comm|write|walk|rest|help 중 하나, title은 18자 이내의 구체적인 행동 문장.${prev.length?`\n이전에 추천한 것(${prev.join(', ')})과는 겹치지 않는 새로운 제안을 할 것.`:''}
JSON만 출력: {"greeting":"36자 이내","insight":"기록에서 읽힌 흐름 한 문장(50자 이내)","todos":[{"action":"..","title":".."}]}
기록: ${JSON.stringify(aiDigest())}
변형 번호: ${Math.floor(Math.random()*1e6)}`;
    try{ v=SAMPLE.json?await SAMPLE.json(prompt,{modelTier:'quick',cache:false}):JSON.parse((await SAMPLE(prompt,{modelTier:'quick',cache:false})).text.replace(/^[^{]*/,'').replace(/[^}]*$/,'')); if(!v||!Array.isArray(v.todos)) throw 0; v.todos=v.todos.filter(t=>AIACT[t.action]).slice(0,3); v.src='ai'; }catch(e){ v=null; } }
  if(!v||!v.todos.length) v=aiFallback(prev); D.ai={key,v}; save(); return v; }
function aiCardHTML(v){ return `<div class="ai-hd"><span class="ai-kp"><img src="img/keeper.png" alt=""></span><div><small>섬지기의 쪽지</small><b></b></div></div><p class="ai-in"></p>
  <div class="ai-todos">${v.todos.map((t,i)=>{ const a=AIACT[t.action]; return `<button class="ai-t" data-i="${i}"><span class="ic">${IC[a.ic]||IC.sparkle}</span><span class="tx"><b></b></span>${IC.chev}</button>`; }).join('')}</div>
  <div class="ai-ft"><span>${v.src==='ai'?'AI가 감정 기록을 읽고 추천했어요':'감정 기록을 바탕으로 추천했어요'}</span><button class="ai-re">${IC.refresh}다시 추천받기</button></div>`; }
function fillAI(box,v,onRe){ box.innerHTML=aiCardHTML(v); $('.ai-hd b',box).textContent=v.greeting||''; $('.ai-in',box).textContent=v.insight||'';
  $$('.ai-t',box).forEach(b=>{ const t=v.todos[+b.dataset.i]; $('b',b).textContent=t.title; b.onclick=()=>{ const s=box.closest('.sheet'); if(s) s.close(); setTimeout(()=>AIACT[t.action].go(),s?220:0); }; });
  $('.ai-re',box).onclick=onRe; }
function aiLoading(box){ box.innerHTML=`<div class="ai-hd"><span class="ai-kp"><img src="img/keeper.png" alt=""></span><div><small>섬지기의 쪽지</small><b>기록을 천천히 읽고 있어요…</b></div></div><div class="ai-todos">${[0,1,2].map(()=>'<div class="ai-sk skel"></div>').join('')}</div>`; }
async function renderAI(box,force){ aiLoading(box); const v=await aiRecs(force); if(!box.isConnected) return; fillAI(box,v,()=>renderAI(box,true)); }
function aiSheet(){ const b=h('<div class="pad"><div class="ai-card in-sheet"></div></div>'); sheet({body:b}); renderAI($('.ai-card',b)); }
