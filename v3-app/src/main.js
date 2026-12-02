/* ---------- boot ---------- */
(async function(){ try{ if(OLD_KEYS.some(k=>localStorage.getItem(k))){ OLD_KEYS.forEach(k=>localStorage.removeItem(k)); await new Promise(r=>{ const q=indexedDB.deleteDatabase('afterlife-v3'); q.onsuccess=q.onerror=q.onblocked=()=>r(); }); } }catch(e){}
  D=load(); if(!D||D.v!==1){ D=freshDB(); }
  if(!D.posts||!D.posts.length){ D.posts=seedPosts(); }
  if(!D.me.av||typeof D.me.av==='string') D.me.av=Object.assign(GP(),LOOKS[3]);
  if(!D.noti.length&&!D._welcomed){ D._welcomed=1; D.noti.push({id:uid(),type:'info',txt:'AFTER LIFE에 오신 걸 환영해요. 오늘의 마음부터 남겨 보세요.',at:Date.now(),read:false,go:{tab:'home'}}); }
  save(); await idb(); await idbAll(); buildTabbar();
  if(location.hash==='#reset'){ try{ localStorage.removeItem(KEY); }catch(e){} location.hash=''; location.reload(); return; }
  CL.ready=cloudBoot().catch(()=>{});
  replaceAll('splash',null,false);
  /* daily prompt for mood */
  setInterval(()=>{ if(D.onboarded&&D.tutDone&&D.set.mood&&!D.moods[TODAY()]&&D.promptDay!==TODAY()&&NAV.tab==='home'&&NAV.stack.length===1&&!$('.sheet.on')){ D.promptDay=TODAY(); save(); setTimeout(()=>moodSheet(TODAY()),400); } },1500);
  /* anniversary */
  if(D.set.day) D.pets.forEach(p=>{ if(!p.met) return; const n=dday(p.met); const k='ann'+p.id+TODAY(); if((n%100===0||kd(p.met).getMonth()===new Date().getMonth()&&kd(p.met).getDate()===new Date().getDate())&&!D[k]){ D[k]=1; notify('day',`오늘은 ${p.name}${J.wa(p.name)} 함께한 지 ${n.toLocaleString()}일째 되는 날이에요`,{tab:'home'},true); } });
})();
