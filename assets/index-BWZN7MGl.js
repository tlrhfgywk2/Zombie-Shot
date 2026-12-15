(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const eo="m13 2-2 6-6-2 3 6-6 3 7 1 2 6 3-6 7-2-6-3 2-6-4 3Z",wf="m12 2 2.2 6.1L20 5.4l-2.7 5.4 4.7 1.3-5.2 2.2 2 5.7-5.1-3.2L12 22l-1.8-5.2L5.1 20l2-5.7L2 12.1l4.7-1.3L4 5.4l5.8 2.7L12 2Z",Ef='<path d="M3 20V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Z"/>',to="explosion",lu={shield:["보호막",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/>'],mutation:["변이",'<path d="M5 2c0 11 14 9 14 20M19 2C19 13 5 11 5 22M6 5h12M9 9h6M9 15h6M6 19h12"/>'],support:["지원",'<path d="M3 12h14m-5-5 5 5-5 5M20 4v16"/>'],damage:["기본 피해",'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'],heat:["발열",'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8m6-11h2m-2 4h2"/><circle cx="12" cy="18" r="1.1"/>',"heat"],wound:["상처",'<path d="M5 4l14 16M19 4L5 20"/>',"wound"],explosive:["표적 폭발치",`<path d="${eo}"/>`,to],spread:["주변 폭발치",`<path d="${eo}" transform="translate(0 3.6) scale(.66)"/><path d="M15 12h2l4-6m-4 0h4v4m-4 2 4 6m-4 0h4v-4"/>`,to],consumption:["기폭 소모율",`<path d="${eo}" transform="translate(4 0) scale(.68)"/><path d="M12 16v6m-4-4 4 4 4-4"/>`,to],transfer:["충격 전이율",`<path d="${wf}" transform="translate(0 5.1) scale(.56)"/><path d="M14 12h8m-4-4 4 4-4 4"/>`,"impact"],vulnerability:["취약",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/><path d="m12 2-2 7 5 2-5 4 2 7"/>',"vulnerability"],turns:["지속 시간",'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],copy:["복제",'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'],echo:["반향 타격",'<path d="M20 8a9 9 0 1 0 .5 7M20 3v5h-5M12 8v4l3 2"/>'],credits:["보급권",'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Zm11 0v3m0 2v2m0 2v3"/>'],stock:["현재 탄약",'<path d="m4 8 3-4 3 4v12H4Zm10 0 3-4 3 4v12h-6ZM4 16h6m4 0h6"/>',"stock"],followUp:["직전 직접 피해 계승",'<circle cx="6" cy="12" r="3"/><path d="M3 5h5M2 19h6m4-7h10m-5-5 5 5-5 5"/>'],finisher:["마지막 탄 피해 배율",'<path d="M2 9h4v7H2zm7 0h4v7H9z"/><path d="M17 7h5v11h-5z" fill="currentColor"/>'],execution:["처형 피해 배율",'<path d="M6 16a9 9 0 1 1 12 0v3h-3v2H9v-2H6Z"/><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>'],resonance:["최다 탄종당 추가 피해",Ef],mixed:["서로 다른 탄종당 추가 피해",'<path d="M2 20v-7q2-4 4 0v7Zm8 0v-9l2-5 2 5v9Zm8 0V5h4v15Zm0-4h4"/>'],convergence:["이전 타격당 추가 피해",'<circle cx="15" cy="12" r="6"/><path d="M2 5l5 2m-6 5h8m-7 7 5-2m6-5h4m-2-2v4"/>'],pursuit:["계열 전환 추가 타격",'<path d="M2 19V9l2.5-4L7 9v10Zm16 0V8h4v11Zm-8-7h6m-3-3 3 3-3 3"/>']};function du(n){return lu[n][0]}function Et(n){const[,e,t]=lu[n];return`<svg class="combat-icon" data-combat-icon="${n}"${t?` data-icon-color="${t}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const kr="[data-ammo-stat]",Hr="[data-ammo-info]",Tf=520,Af=8;function uu(n){const e=document.createElement("div");e.id="ammo-stat-tooltip",e.className="ammo-stat-tooltip",e.setAttribute("role","tooltip"),e.hidden=!0;let t,i=null,s,r,a=-1/0,o,l=-1/0;const c=new AbortController;function d(){window.clearTimeout(r),r=void 0}function u(){d(),t&&(i===null?t.removeAttribute("aria-describedby"):t.setAttribute("aria-describedby",i)),t=void 0,s=void 0,e.hidden=!0,p.disconnect()}function f(){if(!t?.isConnected||!t.getClientRects().length){u();return}const v=t.getBoundingClientRect(),b=t.closest(".lab-choices")?.getBoundingClientRect();if(v.bottom<=Math.max(b?.top??0,0)||v.top>=Math.min(b?.bottom??1/0,window.innerHeight)){u();return}const{offsetWidth:T,offsetHeight:C}=e,A=8,S=v.bottom+A,M=v.top-C-A,E=S+C<=window.innerHeight||M<A?S:M;e.style.top=`${Math.max(A,Math.min(E,window.innerHeight-C-A))}px`,e.style.left=`${Math.max(A,Math.min(v.left,window.innerWidth-T-A))}px`}const p=new MutationObserver(v=>{t&&v.some(b=>b.target===t&&Array.from(b.removedNodes).some(T=>T instanceof Element&&T.matches(".ammo-stats-row")))?u():f()});function g(v,b){if(v===t&&b===s)return;u();const T=v.querySelector("[data-ammo-details]")?.content??v,A=(v.matches(kr)?[v]:Array.from(T.querySelectorAll(kr))).map(S=>{const M=document.createElement("span");M.innerHTML=Et(S.dataset.ammoStat);const E=S.dataset.ammoDescription??S.textContent??"";return M.append(E.trim()),M});A.length&&((v.closest("dialog[open]")??n).append(e),e.replaceChildren(...A),e.hidden=!1,t=v,s=b,i=t.getAttribute("aria-describedby"),b==="keyboard"&&t.setAttribute("aria-describedby",[i,e.id].filter(Boolean).join(" ")),f(),t&&p.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","open"]}))}function _(v,b=!1){if(!(v instanceof Element)||e.contains(v)||v.closest("input, textarea, select"))return null;const T=v.closest(Hr);return T?.querySelector("[data-ammo-details]")?T:v.closest(b?`${kr}, ${Hr}`:Hr)??v.closest(kr)}function m(){o&&window.clearTimeout(o.timer)}const{signal:h}=c;function y(v){return v.pointerType==="mouse"&&performance.now()-a>700&&s!=="touch"}e.addEventListener("click",u,{signal:h}),n.addEventListener("pointerover",v=>{if(!y(v))return;if(e.contains(v.target)){d();return}const b=_(v.target,!0);b&&_(v.relatedTarget,!0)!==b&&(d(),r=window.setTimeout(()=>g(b,"mouse"),180))},{signal:h}),n.addEventListener("pointerout",v=>{!y(v)||e.contains(v.relatedTarget)||_(v.target,!0)===_(v.relatedTarget,!0)&&!e.contains(v.target)||(d(),s==="mouse"&&(r=window.setTimeout(u,180)))},{signal:h}),n.addEventListener("focusin",v=>{const b=v.target;b instanceof HTMLElement&&b.matches(`${Hr}:focus-visible`)&&g(b,"keyboard")},{signal:h}),n.addEventListener("focusout",v=>{s==="keyboard"&&v.target===t&&u()},{signal:h}),document.addEventListener("pointerdown",v=>{if(!v.isPrimary||v.button!==0||(v.pointerType!=="mouse"&&(a=performance.now()),e.contains(v.target)))return;l=-1/0,m(),o=void 0,u();const b=n.contains(v.target)?_(v.target):null;v.pointerType==="mouse"||!b||(o={pointer:v.pointerId,x:v.clientX,y:v.clientY,fired:!1,timer:window.setTimeout(()=>{o&&(o.fired=!0,g(b,"touch"))},Tf)})},{signal:h,capture:!0}),document.addEventListener("pointermove",v=>{o?.pointer!==v.pointerId||Math.hypot(v.clientX-o.x,v.clientY-o.y)<Af||(m(),o.fired&&u())},{signal:h,capture:!0});function x(v){v.pointerType!=="mouse"&&(a=performance.now()),o?.pointer===v.pointerId&&(m(),o.fired&&(l=performance.now()),o=void 0,v.type==="pointercancel"&&u())}return document.addEventListener("pointerup",x,{signal:h,capture:!0}),document.addEventListener("pointercancel",x,{signal:h,capture:!0}),document.addEventListener("click",v=>{v.detail===0||performance.now()-l>750||(l=-1/0,v.preventDefault(),v.stopImmediatePropagation())},{signal:h,capture:!0}),n.addEventListener("contextmenu",v=>{o&&v.preventDefault()},{signal:h}),document.addEventListener("scroll",v=>{e.contains(v.target)||(m(),s==="keyboard"?f():u())},{signal:h,capture:!0}),window.addEventListener("resize",u,{signal:h}),document.addEventListener("visibilitychange",()=>{document.hidden&&(m(),u())},{signal:h}),document.addEventListener("keydown",v=>{v.key!=="Escape"||!t&&!o||(v.preventDefault(),m(),u())},{signal:h,capture:!0}),()=>{c.abort(),m(),u(),e.remove()}}const Nl="f9c22ddcc7accab501acc9f251f15814ea240a11".trim(),hu=Nl?Nl.slice(0,7):"LOCAL",Vo=`BUILD ${hu}`;const Xc="179",Rf=0,Fl=1,Cf=2,fu=1,pu=2,Jn=3,yi=0,nn=1,An=2,vi=0,Cs=1,zl=2,Ol=3,Bl=4,Pf=5,Oi=100,Lf=101,If=102,Df=103,Uf=104,Nf=200,Ff=201,zf=202,Of=203,Go=204,$o=205,Bf=206,kf=207,Hf=208,Vf=209,Gf=210,$f=211,Wf=212,Xf=213,qf=214,Wo=0,Xo=1,qo=2,Ds=3,jo=4,Yo=5,Zo=6,Jo=7,mu=0,jf=1,Yf=2,_i=0,Zf=1,Jf=2,Kf=3,Qf=4,ep=5,tp=6,np=7,gu=300,Us=301,Ns=302,Ko=303,Qo=304,$a=306,ec=1e3,Hi=1001,tc=1002,Pn=1003,ip=1004,Vr=1005,On=1006,no=1007,Vi=1008,Vn=1009,vu=1010,_u=1011,br=1012,qc=1013,qi=1014,ti=1015,Nr=1016,jc=1017,Yc=1018,Sr=1020,xu=35902,yu=1021,Mu=1022,Cn=1023,wr=1026,Er=1027,bu=1028,Zc=1029,Su=1030,Jc=1031,Kc=1033,va=33776,_a=33777,xa=33778,ya=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,cc=37496,lc=37808,dc=37809,uc=37810,hc=37811,fc=37812,pc=37813,mc=37814,gc=37815,vc=37816,_c=37817,xc=37818,yc=37819,Mc=37820,bc=37821,Ma=36492,Sc=36494,wc=36495,wu=36283,Ec=36284,Tc=36285,Ac=36286,sp=3200,rp=3201,Eu=0,ap=1,mi="",un="srgb",Fs="srgb-linear",Ra="linear",_t="srgb",ns=7680,kl=519,op=512,cp=513,lp=514,Tu=515,dp=516,up=517,hp=518,fp=519,Hl=35044,Vl="300 es",Bn=2e3,Ca=2001;class $s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gl=1234567;const fr=Math.PI/180,Tr=180/Math.PI;function Ki(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Qc(n,e){return(n%e+e)%e}function pp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mp(n,e,t){return n!==e?(t-n)/(e-n):0}function pr(n,e,t){return(1-t)*n+t*e}function gp(n,e,t,i){return pr(n,e,1-Math.exp(-t*i))}function vp(n,e=1){return e-Math.abs(Qc(n,e*2)-e)}function _p(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function xp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mp(n,e){return n+Math.random()*(e-n)}function bp(n){return n*(.5-Math.random())}function Sp(n){n!==void 0&&(Gl=n);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wp(n){return n*fr}function Ep(n){return n*Tr}function Tp(n){return(n&n-1)===0&&n!==0}function Ap(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*d,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ms(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const at={DEG2RAD:fr,RAD2DEG:Tr,generateUUID:Ki,clamp:Ke,euclideanModulo:Qc,mapLinear:pp,inverseLerp:mp,lerp:pr,damp:gp,pingpong:vp,smoothstep:_p,smootherstep:xp,randInt:yp,randFloat:Mp,randFloatSpread:bp,seededRandom:Sp,degToRad:wp,radToDeg:Ep,isPowerOfTwo:Tp,ceilPowerOfTwo:Ap,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Cp,normalize:Kt,denormalize:Ms};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==p||d!==g){let m=1-o;const h=l*f+c*p+d*g+u*_,y=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const b=Math.sqrt(x),T=Math.atan2(b,h*y);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}const v=o*y;if(l=l*m+f*v,c=c*m+p*v,d=d*m+g*v,u=u*m+_*v,m===1-o){const b=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=b,c*=b,d*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*p-c*f,e[t+1]=l*g+d*f+c*u-o*p,e[t+2]=c*g+d*p+o*f-l*u,e[t+3]=d*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*d*u+c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u-f*p*g;break;case"YXZ":this._x=f*d*u+c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u+f*p*g;break;case"ZXY":this._x=f*d*u-c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u-f*p*g;break;case"ZYX":this._x=f*d*u-c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u+f*p*g;break;case"YZX":this._x=f*d*u+c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u-f*p*g;break;case"XZY":this._x=f*d*u-c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new P,$l=new st;class Ye{constructor(e,t,i,s,r,a,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],h=s[6],y=s[1],x=s[4],v=s[7],b=s[2],T=s[5],C=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*m+o*x+l*T,r[6]=a*h+o*v+l*C,r[1]=c*_+d*y+u*b,r[4]=c*m+d*x+u*T,r[7]=c*h+d*v+u*C,r[2]=f*_+p*y+g*b,r[5]=f*m+p*x+g*T,r[8]=f*h+p*v+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,f=o*l-d*r,p=c*r-a*l,g=t*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-d*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(so.makeScale(e,t)),this}rotate(e){return this.premultiply(so.makeRotation(-e)),this}translate(e,t){return this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const so=new Ye;function Au(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pp(){const n=Pa("canvas");return n.style.display="block",n}const Wl={};function Ps(n){n in Wl||(Wl[n]=!0,console.warn(n))}function Lp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Xl=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){const n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Ra:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}const ht=Ip();function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let is;class Dp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{is===void 0&&(is=Pa("canvas")),is.width=e.width,is.height=e.height;const s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ni(t[i]/255)*255):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Up=0;class el{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ro(s[a].image)):r.push(ro(s[a]))}else r=ro(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ro(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Np=0;const ao=new P;class sn extends $s{constructor(e=sn.DEFAULT_IMAGE,t=sn.DEFAULT_MAPPING,i=Hi,s=Hi,r=On,a=Vi,o=Cn,l=Vn,c=sn.DEFAULT_ANISOTROPY,d=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Ki(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ec:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ec:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=gu;sn.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,s=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(p+1)/2,b=(h+1)/2,T=(d+f)/4,C=(u+_)/4,A=(g+m)/4;return x>v&&x>b?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=C/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=C/r,s=A/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-d)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fp extends $s{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new sn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new el(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends Fp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ru extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zp extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),$r.subVectors(this.max,Ks),ss.subVectors(e.a,Ks),rs.subVectors(e.b,Ks),as.subVectors(e.c,Ks),ci.subVectors(rs,ss),li.subVectors(as,rs),Ri.subVectors(ss,as);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!oo(t,ss,rs,as,$r)||(t=[1,0,0,0,1,0,0,0,1],!oo(t,ss,rs,as,$r))?!1:(Wr.crossVectors(ci,li),t=[Wr.x,Wr.y,Wr.z],oo(t,ss,rs,as,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new P,new P,new P,new P,new P,new P,new P,new P],Sn=new P,Gr=new Tn,ss=new P,rs=new P,as=new P,ci=new P,li=new P,Ri=new P,Ks=new P,$r=new P,Wr=new P,Ci=new P;function oo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ci.fromArray(n,r);const o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),d=i.dot(Ci);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Op=new Tn,Qs=new P,co=new P;class Wa{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Op.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);const t=Qs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(co)),this.expandByPoint(Qs.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Wn=new P,lo=new P,Xr=new P,di=new P,uo=new P,qr=new P,ho=new P;class tl{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){lo.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),di.copy(this.origin).sub(lo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=di.dot(this.direction),l=-di.dot(Xr),c=di.lengthSq(),d=Math.abs(1-a*a);let u,f,p,g;if(d>0)if(u=a*l-o,f=a*o-l,g=r*d,u>=0)if(f>=-g)if(f<=g){const _=1/d;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lo).addScaledVector(Xr,f),p}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,s,r){uo.subVectors(t,e),qr.subVectors(i,e),ho.crossVectors(uo,qr);let a=this.direction.dot(ho),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,e);const l=o*this.direction.dot(qr.crossVectors(di,qr));if(l<0)return null;const c=o*this.direction.dot(uo.cross(di));if(c<0||l+c>a)return null;const d=-o*di.dot(ho);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,i,s,r,a,o,l,c,d,u,f,p,g,_,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,u,f,p,g,_,m)}set(e,t,i,s,r,a,o,l,c,d,u,f,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*d,p=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*d,p=l*u,g=c*d,_=c*u;t[0]=f+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*d,p=l*u,g=c*d,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*d,p=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=f*u+_,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,kp)}lookAt(e,t,i){const s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(i,ln),ui.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(i,ln)),ui.normalize(),jr.crossVectors(ln,ui),s[0]=ui.x,s[4]=jr.x,s[8]=ln.x,s[1]=ui.y,s[5]=jr.y,s[9]=ln.y,s[2]=ui.z,s[6]=jr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],y=i[3],x=i[7],v=i[11],b=i[15],T=s[0],C=s[4],A=s[8],S=s[12],M=s[1],E=s[5],I=s[9],F=s[13],z=s[2],B=s[6],G=s[10],Z=s[14],U=s[3],$=s[7],ee=s[11],te=s[15];return r[0]=a*T+o*M+l*z+c*U,r[4]=a*C+o*E+l*B+c*$,r[8]=a*A+o*I+l*G+c*ee,r[12]=a*S+o*F+l*Z+c*te,r[1]=d*T+u*M+f*z+p*U,r[5]=d*C+u*E+f*B+p*$,r[9]=d*A+u*I+f*G+p*ee,r[13]=d*S+u*F+f*Z+p*te,r[2]=g*T+_*M+m*z+h*U,r[6]=g*C+_*E+m*B+h*$,r[10]=g*A+_*I+m*G+h*ee,r[14]=g*S+_*F+m*Z+h*te,r[3]=y*T+x*M+v*z+b*U,r[7]=y*C+x*E+v*B+b*$,r[11]=y*A+x*I+v*G+b*ee,r[15]=y*S+x*F+v*Z+b*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+_*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*d-r*l*d)+m*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*d-i*c*d)+h*(-s*o*d-t*l*u+t*o*f+s*a*u-i*a*f+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],y=u*m*c-_*f*c+_*l*p-o*m*p-u*l*h+o*f*h,x=g*f*c-d*m*c-g*l*p+a*m*p+d*l*h-a*f*h,v=d*_*c-g*u*c+g*o*p-a*_*p-d*o*h+a*u*h,b=g*u*l-d*_*l-g*o*f+a*_*f+d*o*m-a*u*m,T=t*y+i*x+s*v+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=y*C,e[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*h-i*f*h)*C,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*h+i*l*h)*C,e[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*C,e[4]=x*C,e[5]=(d*m*r-g*f*r+g*s*p-t*m*p-d*s*h+t*f*h)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*h-t*l*h)*C,e[7]=(a*f*r-d*l*r+d*s*c-t*f*c-a*s*p+t*l*p)*C,e[8]=v*C,e[9]=(g*u*r-d*_*r-g*i*p+t*_*p+d*i*h-t*u*h)*C,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*h+t*o*h)*C,e[11]=(d*o*r-a*u*r-d*i*c+t*u*c+a*i*p-t*o*p)*C,e[12]=b*C,e[13]=(d*_*s-g*u*s+g*i*f-t*_*f-d*i*m+t*u*m)*C,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*C,e[15]=(a*u*s-d*o*s+d*i*l-t*u*l-a*i*f+t*o*f)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,f=r*c,p=r*d,g=r*u,_=a*d,m=a*u,h=o*u,y=l*c,x=l*d,v=l*u,b=i.x,T=i.y,C=i.z;return s[0]=(1-(_+h))*b,s[1]=(p+v)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+h))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+x)*C,s[9]=(m-y)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wn.copy(this);const c=1/r,d=1/a,u=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=d,wn.elements[5]*=d,wn.elements[6]*=d,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Bn,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Bn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ca)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bn,l=!1){const c=this.elements,d=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Bn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ca)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const os=new P,wn=new yt,Bp=new P(0,0,0),kp=new P(1,1,1),ui=new P,jr=new P,ln=new P,jl=new yt,Yl=new st;class At{constructor(e=0,t=0,i=0,s=At.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}At.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hp=0;const Zl=new P,cs=new st,Xn=new yt,Yr=new P,er=new P,Vp=new P,Gp=new st,Jl=new P(1,0,0),Kl=new P(0,1,0),Ql=new P(0,0,1),ed={type:"added"},$p={type:"removed"},ls={type:"childadded",child:null},fo={type:"childremoved",child:null};class wt extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new P,t=new At,i=new st,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ye}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(Kl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(Kl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(er,Yr,this.up):Xn.lookAt(Yr,er,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Xn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}wt.DEFAULT_UP=new P(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new P,qn=new P,po=new P,jn=new P,ds=new P,us=new P,td=new P,mo=new P,go=new P,vo=new P,_o=new xt,xo=new xt,yo=new xt;class Rn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),En.subVectors(e,t),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){En.subVectors(s,t),qn.subVectors(i,t),po.subVectors(e,t);const a=En.dot(En),o=En.dot(qn),l=En.dot(po),c=qn.dot(qn),d=qn.dot(po),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*d)*f,g=(a*d-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return _o.setScalar(0),xo.setScalar(0),yo.setScalar(0),_o.fromBufferAttribute(e,t),xo.fromBufferAttribute(e,i),yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_o,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(e,t,i,s){return En.subVectors(i,t),qn.subVectors(e,t),En.cross(qn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ds.subVectors(s,i),us.subVectors(r,i),mo.subVectors(e,i);const l=ds.dot(mo),c=us.dot(mo);if(l<=0&&c<=0)return t.copy(i);go.subVectors(e,s);const d=ds.dot(go),u=us.dot(go);if(d>=0&&u<=d)return t.copy(s);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(ds,a);vo.subVectors(e,r);const p=ds.dot(vo),g=us.dot(vo);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(us,o);const m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return td.subVectors(r,s),o=(u-d)/(u-d+(p-g)),t.copy(s).addScaledVector(td,o);const h=1/(m+_+f);return a=_*h,o=f*h,t.copy(i).addScaledVector(ds,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Qc(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Mo(a,r,e+1/3),this.g=Mo(a,r,e),this.b=Mo(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const i=Cu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return ht.workingToColorSpace(Yt.copy(this),e),Math.round(Ke(Yt.r*255,0,255))*65536+Math.round(Ke(Yt.g*255,0,255))*256+Math.round(Ke(Yt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Yt.copy(this),t);const i=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=un){ht.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,i=Yt.g,s=Yt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Zr);const i=pr(hi.h,Zr.h,t),s=pr(hi.s,Zr.s,t),r=pr(hi.l,Zr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new Qe;Qe.NAMES=Cu;let Wp=0;class Ws extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Cs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=$o,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Go&&(i.blendSrc=this.blendSrc),this.blendDst!==$o&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Dt extends Ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new At,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new P,Jr=new ye;let Xp=0;class Ln{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}}class Pu extends Ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Lu extends Ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class it extends Ln{constructor(e,t,i){super(new Float32Array(e),t,i)}}let qp=0;const vn=new yt,bo=new wt,hs=new P,dn=new Tn,tr=new Tn,Gt=new P;class Xt extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Au(e)?Lu:Pu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(dn.min,tr.min),dn.expandByPoint(Gt),Gt.addVectors(dn.max,tr.max),dn.expandByPoint(Gt)):(dn.expandByPoint(tr.min),dn.expandByPoint(tr.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Gt.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),Gt.add(hs)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new P,l[A]=new P;const c=new P,d=new P,u=new P,f=new ye,p=new ye,g=new ye,_=new P,m=new P;function h(A,S,M){c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),d.sub(c),u.sub(c),p.sub(f),g.sub(f);const E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(E),o[A].add(_),o[S].add(_),o[M].add(_),l[A].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,S=y.length;A<S;++A){const M=y[A],E=M.start,I=M.count;for(let F=E,z=E+I;F<z;F+=3)h(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new P,v=new P,b=new P,T=new P;function C(A){b.fromBufferAttribute(s,A),T.copy(b);const S=o[A];x.copy(S),x.sub(b.multiplyScalar(b.dot(S))).normalize(),v.crossVectors(T,S);const E=v.dot(l[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,E)}for(let A=0,S=y.length;A<S;++A){const M=y[A],E=M.start,I=M.count;for(let F=E,z=E+I;F<z;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,d=new P,u=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let h=0;h<d;h++)f[g++]=c[p++]}return new Ln(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const f=c[d],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nd=new yt,Pi=new tl,Kr=new Wa,id=new P,Qr=new P,ea=new P,ta=new P,So=new P,na=new P,sd=new P,ia=new P;class nt extends wt{constructor(e=new Xt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],u=r[l];d!==0&&(So.fromBufferAttribute(u,e),a?na.addScaledVector(So,d):na.addScaledVector(So.sub(t),d))}t.add(na)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(Kr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Kr,id)===null||Pi.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(nd),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=x;v<b;v+=3){const T=o.getX(v),C=o.getX(v+1),A=o.getX(v+2);s=sa(this,h,e,i,c,d,u,T,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=sa(this,a,e,i,c,d,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=x;v<b;v+=3){const T=v,C=v+1,A=v+2;s=sa(this,h,e,i,c,d,u,T,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const y=m,x=m+1,v=m+2;s=sa(this,a,e,i,c,d,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function jp(n,e,t,i,s,r,a,o){let l;if(e.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===yi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:n}}function sa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Qr),n.getVertexPosition(l,ea),n.getVertexPosition(c,ta);const d=jp(n,e,t,i,Qr,ea,ta,sd);if(d){const u=new P;Rn.getBarycoord(sd,Qr,ea,ta,u),s&&(d.uv=Rn.getInterpolatedAttribute(s,o,l,c,u,new ye)),r&&(d.uv1=Rn.getInterpolatedAttribute(r,o,l,c,u,new ye)),a&&(d.normal=Rn.getInterpolatedAttribute(a,o,l,c,u,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};Rn.getNormal(Qr,ea,ta,f.normal),d.face=f,d.barycoord=u}return d}class ut extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(u,2));function g(_,m,h,y,x,v,b,T,C,A,S){const M=v/C,E=b/A,I=v/2,F=b/2,z=T/2,B=C+1,G=A+1;let Z=0,U=0;const $=new P;for(let ee=0;ee<G;ee++){const te=ee*E-F;for(let he=0;he<B;he++){const Ue=he*M-I;$[_]=Ue*y,$[m]=te*x,$[h]=z,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[h]=T>0?1:-1,d.push($.x,$.y,$.z),u.push(he/C),u.push(1-ee/A),Z+=1}}for(let ee=0;ee<A;ee++)for(let te=0;te<C;te++){const he=f+te+B*ee,Ue=f+te+B*(ee+1),W=f+(te+1)+B*(ee+1),k=f+(te+1)+B*ee;l.push(he,Ue,k),l.push(Ue,W,k),U+=6}o.addGroup(p,U,S),p+=U,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){const e={};for(let t=0;t<n.length;t++){const i=zs(n[t]);for(const s in i)e[s]=i[s]}return e}function Yp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Iu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Zp={clone:zs,merge:Qt};var Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Du extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new P,rd=new ye,ad=new ye;class hn extends Du{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,rd,ad),t.subVectors(ad,rd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fs=-90,ps=1;class Qp extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(fs,ps,e,t);s.layers=this.layers,this.add(s);const r=new hn(fs,ps,e,t);r.layers=this.layers,this.add(r);const a=new hn(fs,ps,e,t);a.layers=this.layers,this.add(a);const o=new hn(fs,ps,e,t);o.layers=this.layers,this.add(o);const l=new hn(fs,ps,e,t);l.layers=this.layers,this.add(l);const c=new hn(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Uu extends sn{constructor(e=[],t=Us,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class em extends ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Uu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ut(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:vi});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=On),new Qp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class ot extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class La{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new La(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nm extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new At,this.environmentIntensity=1,this.environmentRotation=new At,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Eo=new P,im=new P,sm=new Ye;class Fi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Eo.subVectors(i,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Eo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||sm.getNormalMatrix(e),s=this.coplanarPoint(Eo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Wa,rm=new ye(.5,.5),ra=new P;class il{constructor(e=new Fi,t=new Fi,i=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],h=r[11],y=r[12],x=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,p-d,h-g,b-y).normalize(),s[1].setComponents(c+a,p+d,h+g,b+y).normalize(),s[2].setComponents(c+o,p+u,h+_,b+x).normalize(),s[3].setComponents(c-o,p-u,h-_,b-x).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,p-f,h-m,b-v).normalize();else if(s[4].setComponents(c-l,p-f,h-m,b-v).normalize(),t===Bn)s[5].setComponents(c+l,p+f,h+m,b+v).normalize();else if(t===Ca)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);const t=rm.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sl extends Ws{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ia=new P,Da=new P,od=new yt,nr=new tl,aa=new Wa,To=new P,cd=new P;class am extends wt{constructor(e=new Xt,t=new sl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ia.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ia.distanceTo(Da);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;od.copy(s).invert(),nr.copy(e.ray).applyMatrix4(od);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const h=d.getX(_),y=d.getX(_+1),x=oa(this,e,nr,l,h,y,_);x&&t.push(x)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(p),h=oa(this,e,nr,l,_,m,g-1);h&&t.push(h)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const h=oa(this,e,nr,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=oa(this,e,nr,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oa(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(Ia.fromBufferAttribute(o,s),Da.fromBufferAttribute(o,r),t.distanceSqToSegment(Ia,Da,To,cd)>i)return;To.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(To);if(!(c<e.near||c>e.far))return{distance:c,point:cd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const ld=new P,dd=new P;class Nu extends am{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ld.fromBufferAttribute(t,s),dd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(dd);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fu extends sn{constructor(e,t,i=qi,s,r,a,o=Pn,l=Pn,c,d=wr,u=1){if(d!==wr&&d!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $i extends Xt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,f=t,p=2*u+f,g=i*2+r,_=s+1,m=new P,h=new P;for(let y=0;y<=g;y++){let x=0,v=0,b=0,T=0;if(y<=i){const S=y/i,M=S*Math.PI/2;v=-d-e*Math.cos(M),b=e*Math.sin(M),T=-e*Math.cos(M),x=S*u}else if(y<=i+r){const S=(y-i)/r;v=-d+S*t,b=e,T=0,x=u+S*f}else{const S=(y-i-r)/i,M=S*Math.PI/2;v=d+e*Math.sin(M),b=e*Math.cos(M),T=e*Math.sin(M),x=u+f+S*u}const C=Math.max(0,Math.min(1,x/p));let A=0;y===0?A=.5/s:y===g&&(A=-.5/s);for(let S=0;S<=s;S++){const M=S/s,E=M*Math.PI*2,I=Math.sin(E),F=Math.cos(E);h.x=-b*F,h.y=v,h.z=b*I,o.push(h.x,h.y,h.z),m.set(-b*F,T,b*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+A,C)}if(y>0){const S=(y-1)*_;for(let M=0;M<s;M++){const E=S+M,I=S+M+1,F=y*_+M,z=y*_+M+1;a.push(E,I,F),a.push(I,z,F)}}}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class mr extends Xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new P,d=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zt extends Xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let h=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function y(){const v=new P,b=new P;let T=0;const C=(t-e)/i;for(let A=0;A<=r;A++){const S=[],M=A/r,E=M*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,z=F*l+o,B=Math.sin(z),G=Math.cos(z);b.x=E*B,b.y=-M*i+m,b.z=E*G,u.push(b.x,b.y,b.z),v.set(B,C,G).normalize(),f.push(v.x,v.y,v.z),p.push(F,1-M),S.push(g++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const M=_[S][A],E=_[S+1][A],I=_[S+1][A+1],F=_[S][A+1];(e>0||S!==0)&&(d.push(M,E,F),T+=3),(t>0||S!==r-1)&&(d.push(E,I,F),T+=3)}c.addGroup(h,T,0),h+=T}function x(v){const b=g,T=new ye,C=new P;let A=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;const E=g;for(let I=0;I<=s;I++){const z=I/s*l+o,B=Math.cos(z),G=Math.sin(z);C.x=S*G,C.y=m*M,C.z=S*B,u.push(C.x,C.y,C.z),f.push(0,M,0),T.x=B*.5+.5,T.y=G*.5*M+.5,p.push(T.x,T.y),g++}for(let I=0;I<s;I++){const F=b+I,z=E+I;v===!0?d.push(z,z+1,F):d.push(z+1,z,F),A+=3}c.addGroup(h,A,v===!0?1:2),h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends Zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new rl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fr extends Xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new P,v=new P,b=new P;for(let T=0;T<t.length;T+=3)p(t[T+0],x),p(t[T+1],v),p(t[T+2],b),l(x,v,b,y)}function l(y,x,v,b){const T=b+1,C=[];for(let A=0;A<=T;A++){C[A]=[];const S=y.clone().lerp(v,A/T),M=x.clone().lerp(v,A/T),E=T-A;for(let I=0;I<=E;I++)I===0&&A===T?C[A][I]=S:C[A][I]=S.clone().lerp(M,I/E)}for(let A=0;A<T;A++)for(let S=0;S<2*(T-A)-1;S++){const M=Math.floor(S/2);S%2===0?(f(C[A][M+1]),f(C[A+1][M]),f(C[A][M])):(f(C[A][M+1]),f(C[A+1][M+1]),f(C[A+1][M]))}}function c(y){const x=new P;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function d(){const y=new P;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=m(y)/2/Math.PI+.5,b=h(y)/Math.PI+.5;a.push(v,1-b)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const x=a[y+0],v=a[y+2],b=a[y+4],T=Math.max(x,v,b),C=Math.min(x,v,b);T>.9&&C<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){const y=new P,x=new P,v=new P,b=new P,T=new ye,C=new ye,A=new ye;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),A.set(a[M+4],a[M+5]),b.copy(y).add(x).add(v).divideScalar(3);const E=m(b);_(T,M+0,y,E),_(C,M+2,x,E),_(A,M+4,v,E)}}function _(y,x,v,b){b<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.vertices,e.indices,e.radius,e.details)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const d=i[s],f=i[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],r=[],a=[],o=new P,l=new yt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ke(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class al extends Gn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*u+this.aX,c=f*u+p*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class om extends al{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+u)+(l-o)/u;f*=d,p*=d,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const ca=new P,Ao=new ol,Ro=new ol,Co=new ol;class cm extends Gn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),c=ca);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ao.initNonuniformCatmullRom(c.x,u.x,f.x,d.x,g,_,m),Ro.initNonuniformCatmullRom(c.y,u.y,f.y,d.y,g,_,m),Co.initNonuniformCatmullRom(c.z,u.z,f.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,u.x,f.x,d.x,this.tension),Ro.initCatmullRom(c.y,u.y,f.y,d.y,this.tension),Co.initCatmullRom(c.z,u.z,f.z,d.z,this.tension));return i.set(Ao.calc(l),Ro.calc(l),Co.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ud(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function lm(n,e){const t=1-n;return t*t*e}function dm(n,e){return 2*(1-n)*n*e}function um(n,e){return n*n*e}function gr(n,e,t,i){return lm(n,e)+dm(n,t)+um(n,i)}function hm(n,e){const t=1-n;return t*t*t*e}function fm(n,e){const t=1-n;return 3*t*t*n*e}function pm(n,e){return 3*(1-n)*n*n*e}function mm(n,e){return n*n*n*e}function vr(n,e,t,i,s){return hm(n,e)+fm(n,t)+pm(n,i)+mm(n,s)}class zu extends Gn{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gm extends Gn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y),vr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ou extends Gn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vm extends Gn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bu extends Gn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(gr(e,s.x,r.x,a.x),gr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _m extends Gn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(gr(e,s.x,r.x,a.x),gr(e,s.y,r.y,a.y),gr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ku extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(ud(o,l.x,c.x,d.x,u.x),ud(o,l.y,c.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ye().fromArray(s))}return this}}var Rc=Object.freeze({__proto__:null,ArcCurve:om,CatmullRomCurve3:cm,CubicBezierCurve:zu,CubicBezierCurve3:gm,EllipseCurve:al,LineCurve:Ou,LineCurve3:vm,QuadraticBezierCurve:Bu,QuadraticBezierCurve3:_m,SplineCurve:ku});class xm extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Rc[s.type]().fromJSON(s))}return this}}class hd extends xm{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Ou(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Bu(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new zu(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ku(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new al(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hu extends hd{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new hd().fromJSON(s))}return this}}function ym(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Vu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Em(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let d=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const p=n[f],g=n[f+1];p<o&&(o=p),g<l&&(l=g),p>d&&(d=p),g>u&&(u=g)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return Ar(r,a,t,o,l,c,0),a}function Vu(n,e,t,i,s){let r;if(s===Fm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=fd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=fd(a/i|0,n[a],n[a+1],r);return r&&Os(r,r.next)&&(Cr(r),r=r.next),r}function Yi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Os(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Cr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ar(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Pm(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?bm(n,i,s,r):Mm(n)){e.push(l.i,n.i,c.i),Cr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Sm(Yi(n),e),Ar(n,e,t,i,s,r,2)):a===2&&wm(n,e,t,i,s,r):Ar(Yi(n),e,t,i,s,r,1);break}}}function Mm(n){const e=n.prev,t=n,i=n.next;if(Pt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=u&&g.y<=p&&cr(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bm(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Pt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(d,u,f),_=Math.max(o,l,c),m=Math.max(d,u,f),h=Cc(p,g,e,t,i),y=Cc(_,m,e,t,i);let x=n.prevZ,v=n.nextZ;for(;x&&x.z>=h&&v&&v.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&cr(o,d,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&cr(o,d,l,u,c,f,v.x,v.y)&&Pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=h;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&cr(o,d,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&cr(o,d,l,u,c,f,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sm(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Os(i,s)&&$u(i,t,t.next,s)&&Rr(i,s)&&Rr(s,i)&&(e.push(i.i,t.i,s.i),Cr(t),Cr(t.next),t=n=s),t=t.next}while(t!==n);return Yi(t)}function wm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dm(a,o)){let l=Wu(a,o);a=Yi(a,a.next),l=Yi(l,l.next),Ar(a,e,t,i,s,r,0),Ar(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Em(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Vu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Im(c))}s.sort(Tm);for(let r=0;r<s.length;r++)t=Am(s[r],t);return t}function Tm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Am(n,e){const t=Rm(n,e);if(!t)return e;const i=Wu(t,n);return Yi(i,i.next),Yi(t,t.next)}function Rm(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Os(n,t))return t;do{if(Os(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Gu(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);Rr(t,n)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Cm(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Cm(n,e){return Pt(n.prev,n,e.prev)<0&&Pt(e.next,n,n.next)<0}function Pm(n,e,t,i){let s=n;do s.z===0&&(s.z=Cc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Cc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Im(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gu(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function cr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Gu(n,e,t,i,s,r,a,o)}function Dm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Um(n,e)&&(Rr(n,e)&&Rr(e,n)&&Nm(n,e)&&(Pt(n.prev,n,e.prev)||Pt(n,e.prev,e))||Os(n,e)&&Pt(n.prev,n,n.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Os(n,e){return n.x===e.x&&n.y===e.y}function $u(n,e,t,i){const s=da(Pt(n,e,t)),r=da(Pt(n,e,i)),a=da(Pt(t,i,n)),o=da(Pt(t,i,e));return!!(s!==r&&a!==o||s===0&&la(n,t,e)||r===0&&la(n,i,e)||a===0&&la(t,n,i)||o===0&&la(t,e,i))}function la(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function da(n){return n>0?1:n<0?-1:0}function Um(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Rr(n,e){return Pt(n.prev,n,n.next)<0?Pt(n,e,n.next)>=0&&Pt(n,n.prev,e)>=0:Pt(n,e,n.prev)<0||Pt(n,n.next,e)<0}function Nm(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Wu(n,e){const t=Pc(n.i,n.x,n.y),i=Pc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function fd(n,e,t,i){const s=Pc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class zm{static triangulate(e,t,i=2){return ym(e,t,i)}}class Es{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Es.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];pd(e),md(i,e);let a=e.length;t.forEach(pd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,md(i,t[l]);const o=zm.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function pd(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function md(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class cl extends Xt{constructor(e=new Hu([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Om;let x,v=!1,b,T,C,A;h&&(x=h.getSpacedPoints(d),v=!0,f=!1,b=h.computeFrenetFrames(d,!1),T=new P,C=new P,A=new P),f||(m=0,p=0,g=0,_=0);const S=o.extractPoints(c);let M=S.shape;const E=S.holes;if(!Es.isClockWise(M)){M=M.reverse();for(let Q=0,J=E.length;Q<J;Q++){const oe=E[Q];Es.isClockWise(oe)&&(E[Q]=oe.reverse())}}function F(Q){const oe=10000000000000001e-36;let ne=Q[0];for(let ve=1;ve<=Q.length;ve++){const ie=ve%Q.length,fe=Q[ie],Ve=fe.x-ne.x,ke=fe.y-ne.y,L=Ve*Ve+ke*ke,w=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(ne.x),Math.abs(ne.y)),V=oe*w*w;if(L<=V){Q.splice(ie,1),ve--;continue}ne=fe}}F(M),E.forEach(F);const z=E.length,B=M;for(let Q=0;Q<z;Q++){const J=E[Q];M=M.concat(J)}function G(Q,J,oe){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(J,oe)}const Z=M.length;function U(Q,J,oe){let ne,ve,ie;const fe=Q.x-J.x,Ve=Q.y-J.y,ke=oe.x-Q.x,L=oe.y-Q.y,w=fe*fe+Ve*Ve,V=fe*L-Ve*ke;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(w),le=Math.sqrt(ke*ke+L*L),Y=J.x-Ve/j,we=J.y+fe/j,ge=oe.x-L/le,Re=oe.y+ke/le,Ce=((ge-Y)*L-(Re-we)*ke)/(fe*L-Ve*ke);ne=Y+fe*Ce-Q.x,ve=we+Ve*Ce-Q.y;const de=ne*ne+ve*ve;if(de<=2)return new ye(ne,ve);ie=Math.sqrt(de/2)}else{let j=!1;fe>Number.EPSILON?ke>Number.EPSILON&&(j=!0):fe<-Number.EPSILON?ke<-Number.EPSILON&&(j=!0):Math.sign(Ve)===Math.sign(L)&&(j=!0),j?(ne=-Ve,ve=fe,ie=Math.sqrt(w)):(ne=fe,ve=Ve,ie=Math.sqrt(w/2))}return new ye(ne/ie,ve/ie)}const $=[];for(let Q=0,J=B.length,oe=J-1,ne=Q+1;Q<J;Q++,oe++,ne++)oe===J&&(oe=0),ne===J&&(ne=0),$[Q]=U(B[Q],B[oe],B[ne]);const ee=[];let te,he=$.concat();for(let Q=0,J=z;Q<J;Q++){const oe=E[Q];te=[];for(let ne=0,ve=oe.length,ie=ve-1,fe=ne+1;ne<ve;ne++,ie++,fe++)ie===ve&&(ie=0),fe===ve&&(fe=0),te[ne]=U(oe[ne],oe[ie],oe[fe]);ee.push(te),he=he.concat(te)}let Ue;if(m===0)Ue=Es.triangulateShape(B,E);else{const Q=[],J=[];for(let oe=0;oe<m;oe++){const ne=oe/m,ve=p*Math.cos(ne*Math.PI/2),ie=g*Math.sin(ne*Math.PI/2)+_;for(let fe=0,Ve=B.length;fe<Ve;fe++){const ke=G(B[fe],$[fe],ie);ce(ke.x,ke.y,-ve),ne===0&&Q.push(ke)}for(let fe=0,Ve=z;fe<Ve;fe++){const ke=E[fe];te=ee[fe];const L=[];for(let w=0,V=ke.length;w<V;w++){const j=G(ke[w],te[w],ie);ce(j.x,j.y,-ve),ne===0&&L.push(j)}ne===0&&J.push(L)}}Ue=Es.triangulateShape(Q,J)}const W=Ue.length,k=g+_;for(let Q=0;Q<Z;Q++){const J=f?G(M[Q],he[Q],k):M[Q];v?(C.copy(b.normals[0]).multiplyScalar(J.x),T.copy(b.binormals[0]).multiplyScalar(J.y),A.copy(x[0]).add(C).add(T),ce(A.x,A.y,A.z)):ce(J.x,J.y,0)}for(let Q=1;Q<=d;Q++)for(let J=0;J<Z;J++){const oe=f?G(M[J],he[J],k):M[J];v?(C.copy(b.normals[Q]).multiplyScalar(oe.x),T.copy(b.binormals[Q]).multiplyScalar(oe.y),A.copy(x[Q]).add(C).add(T),ce(A.x,A.y,A.z)):ce(oe.x,oe.y,u/d*Q)}for(let Q=m-1;Q>=0;Q--){const J=Q/m,oe=p*Math.cos(J*Math.PI/2),ne=g*Math.sin(J*Math.PI/2)+_;for(let ve=0,ie=B.length;ve<ie;ve++){const fe=G(B[ve],$[ve],ne);ce(fe.x,fe.y,u+oe)}for(let ve=0,ie=E.length;ve<ie;ve++){const fe=E[ve];te=ee[ve];for(let Ve=0,ke=fe.length;Ve<ke;Ve++){const L=G(fe[Ve],te[Ve],ne);v?ce(L.x,L.y+x[d-1].y,x[d-1].x+oe):ce(L.x,L.y,u+oe)}}}se(),K();function se(){const Q=s.length/3;if(f){let J=0,oe=Z*J;for(let ne=0;ne<W;ne++){const ve=Ue[ne];Ee(ve[2]+oe,ve[1]+oe,ve[0]+oe)}J=d+m*2,oe=Z*J;for(let ne=0;ne<W;ne++){const ve=Ue[ne];Ee(ve[0]+oe,ve[1]+oe,ve[2]+oe)}}else{for(let J=0;J<W;J++){const oe=Ue[J];Ee(oe[2],oe[1],oe[0])}for(let J=0;J<W;J++){const oe=Ue[J];Ee(oe[0]+Z*d,oe[1]+Z*d,oe[2]+Z*d)}}i.addGroup(Q,s.length/3-Q,0)}function K(){const Q=s.length/3;let J=0;ae(B,J),J+=B.length;for(let oe=0,ne=E.length;oe<ne;oe++){const ve=E[oe];ae(ve,J),J+=ve.length}i.addGroup(Q,s.length/3-Q,1)}function ae(Q,J){let oe=Q.length;for(;--oe>=0;){const ne=oe;let ve=oe-1;ve<0&&(ve=Q.length-1);for(let ie=0,fe=d+m*2;ie<fe;ie++){const Ve=Z*ie,ke=Z*(ie+1),L=J+ne+Ve,w=J+ve+Ve,V=J+ve+ke,j=J+ne+ke;qe(L,w,V,j)}}}function ce(Q,J,oe){l.push(Q),l.push(J),l.push(oe)}function Ee(Q,J,oe){Fe(Q),Fe(J),Fe(oe);const ne=s.length/3,ve=y.generateTopUV(i,s,ne-3,ne-2,ne-1);D(ve[0]),D(ve[1]),D(ve[2])}function qe(Q,J,oe,ne){Fe(Q),Fe(J),Fe(ne),Fe(J),Fe(oe),Fe(ne);const ve=s.length/3,ie=y.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);D(ie[0]),D(ie[1]),D(ie[3]),D(ie[1]),D(ie[2]),D(ie[3])}function Fe(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function D(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Bm(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rc[s.type]().fromJSON(s)),new cl(i,e.options)}}const Om={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-u),new ye(f,1-g),new ye(_,1-h)]:[new ye(o,1-l),new ye(d,1-u),new ye(p,1-g),new ye(m,1-h)]}};function Bm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Zi extends Fr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zi(e.radius,e.detail)}}class ll extends Fr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ll(e.radius,e.detail)}}class Wi extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,f=t/l,p=[],g=[],_=[],m=[];for(let h=0;h<d;h++){const y=h*f-a;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){const x=y+c*h,v=y+c*(h+1),b=y+1+c*(h+1),T=y+1+c*h;p.push(x,v,T),p.push(v,b,T)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xa extends Xt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const f=(t-e)/s,p=new P,g=new ye;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const h=r+m/i*a;p.x=u*Math.cos(h),p.y=u*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let h=0;h<i;h++){const y=h+m,x=y,v=y+i+1,b=y+i+2,T=y+1;o.push(x,v,T),o.push(v,b,T)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qn extends Xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new P,f=new P,p=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const y=[],x=h/i;let v=0;h===0&&a===0?v=.5/t:h===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){const T=b/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+v,1-x),y.push(c++)}d.push(y)}for(let h=0;h<i;h++)for(let y=0;y<t;y++){const x=d[h][y+1],v=d[h][y],b=d[h+1][y],T=d[h+1][y+1];(h!==0||a>0)&&p.push(x,v,T),(h!==i-1||l<Math.PI)&&p.push(v,b,T)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dl extends Fr{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dl(e.radius,e.detail)}}class xi extends Xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],d=new P,u=new P,f=new P;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,h=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(_,m,y),a.push(m,h,y)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rt extends Ws{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eu,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new At,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class km extends Ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hm extends Ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ul extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xu extends ul{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Po=new yt,gd=new P,vd=new P;class qu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _d=new yt,ir=new P,Lo=new P;class Vm extends qu{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ir.setFromMatrixPosition(e.matrixWorld),i.position.copy(ir),Lo.copy(i.position),Lo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Lo),i.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),_d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_d,i.coordinateSystem,i.reversedDepth)}}class Io extends ul{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ju extends Du{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gm extends qu{constructor(){super(new ju(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yu extends ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Gm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $m extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Wm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const xd=new yt;class Xm{constructor(e,t,i=0,s=1/0){this.ray=new tl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(e,t=!0,i=[]){return Lc(e,this,i,t),i.sort(yd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Lc(e[s],this,i,t);return i.sort(yd),i}}function yd(n,e){return n.distance-e.distance}function Lc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Lc(r[a],e,t,!0)}}class qm extends Nu{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Xt;r.setIndex(new Ln(i,1)),r.setAttribute("position",new it(s,3)),super(r,new sl({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class jm extends Nu{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Xt;s.setAttribute("position",new it(t,3)),s.setAttribute("color",new it(i,3));const r=new sl({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new Qe,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function Md(n,e,t,i){const s=Ym(i);switch(t){case yu:return n*e;case bu:return n*e/s.components*s.byteLength;case Zc:return n*e/s.components*s.byteLength;case Su:return n*e*2/s.components*s.byteLength;case Jc:return n*e*2/s.components*s.byteLength;case Mu:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case Kc:return n*e*4/s.components*s.byteLength;case va:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(n,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(n,8)*Math.max(e,8)/2;case ac:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Sc:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wu:case Ec:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tc:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ym(n){switch(n){case Vn:case vu:return{byteLength:1,components:1};case br:case _u:case Nr:return{byteLength:2,components:1};case jc:case Yc:return{byteLength:2,components:4};case qi:case qc:case ti:return{byteLength:4,components:1};case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xc);function Zu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zm(n){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const d=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,d0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,u0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,y0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,b0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,G0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Y0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Z0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ag=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ng=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_v=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Rv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:Qm,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:c0,bsdfs:l0,iridescence_fragment:d0,bumpmap_pars_fragment:u0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:v0,color_pars_vertex:_0,color_vertex:x0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:b0,displacementmap_pars_vertex:S0,displacementmap_vertex:w0,emissivemap_fragment:E0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:z0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:H0,lights_pars_begin:V0,lights_toon_fragment:$0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:j0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:K0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:ag,metalnessmap_fragment:og,metalnessmap_pars_fragment:cg,morphinstance_vertex:lg,morphcolor_vertex:dg,morphnormal_vertex:ug,morphtarget_pars_vertex:hg,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:vg,normal_vertex:_g,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:Sg,opaque_fragment:wg,packing:Eg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Ng,skinbase_vertex:Fg,skinning_pars_vertex:zg,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:kg,specularmap_pars_fragment:Hg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Gg,transmission_fragment:$g,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:jg,worldpos_vertex:Yg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:Kg,backgroundCube_frag:Qg,cube_vert:ev,cube_frag:tv,depth_vert:nv,depth_frag:iv,distanceRGBA_vert:sv,distanceRGBA_frag:rv,equirect_vert:av,equirect_frag:ov,linedashed_vert:cv,linedashed_frag:lv,meshbasic_vert:dv,meshbasic_frag:uv,meshlambert_vert:hv,meshlambert_frag:fv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:vv,meshphong_vert:_v,meshphong_frag:xv,meshphysical_vert:yv,meshphysical_frag:Mv,meshtoon_vert:bv,meshtoon_frag:Sv,points_vert:wv,points_frag:Ev,shadow_vert:Tv,shadow_frag:Av,sprite_vert:Rv,sprite_frag:Cv},be={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},zn={basic:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Qt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Qt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Qt([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Qt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Qt([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Qt([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Qt([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Qt([be.lights,be.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};zn.physical={uniforms:Qt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ua={r:0,b:0,g:0},Ii=new At,Pv=new yt;function Lv(n,e,t,i,s,r,a){const o=new Qe(0);let l=r===!0?0:1,c,d,u=null,f=0,p=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const b=g(x);b===null?h(o,l):b&&b.isColor&&(h(b,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===$a)?(d===void 0&&(d=new nt(new ut(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:zs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ii.copy(v.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Ii)),d.material.toneMapped=ht.getTransfer(b.colorSpace)!==_t,(u!==b||f!==b.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=b,f=b.version,p=n.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new nt(new Wi(2,2),new Mi({name:"BackgroundMaterial",uniforms:zs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ht.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,v){x.getRGB(ua,Iu(n)),i.buffers.color.setClear(ua.r,ua.g,ua.b,v,a)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(o,l)},render:_,addToRenderList:m,dispose:y}}function Iv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(M,E,I,F,z){let B=!1;const G=u(F,I,E);r!==G&&(r=G,c(r.object)),B=p(M,F,I,z),B&&g(M,F,I,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(M,E,I,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function u(M,E,I){const F=I.wireframe===!0;let z=i[M.id];z===void 0&&(z={},i[M.id]=z);let B=z[E.id];B===void 0&&(B={},z[E.id]=B);let G=B[F];return G===void 0&&(G=f(l()),B[F]=G),G}function f(M){const E=[],I=[],F=[];for(let z=0;z<t;z++)E[z]=0,I[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:F,object:M,attributes:{},index:null}}function p(M,E,I,F){const z=r.attributes,B=E.attributes;let G=0;const Z=I.getAttributes();for(const U in Z)if(Z[U].location>=0){const ee=z[U];let te=B[U];if(te===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),ee===void 0||ee.attribute!==te||te&&ee.data!==te.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(M,E,I,F){const z={},B=E.attributes;let G=0;const Z=I.getAttributes();for(const U in Z)if(Z[U].location>=0){let ee=B[U];ee===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));const te={};te.attribute=ee,ee&&ee.data&&(te.data=ee.data),z[U]=te,G++}r.attributes=z,r.attributesNum=G,r.index=F}function _(){const M=r.newAttributes;for(let E=0,I=M.length;E<I;E++)M[E]=0}function m(M){h(M,0)}function h(M,E){const I=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;I[M]=1,F[M]===0&&(n.enableVertexAttribArray(M),F[M]=1),z[M]!==E&&(n.vertexAttribDivisor(M,E),z[M]=E)}function y(){const M=r.newAttributes,E=r.enabledAttributes;for(let I=0,F=E.length;I<F;I++)E[I]!==M[I]&&(n.disableVertexAttribArray(I),E[I]=0)}function x(M,E,I,F,z,B,G){G===!0?n.vertexAttribIPointer(M,E,I,z,B):n.vertexAttribPointer(M,E,I,F,z,B)}function v(M,E,I,F){_();const z=F.attributes,B=I.getAttributes(),G=E.defaultAttributeValues;for(const Z in B){const U=B[Z];if(U.location>=0){let $=z[Z];if($===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){const ee=$.normalized,te=$.itemSize,he=e.get($);if(he===void 0)continue;const Ue=he.buffer,W=he.type,k=he.bytesPerElement,se=W===n.INT||W===n.UNSIGNED_INT||$.gpuType===qc;if($.isInterleavedBufferAttribute){const K=$.data,ae=K.stride,ce=$.offset;if(K.isInstancedInterleavedBuffer){for(let Ee=0;Ee<U.locationSize;Ee++)h(U.location+Ee,K.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ee=0;Ee<U.locationSize;Ee++)m(U.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let Ee=0;Ee<U.locationSize;Ee++)x(U.location+Ee,te/U.locationSize,W,ee,ae*k,(ce+te/U.locationSize*Ee)*k,se)}else{if($.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)h(U.location+K,$.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let K=0;K<U.locationSize;K++)m(U.location+K);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let K=0;K<U.locationSize;K++)x(U.location+K,te/U.locationSize,W,ee,te*k,te/U.locationSize*K*k,se)}}else if(G!==void 0){const ee=G[Z];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(U.location,ee);break;case 3:n.vertexAttrib3fv(U.location,ee);break;case 4:n.vertexAttrib4fv(U.location,ee);break;default:n.vertexAttrib1fv(U.location,ee)}}}}y()}function b(){A();for(const M in i){const E=i[M];for(const I in E){const F=E[I];for(const z in F)d(F[z].object),delete F[z];delete E[I]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const E=i[M.id];for(const I in E){const F=E[I];for(const z in F)d(F[z].object),delete F[z];delete E[I]}delete i[M.id]}function C(M){for(const E in i){const I=i[E];if(I[M.id]===void 0)continue;const F=I[M.id];for(const z in F)d(F[z].object),delete F[z];delete I[M.id]}}function A(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Dv(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,i,1)}function l(c,d,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Uv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Cn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Vn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ti&&!A)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:b,maxSamples:T}}function Nv(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Fi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const y=r?0:i,x=y*4;let v=h.clippingState||null;l.value=v,v=d(g,f,x,p);for(let b=0;b!==x;++b)v[b]=t[b];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const h=p+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,v=p;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Fv(n){let e=new WeakMap;function t(a,o){return o===Ko?a.mapping=Us:o===Qo&&(a.mapping=Ns),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ko||o===Qo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new em(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Ts=4,bd=[.125,.215,.35,.446,.526,.582],Bi=20,Do=new ju,Sd=new Qe;let Uo=null,No=0,Fo=0,zo=!1;const zi=(1+Math.sqrt(5))/2,ms=1/zi,wd=[new P(-zi,ms,0),new P(zi,ms,0),new P(-ms,0,zi),new P(ms,0,zi),new P(0,zi,-ms),new P(0,zi,ms),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],zv=new P;class Ed{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=zv}=r;Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,No,Fo),this._renderer.xr.enabled=zo,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:Nr,format:Cn,colorSpace:Fs,depthBuffer:!1},s=Td(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=Bv(r,e,t)}return s}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,i,s,r){const l=new hn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Sd),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Dt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new nt(new ut,_);let h=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,h=!0):(_.color.copy(Sd),h=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[x]));const b=this._cubeSize;ha(s,v*b,x>2?b:0,b,b),u.setRenderTarget(s),h&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Us||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ha(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Do)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wd[(s-r-1)%wd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new nt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const h=[];let y=0;for(let C=0;C<Bi;++C){const A=C/_,S=Math.exp(-A*A/2);h.push(S),C===0?y+=S:C<m&&(y+=2*S)}for(let C=0;C<h.length;C++)h[C]=h[C]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const v=this._sizeLods[s],b=3*v*(s>x-Ts?s-x+Ts:0),T=4*(this._cubeSize-v);ha(t,b,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Do)}}function Ov(n){const e=[],t=[],i=[];let s=n;const r=n-Ts+1+bd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ts?l=bd[a-n+Ts-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,_=3,m=2,h=1,y=new Float32Array(_*g*p),x=new Float32Array(m*g*p),v=new Float32Array(h*g*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,A=T>2?0:-1,S=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];y.set(S,_*g*T),x.set(f,m*g*T);const M=[T,T,T,T,T,T];v.set(M,h*g*T)}const b=new Xt;b.setAttribute("position",new Ln(y,_)),b.setAttribute("uv",new Ln(x,m)),b.setAttribute("faceIndex",new Ln(v,h)),e.push(b),s>Ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Td(n,e,t){const i=new ji(n,e,t);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ha(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Bv(n,e,t){const i=new Float32Array(Bi),s=new P(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ad(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Rd(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ko||l===Qo,d=l===Us||l===Ns;if(c||d){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ed(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new Ed(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Hv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ps("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vv(n,e,t,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let x=0,v=y.length;x<v;x+=3){const b=y[x+0],T=y[x+1],C=y[x+2];f.push(b,T,T,C,C,b)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const b=x+0,T=x+1,C=x+2;f.push(b,T,T,C,C,b)}}else return;const m=new(Au(f)?Lu:Pu)(f,1);m.version=_;const h=r.get(u);h&&e.remove(h),r.set(u,m)}function d(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function Gv(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),t.update(p,i,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function u(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/a,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let h=0;for(let y=0;y<g;y++)h+=p[y]*_[y];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function $v(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wv(n,e,t){const i=new WeakMap,s=new xt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let M=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let b=o.attributes.position.count*v,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const C=new Float32Array(b*T*4*u),A=new Ru(C,b,T,u);A.type=ti,A.needsUpdate=!0;const S=v*4;for(let E=0;E<u;E++){const I=h[E],F=y[E],z=x[E],B=b*T*4*E;for(let G=0;G<I.count;G++){const Z=G*S;g===!0&&(s.fromBufferAttribute(I,G),C[B+Z+0]=s.x,C[B+Z+1]=s.y,C[B+Z+2]=s.z,C[B+Z+3]=0),_===!0&&(s.fromBufferAttribute(F,G),C[B+Z+4]=s.x,C[B+Z+5]=s.y,C[B+Z+6]=s.z,C[B+Z+7]=0),m===!0&&(s.fromBufferAttribute(z,G),C[B+Z+8]=s.x,C[B+Z+9]=s.y,C[B+Z+10]=s.z,C[B+Z+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ye(b,T)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Xv(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Ju=new sn,Cd=new Fu(1,1),Ku=new Ru,Qu=new zp,eh=new Uu,Pd=[],Ld=[],Id=new Float32Array(16),Dd=new Float32Array(9),Ud=new Float32Array(4);function Xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=Ld[e];t===void 0&&(t=new Int32Array(e),Ld[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Ud.set(i),n.uniformMatrix2fv(this.addr,!1,Ud),Vt(t,i)}}function Kv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Dd.set(i),n.uniformMatrix3fv(this.addr,!1,Dd),Vt(t,i)}}function Qv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Id.set(i),n.uniformMatrix4fv(this.addr,!1,Id),Vt(t,i)}}function e_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function s_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function a_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function o_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function c_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cd.compareFunction=Tu,r=Cd):r=Ju,t.setTexture2D(e||r,s)}function l_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Qu,s)}function d_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||eh,s)}function u_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ku,s)}function h_(n){switch(n){case 5126:return qv;case 35664:return jv;case 35665:return Yv;case 35666:return Zv;case 35674:return Jv;case 35675:return Kv;case 35676:return Qv;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(n,e){n.uniform1fv(this.addr,e)}function p_(n,e){const t=Xs(e,this.size,2);n.uniform2fv(this.addr,t)}function m_(n,e){const t=Xs(e,this.size,3);n.uniform3fv(this.addr,t)}function g_(n,e){const t=Xs(e,this.size,4);n.uniform4fv(this.addr,t)}function v_(n,e){const t=Xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function __(n,e){const t=Xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x_(n,e){const t=Xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y_(n,e){n.uniform1iv(this.addr,e)}function M_(n,e){n.uniform2iv(this.addr,e)}function b_(n,e){n.uniform3iv(this.addr,e)}function S_(n,e){n.uniform4iv(this.addr,e)}function w_(n,e){n.uniform1uiv(this.addr,e)}function E_(n,e){n.uniform2uiv(this.addr,e)}function T_(n,e){n.uniform3uiv(this.addr,e)}function A_(n,e){n.uniform4uiv(this.addr,e)}function R_(n,e,t){const i=this.cache,s=e.length,r=qa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ju,r[a])}function C_(n,e,t){const i=this.cache,s=e.length,r=qa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qu,r[a])}function P_(n,e,t){const i=this.cache,s=e.length,r=qa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||eh,r[a])}function L_(n,e,t){const i=this.cache,s=e.length,r=qa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ku,r[a])}function I_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return v_;case 35675:return __;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return b_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return E_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}class D_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}}class U_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}}class N_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function Nd(n,e){n.seq.push(e),n.map[e.id]=e}function F_(n,e,t){const i=n.name,s=i.length;for(Oo.lastIndex=0;;){const r=Oo.exec(i),a=Oo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nd(t,c===void 0?new D_(o,n,e):new U_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new N_(o),Nd(t,u)),t=u}}}class ba{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);F_(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Fd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const z_=37297;let O_=0;function B_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const zd=new Ye;function k_(n){ht._getMatrix(zd,ht.workingColorSpace,n);const e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Od(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+B_(n.getShaderSource(e),o)}else return r}function H_(n,e){const t=k_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V_(n,e){let t;switch(e){case Zf:t="Linear";break;case Jf:t="Reinhard";break;case Kf:t="Cineon";break;case Qf:t="ACESFilmic";break;case tp:t="AgX";break;case np:t="Neutral";break;case ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new P;function G_(){ht.getLuminanceCoefficients(fa);const n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function W_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function lr(n){return n!==""}function Bd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(n){return n.replace(q_,Y_)}const j_=new Map;function Y_(n,e){let t=Ze[e];if(t===void 0){const i=j_.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ic(t)}const Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(n){return n.replace(Z_,J_)}function J_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function K_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===pu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Q_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ex(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ns&&(e="ENVMAP_MODE_REFRACTION"),e}function tx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mu:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function nx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ix(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=K_(t),c=Q_(t),d=ex(t),u=tx(t),f=nx(t),p=$_(t),g=W_(r),_=s.createProgram();let m,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),h.length>0&&(h+=`
`)):(m=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),h=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Ze.tonemapping_pars_fragment:"",t.toneMapping!==_i?V_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,H_("linearToOutputTexel",t.outputColorSpace),G_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),a=Ic(a),a=Bd(a,t),a=kd(a,t),o=Ic(o),o=Bd(o,t),o=kd(o,t),a=Hd(a),o=Hd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=y+m+a,v=y+h+o,b=Fd(s,s.VERTEX_SHADER,x),T=Fd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,b),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(E){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(b)||"",z=s.getShaderInfoLog(T)||"",B=I.trim(),G=F.trim(),Z=z.trim();let U=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,T);else{const ee=Od(s,b,"vertex"),te=Od(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+ee+`
`+te)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(G===""||Z==="")&&($=!1);$&&(E.diagnostics={runnable:U,programLog:B,vertexShader:{log:G,prefix:m},fragmentShader:{log:Z,prefix:h}})}s.deleteShader(b),s.deleteShader(T),A=new ba(s,_),S=X_(s,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,z_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let sx=0;class rx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ax(e),t.set(e,i)),i}}class ax{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}}function ox(n,e,t,i,s,r,a){const o=new nl,l=new rx,c=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,E,I,F){const z=I.fog,B=F.geometry,G=S.isMeshStandardMaterial?I.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),U=Z&&Z.mapping===$a?Z.image.height:null,$=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=ee!==void 0?ee.length:0;let he=0;B.morphAttributes.position!==void 0&&(he=1),B.morphAttributes.normal!==void 0&&(he=2),B.morphAttributes.color!==void 0&&(he=3);let Ue,W,k,se;if($){const ct=zn[$];Ue=ct.vertexShader,W=ct.fragmentShader}else Ue=S.vertexShader,W=S.fragmentShader,l.update(S),k=l.getVertexShaderID(S),se=l.getFragmentShaderID(S);const K=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),ce=F.isInstancedMesh===!0,Ee=F.isBatchedMesh===!0,qe=!!S.map,Fe=!!S.matcap,D=!!Z,Q=!!S.aoMap,J=!!S.lightMap,oe=!!S.bumpMap,ne=!!S.normalMap,ve=!!S.displacementMap,ie=!!S.emissiveMap,fe=!!S.metalnessMap,Ve=!!S.roughnessMap,ke=S.anisotropy>0,L=S.clearcoat>0,w=S.dispersion>0,V=S.iridescence>0,j=S.sheen>0,le=S.transmission>0,Y=ke&&!!S.anisotropyMap,we=L&&!!S.clearcoatMap,ge=L&&!!S.clearcoatNormalMap,Re=L&&!!S.clearcoatRoughnessMap,Ce=V&&!!S.iridescenceMap,de=V&&!!S.iridescenceThicknessMap,xe=j&&!!S.sheenColorMap,De=j&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,Me=!!S.specularColorMap,Xe=!!S.specularIntensityMap,N=le&&!!S.transmissionMap,pe=le&&!!S.thicknessMap,_e=!!S.gradientMap,Te=!!S.alphaMap,ue=S.alphaTest>0,re=!!S.alphaHash,Le=!!S.extensions;let We=_i;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=n.toneMapping);const mt={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:Ue,fragmentShader:W,defines:S.defines,customVertexShaderID:k,customFragmentShaderID:se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&F._colorsTexture!==null,instancing:ce,instancingColor:ce&&F.instanceColor!==null,instancingMorph:ce&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Fs,alphaToCoverage:!!S.alphaToCoverage,map:qe,matcap:Fe,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:U,aoMap:Q,lightMap:J,bumpMap:oe,normalMap:ne,displacementMap:f&&ve,emissiveMap:ie,normalMapObjectSpace:ne&&S.normalMapType===ap,normalMapTangentSpace:ne&&S.normalMapType===Eu,metalnessMap:fe,roughnessMap:Ve,anisotropy:ke,anisotropyMap:Y,clearcoat:L,clearcoatMap:we,clearcoatNormalMap:ge,clearcoatRoughnessMap:Re,dispersion:w,iridescence:V,iridescenceMap:Ce,iridescenceThicknessMap:de,sheen:j,sheenColorMap:xe,sheenRoughnessMap:De,specularMap:Pe,specularColorMap:Me,specularIntensityMap:Xe,transmission:le,transmissionMap:N,thicknessMap:pe,gradientMap:_e,opaque:S.transparent===!1&&S.blending===Cs&&S.alphaToCoverage===!1,alphaMap:Te,alphaTest:ue,alphaHash:re,combine:S.combine,mapUv:qe&&_(S.map.channel),aoMapUv:Q&&_(S.aoMap.channel),lightMapUv:J&&_(S.lightMap.channel),bumpMapUv:oe&&_(S.bumpMap.channel),normalMapUv:ne&&_(S.normalMap.channel),displacementMapUv:ve&&_(S.displacementMap.channel),emissiveMapUv:ie&&_(S.emissiveMap.channel),metalnessMapUv:fe&&_(S.metalnessMap.channel),roughnessMapUv:Ve&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:we&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&_(S.sheenRoughnessMap.channel),specularMapUv:Pe&&_(S.specularMap.channel),specularColorMapUv:Me&&_(S.specularColorMap.channel),specularIntensityMapUv:Xe&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:pe&&_(S.thicknessMap.channel),alphaMapUv:Te&&_(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||ke),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(qe||Te),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:he,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:qe&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:ie&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===An,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function h(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)M.push(E),M.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const M=g[S.type];let E;if(M){const I=zn[M];E=Zp.clone(I.uniforms)}else E=S.uniforms;return E}function b(S,M){let E;for(let I=0,F=d.length;I<F;I++){const z=d[I];if(z.cacheKey===M){E=z,++E.usedTimes;break}}return E===void 0&&(E=new ix(n,M,S,r),d.push(E)),E}function T(S){if(--S.usedTimes===0){const M=d.indexOf(S);d[M]=d[d.length-1],d.pop(),S.destroy()}}function C(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:b,releaseProgram:T,releaseShaderCache:C,programs:d,dispose:A}}function cx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function lx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $d(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,p,g,_,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=_,h.group=m),e++,h}function o(u,f,p,g,_,m){const h=a(u,f,p,g,_,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(u,f,p,g,_,m){const h=a(u,f,p,g,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(u,f){t.length>1&&t.sort(u||lx),i.length>1&&i.sort(f||Gd),s.length>1&&s.sort(f||Gd)}function d(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function dx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new $d,n.set(i,[a])):s>=r.length?(a=new $d,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ux(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Qe};break;case"SpotLight":t={position:new P,direction:new P,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function hx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let fx=0;function px(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mx(n){const e=new ux,t=hx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new yt,a=new yt;function o(c){let d=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,y=0,x=0,v=0,b=0,T=0,C=0;c.sort(px);for(let S=0,M=c.length;S<M;S++){const E=c[S],I=E.color,F=E.intensity,z=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=I.r*F,u+=I.g*F,f+=I.b*F;else if(E.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(E.sh.coefficients[G],F);C++}else if(E.isDirectionalLight){const G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Z=E.shadow,U=t.get(E);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=E.shadow.matrix,y++}i.directional[p]=G,p++}else if(E.isSpotLight){const G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(I).multiplyScalar(F),G.distance=z,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,i.spot[_]=G;const Z=E.shadow;if(E.map&&(i.spotLightMap[b]=E.map,b++,Z.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[_]=Z.matrix,E.castShadow){const U=t.get(E);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=B,v++}_++}else if(E.isRectAreaLight){const G=e.get(E);G.color.copy(I).multiplyScalar(F),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=G,m++}else if(E.isPointLight){const G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){const Z=E.shadow,U=t.get(E);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,U.shadowCameraNear=Z.camera.near,U.shadowCameraFar=Z.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=E.shadow.matrix,x++}i.point[g]=G,g++}else if(E.isHemisphereLight){const G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(F),G.groundColor.copy(E.groundColor).multiplyScalar(F),i.hemi[h]=G,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==h||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==b||A.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=h,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=b,A.numLightProbes=C,i.version=fx++)}function l(c,d){let u=0,f=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const x=c[h];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Wd(n){const e=new mx(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function gx(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Wd(n),e.set(s,[o])):r>=a.length?(o=new Wd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xx(n,e,t){let i=new il;const s=new ye,r=new ye,a=new xt,o=new km({depthPacking:rp}),l=new Hm,c={},d=t.maxTextureSize,u={[yi]:nn,[nn]:yi,[An]:An},f=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:vx,fragmentShader:_x}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xt;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new nt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let h=this.type;this.render=function(T,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending(vi),I.buffers.depth.getReversed()?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=h!==Jn&&this.type===Jn,z=h===Jn&&this.type!==Jn;for(let B=0,G=T.length;B<G;B++){const Z=T[B],U=Z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const $=U.getFrameExtents();if(s.multiply($),r.copy(U.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||F===!0||z===!0){const te=this.type!==Jn?{minFilter:Pn,magFilter:Pn}:{};U.map!==null&&U.map.dispose(),U.map=new ji(s.x,s.y,te),U.map.texture.name=Z.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const ee=U.getViewportCount();for(let te=0;te<ee;te++){const he=U.getViewport(te);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),I.viewport(a),U.updateMatrices(Z,te),i=U.getFrustum(),v(C,A,U.camera,Z,this.type)}U.isPointLightShadow!==!0&&this.type===Jn&&y(U,A),U.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,E)};function y(T,C){const A=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ji(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,A,p,_,null)}function x(T,C,A,S){let M=null;const E=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)M=E;else if(M=A.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const I=M.uuid,F=C.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let B=z[F];B===void 0&&(B=M.clone(),z[F]=B,C.addEventListener("dispose",b)),M=B}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Jn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=n.properties.get(M);I.light=A}return M}function v(T,C,A,S,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Jn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const F=e.update(T),z=T.material;if(Array.isArray(z)){const B=F.groups;for(let G=0,Z=B.length;G<Z;G++){const U=B[G],$=z[U.materialIndex];if($&&$.visible){const ee=x(T,$,S,M);T.onBeforeShadow(n,T,C,A,F,ee,U),n.renderBufferDirect(A,null,F,ee,T,U),T.onAfterShadow(n,T,C,A,F,ee,U)}}}else if(z.visible){const B=x(T,z,S,M);T.onBeforeShadow(n,T,C,A,F,B,null),n.renderBufferDirect(A,null,F,B,T,null),T.onAfterShadow(n,T,C,A,F,B,null)}}const I=T.children;for(let F=0,z=I.length;F<z;F++)v(I[F],C,A,S,M)}function b(T){T.target.removeEventListener("dispose",b);for(const A in c){const S=c[A],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const yx={[Wo]:Xo,[qo]:Zo,[jo]:Jo,[Ds]:Yo,[Xo]:Wo,[Zo]:qo,[Jo]:jo,[Yo]:Ds};function Mx(n,e){function t(){let N=!1;const pe=new xt;let _e=null;const Te=new xt(0,0,0,0);return{setMask:function(ue){_e!==ue&&!N&&(n.colorMask(ue,ue,ue,ue),_e=ue)},setLocked:function(ue){N=ue},setClear:function(ue,re,Le,We,mt){mt===!0&&(ue*=We,re*=We,Le*=We),pe.set(ue,re,Le,We),Te.equals(pe)===!1&&(n.clearColor(ue,re,Le,We),Te.copy(pe))},reset:function(){N=!1,_e=null,Te.set(-1,0,0,0)}}}function i(){let N=!1,pe=!1,_e=null,Te=null,ue=null;return{setReversed:function(re){if(pe!==re){const Le=e.get("EXT_clip_control");re?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),pe=re;const We=ue;ue=null,this.setClear(We)}},getReversed:function(){return pe},setTest:function(re){re?K(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(re){_e!==re&&!N&&(n.depthMask(re),_e=re)},setFunc:function(re){if(pe&&(re=yx[re]),Te!==re){switch(re){case Wo:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case jo:n.depthFunc(n.EQUAL);break;case Yo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=re}},setLocked:function(re){N=re},setClear:function(re){ue!==re&&(pe&&(re=1-re),n.clearDepth(re),ue=re)},reset:function(){N=!1,_e=null,Te=null,ue=null,pe=!1}}}function s(){let N=!1,pe=null,_e=null,Te=null,ue=null,re=null,Le=null,We=null,mt=null;return{setTest:function(ct){N||(ct?K(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(ct){pe!==ct&&!N&&(n.stencilMask(ct),pe=ct)},setFunc:function(ct,bn,an){(_e!==ct||Te!==bn||ue!==an)&&(n.stencilFunc(ct,bn,an),_e=ct,Te=bn,ue=an)},setOp:function(ct,bn,an){(re!==ct||Le!==bn||We!==an)&&(n.stencilOp(ct,bn,an),re=ct,Le=bn,We=an)},setLocked:function(ct){N=ct},setClear:function(ct){mt!==ct&&(n.clearStencil(ct),mt=ct)},reset:function(){N=!1,pe=null,_e=null,Te=null,ue=null,re=null,Le=null,We=null,mt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let d={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,y=null,x=null,v=null,b=null,T=null,C=new Qe(0,0,0),A=0,S=!1,M=null,E=null,I=null,F=null,z=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(U)[1]),G=Z>=1):U.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),G=Z>=2);let $=null,ee={};const te=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Ue=new xt().fromArray(te),W=new xt().fromArray(he);function k(N,pe,_e,Te){const ue=new Uint8Array(4),re=n.createTexture();n.bindTexture(N,re),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<_e;Le++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(pe+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return re}const se={};se[n.TEXTURE_2D]=k(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=k(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=k(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=k(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(Ds),oe(!1),ne(Fl),K(n.CULL_FACE),Q(vi);function K(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function ae(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function ce(N,pe){return u[N]!==pe?(n.bindFramebuffer(N,pe),u[N]=pe,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ee(N,pe){let _e=p,Te=!1;if(N){_e=f.get(pe),_e===void 0&&(_e=[],f.set(pe,_e));const ue=N.textures;if(_e.length!==ue.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Le=ue.length;re<Le;re++)_e[re]=n.COLOR_ATTACHMENT0+re;_e.length=ue.length,Te=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Te=!0);Te&&n.drawBuffers(_e)}function qe(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const Fe={[Oi]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[If]:n.FUNC_REVERSE_SUBTRACT};Fe[Df]=n.MIN,Fe[Uf]=n.MAX;const D={[Nf]:n.ZERO,[Ff]:n.ONE,[zf]:n.SRC_COLOR,[Go]:n.SRC_ALPHA,[Gf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[$o]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[kf]:n.ONE_MINUS_DST_ALPHA,[$f]:n.CONSTANT_COLOR,[Wf]:n.ONE_MINUS_CONSTANT_COLOR,[Xf]:n.CONSTANT_ALPHA,[qf]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(N,pe,_e,Te,ue,re,Le,We,mt,ct){if(N===vi){_===!0&&(ae(n.BLEND),_=!1);return}if(_===!1&&(K(n.BLEND),_=!0),N!==Pf){if(N!==m||ct!==S){if((h!==Oi||v!==Oi)&&(n.blendEquation(n.FUNC_ADD),h=Oi,v=Oi),ct)switch(N){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,x=null,b=null,T=null,C.set(0,0,0),A=0,m=N,S=ct}return}ue=ue||pe,re=re||_e,Le=Le||Te,(pe!==h||ue!==v)&&(n.blendEquationSeparate(Fe[pe],Fe[ue]),h=pe,v=ue),(_e!==y||Te!==x||re!==b||Le!==T)&&(n.blendFuncSeparate(D[_e],D[Te],D[re],D[Le]),y=_e,x=Te,b=re,T=Le),(We.equals(C)===!1||mt!==A)&&(n.blendColor(We.r,We.g,We.b,mt),C.copy(We),A=mt),m=N,S=!1}function J(N,pe){N.side===An?ae(n.CULL_FACE):K(n.CULL_FACE);let _e=N.side===nn;pe&&(_e=!_e),oe(_e),N.blending===Cs&&N.transparent===!1?Q(vi):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const Te=N.stencilWrite;o.setTest(Te),Te&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function ne(N){N!==Rf?(K(n.CULL_FACE),N!==E&&(N===Fl?n.cullFace(n.BACK):N===Cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),E=N}function ve(N){N!==I&&(G&&n.lineWidth(N),I=N)}function ie(N,pe,_e){N?(K(n.POLYGON_OFFSET_FILL),(F!==pe||z!==_e)&&(n.polygonOffset(pe,_e),F=pe,z=_e)):ae(n.POLYGON_OFFSET_FILL)}function fe(N){N?K(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function Ve(N){N===void 0&&(N=n.TEXTURE0+B-1),$!==N&&(n.activeTexture(N),$=N)}function ke(N,pe,_e){_e===void 0&&($===null?_e=n.TEXTURE0+B-1:_e=$);let Te=ee[_e];Te===void 0&&(Te={type:void 0,texture:void 0},ee[_e]=Te),(Te.type!==N||Te.texture!==pe)&&($!==_e&&(n.activeTexture(_e),$=_e),n.bindTexture(N,pe||se[N]),Te.type=N,Te.texture=pe)}function L(){const N=ee[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(N){Ue.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ue.copy(N))}function De(N){W.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),W.copy(N))}function Pe(N,pe){let _e=c.get(pe);_e===void 0&&(_e=new WeakMap,c.set(pe,_e));let Te=_e.get(N);Te===void 0&&(Te=n.getUniformBlockIndex(pe,N.name),_e.set(N,Te))}function Me(N,pe){const Te=c.get(pe).get(N);l.get(pe)!==Te&&(n.uniformBlockBinding(pe,Te,N.__bindingPointIndex),l.set(pe,Te))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},$=null,ee={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,y=null,x=null,v=null,b=null,T=null,C=new Qe(0,0,0),A=0,S=!1,M=null,E=null,I=null,F=null,z=null,Ue.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ae,bindFramebuffer:ce,drawBuffers:Ee,useProgram:qe,setBlending:Q,setMaterial:J,setFlipSided:oe,setCullFace:ne,setLineWidth:ve,setPolygonOffset:ie,setScissorTest:fe,activeTexture:Ve,bindTexture:ke,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Ce,texImage3D:de,updateUBOMapping:Pe,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:Re,texSubImage2D:j,texSubImage3D:le,compressedTexSubImage2D:Y,compressedTexSubImage3D:we,scissor:xe,viewport:De,reset:Xe}}function bx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,d=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):Pa("canvas")}function _(L,w,V){let j=1;const le=ke(L);if((le.width>V||le.height>V)&&(j=V/Math.max(le.width,le.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(j*le.width),we=Math.floor(j*le.height);u===void 0&&(u=g(Y,we));const ge=w?g(Y,we):u;return ge.width=Y,ge.height=we,ge.getContext("2d").drawImage(L,0,0,Y,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Y+"x"+we+")."),ge}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function h(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,w,V,j,le=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=w;if(w===n.RED&&(V===n.FLOAT&&(Y=n.R32F),V===n.HALF_FLOAT&&(Y=n.R16F),V===n.UNSIGNED_BYTE&&(Y=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.R8UI),V===n.UNSIGNED_SHORT&&(Y=n.R16UI),V===n.UNSIGNED_INT&&(Y=n.R32UI),V===n.BYTE&&(Y=n.R8I),V===n.SHORT&&(Y=n.R16I),V===n.INT&&(Y=n.R32I)),w===n.RG&&(V===n.FLOAT&&(Y=n.RG32F),V===n.HALF_FLOAT&&(Y=n.RG16F),V===n.UNSIGNED_BYTE&&(Y=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RG8UI),V===n.UNSIGNED_SHORT&&(Y=n.RG16UI),V===n.UNSIGNED_INT&&(Y=n.RG32UI),V===n.BYTE&&(Y=n.RG8I),V===n.SHORT&&(Y=n.RG16I),V===n.INT&&(Y=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),V===n.UNSIGNED_INT&&(Y=n.RGB32UI),V===n.BYTE&&(Y=n.RGB8I),V===n.SHORT&&(Y=n.RGB16I),V===n.INT&&(Y=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),V===n.UNSIGNED_INT&&(Y=n.RGBA32UI),V===n.BYTE&&(Y=n.RGBA8I),V===n.SHORT&&(Y=n.RGBA16I),V===n.INT&&(Y=n.RGBA32I)),w===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),w===n.RGBA){const we=le?Ra:ht.getTransfer(j);V===n.FLOAT&&(Y=n.RGBA32F),V===n.HALF_FLOAT&&(Y=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Y=we===_t?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(L,w){let V;return L?w===null||w===qi||w===Sr?V=n.DEPTH24_STENCIL8:w===ti?V=n.DEPTH32F_STENCIL8:w===br&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qi||w===Sr?V=n.DEPTH_COMPONENT24:w===ti?V=n.DEPTH_COMPONENT32F:w===br&&(V=n.DEPTH_COMPONENT16),V}function b(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pn&&L.minFilter!==On?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){const w=L.target;w.removeEventListener("dispose",T),A(w),w.isVideoTexture&&d.delete(w)}function C(L){const w=L.target;w.removeEventListener("dispose",C),M(w)}function A(L){const w=i.get(L);if(w.__webglInit===void 0)return;const V=L.source,j=f.get(V);if(j){const le=j[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(L),Object.keys(j).length===0&&f.delete(V)}i.remove(L)}function S(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const V=L.source,j=f.get(V);delete j[w.__cacheKey],a.memory.textures--}function M(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let le=0;le<w.__webglFramebuffer[j].length;le++)n.deleteFramebuffer(w.__webglFramebuffer[j][le]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=L.textures;for(let j=0,le=V.length;j<le;j++){const Y=i.get(V[j]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(V[j])}i.remove(L)}let E=0;function I(){E=0}function F(){const L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function z(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function B(L,w){const V=i.get(L);if(L.isVideoTexture&&fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(V,L,w);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function G(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){se(V,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function Z(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){se(V,L,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function U(L,w){const V=i.get(L);if(L.version>0&&V.__version!==L.version){K(V,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}const $={[ec]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},ee={[Pn]:n.NEAREST,[ip]:n.NEAREST_MIPMAP_NEAREST,[Vr]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[no]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},te={[op]:n.NEVER,[fp]:n.ALWAYS,[cp]:n.LESS,[Tu]:n.LEQUAL,[lp]:n.EQUAL,[hp]:n.GEQUAL,[dp]:n.GREATER,[up]:n.NOTEQUAL};function he(L,w){if(w.type===ti&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===On||w.magFilter===no||w.magFilter===Vr||w.magFilter===Vi||w.minFilter===On||w.minFilter===no||w.minFilter===Vr||w.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,$[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,$[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,$[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ee[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pn||w.minFilter!==Vr&&w.minFilter!==Vi||w.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ue(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));const j=w.source;let le=f.get(j);le===void 0&&(le={},f.set(j,le));const Y=z(w);if(Y!==L.__cacheKey){le[Y]===void 0&&(le[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),le[Y].usedTimes++;const we=le[L.__cacheKey];we!==void 0&&(le[L.__cacheKey].usedTimes--,we.usedTimes===0&&S(w)),L.__cacheKey=Y,L.__webglTexture=le[Y].texture}return V}function W(L,w,V){return Math.floor(Math.floor(L/V)/w)}function k(L,w,V,j){const Y=L.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,j,w.data);else{Y.sort((de,xe)=>de.start-xe.start);let we=0;for(let de=1;de<Y.length;de++){const xe=Y[we],De=Y[de],Pe=xe.start+xe.count,Me=W(De.start,w.width,4),Xe=W(xe.start,w.width,4);De.start<=Pe+1&&Me===Xe&&W(De.start+De.count-1,w.width,4)===Me?xe.count=Math.max(xe.count,De.start+De.count-xe.start):(++we,Y[we]=De)}Y.length=we+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let de=0,xe=Y.length;de<xe;de++){const De=Y[de],Pe=Math.floor(De.start/4),Me=Math.ceil(De.count/4),Xe=Pe%w.width,N=Math.floor(Pe/w.width),pe=Me,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Xe,N,pe,_e,V,j,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function se(L,w,V){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);const le=Ue(L,w),Y=w.source;t.bindTexture(j,L.__webglTexture,n.TEXTURE0+V);const we=i.get(Y);if(Y.version!==we.__version||le===!0){t.activeTexture(n.TEXTURE0+V);const ge=ht.getPrimaries(ht.workingColorSpace),Re=w.colorSpace===mi?null:ht.getPrimaries(w.colorSpace),Ce=w.colorSpace===mi||ge===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let de=_(w.image,!1,s.maxTextureSize);de=Ve(w,de);const xe=r.convert(w.format,w.colorSpace),De=r.convert(w.type);let Pe=x(w.internalFormat,xe,De,w.colorSpace,w.isVideoTexture);he(j,w);let Me;const Xe=w.mipmaps,N=w.isVideoTexture!==!0,pe=we.__version===void 0||le===!0,_e=Y.dataReady,Te=b(w,de);if(w.isDepthTexture)Pe=v(w.format===Er,w.type),pe&&(N?t.texStorage2D(n.TEXTURE_2D,1,Pe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Pe,de.width,de.height,0,xe,De,null));else if(w.isDataTexture)if(Xe.length>0){N&&pe&&t.texStorage2D(n.TEXTURE_2D,Te,Pe,Xe[0].width,Xe[0].height);for(let ue=0,re=Xe.length;ue<re;ue++)Me=Xe[ue],N?_e&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,xe,De,Me.data):t.texImage2D(n.TEXTURE_2D,ue,Pe,Me.width,Me.height,0,xe,De,Me.data);w.generateMipmaps=!1}else N?(pe&&t.texStorage2D(n.TEXTURE_2D,Te,Pe,de.width,de.height),_e&&k(w,de,xe,De)):t.texImage2D(n.TEXTURE_2D,0,Pe,de.width,de.height,0,xe,De,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Pe,Xe[0].width,Xe[0].height,de.depth);for(let ue=0,re=Xe.length;ue<re;ue++)if(Me=Xe[ue],w.format!==Cn)if(xe!==null)if(N){if(_e)if(w.layerUpdates.size>0){const Le=Md(Me.width,Me.height,w.format,w.type);for(const We of w.layerUpdates){const mt=Me.data.subarray(We*Le/Me.data.BYTES_PER_ELEMENT,(We+1)*Le/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,We,Me.width,Me.height,1,xe,mt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,de.depth,xe,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Pe,Me.width,Me.height,de.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,de.depth,xe,De,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Pe,Me.width,Me.height,de.depth,0,xe,De,Me.data)}else{N&&pe&&t.texStorage2D(n.TEXTURE_2D,Te,Pe,Xe[0].width,Xe[0].height);for(let ue=0,re=Xe.length;ue<re;ue++)Me=Xe[ue],w.format!==Cn?xe!==null?N?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,xe,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Pe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?_e&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,xe,De,Me.data):t.texImage2D(n.TEXTURE_2D,ue,Pe,Me.width,Me.height,0,xe,De,Me.data)}else if(w.isDataArrayTexture)if(N){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Pe,de.width,de.height,de.depth),_e)if(w.layerUpdates.size>0){const ue=Md(de.width,de.height,w.format,w.type);for(const re of w.layerUpdates){const Le=de.data.subarray(re*ue/de.data.BYTES_PER_ELEMENT,(re+1)*ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,xe,De,Le)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,xe,De,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,de.width,de.height,de.depth,0,xe,De,de.data);else if(w.isData3DTexture)N?(pe&&t.texStorage3D(n.TEXTURE_3D,Te,Pe,de.width,de.height,de.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,xe,De,de.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,de.width,de.height,de.depth,0,xe,De,de.data);else if(w.isFramebufferTexture){if(pe)if(N)t.texStorage2D(n.TEXTURE_2D,Te,Pe,de.width,de.height);else{let ue=de.width,re=de.height;for(let Le=0;Le<Te;Le++)t.texImage2D(n.TEXTURE_2D,Le,Pe,ue,re,0,xe,De,null),ue>>=1,re>>=1}}else if(Xe.length>0){if(N&&pe){const ue=ke(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Te,Pe,ue.width,ue.height)}for(let ue=0,re=Xe.length;ue<re;ue++)Me=Xe[ue],N?_e&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,xe,De,Me):t.texImage2D(n.TEXTURE_2D,ue,Pe,xe,De,Me);w.generateMipmaps=!1}else if(N){if(pe){const ue=ke(de);t.texStorage2D(n.TEXTURE_2D,Te,Pe,ue.width,ue.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,De,de)}else t.texImage2D(n.TEXTURE_2D,0,Pe,xe,De,de);m(w)&&h(j),we.__version=Y.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function K(L,w,V){if(w.image.length!==6)return;const j=Ue(L,w),le=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const Y=i.get(le);if(le.version!==Y.__version||j===!0){t.activeTexture(n.TEXTURE0+V);const we=ht.getPrimaries(ht.workingColorSpace),ge=w.colorSpace===mi?null:ht.getPrimaries(w.colorSpace),Re=w.colorSpace===mi||we===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let re=0;re<6;re++)!Ce&&!de?xe[re]=_(w.image[re],!0,s.maxCubemapSize):xe[re]=de?w.image[re].image:w.image[re],xe[re]=Ve(w,xe[re]);const De=xe[0],Pe=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),Xe=x(w.internalFormat,Pe,Me,w.colorSpace),N=w.isVideoTexture!==!0,pe=Y.__version===void 0||j===!0,_e=le.dataReady;let Te=b(w,De);he(n.TEXTURE_CUBE_MAP,w);let ue;if(Ce){N&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Xe,De.width,De.height);for(let re=0;re<6;re++){ue=xe[re].mipmaps;for(let Le=0;Le<ue.length;Le++){const We=ue[Le];w.format!==Cn?Pe!==null?N?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,0,0,We.width,We.height,Pe,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,Xe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,0,0,We.width,We.height,Pe,Me,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,Xe,We.width,We.height,0,Pe,Me,We.data)}}}else{if(ue=w.mipmaps,N&&pe){ue.length>0&&Te++;const re=ke(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Xe,re.width,re.height)}for(let re=0;re<6;re++)if(de){N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,xe[re].width,xe[re].height,Pe,Me,xe[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Xe,xe[re].width,xe[re].height,0,Pe,Me,xe[re].data);for(let Le=0;Le<ue.length;Le++){const mt=ue[Le].image[re].image;N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,0,0,mt.width,mt.height,Pe,Me,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,Xe,mt.width,mt.height,0,Pe,Me,mt.data)}}else{N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Pe,Me,xe[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Xe,Pe,Me,xe[re]);for(let Le=0;Le<ue.length;Le++){const We=ue[Le];N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,0,0,Pe,Me,We.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,Xe,Pe,Me,We.image[re])}}}m(w)&&h(n.TEXTURE_CUBE_MAP),Y.__version=le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ae(L,w,V,j,le,Y){const we=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),Re=x(V.internalFormat,we,ge,V.colorSpace),Ce=i.get(w),de=i.get(V);if(de.__renderTarget=w,!Ce.__hasExternalTextures){const xe=Math.max(1,w.width>>Y),De=Math.max(1,w.height>>Y);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Y,Re,xe,De,w.depth,0,we,ge,null):t.texImage2D(le,Y,Re,xe,De,0,we,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,le,de.__webglTexture,0,ve(w)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,le,de.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(L,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const j=w.depthTexture,le=j&&j.isDepthTexture?j.type:null,Y=v(w.stencilBuffer,le),we=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=ve(w);ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Y,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Y,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Y,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,L)}else{const j=w.textures;for(let le=0;le<j.length;le++){const Y=j[le],we=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),Re=x(Y.internalFormat,we,ge,Y.colorSpace),Ce=ve(w);V&&ie(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Re,w.width,w.height):ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Re,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Re,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const le=j.__webglTexture,Y=ve(w);if(w.depthTexture.format===wr)ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(w.depthTexture.format===Er)ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function qe(L){const w=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",le)};j.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=j}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const j=L.texture.mipmaps;j&&j.length>0?Ee(w.__webglFramebuffer[0],L):Ee(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),ce(w.__webglDepthbuffer[j],L,!1);else{const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Y)}}else{const j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ce(w.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(L,w,V){const j=i.get(L);w!==void 0&&ae(j.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&qe(L)}function D(L){const w=L.texture,V=i.get(L),j=i.get(w);L.addEventListener("dispose",C);const le=L.textures,Y=L.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,a.memory.textures++),Y){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Re=0;Re<w.mipmaps.length;Re++)V.__webglFramebuffer[ge][Re]=n.createFramebuffer()}else V.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)V.__webglFramebuffer[ge]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(we)for(let ge=0,Re=le.length;ge<Re;ge++){const Ce=i.get(le[ge]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ie(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<le.length;ge++){const Re=le[ge];V.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);const Ce=r.convert(Re.format,Re.colorSpace),de=r.convert(Re.type),xe=x(Re.internalFormat,Ce,de,Re.colorSpace,L.isXRRenderTarget===!0),De=ve(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,xe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),he(n.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)ae(V.__webglFramebuffer[ge][Re],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Re);else ae(V.__webglFramebuffer[ge],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ge=0,Re=le.length;ge<Re;ge++){const Ce=le[ge],de=i.get(Ce);let xe=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,de.__webglTexture),he(xe,Ce),ae(V.__webglFramebuffer,L,Ce,n.COLOR_ATTACHMENT0+ge,xe,0),m(Ce)&&h(xe)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),he(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)ae(V.__webglFramebuffer[Re],L,w,n.COLOR_ATTACHMENT0,ge,Re);else ae(V.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,ge,0);m(w)&&h(ge),t.unbindTexture()}L.depthBuffer&&qe(L)}function Q(L){const w=L.textures;for(let V=0,j=w.length;V<j;V++){const le=w[V];if(m(le)){const Y=y(L),we=i.get(le).__webglTexture;t.bindTexture(Y,we),h(Y),t.unbindTexture()}}}const J=[],oe=[];function ne(L){if(L.samples>0){if(ie(L)===!1){const w=L.textures,V=L.width,j=L.height;let le=n.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(L),ge=w.length>1;if(ge)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Re=L.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);const de=i.get(w[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,le,n.NEAREST),l===!0&&(J.length=0,oe.length=0,J.push(n.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.resolveDepthBuffer===!1&&(J.push(Y),oe.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);const de=i.get(w[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ve(L){return Math.min(s.maxSamples,L.samples)}function ie(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(L){const w=a.render.frame;d.get(L)!==w&&(d.set(L,w),L.update())}function Ve(L,w){const V=L.colorSpace,j=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Fs&&V!==mi&&(ht.getTransfer(V)===_t?(j!==Cn||le!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=U,this.rebindTextures=Fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ie}function Sx(n,e){function t(i,s=mi){let r;const a=ht.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.BYTE;if(i===_u)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===qc)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Nr)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===Mu)return n.RGB;if(i===Cn)return n.RGBA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Er)return n.DEPTH_STENCIL;if(i===bu)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Su)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===va||i===_a||i===xa||i===ya)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nc||i===ic||i===sc||i===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ac||i===oc||i===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ac||i===oc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lc||i===dc||i===uc||i===hc||i===fc||i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===yc||i===Mc||i===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===Sc||i===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ma)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===Ec||i===Tc||i===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class th extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new th(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Mi({vertexShader:wx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ax extends $s{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,p=null,g=null;const _=new Tx,m={},h=t.getContextAttributes();let y=null,x=null;const v=[],b=[],T=new ye;let C=null;const A=new hn;A.viewport=new xt;const S=new hn;S.viewport=new xt;const M=[A,S],E=new $m;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let se=v[k];return se===void 0&&(se=new wo,v[k]=se),se.getTargetRaySpace()},this.getControllerGrip=function(k){let se=v[k];return se===void 0&&(se=new wo,v[k]=se),se.getGripSpace()},this.getHand=function(k){let se=v[k];return se===void 0&&(se=new wo,v[k]=se),se.getHandSpace()};function z(k){const se=b.indexOf(k.inputSource);if(se===-1)return;const K=v[se];K!==void 0&&(K.update(k.inputSource,k.frame,c||a),K.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let k=0;k<v.length;k++){const se=b[k];se!==null&&(b[k]=null,v[k].disconnect(se))}I=null,F=null,_.reset();for(const k in m)delete m[k];e.setRenderTarget(y),p=null,f=null,u=null,s=null,x=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),h.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ae=null,ce=null;h.depth&&(ce=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=h.stencil?Er:wr,ae=h.stencil?Sr:qi);const Ee={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=u.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ji(f.textureWidth,f.textureHeight,{format:Cn,type:Vn,depthTexture:new Fu(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const K={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ji(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(k){for(let se=0;se<k.removed.length;se++){const K=k.removed[se],ae=b.indexOf(K);ae>=0&&(b[ae]=null,v[ae].disconnect(K))}for(let se=0;se<k.added.length;se++){const K=k.added[se];let ae=b.indexOf(K);if(ae===-1){for(let Ee=0;Ee<v.length;Ee++)if(Ee>=b.length){b.push(K),ae=Ee;break}else if(b[Ee]===null){b[Ee]=K,ae=Ee;break}if(ae===-1)break}const ce=v[ae];ce&&ce.connect(K)}}const Z=new P,U=new P;function $(k,se,K){Z.setFromMatrixPosition(se.matrixWorld),U.setFromMatrixPosition(K.matrixWorld);const ae=Z.distanceTo(U),ce=se.projectionMatrix.elements,Ee=K.projectionMatrix.elements,qe=ce[14]/(ce[10]-1),Fe=ce[14]/(ce[10]+1),D=(ce[9]+1)/ce[5],Q=(ce[9]-1)/ce[5],J=(ce[8]-1)/ce[0],oe=(Ee[8]+1)/Ee[0],ne=qe*J,ve=qe*oe,ie=ae/(-J+oe),fe=ie*-J;if(se.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(fe),k.translateZ(ie),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ce[10]===-1)k.projectionMatrix.copy(se.projectionMatrix),k.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ve=qe+ie,ke=Fe+ie,L=ne-fe,w=ve+(ae-fe),V=D*Fe/ke*Ve,j=Q*Fe/ke*Ve;k.projectionMatrix.makePerspective(L,w,V,j,Ve,ke),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ee(k,se){se===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(se.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let se=k.near,K=k.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(K=_.depthFar)),E.near=S.near=A.near=se,E.far=S.far=A.far=K,(I!==E.near||F!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,F=E.far),E.layers.mask=k.layers.mask|6,A.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;const ae=k.parent,ce=E.cameras;ee(E,ae);for(let Ee=0;Ee<ce.length;Ee++)ee(ce[Ee],ae);ce.length===2?$(E,A,S):E.projectionMatrix.copy(A.projectionMatrix),te(k,E,ae)};function te(k,se,K){K===null?k.matrix.copy(se.matrixWorld):(k.matrix.copy(K.matrixWorld),k.matrix.invert(),k.matrix.multiply(se.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(se.projectionMatrix),k.projectionMatrixInverse.copy(se.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Tr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)},this.getCameraTexture=function(k){return m[k]};let he=null;function Ue(k,se){if(d=se.getViewerPose(c||a),g=se,d!==null){const K=d.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ae=!1;K.length!==E.cameras.length&&(E.cameras.length=0,ae=!0);for(let Fe=0;Fe<K.length;Fe++){const D=K[Fe];let Q=null;if(p!==null)Q=p.getViewport(D);else{const oe=u.getViewSubImage(f,D);Q=oe.viewport,Fe===0&&(e.setRenderTargetTextures(x,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(x))}let J=M[Fe];J===void 0&&(J=new hn,J.layers.enable(Fe),J.viewport=new xt,M[Fe]=J),J.matrix.fromArray(D.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(D.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),Fe===0&&(E.matrix.copy(J.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ae===!0&&E.cameras.push(J)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Fe=u.getDepthInformation(K[0]);Fe&&Fe.isValid&&Fe.texture&&_.init(Fe,s.renderState)}if(ce&&ce.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Fe=0;Fe<K.length;Fe++){const D=K[Fe].camera;if(D){let Q=m[D];Q||(Q=new th,m[D]=Q);const J=u.getCameraImage(D);Q.sourceTexture=J}}}for(let K=0;K<v.length;K++){const ae=b[K],ce=v[K];ae!==null&&ce!==void 0&&ce.update(ae,se,c||a)}he&&he(k,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const W=new Zu;W.setAnimationLoop(Ue),this.setAnimationLoop=function(k){he=k},this.dispose=function(){}}}const Di=new At,Rx=new yt;function Cx(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Iu(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,x,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),u(m,h)):h.isMeshPhongMaterial?(r(m,h),d(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,v)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,y,x):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===nn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===nn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=e.get(h),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Di)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,y,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=x*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===nn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const y=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Px(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;i.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(g(y),v=d(y),s[y.id]=v,y.addEventListener("dispose",m));const b=x.program;i.updateUBOMapping(y,b);const T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function d(y){const x=u();y.__bindingPointIndex=x;const v=n.createBuffer(),b=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],v=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,C=v.length;T<C;T++){const A=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,M=A.length;S<M;S++){const E=A[S];if(p(E,T,S,b)===!0){const I=E.__offset,F=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let B=0;B<F.length;B++){const G=F[B],Z=_(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,I+z,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,v,b){const T=y.value,C=x+"_"+v;if(b[C]===void 0)return typeof T=="number"||typeof T=="boolean"?b[C]=T:b[C]=T.clone(),!0;{const A=b[C];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return b[C]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(y){const x=y.uniforms;let v=0;const b=16;for(let C=0,A=x.length;C<A;C++){const S=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,E=S.length;M<E;M++){const I=S[M],F=Array.isArray(I.value)?I.value:[I.value];for(let z=0,B=F.length;z<B;z++){const G=F[z],Z=_(G),U=v%b,$=U%Z.boundary,ee=U+$;v+=$,ee!==0&&b-ee<Z.storage&&(v+=b-ee),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=Z.storage}}}const T=v%b;return T>0&&(v+=b-T),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function h(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Lx{constructor(e={}){const{canvas:t=Pp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=un;let T=0,C=0,A=null,S=-1,M=null;const E=new xt,I=new xt;let F=null;const z=new Qe(0);let B=0,G=t.width,Z=t.height,U=1,$=null,ee=null;const te=new xt(0,0,G,Z),he=new xt(0,0,G,Z);let Ue=!1;const W=new il;let k=!1,se=!1;const K=new yt,ae=new P,ce=new xt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Fe(){return A===null?U:1}let D=i;function Q(R,O){return t.getContext(R,O)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xc}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const O="webgl2";if(D=Q(O,R),D===null)throw Q(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let J,oe,ne,ve,ie,fe,Ve,ke,L,w,V,j,le,Y,we,ge,Re,Ce,de,xe,De,Pe,Me,Xe;function N(){J=new Hv(D),J.init(),Pe=new Sx(D,J),oe=new Uv(D,J,e,Pe),ne=new Mx(D,J),oe.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),ve=new $v(D),ie=new cx,fe=new bx(D,J,ne,ie,oe,Pe,ve),Ve=new Fv(v),ke=new kv(v),L=new Zm(D),Me=new Iv(D,L),w=new Vv(D,L,ve,Me),V=new Xv(D,w,L,ve),de=new Wv(D,oe,fe),ge=new Nv(ie),j=new ox(v,Ve,ke,J,oe,Me,ge),le=new Cx(v,ie),Y=new dx,we=new gx(J),Ce=new Lv(v,Ve,ke,ne,V,p,l),Re=new xx(v,V,oe),Xe=new Px(D,ve,oe,ne),xe=new Dv(D,J,ve),De=new Gv(D,J,ve),ve.programs=j.programs,v.capabilities=oe,v.extensions=J,v.properties=ie,v.renderLists=Y,v.shadowMap=Re,v.state=ne,v.info=ve}N();const pe=new Ax(v,D);this.xr=pe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=J.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=J.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(G,Z,!1))},this.getSize=function(R){return R.set(G,Z)},this.setSize=function(R,O,X=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,Z=O,t.width=Math.floor(R*U),t.height=Math.floor(O*U),X===!0&&(t.style.width=R+"px",t.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(G*U,Z*U).floor()},this.setDrawingBufferSize=function(R,O,X){G=R,Z=O,U=X,t.width=Math.floor(R*X),t.height=Math.floor(O*X),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(te)},this.setViewport=function(R,O,X,q){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,O,X,q),ne.viewport(E.copy(te).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(he)},this.setScissor=function(R,O,X,q){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,O,X,q),ne.scissor(I.copy(he).multiplyScalar(U).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(R){ne.setScissorTest(Ue=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,X=!0){let q=0;if(R){let H=!1;if(A!==null){const me=A.texture.format;H=me===Kc||me===Jc||me===Zc}if(H){const me=A.texture.type,Se=me===Vn||me===qi||me===br||me===Sr||me===jc||me===Yc,Ie=Ce.getClearColor(),Ae=Ce.getClearAlpha(),Be=Ie.r,He=Ie.g,Ne=Ie.b;Se?(g[0]=Be,g[1]=He,g[2]=Ne,g[3]=Ae,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Be,_[1]=He,_[2]=Ne,_[3]=Ae,D.clearBufferiv(D.COLOR,0,_))}else q|=D.COLOR_BUFFER_BIT}O&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce.dispose(),Y.dispose(),we.dispose(),ie.dispose(),Ve.dispose(),ke.dispose(),V.dispose(),Me.dispose(),Xe.dispose(),j.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",an),pe.removeEventListener("sessionend",Ys),Nn.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=ve.autoReset,O=Re.enabled,X=Re.autoUpdate,q=Re.needsUpdate,H=Re.type;N(),ve.autoReset=R,Re.enabled=O,Re.autoUpdate=X,Re.needsUpdate=q,Re.type=H}function ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){const O=R.target;O.removeEventListener("dispose",re),Le(O)}function Le(R){We(R),ie.remove(R)}function We(R){const O=ie.get(R).programs;O!==void 0&&(O.forEach(function(X){j.releaseProgram(X)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,X,q,H,me){O===null&&(O=Ee);const Se=H.isMesh&&H.matrixWorld.determinant()<0,Ie=_f(R,O,X,q,H);ne.setMaterial(q,Se);let Ae=X.index,Be=1;if(q.wireframe===!0){if(Ae=w.getWireframeAttribute(X),Ae===void 0)return;Be=2}const He=X.drawRange,Ne=X.attributes.position;let tt=He.start*Be,gt=(He.start+He.count)*Be;me!==null&&(tt=Math.max(tt,me.start*Be),gt=Math.min(gt,(me.start+me.count)*Be)),Ae!==null?(tt=Math.max(tt,0),gt=Math.min(gt,Ae.count)):Ne!=null&&(tt=Math.max(tt,0),gt=Math.min(gt,Ne.count));const Lt=gt-tt;if(Lt<0||Lt===1/0)return;Me.setup(H,q,Ie,X,Ae);let bt,Mt=xe;if(Ae!==null&&(bt=L.get(Ae),Mt=De,Mt.setIndex(bt)),H.isMesh)q.wireframe===!0?(ne.setLineWidth(q.wireframeLinewidth*Fe()),Mt.setMode(D.LINES)):Mt.setMode(D.TRIANGLES);else if(H.isLine){let Oe=q.linewidth;Oe===void 0&&(Oe=1),ne.setLineWidth(Oe*Fe()),H.isLineSegments?Mt.setMode(D.LINES):H.isLineLoop?Mt.setMode(D.LINE_LOOP):Mt.setMode(D.LINE_STRIP)}else H.isPoints?Mt.setMode(D.POINTS):H.isSprite&&Mt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Oe=H._multiDrawStarts,Rt=H._multiDrawCounts,lt=H._multiDrawCount,on=Ae?L.get(Ae).bytesPerElement:1,ts=ie.get(q).currentProgram.getUniforms();for(let cn=0;cn<lt;cn++)ts.setValue(D,"_gl_DrawID",cn),Mt.render(Oe[cn]/on,Rt[cn])}else if(H.isInstancedMesh)Mt.renderInstances(tt,Lt,H.count);else if(X.isInstancedBufferGeometry){const Oe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,Oe);Mt.renderInstances(tt,Lt,Rt)}else Mt.render(tt,Lt)};function mt(R,O,X){R.transparent===!0&&R.side===An&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,Ti(R,O,X),R.side=yi,R.needsUpdate=!0,Ti(R,O,X),R.side=An):Ti(R,O,X)}this.compile=function(R,O,X=null){X===null&&(X=R),h=we.get(X),h.init(O),x.push(h),X.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),R!==X&&R.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),h.setupLights();const q=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const Ie=me[Se];mt(Ie,X,H),q.add(Ie)}else mt(me,X,H),q.add(me)}),h=x.pop(),q},this.compileAsync=function(R,O,X=null){const q=this.compile(R,O,X);return new Promise(H=>{function me(){if(q.forEach(function(Se){ie.get(Se).currentProgram.isReady()&&q.delete(Se)}),q.size===0){H(R);return}setTimeout(me,10)}J.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ct=null;function bn(R){ct&&ct(R)}function an(){Nn.stop()}function Ys(){Nn.start()}const Nn=new Zu;Nn.setAnimationLoop(bn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(R){ct=R,pe.setAnimationLoop(R),R===null?Nn.stop():Nn.start()},pe.addEventListener("sessionstart",an),pe.addEventListener("sessionend",Ys),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(O),O=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,O,A),h=we.get(R,x.length),h.init(O),x.push(h),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(K,Bn,O.reversedDepth),se=this.localClippingEnabled,k=ge.init(this.clippingPlanes,se),m=Y.get(R,y.length),m.init(),y.push(m),pe.enabled===!0&&pe.isPresenting===!0){const me=v.xr.getDepthSensingMesh();me!==null&&Zs(me,O,-1/0,v.sortObjects)}Zs(R,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,ee),qe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,qe&&Ce.addToRenderList(m,R),this.info.render.frame++,k===!0&&ge.beginShadows();const X=h.state.shadowsArray;Re.render(X,R,O),k===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(h.setupLights(),O.isArrayCamera){const me=O.cameras;if(H.length>0)for(let Se=0,Ie=me.length;Se<Ie;Se++){const Ae=me[Se];ft(q,H,R,Ae)}qe&&Ce.render(R);for(let Se=0,Ie=me.length;Se<Ie;Se++){const Ae=me[Se];et(m,R,Ae,Ae.viewport)}}else H.length>0&&ft(q,H,R,O),qe&&Ce.render(R),et(m,R,O);A!==null&&C===0&&(fe.updateMultisampleRenderTarget(A),fe.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,O),Me.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(h=x[x.length-1],k===!0&&ge.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Zs(R,O,X,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){q&&ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);const Se=V.update(R),Ie=R.material;Ie.visible&&m.push(R,Se,Ie,X,ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){const Se=V.update(R),Ie=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ce.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ce.copy(Se.boundingSphere.center)),ce.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(Ie)){const Ae=Se.groups;for(let Be=0,He=Ae.length;Be<He;Be++){const Ne=Ae[Be],tt=Ie[Ne.materialIndex];tt&&tt.visible&&m.push(R,Se,tt,X,ce.z,Ne)}}else Ie.visible&&m.push(R,Se,Ie,X,ce.z,null)}}const me=R.children;for(let Se=0,Ie=me.length;Se<Ie;Se++)Zs(me[Se],O,X,q)}function et(R,O,X,q){const H=R.opaque,me=R.transmissive,Se=R.transparent;h.setupLightsView(X),k===!0&&ge.setGlobalState(v.clippingPlanes,X),q&&ne.viewport(E.copy(q)),H.length>0&&pn(H,O,X),me.length>0&&pn(me,O,X),Se.length>0&&pn(Se,O,X),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function ft(R,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new ji(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Nr:Vn,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const me=h.state.transmissionRenderTarget[q.id],Se=q.viewport||E;me.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);const Ie=v.getRenderTarget(),Ae=v.getActiveCubeFace(),Be=v.getActiveMipmapLevel();v.setRenderTarget(me),v.getClearColor(z),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),qe&&Ce.render(X);const He=v.toneMapping;v.toneMapping=_i;const Ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),k===!0&&ge.setGlobalState(v.clippingPlanes,q),pn(R,X,q),fe.updateMultisampleRenderTarget(me),fe.updateRenderTargetMipmap(me),J.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let gt=0,Lt=O.length;gt<Lt;gt++){const bt=O[gt],Mt=bt.object,Oe=bt.geometry,Rt=bt.material,lt=bt.group;if(Rt.side===An&&Mt.layers.test(q.layers)){const on=Rt.side;Rt.side=nn,Rt.needsUpdate=!0,es(Mt,X,q,Oe,Rt,lt),Rt.side=on,Rt.needsUpdate=!0,tt=!0}}tt===!0&&(fe.updateMultisampleRenderTarget(me),fe.updateRenderTargetMipmap(me))}v.setRenderTarget(Ie,Ae,Be),v.setClearColor(z,B),Ne!==void 0&&(q.viewport=Ne),v.toneMapping=He}function pn(R,O,X){const q=O.isScene===!0?O.overrideMaterial:null;for(let H=0,me=R.length;H<me;H++){const Se=R[H],Ie=Se.object,Ae=Se.geometry,Be=Se.group;let He=Se.material;He.allowOverride===!0&&q!==null&&(He=q),Ie.layers.test(X.layers)&&es(Ie,O,X,Ae,He,Be)}}function es(R,O,X,q,H,me){R.onBeforeRender(v,O,X,q,H,me),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,O,X,q,R,me),H.transparent===!0&&H.side===An&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,v.renderBufferDirect(X,O,q,H,R,me),H.side=yi,H.needsUpdate=!0,v.renderBufferDirect(X,O,q,H,R,me),H.side=An):v.renderBufferDirect(X,O,q,H,R,me),R.onAfterRender(v,O,X,q,H,me)}function Ti(R,O,X){O.isScene!==!0&&(O=Ee);const q=ie.get(R),H=h.state.lights,me=h.state.shadowsArray,Se=H.state.version,Ie=j.getParameters(R,H.state,me,O,X),Ae=j.getProgramCacheKey(Ie);let Be=q.programs;q.environment=R.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(R.isMeshStandardMaterial?ke:Ve).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",re),Be=new Map,q.programs=Be);let He=Be.get(Ae);if(He!==void 0){if(q.currentProgram===He&&q.lightsStateVersion===Se)return Ul(R,Ie),He}else Ie.uniforms=j.getUniforms(R),R.onBeforeCompile(Ie,v),He=j.acquireProgram(Ie,Ae),Be.set(Ae,He),q.uniforms=Ie.uniforms;const Ne=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=ge.uniform),Ul(R,Ie),q.needsLights=yf(R),q.lightsStateVersion=Se,q.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.lightProbe.value=H.state.probe,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.directionalShadowMap.value=H.state.directionalShadowMap,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotShadowMap.value=H.state.spotShadowMap,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMap.value=H.state.pointShadowMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=He,q.uniformsList=null,He}function Dl(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=ba.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Ul(R,O){const X=ie.get(R);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function _f(R,O,X,q,H){O.isScene!==!0&&(O=Ee),fe.resetTextureUnits();const me=O.fog,Se=q.isMeshStandardMaterial?O.environment:null,Ie=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fs,Ae=(q.isMeshStandardMaterial?ke:Ve).get(q.envMap||Se),Be=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,He=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,gt=!!X.morphAttributes.color;let Lt=_i;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Lt=v.toneMapping);const bt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Mt=bt!==void 0?bt.length:0,Oe=ie.get(q),Rt=h.state.lights;if(k===!0&&(se===!0||R!==M)){const Jt=R===M&&q.id===S;ge.setState(q,R,Jt)}let lt=!1;q.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Rt.state.version||Oe.outputColorSpace!==Ie||H.isBatchedMesh&&Oe.batching===!1||!H.isBatchedMesh&&Oe.batching===!0||H.isBatchedMesh&&Oe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Oe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Oe.instancing===!1||!H.isInstancedMesh&&Oe.instancing===!0||H.isSkinnedMesh&&Oe.skinning===!1||!H.isSkinnedMesh&&Oe.skinning===!0||H.isInstancedMesh&&Oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Oe.instancingMorph===!1&&H.morphTexture!==null||Oe.envMap!==Ae||q.fog===!0&&Oe.fog!==me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ge.numPlanes||Oe.numIntersection!==ge.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==He||Oe.morphTargets!==Ne||Oe.morphNormals!==tt||Oe.morphColors!==gt||Oe.toneMapping!==Lt||Oe.morphTargetsCount!==Mt)&&(lt=!0):(lt=!0,Oe.__version=q.version);let on=Oe.currentProgram;lt===!0&&(on=Ti(q,O,H));let ts=!1,cn=!1,Js=!1;const Ct=on.getUniforms(),mn=Oe.uniforms;if(ne.useProgram(on.program)&&(ts=!0,cn=!0,Js=!0),q.id!==S&&(S=q.id,cn=!0),ts||M!==R){ne.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ct.setValue(D,"projectionMatrix",R.projectionMatrix),Ct.setValue(D,"viewMatrix",R.matrixWorldInverse);const tn=Ct.map.cameraPosition;tn!==void 0&&tn.setValue(D,ae.setFromMatrixPosition(R.matrixWorld)),oe.logarithmicDepthBuffer&&Ct.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ct.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,cn=!0,Js=!0)}if(H.isSkinnedMesh){Ct.setOptional(D,H,"bindMatrix"),Ct.setOptional(D,H,"bindMatrixInverse");const Jt=H.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Ct.setValue(D,"boneTexture",Jt.boneTexture,fe))}H.isBatchedMesh&&(Ct.setOptional(D,H,"batchingTexture"),Ct.setValue(D,"batchingTexture",H._matricesTexture,fe),Ct.setOptional(D,H,"batchingIdTexture"),Ct.setValue(D,"batchingIdTexture",H._indirectTexture,fe),Ct.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ct.setValue(D,"batchingColorTexture",H._colorsTexture,fe));const gn=X.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&de.update(H,X,on),(cn||Oe.receiveShadow!==H.receiveShadow)&&(Oe.receiveShadow=H.receiveShadow,Ct.setValue(D,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(mn.envMap.value=Ae,mn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(mn.envMapIntensity.value=O.environmentIntensity),cn&&(Ct.setValue(D,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&xf(mn,Js),me&&q.fog===!0&&le.refreshFogUniforms(mn,me),le.refreshMaterialUniforms(mn,q,U,Z,h.state.transmissionRenderTarget[R.id]),ba.upload(D,Dl(Oe),mn,fe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ba.upload(D,Dl(Oe),mn,fe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ct.setValue(D,"center",H.center),Ct.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ct.setValue(D,"normalMatrix",H.normalMatrix),Ct.setValue(D,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Jt=q.uniformsGroups;for(let tn=0,Qa=Jt.length;tn<Qa;tn++){const Ai=Jt[tn];Xe.update(Ai,on),Xe.bind(Ai,on)}}return on}function xf(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function yf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,O,X){const q=ie.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ie.get(R.texture).__webglTexture=O,ie.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){const X=ie.get(R);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};const Mf=D.createFramebuffer();this.setRenderTarget=function(R,O=0,X=0){A=R,T=O,C=X;let q=!0,H=null,me=!1,Se=!1;if(R){const Ae=ie.get(R);if(Ae.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)fe.setupRenderTarget(R);else if(Ae.__hasExternalTextures)fe.rebindTextures(R,ie.get(R.texture).__webglTexture,ie.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ne=R.depthTexture;if(Ae.__boundDepthTexture!==Ne){if(Ne!==null&&ie.has(Ne)&&(R.width!==Ne.image.width||R.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Se=!0);const He=ie.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[O])?H=He[O][X]:H=He[O],me=!0):R.samples>0&&fe.useMultisampledRTT(R)===!1?H=ie.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[X]:H=He,E.copy(R.viewport),I.copy(R.scissor),F=R.scissorTest}else E.copy(te).multiplyScalar(U).floor(),I.copy(he).multiplyScalar(U).floor(),F=Ue;if(X!==0&&(H=Mf),ne.bindFramebuffer(D.FRAMEBUFFER,H)&&q&&ne.drawBuffers(R,H),ne.viewport(E),ne.scissor(I),ne.setScissorTest(F),me){const Ae=ie.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,X)}else if(Se){const Ae=O;for(let Be=0;Be<R.textures.length;Be++){const He=ie.get(R.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,He.__webglTexture,X,Ae)}}else if(R!==null&&X!==0){const Ae=ie.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(R,O,X,q,H,me,Se,Ie=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){ne.bindFramebuffer(D.FRAMEBUFFER,Ae);try{const Be=R.textures[Ie],He=Be.format,Ne=Be.type;if(!oe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&X>=0&&X<=R.height-H&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(O,X,q,H,Pe.convert(He),Pe.convert(Ne),me))}finally{const Be=A!==null?ie.get(A).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,O,X,q,H,me,Se,Ie=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(O>=0&&O<=R.width-q&&X>=0&&X<=R.height-H){ne.bindFramebuffer(D.FRAMEBUFFER,Ae);const Be=R.textures[Ie],He=Be.format,Ne=Be.type;if(!oe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(O,X,q,H,Pe.convert(He),Pe.convert(Ne),0);const gt=A!==null?ie.get(A).__webglFramebuffer:null;ne.bindFramebuffer(D.FRAMEBUFFER,gt);const Lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lp(D,Lt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.deleteBuffer(tt),D.deleteSync(Lt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,X=0){const q=Math.pow(2,-X),H=Math.floor(R.image.width*q),me=Math.floor(R.image.height*q),Se=O!==null?O.x:0,Ie=O!==null?O.y:0;fe.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Se,Ie,H,me),ne.unbindTexture()};const bf=D.createFramebuffer(),Sf=D.createFramebuffer();this.copyTextureToTexture=function(R,O,X=null,q=null,H=0,me=null){me===null&&(H!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let Se,Ie,Ae,Be,He,Ne,tt,gt,Lt;const bt=R.isCompressedTexture?R.mipmaps[me]:R.image;if(X!==null)Se=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,He=X.min.y,Ne=X.isBox3?X.min.z:0;else{const gn=Math.pow(2,-H);Se=Math.floor(bt.width*gn),Ie=Math.floor(bt.height*gn),R.isDataArrayTexture?Ae=bt.depth:R.isData3DTexture?Ae=Math.floor(bt.depth*gn):Ae=1,Be=0,He=0,Ne=0}q!==null?(tt=q.x,gt=q.y,Lt=q.z):(tt=0,gt=0,Lt=0);const Mt=Pe.convert(O.format),Oe=Pe.convert(O.type);let Rt;O.isData3DTexture?(fe.setTexture3D(O,0),Rt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(fe.setTexture2DArray(O,0),Rt=D.TEXTURE_2D_ARRAY):(fe.setTexture2D(O,0),Rt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const lt=D.getParameter(D.UNPACK_ROW_LENGTH),on=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ts=D.getParameter(D.UNPACK_SKIP_PIXELS),cn=D.getParameter(D.UNPACK_SKIP_ROWS),Js=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);const Ct=R.isDataArrayTexture||R.isData3DTexture,mn=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){const gn=ie.get(R),Jt=ie.get(O),tn=ie.get(gn.__renderTarget),Qa=ie.get(Jt.__renderTarget);ne.bindFramebuffer(D.READ_FRAMEBUFFER,tn.__webglFramebuffer),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let Ai=0;Ai<Ae;Ai++)Ct&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(R).__webglTexture,H,Ne+Ai),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(O).__webglTexture,me,Lt+Ai)),D.blitFramebuffer(Be,He,Se,Ie,tt,gt,Se,Ie,D.DEPTH_BUFFER_BIT,D.NEAREST);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||ie.has(R)){const gn=ie.get(R),Jt=ie.get(O);ne.bindFramebuffer(D.READ_FRAMEBUFFER,bf),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sf);for(let tn=0;tn<Ae;tn++)Ct?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,H,Ne+tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,H),mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,me,Lt+tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,me),H!==0?D.blitFramebuffer(Be,He,Se,Ie,tt,gt,Se,Ie,D.COLOR_BUFFER_BIT,D.NEAREST):mn?D.copyTexSubImage3D(Rt,me,tt,gt,Lt+tn,Be,He,Se,Ie):D.copyTexSubImage2D(Rt,me,tt,gt,Be,He,Se,Ie);ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Rt,me,tt,gt,Lt,Se,Ie,Ae,Mt,Oe,bt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Rt,me,tt,gt,Lt,Se,Ie,Ae,Mt,bt.data):D.texSubImage3D(Rt,me,tt,gt,Lt,Se,Ie,Ae,Mt,Oe,bt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,tt,gt,Se,Ie,Mt,Oe,bt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,tt,gt,bt.width,bt.height,Mt,bt.data):D.texSubImage2D(D.TEXTURE_2D,me,tt,gt,Se,Ie,Mt,Oe,bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,on),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ts),D.pixelStorei(D.UNPACK_SKIP_ROWS,cn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Js),me===0&&O.generateMipmaps&&D.generateMipmap(Rt),ne.unbindTexture()},this.copyTextureToTexture3D=function(R,O,X=null,q=null,H=0){return Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,O,X,q,H)},this.initRenderTarget=function(R){ie.get(R).__webglFramebuffer===void 0&&fe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?fe.setTextureCube(R,0):R.isData3DTexture?fe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?fe.setTexture2DArray(R,0):fe.setTexture2D(R,0),ne.unbindTexture()},this.resetState=function(){T=0,C=0,A=null,ne.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const pi=(n,e,t,i,s,r)=>({name:n,action:e,next:t,opportunities:1,directDamagePercent:i,movement:s,color:r}),Ix={shieldCharger:{initial:"guard",guardBreak:{pressure:18,hits:3},phases:{guard:pi("방어","guard","windup",60,1.5,7714798),windup:pi("돌진 준비","charge","recovery",140,5,16753487),recovery:pi("회복","recover","guard",130,0,8119486)}},frenzied:{initial:"windup",phases:{windup:pi("광란 준비","frenzy","recovery",150,3.5,16744543),recovery:pi("회복","recover","windup",125,0,8119486)}},disruptor:{initial:"prepare",phases:{prepare:pi("교란 준비","prepareDisruption","disruption",100,1.7,13870591),disruption:pi("교란 직전","disrupt","recovery",120,0,16753487),recovery:pi("회복","recover","prepare",120,0,8119486)}}},nh={p220:{id:"p220",name:"P220",role:"기본 탄약으로도 안정적인 범용 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:6,firepowerAdjustment:0,ratings:{magazine:"●●○",firepower:"●●●",difficulty:"●"}},m1911:{id:"m1911",name:"M1911 9mm",role:"4발 탄창과 같은 계열의 연속 사격",trait:"familyChain",traitLabel:"같은 계열 연속 탄 · 주효과 +1",traitDetail:"직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:-1,ratings:{magazine:"●●●",firepower:"●●",difficulty:"●●"}},desertEagle:{id:"desertEagle",name:"데저트 이글",role:"고화력 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:1,ratings:{magazine:"●●○",firepower:"●●●●",difficulty:"●●●"}},m500:{id:"m500",name:"S&W M500",role:"4발 고정 · 강한 한 발과 실린더 도박",trait:"cylinder",traitLabel:"실린더 회전 · 첫 탄 주효과 +50%",traitDetail:"장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.",baseMagazineCapacity:4,maximumMagazineCapacity:4,firepowerAdjustment:2,ratings:{magazine:"●●",firepower:"●●●●●",difficulty:"●●●●"}}},Xd=Object.keys(nh),qd=["common","advanced","rare","epic"],fl={common:"일반",advanced:"고급",rare:"희귀",epic:"영웅"},Dx={common:65,advanced:35,rare:5,epic:0},oi=["barrel","muzzle","magazine","optic","rail","grip"],Bs={barrel:"총열",muzzle:"총구",magazine:"탄창",optic:"조준 장치",rail:"전술 레일",grip:"손잡이"};function Je(n,e,t,i,s,r,...a){return{id:n,englishName:e,name:t,slot:i,rarity:s,summary:r,modifiers:a,compatibleWeapons:i==="magazine"?Xd.filter(o=>o!=="m500"):Xd}}const bi={extendedBarrel:Je("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","첫 직접 타격의 기본 피해 +2",{kind:"baseDamage",condition:"first",value:2}),matchBarrel:Je("matchBarrel","Match Barrel","정밀 총열","barrel","advanced","모든 직접 타격의 기본 피해 +1",{kind:"baseDamage",condition:"every",value:1}),heavyBarrel:Je("heavyBarrel","Heavy Barrel","중량 총열","barrel","advanced","기본 피해가 가장 높은 직접 타격의 기본 피해 +25% (소수점 올림)",{kind:"highestBaseDamagePercent",value:25}),compensator:Je("compensator","Compensator","보정기","muzzle","common","턴 종료 시 열 손실 7 감소",{kind:"cooling",value:-7}),muzzleBrake:Je("muzzleBrake","Muzzle Brake","제동기","muzzle","advanced","매 턴 두 번째와 네 번째 발사 시 열 +5",{kind:"heatOnShot",positions:[2,4],value:5}),linearCompensator:Je("linearCompensator","Linear Compensator","선형 보정기","muzzle","advanced","전투 첫 발사 직전 열 +18",{kind:"openingHeat",value:18}),extendedMagazine:Je("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","탄창 용량 +1 · 모든 탄약의 첫 직접 타격 기본 피해 -1",{kind:"capacity",value:1},{kind:"baseDamage",condition:"first",value:-1}),extraPowerSpringMagazine:Je("extraPowerSpringMagazine","Extra-Power Spring Magazine","강화 스프링 탄창","magazine","advanced","두 발 이상 장전하고 양 끝 탄종이 같으면 마지막 탄의 첫 타격 +11",{kind:"baseDamage",condition:"matchingEnds",value:11}),lightweightMagazine:Je("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","탄창 용량 -1 · 양 끝 탄의 첫 타격 +10 · 전투 시작 열 +10",{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:10},{kind:"openingHeat",value:10}),enhancedExtendedMagazine:Je("enhancedExtendedMagazine","Enhanced Extended Magazine","개량형 확장 탄창","magazine","rare","탄창 용량 +1",{kind:"capacity",value:1}),reflexSight:Je("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","매 턴 각 적에게 가하는 첫 직접 타격 +4",{kind:"baseDamage",condition:"firstAgainst",value:4}),pistolScope:Je("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3",{kind:"baseDamage",condition:"repeatedTarget",threshold:3,value:3}),microRedDot:Je("microRedDot","Micro Red Dot","마이크로 레드닷","optic","common","남은 체력 50% 이하 표적에 첫 타격 +3",{kind:"baseDamage",condition:"lowHealth",threshold:50,value:3}),adjustableIronSight:Je("adjustableIronSight","Adjustable Iron Sight","조절식 가늠자","optic","common","남은 체력 80% 이상 표적에 첫 타격 +4",{kind:"baseDamage",condition:"highHealth",threshold:80,value:4}),laserSight:Je("laserSight","Laser Sight","레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalLight:Je("tacticalLight","Tactical Light","전술 조명","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Je("laserLightModule","Laser-Light Module","레이저·조명 모듈","rail","advanced","취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Je("infraredAimingModule","Infrared Aiming Module","적외선 조준 모듈","rail","advanced","기폭 후 폭발치 소모율 −20%p",{kind:"explosionConsumptionPercent",value:-20}),texturedGrip:Je("texturedGrip","Textured Grip","텍스처 그립","grip","common","직전과 같은 탄종이면 첫 타격 +3",{kind:"baseDamage",condition:"consecutive",value:3}),ergonomicGrip:Je("ergonomicGrip","Ergonomic Grip","인체공학 그립","grip","advanced","후속·중계탄 계승률 +15%p · 복제탄 첫 타격 +3",{kind:"inheritancePercent",value:15},{kind:"baseDamage",condition:"copy",value:3}),rubberGrip:Je("rubberGrip","Rubber Grip","고무 그립","grip","common","앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4",{kind:"baseDamage",condition:"alternating",value:4}),slimGrip:Je("slimGrip","Slim Grip","슬림 그립","grip","common","상처·취약·폭발치 부여 또는 지원 발동 직후 첫 타격 +4",{kind:"baseDamage",condition:"afterStatus",value:4})},Ji={lightweightBarrel:Je("lightweightBarrel","Lightweight Barrel","경량 총열","barrel","common","단일 타격 피해 +1",{kind:"baseDamage",condition:"single",value:1}),extendedBarrel:Je("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","단일 타격 피해 +3",{kind:"baseDamage",condition:"single",value:3}),matchBarrel:bi.matchBarrel,heavyBarrel:Je("heavyBarrel","Heavy Barrel","중량 총열","barrel","rare","기본 피해가 가장 높은 직접 타격의 기본 피해 +50% (올림)",{kind:"highestBaseDamagePercent",value:50}),compensator:Je("compensator","Heat-Retaining Compensator","보열 보정기","muzzle","common","턴 종료 시 열 손실 5 감소",{kind:"cooling",value:-5}),muzzleBrake:Je("muzzleBrake","Sustained-Fire Heater","연속 가열기","muzzle","advanced","매 턴 세 번째 공격탄부터 실제 사격 후 열 +5",{kind:"heatOnAttack",from:3,value:5}),linearCompensator:Je("linearCompensator","Preheating Compensator","예열 보정기","muzzle","advanced","교전 첫 발사 직전 열 +18",{kind:"openingHeat",value:18}),tacticalMagazine:Je("tacticalMagazine","Tactical Magazine","전술 탄창","magazine","common","열·상처 감소율 47.5% · 접근·돌진·도약 거리 −5%",{kind:"coolingRateBps",value:-250},{kind:"woundLossRateBps",value:-250},{kind:"movementPercent",value:-5}),extendedMagazine:Je("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","용량 +1 · 열·상처 감소율 60% · 접근·돌진·도약 거리 +10%",{kind:"capacity",value:1},{kind:"coolingRateBps",value:1e3},{kind:"woundLossRateBps",value:1e3},{kind:"movementPercent",value:10}),lightweightMagazine:Je("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","용량 −1 · 열·상처 감소율 40% · 접근·돌진·도약 거리 −10% · 취약 +1턴",{kind:"capacity",value:-1},{kind:"coolingRateBps",value:-1e3},{kind:"woundLossRateBps",value:-1e3},{kind:"movementPercent",value:-10},{kind:"vulnerabilityTurns",value:1}),enhancedExtendedMagazine:Je("enhancedExtendedMagazine","Enhanced Extended Magazine","개량형 확장 탄창","magazine","rare","용량 +1 · 열·상처 감소율 55%",{kind:"capacity",value:1},{kind:"coolingRateBps",value:500},{kind:"woundLossRateBps",value:500}),reflexSight:Je("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","교전 중 감염체별 최초 직접 타격 피해 +4",{kind:"baseDamage",condition:"firstInEncounter",value:4}),openingSight:Je("openingSight","Opening Sight","선제 조준기","optic","common","이번 턴 공격 행동을 할 표적에 타격마다 피해 +1",{kind:"baseDamage",condition:"threatening",value:1}),microRedDot:Je("microRedDot","Red Dot","레드닷","optic","advanced","남은 체력이 50% 이하인 표적에 타격마다 피해 +1",{kind:"baseDamage",condition:"lowHealthEachHit",threshold:50,value:1}),pistolScope:Je("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 최초 직접 타격 피해 +3",{kind:"baseDamage",condition:"firstInTurn",value:3}),laserSight:bi.laserSight,tacticalLight:Je("tacticalLight","Transfer Amplification Module","전이 증폭 모듈","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Je("laserLightModule","Weakness Conduction Module","약점 전도 모듈","rail","advanced","취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Je("infraredAimingModule","Detonation Control Module","기폭 제어 모듈","rail","advanced","기폭 후 폭발치 소모율 −20%p",{kind:"explosionConsumptionPercent",value:-20}),texturedGrip:Je("texturedGrip","Consecutive-Fire Grip","연사 그립","grip","common","직전에 실제 발사한 탄과 탄종이 같으면 첫 타격 피해 +1",{kind:"baseDamage",condition:"consecutive",value:1})};function Ux(n){if(!Object.hasOwn(bi,n))throw new RangeError("이전 장비 ID를 확인하세요.");return bi[n]}const ja=Object.keys(Ji),ih=Object.keys(bi),en={...bi,...Ji},_r=n=>typeof n=="string"&&Object.hasOwn(Ji,n);function kn(n,e="current"){return e==="current"?_r(n)?Ji[n]:void 0:Object.hasOwn(bi,n)?bi[n]:void 0}const Ei=(n,e,t,i="current")=>{const s=kn(n,i);return!!s&&s.compatibleWeapons.includes(e)&&(!t||s.slot===t)},sh=()=>({disabledSlots:{}}),pl=(n,e=sh(),t="p220",i="current")=>oi.flatMap(s=>{const r=n[s];return r&&Ei(r,t,s,i)&&!e.disabledSlots[s]?[r]:[]}),ii=(n,e=sh(),t="p220",i="current")=>{const s=nh[t],a=pl(n,e,t,i).flatMap(o=>kn(o,i).modifiers).reduce((o,l)=>l.kind==="capacity"?o+l.value:o,s.baseMagazineCapacity);return Math.max(1,Math.min(s.maximumMagazineCapacity,a))},Nx=n=>n.behavior?Ix[n.behavior.archetype].phases[n.behavior.phase]:void 0,Fx={ball:"Ball Round",hollowPoint:"Hollow Point",lowRecoil:"Low-Recoil Round",plusP:"+P Round",relay:"Relay Round",frangible:"Frangible Round",suppression:"Suppression Round",execution:"Execution Round",kickback:"Kickback Round",laceration:"Laceration Round",retreat:"Retreat Round",advance:"Advance Round",mimic:"Mimic Round",explosive:"Explosive Round",highExplosive:"High-Explosive Round",stickyCharge:"Sticky Charge Round",incendiary:"Incendiary Round",highHeat:"High-Heat Round",lowHeat:"Low-Heat Round",accelerant:"Accelerant Round",ignition:"Ignition Round",kindling:"Kindling Round",wounding:"Wounding Round",serrated:"Serrated Round",retreatCutter:"Retreat Cutter",rupture:"Rupture Round",deepCut:"Deep-Cut Round",reopening:"Reopening Round",scar:"Scar Round",flatNose:"Flat Nose",heavy:"Heavy Round",reducedImpact:"Reduced-Impact Round",hammer:"Hammer Round",impactRelay:"Impact Relay Round",resonance:"Resonance Round",alternator:"Alternator Round",bridge:"Bridge Round",afterimage:"Afterimage Round",opening:"Opening Round",finisher:"Finisher Round",core:"Core Round",crosslink:"Crosslink Round",mosaic:"Mosaic Round",focus:"Focus Round",lightLoad:"Light-Load Round",mirror:"Mirror Round"},jd={ball:{family:"HEALTH",primaryPayload:"firepower"},hollowPoint:{family:"HEALTH",primaryPayload:"firepower"},lowRecoil:{family:"HEALTH",primaryPayload:"firepower"},plusP:{family:"HEALTH",primaryPayload:"firepower"},relay:{family:"HEALTH",primaryPayload:"firepower"},frangible:{family:"HEALTH",primaryPayload:"firepower"},suppression:{family:"HEALTH",primaryPayload:"firepower"},execution:{family:"HEALTH",primaryPayload:"firepower"},kickback:{family:"HEALTH",primaryPayload:"firepower"},laceration:{family:"HEALTH",primaryPayload:"firepower"},retreat:{family:"HEALTH",primaryPayload:"firepower"},advance:{family:"HEALTH",primaryPayload:"firepower"},wounding:{family:"WOUND",primaryPayload:"wound"},serrated:{family:"WOUND",primaryPayload:"wound"},retreatCutter:{family:"WOUND",primaryPayload:"wound"},rupture:{family:"WOUND",primaryPayload:"wound"},deepCut:{family:"WOUND",primaryPayload:"wound"},reopening:{family:"WOUND",primaryPayload:"wound"},scar:{family:"WOUND",primaryPayload:"wound"},explosive:{family:"EXPLOSION",primaryPayload:"explosive"},highExplosive:{family:"EXPLOSION",primaryPayload:"explosive"},stickyCharge:{family:"EXPLOSION",primaryPayload:"explosive"},flatNose:{family:"IMPACT",primaryPayload:"actionShock"},reducedImpact:{family:"IMPACT",primaryPayload:"actionShock"},hammer:{family:"IMPACT",primaryPayload:"actionShock"},impactRelay:{family:"IMPACT",primaryPayload:"actionShock"},resonance:{family:"IMPACT",primaryPayload:"actionShock"},heavy:{family:"IMPACT",primaryPayload:"actionShock"},incendiary:{family:"BURN",primaryPayload:"burn"},highHeat:{family:"BURN",primaryPayload:"burn"},lowHeat:{family:"BURN",primaryPayload:"burn"},accelerant:{family:"BURN",primaryPayload:"burn"},ignition:{family:"BURN",primaryPayload:"burn"},kindling:{family:"BURN",primaryPayload:"firepower"},mimic:{family:"HEALTH",primaryPayload:"firepower"},alternator:{family:"HEALTH",primaryPayload:"firepower"},bridge:{family:"HEALTH",primaryPayload:"firepower"},afterimage:{family:"HEALTH",primaryPayload:"firepower"},opening:{family:"HEALTH",primaryPayload:"firepower"},finisher:{family:"HEALTH",primaryPayload:"firepower"},core:{family:"HEALTH",primaryPayload:"firepower"},crosslink:{family:"HEALTH",primaryPayload:"firepower"},mosaic:{family:"HEALTH",primaryPayload:"firepower"},focus:{family:"HEALTH",primaryPayload:"firepower"},lightLoad:{family:"HEALTH",primaryPayload:"firepower"},mirror:{family:"HEALTH",primaryPayload:"firepower"}},Ge=(n,e,t,i,s,r,a,o=0,l=0,c=1,d={})=>({...jd[n],primaryEffects:[jd[n].primaryPayload],category:d.rules?.some(u=>u.layer==="magazine")?"layout":d.rules?.length?"sequence":"direct",layers:["enemy",...new Set(d.rules?.map(u=>u.layer)??[])],rules:[],id:n,name:e,englishName:Fx[n],shortName:t,role:i,rarity:"common",tags:s,color:r,cssColor:`#${r.toString(16).padStart(6,"0")}`,firepower:a,wound:o,explosive:0,burn:0,burnDamage:0,actionShock:l,recoil:c,...d}),Tt={ball:Ge("ball","표준탄","표준탄","기준 체력 피해",["health"],14206626,5,0,0,1,{supply:"infinite"}),hollowPoint:Ge("hollowPoint","중공탄","중공탄","현재 체력 10당 피해 +1, 최대 +3",["health"],16747681,3,0,0,1,{healthScale:{divisor:10,cap:3}}),lowRecoil:Ge("lowRecoil","저반동탄","저반동","기본 화력 3",["health"],10733262,3,0,0,0),plusP:Ge("plusP","고압탄","고압탄","높은 피해 · 반동 3",["health"],15310949,8,0,0,3),relay:Ge("relay","연계탄","연계탄","바로 다음 탄 화력 +4",["health"],13613550,2,0,0,0,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"firepower",mode:"add",amount:4}}]}),frangible:Ge("frangible","파쇄탄","파쇄","취약한 적에게 피해 +2",["health"],15833773,4,0,0,1,{vulnerableBonus:2}),suppression:Ge("suppression","제압탄","제압","충격으로 다음 행동이 중단될 적에게 피해 +3",["health"],9221324,3,0,0,1,{suppressedBonus:3}),execution:Ge("execution","처형탄","처형","체력 30% 이하 적에게 피해 +4",["health"],15104119,3,0,0,1,{execution:{percent:30,bonus:4}}),kickback:Ge("kickback","반동탄","반동탄","기본 화력 2",["health"],16168813,2,0,0,0),laceration:Ge("laceration","열상탄","열상","기본 화력 5 · 취약 대상 체력 피해 +100%",["health"],15038874,5,0,0,1,{vulnerableDamagePercentBonus:50}),retreat:Ge("retreat","후퇴탄","후퇴","현재 거리에서 사격 후 2m 후퇴",["health"],10274978,3,0,0,1,{moveAfter:2}),advance:Ge("advance","돌진탄","돌진탄","2m 전진한 거리에서 강한 사격",["health"],14982003,6,0,0,2,{moveBefore:-2}),wounding:Ge("wounding","절개탄","절개탄","피해 2 · 상처 +3 · 임계치 도달 시 취약",["wound"],14977961,2,3),serrated:Ge("serrated","톱니탄","톱니","피해 2 · 상처 +5 · 반동 3",["wound"],13593229,2,5,0,3),retreatCutter:Ge("retreatCutter","후퇴 절개탄","후퇴 절개","피해 1 · 상처 +2 · 사격 후 2m 후퇴",["wound"],10714012,1,2,0,1,{moveAfter:2}),rupture:Ge("rupture","파열탄","파열탄","이 탄으로 취약 발동 시 추가 피해 4",["wound"],13920653,2,3,0,1,{vulnerableTriggerDamage:4}),deepCut:Ge("deepCut","심부 절개탄","심부 절개","이 탄으로 취약 발동 시 지속시간 +1턴",["wound"],11823772,2,3,0,1,{vulnerableExtraTurns:1}),reopening:Ge("reopening","재개방탄","재개방탄","사격 시작 시 취약 상태인 표적에게 상처 +3",["wound"],15833275,2,3,0,1,{vulnerableWoundBonus:3}),scar:Ge("scar","흉터탄","흉터탄","이 탄으로 취약 발동 시 초과분에 더해 상처 최대 2 보존 · 임계치 미만 유지",["wound"],12226206,2,3,0,1,{woundRetention:2}),explosive:Ge("explosive","폭발탄","폭발탄","폭발 +2 · 충격 탄약 명중 시 전량 기폭",["explosive"],16753485,3,0,0,1,{explosive:2}),highExplosive:Ge("highExplosive","고폭탄","고폭탄","폭발 +3 · 높은 화력과 반동 · 충격 탄약으로 기폭",["explosive"],16740669,4,0,0,3,{explosive:3}),stickyCharge:Ge("stickyCharge","접착폭약탄","접착폭약탄","폭발 +4 · 낮은 화력 · 충격 탄약으로 기폭",["explosive"],16764259,1,0,0,2,{explosive:4}),flatNose:Ge("flatNose","평두탄","평두","충격 +4",["impact"],7399122,1,0,4),reducedImpact:Ge("reducedImpact","저충격탄","저충격탄","충격 +2 · 반동 없음",["impact"],11000015,1,0,2,0),hammer:Ge("hammer","강타탄","강타탄","충격 +6 · 반동 3",["impact"],4834483,1,0,6,3),impactRelay:Ge("impactRelay","연쇄충격탄","연쇄충격","바로 다음 탄 충격 +3 · 충격 없는 탄도 적용",["impact"],8635903,1,0,1,1,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"actionShock",mode:"add",amount:3}}]}),resonance:Ge("resonance","충격증폭탄","충격증폭탄","충격 +2 · 현재 충격 2당 추가 +1, 추가 최대 +4",["impact"],11319295,1,0,2,1,{shockScale:{divisor:2,cap:4}}),heavy:Ge("heavy","중량탄","중량","피해 3 · 충격 +2 · 반동 2",["impact","health"],13145599,3,0,2,2,{primaryEffects:["firepower","actionShock"]}),incendiary:Ge("incendiary","소이탄","소이탄","일반 화상 피해",["burn"],16750927,3,0,0,1,{burn:8,burnDamage:2}),highHeat:Ge("highHeat","고열탄","고열탄","고반동 강한 화상 피해",["burn"],16737086,2,0,0,3,{rarity:"uncommon",burn:12,burnDamage:3}),lowHeat:Ge("lowHeat","저열탄","저열탄","저반동 약한 화상 피해",["burn"],16761981,2,0,0,0,{burn:4,burnDamage:1}),accelerant:Ge("accelerant","연소촉진탄","연소촉진","바로 다음 탄 화상 축적 +50% · 소수점 버림",["burn"],15382622,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"burn",mode:"percent",amount:50}}]}),ignition:Ge("ignition","점화탄","점화탄","낮은 피해, 누적 화상이 높을수록 강한 화상 피해",["burn"],16091223,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,burnScalePercent:50}),kindling:Ge("kindling","발화탄","발화탄","점화 상태 추가 피해",["burn"],16765048,3,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,ignitedBonus:3}),mimic:Ge("mimic","복사탄","복사탄","직전 탄의 계산된 주효과를 100% 복사 · 첫 발은 효과 없음",["health"],13087214,0,0,0,1,{rarity:"uncommon",rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"copyPrevious",percent:100}}]}),alternator:Ge("alternator","교차탄","교차탄","직전 탄과 다른 계열이면 화력 +4",["health"],9551836,2,0,0,1,{rules:[{layer:"ammo",condition:{type:"previousFamily",relation:"different"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),bridge:Ge("bridge","매개탄","매개탄","직전·다음 탄의 계열이 다르면 다음 탄 주효과 +50% · 소수점 버림",["health"],11385817,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"bridgeDifferent"},action:{type:"next",target:"primary",mode:"percent",amount:50}}]}),afterimage:Ge("afterimage","잔향탄","잔향탄","화력 1 + 직전 탄 주효과 50% 재발동 · 소수점 버림",["health"],11904713,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"replayPrevious",percent:50}}]}),opening:Ge("opening","초탄","초탄","첫 장전 칸이면 화력 +3",["health"],15454101,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"first"},action:{type:"self",target:"primary",mode:"add",amount:3}}]}),finisher:Ge("finisher","종결탄","종결탄","마지막 장전 칸이면 화력 +4",["health"],15314574,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"last"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),core:Ge("core","중심탄","중심탄","첫·마지막 장전 칸이 아니면 화력 +2",["health"],13551781,4,0,0,1,{rules:[{layer:"magazine",condition:{type:"interior"},action:{type:"self",target:"primary",mode:"add",amount:2}}]}),crosslink:Ge("crosslink","교차배열탄","교차배열","양옆 장전 탄의 계열이 다르면 화력 +4",["health"],9360063,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"adjacentDifferent"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),mosaic:Ge("mosaic","혼합탄","혼합탄","장전 계열 수 −1만큼 화력 증가 · 최대 +4",["health"],13673683,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"familyDiversity"},scaleBy:"extraFamilies",action:{type:"self",target:"primary",mode:"add",amount:1}}]}),focus:Ge("focus","집중탄","집중탄","모든 장전 탄이 같은 계열이면 화력 +4",["health"],11452129,2,0,0,1,{rules:[{layer:"magazine",condition:{type:"monoFamily"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),lightLoad:Ge("lightLoad","경량장전탄","경량장전","빈 칸마다 화력 +2 · 장탄수를 줄일수록 강화",["health"],12112828,4,0,0,0,{rules:[{layer:"magazine",condition:{type:"emptySlots"},scaleBy:"emptySlots",action:{type:"self",target:"primary",mode:"add",amount:2}}]}),mirror:Ge("mirror","대칭탄","대칭탄","장전 순서 반대편 탄이 같은 계열이면 화력 +3 · 자기 자신 제외",["health"],11194074,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"symmetricSame"},action:{type:"self",target:"primary",mode:"add",amount:3}}]})},rh={muted:!1,volume:.65},zx=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:rh.volume));class Ox{context;masterGain;preferences={...rh};active=!0;activityRevision=0;unavailable=!1;prepare(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();e&&this.resumeContext(e)}setPreferences(e){this.preferences={muted:e.muted,volume:zx(e.volume)},this.applyMasterGain()}setActive(e){this.active=e;const t=++this.activityRevision,i=this.context;i&&(e?!this.preferences.muted&&this.preferences.volume>0&&this.resumeContext(i):(this.applyMasterGain(!0),i.state==="running"&&i.suspend().then(()=>{this.active&&t!==this.activityRevision&&this.resumeContext(i)}).catch(()=>{})))}insertRound(e,t){this.tone(430+Tt[e].wound*16+t*18,.045,.045,"square"),this.tone(180,.028,.025,"triangle",.022)}magazineSeat(){this.noise(.055,.05,760),this.tone(145,.07,.08,"square"),this.tone(520,.035,.035,"triangle",.045)}magazineRelease(){this.tone(185,.04,.05,"square"),this.noise(.075,.035,620,.025)}slidePull(){this.noise(.13,.035,980),this.tone(165,.1,.04,"sawtooth")}slideRelease(){this.noise(.045,.06,1250),this.tone(245,.055,.075,"square"),this.tone(720,.025,.028,"triangle",.025)}shot(e){const t=Tt[e];this.noise(t.recoil>=3?.16:.12,t.recoil>=3?.16:.135,t.actionShock>0?1800:1250),this.tone(108-t.recoil*10,.11,.09,"sawtooth"),t.actionShock>0&&this.tone(880,.055,.025,"sine",.015)}explosion(){this.noise(.3,.18,550),this.tone(70,.24,.12,"sine")}impact(e){Tt[e].recoil>=3?(this.noise(.09,.065,2100),this.tone(285,.06,.035,"square")):this.tone(Tt[e].actionShock>0?390:310,.045,.035,"triangle")}growl(){this.tone(72,.18,.024,"sawtooth")}death(){this.noise(.24,.04,480),this.tone(105,.35,.045,"sawtooth"),this.tone(62,.42,.035,"square",.13)}getContext(){if(!(this.unavailable||typeof AudioContext>"u"))try{return this.context??=new AudioContext,this.masterGain||(this.masterGain=this.context.createGain(),this.masterGain.connect(this.context.destination)),this.applyMasterGain(!0),this.context}catch{this.unavailable=!0;return}}tone(e,t,i,s,r=0){const a=this.getPlayableContext();if(!a)return;const o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=s,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(40,e*.72),o+t),c.gain.setValueAtTime(Math.max(i,.001),o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c).connect(this.masterGain),l.start(o),l.stop(o+t)}noise(e,t,i,s=0){const r=this.getPlayableContext();if(!r)return;const a=Math.max(1,Math.floor(r.sampleRate*e)),o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let f=0;f<a;f+=1)l[f]=(Math.random()*2-1)*Math.pow(1-f/a,2.4);const c=r.createBufferSource(),d=r.createBiquadFilter(),u=r.createGain();d.type="lowpass",d.frequency.value=i,u.gain.value=t,c.buffer=o,c.connect(d).connect(u).connect(this.masterGain),c.start(r.currentTime+s)}getPlayableContext(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();if(!(!e||e.state!=="running"))return e}applyMasterGain(e=!1){if(!this.masterGain||!this.context)return;const t=this.active&&!this.preferences.muted?this.preferences.volume:0,i=this.context.currentTime;this.masterGain.gain.cancelScheduledValues(i),e?this.masterGain.gain.setValueAtTime(t,i):this.masterGain.gain.setTargetAtTime(t,i,.025)}resumeContext(e){!this.active||this.preferences.muted||this.preferences.volume===0||e.state!=="suspended"||e.resume().then(()=>this.applyMasterGain()).catch(()=>{})}}const Bx=.5,kx=2,Hx={speed:1},Vx=n=>Math.min(kx,Math.max(Bx,Number.isFinite(n)?n:Hx.speed)),vt={weaponReloadTransition:280,magazinePresent:210,roundInsert:210,roundSettle:55,magazineInspectMove:240,magazineInspectHold:560,magazineApproach:360,magazineSeat:210,magazineSeatingPause:90,slidePull:180,slideHold:65,slideRelease:135,chamberCheckMove:150,chamberCheckHold:105,chamberCheckReturn:170,roughAim:280,preciseAim:220,shotTravel:185,shotSettle:120,reacquireBase:170,reacquirePerRecoil:45,hitReaction:145,impact:170,magazineRelease:95,magazineDiscard:360,advance:600,death:650,spawn:480},Yn={magazineApproachDistance:.72,slideTravel:.34,chamberCheckSlideTravel:.04,weaponRecoil:.19,cameraShake:.032,hitLean:.11},$t={smokePoolSize:6,smokeLifetime:900,smokeInitialScale:.15,smokeExpansion:1.05,smokeInitialOpacity:.5,smokeFadeDelay:.2,smokeMuzzleOffset:.16,smokeForwardSpeed:.42,smokeUpSpeed:.38,smokeOutwardSpeed:.16,casingPoolSize:6,casingLifetime:950,casingScale:.78,casingGravity:2.8,casingUpSpeed:1.05,casingOutwardSpeed:1.2},Gx={interpolationSpeed:9,tintColor:16738120,emissiveColor:16730140,maxEmissiveIntensity:1.1,stops:[[0,0,0],[25,.22,.08],[50,.4,.23],[100,.64,.56],[150,.8,1]]},$x=n=>{if(!Number.isFinite(n)||n<0)throw new Error("재조준 시간에는 0 이상의 연출 강도이 필요합니다.");return Math.round(vt.reacquireBase+n*vt.reacquirePerRecoil)},gs={portraitMaxWidth:600,portraitMinAspectRatio:1.2,tabletPortraitMaxWidth:900,tabletLandscapeMaxWidth:1220,tabletLandscapeMinHeight:650,compactLandscapeMaxHeight:500},ah=(n,e)=>{const t=Math.max(n,1),i=Math.max(e,1),s=t>i;return t<=gs.portraitMaxWidth&&i/t>=gs.portraitMinAspectRatio?"portrait":i<=gs.compactLandscapeMaxHeight&&s?"compact-landscape":!s&&t<=gs.tabletPortraitMaxWidth?"tablet-portrait":s&&t<=gs.tabletLandscapeMaxWidth&&i>=gs.tabletLandscapeMinHeight?"tablet-landscape":"desktop"},Wx=()=>({width:window.visualViewport?.width??window.innerWidth,height:window.visualViewport?.height??window.innerHeight}),oh={weaponRest:{x:.66,y:.92},weaponInsertion:{x:.65,y:.92},weaponAim:{x:.66,y:.92},magazineLoad:{x:.32,y:.92},magazineInspect:{x:.35,y:.92}},Xx=(n,e,t)=>{const i=t.x*2-1,s=1-t.y*2,r=new yt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,a=r[0]-i*r[3],o=r[4]-i*r[7],l=(r[8]-i*r[11])*n.z+r[12]-i*r[15],c=r[1]-s*r[3],d=r[5]-s*r[7],u=(r[9]-s*r[11])*n.z+r[13]-s*r[15],f=a*d-c*o;return Math.abs(f)<Number.EPSILON||(n.x=(-l*d+o*u)/f,n.y=(-a*u+l*c)/f),n},qx=(n,e,t,i,s,r=oh)=>{const a=(p,g,_,m,h)=>{const y=m.clone().multiplyScalar(_).applyQuaternion(g).add(p),x=Xx(y.clone(),e,h);p.add(x.sub(y))},o=new st().setFromEuler(new At(-.02,-.04,-.08)),l=new st().setFromEuler(new At(-.02,-.04,-.08)),c=new st().setFromEuler(new At(-.04,.02,-.12)),d=new st().setFromEuler(new At(.015,-.08,.035)),u=n.pistolScale*n.insertionScaleFactor;a(n.weaponRest,o,n.pistolScale,t,r.weaponRest),a(n.weaponInsertion,l,u,t,r.weaponInsertion);let f=Dc(n.weaponAim,s);return a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),f=Dc(n.weaponAim,s),a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),a(n.magazineLoad,c,n.magazineScale,i,r.magazineLoad),a(n.magazineInspect,d,n.magazineScale,i,r.magazineInspect),n},Yd=(n,e,t)=>{const i=n>=900&&n<=1220&&e>=420&&e<=620,s=t??(n<=600?"portrait":i?"tablet-landscape":ah(n,e));return s==="portrait"?{mode:s,weaponRest:new P(.5,1.65,3.72),weaponInsertion:new P(.58,1.82,3.48),weaponAim:new P(.82,1.55,3.62),magazineLoad:new P(-.56,2.08,4.04),magazineInspect:new P(-.48,2.3,3.98),pistolScale:.5,magazineScale:.72,cartridgeScale:.88,insertionScaleFactor:.85,cameraFov:48,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.55,-4.4)}:s==="tablet-portrait"?{mode:s,weaponRest:new P(.78,1.38,3.65),weaponInsertion:new P(.82,1.58,3.42),weaponAim:new P(.98,1.16,3.52),magazineLoad:new P(-.88,1.72,4.04),magazineInspect:new P(-.72,1.86,3.98),pistolScale:.68,magazineScale:.86,cartridgeScale:.96,insertionScaleFactor:.82,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.48,-4.4)}:s==="compact-landscape"?{mode:s,weaponRest:new P(1,1.12,3.65),weaponInsertion:new P(.92,1.4,3.38),weaponAim:new P(1,1.12,3.58),magazineLoad:new P(-.72,2.18,4.04),magazineInspect:new P(-.58,2.32,3.98),pistolScale:.82,magazineScale:.82,cartridgeScale:1.04,insertionScaleFactor:.78,cameraFov:46,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}:s==="tablet-landscape"?{mode:s,weaponRest:new P(1.05,.78,3.45),weaponInsertion:new P(1.18,1.12,3.22),weaponAim:new P(1.12,.84,3.4),magazineLoad:new P(-1.28,1.12,4.04),magazineInspect:new P(-1.05,1.27,3.98),pistolScale:.84,magazineScale:.92,cartridgeScale:1.04,insertionScaleFactor:.84,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.36,-4.4)}:{mode:s,weaponRest:new P(1.05,1.55,3.62),weaponInsertion:new P(.95,1.45,3.35),weaponAim:new P(1.15,.95,3.56),magazineLoad:new P(-1.08,1.5,4.04),magazineInspect:new P(-.88,1.62,3.98),pistolScale:.78,magazineScale:1,cartridgeScale:1.12,insertionScaleFactor:.85,cameraFov:43,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}},_n=(n,e,t=e.weaponAim)=>n.set(at.clamp(n.x,Math.min(e.weaponRest.x,t.x)-.18,Math.max(e.weaponRest.x,t.x)+.18),at.clamp(n.y,Math.min(e.weaponRest.y,t.y)-.3,Math.max(e.weaponRest.y,t.y)+.3),at.clamp(n.z,Math.min(e.weaponRest.z,t.z)-.35,Math.max(e.weaponRest.z,t.z)+.35)),Dc=(n,e)=>{const t=e.clone().sub(n).normalize(),i=Math.abs(t.y)>.98?new P(0,0,1):new P(0,1,0),s=t.clone().cross(i).normalize(),r=s.clone().cross(t).normalize(),a=new yt().makeBasis(t,r,s);return new st().setFromRotationMatrix(a)},$e=(n,e,t=!0)=>{const i=new nt(n,e);return i.castShadow=t,i},jx=()=>{const n=new ot;n.name="pistolRoot",n.userData.weapon="P220";const e=new wt;e.name="pistolStageAnchor",e.position.set(-.46,-.92,0),n.add(e);const t=new ot,i=new rt({color:3159607,roughness:.45,metalness:.66}),s=new rt({color:8687758,roughness:.27,metalness:.82}),r=new rt({color:1054228,roughness:.34,metalness:.72}),a=new rt({color:1185814,roughness:.87,metalness:.05}),o=$e(new ut(1.28,.24,.42),i);o.position.set(.18,.22,0),n.add(o);const l=$e(new ut(.58,.2,.38),i);l.position.set(.7,.06,0),n.add(l);for(let z=0;z<3;z+=1){const B=$e(new ut(.065,.06,.42),r);B.position.set(.54+z*.16,-.065,0),n.add(B)}const c=$e(new ut(.12,.19,.12),r);c.position.set(-.66,.53,0),c.rotation.z=-.35,n.add(c);for(const z of[-.24,.24]){const B=$e(new ut(.22,.045,.04),r);B.position.set(-.24,.25,z),n.add(B)}const d=new ot;d.name="pistolGrip",d.position.set(-.28,.08,0),d.rotation.z=-.18;const u=.98,f=$e(new ut(.48,u,.4),a);f.name="pistolGripBody",f.position.y=-.48,d.add(f);for(const z of[-.211,.211]){const B=$e(new ut(.34,.72,.025),i,!1);B.position.set(-.015,-.48,z),d.add(B);for(let G=0;G<5;G+=1){const Z=$e(new ut(.26,.016,.018),r,!1);Z.position.set(-.015,-.73+G*.12,z+Math.sign(z)*.018),d.add(Z)}}const p=new wt;p.name="magazineSeatAnchor",p.position.set(0,.32,0),d.add(p),n.add(d);const g=$e(new xi(.24,.035,7,18,Math.PI*1.16),i);g.position.set(.28,-.04,0),g.rotation.set(0,0,Math.PI*.95),n.add(g);const _=$e(new xi(.095,.024,6,12,Math.PI*.72),r);_.position.set(.22,-.04,0),_.rotation.set(0,0,-.2),n.add(_);const m=new Hu;m.moveTo(-.79,-.185),m.lineTo(.79,-.185),m.lineTo(.79,.09),m.lineTo(.65,.185),m.lineTo(-.69,.185),m.lineTo(-.79,.08),m.closePath();const h=new cl(m,{depth:.4,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1});h.translate(0,0,-.2);const y=$e(h,s);y.position.set(.2,.48,0),t.add(y);const x=$e(new ut(1.28,.08,.32),s);x.position.set(.07,.69,0),t.add(x);const v=$e(new ut(.46,.012,.31),r,!1);v.name="chamberWindow",v.position.set(.23,.742,.04),t.add(v);for(const z of[-.126,.206]){const B=$e(new ut(.47,.018,.018),s,!1);B.position.set(.23,.749,z),t.add(B)}const b=new wt;b.name="chamberRoundSeat",b.position.set(.23,.752,.05),n.add(b);const T=new wt;T.name="ejectionPort",T.position.set(.23,.67,.25),t.add(T);for(let z=0;z<5;z+=1){const B=$e(new ut(.025,.24,.475),r,!1);B.position.set(-.42+z*.07,.48,0),B.rotation.z=-.15,t.add(B)}const C=$e(new ut(.08,.1,.08),r);C.position.set(.88,.77,0);const A=$e(new ut(.12,.1,.26),r);A.position.set(-.53,.77,0),t.add(C,A),n.add(t);const S=$e(new Zt(.095,.095,1.4,16),r);S.rotation.z=Math.PI/2,S.position.set(.36,.48,0),n.add(S);const M=$e(new xi(.098,.026,8,16),s);M.position.set(1.01,.48,0),M.rotation.y=Math.PI/2,n.add(M);const E=new wt;E.name="muzzle",E.position.set(1.13,.48,0),n.add(E);const I={barrel:new ot,muzzle:new ot,magazine:new ot,optic:new ot,rail:new ot,grip:new ot};return I.barrel.name="attachmentSocketBarrel",I.barrel.position.set(.83,.48,0),I.muzzle.name="attachmentSocketMuzzle",I.muzzle.position.set(1.08,.48,0),I.magazine.name="attachmentSocketMagazine",I.magazine.position.set(0,-.99,0),I.optic.name="attachmentSocketOptic",I.optic.position.set(-.29,.74,0),I.rail.name="attachmentSocketRail",I.rail.position.set(.68,-.18,0),I.grip.name="attachmentSocketGrip",I.grip.position.set(0,-.48,0),n.add(I.barrel,I.muzzle,I.rail),t.add(I.optic),d.add(I.magazine,I.grip),{root:n,materials:[i,s,r,a],stageAnchor:e,grip:d,gripBody:f,slide:t,muzzle:E,magazineSeatAnchor:p,ejectionPort:T,chamberRoundSeat:b,attachmentSockets:I}},Yx=n=>{const e=new ot;e.name=`attachment-${n}`;const t=en[n],i=t.rarity==="advanced",s=new rt({color:1581088,roughness:.45,metalness:.65}),r=new rt({color:8227207,roughness:.3,metalness:.8}),a=new rt({color:198149,roughness:1}),o=new rt({color:12446034,emissive:7646229,emissiveIntensity:.6}),l=(c,d,u,f,p,g,_=s)=>{const m=$e(new ut(c,d,u),_);return m.position.set(f,p,g),e.add(m),m};if(t.slot==="barrel"){const c=$e(new Zt(.105,.105,.45,16),r);c.rotation.z=Math.PI/2,c.position.x=.15,e.add(c)}else if(t.slot==="muzzle"){const c=i?.38:.23;l(c,.26,.33,c/2,0,0,r);const d=$e(new mr(.092,16),a);d.rotation.y=Math.PI/2,d.position.x=c+.001,e.add(d);for(let u=0;u<(i?2:1);u+=1){const f=.1+u*.16;l(.075,.015,.23,f,.133,0,a);for(const p of[-1,1])l(.075,.09,.012,f,.035,p*.17,a)}}else if(t.slot==="magazine"){const c=t.modifiers.find(f=>f.kind==="capacity")?.value??0,d=c>0,u=d?.32:c<0?.12:.19;if(l(.48,u,.38,0,-u/2,0,d?r:s),l(.54,.055,.42,0,-u,0),d)for(const f of[-1,1])l(.06,.17,.009,0,-.15,f*.196,a)}else if(t.slot==="optic"&&n!=="pistolScope")l(.12,.04,.17,1.17,.02,0),l(.075,.12,.09,1.17,.08,0,o);else if(n==="pistolScope"){l(.36,.055,.32,0,.025,0);for(const c of[-1,1])l(.09,.27,.038,.025,.18,c*.15,r);l(.09,.04,.34,.025,.32,0,r),l(.016,.23,.26,.025,.18,0,new rt({color:7789256,transparent:!0,opacity:.36,metalness:.1,roughness:.1})),l(.08,.007,.018,.025,.19,0,o),l(.1,.09,.07,-.05,.085,.18)}else if(t.slot==="rail"){if(l(i?.44:.32,i?.23:.14,i?.31:.22,0,-.02,0),n!=="tacticalLight"){const c=$e(new mr(.035,12),new Dt({color:15880266}));c.rotation.y=Math.PI/2,c.position.set(i?.225:.165,-.04,i?.09:0),e.add(c)}if(n!=="laserSight"){const c=$e(new Zt(.075,.075,.09,12),r);c.rotation.z=Math.PI/2,c.position.set(.23,-.02,-.055),e.add(c);const d=$e(new mr(.059,12),new Dt({color:15330507}));d.rotation.y=Math.PI/2,d.position.set(.28,-.02,-.055),e.add(d)}}else if(t.slot==="grip"){const c=new rt({color:i?8485217:3160885,roughness:.95,metalness:0});for(const d of[-1,1]){l(.38,.77,.035,-.015,0,d*.236,c);for(let u=0;u<7;u+=1){const f=l(.29,.014,.01,-.015,-.3+u*.1,d*.26);i&&(f.rotation.z=.35,l(.29,.014,.01,-.015,-.3+u*.1,d*.263).rotation.z=-.35)}for(const u of[-.3,.3]){const f=$e(new Zt(.025,.025,.015,8),r);f.rotation.x=Math.PI/2,f.position.set(-.015,u,d*.275),e.add(f)}}}return e},Zx=()=>{const n=new ot;n.name="magazineRoot";const e=new wt;e.name="magazineStageAnchor",e.position.set(0,-.7,0),n.add(e);const t=new wt,i=new ot,s=[],r=new rt({color:3160374,roughness:.42,metalness:.7}),a=new rt({color:1120021,roughness:.5,metalness:.62}),o=new rt({color:593164,roughness:.7,metalness:.45}),l=1.08,c=$e(new ut(.46,l,.34),r);c.name="magazineBody",c.position.y=-.02,n.add(c),t.name="magazineInsertAnchor",t.position.set(0,.655,0),n.add(t);const d=$e(new ut(.3,.89,.018),a,!1);d.position.set(0,-.02,.18),n.add(d);for(let m=0;m<6;m+=1){const h=.35-m*.14,y=$e(new $i(.045,.09,4,8),o,!1);y.scale.set(1,1,.22),y.position.set(0,h,.205);const x=$e(new $i(.027,.058,4,8),new rt({color:16777215,roughness:.32,metalness:.2,emissive:1118481}),!1);x.scale.set(1,1,.2),x.position.set(0,h,.224),x.visible=!1,s.push(x),i.add(y,x)}const u=$e(new ut(.18,.12,.36),a);u.position.set(-.14,.58,0),u.rotation.z=-.18;const f=u.clone();f.position.x=.14,f.rotation.z=.18;const p=$e(new ut(.56,.13,.42),a);p.name="magazineBasePlate",p.position.y=-.61;const g=$e(new ut(.4,.025,.32),r,!1);g.position.y=-.69;const _=new ot;return _.name="magazineFeedEnd",_.add(u,f),n.add(i,_,p,g),{root:n,stageAnchor:e,body:c,feedEnd:_,basePlate:p,magazineInsertAnchor:t,roundDisplay:i,witnessRounds:s}},ch=()=>{const n=new ot,e=new rt({color:7374179,roughness:.94,emissive:528650}),t=new rt({color:4545347,roughness:1}),i=new rt({color:3163196,roughness:1}),s=new rt({color:1383449,roughness:1}),r=new rt({color:9612107,roughness:.8,emissive:1384454,emissiveIntensity:.2}),a=$e(new ut(.68,.38,.43),s);a.position.y=.12,n.add(a);const o=$e(new $i(.48,.78,6,10),i);o.name="body",o.position.y=.85,o.scale.set(1,1,.7),n.add(o);const l=$e(new ut(.52,.18,.025),r,!1);l.position.set(.08,.88,.36),l.rotation.z=-.15,n.add(l);const c=new ot;c.position.set(.08,1.69,.03),c.rotation.z=-.08;const d=$e(new Zi(.4,1),e);d.scale.set(.86,1.08,.9),c.add(d);const u=$e(new ut(.31,.19,.31),t);u.position.set(.02,-.28,.06),c.add(u);const f=new Dt({color:13303642});for(const x of[-.13,.13]){const v=$e(new Qn(.035,6,5),f,!1);v.position.set(x,.06,.35),c.add(v)}n.add(c);const p=(x,v)=>{const b=new ot;b.position.set(x*(v?.5:.24),v?1.18:.04,0);const T=$e(new $i(v?.12:.16,v?.58:.68,5,7),v?e:s);T.position.y=v?-.38:-.46,T.rotation.z=v?x*.1:0,b.add(T);const C=$e(new $i(v?.105:.14,v?.52:.62,5,7),v?t:s);return C.position.set(v?x*.08:0,v?-.84:-.97,v?.12:0),C.rotation.z=v?x*-.18:0,b.add(C),b},g=p(-1,!0),_=p(1,!0);g.rotation.x=.9,_.rotation.x=1.05;const m=p(-1,!1),h=p(1,!1);n.add(g,_,m,h);const y=$e(new xi(.58,.035,7,28),new Dt({color:16738632,transparent:!0,opacity:.82}),!1);return y.name="specialThreatHalo",y.position.set(.08,1.72,-.18),y.visible=!1,n.add(y),{root:n,torso:o,head:c,leftArm:g,rightArm:_,leftLeg:m,rightLeg:h,threatHalo:y}},Zd=(n,e=1)=>{const t=new ot;t.scale.setScalar(e);const i=new rt({color:13215062,roughness:.32,metalness:.78}),s=Tt[n],r=new rt({color:s.color,roughness:.4,metalness:.26,emissive:s.color,emissiveIntensity:s.wound>0?.15:.05}),a=$e(new Zt(.055,.058,.27,10),i),o=$e(new Zt(.064,.064,.025,10),i);o.position.y=-.145;const l=$e(new rl(.055,.14,10),r);l.position.y=.205,t.add(a,o,l);const c=Object.fromEntries(Object.keys(Tt).map((d,u)=>[d,u%4]));for(let d=0;d<c[n];d+=1){const u=$e(new xi(.059,.008,5,10),r,!1);u.rotation.x=Math.PI/2,u.position.y=.09-d*.045,t.add(u)}return t.userData.ammoType=n,t},{stops:Sa,interpolationSpeed:Jx,tintColor:Kx,emissiveColor:Qx,maxEmissiveIntensity:ey}=Gx,ty=Sa.at(-1)[0];class ny{surfaces;glow=new Qe(Qx);target=0;displayed=0;constructor(e){this.surfaces=e.map(t=>{const{color:i,emissive:s,emissiveIntensity:r}=t,a=Math.max(i.r,i.g,i.b);return{material:t,color:i.clone(),emissive:s.clone(),emissiveIntensity:r,tint:new Qe(Kx).multiplyScalar(.12+a),glowStrength:.32+a}})}setHeat(e,t=!1){this.target=Math.min(e,ty),t&&this.apply(this.target)}update(e){if(this.displayed===this.target)return;const t=at.damp(this.displayed,this.target,Jx,e);this.apply(Math.abs(t-this.target)<.001?this.target:t)}apply(e){if(this.displayed=e,e===0){for(const{material:f,color:p,emissive:g,emissiveIntensity:_}of this.surfaces)f.color.copy(p),f.emissive.copy(g),f.emissiveIntensity=_;return}const t=Sa.findIndex(f=>e<=f[0]),[i,s,r]=Sa[t-1],[a,o,l]=Sa[t],c=(e-i)/(a-i),d=at.lerp(s,o,c),u=at.lerp(r,l,c)*ey;for(const{material:f,color:p,emissive:g,emissiveIntensity:_,tint:m,glowStrength:h}of this.surfaces){f.color.copy(p).lerp(m,d);const y=u*h;f.emissive.setRGB(g.r*_+this.glow.r*y,g.g*_+this.glow.g*y,g.b*_+this.glow.b*y),f.emissiveIntensity=1}}}const iy={remnant:[5268814,12297339,12445787],pouncer:[7690060,13868402,16755801],rambeast:[5333355,12238001,7463146],burstSac:[7487812,14975586,16759366],artillery:[3624784,10136442,11990137],broodmother:[4800344,12031128,16755350],colossus:[4147788,13157283,14917202]};function sy(n,e){const t=new ot,i=[],s=[],[r,a,o]=iy[n],l=new rt({color:r,roughness:.81,flatShading:!0}),c=new rt({color:3355705,roughness:.9,flatShading:!0}),d=new rt({color:a,roughness:.6,flatShading:!0}),u=new rt({color:o,emissive:o,emissiveIntensity:.32,roughness:.53}),f=new Dt({color:o}),p=new Zi(1,1),g=new ut,_=[l,c,d,u,f],m=new Set([p,g]);function h(E,I,F,z,B=t){m.add(E);const G=new nt(E,I);return G.position.set(...F),G.scale.set(...z),G.castShadow=!0,B.add(G),G}function y(E,I,F=l,z=t){return h(p,F,E,I,z)}function x(E,I,F,z,B,G=t){const Z=new P(...E),U=new P(...I),$=U.clone().sub(Z),ee=h(new Zt(z,F,$.length(),6),B,E,[1,1,1],G);return ee.position.lerp(U,.5),ee.quaternion.setFromUnitVectors(new P(0,1,0),$.normalize()),ee}function v(E,I,F,z,B,G=0){for(const[Z,U]of E.entries())for(const $ of[-1,1]){const ee=new ot;t.add(ee),i.push(ee),ee.position.set($*I,z,U);const te=Z%2===0?.19:-.18,he=[$*F*.7,G-z*.32,te],Ue=[$*F,.04-z,te+.12];x([0,0,0],he,B,B*.7,l,ee),y(he,[B,B,B],d,ee),x(he,Ue,B*.7,B*.28,c,ee),y(Ue,[B*.8,.07,B*1.3],d,ee)}}function b(E,I,F){y([0,E,I],[F,F*.7,F*.88],l);for(const z of[-1,1])y([z*F*.59,E+F*.13,I+F*.7],[F*.17,.045,.05],f)}function T(E,I,F){const z=h(g,d,E,I);return z.rotation.z=F,s.push(z),z}let C=1,A=.68;if(n==="remnant"){const E=ch();e&&E.torso.material.color.setHex(8885110),E.root.scale.setScalar(.7),E.root.position.y=.94,t.add(E.root),i.push(E.leftLeg,E.rightLeg),C=1.49,A=.51}else if(n==="pouncer"){y([0,.64,-.17],[.35,.29,.88]),y([0,.67,-.71],[.39,.37,.46]),v([-.6,.47],.19,.46,.63,.14),b(.61,.72,.3),x([0,.74,-.8],[0,.97,-1.44],.14,.025,l);for(const E of[-.48,-.18,.12])x([0,.88,E],[0,1.08,E-.16],.1,.015,d);C=.7}else if(n==="rambeast"){y([0,.92,-.33],[.57,.53,.9]),y([0,1.13,.4],[.73,.7,.65]),v([-.57,.48],.32,.39,.9,.22),b(.92,.94,.52),T([0,1.1,1.25],[.85,.56,.22],0).rotation.x=-.33;for(const E of[-1,1])T([E*.46,1.55,.45],[.42,.19,.78],-E*.38);A=.89}else if(n==="burstSac"){y([0,.91,0],[.65,.79,.61],u);for(const E of[-1,1])y([E*.44,.78,.03],[.29,.61,.44],l),y([E*.29,1.36,.19],[.18,.29,.19],d);v([-.27,.3],.26,.33,.48,.13),b(.5,.5,.25),C=.96}else if(n==="artillery"){y([0,.49,-.05],[.65,.47,.77]),v([-.42,.39],.37,.45,.49,.18);const E=new ot;E.position.set(0,.7,.13),E.rotation.x=.58,t.add(E),x([0,-.17,0],[0,.94,0],.21,.54,d,E),h(new Zt(.465,.465,.024,12),c,[0,.956,0],[1,1,1],E),y([0,.974,0],[.24,.02,.24],u,E);for(const I of[-1,1])y([I*.52,.63,-.08],[.22,.26,.39],u);C=1.08,A=.9}else if(n==="broodmother"){y([0,1.29,-.3],[.63,.72,.91]),y([0,1.25,.46],[.46,.41,.59]),v([-.67,-.11,.47],.36,.79,1.3,.14,.56);for(const[E,I]of[[-.4,-.46],[.39,-.46],[0,-.83]])y([E,.91,I],[.26,.43,.27],d),y([E,.8,I+.17],[.16,.19,.12],u);b(1.08,.89,.3),C=1.37,A=1.28}else{y([0,1.53,-.16],[1.19,.79,1.42]),y([0,1.67,.62],[1.04,.82,.81]),v([-.9,-.04,.78],.69,.63,1.47,.32,.15);for(const E of[-.88,-.16,.56])for(const I of[-1,1])T([I*.78,2.01,E],[.78,.35,.58],-I*.42);T([0,2.41,-.03],[.7,.35,1.48],.02),b(1.48,1.31,.6),T([0,1.82,1.52],[.88,.35,.48],0),C=1.74,A=1.51}const S=e?.69:n==="colossus"?1.24:1;t.scale.setScalar(S);const M=new ot;return M.add(t),{root:M,rig:t,limbs:i,plates:s,organ:u,aimHeight:C*S,radius:A*S,bodyScale:S,dispose(){const E=new Set(_);M.traverse(I=>{if(I instanceof nt){m.add(I.geometry);for(const F of Array.isArray(I.material)?I.material:[I.material])E.add(F)}}),m.forEach(I=>I.dispose()),E.forEach(I=>I.dispose()),M.removeFromParent()}}}const Nt=-.68,vs=5,sr=9.8,_s=1.35;function Jd(n){n.removeFromParent(),n.geometry.dispose(),n.material.dispose()}class ry{root=new ot;arena=new ot;actors=new Map;effects=[];bounds={halfWidth:8,depth:16};selected=null;fresh=!0;time=0;constructor(){this.root.add(this.arena),this.buildRange()}buildRange(){const e=new rt({color:5596011,roughness:.96}),t=new rt({color:4543578,roughness:.86}),i=new rt({color:2700600,metalness:.38,roughness:.7}),s=new rt({color:1515811,metalness:.24,roughness:.82}),r=new rt({color:12295506,roughness:.9}),a=new Dt({color:12442576}),o=new Dt({color:16759130}),l=new ut,c=(p,g,_)=>{const m=new nt(l,_);return m.position.set(...g),m.scale.set(...p),m.receiveShadow=!0,this.arena.add(m),m},d=_s-sr,u=(_s+d)/2;c([35,.15,34],[0,Nt-.13,u],s),c([vs*2+.26,.09,sr+.25],[0,Nt-.045,u],t);for(const p of[-1,1]){const g=p*(vs+.18);c([.22,.3,sr+.55],[g,Nt+.09,u],e),c([.068,.015,sr],[p*(vs-.05),Nt+.008,u],r),c([.4,4.4,15],[g+p*.58,Nt+2,u-.3],e);for(let _=0;_<4;_++){const m=d+1+_*2.7;c([.23,4.5,.23],[g+p*.33,Nt+2.1,m],i),c([.09,.08,1.5],[g+p*.37,Nt+.62,m+.85],a)}}c([18,6.1,.36],[0,Nt+2.85,d-.85],e);for(const p of[-1,1]){c([1.7,3.4,.18],[p*.88,Nt+1.7,d-.6],i),c([.11,3.55,.25],[p*1.82,Nt+1.75,d-.47],s);for(let g=0;g<4;g++)c([1.58,.038,.1],[p*.88,Nt+.45+g*.82,d-.45],s);c([.15,.29,.13],[p*2.1,Nt+2.67,d-.54],o);for(const g of[d,_s])c([.9,.014,.12],[p*(vs-.48),Nt+.015,g],r)}c([4,.24,.34],[0,Nt+3.52,d-.5],s),c([2.7,.075,.08],[0,Nt+3.54,d-.28],a),c([18,.22,16],[0,Nt+4.66,u-1.5],s);for(const p of[d-.24,u,_s]){c([11.5,.21,.2],[0,Nt+4.43,p],i);for(const g of[-1,1])c([1.35,.05,.1],[g*3.65,Nt+4.3,p],a)}for(const p of[-1,1])c([3,.15,.09],[p*3.9,Nt+1.03,d-.63],r),c([3.2,.54,.12],[p*3.8,Nt+.59,d-.64],i);this.arena.add(new Xu(13163498,7836039,1.08));const f=new Yu(12901866,1.45);f.position.set(3.4,6,-8),this.arena.add(f)}resize(e){const t=at.degToRad(e.fov/2),i=e.position.z-_s,s=(vs+.6)/(Math.tan(t)*e.aspect*.96);this.arena.position.z=-Math.max(0,s-i),this.arena.updateMatrixWorld(!0)}place(e){return new P(e.x*vs/this.bounds.halfWidth,Nt+.016,_s-e.z*sr/this.bounds.depth)}sync(e,t,i){i&&(this.bounds=i),this.selected=t;const s=new Set;for(const r of e){if(r.hp<=0)continue;s.add(r.id);let a=this.actors.get(r.id);a&&(a.enemy.archetype!==r.archetype||a.death!==null)&&(this.removeActor(r.id),a=void 0);const o=this.place(r);if(a)r.hp<a.enemy.hp&&(a.hurt=1),o.equals(a.destination)||(a.origin.copy(a.model.root.position),a.destination.copy(o),a.move=0);else{const c=sy(r.archetype,!!r.ownerId||!!r.small),d=new nt(new Xa(c.radius+.04,c.radius+.16,40),new Dt({color:13041509,toneMapped:!1,side:An}));d.rotation.x=-Math.PI/2,d.position.y=.014,c.root.add(d),c.root.position.copy(o),this.arena.add(c.root),a={enemy:r,model:c,ring:d,destination:o,origin:o.clone(),move:1,action:"",actionTime:0,hurt:0,death:null,birth:this.fresh?1:0,prepared:!1},this.actors.set(r.id,a)}r.prepared!==void 0&&(a.prepared=r.prepared),a.enemy={...r},a.ring.visible=r.id===t,a.model.rig.rotation.y=Math.atan2(-r.x,Math.max(.1,r.z))+(r.archetype==="remnant"?.06:.3);const l=Math.max(0,r.hp/r.maxHp);a.model.plates.forEach((c,d,u)=>{c.visible=d===0||l>.77*d/u.length})}for(const[r,a]of this.actors)s.has(r)||a.death!==null||(a.ring.visible=!1,a.death=0);this.fresh=!1,this.arena.updateMatrixWorld(!0)}target(e=this.selected){const t=e&&this.actors.get(e);return t?t.model.root.localToWorld(new P(0,t.model.aimHeight,.07)):new P(0,.65,-4)}pick(e){let t=1/0,i;for(const[s,r]of this.actors){if(r.death!==null)continue;const a=e.intersectObject(r.model.rig,!0).find(({object:o})=>o.visible);a&&a.distance<t&&(t=a.distance,i=s)}return i}addEffect(e,t,i){this.root.add(e),this.effects.push({mesh:e,age:0,duration:t,update:i}),i(0)}shot(e,t,i){const s=this.target(e),r=new nt(new Zt(.014,.024,1,5),new Dt({color:16764791,transparent:!0,depthWrite:!1})),a=s.clone().sub(t);r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().normalize()),r.scale.y=a.length()*.27,this.addEffect(r,.1,l=>{r.position.lerpVectors(t,s,.14+.72*l),r.material.opacity=1-l});const o=this.actors.get(e);o&&(o.hurt=1),i>0&&this.flash(s,Math.min(1.1,.32+Math.sqrt(i)*.12),16753734)}burst(e){this.flash(this.target(e),1.35,16749397)}flash(e,t,i){const s=new nt(new Zi(1,1),new Dt({color:i,transparent:!0,wireframe:!0,depthWrite:!1}));s.position.copy(e),this.addEffect(s,.32,r=>{s.scale.setScalar(.08+t*(1-(1-r)**2)),s.material.opacity=.92*(1-r)})}action(e,t,i){const s=this.actors.get(e);if(s&&(s.action=t,s.actionTime=0,s.prepared=["prepare","brace","aim","windup"].includes(t),t==="ranged")){const r=this.target(e),a=i.clone();a.y-=.32;const o=new nt(new Zi(.19,1),new Dt({color:13363303}));this.addEffect(o,.28,l=>{o.position.lerpVectors(r,a,l)})}}tick(e){this.time+=e;for(const[t,i]of this.actors){const{model:s,enemy:r}=i;if(i.death!==null){i.death+=e;const _=Math.min(1,i.death/.28);s.rig.rotation.z=_*.95,s.rig.scale.setScalar(s.bodyScale*(1-_**2)),_>=1&&this.removeActor(t);continue}i.move=Math.min(1,i.move+e*3.6),i.actionTime=Math.min(1,i.actionTime+e*3.1),i.hurt=Math.max(0,i.hurt-e*5.5),i.birth=Math.min(1,i.birth+e*4),s.root.position.lerpVectors(i.origin,i.destination,at.smoothstep(i.move,0,1));const a=Math.sin(this.time*3+r.z)*.018,o=Math.sin(i.move*Math.PI),l=Math.sin(i.actionTime*Math.PI),c=i.action==="leap"?o*.62:0,d=Math.sin(i.hurt*Math.PI),u=i.prepared&&["pouncer","rambeast","colossus"].includes(r.archetype),f=r.archetype==="colossus"?(1-r.hp/r.maxHp)*.065:0;s.rig.position.y=Math.abs(a)+c,s.rig.rotation.x=d*-.13+(u?.13:0)+f,(i.action==="charge"||i.action==="heavyAdvance")&&(s.rig.rotation.x+=o*.17),r.archetype==="artillery"&&i.prepared&&(s.rig.rotation.x-=.23),s.rig.rotation.z=d*.055;const p=s.bodyScale*(.56+.44*i.birth);s.rig.scale.set(p,p*(1+a-(u?.22:0)+(i.action==="summon"?.17*l:0)),p);const g=o*.18+.016;s.limbs.forEach((_,m)=>{_.rotation.x=Math.sin(this.time*6.8+m*2.32)*g}),s.organ.emissiveIntensity=i.prepared?.8+Math.sin(this.time*6)*.35:.34+d}for(let t=this.effects.length-1;t>=0;t--){const i=this.effects[t];i.age+=e,i.age>=i.duration?(Jd(i.mesh),this.effects.splice(t,1)):i.update(i.age/i.duration)}}removeActor(e){this.actors.get(e)?.model.dispose(),this.actors.delete(e)}reset(){this.actors.forEach((e,t)=>this.removeActor(t)),this.effects.forEach(e=>Jd(e.mesh)),this.effects.length=0,this.fresh=!0,this.selected=null,this.bounds={halfWidth:8,depth:16}}}class lh{constructor(e){this.host=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setClearColor(527370,1),this.renderer.outputColorSpace=un,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pu,this.renderer.domElement.setAttribute("aria-label","다가오는 감염체와 장전 동작을 보여 주는 3D 전투 화면"),this.host.append(this.renderer.domElement),this.renderer.domElement.addEventListener("pointerup",this.pickEnemy),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.scene.fog=new La(725262,.044),this.buildEnvironment(),this.buildActors(),this.buildShotEffectPools(),this.presentationDebug&&this.buildPresentationDebug(),this.resize(),window.addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",this.handleVisibilityChange),window.addEventListener("blur",this.handleBlur),window.addEventListener("focus",this.handleFocus),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(this.host)),this.audio.setActive(!this.paused),this.tick()}host;scene=new nm;legacyFloor=new ot;labArena;camera=new hn(43,1,.1,100);renderer=new Lx({antialias:!0,alpha:!1,powerPreference:"high-performance"});clock=new Wm;audio=new Ox;enemyActors=[0,1].map(()=>({id:"",model:ch(),targetZ:-6.1,fallen:!1,special:!1,x:0,posture:""}));firingStance="hip";holdingAim=!1;actorIndex=0;get actor(){return this.enemyActors[this.actorIndex]}get zombieModel(){return this.actor.model}get zombieTargetZ(){return this.actor.targetZ}set zombieTargetZ(e){this.actor.targetZ=e}get zombieFallen(){return this.actor.fallen}set zombieFallen(e){this.actor.fallen=e}get specialThreat(){return this.actor.special}set specialThreat(e){this.actor.special=e}onSelectTarget;pistolModel=jx();weaponHeatVisual=new ny(this.pistolModel.materials);magazineModel=Zx();muzzleFlash=new Io(16757578,0,7);cartridges=[];muzzleSmokePool=[];casingPool=[];attachmentVisuals={};attachmentVisualIds={};presentationDebug=new URLSearchParams(window.location.search).get("presentationDebug")==="1";debugBounds={grip:new Tn,magazineBody:new Tn,magazineFull:new Tn,magazineBase:new Tn,magazineFeed:new Tn};debugSmokeMarkers=[];debugOverlay;presentationState="대기";lastMagazineDiagnostic="아직 착좌하지 않음";lastSmokeDiagnostic="아직 발사하지 않음";magazineParentingDiagnostic="부모 전환 전";seatedMagazineLocalMatrix;layout=Yd(1280,720);baseAimQuaternion=new st;baseWeaponPosition=new P;elapsed=0;paused=document.hidden;windowBlurred=!1;animationInProgress=!1;resizeObserver;animationFrame=0;prototypeFlash=0;prototypeHeavyKick=!1;shotEffectSequence=0;playbackSpeed=1;firingSpeed=1;destroyed=!1;chamberCheckCleanup;destroy(){this.destroyed=!0,this.labArena?.reset(),this.chamberCheckCleanup?.(),cancelAnimationFrame(this.animationFrame),window.removeEventListener("resize",this.resize),window.visualViewport?.removeEventListener("resize",this.resize),document.removeEventListener("visibilitychange",this.handleVisibilityChange),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("focus",this.handleFocus),this.resizeObserver?.disconnect(),this.renderer.domElement.removeEventListener("pointerup",this.pickEnemy),this.debugOverlay?.remove(),this.audio.setActive(!1),this.scene.traverse(e=>{if(!(e instanceof nt))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),this.renderer.dispose()}setAudioPreferences(e){this.audio.setPreferences(e)}setPlaybackSpeed(e){this.playbackSpeed=Vx(e)}setExploring(e){for(const t of this.enemyActors)t.model.root.visible=!e&&!!t.id;this.pistolModel.root.visible=!e,this.magazineModel.root.visible=!e}isDestroyed(){return this.destroyed}setAttachments(e){for(const i of Object.keys(this.pistolModel.attachmentSockets)){const s=e[i],r=this.attachmentVisuals[i];if(this.attachmentVisualIds[i]!==s&&(r&&this.disposeObject(r),delete this.attachmentVisuals[i],delete this.attachmentVisualIds[i],s)){const a=Yx(s);i==="magazine"?(a.position.y=-.675,this.magazineModel.root.add(a)):this.pistolModel.attachmentSockets[i].add(a),this.attachmentVisuals[i]=a,this.attachmentVisualIds[i]=s}}const t=e.muzzle;this.pistolModel.muzzle.position.x=1.13+(t==="compensator"?.23:t?.38:0)}wait(e){return this.tween(e,()=>{})}setTestDistance(e,t){const i=2+5*Math.log2(1+e);t&&this.resetZombie(i),this.setZombie(i,1,1),this.aimPistolAtTarget(this.getZombieTarget())}setWeaponHeat(e,t=!1){this.weaponHeatVisual.setHeat(e,t)}resetTestScene(e){this.resetTestEffects(),this.setTestDistance(e,!0)}resetTestEffects(){this.prototypeFlash=0,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0;for(const e of[...this.muzzleSmokePool,...this.casingPool])e.active=!1,e.root.visible=!1;this.presentationState="탄창 편집"}showTestShot(e,t=!1,i=0){this.showGunFlash(e,this.getZombieTarget(),t),i>0&&this.animateExplosion(this.getZombieTarget(),i)}showGunFlash(e,t,i){this.presentationState=e,this.aimPistolAtTarget(t),this.prototypeFlash=.14,this.prototypeHeavyKick=i,this.muzzleFlash.intensity=8,this.spawnMuzzleSmoke(),this.ejectShellCasing()}getLabArena(){if(!this.labArena){this.labArena=new ry,this.legacyFloor.visible=!1;for(const e of this.enemyActors)e.model.root.visible=!1;this.scene.add(this.labArena.root),this.scene.fog=new La(1450017,.027),this.renderer.setClearColor(1450017,1),this.resize()}return this.labArena}resetLabScene(){this.getLabArena().reset(),this.resetTestEffects(),this.resetWeaponPose(),this.setWeaponHeat(0,!0)}setLabEnemies(e,t,i){const s=this.getLabArena();s.sync(e,t,i),t&&this.prototypeFlash<=0&&this.aimPistolAtTarget(s.target(t))}showLabShot(e,t,i=!1,s=0){const r=this.getLabArena();this.showGunFlash(t,r.target(e),i),r.shot(e,this.pistolModel.muzzle.getWorldPosition(new P),s)}showLabAction(e,t){this.labArena?.action(e,t,this.camera.position)}showLabBurst(e){this.labArena?.burst(e)}showTestVictory(){this.zombieFallen=!0,this.zombieModel.root.rotation.z=1.38,this.zombieModel.root.position.y=-.78}setZombie(e,t,i,s="normal",r=!1){this.zombieTargetZ=1.1-e*.72;const a=1+Math.min(i-1,10)*.025;this.zombieModel.root.scale.setScalar(a);const o=this.zombieModel.torso.material,l={contaminator:6771775,groundshaker:5983042,screecher:4018785,shieldCharger:4348268,frenzied:7356985,disruptor:5849966};o.color.setHex(l[s]??3163196),o.emissive.setHex(r?16734986:t<.35?3346701:528650),o.emissiveIntensity=r?.75:.32,this.specialThreat=!!l[s],this.zombieModel.threatHalo.visible=this.specialThreat,this.zombieModel.threatHalo.material.color.setHex(s==="contaminator"?10211914:s==="groundshaker"?16747084:6932479)}setEnemies(e,t,i){for(const[s,r]of this.enemyActors.entries()){const a=e.find(l=>l.lane===s);if(r.model.root.visible=!!a,!a)continue;this.actorIndex=s,r.id!==a.id&&this.resetZombie(a.state.distance),r.id=a.id,this.setZombie(a.state.distance,a.state.hp/a.state.maxHp,1,a.state.type,a.state.ignitedActions>0);const o=Nx(a.state);r.posture=a.state.behavior?.phase??"",o&&r.model.threatHalo.material.color.setHex(o.color),r.model.torso.rotation.x=r.posture==="guard"?-.1:r.posture==="windup"?.14:r.posture==="recovery"?.08:0,r.x=i?(s===0?-1:1)*(.78+a.state.distance*.075):0,r.model.root.position.x=r.x,r.model.threatHalo.visible=i&&a.id===t||r.special,i&&a.id===t&&!o&&r.model.threatHalo.material.color.setHex(13172557)}this.actorIndex=Math.max(0,this.enemyActors.findIndex(s=>s.id===t)),this.holdingAim&&!this.animationInProgress&&this.aimPistolAtTarget(this.getZombieTarget())}pickEnemy=e=>{const t=this.renderer.domElement.getBoundingClientRect(),i=new ye((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),s=new Xm;if(s.setFromCamera(i,this.camera),this.labArena){const a=this.labArena.pick(s);a&&this.onSelectTarget?.(a);return}const r=this.enemyActors.filter(a=>a.model.root.visible).map(a=>({actor:a,hit:s.intersectObject(a.model.root,!0)[0]})).filter(a=>a.hit).sort((a,o)=>a.hit.distance-o.hit.distance);r[0]&&this.onSelectTarget?.(r[0].actor.id)};async animateEnemyAdvance(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateAdvance(t)}finally{this.actorIndex=i}}}async animateEnemySpawn(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateSpawn(t)}finally{this.actorIndex=i}}}setQuickFiring(e){this.firingSpeed=e?2:1}async animateLoading(e,t=!1){if(this.holdingAim=!1,t){this.audio.prepare(),this.clearCartridges(),this.resetWeaponPose(),this.resetCameraPose(),this.setMagazineRounds(e),this.magazineModel.root.visible=!0,this.magazineModel.roundDisplay.visible=!1,this.attachMagazineAtSeat(),this.aimPistolAtTarget(this.getZombieTarget()),this.animationInProgress=!1,this.presentationState="사격 준비";return}this.presentationState="탄약 삽입",this.animationInProgress=!0,this.audio.prepare(),await this.animateWeaponToReloadPose(),this.clearCartridges();const i=this.magazineModel.root;i.parent!==this.scene&&this.scene.attach(i),this.magazineModel.roundDisplay.visible=!0,this.setMagazineRounds([]),i.visible=!0,await this.animateMagazinePresentation();for(let p=0;p<e.length;p+=1){const g=e[p];if(!g)continue;const _=Zd(g,this.layout.cartridgeScale);_.position.copy(this.layout.magazineLoad).add(new P(.16,.98,.02)),_.rotation.z=-.04,this.scene.add(_),this.cartridges.push(_),await this.gunTween(vt.roundInsert,m=>{const h=this.easeOutBack(m);_.position.y=at.lerp(this.layout.magazineLoad.y+.98,this.layout.magazineLoad.y+.49,h),_.position.x=at.lerp(this.layout.magazineLoad.x+.16,this.layout.magazineLoad.x+.02,h),_.rotation.z=at.lerp(-.04,-.12,h),this.camera.position.y=this.layout.cameraPosition.y-Math.sin(m*Math.PI)*.018}),this.audio.insertRound(g,p),await this.gunWait(vt.roundSettle),_.visible=!1,this.setMagazineRounds(e.slice(0,p+1))}this.camera.position.y=this.layout.cameraPosition.y;const s=i.position.clone();await this.gunTween(vt.magazineInspectMove,p=>{const g=this.easeInOut(p);i.position.lerpVectors(s,this.layout.magazineInspect,g),i.rotation.set(at.lerp(-.04,.015,g),at.lerp(.02,-.08,g),at.lerp(-.12,.035,g))}),await this.gunTween(vt.magazineInspectHold,p=>{this.presentationState="탄창 확인",i.rotation.y=-.08+Math.sin(p*Math.PI)*.11,i.position.y=this.layout.magazineInspect.y+Math.sin(p*Math.PI)*.025});const r=i.position.clone(),a=i.quaternion.clone(),o=this.pistolModel.root.position.clone(),l=this.pistolModel.root.quaternion.clone(),c=new st().setFromEuler(new At(-.02,-.04,-.08)),d=i.scale.x,u=this.layout.pistolScale*this.layout.insertionScaleFactor;if(await this.gunTween(vt.magazineApproach,p=>{this.presentationState="탄창 접근";const g=this.easeInOut(p);this.pistolModel.root.position.lerpVectors(o,this.layout.weaponInsertion,g),_n(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.slerpQuaternions(l,c,g),this.pistolModel.root.scale.setScalar(at.lerp(this.layout.pistolScale,u,g)),this.pistolModel.root.updateMatrixWorld(!0);const _=this.getMagazineInsertionPose(Yn.magazineApproachDistance,u);i.position.lerpVectors(r,_.position,g),i.quaternion.slerpQuaternions(a,_.quaternion,g),i.scale.setScalar(at.lerp(d,u,g))}),this.magazineModel.roundDisplay.visible=!1,await this.gunTween(vt.magazineSeat,p=>{this.presentationState="탄창 착좌",this.pistolModel.root.position.y=this.layout.weaponInsertion.y+Math.sin(p*Math.PI)*.035,_n(this.pistolModel.root.position,this.layout),this.pistolModel.root.updateMatrixWorld(!0);const g=this.getMagazineInsertionPose(at.lerp(Yn.magazineApproachDistance,0,this.easeOutBack(p)),u);i.position.copy(g.position),i.quaternion.copy(g.quaternion)}),this.attachMagazineAtSeat(),this.magazineModel.roundDisplay.visible=!1,!this.isMagazineSeated())throw new Error("탄창이 실제 착좌 기준점에 도달하지 못했습니다.");this.presentationState="탄창 착좌 완료",this.captureMagazineDiagnostic(),this.audio.magazineSeat(),this.presentationDebug&&await this.wait(800),await this.gunWait(vt.magazineSeatingPause),await this.animateChamber();const f=e[0];if(!f)throw new Error("약실 확인에 사용할 탄약이 없습니다.");await this.animateChamberCheck(f),!this.destroyed&&(this.captureMagazineDiagnostic(),await this.animateAimSequence(u),this.clearCartridges(),this.animationInProgress=!1,this.presentationState="사격 준비")}async animateShot(e,t=0){this.presentationState=`발사 · ${Tt[e].name}`,this.animationInProgress=!0;const i=Tt[e],s=this.getZombieTarget();this.aimPistolAtTarget(s),this.pistolModel.root.updateMatrixWorld(!0);const r=this.createProjectile(e),a=new P;this.pistolModel.muzzle.getWorldPosition(a),r.position.copy(a),this.scene.add(r),this.muzzleFlash.color.setHex(i.color),this.muzzleFlash.intensity=Tt[e].recoil>=3?10:7.5,this.spawnMuzzleSmoke(),this.ejectShellCasing(),this.audio.shot(e);const o=Yn.slideTravel*(Tt[e].recoil>=3?1.12:1);await this.gunTween(vt.shotTravel,d=>{const u=Math.min(d*1.55,1);r.position.lerpVectors(a,s,u*u),this.pistolModel.slide.position.x=-o*Math.sin(Math.min(d*2.2,1)*Math.PI);const f=Math.sin(Math.min(d*1.7,1)*Math.PI),p=new st().setFromAxisAngle(new P(0,0,1),Yn.weaponRecoil*f),g=new P(1,0,0).applyQuaternion(this.baseAimQuaternion);this.pistolModel.root.quaternion.copy(this.baseAimQuaternion).multiply(p),this.pistolModel.root.position.copy(this.baseWeaponPosition).addScaledVector(g,-.075*f),_n(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.camera.position.x=Math.sin(d*Math.PI*7)*Yn.cameraShake*(1-d),this.muzzleFlash.intensity=8*Math.max(0,1-d*4)}),this.disposeObject(r),this.audio.impact(e),t>0&&this.audio.explosion(),await Promise.all([this.animateImpact(e,s),this.animateHitReaction(e),...t>0?[this.animateExplosion(s,t)]:[]]);const l=this.pistolModel.root.position.clone(),c=this.pistolModel.root.quaternion.clone();await this.gunTween(vt.shotSettle,d=>{const u=this.easeInOut(d);this.pistolModel.root.position.lerpVectors(l,this.baseWeaponPosition,u),_n(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(c,this.baseAimQuaternion,u)}),this.camera.position.x=this.layout.cameraPosition.x,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0,this.animationInProgress=!1,this.presentationState="발사 후 연기 잔류"}async animateMagazineDiscard(){this.holdingAim=!1,this.presentationState="탄창 배출",this.animationInProgress=!0;const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0),e.parent!==this.scene&&this.scene.attach(e),this.magazineModel.roundDisplay.visible=!1;const t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=t.clone().add(new P(-.04,-.18,.12)),a=i.clone().multiply(new st().setFromEuler(new At(.06,.02,-.08)));this.audio.magazineRelease(),await this.gunTween(vt.magazineRelease,c=>{const d=this.easeInOut(c);e.position.lerpVectors(t,r,d),e.quaternion.slerpQuaternions(i,a,d)}),this.presentationState="탄창 폐기";const o=r.clone().add(new P(-.72,-.82,.62)),l=a.clone().multiply(new st().setFromEuler(new At(1.35,-.28,-.72)));await this.gunTween(vt.magazineDiscard,c=>{const d=c*c;e.position.lerpVectors(r,o,d),e.quaternion.slerpQuaternions(a,l,c),e.scale.setScalar(at.lerp(s,s*.9,c))}),e.visible=!1,e.position.copy(this.layout.magazineLoad),e.rotation.set(-.04,.02,-.12),e.scale.setScalar(this.layout.magazineScale),this.setMagazineRounds([]),await this.animateWeaponToReloadPose(),this.animationInProgress=!1,this.presentationState="탄창 폐기 완료"}async animateAdvance(e){this.audio.growl(),await this.animateDistanceChange(e)}async animateDistanceChange(e){const t=this.zombieModel.root.position.z,i=1.1-e*.72;await this.tween(vt.advance,s=>{this.zombieModel.root.position.z=at.lerp(t,i,this.easeInOut(s)),this.zombieModel.root.position.x=this.actor.x+Math.sin(s*Math.PI*4)*.07}),this.zombieModel.root.position.x=this.actor.x,this.zombieTargetZ=i}async animateReacquisition(e,t=1){this.presentationState="재조준",this.animationInProgress=!0;const i=(e?1:.25)*t,s=this.baseWeaponPosition.clone(),r=s.clone().add(new P(-.025-i*.025,.015,0)),a=this.baseAimQuaternion.clone().multiply(new st().setFromAxisAngle(new P(0,0,1),Yn.weaponRecoil*(.18+i*.22))),o=$x(e?2:0);this.pistolModel.root.position.copy(r),this.pistolModel.root.quaternion.copy(a),await this.gunTween(o,l=>{const c=this.easeInOut(l);this.pistolModel.root.position.lerpVectors(r,s,c),_n(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(a,this.baseAimQuaternion,c)}),this.animationInProgress=!1,this.presentationState="재조준 완료"}async animateDeath(){this.zombieFallen=!0,this.audio.death(),await this.tween(vt.death,e=>{const t=this.easeInOut(e);this.zombieModel.root.rotation.z=t*1.38,this.zombieModel.root.rotation.x=t*-.25,this.zombieModel.root.position.y=-t*.78,this.zombieModel.leftArm.rotation.x=.9-t*.8,this.zombieModel.rightArm.rotation.x=1.05-t*1.05})}async animateSpawn(e){this.zombieFallen=!0;const t=this.zombieModel.root;t.visible=!0,t.rotation.set(0,0,0),t.position.set(this.actor.x,-.9,1.1-e*.72),await this.tween(vt.spawn,i=>{t.position.y=at.lerp(-.9,0,this.easeOutBack(i))}),this.zombieTargetZ=t.position.z,this.zombieFallen=!1}resetZombie(e){this.zombieTargetZ=1.1-e*.72,this.zombieFallen=!1,this.zombieModel.root.visible=!0,this.zombieModel.root.rotation.set(0,0,0),this.zombieModel.root.position.set(0,0,this.zombieTargetZ),this.zombieModel.leftArm.rotation.x=.9,this.zombieModel.rightArm.rotation.x=1.05}buildActors(){for(const t of this.enemyActors)t.model.root.position.z=t.targetZ,t.model.root.visible=!1,this.scene.add(t.model.root);this.pistolModel.root.position.copy(this.layout.weaponRest),this.pistolModel.root.rotation.set(-.02,-.04,-.08);const e=new Io(14741223,2.2,4.5);e.position.set(.2,1.25,1.2),this.pistolModel.root.add(e),this.muzzleFlash.position.set(0,0,0),this.pistolModel.muzzle.add(this.muzzleFlash),this.scene.add(this.pistolModel.root),this.scene.add(this.magazineModel.root),this.attachMagazineAtSeat()}buildEnvironment(){this.scene.add(this.legacyFloor),this.scene.add(new Xu(10401701,526856,1.3));const e=new Yu(14155745,2.35);e.position.set(-3,7,4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const t=new Io(9240402,1.5,16);t.position.set(2.5,1.8,-5),this.scene.add(t);const i=new rt({color:1054483,roughness:.95,metalness:.05}),s=new nt(new Wi(28,35),i);s.rotation.x=-Math.PI/2,s.position.set(0,-.9,-5),s.receiveShadow=!0,this.legacyFloor.add(s);const r=new Dt({color:2372907,transparent:!0,opacity:.68});for(let c=0;c<8;c+=1){const d=new nt(new Wi(.025,18),r);d.rotation.x=-Math.PI/2,d.position.set((c-3.5)*1.4,-.892,-6),this.legacyFloor.add(d)}for(let c=0;c<12;c+=1){const d=new nt(new Wi(12,.018),r);d.rotation.x=-Math.PI/2,d.position.set(0,-.89,2-c*1.5),this.legacyFloor.add(d)}const a=new rt({color:1054740,roughness:1}),o=new nt(new ut(.3,5,24),a);o.position.set(-5.6,1.4,-5);const l=o.clone();l.position.x=5.6,this.legacyFloor.add(o,l)}async animateChamber(){const e=this.pistolModel.slide;this.presentationState="슬라이드 후퇴",this.audio.slidePull(),await this.gunTween(vt.slidePull,t=>{e.position.x=at.lerp(0,-.34,this.easeInOut(t))}),await this.gunWait(vt.slideHold),this.presentationState="슬라이드 후방 정지",this.audio.slideRelease(),this.presentationState="슬라이드 전진",await this.gunTween(vt.slideRelease,t=>{e.position.x=at.lerp(-.34,0,this.easeOutBack(t))}),e.position.x=0}async animateChamberCheck(e){const t=this.pistolModel.root,i=this.pistolModel.slide,s=t.position.clone(),r=t.quaternion.clone(),a=t.scale.clone(),o=i.position.clone(),l=this.camera.position.clone(),c=this.camera.quaternion.clone(),d=s.clone().add(new P(this.layout.mode==="portrait"?-.16:-.18,this.layout.mode==="portrait"?.18:.16,this.layout.mode==="portrait"?.72:.34));_n(d,this.layout);const u=r.clone().multiply(new st().setFromEuler(new At(.32,-.065,.045))),f=Zd(e,.62);f.name="chamberedRoundInspection",f.rotation.z=-Math.PI/2,this.pistolModel.chamberRoundSeat.add(f);let p=!1;const g=()=>{p||(p=!0,t.position.copy(s),t.quaternion.copy(r),t.scale.copy(a),i.position.copy(o),this.camera.position.copy(l),this.camera.quaternion.copy(c),this.disposeObject(f),this.chamberCheckCleanup===g&&(this.chamberCheckCleanup=void 0))};this.chamberCheckCleanup=g;try{if(this.presentationState="약실 확인",await this.gunTween(vt.chamberCheckMove,_=>{if(p)return;const m=this.easeInOut(_);t.position.lerpVectors(s,d,m),t.quaternion.slerpQuaternions(r,u,m),i.position.x=at.lerp(o.x,-Yn.chamberCheckSlideTravel,m)}),p||(await this.gunWait(vt.chamberCheckHold),p))return;await this.gunTween(vt.chamberCheckReturn,_=>{if(p)return;const m=this.easeInOut(_);t.position.lerpVectors(d,s,m),t.quaternion.slerpQuaternions(u,r,m),i.position.x=at.lerp(-Yn.chamberCheckSlideTravel,o.x,m)})}finally{g()}}resetCameraPose(){this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget)}async animateMagazinePresentation(){const e=this.magazineModel.root,t=this.layout.magazineLoad.clone(),i=t.clone().add(new P(-.32,-.78,.16)),s=new st().setFromEuler(new At(-.04,.02,-.12)),r=s.clone().multiply(new st().setFromEuler(new At(-.08,.08,-.24)));e.position.copy(i),e.quaternion.copy(r),e.scale.setScalar(this.layout.magazineScale*.9),this.presentationState="탄창 꺼내기",await this.gunTween(vt.magazinePresent,a=>{const o=this.easeOutBack(a);e.position.lerpVectors(i,t,o),e.quaternion.slerpQuaternions(r,s,o),e.scale.setScalar(at.lerp(this.layout.magazineScale*.9,this.layout.magazineScale,o))}),e.position.copy(t),e.quaternion.copy(s),e.scale.setScalar(this.layout.magazineScale)}async animateAimSequence(e){const t=this.pistolModel.root,i=t.position.clone(),s=t.quaternion.clone(),r=t.scale.x,a=this.getZombieTarget();t.scale.setScalar(this.layout.pistolScale),this.aimPistolAtTarget(a);const o=this.baseWeaponPosition.clone(),l=this.baseAimQuaternion.clone();t.position.copy(i),t.quaternion.copy(s),t.scale.setScalar(r);const c=o.clone().add(new P(-.09,.075,.035));_n(c,this.layout,this.baseWeaponPosition);const d=l.clone().multiply(new st().setFromEuler(new At(0,-.025,.055)));this.presentationState="대략 조준",await this.gunTween(vt.roughAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(i,c,f),_n(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(s,d,f),t.scale.setScalar(at.lerp(e,this.layout.pistolScale,f)),this.camera.position.copy(this.layout.cameraPosition).add(new P(-.025*Math.sin(f*Math.PI),.014*Math.sin(f*Math.PI),-.035*Math.sin(f*Math.PI))),this.camera.lookAt(this.layout.cameraTarget)}),this.presentationState="정밀 조준",await this.gunTween(vt.preciseAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(c,o,f),_n(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(d,l,f);const p=1-f;this.camera.position.copy(this.layout.cameraPosition).add(new P(-.018*p,.008*p,-.025*p)),this.camera.lookAt(this.layout.cameraTarget)}),this.aimPistolAtTarget(a),this.resetCameraPose()}buildShotEffectPools(){for(let e=0;e<$t.smokePoolSize;e+=1){const t=new ot;t.name=`muzzleSmoke${e}`;const i=new Qn(1,6,5),s=new Dt({color:14870756,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),r=[new P(0,0,0),new P(.62,.35,.28),new P(1.05,.8,-.24)];for(let a=0;a<r.length;a+=1){const o=new nt(i,s);o.renderOrder=20,o.position.copy(r[a]??new P),o.scale.setScalar(1-a*.18),t.add(o)}t.visible=!1,this.scene.add(t),this.muzzleSmokePool.push({root:t,material:s,velocity:new P,age:0,baseScale:1,active:!1})}for(let e=0;e<$t.casingPoolSize;e+=1){const t=new ot,i=new rt({color:13082699,roughness:.3,metalness:.82,transparent:!0}),s=new rt({color:3747096,roughness:.48,metalness:.45,transparent:!0}),r=new nt(new Zt(.043,.048,.18,8),i),a=new nt(new Zt(.054,.054,.018,8),i),o=new nt(new Zt(.034,.034,.006,8),s);a.position.y=-.096,o.position.y=.093,r.castShadow=!0,a.castShadow=!0,t.add(r,a,o),t.visible=!1,this.scene.add(t),this.casingPool.push({root:t,materials:[i,s],velocity:new P,angularVelocity:new P,age:0,active:!1})}}buildPresentationDebug(){const e=document.createElement("pre");e.className="presentation-debug",e.dataset.testid="presentation-debug",e.setAttribute("aria-label","프레젠테이션 진단 정보"),this.host.append(e),this.debugOverlay=e;const t=(s,r,a)=>{const o=new Dt({color:a,depthTest:!1,toneMapped:!1}),l=new nt(r,o);l.userData.presentationDebug=!0,l.renderOrder=1e3,s.add(l)};t(this.pistolModel.magazineSeatAnchor,new xi(.085,.018,8,20),65365),t(this.magazineModel.magazineInsertAnchor,new ll(.055),16719925),t(this.pistolModel.muzzle,new Qn(.052,10,8),65535),t(this.pistolModel.ejectionPort,new ut(.085,.085,.085),16776960),t(this.pistolModel.root,new jm(.25).geometry,16777215),t(this.magazineModel.root,new Zi(.048,0),16743167);const i=[65365,16719925,16743167,5609983,16750848];Object.values(this.debugBounds).forEach((s,r)=>{const a=new qm(s,i[r]??16777215);a.userData.presentationDebug=!0,a.renderOrder=999;const o=a.material;o.depthTest=!1,o.transparent=!0,o.opacity=.82,this.scene.add(a)});for(let s=0;s<this.muzzleSmokePool.length;s+=1){const r=new nt(new Qn(.07,8,6),new Dt({color:16711935,depthTest:!1,toneMapped:!1}));r.name=`smokeDebugMarker${s}`,r.userData.presentationDebug=!0,r.visible=!1,r.renderOrder=1001,this.scene.add(r),this.debugSmokeMarkers.push(r)}}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}isDescendantOf(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parent}return!1}measureVisibleBounds(e,t){this.scene.updateMatrixWorld(!0);const i=new Tn().makeEmpty(),s=t?t.matrixWorld.clone().invert():void 0;return e.traverse(r=>{if(!(r instanceof nt)||r.userData.presentationDebug||!this.isEffectivelyVisible(r))return;r.geometry.computeBoundingBox();const a=r.geometry.boundingBox;if(a)for(const o of[a.min.x,a.max.x])for(const l of[a.min.y,a.max.y])for(const c of[a.min.z,a.max.z]){const d=new P(o,l,c).applyMatrix4(r.matrixWorld);s&&d.applyMatrix4(s),i.expandByPoint(d)}}),i}formatVector(e){return`${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)}`}formatBounds(e){return e.isEmpty()?"표시 안 됨":`X[${e.min.x.toFixed(3)}, ${e.max.x.toFixed(3)}] Y[${e.min.y.toFixed(3)}, ${e.max.y.toFixed(3)}] Z[${e.min.z.toFixed(3)}, ${e.max.z.toFixed(3)}]`}captureMagazineDiagnostic(){const e=this.measureVisibleBounds(this.pistolModel.gripBody,this.pistolModel.grip),t=this.measureVisibleBounds(this.magazineModel.body,this.pistolModel.grip),i=this.measureVisibleBounds(this.magazineModel.root,this.pistolModel.grip),s=this.measureVisibleBounds(this.magazineModel.basePlate,this.pistolModel.grip),r=this.measureVisibleBounds(this.magazineModel.feedEnd,this.pistolModel.grip),a=Math.max(0,e.min.y-t.min.y),o=t.getCenter(new P).x-e.getCenter(new P).x,l=t.getCenter(new P).z-e.getCenter(new P).z,c=[];this.scene.traverse(d=>{d.name==="magazineRoot"&&c.push(d)}),this.lastMagazineDiagnostic=[`손잡이 축 손잡이 ${this.formatBounds(e)}`,`손잡이 축 탄창 몸체 ${this.formatBounds(t)}`,`손잡이 축 탄창 전체 ${this.formatBounds(i)}`,`손잡이 축 바닥판 ${this.formatBounds(s)}`,`손잡이 축 급탄부 ${this.formatBounds(r)}`,`몸체 하단 돌출 ${a.toFixed(4)} · 중심 X/Z 오차 ${o.toFixed(4)}/${l.toFixed(4)}`,`${this.magazineParentingDiagnostic} · 슬라이드 중 상대 변형 ${this.getSeatedMagazineLocalDrift()}`,`월드 손잡이 ${this.formatBounds(this.measureVisibleBounds(this.pistolModel.gripBody))}`,`월드 탄창 몸체 ${this.formatBounds(this.measureVisibleBounds(this.magazineModel.body))}`,`탄창 UUID ${this.magazineModel.root.uuid} · 장면 내 magazineRoot ${c.length}개`].join(`
`)}captureSmokeDiagnostic(e){this.scene.updateMatrixWorld(!0);const t=e.root.getWorldPosition(new P),i=t.clone().project(this.camera),s=this.renderer.domElement.clientWidth,r=this.renderer.domElement.clientHeight,a=(i.x*.5+.5)*s,o=(-i.y*.5+.5)*r,l=this.camera.position.distanceTo(t),c=r/(2*Math.tan(at.degToRad(this.camera.fov)/2)*Math.max(l,.001)),d=e.root.scale.x*2*c;this.lastSmokeDiagnostic=[`월드 ${this.formatVector(t)}`,`NDC ${this.formatVector(i)} · 화면 ${a.toFixed(1)}, ${o.toFixed(1)} px`,`추정 지름 ${d.toFixed(1)} px · 불투명도 ${e.material.opacity.toFixed(3)} · 나이 ${(e.age*1e3).toFixed(0)} ms`,`활성 장면 하위 ${this.isDescendantOf(e.root,this.scene)} · 유효 표시 ${this.isEffectivelyVisible(e.root)} · 카메라 레이어 ${!!(e.root.layers.mask&this.camera.layers.mask)}`].join(`
`)}updatePresentationDebug(){if(!this.presentationDebug||!this.debugOverlay)return;this.debugBounds.grip.copy(this.measureVisibleBounds(this.pistolModel.gripBody)),this.debugBounds.magazineBody.copy(this.measureVisibleBounds(this.magazineModel.body)),this.debugBounds.magazineFull.copy(this.measureVisibleBounds(this.magazineModel.root)),this.debugBounds.magazineBase.copy(this.measureVisibleBounds(this.magazineModel.basePlate)),this.debugBounds.magazineFeed.copy(this.measureVisibleBounds(this.magazineModel.feedEnd));const e=this.pistolModel.magazineSeatAnchor.getWorldPosition(new P),t=this.magazineModel.magazineInsertAnchor.getWorldPosition(new P),i=this.pistolModel.magazineSeatAnchor.getWorldQuaternion(new st),s=this.magazineModel.magazineInsertAnchor.getWorldQuaternion(new st);let r=0,a;this.muzzleSmokePool.forEach((o,l)=>{const c=this.debugSmokeMarkers[l];c&&(c.visible=o.active,o.active&&c.position.copy(o.root.position)),o.active&&(r+=1,a??=o)}),a&&a.age<.08&&this.captureSmokeDiagnostic(a),this.debugOverlay.dataset.enemyDepth=this.zombieModel.root.position.z.toFixed(3),this.debugOverlay.textContent=["프레젠테이션 진단 모드","초록 고리=착좌 · 빨강 팔면체=삽입 · 청록=총구 · 노랑=배출구 · 자홍=연기",`상태 ${this.presentationState}`,`앵커 거리 ${e.distanceTo(t).toFixed(5)} · 회전차 ${at.radToDeg(i.angleTo(s)).toFixed(3)}°`,`탄창 부모 ${this.magazineModel.root.parent?.name||"(이름 없음)"} · 활성 연기 ${r}`,"","[최근 착좌 측정]",this.lastMagazineDiagnostic,"","[최근 연기 측정]",this.lastSmokeDiagnostic].join(`
`)}spawnMuzzleSmoke(){const e=this.muzzleSmokePool.find(l=>!l.active)??this.muzzleSmokePool[0];if(!e)return;const t=new P,i=new st,s=new P;this.pistolModel.muzzle.getWorldPosition(t),this.pistolModel.muzzle.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.07),a=new P(1,0,0).applyQuaternion(i).normalize(),o=new P(0,0,1).applyQuaternion(i).normalize();e.root.position.copy(t).addScaledVector(a,$t.smokeMuzzleOffset*s.x),e.root.quaternion.copy(i),e.velocity.copy(a).multiplyScalar($t.smokeForwardSpeed).addScaledVector(new P(0,1,0),$t.smokeUpSpeed).addScaledVector(o,$t.smokeOutwardSpeed+r),e.baseScale=Math.max(s.x,.72)*$t.smokeInitialScale,e.root.scale.setScalar(e.baseScale),e.material.opacity=$t.smokeInitialOpacity,e.age=0,e.active=!0,e.root.visible=!0}ejectShellCasing(){const e=this.casingPool.find(o=>!o.active)??this.casingPool[0];if(!e)return;const t=new P,i=new st,s=new P;this.pistolModel.ejectionPort.getWorldPosition(t),this.pistolModel.ejectionPort.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.12),a=new P(-.28+r*.35,$t.casingUpSpeed+r,$t.casingOutwardSpeed+r*.45);e.root.position.copy(t),e.root.quaternion.copy(i).multiply(new st().setFromEuler(new At(r,0,r*.6))),e.root.scale.setScalar(Math.max(s.x,.72)*$t.casingScale),e.velocity.copy(a.applyQuaternion(i)),e.angularVelocity.set(10.5+r*8,15.5-r*7,8.5+r*5),e.materials.forEach(o=>{o.opacity=1}),e.age=0,e.active=!0,e.root.visible=!0,this.shotEffectSequence+=1}effectVariation(e,t){return Math.sin((e+1)*12.9898)*t}updateShotEffects(e){const t=e*this.playbackSpeed*this.firingSpeed;for(const i of this.muzzleSmokePool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/($t.smokeLifetime/1e3),1);i.root.position.addScaledVector(i.velocity,t),i.root.scale.setScalar(i.baseScale*(1+$t.smokeExpansion*this.easeInOut(s)));const r=at.clamp((s-$t.smokeFadeDelay)/(1-$t.smokeFadeDelay),0,1);i.material.opacity=$t.smokeInitialOpacity*Math.pow(1-r,1.25),s>=1&&(i.active=!1,i.root.visible=!1)}for(const i of this.casingPool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/($t.casingLifetime/1e3),1);i.velocity.y-=$t.casingGravity*t,i.root.position.addScaledVector(i.velocity,t),i.root.rotateX(i.angularVelocity.x*t),i.root.rotateY(i.angularVelocity.y*t),i.root.rotateZ(i.angularVelocity.z*t);const r=at.clamp((1-s)*5,0,1);i.materials.forEach(a=>{a.opacity=r}),s>=1&&(i.active=!1,i.root.visible=!1)}}createProjectile(e){const t=new ot,i=Tt[e].color,s=Tt[e].recoil>=3?.065:.042,r=new nt(new Qn(s,7,7),new Dt({color:i}));if(t.add(r),Tt[e].actionShock>0||Tt[e].wound>0){const a=new nt(new Zt(s*.35,s,Tt[e].actionShock>0?.85:.42,6),new Dt({color:i,transparent:!0,opacity:.68}));a.rotation.x=Math.PI/2,a.position.z=.3,t.add(a)}return t}async animateExplosion(e,t){const i=new ot;i.position.copy(e);const s=new Dt({color:16755778,transparent:!0,opacity:.8,depthWrite:!1}),r=new nt(new Qn(.2,16,12),s),a=new Dt({color:16766603,transparent:!0,opacity:1,side:An,depthWrite:!1}),o=new nt(new Xa(.26,.32,32),a);o.quaternion.copy(this.camera.quaternion),i.add(r,o),this.scene.add(i);const l=1+Math.min(2,t/8);await this.gunTween(360,c=>{r.scale.setScalar(1+c*l*3),o.scale.setScalar(1+c*l*5),s.opacity=.8*(1-c)**2,a.opacity=1-c}),this.disposeObject(i)}async animateImpact(e,t){const i=new ot;i.position.copy(t);const s=Tt[e].color,r=Tt[e].recoil>=3?7:Tt[e].wound>0?5:3,a=[];for(let o=0;o<r;o+=1){const l=Tt[e].wound>0?new Qn(.045,5,4):new dl(.04),c=new Dt({color:s,transparent:!0,opacity:.9}),d=new nt(l,c);d.userData.direction=new P(Math.cos(o*2.4),Math.sin(o*1.8),Math.sin(o)*.4).normalize(),a.push(d),i.add(d)}this.scene.add(i),await this.gunTween(vt.impact,o=>{for(const l of a){const c=l.userData.direction;l.position.copy(c).multiplyScalar(o*(Tt[e].recoil>=3?.42:.25)),l.material.opacity=1-o}}),this.disposeObject(i)}async animateHitReaction(e){const t=Yn.hitLean*(Tt[e].recoil>=3?1.5:1);await this.gunTween(vt.hitReaction,i=>{const s=Math.sin(i*Math.PI);this.zombieModel.root.rotation.z=s*t,this.zombieModel.root.position.x=this.actor.x-s*t,this.zombieModel.head.rotation.x=s*.12}),this.zombieModel.root.rotation.z=0,this.zombieModel.root.position.x=this.actor.x,this.zombieModel.head.rotation.x=0}clearCartridges(){for(const e of this.cartridges)this.disposeObject(e);this.cartridges.length=0}setMagazineRounds(e){for(let t=0;t<this.magazineModel.witnessRounds.length;t+=1){const i=this.magazineModel.witnessRounds[t],s=e[t];if(!i||(i.visible=!!s,!s))continue;const r=i.material;r.color.setHex(Tt[s].color),r.emissive.setHex(Tt[s].color),r.emissiveIntensity=Tt[s].wound>0?.32:.12,i.userData.ammoType=s,i.userData.sequenceIndex=t}}getMagazineInsertionPose(e,t){this.pistolModel.root.updateMatrixWorld(!0),this.magazineModel.magazineInsertAnchor.updateMatrix();const i=new P,s=new st;this.pistolModel.magazineSeatAnchor.getWorldPosition(i),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(s);const r=new P(0,-1,0).applyQuaternion(s);i.addScaledVector(r,e*t);const o=new yt().compose(i,s,new P(t,t,t)).multiply(this.magazineModel.magazineInsertAnchor.matrix.clone().invert()),l=new P,c=new P;return o.decompose(l,s,c),{position:l,quaternion:s}}attachMagazineAtSeat(){const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0);const t=e.getWorldPosition(new P),i=e.getWorldQuaternion(new st);this.pistolModel.magazineSeatAnchor.attach(e),this.magazineModel.magazineInsertAnchor.updateMatrix(),this.magazineModel.magazineInsertAnchor.matrix.clone().invert().decompose(e.position,e.quaternion,e.scale),this.pistolModel.root.updateMatrixWorld(!0);const r=e.getWorldPosition(new P),a=e.getWorldQuaternion(new st);this.magazineParentingDiagnostic=`부모 전환 위치 점프 ${t.distanceTo(r).toFixed(6)} · 회전 점프 ${at.radToDeg(i.angleTo(a)).toFixed(6)}°`,this.seatedMagazineLocalMatrix=e.matrix.clone()}getSeatedMagazineLocalDrift(){if(!this.seatedMagazineLocalMatrix)return"측정 전";this.magazineModel.root.updateMatrix();const e=new P,t=new st,i=new P,s=new P,r=new st,a=new P;return this.magazineModel.root.matrix.decompose(e,t,i),this.seatedMagazineLocalMatrix.decompose(s,r,a),`${e.distanceTo(s).toFixed(6)} / ${at.radToDeg(t.angleTo(r)).toFixed(6)}° / ${i.distanceTo(a).toFixed(6)}`}isMagazineSeated(){if(this.magazineModel.root.parent!==this.pistolModel.magazineSeatAnchor)return!1;const e=new P,t=new P,i=new st,s=new st;return this.pistolModel.magazineSeatAnchor.getWorldPosition(e),this.magazineModel.magazineInsertAnchor.getWorldPosition(t),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(i),this.magazineModel.magazineInsertAnchor.getWorldQuaternion(s),e.distanceToSquared(t)<1e-6&&i.angleTo(s)<1e-6&&this.magazineModel.root.scale.distanceToSquared(new P(1,1,1))<1e-6}getZombieTarget(){return this.labArena?this.labArena.target():this.zombieModel.root.position.clone().add(new P(0,1.05,.15))}aimPistolAtTarget(e){const t=this.pistolModel.root;if(this.holdingAim=!0,this.firingStance==="aimed"){const i=this.layout.cameraPosition,r=(this.layout.weaponAim.z-i.z)/(e.z-i.z);t.position.lerpVectors(i,e,r),t.position.y-=.85*this.layout.pistolScale}else t.position.copy(this.layout.weaponAim);t.quaternion.copy(Dc(t.position,e));for(let i=0;i<4;i+=1){t.updateMatrixWorld(!0);const s=new P;this.pistolModel.muzzle.getWorldPosition(s);const r=new P(1,0,0).applyQuaternion(t.quaternion).normalize(),a=e.clone().sub(s).normalize(),o=new st().setFromUnitVectors(r,a);t.quaternion.premultiply(o).normalize()}t.updateMatrixWorld(!0),this.baseAimQuaternion.copy(t.quaternion),this.baseWeaponPosition.copy(t.position)}disposeObject(e){e.removeFromParent(),e.traverse(t=>{if(!(t instanceof nt))return;t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.dispose())})}resetWeaponPose(){this.holdingAim=!1,this.chamberCheckCleanup?.(),this.pistolModel.root.position.copy(this.layout.weaponRest),_n(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.setFromEuler(new At(-.02,-.04,-.08)),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.pistolModel.slide.position.set(0,0,0)}async animateWeaponToReloadPose(){const e=this.pistolModel.root,t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=new st().setFromEuler(new At(-.02,-.04,-.08));t.distanceToSquared(this.layout.weaponRest)<1e-6&&i.angleTo(r)<1e-4&&Math.abs(s-this.layout.pistolScale)<1e-4||(this.presentationState="재장전 자세 전환",await this.gunTween(vt.weaponReloadTransition,o=>{const l=this.easeInOut(o);e.position.lerpVectors(t,this.layout.weaponRest,l),_n(e.position,this.layout),e.quaternion.slerpQuaternions(i,r,l),e.scale.setScalar(at.lerp(s,this.layout.pistolScale,l))})),this.resetWeaponPose()}resize=()=>{if(this.destroyed)return;const e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;const i=Wx(),s=ah(i.width,i.height);this.layout=Yd(e,t,s),this.labArena&&(this.layout.pistolScale*=.76,this.layout.cameraPosition.y=2.75,this.layout.cameraTarget.y=.64),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.camera.aspect=Math.max(e,1)/Math.max(t,1),this.camera.fov=this.layout.cameraFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.labArena?.resize(this.camera),qx(this.layout,this.camera,this.pistolModel.stageAnchor.position,this.magazineModel.stageAnchor.position,this.getZombieTarget(),this.labArena?{...oh,weaponAim:{x:.82,y:.95},weaponRest:{x:.82,y:.95}}:void 0),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.magazineModel.root.scale.setScalar(this.magazineModel.root.parent===this.pistolModel.magazineSeatAnchor?1:this.layout.magazineScale),this.animationInProgress||(this.holdingAim?this.aimPistolAtTarget(this.getZombieTarget()):this.pistolModel.root.position.copy(this.layout.weaponRest)),_n(this.pistolModel.root.position,this.layout,this.holdingAim?this.baseWeaponPosition:this.layout.weaponAim),this.renderer.setSize(e,t,!1)};handleVisibilityChange=()=>{this.updateActivity()};handleBlur=()=>{this.windowBlurred=!0,this.updateActivity()};handleFocus=()=>{this.windowBlurred=!1,this.updateActivity()};updateActivity(){this.paused=document.hidden||this.windowBlurred,this.audio.setActive(!this.paused),this.clock.getDelta()}tick=()=>{if(this.destroyed)return;const e=Math.min(this.clock.getDelta(),.05);if(this.paused||!this.host.isConnected){this.animationFrame=requestAnimationFrame(this.tick);return}if(this.elapsed+=e,this.updateShotEffects(e),this.labArena?.tick(e),this.weaponHeatVisual.update(e),this.prototypeFlash>0){this.prototypeFlash=Math.max(0,this.prototypeFlash-e);const t=this.prototypeFlash/.14;this.muzzleFlash.intensity=8*t,this.pistolModel.slide.position.x=-.34*t*(this.prototypeHeavyKick?1.12:1)}this.updatePresentationDebug();for(const t of this.enemyActors){const i=t.model;if(!t.fallen){i.root.position.y=Math.sin(this.elapsed*2.35)*.032;const s=Math.sin(this.elapsed*3.1)*.16;if(i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,i.leftArm.rotation.z=-.08+s*.35,i.rightArm.rotation.z=.08-s*.35,t.posture&&(i.leftArm.rotation.x=t.posture==="guard"?1.55:t.posture==="recovery"?.35:1.1,i.rightArm.rotation.x=t.posture==="guard"?1.65:t.posture==="recovery"?.4:1.25),i.head.rotation.y=Math.sin(this.elapsed*1.45)*.045,i.threatHalo.visible){const r=1+Math.sin(this.elapsed*4.2)*.055;i.threatHalo.scale.setScalar(r),i.threatHalo.rotation.z=this.elapsed*.18}}i.root.position.z+=(t.targetZ-i.root.position.z)*Math.min(e*4,1)}this.renderer.render(this.scene,this.camera),this.animationFrame=requestAnimationFrame(this.tick)};tween(e,t,i=()=>this.firingSpeed){return new Promise(s=>{let r=0,a=performance.now();const o=l=>{if(this.destroyed){s();return}const c=Math.min(Math.max(l-a,0),50);a=l,this.paused||(r+=c*i());const d=Math.min(r/e,1);t(d),d<1?requestAnimationFrame(o):s()};requestAnimationFrame(o)})}gunTween(e,t){return this.tween(e,t,()=>this.playbackSpeed*this.firingSpeed)}gunWait(e){return this.gunTween(e,()=>{})}easeInOut(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}easeOutBack(e){return 1+(1.32+1)*Math.pow(e-1,3)+1.32*Math.pow(e-1,2)}}const ay={common:65,advanced:35,rare:0,epic:0},dh={extendedBarrel:{summary:"단일 직접 타격 기본 피해 +3",directModifiers:[{kind:"baseDamage",condition:"single",value:3}]},matchBarrel:{summary:"다단 직접 타격의 2타부터 기본 피해 +2",directModifiers:[{kind:"baseDamage",condition:"afterFirst",value:2}]},heavyBarrel:{summary:"다단 직접 타격의 첫 타격 −2, 마지막 타격 +4",directModifiers:[{kind:"baseDamage",condition:"firstMulti",value:-2},{kind:"baseDamage",condition:"lastMulti",value:4}]},extendedMagazine:{summary:"탄창 용량 +1",directModifiers:[]},lightweightMagazine:{summary:"탄창 3칸 · 양 끝 탄의 첫 타격 +6"}},ml={compensator:{summary:"턴 종료 시 열 손실 1 감소",directModifiers:[{kind:"cooling",value:-1}]},muzzleBrake:{summary:"매 턴 두 번째와 네 번째 발사 시 열 +1",directModifiers:[{kind:"heatOnShot",positions:[2,4],value:1}]},linearCompensator:{summary:"전투 첫 발사 직전 열 +3",directModifiers:[{kind:"openingHeat",value:3}]},extraPowerSpringMagazine:{summary:"양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6",directModifiers:[{kind:"baseDamage",condition:"matchingEnds",value:6}]},lightweightMagazine:{summary:"탄창 용량 -1 · 첫 번째 및 마지막 탄약의 첫 직접 타격 기본 피해 각각 +6",directModifiers:[{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:6}]},laserLightModule:{summary:"취약한 적에게 발동한 충격 전이율 +20%p",directModifiers:[{kind:"vulnerableTransferBps",value:2e3}]},infraredAimingModule:{summary:"기폭 후 폭발치 소모율 −10%p",directModifiers:[{kind:"explosionConsumptionPercent",value:-10}]},ergonomicGrip:{summary:"후속탄의 직전 피해 계승률 +15%p",directModifiers:[{kind:"inheritancePercent",value:15}]},slimGrip:{summary:"상태만 부여한 탄 다음 탄의 첫 타격 +5",directModifiers:[{kind:"baseDamage",condition:"afterStatus",value:5}]}};function uh(n){return n.reduce((e,t,i)=>t>n[e]?i:e,0)}const Mn=n=>n.hit===0,Kd=n=>n.slot===n.magazine.length-1,Qd=n=>n.magazine[n.slot]===n.magazine[n.slot-1],oy={first:Mn,every:()=>!0,single:n=>n.hits===1,afterFirst:n=>n.hit>0,firstMulti:n=>n.hits>1&&Mn(n),lastMulti:n=>n.hits>1&&n.hit===n.hits-1},cy={matchingEnds:n=>Mn(n)&&Kd(n)&&n.magazine[0]===n.magazine[n.slot],edge:n=>Mn(n)&&(n.slot===0||Kd(n)),firstAgainst:n=>n.target.directHitsThisTurn===0,repeatedTarget:(n,e)=>Mn(n)&&n.target.shotsThisTurn+1>=e,lowHealth:(n,e)=>Mn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,highHealth:(n,e)=>Mn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100>=n.target.maxHp*e,consecutive:n=>Mn(n)&&Qd(n),alternating:n=>Mn(n)&&!Qd(n)&&n.magazine.indexOf(n.magazine[n.slot])<n.slot,copy:n=>Mn(n)&&n.magazine[n.slot]==="copy",firstInEncounter:n=>!n.target.hasDirectHit,firstInTurn:n=>!n.firedDirectHitThisTurn,threatening:n=>!!n.threatens?.(n.target),lowHealthEachHit:(n,e)=>Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,afterStatus:n=>Mn(n)&&n.setupBefore};class Dn{constructor(e={},t="current"){this.era=t,this.modifiers=pl(e,void 0,"p220",t).flatMap(i=>((t==="original"?dh[i]?.directModifiers:void 0)??(t==="original"||t==="expanded"?ml[i]?.directModifiers:void 0)??kn(i,t).modifiers).map(r=>({mod:r,id:i})))}era;modifiers;direct(e,t,i=[]){let s=e;for(const{id:r,mod:a}of this.modifiers){let o;if(a.kind==="highestBaseDamagePercent"&&t.hit===t.highestHit)o=Math.ceil(t.originalBase*a.value/100);else if(a.kind==="baseDamage"){if(a.condition==="matchingEnds"&&this.era==="v11"&&"magazine"in t&&t.magazine.length<2||!(a.condition==="consecutive"&&this.era==="current"&&"magazine"in t?Mn(t)&&t.previousRound===t.magazine[t.slot]:oy[a.condition]?.(t)??("target"in t&&cy[a.condition]?.(t,a.threshold??0))))continue;o=a.value}else continue;const l=Math.max(0,s+o);i.push({id:r,kind:"baseDamage",before:s,after:l,hit:t.hit}),s=l}return s}transferRate(e,t,i,s){if(!e&&(this.era==="original"||this.era==="expanded"))return 0;const r=e?this.adjust("transferBps",e,i,{hit:s}):0;return t?this.adjust("vulnerableTransferBps",r,i,{hit:s}):r}adjust(e,t,i,s={}){let r=t;for(const{id:a,mod:o}of this.modifiers){if(o.kind!==e||o.kind==="heatOnShot"&&!o.positions.includes(s.shot??0)||o.kind==="heatOnAttack"&&(s.shot??0)<o.from)continue;const l=Math.max(0,Math.min(s.max??1/0,r+o.value));l!==r&&i.push({id:a,kind:e,before:r,after:l,hit:s.hit}),r=l}return r}}function ly(n){return new Dn(n).adjust("movementPercent",100,[])}const xr={damageMultiplierPerPoint:.01,turnCoolingBps:5e3,woundLossBps:5e3},zr={diagnosticLaneRadius:1,radiusMeters:3,consumption:.5};function Uc(n){return 100+n*(xr.damageMultiplierPerPoint*100)}function gl(n){return Uc(n)/100}function hh(n){return(n?.consumption??zr.consumption)*(n?.consumptionMultiplier??1)*100}const vl=Object.freeze({halfWidth:8,depth:16,neighborRadius:3}),gi=4,fh=.15;function Ua(n){const e=n.reduce((t,i)=>Math.max(t,i.order),0);return Number.isSafeInteger(e+1)?e+1:([...n].sort((t,i)=>t.order-i.order).forEach((t,i)=>{t.order=i+1}),n.length+1)}const dy={approach:1,advance:1,preparation:1,summonHp:35,burstDamage:32,burstRadius:3.2};function Ui(n,e,t,i={}){return Object.freeze({name:n,hp:e,footprint:t,contact:0,stats:Object.freeze({...dy,...i})})}const Ot=Object.freeze({remnant:Ui("잔존자",90,.4),pouncer:Ui("도약수",60,.52,{advance:3}),rambeast:Ui("충각수",325,.72,{approach:.8,advance:3.3}),burstSac:Ui("파열낭",45,.46,{approach:.7}),artillery:Ui("포격체",100,.66,{approach:0,preparation:3}),broodmother:Ui("무덤어미",350,1,{approach:.6}),colossus:Ui("성채수",2e3,1.4,{approach:.5,advance:2.5,preparation:2})}),Hn=n=>({...Ot[n.archetype].stats,...n.overrides});function uy(n){const e=n.halfWidth*2,t=Math.hypot(e,n.depth),i=2*Ot.remnant.footprint;return e>=i&&n.depth>=i&&Number.isSafeInteger(Math.ceil(t*100))&&Number.isFinite(n.neighborRadius)&&n.neighborRadius>=0}const hy=n=>Ot[n.archetype].contact,Na=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Pr(n,e,t){return n.filter(i=>i.id!==e.id&&Na(i.position,e.position)<=t+Number.EPSILON*t*4)}function Ya(n,e,t){const i=Ot[t.archetype].footprint,{x:s,z:r}=t.position;return Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s)<=n.halfWidth-i&&r>=i&&r<=n.depth-i&&e.every(a=>a.id===t.id||Na(t.position,a.position)+1e-12>=i+Ot[a.archetype].footprint+fh)}function _l(n,e,t,i=0){const s=Ot[t.archetype].footprint,r={x:Math.max(s-n.halfWidth,Math.min(n.halfWidth-s,t.position.x)),z:Math.max(s,Math.min(n.depth-s,t.position.z))},a=o=>Math.hypot(o.x,o.z)>=i&&Ya(n,e,{...t,position:o});if(a(r))return r;for(let o=1;o<=12;o++){const l=o*8;for(let c=0;c<l;c++){const d=c*Math.PI*2/l,u={x:r.x+Math.cos(d)*o*.5,z:r.z+Math.sin(d)*o*.5};if(a(u))return u}}}function fy(n,e,t,i){if(e.length>=gi)return;const s=e.find(a=>a.id===t.ownerId);if(!s)return;const r=Ot[s.archetype].footprint+Ot[t.archetype].footprint+fh;for(const a of[1.25,.625,0]){const o=r+a;for(let l=0;l<12;l++){const c=l*Math.PI/6,d={x:i.x+o*Math.cos(c),z:i.z+o*Math.sin(c)};if(Ya(n,e,{...t,position:d}))return d}}}const py=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function my(n){const e=Math.hypot(n.x,n.z);return e>0&&e<.05?"0.05 m 미만":py.format(e)+" m"}const Fa={growth:25,shield:8,regeneration:5,hive:10,absorption:20,share:25,childHp:12,childStep:.65,frenzy:8,coldCooling:25,coldHp:10,acceleration:15},It=Fa,xl={overgrowth:{name:"과잉 성장",detail:`등장 시 최대 체력 +${It.growth}%. 남은 체력 비율 유지`},carapace:{name:"경화",detail:`보호막 ${It.shield}. 감염체 행동 단계 종료 시 보호막을 완전히 회복합니다.`},regeneration:{name:"재생",detail:`적 행동 종료 시 생존자마다 최대 체력의 ${It.regeneration}% 회복`},undying:{name:"불사",detail:"첫 사망 후 다음 사격 준비 때 체력 1로 한 번 부활"},hiveMind:{name:"군체 의식",detail:`다른 적이 죽을 때마다 이동과 원거리 피해 +${It.hive}% 누적`},absorption:{name:"영양 흡수",detail:`사망 지점에 가장 가까운 생존자가 자기 최대 체력의 ${It.absorption}% 회복`},symbiosis:{name:"공생",detail:`직접 타격 피해의 ${It.share}%를 가장 가까운 다른 적이 분담 (내림)`},division:{name:"분열",detail:`초기 적의 첫 사망 시 소형 잔존자 1마리 등장. 기본 체력 ${It.childHp}, 이동 ${It.childStep} m`},frenzy:{name:"광란",detail:`잃은 체력 비율의 제곱에 따라 이동 최대 +${It.frenzy}%`},lowTemperature:{name:"저온 지대",detail:`턴 종료 시 총기 냉각량 +${It.coldCooling}%, 감염체 최대 체력 +${It.coldHp}%.`},acceleration:{name:"가속 변이",detail:`접근·도약·돌진·강습 이동 거리 +${It.acceleration}%`}},gy=Object.keys(xl);function vy(n,e){const t=e.includes("division"),i=n.length>1||n.some(r=>r.archetype==="broodmother")||t&&e.includes("undying"),s=t||n.some(r=>{const a=Hn(r);return r.archetype==="broodmother"||r.archetype!=="artillery"&&(r.archetype==="pouncer"?a.advance>0:a.approach>0)});return new Set(e).size===e.length&&e.every(r=>{switch(r){case"symbiosis":case"hiveMind":case"absorption":return i;case"acceleration":case"frenzy":return s;default:return Object.hasOwn(xl,r)}})}function _y(n,e){const t=(e.includes("overgrowth")?It.growth:0)+(e.includes("lowTemperature")?It.coldHp:0),i=t?Math.max(1,Math.round(n.hp*(100+t)/100)):n.hp,s=n.initialHp===void 0?i:Math.max(1,Math.round(i*n.initialHp/n.hp)),r=e.includes("carapace")?It.shield:0;return{maxHp:i,hp:s,maxShield:r,shield:r}}function wa(n,e){return n.filter(t=>t.hp>0&&t.id!==e.id).sort((t,i)=>Na(t.position,e.position)-Na(i.position,e.position)||t.order-i.order||t.id.localeCompare(i.id))[0]}function ph(n,e){n.hp>0&&(n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*e/100)))}function xy(n,e){if(n.mutations.includes("hiveMind"))for(const t of e)t.hiveStacks++;if(n.mutations.includes("absorption")){const t=wa(e,n);t&&ph(t,It.absorption)}return n.mutations.includes("undying")&&!n.revivalSpent&&(n.revivalSpent=!0,n.revivalPending=!0),n.mutations.includes("division")&&n.origin==="initial"&&!n.splitSpent?(n.splitSpent=!0,!0):!1}function mh(n){n.mutations.includes("regeneration")&&ph(n,It.regeneration)}function eu(n,e){const t=n.mutations.includes("acceleration")?It.acceleration:0,i=n.mutations.includes("frenzy")?It.frenzy*(1-n.hp/n.maxHp)**2:0,s=t+It.hive*n.hiveStacks+i;return s===0?e:e*(100+s)/100}const yy=(n,e)=>Math.round(e*(100+It.hive*n.hiveStacks)/100);function My(n){if(n.hp<=0||n.revivalPending||n.shield>=n.maxShield)return 0;const e=n.maxShield-n.shield;return n.shield=n.maxShield,e}const by=(n,e,t)=>t.includes("lowTemperature")?Math.min(e,Math.max(0,n*(1+It.coldCooling/100))):n;function gh(n,e){const t=n.hp,i=Math.min(n.shield??0,e),s=Math.max(0,t-(e-i)),r=t===1/0?0:t-s,a={...n,hp:s};return i&&(a.shield=n.shield-i),s||(a.wound=0,a.explosionStack=0,a.previousQualifyingHit=null,a.qualifyingHitCount=0),{next:a,allocation:{assigned:e,absorbed:i,before:t,after:s,removed:r}}}function za(n,e,t,i=0,s,r=[],a,o){const l=typeof t=="number"?n.vulnerable?.percent??0:t.vulnerabilityPercent,c=T=>l?Math.round(T*(100+l)/100):T,d=typeof t=="number"?c(t):Math.round(t.base*(100+l)*t.heatPercent/1e4);if(n.hp<=0||n.phase==="victory"||n.phase==="defeat"||!(d>0))return;if(!Number.isInteger(d))throw new RangeError("보정 피해는 반올림이 끝난 정수여야 합니다.");if(!Number.isSafeInteger(i)||i<0)throw new RangeError("전이율은 0 이상의 정수 베이시스 포인트여야 합니다.");const u=e!=="environment"&&e!=="explosion"&&e!=="burst",f=n.previousQualifyingHit;let p=u&&f?Math.max(f.ownTransferBps,i):0;u&&f&&s&&(p||n.vulnerable)&&(p=s.transferRate(p,!!n.vulnerable,r,a));const g=u&&f?Number(BigInt(f.finalDamage)*BigInt(p)/10000n):0,_=c(g),m=c(n.wound),h=d+m+_,y=o===void 0?0:Math.floor(h*Fa.share/100),{next:x,allocation:v}=gh(n,h-y),b={source:e,modifiedDamage:d,ownTransferBps:i,appliedTransferBps:p,impactBonus:_,woundDamage:m,damage:h,...v};return x.hp>0&&u&&(x.previousQualifyingHit={finalDamage:h,ownTransferBps:i},x.qualifyingHitCount++),{hit:b,state:x,forwarded:y}}function Sy(n,e,t,i,s=0,r,a,o=[],l,c=[],d=s,u,f="current"){const p=[...n],g=p[e],_=[];let m=0,h=null;if(!t||!g||g.hp<=0||g.phase==="victory"||g.phase==="defeat")return{formation:p,hits:_,attemptedHits:m,explosion:h,remainingAtOrigin:0};const y=l??p.flatMap((b,T)=>b.hp>0&&Math.abs(T-e)<=zr.diagnosticLaneRadius?[T]:[]),x=g.explosionStack;for(const[b,T]of i.entries()){const C=c[b]??e,A=p[C];if(A.hp<=0)continue;m++;const S=u?.(p,A),M=S&&p.indexOf(S),E=za(A,t,typeof T=="number"?T:T(A),b===0?d:s,a,o,b,M);if(E){if(E.forwarded&&S&&M!==void 0){const{next:I,allocation:F}=gh(S,E.forwarded);p[M]=I,E.hit.shared={lane:M,...F}}_.push({...E.hit,directIndex:b,lane:C}),p[C]={...E.state,directHitsThisTurn:A.directHitsThisTurn+1,...f==="current"&&{hasDirectHit:!0}}}}let v=x;if(x>0&&(f!=="v11"||_.some(b=>b.lane===e))){h={origin:e,power:x,hits:[]};for(const C of y){const A=za(p[C],"explosion",x);A&&(h.hits.push({lane:C,hit:A.hit}),p[C]=A.state)}const b=hh(r),T=a?.adjust("explosionConsumptionPercent",b,o,{max:100})??b;v=f==="current"?Number(BigInt(x)*BigInt(1e4-Math.round(T*100))/10000n):Math.floor(x*(100-T)/100)}for(const b of y){const T=p[b];if(!T.hp)continue;const C=b===e?v:T.explosionStack,A=b===e?r?.stack:r?.adjacentStack,S=C+(A??0);S!==T.explosionStack&&(p[b]={...T,explosionStack:S})}return{formation:p,hits:_,attemptedHits:m,explosion:h,remainingAtOrigin:v}}const wy={standard:{role:"attack",name:"표준탄",family:"HEALTH",base:8,heat:14},reinforced:{role:"attack",name:"강화탄",family:"HEALTH",base:16,heat:3},follow_up:{role:"attack",name:"후속탄",family:"HEALTH",base:8,previousRatio:.5,heat:5},finisher:{role:"attack",name:"종결탄",family:"HEALTH",base:8,lastBonus:1,heat:12},execution:{role:"attack",name:"처형탄",family:"HEALTH",base:6,threshold:30,bonus:2.5,heat:9},vulnerability:{role:"attack",name:"취약탄",family:"HEALTH",base:0,percent:25,turns:2,heat:5},pain:{role:"attack",name:"고통탄",family:"HEALTH",base:10,bonusFactor:2,heat:7},resonance:{role:"attack",name:"동조탄",family:"HEALTH",base:6,perRound:4,heat:4},mixed:{role:"attack",name:"혼합탄",family:"HEALTH",base:8,perType:2,heat:6},copy:{role:"attack",name:"복제탄",family:"HEALTH",base:0,heat:0},wounding_round:{role:"attack",name:"절개탄",family:"WOUND",base:9,wound:3,heat:5},serrated_round:{role:"attack",name:"톱니탄",family:"WOUND",base:3,wound:6,heat:5},split_round:{role:"attack",name:"분열탄",family:"HEALTH",base:3,hits:3,heat:5},pursuit_round:{role:"attack",name:"추격탄",family:"HEALTH",base:7,pursuitDamage:5,heat:5},echo_round:{role:"attack",name:"반향탄",family:"HEALTH",base:5,echoDamage:5,heat:5},conduit_round:{role:"attack",name:"매개탄",family:"IMPACT",base:4,transferBps:4e3,heat:5},pulse_round:{role:"attack",name:"맥동탄",family:"IMPACT",base:4,hits:2,transferBps:2e3,heat:5},wedge_round:{role:"attack",name:"쐐기탄",family:"HEALTH",base:2,secondHit:8,heat:5},convergence_round:{role:"attack",name:"집속탄",family:"HEALTH",base:4,perPriorHit:2,heat:5},explosive:{role:"attack",name:"폭발탄",family:"EXPLOSION",base:10,heat:9,stack:3},highExplosive:{role:"attack",name:"고폭탄",family:"EXPLOSION",base:6,heat:5,stack:6},stickyCharge:{role:"attack",name:"접착폭약탄",family:"EXPLOSION",base:1,heat:5,stack:8},dispersal:{role:"attack",name:"확산탄",family:"EXPLOSION",base:5,heat:5,stack:3,adjacentStack:5},residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumption:.25}};function Fn(n,e,t,i){return{role:"support",family:"SUPPORT",base:0,heat:0,name:n,scope:e,summary:t,detail:i}}const Ey={amplify_round:Fn("증폭탄","다음 탄","중첩 ×2","고유 상처·폭발치 부여량을 두 배로 늘립니다. 인접 부여도 포함합니다."),lead_round:Fn("선도탄","남은 탄","첫 타격 +6","첫 발로 장전하면 뒤따르는 공격탄마다 첫 타격의 기본 피해가 6 증가합니다."),repeat_round:Fn("반복탄","다음 탄","첫 타격 1회 추가","첫 고유 타격의 기본값으로 주 표적을 한 번 더 타격합니다."),overheat_round:Fn("과열탄","남은 탄","열 +12 · 발열 ×2","즉시 열을 12 얻고 이후 공격탄의 고유 발열을 두 배로 늘립니다."),terminal_round:Fn("종착탄","다음 탄","뒤 칸당 +5","다음 공격 뒤에 장전된 탄 한 발당 첫 타격 +5. 종결탄과 그 복제는 마지막 탄 조건도 충족합니다."),insulate_round:Fn("보온탄","턴 종료","냉각 0 · 열 +20","즉시 열을 20 얻고 이번 턴 종료 시 냉각을 건너뜁니다. 적은 평소처럼 행동합니다."),heat_charge_round:Fn("열전환탄","다음 탄","소모 열 ×1.5","현재 열의 절반을 내림하여 최대 20 소모하고 그 1.5배를 내림해 첫 타격에 더합니다."),preserve_round:Fn("보존탄","다음 탄","보존 · 첫 타격 +10","다음 특수 공격탄의 재고를 보존하고 첫 타격 +10. 표준탄이나 원본 없는 복제탄은 효과만 소모합니다."),bank_round:Fn("축적탄","다음 턴","선행 공격당 +6","앞서 활성화한 공격탄마다 다음 턴 첫 공격의 첫 타격에 +6, 최대 +18."),conduct_round:Fn("전도탄","다음 탄","모든 타격 전이 50%","다음 공격의 모든 직접 타격에 고유 충격 전이율 최소 50%를 적용합니다.")},ze={...wy,vent_round:{role:"attack",name:"방열탄",family:"HEALTH",base:8,heat:0,detail:"열을 최대 20 소모해 첫 타격에 더하고 남은 열로 피해를 계산합니다."},bequest_round:{role:"attack",name:"유산탄",family:"HEALTH",base:10,heat:3,detail:"가장 가까운 다른 적에게 상처와 기폭 후 폭발치의 절반을 내림해 복사합니다. 표적 처치 시 전부 넘깁니다."},relay_round:{role:"attack",name:"중계탄",family:"HEALTH",base:9,heat:5,detail:"주 표적 전환 시 직전 공격의 직접 피해 75%를 내림해 최대 24 더합니다."},transmute_round:{role:"attack",name:"전환탄",family:"HEALTH",base:6,heat:4,detail:"상처를 최대 4 소모합니다. 기폭 후 표적이 생존하면 소모량의 세 배를 폭발치로 부여합니다."},fork_round:{role:"attack",name:"분기탄",family:"HEALTH",base:8,heat:4,detail:"주 표적과 가장 가까운 인접 적에게 각각 기본 피해 8을 줍니다."},linked_round:{role:"attack",name:"연동탄",family:"HEALTH",base:6,heat:4,detail:"앞서 활성화한 지원탄 종류마다 기본 피해 6의 타격을 최대 두 번 추가합니다."},...Ey},Ty={...ze,wounding_round:{...ze.wounding_round,base:5},explosive:{...ze.explosive,base:5,heat:5,stack:4},dispersal:{...ze.dispersal,base:3,stack:2,adjacentStack:2},relay_round:{...ze.relay_round,base:6},fork_round:{...ze.fork_round,base:6}},Qi={standard:ze.standard,reinforced:ze.reinforced,split_round:ze.split_round,follow_up:ze.follow_up,finisher:ze.finisher,execution:ze.execution,resonance:ze.resonance,mixed:ze.mixed,vulnerability:ze.vulnerability,pain:{...ze.pain,name:"약점탄"},wounding_round:ze.wounding_round,serrated_round:ze.serrated_round,conduit_round:{...ze.conduit_round,name:"충격 매개탄"},pulse_round:ze.pulse_round,convergence_round:{...ze.convergence_round,name:"연타 증폭탄"},explosive:ze.explosive,highExplosive:ze.highExplosive,stickyCharge:ze.stickyCharge,dispersal:ze.dispersal,residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumptionMultiplier:.75},copy:ze.copy,vent_round:ze.vent_round,bequest_round:{...ze.bequest_round,name:"상태 전파탄",detail:"3 m 이내의 가장 가까운 생존 감염체에게 상처와 기폭 후 폭발치의 절반을 각각 내림해 복사합니다. 중심 처치 시 전부 전달합니다."},transmute_round:{...ze.transmute_round,name:"상처 전환탄"},linked_round:{...ze.linked_round,detail:"효과 발동에 성공한 서로 다른 지원탄마다 기본 피해 6의 타격을 최대 두 번 추가합니다."},amplify_round:{...ze.amplify_round,name:"중첩 증폭탄"},lead_round:ze.lead_round,overheat_round:ze.overheat_round,insulate_round:{...ze.insulate_round,name:"축열탄"},preserve_round:ze.preserve_round,conduct_round:ze.conduct_round},je={...ze,...Qi};function pt(n){return typeof n=="string"&&Object.hasOwn(Qi,n)}function qs(n){return typeof n=="string"&&Object.hasOwn(ze,n)}function rn(n){return ze[n].role==="support"}class Ay{constructor(e,t=!1){this.bank=e,this.retainFailedTypes=t}bank;retainFailedTypes;activated=new Set;pending=new Map;attacks=0;prepared=0;activate(e,t,i){const s=e==="heat_charge_round"?Math.min(20,Math.floor(i/2)):0,r=e==="heat_charge_round"?Math.floor(s*1.5):e==="bank_round"?Math.min(18,this.attacks*6):1,a=this.pending.get(e),o=e==="lead_round"&&t!==0?"첫 탄 조건 불충족":r?a&&a.value>=r?"중복 · 추가 효과 없음":"":e==="bank_round"?"앞선 공격 없음":"사용할 열 없음",l={index:t,round:e,value:r,heatBefore:i,heatAfter:i-(o?0:s),applied:!o,note:o||(e==="bank_round"||e==="heat_charge_round"?"+"+r:je[e].summary)};return(this.retainFailedTypes||!o)&&this.activated.add(e),o||(this.pending.set(e,l),e==="bank_round"&&(this.prepared=r)),l}consumeAttack(){this.attacks++,this.bank=0;for(const e of this.pending.keys())je[e].scope==="다음 탄"&&this.pending.delete(e)}}function Oa(n,e,t="current"){const i=Array.from(n);return e>0&&i.length===e&&i.every(t==="current"?pt:qs)?Object.freeze(i):null}function Ry(n,e,t=0,i="current",s=!1){const r=i==="current",a=i==="original"||i==="expanded",o=r?je:a?Ty:ze,l=new Map;for(const M of n)l.set(M,(l.get(M)??0)+1);const c=Math.max(0,...l.values());let d={source:null,bonus:0};const u=new Ay(t,!r);let f,p=0,g,_=!1,m,h=!1;const y=new Dn(e,i);function x(M,E,I){const F=[],z=I.hasFired?I.weaponHeat:y.adjust("openingHeat",I.weaponHeat,F),B=u.activate(M,E,z);return!a&&B.applied&&(M==="overheat_round"&&(B.heatAfter+=12),M==="insulate_round"&&(B.heatAfter+=20)),B.heatAfter+=y.adjust("heatOnShot",0,F,{shot:E+1}),m=M,g=void 0,_=!a&&B.applied,{...B,activations:F}}function v(M,E,I,F,z,B,G,Z){const U=n[I];if(rn(U))throw new Error("지원탄에는 공격 표적을 지정할 수 없습니다.");let $=M[E];const ee=u.pending,te=[];if(U!=="copy"){const et=o[U].base;let ft=0;if(U==="follow_up"){const pn=y.adjust("inheritancePercent",o.follow_up.previousRatio*100,te);ft=p*pn/100}if(U==="finisher"&&I===n.length-1&&(ft=et*o.finisher.lastBonus),U==="execution"&&Number.isFinite($.maxHp)&&$.hp*100<=$.maxHp*o.execution.threshold&&(ft=et*o.execution.bonus),U==="resonance"&&(ft=c*o.resonance.perRound),U==="mixed"&&(ft=l.size*o.mixed.perType),U==="convergence_round"&&(ft=$.qualifyingHitCount*o[U].perPriorHit),U==="relay_round"&&f!==void 0&&E!==f){const pn=a?75:y.adjust("inheritancePercent",75,te);ft=Math.min(24,Math.floor(p*pn/100))}d={source:U,bonus:ft},U==="linked_round"&&(d.linkedHits=Math.min(2,u.activated.size)),U==="pursuit_round"&&g!==void 0&&g!==o[U].family&&(d.pursuitDamage=o[U].pursuitDamage)}const{source:he,bonus:Ue}=d;let W=F.hasFired?F.weaponHeat:y.adjust("openingHeat",F.weaponHeat,te);const k=he==="vent_round"?Math.min(W,20):0;W-=k;const se=he==="transmute_round"?Math.min(4,$.wound):0;se&&($={...$,wound:$.wound-se},M=M.map((et,ft)=>ft===E?$:et));let K=he?$.vulnerable?.percent??0:0;he==="pain"&&(K*=o.pain.bonusFactor);const ae=he?o[he]:void 0,ce=ae?.base??0,Ee=ae&&"hits"in ae?ae.hits:1,qe=ce>0?Array(Ee).fill(ce):[];ae&&"secondHit"in ae&&qe.push(ae.secondHit),d.pursuitDamage&&qe.push(d.pursuitDamage);const Fe=[];he==="fork_round"&&B!==void 0&&(Fe[qe.length]=B,qe.push(ce));for(let et=0;et<(d.linkedHits??0);et++)qe.push(a?4:6);ee.has("repeat_round")&&ce&&qe.push(ce);const D=ee.has("terminal_round")&&ce?(he==="finisher"&&!Ue?ce:0)+(a?0:(n.length-I-1)*5):0,Q=ee.has("preserve_round")&&U!=="standard"&&(a||!!he),J=k+D+(Q&&!a?10:0)+u.bank+(ee.get("heat_charge_round")?.value??0)+(ee.has("lead_round")?6:0),oe=ee.has("amplify_round")?2:1,ne=ae&&"transferBps"in ae?ae.transferBps:0,ve=ee.has("conduct_round"),ie=ve&&!a?Math.max(5e3,ne):ne,fe=$.hp;let Ve=0;const ke=[],L=qe.map((et,ft)=>et+(ft===0?Ue+J:0)),w=r?L:qe,V=uh(w),j=qe.map((et,ft)=>pn=>{const es=y.direct(L[ft],{magazine:n,slot:I,hit:ft,hits:qe.length,originalBase:w[ft],highestHit:V,setupBefore:_,target:pn,previousRound:m,firedDirectHitThisTurn:h||ft>0,threatens:Z&&(()=>Z(pn))},te);ke.push({original:et,adjusted:es});const Ti=Fe[ft]===void 0?K:pn.vulnerable?.percent??0;return Ve+=es*(100+Ti)/100,{base:es,vulnerabilityPercent:Ti,heatPercent:Uc(W)}}),le=ae&&"stack"in ae?{...ae,stack:ae.stack*oe,adjacentStack:("adjacentStack"in ae?ae.adjacentStack:0)*oe}:void 0,Y=Sy(M,E,he?U:null,j,ie,le,y,te,z,Fe,ve&&a?Math.max(3e3,ie):ie,G,r?"current":s?"pre-detonation-fix":"v11");$=Y.formation[E];const{hits:we,explosion:ge,attemptedHits:Re}=Y,Ce=qe.slice(0,Re).reduce((et,ft)=>et+ft,0),de=we.reduce((et,ft)=>et+ft.damage,0)+(ge?.hits.find(et=>et.lane===E)?.hit.damage??0);p=we.reduce((et,ft)=>et+ft.modifiedDamage,0);const xe=$.hp,De=he==="vulnerability"&&xe>0,Pe=xe>0&&ae&&"wound"in ae?ae.wound*oe:0,Me=De?y.adjust("vulnerabilityPercent",o.vulnerability.percent,te):0,Xe=!!le?.stack&&xe>0||!!le?.adjacentStack&&Y.formation.some((et,ft)=>et.hp>0&&ft!==E&&(z?.includes(ft)??Math.abs(ft-E)===1));_=a?De&&!we.length&&!ge?.hits.length:De||Pe>0||xe>0&&se>0||Xe;const N=De?y.adjust("vulnerabilityTurns",o.vulnerability.turns,te):0,pe=De?{percent:Me,remaining:N}:$.vulnerable,_e=o[U].heat*(ee.has("overheat_round")?2:1),Te=W+(r?y.adjust("heatOnAttack",_e,te,{shot:u.attacks+1}):y.adjust("heatOnShot",_e,te,{shot:I+1}));m=U,h||=we.length>0,f=E,g=o[U].family;const ue=xe>0&&ae&&"echoDamage"in ae?ae.echoDamage:void 0,re=xe>0?se*(a?2:3)*(r?oe:1):0;Y.formation[E]={...$,shotsThisTurn:$.shotsThisTurn+1,wound:$.wound+Pe,explosionStack:$.explosionStack+re,vulnerable:pe};const Le=fe===1/0?0:fe-xe,We={amplify_round:!!Pe||Xe||r&&re>0,conduct_round:we.some(et=>et.ownTransferBps>ne),repeat_round:!!ce&&we.some(et=>et.directIndex===qe.length-1),preserve_round:Q,terminal_round:!!D,overheat_round:o[U].heat>0,lead_round:!!ce,heat_charge_round:!!ce,bank_round:!1,insulate_round:!1},mt=[...ee.values()].filter(et=>["다음 탄","남은 탄"].includes(o[et.round].scope)).map(et=>({index:et.index,useful:We[et.round]})),ct=u.bank;u.consumeAttack();const bn={index:I,round:U,supportUses:mt,preserved:Q,bankUsed:ct,spentHeat:k,convertedWound:se,convertedStack:re,before:fe,after:xe,removed:Le,baseDamage:Ce,preHeatDamage:Ve,damage:de,percent:K,applied:De,heatBefore:W,heatAfter:Te,hits:we,woundApplied:Pe,source:he,bonus:Ue,explosion:ge,appliedVulnerability:Me,...r&&{vulnerabilityTurns:N},activations:te,directBases:ke},an=a||xe>0?2:1,Ys=Math.floor(M[E].wound/an),Nn=Math.floor(Y.remainingAtOrigin/an),Zs=he==="bequest_round"&&(Ys||Nn)&&(!a||we.some(et=>et.lane===E&&et.after===0))?{wound:Ys,explosionStack:Nn}:void 0;return{formation:Y.formation,shot:bn,echoPower:ue,inheritance:Zs}}function b(M,E,I){const F=[],z=za(M,"echo",{base:E,vulnerabilityPercent:M.vulnerable?.percent??0,heatPercent:Uc(I)},0,y,F);return z&&{...z,activations:F}}function T(M){const E=[],I=u.pending.has("insulate_round")?xr.turnCoolingBps:y.adjust("coolingRateBps",xr.turnCoolingBps,E);return{cooling:u.pending.has("insulate_round")?0:y.adjust("cooling",M*(I/1e4),E,{max:M}),activations:E}}function C(M,E,I,F){M.inheritance={...F,lane:E},I.wound+=F.wound,I.explosionStack+=F.explosionStack,a||(_=!0)}const A=y.adjust("woundLossRateBps",xr.woundLossBps,[]),S=y.adjust("movementPercent",100,[]);return{fire:v,echo:b,cool:T,activate:x,support:u,inherit:C,woundLossBps:A,movementPercent:S}}function Cy(n,e=xr.woundLossBps){const t=Number(BigInt(n.wound)*BigInt(1e4-e)/10000n);return{...n,shotsThisTurn:0,directHitsThisTurn:0,wound:t,previousQualifyingHit:null,qualifyingHitCount:0}}function Py(n){const e=n.vulnerable;return{...n,vulnerable:e&&e.remaining>1?{...e,remaining:e.remaining-1}:null}}const Ly={artillery:12,shockwave:18},Iy=2,vh=.5;function yl(n,e=!1,t=[],i="initial"){return{...structuredClone(n),..._y(n,t),mutations:t,origin:i,aiStep:0,life:1,settledLife:0,revivalSpent:!1,revivalPending:!1,splitSpent:!1,hiveStacks:0,awaitingPlanning:i==="division",shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0,wound:0,explosionStack:n.initialExplosion??0,...e&&n.archetype==="broodmother"?{summonsRemaining:Iy}:{},bossPhase:e&&n.archetype==="colossus"?(n.initialHp??n.hp)<=n.hp*vh?2:1:void 0,vulnerable:n.initialVulnerability?{percent:n.initialVulnerability,remaining:Qi.vulnerability.turns}:null}}function Dy(n,e,t){return n.map(i=>yl(i,e,t)).sort((i,s)=>i.order-s.order)}const Or=n=>n.hp>0||n.revivalPending,_h=n=>Math.hypot(n.position.x,n.position.z);function xh(n){return n.enemies.some(Or)||n.divisionQueue.length>0}function yh({arena:n,enemies:e,divisionQueue:t},i){const s=e.filter(Or);for(const r of[...t]){if(s.length>=gi)break;const a={id:"split-"+r.id,order:0,archetype:"remnant",hp:Fa.childHp,position:r.position,overrides:{approach:Fa.childStep}};for(;e.some(c=>c.id===a.id);)a.id+="-";const o=_l(n,s,a,_h(r));if(!o)continue;const l=yl({...a,position:o,order:Ua(e)},!0,r.mutations,"division");e.push(l),s.push(l),t.splice(t.indexOf(r),1),i.push({type:"spawn",enemyId:l.id})}}function Mh(n){n.bossPhase===1&&n.hp>0&&n.hp<=n.maxHp*vh&&(n.bossPhase=2,n.aiStep=0)}function bh(n){const{enemies:e,divisionQueue:t}=n,i=[],s=[];for(;;){const a=e.find(d=>!d.hp&&d.settledLife<d.life);if(!a)break;if(a.settledLife=a.life,s.push(a),i.push({type:"death",enemyId:a.id}),a.archetype!=="burstSac")continue;const{burstDamage:o,burstRadius:l}=Hn(a),c=[];for(const d of Pr(e,a,l)){const u=za(d,"burst",o);u&&(Object.assign(d,u.state),c.push({targetId:d.id,hit:u.hit}))}i.push({type:"burst",enemyId:a.id,hits:c})}const r=e.filter(a=>a.hp>0);r.forEach(Mh);for(const a of s)xy(a,r)&&t.push({id:a.id,position:{...a.position},mutations:a.mutations});return yh(n,i),i}function Uy(n){const{enemies:e,arena:t}=n,i=[];e.forEach(mh);for(const s of e){const r=My(s);r&&i.push({type:"shieldRestore",enemyId:s.id,amount:r,max:s.maxShield})}for(const s of e){if(!s.revivalPending)continue;const r=_l(t,e.filter(Or),s,_h(s));if(!r)throw new RangeError("부활 위치를 확보할 수 없습니다.");s.position=r,s.life++,s.revivalPending=!1,s.hp=1,s.shield=0,Mh(s),i.push({type:"revive",enemyId:s.id})}yh(n,i);for(const s of e)s.awaitingPlanning=!1;return i}function Br(n,e=n.aiStep){if(n.bossPhase===2)return e%2===0?"windup":"ranged";if(n.summonsRemaining===0)return"move";const{preparation:t}=Hn(n);switch(n.archetype){case"pouncer":return e%(t+1)<t?"prepare":"leap";case"artillery":return e<t?"aim":"ranged";case"broodmother":return e%(t+1)===0?"summon":"move";case"rambeast":case"colossus":{const i=e%(t+2);return i===0?"move":i<=t?n.archetype==="colossus"?"windup":"brace":n.archetype==="colossus"?"heavyAdvance":"charge"}default:return"move"}}const Ny=new Set(["prepare","brace","aim","windup"]);function Fy(n){return n.hp>0&&n.aiStep>0&&Ny.has(Br(n,n.aiStep-1))}function zy(n){const e=Br(n);if(n.bossPhase===2)return e==="windup"?"2단계 · 충격파 준비":"2단계 · 충격파";const{preparation:t}=Hn(n),s=e==="aim"?`포격 준비 ${n.aiStep+1}/${t}`:{move:"접근",prepare:"도약 준비",leap:"도약",brace:"돌진 준비",charge:"돌진",aim:"포격 준비",ranged:"포격",summon:"소환",skipSummon:"소환 대기",windup:"강습 준비",heavyAdvance:"강습"}[e];return n.bossPhase===1?`1단계 · ${s}`:s}function Ml(n,e=Br(n),t=100){const i=s=>eu(n,t===100?s:s*t/100);return e==="move"?i(Hn(n).approach):e==="leap"||e==="charge"?i(Hn(n).advance):e==="heavyAdvance"?eu(n,Hn(n).advance):0}function bl(n,e=Br(n),t=100){if(n.hp<=0)return;if(e==="ranged"){const a=n.bossPhase===2?"shockwave":"artillery";return{kind:"ranged",cause:a,damage:yy(n,Ly[a])}}const i=Math.hypot(n.position.x,n.position.z),s=Ml(n,e,t);if(s>0&&Math.max(0,i-s)<=hy(n))return{kind:"contact"}}function Sh(n,e,t,i=!1,s=100){let r=Br(t);const a=[],o=Hn(t),l=bl(t,r,s);switch(t.aiStep++,r){case"ranged":i&&t.archetype==="artillery"&&(t.aiStep=0);break;case"summon":{let c=e.length+1;for(;e.some(f=>f.id===`spawn-${c}`);)c++;const d={id:`spawn-${c}`,order:0,archetype:"remnant",hp:o.summonHp,position:t.position,ownerId:t.id},u=fy(n,e.filter(Or),d,t.position);if(!u){r="skipSummon";break}e.push(yl({...d,position:u,order:Ua(e)},i,t.mutations,"summon")),t.summonsRemaining!==void 0&&t.summonsRemaining--,a.push({type:"spawn",enemyId:d.id,ownerId:t.id});break}case"move":case"leap":case"charge":case"heavyAdvance":{const c=Math.hypot(t.position.x,t.position.z),d=Ml(t,r,s),u=Math.max(0,c-d),f=c>0?u/c:0;t.position={x:t.position.x*f,z:t.position.z*f};break}}return{action:r,threat:l,events:a}}function Oy(n,e,t=100){const i=new Map,s=structuredClone(e.filter(Or)),r=s.filter(a=>a.hp>0&&!a.awaitingPlanning);for(const a of r){const{threat:o}=Sh(n,s,a,!0,t);o&&i.set(a.id,{inTurns:1,threat:o})}s.forEach(mh);for(const a of r){if(i.has(a.id))continue;const o=bl(a,void 0,t);o&&i.set(a.id,{inTurns:2,threat:o})}return i}function wh(n,e="current"){if(!Object.entries(n).every(([t,i])=>(e==="current"?pt(t):qs(t))&&t!=="standard"&&Number.isSafeInteger(i)&&i>=0))throw new RangeError("특수탄 보유량은 0 이상의 정수여야 합니다.");return{...n}}function Lr(n,e,t=[]){if(e==="standard")return 1/0;const i=n[e]??0;return!Number.isSafeInteger(i)||i<0?0:i-t.filter(s=>s===e).length}function dr(n,e,t,i="current"){const s=[];for(let r=0;r<t;r++){const a=e[r];s.push((i==="current"?pt:qs)(a)&&Lr(n,a,s)>0?a:null)}return s}function ks(n,e,t="current"){const i=dr(n,e,e.length,t);return e.every((s,r)=>i[r]===s)}function tu(n,e){if(e==="standard")return n;const t=Lr(n,e);if(t<1)throw new RangeError("남은 탄약이 부족합니다.");return{...n,[e]:t-1}}function Nc(n,e,t,i,s=[],r="current"){if(n.enemies.length>gi)throw new RangeError("최대 네 마리까지 배치할 수 있습니다.");if(i!==void 0&&(!Number.isSafeInteger(i)||i<=0))throw new RangeError("진입 체력이 올바르지 않습니다.");const a=Dy(n.enemies,i!==void 0,s);return{arena:{...n.arena},enemies:a,playerHp:i,mutations:s,divisionQueue:[],targetId:a.find(o=>o.id===t)?.id??a[0]?.id??"",weaponHeat:n.initialHeat??0,hasFired:!1,turns:0,phase:"planning",ownedAmmo:{...e},remainingAmmo:wh(e,r),stats:{cartridges:0,hits:0,damageTaken:0,usedAmmo:{},hpRemoved:0,absorbed:0,overkill:0,kills:0,summons:0,damage:{direct:0,echo:0,wound:0,impact:0,explosion:0,burst:0},activations:{}}}}function Eh(n,e){return n.phase!=="planning"||!n.enemies.some(t=>t.id===e&&t.hp>0)?n:{...n,targetId:e}}function rr(n){const e=n.enemies.find(i=>i.id===n.targetId);if(e&&e.hp>0)return;const t=n.enemies.filter(i=>i.hp>0);n.targetId=(t.find(i=>i.order>(e?.order??-1/0))??t[0])?.id??""}function By(n,e,t,i){const s=n.enemies.find(p=>p.id===n.targetId),r=n.enemies.indexOf(s),a=i==="current",o=a?zr.radiusMeters:n.arena.neighborRadius,l=Pr(n.enemies.filter(p=>p.hp>0),s,o),c=n.enemies.flatMap((p,g)=>p===s||l.includes(p)?[g]:[]),d=wa(l,s),u=e.fire(n.enemies,r,t,n,c,d&&n.enemies.indexOf(d),n.mutations.includes("symbiosis")?wa:void 0,p=>!p.awaitingPlanning&&!!bl(p,void 0,e.movementPercent));n.enemies=u.formation;const f=bh(n);if(u.inheritance){const p=a?n.enemies.filter(_=>l.some(m=>m.id===_.id)):i==="v11"?n.enemies:Pr(n.enemies,s,o),g=wa(p,s);g&&e.inherit(u.shot,n.enemies.indexOf(g),g,u.inheritance)}return{...u,events:f}}function Ea(n,e){n.hits++;const t=e.removed+(e.shared?.removed??0),i=e.absorbed+(e.shared?.absorbed??0);n.hpRemoved+=t,n.absorbed+=i,n.overkill+=e.damage-t-i,n.damage.wound+=e.woundDamage,n.damage.impact+=e.impactBonus;const s=e.source==="echo"||e.source==="explosion"||e.source==="burst"?e.source:"direct";n.damage[s]+=e.modifiedDamage}function pa(n,e){for(const{id:t}of e)n.activations[t]=(n.activations[t]??0)+1}function ma(n,e){for(const t of e)if(t.type==="death"&&n.kills++,t.type==="spawn"&&n.summons++,t.type==="burst")for(const{hit:i}of t.hits)Ea(n,i)}function*Fc(n,e,t={},i="current",s=!1){if(n.phase!=="planning"||e.length>ii(t,void 0,"p220",i))return;const r=Oa(e,e.length,i);if(!r||!ks(n.remainingAmmo,r,i)||!n.enemies.some(m=>m.hp>0))return;const a=structuredClone(n);a.phase="firing",rr(a);const o=Ry(r,t,n.bank,i,s),l=[],c=(m,h=[])=>({...m,state:structuredClone(a),events:h});function d(m){return rr(a),a.phase=m,delete a.bank,delete a.effects,a.finalStock={...a.remainingAmmo},a.remainingAmmo=wh(a.ownedAmmo,i),a.weaponHeat=0,c({kind:m})}for(const[m,h]of r.entries()){if(!a.enemies.some(T=>T.hp>0))break;if(a.stats.cartridges++,a.stats.usedAmmo[h]=(a.stats.usedAmmo[h]??0)+1,rn(h)){const T=o.activate(h,m,a);pa(a.stats,T.activations),a.hasFired=!0,a.weaponHeat=T.heatAfter,a.remainingAmmo=tu(a.remainingAmmo,h),a.effects=[...o.support.pending.values()],yield c({kind:"support",support:T});continue}const y=a.targetId,{shot:x,echoPower:v,events:b}=By(a,o,m,i);x.preserved||(a.remainingAmmo=tu(a.remainingAmmo,h)),a.effects=[...o.support.pending.values()],a.bank=o.support.bank;for(const T of x.hits)Ea(a.stats,T);for(const{hit:T}of x.explosion?.hits??[])Ea(a.stats,T);pa(a.stats,x.activations),a.weaponHeat=x.heatAfter,a.hasFired=!0,v&&l.push({shotIndex:m,targetId:y,power:v,heat:x.heatBefore}),ma(a.stats,b),rr(a),yield c({kind:"shot",shot:x,targetId:y},b)}for(const m of l){const h=a.enemies.find(b=>b.id===m.targetId&&b.hp>0);if(!h)continue;const y=o.echo(h,m.power,m.heat);if(!y)continue;Object.assign(h,y.state);const x={shotIndex:m.shotIndex,hit:y.hit,activations:y.activations};Ea(a.stats,y.hit),pa(a.stats,y.activations);const v=bh(a);ma(a.stats,v),rr(a),yield c({kind:"echo",echo:x,targetId:m.targetId},v)}const{cooling:u,activations:f}=o.cool(a.weaponHeat),p=by(u,a.weaponHeat,a.mutations);if(a.bank=o.support.prepared,delete a.effects,a.turns++,a.weaponHeat-=p,a.enemies=a.enemies.map(m=>Cy(m,o.woundLossBps)),pa(a.stats,f),yield c({kind:"turn",cooling:p,activations:f}),!xh(a)){yield d("victory");return}const g=a.enemies.filter(m=>m.hp>0&&!m.awaitingPlanning);a.phase="approach";for(const m of g){if(m.hp<=0)continue;const{action:h,events:y,threat:x}=Sh(a.arena,a.enemies,m,a.playerHp!==void 0,o.movementPercent);let v=0,b=!1;if(x&&(a.playerHp===void 0?b=!0:(v=x.kind==="contact"?a.playerHp:Math.min(a.playerHp,x.damage),a.playerHp-=v,a.stats.damageTaken+=v,b=a.playerHp===0,b&&(a.deathCause=x.kind==="contact"?"contact":x.cause))),ma(a.stats,y),yield c({kind:"approach",actorId:m.id,action:h,damage:v,lethal:b},y),b){yield d("defeat");return}}a.enemies=a.enemies.map(Py);const _=Uy(a);ma(a.stats,_),rr(a),a.phase="planning",yield c({kind:"cleanup"},_)}function ky(n){return n.state.enemies.some(e=>e.hp>0)?n.kind==="approach"?n.lethal?0:500:n.kind==="support"||n.kind==="shot"||n.kind==="echo"?300:0:xh(n.state)&&(n.kind==="shot"||n.kind==="echo")?650:0}function Ut(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Th(n,e){const t=URL.createObjectURL(new Blob([e],{type:"application/json"})),i=document.createElement("a");i.href=t,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}const Hy={explosive:1,highExplosive:3,stickyCharge:1,dispersal:1,residual:1},Vy=n=>Hy[n]??0,Gy=n=>Vy(n)>=3,Bo=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),$y=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),Wy={planning:"사격 준비",firing:"자동 사격 중",approach:"감염체 행동",victory:"승리",defeat:"패배"},Ah=`<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${Et("heat")} 무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;function Rh(n,e,t,i,s=[]){const r=f=>n.querySelector(f),{state:a}=t,o=t.frames.at(-1);if(r("[data-phase-label]").textContent=s.length?"사격 후 행동 예상":Wy[a.phase],e.setAttachments(t.loadout),i==="shot"&&o?.kind==="shot"&&e.showLabShot(o.targetId,je[o.shot.round].name,Gy(o.shot.round),o.shot.explosion?.power),i==="approach"&&o?.kind==="approach"&&e.showLabAction(o.actorId,o.action),i&&o?.kind===i)for(const f of o.events)f.type==="burst"&&e.showLabBurst(f.enemyId);e.setLabEnemies(a.enemies.map(f=>({...f,...f.position,small:f.origin==="division",prepared:Fy(f)})),a.targetId,a.arena),e.setWeaponHeat(a.weaponHeat,i==="reset"||i==="victory"||i==="defeat"),r("[data-weapon-heat]").textContent=Bo.format(a.weaponHeat),r("[data-heat-multiplier]").textContent="×"+gl(a.weaponHeat).toFixed(2),r("[data-turns]").textContent=String(a.turns);const l=new Map(o?.events.flatMap(f=>f.type==="shieldRestore"?[[f.enemyId,f.amount]]:[])),c=s.find(f=>f.kind==="turn")?.state,d=ly(t.loadout),u=a.playerHp!==void 0&&a.phase==="planning"?Oy(a.arena,c?.enemies??a.enemies,d):void 0;r(".lab-targets").innerHTML=a.enemies.filter(f=>f.hp>0||f.revivalPending).map(f=>{const p=f.origin==="division"?"소형 잔존자":Ot[f.archetype].name;if(f.revivalPending)return`<button class="target-card" disabled><strong>${f.order} · ${p}</strong><span>↻ 부활 대기 · 체력 1${f.maxShield?" · 보호막 0":""}</span></button>`;const g=c?.enemies.find(C=>C.id===f.id)??f,_=Ml(g,void 0,d),m=g.hp<=0?g.revivalPending?"↻ 부활 예정":"처치 예상":f.awaitingPlanning?"분열 직후 · 대기":zy(g)+(_&&a.playerHp!==void 0?" "+$y.format(_)+" m":""),h=a.playerHp===void 0?[]:Pr(a.enemies.filter(C=>C.hp>0),f,zr.radiusMeters),y=u?.get(f.id);let x="";if(y){const{inTurns:C,threat:A}=y,S=A.kind==="contact"||a.playerHp<=A.damage,M=A.kind==="contact"?"접촉 즉사":`피해 ${A.damage}${S?" · 치명":""}`;x=`<span class="threat-forecast" data-threat-turn="${C}"><span>${C===1?"이번 턴":"다음 턴"} 예상</span> <strong${S&&C===1?' class="fatal-intent"':""}>${M}</strong></span>`}const v=[h.length?`<span>인접 ${h.map(C=>C.order+"번").join("·")}</span>`:"",f.hiveStacks?`<span>군체 ×${f.hiveStacks}</span>`:"",f.ownerId?"<span>새끼</span>":"",f.wound?`<span>${Et("wound")} 상처 ${f.wound}</span>`:"",f.vulnerable?`<span>${Et("vulnerability")} 취약 +${f.vulnerable.percent}% · ${f.vulnerable.remaining}턴</span>`:"",f.explosionStack?`<span>${Et("explosive")} 폭발치 ${f.explosionStack}</span>`:""].filter(Boolean),b=l.get(f.id),T=f.maxShield?`<span class="enemy-shield">${Et("shield")} 보호막 ${f.shield} / ${f.maxShield}</span>
        <i class="shield-bar" aria-hidden="true"><i style="width:${100*f.shield/f.maxShield}%"></i></i>
        ${b?`<span class="enemy-shield">↻ 보호막 +${b} 회복</span>`:""}`:"";return`<button class="target-card" data-target="${Ut(f.id)}" aria-pressed="${a.targetId===f.id}" ${a.phase==="planning"?"":"disabled"}>
        <strong>${f.order} · ${p}</strong><b>${Bo.format(f.hp)} / ${Bo.format(f.maxHp)} 체력</b>
        <i><i style="width:${100*f.hp/f.maxHp}%"></i></i>
        ${T}<span>${my(f.position)} · ${m}</span>${x}
        ${v.length?`<em class="lab-target-statuses">${v.join("")}</em>`:""}</button>`}).join("")+(a.divisionQueue.length?`<span class="spawn-queue">분열 대기 ${a.divisionQueue.length}마리</span>`:"")}const Ba="zombie-shot.combat-lab.v1.setup.",si=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Hs=(n,e)=>Object.keys(n).every(t=>e.includes(t)),Is=n=>typeof n=="string"&&n.trim().length>0,js=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=0,ka=n=>js(n)&&n>0,Ha=n=>typeof n=="number"&&Number.isFinite(n),Ta=n=>Ha(n)&&n>=0,nu=n=>Ha(n)&&n>0,zc=n=>n===void 0||js(n),Ch=n=>n.version===1&&Is(n.id)&&Is(n.name)&&typeof n.purpose=="string",iu={approach:Ta,advance:Ta,preparation:ka,summonHp:ka,burstDamage:js,burstRadius:Ta};function Xy(n){return si(n)&&Hs(n,["id","order","position","hp","archetype","overrides","ownerId","initialHp","initialVulnerability","initialExplosion"])&&Is(n.id)&&js(n.order)&&Is(n.archetype)&&Object.hasOwn(Ot,n.archetype)&&si(n.position)&&Hs(n.position,["x","z"])&&Ha(n.position.x)&&Ha(n.position.z)&&ka(n.hp)&&(n.initialHp===void 0||ka(n.initialHp)&&n.initialHp<=n.hp)&&zc(n.initialVulnerability)&&zc(n.initialExplosion)&&(n.ownerId===void 0||Is(n.ownerId))&&(n.overrides===void 0||si(n.overrides)&&Object.entries(n.overrides).every(([e,t])=>Object.hasOwn(iu,e)&&iu[e](t)))}function Ph(n){if(!si(n)||!Hs(n,["version","id","name","purpose","seed","arena","enemies","initialHeat"])||!Ch(n)||!js(n.seed)||!zc(n.initialHeat)||!si(n.arena)||!Hs(n.arena,["halfWidth","depth","neighborRadius"])||!nu(n.arena.halfWidth)||!nu(n.arena.depth)||!Ta(n.arena.neighborRadius)||!Array.isArray(n.enemies)||n.enemies.length>gi||!n.enemies.every(Xy))return!1;const e=n,{enemies:t}=e;return uy(e.arena)&&new Set(t.map(i=>i.id)).size===t.length&&new Set(t.map(i=>i.order)).size===t.length&&t.every(i=>Ya(e.arena,t,i)&&(i.ownerId===void 0||i.archetype==="remnant"&&t.some(s=>s.id===i.ownerId&&s.archetype==="broodmother")))}function qy(n,e){if(!si(n)||!Hs(n,["version","id","name","purpose","weapon","ownedAmmo","attachments","magazine","recipes"])||!Ch(n)||n.weapon!=="p220"||!si(n.ownedAmmo)||!si(n.attachments)||!Object.entries(n.ownedAmmo).every(([s,r])=>pt(s)&&s!=="standard"&&js(r))||!Object.entries(n.attachments).every(([s,r])=>oi.includes(s)&&typeof r=="string"&&Ei(r,"p220",s)))return!1;const t=ii(n.attachments),i=s=>Array.isArray(s)&&!!Oa(s,t);return Array.isArray(n.magazine)&&(e?n.magazine.length===0:i(n.magazine))&&ks(n.ownedAmmo,n.magazine)&&(n.recipes===void 0||Array.isArray(n.recipes)&&n.recipes.every(i))}function Ir(n,e=!1){return si(n)&&n.version===1&&Hs(n,["version","stage","build","targetId"])&&Ph(n.stage)&&qy(n.build,e)&&(n.targetId===void 0||n.stage.enemies.some(t=>t.id===n.targetId))}function Lh(n){let e;try{e=JSON.parse(n)}catch{throw new Error("설정 JSON을 읽을 수 없습니다.")}if(!Ir(e))throw new Error("설정 버전, 배치, 장비 또는 탄약을 확인하세요.");return e}function Ih(n){if(!Ir(n))throw new Error("배치와 탄창을 확인하세요.");return JSON.stringify(n,null,2)}function jy(n,e,t=localStorage){if(!Is(n))throw new Error("저장할 이름을 입력하세요.");t.setItem(Ba+n.trim(),Ih(e))}function Yy(n,e=localStorage){const t=e.getItem(Ba+n.trim());if(!t)throw new Error("저장된 설정이 없습니다.");return Lh(t)}function Zy(n=localStorage){const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);i?.startsWith(Ba)&&e.push(i.slice(Ba.length))}return e.sort((t,i)=>t.localeCompare(i,"ko"))}class Oc{slots;loadout;hidden=[];constructor(e,t,i){this.loadout=Object.freeze({...e}),this.slots=Object.freeze(dr(i,t,ii(e)))}get locked(){return Oa(this.slots,ii(this.loadout))}fit(e){const t=dr(e,this.slots,this.slots.length);t.some((i,s)=>i!==this.slots[s])&&(this.slots=Object.freeze(t))}setLoadout(e,t){const i=ii(e);if(i!==this.slots.length){const s=[...this.slots,...this.hidden];this.hidden=s.slice(i),this.slots=Object.freeze(dr(t,s,i))}this.loadout=Object.freeze({...e})}equip(e,t,i){if(t&&!Ei(t,"p220",e))return!1;const s={...this.loadout};return t?s[e]=t:delete s[e],this.setLoadout(s,i),!0}edit(e,t,i){if(!Number.isInteger(e)||e<0||e>=this.slots.length||t!==null&&!pt(t))return!1;const s=this.slots.map((r,a)=>a===e?t:r);return ks(i,s)?(this.slots=Object.freeze(s),!0):!1}swap(e,t){if(this.slots[e]===void 0||this.slots[t]===void 0)return!1;const i=[...this.slots];return[i[e],i[t]]=[i[t],i[e]],this.slots=Object.freeze(i),!0}load(e,t){if(e.length>this.slots.length)return!1;const i=Oa(e,e.length);return!i||!ks(t,i)?!1:(this.slots=Object.freeze(dr(t,i,this.slots.length)),this.hidden=[],!0)}clear(){this.slots=Object.freeze(this.slots.map(()=>null)),this.hidden=[]}}class Dh{constructor(e,t,i,s=[]){if(this.onChange=t,this.entryHp=i,this.mutations=s,!Ir(e,i!==void 0)||!e.stage.enemies.length)throw new Error("시작 배치를 확인하세요.");this.starting=structuredClone(e),this.state=Nc(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations),this.plan=new Oc(e.build.attachments,e.build.magazine,this.state.remainingAmmo)}onChange;entryHp;mutations;starting;state;plan;get slots(){return this.plan.slots}get loadout(){return this.plan.loadout}get snapshot(){return structuredClone(this.starting)}committedCells=[];lastMagazine;intended;modified=!1;history=[];frames=[];generation=0;timer;get shots(){return this.frames.flatMap(e=>e.kind==="shot"?[e.shot]:[])}get echoes(){return this.frames.flatMap(e=>e.kind==="echo"?[e.echo]:[])}get canFire(){return this.state.phase==="planning"&&this.slots.some(pt)&&ks(this.state.remainingAmmo,this.slots)}currentBuild(){const e=this.plan.locked??this.intended;if(!e||e.length!==this.slots.length)return;const t=structuredClone(this.starting.build);return t.attachments={...this.loadout},t.magazine=[...e],this.modified&&(t.id="custom-build",t.name="사용자 빌드",t.recipes=[]),t}edited(e=!0,t=!1){if(e){this.modified=!0;const i=t&&this.intended?.length===this.slots.length?this.intended:void 0;this.intended=this.plan.locked??i,this.onChange()}return e}equip(e,t){return this.state.phase==="planning"&&this.edited(this.plan.equip(e,t,this.state.remainingAmmo),!0)}clearAttachments(){return this.state.phase!=="planning"?!1:(this.plan.setLoadout({},this.state.remainingAmmo),this.edited(!0,!0))}edit(e,t){return this.state.phase==="planning"&&this.edited(this.plan.edit(e,t,this.state.remainingAmmo))}swap(e,t){return this.state.phase==="planning"&&this.edited(this.plan.swap(e,t))}clearMagazine(){return this.state.phase!=="planning"?!1:(this.plan.clear(),this.edited())}loadRecipe(e){return this.state.phase!=="planning"||!this.plan.load(e,this.state.remainingAmmo)?!1:(this.intended=this.plan.locked??void 0,this.starting.build.magazine.every((t,i)=>t===e[i])||(this.modified=!0),this.onChange(),!0)}selectTarget(e){const t=Eh(this.state,e);return t===this.state?!1:(this.state=t,this.onChange(),!0)}preview(){const e=this.slots.filter(pt);return this.canFire?[...Fc(this.state,e,this.loadout)]:[]}fire(){const e=this.slots.filter(pt);if(!this.canFire)return!1;const t=Fc(this.state,e,{...this.loadout}),i={targetId:this.state.targetId,magazine:[...e],attachments:{...this.loadout},fired:[]};this.committedCells=this.slots.flatMap((a,o)=>a?[o]:[]),this.history.push(i),this.intended=this.lastMagazine=e,this.frames=[];const s=++this.generation,r=()=>{for(;s===this.generation;){const a=t.next();if(a.done)return;const o=a.value;if(this.frames.push(o),o.kind==="shot"&&i.fired.push({targetId:o.targetId,round:o.shot.round,damage:o.shot.damage}),this.state=o.state,o.kind==="cleanup"&&this.plan.fit(this.state.remainingAmmo),this.onChange(o.kind),s!==this.generation)return;const l=ky(o);if(l>0){this.timer=setTimeout(r,l);return}}};return r(),!0}reset(e=this.starting){return!Ir(e,this.entryHp!==void 0)||!e.stage.enemies.length?!1:(this.cancel(),this.starting=structuredClone(e),this.state=Nc(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations),this.plan=new Oc(e.build.attachments,e.build.magazine,this.state.remainingAmmo),this.frames=[],this.history=[],this.committedCells=[],this.lastMagazine=this.intended=void 0,this.modified=!1,this.onChange("reset"),!0)}cancel(){++this.generation,clearTimeout(this.timer)}}function Jy(n,e){n.innerHTML=`<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;const t=n.querySelector(".lab-loadout-grid"),i=oi.map(r=>{const a=document.createElement("label");a.innerHTML=`<b>${Bs[r]}</b><select data-equipment="${r}"><option value="">미장착</option>
      ${ja.filter(l=>en[l].slot===r).map(l=>`<option value="${l}">${en[l].name}</option>`).join("")}</select>
      <small hidden><span class="attachment-rarity"></span> · <span data-effect></span></small>`,t.append(a);const o=a.querySelector("select");return o.onchange=()=>e.equip(r,o.value||void 0),{slot:r,select:o,detail:a.querySelector("small"),rarity:a.querySelector(".attachment-rarity"),effect:a.querySelector("[data-effect]")}}),s=n.querySelector("[data-clear-equipment]");return s.onclick=()=>e.clearAttachments(),()=>{const r=Object.keys(e.loadout).length;n.querySelector("[data-equipped-count]").textContent=`${r} / ${i.length}`;const a=e.state.phase!=="planning";for(const{slot:o,select:l,detail:c,rarity:d,effect:u}of i){const f=e.loadout[o];if(l.value=f??"",l.disabled=a,c.hidden=!f,!f)continue;const p=en[f];d.dataset.rarity=p.rarity,d.textContent=fl[p.rarity],u.textContent=p.summary}s.disabled=a||!r}}function dt(n,e,t){const i=du(n);return`<span class="ammo-stat" data-ammo-stat="${n}"${t?` data-ammo-description="${Ut(t)}"`:""}>${Et(n)}<span class="sr-only">${i}${e===""?"":" "}</span>${e===""?"":`<b>${Ut(e)}</b>`}</span>`}function Vs(n,{live:e=!1,unit:t=""}={}){const i=n===1/0;return`<span class="ammo-stat" data-ammo-stat="stock"${i?' data-ammo-description="현재 탄약 무제한"':""}>${Et("stock")}<span class="sr-only">${du("stock")} </span><b${e?" data-stock":""}${i?' aria-hidden="true"':""}>${i?"∞":n+t}</b>${i?'<span class="sr-only">무제한</span>':""}</span>`}const Uh=()=>dt("copy","","같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음"),zt=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3}).format;function su(n,e,t){const i=n.length>1&&n.every(s=>s===n[0])?`${zt(n[0])}×${n.length}`:n.map(zt).join("→");return dt("damage",i,[e,...n.map((s,r)=>`${r+1}타 ${zt(s)}`),t].filter(Boolean).join(" · "))}function Nh(n,e=new Dn,t){const i=je[t?.source??n],s=i===je.relay_round?i.detail.replace("75%",e.adjust("inheritancePercent",75,[])+"%"):"detail"in i?i.detail:void 0;if(t?.directBases.length){const a=t.directBases.map(o=>o.adjusted);return su(a,"보너스 반영 기본 피해",s)}if(n==="copy")return Uh();if(i.role==="support")return dt("support",i.scope,i.detail);const r="secondHit"in i?[i.base,i.secondHit]:Array("hits"in i?i.hits:1).fill(i.base);if(i.base){const a=uh(r),o=r.map((l,c)=>e.direct(l,{hit:c,hits:r.length,originalBase:l,highestHit:a}));if(o.some((l,c)=>l!==r[c]))return su(o,"장착 효과 반영 기본 피해",s)}return"secondHit"in i?dt("damage",`${i.base}→${i.secondHit}`,`기본 피해 · 첫 타격 ${i.base}, 두 번째 타격 ${i.secondHit}`):"hits"in i?dt("damage",`${i.base}×${i.hits}`,`기본 피해 ${i.base}씩 ${i.hits}회 타격`):dt("damage",i.base,s)}function ri(n,e=!1,t=new Dn,i){const s=i?.shot,r=je[s?.source??n],a=[];if(r.role==="support")a.push(dt("support",r.scope+" · "+r.summary,i?.supportDetail?`${i.supportDetail} · ${r.detail}`:r.detail));else{(n!=="copy"||s?.directBases.length)&&a.push(Nh(n,t,s));const c=s?s.heatAfter-s.heatBefore:je[n].heat;a.push(dt("heat","+"+zt(c),s?`발열 +${zt(c)} · 타격 시 열 ${zt(s.heatBefore)} (피해 ×${zt(gl(s.heatBefore))})`:void 0))}n==="copy"&&a.push(s?.source?dt("copy","",`${je[s.source].name} 복제`):Uh());const o=i?.amplified?2:1;if("stack"in r&&r.stack){const c=r.stack*o;a.push(dt("explosive","+"+c,`생존한 표적에 폭발치 +${c}`))}if("adjacentStack"in r){const c=r.adjacentStack*o;a.push(dt("spread","+"+c,`인접한 적에게 폭발치 +${c}`))}if(r.role==="attack"&&(n!=="copy"||s?.source)){const c=hh("consumptionMultiplier"in r?r:void 0),d=t.adjust("explosionConsumptionPercent",c,[],{max:100});("consumptionMultiplier"in r||d!==c)&&a.push(dt("consumption",zt(d)+"%",`기폭할 때 표적의 폭발치 ${zt(d)}% 소모`))}if("wound"in r){const c=s?.woundApplied??r.wound;a.push(dt("wound","+"+c,s?`표적에 적용된 상처 +${c}`:`생존한 표적에 상처 +${c}`))}if("transferBps"in r){const c=s?.hits[0]?.ownTransferBps??r.transferBps,d=t.transferRate(c,!1,[])/100,u=t.transferRate(c,!0,[])/100;a.push(dt("transfer",zt(d)+"%",`같은 표적의 이번 턴 직전 유효 타격 피해 중 ${zt(d)}% 전이 · 두 타격 중 높은 고유 전이율 적용`+(d!==u?` · 취약한 표적에게는 ${zt(u)}%`:"")))}if(!("transferBps"in r)&&s?.hits[0]?.ownTransferBps){const c=s.hits[0].ownTransferBps/100;a.push(dt("transfer",zt(c)+"%","지원 반영 고유 충격 전이율 "+zt(c)+"%"))}const l=s?.hits.filter(c=>c.appliedTransferBps);if(l?.length&&a.push(dt("transfer","",l.map(c=>`${c.directIndex+1}타 전이율 ${zt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`).join(" · "))),"turns"in r){const c=s?s.appliedVulnerability:t.adjust("vulnerabilityPercent",r.percent,[]),d=s?.vulnerabilityTurns??t.adjust("vulnerabilityTurns",r.turns,[]);a.push(dt("vulnerability",`+${c}%`,`취약 상태인 표적이 받는 피해 +${c}%`),dt("turns",`${d}턴`,`취약 상태가 ${d}턴 동안 지속 · 기존 폭발치 기폭 가능`))}if("previousRatio"in r){const c=t.adjust("inheritancePercent",r.previousRatio*100,[]);a.push(dt("followUp",zt(c)+"%",`직전 공격탄의 보정 직접 피해 중 ${zt(c)}% 추가`+(s?` · ${n==="copy"?"복제한":"이번"} 추가 피해 +${zt(s.bonus)}`:"")))}if("lastBonus"in r&&a.push(dt("finisher",`×${1+r.lastBonus}`,`탄창의 마지막 탄일 때 기본 피해 ${1+r.lastBonus}배`)),"threshold"in r&&a.push(dt("execution",`×${1+r.bonus}`,`표적의 남은 체력이 ${r.threshold}% 이하일 때 기본 피해 ${1+r.bonus}배`)),"bonusFactor"in r&&a.push(dt("vulnerability",`×${r.bonusFactor}`,`표적이 취약 상태일 때 이 탄에 적용되는 취약 추가 피해율 ${r.bonusFactor}배`)),"perRound"in r&&a.push(dt("resonance","+"+r.perRound,`탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${r.perRound}`)),"perType"in r&&a.push(dt("mixed","+"+r.perType,`탄창에 장전된 서로 다른 탄종 하나당 피해 +${r.perType}`)),"perPriorHit"in r&&a.push(dt("convergence","+"+r.perPriorHit,`이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${r.perPriorHit}`)),"pursuitDamage"in r&&a.push(dt("pursuit","+"+r.pursuitDamage,`직전 탄의 계열이 다를 때 추가 타격 +${r.pursuitDamage}`)),"echoDamage"in r&&a.push(dt("echo","+"+r.echoDamage,`표적이 살아 있으면 턴 종료 시 추가 타격 +${r.echoDamage}`)),s?.bonus&&!("previousRatio"in r)&&a.push(dt("damage","",`탄 고유 조건으로 기본 피해 +${zt(s.bonus)}`)),i?.resourceDetail&&a.push(dt("support","",i.resourceDetail)),s?.hits.length&&a.push(dt("damage","",`직접 타격 피해 · ${s.hits.map(c=>`${c.directIndex+1}타 ${c.damage}`).join(" · ")}`)),s?.explosion?.hits.length&&a.push(dt("explosive","",`기폭 피해 · ${s.explosion.hits.map(({hit:c})=>c.damage).join(" / ")}`)),i?.echo){const c=i.echo,d=c.appliedTransferBps?` · 전이율 ${zt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`:"";a.push(dt("echo","",`턴 종료 반향 피해 ${c.damage}${d}`))}return`<span class="ammo-stats-row"${e?"":` data-ammo-info tabindex="0" role="group" aria-label="${je[n].name} 능력치"`}>${a.join("")}</span>`}const ar={standard:"일반 피해",reinforced:"일반 피해",split_round:"다회 피해",pursuit_round:"다회 피해",echo_round:"다회 피해",wedge_round:"다회 피해",follow_up:"추가 피해",finisher:"추가 피해",execution:"추가 피해",resonance:"추가 피해",mixed:"추가 피해",vulnerability:"취약",pain:"취약",wounding_round:"상처 피해",serrated_round:"상처 피해",conduit_round:"충격 피해",pulse_round:"충격 피해",convergence_round:"충격 피해",explosive:"폭발 피해",highExplosive:"폭발 피해",stickyCharge:"폭발 피해",dispersal:"폭발 피해",residual:"폭발 피해",copy:"미분류",vent_round:"열 소모",bequest_round:"상태 상속",relay_round:"추가 피해",transmute_round:"상처 전환",fork_round:"다회 피해",linked_round:"다회 피해",amplify_round:"지원",lead_round:"지원",repeat_round:"지원",overheat_round:"지원",terminal_round:"지원",insulate_round:"지원",heat_charge_round:"지원",preserve_round:"지원",bank_round:"지원",conduct_round:"지원"},ko={category:"탄종별",base:"피해량",heat:"발열"},or=["category","base","heat"];function Ky(n,e,t){const i=new Map;for(const u of e.querySelectorAll("[data-round]"))pt(u.dataset.round)&&i.set(u.dataset.round,u);const s=Object.keys(ar).filter(pt),r=[...new Set(s.map(u=>ar[u]))];let a="category";const o={base:!1,heat:!0},l=document.createElement("select");l.setAttribute("aria-label","탄약 분류"),l.innerHTML='<option value="">전체</option><option value="attack">공격</option><option value="support">지원</option>',n.before(l),l.addEventListener("change",c);function c(){for(const[p,g]of or.entries()){const _=d[p],m=g===a,h=m&&g!=="category";_.tabIndex=m?0:-1,_.setAttribute("aria-selected",String(m)),_.textContent=ko[g]+(h?o[g]?" ↑":" ↓":""),_.setAttribute("aria-label",ko[g]+(h?o[g]?" 오름차순":" 내림차순":"")),_.title=h?(g==="base"?"기본 피해":"발열")+(o[g]?" 높은 순으로 전환":" 낮은 순으로 전환"):ko[g],m&&e.setAttribute("aria-labelledby",_.id)}const u=document.createDocumentFragment(),f=s.filter(p=>t(p)&&(!l.value||je[p].role===l.value));if(a==="category"){let p="";f.sort((g,_)=>r.indexOf(ar[g])-r.indexOf(ar[_]));for(const g of f){const _=ar[g];if(_!==p){const m=document.createElement("h4");m.textContent=_,u.append(m),p=_}u.append(i.get(g))}}else{const p=a,g=f.sort((_,m)=>{if(p==="base"&&(_==="copy"||m==="copy"))return+(_==="copy")-+(m==="copy");const h=je[_][p]-je[m][p];return o[p]?h:-h});for(const _ of g)u.append(i.get(_))}e.replaceChildren(u),e.scrollTop=0}const d=or.map((u,f)=>{const p=document.createElement("button");return p.type="button",p.id=`ammo-sort-${u}`,p.setAttribute("role","tab"),p.setAttribute("aria-controls",e.id),p.addEventListener("click",()=>{u===a&&u!=="category"&&(o[u]=!o[u]),a=u,c()}),p.addEventListener("keydown",g=>{const _={ArrowLeft:-1,ArrowRight:1,Home:-f,End:or.length-1-f};if(g.key===" "&&g.stopPropagation(),!Object.hasOwn(_,g.key))return;g.preventDefault();const m=(f+_[g.key]+or.length)%or.length;m!==f&&(d[m].focus(),d[m].click())}),n.append(p),p});return c(),c}const As=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),Qy=new Intl.NumberFormat("ko-KR",{minimumFractionDigits:2,maximumFractionDigits:2}),eM={SUPPORT:"지원",HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"},Gi=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3});function tM(n){if(!n.source)return"복제 대상 없음";const e={follow_up:"후속",relay_round:"표적 전환",finisher:"종결",execution:"처형",resonance:"동조",mixed:"혼합",convergence_round:"연타 증폭"},t=[];return n.round==="copy"&&t.push(`${je[n.source].name} 복제`),n.bonus&&t.push(`${e[n.source]} +${n.bonus}`),n.applied?t.push(`취약 ${n.appliedVulnerability}% · ${n.vulnerabilityTurns??je.vulnerability.turns}턴`):n.percent&&t.push(`취약 +${n.percent}%`),n.woundApplied&&t.push(`상처 +${n.woundApplied}`),t.join(" · ")}function Sl(n,e){const t=[];if(n.source==="vent_round"&&!n.spentHeat&&t.push("사용할 열 없음"),n.spentHeat&&t.push("열 "+(n.heatBefore+n.spentHeat)+" → "+n.heatBefore),n.convertedWound&&t.push("상처 −"+n.convertedWound+" · 폭발치 +"+n.convertedStack),n.bankUsed&&t.push("축적 +"+n.bankUsed+(n.hits.length?" 사용":" · 타격 없이 소모")),n.inheritance){const{lane:i,wound:s,explosionStack:r}=n.inheritance;t.push(e[i]+" 상태 전파 · 상처 +"+s+" · 폭발치 +"+r)}return n.preserved&&t.push("재고 보존"),t.join(" · ")}function Gs(n){const{absorbed:e,removed:t}=n;return[e&&`보호막 −${e}`,t&&`체력 −${t}`].filter(Boolean).join(" · ")}function Fh(n,e,t=!1){if(!t&&!n.shared&&!n.absorbed)return"";const i=n.shared;return`${e[n.lane??0]} ${Gs(n)}`+(i?` · ${e[i.lane]} 분담 ${i.assigned} (${Gs(i)})`:"")}function zh(n,e){const t=n.woundDamage?` <small>${Et("wound")} 상처 +${n.woundDamage}</small>`:"",i=n.impactBonus?` <small>${Et("transfer")} 전이 +${n.impactBonus}</small>`:"";return`<span class="lab-hit"><span>${e}</span> <b data-hit-damage>${n.damage}</b>${t}${i}</span>`}const nM={baseDamage:"기본 피해",capacity:"탄창 용량",cooling:"냉각량",openingHeat:"시작 열",heatOnShot:"발사 열",heatOnAttack:"공격탄 추가 열",coolingRateBps:"냉각률",woundLossRateBps:"상처 감소율",movementPercent:"이동 거리",vulnerabilityTurns:"취약 지속시간",vulnerabilityPercent:"취약 증폭률",transferBps:"전이율",vulnerableTransferBps:"전이율",explosionConsumptionPercent:"폭발치 소모율",inheritancePercent:"직전 피해 계승률"};function wl(n){const e=n.kind.endsWith("Bps")?100:1,t=e===100||n.kind.endsWith("Percent")?"%":"",i=n.hit===void 0?"":`${n.hit+1}타 · `,s=(n.after-n.before)/e;return`${i}${en[n.id].name} · ${nM[n.kind]} ${Gi.format(n.before/e)}${t} → ${Gi.format(n.after/e)}${t} (${s>0?"+":""}${Gi.format(s)}${t?"%p":""})`}function iM(n,e,t){const i=Number.isFinite(n.before)?`체력 ${n.before} → ${n.after}${n.damage!==n.removed?` · 실제 감소 ${n.removed}`:""}`:"",s=[tM(n),Sl(n,t),i,...n.hits.map(l=>Fh(l,t))].filter(Boolean).join(" · "),r=n.explosion?.hits.map(({lane:l,hit:c})=>`<span class="lab-hit lab-blast-hit">${Et("explosive")} ${t[l]} 폭발 <b data-blast-damage>${c.modifiedDamage}</b>${c.woundDamage?` <small>${Et("wound")} 상처 +${c.woundDamage}</small>`:""}</span>`).join("")??"",a=n.hits.reduce((l,c)=>l+c.damage,0),o=r||n.hits.length>1||n.hits.some(l=>l.woundDamage||l.impactBonus)?`<div class="lab-hits">${n.hits.map(l=>zh(l,`${t[l.lane??0]} · ${l.directIndex+1}타`)).join("")}${r}</div>`:"";return`<li><strong class="lab-shot-name">${n.index+1} · ${je[n.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${Gi.format(n.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${Gi.format(n.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${Qy.format(gl(n.heatBefore))}</em></span><b data-final-damage>${Gi.format(a)}</b></div>
    </div>
    ${s?`<small>${s}</small>`:""}${o}
    <details class="lab-shot-detail"><summary>판정 상세 · ${e} · 열 ${As.format(n.heatBefore)} → ${As.format(n.heatAfter)}</summary>
    <div>${n.directBases.map(({original:l,adjusted:c},d)=>`<span>${d+1}타 · 기본 ${l} → ${Gi.format(c)} · 최종 ${n.hits.find(u=>u.directIndex===d)?.damage??0}</span>`).join("")}
    ${n.activations.map(l=>`<span>${wl(l)}</span>`).join("")}</div></details></li>`}function sM(n,e){const{shot:t,state:i}=n,s=i.enemies.map(o=>e(o.id)),r=[je[t.round].name+" → "+e(n.targetId),Et("damage")+" 피해 "+t.damage],a=t.hits.map(o=>Fh(o,s,!!i.enemies[o.lane??0]?.maxShield)).filter(Boolean);t.source==="fork_round"&&!t.hits.some(o=>o.shared)&&r.push(...t.hits.map(o=>s[o.lane]+" 직접 "+o.damage));for(const{lane:o,hit:l}of t.explosion?.hits??[])i.enemies[o]?.maxShield?r.push(s[o]+" 폭발 "+Gs(l)):o!==t.explosion?.origin&&r.push(Et("explosive")+" "+s[o]+" 폭발 "+l.damage);return t.woundApplied&&r.push("상처 +"+t.woundApplied),r.push(Sl(t,s)),`<li>${r.filter(Boolean).join(" · ")}${a.map(o=>`<span class="allocation">${o}</span>`).join("")}</li>`}function rM({shotIndex:n,hit:e,activations:t},i){return`<li data-echo><strong class="lab-shot-name">${n+1} · 반향 · ${i}</strong>
    <div class="lab-hits">${zh(e,"턴 종료 타격")}${t.map(wl).join(" · ")}</div>
    ${e.absorbed?`<small>${Gs(e)}</small>`:Number.isFinite(e.before)?`<small>체력 ${e.before} → ${e.after}</small>`:""}</li>`}function Oh(n,e,t,i="laboratory"){const s=i==="laboratory",r=Object.keys(Qi).filter(pt);n.innerHTML=`<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-selected></span></div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    <output class="volley-effects" aria-live="polite"></output>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${s?'<details class="lab-equipment"></details>':""}
    <details class="ammo-drawer" open><summary>탄약 선택</summary>
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${r.map(h=>`<button data-round="${h}" data-family="${je[h].family}" data-ammo-info>
        <i class="round-mark" aria-hidden="true"></i><b class="lab-ammo-name">${je[h].name} <small>${rn(h)?"지원":"공격"}</small></b>
        <span class="sr-only">${eM[je[h].family]} 계열 </span>${Vs(h==="standard"?1/0:0,{live:!0})}${ri(h,!0)}</button>`).join("")}</div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;const a=h=>n.querySelector(h),o=[...n.querySelectorAll("[data-round]")],l=Ky(a(".lab-sort-tabs"),a(".lab-choices"),h=>Lr(e.state.ownedAmmo,h)>0),c=s?Jy(a(".lab-equipment"),e):void 0;let d=0,u,f=new Dn,p=[];const g=a(".recipe-error");n.addEventListener("click",h=>{const y=h.target.closest("button");if(!y||y.disabled||!t()||e.state.phase!=="planning")return;const{slot:x,round:v,shift:b,recipe:T}=y.dataset;if(g.textContent="",y.hasAttribute("data-fire")){e.fire();return}if(T!==void 0){const C=p[Number(T)];C&&!e.loadRecipe(C)&&(g.textContent=C.length>e.slots.length?"탄창 용량이 다릅니다.":"이 배열에 필요한 탄약이 부족합니다.");return}if(x!==void 0)d=Number(x);else if(pt(v))e.edit(d,v)&&(d=(d+1)%e.slots.length);else if(b){const C=d+Number(b);e.swap(d,C)&&(d=C)}else if(y.hasAttribute("data-clear"))e.edit(d,null);else return;m()});function _(h){if(!t()||h.defaultPrevented||h.isComposing||h.repeat||h.ctrlKey||h.altKey||h.metaKey||h.target instanceof Element&&h.target.closest("input, textarea, select, summary, [contenteditable]")||e.state.phase!=="planning")return;const y=/^[1-5]$/.test(h.key)&&n.querySelector(`[data-slot="${Number(h.key)-1}"]`);y?(h.preventDefault(),d=Number(y.dataset.slot),e.edit(d,null),a(`[data-slot="${Number(h.key)-1}"]`).focus()):h.code==="KeyR"?(h.preventDefault(),e.fire()):h.code==="Space"&&!(h.target instanceof Element&&h.target.closest("button:not([data-slot])"))&&(h.preventDefault(),d=0,e.clearMagazine(),a("[data-slot]").focus())}window.addEventListener("keydown",_);function m(h=e.preview()){u!==e.loadout&&(u=e.loadout,f=new Dn(u),o.forEach(W=>{W.querySelector(".ammo-stats-row").outerHTML=ri(W.dataset.round,!0,f)}));const y=e.state,x=y.phase==="planning",v=e.snapshot,b=h.filter(W=>W.kind==="shot"||W.kind==="support"),T=e.frames.filter(W=>W.kind==="shot"||W.kind==="support"),C=new Set(T.map(W=>W.kind==="support"?W.support.index:W.shot.index)),A=x?b:T,S=x?h:e.frames,M=e.frames.at(-1),E=e.slots.flatMap((W,k)=>W?[k]:[]),I=E.indexOf(d);function F(W,k,se){const K=new Map;for(const ae of W){if(ae.kind!=="support")continue;const ce=ae.support,Ee=je[ce.round],qe=W.flatMap(Q=>{if(Q.kind!=="shot")return[];const J=Q.shot.supportUses.find(oe=>oe.index===ce.index);return J?[{slot:k[Q.shot.index]+1,useful:J.useful}]:[]}),Fe=(Ee.scope==="다음 탄"||Ee.scope==="남은 탄")&&!qe.length&&ce.applied&&se,D=[Ee.name,Ee.scope,ce.note,...qe.map(Q=>Q.slot+"번 칸"+(Q.useful?"":" · 적용 효과 없음")),Fe?"남은 대상 없음":"",ce.heatBefore!==ce.heatAfter?"열 "+ce.heatBefore+" → "+ce.heatAfter:""];K.set(ce.index,{text:D.filter(Boolean).join(" · "),warning:!ce.applied||Fe||qe.length>0&&qe.every(Q=>!Q.useful)})}return K}const z=F(b,E,!0),B=F(T,e.committedCells,y.phase!=="firing"),G=(y.effects??[]).map(W=>je[W.round].scope+" · "+W.note);!x&&M?.kind==="support"&&!M.support.applied&&G.push(je[M.support.round].name+" · "+M.support.note),y.bank&&G.push("이번 턴 첫 공격 +"+y.bank),x&&E.length&&e.slots.every(W=>!W||rn(W))&&G.push("지원탄만 장전 · 적 행동 진행");const Z=h.at(-1)?.state;x&&b.length<E.length&&G.push("표적 소진 · 남은 탄 미사용"),!s&&Z?.phase==="defeat"&&G.push("사망 예상");const U=h.find(W=>W.kind==="turn");if(U?.state.divisionQueue.length&&G.push("분열 대기 "+U.state.divisionQueue.length),Z&&U&&Z.phase==="planning"){const W=U.state.enemies.filter(se=>se.revivalPending).length;W&&G.push("다음 턴 부활 "+W);const k=Z.enemies.filter(se=>se.origin==="division"&&se.hp>0&&!y.enemies.some(K=>K.id===se.id));k.length&&G.push("분열체 등장 "+k.length)}x&&I>=0&&G.push(z.get(I)?.text??""),a(".volley-effects").textContent=G.filter(Boolean).join(" / ");const $=document.activeElement,ee=$?.dataset.slot,te=$?.dataset.recipe,he=W=>{const k=y.enemies.find(se=>se.id===W)??Z?.enemies.find(se=>se.id===W)??v.stage.enemies.find(se=>se.id===W);return k?`${"origin"in k&&k.origin==="division"?"소형 잔존자":Ot[k.archetype].name} ${k.order}`:"표적"};c?.(),d=Math.min(d,e.slots.length-1),a("[data-selected]").textContent=x?`${d+1}번 칸 편집`:"",a(".lab-slots").innerHTML=e.slots.map((W,k)=>{const se=(x?E:e.committedCells).indexOf(k),K=A.find(ie=>(ie.kind==="shot"?ie.shot.index:ie.support.index)===se),ae=K?.kind==="shot"&&K.shot.round===W?K.shot:void 0,ce=ae?.supportUses.some(ie=>ie.useful&&A.some(fe=>fe.kind==="support"&&fe.support.index===ie.index&&fe.support.round==="amplify_round")),Ee=S.find(ie=>ie.kind==="echo"&&ie.echo.shotIndex===se),qe=(x?z:B).get(se)?.text,Fe=W?ri(W,!0,f,{shot:ae,amplified:ce,supportDetail:qe,echo:Ee?.kind==="echo"?Ee.echo.hit:void 0,resourceDetail:ae&&K?Sl(ae,K.state.enemies.map(ie=>he(ie.id))):void 0}):"",D=W!==null&&(y.phase==="victory"&&!C.has(se)||x&&b.length>0&&se>=b.length),Q=x&&z.get(se)?.warning,J=e.slots[d],oe=J&&rn(J)&&je[J].scope==="남은 탄",ne=b.some(ie=>ie.kind==="shot"&&ie.shot.index===se&&ie.shot.supportUses.some(fe=>fe.index===I&&(!oe||fe.useful))),ve=M?.kind==="support"&&M.support.index===se&&!x;return`<button ${ne&&W?"data-recipient":""} ${ve&&W?"data-activating":""} data-slot="${k}" data-round-id="${W??""}" data-family="${W?je[W].family:""}" aria-pressed="${k===d}" ${x?"":"disabled"}${W?" data-ammo-info":""}><small>${k+1}${ne&&W?" · 대상":Q?' <span aria-hidden="true">⚠</span><span class="sr-only">효과 없음</span>':""}</small><i class="round-mark"></i><b>${W?je[W].name:"빈 칸"}</b><span>${D?x?"미발사 예상":"미발사":W?Nh(W,f,ae):"—"}</span>${W?`<template data-ammo-details>${Fe}</template>`:""}</button>`}).join(""),ee!==void 0&&x&&n.querySelector(`[data-slot="${ee}"]`)?.focus({preventScroll:!0}),o.forEach(W=>{const k=W.dataset.round,se=e.slots.filter((K,ae)=>ae!==d);W.disabled=!x||Lr(y.remainingAmmo,k,se)<=0,W.querySelector("[data-stock]").textContent=k==="standard"?"∞":String(y.remainingAmmo[k]??0)}),n.querySelectorAll("[data-shift],[data-clear]").forEach(W=>{const k=d+Number(W.dataset.shift??0);W.disabled=!x||k<0||k>=e.slots.length}),a("[data-fire]").disabled=!e.canFire;const Ue=[...s?[{label:"추천 탄창",rounds:v.build.magazine},...(v.build.recipes??[]).map((W,k)=>({label:`배열 ${k+2}`,rounds:W}))]:[],...e.lastMagazine?[{label:"직전 탄창",rounds:e.lastMagazine}]:[],{label:"표준탄 채우기",rounds:Array(e.slots.length).fill("standard")}];p=Ue.map(W=>W.rounds),a(".lab-recipes").innerHTML=Ue.map(({label:W,rounds:k},se)=>`<button data-recipe="${se}" ${x?"":"disabled"}>${W}${k.length>e.slots.length?" · 용량 불일치":ks(y.remainingAmmo,k)?"":" · 부족"}</button>`).join(""),te!==void 0&&x&&n.querySelector(`[data-recipe="${te}"]`)?.focus({preventScroll:!0}),a("[data-preview]").innerHTML=b.length?`<ol>${h.map(W=>{const k=W.events.flatMap(K=>K.type==="burst"?K.hits.map(({targetId:ae,hit:ce})=>`<li>파열 → ${he(ae)} · ${Gs(ce)}</li>`):[]).join("");return(W.kind==="shot"?sM(W,he):W.kind==="support"?`<li>${z.get(W.support.index)?.text}</li>`:W.kind==="echo"?`<li>${Et("echo")} 반향 → ${he(W.targetId)} · 피해 ${W.echo.hit.damage}${W.state.enemies.some(K=>K.id===W.targetId&&K.maxShield)?" · "+Gs(W.echo.hit):""}</li>`:W.kind==="turn"?`<li>냉각 −${As.format(W.cooling)} · 열 ${As.format(W.state.weaponHeat)}</li>`:W.kind==="cleanup"?W.events.map(K=>{if(K.type==="shieldRestore")return`<li>${Et("shield")} ${he(K.enemyId)} · 보호막 +${K.amount} → ${K.max} / ${K.max}</li>`;if(K.type==="revive"){const ae=W.state.enemies.find(ce=>ce.id===K.enemyId);return`<li>${he(K.enemyId)} 부활 · 체력 1${ae?.maxShield?" · 보호막 0":""}</li>`}return""}).join(""):W.kind==="approach"&&W.damage?`<li>${he(W.actorId)} → 체력 −${W.damage}${W.lethal?" · 사망":""}</li>`:"")+k}).join("")}</ol>`:x?"탄약을 한 발 이상 장전하세요.":"사격 준비 중 확인할 수 있습니다.",a("[data-log]").innerHTML=e.frames.length?`<ol>${e.frames.map(W=>W.kind==="shot"?iM(W.shot,he(W.targetId),W.state.enemies.map(k=>he(k.id))):W.kind==="support"?`<li>${B.get(W.support.index)?.text}</li>`:W.kind==="echo"?rM(W.echo,he(W.targetId)):W.kind==="turn"?`<li>냉각 −${As.format(W.cooling)} · 열 ${As.format(W.state.weaponHeat)} ${W.activations.map(wl).join(" · ")}</li>`:"").join("")}</ol>`:"<p>아직 발사한 탄이 없습니다.</p>"}return{render:m,reset(){d=0,g.textContent="",l()},destroy(){window.removeEventListener("keydown",_)}}}const ru={approach:"접근 거리",advance:"특수 접근 거리",preparation:"준비 행동 수",summonHp:"새끼 체력",burstDamage:"파열 피해",burstRadius:"파열 반경"},aM={remnant:["approach"],pouncer:["preparation","advance"],rambeast:["approach","preparation","advance"],burstSac:["approach","burstDamage","burstRadius"],artillery:["preparation"],broodmother:["approach","preparation","summonHp"],colossus:["approach","preparation","advance"]},oM={remnant:"●",pouncer:"◆",rambeast:"⬟",burstSac:"✹",artillery:"▲",broodmother:"✦",colossus:"⬢"},Aa=n=>Math.round(n*100)/100;function Zn(n,e,t,i=!1){return`<label>${e}<input type="number" data-field="${n}" step="${i?"1":"any"}" value="${Aa(t)}"></label>`}function cM(n,e,t,i){let s=t??e.enemies[0]?.id,r=s?null:"remnant",a=!1,o="";const l=()=>e.enemies.find(m=>m.id===s),c=()=>{e.id="custom-stage",e.name="사용자 배치",e.purpose="",i(s)};function d(){const m=l(),{arena:h,enemies:y}=e,x=m?Hn(m):null,v=m?.archetype==="burstSac"&&x!==null,b=v?x.burstRadius:zr.radiusMeters,T=m?Pr(y,m,b):[],C=[...y].sort((A,S)=>A.order-S.order);n.innerHTML=`<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${y.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries(Ot).map(([A,S])=>`<button data-place="${A}" aria-pressed="${r===A}" ${y.length>=gi?"disabled":""}>${S.name}</button>`).join("")}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${h.halfWidth*2}/${h.depth}">${C.map(A=>{const S=Ot[A.archetype].footprint;return`<button data-marker="${Ut(A.id)}" class="floor-marker" data-near="${T.includes(A)}" data-type="${A.archetype}" aria-label="${Ot[A.archetype].name} ${A.order} 선택" aria-pressed="${A.id===s}" style="left:${(A.position.x/h.halfWidth+1)*50}%;bottom:${A.position.z/h.depth*100}%;width:${S/h.halfWidth*100}%;height:${2*S/h.depth*100}%"><b>${oM[A.archetype]}</b><small>${A.order}</small></button>`}).join("")}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${o||(r?`${Ot[r].name} · 놓을 위치를 누르세요.`:m?"바닥을 누르거나 표식을 끌어 위치를 바꿉니다.":"감염체를 고른 뒤 바닥을 누르세요.")}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${y.length?"":"disabled"}>모두 비우기</button></div>
    <div class="edit-roster">${C.map(A=>`<button data-enemy="${Ut(A.id)}" aria-pressed="${A.id===s}"><b>${A.order} · ${Ot[A.archetype].name}</b><span>HP ${A.hp.toLocaleString("ko-KR")}</span></button>`).join("")||"<p>배치된 감염체가 없습니다.</p>"}</div>
    ${m&&x?`<div class="section-title"><h3>${Ot[m.archetype].name}</h3><div><button data-duplicate ${y.length>=gi?"disabled":""}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${Zn("x","좌우 X",m.position.x)}${Zn("z","앞뒤 Z",m.position.z)}${Zn("hp","최대 체력",m.hp,!0)}</div>
    <p class="neighbor-readout">${v?"사망 파열":"인접 폭발"} · 반경 ${Aa(b)} m · ${T.length?T.map(A=>`${A.order}번 ${Ot[A.archetype].name}`).join(", "):"인접 표적 없음"}</p>
    <details data-advanced ${a?"open":""}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${Zn("distance","시작 거리 (m)",Math.hypot(m.position.x,m.position.z))}
    ${aM[m.archetype].map(A=>Zn(A,A==="preparation"&&m.archetype==="broodmother"?"소환 사이 이동 횟수":ru[A],x[A],["preparation","summonHp","burstDamage"].includes(A))).join("")}
    ${Zn("initialHp","시작 체력",m.initialHp??m.hp,!0)}${Zn("initialVulnerability","시작 취약 %",m.initialVulnerability??0,!0)}${Zn("initialExplosion","시작 폭발치",m.initialExplosion??0,!0)}${Zn("initialHeat","시작 열",e.initialHeat??0,!0)}
    ${m.archetype==="remnant"?`<label>소환 주인<select data-owner><option value="">독립</option>${y.filter(A=>A.archetype==="broodmother").map(A=>`<option value="${Ut(A.id)}" ${m.ownerId===A.id?"selected":""}>무덤어미 ${A.order}</option>`).join("")}</select></label>`:""}</div></details>`:""}
    </section>`,n.querySelector("details")?.addEventListener("toggle",A=>{a=A.target.open})}function u(){const m=e.enemies.length+1;let h="e"+m;for(;e.enemies.some(y=>y.id===h);)h+="-new";return{id:h,order:m}}function f(m){s=m,r=null,o="",i(m),d()}function p(m,h){const y=e.enemies.find(v=>v.id===h),x=y?{...y,position:m}:r&&e.enemies.length<gi?{...u(),archetype:r,hp:Ot[r].hp,position:m}:void 0;x&&(Ya(e.arena,e.enemies,x)?(y?y.position=m:(x.order=Ua(e.enemies),e.enemies.push(x)),s=x.id,r=null,o="",c()):o="경계 안의 겹치지 않는 위치를 선택하세요.",d())}function g(m,h,y){const x=m.getBoundingClientRect();return{x:Aa(((h-x.left)/x.width*2-1)*e.arena.halfWidth),z:Aa((1-(y-x.top)/x.height)*e.arena.depth)}}let _;n.onpointerdown=m=>{const h=m.target.closest("[data-marker]");!h||m.button!==0||(h.setPointerCapture(m.pointerId),_={id:h.dataset.marker,startX:m.clientX,startY:m.clientY,pointer:m.pointerId,marker:h})},n.onpointermove=m=>{if(!_||_.pointer!==m.pointerId)return;const h=_.marker.parentElement,y=g(h,m.clientX,m.clientY);_.marker.style.left=`${(y.x/e.arena.halfWidth+1)*50}%`,_.marker.style.bottom=`${y.z/e.arena.depth*100}%`},n.onpointercancel=()=>{_=void 0,d()},n.onpointerup=m=>{if(!_||_.pointer!==m.pointerId)return;const{id:h,startX:y,startY:x,marker:v}=_;_=void 0,Math.hypot(m.clientX-y,m.clientY-x)>4?p(g(v.parentElement,m.clientX,m.clientY),h):f(h)},n.onclick=m=>{const h=m.target,y=h.closest(".arena-floor");if(y&&!h.closest("[data-marker]")){p(g(y,m.clientX,m.clientY),r?void 0:s);return}const x=h.closest("button");if(!x||x.disabled)return;const v=l();if(o="",x.dataset.place)r=x.dataset.place,s=void 0;else if(x.dataset.enemy||x.dataset.marker){f(x.dataset.enemy??x.dataset.marker);return}else if(x.hasAttribute("data-empty"))e.enemies=[],s=void 0,r="remnant",c();else if(v&&x.hasAttribute("data-remove"))e.enemies=e.enemies.filter(b=>b.id!==v.id&&b.ownerId!==v.id),s=e.enemies[0]?.id,s||(r="remnant"),c();else if(v&&x.hasAttribute("data-duplicate")&&e.enemies.length<gi){const b={...structuredClone(v),...u()},T=_l(e.arena,e.enemies,b);T?(b.position=T,b.order=Ua(e.enemies),e.enemies.push(b),s=b.id,c()):o="복제할 공간이 없습니다."}else return;d()},n.onchange=m=>{const h=m.target,y=h.dataset.field,x=l();if(!x)return;const v=structuredClone(x),b={...e,enemies:e.enemies.map(T=>T.id===x.id?v:T)};if(h.hasAttribute("data-owner"))h.value?v.ownerId=h.value:delete v.ownerId;else{const T=h.valueAsNumber;if(y==="x"||y==="z")v.position[y]=T;else if(y==="distance"){const C=T/Math.hypot(v.position.x,v.position.z);v.position={x:v.position.x*C,z:v.position.z*C}}else if(y==="hp"||y==="initialHp"||y==="initialExplosion"||y==="initialVulnerability")v[y]=T;else if(y==="initialHeat")b.initialHeat=T;else if(y&&Object.hasOwn(ru,y))v.overrides={...v.overrides,[y]:T};else return}Ph(b)?(Object.assign(e,b),o="",c()):o="좌표, 체력 또는 행동 수치를 확인하세요.",d()},d()}function Za(n){if(n!==null&&typeof n=="object"&&!Object.isFrozen(n)){for(const e of Object.values(n))Za(e);Object.freeze(n)}return n}function Wt(n,e,t,i,s,r,a){const o={};return oi.forEach((l,c)=>{const d=r[c];d&&(o[l]=d)}),{version:1,id:n,name:e,purpose:t,weapon:"p220",magazine:i,ownedAmmo:s,attachments:o,...a&&{recipes:a}}}const fn=Za([Wt("B0","표준 대조군","표준탄 네 발의 기준 피해",["standard","standard","standard","standard"],{},[]),Wt("B1","취약·후속 연쇄","취약을 걸고 충격 전이와 후속 피해를 연결",["vulnerability","reinforced","conduit_round","follow_up","finisher"],{vulnerability:4,reinforced:4,conduit_round:4,follow_up:4,finisher:4},["extendedBarrel","muzzleBrake","extendedMagazine","pistolScope","laserLightModule"]),Wt("B2","상처·다단 집중","상처를 입힌 뒤 연타 증폭",["serrated_round","split_round","conduit_round","split_round","convergence_round"],{serrated_round:4,split_round:8,conduit_round:4,convergence_round:4},["matchBarrel","compensator","extendedMagazine","reflexSight","tacticalLight"]),Wt("B3","충격 전달","연속 맥동 타격 뒤 연타 증폭 효과를 복제",["conduit_round","pulse_round","pulse_round","convergence_round","copy"],{conduit_round:6,pulse_round:12,convergence_round:6,copy:6},["heavyBarrel","muzzleBrake","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),Wt("B4","반복 기폭","폭발탄과 분열탄을 교차해 인접 적에게 피해",["explosive","split_round","explosive","split_round","explosive"],{explosive:12,split_round:8},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule"]),Wt("B5","공간 확산","이웃에 폭발 중첩을 퍼뜨리고 잔류탄으로 기폭",["dispersal","highExplosive","dispersal","split_round","residual"],{dispersal:6,highExplosive:3,split_round:3,residual:3},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule"]),Wt("B6","압축 삼연발","첫 탄과 끝 탄의 화력을 후속탄과 조합",["reinforced","follow_up","finisher"],{reinforced:4,follow_up:4,finisher:4},["extendedBarrel","linearCompensator","lightweightMagazine","openingSight",void 0]),Wt("B7","전도·연타 증폭","절개탄 뒤 맥동탄으로 이어가고 전도탄을 분열탄에 적용",["wounding_round","pulse_round","conduct_round","split_round","convergence_round"],{wounding_round:4,pulse_round:4,conduct_round:4,split_round:4,convergence_round:4},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalLight"]),Wt("B8","취약·처형","약점탄과 후속타로 체력을 낮추고 처형",["vulnerability","pain","follow_up","execution"],{vulnerability:4,pain:4,follow_up:4,execution:4},["extendedBarrel","linearCompensator",void 0,"microRedDot","laserSight"]),Wt("B9","대형 표적 지속전","톱니탄 두 발의 상처를 다단 타격으로 누적",["serrated_round","serrated_round","conduit_round","pulse_round","convergence_round"],{serrated_round:20,conduit_round:10,pulse_round:10,convergence_round:10},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),Wt("B10","중첩 증폭과 상처 전환","상처 6을 12로 늘린 뒤 일부를 폭발치로 바꾼다.",["amplify_round","serrated_round","transmute_round","split_round"],{amplify_round:2,serrated_round:2,transmute_round:2,split_round:2},[]),Wt("B11","선도와 연동","선도탄을 맨 앞에 두고 서로 다른 두 지원으로 연동탄을 강화한다.",["lead_round","conduct_round","linked_round","standard"],{lead_round:2,conduct_round:2,linked_round:2},[]),Wt("B12","열 소모와 축열","발열을 두 배로 늘리고 열을 소비한 뒤 냉각을 막는다.",["overheat_round","standard","vent_round","insulate_round"],{overheat_round:2,vent_round:2,insulate_round:2},[],[["overheat_round","vent_round","standard","insulate_round"]]),Wt("B13","과열과 방열","발열을 쌓고 방열탄으로 열을 직접 피해로 바꾼다.",["overheat_round","split_round","standard","vent_round"],{overheat_round:2,split_round:2,vent_round:2},["lightweightBarrel","muzzleBrake"]),Wt("B14","종결과 보존","마지막에 장전한 종결탄을 보존해 다음 탄창에서도 사용한다.",["standard","standard","preserve_round","finisher"],{preserve_round:1,finisher:1},[],[["standard","standard","standard","finisher"]]),Wt("B15","상처와 상태 전파","상처를 남긴 표적을 상태 전파탄으로 처치한 뒤 인접 표적을 공격한다.",["serrated_round","reinforced","bequest_round","follow_up"],{serrated_round:2,reinforced:2,bequest_round:2,follow_up:2},[]),Wt("B16","확산과 전도","같은 배열을 밀집 전장과 산개 전장에서 비교한다.",["dispersal","conduct_round","pulse_round","standard"],{dispersal:2,conduct_round:2,pulse_round:2},[]),Wt("B17","공격 전용 비교","지원 슬롯을 모두 공격에 사용한다.",["standard","reinforced","split_round","vent_round"],{reinforced:2,split_round:2,vent_round:2},[])]);function St(n,e,t,i,s,r){return{id:"e"+n,order:n,archetype:e,hp:t,position:{x:i,z:s},...r?{ownerId:r}:{}}}function xn(n,e,t,i,s=Number(n.slice(1))){return{version:1,id:n,name:e,purpose:t,seed:s,arena:{...vl},enemies:i}}const Bh=[St(1,"burstSac",45,0,9),St(2,"remnant",60,-1.2,9.5),St(3,"remnant",90,1.25,9.6)],lM=Bh.map(n=>{const e=Math.sign(n.position.x)*5,t=Math.sqrt(n.position.x**2+n.position.z**2-e**2);return{...n,position:{x:e,z:t}}}),Va=Za([xn("T01","단일 표적","표준탄의 한 탄창 피해를 비교한다.",[St(1,"remnant",120,0,8)]),xn("T02","자동 표적 전환","처치 직후 다음 탄이 어느 적에게 가는지 확인한다.",[St(1,"remnant",50,-2.8,7),St(2,"remnant",50,0,9),St(3,"remnant",50,2.8,11)]),xn("T03","도약 준비","잔존자를 공격하는 동안 도약수가 몸을 낮춘다.",[St(1,"remnant",90,-2,8),St(2,"pouncer",60,2,9)]),xn("T04","무거운 충각","버티는 충각수에게 취약·후속 연쇄를 반복한다.",[St(1,"rambeast",325,0,10)]),xn("T05","밀집한 무리","폭발과 파열낭이 이웃에게 닿는다.",Bh),xn("T06","흩어진 무리","밀집 시험과 같은 적을 폭발 반경 밖에 둔다.",lM,5),xn("T07","포격 예고","충전 중인 포격체가 발사하기 전에 처치한다.",[St(1,"remnant",70,-2.3,8),St(2,"artillery",100,2,10)]),xn("T08","무덤어미 집중","새끼를 거느리는 무덤어미 본체를 겨눈다.",[St(1,"broodmother",350,0,9)]),xn("T09","파열과 소환","파열낭을 먼저 터뜨리고 어미를 집중 공격한다.",[St(1,"burstSac",40,-1.8,9),St(2,"broodmother",300,0,9),St(3,"remnant",35,.25,10.8,"e2")]),xn("T10","네 마리 혼성전","충격을 이어가며 접근 속도가 다른 네 적을 상대한다.",[St(1,"pouncer",60,-3.6,10),St(2,"rambeast",250,-1,12),St(3,"remnant",50,1.8,10),St(4,"remnant",50,4.2,11)]),xn("T11","성채수 2,000 HP","지속 피해와 유한 탄약을 측정하는 대형 표적 시험.",[St(1,"colossus",2e3,0,13)]),xn("T12","가득 찬 소환 자리","네 자리가 찼을 때의 소환 시도와 어미 처치 후 남는 새끼를 확인한다.",[St(1,"broodmother",350,0,10),St(2,"remnant",35,-2,10,"e1"),St(3,"remnant",35,2,10,"e1"),St(4,"remnant",35,.5,12,"e1")])]);function yn(n,e,t,i=[]){return{version:1,id:n,stageId:n,buildId:e,alternatives:i,difficulty:t}}const ur=Za([yn("T01","B0","입문",["B10","B11","B13","B14","B17"]),yn("T02","B6","입문",["B15"]),yn("T03","B6","표준",["B8"]),yn("T04","B1","표준"),yn("T05","B5","표준",["B16","B12","B15"]),yn("T06","B5","배치 비교"),yn("T07","B6","표준"),yn("T08","B1","압박",["B2"]),yn("T09","B4","압박"),yn("T10","B3","압박"),yn("T11","B9","지속전 시험"),yn("T12","B2","소환 시험",["B7"])]);function kh(n,e){const t=n.arena,i=[...n.enemies].sort((r,a)=>r.order-a.order).map(r=>{const a=Hn(r);return[r.id,r.order,r.archetype,r.ownerId??null,r.position.x,r.position.z,r.hp,r.initialHp??r.hp,r.initialVulnerability??0,r.initialExplosion??0,a.approach,a.advance,a.preparation,a.summonHp,a.burstDamage,a.burstRadius]}),s=Object.keys(Qi).filter(pt).map(r=>e.ownedAmmo[r]??0);return JSON.stringify([n.id,n.seed,n.initialHeat??0,t.halfWidth,t.depth,t.neighborRadius,i,e.id,e.weapon,s,oi.map(r=>e.attachments[r]??null),e.magazine,e.recipes??[]])}const dM=new Map(ur.map(n=>{const e=Va.find(i=>i.id===n.stageId),t=fn.find(i=>i.id===n.buildId);return[n.id,kh(e,t)]}));function uM(n,e){return dM.get(e.id)===kh(n.stage,n.build)}const Bc=Object.keys(Qi).filter(pt);function hM(){return{version:1,stage:{version:1,id:"custom-stage",name:"사용자 배치",purpose:"",seed:1,arena:{...vl},enemies:[]},build:{...structuredClone(fn[0]),id:"custom-build",name:"사용자 빌드",ownedAmmo:Object.fromEntries(Bc.filter(n=>n!=="standard").map(n=>[n,5]))}}}function fM(n,e,t){let i=structuredClone(e);const s=()=>new Oc(i.build.attachments,i.build.magazine,i.build.ownedAmmo);let r=s(),a=!0,o=0;n.innerHTML=`<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small>표준탄 ${Vs(1/0)}</small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;const l=h=>n.querySelector(h),c=h=>{l(".editor-message").textContent=h},d=()=>{const h=r.locked;if(!h)return;const y={...i,build:{...i.build,attachments:{...r.loadout},magazine:[...h]}};return Ir(y)?structuredClone(y):void 0};function u(){const h=new Dn(r.loadout),y=!!d();l("[data-start-custom]").disabled=!i.stage.enemies.length||!y,l("[data-draft-title]").textContent=i.stage.name,l("[data-export]").disabled=l("[data-save]").disabled=!y;const x=fn.map(v=>`<option value="${v.id}" ${i.build.id===v.id?"selected":""}>${v.id} · ${v.name}</option>`).join("");l("[data-editor-build]").innerHTML=(fn.some(v=>v.id===i.build.id)?"":'<option selected value="">사용자 빌드</option>')+x,l(".editor-magazine").innerHTML=r.slots.map((v,b)=>`<label>${b+1}번 칸<select data-editor-slot="${b}"><option value="">빈 칸</option>${Bc.map(T=>`<option value="${T}" ${v===T?"selected":""} ${Lr(i.build.ownedAmmo,T,r.slots.filter((C,A)=>A!==b))>0?"":"disabled"}>${je[T].name} · ${je[T].role==="support"?"지원":"공격"}</option>`).join("")}</select></label>`).join(""),l(".editor-equipment").innerHTML=oi.map(v=>`<label>${Bs[v]}<select data-gear="${v}"><option value="">미장착</option>${ja.filter(b=>Ji[b].slot===v).map(b=>`<option value="${b}" ${r.loadout[v]===b?"selected":""}>${Ji[b].name}</option>`).join("")}</select></label>`).join(""),l(".editor-stock").innerHTML=Bc.filter(v=>v!=="standard").map(v=>`<label>${je[v].name}${ri(v,!1,h)}<input data-owned="${v}" type="number" min="0" step="1" value="${i.build.ownedAmmo[v]??0}"></label>`).join("")}function f(){cM(l(".arena-editor"),i.stage,i.targetId,h=>{h?i.targetId=h:delete i.targetId,u()})}function p(){try{l("[data-saved]").innerHTML=Zy().map(h=>`<option value="${Ut(h)}">${Ut(h)}</option>`).join("")}catch{c("이 브라우저에서 로컬 저장소를 읽을 수 없습니다.")}l("[data-load]").disabled=!l("[data-saved]").options.length}function g(h){++o,i=structuredClone(h),r=s(),f(),u()}function _(h){i.build=structuredClone(h),r=s(),u()}function m(){Object.assign(i.build,{id:"custom-build",name:"사용자 빌드",purpose:"",recipes:[]}),u()}return n.onchange=async h=>{const y=h.target,x=y.dataset;if(!y.closest(".arena-editor")){if(x.import!==void 0&&y.files?.[0]){const v=++o;try{const b=Lh(await y.files[0].text());a&&o===v&&(g(b),c("설정을 가져왔습니다."))}catch(b){a&&o===v&&c(b.message)}y.value="";return}if(x.editorBuild!==void 0){const v=fn.find(b=>b.id===y.value);v&&_(v)}else if(x.editorSlot!==void 0)r.edit(Number(x.editorSlot),y.value||null,i.build.ownedAmmo)&&m();else if(x.gear)r.equip(x.gear,y.value||void 0,i.build.ownedAmmo)&&m();else if(pt(x.owned)&&x.owned!=="standard"){const v=y.valueAsNumber;if(!Number.isSafeInteger(v)||v<0){c("보유량은 0 이상의 정수입니다."),u();return}i.build.ownedAmmo[x.owned]=v,r.fit(i.build.ownedAmmo),m()}}},n.onclick=h=>{const y=h.target.closest("button");if(!y||y.disabled||y.closest(".arena-editor"))return;const x=d();try{if(y.hasAttribute("data-start-custom")&&x&&x.stage.enemies.length)t(x);else if(y.hasAttribute("data-save")&&x){const v=l("[data-save-name]").value;jy(v,x),p(),l("[data-saved]").value=v.trim(),c("설정을 저장했습니다.")}else y.hasAttribute("data-load")?(g(Yy(l("[data-saved]").value)),c("설정을 불러왔습니다.")):y.hasAttribute("data-export")&&x&&Th("zombie-shot-setup.json",Ih(x))}catch(v){c(v.message)}},f(),u(),p(),{current:d,destroy(){a=!1,n.onclick=n.onchange=null}}}const pM=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function Ni(n,e){return structuredClone({version:1,stage:Va.find(t=>t.id===n.stageId),build:e??fn.find(t=>t.id===n.buildId)})}const mM=()=>fn.map(n=>`<option value="${n.id}">${n.id} · ${n.name}</option>`).join("");function gM(n){n.innerHTML=`<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${Vo}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${ur.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${Ah}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${mM()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;const e=uu(n),t=b=>n.querySelector(b),i=t("main");let s=ur[0],r="scenarios",a=structuredClone(fn[0]),o=!1,l,c;const d=document.createElement("div");d.className="lab-scene",t(".scene-dock").append(d);const u=new lh(d),f=new Dh(Ni(s),x),p=Oh(t(".lab-planner"),f,()=>r==="run");u.onSelectTarget=b=>{r==="run"&&f.selectTarget(b)};function g(b){r==="run"&&(a=f.currentBuild(),f.cancel()),r==="editor"&&(c=l?.current(),a=c?.build,o=!0,l?.destroy(),l=void 0),r=b,i.dataset.screen=b,i.dataset.phase=b==="run"?f.state.phase:b,t(".scenario-hub").hidden=b!=="scenarios",t(".setup-screen").hidden=b!=="editor",t(".run-screen").hidden=b!=="run",n.querySelectorAll("[data-nav]").forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.nav===b))),u.resetLabScene(),i.scrollTop=0}function _(){g("scenarios"),t(".scene-dock").append(d),y()}function m(b){g("editor"),l=fM(t(".setup-screen"),b,h)}function h(b){g("run"),t(".run-scene-dock").append(d),o=!0,f.reset(b)}function y(){const{stage:b,build:T}=Ni(s);t(".stage-list").innerHTML=ur.map(A=>`<button data-stage="${A.id}" aria-pressed="${A.id===s.id}"><small>${A.id}</small><b>${Va.find(S=>S.id===A.stageId).name}</b></button>`).join(""),t(".scenario-caption").innerHTML=`<div class="section-title"><span class="stage-tag">${b.id} · ${s.difficulty}</span><small>감염체 ${b.enemies.length}마리</small></div><h2>${b.name}</h2><p>${b.purpose}</p>`,u.resetLabScene(),u.setAttachments(T.attachments),u.setLabEnemies(b.enemies.map(A=>({...A,...A.position,maxHp:A.hp})),b.enemies[0].id,b.arena);const C=s.alternatives.map(A=>fn.find(S=>S.id===A));t(".scenario-build").innerHTML=`<div class="section-title"><h3>추천 빌드 · ${T.name}</h3><small>${T.id} / P220</small></div>
      <div class="recipe-strip">${T.magazine.map((A,S)=>`<span data-family="${je[A].family}"><small>${S+1}</small>${je[A].name}</span>`).join("")}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${o?`<button data-current-build ${a?"":"disabled"}>현재 빌드로 시작${a?"":" · 빈 칸"}</button>`:""}
      ${C.map(A=>`<button data-alt="${A.id}">${A.id} 비교 · ${A.name}</button>`).join("")}</div>`}function x(b){if(r!=="run")return;const{state:T}=f,C=f.snapshot;b==="reset"&&(u.resetLabScene(),p.reset(),t("[data-run-build]").value=fn.find(I=>I.id===C.build.id)?.id??fn[0].id),Rh(n,u,f,b);const A=!f.modified&&uM(C,s);i.dataset.phase=T.phase,t("[data-stage-title]").textContent=C.stage.name;const S=Va.some(I=>I.id===C.stage.id)?C.stage.id:"사용자 전장";t("[data-run-id]").textContent=`${S} / ${C.build.name} · ${A?s.difficulty:"사용자 비교"}`;const M=T.phase==="victory"||T.phase==="defeat",E=t(".combat-result");if(E.hidden=!M,M){const{stats:I}=T,F=f.frames.find(B=>B.kind==="approach"&&B.lethal),z=T.phase==="victory"?"승리":F?.kind==="approach"&&F.action==="ranged"?"포격 · 패배":"접촉 · 패배";E.innerHTML=`<div class="section-title"><h2>${z}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${T.turns}회</b></span><span>활성화 <b>${I.cartridges}발</b></span><span>체력 감소 <b>${pM.format(I.hpRemoved)}</b></span><span>처치 <b>${I.kills}</b></span><span>소환 <b>${I.summons}</b></span></div>
        <details><summary>탄종별 활성화</summary><p>${Object.entries(I.usedAmmo).flatMap(([B,G])=>pt(B)?[`${je[B].name} ${G}발`]:[]).join(" · ")}</p></details>`}p.render()}n.addEventListener("click",v);function v(b){const T=b.target.closest("button");if(!T||T.disabled)return;const C=T.dataset;if(C.nav==="scenarios")r!=="scenarios"&&_();else if(C.nav==="editor")r!=="editor"&&m(r==="run"?f.snapshot:c??hM());else if(C.stage)s=ur.find(A=>A.id===C.stage),y();else if(C.startRecommended!==void 0)h(Ni(s));else if(C.currentBuild!==void 0&&a)h(Ni(s,a));else if(C.alt)h(Ni(s,fn.find(A=>A.id===C.alt)));else if(C.editStage!==void 0)m(Ni(s));else if(C.target)f.selectTarget(C.target);else if(C.retry!==void 0)f.reset();else if(C.restore!==void 0)h(Ni(s));else if(C.editCopy!==void 0)m(f.snapshot);else if(C.applyBuild!==void 0)h({...f.snapshot,build:fn.find(A=>A.id===t("[data-run-build]").value)});else if(C.resultJson!==void 0&&f.state.finalStock){const{state:A}=f;Th("zombie-shot-result.json",JSON.stringify({version:1,revision:Vo,setup:f.snapshot,outcome:A.phase,turns:A.turns,...A.stats,remainingBeforeRestore:A.finalStock,restoredStock:A.remainingAmmo,actions:f.history},null,2))}}return _(),()=>{f.cancel(),l?.destroy(),p.destroy(),u.destroy(),n.removeEventListener("click",v),e(),n.replaceChildren()}}function Si(n){let e=2166136261;for(const t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Bt(n,e,t,...i){const s=i.map(([r,a,o,l,c],d)=>({id:"e"+(d+1),order:d+1,archetype:r,hp:a,position:{x:o,z:l},...c?{overrides:c}:{}}));return{version:1,id:n,name:e,purpose:t,arena:{...vl},seed:0,enemies:s}}const Hh=[Bt("service-door","정비 통로","잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.",["remnant",82,0,5]),Bt("springwell","승강기 구덩이","도약 준비를 보고 다음 탄창의 화력을 정하세요.",["pouncer",83,0,6])],Vh=[Bt("tank","배수조","파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.",["burstSac",52,-1,5],["remnant",68,1,5]),Bt("platform","검문 승강장","포격체가 조준하는 동안 화력을 모으세요.",["artillery",115,0,8,{preparation:1}]),Bt("ramp","차량 경사로","충각수가 준비하는 동안 연속 탄창을 시험하세요.",["rambeast",145,0,6])],El=[Bt("wires","끊어진 전선로","두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.",["pouncer",78,-1,5],["remnant",98,1,6]),Bt("drums","연료 집적소","파열낭을 중심으로 모인 적에게 폭발을 연결하세요.",["burstSac",55,0,5],["remnant",90,-1.5,5.6],["remnant",84,1.5,5.5]),Bt("canal","유출 수로","도약과 포격 중 먼저 끊을 행동을 고르세요.",["pouncer",80,-2,5],["artillery",112,2.3,8,{preparation:2}]),Bt("nursery","부화실","무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.",["broodmother",202,0,7]),Bt("axle","폐차 차고","충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.",["rambeast",137,0,4.5],["remnant",70,2.2,5.5])],Gh=[Bt("vault","격납고 입구","밀집한 파열낭을 이용해 충각수를 노리세요.",["burstSac",61,0,4.4],["rambeast",180,-1.8,5],["pouncer",92,1.5,5]),Bt("silo","분리 저장고","멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.",["artillery",141,-3,8],["pouncer",102,2,5.3],["remnant",60,0,5]),Bt("brood","수문 배양실","무덤어미와 파열낭이 함께 있는 전장입니다.",["burstSac",56,-1.8,5.5],["broodmother",239,0,5.3]),Bt("junction","방폭 격벽","양쪽의 충각수가 번갈아 압박합니다.",["rambeast",166,-1.2,4.4],["rambeast",152,1.2,7])],Tl=[Bt("nest","위험 구역 · 산란장","포격을 차단하거나 무덤어미부터 제거할 수 있습니다.",["artillery",139,-1.7,7],["broodmother",249,.7,6.5]),Bt("furnace","위험 구역 · 소각로","세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.",["burstSac",63,0,4],["rambeast",168,-1.8,4.6],["pouncer",109,1.6,4.5],["remnant",66,0,6]),Bt("bunker","위험 구역 · 참호","도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.",["rambeast",169,-1,6.4],["artillery",145,3.3,6],["pouncer",111,.8,5.6])],$h=Bt("relay-crossfire","중계기 통로","가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.",["remnant",74,0,2.1],["artillery",62,3,7.2,{preparation:1}],["pouncer",108,-2,7]),Wh=Bt("valve-cluster","밸브 제어실","도약수와 포격체가 파열낭 주변에 모여 있습니다.",["burstSac",53,0,5.8],["artillery",125,-1.5,6.8,{preparation:1}],["remnant",94,1.3,6.2],["pouncer",100,.3,8.1]),Xh=Bt("extraction-gate","탈출 수문 · 성채수","성채수 체력 50%부터 원거리 충격파를 준비합니다.",["colossus",460,0,8],["burstSac",68,-2.2,8],["artillery",112,2.4,8.5]);[...Hh,...Vh,...El,...Gh,...Tl];function Dr(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const Al=12,qh="linear-ammo-v5",kt={hp:100,capacity:12,startingAmmo:{reinforced:2},rewardStrength:{normal:1,danger:3},victoryCredits:{normal:2,danger:3,boss:4},duplicationsPerShop:1,firstReroll:0,prices:{ammo:2,duplication:3,catalyst:3,attachment:{common:3,advanced:4,rare:5}},salePrice:1,rerollBase:1,rerollStep:1},Rl=[...El,$h],yr=[...Gh,Wh],jh=[{pool:Hh,kind:"normal"},{pool:Vh,kind:"normal"},{pool:El,kind:"normal"},{pool:Rl,kind:"normal"},{pool:yr,kind:"normal"},{pool:Tl,kind:"danger"}],Yh={pool:[Xh],kind:"boss"},vM=[...jh,Yh],_M=[...jh,{pool:Rl,kind:"normal"},{pool:yr,kind:"normal"},{pool:yr,kind:"normal"},{pool:Tl,kind:"danger"},{pool:yr,kind:"normal"},Yh];function Zh(n,e){const t=Dr(gy,Si(n+":mutations:"+e.id+":"+e.stage.id)),i=[];for(;;){const s=t.find(r=>!i.includes(r)&&vy(e.stage.enemies,[...i,r]));if(!s)return i;i.push(s)}}function xM(n,e="linear-12"){const t=e==="linear-7"?vM:_M,i=new Set;return t.map(({pool:s,kind:r},a)=>{const o="encounter-"+(a+1);let c=Dr(s,Si(n+":stage:"+o)).find(d=>!i.has(d.id));if(!c&&r==="normal"&&(c=Dr([...Rl,...yr],Si(n+":fallback:"+o)).find(d=>!i.has(d.id))),!c)throw new Error(o+"에 배정할 미사용 전장이 없습니다.");return i.add(c.id),{id:o,kind:r,stage:c}})}const yM=Object.freeze(["reinforced","follow_up","finisher","execution","vulnerability","pain","resonance","mixed","copy","wounding_round","serrated_round","split_round","pursuit_round","echo_round","conduit_round","pulse_round","wedge_round","convergence_round","explosive","highExplosive","stickyCharge","dispersal","residual"]),Un=Object.freeze([...yM,"vent_round","bequest_round","relay_round","transmute_round","fork_round","linked_round","amplify_round","lead_round","repeat_round","overheat_round","terminal_round","insulate_round","heat_charge_round","preserve_round","bank_round","conduct_round"]),MM=Object.freeze(Un.filter(pt)),wi=n=>n==="current"?MM:Un;function kc(n,e,t=!1,i="current"){switch(n){case"amplify_round":return wi(i).some(s=>{const r=ze[s];return!!e[s]&&("wound"in r||"stack"in r&&r.stack>0)});case"terminal_round":return!t||!!e.finisher;case"preserve_round":return wi(i).some(s=>!rn(s)&&!!e[s]);default:return!0}}function bM(n,e,t){const i=Dr(e,Si(n)),s=i.find(r=>rn(r)&&!0);return i.filter(r=>!rn(r)||r===s).slice(0,3)}const ki=Un.filter(n=>"wound"in ze[n]),Kn=Un.filter(n=>{const e=ze[n];return"stack"in e&&e.stack>0}),Jh=Un.filter(rn),Mr=[...Un.filter(n=>"hits"in ze[n]||"secondHit"in ze[n]),"repeat_round"],bs=Un.filter(n=>ze[n].base>=10),Ss=["conduit_round","pulse_round","conduct_round"],hr=["follow_up","relay_round"],Rs=["vent_round","heat_charge_round"],SM=["overheat_round","insulate_round"],au=["lead_round","terminal_round","resonance","mixed","bank_round","convergence_round"],wM=[...ki,...Kn,"vulnerability"],EM=Un.filter(n=>!rn(n)),TM=EM.filter(n=>ze[n].family!==ze.pursuit_round.family),AM=[[ki,[...Mr,"transmute_round","echo_round"],1],[[...ki,...Kn],["amplify_round"],1],[[...ki,...Kn],["bequest_round"],.7],[Kn,["residual"],1],[Kn,Kn,.65],[["vulnerability"],["pain"],1],[["vulnerability"],[...Ss,...bs,"execution","finisher"],.75],[Ss,[...Mr,...bs],.8],[Ss,Ss,.65],[Mr,["convergence_round"],1],[TM,["pursuit_round"],.8],[SM,Rs,1],[["overheat_round"],["insulate_round"],.8],[Un.filter(n=>ze[n].heat>=9),[...Rs,"overheat_round"],.5],[["reinforced"],[...hr,"repeat_round","copy"],1],[[...bs,"execution","resonance","mixed","split_round","wedge_round"],hr,.65],[["copy"],[...ki,...Kn,...hr,"resonance","mixed","execution","split_round"],.7],[Jh,["linked_round"],1],[["lead_round"],[...bs,...hr,...Ss],.55],[["terminal_round"],["finisher"],1],[["preserve_round"],[...bs,...ki,...Kn,"split_round"],.6],[["resonance"],["resonance"],.8]],RM={matchBarrel:[[...Mr,"fork_round","linked_round","pursuit_round"],1],heavyBarrel:[bs,.9],extendedMagazine:[au,.85],enhancedExtendedMagazine:[au,.85],muzzleBrake:[Rs,.7],linearCompensator:[Rs,.8],compensator:[Rs,.65],lightweightMagazine:[Rs,.5],laserSight:[["vulnerability"],1],tacticalLight:[Ss,1],laserLightModule:[["vulnerability"],1],infraredAimingModule:[[...Kn,"residual"],1],ergonomicGrip:[[...hr,"copy"],1],slimGrip:[[...wM,...Jh],.85],reflexSight:[["fork_round"],.8],microRedDot:[["execution"],.5]},Hc=new Map;for(const[n,e,t]of AM)for(const[i,s]of[[n,e],[e,n]])for(const r of i){const a=Hc.get(r)??new Map;for(const o of s)a.set(o,Math.max(a.get(o)??0,t));Hc.set(r,a)}function CM({ownedAmmo:n,attachments:e},t="current"){const i=new Map;function s(a,o){t==="current"&&!pt(a)||i.set(a,Math.max(i.get(a)??0,Math.min(1,o)))}const r=wi(t).filter(a=>(n[a]??0)>0);for(const a of r)Hc.get(a)?.forEach((o,l)=>s(l,o)),n[a]>=2&&s("resonance",.5);r.length>=2&&s("mixed",.5);for(const a of pl(e,void 0,"p220",t)){const o=RM[a];if(o)for(const l of o[0])s(l,o[1]);if(a==="texturedGrip"||a==="rubberGrip"||a==="extraPowerSpringMagazine")for(const l of r)ze[l].base>0&&n[l]===1&&s(l,.8);if(t==="current"&&a==="lightweightMagazine"&&s("vulnerability",.5),a==="laserLightModule"&&n.vulnerability)for(const l of Mr)s(l,.8)}return ki.some(a=>n[a])&&(e.rail==="infraredAimingModule"||n.residual)&&s("transmute_round",1),i}function PM(n,e="current"){const t=CM(n,e);return wi(e).filter(i=>!rn(i)||kc(i,n.ownedAmmo,!1,e)).map(i=>({round:i,score:t.get(i)??0}))}function LM(n,e,t){const i=[...n],s=()=>i.splice(Math.floor(t()*i.length),1)[0].round,r=s(),a=s(),o=i.map(({score:d})=>1+kt.rewardStrength[e]*d);let l=t()*o.reduce((d,u)=>d+u,0);const c=o.findIndex(d=>(l-=d)<0);return[r,a,i.at(c).round]}function IM(n,e,t,i="current"){if(e.kind==="boss")return[];const s=n+":ammo-reward:"+e.id,r=LM(PM(t,i),e.kind,Si(s));return Dr(r,Si(s+":display"))}function DM(n,e="p220",t=Math.random,i=Dx,s=!1,r=s?"original":"current"){const o=(r==="current"?ja:ih).filter(_=>!n.includes(_)&&Ei(_,e,void 0,r)&&(!s||_!=="enhancedExtendedMagazine"));if(!o.length)return;const l=s?qd:qd.filter(_=>o.some(m=>kn(m,r).rarity===_)),c=s?ay:i,d=l.reduce((_,m)=>_+c[m],0);let u=t()*d;const f=l.find(_=>(u-=c[_],u<0)),p=o.filter(_=>kn(_,r).rarity===f),g=p.length?p:o;return g[Math.min(g.length-1,Math.floor(t()*g.length))]}const UM={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduct_round||n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduct_round||n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.transmute_round&&(n.wounding_round||n.serrated_round)||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),rubberGrip:n=>ai(n)>0};function NM(n){return!!(n.fork_round||n.repeat_round||n.linked_round&&Un.some(e=>rn(e)&&n[e])||n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&qs(e)&&!rn(e)&&ze[e].family!=="HEALTH"))}function Kh(n,e,t="current"){if(t==="current"&&e==="laserLightModule")return!!n.vulnerability;if(t==="v11"){if(e==="slimGrip")return!!(n.vulnerability||n.wounding_round||n.serrated_round||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal||Un.some(i=>rn(i)&&n[i]));if(e==="ergonomicGrip")return!!(n.follow_up||n.relay_round||n.copy);if(e==="laserLightModule")return!!n.vulnerability}return t==="original"&&(e==="matchBarrel"||e==="heavyBarrel")?NM(n):UM[e]?.(n)!==!1}function FM(n,e,t="current"){return Ei(e,"p220",void 0,t)&&!Object.values(n.attachments).includes(e)&&!n.ownedAttachments.includes(e)&&Kh(n.ownedAmmo,e,t)}function zM(n,e,t=[],i="current"){const r=(i==="current"?ja:ih).filter(a=>t.includes(a)||!FM(n,a,i));return DM(r,"p220",e,void 0,i==="original",i)}function ai(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function OM(n,e){const t={...n};for(const i of e){if(!qs(i)||i==="standard"||!t[i])return;t[i]===1?delete t[i]:t[i]=t[i]-1}return t}function BM(n,e,t,i,s="v11"){const r=Math.max(0,ai(n)+i-e),a=r?wi(s).filter(l=>l!==t&&(n[l]??0)>0):[],o=a.reduce((l,c)=>l+n[c],0)>=r;return{overflow:r,discardOptions:a,canExchange:o}}const Qh=(n,e,t,i)=>({id:n,name:(i==="current"?je:ze)[e].name,detail:"조우당 보유량 +1발",effect:{kind:"ammo",round:e,amount:1},price:t});function Ja(n,e="current"){if(!n.progression||!Ka(n.phase))return[];const t=n.phase==="reward",i=t?n.progression.reward:wi(e).filter(r=>(n.ownedAmmo[r]??0)>0),s=t?"reward":"duplicate";return i.filter(r=>e!=="current"||pt(r)).map(r=>({...Qh(n.depth+"/"+s+"/"+r,r,t?0:kt.prices.duplication,e),source:s}))}const kM=(n,e,t)=>({id:n,name:kn(e,t).name,detail:(t==="original"?dh[e]?.summary:void 0)??(t==="original"||t==="expanded"?ml[e]?.summary:void 0)??kn(e,t).summary,effect:{kind:"attachment",item:e},price:kt.prices.attachment[kn(e,t).rarity]});function HM(n,e){const t=e?kt.victoryCredits[n.kind]:0,i=e?n.appliedMutationIds.length:0;return{baseVictoryCredits:t,mutationBonus:i,totalCredits:t+i}}function ef(n,e,t,i,s="current"){const r=e+"/shop/"+t,a=n+":"+r,o=bM(a+":ammo",wi(s)).slice(0,2);if((s==="current"||s==="v11")&&o.includes("amplify_round")&&!kc("amplify_round",i.ownedAmmo,!1,s)){const c=o[0]==="amplify_round"?1:0,d=wi(s).filter(u=>kc("amplify_round",{[u]:1},!1,s));d.includes(o[c])||(o[c]=d[Math.floor(Si(a+":pair")()*d.length)])}const l=zM(i,Si(a+":gear"),[],s);return[...o.map(c=>Qh(r+"/"+c,c,kt.prices.ammo,s)),l?kM(r+"/"+l,l,s):{id:r+"/empty",name:"부착물",detail:"제공 가능한 부착물 없음",effect:{kind:"unavailable"},price:0},{id:e+"/shop/catalyst",name:"변이 촉진제",detail:"이번 작전 동안 변이 한도 +1 · 소모되지 않음",effect:{kind:"catalyst",visit:e},price:kt.prices.catalyst}]}const tf=n=>kt.rerollBase+kt.rerollStep*n,nf=n=>n===0?kt.firstReroll:tf(n),Ka=n=>n==="reward"||n==="shop";function Ur(n,e,t,i,s="current"){const r=(s==="current"?pt:qs)(t)&&t!=="standard"?n.ownedAmmo[t]??0:0,a=e==="sell"?kt.salePrice:0,l=(e==="sell"?n.phase==="shop":e==="discard"&&Ka(n.phase))&&!n.pending&&Number.isSafeInteger(i)&&i>0&&i<=r,c=l?i:0;return{valid:l,owned:r,remaining:r-c,usedAfter:ai(n.ownedAmmo)-c,unitPrice:a,creditsGain:a*c}}const Cl=n=>(n.effect.kind!=="ammo"||pt(n.effect.round))&&(n.effect.kind!=="attachment"||_r(n.effect.item));function sf(n,e,t="current"){if(t==="current"&&!Cl(e))return{reason:"이전 판본의 진열",disabled:!0,detail:"",overflow:0,discardOptions:[]};let i="",s=e.detail,r=0,a=[];e.source==="duplicate"&&(!n.progression||n.progression.duplications>=kt.duplicationsPerShop)?i="복제 완료":(e.effect.kind==="catalyst"?n.catalystVisit===e.effect.visit:n.purchased.includes(e.id))?i="구매 완료":n.credits<e.price&&(i="보급권 부족");const o=e.effect;if(o.kind==="unavailable"&&(i=e.detail),o.kind==="ammo"){const l=BM(n.ownedAmmo,n.capacity,o.round,o.amount,t);({overflow:r,discardOptions:a}=l),l.canExchange||(i||="교환할 보유 특수탄 부족")}if(o.kind==="attachment"){const l=kn(o.item,t);(!Ei(o.item,"p220",void 0,t)||n.ownedAttachments.includes(o.item))&&(i||="장착 또는 보유 중"),s+=n.attachments[l.slot]?" · 보관":" · 빈 슬롯에 장착",l.slot==="magazine"&&(s+=" · 장착 시 "+ii({...n.attachments,magazine:o.item},void 0,"p220",t)+"칸"),Kh(n.ownedAmmo,o.item,t)||(s+=" · 현재 보유탄으로 발동 불가")}return{reason:i,disabled:!!i,detail:s,overflow:r,discardOptions:a}}const Ga=n=>n!=="combat",qt=n=>n.schedule[n.depth-1];function rf(n,e="LOCAL",t=n,i="linear-12"){return{version:Al,generation:qh,scheduleGeneration:i,resultsSince:0,detonationSince:0,ammoRevisionSince:0,seed:n,instanceId:t,buildId:e,attachmentBalanceRevision:0,contentBalanceRevision:0,progression:{since:0,reward:[],duplications:0},revision:0,phase:"entry",depth:1,schedule:xM(n,i),hp:kt.hp,maxHp:kt.hp,credits:0,catalysts:0,catalystVisit:null,capacity:kt.capacity,ownedAmmo:{...kt.startingAmmo},ownedAttachments:[],attachments:{},offers:[],purchased:[],rerolls:0,pending:null,encounters:0,activeMs:0,log:[]}}function In(n,e,t){return{...n,...t,revision:n.revision+1,log:[...n.log,{...e,atRevision:n.revision}]}}function VM(n){return Math.min(n.catalysts,Zh(n.seed,qt(n)).length)}function af(n,e,t,i){const s=qt(n);if(n.phase!=="entry"||i!==n.revision||e!==s.id||!Number.isSafeInteger(t)||t<0||t>n.catalysts)return n;const r=Zh(n.seed,s).slice(0,t);return r.length!==t?n:In(n,{type:"enter",encounterId:e,count:t,appliedMutationIds:r},{phase:"combat",schedule:n.schedule.map(a=>a===s?{...a,appliedMutationIds:r}:a)})}function of(n,e,t,i,s="current"){const r=qt(n);if(i!==n.revision||n.phase!=="combat"||e!==r.id||!r.appliedMutationIds||!Array.isArray(t))return n;let a=Nc(r.stage,n.ownedAmmo,void 0,n.hp,r.appliedMutationIds,s);const o=i<n.detonationSince,l=[];for(const{targetId:b,magazine:T}of t){const C=Eh(a,b);if(C===a||!Array.isArray(T))return n;const A=[...Fc(C,T,n.attachments,s,o)].at(-1);if(!A)return n;a=A.state,l.push({targetId:b,magazine:[...T]})}if(a.phase!=="victory"&&a.phase!=="defeat")return n;const c=n.revision>=n.resultsSince,{damage:d,hpRemoved:u,absorbed:f,overkill:p,kills:g,usedAmmo:_}=a.stats,m={hp:a.playerHp,damageTaken:a.stats.damageTaken,turns:a.turns,shots:a.stats.cartridges,hits:a.stats.hits,...a.deathCause&&{deathCause:a.deathCause},...c&&{details:{damage:d,hpRemoved:u,absorbed:f,overkill:p,kills:g,usedAmmo:_,consumedSpecial:ai(a.ownedAmmo)-ai(a.finalStock)}}},h=a.phase==="victory",y=h?r.kind==="boss"?"victory":c?"results":"reward":"death",x=HM(r,h),v=h&&r.kind!=="boss"&&n.progression?IM(n.seed,r,n,s):void 0;return In(n,{type:"fight",encounterId:e,kind:r.kind,volleys:l,result:m,settlement:x,...v&&{reward:v}},{...v&&n.progression&&{progression:{...n.progression,reward:[...v]}},phase:y,hp:m.hp,credits:n.credits+x.totalCredits,encounters:n.encounters+Number(h)})}function cf(n,e){return e!==n.revision||n.phase!=="results"?n:In(n,{type:"acknowledgeResults",encounterId:qt(n).id},{phase:"reward"})}function lf(n,e){return{...n,phase:"shop",rerolls:0,...n.progression&&{progression:{...n.progression,reward:[],duplications:0}},offers:ef(n.seed,qt(n).id,0,n,e),purchased:[]}}function df(n,e,t="current"){if(e!==n.revision||!Ka(n.phase)||n.pending)return n;const i=In(n,{type:n.phase==="reward"&&n.progression?.reward.length?"skipReward":"advance"},{});return n.phase==="reward"?lf(i,t):{...i,phase:"entry",depth:n.depth+1,rerolls:0,offers:[],purchased:[]}}function uf(n,e,t="current"){const i=n.progression?nf(n.rerolls):tf(n.rerolls);if(e!==n.revision||n.phase!=="shop"||n.pending||n.credits<i)return n;const s=n.rerolls+1;return In(n,{type:"reroll",...n.progression&&{cost:i}},{credits:n.credits-i,rerolls:s,purchased:[],offers:ef(n.seed,qt(n).id,s,n,t)})}function hf(n,e,t){return t!==n.revision||n.pending?.offerId!==e?n:In(n,{type:"cancelExchange",offerId:e},{pending:null})}function Vc(n,e,t,i=[],s="current"){if(t!==n.revision||!Ka(n.phase)||!Array.isArray(i)||n.pending&&n.pending.offerId!==e)return n;const r=(n.phase==="shop"?n.offers.find(u=>u.id===e):void 0)??Ja(n,s).find(u=>u.id===e);if(!r||r.effect.kind==="unavailable")return n;const a=sf(n,r,s);if(a.disabled)return n;if(r.effect.kind==="catalyst"){const u=qt(n).id;return i.length||n.pending||r.effect.visit!==u||n.catalystVisit===u?n:In(n,{type:"take",offerId:e,discarded:[]},{credits:n.credits-kt.prices.catalyst,catalysts:n.catalysts+1,catalystVisit:u})}if(a.overflow&&!n.pending)return i.length?n:In(n,{type:"exchange",offerId:e},{pending:{offerId:e}});if(i.length!==a.overflow||i.some(u=>!a.discardOptions.includes(u)))return n;const o=OM(n.ownedAmmo,i);if(!o)return n;const l=r.source==="reward"?"claimReward":r.source==="duplicate"?"duplicate":"take",c=In(n,{type:l,offerId:e,discarded:[...i]},{ownedAmmo:o,pending:null,purchased:r.source?n.purchased:[...n.purchased,e],credits:n.credits-r.price}),d=r.effect;if(d.kind==="ammo")o[d.round]=(o[d.round]??0)+d.amount;else{c.ownedAttachments=[...c.ownedAttachments,d.item];const u=kn(d.item,s).slot;c.attachments[u]||(c.attachments={...c.attachments,[u]:d.item})}return l==="claimReward"?lf(c,s==="current"?"current":"v11"):(l==="duplicate"&&n.progression&&(c.progression={...n.progression,duplications:n.progression.duplications+1}),c)}function ff(n,e,t,i,s,r="current"){if(e!==n.revision)return n;const a=Ur(n,t,i,s,r);if(!a.valid)return n;const o={...n.ownedAmmo};return a.remaining>0?o[i]=a.remaining:delete o[i],In(n,{type:t,round:i,quantity:s},{ownedAmmo:o,credits:n.credits+a.creditsGain})}function pf(n,e,t,i,s="current"){if(n.revision!==e||!Ga(n.phase)||!oi.includes(t)||(n.attachments[t]??null)===i)return n;const r={...n.attachments};if(i===null)delete r[t];else{if(!n.ownedAttachments.includes(i)||!Ei(i,"p220",t,s))return n;r[t]=i}return In(n,{type:"equipment",slot:t,item:i},{attachments:r})}function GM(n,e){const t=document.createElement("dialog");t.className="ammo-transaction run-equipment",t.setAttribute("aria-labelledby","equipment-title"),n.append(t);let i="barrel";function s(r){if(!Ga(r.phase))return;const a=r.attachments[i],o=r.ownedAttachments.filter(d=>d!==a&&Ei(d,"p220",i)),l=a?[a,...o]:o,c=d=>i==="magazine"?` · 탄창 ${ii(r.attachments)} → ${ii({...r.attachments,magazine:d})}칸`:"";t.innerHTML=`<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${oi.map(d=>{const u=r.attachments[d];return`<button data-equipment-slot="${d}" aria-pressed="${i===d}"><small>${Bs[d]}</small>${u?en[u].name:"빈 슬롯"}</button>`}).join("")}</div>
      <h3>${Bs[i]}</h3><ul>${l.map(d=>`<li><strong>${en[d].name}</strong>
        <small><span class="attachment-rarity" data-rarity="${en[d].rarity}">${fl[en[d].rarity]}</span> · ${a===d?"장착 중":"보관"}</small>
        <p>${en[d].summary}</p><button data-item="${d}">${a===d?"해제"+c():"장착"+c(d)}</button></li>`).join("")}</ul>
      ${l.length?"":"<p>보유 부착물 없음</p>"}`,t.querySelector("[data-close]").onclick=()=>t.close();for(const d of t.querySelectorAll("[data-equipment-slot]"))d.onclick=()=>{i=d.dataset.equipmentSlot,s(r)};for(const d of t.querySelectorAll("[data-item]"))d.onclick=()=>{const u=d.dataset.item;e(r.revision,i,a===u?null:u)};t.open||t.showModal(),t.querySelector("[aria-pressed=true]").focus({preventScroll:!0})}return{show:s,refresh(r){t.open&&(r&&Ga(r.phase)?s(r):t.close())}}}function $M(n){return{version:1,stage:qt(n).stage,build:{version:1,weapon:"p220",id:"run",name:"탈출 장비",purpose:"",ownedAmmo:n.ownedAmmo,magazine:[],attachments:n.attachments}}}function WM(n,e,t,i,s,r){const a=$M(i),o=qt(i).appliedMutationIds,l=o.map(_=>xl[_]),c=l.length?`<details class="mutation-strip">
    <summary>${Et("mutation")} 변이 ${l.length} · ${l.map(_=>_.name).join(" · ")}</summary>
    ${l.map(_=>`<p><b>${_.name}</b> ${_.detail}</p>`).join("")}</details>`:"";n.innerHTML=`<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${Ut(a.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    ${c}${Ah}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`,n.querySelector(".run-scene-dock").append(e);let d=!0;const u=new Dh(a,p,i.hp,o),f=Oh(n.querySelector(".lab-planner"),u,()=>d,"extraction");function p(_){if(!d)return;const m=u.state;_==="reset"&&(t.resetLabScene(),f.reset()),n.dataset.phase=m.phase;const h=u.preview();if(Rh(n,t,u,_,h),s(m.playerHp??i.hp),m.phase==="defeat"||m.phase==="victory"){r(u.history);return}f.render(h)}function g(_){const h=_.target.closest("button[data-target]");h&&!h.disabled&&u.selectTarget(h.dataset.target)}return n.addEventListener("click",g),t.onSelectTarget=_=>{d&&u.selectTarget(_)},p("reset"),()=>{d=!1,u.cancel(),f.destroy(),t.onSelectTarget=void 0,n.removeEventListener("click",g)}}function XM(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction",i.setAttribute("aria-labelledby","ammo-transaction-title"),i.innerHTML=`<form data-ammo-info><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2><div data-transaction-stats></div>
    <p data-terms hidden></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`,n.append(i);const s=p=>i.querySelector(p),r=s("input"),a=s("[data-confirm-ammo]"),o=s("[data-less]"),l=s("[data-more]");let c;const d=(p,g)=>`<div><dt>${p}</dt><dd>${g}</dd></div>`;function u(){if(!c)return;const{run:p,mode:g,round:_}=c,m=r.valueAsNumber,h=Ur(p,g,_,m);o.disabled=!Number.isInteger(m)||m<=1,l.disabled=!Number.isInteger(m)||m>=h.owned,a.disabled=!h.valid,s("dl").innerHTML=h.valid?d("거래 후 남는 탄약",`${Et("stock")}${h.remaining}발`)+(g==="sell"?d("받을 보급권",`+${h.creditsGain}장`):""):d("선택 가능 수량",`1~${h.owned}발`),a.textContent=(h.valid?m+"발 ":"")+(g==="sell"?"판매 확정":"영구 폐기")}function f(){c=void 0,i.open&&i.close()}return o.onclick=()=>{r.stepDown(),u()},l.onclick=()=>{r.stepUp(),u()},r.oninput=u,s("[data-cancel]").onclick=f,i.addEventListener("cancel",f),s("form").onsubmit=p=>{if(p.preventDefault(),!c||!i.open||a.disabled)return;const{run:g,mode:_,round:m}=c,h=r.valueAsNumber;f(),t(g.revision,_,m,h)},{open(p,g){const _=e();if(!_||i.open)return;const m=Ur(_,p,g,1);if(!m.valid)return;c={run:_,mode:p,round:g},s("[data-operation]").textContent=p==="sell"?"상점 판매":"휴대 탄약 폐기",s("h2").textContent=je[g].name,s("[data-transaction-stats]").innerHTML=ri(g,!1,new Dn(_.attachments));const h=s("[data-terms]");h.hidden=p!=="sell",h.textContent=`1발당 보급권 ${m.unitPrice}장`,r.max=String(m.owned),r.value="1",u(),i.showModal(),s("[data-cancel]").focus({preventScroll:!0})},close:f,destroy(){f(),i.remove()}}}const qM=[["direct","직접","damage"],["echo","반향","echo"],["wound","상처","wound"],["impact","충격","transfer"],["explosion","폭발","explosive"],["burst","파열","spread"]];function jM(n){return n>0&&n<.1?"&lt;0.1%":n>99.9&&n<100?"&gt;99.9%":Number(n.toFixed(1))+"%"}const Gc=new Intl.NumberFormat("ko-KR"),ei=(n,e,t)=>`<div><dt>${e}</dt><dd data-stat="${n}">${Gc.format(t)}</dd></div>`;function YM(n){const{turns:e,shots:t,hits:i,damageTaken:s,hp:r,details:a}=n;return`<dl class="fight-stats">
    ${ei("turns","전투 턴",e)}${ei("shots","사용 탄약",t)}${ei("hits","타격 횟수",i)}
    ${ei("damageTaken","받은 피해",s)}${ei("hp","남은 체력",r)}
    ${a?ei("kills","처치 수",a.kills):""}
  </dl>${a?`<div class="special-usage">${Et("stock")} 특수탄 사용 ${t-(a.usedAmmo.standard??0)}발 · 소모 ${a.consumedSpecial}발</div>`:""}`}function ZM({details:n}){if(!n)return"<p>이전 교전의 세부 피해 기록이 없습니다.</p>";const{damage:e,hpRemoved:t,absorbed:i,overkill:s}=n,r=Object.values(e).reduce((a,o)=>a+o,0);return`<section class="damage-report${r>=1e4?" wide-values":""}" aria-label="피해 유형별 비중">
    <div class="damage-heading"><h2>총 피해량</h2><strong data-stat="total">${Gc.format(r)}</strong></div>
    <div class="damage-basis">보호막 흡수·초과 피해 포함</div>
    <ul>${qM.map(([a,o,l])=>{const c=e[a],d=r?c/r*100:0;return`<li data-channel="${a}">
        <span>${Et(l)} ${o} 피해</span>
        <i aria-hidden="true"><i style="width:${d}%"></i></i>
        <b>${Gc.format(c)}</b><span class="damage-share">${jM(d)}</span></li>`}).join("")}</ul>
    <dl class="damage-allocation">
      ${ei("hpRemoved","실제 체력 감소량",t)}
      ${ei("absorbed","보호막 흡수량",i)}
      ${ei("overkill","초과 피해량",s)}
    </dl></section>`}const JM=n=>`${Math.floor(n/6e4)}분 ${Math.floor(n/1e3)%60}초`;function KM(n){return`<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">단일 무기 작전 · P220</span>
      <h1>동굴<br><em>탈출</em></h1>
      <p>정체를 알 수 없는 동굴에 갇혔습니다. 탄창을 꾸려 탈출 수문까지 돌파하세요.</p>
      <div class="cover-actions">${n?`<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${n.depth} / ${n.schedule.length}전 · 체력 ${n.hp}${n.phase==="combat"?" · 조우 진입부터 재개":""}</small>`:""}
        <button class="${n?"":"primary"}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`}function QM(n){return`<div class="operation-status"><span>체력 <b><strong data-hp>${n.hp}</strong> / ${n.maxHp}</b></span>
    <span>보급권 <b data-credits>${n.credits}장</b></span><span>조우 <b>${n.depth} / ${n.schedule.length}</b></span></div>`}const Pl={normal:"일반 교전",danger:"위험 교전",boss:"보스 교전"};function eb(n){const{stage:e,kind:t,id:i}=qt(n),s=VM(n),r=Array.from({length:s+1},(a,o)=>`<option value="${o}">${o}개</option>`).join("");return`<div class="lab-columns entry-screen" data-inventory-revision="${n.revision}">
    <section class="lab-field"><div class="field-head"><h2>${Ut(e.name)}</h2><strong>${Pl[t]}</strong></div>
      <div class="run-scene-dock"></div>
      <div class="entry-roster">${e.enemies.map(a=>Ot[a.archetype].name).join(" · ")}</div>
    </section>
    <section class="run-panel entry-controls">
      <span class="sector-label">${Et("mutation")} 변이 촉진제 ${n.catalysts}개</span>
      <label>변이 수 <select data-count ${s?"":"disabled"}>${r}</select> / 최대 ${s}개</label>
      <p>${s?"진입하면 변이가 공개되고 고정됩니다.":"상점에서 촉진제를 사면 변이를 선택할 수 있습니다."}</p>
      <div class="entry-credits">${Et("credits")} 승리 보급권 <b>기본 ${kt.victoryCredits[t]} + 변이 <output data-bonus>0</output>장</b></div>
      <button class="primary" data-enter="${i}">전투 진입 →</button>
    </section></div>`}const mf=n=>Object.keys(n.ownedAmmo).filter(pt).filter(e=>e!=="standard"&&(n.ownedAmmo[e]??0)>0);function tb(n){const e=new Dn(n.attachments),t=mf(n),i=ai(n.ownedAmmo);return`<details class="run-kit" data-inventory-revision="${n.revision}"><summary>휴대 장비 <span>P220 · ${ii(n.attachments)}칸</span><span>탄약 ${i}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${je.standard.name}${ri("standard",!1,e)}</span>${Vs(1/0)}</li>
    ${t.map(s=>`<li data-ammo-info><span class="kit-ammo">${je[s].name}${ri(s,!1,e)}</span><span class="kit-quantity">${Vs(n.ownedAmmo[s]??0,{unit:"발"})}
      ${Ur(n,"discard",s,1).valid?`<button data-open-discard="${s}" aria-label="${je[s].name} 폐기">폐기</button>`:""}</span></li>`).join("")}</ul></section>
    <section><h3>변이 촉진제 ${n.catalysts}개</h3><h3>부착물</h3><ul>${oi.map(s=>{const r=n.attachments[s];return`<li>${Bs[s]}<b title="${r?Ut(en[r].summary):""}">${r?en[r].name:"빈 슬롯"}</b></li>`}).join("")}</ul></section></div></details>
    <button data-manage ${Ga(n.phase)?"":"disabled"}>부착물 관리</button>`}function nb(n){const e=new Dn(n.attachments),t=mf(n);return t.length?`<ul class="sale-list">${t.map(i=>{const s=Ur(n,"sell",i,1);return`<li data-ammo-info><div><strong>${je[i].name}</strong>${ri(i,!1,e)}<span class="sale-terms">${Vs(s.owned,{unit:"발"})} · 보급권 ${s.unitPrice}장/발</span></div>
      <button data-open-sell="${i}" aria-label="${je[i].name} 판매">판매</button></li>`}).join("")}</ul>`:'<p class="sale-empty">판매할 특수탄이 없습니다.</p>'}function Ll(n,e){const t=sf(n,e),i=e.effect,s=i.kind==="attachment"?en[i.item]:void 0,r=n.pending?.offerId===e.id,a=t.disabled||!!n.pending&&!r,o=i.kind==="ammo"&&i.round,l=e.source==="reward",c=e.source==="duplicate",d=c&&Il(n),u=r?"교환 확정":t.overflow?"교환할 탄 선택":l?"선택":c?"복제 확정":"구매",f=o?n.ownedAmmo[o]??0:0,p=Ut(t.reason||u);return`<article class="offer-card" data-offer-kind="${i.kind}"${s?` data-rarity="${s.rarity}"`:""}${o?" data-ammo-info":""}>
    ${o&&i.kind==="ammo"?`<span class="sector-label ammo-category">${je[o].role==="support"?"지원":"공격"} · 특수탄</span>
      <div class="ammo-offer-head"><h2><i class="round-mark" aria-hidden="true"></i>${Ut(e.name)}</h2>${Vs(f)}</div>
      ${ri(o,!1,new Dn(n.attachments))}<small>${c?`조우당 보유량 ${f}발${d?"":` → ${f+1}발`}`:l?"":`조우당 보유량 +${i.amount}발`}</small>`:`${s?`<span class="sector-label">${Bs[s.slot]} · ${fl[s.rarity]}</span>`:i.kind==="catalyst"?`<span class="sector-label">${Et("mutation")} 방문당 1개 · 보유 ${n.catalysts}개</span>`:""}
        <h2>${Ut(e.name)}</h2><p>${Ut(t.detail)}</p>`}
    ${i.kind==="unavailable"?"":`<div class="offer-control">
      ${r?`<label>보유 한도 초과 · 폐기할 탄약 1발<select data-exchange><option value="">탄종 선택</option>
        ${t.discardOptions.map(g=>`<option value="${g}">${je[g].name} (${n.ownedAmmo[g]}발) −1발</option>`).join("")}</select></label>
        <button data-cancel-exchange>취소</button>`:""}
      <small>${l?"무료 · 1발":`보급권 ${e.price}장`}</small>
      <button class="primary" data-offer="${Ut(e.id)}" aria-label="${Ut(e.name)} ${p}" ${a||r?"disabled":""}>${p}</button></div>`}</article>`}function gf(n){const e=qt(n),t=n.log.find(i=>i.type==="fight"&&i.encounterId===e.id);return t?.type==="fight"?t:void 0}function $c(n){const e=gf(n);if(!e)return"";const{baseVictoryCredits:t,mutationBonus:i,totalCredits:s}=e.settlement,r=(a,o)=>`<div><dt>${a}</dt><dd>+${o}</dd></div>`;return`<dl class="settlement-credits">
    ${r(Pl[e.kind]+" 승리",t)}
    ${r("변이 "+i+"개",i)}
    <div class="settlement-total"><dt>합계</dt><dd>${Et("credits")}+${s}</dd></div>
  </dl>`}function ib(n){const e=Ja(n);return e.length?`<section class="run-panel reward-panel" data-inventory-revision="${n.revision}">
    <div class="reward-heading"><div><span class="sector-label">${n.depth}번째 조우 · ${Ut(qt(n).stage.name)}</span>
      <h1>교전 보상</h1></div>${$c(n)}</div>
    <div class="panel-heading"><strong>탄약 선택 · 1종</strong><span>휴대 탄약 ${ai(n.ownedAmmo)} / ${n.capacity}발</span></div>
    <div class="offer-grid">${e.map(t=>Ll(n,t)).join("")}</div>
    <div class="trade-navigation"><button data-advance ${n.pending?"disabled":""}>건너뛰기 →</button></div>
  </section>`:`<section class="run-panel settlement-panel" data-inventory-revision="${n.revision}">
    <span class="sector-label">${n.depth}번째 조우 · ${Ut(qt(n).stage.name)}</span>
    <h1>보급권 정산</h1>${$c(n)}
    <button data-advance class="primary">상점으로 →</button>
  </section>`}function Il(n){return(n.progression?.duplications??0)>=kt.duplicationsPerShop}function sb(n,e){const t=Ja(n),i=Il(n),s=i?t.find(r=>n.log.some(a=>a.type==="duplicate"&&a.offerId===r.id)):t.find(r=>r.id===(n.pending?.offerId??e))??t[0];return`<div class="duplication-panel">
    <div><span class="sector-label">탄약 복제 · 방문당 ${kt.duplicationsPerShop}회</span>
      <p>복제 비용 ${Et("credits")} 보급권 ${kt.prices.duplication}장 · 남은 공간 ${n.capacity-ai(n.ownedAmmo)}발</p>
      ${i?'<strong role="status">이번 상점에서 복제 완료</strong>':""}
      ${s?`<label>${i?"복제한 탄약":"복제할 탄약 선택"}<select data-duplicate-choice ${n.pending||i?"disabled":""}>
        ${t.map(r=>r.effect.kind==="ammo"?`<option value="${r.id}" ${r===s?"selected":""}>${r.name} · ${n.ownedAmmo[r.effect.round]}발</option>`:"").join("")}
      </select></label>`:i?"":"<p>복제할 특수탄이 없습니다.</p>"}</div>
    ${s?Ll(n,s):""}
  </div>`}function rb(n,e="buy",t){const i=nf(n.rerolls);return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div>
    <span class="sector-label">${n.depth}번째 조우 · ${Ut(qt(n).stage.name)}</span>
    <h1>상점</h1></div></div>
    <div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      ${Object.entries({buy:"구매",sell:"판매",duplicate:"탄약 복제"}).map(([s,r])=>`<button data-shop-tab="${s}" aria-pressed="${e===s}" ${n.pending&&e!==s?"disabled":""}>${r}</button>`).join("")}</div>
      <span>휴대 탄약 <b>${ai(n.ownedAmmo)} / ${n.capacity}발</b></span></div>
    ${e==="duplicate"?sb(n,t):e==="sell"?nb(n):`<div class="offer-grid shop-offers">${n.offers.filter(Cl).map(s=>Ll(n,s)).join("")}</div>`}
    <div class="trade-navigation">
      ${e==="buy"?`<button data-reroll ${n.credits<i||n.pending?"disabled":""}>진열 교체 · ${i?`보급권 ${i}장`:"무료"}</button>`:""}
      ${e==="duplicate"&&!n.pending?`<button data-close-duplicate>${Il(n)?"구매로 돌아가기":"취소"}</button>`:""}
      <button data-advance class="primary" ${n.pending?"disabled":""}>다음 조우 →</button>
    </div></section>`}function ab(n,e=!1){const t=n.phase==="victory",{stage:i,kind:s}=qt(n),r=gf(n).result,a=t||n.phase==="death",o=r.deathCause,l=o&&{contact:"근접 접촉 · 즉사",artillery:"포격체의 포격 · 체력 소진",shockwave:"성채수의 충격파 · 체력 소진"}[o],c=Object.values(n.attachments).map(f=>en[f].name),d=Object.keys(n.ownedAmmo).filter(pt).sort((f,p)=>(n.ownedAmmo[p]??0)-(n.ownedAmmo[f]??0)).slice(0,3),u=n.phase==="death"?"교전 패배":"교전 승리";return`<section class="run-panel outcome ${n.phase==="death"?"fallen":"extracted"}" data-inventory-revision="${n.revision}" aria-label="교전 결과">
    <div class="outcome-grid"><div class="fight-summary">
      <span class="sector-label">${n.depth} / ${n.schedule.length} · ${Pl[s]}${a?" · "+u:""}</span>
      <h1>${a?t?"탈출 성공":"작전 중 사망":u}</h1>
      <h2>${Ut(i.name)}</h2>
      ${l?`<p class="death-cause">${l}</p>`:""}
      ${YM(r)}
      ${a?`<details class="mission-summary" ${e?"":"open"}>
        <summary><strong>작전 기록</strong> · ${JM(n.activeMs)} · 조우 승리 ${n.encounters}회</summary>
        ${t?$c(n):""}
        <p>P220 · ${d.map(f=>je[f].name+" "+n.ownedAmmo[f]+"발").join(" · ")||"표준탄"}</p>
        ${c.length?`<p>${c.join(" · ")}</p>`:""}</details>`:""}
    </div>${ZM(r)}</div>
    <div class="trade-navigation">${a?'<button class="primary" data-new>새 작전 →</button>':'<button class="primary" data-results>보상 확인 →</button>'}</div>
  </section>`}const Xi=`zombie-shot.extraction.linear.v${Al}`,vf="zombie-shot.extraction.linear.v11",ob="zombie-shot.extraction.linear.v10",cb="zombie-shot.extraction.linear.v9",lb="zombie-shot.extraction.linear.v8",db="zombie-shot.extraction.linear.v7",ub="zombie-shot.extraction.v1";function xs(n,e=ub){const t=n.getItem(e);if(!t)return!1;try{return!["victory","death"].includes(JSON.parse(t)?.phase)}catch{return!0}}function hb(n,e,t){const i=e.atRevision;switch(e.type){case"enter":return af(n,e.encounterId,e.count,i);case"fight":return of(n,e.encounterId,e.volleys,i,t);case"acknowledgeResults":return cf(n,i);case"skipReward":case"advance":return df(n,i,t);case"reroll":return uf(n,i,t);case"exchange":return Vc(n,e.offerId,i,[],t);case"cancelExchange":return hf(n,e.offerId,i);case"claimReward":case"duplicate":case"take":return Vc(n,e.offerId,i,e.discarded,t);case"discard":case"sell":return ff(n,i,e.type,e.round,e.quantity,t);case"equipment":return pf(n,i,e.slot,e.item,t);default:return n}}function ga(n,e){const t=e==="expanded"?{attachmentBalanceRevision:n.revision}:{contentBalanceRevision:n.revision};return{...n,...t,offers:n.offers.map(i=>{if(i.effect.kind!=="attachment")return i;const s=i.effect.item,r=(e==="expanded"?ml[s]?.summary:void 0)??Ux(s).summary;return{...i,detail:r}})}}function ou(n){return{...n,progression:{since:n.revision,reward:[],duplications:0}}}function Ho(n){if(n.phase==="death"||n.phase==="victory")return n;if(Object.entries(n.ownedAmmo).some(([i,s])=>s>0&&!pt(i))||Object.values(n.attachments).some(i=>!_r(i))||n.ownedAttachments.some(i=>!_r(i))||n.pending&&![...n.offers,...Ja(n)].some(i=>i.id===n.pending?.offerId&&Cl(i)))return null;const e=[];for(const i of n.offers){const s=i.effect;if(s.kind==="ammo")e.push(pt(s.round)?{...i,name:Qi[s.round].name}:i);else if(s.kind==="attachment")if(_r(s.item)){const r=Ji[s.item];e.push({...i,name:r.name,detail:r.summary})}else e.push(i);else e.push(i)}const t=Object.fromEntries(Object.entries(n.ownedAmmo).filter(([i])=>pt(i)));return{...n,offers:e,ownedAmmo:t}}function ws(n=localStorage,e=!1){try{return fb(n.getItem(Xi)??n.getItem(vf),e,!0)}catch{return null}}function fb(n,e,t){try{let i=function(g){return a===g.revision&&a>0&&(g=ga(g,"expanded")),o===g.revision&&o>0&&(g=ga(g,"v11")),l===g.revision&&l>0&&(g=ou(g)),g};if(!n)return null;const s=JSON.parse(n),r=s?.version===11;if(!r&&s?.version!==Al||s.generation!==qh||typeof s.seed!="string"||typeof s.buildId!="string"||typeof s.instanceId!="string"||!Number.isFinite(s.activeMs)||s.activeMs<0||!Array.isArray(s.log)||s.log.length!==s.revision||!e&&["death","victory"].includes(s.phase))return null;const a=s.attachmentBalanceRevision;if(a!==void 0&&(!Number.isSafeInteger(a)||a<0||a>s.revision))return null;const o=s.contentBalanceRevision;if(o!==void 0&&(a===void 0||!Number.isSafeInteger(o)||o<a||o>s.revision))return null;const l=s.progression?.since;if(s.progression!==void 0&&(o===void 0||!Number.isSafeInteger(l)||l<o||l>s.revision))return null;const c=s.scheduleGeneration===void 0;if(!c&&(l===void 0||s.scheduleGeneration!=="linear-7"&&s.scheduleGeneration!=="linear-12"))return null;let d=rf(s.seed,s.buildId,s.instanceId,c?"linear-7":s.scheduleGeneration);if(c&&s.resultsSince!==void 0)return null;const u=c?s.revision:s.resultsSince;if(!Number.isSafeInteger(u)||u<(l??0)||u>s.revision||d.scheduleGeneration==="linear-12"&&u!==0)return null;d.resultsSince=u;const f=s.detonationSince===void 0?s.revision:s.detonationSince;if(!Number.isSafeInteger(f)||f<u||f>s.revision)return null;d.detonationSince=f;const p=r?s.revision:s.ammoRevisionSince;if(!Number.isSafeInteger(p)||p<f||p>s.revision)return null;d.ammoRevisionSince=p,l!==0&&delete d.progression,o!==0&&delete d.contentBalanceRevision,a!==0&&delete d.attachmentBalanceRevision;for(const g of s.log){if(d=i(d),!r&&p>0&&p===d.revision){const h=Ho(d);if(!h)return null;d=h}const _=d.attachmentBalanceRevision===void 0?"original":d.contentBalanceRevision===void 0?"expanded":r||d.revision<p?"v11":"current",m=hb(d,g,_);if(m===d)return null;d=m}if(d=i(d),!r&&p>0&&p===d.revision){const g=Ho(d);if(!g)return null;d=g}d.activeMs=s.activeMs;for(const g of Object.keys(d))if(!(r&&(g==="version"||g==="ammoRevisionSince"))&&!(c&&(g==="scheduleGeneration"||g==="resultsSince"))&&!(g==="detonationSince"&&s.detonationSince===void 0)&&JSON.stringify(d[g])!==JSON.stringify(s[g]))return null;return a===void 0&&(d=ga(d,"expanded")),o===void 0&&(d=ga(d,"v11")),l===void 0&&(d=ou(d)),r&&t?Ho(d):d}catch{return null}}function cu(n,e=localStorage){try{if(n.revision===0){const t=e.getItem(Xi);t&&!ws(e,!0)&&e.setItem(Xi+".recovery",t)}return e.setItem(Xi,JSON.stringify(n)),!0}catch{return!1}}const ys=n=>!!n&&n.phase!=="death"&&n.phase!=="victory";function pb(n){n.innerHTML=`<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${Ut(Vo)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div></main>`;const e=uu(n),t=U=>n.querySelector(U),i=t("main"),s=t(".run-content"),r=t(".save-alert"),a=document.createElement("div");a.className="lab-scene";let o;const l=()=>o??=new lh(a);let c=null,d=!0,u=!0,f=null,p,g=!1,_="buy",m;const h=XM(i,()=>u?null:c,(U,$,ee,te)=>{c&&!u&&M(ff(c,U,$,ee,te))}),y=GM(i,(U,$,ee)=>{c&&!u&&M(pf(c,U,$,ee))});let x;function v(){d=!1,p?.(),h.close(),y.refresh(null),i.scrollTop=0;for(const U of i.children)U instanceof HTMLElement&&U!==r&&(U.inert=!0);r.innerHTML="저장 실패로 작전을 중단했습니다. 저장 공간과 권한을 확인한 뒤 마지막 저장에서 재개하세요. <button data-reload>다시 불러오기</button>"}try{c=ws(localStorage,!0),(c?.phase==="death"||c?.phase==="victory")&&(u=!1);const U=localStorage.getItem(Xi);!c&&U?r.textContent="저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.":!c&&xs(localStorage,vf)?r.textContent="이전 작전은 탄약·부착물 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!c&&xs(localStorage,ob)?r.textContent="탄약 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!c&&xs(localStorage,cb)?r.textContent="변이 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!c&&(xs(localStorage,lb)||xs(localStorage,db))?r.textContent="이전 작전은 보급 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!c&&xs(localStorage)&&(r.textContent="이전 갈래길 작전 기록은 보관되어 있습니다. 새 작전으로 동굴 탈출을 시작하세요.")}catch{v()}function b(U){try{if(cu(U,localStorage))return c=U,!0}catch{}return v(),!1}function T(U){d&&(navigator.locks?navigator.locks.request(Xi,()=>{d&&U()}).catch(v):U())}function C(){if(!d||!ys(c))return;const U=c;T(()=>{try{const $=ws(localStorage);if($?.instanceId!==U.instanceId||$.revision!==U.revision||$.activeMs>=U.activeMs)return;cu({...$,activeMs:U.activeMs},localStorage)||v()}catch{v()}})}function A(){const U=performance.now();c&&f!==null&&(c={...c,activeMs:c.activeMs+Math.max(0,Math.round(U-f))}),f=!u&&ys(c)&&!document.hidden?U:null}function S(U=!1){const $=U?i.scrollTop:0,ee=U&&s.querySelector("[data-count],[data-exchange]")?.value;h.close(),p?.(),p=void 0,g=t(".run-kit")?.open??g;const te=u||!c;y.refresh(te?null:c);const he=te?"title":c.phase;i.dataset.runPhase=he,he!=="shop"?(_="buy",m=void 0):c?.pending&&!c.offers.some(ae=>ae.id===c?.pending?.offerId)&&(_="duplicate",m=c.pending.offerId),i.scrollTop=0,t(".run-hud").innerHTML=te?"":QM(c);const Ue=t("[data-home]");Ue.hidden=te||!ys(c),Ue.disabled=!1,Ue.textContent=he==="combat"?"중단 · 조우 입구 저장":"작전 중단",t(".kit-dock").innerHTML=te?"":tb(c);const W=t(".run-kit");if(W&&(W.open=g),delete s.dataset.phase,te){s.innerHTML=KM(ys(c)?c:null),t(".cover-art").append(a);const ae=l();ae.resetLabScene(),ae.setAttachments({}),ae.setLabEnemies([{id:"sentry",archetype:"rambeast",x:1.2,z:6.7,hp:1,maxHp:1},{id:"guard",archetype:"remnant",x:-2,z:8,hp:1,maxHp:1}],null);return}const k=c;switch(k.phase){case"entry":{const{stage:ae}=qt(k);s.innerHTML=eb(k),t(".run-scene-dock").append(a);const ce=l();ce.resetLabScene(),ce.setAttachments(k.attachments),ce.setLabEnemies(ae.enemies.map(Ee=>({...Ee,...Ee.position,maxHp:Ee.hp})),null,ae.arena);break}case"combat":{const ae=qt(k).id;p=WM(s,a,l(),k,ce=>{t("[data-hp]").textContent=String(ce),Ue.disabled=s.dataset.phase!=="planning"},ce=>{!u&&c&&M(of(c,ae,ce,k.revision))});break}case"reward":s.innerHTML=ib(k);break;case"shop":s.innerHTML=rb(k,_,m);break;case"death":case"victory":case"results":s.innerHTML=ab(k,window.matchMedia("(max-width: 900px)").matches);break}if(ee){const ae=s.querySelector("[data-count],[data-exchange]");ae&&[...ae.options].some(ce=>ce.value===ee)&&(ae.value=ee,ae.dispatchEvent(new Event("change",{bubbles:!0})))}const se=k.log.at(-1),K=se?.type==="take"&&k.ownedAttachments.find(ae=>se.offerId.endsWith("/"+ae));if(K){const ae=en[K],ce=document.createElement("div");ce.className="gear-receipt",ce.setAttribute("role","status"),ce.textContent=ae.name+(k.attachments[ae.slot]===K?" 장착":" 보관");const Ee=document.createElement("button");Ee.dataset.manage="",Ee.textContent="부착물 관리",ce.append(Ee),s.querySelector(".panel-heading")?.after(ce)}i.scrollTop=$}function M(U){if(U===c||!c)return;const $=c;T(()=>{if(u||c?.instanceId!==$.instanceId||c.revision!==$.revision)return;let ee=c.activeMs;if(d)try{const he=ws(localStorage,!0);if(!he||he.instanceId!==c.instanceId||he.revision!==c.revision){c=he,u=!0,f=null,S();return}ee=he.activeMs}catch{return v()}const te=$.phase===U.phase&&$.depth===U.depth;A(),b({...U,activeMs:Math.max(ee,c?.activeMs??$.activeMs)})&&(A(),S(te))})}function E(){const U=c,$=u;T(()=>{if(!(c!==U||u!==$)){if(d){const ee=ws(localStorage,!0);if(ee?.instanceId!==U?.instanceId||ee?.revision!==U?.revision){c=ee,u=!0,f=null,S();return}}I()}})}function I(){const U=crypto.getRandomValues(new Uint32Array(3)).join("-"),$=new URLSearchParams(location.search).get("seed")?.slice(0,96)||U;b(rf($,hu,U))&&(u=!1,g=!1,f=null,r.textContent=d?"":r.textContent,A(),S())}function F(U){const $=U.target.closest("button");if(!$||$.disabled)return;if(!d){$.matches("[data-reload]")&&location.reload();return}if($.closest("dialog"))return;const ee=u?"title":c?.phase+"/"+c?.depth+"/"+c?.revision;if(U.detail>0&&x&&ee!==x.screen&&(U.detail>1||U.timeStamp-x.time<360)&&Math.hypot(U.clientX-x.x,U.clientY-x.y)<10){U.stopPropagation();return}x={screen:ee,x:U.clientX,y:U.clientY,time:U.timeStamp};const te=$.dataset;if("new"in te)!u||!ys(c)?E():(t(".replace-save").hidden=!1,t(".cover-actions").hidden=!0,t("[data-cancel-new]").focus());else if("confirmNew"in te&&u)E();else if("cancelNew"in te)t(".replace-save").hidden=!0,t(".cover-actions").hidden=!1,t("[data-new]").focus();else if("continue"in te&&u&&ys(c))u=!1,A(),S();else if("home"in te&&!u)A(),u=!0,f=null,C(),S();else if(c&&!u){const he=$.closest("[data-inventory-revision]")?.dataset.inventoryRevision;if(he!==void 0&&Number(he)!==c.revision)return;const Ue="closeDuplicate"in te?"buy":te.shopTab;if(te.enter){const W=Number(t("[data-count]").value);M(af(c,te.enter,W,Number(he)))}else if(Ue==="buy"||Ue==="sell"||Ue==="duplicate")c.phase==="shop"&&!c.pending&&_!==Ue&&(_=Ue,S(!0),t(`[data-shop-tab="${_}"]`).focus({preventScroll:!0}));else if(pt(te.openDiscard))h.open("discard",te.openDiscard);else if(pt(te.openSell))h.open("sell",te.openSell);else if("manage"in te)y.show(c);else if(te.offer){const W=s.querySelector("[data-exchange]")?.value;M(Vc(c,te.offer,Number(he),pt(W)?[W]:[]))}else"cancelExchange"in te&&c.pending?M(hf(c,c.pending.offerId,Number(he))):"results"in te?M(cf(c,Number(he))):"advance"in te?M(df(c,Number(he))):"reroll"in te&&M(uf(c,Number(he)))}}function z(U){const $=U.target;if(!($ instanceof HTMLSelectElement))return;if($.matches("[data-count]")&&c?.phase==="entry"){t("[data-bonus]").textContent=$.value;return}if($.matches("[data-duplicate-choice]")&&c?.phase==="shop"&&!c.pending&&!u){m=$.value,S(!0),t("[data-duplicate-choice]").focus({preventScroll:!0});return}if(!$.matches("[data-exchange]")||!c?.pending)return;const te=$.closest(".offer-card")?.querySelector("[data-offer]");te&&te.dataset.offer===c.pending.offerId&&(te.disabled=!pt($.value))}function B(){A(),document.hidden&&!u&&C()}function G(){A(),u||C(),f=null}function Z(U){if(!d||U.storageArea!==localStorage||U.key!==null&&U.key!==Xi)return;const $=ws(localStorage,!0);$?.instanceId===c?.instanceId&&$?.revision===c?.revision||(c=$,u=!0,f=null,S())}return n.addEventListener("click",F,!0),n.addEventListener("change",z),document.addEventListener("visibilitychange",B),window.addEventListener("pagehide",G),window.addEventListener("pageshow",B),window.addEventListener("storage",Z),S(),()=>{G(),h.destroy(),p?.(),o?.destroy(),n.removeEventListener("click",F,!0),n.removeEventListener("change",z),document.removeEventListener("visibilitychange",B),window.removeEventListener("pagehide",G),window.removeEventListener("pageshow",B),window.removeEventListener("storage",Z),e(),n.replaceChildren()}}const Wc=document.querySelector("#app");if(!Wc)throw new Error("게임 루트 요소를 찾을 수 없습니다.");const mb=new URLSearchParams(location.search).get("lab")==="1";mb?gM(Wc):pb(Wc);
//# sourceMappingURL=index-BWZN7MGl.js.map
