
/* Motion v11.18.2 — MIT License (c) Framer B.V. — https://motion.dev */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).Motion={})}(this,(function(t){"use strict";const e=t=>t;let n=e;function s(t){let e;return()=>(void 0===e&&(e=t()),e)}const i=(t,e,n)=>{const s=e-t;return 0===s?1:(n-t)/s},r=t=>1e3*t,o=t=>t/1e3,a=s(()=>void 0!==window.ScrollTimeline);class l extends class{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>"finished"in t?t.finished:t))}getAll(t){return this.animations[0][t]}setAll(t,e){for(let n=0;n<this.animations.length;n++)this.animations[n][t]=e}attachTimeline(t,e){const n=this.animations.map(n=>a()&&n.attachTimeline?n.attachTimeline(t):"function"==typeof e?e(n):void 0);return()=>{n.forEach((t,e)=>{t&&t(),this.animations[e].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get startTime(){return this.getAll("startTime")}get duration(){let t=0;for(let e=0;e<this.animations.length;e++)t=Math.max(t,this.animations[e].duration);return t}runAll(t){this.animations.forEach(e=>e[t]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}{then(t,e){return Promise.all(this.animations).then(t).catch(e)}}function u(t,e){return t?t[e]||t.default||t:void 0}function c(t){let e=0;let n=t.next(e);for(;!n.done&&e<2e4;)e+=50,n=t.next(e);return e>=2e4?1/0:e}function h(t,e=100,n){const s=n({...t,keyframes:[0,e]}),i=Math.min(c(s),2e4);return{type:"keyframes",ease:t=>s.next(i*t).value/e,duration:o(i)}}function d(t){return"function"==typeof t}function p(t,e){t.timeline=e,t.onfinish=null}const f=t=>Array.isArray(t)&&"number"==typeof t[0],m={linearEasing:void 0};function g(t,e){const n=s(t);return()=>{var t;return null!==(t=m[e])&&void 0!==t?t:n()}}const y=g(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch(t){return!1}return!0},"linearEasing"),v=(t,e,n=10)=>{let s="";const r=Math.max(Math.round(e/n),2);for(let e=0;e<r;e++)s+=t(i(0,r-1,e))+", ";return`linear(${s.substring(0,s.length-2)})`};function w(t){return Boolean("function"==typeof t&&y()||!t||"string"==typeof t&&(t in x||y())||f(t)||Array.isArray(t)&&t.every(w))}const b=([t,e,n,s])=>`cubic-bezier(${t}, ${e}, ${n}, ${s})`,x={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:b([0,.65,.55,1]),circOut:b([.55,0,1,.45]),backIn:b([.31,.01,.66,-.59]),backOut:b([.33,1.53,.69,.99])};const T=!1;function S(t,e,n){var s;if(t instanceof Element)return[t];if("string"==typeof t){let i=document;e&&(i=e.current);const r=null!==(s=null==n?void 0:n[t])&&void 0!==s?s:i.querySelectorAll(t);return r?Array.from(r):[]}return Array.from(t)}const V=(t,e,n)=>n>e?e:n<t?t:n;function A(t,e){return e?t*(1e3/e):0}function M(t,e,n){const s=Math.max(e-5,0);return A(n-t(s),e-s)}const P=100,k=10,F=1,C=0,E=800,O=.3,I=.3,R={granular:.01,default:2},B={granular:.005,default:.5},D=.01,L=10,W=.05,N=1;function K({duration:t=E,bounce:e=O,velocity:n=C,mass:s=F}){let i,a,l=1-e;l=V(W,N,l),t=V(D,L,o(t)),l<1?(i=e=>{const s=e*l,i=s*t;return.001-(s-n)/j(e,l)*Math.exp(-i)},a=e=>{const s=e*l*t,r=s*n+n,o=Math.pow(l,2)*Math.pow(e,2)*t,a=Math.exp(-s),u=j(Math.pow(e,2),l);return(.001-i(e)>0?-1:1)*((r-o)*a)/u}):(i=e=>Math.exp(-e*t)*((e-n)*t+1)-.001,a=e=>Math.exp(-e*t)*(t*t*(n-e)));const u=function(t,e,n){let s=n;for(let n=1;n<12;n++)s-=t(s)/e(s);return s}(i,a,5/t);if(t=r(t),isNaN(u))return{stiffness:P,damping:k,duration:t};{const e=Math.pow(u,2)*s;return{stiffness:e,damping:2*l*Math.sqrt(s*e),duration:t}}}function j(t,e){return t*Math.sqrt(1-e*e)}const z=["duration","bounce"],$=["stiffness","damping","mass"];function U(t,e){return e.some(e=>void 0!==t[e])}function H(t=I,e=O){const n="object"!=typeof t?{visualDuration:t,keyframes:[0,1],bounce:e}:t;let{restSpeed:s,restDelta:i}=n;const a=n.keyframes[0],l=n.keyframes[n.keyframes.length-1],u={done:!1,value:a},{stiffness:h,damping:d,mass:p,duration:f,velocity:m,isResolvedFromDuration:g}=function(t){let e={velocity:C,stiffness:P,damping:k,mass:F,isResolvedFromDuration:!1,...t};if(!U(t,$)&&U(t,z))if(t.visualDuration){const n=t.visualDuration,s=2*Math.PI/(1.2*n),i=s*s,r=2*V(.05,1,1-(t.bounce||0))*Math.sqrt(i);e={...e,mass:F,stiffness:i,damping:r}}else{const n=K(t);e={...e,...n,mass:F},e.isResolvedFromDuration=!0}return e}({...n,velocity:-o(n.velocity||0)}),y=m||0,w=d/(2*Math.sqrt(h*p)),b=l-a,x=o(Math.sqrt(h/p)),T=Math.abs(b)<5;let S;if(s||(s=T?R.granular:R.default),i||(i=T?B.granular:B.default),w<1){const t=j(x,w);S=e=>{const n=Math.exp(-w*x*e);return l-n*((y+w*x*b)/t*Math.sin(t*e)+b*Math.cos(t*e))}}else if(1===w)S=t=>l-Math.exp(-x*t)*(b+(y+x*b)*t);else{const t=x*Math.sqrt(w*w-1);S=e=>{const n=Math.exp(-w*x*e),s=Math.min(t*e,300);return l-n*((y+w*x*b)*Math.sinh(s)+t*b*Math.cosh(s))/t}}const A={calculatedDuration:g&&f||null,next:t=>{const e=S(t);if(g)u.done=t>=f;else{let n=0;w<1&&(n=0===t?r(y):M(S,t,e));const o=Math.abs(n)<=s,a=Math.abs(l-e)<=i;u.done=o&&a}return u.value=u.done?l:e,u},toString:()=>{const t=Math.min(c(A),2e4),e=v(e=>A.next(t*e).value,t,30);return t+"ms "+e}};return A}const Y=(t,e,n)=>{const s=e-t;return((n-t)%s+s)%s+t},q=t=>Array.isArray(t)&&"number"!=typeof t[0];function X(t,e){return q(t)?t[Y(0,t.length,e)]:t}const G=(t,e,n)=>t+(e-t)*n;function Z(t,e){const n=t[t.length-1];for(let s=1;s<=e;s++){const r=i(0,e,s);t.push(G(n,1,r))}}function _(t){const e=[0];return Z(e,t.length-1),e}const J=t=>Boolean(t&&t.getVelocity);function Q(t){return"object"==typeof t&&!Array.isArray(t)}function tt(t,e,n,s){return"string"==typeof t&&Q(e)?S(t,n,s):t instanceof NodeList?Array.from(t):Array.isArray(t)?t:[t]}function et(t,e,n){return t*(e+1)}function nt(t,e,n,s){var i;return"number"==typeof e?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,t+parseFloat(e)):"<"===e?n:null!==(i=s.get(e))&&void 0!==i?i:t}function st(t,e){const n=t.indexOf(e);n>-1&&t.splice(n,1)}function it(t,e,n,s,i,r){!function(t,e,n){for(let s=0;s<t.length;s++){const i=t[s];i.at>e&&i.at<n&&(st(t,i),s--)}}(t,i,r);for(let o=0;o<e.length;o++)t.push({value:e[o],at:G(i,r,s[o]),easing:X(n,o)})}function rt(t,e){for(let n=0;n<t.length;n++)t[n]=t[n]/(e+1)}function ot(t,e){return t.at===e.at?null===t.value?1:null===e.value?-1:0:t.at-e.at}function at(t,e){return!e.has(t)&&e.set(t,{}),e.get(t)}function lt(t,e){return e[t]||(e[t]=[]),e[t]}function ut(t){return Array.isArray(t)?t:[t]}function ct(t,e){return t&&t[e]?{...t,...t[e]}:{...t}}const ht=t=>"number"==typeof t,dt=t=>t.every(ht),pt=new WeakMap,ft=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],mt=new Set(ft),gt=new Set(["width","height","top","left","right","bottom",...ft]),yt=t=>(t=>Array.isArray(t))(t)?t[t.length-1]||0:t,vt=!1;const wt=["read","resolveKeyframes","update","preRender","render","postRender"];const{schedule:bt,cancel:xt,state:Tt,steps:St}=function(t,e){let n=!1,s=!0;const i={delta:0,timestamp:0,isProcessing:!1},r=()=>n=!0,o=wt.reduce((t,e)=>(t[e]=function(t){let e=new Set,n=new Set,s=!1,i=!1;const r=new WeakSet;let o={delta:0,timestamp:0,isProcessing:!1};function a(e){r.has(e)&&(l.schedule(e),t()),e(o)}const l={schedule:(t,i=!1,o=!1)=>{const a=o&&s?e:n;return i&&r.add(t),a.has(t)||a.add(t),t},cancel:t=>{n.delete(t),r.delete(t)},process:t=>{o=t,s?i=!0:(s=!0,[e,n]=[n,e],e.forEach(a),e.clear(),s=!1,i&&(i=!1,l.process(t)))}};return l}(r),t),{}),{read:a,resolveKeyframes:l,update:u,preRender:c,render:h,postRender:d}=o,p=()=>{const r=performance.now();n=!1,i.delta=s?1e3/60:Math.max(Math.min(r-i.timestamp,40),1),i.timestamp=r,i.isProcessing=!0,a.process(i),l.process(i),u.process(i),c.process(i),h.process(i),d.process(i),i.isProcessing=!1,n&&e&&(s=!1,t(p))};return{schedule:wt.reduce((e,r)=>{const a=o[r];return e[r]=(e,r=!1,o=!1)=>(n||(n=!0,s=!0,i.isProcessing||t(p)),a.schedule(e,r,o)),e},{}),cancel:t=>{for(let e=0;e<wt.length;e++)o[wt[e]].cancel(t)},state:i,steps:o}}("undefined"!=typeof requestAnimationFrame?requestAnimationFrame:e,!0);let Vt;function At(){Vt=void 0}const Mt={now:()=>(void 0===Vt&&Mt.set(Tt.isProcessing||vt?Tt.timestamp:performance.now()),Vt),set:t=>{Vt=t,queueMicrotask(At)}};class Pt{constructor(){this.subscriptions=[]}add(t){var e,n;return e=this.subscriptions,n=t,-1===e.indexOf(n)&&e.push(n),()=>st(this.subscriptions,t)}notify(t,e,n){const s=this.subscriptions.length;if(s)if(1===s)this.subscriptions[0](t,e,n);else for(let i=0;i<s;i++){const s=this.subscriptions[i];s&&s(t,e,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}class kt{constructor(t,e={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(t,e=!0)=>{const n=Mt.now();this.updatedAt!==n&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(t),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),e&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(t),this.owner=e.owner}setCurrent(t){var e;this.current=t,this.updatedAt=Mt.now(),null===this.canTrackVelocity&&void 0!==t&&(this.canTrackVelocity=(e=this.current,!isNaN(parseFloat(e))))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,e){this.events[t]||(this.events[t]=new Pt);const n=this.events[t].add(e);return"change"===t?()=>{n(),bt.read(()=>{this.events.change.getSize()||this.stop()})}:n}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,e){this.passiveEffect=t,this.stopPassiveEffect=e}set(t,e=!0){e&&this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t,e)}setWithVelocity(t,e,n){this.set(e),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-n}jump(t,e=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,e&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const t=Mt.now();if(!this.canTrackVelocity||void 0===this.prevFrameValue||t-this.updatedAt>30)return 0;const e=Math.min(this.updatedAt-this.prevUpdatedAt,30);return A(parseFloat(this.current)-parseFloat(this.prevFrameValue),e)}start(t){return this.stop(),new Promise(e=>{this.hasAnimated=!0,this.animation=t(e),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ft(t,e){return new kt(t,e)}function Ct(t){const e=[{},{}];return null==t||t.values.forEach((t,n)=>{e[0][n]=t.get(),e[1][n]=t.getVelocity()}),e}function Et(t,e,n,s){if("function"==typeof e){const[i,r]=Ct(s);e=e(void 0!==n?n:t.custom,i,r)}if("string"==typeof e&&(e=t.variants&&t.variants[e]),"function"==typeof e){const[i,r]=Ct(s);e=e(void 0!==n?n:t.custom,i,r)}return e}function Ot(t,e,n){t.hasValue(e)?t.getValue(e).set(n):t.addValue(e,Ft(n))}function It(t,e){const n=function(t,e,n){const s=t.getProps();return Et(s,e,void 0!==n?n:s.custom,t)}(t,e);let{transitionEnd:s={},transition:i={},...r}=n||{};r={...r,...s};for(const e in r){Ot(t,e,yt(r[e]))}}function Rt(t,e){const n=t.getValue("willChange");if(s=n,Boolean(J(s)&&s.add))return n.add(e);var s}const Bt=t=>t.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),Dt="data-"+Bt("framerAppearId");function Lt(t){return t.props[Dt]}const Wt=(t,e,n)=>(((1-3*n+3*e)*t+(3*n-6*e))*t+3*e)*t;function Nt(t,n,s,i){if(t===n&&s===i)return e;const r=e=>function(t,e,n,s,i){let r,o,a=0;do{o=e+(n-e)/2,r=Wt(o,s,i)-t,r>0?n=o:e=o}while(Math.abs(r)>1e-7&&++a<12);return o}(e,0,1,t,s);return t=>0===t||1===t?t:Wt(r(t),n,i)}const Kt=t=>e=>e<=.5?t(2*e)/2:(2-t(2*(1-e)))/2,jt=t=>e=>1-t(1-e),zt=Nt(.33,1.53,.69,.99),$t=jt(zt),Ut=Kt($t),Ht=t=>(t*=2)<1?.5*$t(t):.5*(2-Math.pow(2,-10*(t-1))),Yt=t=>1-Math.sin(Math.acos(t)),qt=jt(Yt),Xt=Kt(Yt),Gt=t=>/^0[^.\s]+$/u.test(t);const Zt={test:t=>"number"==typeof t,parse:parseFloat,transform:t=>t},_t={...Zt,transform:t=>V(0,1,t)},Jt={...Zt,default:1},Qt=t=>Math.round(1e5*t)/1e5,te=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;const ee=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,ne=(t,e)=>n=>Boolean("string"==typeof n&&ee.test(n)&&n.startsWith(t)||e&&!function(t){return null==t}(n)&&Object.prototype.hasOwnProperty.call(n,e)),se=(t,e,n)=>s=>{if("string"!=typeof s)return s;const[i,r,o,a]=s.match(te);return{[t]:parseFloat(i),[e]:parseFloat(r),[n]:parseFloat(o),alpha:void 0!==a?parseFloat(a):1}},ie={...Zt,transform:t=>Math.round((t=>V(0,255,t))(t))},re={test:ne("rgb","red"),parse:se("red","green","blue"),transform:({red:t,green:e,blue:n,alpha:s=1})=>"rgba("+ie.transform(t)+", "+ie.transform(e)+", "+ie.transform(n)+", "+Qt(_t.transform(s))+")"};const oe={test:ne("#"),parse:function(t){let e="",n="",s="",i="";return t.length>5?(e=t.substring(1,3),n=t.substring(3,5),s=t.substring(5,7),i=t.substring(7,9)):(e=t.substring(1,2),n=t.substring(2,3),s=t.substring(3,4),i=t.substring(4,5),e+=e,n+=n,s+=s,i+=i),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(s,16),alpha:i?parseInt(i,16)/255:1}},transform:re.transform},ae=t=>({test:e=>"string"==typeof e&&e.endsWith(t)&&1===e.split(" ").length,parse:parseFloat,transform:e=>`${e}${t}`}),le=ae("deg"),ue=ae("%"),ce=ae("px"),he=ae("vh"),de=ae("vw"),pe={...ue,parse:t=>ue.parse(t)/100,transform:t=>ue.transform(100*t)},fe={test:ne("hsl","hue"),parse:se("hue","saturation","lightness"),transform:({hue:t,saturation:e,lightness:n,alpha:s=1})=>"hsla("+Math.round(t)+", "+ue.transform(Qt(e))+", "+ue.transform(Qt(n))+", "+Qt(_t.transform(s))+")"},me={test:t=>re.test(t)||oe.test(t)||fe.test(t),parse:t=>re.test(t)?re.parse(t):fe.test(t)?fe.parse(t):oe.parse(t),transform:t=>"string"==typeof t?t:t.hasOwnProperty("red")?re.transform(t):fe.transform(t)},ge=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;const ye=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function ve(t){const e=t.toString(),n=[],s={color:[],number:[],var:[]},i=[];let r=0;const o=e.replace(ye,t=>(me.test(t)?(s.color.push(r),i.push("color"),n.push(me.parse(t))):t.startsWith("var(")?(s.var.push(r),i.push("var"),n.push(t)):(s.number.push(r),i.push("number"),n.push(parseFloat(t))),++r,"${}")).split("${}");return{values:n,split:o,indexes:s,types:i}}function we(t){return ve(t).values}function be(t){const{split:e,types:n}=ve(t),s=e.length;return t=>{let i="";for(let r=0;r<s;r++)if(i+=e[r],void 0!==t[r]){const e=n[r];i+="number"===e?Qt(t[r]):"color"===e?me.transform(t[r]):t[r]}return i}}const xe=t=>"number"==typeof t?0:t;const Te={test:function(t){var e,n;return isNaN(t)&&"string"==typeof t&&((null===(e=t.match(te))||void 0===e?void 0:e.length)||0)+((null===(n=t.match(ge))||void 0===n?void 0:n.length)||0)>0},parse:we,createTransformer:be,getAnimatableNone:function(t){const e=we(t);return be(t)(e.map(xe))}},Se=new Set(["brightness","contrast","saturate","opacity"]);function Ve(t){const[e,n]=t.slice(0,-1).split("(");if("drop-shadow"===e)return t;const[s]=n.match(te)||[];if(!s)return t;const i=n.replace(s,"");let r=Se.has(e)?1:0;return s!==n&&(r*=100),e+"("+r+i+")"}const Ae=/\b([a-z-]*)\(.*?\)/gu,Me={...Te,getAnimatableNone:t=>{const e=t.match(Ae);return e?e.map(Ve).join(" "):t}},Pe={borderWidth:ce,borderTopWidth:ce,borderRightWidth:ce,borderBottomWidth:ce,borderLeftWidth:ce,borderRadius:ce,radius:ce,borderTopLeftRadius:ce,borderTopRightRadius:ce,borderBottomRightRadius:ce,borderBottomLeftRadius:ce,width:ce,maxWidth:ce,height:ce,maxHeight:ce,top:ce,right:ce,bottom:ce,left:ce,padding:ce,paddingTop:ce,paddingRight:ce,paddingBottom:ce,paddingLeft:ce,margin:ce,marginTop:ce,marginRight:ce,marginBottom:ce,marginLeft:ce,backgroundPositionX:ce,backgroundPositionY:ce},ke={rotate:le,rotateX:le,rotateY:le,rotateZ:le,scale:Jt,scaleX:Jt,scaleY:Jt,scaleZ:Jt,skew:le,skewX:le,skewY:le,distance:ce,translateX:ce,translateY:ce,translateZ:ce,x:ce,y:ce,z:ce,perspective:ce,transformPerspective:ce,opacity:_t,originX:pe,originY:pe,originZ:ce},Fe={...Zt,transform:Math.round},Ce={...Pe,...ke,zIndex:Fe,size:ce,fillOpacity:_t,strokeOpacity:_t,numOctaves:Fe},Ee={...Ce,color:me,backgroundColor:me,outlineColor:me,fill:me,stroke:me,borderColor:me,borderTopColor:me,borderRightColor:me,borderBottomColor:me,borderLeftColor:me,filter:Me,WebkitFilter:Me},Oe=t=>Ee[t];function Ie(t,e){let n=Oe(t);return n!==Me&&(n=Te),n.getAnimatableNone?n.getAnimatableNone(e):void 0}const Re=new Set(["auto","none","0"]);const Be=t=>t===Zt||t===ce,De=(t,e)=>parseFloat(t.split(", ")[e]),Le=(t,e)=>(n,{transform:s})=>{if("none"===s||!s)return 0;const i=s.match(/^matrix3d\((.+)\)$/u);if(i)return De(i[1],e);{const e=s.match(/^matrix\((.+)\)$/u);return e?De(e[1],t):0}},We=new Set(["x","y","z"]),Ne=ft.filter(t=>!We.has(t));const Ke={width:({x:t},{paddingLeft:e="0",paddingRight:n="0"})=>t.max-t.min-parseFloat(e)-parseFloat(n),height:({y:t},{paddingTop:e="0",paddingBottom:n="0"})=>t.max-t.min-parseFloat(e)-parseFloat(n),top:(t,{top:e})=>parseFloat(e),left:(t,{left:e})=>parseFloat(e),bottom:({y:t},{top:e})=>parseFloat(e)+(t.max-t.min),right:({x:t},{left:e})=>parseFloat(e)+(t.max-t.min),x:Le(4,13),y:Le(5,14)};Ke.translateX=Ke.x,Ke.translateY=Ke.y;const je=new Set;let ze=!1,$e=!1;function Ue(){if($e){const t=Array.from(je).filter(t=>t.needsMeasurement),e=new Set(t.map(t=>t.element)),n=new Map;e.forEach(t=>{const e=function(t){const e=[];return Ne.forEach(n=>{const s=t.getValue(n);void 0!==s&&(e.push([n,s.get()]),s.set(n.startsWith("scale")?1:0))}),e}(t);e.length&&(n.set(t,e),t.render())}),t.forEach(t=>t.measureInitialState()),e.forEach(t=>{t.render();const e=n.get(t);e&&e.forEach(([e,n])=>{var s;null===(s=t.getValue(e))||void 0===s||s.set(n)})}),t.forEach(t=>t.measureEndState()),t.forEach(t=>{void 0!==t.suspendedScrollY&&window.scrollTo(0,t.suspendedScrollY)})}$e=!1,ze=!1,je.forEach(t=>t.complete()),je.clear()}function He(){je.forEach(t=>{t.readKeyframes(),t.needsMeasurement&&($e=!0)})}class Ye{constructor(t,e,n,s,i,r=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...t],this.onComplete=e,this.name=n,this.motionValue=s,this.element=i,this.isAsync=r}scheduleResolve(){this.isScheduled=!0,this.isAsync?(je.add(this),ze||(ze=!0,bt.read(He),bt.resolveKeyframes(Ue))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:t,name:e,element:n,motionValue:s}=this;for(let i=0;i<t.length;i++)if(null===t[i])if(0===i){const i=null==s?void 0:s.get(),r=t[t.length-1];if(void 0!==i)t[0]=i;else if(n&&e){const s=n.readValue(e,r);null!=s&&(t[0]=s)}void 0===t[0]&&(t[0]=r),s&&void 0===i&&s.set(t[0])}else t[i]=t[i-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),je.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,je.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const qe=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),Xe=t=>e=>"string"==typeof e&&e.startsWith(t),Ge=Xe("--"),Ze=Xe("var(--"),_e=t=>!!Ze(t)&&Je.test(t.split("/*")[0].trim()),Je=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,Qe=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function tn(t,e,n=1){const[s,i]=function(t){const e=Qe.exec(t);if(!e)return[,];const[,n,s,i]=e;return["--"+(null!=n?n:s),i]}(t);if(!s)return;const r=window.getComputedStyle(e).getPropertyValue(s);if(r){const t=r.trim();return qe(t)?parseFloat(t):t}return _e(i)?tn(i,e,n+1):i}const en=t=>e=>e.test(t),nn=[Zt,ce,ue,le,de,he,{test:t=>"auto"===t,parse:t=>t}],sn=t=>nn.find(en(t));class rn extends Ye{constructor(t,e,n,s,i){super(t,e,n,s,i,!0)}readKeyframes(){const{unresolvedKeyframes:t,element:e,name:n}=this;if(!e||!e.current)return;super.readKeyframes();for(let n=0;n<t.length;n++){let s=t[n];if("string"==typeof s&&(s=s.trim(),_e(s))){const i=tn(s,e.current);void 0!==i&&(t[n]=i),n===t.length-1&&(this.finalKeyframe=s)}}if(this.resolveNoneKeyframes(),!gt.has(n)||2!==t.length)return;const[s,i]=t,r=sn(s),o=sn(i);if(r!==o)if(Be(r)&&Be(o))for(let e=0;e<t.length;e++){const n=t[e];"string"==typeof n&&(t[e]=parseFloat(n))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:t,name:e}=this,n=[];for(let e=0;e<t.length;e++)("number"==typeof(s=t[e])?0===s:null===s||"none"===s||"0"===s||Gt(s))&&n.push(e);var s;n.length&&function(t,e,n){let s=0,i=void 0;for(;s<t.length&&!i;){const e=t[s];"string"==typeof e&&!Re.has(e)&&ve(e).values.length&&(i=t[s]),s++}if(i&&n)for(const s of e)t[s]=Ie(n,i)}(t,n,e)}measureInitialState(){const{element:t,unresolvedKeyframes:e,name:n}=this;if(!t||!t.current)return;"height"===n&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Ke[n](t.measureViewportBox(),window.getComputedStyle(t.current)),e[0]=this.measuredOrigin;const s=e[e.length-1];void 0!==s&&t.getValue(n,s).jump(s,!1)}measureEndState(){var t;const{element:e,name:n,unresolvedKeyframes:s}=this;if(!e||!e.current)return;const i=e.getValue(n);i&&i.jump(this.measuredOrigin,!1);const r=s.length-1,o=s[r];s[r]=Ke[n](e.measureViewportBox(),window.getComputedStyle(e.current)),null!==o&&void 0===this.finalKeyframe&&(this.finalKeyframe=o),(null===(t=this.removedTransforms)||void 0===t?void 0:t.length)&&this.removedTransforms.forEach(([t,n])=>{e.getValue(t).set(n)}),this.resolveNoneKeyframes()}}const on=(t,e)=>"zIndex"!==e&&(!("number"!=typeof t&&!Array.isArray(t))||!("string"!=typeof t||!Te.test(t)&&"0"!==t||t.startsWith("url(")));function an(t,e,n,s){const i=t[0];if(null===i)return!1;if("display"===e||"visibility"===e)return!0;const r=t[t.length-1],o=on(i,e),a=on(r,e);return!(!o||!a)&&(function(t){const e=t[0];if(1===t.length)return!0;for(let n=0;n<t.length;n++)if(t[n]!==e)return!0}(t)||("spring"===n||d(n))&&s)}const ln=t=>null!==t;function un(t,{repeat:e,repeatType:n="loop"},s){const i=t.filter(ln),r=e&&"loop"!==n&&e%2==1?0:i.length-1;return r&&void 0!==s?s:i[r]}class cn{constructor({autoplay:t=!0,delay:e=0,type:n="keyframes",repeat:s=0,repeatDelay:i=0,repeatType:r="loop",...o}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Mt.now(),this.options={autoplay:t,delay:e,type:n,repeat:s,repeatDelay:i,repeatType:r,...o},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt&&this.resolvedAt-this.createdAt>40?this.resolvedAt:this.createdAt}get resolved(){return this._resolved||this.hasAttemptedResolve||(He(),Ue()),this._resolved}onKeyframesResolved(t,e){this.resolvedAt=Mt.now(),this.hasAttemptedResolve=!0;const{name:n,type:s,velocity:i,delay:r,onComplete:o,onUpdate:a,isGenerator:l}=this.options;if(!l&&!an(t,n,s,i)){if(!r)return a&&a(un(t,this.options,e)),o&&o(),void this.resolveFinishedPromise();this.options.duration=0}const u=this.initPlayback(t,e);!1!==u&&(this._resolved={keyframes:t,finalKeyframe:e,...u},this.onPostResolved())}onPostResolved(){}then(t,e){return this.currentFinishedPromise.then(t,e)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(t=>{this.resolveFinishedPromise=t})}}function hn(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+(e-t)*(2/3-n)*6:t}function dn(t,e){return n=>n>0?e:t}const pn=(t,e,n)=>{const s=t*t,i=n*(e*e-s)+s;return i<0?0:Math.sqrt(i)},fn=[oe,re,fe];function mn(t){const e=(n=t,fn.find(t=>t.test(n)));var n;if(!Boolean(e))return!1;let s=e.parse(t);return e===fe&&(s=function({hue:t,saturation:e,lightness:n,alpha:s}){t/=360,n/=100;let i=0,r=0,o=0;if(e/=100){const s=n<.5?n*(1+e):n+e-n*e,a=2*n-s;i=hn(a,s,t+1/3),r=hn(a,s,t),o=hn(a,s,t-1/3)}else i=r=o=n;return{red:Math.round(255*i),green:Math.round(255*r),blue:Math.round(255*o),alpha:s}}(s)),s}const gn=(t,e)=>{const n=mn(t),s=mn(e);if(!n||!s)return dn(t,e);const i={...n};return t=>(i.red=pn(n.red,s.red,t),i.green=pn(n.green,s.green,t),i.blue=pn(n.blue,s.blue,t),i.alpha=G(n.alpha,s.alpha,t),re.transform(i))},yn=(t,e)=>n=>e(t(n)),vn=(...t)=>t.reduce(yn),wn=new Set(["none","hidden"]);function bn(t,e){return n=>G(t,e,n)}function xn(t){return"number"==typeof t?bn:"string"==typeof t?_e(t)?dn:me.test(t)?gn:Vn:Array.isArray(t)?Tn:"object"==typeof t?me.test(t)?gn:Sn:dn}function Tn(t,e){const n=[...t],s=n.length,i=t.map((t,n)=>xn(t)(t,e[n]));return t=>{for(let e=0;e<s;e++)n[e]=i[e](t);return n}}function Sn(t,e){const n={...t,...e},s={};for(const i in n)void 0!==t[i]&&void 0!==e[i]&&(s[i]=xn(t[i])(t[i],e[i]));return t=>{for(const e in s)n[e]=s[e](t);return n}}const Vn=(t,e)=>{const n=Te.createTransformer(e),s=ve(t),i=ve(e);return s.indexes.var.length===i.indexes.var.length&&s.indexes.color.length===i.indexes.color.length&&s.indexes.number.length>=i.indexes.number.length?wn.has(t)&&!i.values.length||wn.has(e)&&!s.values.length?function(t,e){return wn.has(t)?n=>n<=0?t:e:n=>n>=1?e:t}(t,e):vn(Tn(function(t,e){var n;const s=[],i={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){const o=e.types[r],a=t.indexes[o][i[o]],l=null!==(n=t.values[a])&&void 0!==n?n:0;s[r]=l,i[o]++}return s}(s,i),i.values),n):dn(t,e)};function An(t,e,n){if("number"==typeof t&&"number"==typeof e&&"number"==typeof n)return G(t,e,n);return xn(t)(t,e)}function Mn({keyframes:t,velocity:e=0,power:n=.8,timeConstant:s=325,bounceDamping:i=10,bounceStiffness:r=500,modifyTarget:o,min:a,max:l,restDelta:u=.5,restSpeed:c}){const h=t[0],d={done:!1,value:h},p=t=>void 0===a?l:void 0===l||Math.abs(a-t)<Math.abs(l-t)?a:l;let f=n*e;const m=h+f,g=void 0===o?m:o(m);g!==m&&(f=g-h);const y=t=>-f*Math.exp(-t/s),v=t=>g+y(t),w=t=>{const e=y(t),n=v(t);d.done=Math.abs(e)<=u,d.value=d.done?g:n};let b,x;const T=t=>{var e;(e=d.value,void 0!==a&&e<a||void 0!==l&&e>l)&&(b=t,x=H({keyframes:[d.value,p(d.value)],velocity:M(v,t,d.value),damping:i,stiffness:r,restDelta:u,restSpeed:c}))};return T(0),{calculatedDuration:null,next:t=>{let e=!1;return x||void 0!==b||(e=!0,w(t),T(t)),void 0!==b&&t>=b?x.next(t-b):(!e&&w(t),d)}}}const Pn=Nt(.42,0,1,1),kn=Nt(0,0,.58,1),Fn=Nt(.42,0,.58,1),Cn={linear:e,easeIn:Pn,easeInOut:Fn,easeOut:kn,circIn:Yt,circInOut:Xt,circOut:qt,backIn:$t,backInOut:Ut,backOut:zt,anticipate:Ht},En=t=>{if(f(t)){n(4===t.length);const[e,s,i,r]=t;return Nt(e,s,i,r)}return"string"==typeof t?Cn[t]:t};function On(t,s,{clamp:r=!0,ease:o,mixer:a}={}){const l=t.length;if(n(l===s.length),1===l)return()=>s[0];if(2===l&&s[0]===s[1])return()=>s[1];const u=t[0]===t[1];t[0]>t[l-1]&&(t=[...t].reverse(),s=[...s].reverse());const c=function(t,n,s){const i=[],r=s||An,o=t.length-1;for(let s=0;s<o;s++){let o=r(t[s],t[s+1]);if(n){const t=Array.isArray(n)?n[s]||e:n;o=vn(t,o)}i.push(o)}return i}(s,o,a),h=c.length,d=e=>{if(u&&e<t[0])return s[0];let n=0;if(h>1)for(;n<t.length-2&&!(e<t[n+1]);n++);const r=i(t[n],t[n+1],e);return c[n](r)};return r?e=>d(V(t[0],t[l-1],e)):d}function In({duration:t=300,keyframes:e,times:n,ease:s="easeInOut"}){const i=q(s)?s.map(En):En(s),r={done:!1,value:e[0]},o=On(function(t,e){return t.map(t=>t*e)}(n&&n.length===e.length?n:_(e),t),e,{ease:Array.isArray(i)?i:(a=e,l=i,a.map(()=>l||Fn).splice(0,a.length-1))});var a,l;return{calculatedDuration:t,next:e=>(r.value=o(e),r.done=e>=t,r)}}const Rn=t=>{const e=({timestamp:e})=>t(e);return{start:()=>bt.update(e,!0),stop:()=>xt(e),now:()=>Tt.isProcessing?Tt.timestamp:Mt.now()}},Bn={decay:Mn,inertia:Mn,tween:In,keyframes:In,spring:H},Dn=t=>t/100;class Ln extends cn{constructor(t){super(t),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,"idle"===this.state)return;this.teardown();const{onStop:t}=this.options;t&&t()};const{name:e,motionValue:n,element:s,keyframes:i}=this.options,r=(null==s?void 0:s.KeyframeResolver)||Ye;this.resolver=new r(i,(t,e)=>this.onKeyframesResolved(t,e),e,n,s),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(t){const{type:e="keyframes",repeat:n=0,repeatDelay:s=0,repeatType:i,velocity:r=0}=this.options,o=d(e)?e:Bn[e]||In;let a,l;o!==In&&"number"!=typeof t[0]&&(a=vn(Dn,An(t[0],t[1])),t=[0,100]);const u=o({...this.options,keyframes:t});"mirror"===i&&(l=o({...this.options,keyframes:[...t].reverse(),velocity:-r})),null===u.calculatedDuration&&(u.calculatedDuration=c(u));const{calculatedDuration:h}=u,p=h+s;return{generator:u,mirroredGenerator:l,mapPercentToKeyframes:a,calculatedDuration:h,resolvedDuration:p,totalDuration:p*(n+1)-s}}onPostResolved(){const{autoplay:t=!0}=this.options;this.play(),"paused"!==this.pendingPlayState&&t?this.state=this.pendingPlayState:this.pause()}tick(t,e=!1){const{resolved:n}=this;if(!n){const{keyframes:t}=this.options;return{done:!0,value:t[t.length-1]}}const{finalKeyframe:s,generator:i,mirroredGenerator:r,mapPercentToKeyframes:o,keyframes:a,calculatedDuration:l,totalDuration:u,resolvedDuration:c}=n;if(null===this.startTime)return i.next(0);const{delay:h,repeat:d,repeatType:p,repeatDelay:f,onUpdate:m}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-u/this.speed,this.startTime)),e?this.currentTime=t:null!==this.holdTime?this.currentTime=this.holdTime:this.currentTime=Math.round(t-this.startTime)*this.speed;const g=this.currentTime-h*(this.speed>=0?1:-1),y=this.speed>=0?g<0:g>u;this.currentTime=Math.max(g,0),"finished"===this.state&&null===this.holdTime&&(this.currentTime=u);let v=this.currentTime,w=i;if(d){const t=Math.min(this.currentTime,u)/c;let e=Math.floor(t),n=t%1;!n&&t>=1&&(n=1),1===n&&e--,e=Math.min(e,d+1);Boolean(e%2)&&("reverse"===p?(n=1-n,f&&(n-=f/c)):"mirror"===p&&(w=r)),v=V(0,1,n)*c}const b=y?{done:!1,value:a[0]}:w.next(v);o&&(b.value=o(b.value));let{done:x}=b;y||null===l||(x=this.speed>=0?this.currentTime>=u:this.currentTime<=0);const T=null===this.holdTime&&("finished"===this.state||"running"===this.state&&x);return T&&void 0!==s&&(b.value=un(a,this.options,s)),m&&m(b.value),T&&this.finish(),b}get duration(){const{resolved:t}=this;return t?o(t.calculatedDuration):0}get time(){return o(this.currentTime)}set time(t){t=r(t),this.currentTime=t,null!==this.holdTime||0===this.speed?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.speed)}get speed(){return this.playbackSpeed}set speed(t){const e=this.playbackSpeed!==t;this.playbackSpeed=t,e&&(this.time=o(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved)return void(this.pendingPlayState="running");if(this.isStopped)return;const{driver:t=Rn,onPlay:e,startTime:n}=this.options;this.driver||(this.driver=t(t=>this.tick(t))),e&&e();const s=this.driver.now();null!==this.holdTime?this.startTime=s-this.holdTime:this.startTime?"finished"===this.state&&(this.startTime=s):this.startTime=null!=n?n:this.calcStartTime(),"finished"===this.state&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var t;this._resolved?(this.state="paused",this.holdTime=null!==(t=this.currentTime)&&void 0!==t?t:0):this.pendingPlayState="paused"}complete(){"running"!==this.state&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:t}=this.options;t&&t()}cancel(){null!==this.cancelTime&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}}const Wn=new Set(["opacity","clipPath","filter","transform"]);function Nn(t,e,n,{delay:s=0,duration:i=300,repeat:r=0,repeatType:o="loop",ease:a="easeInOut",times:l}={}){const u={[e]:n};l&&(u.offset=l);const c=function t(e,n){return e?"function"==typeof e&&y()?v(e,n):f(e)?b(e):Array.isArray(e)?e.map(e=>t(e,n)||x.easeOut):x[e]:void 0}(a,i);return Array.isArray(c)&&(u.easing=c),t.animate(u,{delay:s,duration:i,easing:Array.isArray(c)?"linear":c,fill:"both",iterations:r+1,direction:"reverse"===o?"alternate":"normal"})}const Kn=s(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));const jn={anticipate:Ht,backInOut:Ut,circInOut:Xt};class zn extends cn{constructor(t){super(t);const{name:e,motionValue:n,element:s,keyframes:i}=this.options;this.resolver=new rn(i,(t,e)=>this.onKeyframesResolved(t,e),e,n,s),this.resolver.scheduleResolve()}initPlayback(t,e){let{duration:n=300,times:s,ease:i,type:r,motionValue:o,name:a,startTime:l}=this.options;if(!o.owner||!o.owner.current)return!1;var u;if("string"==typeof i&&y()&&i in jn&&(i=jn[i]),d((u=this.options).type)||"spring"===u.type||!w(u.ease)){const{onComplete:e,onUpdate:o,motionValue:a,element:l,...u}=this.options,c=function(t,e){const n=new Ln({...e,keyframes:t,repeat:0,delay:0,isGenerator:!0});let s={done:!1,value:t[0]};const i=[];let r=0;for(;!s.done&&r<2e4;)s=n.sample(r),i.push(s.value),r+=10;return{times:void 0,keyframes:i,duration:r-10,ease:"linear"}}(t,u);1===(t=c.keyframes).length&&(t[1]=t[0]),n=c.duration,s=c.times,i=c.ease,r="keyframes"}const c=Nn(o.owner.current,a,t,{...this.options,duration:n,times:s,ease:i});return c.startTime=null!=l?l:this.calcStartTime(),this.pendingTimeline?(p(c,this.pendingTimeline),this.pendingTimeline=void 0):c.onfinish=()=>{const{onComplete:n}=this.options;o.set(un(t,this.options,e)),n&&n(),this.cancel(),this.resolveFinishedPromise()},{animation:c,duration:n,times:s,type:r,ease:i,keyframes:t}}get duration(){const{resolved:t}=this;if(!t)return 0;const{duration:e}=t;return o(e)}get time(){const{resolved:t}=this;if(!t)return 0;const{animation:e}=t;return o(e.currentTime||0)}set time(t){const{resolved:e}=this;if(!e)return;const{animation:n}=e;n.currentTime=r(t)}get speed(){const{resolved:t}=this;if(!t)return 1;const{animation:e}=t;return e.playbackRate}set speed(t){const{resolved:e}=this;if(!e)return;const{animation:n}=e;n.playbackRate=t}get state(){const{resolved:t}=this;if(!t)return"idle";const{animation:e}=t;return e.playState}get startTime(){const{resolved:t}=this;if(!t)return null;const{animation:e}=t;return e.startTime}attachTimeline(t){if(this._resolved){const{resolved:n}=this;if(!n)return e;const{animation:s}=n;p(s,t)}else this.pendingTimeline=t;return e}play(){if(this.isStopped)return;const{resolved:t}=this;if(!t)return;const{animation:e}=t;"finished"===e.playState&&this.updateFinishedPromise(),e.play()}pause(){const{resolved:t}=this;if(!t)return;const{animation:e}=t;e.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,"idle"===this.state)return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:t}=this;if(!t)return;const{animation:e,keyframes:n,duration:s,type:i,ease:o,times:a}=t;if("idle"===e.playState||"finished"===e.playState)return;if(this.time){const{motionValue:t,onUpdate:e,onComplete:l,element:u,...c}=this.options,h=new Ln({...c,keyframes:n,duration:s,type:i,ease:o,times:a,isGenerator:!0}),d=r(this.time);t.setWithVelocity(h.sample(d-10).value,h.sample(d).value,10)}const{onStop:l}=this.options;l&&l(),this.cancel()}complete(){const{resolved:t}=this;t&&t.animation.finish()}cancel(){const{resolved:t}=this;t&&t.animation.cancel()}static supports(t){const{motionValue:e,name:n,repeatDelay:s,repeatType:i,damping:r,type:o}=t;if(!(e&&e.owner&&e.owner.current instanceof HTMLElement))return!1;const{onUpdate:a,transformTemplate:l}=e.owner.getProps();return Kn()&&n&&Wn.has(n)&&!a&&!l&&!s&&"mirror"!==i&&0!==r&&"inertia"!==o}}const $n={type:"spring",stiffness:500,damping:25,restSpeed:10},Un={type:"keyframes",duration:.8},Hn={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Yn=(t,{keyframes:e})=>e.length>2?Un:mt.has(t)?t.startsWith("scale")?{type:"spring",stiffness:550,damping:0===e[1]?2*Math.sqrt(550):30,restSpeed:10}:$n:Hn;const qn=(t,e,n,s={},i,o)=>a=>{const c=u(s,t)||{},h=c.delay||s.delay||0;let{elapsed:d=0}=s;d-=r(h);let p={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-d,onUpdate:t=>{e.set(t),c.onUpdate&&c.onUpdate(t)},onComplete:()=>{a(),c.onComplete&&c.onComplete()},name:t,motionValue:e,element:o?void 0:i};(function({when:t,delay:e,delayChildren:n,staggerChildren:s,staggerDirection:i,repeat:r,repeatType:o,repeatDelay:a,from:l,elapsed:u,...c}){return!!Object.keys(c).length})(c)||(p={...p,...Yn(t,p)}),p.duration&&(p.duration=r(p.duration)),p.repeatDelay&&(p.repeatDelay=r(p.repeatDelay)),void 0!==p.from&&(p.keyframes[0]=p.from);let f=!1;if((!1===p.type||0===p.duration&&!p.repeatDelay)&&(p.duration=0,0===p.delay&&(f=!0)),f&&!o&&void 0!==e.get()){const t=un(p.keyframes,c);if(void 0!==t)return bt.update(()=>{p.onUpdate(t),p.onComplete()}),new l([])}return!o&&zn.supports(p)?new zn(p):new Ln(p)};function Xn({protectedKeys:t,needsAnimating:e},n){const s=t.hasOwnProperty(n)&&!0!==e[n];return e[n]=!1,s}function Gn(t,e,{delay:n=0,transitionOverride:s,type:i}={}){var r;let{transition:o=t.getDefaultTransition(),transitionEnd:a,...l}=e;s&&(o=s);const c=[],h=i&&t.animationState&&t.animationState.getState()[i];for(const e in l){const s=t.getValue(e,null!==(r=t.latestValues[e])&&void 0!==r?r:null),i=l[e];if(void 0===i||h&&Xn(h,e))continue;const a={delay:n,...u(o||{},e)};let d=!1;if(window.MotionHandoffAnimation){const n=Lt(t);if(n){const t=window.MotionHandoffAnimation(n,e,bt);null!==t&&(a.startTime=t,d=!0)}}Rt(t,e),s.start(qn(e,s,i,t.shouldReduceMotion&&gt.has(e)?{type:!1}:a,t,d));const p=s.animation;p&&c.push(p)}return a&&Promise.all(c).then(()=>{bt.update(()=>{a&&It(t,a)})}),c}const Zn=()=>({x:{min:0,max:0},y:{min:0,max:0}}),_n={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Jn={};for(const t in _n)Jn[t]={isEnabled:e=>_n[t].some(t=>!!e[t])};const Qn="undefined"!=typeof window,ts={current:null},es={current:!1};const ns=[...nn,me,Te];const ss=["initial","animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"];function is(t){return null!==(e=t.animate)&&"object"==typeof e&&"function"==typeof e.start||ss.some(e=>function(t){return"string"==typeof t||Array.isArray(t)}(t[e]));var e}const rs=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class os{scrapeMotionValuesFromProps(t,e,n){return{}}constructor({parent:t,props:e,presenceContext:n,reducedMotionConfig:s,blockInitialAnimation:i,visualState:r},o={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Ye,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const t=Mt.now();this.renderScheduledAt<t&&(this.renderScheduledAt=t,bt.render(this.render,!1,!0))};const{latestValues:a,renderState:l,onUpdate:u}=r;this.onUpdate=u,this.latestValues=a,this.baseTarget={...a},this.initialValues=e.initial?{...a}:{},this.renderState=l,this.parent=t,this.props=e,this.presenceContext=n,this.depth=t?t.depth+1:0,this.reducedMotionConfig=s,this.options=o,this.blockInitialAnimation=Boolean(i),this.isControllingVariants=is(e),this.isVariantNode=function(t){return Boolean(is(t)||t.variants)}(e),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=Boolean(t&&t.current);const{willChange:c,...h}=this.scrapeMotionValuesFromProps(e,{},this);for(const t in h){const e=h[t];void 0!==a[t]&&J(e)&&e.set(a[t],!1)}}mount(t){this.current=t,pt.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,e)=>this.bindToMotionValue(e,t)),es.current||function(){if(es.current=!0,Qn)if(window.matchMedia){const t=window.matchMedia("(prefers-reduced-motion)"),e=()=>ts.current=t.matches;t.addListener(e),e()}else ts.current=!1}(),this.shouldReduceMotion="never"!==this.reducedMotionConfig&&("always"===this.reducedMotionConfig||ts.current),this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){pt.delete(this.current),this.projection&&this.projection.unmount(),xt(this.notifyUpdate),xt(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const e=this.features[t];e&&(e.unmount(),e.isMounted=!1)}this.current=null}bindToMotionValue(t,e){this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)();const n=mt.has(t),s=e.on("change",e=>{this.latestValues[t]=e,this.props.onUpdate&&bt.preRender(this.notifyUpdate),n&&this.projection&&(this.projection.isTransformDirty=!0)}),i=e.on("renderRequest",this.scheduleRender);let r;window.MotionCheckAppearSync&&(r=window.MotionCheckAppearSync(this,t,e)),this.valueSubscriptions.set(t,()=>{s(),i(),r&&r(),e.owner&&e.stop()})}sortNodePosition(t){return this.current&&this.sortInstanceNodePosition&&this.type===t.type?this.sortInstanceNodePosition(this.current,t.current):0}updateFeatures(){let t="animation";for(t in Jn){const e=Jn[t];if(!e)continue;const{isEnabled:n,Feature:s}=e;if(!this.features[t]&&s&&n(this.props)&&(this.features[t]=new s(this)),this.features[t]){const e=this.features[t];e.isMounted?e.update():(e.mount(),e.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):{x:{min:0,max:0},y:{min:0,max:0}}}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,e){this.latestValues[t]=e}update(t,e){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=e;for(let e=0;e<rs.length;e++){const n=rs[e];this.propEventSubscriptions[n]&&(this.propEventSubscriptions[n](),delete this.propEventSubscriptions[n]);const s=t["on"+n];s&&(this.propEventSubscriptions[n]=this.on(n,s))}this.prevMotionValues=function(t,e,n){for(const s in e){const i=e[s],r=n[s];if(J(i))t.addValue(s,i);else if(J(r))t.addValue(s,Ft(i,{owner:t}));else if(r!==i)if(t.hasValue(s)){const e=t.getValue(s);!0===e.liveStyle?e.jump(i):e.hasAnimated||e.set(i)}else{const e=t.getStaticValue(s);t.addValue(s,Ft(void 0!==e?e:i,{owner:t}))}}for(const s in n)void 0===e[s]&&t.removeValue(s);return e}(this,this.scrapeMotionValuesFromProps(t,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){const e=this.getClosestVariantNode();if(e)return e.variantChildren&&e.variantChildren.add(t),()=>e.variantChildren.delete(t)}addValue(t,e){const n=this.values.get(t);e!==n&&(n&&this.removeValue(t),this.bindToMotionValue(t,e),this.values.set(t,e),this.latestValues[t]=e.get())}removeValue(t){this.values.delete(t);const e=this.valueSubscriptions.get(t);e&&(e(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,e){if(this.props.values&&this.props.values[t])return this.props.values[t];let n=this.values.get(t);return void 0===n&&void 0!==e&&(n=Ft(null===e?void 0:e,{owner:this}),this.addValue(t,n)),n}readValue(t,e){var n;let s=void 0===this.latestValues[t]&&this.current?null!==(n=this.getBaseTargetFromProps(this.props,t))&&void 0!==n?n:this.readValueFromInstance(this.current,t,this.options):this.latestValues[t];var i;return null!=s&&("string"==typeof s&&(qe(s)||Gt(s))?s=parseFloat(s):(i=s,!ns.find(en(i))&&Te.test(e)&&(s=Ie(t,e))),this.setBaseTarget(t,J(s)?s.get():s)),J(s)?s.get():s}setBaseTarget(t,e){this.baseTarget[t]=e}getBaseTarget(t){var e;const{initial:n}=this.props;let s;if("string"==typeof n||"object"==typeof n){const i=Et(this.props,n,null===(e=this.presenceContext)||void 0===e?void 0:e.custom);i&&(s=i[t])}if(n&&void 0!==s)return s;const i=this.getBaseTargetFromProps(this.props,t);return void 0===i||J(i)?void 0!==this.initialValues[t]&&void 0===s?void 0:this.baseTarget[t]:i}on(t,e){return this.events[t]||(this.events[t]=new Pt),this.events[t].add(e)}notify(t,...e){this.events[t]&&this.events[t].notify(...e)}}class as extends os{constructor(){super(...arguments),this.KeyframeResolver=rn}sortInstanceNodePosition(t,e){return 2&t.compareDocumentPosition(e)?1:-1}getBaseTargetFromProps(t,e){return t.style?t.style[e]:void 0}removeValueFromRenderState(t,{vars:e,style:n}){delete e[t],delete n[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;J(t)&&(this.childSubscription=t.on("change",t=>{this.current&&(this.current.textContent=""+t)}))}}const ls=(t,e)=>e&&"number"==typeof t?e.transform(t):t,us={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},cs=ft.length;function hs(t,e,n){const{style:s,vars:i,transformOrigin:r}=t;let o=!1,a=!1;for(const t in e){const n=e[t];if(mt.has(t))o=!0;else if(Ge(t))i[t]=n;else{const e=ls(n,Ce[t]);t.startsWith("origin")?(a=!0,r[t]=e):s[t]=e}}if(e.transform||(o||n?s.transform=function(t,e,n){let s="",i=!0;for(let r=0;r<cs;r++){const o=ft[r],a=t[o];if(void 0===a)continue;let l=!0;if(l="number"==typeof a?a===(o.startsWith("scale")?1:0):0===parseFloat(a),!l||n){const t=ls(a,Ce[o]);if(!l){i=!1;s+=`${us[o]||o}(${t}) `}n&&(e[o]=t)}}return s=s.trim(),n?s=n(e,i?"":s):i&&(s="none"),s}(e,t.transform,n):s.transform&&(s.transform="none")),a){const{originX:t="50%",originY:e="50%",originZ:n=0}=r;s.transformOrigin=`${t} ${e} ${n}`}}const ds={offset:"stroke-dashoffset",array:"stroke-dasharray"},ps={offset:"strokeDashoffset",array:"strokeDasharray"};function fs(t,e,n){return"string"==typeof t?t:ce.transform(e+n*t)}function ms(t,{attrX:e,attrY:n,attrScale:s,originX:i,originY:r,pathLength:o,pathSpacing:a=1,pathOffset:l=0,...u},c,h){if(hs(t,u,h),c)return void(t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox));t.attrs=t.style,t.style={};const{attrs:d,style:p,dimensions:f}=t;d.transform&&(f&&(p.transform=d.transform),delete d.transform),f&&(void 0!==i||void 0!==r||p.transform)&&(p.transformOrigin=function(t,e,n){return`${fs(e,t.x,t.width)} ${fs(n,t.y,t.height)}`}(f,void 0!==i?i:.5,void 0!==r?r:.5)),void 0!==e&&(d.x=e),void 0!==n&&(d.y=n),void 0!==s&&(d.scale=s),void 0!==o&&function(t,e,n=1,s=0,i=!0){t.pathLength=1;const r=i?ds:ps;t[r.offset]=ce.transform(-s);const o=ce.transform(e),a=ce.transform(n);t[r.array]=`${o} ${a}`}(d,o,a,l,!1)}const gs=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function ys(t,{style:e,vars:n},s,i){Object.assign(t.style,e,i&&i.getProjectionStyles(s));for(const e in n)t.style.setProperty(e,n[e])}const vs={};function ws(t,{layout:e,layoutId:n}){return mt.has(t)||t.startsWith("origin")||(e||void 0!==n)&&(!!vs[t]||"opacity"===t)}function bs(t,e,n){var s;const{style:i}=t,r={};for(const o in i)(J(i[o])||e.style&&J(e.style[o])||ws(o,t)||void 0!==(null===(s=null==n?void 0:n.getValue(o))||void 0===s?void 0:s.liveStyle))&&(r[o]=i[o]);return r}class xs extends as{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Zn}getBaseTargetFromProps(t,e){return t[e]}readValueFromInstance(t,e){if(mt.has(e)){const t=Oe(e);return t&&t.default||0}return e=gs.has(e)?e:Bt(e),t.getAttribute(e)}scrapeMotionValuesFromProps(t,e,n){return function(t,e,n){const s=bs(t,e,n);for(const n in t)if(J(t[n])||J(e[n])){s[-1!==ft.indexOf(n)?"attr"+n.charAt(0).toUpperCase()+n.substring(1):n]=t[n]}return s}(t,e,n)}build(t,e,n){ms(t,e,this.isSVGTag,n.transformTemplate)}renderInstance(t,e,n,s){!function(t,e,n,s){ys(t,e,void 0,s);for(const n in e.attrs)t.setAttribute(gs.has(n)?n:Bt(n),e.attrs[n])}(t,e,0,s)}mount(t){var e;this.isSVGTag="string"==typeof(e=t.tagName)&&"svg"===e.toLowerCase(),super.mount(t)}}class Ts extends as{constructor(){super(...arguments),this.type="html",this.renderInstance=ys}readValueFromInstance(t,e){if(mt.has(e)){const t=Oe(e);return t&&t.default||0}{const s=(n=t,window.getComputedStyle(n)),i=(Ge(e)?s.getPropertyValue(e):s[e])||0;return"string"==typeof i?i.trim():i}var n}measureInstanceViewportBox(t,{transformPagePoint:e}){return function(t,e){return function({top:t,left:e,right:n,bottom:s}){return{x:{min:e,max:n},y:{min:t,max:s}}}(function(t,e){if(!e)return t;const n=e({x:t.left,y:t.top}),s=e({x:t.right,y:t.bottom});return{top:n.y,left:n.x,bottom:s.y,right:s.x}}(t.getBoundingClientRect(),e))}(t,e)}build(t,e,n){hs(t,e,n.transformTemplate)}scrapeMotionValuesFromProps(t,e,n){return bs(t,e,n)}}class Ss extends os{constructor(){super(...arguments),this.type="object"}readValueFromInstance(t,e){if(function(t,e){return t in e}(e,t)){const n=t[e];if("string"==typeof n||"number"==typeof n)return n}}getBaseTargetFromProps(){}removeValueFromRenderState(t,e){delete e.output[t]}measureInstanceViewportBox(){return{x:{min:0,max:0},y:{min:0,max:0}}}build(t,e){Object.assign(t.output,e)}renderInstance(t,{output:e}){Object.assign(t,e)}sortInstanceNodePosition(){return 0}}function Vs(t){const e={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=function(t){return t instanceof SVGElement&&"svg"!==t.tagName}(t)?new xs(e):new Ts(e);n.mount(t),pt.set(t,n)}function As(t){const e=new Ss({presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}});e.mount(t),pt.set(t,e)}function Ms(t,e,n,s){const i=[];if(function(t,e){return J(t)||"number"==typeof t||"string"==typeof t&&!Q(e)}(t,e))i.push(function(t,e,n){const s=J(t)?t:Ft(t);return s.start(qn("",s,e,n)),s.animation}(t,Q(e)&&e.default||e,n&&n.default||n));else{const r=tt(t,e,s),o=r.length;for(let t=0;t<o;t++){const s=r[t],a=s instanceof Element?Vs:As;pt.has(s)||a(s);const l=pt.get(s),u={...n};"delay"in u&&"function"==typeof u.delay&&(u.delay=u.delay(t,o)),i.push(...Gn(l,{...e,transition:u},{}))}}return i}function Ps(t,e,n){const s=[];return function(t,{defaultTransition:e={},...n}={},s,o){const a=e.duration||.3,l=new Map,u=new Map,c={},p=new Map;let f=0,m=0,g=0;for(let n=0;n<t.length;n++){const i=t[n];if("string"==typeof i){p.set(i,m);continue}if(!Array.isArray(i)){p.set(i.name,nt(m,i.at,f,p));continue}let[l,y,v={}]=i;void 0!==v.at&&(m=nt(m,v.at,f,p));let w=0;const b=(t,n,s,i=0,l=0)=>{const u=ut(t),{delay:c=0,times:p=_(u),type:f="keyframes",repeat:y,repeatType:v,repeatDelay:b=0,...x}=n;let{ease:T=e.ease||"easeOut",duration:S}=n;const V="function"==typeof c?c(i,l):c,A=u.length,M=d(f)?f:null==o?void 0:o[f];if(A<=2&&M){let t=100;if(2===A&&dt(u)){const e=u[1]-u[0];t=Math.abs(e)}const e={...x};void 0!==S&&(e.duration=r(S));const n=h(e,t,M);T=n.ease,S=n.duration}null!=S||(S=a);const P=m+V;1===p.length&&0===p[0]&&(p[1]=1);const k=p.length-u.length;if(k>0&&Z(p,k),1===u.length&&u.unshift(null),y){S=et(S,y);const t=[...u],e=[...p];T=Array.isArray(T)?[...T]:[T];const n=[...T];for(let s=0;s<y;s++){u.push(...t);for(let i=0;i<t.length;i++)p.push(e[i]+(s+1)),T.push(0===i?"linear":X(n,i-1))}rt(p,y)}const F=P+S;it(s,u,T,p,P,F),w=Math.max(V+S,w),g=Math.max(F,g)};if(J(l)){b(y,v,lt("default",at(l,u)))}else{const t=tt(l,y,s,c),e=t.length;for(let n=0;n<e;n++){y=y,v=v;const s=at(t[n],u);for(const t in y)b(y[t],ct(v,t),lt(t,s),n,e)}}f=m,m+=w}return u.forEach((t,s)=>{for(const r in t){const o=t[r];o.sort(ot);const a=[],u=[],c=[];for(let t=0;t<o.length;t++){const{at:e,value:n,easing:s}=o[t];a.push(n),u.push(i(0,g,e)),c.push(s||"easeOut")}0!==u[0]&&(u.unshift(0),a.unshift(a[0]),c.unshift("easeInOut")),1!==u[u.length-1]&&(u.push(1),a.push(null)),l.has(s)||l.set(s,{keyframes:{},transition:{}});const h=l.get(s);h.keyframes[r]=a,h.transition[r]={...e,duration:g,ease:c,times:u,...n}}}),l}(t,e,n,{spring:H}).forEach(({keyframes:t,transition:e},n)=>{s.push(...Ms(n,t,e))}),s}function ks(t){return function(e,n,s){let i=[];var r;r=e,i=Array.isArray(r)&&r.some(Array.isArray)?Ps(e,n,t):Ms(e,n,s,t);const o=new l(i);return t&&t.animations.push(o),o}}const Fs=ks();function Cs(t,e,n){t.style.setProperty("--"+e,n)}function Es(t,e,n){t.style[e]=n}const Os=s(()=>{try{document.createElement("div").animate({opacity:[1]})}catch(t){return!1}return!0}),Is=new WeakMap;function Rs(t){const e=Is.get(t)||new Map;return Is.set(t,e),Is.get(t)}class Bs extends class{constructor(t){this.animation=t}get duration(){var t,e,n;const s=(null===(e=null===(t=this.animation)||void 0===t?void 0:t.effect)||void 0===e?void 0:e.getComputedTiming().duration)||(null===(n=this.options)||void 0===n?void 0:n.duration)||300;return o(Number(s))}get time(){var t;return this.animation?o((null===(t=this.animation)||void 0===t?void 0:t.currentTime)||0):0}set time(t){this.animation&&(this.animation.currentTime=r(t))}get speed(){return this.animation?this.animation.playbackRate:1}set speed(t){this.animation&&(this.animation.playbackRate=t)}get state(){return this.animation?this.animation.playState:"finished"}get startTime(){return this.animation?this.animation.startTime:null}get finished(){return this.animation?this.animation.finished:Promise.resolve()}play(){this.animation&&this.animation.play()}pause(){this.animation&&this.animation.pause()}stop(){this.animation&&"idle"!==this.state&&"finished"!==this.state&&(this.animation.commitStyles&&this.animation.commitStyles(),this.cancel())}flatten(){var t;this.animation&&(null===(t=this.animation.effect)||void 0===t||t.updateTiming({easing:"linear"}))}attachTimeline(t){return this.animation&&p(this.animation,t),e}complete(){this.animation&&this.animation.finish()}cancel(){try{this.animation&&this.animation.cancel()}catch(t){}}}{constructor(t,e,s,i){const o=e.startsWith("--");n("string"!=typeof i.type);const a=Rs(t).get(e);a&&a.stop();if(Array.isArray(s)||(s=[s]),function(t,e,n){for(let s=0;s<e.length;s++)null===e[s]&&(e[s]=0===s?n():e[s-1]),"number"==typeof e[s]&&Pe[t]&&(e[s]=Pe[t].transform(e[s]));!Os()&&e.length<2&&e.unshift(n())}(e,s,()=>e.startsWith("--")?t.style.getPropertyValue(e):window.getComputedStyle(t)[e]),d(i.type)){const t=h(i,100,i.type);i.ease=y()?t.ease:"easeOut",i.duration=r(t.duration),i.type="keyframes"}else i.ease=i.ease||"easeOut";const l=()=>{this.setValue(t,e,un(s,i)),this.cancel(),this.resolveFinishedPromise()},u=()=>{this.setValue=o?Cs:Es,this.options=i,this.updateFinishedPromise(),this.removeAnimation=()=>{const n=Is.get(t);n&&n.delete(e)}};Kn()?(super(Nn(t,e,s,i)),u(),!1===i.autoplay&&this.animation.pause(),this.animation.onfinish=l,Rs(t).set(e,this)):(super(),u(),l())}then(t,e){return this.currentFinishedPromise.then(t,e)}updateFinishedPromise(){this.currentFinishedPromise=new Promise(t=>{this.resolveFinishedPromise=t})}play(){"finished"===this.state&&this.updateFinishedPromise(),super.play()}cancel(){this.removeAnimation(),super.cancel()}}const Ds=(t=>function(e,n,s){return new l(function(t,e,n,s){const i=S(t,s),o=i.length,a=[];for(let t=0;t<o;t++){const s=i[t],l={...n};"function"==typeof l.delay&&(l.delay=l.delay(t,o));for(const t in e){const n=e[t],i={...u(l,t)};i.duration=i.duration?r(i.duration):i.duration,i.delay=r(i.delay||0),a.push(new Bs(s,t,n,i))}}return a}(e,n,s,t))})();function Ls(t,e){let n;const s=()=>{const{currentTime:s}=e,i=(null===s?0:s.value)/100;n!==i&&t(i),n=i};return bt.update(s,!0),()=>xt(s)}const Ws=new WeakMap;let Ns;function Ks({target:t,contentRect:e,borderBoxSize:n}){var s;null===(s=Ws.get(t))||void 0===s||s.forEach(s=>{s({target:t,contentSize:e,get size(){return function(t,e){if(e){const{inlineSize:t,blockSize:n}=e[0];return{width:t,height:n}}return t instanceof SVGElement&&"getBBox"in t?t.getBBox():{width:t.offsetWidth,height:t.offsetHeight}}(t,n)}})})}function js(t){t.forEach(Ks)}function zs(t,e){Ns||"undefined"!=typeof ResizeObserver&&(Ns=new ResizeObserver(js));const n=S(t);return n.forEach(t=>{let n=Ws.get(t);n||(n=new Set,Ws.set(t,n)),n.add(e),null==Ns||Ns.observe(t)}),()=>{n.forEach(t=>{const n=Ws.get(t);null==n||n.delete(e),(null==n?void 0:n.size)||null==Ns||Ns.unobserve(t)})}}const $s=new Set;let Us;function Hs(t){return $s.add(t),Us||(Us=()=>{const t={width:window.innerWidth,height:window.innerHeight},e={target:window,size:t,contentSize:t};$s.forEach(t=>t(e))},window.addEventListener("resize",Us)),()=>{$s.delete(t),!$s.size&&Us&&(Us=void 0)}}const Ys={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function qs(t,e,n,s){const r=n[e],{length:o,position:a}=Ys[e],l=r.current,u=n.time;r.current=t["scroll"+a],r.scrollLength=t["scroll"+o]-t["client"+o],r.offset.length=0,r.offset[0]=0,r.offset[1]=r.scrollLength,r.progress=i(0,r.scrollLength,r.current);const c=s-u;r.velocity=c>50?0:A(r.current-l,c)}const Xs={start:0,center:.5,end:1};function Gs(t,e,n=0){let s=0;if(t in Xs&&(t=Xs[t]),"string"==typeof t){const e=parseFloat(t);t.endsWith("px")?s=e:t.endsWith("%")?t=e/100:t.endsWith("vw")?s=e/100*document.documentElement.clientWidth:t.endsWith("vh")?s=e/100*document.documentElement.clientHeight:t=e}return"number"==typeof t&&(s=e*t),n+s}const Zs=[0,0];function _s(t,e,n,s){let i=Array.isArray(t)?t:Zs,r=0,o=0;return"number"==typeof t?i=[t,t]:"string"==typeof t&&(i=(t=t.trim()).includes(" ")?t.split(" "):[t,Xs[t]?t:"0"]),r=Gs(i[0],n,s),o=Gs(i[1],e),r-o}const Js={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},Qs={x:0,y:0};function ti(t,e,n){const{offset:s=Js.All}=n,{target:i=t,axis:r="y"}=n,o="y"===r?"height":"width",a=i!==t?function(t,e){const n={x:0,y:0};let s=t;for(;s&&s!==e;)if(s instanceof HTMLElement)n.x+=s.offsetLeft,n.y+=s.offsetTop,s=s.offsetParent;else if("svg"===s.tagName){const t=s.getBoundingClientRect();s=s.parentElement;const e=s.getBoundingClientRect();n.x+=t.left-e.left,n.y+=t.top-e.top}else{if(!(s instanceof SVGGraphicsElement))break;{const{x:t,y:e}=s.getBBox();n.x+=t,n.y+=e;let i=null,r=s.parentNode;for(;!i;)"svg"===r.tagName&&(i=r),r=s.parentNode;s=i}}return n}(i,t):Qs,l=i===t?{width:t.scrollWidth,height:t.scrollHeight}:function(t){return"getBBox"in t&&"svg"!==t.tagName?t.getBBox():{width:t.clientWidth,height:t.clientHeight}}(i),u={width:t.clientWidth,height:t.clientHeight};e[r].offset.length=0;let c=!e[r].interpolate;const h=s.length;for(let t=0;t<h;t++){const n=_s(s[t],u[o],l[o],a[r]);c||n===e[r].interpolatorOffsets[t]||(c=!0),e[r].offset[t]=n}c&&(e[r].interpolate=On(e[r].offset,_(s),{clamp:!1}),e[r].interpolatorOffsets=[...e[r].offset]),e[r].progress=V(0,1,e[r].interpolate(e[r].current))}function ei(t,e,n,s={}){return{measure:()=>function(t,e=t,n){if(n.x.targetOffset=0,n.y.targetOffset=0,e!==t){let s=e;for(;s&&s!==t;)n.x.targetOffset+=s.offsetLeft,n.y.targetOffset+=s.offsetTop,s=s.offsetParent}n.x.targetLength=e===t?e.scrollWidth:e.clientWidth,n.y.targetLength=e===t?e.scrollHeight:e.clientHeight,n.x.containerLength=t.clientWidth,n.y.containerLength=t.clientHeight}(t,s.target,n),update:e=>{!function(t,e,n){qs(t,"x",e,n),qs(t,"y",e,n),e.time=n}(t,n,e),(s.offset||s.target)&&ti(t,n,s)},notify:()=>e(n)}}const ni=new WeakMap,si=new WeakMap,ii=new WeakMap,ri=t=>t===document.documentElement?window:t;function oi(t,{container:e=document.documentElement,...n}={}){let s=ii.get(e);s||(s=new Set,ii.set(e,s));const i=ei(e,t,{time:0,x:{current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0},y:{current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}},n);if(s.add(i),!ni.has(e)){const t=()=>{for(const t of s)t.measure()},n=()=>{for(const t of s)t.update(Tt.timestamp)},i=()=>{for(const t of s)t.notify()},a=()=>{bt.read(t,!1,!0),bt.read(n,!1,!0),bt.update(i,!1,!0)};ni.set(e,a);const l=ri(e);window.addEventListener("resize",a,{passive:!0}),e!==document.documentElement&&si.set(e,(o=a,"function"==typeof(r=e)?Hs(r):zs(r,o))),l.addEventListener("scroll",a,{passive:!0})}var r,o;const a=ni.get(e);return bt.read(a,!1,!0),()=>{var t;xt(a);const n=ii.get(e);if(!n)return;if(n.delete(i),n.size)return;const s=ni.get(e);ni.delete(e),s&&(ri(e).removeEventListener("scroll",s),null===(t=si.get(e))||void 0===t||t(),window.removeEventListener("resize",s))}}const ai=new Map;function li({source:t,container:e=document.documentElement,axis:n="y"}={}){t&&(e=t),ai.has(e)||ai.set(e,{});const s=ai.get(e);return s[n]||(s[n]=a()?new ScrollTimeline({source:e,axis:n}):function({source:t,container:e,axis:n="y"}){t&&(e=t);const s={value:0},i=oi(t=>{s.value=100*t[n].progress},{container:e,axis:n});return{currentTime:s,cancel:i}}({source:e,axis:n})),s[n]}function ui(t){return t&&(t.target||t.offset)}const ci={some:0,all:1};const hi=(t,e)=>Math.abs(t-e);const di=bt,pi=wt.reduce((t,e)=>(t[e]=t=>xt(t),t),{});t.MotionValue=kt,t.animate=Fs,t.animateMini=Ds,t.anticipate=Ht,t.backIn=$t,t.backInOut=Ut,t.backOut=zt,t.cancelFrame=xt,t.cancelSync=pi,t.circIn=Yt,t.circInOut=Xt,t.circOut=qt,t.clamp=V,t.createScopedAnimate=ks,t.cubicBezier=Nt,t.delay=function(t,e){return function(t,e){const n=Mt.now(),s=({timestamp:i})=>{const r=i-n;r>=e&&(xt(s),t(r-e))};return bt.read(s,!0),()=>xt(s)}(t,r(e))},t.distance=hi,t.distance2D=function(t,e){const n=hi(t.x,e.x),s=hi(t.y,e.y);return Math.sqrt(n**2+s**2)},t.easeIn=Pn,t.easeInOut=Fn,t.easeOut=kn,t.frame=bt,t.frameData=Tt,t.frameSteps=St,t.inView=function(t,e,{root:n,margin:s,amount:i="some"}={}){const r=S(t),o=new WeakMap,a=new IntersectionObserver(t=>{t.forEach(t=>{const n=o.get(t.target);if(t.isIntersecting!==Boolean(n))if(t.isIntersecting){const n=e(t);"function"==typeof n?o.set(t.target,n):a.unobserve(t.target)}else"function"==typeof n&&(n(t),o.delete(t.target))})},{root:n,rootMargin:s,threshold:"number"==typeof i?i:ci[i]});return r.forEach(t=>a.observe(t)),()=>a.disconnect()},t.inertia=Mn,t.interpolate=On,t.invariant=n,t.isDragActive=function(){return T},t.keyframes=In,t.mirrorEasing=Kt,t.mix=An,t.motionValue=Ft,t.noop=e,t.pipe=vn,t.progress=i,t.reverseEasing=jt,t.scroll=function(t,{axis:n="y",...s}={}){const i={axis:n,...s};return"function"==typeof t?function(t,e){return function(t){return 2===t.length}(t)||ui(e)?oi(n=>{t(n[e.axis].progress,n)},e):Ls(t,li(e))}(t,i):function(t,n){if(t.flatten(),ui(n))return t.pause(),oi(e=>{t.time=t.duration*e[n.axis].progress},n);{const s=li(n);return t.attachTimeline?t.attachTimeline(s,t=>(t.pause(),Ls(e=>{t.time=t.duration*e},s))):e}}(t,i)},t.scrollInfo=oi,t.spring=H,t.stagger=function(t=.1,{startDelay:e=0,from:n=0,ease:s}={}){return(i,r)=>{const o="number"==typeof n?n:function(t,e){if("first"===t)return 0;{const n=e-1;return"last"===t?n:n/2}}(n,r),a=Math.abs(o-i);let l=t*a;if(s){const e=r*t;l=En(s)(l/e)*e}return e+l}},t.steps=function(t,e="end"){return n=>{const s=(n="end"===e?Math.min(n,.999):Math.max(n,.001))*t,i="end"===e?Math.floor(s):Math.ceil(s);return V(0,1,i/t)}},t.sync=di,t.time=Mt,t.transform=function(...t){const e=!Array.isArray(t[0]),n=e?0:-1,s=t[0+n],i=t[1+n],r=t[2+n],o=t[3+n],a=On(i,r,{mixer:(l=r[0],(t=>t&&"object"==typeof t&&t.mix)(l)?l.mix:void 0),...o});var l;return e?a(s):a},t.wrap=Y}));


const PETS=[{"t": "dog", "img": "dog0", "n": "골든 리트리버"}, {"t": "dog", "img": "dog1", "n": "푸들"}, {"t": "dog", "img": "dog2", "n": "시바"}, {"t": "dog", "img": "dog3", "n": "웰시코기"}, {"t": "dog", "img": "dog4", "n": "닥스훈트"}, {"t": "dog", "img": "dog5", "n": "프렌치 불독"}, {"t": "dog", "img": "dog6", "n": "달마시안"}, {"t": "dog", "img": "dog7", "n": "비글"}, {"t": "dog", "img": "dog8", "n": "슈나우저"}, {"t": "dog", "img": "dog9", "n": "포메라니안"}, {"t": "dog", "img": "dog10", "n": "시추"}, {"t": "dog", "img": "dog11", "n": "말티즈"}, {"t": "cat", "img": "cat0", "n": "페르시안"}, {"t": "cat", "img": "cat1", "n": "아메리칸 숏헤어"}, {"t": "cat", "img": "cat2", "n": "삼색이"}, {"t": "cat", "img": "cat3", "n": "러시안 블루"}, {"t": "cat", "img": "cat4", "n": "샴"}, {"t": "cat", "img": "cat5", "n": "치즈 태비"}, {"t": "cat", "img": "cat6", "n": "터키시 앙고라"}, {"t": "cat", "img": "cat7", "n": "턱시도"}, {"t": "cat", "img": "cat8", "n": "스코티시 폴드"}, {"t": "cat", "img": "cat9", "n": "랙돌"}, {"t": "cat", "img": "cat10", "n": "스핑크스"}, {"t": "cat", "img": "cat11", "n": "벵갈"}, {"t": "etc", "img": "etc0", "n": "비어디드 드래곤"}, {"t": "etc", "img": "etc1", "n": "레오파드 게코"}, {"t": "etc", "img": "etc2", "n": "카멜레온"}, {"t": "etc", "img": "etc3", "n": "볼 파이톤"}, {"t": "etc", "img": "etc4", "n": "거북이"}, {"t": "etc", "img": "etc5", "n": "우파루파"}, {"t": "etc", "img": "etc6", "n": "골든 햄스터"}, {"t": "etc", "img": "etc7", "n": "드워프 햄스터"}, {"t": "etc", "img": "etc8", "n": "저빌"}, {"t": "etc", "img": "etc10", "n": "고슴도치"}, {"t": "etc", "img": "etc11", "n": "롭이어 토끼"}, {"t": "etc", "img": "etc12", "n": "개구리"}, {"t": "etc", "img": "etc13", "n": "페럿"}, {"t": "etc", "img": "etc14", "n": "왕관앵무"}, {"t": "etc", "img": "etc15", "n": "사랑앵무"}, {"t": "etc", "img": "etc16", "n": "모란앵무"}, {"t": "etc", "img": "etc17", "n": "잉꼬"}, {"t": "etc", "img": "etc18", "n": "코카투"}, {"t": "etc", "img": "etc19", "n": "로리킷"}, {"t": "etc", "img": "etc20", "n": "마카우"}, {"t": "etc", "img": "etc21", "n": "금화조"}];
const _render=render;
const TONES=[['base','원래 색',''],['light','밝게','brightness(1.12) saturate(.8)'],['warm','따뜻하게','sepia(.35) saturate(1.3)'],['cream','크림','saturate(.35) brightness(1.1)'],['dark','진하게','brightness(.82) saturate(1.15)'],['grey','잿빛','grayscale(.85)']];
const PACC={ribbon:`<g transform="translate(70 4)"><path d="M0 8 L-12 0 L-12 16Z M0 8 L12 0 L12 16Z" fill="#F2A7A0" stroke="#4A423C" stroke-width="1.6" stroke-linejoin="round"/><circle cx="0" cy="8" r="3.4" fill="#F2A7A0" stroke="#4A423C" stroke-width="1.6"/></g>`,
 crown:`<g transform="translate(62 0)"><path d="M0 16 L2 2 L8 10 L13 0 L18 10 L24 2 L26 16Z" fill="#F6D27A" stroke="#4A423C" stroke-width="1.6" stroke-linejoin="round"/></g>`,
 flower:`<g transform="translate(76 6)"><g fill="#F7C6D9" stroke="#4A423C" stroke-width="1.2"><circle cx="0" cy="-5" r="4.5"/><circle cx="5" cy="0" r="4.5"/><circle cx="0" cy="5" r="4.5"/><circle cx="-5" cy="0" r="4.5"/></g><circle r="3" fill="#F6D27A"/></g>`,
 ball:`<g transform="translate(14 84)"><circle r="9" fill="#9BB073" stroke="#4A423C" stroke-width="1.6"/><path d="M-9 0 Q0 -6 9 0" stroke="#fff" stroke-width="2" fill="none"/></g>`,
 bone:`<g transform="translate(12 88)"><path d="M-8 0 h16" stroke="#4A423C" stroke-width="7" stroke-linecap="round"/><path d="M-8 0 h16" stroke="#FFF6E6" stroke-width="4" stroke-linecap="round"/></g>`,
 heart:`<g transform="translate(86 14)"><path d="M0 6 C-8 0 -4 -6 0 -2 C4 -6 8 0 0 6Z" fill="#E98C8C" stroke="#4A423C" stroke-width="1.4"/></g>`};
const PACC_N=[['ribbon','리본'],['crown','왕관'],['flower','꽃'],['heart','하트'],['ball','공'],['bone','뼈다귀']];
render=function(o,id){ if(o&&o.sp) return petSVG(o,id); if(o&&o.img){ const f=(TONES.find(t=>t[0]===o.tone)||TONES[0])[2]; const ac=Object.keys(o.acc||{}).filter(k=>o.acc[k]).map(k=>PACC[k]).join('');
  return `<span style="position:relative;display:block;width:100%;height:100%"><img src="/img/pet/${o.img}.png" alt="" style="width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:${f||'none'}">${ac?`<svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${ac}</svg>`:''}</span>`; } return _render(o,id); };
/* ===== 벡터 동물 (파츠 커스텀) ===== */
const PL_='#4A3B32';
const PSW=`stroke="${PL_}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
function fluff(cx,cy,rx,ry,n,a){ let d=''; for(let i=0;i<=n;i++){ const t=i/n*Math.PI*2; const x=cx+rx*Math.cos(t), y=cy+ry*Math.sin(t);
  if(!i) d+=`M${x.toFixed(1)},${y.toFixed(1)}`; else { const tm=(i-.5)/n*Math.PI*2; d+=` Q${(cx+rx*(1+a)*Math.cos(tm)).toFixed(1)},${(cy+ry*(1+a)*Math.sin(tm)).toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`; } } return d+'Z'; }
const VP=o=>Object.assign({sp:'dog',ear:'drop',tail:'up',fluffy:false,base:'#F2D3A8',patch:'#D99A5B',belly:'#FFF8EE',pat:'none',acc:{},snout:'long',crest:false},o);
function petSide(o,id){ o=VP(o); id=id||Math.random().toString(36).slice(2,7); const A=o.acc||{};
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><clipPath id="bd${id}"><path id="bp${id}" d="BODY"/></clipPath><clipPath id="hd${id}"><circle cx="74" cy="40" r="20"/></clipPath></defs>`;
  s+=`<ellipse cx="60" cy="111" rx="40" ry="4" fill="#E8C9B8" opacity=".55"/>`;
  if(o.sp==='dog'||o.sp==='cat'){
    const body=o.fluffy?`M58 50 C38 54 22 76 28 100 Q30 108 44 108 L84 108 Q89 104 85 98 L82 70 Q80 56 70 50 Z`:`M60 52 C42 58 28 78 31 100 Q33 108 45 108 L84 108 Q88 104 84 98 L80 70 Q78 58 70 52 Z`;
    s=s.replace('BODY',body);
    // tail
    const T={up:`M34 96 C18 92 12 72 22 62 C28 56 34 60 30 66`,curl:`M34 92 C20 92 16 76 26 72 C36 68 38 80 30 82`,short:`M32 96 C24 94 22 88 26 84`,plume:''}[o.tail]||'';
    if(o.tail==='plume') s+=`<path d="${fluff(24,78,10,18,9,.28)}" fill="${o.base}" ${PSW} transform="rotate(-20 24 78)"/>`;
    else if(T) s+=`<path d="${T}" fill="none" stroke="${PL_}" stroke-width="${o.sp==='cat'?9:10}" stroke-linecap="round"/><path d="${T}" fill="none" stroke="${o.pat==='tuxedo'||o.pat==='siamese'?o.patch:o.base}" stroke-width="${o.sp==='cat'?5:6}" stroke-linecap="round"/>`;
    // body
    s+=`<path d="${body}" fill="${o.pat==='tuxedo'?o.patch:o.base}" ${PSW}/>`;
    s+=`<g clip-path="url(#bd${id})">`;
    s+=`<ellipse cx="80" cy="82" rx="12" ry="30" fill="${o.belly}"/>`;
    if(o.pat==='spots') s+=`<g fill="${o.patch}"><circle cx="44" cy="74" r="3.6"/><circle cx="56" cy="64" r="3"/><circle cx="38" cy="90" r="3.4"/><circle cx="58" cy="86" r="3.2"/><circle cx="48" cy="100" r="2.6"/></g>`;
    if(o.pat==='stripes') s+=`<g stroke="${o.patch}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M46 60 q-6 8 -2 14"/><path d="M38 70 q-6 8 -2 14"/><path d="M34 84 q-4 6 -1 12"/><path d="M56 56 q-4 6 -1 12"/></g>`;
    if(o.pat==='saddle') s+=`<path d="M58 52 C42 56 30 72 32 90 L60 80 Q66 64 66 52Z" fill="${o.patch}"/>`;
    if(o.pat==='calico') s+=`<path d="M40 64 q10 -6 16 4 q-6 10 -16 6z" fill="${o.patch}"/><path d="M36 92 q8 -6 14 2 q-6 8 -14 4z" fill="#5A4A42"/>`;
    s+=`</g>`;
    // legs
    s+=`<ellipse cx="44" cy="99" rx="17" ry="11" fill="${o.pat==='tuxedo'?o.patch:o.base}" ${PSW}/>`;
    s+=`<path d="M70 74 L70 108 L82 108 L82 72" fill="${o.belly}" ${PSW}/><path d="M36 108 h12 M72 108 h10" stroke="${PL_}" stroke-width="2.2"/>`;
    if(o.pat==='siamese'||o.pat==='socks') s+=`<path d="M70.6 96 L70.6 107 L81.4 107 L81.4 96Z" fill="${o.patch}"/><ellipse cx="38" cy="104" rx="8" ry="4" fill="${o.patch}"/>`;
    // back ear
    const earC=o.pat==='mask'||o.pat==='siamese'||o.pat==='tuxedo'?o.patch:(o.pat==='saddle'||o.pat==='patch'?o.patch:o.base);
    if(o.ear==='prick') s+=`<path d="M60 30 L58 10 L72 22Z" fill="${earC}" ${PSW}/>`;
    // head
    const fl=o.fluffy?fluff(72,42,21,19,14,.12):`M54 40 A20 19 0 1 0 94 40 A20 19 0 1 0 54 40Z`;
    s+=`<path d="${fl}" fill="${o.pat==='tuxedo'?o.patch:o.base}" ${PSW}/>`;
    s+=`<g clip-path="url(#hd${id})">`;
    if(o.pat==='mask'||o.pat==='siamese') s+=`<ellipse cx="88" cy="40" rx="14" ry="12" fill="${o.patch}" opacity=".85"/>`;
    if(o.pat==='patch') s+=`<ellipse cx="70" cy="32" rx="12" ry="10" fill="${o.patch}"/>`;
    if(o.pat==='tuxedo') s+=`<path d="M80 30 Q96 36 96 60 L70 60 Q78 46 80 30Z" fill="${o.belly}"/>`;
    s+=`</g>`;
    // snout
    if(o.sp==='dog'){ const sn=o.snout==='short'?`M86 36 Q98 32 98 40 Q96 48 86 48`:`M84 32 Q104 24 106 32 Q106 40 88 46`;
      s+=`<path d="${sn}" fill="${o.pat==='mask'?o.patch:o.belly}" ${PSW}/><ellipse cx="${o.snout==='short'?97:104}" cy="${o.snout==='short'?36:30}" rx="3" ry="2.4" fill="${PL_}"/>`;
      s+=`<path d="M${o.snout==='short'?90:94} ${o.snout==='short'?45:41} q4 2 6 -2" fill="none" stroke="${PL_}" stroke-width="1.8" stroke-linecap="round"/>`; }
    else { s+=`<path d="M90 36 l3 2 l-3 2" fill="#E89A9A" stroke="${PL_}" stroke-width="1.2" stroke-linejoin="round"/><path d="M88 42 q2 2 4 0 q2 2 4 0" fill="none" stroke="${PL_}" stroke-width="1.6" stroke-linecap="round"/>`;
      s+=`<path d="M92 40 l14 -4 M92 43 l14 1" stroke="${PL_}" stroke-width="1.1" stroke-linecap="round"/>`; }
    // eye + blush
    s+=`<path d="M76 34 q4 -3 8 0" fill="none" stroke="${PL_}" stroke-width="2" stroke-linecap="round"/><ellipse cx="80" cy="42" rx="4" ry="2.4" fill="#F2A7A0" opacity=".6"/>`;
    // front ear
    if(o.ear==='prick') s+=`<path d="M64 28 L66 6 L80 22Z" fill="${earC}" ${PSW}/><path d="M67 23 L68 12 L75 21Z" fill="#F2B8B0" opacity=".85"/>`;
    if(o.ear==='drop') s+=`<path d="M62 26 Q48 26 46 44 Q46 58 56 58 Q64 56 64 44Z" fill="${earC}" ${PSW}/>`;
    if(o.ear==='fluffy') s+=`<path d="${fluff(54,44,9,16,10,.18)}" fill="${earC}" ${PSW}/>`;
    if(o.ear==='fold') s+=`<path d="M60 26 Q66 16 76 22 Q72 28 64 32Z" fill="${earC}" ${PSW}/>`;
    if(o.ear==='bat') s+=`<path d="M62 30 L56 4 L80 20Z" fill="${earC}" ${PSW}/><path d="M64 24 L60 10 L74 20Z" fill="#F2B8B0" opacity=".85"/>`;
  } else if(o.sp==='rabbit'){
    s=s.replace('BODY','');
    s+=`<path d="${o.fluffy?fluff(56,84,30,24,16,.1):'M26 84 A30 24 0 1 0 86 84 A30 24 0 1 0 26 84Z'}" fill="${o.base}" ${PSW}/><ellipse cx="70" cy="92" rx="12" ry="16" fill="${o.belly}"/>`;
    s+=`<circle cx="26" cy="86" r="7" fill="${o.belly}" ${PSW}/><path d="M64 106 h14" stroke="${PL_}" stroke-width="2.2"/>`;
    if(o.ear!=='drop') s+=`<path d="M62 36 Q56 4 64 4 Q72 6 70 36Z" fill="${o.base}" ${PSW}/><path d="M74 36 Q76 2 84 6 Q90 12 80 38Z" fill="${o.base}" ${PSW}/><path d="M77 32 Q80 10 84 10 Q86 16 80 34Z" fill="#F2B8B0" opacity=".8"/>`;
    s+=`<ellipse cx="74" cy="48" rx="19" ry="17" fill="${o.base}" ${PSW}/>`;
    if(o.pat!=='none') s+=`<ellipse cx="66" cy="44" rx="9" ry="8" fill="${o.patch}"/>`;
    if(o.ear==='drop') s+=`<path d="M60 38 Q44 44 46 72 Q54 76 60 66 Q64 50 66 40Z" fill="${o.pat!=='none'?o.patch:o.base}" ${PSW}/>`;
    s+=`<path d="M78 44 q4 -3 8 0" fill="none" stroke="${PL_}" stroke-width="2" stroke-linecap="round"/><path d="M90 50 l3 1 l-2 2z" fill="#E89A9A"/><path d="M88 55 q2 2 4 0" fill="none" stroke="${PL_}" stroke-width="1.6"/><ellipse cx="80" cy="54" rx="4" ry="2.4" fill="#F2A7A0" opacity=".6"/>`;
  } else if(o.sp==='hamster'){
    s=s.replace('BODY','');
    s+=`<path d="${fluff(60,76,34,30,18,.06)}" fill="${o.base}" ${PSW}/><ellipse cx="60" cy="86" rx="22" ry="20" fill="${o.belly}"/>`;
    if(o.pat!=='none') s+=`<path d="M30 70 Q40 46 60 46 Q50 60 52 78Z" fill="${o.patch}"/>`;
    s+=`<circle cx="40" cy="50" r="7" fill="${o.base}" ${PSW}/><circle cx="80" cy="50" r="7" fill="${o.base}" ${PSW}/><circle cx="40" cy="50" r="3.4" fill="#F2B8B0"/><circle cx="80" cy="50" r="3.4" fill="#F2B8B0"/>`;
    s+=`<path d="M48 64 q4 -3 8 0 M64 64 q4 -3 8 0" fill="none" stroke="${PL_}" stroke-width="2" stroke-linecap="round"/><path d="M58 70 l2 2 l2 -2z" fill="#E89A9A"/><ellipse cx="46" cy="72" rx="4" ry="2.4" fill="#F2A7A0" opacity=".6"/><ellipse cx="74" cy="72" rx="4" ry="2.4" fill="#F2A7A0" opacity=".6"/>`;
    s+=`<ellipse cx="60" cy="88" rx="5" ry="8" fill="#6B5B52"/><path d="M52 86 q4 -4 6 0 M68 86 q-4 -4 -6 0" fill="none" stroke="${PL_}" stroke-width="2" stroke-linecap="round"/><path d="M44 106 h8 M68 106 h8" stroke="${PL_}" stroke-width="2.2"/>`;
  } else if(o.sp==='bird'){
    s=s.replace('BODY','');
    s+=`<path d="M14 100 L106 94" stroke="#A8805C" stroke-width="7" stroke-linecap="round"/><path d="M14 100 L106 94" stroke="${PL_}" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>`;
    s+=`<path d="M38 86 L18 112 L46 92Z" fill="${o.patch}" ${PSW}/>`;
    s+=`<path d="M40 88 C34 60 48 30 72 32 C90 34 92 56 84 74 C78 90 58 96 40 88Z" fill="${o.base}" ${PSW}/>`;
    s+=`<path d="M62 84 C70 80 80 68 82 58 C84 72 76 88 62 90Z" fill="${o.belly}"/>`;
    s+=`<path d="M44 58 C54 54 64 64 62 82 C54 86 44 80 40 70Z" fill="${o.patch}" ${PSW}/>`;
    if(o.pat==='stripes') s+=`<g stroke="${PL_}" stroke-width="1.4" fill="none" opacity=".7"><path d="M60 38 q4 2 8 0"/><path d="M56 44 q4 2 8 0"/><path d="M48 66 q4 2 8 0"/><path d="M46 72 q4 2 8 0"/></g>`;
    if(o.crest) s+=`<path d="M64 34 Q56 14 66 10 Q66 22 70 32 Q72 16 80 14 Q76 26 72 34" fill="${o.patch}" ${PSW}/>`;
    s+=`<path d="M86 42 L100 46 L86 52Z" fill="#F2B866" ${PSW}/><path d="M74 42 q4 -3 8 0" fill="none" stroke="${PL_}" stroke-width="2" stroke-linecap="round"/><circle cx="76" cy="50" r="5" fill="${o.pat==='cheek'?'#F28A5B':'#F2A7A0'}" opacity="${o.pat==='cheek'?.9:.55}"/>`;
    s+=`<path d="M58 92 l-2 6 M66 92 l0 6" stroke="#E8A07A" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  // accessories at neck/head
  const nx=o.sp==='hamster'?60:o.sp==='bird'?72:74, ny=o.sp==='hamster'?78:o.sp==='bird'?62:o.sp==='rabbit'?64:58, hy=o.sp==='hamster'?40:o.sp==='bird'?26:o.sp==='rabbit'?30:16;
  if(A.collar) s+=`<path d="M${nx-12} ${ny-2} Q${nx} ${ny+6} ${nx+12} ${ny-2}" fill="none" stroke="#E98C8C" stroke-width="5" stroke-linecap="round"/><circle cx="${nx}" cy="${ny+5}" r="3.6" fill="#F6D27A" stroke="${PL_}" stroke-width="1.4"/>`;
  if(A.scarf) s+=`<path d="M${nx-14} ${ny-4} Q${nx} ${ny+6} ${nx+14} ${ny-4} L${nx+14} ${ny+3} Q${nx} ${ny+13} ${nx-14} ${ny+3}Z" fill="#9BC2A0" ${PSW}/><path d="M${nx+6} ${ny+6} L${nx+12} ${ny+20} L${nx+18} ${ny+6}Z" fill="#9BC2A0" ${PSW}/>`;
  if(A.ribbon) s+=`<g transform="translate(${o.sp==='bird'?66:66} ${hy+4})"><path d="M0 0 L-10 -7 L-10 7Z M0 0 L10 -7 L10 7Z" fill="#F2A7A0" ${PSW}/><circle r="3" fill="#F2A7A0" ${PSW}/></g>`;
  if(A.flower) s+=`<g transform="translate(${nx-14} ${hy+10})"><g fill="#F7D36B" stroke="${PL_}" stroke-width="1.2"><circle cy="-4" r="3.6"/><circle cx="4" r="3.6"/><circle cy="4" r="3.6"/><circle cx="-4" r="3.6"/></g><circle r="2.4" fill="#fff"/></g>`;
  if(A.hat) s+=`<g transform="translate(${o.sp==='hamster'?60:70} ${hy})"><path d="M-10 6 L0 -16 L10 6Z" fill="#AFC6E6" ${PSW}/><circle cy="-17" r="3" fill="#F6D27A" ${PSW}/></g>`;
  if(A.ball) s+=`<g transform="translate(100 102)"><circle r="7" fill="#9BB073" ${PSW}/><path d="M-7 0 Q0 -5 7 0" stroke="#fff" stroke-width="1.6" fill="none"/></g>`;
  return s+'</svg>'; }
function petFront(o,id){ const A=o.acc||{}; const B=o.pat==='tuxedo'?o.patch:o.base;
  const earC=['mask','siamese','tuxedo','saddle','patch'].includes(o.pat)?o.patch:o.base;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><clipPath id="fb${id}"><path d="M36 106 Q30 70 46 58 L74 58 Q90 70 84 106Z"/></clipPath><clipPath id="fh${id}"><circle cx="60" cy="42" r="23"/></clipPath></defs><ellipse cx="60" cy="111" rx="34" ry="4" fill="#E8C9B8" opacity=".55"/>`;
  if(o.tail==='plume') s+=`<path d="${fluff(88,94,8,14,8,.25)}" fill="${B}" ${PSW} transform="rotate(30 88 94)"/>`; else if(o.tail!=='short') s+=`<path d="M82 104 Q100 102 98 84" fill="none" stroke="${PL_}" stroke-width="8" stroke-linecap="round"/><path d="M82 104 Q100 102 98 84" fill="none" stroke="${B}" stroke-width="4.4" stroke-linecap="round"/>`;
  const body=o.fluffy?fluff(60,86,26,22,14,.1):`M36 106 Q30 70 46 58 L74 58 Q90 70 84 106Z`;
  s+=`<path d="${body}" fill="${B}" ${PSW}/><g clip-path="url(#fb${id})"><ellipse cx="60" cy="84" rx="13" ry="26" fill="${o.belly}"/>${o.pat==='spots'?`<g fill="${o.patch}"><circle cx="42" cy="80" r="3"/><circle cx="78" cy="88" r="3.4"/><circle cx="44" cy="98" r="2.6"/></g>`:''}${o.pat==='stripes'?`<g stroke="${o.patch}" stroke-width="3.4" stroke-linecap="round"><path d="M36 76 h8 M36 86 h7 M84 76 h-8 M84 86 h-7"/></g>`:''}</g>`;
  s+=`<path d="M50 84 V106 M70 84 V106" stroke="${PL_}" stroke-width="2"/><ellipse cx="50" cy="106" rx="7" ry="4" fill="${o.pat==='socks'||o.pat==='siamese'?o.patch:o.belly}" ${PSW}/><ellipse cx="70" cy="106" rx="7" ry="4" fill="${o.pat==='socks'||o.pat==='siamese'?o.patch:o.belly}" ${PSW}/>`;
  const ears={prick:(x,d)=>`<path d="M${x} 28 L${x+d*6} 6 L${x+d*18} 22Z" fill="${earC}" ${PSW}/><path d="M${x+d*3} 24 L${x+d*6} 12 L${x+d*13} 21Z" fill="#F2B8B0" opacity=".85"/>`,
    bat:(x,d)=>`<path d="M${x} 30 L${x+d*2} 2 L${x+d*20} 22Z" fill="${earC}" ${PSW}/><path d="M${x+d*3} 25 L${x+d*4} 10 L${x+d*14} 21Z" fill="#F2B8B0" opacity=".85"/>`,
    fold:(x,d)=>`<path d="M${x} 26 Q${x+d*4} 16 ${x+d*16} 22 Q${x+d*10} 28 ${x+d*4} 32Z" fill="${earC}" ${PSW}/>`,
    drop:(x,d)=>`<path d="M${x+d*6} 26 Q${x-d*8} 30 ${x-d*6} 52 Q${x} 60 ${x+d*6} 50Z" fill="${earC}" ${PSW}/>`,
    fluffy:(x,d)=>`<path d="${fluff(x,44,8,15,10,.18)}" fill="${earC}" ${PSW}/>`};
  const E=ears[o.ear]||ears.prick; const back=['prick','bat','fold'].includes(o.ear);
  if(back) s+=E(42,1)+E(78,-1);
  s+=`<path d="${o.fluffy?fluff(60,42,24,21,16,.1):'M37 42 A23 21 0 1 0 83 42 A23 21 0 1 0 37 42Z'}" fill="${B}" ${PSW}/><g clip-path="url(#fh${id})">`;
  if(o.pat==='mask'||o.pat==='siamese') s+=`<ellipse cx="60" cy="50" rx="14" ry="12" fill="${o.patch}" opacity=".85"/>`;
  if(o.pat==='patch') s+=`<ellipse cx="50" cy="38" rx="10" ry="9" fill="${o.patch}"/>`;
  if(o.pat==='tuxedo') s+=`<path d="M52 30 Q60 26 68 30 L74 66 L46 66Z" fill="${o.belly}"/>`;
  if(o.pat==='stripes') s+=`<path d="M54 22 v6 M60 21 v7 M66 22 v6" stroke="${o.patch}" stroke-width="3" stroke-linecap="round"/>`;
  s+=`</g>`;
  if(!back) s+=E(38,1)+E(82,-1);
  if(o.sp==='dog') s+=`<ellipse cx="60" cy="50" rx="${o.snout==='short'?11:9}" ry="8" fill="${o.pat==='mask'?o.patch:o.belly}" ${PSW}/>`;
  s+=`<path d="M48 40 q4 -3 8 0 M64 40 q4 -3 8 0" fill="none" stroke="${PL_}" stroke-width="2" stroke-linecap="round"/><ellipse cx="60" cy="47" rx="3.4" ry="2.6" fill="${o.sp==='cat'?'#E89A9A':PL_}"/><path d="M60 50 v2 M55 53 q2.5 3 5 0 q2.5 3 5 0" fill="none" stroke="${PL_}" stroke-width="1.6" stroke-linecap="round"/>`;
  s+=`<ellipse cx="46" cy="48" rx="4" ry="2.4" fill="#F2A7A0" opacity=".6"/><ellipse cx="74" cy="48" rx="4" ry="2.4" fill="#F2A7A0" opacity=".6"/>`;
  if(o.sp==='cat') s+=`<path d="M42 48 l-10 -2 M42 51 l-10 2 M78 48 l10 -2 M78 51 l10 2" stroke="${PL_}" stroke-width="1.1" stroke-linecap="round"/>`;
  if(A.collar) s+=`<path d="M46 62 Q60 70 74 62" fill="none" stroke="#E98C8C" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="69" r="3.6" fill="#F6D27A" stroke="${PL_}" stroke-width="1.4"/>`;
  if(A.scarf) s+=`<path d="M44 60 Q60 70 76 60 L76 67 Q60 77 44 67Z" fill="#9BC2A0" ${PSW}/><path d="M64 70 L68 84 L74 70Z" fill="#9BC2A0" ${PSW}/>`;
  if(A.ribbon) s+=`<g transform="translate(76 24)"><path d="M0 0 L-9 -6 L-9 6Z M0 0 L9 -6 L9 6Z" fill="#F2A7A0" ${PSW}/><circle r="3" fill="#F2A7A0" ${PSW}/></g>`;
  if(A.flower) s+=`<g transform="translate(44 26)"><g fill="#F7D36B" stroke="${PL_}" stroke-width="1.2"><circle cy="-4" r="3.6"/><circle cx="4" r="3.6"/><circle cy="4" r="3.6"/><circle cx="-4" r="3.6"/></g><circle r="2.4" fill="#fff"/></g>`;
  if(A.hat) s+=`<g transform="translate(60 20)"><path d="M-10 4 L0 -18 L10 4Z" fill="#AFC6E6" ${PSW}/><circle cy="-19" r="3" fill="#F6D27A" ${PSW}/></g>`;
  if(A.ball) s+=`<g transform="translate(98 104)"><circle r="7" fill="#9BB073" ${PSW}/></g>`;
  return s+'</svg>'; }
function petSVG(o,id){ o=VP(o); if(o.front&&(o.sp==='dog'||o.sp==='cat')) return petFront(o,id||Math.random().toString(36).slice(2,7)); return petSide(o,id); }
const PET_PRESETS=[
 ['dog','골든 리트리버',{sp:'dog',ear:'drop',tail:'plume',fluffy:true,base:'#F2D3A0',patch:'#E8BE84',belly:'#FAE6C6'}],
 ['dog','웰시코기',{sp:'dog',ear:'bat',tail:'short',base:'#F0B27A',patch:'#E8995A',belly:'#FFF8EE',pat:'mask'}],
 ['dog','시바',{sp:'dog',ear:'prick',tail:'curl',base:'#EFB070',patch:'#EFB070',belly:'#FFF6E8'}],
 ['dog','말티즈',{sp:'dog',ear:'fluffy',tail:'plume',fluffy:true,snout:'short',base:'#FFFBF4',patch:'#FFFBF4',belly:'#FFFFFF'}],
 ['dog','푸들',{sp:'dog',ear:'fluffy',tail:'plume',fluffy:true,base:'#F6C9C2',patch:'#F6C9C2',belly:'#FBE1DC'}],
 ['dog','비글',{sp:'dog',ear:'drop',tail:'up',base:'#FFF8EE',patch:'#D9965E',belly:'#FFFFFF',pat:'saddle'}],
 ['dog','닥스훈트',{sp:'dog',ear:'drop',tail:'up',base:'#B7876A',patch:'#8E6550',belly:'#D9AC8C'}],
 ['dog','달마시안',{sp:'dog',ear:'drop',tail:'up',base:'#FFFDF8',patch:'#4A4442',belly:'#FFFFFF',pat:'spots'}],
 ['dog','프렌치 불독',{sp:'dog',ear:'bat',tail:'short',snout:'short',base:'#FFF4E6',patch:'#9B9AA6',belly:'#FFFFFF',pat:'patch'}],
 ['dog','슈나우저',{sp:'dog',ear:'fold',tail:'short',base:'#A3A1A8',patch:'#7B7880',belly:'#E3E1DE',pat:'mask'}],
 ['cat','코리안 숏헤어',{sp:'cat',ear:'prick',tail:'up',base:'#F2D2A8',patch:'#D99A5B',belly:'#FFF8EE',pat:'stripes'}],
 ['cat','러시안 블루',{sp:'cat',ear:'prick',tail:'up',base:'#9C9AA8',patch:'#85839A',belly:'#B9B7C2'}],
 ['cat','샴',{sp:'cat',ear:'prick',tail:'up',base:'#FBF0E0',patch:'#7A5A4E',belly:'#FFF8EE',pat:'siamese'}],
 ['cat','턱시도',{sp:'cat',ear:'prick',tail:'up',base:'#4A4442',patch:'#4A4442',belly:'#FFFFFF',pat:'tuxedo'}],
 ['cat','삼색이',{sp:'cat',ear:'prick',tail:'up',base:'#FFF8EE',patch:'#EFAA6A',belly:'#FFFFFF',pat:'calico'}],
 ['cat','스코티시 폴드',{sp:'cat',ear:'fold',tail:'plume',base:'#EED8BC',patch:'#D9AE84',belly:'#FFF8EE',pat:'stripes'}],
 ['cat','페르시안',{sp:'cat',ear:'prick',tail:'plume',fluffy:true,base:'#FFF6EC',patch:'#FFF6EC',belly:'#FFFFFF'}],
 ['etc','롭이어 토끼',{sp:'rabbit',ear:'drop',base:'#FFF6EC',patch:'#E8C9AE',belly:'#FFFFFF',pat:'patch'}],
 ['etc','토끼',{sp:'rabbit',ear:'up',base:'#E8E2DE',patch:'#B8B0AC',belly:'#FFFFFF'}],
 ['etc','골든 햄스터',{sp:'hamster',base:'#F2C08C',patch:'#E8A86C',belly:'#FFF8EE',pat:'patch'}],
 ['etc','드워프 햄스터',{sp:'hamster',base:'#C8C4C6',patch:'#9C979A',belly:'#FFFFFF',pat:'patch'}],
 ['etc','왕관앵무',{sp:'bird',crest:true,base:'#F6E6A0',patch:'#EEE3D0',belly:'#FAF0C8',pat:'cheek'}],
 ['etc','사랑앵무',{sp:'bird',base:'#A9D6F2',patch:'#F4F4F4',belly:'#C8E6F8',pat:'stripes'}],
 ['etc','모란앵무',{sp:'bird',base:'#B8D98E',patch:'#8FBF6A',belly:'#F2B49A'}]];

let CTYPE='dog';
const $=id=>document.getElementById(id);
const S={guardian:null,photos:[],met:null,dog:null,pets:[],books:[]};
let NAV=['splash'];

/* ---------- navigation ---------- */
function go(id){
  const cur=NAV[NAV.length-1]; if(cur===id) return;
  const a=$(cur), b=$(id);
  if(id==='login'){ b.classList.add('on'); NAV.push(id); return; }   // sheet over splash
  a.classList.remove('on'); a.classList.add('left');
  if(cur==='login') $('splash').classList.remove('on'),$('splash').classList.add('left');
  b.classList.remove('left'); b.classList.add('on'); NAV.push(id);
}
function back(){
  if(NAV[NAV.length-1]==='shelf'&&NAV[NAV.length-2]!=='room'){ openRoom(); return; }
  if(NAV.length<2) return;
  const cur=NAV.pop(), prev=NAV[NAV.length-1];
  $(cur).classList.remove('on','left');
  $(prev).classList.remove('left'); $(prev).classList.add('on');
  if(prev==='login'){ $('splash').classList.remove('left'); $('splash').classList.add('on'); }
}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]'); if(g){ go(g.dataset.go); return; }
  if(e.target.closest('[data-back]')) back();
});
// 스플래시는 탭해야 넘어감

function toast(t){const el=$('toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200);}

/* ---------- login ---------- */
let lgT=null;
function lgNext(){ clearTimeout(lgT); if(NAV[NAV.length-1]!=='login') return; S.guardian=null; setWelcome(); go('gallery'); }

function setWelcome(){
  $('welcome').innerHTML = S.addMode ? '' : '환영합니다. 보호자님.';
  if(S.guardian) $('welcome').querySelector('.name-hl').textContent=S.guardian;
}

/* ---------- gallery ---------- */
$('picker').onchange=e=>{
  const files=[...e.target.files]; if(!files.length) return;
  S.photos.forEach(u=>URL.revokeObjectURL(u));
  S.photos=files.map(f=>URL.createObjectURL(f));
  $('count').textContent=files.length.toLocaleString();
  const cards=$('stack').querySelectorAll('.card');
  [S.photos[2],S.photos[1],S.photos[0]].forEach((u,i)=>{ cards[i].style.backgroundImage=u?`url("${u}")`:''; cards[i].classList.toggle('off',!u); });
  $('stack').classList.remove('pop'); void $('stack').offsetWidth; $('stack').classList.add('pop');
  go('gallery-done');
  e.target.value='';
};

/* ---------- calendar ---------- */
const today=new Date(); today.setHours(0,0,0,0);
let view=new Date(today.getFullYear(),today.getMonth(),1);
const DOW=['일','월','화','수','목','금','토'];
const fmt=d=>`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 (${DOW[d.getDay()]})`;
const daysSince=d=>Math.round((today-d)/864e5)+1;
$('dateBtn').onclick=()=>{ $('cal').classList.toggle('open'); drawCal(); };
$('prevM').onclick=()=>{ view.setMonth(view.getMonth()-1); drawCal(); };
$('nextM').onclick=()=>{ const n=new Date(view.getFullYear(),view.getMonth()+1,1); if(n<=today){view=n;drawCal();} };
$('calTitle').onclick=()=>{ $('ym').classList.toggle('show'); $('calGrid').style.display=$('ym').classList.contains('show')?'none':''; drawYM(); };
function drawCal(){
  $('calTitle').innerHTML=`${view.getFullYear()}년 ${view.getMonth()+1}월 <svg viewBox="0 0 10 10"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  $('nextM').style.visibility = (view.getFullYear()===today.getFullYear()&&view.getMonth()===today.getMonth())?'hidden':'visible';
  const g=$('calGrid'); g.innerHTML=DOW.map(d=>`<div class="dow">${d}</div>`).join('');
  const first=view.getDay(), days=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  for(let i=0;i<first;i++) g.insertAdjacentHTML('beforeend','<div></div>');
  for(let d=1;d<=days;d++){
    const dt=new Date(view.getFullYear(),view.getMonth(),d);
    const b=document.createElement('button'); b.className='day'; b.textContent=d;
    if(+dt===+today) b.classList.add('today');
    if(S.met&&+dt===+S.met) b.classList.add('sel');
    if(dt>today) b.disabled=true;
    b.onclick=()=>{ S.met=dt; setDate(); drawCal(); setTimeout(()=>$('cal').classList.remove('open'),220); };
    g.appendChild(b);
  }
}
function drawYM(){
  const el=$('ym'); el.innerHTML='<div class="label">연도</div>';
  for(let y=today.getFullYear();y>=today.getFullYear()-25;y--){
    const b=document.createElement('button'); b.textContent=y; if(y===view.getFullYear()) b.className='sel';
    b.onclick=()=>{ view.setFullYear(y); if(view>today) view=new Date(today.getFullYear(),today.getMonth(),1); drawYM(); };
    el.appendChild(b);
  }
  el.insertAdjacentHTML('beforeend','<div class="label">월</div>');
  for(let m=0;m<12;m++){
    const b=document.createElement('button'); b.textContent=(m+1)+'월'; if(m===view.getMonth()) b.className='sel';
    const future=new Date(view.getFullYear(),m,1)>today; if(future) b.disabled=true, b.style.opacity=.35;
    b.onclick=()=>{ view=new Date(view.getFullYear(),m,1); el.classList.remove('show'); $('calGrid').style.display=''; drawCal(); };
    el.appendChild(b);
  }
}
function setDate(){
  $('dateTxt').textContent=fmt(S.met); $('dateTxt').classList.remove('ph');
  $('dateSub').textContent=`오늘은 함께한 지 ${daysSince(S.met).toLocaleString()}일째 되는 날이에요`;
}

/* ---------- customizer ---------- */
let D=JSON.parse(JSON.stringify(PET_PRESETS[1][2])); let dName='웰시코기'; let tab='kind';
const TABS=[['kind','종류'],['ear','귀'],['tail','꼬리 · 털'],['color','색'],['pat','무늬'],['pacc','소품']];
$('charBtn').onclick=()=>{ if(S.dog){D=JSON.parse(JSON.stringify(S.dog.s));dName=S.dog.n;} drawCustom(); go('custom'); };
function drawCustom(){ if(!D.sp){ D=JSON.parse(JSON.stringify(PET_PRESETS[1][2])); } if(!TABS.find(t=>t[0]===tab)) tab='kind';
  $('cPreview').innerHTML=render(D,'cp');
  $('tabs').innerHTML=TABS.map(([k,n])=>`<button class="tab${tab===k?' on':''}" data-tab="${k}">${n}</button>`).join('');
  $('tabs').querySelectorAll('.tab').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;drawCustom();$('panel').scrollTop=0;});
  const p=$('panel'); p.innerHTML='';
  const set=(fn)=>()=>{fn();dName='나만의 아이';drawCustom();};
  const vset=(k,v)=>()=>{D[k]=v;dName='나만의 아이';drawCustom();};
  const vrow=(title,arr,k)=>{ h3(p,title); const c=div('chips'); arr.forEach(([v,n])=>c.appendChild(chip(n,D[k]===v,vset(k,v)))); p.appendChild(c); };
  const vsw=(title,k)=>{ h3(p,title); const w=div('sws'); ['#FFFBF4','#FFF4E6','#F6E6C8','#F2D3A0','#EFB070','#D9965E','#B7876A','#8E6550','#F6C9C2','#E8E2DE','#A3A1A8','#4A4442','#A9D6F2','#B8D98E','#F6E6A0'].forEach(cl=>{const b=document.createElement('button');b.className='sw'+(D[k]===cl?' on':'');b.style.background=cl;b.onclick=vset(k,cl);w.appendChild(b);}); p.appendChild(w); };
  if(tab==='kind'){ if(D.sp==='dog'||D.sp==='cat') vrow('방향',[[false,'옆모습'],[true,'앞모습']],'front'); [['dog','강아지'],['cat','고양이'],['etc','다른 친구']].forEach(([t,tn])=>{ h3(p,tn); const g=div('grid'); PET_PRESETS.filter(x=>x[0]===t).forEach(([_,n,o],i)=>{ const tl=div('tile'+(dName===n?' on':'')); tl.innerHTML=render(o,'k'+t+i)+`<div>${n}</div>`; tl.onclick=()=>{ D=Object.assign(JSON.parse(JSON.stringify(o)),{acc:D.acc||{},front:!!D.front}); dName=n; drawCustom(); }; g.appendChild(tl); }); p.appendChild(g); }); }
  if(tab==='ear'){ if(D.sp==='dog'||D.sp==='cat') vrow('귀 모양',[['prick','쫑긋'],['bat','큰 쫑긋'],['fold','접힌 귀'],['drop','늘어진 귀'],['fluffy','복슬 귀']],'ear'); else if(D.sp==='rabbit') vrow('귀 모양',[['up','쫑긋'],['drop','롭이어']],'ear'); else h3(p,'이 친구는 귀 모양을 바꿀 수 없어요'); if(D.sp==='bird') vrow('머리 깃',[[true,'있음'],[false,'없음']],'crest'); }
  if(tab==='tail'){ if(D.sp==='dog'||D.sp==='cat'){ vrow('꼬리',[['up','올라간 꼬리'],['curl','말린 꼬리'],['plume','복슬 꼬리'],['short','짧은 꼬리']],'tail'); } vrow('털 길이',[[false,'짧은 털'],[true,'복슬 털']],'fluffy'); if(D.sp==='dog') vrow('주둥이',[['long','길게'],['short','짧게']],'snout'); }
  if(tab==='color'){ vsw('몸 색','base'); vsw('무늬 · 포인트 색','patch'); vsw('배 · 가슴 색','belly'); }
  if(tab==='pat'){ const P=D.sp==='bird'?[['none','없음'],['stripes','줄무늬'],['cheek','볼터치']]:D.sp==='dog'||D.sp==='cat'?[['none','없음'],['mask','얼굴 마스크'],['patch','눈 패치'],['saddle','등 무늬'],['spots','점박이'],['stripes','줄무늬'],['tuxedo','턱시도'],['siamese','포인트(샴)'],['calico','삼색'],['socks','양말']]:[['none','없음'],['patch','얼룩']]; vrow('무늬',P,'pat'); }
  if(tab==='pacc'){ h3(p,'여러 개를 함께 고를 수 있어요'); const c=div('chips'); [['collar','목줄'],['scarf','스카프'],['ribbon','리본'],['flower','꽃'],['hat','고깔모자'],['ball','공']].forEach(([k,n])=>{ D.acc=D.acc||{}; c.appendChild(chip(n,!!D.acc[k],()=>{D.acc[k]=!D.acc[k];drawCustom();})); }); p.appendChild(c); }
  if(false){ const g=div('grid'); PETS.filter(x=>x.t===tab).forEach(pr=>{ const t=div('tile'+(D.img===pr.img?' on':'')); t.innerHTML=`<div style="height:96px;padding:6px">${render({img:pr.img})}</div><div>${pr.n}</div>`; t.onclick=()=>{D=Object.assign({},D,{img:pr.img});dName=pr.n;drawCustom();}; g.appendChild(t); }); p.appendChild(g); }
  if(tab==='tone'){ h3(p,'우리 아이 털 색에 가깝게 맞춰 보세요'); const g=div('grid'); TONES.forEach(([k,n])=>{ const t=div('tile'+((D.tone||'base')===k?' on':'')); t.innerHTML=`<div style="height:96px;padding:6px">${render(Object.assign({},D,{tone:k}))}</div><div>${n}</div>`; t.onclick=()=>{D.tone=k;drawCustom();}; g.appendChild(t); }); p.appendChild(g); }
  if(tab==='pacc'){ h3(p,'여러 개를 함께 고를 수 있어요'); const c=div('chips'); PACC_N.forEach(([k,n])=>{ D.acc=D.acc||{}; c.appendChild(chip(n,!!D.acc[k],()=>{D.acc[k]=!D.acc[k];drawCustom();})); }); p.appendChild(c); }
  if(tab==='breed'&&false){
    const g=div('grid'); PRESETS.forEach((pr,i)=>{
      const t=div('tile'+(dName===pr.n?' on':'')); t.innerHTML=render(pr.s,'pb'+i)+`<div>${pr.n}</div>`;
      t.onclick=()=>{D=JSON.parse(JSON.stringify(pr.s));dName=pr.n;drawCustom();}; g.appendChild(t);}); p.appendChild(g);
  }
  if(tab==='ear'){
    const g=div('grid'); EARS.forEach(e=>{
      const t=div('tile'+(D.ear===e.k?' on':'')); t.innerHTML=render(Object.assign({},D,{ear:e.k}),'pe'+e.k)+`<div>${e.n}</div>`;
      t.onclick=set(()=>D.ear=e.k); g.appendChild(t);}); p.appendChild(g);
    h3(p,'귀 색'); p.appendChild(swatches('earColor',true,set));
  }
  if(tab==='color'){
    h3(p,'털 색'); p.appendChild(swatches('base',false,set));
    h3(p,'무늬 색'); p.appendChild(swatches('mark',false,set));
    h3(p,'눈썹 · 포인트 색'); p.appendChild(swatches('accent',false,set));
  }
  if(tab==='mark'){
    h3(p,'여러 개를 함께 고를 수 있어요');
    const c=div('chips'); MARKS.forEach(m=>c.appendChild(chip(m.n,!!D.marks[m.k],set(()=>D.marks[m.k]=D.marks[m.k]?0:1)))); p.appendChild(c);
  }
  if(tab==='etc'){
    h3(p,'털 길이'); let c=div('chips');
    c.appendChild(chip('짧은 털',!D.fluffy,set(()=>D.fluffy=false))); c.appendChild(chip('복슬 털',D.fluffy,set(()=>D.fluffy=true))); p.appendChild(c);
    h3(p,'꼬리'); c=div('chips'); TAILS.forEach(t=>c.appendChild(chip(t.n,D.tail===t.k,set(()=>D.tail=t.k)))); p.appendChild(c);
    h3(p,'표정'); c=div('chips');
    c.appendChild(chip('혀 내밀기',D.tongue,set(()=>D.tongue=!D.tongue))); c.appendChild(chip('볼 터치',D.blush,set(()=>D.blush=!D.blush))); p.appendChild(c);
  }
}
function div(c){const d=document.createElement('div');d.className=c;return d;}
function h3(p,t){const d=div('h3');d.textContent=t;p.appendChild(d);}
function chip(t,on,fn){const b=document.createElement('button');b.className='chip'+(on?' on':'');b.textContent=t;b.onclick=fn;return b;}
function swatches(key,same,set){
  const w=div('sws');
  if(same){const b=document.createElement('button');b.className='sw same'+(D[key]?'':' on');b.textContent='털 색과 같게';b.onclick=set(()=>D[key]=null);w.appendChild(b);}
  COLORS.forEach(c=>{const b=document.createElement('button');b.className='sw'+(D[key]&&D[key].toLowerCase()===c.c.toLowerCase()?' on':'');b.style.background=c.c;b.title=c.n;b.onclick=set(()=>D[key]=c.c);w.appendChild(b);});
  return w;
}
const pick=a=>a[Math.floor(Math.random()*a.length)];
$('dice').onclick=()=>{ const pr=pick(PET_PRESETS); const cols=['#FFFBF4','#F2D3A0','#EFB070','#B7876A','#A3A1A8','#4A4442','#F6C9C2']; D=Object.assign(JSON.parse(JSON.stringify(pr[2])),{base:pick(cols),patch:pick(cols),acc:Math.random()<.5?{collar:true}:{}}); dName='나만의 아이'; drawCustom(); return;
  const marks={};MARKS.forEach(x=>{if(Math.random()<(x.k==='spots'?.12:.35))marks[x.k]=1;});
  D=P({base:pick(COLORS).c,mark:pick([W,W,W,pick(COLORS).c]),accent:pick([W,'#B8683E','#D2CFCB']),earColor:Math.random()<.3?pick(COLORS).c:null,
    ear:pick(EARS).k,fluffy:Math.random()<.35,tail:pick(TAILS).k,marks,tongue:Math.random()<.6});
  dName='나만의 아이'; drawCustom();
};
$('charDone').onclick=()=>{
  if(REG&&REG._custom){ REG.dog=JSON.parse(JSON.stringify(D)); REG._custom=false; back(); setTimeout(drawReg,60); return; }
  S.dog={s:JSON.parse(JSON.stringify(D)),n:dName};
  $('charMini').hidden=false; $('charMini').innerHTML=render(D,'mini');
  $('charTxt').innerHTML=`<span></span><small>눌러서 다시 꾸미기</small>`;
  $('charTxt').firstChild.textContent=($('petName').value.trim()||'우리 아이')+' 캐릭터';
  back();
};

/* ---------- save ---------- */
$('petName').oninput=()=>$('nameErr').textContent='';
$('save').onclick=()=>{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); setTimeout(()=>_save(),30); };
function _save(){
  if(!$('petName').value.trim()){ $('nameErr').textContent='아이의 이름을 알려주세요.'; $('petName').focus(); return; }
  const pet={name:$('petName').value.trim(),met:S.met,memo:$('memo').value.trim(),dog:S.dog?S.dog.s:JSON.parse(JSON.stringify(PET_PRESETS[1][2]))};
  S.pets.push(pet); toIsland(pet);
};
$('skipMemo').onclick=()=>toIsland(null);

/* ---------- 나의 섬 ---------- */
const SPOTS=[{x:80,b:498},{x:290,b:503},{x:140,b:514},{x:345,b:496}]; // 슬라이드 기준 발끝 위치(px)
function toIsland(newPet,noMood){
  const cur=NAV[NAV.length-1];
  document.querySelectorAll('.screen').forEach(el=>{el.classList.remove('on','left');});
  $('island').classList.add('on'); NAV=['island']; setTimeout(()=>setIsle(1),0);
  drawPets(newPet); setTimeout(syncMail,0); if(noMood) setTimeout(()=>checkAnniv(),900); else openMood();
  S.arrived=newPet;
}
function wa(w){const c=w.charCodeAt(w.length-1);if(c<0xAC00||c>0xD7A3)return '와';return (c-0xAC00)%28?'과':'와';}
function eunneun(w){const c=w.charCodeAt(w.length-1);if(c<0xAC00||c>0xD7A3)return '가';return (c-0xAC00)%28?'이':'가';}
function drawPets(newPet){
  const isle=$('isle'); isle.querySelectorAll('.pet,.tag').forEach(e=>e.remove());
  S.pets.forEach((p,i)=>{
    const sp=SPOTS[i%SPOTS.length]; const size=90; const sat=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat'))||0;
    const el=document.createElement('div'); el.className='pet'+(p===newPet?' arrive':'');
    el.style.left=(sp.x-size/2)+'px'; el.style.top=(sat+sp.b-size*232/240)+'px';
    el.innerHTML=render(p.dog,'isl'+i);
    el.onclick=()=>{ el.classList.remove('hop','arrive'); void el.offsetWidth; el.classList.add('hop'); setTimeout(()=>openPetShelf(p),380); return;
      toast(p.met?`${p.name}${wa(p.name)} 함께한 지 ${daysSince(p.met).toLocaleString()}일째`:`${p.name}의 기록을 남겨보세요`); };
    el.addEventListener('animationend',e=>{ if(e.animationName!=='idle') el.classList.remove('hop','arrive'); });
    const tag=document.createElement('div'); tag.className='rough tag'; tag.textContent=p.name;
    tag.style.left=sp.x+'px'; tag.style.top=(sat+sp.b-size*232/240-36)+'px';
    isle.appendChild(el); isle.appendChild(tag);
  });
}
$('addPet').onclick=()=>{ if(S.pets.length>=4){ toast('지금은 네 마리까지 함께할 수 있어요'); return; } NAV=['island']; openReg(); };
let MOOD=null;
const MTXT={sun:'평온한',rain:'무기력한',cloud:'무덤덤한',moon:'그리운'};
let PREV_MOOD=null;
function openMood(){ PREV_MOOD=MOOD; MOOD=null; document.querySelectorAll('.mc').forEach(c=>c.classList.remove('on')); $('moodSave').disabled=true;
  setTimeout(()=>{$('moodDim').classList.add('on');$('mood').classList.add('on');},500); }
function closeMood(msg){ $('mood').classList.remove('on');$('moodDim').classList.remove('on'); setTimeout(()=>checkAnniv(),900);
  const p=S.arrived; S.arrived=null;
  setTimeout(()=>toast(msg|| (p?`${p.name}${eunneun(p.name)} 섬에 도착했어요`: (S.pets.length?'오늘도 섬에 와 주셨네요':'우리 아이를 추가해 섬에 데려와 주세요'))),450); }
document.querySelectorAll('.mc').forEach(c=>c.onclick=()=>{document.querySelectorAll('.mc').forEach(x=>x.classList.remove('on'));c.classList.add('on');MOOD=c.dataset.m;setBg(MOOD);$('moodSave').disabled=false;});
const BG={sun:'bg-day',cloud:'bg-sunset',moon:'bg-night',rain:'bg-base',base:'bg-base'};
Object.values(BG).forEach(n=>{const i=new Image();i.src=`/img/${n}.jpg`;});
let bgTop='A',bgCur='base';
function setBg(m){ if(m===bgCur){$('bgRain').classList.toggle('on',m==='rain');return;} bgCur=m; const nxt=bgTop==='A'?'B':'A'; $('bg'+nxt).style.backgroundImage=`url(/img/${BG[m]}.jpg)`;
  $('bg'+nxt).style.opacity=1; $('bg'+bgTop).style.opacity=0; $('bg'+nxt).style.zIndex=0; $('bg'+bgTop).style.zIndex=-1; bgTop=nxt;
  $('bgRain').classList.toggle('on',m==='rain'); }

let ISI=1, isT=null;
function isleIdx(){ return Math.round($('isles').scrollLeft/$('isles').clientWidth); }
function setIsle(i,smooth){ const el=$('isles'); el.scrollTo({left:i*el.clientWidth,behavior:smooth?'smooth':'auto'}); ISI=i; syncIsleTab(i); }
function syncIsleTab(i){ $('island').classList.toggle('not-home',i!==1); const nav=$('island').querySelector('nav.tabbar'); if(!nav||!nav.querySelector('.blob'))return; const k=['comm','isle','store'][i];
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k)); placeBlob(nav,k); }
$('isles').addEventListener('scroll',()=>{ const i=isleIdx(); if(i!==ISI){ ISI=i; syncIsleTab(i); } clearTimeout(isT); isT=setTimeout(()=>{ if(isleIdx()===0){ tabGo('comm'); setTimeout(()=>setIsle(1),450); } },260); });
setTimeout(()=>setIsle(1),0);
$('moodSave').onclick=()=>{ if(!MOOD)return; $('island').classList.remove('m-sun','m-rain','m-cloud','m-moon'); $('island').classList.add('m-'+MOOD); setBg(MOOD); PREV_MOOD=MOOD; S.moods.push({m:MOOD,d:new Date()}); AI_CACHE=null; closeMood(`${MTXT[MOOD]} 마음을 섬에 남겼어요`); };
$('moodSkip').onclick=()=>{ setBg(PREV_MOOD||'base'); closeMood(); };
$('moodBack').onclick=()=>{ setBg(PREV_MOOD||'base'); closeMood(' '); setTimeout(()=>{ $('toast').classList.remove('show'); },460);
};

/* ---------- 리캡 ---------- */
let RC=null;
const PERIODS=[['month','이번 달'],['year','올해'],['all','함께한 모든 날']];
function openRecap(p){
  RC={pet:p,period:'all',sel:[]};
  $('rcPet').innerHTML=render(p.dog,'rcp');
  $('rcHello').innerHTML=`<span></span>와의 시간을<br>한 권의 이야기로 엮어볼까요?`;
  $('rcHello').firstChild.textContent=p.name; $('rcHello').innerHTML=$('rcHello').innerHTML.replace('와의',wa(p.name)+'의');
  $('rcTitle').value=''; $('rcLine').value='';
  drawPeriod(); drawPhotos(); $('rcScroll').scrollTop=0; go('recap');
}
function drawPeriod(){ const c=$('rcPeriod'); c.innerHTML='';
  PERIODS.forEach(([k,n])=>c.appendChild(chip(n,RC.period===k,()=>{RC.period=k;drawPeriod();}))); }
function drawPhotos(){ const g=$('rcPhotos'); g.innerHTML='';
  if(!S.photos.length){ g.innerHTML='<div class="rc-empty">아직 불러온 사진이 없어요</div>'; return; }
  S.photos.slice(0,40).forEach((u,i)=>{ const d=div('ph-it'); d.style.backgroundImage=`url("${u}")`;
    const k=RC.sel.indexOf(i); if(k>=0){d.classList.add('on');d.dataset.n=k+1;}
    d.onclick=()=>{ const j=RC.sel.indexOf(i); if(j>=0) RC.sel.splice(j,1); else if(RC.sel.length<7) RC.sel.push(i); else toast('사진은 7장까지 고를 수 있어요'); drawPhotos(); };
    g.appendChild(d); }); }
$('rcPick').onchange=e=>{ const f=[...e.target.files]; if(!f.length)return; const start=S.photos.length;
  S.photos=S.photos.concat(f.map(x=>URL.createObjectURL(x))); f.slice(0,7-RC.sel.length).forEach((_,k)=>RC.sel.push(start+k)); drawPhotos(); e.target.value=''; };
$('rcTitle').oninput=()=>{};
$('rcMake').onclick=()=>{
  const t=$('rcTitle').value.trim(); if(!t){ toast('이야기의 제목을 지어주세요'); $('rcTitle').focus(); return; }
  const r={pet:RC.pet,title:t,period:RC.period,photos:RC.sel.map(i=>S.photos[i]),line:$('rcLine').value.trim(),made:new Date()};
  showRecap(r,true);
};
function periodText(r){ const n=r.made; if(r.period==='month') return `${n.getFullYear()}년 ${n.getMonth()+1}월`;
  if(r.period==='year') return `${n.getFullYear()}년`; const m=r.pet.met; return m?`${m.getFullYear()}.${String(m.getMonth()+1).padStart(2,'0')} — ${n.getFullYear()}.${String(n.getMonth()+1).padStart(2,'0')}`:'함께한 모든 날'; }
let VIEW=null;
function showRecap(r,isNew){
  VIEW=r; const v=$('rv'); v.innerHTML='';
  const cov=div('rv-cover'); cov.innerHTML=`<div class="k">AFTER LIFE RECAP</div><h3></h3><div class="d"></div><div class="pet">${render(r.pet.dog,'rv')}</div>`;
  cov.querySelector('h3').textContent=r.title; cov.querySelector('.d').textContent=`${r.pet.name} · ${periodText(r)}`; v.appendChild(cov);
  if(r.photos.length){ const g=div('rv-grid'); r.photos.forEach(u=>{const d=document.createElement('div');d.style.backgroundImage=`url("${u}")`;g.appendChild(d);}); v.appendChild(g); }
  const st=div('rv-stats'); const days=r.pet.met?daysSince(r.pet.met).toLocaleString():'—';
  st.innerHTML=`<div><b>${days}</b><span>함께한 날</span></div><div><b>${r.photos.length}</b><span>담은 사진</span></div><div><b>${S.books.filter(b=>b.pet===r.pet).length+(isNew?1:0)}</b><span>번째 이야기</span></div>`; v.appendChild(st);
  const line=r.line||r.pet.memo; if(line){ const l=div('rv-line'); l.textContent=`“${line}”`; v.appendChild(l); } else v.appendChild(div('rv-line-sp'));
  $('rvFoot').style.display=isNew?'':'none'; go('recapView');
}
$('rvShelf').onclick=()=>{ S.books.push(VIEW); openShelf(VIEW); toast(`'${VIEW.title}'${VIEW.title.match(/[가-힣]$/)&&((VIEW.title.charCodeAt(VIEW.title.length-1)-0xAC00)%28)?'을':'를'} 책장에 꽂았어요`); };

/* ---------- 책장 ---------- */
const BOOKC=['#F0A3A0','#A8C3DF','#F6E8D6','#C4D4A5','#FDD9BD'];
let PS=null;
function petAlbums(p){ const own=S.books.filter(b=>b.pet===p); const all={pet:p,title:'함께한 모든 순간',photos:(p.photos||[]).map(u=>({u,cap:''})),auto:true}; return (p.photos&&p.photos.length)||!own.length?[all,...own]:own; }
function openPetShelf(p,fresh){ PS=p; $('psT').textContent=`${p.name}${JS.wa(p.name)}의 추억들`; if(NAV[NAV.length-1]!=='petShelf'){ if(NAV[NAV.length-1]==='island') go('petShelf'); else { showOnly('petShelf'); NAV=['island','petShelf']; } }
  setTimeout(()=>{ const b=$('psBooks'); b.innerHTML=''; const H=b.clientHeight-10;
    petAlbums(p).forEach((r,i)=>{ const h=Math.min([300,400,360,330,380][i%5],H*[.74,1,.9,.8,.95][i%5]); const w=r.title.length>7?82:76;
      const el=div('rough book'+(r===fresh?' new':'')); el.style.cssText=`width:${w}px;height:${h}px;background:${BOOKC[i%BOOKC.length]};--pt:${Math.round(h*.18)}px`;
      el.innerHTML='<i></i><i></i><span></span>'; el.querySelector('span').textContent=r.title; el.onclick=()=>openPlayer(p,r); b.appendChild(el); }); },30); }
$('psAdd').onclick=()=>{ openAlbumNew(PS); AN.fromPet=true; };
function openShelf(fresh){
  if(fresh!==true){ showOnly('shelf'); } else fresh=null; NAV=['island','shelf'];
  const b=$('books'); b.innerHTML='';
  if(!S.books.length){ b.innerHTML='<div class="shelf-empty">아직 꽂힌 책이 없어요.<br>나의 섬에서 아이를 눌러 리캡을 보고,<br>마음에 드는 리캡을 저장해 보세요.</div>'; return; }
  S.books.forEach((r,i)=>{ const H=$('books').clientHeight-10; const h=Math.min([300,420,380,340,400][i%5],H*[.72,1,.9,.8,.95][i%5]); const w=r.title.length>6?82:Math.max(74,80);
    const el=div('rough book'+(r===fresh?' new':'')); el.style.cssText=`width:${w}px;height:${h}px;background:${BOOKC[i%BOOKC.length]};--pt:${Math.round(h*.22)}px`;
    el.innerHTML='<i></i><i></i><span></span>'; el.querySelector('span').textContent=r.title;
    el.onclick=()=>openAlbum(r); b.appendChild(el); });
}
$('addAlbum').onclick=()=>openAlbumNew(S.pets[0]);



/* ---------- 앨범 만들기 ---------- */
let AN=null;
function openAlbumNew(pet){ AN={pet:pet||S.pets[0]||null,sel:[]}; $('anTitle').value=''; drawAn(); goFrom('albumNew'); }
function goFrom(id){ go(id); }
function drawAn(){ const g=$('anPick'); g.innerHTML='';
  if(!S.photos.length){ const e=div('an-empty'); e.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#AF9083"/><circle cx="8.5" cy="9" r="2" fill="#fff"/><path d="M4.5 18 10 12.5l3.5 3.5 2.5-2.5 3.5 3.5z" fill="#fff"/></svg>갤러리에서 사진 고르기'; e.onclick=()=>$('anFile').click(); g.appendChild(e); return; }
  S.photos.forEach((u,i)=>{ const d=div('ph-it'+(AN.sel.includes(i)?' on':'')); d.style.backgroundImage=`url("${u}")`;
    d.onclick=()=>{ const j=AN.sel.indexOf(i); j>=0?AN.sel.splice(j,1):AN.sel.push(i); drawAn(); }; g.appendChild(d); });
  const m=div('more'); m.innerHTML='+<br>더 불러오기'; m.onclick=()=>$('anFile').click(); g.appendChild(m);
  const inf=div('info'); inf.textContent=`${AN.sel.length}장 선택됨`; g.appendChild(inf); }
$('anFile').onchange=e=>{ const f=[...e.target.files]; if(!f.length)return; const st=S.photos.length;
  S.photos=S.photos.concat(f.map(x=>URL.createObjectURL(x))); f.forEach((_,k)=>AN.sel.push(st+k)); drawAn(); e.target.value=''; };
$('anSave').onclick=()=>{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); setTimeout(()=>_anSave(),30); };
function _anSave(){ const t=$('anTitle').value.trim();
  if(!AN.sel.length){ toast('앨범에 담을 사진을 골라주세요'); return; }
  if(!t){ toast('앨범의 이름을 적어 주세요'); $('anTitle').focus(); return; }
  const r={pet:AN.pet,title:t,photos:AN.sel.map(i=>({u:S.photos[i],cap:''})),made:new Date()};
  S.books.push(r); if(AN.fromPet){ NAV.pop(); openPetShelf(AN.pet,r); $('albumNew').classList.remove('on','left'); $('petShelf').classList.add('on'); } else openShelf(r); toast(`'${t}' 앨범이 책장에 꽂혔어요`); };

/* ---------- 앨범 보기 ---------- */
let AV=null, avObs=null;
function openAlbum(r){ AV=r; $('avSoft').checked=false; $('albumView').classList.remove('soft'); $('avTitle').textContent=r.title; drawAlbum(); $('avScroll').scrollTop=0; go('albumView'); }
function drawAlbum(){
  const d=AV.made; $('avMeta').textContent=`${AV.pet?AV.pet.name+' · ':''}사진 ${AV.photos.length}장 · ${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;
  const g=$('avGrid'); g.innerHTML='';
  AV.photos.forEach(ph=>{ const c=div('av-card'); c.innerHTML=`<div class="im" style="background-image:url('${ph.u}')"></div><div class="cp${ph.cap?'':' e'}"></div>`;
    c.querySelector('.cp').textContent=ph.cap||'한 줄 남기기'; c.onclick=()=>openLb(ph); g.appendChild(c); }); }
let LB=null;
function openLb(ph){ LB=ph; $('lbImg').src=ph.u; $('lbCap').value=ph.cap||''; $('lb').classList.add('on'); }
$('lbX').onclick=()=>{ LB.cap=$('lbCap').value.trim(); $('lb').classList.remove('on'); drawAlbum(); };
$('lbCap').onkeydown=e=>{ if(e.key==='Enter'&&!e.isComposing) $('lbX').click(); };
$('avEdit').onclick=()=>{ const h=$('avTitle'); if(h.tagName!=='H2')return; const inp=document.createElement('input'); inp.value=AV.title; inp.maxLength=10; h.replaceWith(inp); inp.focus();
  const done=()=>{ if(inp.value.trim()) AV.title=inp.value.trim(); const nh=document.createElement('h2'); nh.id='avTitle'; nh.textContent=AV.title; inp.replaceWith(nh); };
  inp.onblur=done; inp.onkeydown=e=>{if(e.key==='Enter')inp.blur();}; };

/* ---------- 커뮤니티 ---------- */
const COMMS=[{n:'우리 강아지 자랑하기',c:278},{n:'오늘의 산책 인증',c:214},{n:'사고뭉치 시절 썰 풀기',c:186},{n:'견종별 수다방',c:115},{n:'무지개다리 너머 편지',c:342}];
const STONE_X=[0.17,0.40,0.62,0.79,0.93]; let CM=0;
const SAMPLE={0:[['보리맘','보리','오늘 미용하고 왔어요. 세상에서 제일 귀여운 솜뭉치 등장!',24],['콩이네','콩이','간식 앞에서만 이렇게 얌전해요 ㅎㅎ',17]],
 1:[['산책왕','뭉치','한강 한 바퀴 완주! 바람 냄새 맡느라 바빴던 날',31]],2:[['두부아빠','두부','소파 다리를 다 갉아놨던 그 시절… 지금은 그것도 그립네요',42]],
 3:[['웰시러버','코기','코기 키우시는 분들 털 관리 어떻게 하세요?',12]],4:[['하늘이언니','하늘','하늘아, 거기서도 산책 많이 하고 있지? 오늘도 보고 싶어.',88]]};
const POSTS={}; Object.keys(SAMPLE).forEach(k=>POSTS[k]=SAMPLE[k].map(([who,pet,t,l],i)=>({c:+k,who,pet,t,l,on:false,dog:PET_PRESETS[(i*7+ +k*5)%PET_PRESETS.length][2],ago:`${i+1}시간 전`})));
function openComm(){ if(NAV[NAV.length-1]!=='comm'){ showOnly('comm'); NAV=['island','comm']; } $('comm').classList.add('ov'); setTimeout(drawOv,60); $('cmList').classList.remove('open'); $('cmDd').classList.remove('open'); setTimeout(()=>panComm(CM),30); }
function panComm(i){ CM=(i+COMMS.length)%COMMS.length; const W=$('cmZoom').clientWidth; const iw=340*1650/628;
  $('cmPan').style.transform=`translateX(${W/2-STONE_X[CM]*iw}px)`; drawStoneFl(); drawCard(); $('cmEnter').textContent=`'${COMMS[CM].n}' 들어가기`; }
$('cmPrev').onclick=()=>panComm(CM-1); $('cmNext').onclick=()=>panComm(CM+1);
$('cmBack').onclick=()=>{ if(!$('comm').classList.contains('ov')){ $('comm').classList.add('ov'); $('cmBk').textContent='함께 기억하는 섬'; drawOv(); } else tabGo('isle'); };
$('cmDd').onclick=()=>{ $('cmDd').classList.toggle('open'); $('cmList').classList.toggle('open'); };
$('cmList').innerHTML=COMMS.map((c,i)=>`<button class="cm-row" data-i="${i}">${i+1}.&nbsp; ${c.n}<small><svg width="18" height="14" viewBox="0 0 18 14"><g fill="#776257"><circle cx="6" cy="4" r="3"/><circle cx="12.5" cy="4.5" r="2.6"/><path d="M0 13c0-3.3 2.7-5 6-5s6 1.7 6 5zM11 13c0-1.8-.6-3.3-1.7-4.3.9-.4 2-.6 3.2-.6 2.9 0 5.5 1.5 5.5 4.9z"/></g></svg>${c.c}명</small></button>`).join('');
$('cmList').querySelectorAll('.cm-row').forEach(b=>b.onclick=()=>{ $('cmList').classList.remove('open'); $('cmDd').classList.remove('open'); enterStone(+b.dataset.i); });
$('cmEnter').onclick=()=>openFeed(CM);
$('cmZoom').onclick=()=>openFeed(CM);
let FD=0, fdImg=null;
function openFeed(i){ FD=i; $('fdTitle').textContent=COMMS[i].n; $('fdCount').textContent=`${COMMS[i].c}명 참여 중`; drawFeed(); go('feed'); }
function drawFeed(){ const l=$('fdList'); l.innerHTML='';
  POSTS[FD].forEach(p=>{ const e=div('post'); e.innerHTML=`<div class="who"><div class="av">${render(p.dog,'av'+Math.random().toString(36).slice(2,6))}</div><div><span class="nm"></span><small></small></div></div><p></p>${p.img?`<div class="pimg" style="background-image:url('${p.img}')"></div>`:''}<div class="acts"><button class="lk${p.on?' on':''}">♥ <span>${p.l}</span></button><button class="fl">🌼 꽃 남기기</button></div>`;
    e.querySelector('.nm').textContent=p.who; e.querySelector('small').textContent=`${p.pet} 보호자 · ${p.ago}`; e.querySelector('p').textContent=p.t;
    e.querySelector('.lk').onclick=()=>{ p.on=!p.on; p.l+=p.on?1:-1; drawFeed(); };
    e.querySelector('.fl').onclick=()=>toast(`${p.pet}에게 꽃을 남겼어요`);
    l.appendChild(e); }); }
$('fdFile').onchange=e=>{ const f=e.target.files[0]; if(!f)return; fdImg=URL.createObjectURL(f); $('fdPhBtn').classList.add('has'); e.target.value=''; };
$('fdSend').onclick=()=>{ const t=$('fdText').value.trim(); if(!t&&!fdImg){ toast('이야기를 적어주세요'); return; }
  const me=S.pets[0]; (S.myPosts=S.myPosts||[]).push({t,c:FD,d:new Date(),img:fdImg}); POSTS[FD].unshift({c:FD,d:new Date(),me:true,who:S.guardian||'나',pet:me?me.name:'우리 아이',t,l:0,on:false,img:fdImg,dog:me?me.dog:JSON.parse(JSON.stringify(PET_PRESETS[1][2])),ago:'방금'});
  $('fdText').value=''; fdImg=null; $('fdPhBtn').classList.remove('has'); drawFeed(); $('fdList').scrollTop=0; };
$('toComm').onclick=e=>{ e.stopPropagation(); openComm(); };
$('commSlide').onclick=()=>tabGo('comm');


/* ---------- 탭바 ---------- */
const TABS_=[['set','설정','GEAR'],
 ['comm','커뮤니티','<path fill="currentColor" d="M12 3.5c5 0 9 3.3 9 7.4s-4 7.4-9 7.4c-.9 0-1.8-.1-2.6-.3L5 20l1-3.6C4.2 15 3 13.1 3 10.9 3 6.8 7 3.5 12 3.5z"/><g fill="#FAF6F0"><circle cx="8.3" cy="11" r="1.3"/><circle cx="12" cy="11" r="1.3"/><circle cx="15.7" cy="11" r="1.3"/></g>'],
 ['isle','나의 섬','<g fill="currentColor"><ellipse cx="6" cy="10" rx="2.2" ry="2.8"/><ellipse cx="10" cy="6.3" rx="2.2" ry="2.9"/><ellipse cx="14.4" cy="6.3" rx="2.2" ry="2.9"/><ellipse cx="18.2" cy="10" rx="2.2" ry="2.8"/><path d="M12.1 11.2c2.6 0 5.6 3.8 5.6 6 0 1.9-1.5 2.6-3 2.6-1 0-1.7-.5-2.6-.5s-1.6.5-2.6.5c-1.5 0-3-.7-3-2.6 0-2.2 3-6 5.6-6z"/></g>'],
 ['store','저장소','<path fill="currentColor" d="M3 6.5A2 2 0 0 1 5 4.5h4.2l2 2.2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
 ['emo','감정 기록','']];
const ICN={set:'gear',comm:'ic-comm',isle:'ic-paw',store:'ic-store',emo:'ic-emo'};
const TAB_OF={room:'store',player:'isle',room:'store',leave:'comm',profile:'set',settings:'set',emo:'emo',island:'isle',comm:'comm',feed:'comm',shelf:'store',albumNew:'store',albumView:'store'};
function buildTabbars(){ document.querySelectorAll('nav.tabbar').forEach(nav=>{
  const scr=nav.closest('.screen').id; const act=scr==='ph'?PH_TAB:scr==='island'?['comm','isle','store'][typeof ISI==='number'?ISI:1]:TAB_OF[scr]||'isle';
  nav.innerHTML='<i class="blob"></i>'+TABS_.map(([k,n,ic])=>`<button data-k="${k}" class="${k===act?'on':''}"><i class="ti" style="--a:url(/img/${ICN[k]}.png);--b:url(/img/${ICN[k]}-on.png)"></i><span>${n}</span></button>`).join('');
  placeBlob(nav,act);
  nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; nav.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); placeBlob(nav,k); setTimeout(()=>tabGo(k),260); }); }); }
function placeBlob(nav,k){ const i=TABS_.findIndex(t=>t[0]===k); requestAnimationFrame(()=>{ const w=nav.clientWidth-16; nav.querySelector('.blob').style.left=(8+w/5*(i+.5))+'px'; }); }
let PH_TAB='set';
function showOnly(id){
  const target=$(id); const others=[...document.querySelectorAll('.screen.on,.screen.left')].filter(e=>e!==target);
  target.style.transition='none'; target.classList.remove('left'); target.classList.add('tabx'); target.style.opacity='0'; void target.offsetWidth;
  target.style.transition=''; target.style.opacity=''; target.classList.add('on'); target.style.zIndex=5;
  others.forEach(e=>{ e.classList.add('tabx'); e.classList.remove('on','left'); });
  setTimeout(()=>{ target.style.zIndex=''; document.querySelectorAll('.screen.tabx').forEach(e=>{ e.style.transition='none'; e.classList.remove('tabx'); void e.offsetWidth; e.style.transition=''; }); },420);
}
function tabGo(k){ if(k==='isle'||k==='store'){ if(NAV[NAV.length-1]!=='island') showOnly('island'); NAV=['island']; setTimeout(()=>setIsle(k==='store'?2:1,true),30); }
  else if(k==='comm'){ showOnly('comm'); NAV=['island','comm']; openComm(); } 
  else if(k==='emo'){ openEmo(); showOnly('emo'); NAV=['island','emo']; }
  else { SM='home'; openSettings.keep=true; openSettings(); showOnly('settings'); NAV=['island','settings']; }
  setTimeout(buildTabbars,420); }
buildTabbars();


/* ---------- 보호자 캐릭터 ---------- */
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
S.me={name:'',id:'',p:GP()}; let PC=null, pcTab='basic';
function openProfile(){ PC=Object.assign(GP(),JSON.parse(JSON.stringify(S.me.p))); $('pfName').value=S.me.name||S.guardian||''; $('pfId').value=S.me.id; $('pfErr').textContent=''; drawPf(); drawPc(); }
function drawPf(){ const c=$('pfCard'); c.innerHTML=`<div class="av">${renderP(S.me.p)}</div><div><b></b><small></small></div>`;
  c.querySelector('b').textContent=S.me.name||'보호자'; c.querySelector('small').textContent=S.me.id?'@'+S.me.id:'아이디를 만들어 주세요'; }
function drawPc(){
  $('pcPrev').innerHTML=renderP(PC);
  const T=[['basic','기본'],['face','얼굴'],['hair','머리'],['cloth','옷'],['acc','소품']];
  $('pcTabs').innerHTML=T.map(([k,n])=>`<button class="tab${pcTab===k?' on':''}" data-k="${k}">${n}</button>`).join('');
  $('pcTabs').querySelectorAll('.tab').forEach(b=>b.onclick=()=>{pcTab=b.dataset.k;drawPc();});
  const p=$('pcPanel'); p.innerHTML='';
  const row=(title,arr,key)=>{ h3(p,title); const c=div('chips'); arr.forEach(([v,n])=>{const b=chip(n,(PC[key]||'')===v,()=>{PC[key]=v; drawPc();});b.classList.add('pk');c.appendChild(b);}); p.appendChild(c); };
  const sws=(title,arr,key)=>{ h3(p,title); const w=div('sws'); arr.forEach(cl=>{const b=document.createElement('button');b.className='sw'+(PC[key]===cl?' on':'');b.style.background=cl;b.onclick=()=>{PC[key]=cl;drawPc();};w.appendChild(b);}); p.appendChild(w); };
  if(pcTab==='basic'){ h3(p,'방향'); { const c=div('chips'); [['정면',false],['옆모습',true]].forEach(([n,v])=>{const b=chip(n,!!PC.side===v,()=>{PC.side=v;drawPc();});b.classList.add('pk');c.appendChild(b);}); p.appendChild(c); } row('키',[['short','작은 편'],['mid','보통'],['tall','큰 편']],'tall'); sws('피부색',SKIN,'skin'); }
  if(pcTab==='face'){ row('표정',FACE,'face'); }
  if(pcTab==='hair'){ row('머리 모양',HAIRS,'hair'); sws('머리 색',HAIRC,'hairC'); row('모자',HATS,'hat'); }
  if(pcTab==='cloth'){ row('옷',OUTFIT,'outfit'); sws('옷 색',CLOTH,'cloth'); row('무늬',PAT,'pat'); }
  if(pcTab==='acc'){ row('들고 있는 것',HOLD,'hold'); h3(p,'목도리'); const c=div('chips'); [['두르기',true],['안 함',false]].forEach(([n,v])=>{const b=chip(n,!!PC.scarf===v,()=>{PC.scarf=v;drawPc();});b.classList.add('pk');c.appendChild(b);}); p.appendChild(c); }
  if(pcTab==='hair'){ row('머리 모양',HAIRS,'hair'); sws('머리 색',HAIRC,'hairC'); }
  if(pcTab==='cloth'){ row('옷',OUTFIT,'outfit'); sws('옷 색',CLOTH,'cloth'); }
}
$('pcRand').onclick=()=>{ PC={skin:pick(SKIN),hair:pick(HAIRS)[0],hairC:pick(HAIRC),outfit:pick(OUTFIT)[0],cloth:pick(CLOTH),pat:pick(PAT)[0],hat:pick(HATS)[0],face:pick(FACE)[0],hold:pick(HOLD)[0],scarf:Math.random()<.3,side:Math.random()<.5,tall:pick(['short','mid','tall'])}; drawPc(); };
$('pfSave').onclick=()=>{ document.activeElement.blur&&document.activeElement.blur(); setTimeout(()=>{
  const n=$('pfName').value.trim(), id=$('pfId').value.trim();
  if(!n){ $('pfErr').textContent='이름을 적어 주세요.'; return; }
  if(!/^[a-zA-Z][a-zA-Z0-9_.]{2,15}$/.test(id)){ $('pfErr').textContent='아이디는 영문으로 시작해 3~16자로 적어 주세요.'; return; }
  S.me={name:n,id:id.toLowerCase(),p:PC}; S.guardian=n; $('pfErr').textContent=''; drawPf(); toast('프로필을 저장했어요'); },30); };

/* ---------- 설정 ---------- */
let ST=null;
const HIDE=['작별 직전의 순간','투병, 아픔이 담긴 사진','채팅 대화 내역','영상','음성녹음','괜찮아요. 모두 볼게요.'];
function openSettings(){ if(!openSettings.keep) SM='list'; openSettings.keep=false; const pet=S.pets[S.stPet||0]; ST=pet?JSON.parse(JSON.stringify({star:Object.assign({on:false,date:'',later:false,letter:'',vis:'me',img:null},pet.star?{...pet.star,date:pet.star.date?ymd(new Date(pet.star.date)):''}:{}),calm:pet.cfg?.calm??55,hide:pet.cfg?.hide||[],dates:pet.cfg?.dates||[{n:'',d:'',t:''}],recall:pet.cfg?.recall??true})):null; drawSt(); }
const CALM=[[10,'파도처럼 밀려와요'],[30,'자주 울컥해요'],[55,'괜찮다가도 그리워요'],[80,'조금 잔잔해요'],[100,'편안히 떠올려요']];
let SM='list';
function drawSt(){
  const b=$('stBody'); const pet=S.pets[S.stPet||0];
  $('settings').classList.toggle('editing',SM==='edit'&&!!pet); $('stSave').onclick=null;
  if(SM==='list'||!pet){ SM='list'; $('settings').classList.remove('editing'); b.innerHTML='<h2 class="st-title">나의 섬에 있는 동물들을<br>편집해 보세요.</h2><div class="pets-list" id="petsRow"></div><p class="sc-d" style="margin:10px 4px 0">아이 코드를 가족에게 보내면 공동 보호자로 함께 기록할 수 있어요.</p><div style="height:130px"></div>'; drawPetsRow(); b.scrollTop=0; return; }
  const nm=pet.name, eul=(nm.charCodeAt(nm.length-1)-0xAC00)%28?'을':'를';
  b.innerHTML=`<div class="ed-who"><span class="av">${render(pet.dog,'edw')}</span><div><b class="pn"></b><button class="ed-info" id="stInfo">기본 정보 고치기 ›</button></div></div>
  <h2 class="st-title">기록을 어떻게<br>마주하고 싶으신가요?</h2>
  <div class="sc"><div class="sc-h"><span class="n">1</span><span class="pn-q"></span></div>
    <div class="calm" id="stCalm">${CALM.map(([v,t])=>`<button class="cm${ST.calm===v?' on':''}" data-v="${v}"><i style="--o:${v/100}"></i>${t}</button>`).join('')}</div>
    <p class="sc-d">마음이 아플수록 사진을 흐릿하게 보여 드려요. 언제든 바꿀 수 있어요.</p>
    <div class="st-prev" id="stPrev"></div></div>
  <div class="sc"><div class="sc-h"><span class="n">2</span><span>아직 보고 싶지 않은 추억은 가려 둘게요</span></div>
    <div class="tg-list" id="stHide">${HIDE.slice(0,5).map((h,i)=>`<label class="tg"><span>${h}</span><input type="checkbox" data-i="${i}" ${ST.hide.includes(i)?'checked':''}><i></i></label>`).join('')}</div>
    <p class="sc-d">켜 둔 항목은 앨범과 리캡에서 보이지 않아요.</p></div>
  <div class="sc"><div class="sc-h"><span class="n">3</span><span>특별히 기억하고 싶은 날</span></div>
    <div id="stDates"></div><button class="dt-add" id="stAdd">+ 날짜 추가하기</button></div>
  <div class="sc"><label class="tg big"><span>기억하는 날이 다가오면<br><small>그날에 어울리는 추억을 먼저 보여 드려요</small></span><input type="checkbox" id="stRecall" ${ST.recall?'checked':''}><i></i></label></div>
  <div class="sc"><div class="sc-h"><span class="n">5</span><span class="pn-s"></span></div>
    <button class="star-btn${ST.star.on?' on':''}" id="stStar">${ST.star.on?'★':'☆'} <span class="pn-st"></span></button>
    <div class="star-box" id="stStarBox" ${ST.star.on?'':'hidden'}>
      <div class="note">그동안 함께 남긴 사진과 기록은 그대로 남아 있어요. <span class="pn"></span>의 섬은 밤하늘 아래 별이 뜬 섬으로 바뀌어요.</div>
      <div class="rg-l" style="margin:4px 0 0">언제 별이 되었나요?</div>
      <div style="display:flex;gap:10px;align-items:center"><input type="date" class="dt-d" id="stStarD" style="flex:1" value="${ST.star.date||''}"><label class="rg-chk" style="margin:0;font-size:13px"><input type="checkbox" id="stStarLater" ${ST.star.later?'checked':''}><i></i>나중에 적을게요</label></div>
      <div class="rg-l" style="margin:4px 0 0"><span class="pn"></span>에게 마지막 편지를 남겨 주세요.</div>
      <div class="lt"><b><span class="pn"></span>에게</b><textarea id="stLetter" maxlength="2000" placeholder="하고 싶었던 말을 천천히 적어 주세요."></textarea>${ST.star.img?`<img class="lt-img" src="${ST.star.img}">`:''}
        <div class="lt-f"><label for="stLtImg">🖼 사진 붙이기</label><input type="file" id="stLtImg" accept="image/*" hidden><span id="stLtN">0 / 2000</span></div></div>
      <p class="sc-d" style="margin:0">지금 쓰기 어렵다면 비워 두셔도 돼요. 언제든 이 화면에서 쓸 수 있어요.</p>
      <div class="rg-l" style="margin:4px 0 0">편지는 누가 볼 수 있나요?</div>
      <div class="opts two" style="margin:0"><button class="opt${ST.star.vis!=='fam'?' on':''}" data-vis="me">나만 볼게요</button><button class="opt${ST.star.vis==='fam'?' on':''}" data-vis="fam">함께 기억하는<br>가족도 볼 수 있어요</button></div>
    </div></div>
  <button class="st-del" id="stDel">나의 섬에서 지우기</button>
  <div style="height:190px"></div>`;
  b.scrollTop=0; $('stInfo').onclick=()=>{ NAV=['island','settings']; openReg(pet); };
  b.querySelector('.pn-q').textContent=`${nm}${eul} 떠올리면 지금 마음은 어떤가요?`;
  b.querySelectorAll('.pn').forEach(e=>e.textContent=nm);
  b.querySelector('.pn-s').textContent=`${nm}${JS.ga(nm)} 별이 되었다면 알려 주세요. 마음이 준비되었을 때 눌러도 괜찮아요.`;
  b.querySelector('.pn-st').textContent=`${nm}${JS.ga(nm)} 별이 되었어요`;
  $('stLetter').value=ST.star.letter||''; $('stLtN').textContent=`${(ST.star.letter||'').length} / 2000`;
  $('stLetter').oninput=()=>{ ST.star.letter=$('stLetter').value; $('stLtN').textContent=`${ST.star.letter.length} / 2000`; };
  $('stStar').onclick=()=>{ ST.star.on=!ST.star.on; $('stStar').classList.toggle('on',ST.star.on); $('stStar').firstChild.textContent=ST.star.on?'★ ':'☆ '; $('stStarBox').hidden=!ST.star.on; };
  $('stStarD').onchange=e=>ST.star.date=e.target.value; $('stStarLater').onchange=e=>{ ST.star.later=e.target.checked; $('stStarD').disabled=e.target.checked; };
  $('stLtImg').onchange=e=>{ const f=e.target.files[0]; if(!f)return; ST.star.img=URL.createObjectURL(f); drawSt(); };
  b.querySelectorAll('[data-vis]').forEach(o=>o.onclick=()=>{ ST.star.vis=o.dataset.vis; b.querySelectorAll('[data-vis]').forEach(x=>x.classList.toggle('on',x===o)); });
  b.querySelectorAll('.sp').forEach((c,i)=>{ c.querySelector('b').textContent=S.pets[i].name; c.onclick=()=>{S.stPet=i;openSettings.keep=true;openSettings();}; });
  const pv=$('stPrev'); const ph=S.photos.slice(0,4); for(let i=0;i<4;i++){ const d=document.createElement('div'); if(ph[i]) d.style.backgroundImage=`url("${ph[i]}")`; pv.appendChild(d); }
  const upd=()=>{ const bl=((100-ST.calm)/100*8).toFixed(1)+'px'; pv.querySelectorAll('div').forEach(d=>d.style.filter=`blur(${bl})`); };
  $('stCalm').querySelectorAll('.cm').forEach(c=>c.onclick=()=>{ ST.calm=+c.dataset.v; $('stCalm').querySelectorAll('.cm').forEach(x=>x.classList.toggle('on',x===c)); upd(); }); upd();
  $('stHide').querySelectorAll('input').forEach(c=>c.onchange=()=>{ const i=+c.dataset.i; ST.hide=ST.hide.filter(x=>x!==i&&x!==5); if(c.checked) ST.hide.push(i); });
  drawDates();
  $('stAdd').onclick=()=>{ ST.dates.push({n:'',d:'',t:''}); drawDates(); };
  $('stRecall').onchange=e=>ST.recall=e.target.checked;
  $('stSave').onclick=()=>{ document.activeElement.blur&&document.activeElement.blur(); setTimeout(()=>{ const was=pet.star&&pet.star.on; pet.cfg=JSON.parse(JSON.stringify(ST)); const st=ST.star;
    pet.star=st.on?{on:true,date:st.date&&!st.later?new Date(st.date):null,letter:st.letter,vis:st.vis,img:st.img,later:st.later}:null; pet.where=st.on?'star':'with';
    applyBlur(); drawPets(); SM='list'; drawSt(); if(st.on&&!was){ setBg('moon'); toast(`${nm}의 섬에 별이 떴어요`); } else toast('저장했어요'); },30); };
  $('stDel').onclick=()=>{ $('stMsg').innerHTML=''; const t=document.createElement('span'); t.textContent=`${nm}${eul} 나의 섬에서 지울까요?`; $('stMsg').appendChild(t); $('stMsg').insertAdjacentHTML('beforeend','<br><small style="color:#AF9083;font-size:13px">앨범과 기록은 책장에 그대로 남아요.</small>'); $('stModal').classList.add('on'); };
}
const DTYPE=['사진','내가 남긴 글','모두'];
function drawDates(){ const w=$('stDates'); w.innerHTML='';
  ST.dates.forEach((d,i)=>{ const r=div('dt-card'); r.innerHTML=`<div class="dt-top"><input class="dt-n" placeholder="어떤 날인가요? (예: 기일)" maxlength="12"><button class="dt-x" aria-label="삭제">×</button></div><input class="dt-d" type="date"><div class="dt-q">어떤 기록을 보고 싶으신가요?</div><div class="dt-t">${DTYPE.map(t=>`<button class="seg${d.t===t?' on':''}">${t}</button>`).join('')}</div>`;
    const n=r.querySelector('.dt-n'), dd=r.querySelector('.dt-d'); n.value=d.n; dd.value=d.d;
    n.oninput=()=>d.n=n.value; dd.onchange=()=>d.d=dd.value;
    r.querySelectorAll('.seg').forEach(b=>b.onclick=()=>{ d.t=b.textContent; r.querySelectorAll('.seg').forEach(x=>x.classList.toggle('on',x===b)); });
    r.querySelector('.dt-x').onclick=()=>{ ST.dates.splice(i,1); if(!ST.dates.length) ST.dates.push({n:'',d:'',t:''}); drawDates(); };
    w.appendChild(r); }); }
$('stNo').onclick=()=>$('stModal').classList.remove('on');
$('stYes').onclick=()=>{ const i=S.stPet||0; const pet=S.pets[i]; S.pets.splice(i,1); S.stPet=0; $('stModal').classList.remove('on'); drawPets(); toast(`${pet.name}${eunneun(pet.name)} 섬을 떠났어요`); SM='list'; openSettings(); };
function applyBlur(){ const pet=S.pets[0]; const v=pet&&pet.cfg?pet.cfg.calm:100; document.documentElement.style.setProperty('--pblur',Math.max(2,(100-v)/100*8).toFixed(1)+'px'); }
document.querySelectorAll('[data-tabhome]').forEach(b=>b.onclick=()=>{ if(b.closest('#settings')){ if(SM==='edit'){ SM='list'; drawSt(); return; } if(SM==='list'){ SM='home'; drawSt(); return; } } if(b.closest('#profile')){ SM='home'; openSettings.keep=true; openSettings(); showOnly('settings'); NAV=['island','settings']; return; } tabGo('isle'); });


/* ---------- 사운드 ---------- */
const BGM=new Audio('/snd/bgm.mp3'); BGM.loop=true; BGM.volume=.35;
const CLK='/snd/click.mp3'; let musicOn=true, bgmStarted=false;
function clickSnd(){ try{ const a=new Audio(CLK); a.volume=.5; a.play().catch(()=>{}); }catch(e){} }
function startBgm(){ if(bgmStarted||!musicOn) return; bgmStarted=true; BGM.play().then(()=>$('music').classList.add('on')).catch(()=>{bgmStarted=false;}); }
document.addEventListener('click',e=>{ if(e.target.closest('button,label,.pet,.book,.mc,.tile,.ph-it,.opt,.chip,.av-card,.cm-row,[data-go]')) clickSnd(); startBgm(); },true);
$('music').onclick=e=>{ e.stopPropagation(); musicOn=!musicOn; if(musicOn){ BGM.play().catch(()=>{}); bgmStarted=true; } else BGM.pause(); $('music').classList.toggle('on',musicOn); };


/* ---------- 앨범 흐리게 토글 ---------- */
$('avSoft').onchange=e=>{ applyBlur(); $('albumView').classList.toggle('soft',e.target.checked); };

/* ---------- 기억의 집 ---------- */
let RMF='all', RMD=null;
function openRoom(){ showOnly('room'); NAV=['island','room']; $('rmQ').value=''; RMD=null; RMF='all'; drawRmChips(); $('rmRes').innerHTML=''; $('rmTip').style.display=''; setTimeout(()=>$('rmTip').style.display='none',4000); }
$('houseSlide').querySelector('.house-hit').onclick=e=>{ e.stopPropagation(); const h=$('houseSlide').querySelector('.hint'); if(!h.classList.contains('pop')){ h.classList.add('pop'); h.textContent=''; h.innerHTML='그동안 저장한 리캡과 글을 이 집에 보관해 두었어요.<br><b>한 번 더 누르면 집 안으로 들어가요.</b>'; return; } h.classList.remove('pop'); h.innerHTML='집을 터치해서 안으로 들어가보세요.<br>그동안 저장한 사진과 글을 볼 수 있어요.'; openRoom(); };
$('houseSlide').querySelector('.store-btn').onclick=e=>{ e.stopPropagation(); $('houseSlide').querySelector('.house-hit').click(); };
function drawRmChips(){ const c=$('rmChips'); c.innerHTML='';
  const F=[['all','전체'],['album','앨범'],['msg','메시지'],['mood','마음 기록'],['scrap','저장한 글']].concat(S.pets.map((p,i)=>['pet'+i,p.name]));
  F.forEach(([k,n])=>{ const b=chip(n,RMF===k,()=>{RMF=k;drawRmChips();rmSearch();}); c.appendChild(b); });
  if(RMD){ const b=chip(`📅 ${RMD} ✕`,true,()=>{RMD=null;drawRmChips();rmSearch();}); c.prepend(b); } }
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function allItems(){ const it=[];
  S.books.forEach(b=>it.push({k:'album',pet:b.pet,t:b.title,sub:`앨범 · 사진 ${b.photos.length}장`,txt:b.title+' '+b.photos.map(p=>p.cap).join(' '),d:b.made,th:b.photos[0]&&b.photos[0].u,go:()=>openAlbum(b)}));
  (S.myPosts||[]).forEach(p=>it.push({k:'msg',pet:S.pets[0],t:p.t||'그림 메시지',sub:`${COMMS[p.c].n}에 남긴 메시지`,txt:p.t,d:p.d,th:p.img,emoji:'💌',go:()=>{openComm();panComm(p.c);}}));
  (S.moods||[]).forEach(m=>it.push({k:'mood',t:m.line||`${MTXT[m.m]} 마음`,sub:'마음 기록',txt:(m.line||'')+MTXT[m.m],d:m.d,thImg:`/img/${m.m}.png`,go:()=>openDiary()}));
  Object.values(POSTS).flat().filter(p=>p.bm).forEach(p=>it.push({k:'scrap',t:p.t,sub:`${p.who}님의 글 · 저장함`,txt:p.t+p.who,d:p.d||new Date(),emoji:'🔖',go:()=>openFeed(p.c)}));
  return it; }
function rmSearch(){ const q=$('rmQ').value.trim(); const r=$('rmRes'); r.innerHTML='';
  let it=allItems();
  if(RMF.startsWith('pet')) it=it.filter(x=>x.pet===S.pets[+RMF.slice(3)]); else if(RMF!=='all') it=it.filter(x=>x.k===RMF);
  if(q) it=it.filter(x=>(x.txt||'').includes(q)||(x.t||'').includes(q));
  if(RMD) it=it.filter(x=>x.d&&ymd(x.d)===RMD);
  if(!q&&!RMD&&RMF==='all'&&!it.length){ r.innerHTML='<div class="rm-empty">아직 보관한 추억이 없어요.<br>섬에서 아이를 눌러 첫 앨범을 만들어 보세요.</div>'; return; }
  if(!it.length){ r.innerHTML='<div class="rm-empty">찾는 추억이 없어요. 다른 말로 찾아볼까요?</div>'; return; }
  it.sort((a,b)=>(b.d||0)-(a.d||0)).slice(0,30).forEach(x=>{ const b=document.createElement('button'); b.className='rr';
    b.innerHTML=`<span class="th"></span><span><b></b><small></small></span><span class="tag2">${{album:'앨범',msg:'메시지',mood:'마음',scrap:'저장'}[x.k]}</span>`;
    const th=b.querySelector('.th'); if(x.th) th.style.backgroundImage=`url("${x.th}")`; else if(x.thImg) th.innerHTML=`<img src="${x.thImg}" style="width:36px">`; else th.textContent=x.emoji||'📁';
    b.querySelector('b').textContent=x.t; b.querySelector('small').textContent=`${x.sub}${x.d?' · '+ymd(x.d).replace(/-/g,'.'):''}`; b.onclick=x.go; r.appendChild(b); }); }
$('rmQ').oninput=rmSearch; $('rmQ').onfocus=rmSearch; $('rmGo').onclick=rmSearch;
$('rmCal').onclick=()=>{ const d=$('rmDate'); try{ d.showPicker(); }catch(e){ d.click(); } };
$('rmDate').onchange=e=>{ RMD=e.target.value||null; drawRmChips(); rmSearch(); };
$('shelfHit').onclick=()=>{ openShelf(); NAV=['island','room','shelf']; };

/* ---------- 돌탑 꽃 & 카드 ---------- */
const STONE_FL={}; let CARD_I=0;
function drawStoneFl(){ const w=$('cmFl'); w.innerHTML=''; const iw=340*1650/628;
  Object.entries(STONE_FL).forEach(([k,arr])=>arr.forEach(f=>{ const d=div('stone-fl'); d.style.left=(STONE_X[k]*iw+f.dx-35)+'px'; d.style.top=(f.y)+'px'; d.style.animationDelay=f.dl+'s'; d.innerHTML=`<img src="${f.src}" alt="">`; w.appendChild(d); })); }
function drawCard(){ const list=POSTS[CM]; const c=$('cmCard'); if(!list||!list.length){ c.innerHTML='<p style="margin:4px 0">아직 남겨진 메시지가 없어요.<br>첫 꽃을 놓아 주세요.</p>'; return; }
  CARD_I=Math.min(CARD_I,list.length-1); const p=list[CARD_I]; const d=p.d||new Date(Date.now()-3600e3*(CARD_I+1));
  const hh=d.getHours(), ap=hh<12?'am':'pm';
  c.innerHTML=`<div class="who"><div class="av">${p.drawing?`<img src="${p.drawing}">`:(p.me?renderP(S.me.p):render(p.dog,'cc'))}</div><div><b></b><small>${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 / ${(hh%12)||12}:${String(d.getMinutes()).padStart(2,'0')} ${ap}</small></div></div><p></p>
   <div class="ic"><span class="nav">${CARD_I+1} / ${list.length} · 눌러서 모두 보기</span>
   <button class="bm${p.bm?' on':''}" aria-label="저장"><svg viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4-6 4z" fill="none" stroke="#D99B82" stroke-width="1.8" stroke-linejoin="round"/></svg></button>
   <button class="lk${p.on?' on':''}" aria-label="좋아요"><svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10C19.5 15.4 12 20 12 20z" fill="none" stroke="#D99B82" stroke-width="1.8" stroke-linejoin="round"/></svg></button>
   <button class="sh" aria-label="공유"><svg viewBox="0 0 24 24" fill="none" stroke="#D99B82" stroke-width="1.8"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/></svg></button></div>`;
  c.querySelector('b').textContent=p.who; c.querySelector('p').textContent=p.t;
  c.querySelector('.bm').onclick=e=>{ e.stopPropagation(); p.bm=!p.bm; p.c=CM; S.stat.scrap+=p.bm?1:-1; drawCard(); toast(p.bm?'기억의 집에 저장했어요':'저장을 취소했어요'); };
  c.querySelector('.lk').onclick=e=>{ e.stopPropagation(); p.on=!p.on; p.l+=p.on?1:-1; S.stat.like+=p.on?1:-1; drawCard(); };
  c.querySelector('.sh').onclick=e=>{ e.stopPropagation(); try{navigator.clipboard.writeText(p.t);toast('메시지를 복사했어요');}catch(_){toast('공유 준비 중이에요');} };
}
$('cmCard').onclick=()=>openFeed(CM);
let swX=null; $('cmCard').addEventListener('touchstart',e=>swX=e.touches[0].clientX,{passive:true});
$('cmCard').addEventListener('touchend',e=>{ if(swX==null)return; const dx=e.changedTouches[0].clientX-swX; swX=null; if(Math.abs(dx)>40){ const n=POSTS[CM].length; CARD_I=(CARD_I+(dx<0?1:-1)+n)%n; drawCard(); e.preventDefault(); } });
$('cmLeave').onclick=()=>openLeave();

/* ---------- 꽃 그리기 ---------- */
const PENS=['#F2A7A0','#F6D27A','#C9B3E6','#9BB073','#D99B82','#4A423C']; let pen=PENS[0], drew=false;
function openLeave(){ go('leave'); $('lvNick').value=S.me.name||S.guardian||''; $('lvMsg').value=''; setupCv(); }
function setupCv(){ const cv=$('cv'); const r=cv.getBoundingClientRect(); const dpr=window.devicePixelRatio||1; cv.width=r.width*dpr; cv.height=r.height*dpr;
  const x=cv.getContext('2d'); x.scale(dpr,dpr); x.lineCap='round'; x.lineJoin='round'; drew=false; $('cvPh').style.display='';
  $('pens').innerHTML=PENS.map(c=>`<button class="pen-c${c===pen?' on':''}" style="background:${c}" data-c="${c}"></button>`).join('')+'<button class="clr">다시 그리기</button>';
  $('pens').querySelectorAll('.pen-c').forEach(b=>b.onclick=()=>{pen=b.dataset.c;$('pens').querySelectorAll('.pen-c').forEach(o=>o.classList.toggle('on',o===b));});
  $('pens').querySelector('.clr').onclick=()=>{ x.clearRect(0,0,cv.width,cv.height); drew=false; $('cvPh').style.display=''; };
  let dn=false,lx,ly; const pos=e=>{const b=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return [t.clientX-b.left,t.clientY-b.top];};
  const st=e=>{dn=true;[lx,ly]=pos(e);$('cvPh').style.display='none';e.preventDefault();};
  const mv=e=>{ if(!dn)return; const [nx,ny]=pos(e); x.strokeStyle=pen; x.lineWidth=pen==='#4A423C'?3:7; x.beginPath(); x.moveTo(lx,ly); x.lineTo(nx,ny); x.stroke(); lx=nx;ly=ny; drew=true; e.preventDefault(); };
  const en=()=>dn=false;
  cv.onmousedown=st; cv.onmousemove=mv; window.addEventListener('mouseup',en); cv.ontouchstart=st; cv.ontouchmove=mv; cv.ontouchend=en; }
$('lvSave').onclick=()=>{ document.activeElement.blur&&document.activeElement.blur(); setTimeout(()=>{
  const nick=$('lvNick').value.trim(), msg=$('lvMsg').value.trim();
  if(!drew&&!msg){ toast('꽃을 그리거나 메시지를 남겨 주세요'); return; }
  if(!nick){ toast('닉네임을 적어 주세요'); $('lvNick').focus(); return; }
  let src=null; if(drew){ const cv=$('cv'); src=trimCanvas(cv); (STONE_FL[CM]=STONE_FL[CM]||[]).push({src,dx:(Math.random()*2-1)*80,y:240+Math.random()*25,dl:-Math.random()*3}); S.stat.flower++; }
  const post={who:nick,pet:S.pets[0]?S.pets[0].name:'',t:msg||'꽃을 놓고 갑니다.',l:0,on:false,img:null,drawing:src,me:!src,dog:S.pets[0]?S.pets[0].dog:JSON.parse(JSON.stringify(PET_PRESETS[1][2])),ago:'방금',d:new Date(),c:CM};
  POSTS[CM].unshift(post); (S.myPosts=S.myPosts||[]).push({t:post.t,c:CM,d:post.d,img:src}); CARD_I=0;
  back(); setTimeout(()=>{ panComm(CM); toast('돌탑에 꽃과 메시지를 놓았어요'); },350); },30); };
function trimCanvas(cv){ const x=cv.getContext('2d'); const {width:w,height:h}=cv; const d=x.getImageData(0,0,w,h).data; let x0=w,y0=h,x1=0,y1=0;
  for(let y=0;y<h;y+=2)for(let i=0;i<w;i+=2){ if(d[(y*w+i)*4+3]>10){ if(i<x0)x0=i; if(i>x1)x1=i; if(y<y0)y0=y; if(y>y1)y1=y; } }
  const pad=8; x0=Math.max(0,x0-pad); y0=Math.max(0,y0-pad); x1=Math.min(w,x1+pad); y1=Math.min(h,y1+pad);
  const c=document.createElement('canvas'); c.width=x1-x0; c.height=y1-y0; c.getContext('2d').drawImage(cv,x0,y0,c.width,c.height,0,0,c.width,c.height); return c.toDataURL('image/png'); }

/* ---------- 오늘의 쪽지: 감정 다이어리 + AI ---------- */
S.moods=[]; S.stat={like:0,scrap:0,flower:0}; let AI_CACHE=null, aiNS=null;
(async()=>{ try{ if(window.claude&&claude.use) aiNS=await claude.use('sample'); }catch(e){ aiNS=null; } })();
function notis(){ const t=new Date(), L=[]; const day=864e5;
  const near=(d)=>{ if(!d) return null; const x=new Date(t.getFullYear(),d.getMonth(),d.getDate()); let df=Math.round((x-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/day); if(df<-183)df+=365; if(df>183)df-=365; return Math.abs(df)<=7?df:null; };
  const when=df=>df===0?'오늘':df>0?`${df}일 뒤`:`${-df}일 전`;
  S.pets.forEach(p=>{ const n=p.name;
    const sd=p.star&&p.star.date?new Date(p.star.date):null; const a=near(sd);
    if(a!==null) L.push({ic:'⭐',t:`${when(a)}는 ${n}${JS.ga(n)} 별이 된 날이에요`,s:'함께한 순간들을 천천히 다시 꺼내 볼까요?',go:()=>{closeDiary();openPetShelf(p);}});
    const b=near(p.met&&!p.yearOnly?new Date(p.met):null);
    if(b!==null) L.push({ic:'🌱',t:`${when(b)}는 ${n}${JS.wa(n)} 처음 만난 날이에요`,s:'그날의 추억 모음을 먼저 보여 드릴게요.',go:()=>{closeDiary();openPetShelf(p);}}); });
  const st=S.stat||{}; const r=(st.like||0)+(st.flower||0);
  if(S.commMine||r) L.push({ic:'💬',t:'함께 기억하는 섬에서 마음이 도착했어요',s:'내가 남긴 글에 다른 보호자들이 공감을 남겼어요.',go:()=>{closeDiary();tabGo('comm');}});
  return L; }
function syncMail(){ const n=1+notis().length; const e=$('mailN'); if(!e) return; e.textContent=n; e.classList.toggle('on',!S.mailSeen); }
function openDiary(){ $('dDim').classList.add('on'); $('diary').classList.add('on'); S.mailSeen=true; syncMail();
  const L=notis(); $('ntT').textContent=`오늘의 알림 (${L.length+1})`; const box=$('ntList'); box.innerHTML='';
  L.forEach(x=>{ const b=document.createElement('button'); b.className='nt-it'; b.innerHTML='<span class="ic"></span><span><b></b><small></small></span>'; b.querySelector('.ic').textContent=x.ic; b.querySelector('b').textContent=x.t; b.querySelector('small').textContent=x.s; b.onclick=x.go; box.appendChild(b); });
  drawDiary(); if(!AI_CACHE) runAI(); else drawAI(AI_CACHE); }
$('ntMood').onclick=()=>{ closeDiary(); if(NAV[NAV.length-1]!=='island') tabGo('isle'); setTimeout(openMood,200); };
function closeDiary(){ $('dDim').classList.remove('on'); $('diary').classList.remove('on'); }
$('dyX').onclick=closeDiary;
$('pvBday').onclick=()=>{ if(!S.pets.length){toast('먼저 아이를 등록해 주세요');return;} closeDiary(); tabGo('isle'); setTimeout(()=>checkAnniv('bday'),500); };
$('pvStar').onclick=()=>{ if(!S.pets.length){toast('먼저 아이를 등록해 주세요');return;} closeDiary(); tabGo('isle'); setTimeout(()=>checkAnniv('star'),500); }; $('dDim').onclick=closeDiary;
$('dySave').onclick=()=>{ document.activeElement.blur&&document.activeElement.blur(); setTimeout(()=>{ const t=$('dyLine').value.trim(); if(!t)return;
  S.moods.push({m:MOOD||PREV_MOOD||'cloud',line:t,d:new Date()}); $('dyLine').value=''; drawDiary(); toast('마음 한 줄을 남겼어요'); AI_CACHE=null; runAI(); },30); };
function drawDiary(){
  const days=['일','월','화','수','목','금','토']; const w=$('dyWeek'); w.innerHTML='';
  for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); const m=[...S.moods].reverse().find(x=>ymd(x.d)===ymd(d));
    w.insertAdjacentHTML('beforeend',`<div>${m?`<img src="/img/${m.m}.png" alt="">`:'<span class="no" style="display:block"></span>'}${i===0?'오늘':days[d.getDay()]}</div>`); }
  $('dyStats').innerHTML=`<div><b>${S.moods.length}</b><span>마음 기록</span></div><div><b>${S.books.length}</b><span>앨범</span></div><div><b>${S.stat.like+S.stat.scrap}</b><span>공감·저장</span></div><div><b>${S.stat.flower}</b><span>놓은 꽃</span></div>`;
  const l=$('dyList'); l.innerHTML=''; S.moods.slice(-5).reverse().forEach(m=>{ const e=document.createElement('div'); e.innerHTML=`<small>${m.d.getMonth()+1}.${m.d.getDate()} ${MTXT[m.m]}</small>`; e.append(m.line||''); l.appendChild(e); }); }
const ACTS={album:{e:'📷',go:()=>{closeDiary();openAlbumNew(S.pets[0]);}},comm:{e:'🌼',go:()=>{closeDiary();tabGo('comm');}},room:{e:'🏠',go:()=>{closeDiary();openRoom();}},
  island:{e:'🐾',go:()=>{closeDiary();}},diary:{e:'✏️',go:()=>$('dyLine').focus()},rest:{e:'🍵',go:()=>{closeDiary();toast('오늘은 천천히 쉬어 가요');}},walk:{e:'🌿',go:()=>{closeDiary();toast('잠깐 바깥 공기를 마셔 보세요');}},help:{e:'☎️',go:()=>toast('자살예방상담전화 109 · 정신건강상담 1577-0199')}};
function digest(){ const pet=S.pets[0]; return { pet:pet?{name:pet.name,metDaysAgo:pet.met?daysSince(pet.met):null,memo:pet.memo||''}:null,
  recentMoods:S.moods.slice(-14).map(m=>({date:ymd(m.d),mood:MTXT[m.m],line:m.line||''})), todayMood:MOOD?MTXT[MOOD]:null,
  albums:S.books.map(b=>({title:b.title,photos:b.photos.length,date:ymd(b.made)})), likes:S.stat.like, scraps:S.stat.scrap, flowers:S.stat.flower,
  hiddenTopics:(pet&&pet.cfg&&pet.cfg.hide||[]).map(i=>HIDE[i]), calmLevel:pet&&pet.cfg?pet.cfg.calm:null,
  specialDates:(pet&&pet.cfg&&pet.cfg.dates||[]).filter(d=>d.d).map(d=>({name:d.n,date:d.d})) }; }
function fallbackAI(){ const D=digest(); const name=D.pet?D.pet.name:'아이'; const last=S.moods[S.moods.length-1]; const mm=MOOD||(last&&last.m);
  const sad=['rain','moon'].includes(mm);
  const todos=sad?[{action:'diary',title:'마음을 한 줄로 적어 보기',why:'말로 꺼내는 것만으로도 조금 가벼워질 수 있어요'},{action:'rest',title:'따뜻한 차 한 잔과 쉬어 가기',why:'오늘은 애쓰지 않아도 괜찮아요'},{action:'comm',title:'같은 마음의 보호자들과 꽃 나누기',why:'혼자가 아니라는 걸 느낄 수 있어요'}]
   :[{action:'album',title:`${name}의 사진으로 앨범 엮기`,why:'좋았던 장면을 한 권에 모아 두면 언제든 꺼내 볼 수 있어요'},{action:'walk',title:`${name}${wa(name)} 걷던 길 산책하기`,why:'익숙한 길에서 좋은 기억이 떠오를지도 몰라요'},{action:'comm',title:'돌탑에 꽃 한 송이 그려 놓기',why:'다른 보호자에게 작은 위로가 돼요'}];
  return {greeting:sad?`오늘은 ${name}${eunneun(name)} 많이 그리운 날이네요.`:`오늘도 ${name}${wa(name)}의 기억을 찾아와 주셨네요.`,insight:S.moods.length?`최근 ${S.moods.length}번의 마음 기록 중 '${MTXT[mm]||'잔잔한'}' 마음이 가장 가까이 있어요.`:'마음 기록이 쌓이면 흐름을 함께 살펴 드릴게요.',todos,src:'basic'}; }
async function runAI(){ const box=$('dyAi'); box.innerHTML='<div class="dy-t">오늘 해 보면 좋을 일</div><div class="ai-load"><i></i><i></i><i></i></div>';
  if(!aiNS){ AI_CACHE=fallbackAI(); drawAI(AI_CACHE); return; }
  const prompt=`당신은 반려동물을 떠나보냈거나 함께하는 보호자의 마음을 돌보는 추모 앱 'AFTER LIFE'의 동반자입니다. 아래 사용자 기록(JSON)을 읽고 오늘 하루를 위한 짧은 쪽지를 만드세요.
규칙: 한국어, 따뜻하고 담백한 존댓말, 과장·진단·훈계 금지. 슬픔을 서둘러 극복하라고 하지 말 것. 사용자가 가려 둔 주제(hiddenTopics)는 언급하지 말 것.
자해나 극단적 생각의 신호가 보이면 todos 첫 항목을 action "help"로 하고 전문 상담(109) 연결을 부드럽게 권할 것.
todos는 정확히 3개, action은 album|comm|room|island|diary|rest|walk|help 중 하나, title은 20자 이내 행동 문장, why는 35자 이내.
JSON만 출력: {"greeting":"..(40자 이내)","insight":"기록에서 읽힌 흐름 한 문장(60자 이내)","todos":[{"action":"..","title":"..","why":".."}]}
기록: ${JSON.stringify(digest())}`;
  try{ let v; if(aiNS.json) v=await aiNS.json(prompt,{modelTier:'quick'}); else { const r=await aiNS(prompt,{modelTier:'quick'}); v=JSON.parse(r.text.replace(/^[^{]*/,'').replace(/[^}]*$/,'')); }
    if(!v||!v.todos) throw 0; v.src='ai'; AI_CACHE=v; drawAI(v); }
  catch(e){ AI_CACHE=fallbackAI(); drawAI(AI_CACHE); } }
function drawAI(v){ const box=$('dyAi'); box.innerHTML=`<div class="dy-t">오늘 해 보면 좋을 일</div><p class="ai-hi"></p><p class="ai-in"></p>`;
  box.querySelector('.ai-hi').textContent=v.greeting; box.querySelector('.ai-in').textContent=v.insight;
  (v.todos||[]).slice(0,3).forEach(t=>{ const a=ACTS[t.action]||ACTS.rest; const b=document.createElement('button'); b.className='todo';
    b.innerHTML=`<span class="e">${a.e}</span><span><b></b><small></small></span><span class="go">›</span>`; b.querySelector('b').textContent=t.title; b.querySelector('small').textContent=t.why; b.onclick=a.go; box.appendChild(b); });
  box.insertAdjacentHTML('beforeend',`<div class="ai-meta"><span>${v.src==='ai'?'AI가 마음 기록을 읽고 제안했어요':'마음 기록을 바탕으로 제안했어요'}</span><button id="aiRe">다시 제안받기</button></div>`);
  $('aiRe').onclick=()=>{ AI_CACHE=null; runAI(); }; }


/* ---------- 아이 등록 4단계 ---------- */
const jong=w=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28>0;};
const JS={eul:w=>jong(w)?'을':'를',eun:w=>jong(w)?'은':'는',ga:w=>jong(w)?'이':'가',wa:w=>jong(w)?'과':'와'};
let REG=null, RS=1;
function newCode(){ const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s='AL-'; for(let i=0;i<4;i++) s+=c[Math.floor(Math.random()*c.length)]; return s; }
function openReg(edit){ REG=edit?JSON.parse(JSON.stringify({...edit,dog:edit.dog})):{name:'',type:'dog',etc:'',breed:'',memo:'',photos:S.photos.slice(0,9),rep:0,met:null,yearOnly:false,where:'with',star:null,mood:null};
  REG._edit=edit||null; RS=1; $('rgName').value=REG.name; $('rgBreed').value=REG.breed||''; $('rgMemo').value=REG.memo||''; $('rgEtc').value=REG.etc||''; $('rgCode').value='';
  $('rgPopDim').classList.add('off'); if(!edit&&!S.pets.some(p=>!p.demo)&&!S.addMode) setTimeout(()=>$('rgPopDim').classList.remove('off'),450);
  drawYMD('rgMet',REG.met); drawYMD('rgStar',REG.star&&REG.star.date); drawReg(); go('reg'); }
function drawYMD(id,val){ const d=val?new Date(val):null; const now=new Date(); const el=$(id);
  const y=[`<option value="">연도</option>`]; for(let i=now.getFullYear();i>=now.getFullYear()-30;i--) y.push(`<option value="${i}" ${d&&d.getFullYear()===i?'selected':''}>${i}년</option>`);
  const m=[`<option value="">월</option>`]; for(let i=1;i<=12;i++) m.push(`<option value="${i}" ${d&&d.getMonth()+1===i?'selected':''}>${i}월</option>`);
  const dd=[`<option value="">일</option>`]; for(let i=1;i<=31;i++) dd.push(`<option value="${i}" ${d&&d.getDate()===i?'selected':''}>${i}일</option>`);
  el.innerHTML=`<select>${y.join('')}</select><select>${m.join('')}</select><select>${dd.join('')}</select>`; }
function readYMD(id){ const [y,m,d]=[...$(id).querySelectorAll('select')].map(s=>s.value); if(!y) return null; return new Date(+y,m?+m-1:0,d?+d:1); }
function drawReg(){
  document.querySelectorAll('.rg-s').forEach(e=>e.classList.toggle('on',+e.dataset.s===RS));
  $('rgStep').textContent=`${{1:1,2:2,4:3,5:3}[RS]||1} / 3`; $('reg').classList.toggle('done',RS===5);
  const n=REG.name||'아이'; document.querySelectorAll('#reg .nm').forEach(e=>e.textContent=n);
  ['eul','eun','ga','wa'].forEach(k=>document.querySelectorAll('#reg .'+k).forEach(e=>e.textContent=JS[k](n)));
  $('rgType').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===REG.type)); $('rgEtcBox').hidden=REG.type!=='etc';
  document.querySelectorAll('#reg .rg-opt').forEach(b=>b.classList.toggle('on',b.dataset.w===REG.where)); $('rgStarBox').hidden=REG.where!=='star';
  $('rgMood').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===REG.mood));
  const later={2:'기억이 나지 않아요.',3:'오늘은 건너뛸게요.'}[RS]; $('rgLater').style.display=later?'':'none'; if(later) $('rgLater').textContent=later;
  $('rgNext').textContent={1:'저장하기',2:'다음으로 넘어가기',3:'오늘의 마음 기록하기',4:`${n}${JS.eul(n)} 섬에 데려가기`,5:'나의 섬으로 가기'}[RS];
  if(RS===5){ $('rgLater').style.display='none'; $('rgEditT').textContent=`${n}의 모습 꾸미기`; drawArrive(); }
  if(RS===4){ const d=regDog(); $('rgIcWith').innerHTML=petL(Object.assign({},d,{eye:1})); $('rgIcStar').insertAdjacentHTML('beforeend',''); $('rgIcStar').querySelector('.pv')?.remove(); $('rgIcStar').insertAdjacentHTML('afterbegin',petL(Object.assign({},d,{eye:0,halo:1}))); }
  $('rgNext').disabled=(RS===1&&!$('rgName').value.trim())||(RS===3&&!REG.mood);
  $('rgBody').scrollTop=0;
}
$('rgName').oninput=()=>{ REG.name=$('rgName').value.trim(); $('rgNext').disabled=!REG.name; };
$('rgBreed').oninput=()=>REG.breed=$('rgBreed').value.trim();
$('rgType').querySelectorAll('button').forEach(b=>b.onclick=()=>{REG.type=b.dataset.t;drawReg(); if(REG.type==='etc') setTimeout(()=>$('rgEtc').focus(),50);});
document.querySelectorAll('#reg .rg-opt').forEach(b=>b.onclick=()=>{REG.where=b.dataset.w;drawReg();});
$('rgMood').querySelectorAll('button').forEach(b=>b.onclick=()=>{REG.mood=b.dataset.m;setBg(REG.mood);drawReg();});
$('rgPopX').onclick=()=>$('rgPopDim').classList.add('off'); $('rgPopDim').onclick=e=>{ if(e.target.id==='rgPopDim') $('rgPopDim').classList.add('off'); };
$('rgCode').onkeydown=e=>{ if(e.key==='Enter') $('rgJoin').click(); };
function regDog(){ if(REG.dog&&REG.dog.sp) return REG.dog; const br=(REG.breed||'').replace(/ /g,''); const t=REG.type==='cat'?'cat':'dog'; const hit=br&&PET_PRESETS.find(x=>x[1].replace(/ /g,'').includes(br)||br.includes(x[1].replace(/ /g,''))); const pool=PET_PRESETS.filter(x=>x[0]===t); return JSON.parse(JSON.stringify((hit||pool[t==='dog'?1:0])[2])); }
function drawArrive(){ const dg=REG.dog||regDog(); REG.dog=dg; $('rgArrPet').innerHTML=render(dg,'rga');
  const f=d=>d?`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`:'기억나지 않아요';
  const ty=REG.type==='etc'?(REG.etc||'다른 친구'):{dog:'강아지',cat:'고양이'}[REG.type];
  const rows=[['기본 정보',[REG.name,ty,REG.breed].filter(Boolean).join(' · ')],['처음 만난 날',f(REG.met)],['사진',`${(REG.photos||[]).length}장`]];
  $('rgSum2').innerHTML=rows.map(()=>'<div><span></span><b></b></div>').join(''); [...$('rgSum2').children].forEach((d,i)=>{d.children[0].textContent=rows[i][0];d.children[1].textContent=rows[i][1];}); }
function rgSkipMood(){ return true; }
$('rgNext').onclick=()=>{ document.activeElement.blur&&document.activeElement.blur(); setTimeout(()=>{
  if(RS===1){ REG.name=$('rgName').value.trim(); if(!REG.name) return; REG.memo=$('rgMemo').value.trim(); REG.etc=$('rgEtc').value.trim(); REG.breed=$('rgBreed').value.trim(); }
  if(RS===2){ REG.met=readYMD('rgMet'); if(rgSkipMood()){ RS=4; drawReg(); return; } }
  if(RS===3&&!REG.mood) return;
  if(RS===4){ REG.star=REG.where==='star'?{on:true,date:readYMD('rgStar'),letter:'',vis:'me'}:null; REG.dog=regDog(); if(REG._edit){ finishReg(); return; } }
  if(RS===5){ finishReg(); return; }
  RS++; drawReg(); },30); };
$('rgEdit').onclick=()=>{ RS=5; $('rgLater').onclick(); };
$('rgLater').onclick=()=>{ if(RS===5){ D=JSON.parse(JSON.stringify(REG.dog)); tab='kind'; dName=REG.name; REG._custom=true; drawCustom(); go('custom'); return; } if(RS===2){ REG.met=null; RS=rgSkipMood()?4:3; } else if(RS===3){ REG.mood=null; setBg(PREV_MOOD||'base'); RS=4; } drawReg(); };
$('rgBack').onclick=()=>{ if(RS>1){ RS=(RS===4&&rgSkipMood())?2:RS-1; drawReg(); } else back(); };
$('rgJoin').onclick=()=>{ const c=$('rgCode').value.trim().toUpperCase(); if(!/^AL-[A-Z0-9]{4}$/.test(c)){ toast('AL-로 시작하는 아이 코드를 확인해 주세요'); return; }
  const mine=S.pets.find(p=>p.code===c); if(mine){ toast(`이미 함께하고 있는 ${mine.name}예요`); return; }
  const pet={name:c==='AL-BORI'?'보리':'함께 돌보는 아이',type:'dog',breed:'말티즈',sex:'f',photos:[],rep:0,met:new Date(2015,3,12),where:'with',star:null,dog:JSON.parse(JSON.stringify(PET_PRESETS[3][2])),code:c,shared:true,memo:''};
  S.pets.push(pet); toast(`${pet.name}의 공동 보호자가 되었어요`); toIsland(pet); };
function finishReg(){ const ed=REG._edit; const data={name:REG.name,type:REG.type,etc:REG.etc,breed:REG.breed,memo:REG.memo,photos:REG.photos,rep:REG.rep,met:REG.met,where:REG.where,star:REG.star,dog:REG.dog};
  if(ed){ Object.assign(ed,data); toIsland(null,true); toast('아이 정보를 고쳤어요'); return; }
  const pet=Object.assign({code:newCode()},data); S.pets.push(pet);
  const m=REG.mood; if(m){ MOOD=m; PREV_MOOD=m; S.moods.push({m,d:new Date()}); $('island').classList.remove('m-sun','m-rain','m-cloud','m-moon'); $('island').classList.add('m-'+m); setBg(m); }
  else if(pet.star&&pet.star.on){ setBg('moon'); }
  toIsland(pet); }
$('goReg').onclick=()=>openReg(); $('skipGal').onclick=()=>openReg();


function drawPetsRow(){ const r=$('petsRow'); if(!r)return; r.innerHTML='';
  const addBtn=()=>{ const a=document.createElement('button'); a.className='pc-addbar'; a.innerHTML='<span>+</span> 우리 아이 추가하기'; a.onclick=()=>{ NAV=['island','settings']; openReg(); }; return a; };
  S.pets.forEach((p,i)=>{ const c=div('pc-card'); c.innerHTML=`<div class="av">${render(p.dog,'pc'+i)}</div><div class="inf"><div><b></b><br><small></small></div><button class="code" title="코드 복사"></button><button class="ed">편집</button></div>`;
    c.querySelector('b').textContent=(p.star&&p.star.on?'⭐ ':'')+p.name; c.querySelector('small').textContent=(p.breed||{dog:'강아지',cat:'고양이',etc:'다른 친구'}[p.type]||'강아지')+(p.shared?' · 공동 보호':'');
    c.querySelector('.code').textContent='코드 '+(p.code||(p.code=newCode()));
    c.querySelector('.code').onclick=()=>{ try{navigator.clipboard.writeText(p.code);}catch(e){} toast(`${p.code} 코드를 복사했어요. 가족에게 보내 주세요`); };
    c.querySelector('.ed').onclick=()=>{ S.stPet=i; SM='edit'; openSettings.keep=true; openSettings(); }; r.appendChild(c); }); r.appendChild(addBtn()); }

/* ---------- 별이 된 아이 표시 & 기념일 ---------- */
const _drawPets=drawPets;
drawPets=function(np){ _drawPets(np); const sat=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat'))||0;
  S.pets.forEach((p,i)=>{ if(p.star&&p.star.on){ const sp=SPOTS[i%SPOTS.length]; const e=document.createElement('span'); e.className='pet-star'; e.textContent='⭐'; e.style.left=(sp.x+30)+'px'; e.style.top=(sat+sp.b-130)+'px'; $('isle').appendChild(e);} }); };
const sameMD=(a,b)=>a&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
function checkAnniv(force){ const t=new Date(); for(const p of S.pets){
    const sd=p.star&&p.star.date?new Date(p.star.date):null;
    if(force==='star'||(sd&&sameMD(sd,t)&&sd.getFullYear()<t.getFullYear())){ const y=sd?t.getFullYear()-sd.getFullYear():1; showAnniv(p,'star',y); return true; }
    if(force==='bday'||(p.met&&!p.yearOnly&&sameMD(p.met,t)&&p.met.getFullYear()<t.getFullYear())){ const y=p.met?t.getFullYear()-p.met.getFullYear():1; showAnniv(p,'bday',y); return true; } }
  return false; }
const ORD=['','첫','두','세','네','다섯','여섯','일곱','여덟','아홉','열','열한','열두','열세','열네','열다섯','열여섯','열일곱','열여덟','열아홉','스무'];
function showAnniv(p,k,y){ const n=p.name; const nb=S.books.filter(b=>b.pet===p).reduce((a,b)=>a+b.photos.length,0);
  $('anvTag').textContent=k==='star'?`🕯 오늘 · ${n}${JS.ga(n)} 별이 된 날`:`🎂 오늘 · ${n}${JS.wa(n)} 만난 날`;
  $('anvT').textContent=k==='star'?`${n}${JS.ga(n)} 별이 된 지 ${y}년이 되었어요`:`오늘은 ${n}${JS.wa(n)} 함께한 ${ORD[y]||y} 번째 기념일이에요`;
  $('anvD').textContent=k==='star'?`${n}의 섬에 작은 촛불을 켜 두었어요. 함께한 시간을 천천히 둘러보셔도 좋아요.`:`${p.star&&p.star.on?'별에서도 축하해. ':''}그날 남긴 사진과 기록 ${nb}개를 모아 두었어요.`;
  $('anvA').textContent=k==='star'?'추억 모음 보기':'편지 쓰기'; $('anvB').textContent=k==='star'?`${n}의 섬으로 ›`:'기념일 추억 보기 ›';
  $('anvA').onclick=()=>{ closeAnv(); if(k==='star') openRoom(); else { S.stPet=S.pets.indexOf(p); tabGo('set'); } };
  $('anvB').onclick=()=>{ closeAnv(); if(k==='star'){} else { const b=S.books.find(b=>b.pet===p); b?openAlbum(b):openRoom(); } };
  const i=S.pets.indexOf(p), sp=SPOTS[i%SPOTS.length], sat=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat'))||0;
  document.querySelectorAll('.balloon,.candle').forEach(e=>e.remove());
  const deco=document.createElement('span'); if(k==='star'){ deco.className='candle'; deco.style.left=(sp.x+44)+'px'; deco.style.top=(sat+sp.b-26)+'px'; setBg('moon'); }
  else { deco.className='balloon'; deco.textContent='🎈'; deco.style.left=(sp.x-60)+'px'; deco.style.top=(sat+sp.b-150)+'px'; }
  $('isle').appendChild(deco); $('anv').classList.add('on'); }
function closeAnv(){ $('anv').classList.remove('on'); }
$('anvX').onclick=closeAnv;


/* ---------- 리캡 저장·공유 ---------- */
let SH={tab:'save',title:true,logo:false,what:'all',ratio:'4:5',who:'fam',days:7}, dl=null;
(async()=>{ try{ if(window.claude&&claude.use) dl=await claude.use('downloads'); }catch(e){ dl=null; } })();
function openShare(){ $('shT').textContent=`${AV.title} 리캡 남기기`; SH.tab='save'; drawShare(); $('shDim').classList.add('on'); $('share').classList.add('on'); }
function closeShare(){ $('shDim').classList.remove('on'); $('share').classList.remove('on'); }
$('avShare').onclick=openShare; $('shX').onclick=closeShare; $('shDim').onclick=closeShare;
document.querySelectorAll('.sh-tabs button').forEach(b=>b.onclick=()=>{ SH.tab=b.dataset.t; drawShare(); });
const slug=()=>{ if(!AV.sid) AV.sid=Math.random().toString(36).slice(2,8); return 'r/'+(AV.pet&&AV.pet.code?AV.pet.code.toLowerCase()+'-':'')+AV.sid; };
function opt(arr,key,cls){ return `<div class="sh-opts ${cls||''}">${arr.map(([v,t,sm])=>`<button data-k="${key}" data-v="${v}" class="${SH[key]==v?'on':''}">${t}${sm?`<small>${sm}</small>`:''}</button>`).join('')}</div>`; }
function drawShare(){ document.querySelectorAll('.sh-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===SH.tab)); const b=$('shBody');
  if(SH.tab==='save'){ b.innerHTML=`<div class="sh-prev"><canvas id="shCv"></canvas><div><div class="sh-q" style="margin-top:0">이렇게 저장돼요</div>
      <label class="rg-chk"><input type="checkbox" id="shTitle" ${SH.title?'checked':''}><i></i>제목과 날짜 넣기</label><label class="rg-chk"><input type="checkbox" id="shLogo" ${SH.logo?'checked':''}><i></i>After Life 로고 넣기</label></div></div>
    <div class="sh-q">무엇을 저장할까요?</div>${opt([['one','대표 사진만'],['all','리캡 전체',`사진 ${AV.photos.length}장`],['grid','한 장으로','모아 보기']],'what')}
    <div class="sh-q">어떤 비율로 저장할까요?</div>${opt([['4:5','4:5','게시물'],['9:16','9:16','스토리'],['1:1','1:1','정사각']],'ratio')}`;
    $('shGo').textContent=AV._tmp?'저장소 책장에 꽂기':(dl?'이미지로 저장하기':'이미지 미리 보기');
    $('shTitle').onchange=e=>{SH.title=e.target.checked;paintRecap($('shCv'),.25);}; $('shLogo').onchange=e=>{SH.logo=e.target.checked;paintRecap($('shCv'),.25);};
    paintRecap($('shCv'),.25);
  } else { const url='afterlife.app/'+slug(); b.innerHTML=`<div class="sh-q" style="margin-top:16px">리캡 링크</div><div class="sh-link">🔗<span>${url}</span><button id="shCopy">복사</button></div>
    <div class="sh-q">누가 볼 수 있나요?</div>${opt([['fam','함께 기억하는<br>가족만'],['any','링크가 있는<br>누구나']],'who','two')}
    <div class="sh-q">언제까지 열어 둘까요?</div>${opt([['7','7일'],['30','30일'],['0','기한 없이']],'days')}
    <div class="sh-q">바로 보내기</div><div class="sh-send"><button data-s="msg"><i style="background:#FDD9BD">💬</i>메시지</button><button data-s="fam"><i style="background:#E4EACE">👨‍👩‍👧</i>가족에게</button><button data-s="mail"><i style="background:#E6E3F5">✉️</i>메일</button><button data-s="etc"><i style="background:#F3ECE6">···</i>다른 앱</button></div>
    <p class="sh-note">공유한 링크는 설정에서 언제든 닫을 수 있어요.</p>`;
    $('shGo').textContent='링크 복사하기';
    const cp=()=>{ try{navigator.clipboard.writeText('https://'+url);}catch(e){} toast('링크를 복사했어요'); }; $('shCopy').onclick=cp;
    b.querySelectorAll('[data-s]').forEach(x=>x.onclick=async()=>{ if(x.dataset.s==='fam'){ toast('공동 보호자에게 리캡을 보냈어요'); return; }
      if(navigator.share){ try{ await navigator.share({title:AV.title,url:'https://'+url}); return; }catch(e){} } cp(); }); }
  b.querySelectorAll('.sh-opts button').forEach(x=>x.onclick=()=>{ SH[x.dataset.k]=x.dataset.v; drawShare(); });
  $('shGo').onclick=SH.tab==='save'?(AV._tmp?()=>{ delete AV._tmp; S.books.push(AV); closeShare(); toast(`'${AV.title}'${'이'} 저장소 책장에 꽂혔어요`); }:saveRecap):()=>{ try{navigator.clipboard.writeText('https://afterlife.app/'+slug());}catch(e){} toast('링크를 복사했어요'); };
}
const loadImg=src=>new Promise(r=>{ const i=new Image(); i.onload=()=>r(i); i.onerror=()=>r(null); i.src=src; });
async function paintRecap(cv,scale){ const [rw,rh]=SH.ratio.split(':').map(Number); const W=1080, H=Math.round(W*rh/rw); cv.width=W*scale; cv.height=H*scale; const x=cv.getContext('2d'); x.setTransform(scale,0,0,scale,0,0);
  x.fillStyle='#FCEDE6'; x.fillRect(0,0,W,H);
  const ph=SH.what==='one'?[AV.photos[0]]:AV.photos; const imgs=(await Promise.all(ph.slice(0,9).map(p=>p&&loadImg(p.u)))).filter(Boolean);
  const pad=70, top=SH.title?220:pad, bottom=SH.logo?150:pad; const aw=W-pad*2, ah=H-top-bottom;
  const cover=(im,dx,dy,dw,dh)=>{ const r=Math.max(dw/im.width,dh/im.height); const sw=dw/r, sh=dh/r; x.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,dx,dy,dw,dh); };
  x.save(); x.shadowColor='rgba(74,66,60,.18)'; x.shadowBlur=24;
  if(SH.what==='grid'&&imgs.length>1){ const n=imgs.length, c=n<=4?2:3, r=Math.ceil(n/c), g=14, cw=(aw-g*(c-1))/c, ch=(ah-g*(r-1))/r;
    imgs.forEach((im,i)=>{ const dx=pad+(i%c)*(cw+g), dy=top+Math.floor(i/c)*(ch+g); x.fillStyle='#fff'; x.fillRect(dx-6,dy-6,cw+12,ch+12); cover(im,dx,dy,cw,ch); }); }
  else if(imgs[0]){ x.fillStyle='#fff'; x.fillRect(pad-12,top-12,aw+24,ah+24); cover(imgs[0],pad,top,aw,ah); }
  x.restore();
  if(SH.title){ x.fillStyle='#4A423C'; x.font='400 64px "Jeju Myeongjo","Gowun Batang",serif'; x.textAlign='center'; x.fillText(AV.title,W/2,120);
    x.fillStyle='#AF9083'; x.font='400 30px "SUIT Variable",sans-serif'; const d=AV.made; x.fillText(`${AV.pet?AV.pet.name+' · ':''}${d.getFullYear()}. ${String(d.getMonth()+1).padStart(2,'0')}. ${String(d.getDate()).padStart(2,'0')}`,W/2,170); }
  if(SH.logo){ const lg=await loadImg('/img/logo-s.png'); if(lg){ const lw=260, lh=lw*lg.height/lg.width; x.drawImage(lg,(W-lw)/2,H-bottom/2-lh/2,lw,lh); } }
  return cv; }
async function saveRecap(){ const cv=document.createElement('canvas'); await paintRecap(cv,1);
  const blob=await new Promise(r=>cv.toBlob(r,'image/png')); const name=`${AV.title}_${SH.ratio.replace(':','x')}.png`;
  if(dl){ try{ await dl.save({filename:name,data:blob}); toast('이미지로 저장했어요'); closeShare(); return; }catch(e){ if(e&&e.code==='declined') return; } }
  openLb({u:cv.toDataURL('image/png'),cap:''}); toast('이미지를 길게 눌러 저장해 주세요'); }


/* ---------- 추모 섬 리캡 플레이어 ---------- */
let PL=null;
function openPlayer(pet,alb){ alb=alb||null; const ph=alb?alb.photos.map(x=>x.u):[...new Set(pet.photos&&pet.photos.length?pet.photos:S.photos)];
  PL={pet,ph,alb,i:0,play:true,sp:4,bm:new Set(),cap:{},title:alb?alb.title:''}; $('plT').textContent=alb?alb.title:`${pet.name}의 리캡`; plUi();
  const em=!ph.length; $('player').classList.toggle('empty',em); $('plEmT').textContent=`아직 ${pet.name}의 사진이 없어요`;
  if(em){ $('plStage').querySelectorAll('.pl-ph').forEach(e=>e.remove()); $('plS').textContent=''; $('plDots').innerHTML=''; $('plCap').textContent=''; go('player'); return; }
  $('plStage').querySelectorAll('.pl-ph').forEach(e=>e.remove());
  ph.forEach(u=>{ const d=div('pl-ph'); d.style.backgroundImage=`url("${u}")`; $('plStage').prepend(d); });
  $('plPop').classList.remove('on'); go('player'); plShow(0); plTick(); }
$('plFile').onchange=e=>{ const u=[...e.target.files].map(x=>URL.createObjectURL(x)); e.target.value=''; if(!u.length||!PL) return;
  const pet=PL.pet, al=PL.alb; pet.photos=(pet.photos||[]).concat(u); S.photos=S.photos.concat(u); if(al) al.photos=al.photos.concat(u.map(x=>({u:x,cap:''}))); NAV.pop(); openPlayer(pet,al); toast(`사진 ${u.length}장으로 리캡을 만들었어요`); };
function plShow(i){ const n=PL.ph.length; PL.i=(i+n)%n; const els=[...$('plStage').querySelectorAll('.pl-ph')].reverse();
  els.forEach((e,k)=>e.classList.toggle('on',k===PL.i)); $('plS').textContent=`${PL.i+1} / ${n}`;
  $('plDots').innerHTML=PL.ph.map((_,k)=>`<i class="${k===PL.i?'on':''}"></i>`).join(''); $('plBm').classList.toggle('on',PL.bm.has(PL.i));
  $('plCap').textContent=(PL.cap&&PL.cap[PL.ph[PL.i]])||''; }
function plTick(){ clearTimeout(PL.t); if(PL.play) PL.t=setTimeout(()=>{ if(NAV[NAV.length-1]!=='player')return; if(PL.i===PL.ph.length-1){PL.play=false;plUi();return;} plShow(PL.i+1); plTick(); },PL.sp*1000); }
function plUi(){ $('plPause').querySelector('i').innerHTML=PL.play?'<svg viewBox="0 0 20 20" width="14" height="14"><path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" fill="currentColor"/></svg>':'<svg viewBox="0 0 20 20" width="14" height="14"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>'; $('plPause').querySelector('span').textContent=PL.play?'일시정지':'다시 재생하기'; }
$('plPrev').onclick=()=>{plShow(PL.i-1);plTick();}; $('plNext').onclick=()=>{plShow(PL.i+1);plTick();};
$('plPause').onclick=()=>{ PL.play=!PL.play; if(PL.play&&PL.i===PL.ph.length-1) plShow(0); plUi(); plTick(); };
$('plBm').onclick=()=>{ PL.bm.has(PL.i)?PL.bm.delete(PL.i):PL.bm.add(PL.i); plShow(PL.i); };
let spT=null;
function spHide(ms){ clearTimeout(spT); spT=setTimeout(()=>$('plPop').classList.remove('on'),ms); }
$('plSpeed').onclick=()=>{ const on=$('plPop').classList.toggle('on'); $('plSp').innerHTML=[[6,'천천히'],[4,'보통'],[2.5,'빠르게']].map(([v,t])=>`<button data-v="${v}" class="${PL.sp==v?'on':''}">${t}</button>`).join('');
  $('plSp').querySelectorAll('button').forEach(b=>b.onclick=()=>{ PL.sp=+b.dataset.v; $('plSp').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); plTick(); spHide(700); });
  if(on) spHide(3500); };
$('plBack').onclick=()=>{ clearTimeout(PL.t); back(); if(PS&&NAV[NAV.length-1]==='petShelf') openPetShelf(PS); };
$('plStop').onclick=()=>{ clearTimeout(PL.t); tabGo('isle'); };

$('plEnd').onclick=()=>{ clearTimeout(PL.t); back(); };
function plRecap(){ const sel=PL.bm.size?[...PL.bm].sort((a,b)=>a-b).map(i=>PL.ph[i]):PL.ph;
  return {pet:PL.pet,title:PL.title||`${PL.pet.name}의 리캡`,photos:sel.map(u=>({u,cap:(PL.cap&&PL.cap[u])||''})),made:new Date(),_tmp:true}; }
$('plSave').onclick=()=>{ PL.play=false; plUi(); clearTimeout(PL.t); AV=plRecap(); openShare(); };


const TAGPOS=[[.12,.42,0],[.36,.12,-40],[.60,.25,0],[.78,.38,-40],[.92,.42,0]];
function drawOv(){ const w=$('cmTags'); w.innerHTML=''; const W=$('cmOv').clientWidth-12, ih=W*628/1650;
  COMMS.forEach((c,i)=>{ const b=document.createElement('button'); b.className='cm-tg'; b.style.left=(6+TAGPOS[i][0]*W)+'px'; b.style.top=(90+TAGPOS[i][1]*ih)+'px'; b.querySelector||0; b.style.setProperty('--lift',TAGPOS[i][2]+'px'); b.style.setProperty('--sx',Math.max(-1,Math.min(1,(TAGPOS[i][0]-.5)*2)));
    b.innerHTML='<span></span><small></small><i></i>'; b.querySelector('span').textContent=c.n; b.querySelector('small').textContent=`${c.c}명`;
    b.onmouseenter=()=>b.classList.add('peek'); b.onmouseleave=()=>b.classList.remove('peek');
    b.onclick=()=>{ enterStone(i); };
    w.appendChild(b); });  }
function enterStone(i){ $('comm').classList.remove('ov'); panComm(i); $('cmBk').textContent=COMMS[i].n; }


/* ---------- 리캡 고치기 ---------- */
function openEdit(){ PL.play=false; plUi(); clearTimeout(PL.t); PL.cap=PL.cap||{}; $('edTitle').value=PL.title||`${PL.pet.name}의 리캡`; drawEd(); $('edDim').classList.add('on'); $('edit').classList.add('on'); }
function drawEd(){ const l=$('edList'); l.innerHTML='';
  PL.ph.forEach((u,i)=>{ const r=div('ed-row'); r.innerHTML=`<span class="th" style="background-image:url('${u}')"></span><input placeholder="이 장면에 한 줄 남기기" maxlength="30"><span class="bt"><button>▲</button><button>▼</button></span><button class="del">삭제</button>`;
    const inp=r.querySelector('input'); inp.value=PL.cap[u]||''; inp.oninput=()=>PL.cap[u]=inp.value;
    const [up,dn]=r.querySelectorAll('.bt button');
    up.onclick=()=>{ if(i>0){ [PL.ph[i-1],PL.ph[i]]=[PL.ph[i],PL.ph[i-1]]; drawEd(); } }; dn.onclick=()=>{ if(i<PL.ph.length-1){ [PL.ph[i+1],PL.ph[i]]=[PL.ph[i],PL.ph[i+1]]; drawEd(); } };
    r.querySelector('.del').onclick=()=>{ if(PL.ph.length<=1){ toast('사진이 한 장은 있어야 해요'); return; } PL.ph.splice(i,1); drawEd(); };
    l.appendChild(r); }); }
$('edFile').onchange=e=>{ const f=[...e.target.files]; const u=f.map(x=>URL.createObjectURL(x)); PL.ph=PL.ph.concat(u); S.photos=S.photos.concat(u); PL.pet.photos=(PL.pet.photos||[]).concat(u); drawEd(); e.target.value=''; };
function closeEdit(){ $('edDim').classList.remove('on'); $('edit').classList.remove('on'); }
$('edX').onclick=closeEdit; $('edDim').onclick=closeEdit;
$('edDone').onclick=()=>{ document.activeElement.blur&&document.activeElement.blur(); setTimeout(()=>{ PL.title=$('edTitle').value.trim()||`${PL.pet.name}의 리캡`; $('plT').textContent=PL.title;
  $('plStage').querySelectorAll('.pl-ph').forEach(e=>e.remove()); PL.ph.forEach(u=>{ const d=div('pl-ph'); d.style.backgroundImage=`url("${u}")`; $('plStage').prepend(d); }); PL.bm=new Set();
  closeEdit(); plShow(0); toast('리캡을 고쳤어요'); },30); };
$('plEdit').onclick=openEdit;

$('mail').onclick=()=>openDiary();
document.querySelectorAll('span.i-mail').forEach(m=>{m.style.cursor='pointer';m.onclick=()=>openDiary();});


/* ===== 새 반려동물 캐릭터 (피그마 벡터 키트 기반) ===== */
const PMETA=[[241,247],[166,169],[177,236],[212,167],[180,206],[157,178],[178,258],[178,215],[186,221],[218,193],[177,255],[196,156],[224,250],[160,223],[160,230],[170,235],[176,241],[212,147],[238,141],[147,123],[186,148],[141,150],[205,175],[152,160]];
const BREEDS=[['dog','골든 리트리버',0],['dog','웰시코기',1],['dog','푸들',2],['dog','닥스훈트',3],['dog','시바 · 진돗개',4],['dog','프렌치 불독',5],['dog','래브라도',6],['dog','코커 스패니얼',7],['dog','슈나우저',8],['dog','포메라니안',9],['dog','셔틀랜드 쉽독',10],['dog','시츄',11],['cat','페르시안',12],['cat','코리안 숏헤어',13],['cat','스코티시 폴드',14],['cat','데본렉스',15],['cat','아메리칸 숏헤어',16],['etc','거북이',17],['etc','도마뱀',18],['etc','햄스터',19],['etc','고슴도치',20],['etc','앵무새',21],['etc','뱀',22],['etc','토끼',23]];
const PCOL=[['#FEEEDF','크림'],['#FEE3C2','버터'],['#FED0A8','살구'],['#EED2C2','베이지'],['#D6ACA1','코코아'],['#C7B8BB','그레이'],['#8A8A8A','차콜']];
const PPAT=[['none','없음'],['spot','점박이'],['back','등무늬'],['chest','가슴무늬']];
const PPC=['#FED0A8','#E5B6A4','#B98B78','#FFF8EF','#6E6464'];
const PACC2=[[-1,'없음'],[0,'뼈다귀'],[1,'고깔모자'],[2,'노란 모자'],[3,'리본'],[4,'물고기'],[5,'공']];
const PHEAD=[[71,13],[57,7],[48,14],[76,20],[62,10],[61,5],[64,13],[60,16],[60,10],[63,12],[61,13],[78,30],[69,8],[68,10],[63,15],[58,5],[63,7],[84,1],[82,1],[55,1],[55,1],[78,1],[69,1],[51,1]];
const HALO=b=>{ const h=PHEAD[b]||[60,8]; return `<em class="halo" style="left:${h[0]}%;top:${h[1]}%"><svg viewBox="0 0 40 14"><ellipse cx="20" cy="7" rx="17" ry="5" fill="none" stroke="#F3CF7A" stroke-width="3.2"/><ellipse cx="20" cy="7" rx="17" ry="5" fill="none" stroke="#5A3A3A" stroke-width="1" opacity=".55"/></svg></em>`; };
const PSC={19:.8};
function petL(o){ const b=o.br|0, m=PMETA[b]||[200,200], u=k=>`url(/img/pet2/${b}_${k}.png)`;
  if(b>=17) return `<span class="pv" style="aspect-ratio:${m[0]}/${m[1]}${PSC[b]?`;scale:${PSC[b]};transform-origin:50% 100%`:''}"><em style="--m:${u(o.eye?'o':'c')}"></em>${o.halo?HALO(b):''}</span>`;
  let h=`<span class="pv" style="aspect-ratio:${m[0]}/${m[1]}"><i style="--m:${u('mask')};--c:${o.col||'#FEEEDF'}"></i>`;
  if(o.pat&&o.pat!=='none') h+=`<i style="--m:${u(o.pat)};--c:${o.pc||'#E5B6A4'}"></i>`;
  h+=`<i style="--m:${u(o.eye?'lineo':'line')};--c:#5A3A3A"></i>`;
  if(o.acc2>=0) h+=`<em style="--m:${u('a'+o.acc2)}"></em>`;
  if(o.halo) h+=HALO(b);
  return h+'</span>'; }
const _render2=render; render=function(o,id){ if(o&&o.br!==undefined) return petL(o); return _render2(o,id); };
function breedFor(type,breed){ const q=(breed||'').replace(/\s/g,''); if(q){ const hit=BREEDS.find(x=>x[1].replace(/\s/g,'').split('·').some(t=>t.includes(q)||q.includes(t))); if(hit) return hit[2]; }
  if(type==='etc') return 23; return type==='cat'?13:1; }
regDog=function(){ if(REG.dog&&REG.dog.br!==undefined) return REG.dog; return {br:breedFor(REG.type,REG.type==='etc'?(REG.etc||REG.breed):REG.breed),col:REG.type==='cat'?'#FEE3C2':'#FED0A8',pat:'none',pc:'#E5B6A4',acc2:-1}; };
let CZT='br', CZ_PET=null;
drawCustom=function(){ if(!D||D.br===undefined) D={br:1,col:'#FED0A8',pat:'none',pc:'#E5B6A4',acc2:-1};
  $('cPreview').innerHTML=petL(D);
  const X=D.br>=17; const T=X?[['br','동물'],['eye','눈']]:[['br','품종'],['eye','눈'],['col','털 색'],['pat','무늬'],['acc','소품']]; if(!T.find(t=>t[0]===CZT)) CZT='br';
  $('tabs').innerHTML=T.map(([k,n])=>`<button class="tab${CZT===k?' on':''}" data-tab="${k}">${n}</button>`).join('');
  $('tabs').querySelectorAll('.tab').forEach(b=>b.onclick=()=>{CZT=b.dataset.tab;drawCustom();$('panel').scrollTop=0;});
  const p=$('panel'); p.innerHTML='';
  const grid=(items,isOn,mk,set)=>{ const g=div('cz-g'); items.forEach(it=>{ const t=document.createElement('button'); t.className='cz-t'+(isOn(it)?' on':''); t.innerHTML=petL(mk(it))+`<span>${it[1]}</span>`; t.onclick=()=>{ set(it); drawCustom(); }; g.appendChild(t); }); p.appendChild(g); };
  const sw=(title,arr,k)=>{ h3(p,title); const w=div('cz-sw'); arr.forEach(c=>{ const b=document.createElement('button'); b.style.background=c; b.className=D[k]===c?'on':''; b.onclick=()=>{D[k]=c;drawCustom();}; w.appendChild(b); }); p.appendChild(w); };
  if(CZT==='eye'){ grid([[0,'감은 눈'],[1,'뜬 눈']],it=>(D.eye|0)===it[0],it=>Object.assign({},D,{eye:it[0]}),it=>{D.eye=it[0];}); }
  if(CZT==='br'){ [['dog','강아지'],['cat','고양이'],['etc','다른 친구']].forEach(([t,n])=>{ h3(p,n); grid(BREEDS.filter(x=>x[0]===t),it=>D.br===it[2],it=>Object.assign({},D,{br:it[2],acc2:-1}),it=>{D.br=it[2];}); }); }
  if(CZT==='col'){ h3(p,'우리 아이 털 색에 가깝게 골라 보세요'); grid(PCOL,it=>D.col===it[0],it=>Object.assign({},D,{col:it[0]}),it=>{D.col=it[0];}); }
  if(CZT==='pat'){ grid(PPAT,it=>(D.pat||'none')===it[0],it=>Object.assign({},D,{pat:it[0]}),it=>{D.pat=it[0];}); if(D.pat&&D.pat!=='none') sw('무늬 색',PPC,'pc'); }
  if(CZT==='acc'){ grid(PACC2,it=>(D.acc2??-1)===it[0],it=>Object.assign({},D,{acc2:it[0]}),it=>{D.acc2=it[0];}); }
};
$('dice').onclick=()=>{ const r=a=>a[Math.floor(Math.random()*a.length)]; const ty=(BREEDS.find(b=>b[2]===(D&&D.br))||BREEDS[0])[0], same=BREEDS.filter(b=>b[0]===ty); D={br:r(same)[2],col:r(PCOL)[0],pat:r(PPAT)[0],pc:r(PPC),acc2:r(PACC2)[0],eye:Math.random()<.5?1:0}; drawCustom(); };
{ const od=$('charDone').onclick; $('charDone').onclick=()=>{ if(CZ_PET){ CZ_PET.dog=JSON.parse(JSON.stringify(D)); CZ_PET=null; back(); setTimeout(()=>{ drawPets(); drawSt(); },60); toast('모습을 바꿨어요'); return; } od(); }; }
function openCZ(pet){ CZ_PET=pet; D=pet.dog&&pet.dog.br!==undefined?JSON.parse(JSON.stringify(pet.dog)):regDogFor(pet); CZT='br'; drawCustom(); go('custom'); }
function regDogFor(p){ return {br:breedFor(p.type,p.breed),col:'#FED0A8',pat:'none',pc:'#E5B6A4',acc2:-1}; }
// 기존 아이도 새 그림체로
{ const dp=drawPets; drawPets=function(np){ upPets(); dp(np); }; }
function upPets(){ S.pets.forEach(p=>{ if(!p.dog||p.dog.br===undefined) p.dog=regDogFor(p); }); }

/* ===== 설정 홈 (22) / 아이 목록 (23) ===== */
const _drawSt=drawSt;
drawSt=function(){ upPets(); const b=$('stBody'); const old=$('stCnt'); if(old) old.remove();
  if(SM==='home'){ $('settings').classList.remove('editing'); const p0=S.pets[0];
    b.innerHTML=`<h2 class="sh-h">어떤 걸 편집하고 싶으신가요?</h2>
    <button class="sh-c" id="shPet"><span class="art"><img src="/img/isl1.png" alt=""><span class="pet">${p0?petL(p0.dog):''}</span></span><b>반려동물 캐릭터</b><small>나의 섬에 있는 아이들의 캐릭터 모습과<br>정보를 수정할 수 있어요.</small></button>
    <button class="sh-c" id="shMe"><span class="art"><img src="/img/isl3.png" alt=""><span class="per">${renderP(S.me.p)}</span></span><b>내 캐릭터</b><small>커뮤니티에서 보여지는 나의 캐릭터 모습과<br>소개글을 수정할 수 있어요.</small></button><div style="height:120px"></div>`;
    $('shPet').onclick=()=>{ SM='list'; drawSt(); };
    $('shMe').onclick=()=>{ openProfile(); go('profile'); };
    b.scrollTop=0; return; }
  if(SM==='list'||!S.pets[S.stPet||0]){ SM='list'; $('settings').classList.remove('editing'); const p0=S.pets[0];
    const c=document.createElement('span'); c.className='st-cnt'; c.id='stCnt'; c.textContent=`${S.pets.length} 마리`; $('settings').appendChild(c);
    b.innerHTML=`<div class="pl-head"><div class="art"><img src="/img/isl1.png" alt="">${p0?`<span class="pet">${petL(p0.dog)}</span><span class="ptg"></span>`:''}</div><h2>나의 섬에 있는 아이들</h2><p>아이 코드를 공유하면 공동 보호자로 함께 기록할 수 있어요.</p></div><div id="petsRow"></div><div style="height:130px"></div>`;
    if(p0) b.querySelector('.ptg').textContent=p0.name;
    const r=$('petsRow');
    S.pets.forEach((p,i)=>{ const c=div('rough pc2'); c.innerHTML=`<div class="th">${petL(p.dog)}</div><div><b class="nm2"></b><small class="bd2"></small><br><button class="code"></button></div><button class="more" aria-label="더보기 메뉴"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button><div class="pc2-menu"><button data-a="look">모습 꾸미기</button><button data-a="info">기본 정보 고치기</button><button data-a="rec">기록 설정</button></div>`;
      c.querySelector('.nm2').textContent=(p.star&&p.star.on?'⭐ ':'')+p.name; c.querySelector('.bd2').textContent=p.breed||{dog:'강아지',cat:'고양이',etc:'다른 친구'}[p.type]||'';
      c.querySelector('.code').textContent='코드 '+(p.code||(p.code=newCode()));
      c.querySelector('.code').onclick=()=>{ try{navigator.clipboard.writeText(p.code);}catch(e){} toast(`${p.code} 코드를 복사했어요. 가족에게 보내 주세요`); };
      const mn=c.querySelector('.pc2-menu'); c.querySelector('.more').onclick=e=>{ e.stopPropagation(); document.querySelectorAll('.pc2-menu').forEach(x=>x!==mn&&x.classList.remove('on')); mn.classList.toggle('on'); };
      mn.querySelectorAll('button').forEach(x=>x.onclick=()=>{ mn.classList.remove('on'); const a=x.dataset.a; if(a==='look') openCZ(p); else if(a==='info'){ NAV=['island','settings']; openReg(p); } else { S.stPet=i; SM='edit'; openSettings.keep=true; openSettings(); } });
      c.querySelector('.th').onclick=()=>openCZ(p); r.appendChild(c); });
    const a=document.createElement('button'); a.className='pc-addbar'; a.innerHTML='<span>+</span> 우리 아이 추가하기'; a.onclick=()=>{ if(S.pets.length>=4){ toast('지금은 네 마리까지 함께할 수 있어요'); return; } NAV=['island','settings']; openReg(); }; r.appendChild(a);
    b.scrollTop=0; return; }
  _drawSt(); };
drawPf=function(){ $('pfCard').innerHTML=`<img src="/img/isl3.png" alt=""><span class="per">${renderP(S.me.p)}</span>`; };

/* ===== 감정 기록 (25/26) ===== */
const MIMG={sun:'/img/sun.png',rain:'/img/rain.png',cloud:'/img/cloud.png',moon:'/img/moon.png'};
function emoData(){ const now=new Date(), y=now.getFullYear(), mo=now.getMonth(); const days={};
  (S.moods||[]).forEach(m=>{ const d=new Date(m.d); if(d.getFullYear()===y&&d.getMonth()===mo) days[d.getDate()]=m.m; });
  if(Object.keys(days).length<4){ const seq='sun moon sun cloud sun sun rain cloud moon sun sun sun cloud rain sun moon sun sun moon cloud'.split(' '); for(let d=1;d<now.getDate();d++) if(!days[d]) days[d]=seq[(d*7)%seq.length]; }
  return {y,mo,days}; }
let EMO=null;
function openEmo(){ EMO=emoData(); $('emo').classList.remove('dt'); const {y,mo,days}=EMO; $('emYm').textContent=`${y}년 ${mo+1}월`;
  const cnt={sun:0,moon:0,cloud:0,rain:0}; Object.values(days).forEach(m=>cnt[m]=(cnt[m]||0)+1); const tot=Object.values(cnt).reduce((a,b)=>a+b,0)||1;
  const order=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]); const pos=[[200,150],[305,265],[95,275],[215,350]];
  $('emBub').innerHTML=''; order.forEach((k,i)=>{ const sz=Math.round(90+120*Math.sqrt(cnt[k]/tot)); const b=document.createElement('button'); b.className='em-b'; b.style.cssText=`width:${sz}px;height:${sz}px;left:${pos[i][0]-sz/2}px;top:${pos[i][1]-sz/2}px;animation-delay:${-i*1.3}s`;
    b.innerHTML=`<img src="${MIMG[k]}" alt="">`; b.title=`${MTXT[k]} 날 ${cnt[k]}일`; b.onclick=()=>openEmoDt(); $('emBub').appendChild(b); }); }
function openEmoDt(){ const {y,mo,days}=EMO; $('emo').classList.add('dt');
  const cnt={sun:0,moon:0,cloud:0,rain:0}; Object.values(days).forEach(m=>cnt[m]++); const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
  const T={sun:'맑은 날이 가장 많았던 한 달이었어요.',moon:'그리운 마음이 자주 찾아온 한 달이었어요.',cloud:'잔잔하고 덤덤한 날이 많았던 한 달이었어요.',rain:'마음이 무거운 날이 조금 많았던 한 달이었어요.'};
  const Dd={sun:'비가 내린 날에도 다시 해가 떠오르며, 함께한 순간들이 조금씩 따뜻한 기억으로 쌓여 가고 있어요.',moon:'그리움은 함께한 시간이 깊었다는 뜻이에요. 그리운 날엔 사진을 꺼내 천천히 이야기를 나눠 보세요.',cloud:'큰 파도 없이 지나간 날들도 소중한 기록이에요. 조용히 마음을 들여다본 시간이 쌓여 가고 있어요.',rain:'무거운 날이 이어질 땐 혼자 견디지 않아도 괜찮아요. 함께 기억하는 섬에서 마음을 나눠 보세요.'};
  $('emT').textContent=T[top]; $('emD').textContent=Dd[top];
  $('emPick').textContent=new Date(y,mo,1).toLocaleString('en-US',{month:'short'})+` ${y}  ⌄`;
  const first=new Date(y,mo,1).getDay(), n=new Date(y,mo+1,0).getDate(), today=new Date().getDate(); let h=''; for(let i=0;i<first;i++) h+='<i></i>';
  for(let d=1;d<=n;d++){ const m=days[d]; h+=m?`<i class="${d===today?'t':''}" title="${d}일"><img src="${MIMG[m]}" alt=""></i>`:`<i class="e"><span>${d}</span></i>`; }
  $('emDays').innerHTML=h;
  const wk=[]; for(let w=0;w<5;w++){ const c={}; for(let d=w*7+1;d<=Math.min(n,w*7+7);d++) if(days[d]) c[days[d]]=(c[days[d]]||0)+1; const t=Object.keys(c).sort((a,b)=>c[b]-c[a])[0]; if(t) wk.push([w+1,t]); }
  $('emFl').innerHTML=wk.slice(0,5).map(([w,t])=>`<div><span class="em-b"><img src="${MIMG[t]}" alt=""></span>${w}주차</div>`).join('');
  $('emo').querySelector('.em-sc').scrollTop=0; }
$('emBack').onclick=()=>$('emo').classList.remove('dt');
$('emPick').onclick=()=>toast('지난 달 기록은 기록이 쌓이면 볼 수 있어요');
setTimeout(()=>{ try{ buildTabbars(); }catch(e){} },0);

/* ===== 화면 전환 모션 (Motion One · MIT, motion.dev) ===== */
(function(){ const M=window.Motion; if(!M||!M.animate) return;
  const SP={type:'spring',stiffness:420,damping:42,mass:1}, red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clr=(...els)=>els.forEach(e=>{ if(!e) return; e.style.transition=''; e.style.transform=''; e.style.opacity=''; e.style.zIndex=''; e.style.boxShadow=''; });
  const lock=(...els)=>els.forEach(e=>{ if(e) e.style.transition='none'; });
  let gen=0; const sweep=window.__sweep=()=>{ const g=++gen; setTimeout(()=>{ if(g===gen) document.querySelectorAll('.screen').forEach(e=>clr(e)); },800); };
  const _go=go; go=function(id){ sweep(); const cur=NAV[NAV.length-1]; if(red||cur===id||id==='login') return _go(id); const a=$(cur), b=$(id);
    lock(a,b); _go(id); if(!b.classList.contains('on')){ clr(a,b); return; }
    b.style.zIndex=6; b.style.boxShadow='-12px 0 30px rgba(74,66,60,.12)';
    M.animate(b,{transform:['translateX(100%)','translateX(0%)'],opacity:[1,1]},SP).then(()=>clr(b));
    M.animate(a,{transform:['translateX(0%)','translateX(-28%)'],opacity:[1,.0]},{...SP,opacity:{duration:.35}}).then(()=>clr(a)); };
  const _back=back; back=function(){ sweep(); if(red||NAV.length<2) return _back(); const cur=$(NAV[NAV.length-1]), prev=$(NAV[NAV.length-2]);
    lock(cur,prev); _back(); if(cur.classList.contains('on')){ clr(cur,prev); return; }
    cur.style.zIndex=6; cur.style.boxShadow='-12px 0 30px rgba(74,66,60,.12)';
    M.animate(cur,{transform:['translateX(0%)','translateX(100%)'],opacity:[1,1]},SP).then(()=>{ clr(cur); cur.style.transition='none'; requestAnimationFrame(()=>cur.style.transition=''); });
    M.animate(prev,{transform:['translateX(-28%)','translateX(0%)'],opacity:[.4,1]},SP).then(()=>clr(prev)); };
  const _show=showOnly; showOnly=function(id){ sweep(); _show(id); if(red) return; const t=$(id); M.animate(t,{transform:['translateY(10px) scale(.985)','translateY(0) scale(1)']},{type:'spring',stiffness:360,damping:34}).then(()=>{t.style.transform='';}); };
  // 버튼 눌림
  document.addEventListener('pointerdown',e=>{ const b=e.target.closest('button,.btn,label.btn,.tab,.cz-t,.em-b'); if(!b||red) return;
    b.animate([{scale:1},{scale:.96}],{duration:120,easing:'ease-out',fill:'forwards'}); const up=()=>{ b.animate([{scale:.96},{scale:1.015},{scale:1}],{duration:260,easing:'ease-out',fill:'forwards'}); removeEventListener('pointerup',up); removeEventListener('pointercancel',up); };
    addEventListener('pointerup',up); addEventListener('pointercancel',up); },{passive:true});
  // 목록·카드 등장
  const pop=(sel,root)=>{ const els=[...(root||document).querySelectorAll(sel)]; if(!els.length) return; M.animate(els,{opacity:[0,1],transform:['translateY(14px)','translateY(0)']},{delay:M.stagger(.05),type:'spring',stiffness:300,damping:30}); };
  const _ds=drawSt; drawSt=function(){ _ds(); pop('#stBody .sh-c,#stBody .pc2,#stBody .pc-addbar'); };
  const _dc=drawCustom; drawCustom=function(){ const keep=$('panel').scrollTop; _dc(); $('panel').scrollTop=keep; };
  const _oe=openEmoDt; openEmoDt=function(){ _oe(); pop('#emDays i img'); };
})();

/* ===================== Full Flow (Figma 33:*) ===================== */
const BKS='<svg viewBox="0 0 12 18"><path d="M10 2 3 9l7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MLB={sun:'평온해요',rain:'무기력해요',cloud:'무덤덤해요',moon:'그리워요'};
const TODAY=()=>ymd(new Date());
S.weather=S.weather||{}; S.journal=S.journal||{}; S.noti=S.noti||{mood:true,day:true,mem:true};
const kd=k=>{ const [y,m,d]=k.split('-').map(Number); return new Date(y,m-1,d); };
const kLabel=k=>{ const d=kd(k); return `${d.getMonth()+1}월 ${d.getDate()}일의 마음`; };
let PGN=0;
/* spec: {title, sub, icon, html, body(el), primary:[label,fn,disabled?], second:[label,fn], link:[label,fn], tab:true, onBack, cls} */
function page(spec){ const id='pg'+(++PGN); const sec=document.createElement('section'); sec.className='screen pg'+(spec.tab?' has-tab':'')+(spec.cls?' '+spec.cls:''); sec.id=id;
  sec.innerHTML=`<button class="back pg-back">${BKS}뒤로가기</button><div class="scroll pg-body">${spec.title?`<h1 class="pg-t"></h1>`:''}${spec.icon?`<img class="pg-ic" src="${spec.icon}" alt="">`:''}${spec.label?`<p class="pg-lb"></p>`:''}${spec.sub?`<p class="pg-s"></p>`:''}<div class="pg-x">${spec.html||''}</div></div><div class="pg-foot"></div>${spec.tab?'<nav class="tabbar"></nav>':''}`;
  if(spec.title) sec.querySelector('.pg-t').textContent=spec.title;
  if(spec.label) sec.querySelector('.pg-lb').textContent=spec.label;
  if(spec.sub) sec.querySelector('.pg-s').textContent=spec.sub;
  const f=sec.querySelector('.pg-foot');
  const mk=(cls,[l,fn,dis])=>{ const b=document.createElement('button'); b.className=cls; b.textContent=l; if(dis) b.disabled=true; b.onclick=fn; f.appendChild(b); return b; };
  if(spec.second) sec._s=mk('btn sec',spec.second);
  if(spec.primary) sec._p=mk('btn',spec.primary);
  if(spec.link) sec._l=mk('link',spec.link);
  if(!spec.primary&&!spec.second&&!spec.link) f.remove();
  sec.querySelector('.pg-back').onclick=()=>spec.onBack?spec.onBack():back();
  $('island').parentNode.appendChild(sec);
  if(spec.body) spec.body(sec.querySelector('.pg-x'),sec);
  if(spec.tab) try{ buildTabbars(); }catch(e){}
  go(id); return sec; }
function popTo(id){ while(NAV.length>1&&NAV[NAV.length-1]!==id) back(); }
function popAll(){ const kill=[...document.querySelectorAll('.screen.pg')]; setTimeout(()=>kill.forEach(e=>{ if(!e.classList.contains('on')) e.remove(); }),700); }
// 지나간 페이지 정리
{ const ob=back; back=function(){ const cur=$(NAV[NAV.length-1]); ob(); if(cur&&cur.classList.contains('pg')) setTimeout(()=>{ if(!cur.classList.contains('on')) cur.remove(); },700); }; }
{ const ot=tabGo; tabGo=function(k){ ot(k); popAll(); }; }
{ const oi=toIsland; toIsland=function(np,nm){ popAll(); window.__sweep&&window.__sweep(); oi(np, nm||S.promptDay===TODAY()); islSay(); }; }

/* ---------- 02 로그인 · 게스트 ---------- */
$('gLogin').onclick=()=>{ S.authed=true; S.guest=false; S.guardian=null; setWelcome(); go('gallery'); toast('Google 계정으로 로그인했어요'); };
$('gGuest').onclick=()=>enterGuest();
function enterGuest(){ S.guest=true; if(!S.pets.length){ S.pets.push({name:'연탄이',type:'dog',breed:'믹스견',photos:[],rep:0,met:new Date(2020,4,8),where:'with',star:null,dog:{br:7,col:'#8A8A8A',pat:'chest',pc:'#FFF8EF',acc2:-1,eye:1},code:'AL-97ZP',demo:true}); }
  S.promptDay=TODAY(); toIsland(null,true); false&&setTimeout(()=>{ const b=document.createElement('div'); b.className='guest-bn'; b.id='guestBn'; b.textContent='예시 섬에 오신 걸 환영해요'; $('island').appendChild(b); setTimeout(()=>{ b.style.transition='opacity .6s'; b.style.opacity='0'; setTimeout(()=>b.remove(),700); },2600); },300); }
function guestGate(){ if(document.querySelector('.screen.pg.on.gate')) return; page({cls:'gate',title:'함께 기억하려면',sub:'둘러보기에서는 예시 섬을 볼 수 있어요.\n내 아이를 등록하거나 기록을 남기려면 로그인해 주세요.',
  primary:['Google로 시작하기',()=>{ S.guest=false; S.authed=true; S.pets=S.pets.filter(p=>!p.demo); $('guestBn')?.remove(); document.querySelectorAll('.screen').forEach(e=>e.classList.remove('on','left')); NAV=['gallery']; $('gallery').classList.add('on'); setWelcome(); popAll(); }],
  link:['계속 둘러보기',()=>back()]}); }
document.addEventListener('click',e=>{ if(!S.guest) return; const t=e.target.closest('.add-pill,#psAdd,#e1Write,.pc-addbar,#rgNext,#lvSave,#moodSave'); if(t){ e.stopPropagation(); e.preventDefault(); guestGate(); } },true);

/* ---------- 03/04 사진 ---------- */
$('picker').addEventListener('cancel',()=>{ page({title:'선택한 사진이 없어요',sub:'지금 사진이 없어도 괜찮아요.\n저장소에서 언제든 추가할 수 있어요.',primary:['사진 선택하기',()=>{ back(); setTimeout(()=>$('picker').click(),350); }],link:['사진 없이 계속하기',()=>{ back(); setTimeout(()=>openReg(),300); }]}); });
$('skipMemo').onclick=()=>emptyHome();
function emptyHome(){ page({title:'함께할 아이를 기다려요',sub:'아이를 등록하면 이 섬에\n우리의 이야기가 시작돼요.',icon:'/img/dachs.png',tab:true,primary:['우리 아이 등록하기',()=>openReg()]}); }
function photoAccess(){ page({title:'사진 접근이 필요해요',sub:'원하는 사진만 선택해서 가져올 수 있어요.\n사진 접근을 허용하지 않아도 아이 등록은 계속할 수 있어요.',
  html:'<div class="info"><b>사진 접근 허용</b><small>기기의 사진 접근 설정에서 변경할 수 있어요.</small></div>',
  primary:['사진 선택 다시 시도',()=>{ const i=document.createElement('input'); i.type='file'; i.accept='image/*'; i.multiple=true; i.onchange=()=>{ const u=[...i.files].map(f=>URL.createObjectURL(f)); if(u.length){ S.photos=S.photos.concat(u); toast(`사진 ${u.length}장을 불러왔어요`); } }; i.click(); }],
  link:['사진 없이 계속하기',()=>back()]}); }

/* ---------- 아이 등록 4단계 ---------- */
{ const od=drawReg; drawReg=function(){ od(); $('rgStep').textContent=`${{1:1,2:2,4:4,5:4}[RS]||1} / 4`; $('rgStarBox').hidden=true;
    if(RS===1) $('rgNext').textContent='다음 단계'; if(RS===4) $('rgNext').textContent='우리 아이를 섬에 데려가기'; } }
{ const on=$('rgNext').onclick; $('rgNext').onclick=()=>{
    if(RS===2){ document.activeElement.blur&&document.activeElement.blur(); setTimeout(()=>{ REG.met=readYMD('rgMet'); if(REG._edit){ RS=4; drawReg(); return; } charStep(); },30); return; }
    if(RS===4&&!REG._edit&&REG.where==='star'){ starDay(); return; }
    if(RS===4&&!REG._edit){ REG.star=null; REG.dog=regDog(); RS=5; drawReg(); return; }
    on(); }; }
{ const ol=$('rgLater').onclick; $('rgLater').onclick=()=>{ if(RS===2&&!REG._edit){ REG.met=null; charStep(); return; } ol(); }; }
{ const ob=$('rgBack').onclick; $('rgBack').onclick=()=>{ if(RS===4&&!REG._edit){ charStep(); return; } ob(); }; }
function charStep(){ D=JSON.parse(JSON.stringify(regDog())); CZT='br'; REG._step3=true; drawCustom(); $('custom').classList.add('step3'); $('custom').querySelector('.c-top h2').textContent='아이 캐릭터 꾸미기'; $('charDone').textContent='다음 단계'; go('custom'); }
{ const oc=$('charDone').onclick; $('charDone').onclick=()=>{ if(REG&&REG._step3){ REG._step3=false; REG.dog=JSON.parse(JSON.stringify(D)); $('custom').classList.remove('step3'); $('custom').querySelector('.c-top h2').textContent='캐릭터 만들기'; $('charDone').textContent='이대로 할게요'; back(); RS=4; drawReg(); return; } oc(); }; }
function starDay(){ const pg=page({title:'별이 된 날',sub:'정확한 날짜가 기억나지 않아도 괜찮아요.',html:'<label class="f-lb">날짜 · 선택</label><div class="ymd" id="sdYmd"></div><p class="pg-s" style="margin-top:14px">함께한 추억을 떠올리는 데 사용해요.\n알림은 설정에서 바꿀 수 있어요.</p>',
  body:()=>drawYMD('sdYmd',REG.star&&REG.star.date),
  primary:['섬에 데려가기',()=>{ REG.star={on:true,date:readYMD('sdYmd'),letter:'',vis:'me'}; fin(); }], link:['날짜 없이 계속하기',()=>{ REG.star={on:true,date:null,letter:'',vis:'me'}; fin(); }]});
  const fin=()=>{ REG.dog=regDog(); back(); RS=5; drawReg(); }; }

/* ---------- 09 오늘의 마음 · M1 ---------- */
{ const om=openMood; openMood=function(){ $('moodQ').textContent=kLabel(TODAY()); S.promptDay=TODAY(); om(); const cur=S.weather[TODAY()]; if(cur){ setTimeout(()=>document.querySelector(`.mc[data-m="${cur}"]`)?.click(),520); } }; }
$('moodSave').onclick=()=>{ if(!MOOD) return; const m=MOOD; S.weather[TODAY()]=m; S.moods.push({m,d:new Date()}); $('island').classList.remove('m-sun','m-rain','m-cloud','m-moon'); $('island').classList.add('m-'+m); setBg(m); PREV_MOOD=m; AI_CACHE=null;
  $('mood').classList.remove('on'); $('moodDim').classList.remove('on');
  setTimeout(()=>page({title:'오늘의 날씨를 남겼어요',icon:MIMG[m],label:MLB[m],sub:'오늘의 기록이 달력에 담겼어요.\n글을 더 남기고 싶다면\n감정 기록에서 이어 쓸 수 있어요.',
    primary:['나의 섬으로 가기',()=>back()], link:['글도 남기기',()=>{ back(); setTimeout(()=>{ tabGo('emo'); setTimeout(()=>writeJ(TODAY()),450); },350); }]}),260); };

/* ---------- 10 나의 섬 말풍선 ---------- */
function islSay(){ const p=S.pets[0], el=$('islSay'); if(!el) return; if(!p){ el.classList.remove('on'); return; }
  const L=p.star&&p.star.on?['오늘도 나 보러 와 줬구나 ?','여기서 잘 지내고 있어 !','보고 싶었어 ?']:['언니 나 보러 온거야 ?','오늘은 뭐 하고 놀까 ?','같이 산책 갈래 ?'];
  el.textContent=L[Math.floor(Math.random()*L.length)]; el.classList.remove('on'); setTimeout(()=>el.classList.add('on'),600); }

/* ---------- S1 설정 ---------- */
{ const ods=drawSt; drawSt=function(){ if(SM!=='home') return ods(); $('settings').classList.remove('editing'); document.getElementById('stCnt')?.remove(); const b=$('stBody');
    b.innerHTML='<h1 class="pg-t">설정</h1>'+[['me','내 프로필','이름과 나의 캐릭터'],['pets','아이 관리','아이 정보 · 캐릭터 · 공동 보호자'],['inv','공동 보호자 초대받기','초대 코드로 함께 기억하기'],['ph','사진 접근 권한','사진 선택 범위 관리'],['noti','알림 설정','마음 기록과 기념일 알림'],['app','앱으로 설치하기','홈 화면에 AFTER LIFE 추가하기'],['acc','계정','로그인 계정 · 로그아웃']]
      .map(([k,t,d])=>`<button class="menu-row" data-k="${k}"><span><b>${t}</b><small>${d}</small></span><i class="chev">›</i></button>`).join('')+'<div style="height:120px"></div>';
    b.querySelectorAll('.menu-row').forEach(r=>r.onclick=()=>({me:myProfile,pets:()=>{ SM='list'; drawSt(); },inv:inviteIn,ph:photoAccess,noti:notiSet,app:installApp,acc:account})[r.dataset.k]()); b.scrollTop=0; }; }
function myProfile(){ page({title:'내 프로필',html:`<label class="f-lb" for="hpNick">닉네임</label><input class="f-in" id="hpNick" maxlength="20" value="${esc(S.me.name||'')}" placeholder="예: 연탄이 보호자"><div class="f-err" id="hpErr"></div><button class="btn sec" id="hpChar" style="margin-top:4px">캐릭터 꾸미기</button>`,
  body:x=>{ x.querySelector('#hpChar').onclick=()=>{ openProfile(); go('profile'); }; },
  primary:['프로필 저장',()=>{ const v=$('hpNick').value.trim(); if(!v){ $('hpNick').classList.add('err'); $('hpErr').textContent='닉네임을 입력해 주세요.'; return; } S.me.name=v; toast('프로필을 저장했어요'); back(); }]}); }
function notiSet(){ const st=Object.assign({},S.noti); page({title:'알림 설정',html:[['mood','오늘의 마음 기록','하루 한 번, 마음의 날씨를 남겨요.'],['day','함께한 날 알림','처음 만난 날과 기념일을 알려드려요.'],['mem','추억을 떠올리는 알림','함께한 사진을 천천히 꺼내 봐요.']].map(([k,t,d])=>`<div class="tg-row"><span><b>${t}</b><small>${d}</small></span><button class="tgl${st[k]?' on':''}" role="switch" aria-checked="${!!st[k]}" aria-label="${t}" data-k="${k}"></button></div>`).join('')+'<p class="pg-s" style="margin-top:18px">알림을 끄더라도 감정 기록 탭에서\n언제든 글을 남길 수 있어요.</p>',
  body:x=>x.querySelectorAll('.tgl').forEach(t=>t.onclick=()=>{ st[t.dataset.k]=!st[t.dataset.k]; t.classList.toggle('on',st[t.dataset.k]); t.setAttribute('aria-checked',st[t.dataset.k]); }),
  primary:['설정 저장하기',()=>{ S.noti=st; back(); setTimeout(()=>page({title:'알림 설정을 저장했어요',sub:'마음 기록과 추억 알림은\n설정에서 언제든 바꿀 수 있어요.',primary:['설정으로 돌아가기',()=>back()]}),320); }]}); }
function account(){ page({title:'계정',html:'<div class="info"><b>로그인되어 있어요</b><small>Google 계정으로 연결된 보호자예요.</small></div><p class="pg-s">로그아웃해도 저장한 추억과 기록은 계정에 남아 있어요.</p>',
  second:['로그아웃',()=>{ S.authed=false; popAll(); document.querySelectorAll('.screen').forEach(e=>e.classList.remove('on','left')); NAV=['splash']; $('splash').classList.add('on'); setTimeout(()=>go('login'),200); toast('로그아웃했어요'); }], link:['돌아가기',()=>back()]}); }
/* 공동 보호자 */
function inviteIn(){ page({title:'공동 보호자로 함께하기',sub:'초대받은 아이의 코드를 입력해 주세요.',html:'<label class="f-lb" for="ivCode">아이 초대 코드</label><input class="f-in" id="ivCode" maxlength="8" placeholder="예: AL-97ZP" autocapitalize="characters" autocomplete="off"><div class="f-err" id="ivErr"></div><p class="pg-s" style="margin-top:10px">아이 정보·사진·추억을 함께 관리해요.\n개인 감정 기록은 공유되지 않아요.</p>',
  primary:['초대 확인하기',()=>{ const c=$('ivCode').value.trim().toUpperCase().replace(/\s/g,''); if(!/^AL-[A-Z0-9]{4}$/.test(c)||S.pets.some(p=>p.code===c)){ invalid(c); return; } invitePreview(c); }], link:['취소하기',()=>back()]}); }
function invalid(c){ page({title:'코드를 확인해 주세요',html:`<label class="f-lb">아이 초대 코드</label><div class="info" style="font-size:16px">${esc(c||'—')}</div><p class="f-err" style="text-align:center">${S.pets.some(p=>p.code===c)?'이미 함께하고 있는 아이의 코드예요.':'사용할 수 없는 코드예요. 초대한 보호자에게 새 코드를 받아 주세요.'}</p>`,primary:['다시 입력하기',()=>back()],link:['취소하기',()=>{ back(); setTimeout(back,320); }]}); }
function invitePreview(c){ const nm=c==='AL-BORI'?'보리':'함께 기억할 아이'; page({title:`${nm}${JS.eul(nm)} 함께 기억해요`,html:`<div class="info"><b>${esc(nm)}</b><small>공동 보호자로 초대받았어요.</small></div><p class="pg-lb" style="margin:14px 0 4px">함께 관리하는 것</p><p class="pg-s">아이 정보 · 사진 · 추억 앨범</p><p class="pg-lb" style="margin:4px 0 4px">나에게만 보이는 것</p><p class="pg-s">마음의 날씨 · 개인 감정 글</p>`,
  primary:['함께 보호하기',()=>{ const pet={name:nm,type:'dog',breed:'말티즈',photos:[],rep:0,met:null,where:'with',star:null,dog:{br:7,col:'#FEEEDF',pat:'none',acc2:-1,eye:1},code:c,shared:true,memo:''}; S.pets.push(pet); coGuard(pet,true); }], link:['참여하지 않을게요',()=>{ back(); setTimeout(back,320); }]}); }
function coGuard(p,joined){ page({title:`${p.name}의 공동 보호자`,html:`<div class="info"><b>${p.shared?'아이를 등록한 보호자':'나'}</b><small>${p.shared?'처음 이 섬을 만든 보호자':'아이를 등록한 보호자'}</small></div><div class="info"><b>공동 보호자 ${p.shared?1:(p.co||0)}명</b><small>아이 정보·사진·추억을 함께 관리</small></div><label class="f-lb">초대 코드</label><div class="info" style="font-size:16px">${esc(p.code||(p.code=newCode()))}</div><p class="pg-s">개인 감정 기록은 각 보호자에게만 보여요.</p>`,
  primary:['초대 코드 공유하기',()=>shareCode(p)], link:['아이 관리로 돌아가기',()=>{ if(joined){ popAll(); SM='list'; tabGo('set'); setTimeout(()=>{ SM='list'; drawSt(); },60); } else back(); }]}); }
async function copyText(t){ try{ await navigator.clipboard.writeText(t); toast('복사했어요'); return true; }catch(e){ toast(`복사하지 못했어요. 코드를 길게 눌러 직접 복사해 주세요: ${t}`); return false; } }
function shareCode(p){ page({title:'함께 기억할 보호자에게',html:`<label class="f-lb">아이 초대 코드</label><div class="info" style="font-size:18px;user-select:all">${esc(p.code)}</div><p class="pg-s">초대 코드를 전달해 주세요.\n설정에서 코드를 입력하면 함께할 수 있어요.</p><div class="info"><small>공유 범위: 아이 정보 · 사진 · 추억<br>개인 감정 기록은 공유되지 않아요.</small></div>`,
  second:['코드 복사하기',()=>copyText(p.code)], primary:['초대 코드 공유하기',async()=>{ const t=`AFTER LIFE에서 ${p.name}${JS.eul(p.name)} 함께 기억해요. 초대 코드: ${p.code}`; if(navigator.share){ try{ await navigator.share({title:'AFTER LIFE 초대',text:t}); }catch(e){} } else copyText(t); }], link:['공동 보호자로 돌아가기',()=>back()]}); }
/* 아이 관리 → P-info */
function fmtD(d){ d=d?new Date(d):null; return d&&!isNaN(d)?`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`:'기억나지 않아요'; }
function petInfo(p){ const ty=p.type==='etc'?(p.etc||'다른 친구'):{dog:'강아지',cat:'고양이'}[p.type]||'강아지';
  page({title:p.name,html:`<div style="width:150px;height:130px;margin:0 auto 14px">${petL(p.dog)}</div><p class="pg-s">${esc(ty)} · ${esc(p.breed||'품종 모름')}\n처음 만난 날 · ${fmtD(p.met)}\n${p.star&&p.star.on?'무지개다리를 건넜어요':'함께 지내고 있어요'}</p>`,
    second:['캐릭터 꾸미기',()=>openCZ(p)], primary:['아이 정보 수정하기',()=>petEdit(p)], link:['공동 보호자 보기',()=>coGuard(p)]}); }
function petEdit(p){ const md=p.met?ymd(new Date(p.met)):''; page({title:'아이 정보 수정',html:`<label class="f-lb" for="peN">이름</label><input class="f-in" id="peN" maxlength="20" value="${esc(p.name)}"><label class="f-lb" for="peB">동물 · 품종</label><input class="f-in" id="peB" maxlength="40" value="${esc(p.breed||'')}" placeholder="예: 믹스견"><label class="f-lb" for="peD">처음 만난 날</label><input class="f-in" id="peD" type="date" max="${TODAY()}" value="${md}"><label class="f-lb" for="peW">함께하는 상태</label><select class="f-in" id="peW"><option value="with">함께 지내고 있어요</option><option value="star">무지개다리를 건넜어요</option></select><div class="f-err" id="peErr"></div>`,
  body:x=>{ x.querySelector('#peW').value=p.star&&p.star.on?'star':'with'; },
  primary:['아이 정보 저장',()=>{ const n=$('peN').value.trim(); if(!n){ $('peN').classList.add('err'); $('peErr').textContent='이름을 입력해 주세요.'; return; } const dv=$('peD').value; if(dv&&dv>TODAY()){ $('peErr').textContent='미래 날짜는 고를 수 없어요.'; return; }
    p.name=n; p.breed=$('peB').value.trim(); p.met=dv?kd(dv):null; const w=$('peW').value; p.star=w==='star'?Object.assign({on:true,date:null},p.star||{},{on:true}):null; p.where=w; drawPets(); 
    back(); setTimeout(()=>{ back(); setTimeout(()=>page({title:'아이 정보를 저장했어요',sub:'변경한 정보는 공동 보호자에게도 같이 보여요.',primary:['아이 정보로 돌아가기',()=>{ back(); setTimeout(()=>petInfo(p),330); }]}),330); },330); }]}); }
{ const ods=drawSt; drawSt=function(){ ods(); if(SM!=='list') return; document.querySelectorAll('#petsRow .pc2').forEach((c,i)=>{ const p=S.pets[i]; if(!p) return; c.style.cursor='pointer'; c.onclick=e=>{ if(e.target.closest('.more,.pc2-menu,.code,.th')) return; petInfo(p); }; });
  const a=document.querySelector('#petsRow .pc-addbar'); if(a) a.onclick=()=>{ if(S.pets.length>=4){ toast('지금은 네 마리까지 함께할 수 있어요'); return; } S.addMode=true; setWelcome(); NAV=['island','settings']; go('gallery'); }; }; }

/* ---------- 저장소 · 앨범 (L0~L6, 11, 12) ---------- */
{ const ops=openPetShelf; openPetShelf=function(p,fresh){ ops(p,fresh); setTimeout(()=>{ const own=S.books.filter(b=>b.pet===p), has=(p.photos||[]).length; const emp=$('psEmpty');
    if(!own.length&&!has){ $('psBooks').innerHTML=''; if(!emp){ const d=document.createElement('div'); d.id='psEmpty'; d.className='ps-empty'; d.innerHTML='<h2>아직 앨범이 없어요</h2><p>우리 아이의 사진으로 첫 번째 추억 앨범을 만들어 보세요.</p>'; $('petShelf').appendChild(d); } $('psAdd').innerHTML='<span>+</span> 앨범 만들기'; }
    else { emp?.remove(); $('psAdd').innerHTML='<span>+</span> 앨범 추가하기'; }
    $('psBooks').querySelectorAll('.book').forEach((el,i)=>{ const r=petAlbums(p)[i]; if(r) el.onclick=()=>albumView(p,r,0); }); },60); }; }
$('psAdd').onclick=()=>newAlbum(PS);
function newAlbum(p,preset){ const st={title:'',sel:new Set()}; const pg=page({title:'새 추억 앨범',html:`<label class="f-lb" for="naT">앨범 이름</label><input class="f-in" id="naT" maxlength="30" placeholder="예: ${esc(p.name)}와의 바다 여행"><div class="f-err" id="naErr"></div><button class="menu-row" id="naPick"><span><b>사진 선택</b><small id="naCnt">한 장 이상 선택해 주세요.</small></span><i class="chev">›</i></button><p class="pg-s" style="margin-top:16px">함께 보호하는 아이의 앨범은\n공동 보호자와 공유돼요.</p>`,
  body:x=>{ x.querySelector('#naPick').onclick=()=>pickPhotos(p,st,()=>{ $('naCnt').textContent=st.sel.size?`선택한 사진 · ${st.sel.size}장`:'한 장 이상 선택해 주세요.'; pg._p.textContent=st.sel.size?'앨범 만들기':'사진 선택하기'; }); },
  primary:['사진 선택하기',()=>{ const t=$('naT').value.trim(); if(!t){ $('naT').classList.add('err'); $('naErr').textContent='앨범 이름을 입력해 주세요.'; return; } if(!st.sel.size){ $('naPick').click(); return; }
    const r={pet:p,title:t,photos:[...st.sel].map(u=>({u,cap:''})),made:new Date()}; S.books.push(r); back(); setTimeout(()=>{ openPetShelf(p,r); page({title:'앨범을 만들었어요',label:t,sub:`선택한 사진 ${r.photos.length}장이 앨범에 담겼어요.`,primary:['추억 재생하기',()=>{ back(); setTimeout(()=>openPlayer(p,r),330); }],link:['앨범으로 돌아가기',()=>back()]}); },330); }],
  link:['취소하기',()=>back()]}); }
function pickPhotos(p,st,done){ const pool=[...new Set([...(p.photos||[]),...S.photos])]; const pg=page({title:'사진 선택',sub:'불러온 사진에서\n앨범에 넣을 사진을 선택해 주세요.',html:`<div class="info"><b id="ppN">선택한 사진 · ${st.sel.size}장</b><small>사진을 누르면 선택하거나 해제할 수 있어요.</small></div><div class="ph-grid" id="ppG"></div><p class="pg-s">선택한 사진만 이 앨범에 담겨요.</p>`,
  body:x=>{ const g=x.querySelector('#ppG'); const draw=()=>{ g.innerHTML=''; pool.forEach(u=>{ const b=document.createElement('button'); b.style.backgroundImage=`url("${u}")`; b.setAttribute('aria-label','사진'); b.className=st.sel.has(u)?'on':''; b.onclick=()=>{ st.sel.has(u)?st.sel.delete(u):st.sel.add(u); draw(); }; g.appendChild(b); });
      const a=document.createElement('button'); a.className='add'; a.textContent='+'; a.setAttribute('aria-label','사진 불러오기'); a.onclick=()=>{ const i=document.createElement('input'); i.type='file'; i.accept='image/*'; i.multiple=true; i.onchange=()=>{ const u=[...i.files].map(f=>URL.createObjectURL(f)); pool.push(...u); S.photos.push(...u); u.forEach(x=>st.sel.add(x)); draw(); }; i.click(); }; g.appendChild(a);
      x.querySelector('#ppN').textContent=`선택한 사진 · ${st.sel.size}장`; if(pg._p){ pg._p.disabled=!st.sel.size; pg._p.textContent=st.sel.size?`${st.sel.size}장 담기`:'사진을 선택해 주세요'; } }; setTimeout(draw,0); },
  primary:['사진을 선택해 주세요',()=>{ done(); back(); },true], link:['다시 선택하기',()=>{ st.sel.clear(); pg.querySelector('#ppG').innerHTML=''; back(); setTimeout(()=>pickPhotos(p,st,done),330); }]}); }
function albumView(p,r,i){ const n=r.photos.length; if(!n){ openPlayer(p,r); return; } const ph=r.photos[i];
  page({title:r.title,label:`추억 ${i+1} / ${n}`,html:`<div class="mem-img" style="background-image:url('${ph.u}')"></div><p class="pg-lb">${esc(ph.cap||['함께한 풍경을 기억해요.','다시 꺼내 보고 싶은 순간','그날의 공기가 떠올라요.'][i%3])}</p><p class="pg-s">${p.shared||p.co?'이 앨범은 공동 보호자와 함께 볼 수 있어요.':'이 앨범은 공동 보호자와 함께 볼 수 있어요.'}</p>`,
    second:['추억 재생하기',()=>openPlayer(p,r)], primary:[i<n-1?'다음 추억':'처음부터 보기',()=>{ back(); setTimeout(()=>albumView(p,r,i<n-1?i+1:0),330); }]}); }
{ const of=$('plFile').onchange; $('plFile').onchange=e=>{ const had=PL&&PL.alb; of(e); if(had) setTimeout(()=>page({title:'추억을 더 담았어요',sub:'선택한 사진을 기존 앨범에 추가했어요.',primary:['앨범 보기',()=>back()],link:['저장소로 돌아가기',()=>{ back(); setTimeout(()=>tabGo('store'),330); }]}),400); }; }

/* ---------- 감정 기록 E1~E8 · 25 · 26 · R ---------- */
let E1M=null;
{ const oe=openEmo; openEmo=function(){ $('emo').classList.remove('m25','dt'); E1M=E1M||new Date(new Date().getFullYear(),new Date().getMonth(),1); drawE1(); }; }
function drawE1(){ const y=E1M.getFullYear(), m=E1M.getMonth(); $('e1Ym').textContent=`${y}년 ${m+1}월`; const first=new Date(y,m,1).getDay(), n=new Date(y,m+1,0).getDate(), t=TODAY(); let h=''; for(let i=0;i<first;i++) h+='<span></span>';
  for(let d=1;d<=n;d++){ const k=ymd(new Date(y,m,d)), w=S.weather[k], j=S.journal[k]; h+=`<button data-k="${k}" class="${k===t?'today':''}${k>t?' fut':''}" aria-label="${m+1}월 ${d}일${w?' '+MLB[w]:''}${j?' 글 있음':''}">${d}${w?`<img src="${MIMG[w]}" alt="">`:''}${j&&!w?'<i class="dot"></i>':''}</button>`; }
  $('e1Days').innerHTML=h; $('e1Days').querySelectorAll('button').forEach(b=>b.onclick=()=>dayView(b.dataset.k)); }
$('e1Prev').onclick=()=>{ E1M=new Date(E1M.getFullYear(),E1M.getMonth()-1,1); drawE1(); };
$('e1Next').onclick=()=>{ E1M=new Date(E1M.getFullYear(),E1M.getMonth()+1,1); drawE1(); };
$('e1Today').onclick=()=>dayView(TODAY());
$('e1Write').onclick=()=>writeJ(TODAY());
$('e1Month').onclick=()=>{ openEmo25(); };
$('emOvBack').onclick=()=>$('emo').classList.remove('m25');
$('emBack').onclick=()=>{ $('emo').classList.remove('dt'); $('emo').classList.add('m25'); };
function dayView(k){ const t=TODAY(); if(k>t){ page({title:'아직 오지 않은 날이에요',sub:'감정 기록은 오늘과 지난 날짜에 남길 수 있어요.',primary:['달력으로 돌아가기',()=>back()]}); return; }
  const w=S.weather[k], j=S.journal[k], isT=k===t;
  if(j){ page({title:kLabel(k),icon:w?MIMG[w]:null,label:w?MLB[w]:'날씨를 남기지 않은 날',html:`<div class="info" style="text-align:center;white-space:pre-line">${esc(j.body)}<small>나만 보는 기록</small></div>`,
      second:isT?['오늘 날씨 수정하기',()=>{ back(); setTimeout(()=>{ tabGo('isle'); setTimeout(openMood,400); },330); }]:null, primary:['글 수정하기',()=>{ back(); setTimeout(()=>writeJ(k),330); }], link:['달력으로 돌아가기',()=>back()]}); }
  else page({title:kLabel(k),icon:w?MIMG[w]:null,label:w?MLB[w]:'날씨를 남기지 않은 날',sub:(w?'이날 남긴 마음의 날씨\n\n':'')+'아직 글을 남기지 않았어요.\n그날의 마음을 편하게 적어 보세요.\n\n이 기록은 나에게만 보여요.',
      second:isT?['날씨 수정하기',()=>{ back(); setTimeout(()=>{ tabGo('isle'); setTimeout(openMood,400); },330); }]:null, primary:['글 쓰기',()=>{ back(); setTimeout(()=>writeJ(k),330); }]}); }
function writeJ(k){ if(k>TODAY()){ dayView(k); return; } const w=S.weather[k], old=S.journal[k]?S.journal[k].body:''; let saving=false;
  const dirty=()=>($('jT')?.value||'')!==old;
  const leave=()=>{ if(!dirty()){ back(); return; } page({title:'글 작성을 그만할까요?',sub:'저장하지 않은 변경 내용은 사라져요.\n기존에 저장한 글은 그대로 남아요.',primary:['계속 작성하기',()=>back()],link:['변경하지 않고 나가기',()=>{ back(); setTimeout(back,330); }]}); };
  const pg=page({title:kLabel(k),label:w?MLB[w]:'',html:`<label class="f-lb" for="jT">오늘 마음에 남은 이야기</label><textarea class="f-in" id="jT" maxlength="3000">${esc(old)}</textarea><p class="pg-s" style="margin-top:12px">공동 보호자에게도 공개되지 않아요.</p>`, onBack:leave,
    primary:['기록 저장하기',()=>{ if(saving) return; const v=$('jT').value; if(!v.trim()){ page({title:'아직 글을 적지 않았어요',sub:'짧은 한 문장도 괜찮아요.\n마음에 남은 이야기를 적어 주세요.',primary:['글 작성하기',()=>back()],link:['달력으로 돌아가기',()=>{ back(); setTimeout(back,330); }]}); return; }
      saving=true; pg._p.disabled=true; pg._p.textContent='저장하는 중…';
      setTimeout(()=>{ const now=new Date(); S.journal[k]={body:v.trim(),created:(S.journal[k]&&S.journal[k].created)||now,updated:now}; saving=false; drawE1(); back(); setTimeout(()=>{ dayView(k); toast('기록을 저장했어요'); },330); },350); }],
    link:['나중에 쓸게요',leave]}); }
function openEmo25(){ const now=new Date(); EMO={y:now.getFullYear(),mo:now.getMonth(),days:{}}; Object.entries(S.weather).forEach(([k,m])=>{ const d=kd(k); if(d.getFullYear()===EMO.y&&d.getMonth()===EMO.mo) EMO.days[d.getDate()]=m; });
  $('emo').classList.add('m25'); $('emYm').textContent=`${EMO.y}년 ${EMO.mo+1}월`;
  const cnt={sun:0,moon:0,cloud:0,rain:0}; Object.values(EMO.days).forEach(m=>cnt[m]++); const tot=Object.values(cnt).reduce((a,b)=>a+b,0);
  $('emBub').innerHTML=''; if(!tot){ $('emBub').innerHTML='<p class="pg-s" style="padding-top:120px">아직 이번 달에 남긴 마음의 날씨가 없어요.\n마음을 남기면 이곳에서 모아 볼 수 있어요.</p>'; return; }
  const order=Object.keys(cnt).filter(k=>cnt[k]).sort((a,b)=>cnt[b]-cnt[a]); const pos=[[200,150],[305,265],[95,275],[215,350]];
  order.forEach((k,i)=>{ const sz=Math.round(90+120*Math.sqrt(cnt[k]/tot)); const b=document.createElement('button'); b.className='em-b'; b.style.cssText=`width:${sz}px;height:${sz}px;left:${pos[i][0]-sz/2}px;top:${pos[i][1]-sz/2}px;animation-delay:${-i*1.3}s`; b.innerHTML=`<img src="${MIMG[k]}" alt="">`; b.setAttribute('aria-label',`${MLB[k]} ${cnt[k]}일`); b.onclick=()=>{ $('emo').classList.remove('m25'); openEmoDt(); }; $('emBub').appendChild(b); }); }
{ const od=openEmoDt; openEmoDt=function(){ od(); $('emo').classList.remove('m25'); const {y,mo,days}=EMO; const prev={}; Object.entries(S.weather).forEach(([k,m])=>{ const d=kd(k); if(d.getFullYear()===(mo?y:y-1)&&d.getMonth()===(mo?mo-1:11)) prev[m]=(prev[m]||0)+1; });
    const cur={}; Object.values(days).forEach(m=>cur[m]=(cur[m]||0)+1); let c=document.getElementById('emCmp'); if(!c){ c=document.createElement('div'); c.id='emCmp'; c.className='em-cmp'; $('emFl').parentNode.after(c); }
    const df=k=>{ const v=(cur[k]||0)-(prev[k]||0); return (v>0?'+ ':'')+v+'일'; };
    c.innerHTML=`<b>지난 달과 비교하면</b><div class="row">${['sun','rain','cloud','moon'].map(k=>`<div><img src="${MIMG[k]}" alt="${MLB[k]}">${df(k)}</div>`).join('')}</div><p>${(cur.sun||0)>(prev.sun||0)?'지난달보다 맑은 날이 조금 더 많아졌어요':'지난달과 비슷한 마음의 날씨였어요'}</p>`;
    $('emPick').onclick=()=>page({title:`${mo===11?y+1:y}년 ${mo===11?1:mo+2}월의 마음`,sub:'아직 돌아볼 기록이 없어요.\n마음을 남기면 이곳에서 모아 볼 수 있어요.',primary:[`${y}년 ${mo+1}월로 돌아가기`,()=>back()]}); }; }
// 데모 감정 데이터 제거: 실제 기록만 사용
emoData=function(){ const now=new Date(), y=now.getFullYear(), mo=now.getMonth(), days={}; Object.entries(S.weather).forEach(([k,m])=>{ const d=kd(k); if(d.getFullYear()===y&&d.getMonth()===mo) days[d.getDate()]=m; }); return {y,mo,days}; };

/* ---------- 커뮤니티 C5~C8 · D1 ---------- */
{ const os=$('lvSave').onclick; $('lvSave').onclick=()=>{ const n0=(S.posts||[]).length; os(); setTimeout(()=>{ if(NAV[NAV.length-1]==='leave') return; page({title:'이야기를 남겼어요',sub:'함께 기억하는 섬에\n보호자님의 이야기가 놓였어요.',second:['이야기 공유하기',()=>page({title:'이야기 함께 나누기',sub:'우리 아이를 기억하는 이야기를\n함께 나누고 싶은 사람에게 전해 보세요.\n\n공유 링크를 복사하거나\n기기의 공유 메뉴를 이용할 수 있어요.',second:['링크 복사하기',()=>copyText(location.href.split('#')[0]+'#story')],primary:['이야기 공유하기',async()=>{ if(navigator.share){ try{ await navigator.share({title:'AFTER LIFE 이야기',url:location.href.split('#')[0]+'#story'}); }catch(e){} } else copyText(location.href.split('#')[0]+'#story'); }],link:['이야기로 돌아가기',()=>back()]})],primary:['내 이야기 보기',()=>back()],link:['커뮤니티로 돌아가기',()=>{ back(); setTimeout(()=>tabGo('comm'),330); }]}); },450); }; }
{ const lb=$('leave').querySelector('[data-back]'); if(lb){ lb.removeAttribute('data-back'); lb.onclick=()=>{ const dirty=($('lvMsg').value.trim()||$('lvNick').value.trim()||window.drew); if(!dirty){ back(); return; } page({title:'작성을 그만할까요?',sub:'저장하지 않은 내용은 사라져요.\n계속 작성하거나 나갈 수 있어요.',primary:['계속 작성하기',()=>back()],link:['저장하지 않고 나가기',()=>{ back(); setTimeout(()=>{ $('lvMsg').value=''; back(); },330); }]}); }; } }

/* ---------- 14 알림: 시간 표시 ---------- */
{ const od=openDiary; openDiary=function(){ od(); setTimeout(()=>document.querySelectorAll('#ntList .nt-it').forEach((b,i)=>{ if(!b.querySelector('.tm')){ const s=document.createElement('small'); s.className='tm'; s.style.display='block'; s.style.marginTop='4px'; s.textContent=['오늘 · 오전 9:00','오늘 · 오전 8:30','어제 · 오후 6:00'][i]||'최근'; (b.querySelector('span:last-child')||b).appendChild(s); } }),120); }; }
{ const oa=drawAI; drawAI=function(v){ oa(v); const t=document.querySelector('#dyAi .dy-t'); if(t&&!t.querySelector('.tm')) t.insertAdjacentHTML('beforeend',`<small class="tm" style="display:block;font:400 12px var(--sans);color:var(--muted);margin-top:2px">오늘 · ${new Date().getHours()<12?'오전':'오후'} ${(new Date().getHours()%12)||12}:00</small>`); }; }
{ const w=(f)=>function(...a){ if(S.guest){ guestGate(); return; } return f.apply(this,a); };
  openReg=w(openReg); writeJ=w(writeJ); newAlbum=w(newAlbum); openMood=w(openMood); myProfile=w(myProfile); inviteIn=w(inviteIn); }

/* polish: 커뮤니티 C1/C2 상태 */
$('cmPill').onclick=()=>{ $('comm').classList.add('lst'); $('cmDd').classList.add('open'); $('cmList').classList.add('open'); };
{ const ob=$('cmBack').onclick; $('cmBack').onclick=()=>{ if($('comm').classList.contains('lst')){ $('comm').classList.remove('lst'); $('cmDd').classList.remove('open'); $('cmList').classList.remove('open'); return; } ob(); }; }
{ const oc=openComm; openComm=function(){ $('comm').classList.remove('lst'); oc(); }; }
{ const oe=enterStone; enterStone=function(i){ $('comm').classList.remove('lst'); oe(i); }; }
/* polish: 25 빈 상태 */
{ const o25=openEmo25; openEmo25=function(){ o25(); const has=Object.keys(EMO.days).length; $('emo').classList.toggle('empty',!has); if(has) return;
  const box=$('emBub'); box.innerHTML=''; [['sun',140,200,130],['moon',100,305,235],['cloud',96,97,250],['rain',76,205,330]].forEach(([k,sz,x,y])=>{ const b=document.createElement('div'); b.className='em-b ghost'; b.style.cssText=`width:${sz}px;height:${sz}px;left:${x-sz/2}px;top:${y-sz/2}px`; b.innerHTML=`<img src="${MIMG[k]}" alt="">`; box.appendChild(b); });
  const c=document.createElement('div'); c.className='em-empty'; c.innerHTML='<b>아직 이번 달의 마음이 없어요</b>하루 한 번 마음의 날씨를 남기면\n이곳에 비눗방울로 모여요.<br><button type="button">오늘의 마음 남기기</button>'; c.style.whiteSpace='pre-line';
  c.querySelector('button').onclick=()=>{ tabGo('isle'); setTimeout(openMood,450); }; box.appendChild(c); }; }

/* ---- 이미 아이가 있으면: 갤러리 연동 = 앨범에 담기 (등록 X) ---- */
const realPets=()=>S.pets.filter(p=>!p.demo);
const hasPets=()=>realPets().length>0&&!S.addMode;
function syncGD(){ const c=$('gallery-done').querySelectorAll('.copy'); if(hasPets()){ c[1].innerHTML='불러온 사진을<br>우리 아이의 앨범에 담아 둘게요.'; $('goReg').textContent='앨범에 담기'; $('skipMemo').textContent='나중에 할게요.'; }
  else { c[1].innerHTML='이제 우리 아이에 대한<br>보호자님의 기억을 남겨주세요.'; $('goReg').textContent='네, 남겨볼래요.'; $('skipMemo').textContent='남기지 않고 넘어갈래요.'; } }
{ const og=go; go=function(id){ if(id==='gallery-done') syncGD(); return og(id); }; }
function photosToAlbum(p){ const ph=S.photos.slice(); if(!ph.length){ tabGo('isle'); return; }
  p.photos=[...new Set([...(p.photos||[]),...ph])]; const d=new Date();
  const r={pet:p,title:`${d.getMonth()+1}월 ${d.getDate()}일`,photos:ph.map(u=>({u,cap:''})),made:d}; S.books.push(r);
  tabGo('isle'); setTimeout(()=>{ openPetShelf(p,r); toast(`${p.name}의 앨범에 사진 ${ph.length}장을 담았어요`); },420); }
function choosePet(done){ const L=realPets(); if(L.length===1){ done(L[0]); return; }
  page({title:'어떤 아이의 앨범에 담을까요?',sub:'불러온 사진을 담을 아이를 골라 주세요.',html:L.map((p,i)=>`<button class="menu-row" data-i="${i}"><span><b>${esc(p.name)}</b><small>${p.star&&p.star.on?'무지개다리를 건넜어요':'함께 지내고 있어요'} · 사진 ${(p.photos||[]).length}장</small></span><i class="chev">›</i></button>`).join(''),
    body:x=>x.querySelectorAll('.menu-row').forEach(b=>b.onclick=()=>done(L[+b.dataset.i])), link:['취소하기',()=>back()]}); }
{ const og=$('goReg').onclick; $('goReg').onclick=()=>{ if(hasPets()){ choosePet(photosToAlbum); return; } og(); }; }
{ const os=$('skipMemo').onclick; $('skipMemo').onclick=()=>{ if(hasPets()){ tabGo('isle'); return; } os(); }; }
{ const os=$('skipGal').onclick; $('skipGal').onclick=()=>{ if(hasPets()){ tabGo('isle'); return; } os(); }; }
{ const ol=$('gLogin').onclick; $('gLogin').onclick=()=>{ if(realPets().length){ S.authed=true; S.guest=false; S.addMode=false; toIsland(null,true); toast('다시 만나서 반가워요'); return; } ol(); }; }
/* ---- 뒤로가기 안전장치: 스택이 비어도 갈 곳으로 ---- */
{ const ob=back; back=function(){ if(NAV.length<2){ const cur=NAV[0]; if(cur==='island'||cur==='splash') return; if(cur==='login'){ showOnly('splash'); NAV=['splash']; return; }
    if(realPets().length){ tabGo('isle'); } else { document.querySelectorAll('.screen').forEach(x=>x.classList.remove('on','left')); $('login').classList.add('on'); $('splash').classList.add('on'); NAV=['splash','login']; } return; } ob(); }; }
{ const oi=toIsland; toIsland=function(a,b){ S.addMode=false; return oi(a,b); }; }

/* ---- 앱으로 설치하기 (PWA) ---- */
const APP_URL='https://afterlife-liard.vercel.app/';
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); window.__bip=e; });
window.addEventListener('appinstalled',()=>{ window.__bip=null; toast('홈 화면에 AFTER LIFE를 설치했어요'); });
function installApp(){ const ua=navigator.userAgent, ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1), and=/Android/.test(ua);
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone; const onSite=location.origin+'/'===APP_URL;
  if(standalone){ page({title:'앱으로 보고 있어요',sub:'AFTER LIFE가 이미 홈 화면에 설치되어 있어요.\n홈 화면의 아이콘으로 언제든 다시 들어올 수 있어요.',primary:['설정으로 돌아가기',()=>back()]}); return; }
  const steps=ios?['Safari로 이 주소를 열어 주세요.','아래쪽의 공유 버튼(네모에 위쪽 화살표)을 눌러 주세요.','"홈 화면에 추가"를 누르고 "추가"를 눌러 주세요.']
    :and?['Chrome으로 이 주소를 열어 주세요.','오른쪽 위 ⋮ 메뉴를 눌러 주세요.','"앱 설치" 또는 "홈 화면에 추가"를 눌러 주세요.']
    :['Chrome이나 Edge로 이 주소를 열어 주세요.','주소창 오른쪽의 설치 아이콘을 눌러 주세요.','"설치"를 누르면 앱처럼 따로 열려요.'];
  const pg=page({title:'앱으로 설치하기',sub:'홈 화면에 AFTER LIFE를 추가하면\n앱처럼 바로 열어 볼 수 있어요.',
    html:`<img src="/img/logo-s.png" alt="" style="width:150px;margin:6px auto 18px;display:block"><div class="info" style="text-align:left"><b>${ios?'iPhone · iPad':and?'Android':'컴퓨터'}에서 설치하는 방법</b><small style="display:block;margin-top:6px;line-height:1.75">${steps.map((t,i)=>`${i+1}. ${t}`).join('<br>')}</small></div>${onSite?'':`<label class="f-lb">설치 주소</label><div class="info" style="font-size:14px;user-select:all;word-break:break-all">${APP_URL}</div>`}`,
    primary:[window.__bip?'홈 화면에 설치하기':(onSite?'설치 방법대로 진행해 주세요':'설치 주소 열기'),async()=>{ if(window.__bip){ const e=window.__bip; e.prompt(); try{ const r=await e.userChoice; if(r.outcome==='accepted'){ window.__bip=null; back(); } }catch(x){} return; } if(!onSite) window.open(APP_URL,'_blank'); },onSite&&!window.__bip],
    second:onSite?null:['주소 복사하기',()=>copyText(APP_URL)], link:['돌아가기',()=>back()]}); }

/* ---- 로그인 없이 시작: 게이트 없이 바로 일반 흐름 ---- */
enterGuest=function(){ S.guest=false; S.authed=false; S.guardian=null; S.pets=S.pets.filter(p=>!p.demo); setWelcome(); go('gallery'); };
guestGate=function(){};
account=function(){ if(S.authed){ return page({title:'계정',html:'<div class="info"><b>로그인되어 있어요</b><small>Google 계정으로 연결된 보호자예요.</small></div><p class="pg-s">로그아웃해도 저장한 추억과 기록은 계정에 남아 있어요.</p>',
    second:['로그아웃',()=>{ S.authed=false; back(); toast('로그아웃했어요'); }], link:['돌아가기',()=>back()]}); }
  page({title:'계정',html:'<div class="info"><b>로그인 없이 사용하고 있어요</b><small>기록은 이 기기에만 남아 있어요.</small></div><p class="pg-s">Google 계정으로 로그인하면\n다른 기기에서도 기록을 이어 볼 수 있어요.</p>',
    primary:['Google로 로그인하기',()=>{ S.authed=true; back(); toast('Google 계정으로 로그인했어요'); }], link:['돌아가기',()=>back()]}); };
myProfile=function(){ openProfile(); go('profile'); };
