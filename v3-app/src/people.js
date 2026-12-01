/* ---------- 보호자 캐릭터 (v2에서 가져옴) ---------- */
const SKIN=['#F8D9C4','#F2C4B0','#F4B8B0','#E2A879','#C98552','#9A5E3A','#6E4128'];
const HAIRC=['#3B302A','#7A4A2E','#C46A3C','#E9C27A','#D9D6D2','#F2A9B8'];
const CLOTH=['#D9CFF2','#CFE4BE','#FBE7A8','#AFC6E6','#BFE6DA','#F8F2E6','#F2B8B0'];
const HAIRS=[['bob','단발'],['long','긴 생머리'],['bun','올림머리'],['short','짧은 머리'],['curly','곱슬'],['pony','묶은 머리']];
const OUTFIT=[['dress','원피스'],['coat','코트'],['pants','셔츠·바지'],['skirt','조끼·치마']];
const PAT=[['none','무늬 없음'],['dot','물방울'],['check','체크']];
const HATS=[['none','없음'],['beret','베레모'],['beanie','털모자'],['sun','중절모']];
const FACE=[['calm','편안히 감은 눈'],['smile','활짝 웃음'],['wink','윙크'],['shades','선글라스']];
const HOLD=[['none','없음'],['bag','가방'],['cup','찻잔'],['phone','휴대폰'],['cane','지팡이'],['cat','고양이 친구']];
const GP=()=>({skin:SKIN[0],hair:'bob',hairC:HAIRC[1],outfit:'dress',cloth:CLOTH[0],pat:'none',hat:'none',face:'calm',hold:'none',nose:false,scarf:false,tall:'mid',side:false});
function renderP(o){ o=Object.assign(GP(),o||{});
  const L='#2E2622', sw=`stroke="${L}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const H={short:-14,mid:0,tall:14}[o.tall]||0; const hy=40-H; // head top
  const sh=hy+92; // shoulder y
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 260"><defs><pattern id="pd" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.6" fill="#fff" opacity=".85"/></pattern><pattern id="pc" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0H10M0 0V10" stroke="#fff" stroke-width="1.4" opacity=".8"/></pattern></defs>`;
  s+=`<ellipse cx="80" cy="250" rx="34" ry="4" fill="#E8B7A3" opacity=".5"/>`;
  if(o.hair==='long') s+=`<path d="M60 ${hy+10} Q60 ${hy-6} 80 ${hy-6} Q100 ${hy-6} 100 ${hy+10} L102 ${sh+14} L58 ${sh+14}Z" fill="${o.hairC}" ${sw}/>`;
  if(o.hair==='curly') s+=`<g fill="${o.hairC}" ${sw}><circle cx="62" cy="${hy+10}" r="10"/><circle cx="98" cy="${hy+10}" r="10"/><circle cx="60" cy="${hy+28}" r="9"/><circle cx="100" cy="${hy+28}" r="9"/></g>`;
  // legs
  s+=`<path d="M72 228 V246 M88 228 V246" stroke="${L}" stroke-width="5.5" stroke-linecap="round"/><path d="M72 228 V246 M88 228 V246" stroke="${o.skin}" stroke-width="2.6" stroke-linecap="round"/><path d="M66 247 h10 M84 247 h10" stroke="${L}" stroke-width="3.6" stroke-linecap="round"/>`;
  const fill=o.pat==='dot'?'url(#pd)':o.pat==='check'?'url(#pc)':'none';
  const body=o.outfit==='dress'?`M68 ${sh} L92 ${sh} L112 230 L48 230Z`:o.outfit==='coat'?`M64 ${sh} L96 ${sh} L100 230 L60 230Z`:o.outfit==='pants'?`M64 ${sh} L96 ${sh} L97 ${sh+70} L63 ${sh+70}Z`:`M64 ${sh} L96 ${sh} L97 ${sh+62} L63 ${sh+62}Z`;
  if(o.outfit==='pants') s+=`<path d="M63 ${sh+66} L62 232 L78 232 L80 ${sh+80} L82 232 L98 232 L97 ${sh+66}Z" fill="${o.cloth}" ${sw}/>`;
  if(o.outfit==='skirt') s+=`<path d="M63 ${sh+58} L97 ${sh+58} L108 230 L52 230Z" fill="${CLOTH[(CLOTH.indexOf(o.cloth)+2)%CLOTH.length]}" ${sw}/>`;
  s+=`<path d="${body}" fill="${o.cloth}" ${sw}/>${fill!=='none'?`<path d="${body}" fill="${fill}"/>`:''}`;
  if(o.outfit==='coat') s+=`<path d="M80 ${sh} V230" stroke="${L}" stroke-width="1.6"/><g fill="#F6EED9" stroke="${L}" stroke-width="1.2"><circle cx="80" cy="${sh+28}" r="2.4"/><circle cx="80" cy="${sh+58}" r="2.4"/><circle cx="80" cy="${sh+88}" r="2.4"/></g>`;
  // neck+head capsule
  s+=`<path d="M66 ${hy+16} Q66 ${hy} 80 ${hy} Q94 ${hy} 94 ${hy+16} L94 ${sh+4} L66 ${sh+4}Z" fill="${o.skin}" ${sw}/>`;
  s+=`<path d="M72 ${sh} L80 ${sh+8} L88 ${sh}" fill="none" stroke="${L}" stroke-width="1.6"/>`;
  if(o.scarf) s+=`<path d="M64 ${sh-2} Q80 ${sh+8} 96 ${sh-2} L96 ${sh+5} Q80 ${sh+15} 64 ${sh+5}Z" fill="#E59A9A" ${sw}/><path d="M68 ${sh+6} L64 ${sh+40} L72 ${sh+40} L74 ${sh+8}" fill="#E59A9A" ${sw}/>`;
  // arms
  const armR=o.hold==='none'||o.hold==='bag'?`M96 ${sh+6} Q102 ${sh+40} 98 ${sh+70}`:`M96 ${sh+6} Q104 ${sh+40} 108 ${sh+48}`;
  s+=`<path d="M64 ${sh+6} Q58 ${sh+40} 62 ${sh+70}" fill="none" stroke="${L}" stroke-width="6.5" stroke-linecap="round"/><path d="M64 ${sh+6} Q58 ${sh+40} 62 ${sh+70}" fill="none" stroke="${o.skin}" stroke-width="3.4" stroke-linecap="round"/>`;
  s+=`<path d="${armR}" fill="none" stroke="${L}" stroke-width="6.5" stroke-linecap="round"/><path d="${armR}" fill="none" stroke="${o.skin}" stroke-width="3.4" stroke-linecap="round"/>`;
  if(o.hold==='bag') s+=`<path d="M70 ${sh+4} L98 ${sh+60}" stroke="${L}" stroke-width="1.6"/><rect x="96" y="${sh+58}" width="14" height="16" rx="2" fill="#D98C8C" ${sw}/>`;
  if(o.hold==='cup') s+=`<path d="M106 ${sh+40} h12 l-2 8 h-8z" fill="#fff" ${sw}/><path d="M104 ${sh+49} h16" stroke="${L}" stroke-width="2"/>`;
  if(o.hold==='phone') s+=`<rect x="104" y="${sh+32}" width="8" height="14" rx="2" fill="#8DB4E6" ${sw}/>`;
  if(o.hold==='cane') s+=`<path d="M110 ${sh+44} V248 M104 ${sh+44} q6 -6 6 0" fill="none" stroke="${L}" stroke-width="2.6" stroke-linecap="round"/>`;
  if(o.hold==='cat') s+=`<g transform="translate(16 210)"><path d="M6 30 Q4 14 12 10 L10 2 L16 8 L22 2 L21 10 Q26 16 24 30Z" fill="#A9A6A4" ${sw}/><path d="M24 26 q10 -2 8 -14" fill="none" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/></g>`;
  // hair front
  const hf={bob:`M64 ${hy+40} Q60 ${hy-4} 80 ${hy-4} Q100 ${hy-4} 96 ${hy+40} L92 ${hy+40} L92 ${hy+12} Q80 ${hy+8} 68 ${hy+12} L68 ${hy+40}Z`,
    long:`M64 ${hy+18} Q62 ${hy-4} 80 ${hy-4} Q98 ${hy-4} 96 ${hy+18} Q86 ${hy+6} 80 ${hy+8} Q72 ${hy+6} 64 ${hy+18}Z`,
    bun:`M65 ${hy+18} Q64 ${hy-2} 80 ${hy-2} Q96 ${hy-2} 95 ${hy+18} Q86 ${hy+8} 80 ${hy+8} Q74 ${hy+8} 65 ${hy+18}Z`,
    short:`M65 ${hy+14} Q64 ${hy-2} 80 ${hy-2} Q96 ${hy-2} 95 ${hy+14} Q84 ${hy+6} 65 ${hy+14}Z`,
    curly:`M64 ${hy+14} Q62 ${hy-6} 80 ${hy-6} Q98 ${hy-6} 96 ${hy+14} Q88 ${hy+4} 80 ${hy+8} Q72 ${hy+4} 64 ${hy+14}Z`,
    pony:`M65 ${hy+16} Q64 ${hy-2} 80 ${hy-2} Q96 ${hy-2} 95 ${hy+16} Q84 ${hy+6} 65 ${hy+16}Z`}[o.hair];
  if(o.hair==='bun') s+=`<circle cx="80" cy="${hy-8}" r="9" fill="${o.hairC}" ${sw}/>`;
  if(o.hair==='pony') s+=`<path d="M64 ${hy+8} Q52 ${hy+20} 56 ${hy+46} Q62 ${hy+30} 66 ${hy+16}" fill="${o.hairC}" ${sw}/>`;
  s+=`<path d="${hf}" fill="${o.hairC}" ${sw}/>`;
  // face
  const ey=hy+30;
  if(o.side){
    if(o.hair==='bob'||o.hair==='long'||o.hair==='curly') s+=`<path d="M64 ${hy+4} Q62 ${hy+30} 66 ${o.hair==='long'?sh+10:hy+40} L76 ${o.hair==='long'?sh+10:hy+40} L76 ${hy+6}Z" fill="${o.hairC}" ${sw}/>`;
    s+=`<path d="M93 ${ey-2} L108 ${ey+4} L93 ${ey+8}" fill="${o.skin}" ${sw}/>`;
    if(o.face==='shades') s+=`<ellipse cx="88" cy="${ey}" rx="5" ry="4" fill="${L}"/><path d="M83 ${ey} H70" stroke="${L}" stroke-width="1.6"/>`;
    else if(o.face==='smile') s+=`<path d="M84 ${ey+1} q3 -3 6 0" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
    else if(o.face==='wink') s+=`<circle cx="87" cy="${ey}" r="1.9" fill="${L}"/>`;
    else s+=`<path d="M84 ${ey} q3 2 6 0" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
    s+= o.face==='smile'||o.face==='wink'?`<path d="M84 ${ey+16} q5 5 9 -1z" fill="#C8665E" stroke="${L}" stroke-width="1.6" stroke-linejoin="round"/>`:`<path d="M84 ${ey+16} q4 2 8 -1" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
    s+=`<ellipse cx="84" cy="${ey+10}" rx="4" ry="2.4" fill="#F29C9C" opacity=".55"/><circle cx="72" cy="${ey+6}" r="1.8" fill="#E9C27A"/>`;
  } else {
  if(o.face==='shades') s+=`<g fill="${L}"><ellipse cx="73" cy="${ey}" rx="5" ry="4"/><ellipse cx="87" cy="${ey}" rx="5" ry="4"/></g><path d="M78 ${ey} h4" stroke="${L}" stroke-width="1.6"/>`;
  else if(o.face==='smile') s+=`<path d="M70 ${ey+1} q3 -3 6 0 M84 ${ey+1} q3 -3 6 0" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
  else if(o.face==='wink') s+=`<path d="M70 ${ey} q3 2 6 0" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/><path d="M84 ${ey-2} l5 2 l-5 2" fill="none" stroke="${L}" stroke-width="1.8" stroke-linejoin="round"/>`;
  else s+=`<path d="M70 ${ey} q3 2 6 0 M84 ${ey} q3 2 6 0" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
  s+=`<path d="M80 ${ey+4} q-3 6 1 7" fill="none" stroke="${L}" stroke-width="1.5" stroke-linecap="round"/>`;
  s+= o.face==='smile'||o.face==='wink'?`<path d="M74 ${ey+16} q6 7 12 0z" fill="#C8665E" ${sw.replace('2.4','1.6')}/>`:`<path d="M75 ${ey+16} q5 3 10 0" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
  s+=`<ellipse cx="69" cy="${ey+10}" rx="4" ry="2.4" fill="#F29C9C" opacity=".55"/><ellipse cx="91" cy="${ey+10}" rx="4" ry="2.4" fill="#F29C9C" opacity=".55"/>`;
  s+=`<circle cx="66" cy="${ey+6}" r="1.6" fill="#E9C27A"/><circle cx="94" cy="${ey+6}" r="1.6" fill="#E9C27A"/>`;
  }
  // hats
  if(o.hat==='beret') s+=`<path d="M62 ${hy+4} Q60 ${hy-10} 80 ${hy-12} Q100 ${hy-10} 98 ${hy+4} Q80 ${hy} 62 ${hy+4}Z" fill="#D98C8C" ${sw}/><path d="M80 ${hy-12} v-5" stroke="${L}" stroke-width="2.4"/>`;
  if(o.hat==='beanie') s+=`<path d="M64 ${hy+10} Q62 ${hy-14} 80 ${hy-14} Q98 ${hy-14} 96 ${hy+10}Z" fill="#E59A9A" ${sw}/><path d="M63 ${hy+4} h34" stroke="${L}" stroke-width="2"/><circle cx="80" cy="${hy-17}" r="4.5" fill="#fff" ${sw}/>`;
  if(o.hat==='sun') s+=`<path d="M56 ${hy+4} Q80 ${hy-4} 104 ${hy+4}" fill="none" stroke="${L}" stroke-width="2.4"/><path d="M66 ${hy+2} Q66 ${hy-14} 80 ${hy-14} Q94 ${hy-14} 94 ${hy+2}Z" fill="#F4E9D2" ${sw}/><path d="M66 ${hy-2} h28" stroke="#8DB4A6" stroke-width="3"/>`;
  return s+'</svg>'; }
function renderHead(o){ o=Object.assign(GP(),o||{}); const hy=40-({short:-14,mid:0,tall:14}[o.tall]||0); return renderP(o).replace('viewBox="0 0 160 260"',`viewBox="44 ${hy-22} 72 72"`); }
const LOOKS=[
  {skin:SKIN[0],hair:'long',hairC:HAIRC[3],outfit:'dress',cloth:CLOTH[1],face:'calm',hat:'none'},
  {skin:SKIN[1],hair:'short',hairC:HAIRC[0],outfit:'coat',cloth:CLOTH[3],face:'smile',hat:'none'},
  {skin:SKIN[2],hair:'curly',hairC:HAIRC[2],outfit:'skirt',cloth:CLOTH[2],face:'calm',hat:'beret'},
  {skin:SKIN[0],hair:'bob',hairC:HAIRC[1],outfit:'dress',cloth:CLOTH[6],face:'wink',hat:'none'},
  {skin:SKIN[3],hair:'short',hairC:HAIRC[0],outfit:'pants',cloth:CLOTH[4],face:'shades',hat:'none'},
  {skin:SKIN[1],hair:'bun',hairC:HAIRC[1],outfit:'dress',cloth:CLOTH[0],face:'smile',hat:'none'},
  {skin:SKIN[4],hair:'pony',hairC:HAIRC[0],outfit:'pants',cloth:CLOTH[5],face:'calm',hat:'beanie'},
  {skin:SKIN[0],hair:'long',hairC:HAIRC[5],outfit:'coat',cloth:CLOTH[2],face:'smile',hat:'none'},
  {skin:SKIN[2],hair:'bob',hairC:HAIRC[4],outfit:'skirt',cloth:CLOTH[3],face:'calm',hat:'sun',side:true},
  {skin:SKIN[5],hair:'short',hairC:HAIRC[0],outfit:'coat',cloth:CLOTH[1],face:'wink',hat:'none'},
  {skin:SKIN[1],hair:'curly',hairC:HAIRC[1],outfit:'dress',cloth:CLOTH[4],face:'smile',hat:'none'},
];
const AVBG=['#FBE3D6','#E7EEDC','#FFF1D2','#E1EAF2','#F1E2EE','#F6E7DB'];
