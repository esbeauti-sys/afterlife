/* =========================================================
   감정 기록 — 달력 · 하루 · 일기 · 한 달 돌아보기
   ========================================================= */
let EM=null;
function monthCounts(y,m){ const c={sun:0,cloud:0,rain:0,moon:0}; Object.entries(D.moods).forEach(([k,v])=>{ const d=kd(k); if(d.getFullYear()===y&&d.getMonth()===m) c[v.w]++; }); return c; }
SCREENS.emo=()=>{ const n=new Date(); EM=EM||{y:n.getFullYear(),m:n.getMonth()};
  const {el,body}=scr({title:'감정 기록',back:false,large:true,tab:true,actions:`<button class="ib mo" aria-label="한 달 돌아보기">${IC.sparkle}</button>${bellBtn()}`}); wireBell(el);
  $('.mo',el).onclick=()=>push('month',{y:EM.y,m:EM.m});
  const draw=()=>{ const {y,m}=EM; const first=new Date(y,m,1).getDay(), days=new Date(y,m+1,0).getDate(), t=TODAY(); const c=monthCounts(y,m); const tot=Object.values(c).reduce((a,b)=>a+b,0);
    const isNow=y===n.getFullYear()&&m===n.getMonth();
    let cal=''; for(let i=0;i<first;i++) cal+='<span></span>';
    for(let d=1;d<=days;d++){ const k=ymd(new Date(y,m,d)), w=D.moods[k], j=D.journal[k]; cal+=`<button data-k="${k}" class="${k===t?'td':''} ${k>t?'fu':''} ${w?'has':''}">${w?`<img src="${W[w.w].img}" alt="${W[w.w].label}">`:''}<span>${d}</span>${j?'<i></i>':''}</button>`; }
    const recent=Object.entries(D.journal).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,5);
    body.innerHTML=`<div class="em-cal card"><div class="em-mn"><button class="ib pv">${IC.chevL}</button><b>${y}년 ${m+1}월</b><button class="ib nx" ${isNow?'disabled':''}>${IC.chevR}</button></div>
        <div class="em-wk">${DOW.map((d,i)=>`<span class="${i===0?'su':''}">${d}</span>`).join('')}</div><div class="em-days">${cal}</div></div>
      ${isNow?'<div class="ai-card em-ai"></div>':''}
      <div class="sec-t">${m+1}월의 마음<button class="go-m">한 달 돌아보기 ›</button></div>
      <div class="em-sum card">${WK.map(k=>`<div><img src="${W[k].img}" alt=""><span class="bar"><i style="width:${c[k]?Math.max(6,c[k]/tot*100):0}%"></i></span><b>${c[k]}일</b><small>${W[k].label}</small></div>`).join('')}</div>
      ${isNow?`<div class="pad" style="margin-top:16px"><button class="btn wr">${IC.pen}${D.journal[t]?'오늘의 글 이어 쓰기':'오늘의 글 쓰기'}</button></div>`:''}
      <div class="sec-t">최근 기록</div>${recent.length?`<div class="grp">${recent.map(([k,j])=>{ const w=D.moods[k]; const d=kd(k); return `<button class="row jr" data-k="${k}"><span class="ic" style="background:${w?'#FBF1E8':'var(--info)'}">${w?`<img src="${W[w.w].img}" alt="" style="width:28px;height:28px;object-fit:contain">`:IC.pen}</span><span class="tx"><b>${d.getMonth()+1}월 ${d.getDate()}일 ${DOW[d.getDay()]}요일</b><small style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(j.body.split('\n')[0])}</small></span>${IC.chev}</button>`; }).join('')}</div>`
        :`<div class="em-empty card"><img src="img/cloud.png" alt=""><p>아직 남긴 글이 없어요.<br>하루에 한 줄이면 충분해요.</p></div>`}
      <p class="em-lock">${IC.lock}감정 기록은 나에게만 보이고, 공동 보호자에게도 공유되지 않아요.</p>`;
    $('.pv',body).onclick=()=>{ EM.m--; if(EM.m<0){ EM.m=11; EM.y--; } draw(); }; $('.nx',body).onclick=()=>{ if(isNow) return; EM.m++; if(EM.m>11){ EM.m=0; EM.y++; } draw(); };
    $('.em-days',body).onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.k>t) return toast('아직 오지 않은 날이에요'); dayDetail(b.dataset.k); };
    $('.go-m',body).onclick=()=>push('month',{y,m}); const wr=$('.wr',body); if(wr) wr.onclick=()=>push('journal',{k:t});
    $$('.jr',body).forEach(r=>r.onclick=()=>dayDetail(r.dataset.k)); const ai=$('.em-ai',body); if(ai) renderAI(ai); };
  let sx=0; el.addEventListener('touchstart',e=>{ if(e.target.closest('.em-cal')) sx=e.touches[0].clientX; else sx=0; },{passive:true});
  el.addEventListener('touchend',e=>{ if(!sx) return; const dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>60){ $(dx>0?'.em-mn .pv':'.em-mn .nx',el).click(); } },{passive:true});
  draw(); el._refresh=draw; el._shown=draw; return el; };
function dayDetail(k){ if(k>TODAY()) return toast('아직 오지 않은 날이에요'); const d=kd(k), w=D.moods[k], j=D.journal[k];
  const b=h(`<div class="pad dd">${w?`<div class="dd-w"><img src="${W[w.w].img}" alt=""><div><b>${W[w.w].label}</b>${w.line?`<p>${esc(w.line)}</p>`:''}</div><button class="link cw">바꾸기</button></div>`:`<div class="dd-w none"><div><b>남긴 날씨가 없어요</b><p>그날 마음과 가까운 날씨를 골라 주세요.</p></div><button class="btn sm cw">날씨 남기기</button></div>`}
    <div class="dd-j">${j?`<p>${esc(j.body)}</p><small>${ago(j.updated)} 수정</small>`:'<p class="none">아직 글을 남기지 않았어요.<br>그날의 마음을 편하게 적어 보세요.</p>'}</div></div>`);
  const ok=h(`<button class="btn">${j?'글 고치기':'글 쓰기'}</button>`); const s=sheet({title:`${d.getMonth()+1}월 ${d.getDate()}일 ${DOW[d.getDay()]}요일`,body:b,foot:ok});
  $('.cw',b).onclick=()=>{ s.close(); setTimeout(()=>moodSheet(k),260); }; ok.onclick=()=>{ s.close(); setTimeout(()=>push('journal',{k}),200); }; }
SCREENS.journal=(prm)=>{ const k=prm.k, d=kd(k); const old=D.journal[k]?D.journal[k].body:''; let wsel=D.moods[k]?D.moods[k].w:null; const w0=wsel;
  const {el,body}=scr({title:`${d.getMonth()+1}월 ${d.getDate()}일의 마음`,actions:`${old?`<button class="ib mr" aria-label="더보기">${IC.more}</button>`:''}<button class="wr-go sv">저장</button>`}); el.classList.add('jr-s');
  body.innerHTML=`<div class="pad"><div class="jr-w">${WK.map(x=>`<button data-w="${x}" class="${wsel===x?'on':''}"><img src="${W[x].img}" alt=""><span>${W[x].label}</span></button>`).join('')}</div>
    <div class="jr-q">${['오늘 가장 생각난 순간은?','아이에게 하고 싶은 말','오늘 고마웠던 일'].map(q=>`<button class="chip">${q}</button>`).join('')}</div>
    <textarea class="wr-ta" maxlength="3000" placeholder="오늘 마음에 남은 이야기를 적어 주세요.">${esc(old)}</textarea></div>`;
  const tools=h(`<div class="wr-tools"><span class="jr-l">${IC.lock}<span>나에게만 보이는 기록이에요</span></span><span class="sp"></span><span class="wr-cn"></span></div>`); el.appendChild(tools);
  const ta=$('.wr-ta',body), sv=$('.sv',el), cn=$('.wr-cn',tools);
  const dirty=()=>ta.value!==old||wsel!==w0; const upd=()=>{ cn.textContent=`${ta.value.length} / 3000`; sv.disabled=!dirty()||(!ta.value.trim()&&!old); }; ta.oninput=upd; upd();
  $('.jr-w',body).onclick=e=>{ const b=e.target.closest('button'); if(!b) return; wsel=wsel===b.dataset.w?null:b.dataset.w; $$('.jr-w button',body).forEach(x=>x.classList.toggle('on',x.dataset.w===wsel)); upd(); };
  $('.jr-q',body).onclick=e=>{ const c=e.target.closest('.chip'); if(!c) return; ta.value=(ta.value?ta.value.replace(/\s*$/,'')+'\n\n':'')+c.textContent+'\n'; ta.focus(); ta.setSelectionRange(ta.value.length,ta.value.length); upd(); };
  sv.onclick=()=>{ const v=ta.value.trim(); if(v) D.journal[k]={body:v,created:(D.journal[k]&&D.journal[k].created)||Date.now(),updated:Date.now()}; else delete D.journal[k];
    if(wsel) D.moods[k]=Object.assign({line:''},D.moods[k],{w:wsel,at:Date.now()}); save(); toast('기록을 저장했어요'); pop(); setTimeout(refreshTop,380); };
  el._back=async()=>{ if(!dirty()) return pop(); if(await dialog({title:'글 쓰기를 그만할까요?',msg:'저장하지 않은 내용은 사라져요.',ok:'그만하기',cancel:'계속 쓰기'})) pop(); };
  const mr=$('.mr',el); if(mr) mr.onclick=()=>menu([['trash','이날의 글 삭제하기',async()=>{ if(await dialog({title:'이날의 글을 삭제할까요?',ok:'삭제',danger:true})){ delete D.journal[k]; save(); toast('글을 삭제했어요'); pop(); setTimeout(refreshTop,380); } },true]]);
  setTimeout(()=>ta.focus(),420); return el; };
SCREENS.month=(prm)=>{ let y=prm.y, m=prm.m; const {el,body}=scr({title:'한 달 돌아보기'});
  const draw=()=>{ const c=monthCounts(y,m), tot=Object.values(c).reduce((a,b)=>a+b,0); const py=m?y:y-1, pm=m?m-1:11, pc=monthCounts(py,pm); const n=new Date(); const isNow=y===n.getFullYear()&&m===n.getMonth();
    const jn=Object.keys(D.journal).filter(k=>{ const d=kd(k); return d.getFullYear()===y&&d.getMonth()===m; }).length;
    const order=WK.slice().sort((a,b)=>c[b]-c[a]); const pos=[[200,128],[300,236],[98,250],[206,330]];
    const bub=(tot?order:['sun','moon','cloud','rain']).map((k,i)=>{ const sz=tot?(c[k]?Math.round(84+110*Math.sqrt(c[k]/tot)):58):[136,100,94,76][i]; return `<div class="mb ${tot&&!c[k]?'z':''} ${tot?'':'ghost'}" style="width:${sz}px;height:${sz}px;left:${pos[i][0]-sz/2}px;top:${pos[i][1]-sz/2}px;animation-delay:${-i*1.4}s"><img src="${W[k].img}" alt="">${tot&&c[k]?`<b>${c[k]}</b>`:''}</div>`; }).join('');
    const top=order[0];
    body.innerHTML=`<div class="mo-hd"><div><small>${y}년 ${m+1}월</small><h2 class="h2">${tot?`${W[top].adj} 날이 가장 많았어요`:'아직 남긴 마음이 없어요'}</h2></div></div>
      <div class="mo-bub">${bub}<button class="ib mo-ar mo-l" aria-label="지난달">${IC.chevL}</button><button class="ib mo-ar mo-r" aria-label="다음 달" ${isNow?'disabled':''}>${IC.chevR}</button></div>
      ${tot?`<div class="mo-st"><div><b>${tot}</b><small>날씨를 남긴 날</small></div><div><b>${jn}</b><small>글을 쓴 날</small></div><div><b>${Math.round(tot/new Date(y,m+1,0).getDate()*100)}%</b><small>기록한 비율</small></div></div>
        <div class="sec-t">지난달과 비교하면</div><div class="grp">${WK.map(k=>{ const d=c[k]-pc[k]; return `<div class="row"><span class="ic" style="background:#FBF1E8"><img src="${W[k].img}" alt="" style="width:26px;height:26px;object-fit:contain"></span><span class="tx"><b>${W[k].label}</b><small>${pm+1}월 ${pc[k]}일 → ${m+1}월 ${c[k]}일</small></span><span class="mo-d ${d>0?'up':d<0?'dn':''}">${d>0?'+':''}${d}일</span></div>`; }).join('')}</div>`
      :`<div class="empty" style="padding-top:10px"><p>하루 한 번 마음의 날씨를 남기면<br>이곳에 비눗방울로 모여요.</p>${isNow?'<button class="btn sm go" style="margin:18px auto 0">오늘의 마음 남기기</button>':''}</div>`}<div style="height:40px"></div>`;
    $('.mo-l',body).onclick=()=>{ m--; if(m<0){ m=11; y--; } draw(); }; $('.mo-r',body).onclick=()=>{ if(isNow) return; m++; if(m>11){ m=0; y++; } draw(); };
    const g=$('.go',body); if(g) g.onclick=()=>moodSheet(TODAY()); };
  draw(); el._refresh=draw; return el; };
