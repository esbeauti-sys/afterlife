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
function aiFallback(){ const P=pet(), nm=P?P.name:'아이', star=P&&P.state==='star'; const L=Object.entries(D.moods).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,7).map(x=>x[1].w);
  const cnt={}; L.forEach(w=>cnt[w]=(cnt[w]||0)+1); const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]; const heavy=(cnt.rain||0)+(cnt.moon||0)>=Math.max(2,L.length/2);
  const today=D.moods[TODAY()]; const T=[];
  if(!today) T.push({action:'mood',title:'오늘 마음의 날씨 남기기',why:'하루 한 번이면 마음의 흐름이 보이기 시작해요'});
  if(heavy){ T.push({action:'journal',title:`${nm}에게 짧은 편지 쓰기`,why:'말로 꺼내는 것만으로도 조금 가벼워질 수 있어요'}); T.push({action:'rest',title:'따뜻한 차 한 잔과 쉬어 가기',why:'오늘은 애쓰지 않아도 괜찮아요'}); T.push({action:'comm',title:'같은 마음의 보호자 글 읽기',why:'혼자가 아니라는 걸 느낄 수 있어요'}); }
  else { T.push({action:'play',title:`${nm}${J.wa(nm)}의 추억 다시 보기`,why:'좋았던 장면을 꺼내 보면 마음이 따뜻해져요'}); T.push({action:star?'journal':'walk',title:star?`오늘 떠오른 ${nm} 이야기 적기`:`${nm}${J.wa(nm)} 새로운 길 산책하기`,why:star?'작은 기억도 적어 두면 오래 남아요':'오늘의 순간이 또 하나의 추억이 돼요'}); T.push({action:'write',title:'커뮤니티에 오늘 이야기 남기기',why:'다른 보호자에게 작은 기쁨이 될 수 있어요'}); }
  return {greeting:heavy?`요즘 ${nm} 생각이 많이 나는 날이 이어지고 있네요.`:`오늘도 ${nm}${J.ga(nm)} 기다리는 섬에 와 주셨네요.`,
    insight:L.length?`최근 ${L.length}번의 기록 중 '${W[top].label}' 날이 가장 많았어요.`:'마음을 남기면 흐름을 함께 살펴 드릴게요.',todos:T.slice(0,3),src:'basic'}; }
async function aiRecs(force){ const key=TODAY()+'|'+JSON.stringify(D.moods[TODAY()]||{})+'|'+Object.keys(D.journal).length; if(!force&&D.ai&&D.ai.key===key) return D.ai.v;
  let v=null; if(SAMPLE){ const prompt=`당신은 반려동물과 함께하거나 떠나보낸 보호자의 마음을 돌보는 앱 'AFTER LIFE'의 섬지기입니다. 아래 기록(JSON)을 읽고 오늘 하루를 위한 짧은 쪽지를 만드세요.
규칙: 한국어, 따뜻하고 담백한 존댓말. 진단·훈계·과장 금지. 슬픔을 서둘러 극복하라고 하지 말 것. 기록에 없는 사실을 지어내지 말 것.
자해나 극단적인 생각의 신호가 보이면 todos 첫 항목을 action "help"로 하고 전문 상담 연결을 부드럽게 권할 것.
todos는 정확히 3개, action은 journal|mood|album|play|comm|write|walk|rest|help 중 하나, title은 20자 이내 행동 문장, why는 35자 이내.
JSON만 출력: {"greeting":"40자 이내","insight":"기록에서 읽힌 흐름 한 문장(60자 이내)","todos":[{"action":"..","title":"..","why":".."}]}
기록: ${JSON.stringify(aiDigest())}`;
    try{ v=SAMPLE.json?await SAMPLE.json(prompt,{modelTier:'quick'}):JSON.parse((await SAMPLE(prompt,{modelTier:'quick'})).text.replace(/^[^{]*/,'').replace(/[^}]*$/,'')); if(!v||!Array.isArray(v.todos)) throw 0; v.todos=v.todos.filter(t=>AIACT[t.action]).slice(0,3); v.src='ai'; }catch(e){ v=null; } }
  if(!v||!v.todos.length) v=aiFallback(); D.ai={key,v}; save(); return v; }
function aiCardHTML(v){ return `<div class="ai-hd"><span class="ai-kp"><img src="img/keeper.png" alt=""></span><div><small>섬지기의 쪽지</small><b></b></div></div><p class="ai-in"></p>
  <div class="ai-todos">${v.todos.map((t,i)=>{ const a=AIACT[t.action]; return `<button class="ai-t" data-i="${i}"><span class="ic">${IC[a.ic]||IC.sparkle}</span><span class="tx"><b></b><small></small></span>${IC.chev}</button>`; }).join('')}</div>
  <div class="ai-ft"><span>${v.src==='ai'?'AI가 감정 기록을 읽고 추천했어요':'감정 기록을 바탕으로 추천했어요'}</span><button class="ai-re">${IC.refresh}다시 추천받기</button></div>`; }
function fillAI(box,v,onRe){ box.innerHTML=aiCardHTML(v); $('.ai-hd b',box).textContent=v.greeting||''; $('.ai-in',box).textContent=v.insight||'';
  $$('.ai-t',box).forEach(b=>{ const t=v.todos[+b.dataset.i]; $('b',b).textContent=t.title; $('small',b).textContent=t.why||''; b.onclick=()=>{ const s=box.closest('.sheet'); if(s) s.close(); setTimeout(()=>AIACT[t.action].go(),s?220:0); }; });
  $('.ai-re',box).onclick=onRe; }
function aiLoading(box){ box.innerHTML=`<div class="ai-hd"><span class="ai-kp"><img src="img/keeper.png" alt=""></span><div><small>섬지기의 쪽지</small><b>기록을 천천히 읽고 있어요…</b></div></div><div class="ai-todos">${[0,1,2].map(()=>'<div class="ai-sk skel"></div>').join('')}</div>`; }
async function renderAI(box,force){ aiLoading(box); const v=await aiRecs(force); if(!box.isConnected) return; fillAI(box,v,()=>renderAI(box,true)); }
function aiSheet(){ const b=h('<div class="pad"><div class="ai-card in-sheet"></div></div>'); sheet({body:b}); renderAI($('.ai-card',b)); }
