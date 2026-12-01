const PMETA=[[241,247],[166,169],[177,236],[212,167],[180,206],[157,178],[178,258],[178,215],[186,221],[218,193],[177,255],[196,156],[224,250],[160,223],[160,230],[170,235],[176,241],[212,147],[238,141],[147,123],[186,148],[141,150],[205,175],[152,160],[234,182]];
const BREEDS=[['dog','골든 리트리버',0],['dog','웰시코기',1],['dog','푸들',2],['dog','닥스훈트',3],['dog','시바 · 진돗개',4],['dog','프렌치 불독',5],['dog','래브라도',6],['dog','코커 스패니얼',7],['dog','슈나우저',8],['dog','포메라니안',9],['dog','셔틀랜드 쉽독',10],['dog','시츄',11],['cat','페르시안',12],['cat','코리안 숏헤어',13],['cat','스코티시 폴드',14],['cat','데본렉스',15],['cat','아메리칸 숏헤어',16],['cat','먼치킨',24],['etc','거북이',17],['etc','도마뱀',18],['etc','햄스터',19],['etc','고슴도치',20],['etc','앵무새',21],['etc','뱀',22],['etc','토끼',23]];
const PCOL=[['#FEEEDF','크림'],['#FEE3C2','버터'],['#FED0A8','살구'],['#EED2C2','베이지'],['#D6ACA1','코코아'],['#C7B8BB','그레이'],['#8A8A8A','차콜']];
const PPAT=[['none','없음'],['spot','점박이'],['back','등무늬'],['chest','가슴무늬']];
const PPC=['#FED0A8','#E5B6A4','#B98B78','#FFF8EF','#6E6464'];
const PACC2=[[-1,'없음'],[0,'뼈다귀'],[1,'고깔모자'],[2,'노란 모자'],[3,'리본'],[4,'물고기'],[5,'공']];
const PHEAD=[[71,13],[57,7],[48,14],[76,20],[62,10],[61,5],[64,13],[60,16],[60,10],[63,12],[61,13],[78,30],[69,8],[68,10],[63,15],[58,5],[63,7],[84,1],[82,1],[55,1],[55,1],[78,1],[69,1],[51,1],[71,27]];
const HALO=b=>{ const h=PHEAD[b]||[60,8]; return `<em class="halo" style="left:${h[0]}%;top:${h[1]}%"><svg viewBox="0 0 40 14"><ellipse cx="20" cy="7" rx="17" ry="5" fill="none" stroke="#F3CF7A" stroke-width="3.2"/><ellipse cx="20" cy="7" rx="17" ry="5" fill="none" stroke="#5A3A3A" stroke-width="1" opacity=".55"/></svg></em>`; };
const PSC={19:.8,24:1.18};
const isEtc=b=>b>=17&&b<=23;
const EML={17:['몸 색','등껍질 색'],18:['몸 색'],19:['털 색','배 색'],20:['가시 색','얼굴 색'],21:['깃털 색','배 색'],22:['몸 색'],23:['털 색']};
const ECOL=[['#FEEEDF','크림'],['#FEE3C2','버터'],['#FED0A8','살구'],['#EED2C2','베이지'],['#D6ACA1','코코아'],['#C7B8BB','그레이'],['#8A8A8A','차콜'],['#CFE0B4','연두'],['#A9C98F','초록'],['#F6DE8D','노랑'],['#BFD7EA','하늘'],['#F3C5CB','분홍'],['#FFFFFF','하양']];
function petL(o){ o=o||{}; const b=o.br|0, m=PMETA[b]||[200,200], u=k=>`url(img/pet2/${b}_${k}.png)`, sc=PSC[b]?`;scale:${PSC[b]};transform-origin:50% 100%`:'';
  if(isEtc(b)){ const t2=o.pc2&&EML[b]&&EML[b][1]; let x=`<span class="pv" style="aspect-ratio:${m[0]}/${m[1]}${sc}"><em style="--m:${u(o.eye?'o':'c')}"></em>`;
    if(o.col) x+=`<i style="--m:${u('m1')};--c:${o.col}"></i>`; if(t2) x+=`<i style="--m:${u('m2')};--c:${o.pc2}"></i>`; if(o.col||t2) x+=`<em style="--m:${u(o.eye?'lo':'lc')}"></em>`;
    return x+(o.halo?HALO(b):'')+'</span>'; }
  let h=`<span class="pv" style="aspect-ratio:${m[0]}/${m[1]}${sc}"><i style="--m:${u('mask')};--c:${o.col||'#FEEEDF'}"></i>`;
  if(o.pat&&o.pat!=='none') h+=`<i style="--m:${u(o.pat)};--c:${o.pc||'#E5B6A4'}"></i>`;
  h+=`<i style="--m:${u(o.eye?'lineo':'line')};--c:#5A3A3A"></i>`;
  if(o.acc2>=0) h+=`<em style="--m:${u('a'+o.acc2)}"></em>`;
  if(o.halo) h+=HALO(b);
  return h+'</span>'; }
