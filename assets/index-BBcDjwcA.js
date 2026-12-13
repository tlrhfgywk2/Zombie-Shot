(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Fa="m13 2-2 6-6-2 3 6-6 3 7 1 2 6 3-6 7-2-6-3 2-6-4 3Z",nf="m12 2 2.2 6.1L20 5.4l-2.7 5.4 4.7 1.3-5.2 2.2 2 5.7-5.1-3.2L12 22l-1.8-5.2L5.1 20l2-5.7L2 12.1l4.7-1.3L4 5.4l5.8 2.7L12 2Z",sf='<path d="M3 20V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Z"/>',za="explosion",$u={shield:["보호막",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/>'],mutation:["변이",'<path d="M5 2c0 11 14 9 14 20M19 2C19 13 5 11 5 22M6 5h12M9 9h6M9 15h6M6 19h12"/>'],support:["지원",'<path d="M3 12h14m-5-5 5 5-5 5M20 4v16"/>'],damage:["기본 피해",'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'],heat:["발열",'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8m6-11h2m-2 4h2"/><circle cx="12" cy="18" r="1.1"/>',"heat"],wound:["상처",'<path d="M5 4l14 16M19 4L5 20"/>',"wound"],explosive:["표적 폭발치",`<path d="${Fa}"/>`,za],spread:["주변 폭발치",`<path d="${Fa}" transform="translate(0 3.6) scale(.66)"/><path d="M15 12h2l4-6m-4 0h4v4m-4 2 4 6m-4 0h4v-4"/>`,za],consumption:["기폭 소모율",`<path d="${Fa}" transform="translate(4 0) scale(.68)"/><path d="M12 16v6m-4-4 4 4 4-4"/>`,za],transfer:["충격 전이율",`<path d="${nf}" transform="translate(0 5.1) scale(.56)"/><path d="M14 12h8m-4-4 4 4-4 4"/>`,"impact"],vulnerability:["취약",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/><path d="m12 2-2 7 5 2-5 4 2 7"/>',"vulnerability"],turns:["지속 시간",'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],copy:["복제",'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'],echo:["반향 타격",'<path d="M20 8a9 9 0 1 0 .5 7M20 3v5h-5M12 8v4l3 2"/>'],credits:["보급권",'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Zm11 0v3m0 2v2m0 2v3"/>'],stock:["현재 탄약",'<path d="m4 8 3-4 3 4v12H4Zm10 0 3-4 3 4v12h-6ZM4 16h6m4 0h6"/>',"stock"],followUp:["직전 직접 피해 계승",'<circle cx="6" cy="12" r="3"/><path d="M3 5h5M2 19h6m4-7h10m-5-5 5 5-5 5"/>'],finisher:["마지막 탄 피해 배율",'<path d="M2 9h4v7H2zm7 0h4v7H9z"/><path d="M17 7h5v11h-5z" fill="currentColor"/>'],execution:["처형 피해 배율",'<path d="M6 16a9 9 0 1 1 12 0v3h-3v2H9v-2H6Z"/><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>'],resonance:["최다 탄종당 추가 피해",sf],mixed:["서로 다른 탄종당 추가 피해",'<path d="M2 20v-7q2-4 4 0v7Zm8 0v-9l2-5 2 5v9Zm8 0V5h4v15Zm0-4h4"/>'],convergence:["이전 타격당 추가 피해",'<circle cx="15" cy="12" r="6"/><path d="M2 5l5 2m-6 5h8m-7 7 5-2m6-5h4m-2-2v4"/>'],pursuit:["계열 전환 추가 타격",'<path d="M2 19V9l2.5-4L7 9v10Zm16 0V8h4v11Zm-8-7h6m-3-3 3 3-3 3"/>']};function Xu(n){return $u[n][0]}function At(n){const[,e,t]=$u[n];return`<svg class="combat-icon" data-combat-icon="${n}"${t?` data-icon-color="${t}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const Sr="[data-ammo-stat]",wr="[data-ammo-info]",rf=520,af=8;function qu(n){const e=document.createElement("div");e.id="ammo-stat-tooltip",e.className="ammo-stat-tooltip",e.setAttribute("role","tooltip"),e.hidden=!0;let t,i=null,s,r,a=-1/0,o,l=-1/0;const c=new AbortController;function u(){window.clearTimeout(r),r=void 0}function d(){u(),t&&(i===null?t.removeAttribute("aria-describedby"):t.setAttribute("aria-describedby",i)),t=void 0,s=void 0,e.hidden=!0,p.disconnect()}function f(){if(!t?.isConnected||!t.getClientRects().length){d();return}const g=t.getBoundingClientRect(),b=t.closest(".lab-choices")?.getBoundingClientRect();if(g.bottom<=Math.max(b?.top??0,0)||g.top>=Math.min(b?.bottom??1/0,window.innerHeight)){d();return}const{offsetWidth:E,offsetHeight:C}=e,A=8,M=g.bottom+A,S=g.top-C-A,T=M+C<=window.innerHeight||S<A?M:S;e.style.top=`${Math.max(A,Math.min(T,window.innerHeight-C-A))}px`,e.style.left=`${Math.max(A,Math.min(g.left,window.innerWidth-E-A))}px`}const p=new MutationObserver(g=>{t&&g.some(b=>b.target===t&&Array.from(b.removedNodes).some(E=>E instanceof Element&&E.matches(".ammo-stats-row")))?d():f()});function v(g,b){if(g===t&&b===s)return;d();const E=g.querySelector("[data-ammo-details]")?.content??g,A=(g.matches(Sr)?[g]:Array.from(E.querySelectorAll(Sr))).map(M=>{const S=document.createElement("span");S.innerHTML=At(M.dataset.ammoStat);const T=M.dataset.ammoDescription??M.textContent??"";return S.append(T.trim()),S});A.length&&((g.closest("dialog[open]")??n).append(e),e.replaceChildren(...A),e.hidden=!1,t=g,s=b,i=t.getAttribute("aria-describedby"),b==="keyboard"&&t.setAttribute("aria-describedby",[i,e.id].filter(Boolean).join(" ")),f(),t&&p.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","open"]}))}function _(g,b=!1){if(!(g instanceof Element)||e.contains(g)||g.closest("input, textarea, select"))return null;const E=g.closest(wr);return E?.querySelector("[data-ammo-details]")?E:g.closest(b?`${Sr}, ${wr}`:wr)??g.closest(Sr)}function m(){o&&window.clearTimeout(o.timer)}const{signal:h}=c;function y(g){return g.pointerType==="mouse"&&performance.now()-a>700&&s!=="touch"}e.addEventListener("click",d,{signal:h}),n.addEventListener("pointerover",g=>{if(!y(g))return;if(e.contains(g.target)){u();return}const b=_(g.target,!0);b&&_(g.relatedTarget,!0)!==b&&(u(),r=window.setTimeout(()=>v(b,"mouse"),180))},{signal:h}),n.addEventListener("pointerout",g=>{!y(g)||e.contains(g.relatedTarget)||_(g.target,!0)===_(g.relatedTarget,!0)&&!e.contains(g.target)||(u(),s==="mouse"&&(r=window.setTimeout(d,180)))},{signal:h}),n.addEventListener("focusin",g=>{const b=g.target;b instanceof HTMLElement&&b.matches(`${wr}:focus-visible`)&&v(b,"keyboard")},{signal:h}),n.addEventListener("focusout",g=>{s==="keyboard"&&g.target===t&&d()},{signal:h}),document.addEventListener("pointerdown",g=>{if(!g.isPrimary||g.button!==0||(g.pointerType!=="mouse"&&(a=performance.now()),e.contains(g.target)))return;l=-1/0,m(),o=void 0,d();const b=n.contains(g.target)?_(g.target):null;g.pointerType==="mouse"||!b||(o={pointer:g.pointerId,x:g.clientX,y:g.clientY,fired:!1,timer:window.setTimeout(()=>{o&&(o.fired=!0,v(b,"touch"))},rf)})},{signal:h,capture:!0}),document.addEventListener("pointermove",g=>{o?.pointer!==g.pointerId||Math.hypot(g.clientX-o.x,g.clientY-o.y)<af||(m(),o.fired&&d())},{signal:h,capture:!0});function x(g){g.pointerType!=="mouse"&&(a=performance.now()),o?.pointer===g.pointerId&&(m(),o.fired&&(l=performance.now()),o=void 0,g.type==="pointercancel"&&d())}return document.addEventListener("pointerup",x,{signal:h,capture:!0}),document.addEventListener("pointercancel",x,{signal:h,capture:!0}),document.addEventListener("click",g=>{g.detail===0||performance.now()-l>750||(l=-1/0,g.preventDefault(),g.stopImmediatePropagation())},{signal:h,capture:!0}),n.addEventListener("contextmenu",g=>{o&&g.preventDefault()},{signal:h}),document.addEventListener("scroll",g=>{e.contains(g.target)||(m(),s==="keyboard"?f():d())},{signal:h,capture:!0}),window.addEventListener("resize",d,{signal:h}),document.addEventListener("visibilitychange",()=>{document.hidden&&(m(),d())},{signal:h}),document.addEventListener("keydown",g=>{g.key!=="Escape"||!t&&!o||(g.preventDefault(),m(),d())},{signal:h,capture:!0}),()=>{c.abort(),m(),d(),e.remove()}}const vl="caf75fde60170c10c14b2917002b0f996d5a2a8c".trim(),Yu=vl?vl.slice(0,7):"LOCAL",So=`BUILD ${Yu}`;const Cc="179",of=0,_l=1,cf=2,ju=1,Zu=2,Wn=3,hi=0,en=1,bn=2,li=0,gs=1,xl=2,yl=3,Ml=4,lf=5,Ai=100,uf=101,df=102,hf=103,ff=104,pf=200,mf=201,gf=202,vf=203,wo=204,Eo=205,_f=206,xf=207,yf=208,Mf=209,bf=210,Sf=211,wf=212,Ef=213,Tf=214,To=0,Ao=1,Ro=2,ys=3,Co=4,Po=5,Lo=6,Io=7,Ju=0,Af=1,Rf=2,ui=0,Cf=1,Pf=2,Lf=3,If=4,Df=5,Uf=6,Nf=7,Ku=300,Ms=301,bs=302,Do=303,Uo=304,Ta=306,No=1e3,Pi=1001,Fo=1002,En=1003,Ff=1004,Er=1005,Pn=1006,Oa=1007,Li=1008,Dn=1009,Qu=1010,ed=1011,rr=1012,Pc=1013,Fi=1014,qn=1015,vr=1016,Lc=1017,Ic=1018,ar=1020,td=35902,nd=1021,id=1022,wn=1023,or=1026,cr=1027,sd=1028,Dc=1029,rd=1030,Uc=1031,Nc=1033,ea=33776,ta=33777,na=33778,ia=33779,zo=35840,Oo=35841,Bo=35842,ko=35843,Ho=36196,Vo=37492,Go=37496,Wo=37808,$o=37809,Xo=37810,qo=37811,Yo=37812,jo=37813,Zo=37814,Jo=37815,Ko=37816,Qo=37817,ec=37818,tc=37819,nc=37820,ic=37821,sa=36492,sc=36494,rc=36495,ad=36283,ac=36284,oc=36285,cc=36286,zf=3200,Of=3201,od=0,Bf=1,oi="",cn="srgb",Ss="srgb-linear",da="linear",pt="srgb",Wi=7680,bl=519,kf=512,Hf=513,Vf=514,cd=515,Gf=516,Wf=517,$f=518,Xf=519,Sl=35044,wl="300 es",Ln=2e3,ha=2001;class Ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let El=1234567;const Qs=Math.PI/180,lr=180/Math.PI;function Hi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Fc(n,e){return(n%e+e)%e}function qf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Yf(n,e,t){return n!==e?(t-n)/(e-n):0}function er(n,e,t){return(1-t)*n+t*e}function jf(n,e,t,i){return er(n,e,1-Math.exp(-t*i))}function Zf(n,e=1){return e-Math.abs(Fc(n,e*2)-e)}function Jf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Qf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ep(n,e){return n+Math.random()*(e-n)}function tp(n){return n*(.5-Math.random())}function np(n){n!==void 0&&(El=n);let e=El+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(n){return n*Qs}function sp(n){return n*lr}function rp(n){return(n&n-1)===0&&n!==0}function ap(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function op(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*v,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*v,o*c);break;case"ZYZ":n.set(l*v,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const it={DEG2RAD:Qs,RAD2DEG:lr,generateUUID:Hi,clamp:je,euclideanModulo:Fc,mapLinear:qf,inverseLerp:Yf,lerp:er,damp:jf,pingpong:Zf,smoothstep:Jf,smootherstep:Kf,randInt:Qf,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:ap,floorPowerOfTwo:op,setQuaternionFromProperEuler:cp,normalize:Zt,denormalize:cs};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3];const f=r[a+0],p=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=v,e[t+3]=_;return}if(d!==_||l!==f||c!==p||u!==v){let m=1-o;const h=l*f+c*p+u*v+d*_,y=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const b=Math.sqrt(x),E=Math.atan2(b,h*y);m=Math.sin(m*E)/b,o=Math.sin(o*E)/b}const g=o*y;if(l=l*m+f*g,c=c*m+p*g,u=u*m+v*g,d=d*m+_*g,m===1-o){const b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+u*d+l*p-c*f,e[t+1]=l*v+u*f+c*d-o*p,e[t+2]=c*v+u*p+o*f-l*d,e[t+3]=u*v-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*v,this._y=c*p*d-f*u*v,this._z=c*u*v+f*p*d,this._w=c*u*d-f*p*v;break;case"YXZ":this._x=f*u*d+c*p*v,this._y=c*p*d-f*u*v,this._z=c*u*v-f*p*d,this._w=c*u*d+f*p*v;break;case"ZXY":this._x=f*u*d-c*p*v,this._y=c*p*d+f*u*v,this._z=c*u*v+f*p*d,this._w=c*u*d-f*p*v;break;case"ZYX":this._x=f*u*d-c*p*v,this._y=c*p*d+f*u*v,this._z=c*u*v-f*p*d,this._w=c*u*d+f*p*v;break;case"YZX":this._x=f*u*d+c*p*v,this._y=c*p*d+f*u*v,this._z=c*u*v-f*p*d,this._w=c*u*d-f*p*v;break;case"XZY":this._x=f*u*d-c*p*v,this._y=c*p*d-f*u*v,this._z=c*u*v+f*p*d,this._w=c*u*d+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new P,Tl=new et;class qe{constructor(e,t,i,s,r,a,o,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],v=i[8],_=s[0],m=s[3],h=s[6],y=s[1],x=s[4],g=s[7],b=s[2],E=s[5],C=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*m+o*x+l*E,r[6]=a*h+o*g+l*C,r[1]=c*_+u*y+d*b,r[4]=c*m+u*x+d*E,r[7]=c*h+u*g+d*C,r[2]=f*_+p*y+v*b,r[5]=f*m+p*x+v*E,r[8]=f*h+p*g+v*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,v=t*d+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=d*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ka.makeScale(e,t)),this}rotate(e){return this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new qe;function ld(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lp(){const n=fa("canvas");return n.style.display="block",n}const Al={};function vs(n){n in Al||(Al[n]=!0,console.warn(n))}function up(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Rl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){const n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?da:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:e,whitePoint:i,transfer:da,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const ct=dp();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let $i;class hp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$i===void 0&&($i=fa("canvas")),$i.width=e.width,$i.height=e.height;const s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$i}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yn(t[i]/255)*255):t[i]=Yn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fp=0;class zc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ha(s[a].image)):r.push(Ha(s[a]))}else r=Ha(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ha(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pp=0;const Va=new P;class tn extends Ls{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,i=Pi,s=Pi,r=Pn,a=Li,o=wn,l=Dn,c=tn.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Hi(),this.name="",this.source=new zc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case No:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case No:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ku;tn.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],v=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,g=(p+1)/2,b=(h+1)/2,E=(u+f)/4,C=(d+_)/4,A=(v+m)/4;return x>g&&x>b?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=E/i,r=C/i):g>b?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=E/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=C/r,s=A/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-v)*(m-v)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mp extends Ls{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new tn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends mp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ud extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gp extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Ar.subVectors(this.max,zs),Xi.subVectors(e.a,zs),qi.subVectors(e.b,zs),Yi.subVectors(e.c,zs),ei.subVectors(qi,Xi),ti.subVectors(Yi,qi),vi.subVectors(Xi,Yi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-vi.z,vi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!Ga(t,Xi,qi,Yi,Ar)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,Xi,qi,Yi,Ar))?!1:(Rr.crossVectors(ei,ti),t=[Rr.x,Rr.y,Rr.z],Ga(t,Xi,qi,Yi,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,Tr=new Mn,Xi=new P,qi=new P,Yi=new P,ei=new P,ti=new P,vi=new P,zs=new P,Ar=new P,Rr=new P,_i=new P;function Ga(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_i.fromArray(n,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),u=i.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const vp=new Mn,Os=new P,Wa=new P;class Aa{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):vp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Wa)),this.expandByPoint(Os.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const On=new P,$a=new P,Cr=new P,ni=new P,Xa=new P,Pr=new P,qa=new P;class Oc{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$a.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub($a);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Cr),o=ni.dot(this.direction),l=-ni.dot(Cr),c=ni.lengthSq(),u=Math.abs(1-a*a);let d,f,p,v;if(u>0)if(d=a*l-o,f=a*o-l,v=r*u,d>=0)if(f>=-v)if(f<=v){const _=1/u;d*=_,f*=_,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($a).addScaledVector(Cr,f),p}intersectSphere(e,t){On.subVectors(e.center,this.origin);const i=On.dot(this.direction),s=On.dot(On)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,s,r){Xa.subVectors(t,e),Pr.subVectors(i,e),qa.crossVectors(Xa,Pr);let a=this.direction.dot(qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);const l=o*this.direction.dot(Pr.crossVectors(ni,Pr));if(l<0)return null;const c=o*this.direction.dot(Xa.cross(ni));if(c<0||l+c>a)return null;const u=-o*ni.dot(qa);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,i,s,r,a,o,l,c,u,d,f,p,v,_,m){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,f,p,v,_,m)}set(e,t,i,s,r,a,o,l,c,u,d,f,p,v,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=v,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*d,v=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+v*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=v+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,v=c*u,_=c*d;t[0]=f+_*o,t[4]=v*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,v=c*u,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*d,v=o*u,_=o*d;t[0]=l*u,t[4]=v*c-p,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,v=o*l,_=o*c;t[0]=l*u,t[4]=_-f*d,t[8]=v*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+v,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,p=a*c,v=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=a*u,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,xp)}lookAt(e,t,i){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(i,an),ii.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(i,an)),ii.normalize(),Lr.crossVectors(an,ii),s[0]=ii.x,s[4]=Lr.x,s[8]=an.x,s[1]=ii.y,s[5]=Lr.y,s[9]=an.y,s[2]=ii.z,s[6]=Lr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],v=i[2],_=i[6],m=i[10],h=i[14],y=i[3],x=i[7],g=i[11],b=i[15],E=s[0],C=s[4],A=s[8],M=s[12],S=s[1],T=s[5],I=s[9],F=s[13],z=s[2],O=s[6],W=s[10],J=s[14],U=s[3],Y=s[7],re=s[11],te=s[15];return r[0]=a*E+o*S+l*z+c*U,r[4]=a*C+o*T+l*O+c*Y,r[8]=a*A+o*I+l*W+c*re,r[12]=a*M+o*F+l*J+c*te,r[1]=u*E+d*S+f*z+p*U,r[5]=u*C+d*T+f*O+p*Y,r[9]=u*A+d*I+f*W+p*re,r[13]=u*M+d*F+f*J+p*te,r[2]=v*E+_*S+m*z+h*U,r[6]=v*C+_*T+m*O+h*Y,r[10]=v*A+_*I+m*W+h*re,r[14]=v*M+_*F+m*J+h*te,r[3]=y*E+x*S+g*z+b*U,r[7]=y*C+x*T+g*O+b*Y,r[11]=y*A+x*I+g*W+b*re,r[15]=y*M+x*F+g*J+b*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],v=e[3],_=e[7],m=e[11],h=e[15];return v*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*p-i*l*p)+_*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+t*c*d-t*o*p-r*a*d+i*a*p+r*o*u-i*c*u)+h*(-s*o*u-t*l*d+t*o*f+s*a*d-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],v=e[12],_=e[13],m=e[14],h=e[15],y=d*m*c-_*f*c+_*l*p-o*m*p-d*l*h+o*f*h,x=v*f*c-u*m*c-v*l*p+a*m*p+u*l*h-a*f*h,g=u*_*c-v*d*c+v*o*p-a*_*p-u*o*h+a*d*h,b=v*d*l-u*_*l-v*o*f+a*_*f+u*o*m-a*d*m,E=t*y+i*x+s*g+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=y*C,e[1]=(_*f*r-d*m*r-_*s*p+i*m*p+d*s*h-i*f*h)*C,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*h+i*l*h)*C,e[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*p-i*l*p)*C,e[4]=x*C,e[5]=(u*m*r-v*f*r+v*s*p-t*m*p-u*s*h+t*f*h)*C,e[6]=(v*l*r-a*m*r-v*s*c+t*m*c+a*s*h-t*l*h)*C,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*p+t*l*p)*C,e[8]=g*C,e[9]=(v*d*r-u*_*r-v*i*p+t*_*p+u*i*h-t*d*h)*C,e[10]=(a*_*r-v*o*r+v*i*c-t*_*c-a*i*h+t*o*h)*C,e[11]=(u*o*r-a*d*r-u*i*c+t*d*c+a*i*p-t*o*p)*C,e[12]=b*C,e[13]=(u*_*s-v*d*s+v*i*f-t*_*f-u*i*m+t*d*m)*C,e[14]=(v*o*s-a*_*s-v*i*l+t*_*l+a*i*m-t*o*m)*C,e[15]=(a*d*s-u*o*s+u*i*l-t*d*l-a*i*f+t*o*f)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,v=r*d,_=a*u,m=a*d,h=o*d,y=l*c,x=l*u,g=l*d,b=i.x,E=i.y,C=i.z;return s[0]=(1-(_+h))*b,s[1]=(p+g)*b,s[2]=(v-x)*b,s[3]=0,s[4]=(p-g)*E,s[5]=(1-(f+h))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(v+x)*C,s[9]=(m-y)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);const c=1/r,u=1/a,d=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ln,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let v,_;if(l)v=r/(a-r),_=a*r/(a-r);else if(o===Ln)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ha)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ln,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let v,_;if(l)v=1/(a-r),_=a/(a-r);else if(o===Ln)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===ha)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ji=new P,_n=new gt,_p=new P(0,0,0),xp=new P(1,1,1),ii=new P,Lr=new P,an=new P,Pl=new gt,Ll=new et;class St{constructor(e=0,t=0,i=0,s=St.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}St.DEFAULT_ORDER="XYZ";class Bc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yp=0;const Il=new P,Zi=new et,Bn=new gt,Ir=new P,Bs=new P,Mp=new P,bp=new et,Dl=new P(1,0,0),Ul=new P(0,1,0),Nl=new P(0,0,1),Fl={type:"added"},Sp={type:"removed"},Ji={type:"childadded",child:null},Ya={type:"childremoved",child:null};class yt extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new P,t=new St,i=new et,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new qe}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Dl,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Nl,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dl,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Nl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ir.copy(e):Ir.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Bs,Ir,this.up):Bn.lookAt(Ir,Bs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}yt.DEFAULT_UP=new P(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new P,kn=new P,ja=new P,Hn=new P,Ki=new P,Qi=new P,zl=new P,Za=new P,Ja=new P,Ka=new P,Qa=new mt,eo=new mt,to=new mt;class Sn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xn.subVectors(e,t),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xn.subVectors(s,t),kn.subVectors(i,t),ja.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(kn),l=xn.dot(ja),c=kn.dot(kn),u=kn.dot(ja),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Qa.setScalar(0),eo.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,i),to.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(e,t,i,s){return xn.subVectors(i,t),kn.subVectors(e,t),xn.cross(kn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),xn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ki.subVectors(s,i),Qi.subVectors(r,i),Za.subVectors(e,i);const l=Ki.dot(Za),c=Qi.dot(Za);if(l<=0&&c<=0)return t.copy(i);Ja.subVectors(e,s);const u=Ki.dot(Ja),d=Qi.dot(Ja);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ki,a);Ka.subVectors(e,r);const p=Ki.dot(Ka),v=Qi.dot(Ka);if(v>=0&&p<=v)return t.copy(r);const _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Qi,o);const m=u*v-p*d;if(m<=0&&d-u>=0&&p-v>=0)return zl.subVectors(r,s),o=(d-u)/(d-u+(p-v)),t.copy(s).addScaledVector(zl,o);const h=1/(m+_+f);return a=_*h,o=f*h,t.copy(i).addScaledVector(Ki,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function no(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Fc(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=no(a,r,e+1/3),this.g=no(a,r,e),this.b=no(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const i=dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return ct.workingToColorSpace(qt.copy(this),e),Math.round(je(qt.r*255,0,255))*65536+Math.round(je(qt.g*255,0,255))*256+Math.round(je(qt.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(qt.copy(this),t);const i=qt.r,s=qt.g,r=qt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=cn){ct.workingToColorSpace(qt.copy(this),e);const t=qt.r,i=qt.g,s=qt.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Dr);const i=er(si.h,Dr.h,t),s=er(si.s,Dr.s,t),r=er(si.l,Dr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new Ze;Ze.NAMES=dd;let wp=0;class Is extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=gs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=Eo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wo&&(i.blendSrc=this.blendSrc),this.blendDst!==Eo&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Lt extends Is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new St,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new P,Ur=new xe;let Ep=0;class Tn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=cs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sl&&(e.usage=this.usage),e}}class hd extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fd extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Tp=0;const fn=new gt,io=new yt,es=new P,on=new Mn,ks=new Mn,Ht=new P;class Wt extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ld(e)?fd:hd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(on.min,ks.min),on.expandByPoint(Ht),Ht.addVectors(on.max,ks.max),on.expandByPoint(Ht)):(on.expandByPoint(ks.min),on.expandByPoint(ks.max))}on.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ht.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),Ht.add(es)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new P,l[A]=new P;const c=new P,u=new P,d=new P,f=new xe,p=new xe,v=new xe,_=new P,m=new P;function h(A,M,S){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,S),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,M),v.fromBufferAttribute(r,S),u.sub(c),d.sub(c),p.sub(f),v.sub(f);const T=1/(p.x*v.y-v.x*p.y);isFinite(T)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(T),o[A].add(_),o[M].add(_),o[S].add(_),l[A].add(m),l[M].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,M=y.length;A<M;++A){const S=y[A],T=S.start,I=S.count;for(let F=T,z=T+I;F<z;F+=3)h(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new P,g=new P,b=new P,E=new P;function C(A){b.fromBufferAttribute(s,A),E.copy(b);const M=o[A];x.copy(M),x.sub(b.multiplyScalar(b.dot(M))).normalize(),g.crossVectors(E,M);const T=g.dot(l[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,T)}for(let A=0,M=y.length;A<M;++A){const S=y[A],T=S.start,I=S.count;for(let F=T,z=T+I;F<z;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){const v=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let p=0,v=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let h=0;h<u;h++)f[v++]=c[p++]}return new Tn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ol=new gt,xi=new Oc,Nr=new Aa,Bl=new P,Fr=new P,zr=new P,Or=new P,so=new P,Br=new P,kl=new P,kr=new P;class Ke extends yt{constructor(e=new Wt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(so.fromBufferAttribute(d,e),a?Br.addScaledVector(so,u):Br.addScaledVector(so.sub(t),u))}t.add(Br)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Nr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Nr,Bl)===null||xi.origin.distanceToSquared(Bl)>(e.far-e.near)**2))&&(Ol.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Ol),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const m=f[v],h=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let g=y,b=x;g<b;g+=3){const E=o.getX(g),C=o.getX(g+1),A=o.getX(g+2);s=Hr(this,h,e,i,c,u,d,E,C,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=v,h=_;m<h;m+=3){const y=o.getX(m),x=o.getX(m+1),g=o.getX(m+2);s=Hr(this,a,e,i,c,u,d,y,x,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const m=f[v],h=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let g=y,b=x;g<b;g+=3){const E=g,C=g+1,A=g+2;s=Hr(this,h,e,i,c,u,d,E,C,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=v,h=_;m<h;m+=3){const y=m,x=m+1,g=m+2;s=Hr(this,a,e,i,c,u,d,y,x,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Ap(n,e,t,i,s,r,a,o){let l;if(e.side===en?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===hi,o),l===null)return null;kr.copy(o),kr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:n}}function Hr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Fr),n.getVertexPosition(l,zr),n.getVertexPosition(c,Or);const u=Ap(n,e,t,i,Fr,zr,Or,kl);if(u){const d=new P;Sn.getBarycoord(kl,Fr,zr,Or,d),s&&(u.uv=Sn.getInterpolatedAttribute(s,o,l,c,d,new xe)),r&&(u.uv1=Sn.getInterpolatedAttribute(r,o,l,c,d,new xe)),a&&(u.normal=Sn.getInterpolatedAttribute(a,o,l,c,d,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};Sn.getNormal(Fr,zr,Or,f.normal),u.face=f,u.barycoord=d}return u}class ot extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,p=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function v(_,m,h,y,x,g,b,E,C,A,M){const S=g/C,T=b/A,I=g/2,F=b/2,z=E/2,O=C+1,W=A+1;let J=0,U=0;const Y=new P;for(let re=0;re<W;re++){const te=re*T-F;for(let fe=0;fe<O;fe++){const Oe=fe*S-I;Y[_]=Oe*y,Y[m]=te*x,Y[h]=z,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[h]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(fe/C),d.push(1-re/A),J+=1}}for(let re=0;re<A;re++)for(let te=0;te<C;te++){const fe=f+te+O*re,Oe=f+te+O*(re+1),V=f+(te+1)+O*(re+1),G=f+(te+1)+O*re;l.push(fe,Oe,G),l.push(Oe,V,G),U+=6}o.addGroup(p,U,M),p+=U,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ws(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=ws(n[t]);for(const s in i)e[s]=i[s]}return e}function Rp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Cp={clone:ws,merge:Jt};var Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class md extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new P,Hl=new xe,Vl=new xe;class ln extends md{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Hl,Vl),t.subVectors(Vl,Hl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ts=-90,ns=1;class Ip extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ts,ns,e,t);s.layers=this.layers,this.add(s);const r=new ln(ts,ns,e,t);r.layers=this.layers,this.add(r);const a=new ln(ts,ns,e,t);a.layers=this.layers,this.add(a);const o=new ln(ts,ns,e,t);o.layers=this.layers,this.add(o);const l=new ln(ts,ns,e,t);l.layers=this.layers,this.add(l);const c=new ln(ts,ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class gd extends tn{constructor(e=[],t=Ms,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dp extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:li});r.uniforms.tEquirect.value=t;const a=new Ke(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=Pn),new Ip(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class st extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Up={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new st;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class pa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new pa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Np extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new St,this.environmentIntensity=1,this.environmentRotation=new St,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ao=new P,Fp=new P,zp=new qe;class Ei{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ao.subVectors(i,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ao),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||zp.getNormalMatrix(e),s=this.coplanarPoint(ao).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Aa,Op=new xe(.5,.5),Vr=new P;class kc{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ln,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],p=r[7],v=r[8],_=r[9],m=r[10],h=r[11],y=r[12],x=r[13],g=r[14],b=r[15];if(s[0].setComponents(c-a,p-u,h-v,b-y).normalize(),s[1].setComponents(c+a,p+u,h+v,b+y).normalize(),s[2].setComponents(c+o,p+d,h+_,b+x).normalize(),s[3].setComponents(c-o,p-d,h-_,b-x).normalize(),i)s[4].setComponents(l,f,m,g).normalize(),s[5].setComponents(c-l,p-f,h-m,b-g).normalize();else if(s[4].setComponents(c-l,p-f,h-m,b-g).normalize(),t===Ln)s[5].setComponents(c+l,p+f,h+m,b+g).normalize();else if(t===ha)s[5].setComponents(l,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);const t=Op.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Vr.x=s.normal.x>0?e.max.x:e.min.x,Vr.y=s.normal.y>0?e.max.y:e.min.y,Vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hc extends Is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ma=new P,ga=new P,Gl=new gt,Hs=new Oc,Gr=new Aa,oo=new P,Wl=new P;class Bp extends yt{constructor(e=new Wt,t=new Hc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ma.fromBufferAttribute(t,s-1),ga.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ma.distanceTo(ga);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;Gl.copy(s).invert(),Hs.copy(e.ray).applyMatrix4(Gl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let _=p,m=v-1;_<m;_+=c){const h=u.getX(_),y=u.getX(_+1),x=Wr(this,e,Hs,l,h,y,_);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(v-1),m=u.getX(p),h=Wr(this,e,Hs,l,_,m,v-1);h&&t.push(h)}}else{const p=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=p,m=v-1;_<m;_+=c){const h=Wr(this,e,Hs,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=Wr(this,e,Hs,l,v-1,p,v-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wr(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(ma.fromBufferAttribute(o,s),ga.fromBufferAttribute(o,r),t.distanceSqToSegment(ma,ga,oo,Wl)>i)return;oo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(oo);if(!(c<e.near||c>e.far))return{distance:c,point:Wl.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const $l=new P,Xl=new P;class vd extends Bp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$l.fromBufferAttribute(t,s),Xl.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$l.distanceTo(Xl);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _d extends tn{constructor(e,t,i=Fi,s,r,a,o=En,l=En,c,u=or,d=1){if(u!==or&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Di extends Wt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,v=i*2+r,_=s+1,m=new P,h=new P;for(let y=0;y<=v;y++){let x=0,g=0,b=0,E=0;if(y<=i){const M=y/i,S=M*Math.PI/2;g=-u-e*Math.cos(S),b=e*Math.sin(S),E=-e*Math.cos(S),x=M*d}else if(y<=i+r){const M=(y-i)/r;g=-u+M*t,b=e,E=0,x=d+M*f}else{const M=(y-i-r)/i,S=M*Math.PI/2;g=u+e*Math.sin(S),b=e*Math.cos(S),E=e*Math.sin(S),x=d+f+M*d}const C=Math.max(0,Math.min(1,x/p));let A=0;y===0?A=.5/s:y===v&&(A=-.5/s);for(let M=0;M<=s;M++){const S=M/s,T=S*Math.PI*2,I=Math.sin(T),F=Math.cos(T);h.x=-b*F,h.y=g,h.z=b*I,o.push(h.x,h.y,h.z),m.set(-b*F,E,b*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+A,C)}if(y>0){const M=(y-1)*_;for(let S=0;S<s;S++){const T=M+S,I=M+S+1,F=y*_+S,z=y*_+S+1;a.push(T,I,F),a.push(I,z,F)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class tr extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new P,u=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yt extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],p=[];let v=0;const _=[],m=i/2;let h=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(p,2));function y(){const g=new P,b=new P;let E=0;const C=(t-e)/i;for(let A=0;A<=r;A++){const M=[],S=A/r,T=S*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,z=F*l+o,O=Math.sin(z),W=Math.cos(z);b.x=T*O,b.y=-S*i+m,b.z=T*W,d.push(b.x,b.y,b.z),g.set(O,C,W).normalize(),f.push(g.x,g.y,g.z),p.push(F,1-S),M.push(v++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){const S=_[M][A],T=_[M+1][A],I=_[M+1][A+1],F=_[M][A+1];(e>0||M!==0)&&(u.push(S,T,F),E+=3),(t>0||M!==r-1)&&(u.push(T,I,F),E+=3)}c.addGroup(h,E,0),h+=E}function x(g){const b=v,E=new xe,C=new P;let A=0;const M=g===!0?e:t,S=g===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),v++;const T=v;for(let I=0;I<=s;I++){const z=I/s*l+o,O=Math.cos(z),W=Math.sin(z);C.x=M*W,C.y=m*S,C.z=M*O,d.push(C.x,C.y,C.z),f.push(0,S,0),E.x=O*.5+.5,E.y=W*.5*S+.5,p.push(E.x,E.y),v++}for(let I=0;I<s;I++){const F=b+I,z=T+I;g===!0?u.push(z,z+1,F):u.push(z+1,z,F),A+=3}c.addGroup(h,A,g===!0?1:2),h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends Yt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Vc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _r extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new P,g=new P,b=new P;for(let E=0;E<t.length;E+=3)p(t[E+0],x),p(t[E+1],g),p(t[E+2],b),l(x,g,b,y)}function l(y,x,g,b){const E=b+1,C=[];for(let A=0;A<=E;A++){C[A]=[];const M=y.clone().lerp(g,A/E),S=x.clone().lerp(g,A/E),T=E-A;for(let I=0;I<=T;I++)I===0&&A===E?C[A][I]=M:C[A][I]=M.clone().lerp(S,I/T)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){const S=Math.floor(M/2);M%2===0?(f(C[A][S+1]),f(C[A+1][S]),f(C[A][S])):(f(C[A][S+1]),f(C[A+1][S+1]),f(C[A+1][S]))}}function c(y){const x=new P;for(let g=0;g<r.length;g+=3)x.x=r[g+0],x.y=r[g+1],x.z=r[g+2],x.normalize().multiplyScalar(y),r[g+0]=x.x,r[g+1]=x.y,r[g+2]=x.z}function u(){const y=new P;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const g=m(y)/2/Math.PI+.5,b=h(y)/Math.PI+.5;a.push(g,1-b)}v(),d()}function d(){for(let y=0;y<a.length;y+=6){const x=a[y+0],g=a[y+2],b=a[y+4],E=Math.max(x,g,b),C=Math.min(x,g,b);E>.9&&C<.1&&(x<.2&&(a[y+0]+=1),g<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,x){const g=y*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function v(){const y=new P,x=new P,g=new P,b=new P,E=new xe,C=new xe,A=new xe;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),g.set(r[M+6],r[M+7],r[M+8]),E.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),b.copy(y).add(x).add(g).divideScalar(3);const T=m(b);_(E,S+0,y,T),_(C,S+2,x,T),_(A,S+4,g,T)}}function _(y,x,g,b){b<0&&y.x===1&&(a[x]=y.x-1),g.x===0&&g.z===0&&(a[x]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.vertices,e.indices,e.radius,e.details)}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],r=[],a=[],o=new P,l=new gt;for(let p=0;p<=e;p++){const v=p/e;s[p]=this.getTangentAt(v,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Gc extends Nn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class kp extends Gc{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const $r=new P,co=new Wc,lo=new Wc,uo=new Wc;class Hp extends Nn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),co.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,v,_,m),lo.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,v,_,m),uo.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,v,_,m)}else this.curveType==="catmullrom"&&(co.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),lo.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),uo.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(co.calc(l),lo.calc(l),uo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ql(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Vp(n,e){const t=1-n;return t*t*e}function Gp(n,e){return 2*(1-n)*n*e}function Wp(n,e){return n*n*e}function nr(n,e,t,i){return Vp(n,e)+Gp(n,t)+Wp(n,i)}function $p(n,e){const t=1-n;return t*t*t*e}function Xp(n,e){const t=1-n;return 3*t*t*n*e}function qp(n,e){return 3*(1-n)*n*n*e}function Yp(n,e){return n*n*n*e}function ir(n,e,t,i,s){return $p(n,e)+Xp(n,t)+qp(n,i)+Yp(n,s)}class xd extends Nn{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jp extends Nn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y),ir(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yd extends Nn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zp extends Nn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Md extends Nn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jp extends Nn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y),nr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(ql(o,l.x,c.x,u.x,d.x),ql(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new xe().fromArray(s))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:kp,CatmullRomCurve3:Hp,CubicBezierCurve:xd,CubicBezierCurve3:jp,EllipseCurve:Gc,LineCurve:yd,LineCurve3:Zp,QuadraticBezierCurve:Md,QuadraticBezierCurve3:Jp,SplineCurve:bd});class Kp extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new lc[s.type]().fromJSON(s))}return this}}class Yl extends Kp{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new yd(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Md(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new xd(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new bd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new Gc(e,t,i,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sd extends Yl{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Yl().fromJSON(s))}return this}}function Qp(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=wd(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=sm(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let u=-1/0,d=-1/0;for(let f=t;f<s;f+=t){const p=n[f],v=n[f+1];p<o&&(o=p),v<l&&(l=v),p>u&&(u=p),v>d&&(d=v)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ur(r,a,t,o,l,c,0),a}function wd(n,e,t,i,s){let r;if(s===mm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=jl(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=jl(a/i|0,n[a],n[a+1],r);return r&&Es(r,r.next)&&(hr(r),r=r.next),r}function Oi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Es(t,t.next)||Tt(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ur(n,e,t,i,s,r,a){if(!n)return;!a&&r&&lm(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?tm(n,i,s,r):em(n)){e.push(l.i,n.i,c.i),hr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=nm(Oi(n),e),ur(n,e,t,i,s,r,2)):a===2&&im(n,e,t,i,s,r):ur(Oi(n),e,t,i,s,r,1);break}}}function em(n){const e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c);let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=d&&v.y<=p&&Ys(s,o,r,l,a,c,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function tm(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Tt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),v=Math.min(u,d,f),_=Math.max(o,l,c),m=Math.max(u,d,f),h=uc(p,v,e,t,i),y=uc(_,m,e,t,i);let x=n.prevZ,g=n.nextZ;for(;x&&x.z>=h&&g&&g.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==s&&x!==a&&Ys(o,u,l,d,c,f,x.x,x.y)&&Tt(x.prev,x,x.next)>=0||(x=x.prevZ,g.x>=p&&g.x<=_&&g.y>=v&&g.y<=m&&g!==s&&g!==a&&Ys(o,u,l,d,c,f,g.x,g.y)&&Tt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;x&&x.z>=h;){if(x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==s&&x!==a&&Ys(o,u,l,d,c,f,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;g&&g.z<=y;){if(g.x>=p&&g.x<=_&&g.y>=v&&g.y<=m&&g!==s&&g!==a&&Ys(o,u,l,d,c,f,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function nm(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Es(i,s)&&Td(i,t,t.next,s)&&dr(i,s)&&dr(s,i)&&(e.push(i.i,t.i,s.i),hr(t),hr(t.next),t=n=s),t=t.next}while(t!==n);return Oi(t)}function im(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hm(a,o)){let l=Ad(a,o);a=Oi(a,a.next),l=Oi(l,l.next),ur(a,e,t,i,s,r,0),ur(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function sm(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=wd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(dm(c))}s.sort(rm);for(let r=0;r<s.length;r++)t=am(s[r],t);return t}function rm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function am(n,e){const t=om(n,e);if(!t)return e;const i=Ad(t,n);return Oi(i,i.next),Oi(t,t.next)}function om(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Es(n,t))return t;do{if(Es(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ed(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);dr(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&cm(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function cm(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function lm(n,e,t,i){let s=n;do s.z===0&&(s.z=uc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,um(s)}function um(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function uc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function dm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ed(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ys(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Ed(n,e,t,i,s,r,a,o)}function hm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fm(n,e)&&(dr(n,e)&&dr(e,n)&&pm(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||Es(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Es(n,e){return n.x===e.x&&n.y===e.y}function Td(n,e,t,i){const s=qr(Tt(n,e,t)),r=qr(Tt(n,e,i)),a=qr(Tt(t,i,n)),o=qr(Tt(t,i,e));return!!(s!==r&&a!==o||s===0&&Xr(n,t,e)||r===0&&Xr(n,i,e)||a===0&&Xr(t,n,i)||o===0&&Xr(t,e,i))}function Xr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qr(n){return n>0?1:n<0?-1:0}function fm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Td(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function dr(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function pm(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ad(n,e){const t=dc(n.i,n.x,n.y),i=dc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function jl(n,e,t,i){const s=dc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class gm{static triangulate(e,t,i=2){return Qp(e,t,i)}}class hs{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return hs.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Zl(e),Jl(i,e);let a=e.length;t.forEach(Zl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Jl(i,t[l]);const o=gm.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Zl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class $c extends Wt{constructor(e=new Sd([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:vm;let x,g=!1,b,E,C,A;h&&(x=h.getSpacedPoints(u),g=!0,f=!1,b=h.computeFrenetFrames(u,!1),E=new P,C=new P,A=new P),f||(m=0,p=0,v=0,_=0);const M=o.extractPoints(c);let S=M.shape;const T=M.holes;if(!hs.isClockWise(S)){S=S.reverse();for(let ie=0,Q=T.length;ie<Q;ie++){const ce=T[ie];hs.isClockWise(ce)&&(T[ie]=ce.reverse())}}function F(ie){const ce=10000000000000001e-36;let se=ie[0];for(let me=1;me<=ie.length;me++){const ne=me%ie.length,le=ie[ne],ke=le.x-se.x,He=le.y-se.y,L=ke*ke+He*He,w=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(se.x),Math.abs(se.y)),k=ce*w*w;if(L<=k){ie.splice(ne,1),me--;continue}se=le}}F(S),T.forEach(F);const z=T.length,O=S;for(let ie=0;ie<z;ie++){const Q=T[ie];S=S.concat(Q)}function W(ie,Q,ce){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Q,ce)}const J=S.length;function U(ie,Q,ce){let se,me,ne;const le=ie.x-Q.x,ke=ie.y-Q.y,He=ce.x-ie.x,L=ce.y-ie.y,w=le*le+ke*ke,k=le*L-ke*He;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(w),oe=Math.sqrt(He*He+L*L),K=Q.x-ke/q,Re=Q.y+le/q,ge=ce.x-L/oe,Ce=ce.y+He/oe,Pe=((ge-K)*L-(Ce-Re)*He)/(le*L-ke*He);se=K+le*Pe-ie.x,me=Re+ke*Pe-ie.y;const ue=se*se+me*me;if(ue<=2)return new xe(se,me);ne=Math.sqrt(ue/2)}else{let q=!1;le>Number.EPSILON?He>Number.EPSILON&&(q=!0):le<-Number.EPSILON?He<-Number.EPSILON&&(q=!0):Math.sign(ke)===Math.sign(L)&&(q=!0),q?(se=-ke,me=le,ne=Math.sqrt(w)):(se=le,me=ke,ne=Math.sqrt(w/2))}return new xe(se/ne,me/ne)}const Y=[];for(let ie=0,Q=O.length,ce=Q-1,se=ie+1;ie<Q;ie++,ce++,se++)ce===Q&&(ce=0),se===Q&&(se=0),Y[ie]=U(O[ie],O[ce],O[se]);const re=[];let te,fe=Y.concat();for(let ie=0,Q=z;ie<Q;ie++){const ce=T[ie];te=[];for(let se=0,me=ce.length,ne=me-1,le=se+1;se<me;se++,ne++,le++)ne===me&&(ne=0),le===me&&(le=0),te[se]=U(ce[se],ce[ne],ce[le]);re.push(te),fe=fe.concat(te)}let Oe;if(m===0)Oe=hs.triangulateShape(O,T);else{const ie=[],Q=[];for(let ce=0;ce<m;ce++){const se=ce/m,me=p*Math.cos(se*Math.PI/2),ne=v*Math.sin(se*Math.PI/2)+_;for(let le=0,ke=O.length;le<ke;le++){const He=W(O[le],Y[le],ne);pe(He.x,He.y,-me),se===0&&ie.push(He)}for(let le=0,ke=z;le<ke;le++){const He=T[le];te=re[le];const L=[];for(let w=0,k=He.length;w<k;w++){const q=W(He[w],te[w],ne);pe(q.x,q.y,-me),se===0&&L.push(q)}se===0&&Q.push(L)}}Oe=hs.triangulateShape(ie,Q)}const V=Oe.length,G=v+_;for(let ie=0;ie<J;ie++){const Q=f?W(S[ie],fe[ie],G):S[ie];g?(C.copy(b.normals[0]).multiplyScalar(Q.x),E.copy(b.binormals[0]).multiplyScalar(Q.y),A.copy(x[0]).add(C).add(E),pe(A.x,A.y,A.z)):pe(Q.x,Q.y,0)}for(let ie=1;ie<=u;ie++)for(let Q=0;Q<J;Q++){const ce=f?W(S[Q],fe[Q],G):S[Q];g?(C.copy(b.normals[ie]).multiplyScalar(ce.x),E.copy(b.binormals[ie]).multiplyScalar(ce.y),A.copy(x[ie]).add(C).add(E),pe(A.x,A.y,A.z)):pe(ce.x,ce.y,d/u*ie)}for(let ie=m-1;ie>=0;ie--){const Q=ie/m,ce=p*Math.cos(Q*Math.PI/2),se=v*Math.sin(Q*Math.PI/2)+_;for(let me=0,ne=O.length;me<ne;me++){const le=W(O[me],Y[me],se);pe(le.x,le.y,d+ce)}for(let me=0,ne=T.length;me<ne;me++){const le=T[me];te=re[me];for(let ke=0,He=le.length;ke<He;ke++){const L=W(le[ke],te[ke],se);g?pe(L.x,L.y+x[u-1].y,x[u-1].x+ce):pe(L.x,L.y,d+ce)}}}ae(),Z();function ae(){const ie=s.length/3;if(f){let Q=0,ce=J*Q;for(let se=0;se<V;se++){const me=Oe[se];Ie(me[2]+ce,me[1]+ce,me[0]+ce)}Q=u+m*2,ce=J*Q;for(let se=0;se<V;se++){const me=Oe[se];Ie(me[0]+ce,me[1]+ce,me[2]+ce)}}else{for(let Q=0;Q<V;Q++){const ce=Oe[Q];Ie(ce[2],ce[1],ce[0])}for(let Q=0;Q<V;Q++){const ce=Oe[Q];Ie(ce[0]+J*u,ce[1]+J*u,ce[2]+J*u)}}i.addGroup(ie,s.length/3-ie,0)}function Z(){const ie=s.length/3;let Q=0;ve(O,Q),Q+=O.length;for(let ce=0,se=T.length;ce<se;ce++){const me=T[ce];ve(me,Q),Q+=me.length}i.addGroup(ie,s.length/3-ie,1)}function ve(ie,Q){let ce=ie.length;for(;--ce>=0;){const se=ce;let me=ce-1;me<0&&(me=ie.length-1);for(let ne=0,le=u+m*2;ne<le;ne++){const ke=J*ne,He=J*(ne+1),L=Q+se+ke,w=Q+me+ke,k=Q+me+He,q=Q+se+He;nt(L,w,k,q)}}}function pe(ie,Q,ce){l.push(ie),l.push(Q),l.push(ce)}function Ie(ie,Q,ce){Ne(ie),Ne(Q),Ne(ce);const se=s.length/3,me=y.generateTopUV(i,s,se-3,se-2,se-1);D(me[0]),D(me[1]),D(me[2])}function nt(ie,Q,ce,se){Ne(ie),Ne(Q),Ne(se),Ne(Q),Ne(ce),Ne(se);const me=s.length/3,ne=y.generateSideWallUV(i,s,me-6,me-3,me-2,me-1);D(ne[0]),D(ne[1]),D(ne[3]),D(ne[1]),D(ne[2]),D(ne[3])}function Ne(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function D(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return _m(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new lc[s.type]().fromJSON(s)),new $c(i,e.options)}}const vm={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],p=e[s*3+1],v=e[s*3+2],_=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-d),new xe(f,1-v),new xe(_,1-h)]:[new xe(o,1-l),new xe(u,1-d),new xe(p,1-v),new xe(m,1-h)]}};function _m(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bi extends _r{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bi(e.radius,e.detail)}}class Xc extends _r{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xc(e.radius,e.detail)}}class Ui extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,p=[],v=[],_=[],m=[];for(let h=0;h<u;h++){const y=h*f-a;for(let x=0;x<c;x++){const g=x*d-r;v.push(g,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){const x=y+c*h,g=y+c*(h+1),b=y+1+c*(h+1),E=y+1+c*h;p.push(x,g,E),p.push(g,b,E)}this.setIndex(p),this.setAttribute("position",new Qe(v,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ra extends Wt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const f=(t-e)/s,p=new P,v=new xe;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const h=r+m/i*a;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,u.push(v.x,v.y)}d+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let h=0;h<i;h++){const y=h+m,x=y,g=y+i+1,b=y+i+2,E=y+1;o.push(x,g,E),o.push(g,b,E)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xn extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new P,f=new P,p=[],v=[],_=[],m=[];for(let h=0;h<=i;h++){const y=[],x=h/i;let g=0;h===0&&a===0?g=.5/t:h===i&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){const E=b/t;d.x=-e*Math.cos(s+E*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(s+E*r)*Math.sin(a+x*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(E+g,1-x),y.push(c++)}u.push(y)}for(let h=0;h<i;h++)for(let y=0;y<t;y++){const x=u[h][y+1],g=u[h][y],b=u[h+1][y],E=u[h+1][y+1];(h!==0||a>0)&&p.push(x,g,E),(h!==i-1||l<Math.PI)&&p.push(g,b,E)}this.setIndex(p),this.setAttribute("position",new Qe(v,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qc extends _r{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qc(e.radius,e.detail)}}class di extends Wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new P,d=new P,f=new P;for(let p=0;p<=i;p++)for(let v=0;v<=s;v++){const _=v/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=s;v++){const _=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,h=(s+1)*(p-1)+v,y=(s+1)*p+v;a.push(_,m,y),a.push(m,h,y)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class tt extends Is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new St,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xm extends Is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ym extends Is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yc extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Rd extends Yc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ho=new gt,Kl=new P,Ql=new P;class Cd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Kl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kl),Ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ql),t.updateMatrixWorld(),ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const eu=new gt,Vs=new P,fo=new P;class Mm extends Cd{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Vs),fo.copy(i.position),fo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fo),i.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),eu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu,i.coordinateSystem,i.reversedDepth)}}class po extends Yc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Mm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pd extends md{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bm extends Cd{constructor(){super(new Pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ld extends Yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new bm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Sm extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class wm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const tu=new gt;class Em{constructor(e,t,i=0,s=1/0){this.ray=new Oc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(e,t=!0,i=[]){return hc(e,this,i,t),i.sort(nu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)hc(e[s],this,i,t);return i.sort(nu),i}}function nu(n,e){return n.distance-e.distance}function hc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)hc(r[a],e,t,!0)}}class Tm extends vd{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Wt;r.setIndex(new Tn(i,1)),r.setAttribute("position",new Qe(s,3)),super(r,new Hc({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class Am extends vd{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Wt;s.setAttribute("position",new Qe(t,3)),s.setAttribute("color",new Qe(i,3));const r=new Hc({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new Ze,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function iu(n,e,t,i){const s=Rm(i);switch(t){case nd:return n*e;case sd:return n*e/s.components*s.byteLength;case Dc:return n*e/s.components*s.byteLength;case rd:return n*e*2/s.components*s.byteLength;case Uc:return n*e*2/s.components*s.byteLength;case id:return n*e*3/s.components*s.byteLength;case wn:return n*e*4/s.components*s.byteLength;case Nc:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oo:case ko:return Math.max(n,16)*Math.max(e,8)/4;case zo:case Bo:return Math.max(n,8)*Math.max(e,8)/2;case Ho:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sa:case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ad:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oc:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(n){switch(n){case Dn:case Qu:return{byteLength:1,components:1};case rr:case ed:case vr:return{byteLength:2,components:1};case Lc:case Ic:return{byteLength:2,components:4};case Fi:case Pc:case qn:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);function Id(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cm(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){const v=d[f],_=d[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){const _=d[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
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
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,C0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Im,alphamap_pars_fragment:Dm,alphatest_fragment:Um,alphatest_pars_fragment:Nm,aomap_fragment:Fm,aomap_pars_fragment:zm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:Hm,bsdfs:Vm,iridescence_fragment:Gm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:jm,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:Km,common:Qm,cube_uv_reflection_fragment:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:c0,envmap_common_pars_fragment:l0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:b0,envmap_vertex:h0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:_0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:y0,lights_pars_begin:M0,lights_toon_fragment:S0,lights_toon_pars_fragment:w0,lights_phong_fragment:E0,lights_phong_pars_fragment:T0,lights_physical_fragment:A0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:P0,lights_fragment_end:L0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:N0,map_fragment:F0,map_pars_fragment:z0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:H0,morphinstance_vertex:V0,morphcolor_vertex:G0,morphnormal_vertex:W0,morphtarget_pars_vertex:$0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:j0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:cg,roughnessmap_fragment:lg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:hg,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:vg,skinnormal_vertex:_g,specularmap_fragment:xg,specularmap_pars_fragment:yg,tonemapping_fragment:Mg,tonemapping_pars_fragment:bg,transmission_fragment:Sg,transmission_pars_fragment:wg,uv_pars_fragment:Eg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Ig,cube_vert:Dg,cube_frag:Ug,depth_vert:Ng,depth_frag:Fg,distanceRGBA_vert:zg,distanceRGBA_frag:Og,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:Hg,linedashed_frag:Vg,meshbasic_vert:Gg,meshbasic_frag:Wg,meshlambert_vert:$g,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:jg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:Kg,meshphysical_vert:Qg,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:cv},Me={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Cn={basic:{uniforms:Jt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Jt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Jt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Jt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Jt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Jt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Jt([Me.points,Me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Jt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Jt([Me.common,Me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Jt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Jt([Me.sprite,Me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Jt([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Jt([Me.lights,Me.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Cn.physical={uniforms:Jt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Yr={r:0,b:0,g:0},Mi=new St,lv=new gt;function uv(n,e,t,i,s,r,a){const o=new Ze(0);let l=r===!0?0:1,c,u,d=null,f=0,p=null;function v(x){let g=x.isScene===!0?x.background:null;return g&&g.isTexture&&(g=(x.backgroundBlurriness>0?t:e).get(g)),g}function _(x){let g=!1;const b=v(x);b===null?h(o,l):b&&b.isColor&&(h(b,1),g=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,g){const b=v(g);b&&(b.isCubeTexture||b.mapping===Ta)?(u===void 0&&(u=new Ke(new ot(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ws(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Mi.copy(g.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(Mi)),u.material.toneMapped=ct.getTransfer(b.colorSpace)!==pt,(d!==b||f!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,p=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ke(new Ui(2,2),new fi({name:"BackgroundMaterial",uniforms:ws(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ct.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,g){x.getRGB(Yr,pd(n)),i.buffers.color.setClear(Yr.r,Yr.g,Yr.b,g,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,g=1){o.set(x),l=g,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(o,l)},render:_,addToRenderList:m,dispose:y}}function dv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(S,T,I,F,z){let O=!1;const W=d(F,I,T);r!==W&&(r=W,c(r.object)),O=p(S,F,I,z),O&&v(S,F,I,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,g(S,T,I,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,T,I){const F=I.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let O=z[T.id];O===void 0&&(O={},z[T.id]=O);let W=O[F];return W===void 0&&(W=f(l()),O[F]=W),W}function f(S){const T=[],I=[],F=[];for(let z=0;z<t;z++)T[z]=0,I[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,T,I,F){const z=r.attributes,O=T.attributes;let W=0;const J=I.getAttributes();for(const U in J)if(J[U].location>=0){const re=z[U];let te=O[U];if(te===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),re===void 0||re.attribute!==te||te&&re.data!==te.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function v(S,T,I,F){const z={},O=T.attributes;let W=0;const J=I.getAttributes();for(const U in J)if(J[U].location>=0){let re=O[U];re===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));const te={};te.attribute=re,re&&re.data&&(te.data=re.data),z[U]=te,W++}r.attributes=z,r.attributesNum=W,r.index=F}function _(){const S=r.newAttributes;for(let T=0,I=S.length;T<I;T++)S[T]=0}function m(S){h(S,0)}function h(S,T){const I=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;I[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),z[S]!==T&&(n.vertexAttribDivisor(S,T),z[S]=T)}function y(){const S=r.newAttributes,T=r.enabledAttributes;for(let I=0,F=T.length;I<F;I++)T[I]!==S[I]&&(n.disableVertexAttribArray(I),T[I]=0)}function x(S,T,I,F,z,O,W){W===!0?n.vertexAttribIPointer(S,T,I,z,O):n.vertexAttribPointer(S,T,I,F,z,O)}function g(S,T,I,F){_();const z=F.attributes,O=I.getAttributes(),W=T.defaultAttributeValues;for(const J in O){const U=O[J];if(U.location>=0){let Y=z[J];if(Y===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){const re=Y.normalized,te=Y.itemSize,fe=e.get(Y);if(fe===void 0)continue;const Oe=fe.buffer,V=fe.type,G=fe.bytesPerElement,ae=V===n.INT||V===n.UNSIGNED_INT||Y.gpuType===Pc;if(Y.isInterleavedBufferAttribute){const Z=Y.data,ve=Z.stride,pe=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let Ie=0;Ie<U.locationSize;Ie++)h(U.location+Ie,Z.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ie=0;Ie<U.locationSize;Ie++)m(U.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let Ie=0;Ie<U.locationSize;Ie++)x(U.location+Ie,te/U.locationSize,V,re,ve*G,(pe+te/U.locationSize*Ie)*G,ae)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<U.locationSize;Z++)h(U.location+Z,Y.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<U.locationSize;Z++)m(U.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let Z=0;Z<U.locationSize;Z++)x(U.location+Z,te/U.locationSize,V,re,te*G,te/U.locationSize*Z*G,ae)}}else if(W!==void 0){const re=W[J];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(U.location,re);break;case 3:n.vertexAttrib3fv(U.location,re);break;case 4:n.vertexAttrib4fv(U.location,re);break;default:n.vertexAttrib1fv(U.location,re)}}}}y()}function b(){A();for(const S in i){const T=i[S];for(const I in T){const F=T[I];for(const z in F)u(F[z].object),delete F[z];delete T[I]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const T=i[S.id];for(const I in T){const F=T[I];for(const z in F)u(F[z].object),delete F[z];delete T[I]}delete i[S.id]}function C(S){for(const T in i){const I=i[T];if(I[S.id]===void 0)continue;const F=I[S.id];for(const z in F)u(F[z].object),delete F[z];delete I[S.id]}}function A(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function hv(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=u[v];t.update(p,i,1)}function l(c,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],u[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let v=0;for(let _=0;_<d;_++)v+=u[_]*f[_];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==wn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Dn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qn&&!A)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=v>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:b,maxSamples:E}}function pv(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Ei,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const v=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{const y=r?0:i,x=y*4;let g=h.clippingState||null;l.value=g,g=u(v,f,x,p);for(let b=0;b!==x;++b)g[b]=t[b];h.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,v){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const h=p+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,g=p;x!==_;++x,g+=4)a.copy(d[x]).applyMatrix4(y,o),a.normal.toArray(m,g),m[g+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function mv(n){let e=new WeakMap;function t(a,o){return o===Do?a.mapping=Ms:o===Uo&&(a.mapping=bs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Do||o===Uo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Dp(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const fs=4,su=[.125,.215,.35,.446,.526,.582],Ri=20,mo=new Pd,ru=new Ze;let go=null,vo=0,_o=0,xo=!1;const Ti=(1+Math.sqrt(5))/2,is=1/Ti,au=[new P(-Ti,is,0),new P(Ti,is,0),new P(-is,0,Ti),new P(is,0,Ti),new P(0,Ti,-is),new P(0,Ti,is),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],gv=new P;class ou{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=gv}=r;go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(go,vo,_o),this._renderer.xr.enabled=xo,e.scissorTest=!1,jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:vr,format:wn,colorSpace:Ss,depthBuffer:!1},s=cu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=_v(r,e,t)}return s}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,mo)}_sceneToCubeUV(e,t,i,s,r){const l=new ln(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(ru),d.toneMapping=ui,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new Lt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Ke(new ot,_);let h=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,h=!0):(_.color.copy(ru),h=!0);for(let x=0;x<6;x++){const g=x%3;g===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):g===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));const b=this._cubeSize;jr(s,g*b,x>2?b:0,b,b),d.setRenderTarget(s),h&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ms||e.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;jr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,mo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=au[(s-r-1)%au.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ke(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),_=r/v,m=isFinite(r)?1+Math.floor(u*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const h=[];let y=0;for(let C=0;C<Ri;++C){const A=C/_,M=Math.exp(-A*A/2);h.push(M),C===0?y+=M:C<m&&(y+=2*M)}for(let C=0;C<h.length;C++)h[C]=h[C]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=v,f.mipInt.value=x-i;const g=this._sizeLods[s],b=3*g*(s>x-fs?s-x+fs:0),E=4*(this._cubeSize-g);jr(t,b,E,3*g,2*g),l.setRenderTarget(t),l.render(d,mo)}}function vv(n){const e=[],t=[],i=[];let s=n;const r=n-fs+1+su.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-fs?l=su[a-n+fs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,v=6,_=3,m=2,h=1,y=new Float32Array(_*v*p),x=new Float32Array(m*v*p),g=new Float32Array(h*v*p);for(let E=0;E<p;E++){const C=E%3*2/3-1,A=E>2?0:-1,M=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];y.set(M,_*v*E),x.set(f,m*v*E);const S=[E,E,E,E,E,E];g.set(S,h*v*E)}const b=new Wt;b.setAttribute("position",new Tn(y,_)),b.setAttribute("uv",new Tn(x,m)),b.setAttribute("faceIndex",new Tn(g,h)),e.push(b),s>fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cu(n,e,t){const i=new zi(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _v(n,e,t){const i=new Float32Array(Ri),s=new P(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function lu(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function uu(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function xv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Do||l===Uo,u=l===Ms||l===bs;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ou(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new ou(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function yv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mv(n,e,t,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(d){const f=[],p=d.index,v=d.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let x=0,g=y.length;x<g;x+=3){const b=y[x+0],E=y[x+1],C=y[x+2];f.push(b,E,E,C,C,b)}}else if(v!==void 0){const y=v.array;_=v.version;for(let x=0,g=y.length/3-1;x<g;x+=3){const b=x+0,E=x+1,C=x+2;f.push(b,E,E,C,C,b)}}else return;const m=new(ld(f)?fd:hd)(f,1);m.version=_;const h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function bv(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function c(f,p,v){v!==0&&(n.drawElementsInstanced(i,p,r,f*a,v),t.update(p,i,v))}function u(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,v);let m=0;for(let h=0;h<v;h++)m+=p[h];t.update(m,i,1)}function d(f,p,v,_){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/a,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,v);let h=0;for(let y=0;y<v;y++)h+=p[y]*_[y];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Sv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wv(n,e,t){const i=new WeakMap,s=new mt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let g=0;v===!0&&(g=1),_===!0&&(g=2),m===!0&&(g=3);let b=o.attributes.position.count*g,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const C=new Float32Array(b*E*4*d),A=new ud(C,b,E,d);A.type=qn,A.needsUpdate=!0;const M=g*4;for(let T=0;T<d;T++){const I=h[T],F=y[T],z=x[T],O=b*E*4*T;for(let W=0;W<I.count;W++){const J=W*M;v===!0&&(s.fromBufferAttribute(I,W),C[O+J+0]=s.x,C[O+J+1]=s.y,C[O+J+2]=s.z,C[O+J+3]=0),_===!0&&(s.fromBufferAttribute(F,W),C[O+J+4]=s.x,C[O+J+5]=s.y,C[O+J+6]=s.z,C[O+J+7]=0),m===!0&&(s.fromBufferAttribute(z,W),C[O+J+8]=s.x,C[O+J+9]=s.y,C[O+J+10]=s.z,C[O+J+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new xe(b,E)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const _=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Dd=new tn,du=new _d(1,1),Ud=new ud,Nd=new gp,Fd=new gd,hu=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function Ds(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=hu[s];if(r===void 0&&(r=new Float32Array(s),hu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ca(n,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;gu.set(i),n.uniformMatrix2fv(this.addr,!1,gu),kt(t,i)}}function Lv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;mu.set(i),n.uniformMatrix3fv(this.addr,!1,mu),kt(t,i)}}function Iv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;pu.set(i),n.uniformMatrix4fv(this.addr,!1,pu),kt(t,i)}}function Dv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function zv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Hv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(du.compareFunction=cd,r=du):r=Dd,t.setTexture2D(e||r,s)}function Vv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nd,s)}function Gv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Fd,s)}function Wv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ud,s)}function $v(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Lv;case 35676:return Iv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return zv;case 36294:return Ov;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Wv}}function Xv(n,e){n.uniform1fv(this.addr,e)}function qv(n,e){const t=Ds(e,this.size,2);n.uniform2fv(this.addr,t)}function Yv(n,e){const t=Ds(e,this.size,3);n.uniform3fv(this.addr,t)}function jv(n,e){const t=Ds(e,this.size,4);n.uniform4fv(this.addr,t)}function Zv(n,e){const t=Ds(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jv(n,e){const t=Ds(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kv(n,e){const t=Ds(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qv(n,e){n.uniform1iv(this.addr,e)}function e_(n,e){n.uniform2iv(this.addr,e)}function t_(n,e){n.uniform3iv(this.addr,e)}function n_(n,e){n.uniform4iv(this.addr,e)}function i_(n,e){n.uniform1uiv(this.addr,e)}function s_(n,e){n.uniform2uiv(this.addr,e)}function r_(n,e){n.uniform3uiv(this.addr,e)}function a_(n,e){n.uniform4uiv(this.addr,e)}function o_(n,e,t){const i=this.cache,s=e.length,r=Ca(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Dd,r[a])}function c_(n,e,t){const i=this.cache,s=e.length,r=Ca(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nd,r[a])}function l_(n,e,t){const i=this.cache,s=e.length,r=Ca(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fd,r[a])}function u_(n,e,t){const i=this.cache,s=e.length,r=Ca(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ud,r[a])}function d_(n){switch(n){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return jv;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return u_}}class h_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$v(t.type)}}class f_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}}class p_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const yo=/(\w+)(\])?(\[|\.)?/g;function vu(n,e){n.seq.push(e),n.map[e.id]=e}function m_(n,e,t){const i=n.name,s=i.length;for(yo.lastIndex=0;;){const r=yo.exec(i),a=yo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vu(t,c===void 0?new h_(o,n,e):new f_(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new p_(o),vu(t,d)),t=d}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);m_(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function _u(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const g_=37297;let v_=0;function __(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const xu=new qe;function x_(n){ct._getMatrix(xu,ct.workingColorSpace,n);const e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case da:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+__(n.getShaderSource(e),o)}else return r}function y_(n,e){const t=x_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M_(n,e){let t;switch(e){case Cf:t="Linear";break;case Pf:t="Reinhard";break;case Lf:t="Cineon";break;case If:t="ACESFilmic";break;case Uf:t="AgX";break;case Nf:t="Neutral";break;case Df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zr=new P;function b_(){ct.getLuminanceCoefficients(Zr);const n=Zr.x.toFixed(4),e=Zr.y.toFixed(4),t=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function w_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function js(n){return n!==""}function Mu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(n){return n.replace(T_,R_)}const A_=new Map;function R_(n,e){let t=Ye[e];if(t===void 0){const i=A_.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fc(t)}const C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(n){return n.replace(C_,P_)}function P_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function L_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function I_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ms:case bs:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bs&&(e="ENVMAP_MODE_REFRACTION"),e}function U_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ju:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function N_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function F_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=L_(t),c=I_(t),u=D_(t),d=U_(t),f=N_(t),p=S_(t),v=w_(r),_=s.createProgram();let m,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),h.length>0&&(h+=`
`)):(m=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),h=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ui?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),a=fc(a),a=Mu(a,t),a=bu(a,t),o=fc(o),o=Mu(o,t),o=bu(o,t),a=Su(a),o=Su(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=y+m+a,g=y+h+o,b=_u(s,s.VERTEX_SHADER,x),E=_u(s,s.FRAGMENT_SHADER,g);s.attachShader(_,b),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(T){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(b)||"",z=s.getShaderInfoLog(E)||"",O=I.trim(),W=F.trim(),J=z.trim();let U=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,E);else{const re=yu(s,b,"vertex"),te=yu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+re+`
`+te)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(W===""||J==="")&&(Y=!1);Y&&(T.diagnostics={runnable:U,programLog:O,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:h}})}s.deleteShader(b),s.deleteShader(E),A=new ra(s,_),M=E_(s,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,g_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}let z_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new B_(e),t.set(e,i)),i}}class B_{constructor(e){this.id=z_++,this.code=e,this.usedTimes=0}}function k_(n,e,t,i,s,r,a){const o=new Bc,l=new O_,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,T,I,F){const z=I.fog,O=F.geometry,W=M.isMeshStandardMaterial?I.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),U=J&&J.mapping===Ta?J.image.height:null,Y=v[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=re!==void 0?re.length:0;let fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let Oe,V,G,ae;if(Y){const lt=Cn[Y];Oe=lt.vertexShader,V=lt.fragmentShader}else Oe=M.vertexShader,V=M.fragmentShader,l.update(M),G=l.getVertexShaderID(M),ae=l.getFragmentShaderID(M);const Z=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),pe=F.isInstancedMesh===!0,Ie=F.isBatchedMesh===!0,nt=!!M.map,Ne=!!M.matcap,D=!!J,ie=!!M.aoMap,Q=!!M.lightMap,ce=!!M.bumpMap,se=!!M.normalMap,me=!!M.displacementMap,ne=!!M.emissiveMap,le=!!M.metalnessMap,ke=!!M.roughnessMap,He=M.anisotropy>0,L=M.clearcoat>0,w=M.dispersion>0,k=M.iridescence>0,q=M.sheen>0,oe=M.transmission>0,K=He&&!!M.anisotropyMap,Re=L&&!!M.clearcoatMap,ge=L&&!!M.clearcoatNormalMap,Ce=L&&!!M.clearcoatRoughnessMap,Pe=k&&!!M.iridescenceMap,ue=k&&!!M.iridescenceThicknessMap,be=q&&!!M.sheenColorMap,ze=q&&!!M.sheenRoughnessMap,De=!!M.specularMap,ye=!!M.specularColorMap,Xe=!!M.specularIntensityMap,N=oe&&!!M.transmissionMap,de=oe&&!!M.thicknessMap,_e=!!M.gradientMap,Ee=!!M.alphaMap,ee=M.alphaTest>0,j=!!M.alphaHash,we=!!M.extensions;let Ve=ui;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const dt={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:Oe,fragmentShader:V,defines:M.defines,customVertexShaderID:G,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&F._colorsTexture!==null,instancing:pe,instancingColor:pe&&F.instanceColor!==null,instancingMorph:pe&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ss,alphaToCoverage:!!M.alphaToCoverage,map:nt,matcap:Ne,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:U,aoMap:ie,lightMap:Q,bumpMap:ce,normalMap:se,displacementMap:f&&me,emissiveMap:ne,normalMapObjectSpace:se&&M.normalMapType===Bf,normalMapTangentSpace:se&&M.normalMapType===od,metalnessMap:le,roughnessMap:ke,anisotropy:He,anisotropyMap:K,clearcoat:L,clearcoatMap:Re,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ce,dispersion:w,iridescence:k,iridescenceMap:Pe,iridescenceThicknessMap:ue,sheen:q,sheenColorMap:be,sheenRoughnessMap:ze,specularMap:De,specularColorMap:ye,specularIntensityMap:Xe,transmission:oe,transmissionMap:N,thicknessMap:de,gradientMap:_e,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ee,alphaHash:j,combine:M.combine,mapUv:nt&&_(M.map.channel),aoMapUv:ie&&_(M.aoMap.channel),lightMapUv:Q&&_(M.lightMap.channel),bumpMapUv:ce&&_(M.bumpMap.channel),normalMapUv:se&&_(M.normalMap.channel),displacementMapUv:me&&_(M.displacementMap.channel),emissiveMapUv:ne&&_(M.emissiveMap.channel),metalnessMapUv:le&&_(M.metalnessMap.channel),roughnessMapUv:ke&&_(M.roughnessMap.channel),anisotropyMapUv:K&&_(M.anisotropyMap.channel),clearcoatMapUv:Re&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(M.sheenRoughnessMap.channel),specularMapUv:De&&_(M.specularMap.channel),specularColorMapUv:ye&&_(M.specularColorMap.channel),specularIntensityMapUv:Xe&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:de&&_(M.thicknessMap.channel),alphaMapUv:Ee&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(se||He),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(nt||Ee),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:fe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:ne&&M.emissiveMap.isVideoTexture===!0&&ct.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bn,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function h(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const T in M.defines)S.push(T),S.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(y(S,M),x(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function g(M){const S=v[M.type];let T;if(S){const I=Cn[S];T=Cp.clone(I.uniforms)}else T=M.uniforms;return T}function b(M,S){let T;for(let I=0,F=u.length;I<F;I++){const z=u[I];if(z.cacheKey===S){T=z,++T.usedTimes;break}}return T===void 0&&(T=new F_(n,S,M,r),u.push(T)),T}function E(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function C(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:g,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:A}}function H_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function V_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Eu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,p,v,_,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:v,renderOrder:d.renderOrder,z:_,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=v,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function o(d,f,p,v,_,m){const h=a(d,f,p,v,_,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(d,f,p,v,_,m){const h=a(d,f,p,v,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||V_),i.length>1&&i.sort(f||Eu),s.length>1&&s.sort(f||Eu)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function G_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Tu,n.set(i,[a])):s>=r.length?(a=new Tu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ze};break;case"SpotLight":t={position:new P,direction:new P,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function $_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let X_=0;function q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y_(n){const e=new W_,t=$_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new gt,a=new gt;function o(c){let u=0,d=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,v=0,_=0,m=0,h=0,y=0,x=0,g=0,b=0,E=0,C=0;c.sort(q_);for(let M=0,S=c.length;M<S;M++){const T=c[M],I=T.color,F=T.intensity,z=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=I.r*F,d+=I.g*F,f+=I.b*F;else if(T.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(T.sh.coefficients[W],F);C++}else if(T.isDirectionalLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,U=t.get(T);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=T.shadow.matrix,y++}i.directional[p]=W,p++}else if(T.isSpotLight){const W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(I).multiplyScalar(F),W.distance=z,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,i.spot[_]=W;const J=T.shadow;if(T.map&&(i.spotLightMap[b]=T.map,b++,J.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[_]=J.matrix,T.castShadow){const U=t.get(T);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=O,g++}_++}else if(T.isRectAreaLight){const W=e.get(T);W.color.copy(I).multiplyScalar(F),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=W,m++}else if(T.isPointLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){const J=T.shadow,U=t.get(T);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,U.shadowCameraNear=J.camera.near,U.shadowCameraFar=J.camera.far,i.pointShadow[v]=U,i.pointShadowMap[v]=O,i.pointShadowMatrix[v]=T.shadow.matrix,x++}i.point[v]=W,v++}else if(T.isHemisphereLight){const W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(F),W.groundColor.copy(T.groundColor).multiplyScalar(F),i.hemi[h]=W,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==p||A.pointLength!==v||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==h||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==g||A.numSpotMaps!==b||A.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=g+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,A.directionalLength=p,A.pointLength=v,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=h,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=g,A.numSpotMaps=b,A.numLightProbes=C,i.version=X_++)}function l(c,u){let d=0,f=0,p=0,v=0,_=0;const m=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const x=c[h];if(x.isDirectionalLight){const g=i.directional[d];g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(x.isSpotLight){const g=i.spot[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const g=i.rectArea[v];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const g=i.point[f];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const g=i.hemi[_];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Au(n){const e=new Y_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function j_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Au(n),e.set(s,[o])):r>=a.length?(o=new Au(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function K_(n,e,t){let i=new kc;const s=new xe,r=new xe,a=new mt,o=new xm({depthPacking:Of}),l=new ym,c={},u=t.maxTextureSize,d={[hi]:en,[en]:hi,[bn]:bn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new Wt;v.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ke(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let h=this.type;this.render=function(E,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(li),I.buffers.depth.getReversed()?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=h!==Wn&&this.type===Wn,z=h===Wn&&this.type!==Wn;for(let O=0,W=E.length;O<W;O++){const J=E[O],U=J.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const Y=U.getFrameExtents();if(s.multiply(Y),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y)),U.map===null||F===!0||z===!0){const te=this.type!==Wn?{minFilter:En,magFilter:En}:{};U.map!==null&&U.map.dispose(),U.map=new zi(s.x,s.y,te),U.map.texture.name=J.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const re=U.getViewportCount();for(let te=0;te<re;te++){const fe=U.getViewport(te);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),I.viewport(a),U.updateMatrices(J,te),i=U.getFrustum(),g(C,A,U.camera,J,this.type)}U.isPointLightShadow!==!0&&this.type===Wn&&y(U,A),U.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,T)};function y(E,C){const A=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,A,p,_,null)}function x(E,C,A,M){let S=null;const T=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)S=T;else if(S=A.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const I=S.uuid,F=C.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let O=z[F];O===void 0&&(O=S.clone(),z[F]=O,C.addEventListener("dispose",b)),S=O}if(S.visible=C.visible,S.wireframe=C.wireframe,M===Wn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=A}return S}function g(E,C,A,M,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Wn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const F=e.update(E),z=E.material;if(Array.isArray(z)){const O=F.groups;for(let W=0,J=O.length;W<J;W++){const U=O[W],Y=z[U.materialIndex];if(Y&&Y.visible){const re=x(E,Y,M,S);E.onBeforeShadow(n,E,C,A,F,re,U),n.renderBufferDirect(A,null,F,re,E,U),E.onAfterShadow(n,E,C,A,F,re,U)}}}else if(z.visible){const O=x(E,z,M,S);E.onBeforeShadow(n,E,C,A,F,O,null),n.renderBufferDirect(A,null,F,O,E,null),E.onAfterShadow(n,E,C,A,F,O,null)}}const I=E.children;for(let F=0,z=I.length;F<z;F++)g(I[F],C,A,M,S)}function b(E){E.target.removeEventListener("dispose",b);for(const A in c){const M=c[A],S=E.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Q_={[To]:Ao,[Ro]:Lo,[Co]:Io,[ys]:Po,[Ao]:To,[Lo]:Ro,[Io]:Co,[Po]:ys};function ex(n,e){function t(){let N=!1;const de=new mt;let _e=null;const Ee=new mt(0,0,0,0);return{setMask:function(ee){_e!==ee&&!N&&(n.colorMask(ee,ee,ee,ee),_e=ee)},setLocked:function(ee){N=ee},setClear:function(ee,j,we,Ve,dt){dt===!0&&(ee*=Ve,j*=Ve,we*=Ve),de.set(ee,j,we,Ve),Ee.equals(de)===!1&&(n.clearColor(ee,j,we,Ve),Ee.copy(de))},reset:function(){N=!1,_e=null,Ee.set(-1,0,0,0)}}}function i(){let N=!1,de=!1,_e=null,Ee=null,ee=null;return{setReversed:function(j){if(de!==j){const we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),de=j;const Ve=ee;ee=null,this.setClear(Ve)}},getReversed:function(){return de},setTest:function(j){j?Z(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(j){_e!==j&&!N&&(n.depthMask(j),_e=j)},setFunc:function(j){if(de&&(j=Q_[j]),Ee!==j){switch(j){case To:n.depthFunc(n.NEVER);break;case Ao:n.depthFunc(n.ALWAYS);break;case Ro:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Co:n.depthFunc(n.EQUAL);break;case Po:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case Io:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=j}},setLocked:function(j){N=j},setClear:function(j){ee!==j&&(de&&(j=1-j),n.clearDepth(j),ee=j)},reset:function(){N=!1,_e=null,Ee=null,ee=null,de=!1}}}function s(){let N=!1,de=null,_e=null,Ee=null,ee=null,j=null,we=null,Ve=null,dt=null;return{setTest:function(lt){N||(lt?Z(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(lt){de!==lt&&!N&&(n.stencilMask(lt),de=lt)},setFunc:function(lt,Fn,An){(_e!==lt||Ee!==Fn||ee!==An)&&(n.stencilFunc(lt,Fn,An),_e=lt,Ee=Fn,ee=An)},setOp:function(lt,Fn,An){(j!==lt||we!==Fn||Ve!==An)&&(n.stencilOp(lt,Fn,An),j=lt,we=Fn,Ve=An)},setLocked:function(lt){N=lt},setClear:function(lt){dt!==lt&&(n.clearStencil(lt),dt=lt)},reset:function(){N=!1,de=null,_e=null,Ee=null,ee=null,j=null,we=null,Ve=null,dt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,p=[],v=null,_=!1,m=null,h=null,y=null,x=null,g=null,b=null,E=null,C=new Ze(0,0,0),A=0,M=!1,S=null,T=null,I=null,F=null,z=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(U)[1]),W=J>=1):U.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),W=J>=2);let Y=null,re={};const te=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),Oe=new mt().fromArray(te),V=new mt().fromArray(fe);function G(N,de,_e,Ee){const ee=new Uint8Array(4),j=n.createTexture();n.bindTexture(N,j),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<_e;we++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(de+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return j}const ae={};ae[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(ys),ce(!1),se(_l),Z(n.CULL_FACE),ie(li);function Z(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ve(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function pe(N,de){return d[N]!==de?(n.bindFramebuffer(N,de),d[N]=de,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=de),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Ie(N,de){let _e=p,Ee=!1;if(N){_e=f.get(de),_e===void 0&&(_e=[],f.set(de,_e));const ee=N.textures;if(_e.length!==ee.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let j=0,we=ee.length;j<we;j++)_e[j]=n.COLOR_ATTACHMENT0+j;_e.length=ee.length,Ee=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(_e)}function nt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}const Ne={[Ai]:n.FUNC_ADD,[uf]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};Ne[hf]=n.MIN,Ne[ff]=n.MAX;const D={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[wo]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[_f]:n.DST_ALPHA,[vf]:n.ONE_MINUS_SRC_COLOR,[Eo]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Ef]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(N,de,_e,Ee,ee,j,we,Ve,dt,lt){if(N===li){_===!0&&(ve(n.BLEND),_=!1);return}if(_===!1&&(Z(n.BLEND),_=!0),N!==lf){if(N!==m||lt!==M){if((h!==Ai||g!==Ai)&&(n.blendEquation(n.FUNC_ADD),h=Ai,g=Ai),lt)switch(N){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.ONE,n.ONE);break;case yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ml:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,x=null,b=null,E=null,C.set(0,0,0),A=0,m=N,M=lt}return}ee=ee||de,j=j||_e,we=we||Ee,(de!==h||ee!==g)&&(n.blendEquationSeparate(Ne[de],Ne[ee]),h=de,g=ee),(_e!==y||Ee!==x||j!==b||we!==E)&&(n.blendFuncSeparate(D[_e],D[Ee],D[j],D[we]),y=_e,x=Ee,b=j,E=we),(Ve.equals(C)===!1||dt!==A)&&(n.blendColor(Ve.r,Ve.g,Ve.b,dt),C.copy(Ve),A=dt),m=N,M=!1}function Q(N,de){N.side===bn?ve(n.CULL_FACE):Z(n.CULL_FACE);let _e=N.side===en;de&&(_e=!_e),ce(_e),N.blending===gs&&N.transparent===!1?ie(li):ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const Ee=N.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function se(N){N!==of?(Z(n.CULL_FACE),N!==T&&(N===_l?n.cullFace(n.BACK):N===cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),T=N}function me(N){N!==I&&(W&&n.lineWidth(N),I=N)}function ne(N,de,_e){N?(Z(n.POLYGON_OFFSET_FILL),(F!==de||z!==_e)&&(n.polygonOffset(de,_e),F=de,z=_e)):ve(n.POLYGON_OFFSET_FILL)}function le(N){N?Z(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function ke(N){N===void 0&&(N=n.TEXTURE0+O-1),Y!==N&&(n.activeTexture(N),Y=N)}function He(N,de,_e){_e===void 0&&(Y===null?_e=n.TEXTURE0+O-1:_e=Y);let Ee=re[_e];Ee===void 0&&(Ee={type:void 0,texture:void 0},re[_e]=Ee),(Ee.type!==N||Ee.texture!==de)&&(Y!==_e&&(n.activeTexture(_e),Y=_e),n.bindTexture(N,de||ae[N]),Ee.type=N,Ee.texture=de)}function L(){const N=re[Y];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(N){Oe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Oe.copy(N))}function ze(N){V.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),V.copy(N))}function De(N,de){let _e=c.get(de);_e===void 0&&(_e=new WeakMap,c.set(de,_e));let Ee=_e.get(N);Ee===void 0&&(Ee=n.getUniformBlockIndex(de,N.name),_e.set(N,Ee))}function ye(N,de){const Ee=c.get(de).get(N);l.get(de)!==Ee&&(n.uniformBlockBinding(de,Ee,N.__bindingPointIndex),l.set(de,Ee))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,re={},d={},f=new WeakMap,p=[],v=null,_=!1,m=null,h=null,y=null,x=null,g=null,b=null,E=null,C=new Ze(0,0,0),A=0,M=!1,S=null,T=null,I=null,F=null,z=null,Oe.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ve,bindFramebuffer:pe,drawBuffers:Ie,useProgram:nt,setBlending:ie,setMaterial:Q,setFlipSided:ce,setCullFace:se,setLineWidth:me,setPolygonOffset:ne,setScissorTest:le,activeTexture:ke,bindTexture:He,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:Pe,texImage3D:ue,updateUBOMapping:De,uniformBlockBinding:ye,texStorage2D:ge,texStorage3D:Ce,texSubImage2D:q,texSubImage3D:oe,compressedTexSubImage2D:K,compressedTexSubImage3D:Re,scissor:be,viewport:ze,reset:Xe}}function tx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,w){return p?new OffscreenCanvas(L,w):fa("canvas")}function _(L,w,k){let q=1;const oe=He(L);if((oe.width>k||oe.height>k)&&(q=k/Math.max(oe.width,oe.height)),q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(q*oe.width),Re=Math.floor(q*oe.height);d===void 0&&(d=v(K,Re));const ge=w?v(K,Re):d;return ge.width=K,ge.height=Re,ge.getContext("2d").drawImage(L,0,0,K,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+K+"x"+Re+")."),ge}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function m(L){return L.generateMipmaps}function h(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,w,k,q,oe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=w;if(w===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),w===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),w===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),w===n.RGBA){const Re=oe?da:ct.getTransfer(q);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=Re===pt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(L,w){let k;return L?w===null||w===Fi||w===ar?k=n.DEPTH24_STENCIL8:w===qn?k=n.DEPTH32F_STENCIL8:w===rr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fi||w===ar?k=n.DEPTH_COMPONENT24:w===qn?k=n.DEPTH_COMPONENT32F:w===rr&&(k=n.DEPTH_COMPONENT16),k}function b(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){const w=L.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&u.delete(w)}function C(L){const w=L.target;w.removeEventListener("dispose",C),S(w)}function A(L){const w=i.get(L);if(w.__webglInit===void 0)return;const k=L.source,q=f.get(k);if(q){const oe=q[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(L),Object.keys(q).length===0&&f.delete(k)}i.remove(L)}function M(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const k=L.source,q=f.get(k);delete q[w.__cacheKey],a.memory.textures--}function S(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let oe=0;oe<w.__webglFramebuffer[q].length;oe++)n.deleteFramebuffer(w.__webglFramebuffer[q][oe]);else n.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)n.deleteFramebuffer(w.__webglFramebuffer[q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=L.textures;for(let q=0,oe=k.length;q<oe;q++){const K=i.get(k[q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(k[q])}i.remove(L)}let T=0;function I(){T=0}function F(){const L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function z(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function O(L,w){const k=i.get(L);if(L.isVideoTexture&&le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&k.__version!==L.version){const q=L.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(k,L,w);return}}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+w)}function W(L,w){const k=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){ae(k,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+w)}function J(L,w){const k=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){ae(k,L,w);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+w)}function U(L,w){const k=i.get(L);if(L.version>0&&k.__version!==L.version){Z(k,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+w)}const Y={[No]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},re={[En]:n.NEAREST,[Ff]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},te={[kf]:n.NEVER,[Xf]:n.ALWAYS,[Hf]:n.LESS,[cd]:n.LEQUAL,[Vf]:n.EQUAL,[$f]:n.GEQUAL,[Gf]:n.GREATER,[Wf]:n.NOTEQUAL};function fe(L,w){if(w.type===qn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===Oa||w.magFilter===Er||w.magFilter===Li||w.minFilter===Pn||w.minFilter===Oa||w.minFilter===Er||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Y[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,re[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===En||w.minFilter!==Er&&w.minFilter!==Li||w.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(L,w){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",E));const q=w.source;let oe=f.get(q);oe===void 0&&(oe={},f.set(q,oe));const K=z(w);if(K!==L.__cacheKey){oe[K]===void 0&&(oe[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),oe[K].usedTimes++;const Re=oe[L.__cacheKey];Re!==void 0&&(oe[L.__cacheKey].usedTimes--,Re.usedTimes===0&&M(w)),L.__cacheKey=K,L.__webglTexture=oe[K].texture}return k}function V(L,w,k){return Math.floor(Math.floor(L/k)/w)}function G(L,w,k,q){const K=L.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,k,q,w.data);else{K.sort((ue,be)=>ue.start-be.start);let Re=0;for(let ue=1;ue<K.length;ue++){const be=K[Re],ze=K[ue],De=be.start+be.count,ye=V(ze.start,w.width,4),Xe=V(be.start,w.width,4);ze.start<=De+1&&ye===Xe&&V(ze.start+ze.count-1,w.width,4)===ye?be.count=Math.max(be.count,ze.start+ze.count-be.start):(++Re,K[Re]=ze)}K.length=Re+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ue=0,be=K.length;ue<be;ue++){const ze=K[ue],De=Math.floor(ze.start/4),ye=Math.ceil(ze.count/4),Xe=De%w.width,N=Math.floor(De/w.width),de=ye,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Xe,N,de,_e,k,q,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function ae(L,w,k){let q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=n.TEXTURE_3D);const oe=Oe(L,w),K=w.source;t.bindTexture(q,L.__webglTexture,n.TEXTURE0+k);const Re=i.get(K);if(K.version!==Re.__version||oe===!0){t.activeTexture(n.TEXTURE0+k);const ge=ct.getPrimaries(ct.workingColorSpace),Ce=w.colorSpace===oi?null:ct.getPrimaries(w.colorSpace),Pe=w.colorSpace===oi||ge===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ue=_(w.image,!1,s.maxTextureSize);ue=ke(w,ue);const be=r.convert(w.format,w.colorSpace),ze=r.convert(w.type);let De=x(w.internalFormat,be,ze,w.colorSpace,w.isVideoTexture);fe(q,w);let ye;const Xe=w.mipmaps,N=w.isVideoTexture!==!0,de=Re.__version===void 0||oe===!0,_e=K.dataReady,Ee=b(w,ue);if(w.isDepthTexture)De=g(w.format===cr,w.type),de&&(N?t.texStorage2D(n.TEXTURE_2D,1,De,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,De,ue.width,ue.height,0,be,ze,null));else if(w.isDataTexture)if(Xe.length>0){N&&de&&t.texStorage2D(n.TEXTURE_2D,Ee,De,Xe[0].width,Xe[0].height);for(let ee=0,j=Xe.length;ee<j;ee++)ye=Xe[ee],N?_e&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ye.width,ye.height,be,ze,ye.data):t.texImage2D(n.TEXTURE_2D,ee,De,ye.width,ye.height,0,be,ze,ye.data);w.generateMipmaps=!1}else N?(de&&t.texStorage2D(n.TEXTURE_2D,Ee,De,ue.width,ue.height),_e&&G(w,ue,be,ze)):t.texImage2D(n.TEXTURE_2D,0,De,ue.width,ue.height,0,be,ze,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,Xe[0].width,Xe[0].height,ue.depth);for(let ee=0,j=Xe.length;ee<j;ee++)if(ye=Xe[ee],w.format!==wn)if(be!==null)if(N){if(_e)if(w.layerUpdates.size>0){const we=iu(ye.width,ye.height,w.format,w.type);for(const Ve of w.layerUpdates){const dt=ye.data.subarray(Ve*we/ye.data.BYTES_PER_ELEMENT,(Ve+1)*we/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ve,ye.width,ye.height,1,be,dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ye.width,ye.height,ue.depth,be,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,De,ye.width,ye.height,ue.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ye.width,ye.height,ue.depth,be,ze,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,De,ye.width,ye.height,ue.depth,0,be,ze,ye.data)}else{N&&de&&t.texStorage2D(n.TEXTURE_2D,Ee,De,Xe[0].width,Xe[0].height);for(let ee=0,j=Xe.length;ee<j;ee++)ye=Xe[ee],w.format!==wn?be!==null?N?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,ye.width,ye.height,be,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,De,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?_e&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ye.width,ye.height,be,ze,ye.data):t.texImage2D(n.TEXTURE_2D,ee,De,ye.width,ye.height,0,be,ze,ye.data)}else if(w.isDataArrayTexture)if(N){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,ue.width,ue.height,ue.depth),_e)if(w.layerUpdates.size>0){const ee=iu(ue.width,ue.height,w.format,w.type);for(const j of w.layerUpdates){const we=ue.data.subarray(j*ee/ue.data.BYTES_PER_ELEMENT,(j+1)*ee/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ue.width,ue.height,1,be,ze,we)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,ze,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ue.width,ue.height,ue.depth,0,be,ze,ue.data);else if(w.isData3DTexture)N?(de&&t.texStorage3D(n.TEXTURE_3D,Ee,De,ue.width,ue.height,ue.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,ze,ue.data)):t.texImage3D(n.TEXTURE_3D,0,De,ue.width,ue.height,ue.depth,0,be,ze,ue.data);else if(w.isFramebufferTexture){if(de)if(N)t.texStorage2D(n.TEXTURE_2D,Ee,De,ue.width,ue.height);else{let ee=ue.width,j=ue.height;for(let we=0;we<Ee;we++)t.texImage2D(n.TEXTURE_2D,we,De,ee,j,0,be,ze,null),ee>>=1,j>>=1}}else if(Xe.length>0){if(N&&de){const ee=He(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Ee,De,ee.width,ee.height)}for(let ee=0,j=Xe.length;ee<j;ee++)ye=Xe[ee],N?_e&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,be,ze,ye):t.texImage2D(n.TEXTURE_2D,ee,De,be,ze,ye);w.generateMipmaps=!1}else if(N){if(de){const ee=He(ue);t.texStorage2D(n.TEXTURE_2D,Ee,De,ee.width,ee.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,ze,ue)}else t.texImage2D(n.TEXTURE_2D,0,De,be,ze,ue);m(w)&&h(q),Re.__version=K.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Z(L,w,k){if(w.image.length!==6)return;const q=Oe(L,w),oe=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+k);const K=i.get(oe);if(oe.version!==K.__version||q===!0){t.activeTexture(n.TEXTURE0+k);const Re=ct.getPrimaries(ct.workingColorSpace),ge=w.colorSpace===oi?null:ct.getPrimaries(w.colorSpace),Ce=w.colorSpace===oi||Re===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,ue=w.image[0]&&w.image[0].isDataTexture,be=[];for(let j=0;j<6;j++)!Pe&&!ue?be[j]=_(w.image[j],!0,s.maxCubemapSize):be[j]=ue?w.image[j].image:w.image[j],be[j]=ke(w,be[j]);const ze=be[0],De=r.convert(w.format,w.colorSpace),ye=r.convert(w.type),Xe=x(w.internalFormat,De,ye,w.colorSpace),N=w.isVideoTexture!==!0,de=K.__version===void 0||q===!0,_e=oe.dataReady;let Ee=b(w,ze);fe(n.TEXTURE_CUBE_MAP,w);let ee;if(Pe){N&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Xe,ze.width,ze.height);for(let j=0;j<6;j++){ee=be[j].mipmaps;for(let we=0;we<ee.length;we++){const Ve=ee[we];w.format!==wn?De!==null?N?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ve.width,Ve.height,De,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Xe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ve.width,Ve.height,De,ye,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Xe,Ve.width,Ve.height,0,De,ye,Ve.data)}}}else{if(ee=w.mipmaps,N&&de){ee.length>0&&Ee++;const j=He(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Xe,j.width,j.height)}for(let j=0;j<6;j++)if(ue){N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,be[j].width,be[j].height,De,ye,be[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,be[j].width,be[j].height,0,De,ye,be[j].data);for(let we=0;we<ee.length;we++){const dt=ee[we].image[j].image;N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,dt.width,dt.height,De,ye,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Xe,dt.width,dt.height,0,De,ye,dt.data)}}else{N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,De,ye,be[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,De,ye,be[j]);for(let we=0;we<ee.length;we++){const Ve=ee[we];N?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,De,ye,Ve.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Xe,De,ye,Ve.image[j])}}}m(w)&&h(n.TEXTURE_CUBE_MAP),K.__version=oe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ve(L,w,k,q,oe,K){const Re=r.convert(k.format,k.colorSpace),ge=r.convert(k.type),Ce=x(k.internalFormat,Re,ge,k.colorSpace),Pe=i.get(w),ue=i.get(k);if(ue.__renderTarget=w,!Pe.__hasExternalTextures){const be=Math.max(1,w.width>>K),ze=Math.max(1,w.height>>K);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,K,Ce,be,ze,w.depth,0,Re,ge,null):t.texImage2D(oe,K,Ce,be,ze,0,Re,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ne(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,oe,ue.__webglTexture,0,me(w)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,oe,ue.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(L,w,k){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const q=w.depthTexture,oe=q&&q.isDepthTexture?q.type:null,K=g(w.stencilBuffer,oe),Re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=me(w);ne(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,K,w.width,w.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,L)}else{const q=w.textures;for(let oe=0;oe<q.length;oe++){const K=q[oe],Re=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),Ce=x(K.internalFormat,Re,ge,K.colorSpace),Pe=me(w);k&&ne(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,w.width,w.height):ne(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const oe=q.__webglTexture,K=me(w);if(w.depthTexture.format===or)ne(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(w.depthTexture.format===cr)ne(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function nt(L){const w=i.get(L),k=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const q=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){const oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",oe)};q.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=q}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=L.texture.mipmaps;q&&q.length>0?Ie(w.__webglFramebuffer[0],L):Ie(w.__webglFramebuffer,L)}else if(k){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=n.createRenderbuffer(),pe(w.__webglDepthbuffer[q],L,!1);else{const oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,K)}}else{const q=L.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),pe(w.__webglDepthbuffer,L,!1);else{const oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(L,w,k){const q=i.get(L);w!==void 0&&ve(q.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&nt(L)}function D(L){const w=L.texture,k=i.get(L),q=i.get(w);L.addEventListener("dispose",C);const oe=L.textures,K=L.isWebGLCubeRenderTarget===!0,Re=oe.length>1;if(Re||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=w.version,a.memory.textures++),K){k.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ge]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)k.__webglFramebuffer[ge][Ce]=n.createFramebuffer()}else k.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)k.__webglFramebuffer[ge]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Re)for(let ge=0,Ce=oe.length;ge<Ce;ge++){const Pe=i.get(oe[ge]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ne(L)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){const Ce=oe[ge];k.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ge]);const Pe=r.convert(Ce.format,Ce.colorSpace),ue=r.convert(Ce.type),be=x(Ce.internalFormat,Pe,ue,Ce.colorSpace,L.isXRRenderTarget===!0),ze=me(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,be,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,k.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(k.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),fe(n.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)ve(k.__webglFramebuffer[ge][Ce],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ce);else ve(k.__webglFramebuffer[ge],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ge=0,Ce=oe.length;ge<Ce;ge++){const Pe=oe[ge],ue=i.get(Pe);let be=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ue.__webglTexture),fe(be,Pe),ve(k.__webglFramebuffer,L,Pe,n.COLOR_ATTACHMENT0+ge,be,0),m(Pe)&&h(be)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,q.__webglTexture),fe(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)ve(k.__webglFramebuffer[Ce],L,w,n.COLOR_ATTACHMENT0,ge,Ce);else ve(k.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,ge,0);m(w)&&h(ge),t.unbindTexture()}L.depthBuffer&&nt(L)}function ie(L){const w=L.textures;for(let k=0,q=w.length;k<q;k++){const oe=w[k];if(m(oe)){const K=y(L),Re=i.get(oe).__webglTexture;t.bindTexture(K,Re),h(K),t.unbindTexture()}}}const Q=[],ce=[];function se(L){if(L.samples>0){if(ne(L)===!1){const w=L.textures,k=L.width,q=L.height;let oe=n.COLOR_BUFFER_BIT;const K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(L),ge=w.length>1;if(ge)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ce=L.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const ue=i.get(w[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,oe,n.NEAREST),l===!0&&(Q.length=0,ce.length=0,Q.push(n.COLOR_ATTACHMENT0+Pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q.push(K),ce.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ce)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const ue=i.get(w[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function me(L){return Math.min(s.maxSamples,L.samples)}function ne(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function le(L){const w=a.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function ke(L,w){const k=L.colorSpace,q=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==Ss&&k!==oi&&(ct.getTransfer(k)===pt?(q!==wn||oe!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=U,this.rebindTextures=Ne,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ne}function nx(n,e){function t(i,s=oi){let r;const a=ct.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qu)return n.BYTE;if(i===ed)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===vr)return n.HALF_FLOAT;if(i===nd)return n.ALPHA;if(i===id)return n.RGB;if(i===wn)return n.RGBA;if(i===or)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===sd)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===rd)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zo||i===Oo||i===Bo||i===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Vo||i===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ho||i===Vo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Go)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wo||i===$o||i===Xo||i===qo||i===Yo||i===jo||i===Zo||i===Jo||i===Ko||i===Qo||i===ec||i===tc||i===nc||i===ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ko)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ec)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ic)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===sc||i===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===sa)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ad||i===ac||i===oc||i===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class zd extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`;class rx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new zd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new fi({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ax extends Ls{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,v=null;const _=new rx,m={},h=t.getContextAttributes();let y=null,x=null;const g=[],b=[],E=new xe;let C=null;const A=new ln;A.viewport=new mt;const M=new ln;M.viewport=new mt;const S=[A,M],T=new Sm;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ae=g[G];return ae===void 0&&(ae=new ro,g[G]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(G){let ae=g[G];return ae===void 0&&(ae=new ro,g[G]=ae),ae.getGripSpace()},this.getHand=function(G){let ae=g[G];return ae===void 0&&(ae=new ro,g[G]=ae),ae.getHandSpace()};function z(G){const ae=b.indexOf(G.inputSource);if(ae===-1)return;const Z=g[ae];Z!==void 0&&(Z.update(G.inputSource,G.frame,c||a),Z.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let G=0;G<g.length;G++){const ae=b[G];ae!==null&&(b[G]=null,g[G].disconnect(ae))}I=null,F=null,_.reset();for(const G in m)delete m[G];e.setRenderTarget(y),p=null,f=null,d=null,s=null,x=null,V.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),h.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,t)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ve=null,pe=null;h.depth&&(pe=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=h.stencil?cr:or,ve=h.stencil?ar:Fi);const Ie={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};f=d.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new zi(f.textureWidth,f.textureHeight,{format:wn,type:Dn,depthTexture:new _d(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Z={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new zi(p.framebufferWidth,p.framebufferHeight,{format:wn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(G){for(let ae=0;ae<G.removed.length;ae++){const Z=G.removed[ae],ve=b.indexOf(Z);ve>=0&&(b[ve]=null,g[ve].disconnect(Z))}for(let ae=0;ae<G.added.length;ae++){const Z=G.added[ae];let ve=b.indexOf(Z);if(ve===-1){for(let Ie=0;Ie<g.length;Ie++)if(Ie>=b.length){b.push(Z),ve=Ie;break}else if(b[Ie]===null){b[Ie]=Z,ve=Ie;break}if(ve===-1)break}const pe=g[ve];pe&&pe.connect(Z)}}const J=new P,U=new P;function Y(G,ae,Z){J.setFromMatrixPosition(ae.matrixWorld),U.setFromMatrixPosition(Z.matrixWorld);const ve=J.distanceTo(U),pe=ae.projectionMatrix.elements,Ie=Z.projectionMatrix.elements,nt=pe[14]/(pe[10]-1),Ne=pe[14]/(pe[10]+1),D=(pe[9]+1)/pe[5],ie=(pe[9]-1)/pe[5],Q=(pe[8]-1)/pe[0],ce=(Ie[8]+1)/Ie[0],se=nt*Q,me=nt*ce,ne=ve/(-Q+ce),le=ne*-Q;if(ae.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(le),G.translateZ(ne),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),pe[10]===-1)G.projectionMatrix.copy(ae.projectionMatrix),G.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const ke=nt+ne,He=Ne+ne,L=se-le,w=me+(ve-le),k=D*Ne/He*ke,q=ie*Ne/He*ke;G.projectionMatrix.makePerspective(L,w,k,q,ke,He),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function re(G,ae){ae===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ae.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ae=G.near,Z=G.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(Z=_.depthFar)),T.near=M.near=A.near=ae,T.far=M.far=A.far=Z,(I!==T.near||F!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,F=T.far),T.layers.mask=G.layers.mask|6,A.layers.mask=T.layers.mask&3,M.layers.mask=T.layers.mask&5;const ve=G.parent,pe=T.cameras;re(T,ve);for(let Ie=0;Ie<pe.length;Ie++)re(pe[Ie],ve);pe.length===2?Y(T,A,M):T.projectionMatrix.copy(A.projectionMatrix),te(G,T,ve)};function te(G,ae,Z){Z===null?G.matrix.copy(ae.matrixWorld):(G.matrix.copy(Z.matrixWorld),G.matrix.invert(),G.matrix.multiply(ae.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ae.projectionMatrix),G.projectionMatrixInverse.copy(ae.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=lr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)},this.getCameraTexture=function(G){return m[G]};let fe=null;function Oe(G,ae){if(u=ae.getViewerPose(c||a),v=ae,u!==null){const Z=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ve=!1;Z.length!==T.cameras.length&&(T.cameras.length=0,ve=!0);for(let Ne=0;Ne<Z.length;Ne++){const D=Z[Ne];let ie=null;if(p!==null)ie=p.getViewport(D);else{const ce=d.getViewSubImage(f,D);ie=ce.viewport,Ne===0&&(e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x))}let Q=S[Ne];Q===void 0&&(Q=new ln,Q.layers.enable(Ne),Q.viewport=new mt,S[Ne]=Q),Q.matrix.fromArray(D.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(D.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ie.x,ie.y,ie.width,ie.height),Ne===0&&(T.matrix.copy(Q.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ve===!0&&T.cameras.push(Q)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Ne=d.getDepthInformation(Z[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(Ne,s.renderState)}if(pe&&pe.includes("camera-access")&&(e.state.unbindTexture(),d))for(let Ne=0;Ne<Z.length;Ne++){const D=Z[Ne].camera;if(D){let ie=m[D];ie||(ie=new zd,m[D]=ie);const Q=d.getCameraImage(D);ie.sourceTexture=Q}}}for(let Z=0;Z<g.length;Z++){const ve=b[Z],pe=g[Z];ve!==null&&pe!==void 0&&pe.update(ve,ae,c||a)}fe&&fe(G,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}const V=new Id;V.setAnimationLoop(Oe),this.setAnimationLoop=function(G){fe=G},this.dispose=function(){}}}const bi=new St,ox=new gt;function cx(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,pd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,x,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,g)):h.isMeshMatcapMaterial?(r(m,h),v(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,y,x):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===en&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===en&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=e.get(h),x=y.envMap,g=y.envMapRotation;x&&(m.envMap.value=x,bi.copy(g),bi.x*=-1,bi.y*=-1,bi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(bi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,y,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=x*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===en&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const y=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lx(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const g=x.program;i.uniformBlockBinding(y,g)}function c(y,x){let g=s[y.id];g===void 0&&(v(y),g=u(y),s[y.id]=g,y.addEventListener("dispose",m));const b=x.program;i.updateUBOMapping(y,b);const E=e.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){const x=d();y.__bindingPointIndex=x;const g=n.createBuffer(),b=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,g),g}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],g=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,C=g.length;E<C;E++){const A=Array.isArray(g[E])?g[E]:[g[E]];for(let M=0,S=A.length;M<S;M++){const T=A[M];if(p(T,E,M,b)===!0){const I=T.__offset,F=Array.isArray(T.value)?T.value:[T.value];let z=0;for(let O=0;O<F.length;O++){const W=F[O],J=_(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,I+z,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,g,b){const E=y.value,C=x+"_"+g;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{const A=b[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function v(y){const x=y.uniforms;let g=0;const b=16;for(let C=0,A=x.length;C<A;C++){const M=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,T=M.length;S<T;S++){const I=M[S],F=Array.isArray(I.value)?I.value:[I.value];for(let z=0,O=F.length;z<O;z++){const W=F[z],J=_(W),U=g%b,Y=U%J.boundary,re=U+Y;g+=Y,re!==0&&b-re<J.storage&&(g+=b-re),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=g,g+=J.storage}}}const E=g%b;return E>0&&(g+=b-E),y.__size=g,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const g=a.indexOf(x.__bindingPointIndex);a.splice(g,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function h(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class ux{constructor(e={}){const{canvas:t=lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const g=this;let b=!1;this._outputColorSpace=cn;let E=0,C=0,A=null,M=-1,S=null;const T=new mt,I=new mt;let F=null;const z=new Ze(0);let O=0,W=t.width,J=t.height,U=1,Y=null,re=null;const te=new mt(0,0,W,J),fe=new mt(0,0,W,J);let Oe=!1;const V=new kc;let G=!1,ae=!1;const Z=new gt,ve=new P,pe=new mt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function Ne(){return A===null?U:1}let D=i;function ie(R,B){return t.getContext(R,B)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cc}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ee,!1),D===null){const B="webgl2";if(D=ie(B,R),D===null)throw ie(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Q,ce,se,me,ne,le,ke,He,L,w,k,q,oe,K,Re,ge,Ce,Pe,ue,be,ze,De,ye,Xe;function N(){Q=new yv(D),Q.init(),De=new nx(D,Q),ce=new fv(D,Q,e,De),se=new ex(D,Q),ce.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),me=new Sv(D),ne=new H_,le=new tx(D,Q,se,ne,ce,De,me),ke=new mv(g),He=new xv(g),L=new Cm(D),ye=new dv(D,L),w=new Mv(D,L,me,ye),k=new Ev(D,w,L,me),ue=new wv(D,ce,le),ge=new pv(ne),q=new k_(g,ke,He,Q,ce,ye,ge),oe=new cx(g,ne),K=new G_,Re=new j_(Q),Pe=new uv(g,ke,He,se,k,p,l),Ce=new K_(g,k,ce),Xe=new lx(D,me,ce,se),be=new hv(D,Q,me),ze=new bv(D,Q,me),me.programs=q.programs,g.capabilities=ce,g.extensions=Q,g.properties=ne,g.renderLists=K,g.shadowMap=Ce,g.state=se,g.info=me}N();const de=new ax(g,D);this.xr=de,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=Q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(W,J,!1))},this.getSize=function(R){return R.set(W,J)},this.setSize=function(R,B,$=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,J=B,t.width=Math.floor(R*U),t.height=Math.floor(B*U),$===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(W*U,J*U).floor()},this.setDrawingBufferSize=function(R,B,$){W=R,J=B,U=$,t.width=Math.floor(R*$),t.height=Math.floor(B*$),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(te)},this.setViewport=function(R,B,$,X){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,B,$,X),se.viewport(T.copy(te).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(fe)},this.setScissor=function(R,B,$,X){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,B,$,X),se.scissor(I.copy(fe).multiplyScalar(U).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){se.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,$=!0){let X=0;if(R){let H=!1;if(A!==null){const he=A.texture.format;H=he===Nc||he===Uc||he===Dc}if(H){const he=A.texture.type,Se=he===Dn||he===Fi||he===rr||he===ar||he===Lc||he===Ic,Le=Pe.getClearColor(),Te=Pe.getClearAlpha(),Be=Le.r,Ge=Le.g,Ue=Le.b;Se?(v[0]=Be,v[1]=Ge,v[2]=Ue,v[3]=Te,D.clearBufferuiv(D.COLOR,0,v)):(_[0]=Be,_[1]=Ge,_[2]=Ue,_[3]=Te,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),$&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Pe.dispose(),K.dispose(),Re.dispose(),ne.dispose(),ke.dispose(),He.dispose(),k.dispose(),ye.dispose(),Xe.dispose(),q.dispose(),de.dispose(),de.removeEventListener("sessionstart",An),de.removeEventListener("sessionend",dl),mi.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=me.autoReset,B=Ce.enabled,$=Ce.autoUpdate,X=Ce.needsUpdate,H=Ce.type;N(),me.autoReset=R,Ce.enabled=B,Ce.autoUpdate=$,Ce.needsUpdate=X,Ce.type=H}function ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function j(R){const B=R.target;B.removeEventListener("dispose",j),we(B)}function we(R){Ve(R),ne.remove(R)}function Ve(R){const B=ne.get(R).programs;B!==void 0&&(B.forEach(function($){q.releaseProgram($)}),R.isShaderMaterial&&q.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,$,X,H,he){B===null&&(B=Ie);const Se=H.isMesh&&H.matrixWorld.determinant()<0,Le=Zh(R,B,$,X,H);se.setMaterial(X,Se);let Te=$.index,Be=1;if(X.wireframe===!0){if(Te=w.getWireframeAttribute($),Te===void 0)return;Be=2}const Ge=$.drawRange,Ue=$.attributes.position;let Je=Ge.start*Be,ht=(Ge.start+Ge.count)*Be;he!==null&&(Je=Math.max(Je,he.start*Be),ht=Math.min(ht,(he.start+he.count)*Be)),Te!==null?(Je=Math.max(Je,0),ht=Math.min(ht,Te.count)):Ue!=null&&(Je=Math.max(Je,0),ht=Math.min(ht,Ue.count));const Rt=ht-Je;if(Rt<0||Rt===1/0)return;ye.setup(H,X,Le,$,Te);let _t,vt=be;if(Te!==null&&(_t=L.get(Te),vt=ze,vt.setIndex(_t)),H.isMesh)X.wireframe===!0?(se.setLineWidth(X.wireframeLinewidth*Ne()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(H.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),se.setLineWidth(Fe*Ne()),H.isLineSegments?vt.setMode(D.LINES):H.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else H.isPoints?vt.setMode(D.POINTS):H.isSprite&&vt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Fe=H._multiDrawStarts,wt=H._multiDrawCounts,rt=H._multiDrawCount,sn=Te?L.get(Te).bytesPerElement:1,Gi=ne.get(X).currentProgram.getUniforms();for(let rn=0;rn<rt;rn++)Gi.setValue(D,"_gl_DrawID",rn),vt.render(Fe[rn]/sn,wt[rn])}else if(H.isInstancedMesh)vt.renderInstances(Je,Rt,H.count);else if($.isInstancedBufferGeometry){const Fe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wt=Math.min($.instanceCount,Fe);vt.renderInstances(Je,Rt,wt)}else vt.render(Je,Rt)};function dt(R,B,$){R.transparent===!0&&R.side===bn&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,br(R,B,$),R.side=hi,R.needsUpdate=!0,br(R,B,$),R.side=bn):br(R,B,$)}this.compile=function(R,B,$=null){$===null&&($=R),h=Re.get($),h.init(B),x.push(h),$.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),R!==$&&R.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),h.setupLights();const X=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const he=H.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){const Le=he[Se];dt(Le,$,H),X.add(Le)}else dt(he,$,H),X.add(he)}),h=x.pop(),X},this.compileAsync=function(R,B,$=null){const X=this.compile(R,B,$);return new Promise(H=>{function he(){if(X.forEach(function(Se){ne.get(Se).currentProgram.isReady()&&X.delete(Se)}),X.size===0){H(R);return}setTimeout(he,10)}Q.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let lt=null;function Fn(R){lt&&lt(R)}function An(){mi.stop()}function dl(){mi.start()}const mi=new Id;mi.setAnimationLoop(Fn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){lt=R,de.setAnimationLoop(R),R===null?mi.stop():mi.start()},de.addEventListener("sessionstart",An),de.addEventListener("sessionend",dl),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,B,A),h=Re.get(R,x.length),h.init(B),x.push(h),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V.setFromProjectionMatrix(Z,Ln,B.reversedDepth),ae=this.localClippingEnabled,G=ge.init(this.clippingPlanes,ae),m=K.get(R,y.length),m.init(),y.push(m),de.enabled===!0&&de.isPresenting===!0){const he=g.xr.getDepthSensingMesh();he!==null&&Ua(he,B,-1/0,g.sortObjects)}Ua(R,B,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(Y,re),nt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,nt&&Pe.addToRenderList(m,R),this.info.render.frame++,G===!0&&ge.beginShadows();const $=h.state.shadowsArray;Ce.render($,R,B),G===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,H=m.transmissive;if(h.setupLights(),B.isArrayCamera){const he=B.cameras;if(H.length>0)for(let Se=0,Le=he.length;Se<Le;Se++){const Te=he[Se];fl(X,H,R,Te)}nt&&Pe.render(R);for(let Se=0,Le=he.length;Se<Le;Se++){const Te=he[Se];hl(m,R,Te,Te.viewport)}}else H.length>0&&fl(X,H,R,B),nt&&Pe.render(R),hl(m,R,B);A!==null&&C===0&&(le.updateMultisampleRenderTarget(A),le.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(g,R,B),ye.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(h=x[x.length-1],G===!0&&ge.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ua(R,B,$,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){X&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);const Se=k.update(R),Le=R.material;Le.visible&&m.push(R,Se,Le,$,pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const Se=k.update(R),Le=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),pe.copy(Se.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(Le)){const Te=Se.groups;for(let Be=0,Ge=Te.length;Be<Ge;Be++){const Ue=Te[Be],Je=Le[Ue.materialIndex];Je&&Je.visible&&m.push(R,Se,Je,$,pe.z,Ue)}}else Le.visible&&m.push(R,Se,Le,$,pe.z,null)}}const he=R.children;for(let Se=0,Le=he.length;Se<Le;Se++)Ua(he[Se],B,$,X)}function hl(R,B,$,X){const H=R.opaque,he=R.transmissive,Se=R.transparent;h.setupLightsView($),G===!0&&ge.setGlobalState(g.clippingPlanes,$),X&&se.viewport(T.copy(X)),H.length>0&&Mr(H,B,$),he.length>0&&Mr(he,B,$),Se.length>0&&Mr(Se,B,$),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function fl(R,B,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[X.id]===void 0&&(h.state.transmissionRenderTarget[X.id]=new zi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?vr:Dn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const he=h.state.transmissionRenderTarget[X.id],Se=X.viewport||T;he.setSize(Se.z*g.transmissionResolutionScale,Se.w*g.transmissionResolutionScale);const Le=g.getRenderTarget(),Te=g.getActiveCubeFace(),Be=g.getActiveMipmapLevel();g.setRenderTarget(he),g.getClearColor(z),O=g.getClearAlpha(),O<1&&g.setClearColor(16777215,.5),g.clear(),nt&&Pe.render($);const Ge=g.toneMapping;g.toneMapping=ui;const Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),h.setupLightsView(X),G===!0&&ge.setGlobalState(g.clippingPlanes,X),Mr(R,$,X),le.updateMultisampleRenderTarget(he),le.updateRenderTargetMipmap(he),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ht=0,Rt=B.length;ht<Rt;ht++){const _t=B[ht],vt=_t.object,Fe=_t.geometry,wt=_t.material,rt=_t.group;if(wt.side===bn&&vt.layers.test(X.layers)){const sn=wt.side;wt.side=en,wt.needsUpdate=!0,pl(vt,$,X,Fe,wt,rt),wt.side=sn,wt.needsUpdate=!0,Je=!0}}Je===!0&&(le.updateMultisampleRenderTarget(he),le.updateRenderTargetMipmap(he))}g.setRenderTarget(Le,Te,Be),g.setClearColor(z,O),Ue!==void 0&&(X.viewport=Ue),g.toneMapping=Ge}function Mr(R,B,$){const X=B.isScene===!0?B.overrideMaterial:null;for(let H=0,he=R.length;H<he;H++){const Se=R[H],Le=Se.object,Te=Se.geometry,Be=Se.group;let Ge=Se.material;Ge.allowOverride===!0&&X!==null&&(Ge=X),Le.layers.test($.layers)&&pl(Le,B,$,Te,Ge,Be)}}function pl(R,B,$,X,H,he){R.onBeforeRender(g,B,$,X,H,he),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(g,B,$,X,R,he),H.transparent===!0&&H.side===bn&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,g.renderBufferDirect($,B,X,H,R,he),H.side=hi,H.needsUpdate=!0,g.renderBufferDirect($,B,X,H,R,he),H.side=bn):g.renderBufferDirect($,B,X,H,R,he),R.onAfterRender(g,B,$,X,H,he)}function br(R,B,$){B.isScene!==!0&&(B=Ie);const X=ne.get(R),H=h.state.lights,he=h.state.shadowsArray,Se=H.state.version,Le=q.getParameters(R,H.state,he,B,$),Te=q.getProgramCacheKey(Le);let Be=X.programs;X.environment=R.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(R.isMeshStandardMaterial?He:ke).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",j),Be=new Map,X.programs=Be);let Ge=Be.get(Te);if(Ge!==void 0){if(X.currentProgram===Ge&&X.lightsStateVersion===Se)return gl(R,Le),Ge}else Le.uniforms=q.getUniforms(R),R.onBeforeCompile(Le,g),Ge=q.acquireProgram(Le,Te),Be.set(Te,Ge),X.uniforms=Le.uniforms;const Ue=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=ge.uniform),gl(R,Le),X.needsLights=Kh(R),X.lightsStateVersion=Se,X.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.lightProbe.value=H.state.probe,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.directionalShadowMap.value=H.state.directionalShadowMap,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotShadowMap.value=H.state.spotShadowMap,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMap.value=H.state.pointShadowMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Ge,X.uniformsList=null,Ge}function ml(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=ra.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function gl(R,B){const $=ne.get(R);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Zh(R,B,$,X,H){B.isScene!==!0&&(B=Ie),le.resetTextureUnits();const he=B.fog,Se=X.isMeshStandardMaterial?B.environment:null,Le=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ss,Te=(X.isMeshStandardMaterial?He:ke).get(X.envMap||Se),Be=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ge=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!$.morphAttributes.position,Je=!!$.morphAttributes.normal,ht=!!$.morphAttributes.color;let Rt=ui;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Rt=g.toneMapping);const _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vt=_t!==void 0?_t.length:0,Fe=ne.get(X),wt=h.state.lights;if(G===!0&&(ae===!0||R!==S)){const jt=R===S&&X.id===M;ge.setState(X,R,jt)}let rt=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==wt.state.version||Fe.outputColorSpace!==Le||H.isBatchedMesh&&Fe.batching===!1||!H.isBatchedMesh&&Fe.batching===!0||H.isBatchedMesh&&Fe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Fe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Fe.instancing===!1||!H.isInstancedMesh&&Fe.instancing===!0||H.isSkinnedMesh&&Fe.skinning===!1||!H.isSkinnedMesh&&Fe.skinning===!0||H.isInstancedMesh&&Fe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Fe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Fe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Fe.instancingMorph===!1&&H.morphTexture!==null||Fe.envMap!==Te||X.fog===!0&&Fe.fog!==he||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ge.numPlanes||Fe.numIntersection!==ge.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==Ge||Fe.morphTargets!==Ue||Fe.morphNormals!==Je||Fe.morphColors!==ht||Fe.toneMapping!==Rt||Fe.morphTargetsCount!==vt)&&(rt=!0):(rt=!0,Fe.__version=X.version);let sn=Fe.currentProgram;rt===!0&&(sn=br(X,B,H));let Gi=!1,rn=!1,Fs=!1;const Et=sn.getUniforms(),dn=Fe.uniforms;if(se.useProgram(sn.program)&&(Gi=!0,rn=!0,Fs=!0),X.id!==M&&(M=X.id,rn=!0),Gi||S!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(D,"projectionMatrix",R.projectionMatrix),Et.setValue(D,"viewMatrix",R.matrixWorldInverse);const Qt=Et.map.cameraPosition;Qt!==void 0&&Qt.setValue(D,ve.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,rn=!0,Fs=!0)}if(H.isSkinnedMesh){Et.setOptional(D,H,"bindMatrix"),Et.setOptional(D,H,"bindMatrixInverse");const jt=H.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Et.setValue(D,"boneTexture",jt.boneTexture,le))}H.isBatchedMesh&&(Et.setOptional(D,H,"batchingTexture"),Et.setValue(D,"batchingTexture",H._matricesTexture,le),Et.setOptional(D,H,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",H._indirectTexture,le),Et.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",H._colorsTexture,le));const hn=$.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ue.update(H,$,sn),(rn||Fe.receiveShadow!==H.receiveShadow)&&(Fe.receiveShadow=H.receiveShadow,Et.setValue(D,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(dn.envMap.value=Te,dn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(dn.envMapIntensity.value=B.environmentIntensity),rn&&(Et.setValue(D,"toneMappingExposure",g.toneMappingExposure),Fe.needsLights&&Jh(dn,Fs),he&&X.fog===!0&&oe.refreshFogUniforms(dn,he),oe.refreshMaterialUniforms(dn,X,U,J,h.state.transmissionRenderTarget[R.id]),ra.upload(D,ml(Fe),dn,le)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ra.upload(D,ml(Fe),dn,le),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(D,"center",H.center),Et.setValue(D,"modelViewMatrix",H.modelViewMatrix),Et.setValue(D,"normalMatrix",H.normalMatrix),Et.setValue(D,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const jt=X.uniformsGroups;for(let Qt=0,Na=jt.length;Qt<Na;Qt++){const gi=jt[Qt];Xe.update(gi,sn),Xe.bind(gi,sn)}}return sn}function Jh(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Kh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,B,$){const X=ne.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ne.get(R.texture).__webglTexture=B,ne.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){const $=ne.get(R);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};const Qh=D.createFramebuffer();this.setRenderTarget=function(R,B=0,$=0){A=R,E=B,C=$;let X=!0,H=null,he=!1,Se=!1;if(R){const Te=ne.get(R);if(Te.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Te.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Te.__hasExternalTextures)le.rebindTextures(R,ne.get(R.texture).__webglTexture,ne.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ue=R.depthTexture;if(Te.__boundDepthTexture!==Ue){if(Ue!==null&&ne.has(Ue)&&(R.width!==Ue.image.width||R.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Se=!0);const Ge=ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?H=Ge[B][$]:H=Ge[B],he=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?H=ne.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?H=Ge[$]:H=Ge,T.copy(R.viewport),I.copy(R.scissor),F=R.scissorTest}else T.copy(te).multiplyScalar(U).floor(),I.copy(fe).multiplyScalar(U).floor(),F=Oe;if($!==0&&(H=Qh),se.bindFramebuffer(D.FRAMEBUFFER,H)&&X&&se.drawBuffers(R,H),se.viewport(T),se.scissor(I),se.setScissorTest(F),he){const Te=ne.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Te.__webglTexture,$)}else if(Se){const Te=B;for(let Be=0;Be<R.textures.length;Be++){const Ge=ne.get(R.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,$,Te)}}else if(R!==null&&$!==0){const Te=ne.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,$)}M=-1},this.readRenderTargetPixels=function(R,B,$,X,H,he,Se,Le=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){se.bindFramebuffer(D.FRAMEBUFFER,Te);try{const Be=R.textures[Le],Ge=Be.format,Ue=Be.type;if(!ce.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&$>=0&&$<=R.height-H&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le),D.readPixels(B,$,X,H,De.convert(Ge),De.convert(Ue),he))}finally{const Be=A!==null?ne.get(A).__webglFramebuffer:null;se.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,B,$,X,H,he,Se,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te)if(B>=0&&B<=R.width-X&&$>=0&&$<=R.height-H){se.bindFramebuffer(D.FRAMEBUFFER,Te);const Be=R.textures[Le],Ge=Be.format,Ue=Be.type;if(!ce.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Je),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le),D.readPixels(B,$,X,H,De.convert(Ge),De.convert(Ue),0);const ht=A!==null?ne.get(A).__webglFramebuffer:null;se.bindFramebuffer(D.FRAMEBUFFER,ht);const Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await up(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(Je),D.deleteSync(Rt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,$=0){const X=Math.pow(2,-$),H=Math.floor(R.image.width*X),he=Math.floor(R.image.height*X),Se=B!==null?B.x:0,Le=B!==null?B.y:0;le.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Se,Le,H,he),se.unbindTexture()};const ef=D.createFramebuffer(),tf=D.createFramebuffer();this.copyTextureToTexture=function(R,B,$=null,X=null,H=0,he=null){he===null&&(H!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=H,H=0):he=0);let Se,Le,Te,Be,Ge,Ue,Je,ht,Rt;const _t=R.isCompressedTexture?R.mipmaps[he]:R.image;if($!==null)Se=$.max.x-$.min.x,Le=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,Ge=$.min.y,Ue=$.isBox3?$.min.z:0;else{const hn=Math.pow(2,-H);Se=Math.floor(_t.width*hn),Le=Math.floor(_t.height*hn),R.isDataArrayTexture?Te=_t.depth:R.isData3DTexture?Te=Math.floor(_t.depth*hn):Te=1,Be=0,Ge=0,Ue=0}X!==null?(Je=X.x,ht=X.y,Rt=X.z):(Je=0,ht=0,Rt=0);const vt=De.convert(B.format),Fe=De.convert(B.type);let wt;B.isData3DTexture?(le.setTexture3D(B,0),wt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(le.setTexture2DArray(B,0),wt=D.TEXTURE_2D_ARRAY):(le.setTexture2D(B,0),wt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),sn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Gi=D.getParameter(D.UNPACK_SKIP_PIXELS),rn=D.getParameter(D.UNPACK_SKIP_ROWS),Fs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ue);const Et=R.isDataArrayTexture||R.isData3DTexture,dn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){const hn=ne.get(R),jt=ne.get(B),Qt=ne.get(hn.__renderTarget),Na=ne.get(jt.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,Qt.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let gi=0;gi<Te;gi++)Et&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ne.get(R).__webglTexture,H,Ue+gi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ne.get(B).__webglTexture,he,Rt+gi)),D.blitFramebuffer(Be,Ge,Se,Le,Je,ht,Se,Le,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||ne.has(R)){const hn=ne.get(R),jt=ne.get(B);se.bindFramebuffer(D.READ_FRAMEBUFFER,ef),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,tf);for(let Qt=0;Qt<Te;Qt++)Et?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,H,Ue+Qt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,H),dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,he,Rt+Qt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,he),H!==0?D.blitFramebuffer(Be,Ge,Se,Le,Je,ht,Se,Le,D.COLOR_BUFFER_BIT,D.NEAREST):dn?D.copyTexSubImage3D(wt,he,Je,ht,Rt+Qt,Be,Ge,Se,Le):D.copyTexSubImage2D(wt,he,Je,ht,Be,Ge,Se,Le);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else dn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(wt,he,Je,ht,Rt,Se,Le,Te,vt,Fe,_t.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,he,Je,ht,Rt,Se,Le,Te,vt,_t.data):D.texSubImage3D(wt,he,Je,ht,Rt,Se,Le,Te,vt,Fe,_t):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,Je,ht,Se,Le,vt,Fe,_t.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,Je,ht,_t.width,_t.height,vt,_t.data):D.texSubImage2D(D.TEXTURE_2D,he,Je,ht,Se,Le,vt,Fe,_t);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,sn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gi),D.pixelStorei(D.UNPACK_SKIP_ROWS,rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fs),he===0&&B.generateMipmaps&&D.generateMipmap(wt),se.unbindTexture()},this.copyTextureToTexture3D=function(R,B,$=null,X=null,H=0){return vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,$,X,H)},this.initRenderTarget=function(R){ne.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const ai=(n,e,t,i,s,r)=>({name:n,action:e,next:t,opportunities:1,directDamagePercent:i,movement:s,color:r}),dx={shieldCharger:{initial:"guard",guardBreak:{pressure:18,hits:3},phases:{guard:ai("방어","guard","windup",60,1.5,7714798),windup:ai("돌진 준비","charge","recovery",140,5,16753487),recovery:ai("회복","recover","guard",130,0,8119486)}},frenzied:{initial:"windup",phases:{windup:ai("광란 준비","frenzy","recovery",150,3.5,16744543),recovery:ai("회복","recover","windup",125,0,8119486)}},disruptor:{initial:"prepare",phases:{prepare:ai("교란 준비","prepareDisruption","disruption",100,1.7,13870591),disruption:ai("교란 직전","disrupt","recovery",120,0,16753487),recovery:ai("회복","recover","prepare",120,0,8119486)}}},Od={p220:{id:"p220",name:"P220",role:"기본 탄약으로도 안정적인 범용 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:6,firepowerAdjustment:0,ratings:{magazine:"●●○",firepower:"●●●",difficulty:"●"}},m1911:{id:"m1911",name:"M1911 9mm",role:"4발 탄창과 같은 계열의 연속 사격",trait:"familyChain",traitLabel:"같은 계열 연속 탄 · 주효과 +1",traitDetail:"직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:-1,ratings:{magazine:"●●●",firepower:"●●",difficulty:"●●"}},desertEagle:{id:"desertEagle",name:"데저트 이글",role:"고화력 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:1,ratings:{magazine:"●●○",firepower:"●●●●",difficulty:"●●●"}},m500:{id:"m500",name:"S&W M500",role:"4발 고정 · 강한 한 발과 실린더 도박",trait:"cylinder",traitLabel:"실린더 회전 · 첫 탄 주효과 +50%",traitDetail:"장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.",baseMagazineCapacity:4,maximumMagazineCapacity:4,firepowerAdjustment:2,ratings:{magazine:"●●",firepower:"●●●●●",difficulty:"●●●●"}}},Ru=Object.keys(Od),Cu=["common","advanced","rare","epic"],Zc={common:"일반",advanced:"고급",rare:"희귀",epic:"영웅"},hx={common:65,advanced:35,rare:5,epic:0},Qn=["barrel","muzzle","magazine","optic","rail","grip"],Ts={barrel:"총열",muzzle:"총구",magazine:"탄창",optic:"조준 장치",rail:"전술 레일",grip:"손잡이"};function Ct(n,e,t,i,s,r,...a){return{id:n,englishName:e,name:t,slot:i,rarity:s,summary:r,modifiers:a,compatibleWeapons:i==="magazine"?Ru.filter(o=>o!=="m500"):Ru}}const ut={extendedBarrel:Ct("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","첫 직접 타격의 기본 피해 +2",{kind:"baseDamage",condition:"first",value:2}),matchBarrel:Ct("matchBarrel","Match Barrel","정밀 총열","barrel","advanced","모든 직접 타격의 기본 피해 +1",{kind:"baseDamage",condition:"every",value:1}),heavyBarrel:Ct("heavyBarrel","Heavy Barrel","중량 총열","barrel","advanced","기본 피해가 가장 높은 직접 타격의 기본 피해 +25% (소수점 올림)",{kind:"highestBaseDamagePercent",value:25}),compensator:Ct("compensator","Compensator","보정기","muzzle","common","턴 종료 시 열 손실 7 감소",{kind:"cooling",value:-7}),muzzleBrake:Ct("muzzleBrake","Muzzle Brake","제동기","muzzle","advanced","매 턴 두 번째와 네 번째 발사 시 열 +5",{kind:"heatOnShot",positions:[2,4],value:5}),linearCompensator:Ct("linearCompensator","Linear Compensator","선형 보정기","muzzle","advanced","전투 첫 발사 직전 열 +18",{kind:"openingHeat",value:18}),extendedMagazine:Ct("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","탄창 용량 +1 · 모든 탄약의 첫 직접 타격 기본 피해 -1",{kind:"capacity",value:1},{kind:"baseDamage",condition:"first",value:-1}),extraPowerSpringMagazine:Ct("extraPowerSpringMagazine","Extra-Power Spring Magazine","강화 스프링 탄창","magazine","advanced","두 발 이상 장전하고 양 끝 탄종이 같으면 마지막 탄의 첫 타격 +11",{kind:"baseDamage",condition:"matchingEnds",value:11}),lightweightMagazine:Ct("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","탄창 용량 -1 · 양 끝 탄의 첫 타격 +10 · 전투 시작 열 +10",{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:10},{kind:"openingHeat",value:10}),enhancedExtendedMagazine:Ct("enhancedExtendedMagazine","Enhanced Extended Magazine","개량형 확장 탄창","magazine","rare","탄창 용량 +1",{kind:"capacity",value:1}),reflexSight:Ct("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","매 턴 각 적에게 가하는 첫 직접 타격 +4",{kind:"baseDamage",condition:"firstAgainst",value:4}),pistolScope:Ct("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3",{kind:"baseDamage",condition:"repeatedTarget",threshold:3,value:3}),microRedDot:Ct("microRedDot","Micro Red Dot","마이크로 레드닷","optic","common","남은 체력 50% 이하 표적에 첫 타격 +3",{kind:"baseDamage",condition:"lowHealth",threshold:50,value:3}),adjustableIronSight:Ct("adjustableIronSight","Adjustable Iron Sight","조절식 가늠자","optic","common","남은 체력 80% 이상 표적에 첫 타격 +4",{kind:"baseDamage",condition:"highHealth",threshold:80,value:4}),laserSight:Ct("laserSight","Laser Sight","레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalLight:Ct("tacticalLight","Tactical Light","전술 조명","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Ct("laserLightModule","Laser-Light Module","레이저·조명 모듈","rail","advanced","취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Ct("infraredAimingModule","Infrared Aiming Module","적외선 조준 모듈","rail","advanced","기폭 후 폭발치 소모율 −20%p",{kind:"explosionConsumptionPercent",value:-20}),texturedGrip:Ct("texturedGrip","Textured Grip","텍스처 그립","grip","common","직전과 같은 탄종이면 첫 타격 +3",{kind:"baseDamage",condition:"consecutive",value:3}),ergonomicGrip:Ct("ergonomicGrip","Ergonomic Grip","인체공학 그립","grip","advanced","후속·중계탄 계승률 +15%p · 복제탄 첫 타격 +3",{kind:"inheritancePercent",value:15},{kind:"baseDamage",condition:"copy",value:3}),rubberGrip:Ct("rubberGrip","Rubber Grip","고무 그립","grip","common","앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4",{kind:"baseDamage",condition:"alternating",value:4}),slimGrip:Ct("slimGrip","Slim Grip","슬림 그립","grip","common","상처·취약·폭발치 부여 또는 지원 발동 직후 첫 타격 +4",{kind:"baseDamage",condition:"afterStatus",value:4})},Pa=Object.keys(ut),pi=(n,e,t)=>{if(!Object.hasOwn(ut,n))return!1;const i=ut[n];return i.compatibleWeapons.includes(e)&&(!t||i.slot===t)},Bd=()=>({disabledSlots:{}}),Jc=(n,e=Bd(),t="p220")=>Qn.flatMap(i=>{const s=n[i];return s&&pi(s,t,i)&&!e.disabledSlots[i]?[s]:[]}),jn=(n,e=Bd(),t="p220")=>{const i=Od[t],r=Jc(n,e,t).flatMap(a=>ut[a].modifiers).reduce((a,o)=>o.kind==="capacity"?a+o.value:a,i.baseMagazineCapacity);return Math.max(1,Math.min(i.maximumMagazineCapacity,r))},fx=n=>n.behavior?dx[n.behavior.archetype].phases[n.behavior.phase]:void 0,px={ball:"Ball Round",hollowPoint:"Hollow Point",lowRecoil:"Low-Recoil Round",plusP:"+P Round",relay:"Relay Round",frangible:"Frangible Round",suppression:"Suppression Round",execution:"Execution Round",kickback:"Kickback Round",laceration:"Laceration Round",retreat:"Retreat Round",advance:"Advance Round",mimic:"Mimic Round",explosive:"Explosive Round",highExplosive:"High-Explosive Round",stickyCharge:"Sticky Charge Round",incendiary:"Incendiary Round",highHeat:"High-Heat Round",lowHeat:"Low-Heat Round",accelerant:"Accelerant Round",ignition:"Ignition Round",kindling:"Kindling Round",wounding:"Wounding Round",serrated:"Serrated Round",retreatCutter:"Retreat Cutter",rupture:"Rupture Round",deepCut:"Deep-Cut Round",reopening:"Reopening Round",scar:"Scar Round",flatNose:"Flat Nose",heavy:"Heavy Round",reducedImpact:"Reduced-Impact Round",hammer:"Hammer Round",impactRelay:"Impact Relay Round",resonance:"Resonance Round",alternator:"Alternator Round",bridge:"Bridge Round",afterimage:"Afterimage Round",opening:"Opening Round",finisher:"Finisher Round",core:"Core Round",crosslink:"Crosslink Round",mosaic:"Mosaic Round",focus:"Focus Round",lightLoad:"Light-Load Round",mirror:"Mirror Round"},Pu={ball:{family:"HEALTH",primaryPayload:"firepower"},hollowPoint:{family:"HEALTH",primaryPayload:"firepower"},lowRecoil:{family:"HEALTH",primaryPayload:"firepower"},plusP:{family:"HEALTH",primaryPayload:"firepower"},relay:{family:"HEALTH",primaryPayload:"firepower"},frangible:{family:"HEALTH",primaryPayload:"firepower"},suppression:{family:"HEALTH",primaryPayload:"firepower"},execution:{family:"HEALTH",primaryPayload:"firepower"},kickback:{family:"HEALTH",primaryPayload:"firepower"},laceration:{family:"HEALTH",primaryPayload:"firepower"},retreat:{family:"HEALTH",primaryPayload:"firepower"},advance:{family:"HEALTH",primaryPayload:"firepower"},wounding:{family:"WOUND",primaryPayload:"wound"},serrated:{family:"WOUND",primaryPayload:"wound"},retreatCutter:{family:"WOUND",primaryPayload:"wound"},rupture:{family:"WOUND",primaryPayload:"wound"},deepCut:{family:"WOUND",primaryPayload:"wound"},reopening:{family:"WOUND",primaryPayload:"wound"},scar:{family:"WOUND",primaryPayload:"wound"},explosive:{family:"EXPLOSION",primaryPayload:"explosive"},highExplosive:{family:"EXPLOSION",primaryPayload:"explosive"},stickyCharge:{family:"EXPLOSION",primaryPayload:"explosive"},flatNose:{family:"IMPACT",primaryPayload:"actionShock"},reducedImpact:{family:"IMPACT",primaryPayload:"actionShock"},hammer:{family:"IMPACT",primaryPayload:"actionShock"},impactRelay:{family:"IMPACT",primaryPayload:"actionShock"},resonance:{family:"IMPACT",primaryPayload:"actionShock"},heavy:{family:"IMPACT",primaryPayload:"actionShock"},incendiary:{family:"BURN",primaryPayload:"burn"},highHeat:{family:"BURN",primaryPayload:"burn"},lowHeat:{family:"BURN",primaryPayload:"burn"},accelerant:{family:"BURN",primaryPayload:"burn"},ignition:{family:"BURN",primaryPayload:"burn"},kindling:{family:"BURN",primaryPayload:"firepower"},mimic:{family:"HEALTH",primaryPayload:"firepower"},alternator:{family:"HEALTH",primaryPayload:"firepower"},bridge:{family:"HEALTH",primaryPayload:"firepower"},afterimage:{family:"HEALTH",primaryPayload:"firepower"},opening:{family:"HEALTH",primaryPayload:"firepower"},finisher:{family:"HEALTH",primaryPayload:"firepower"},core:{family:"HEALTH",primaryPayload:"firepower"},crosslink:{family:"HEALTH",primaryPayload:"firepower"},mosaic:{family:"HEALTH",primaryPayload:"firepower"},focus:{family:"HEALTH",primaryPayload:"firepower"},lightLoad:{family:"HEALTH",primaryPayload:"firepower"},mirror:{family:"HEALTH",primaryPayload:"firepower"}},We=(n,e,t,i,s,r,a,o=0,l=0,c=1,u={})=>({...Pu[n],primaryEffects:[Pu[n].primaryPayload],category:u.rules?.some(d=>d.layer==="magazine")?"layout":u.rules?.length?"sequence":"direct",layers:["enemy",...new Set(u.rules?.map(d=>d.layer)??[])],rules:[],id:n,name:e,englishName:px[n],shortName:t,role:i,rarity:"common",tags:s,color:r,cssColor:`#${r.toString(16).padStart(6,"0")}`,firepower:a,wound:o,explosive:0,burn:0,burnDamage:0,actionShock:l,recoil:c,...u}),bt={ball:We("ball","표준탄","표준탄","기준 체력 피해",["health"],14206626,5,0,0,1,{supply:"infinite"}),hollowPoint:We("hollowPoint","중공탄","중공탄","현재 체력 10당 피해 +1, 최대 +3",["health"],16747681,3,0,0,1,{healthScale:{divisor:10,cap:3}}),lowRecoil:We("lowRecoil","저반동탄","저반동","기본 화력 3",["health"],10733262,3,0,0,0),plusP:We("plusP","고압탄","고압탄","높은 피해 · 반동 3",["health"],15310949,8,0,0,3),relay:We("relay","연계탄","연계탄","바로 다음 탄 화력 +4",["health"],13613550,2,0,0,0,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"firepower",mode:"add",amount:4}}]}),frangible:We("frangible","파쇄탄","파쇄","취약한 적에게 피해 +2",["health"],15833773,4,0,0,1,{vulnerableBonus:2}),suppression:We("suppression","제압탄","제압","충격으로 다음 행동이 중단될 적에게 피해 +3",["health"],9221324,3,0,0,1,{suppressedBonus:3}),execution:We("execution","처형탄","처형","체력 30% 이하 적에게 피해 +4",["health"],15104119,3,0,0,1,{execution:{percent:30,bonus:4}}),kickback:We("kickback","반동탄","반동탄","기본 화력 2",["health"],16168813,2,0,0,0),laceration:We("laceration","열상탄","열상","기본 화력 5 · 취약 대상 체력 피해 +100%",["health"],15038874,5,0,0,1,{vulnerableDamagePercentBonus:50}),retreat:We("retreat","후퇴탄","후퇴","현재 거리에서 사격 후 2m 후퇴",["health"],10274978,3,0,0,1,{moveAfter:2}),advance:We("advance","돌진탄","돌진탄","2m 전진한 거리에서 강한 사격",["health"],14982003,6,0,0,2,{moveBefore:-2}),wounding:We("wounding","절개탄","절개탄","피해 2 · 상처 +3 · 임계치 도달 시 취약",["wound"],14977961,2,3),serrated:We("serrated","톱니탄","톱니","피해 2 · 상처 +5 · 반동 3",["wound"],13593229,2,5,0,3),retreatCutter:We("retreatCutter","후퇴 절개탄","후퇴 절개","피해 1 · 상처 +2 · 사격 후 2m 후퇴",["wound"],10714012,1,2,0,1,{moveAfter:2}),rupture:We("rupture","파열탄","파열탄","이 탄으로 취약 발동 시 추가 피해 4",["wound"],13920653,2,3,0,1,{vulnerableTriggerDamage:4}),deepCut:We("deepCut","심부 절개탄","심부 절개","이 탄으로 취약 발동 시 지속시간 +1턴",["wound"],11823772,2,3,0,1,{vulnerableExtraTurns:1}),reopening:We("reopening","재개방탄","재개방탄","사격 시작 시 취약 상태인 표적에게 상처 +3",["wound"],15833275,2,3,0,1,{vulnerableWoundBonus:3}),scar:We("scar","흉터탄","흉터탄","이 탄으로 취약 발동 시 초과분에 더해 상처 최대 2 보존 · 임계치 미만 유지",["wound"],12226206,2,3,0,1,{woundRetention:2}),explosive:We("explosive","폭발탄","폭발탄","폭발 +2 · 충격 탄약 명중 시 전량 기폭",["explosive"],16753485,3,0,0,1,{explosive:2}),highExplosive:We("highExplosive","고폭탄","고폭탄","폭발 +3 · 높은 화력과 반동 · 충격 탄약으로 기폭",["explosive"],16740669,4,0,0,3,{explosive:3}),stickyCharge:We("stickyCharge","접착폭약탄","접착폭약탄","폭발 +4 · 낮은 화력 · 충격 탄약으로 기폭",["explosive"],16764259,1,0,0,2,{explosive:4}),flatNose:We("flatNose","평두탄","평두","충격 +4",["impact"],7399122,1,0,4),reducedImpact:We("reducedImpact","저충격탄","저충격탄","충격 +2 · 반동 없음",["impact"],11000015,1,0,2,0),hammer:We("hammer","강타탄","강타탄","충격 +6 · 반동 3",["impact"],4834483,1,0,6,3),impactRelay:We("impactRelay","연쇄충격탄","연쇄충격","바로 다음 탄 충격 +3 · 충격 없는 탄도 적용",["impact"],8635903,1,0,1,1,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"actionShock",mode:"add",amount:3}}]}),resonance:We("resonance","충격증폭탄","충격증폭탄","충격 +2 · 현재 충격 2당 추가 +1, 추가 최대 +4",["impact"],11319295,1,0,2,1,{shockScale:{divisor:2,cap:4}}),heavy:We("heavy","중량탄","중량","피해 3 · 충격 +2 · 반동 2",["impact","health"],13145599,3,0,2,2,{primaryEffects:["firepower","actionShock"]}),incendiary:We("incendiary","소이탄","소이탄","일반 화상 피해",["burn"],16750927,3,0,0,1,{burn:8,burnDamage:2}),highHeat:We("highHeat","고열탄","고열탄","고반동 강한 화상 피해",["burn"],16737086,2,0,0,3,{rarity:"uncommon",burn:12,burnDamage:3}),lowHeat:We("lowHeat","저열탄","저열탄","저반동 약한 화상 피해",["burn"],16761981,2,0,0,0,{burn:4,burnDamage:1}),accelerant:We("accelerant","연소촉진탄","연소촉진","바로 다음 탄 화상 축적 +50% · 소수점 버림",["burn"],15382622,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"burn",mode:"percent",amount:50}}]}),ignition:We("ignition","점화탄","점화탄","낮은 피해, 누적 화상이 높을수록 강한 화상 피해",["burn"],16091223,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,burnScalePercent:50}),kindling:We("kindling","발화탄","발화탄","점화 상태 추가 피해",["burn"],16765048,3,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,ignitedBonus:3}),mimic:We("mimic","복사탄","복사탄","직전 탄의 계산된 주효과를 100% 복사 · 첫 발은 효과 없음",["health"],13087214,0,0,0,1,{rarity:"uncommon",rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"copyPrevious",percent:100}}]}),alternator:We("alternator","교차탄","교차탄","직전 탄과 다른 계열이면 화력 +4",["health"],9551836,2,0,0,1,{rules:[{layer:"ammo",condition:{type:"previousFamily",relation:"different"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),bridge:We("bridge","매개탄","매개탄","직전·다음 탄의 계열이 다르면 다음 탄 주효과 +50% · 소수점 버림",["health"],11385817,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"bridgeDifferent"},action:{type:"next",target:"primary",mode:"percent",amount:50}}]}),afterimage:We("afterimage","잔향탄","잔향탄","화력 1 + 직전 탄 주효과 50% 재발동 · 소수점 버림",["health"],11904713,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"replayPrevious",percent:50}}]}),opening:We("opening","초탄","초탄","첫 장전 칸이면 화력 +3",["health"],15454101,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"first"},action:{type:"self",target:"primary",mode:"add",amount:3}}]}),finisher:We("finisher","종결탄","종결탄","마지막 장전 칸이면 화력 +4",["health"],15314574,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"last"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),core:We("core","중심탄","중심탄","첫·마지막 장전 칸이 아니면 화력 +2",["health"],13551781,4,0,0,1,{rules:[{layer:"magazine",condition:{type:"interior"},action:{type:"self",target:"primary",mode:"add",amount:2}}]}),crosslink:We("crosslink","교차배열탄","교차배열","양옆 장전 탄의 계열이 다르면 화력 +4",["health"],9360063,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"adjacentDifferent"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),mosaic:We("mosaic","혼합탄","혼합탄","장전 계열 수 −1만큼 화력 증가 · 최대 +4",["health"],13673683,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"familyDiversity"},scaleBy:"extraFamilies",action:{type:"self",target:"primary",mode:"add",amount:1}}]}),focus:We("focus","집중탄","집중탄","모든 장전 탄이 같은 계열이면 화력 +4",["health"],11452129,2,0,0,1,{rules:[{layer:"magazine",condition:{type:"monoFamily"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),lightLoad:We("lightLoad","경량장전탄","경량장전","빈 칸마다 화력 +2 · 장탄수를 줄일수록 강화",["health"],12112828,4,0,0,0,{rules:[{layer:"magazine",condition:{type:"emptySlots"},scaleBy:"emptySlots",action:{type:"self",target:"primary",mode:"add",amount:2}}]}),mirror:We("mirror","대칭탄","대칭탄","장전 순서 반대편 탄이 같은 계열이면 화력 +3 · 자기 자신 제외",["health"],11194074,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"symmetricSame"},action:{type:"self",target:"primary",mode:"add",amount:3}}]})},kd={muted:!1,volume:.65},mx=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:kd.volume));class gx{context;masterGain;preferences={...kd};active=!0;activityRevision=0;unavailable=!1;prepare(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();e&&this.resumeContext(e)}setPreferences(e){this.preferences={muted:e.muted,volume:mx(e.volume)},this.applyMasterGain()}setActive(e){this.active=e;const t=++this.activityRevision,i=this.context;i&&(e?!this.preferences.muted&&this.preferences.volume>0&&this.resumeContext(i):(this.applyMasterGain(!0),i.state==="running"&&i.suspend().then(()=>{this.active&&t!==this.activityRevision&&this.resumeContext(i)}).catch(()=>{})))}insertRound(e,t){this.tone(430+bt[e].wound*16+t*18,.045,.045,"square"),this.tone(180,.028,.025,"triangle",.022)}magazineSeat(){this.noise(.055,.05,760),this.tone(145,.07,.08,"square"),this.tone(520,.035,.035,"triangle",.045)}magazineRelease(){this.tone(185,.04,.05,"square"),this.noise(.075,.035,620,.025)}slidePull(){this.noise(.13,.035,980),this.tone(165,.1,.04,"sawtooth")}slideRelease(){this.noise(.045,.06,1250),this.tone(245,.055,.075,"square"),this.tone(720,.025,.028,"triangle",.025)}shot(e){const t=bt[e];this.noise(t.recoil>=3?.16:.12,t.recoil>=3?.16:.135,t.actionShock>0?1800:1250),this.tone(108-t.recoil*10,.11,.09,"sawtooth"),t.actionShock>0&&this.tone(880,.055,.025,"sine",.015)}explosion(){this.noise(.3,.18,550),this.tone(70,.24,.12,"sine")}impact(e){bt[e].recoil>=3?(this.noise(.09,.065,2100),this.tone(285,.06,.035,"square")):this.tone(bt[e].actionShock>0?390:310,.045,.035,"triangle")}growl(){this.tone(72,.18,.024,"sawtooth")}death(){this.noise(.24,.04,480),this.tone(105,.35,.045,"sawtooth"),this.tone(62,.42,.035,"square",.13)}getContext(){if(!(this.unavailable||typeof AudioContext>"u"))try{return this.context??=new AudioContext,this.masterGain||(this.masterGain=this.context.createGain(),this.masterGain.connect(this.context.destination)),this.applyMasterGain(!0),this.context}catch{this.unavailable=!0;return}}tone(e,t,i,s,r=0){const a=this.getPlayableContext();if(!a)return;const o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=s,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(40,e*.72),o+t),c.gain.setValueAtTime(Math.max(i,.001),o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c).connect(this.masterGain),l.start(o),l.stop(o+t)}noise(e,t,i,s=0){const r=this.getPlayableContext();if(!r)return;const a=Math.max(1,Math.floor(r.sampleRate*e)),o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let f=0;f<a;f+=1)l[f]=(Math.random()*2-1)*Math.pow(1-f/a,2.4);const c=r.createBufferSource(),u=r.createBiquadFilter(),d=r.createGain();u.type="lowpass",u.frequency.value=i,d.gain.value=t,c.buffer=o,c.connect(u).connect(d).connect(this.masterGain),c.start(r.currentTime+s)}getPlayableContext(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();if(!(!e||e.state!=="running"))return e}applyMasterGain(e=!1){if(!this.masterGain||!this.context)return;const t=this.active&&!this.preferences.muted?this.preferences.volume:0,i=this.context.currentTime;this.masterGain.gain.cancelScheduledValues(i),e?this.masterGain.gain.setValueAtTime(t,i):this.masterGain.gain.setTargetAtTime(t,i,.025)}resumeContext(e){!this.active||this.preferences.muted||this.preferences.volume===0||e.state!=="suspended"||e.resume().then(()=>this.applyMasterGain()).catch(()=>{})}}const vx=.5,_x=2,xx={speed:1},yx=n=>Math.min(_x,Math.max(vx,Number.isFinite(n)?n:xx.speed)),ft={weaponReloadTransition:280,magazinePresent:210,roundInsert:210,roundSettle:55,magazineInspectMove:240,magazineInspectHold:560,magazineApproach:360,magazineSeat:210,magazineSeatingPause:90,slidePull:180,slideHold:65,slideRelease:135,chamberCheckMove:150,chamberCheckHold:105,chamberCheckReturn:170,roughAim:280,preciseAim:220,shotTravel:185,shotSettle:120,reacquireBase:170,reacquirePerRecoil:45,hitReaction:145,impact:170,magazineRelease:95,magazineDiscard:360,advance:600,death:650,spawn:480},Vn={magazineApproachDistance:.72,slideTravel:.34,chamberCheckSlideTravel:.04,weaponRecoil:.19,cameraShake:.032,hitLean:.11},Vt={smokePoolSize:6,smokeLifetime:900,smokeInitialScale:.15,smokeExpansion:1.05,smokeInitialOpacity:.5,smokeFadeDelay:.2,smokeMuzzleOffset:.16,smokeForwardSpeed:.42,smokeUpSpeed:.38,smokeOutwardSpeed:.16,casingPoolSize:6,casingLifetime:950,casingScale:.78,casingGravity:2.8,casingUpSpeed:1.05,casingOutwardSpeed:1.2},Mx={interpolationSpeed:9,tintColor:16738120,emissiveColor:16730140,maxEmissiveIntensity:1.1,stops:[[0,0,0],[25,.22,.08],[50,.4,.23],[100,.64,.56],[150,.8,1]]},bx=n=>{if(!Number.isFinite(n)||n<0)throw new Error("재조준 시간에는 0 이상의 연출 강도이 필요합니다.");return Math.round(ft.reacquireBase+n*ft.reacquirePerRecoil)},ss={portraitMaxWidth:600,portraitMinAspectRatio:1.2,tabletPortraitMaxWidth:900,tabletLandscapeMaxWidth:1220,tabletLandscapeMinHeight:650,compactLandscapeMaxHeight:500},Hd=(n,e)=>{const t=Math.max(n,1),i=Math.max(e,1),s=t>i;return t<=ss.portraitMaxWidth&&i/t>=ss.portraitMinAspectRatio?"portrait":i<=ss.compactLandscapeMaxHeight&&s?"compact-landscape":!s&&t<=ss.tabletPortraitMaxWidth?"tablet-portrait":s&&t<=ss.tabletLandscapeMaxWidth&&i>=ss.tabletLandscapeMinHeight?"tablet-landscape":"desktop"},Sx=()=>({width:window.visualViewport?.width??window.innerWidth,height:window.visualViewport?.height??window.innerHeight}),Vd={weaponRest:{x:.66,y:.92},weaponInsertion:{x:.65,y:.92},weaponAim:{x:.66,y:.92},magazineLoad:{x:.32,y:.92},magazineInspect:{x:.35,y:.92}},wx=(n,e,t)=>{const i=t.x*2-1,s=1-t.y*2,r=new gt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,a=r[0]-i*r[3],o=r[4]-i*r[7],l=(r[8]-i*r[11])*n.z+r[12]-i*r[15],c=r[1]-s*r[3],u=r[5]-s*r[7],d=(r[9]-s*r[11])*n.z+r[13]-s*r[15],f=a*u-c*o;return Math.abs(f)<Number.EPSILON||(n.x=(-l*u+o*d)/f,n.y=(-a*d+l*c)/f),n},Ex=(n,e,t,i,s,r=Vd)=>{const a=(p,v,_,m,h)=>{const y=m.clone().multiplyScalar(_).applyQuaternion(v).add(p),x=wx(y.clone(),e,h);p.add(x.sub(y))},o=new et().setFromEuler(new St(-.02,-.04,-.08)),l=new et().setFromEuler(new St(-.02,-.04,-.08)),c=new et().setFromEuler(new St(-.04,.02,-.12)),u=new et().setFromEuler(new St(.015,-.08,.035)),d=n.pistolScale*n.insertionScaleFactor;a(n.weaponRest,o,n.pistolScale,t,r.weaponRest),a(n.weaponInsertion,l,d,t,r.weaponInsertion);let f=pc(n.weaponAim,s);return a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),f=pc(n.weaponAim,s),a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),a(n.magazineLoad,c,n.magazineScale,i,r.magazineLoad),a(n.magazineInspect,u,n.magazineScale,i,r.magazineInspect),n},Lu=(n,e,t)=>{const i=n>=900&&n<=1220&&e>=420&&e<=620,s=t??(n<=600?"portrait":i?"tablet-landscape":Hd(n,e));return s==="portrait"?{mode:s,weaponRest:new P(.5,1.65,3.72),weaponInsertion:new P(.58,1.82,3.48),weaponAim:new P(.82,1.55,3.62),magazineLoad:new P(-.56,2.08,4.04),magazineInspect:new P(-.48,2.3,3.98),pistolScale:.5,magazineScale:.72,cartridgeScale:.88,insertionScaleFactor:.85,cameraFov:48,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.55,-4.4)}:s==="tablet-portrait"?{mode:s,weaponRest:new P(.78,1.38,3.65),weaponInsertion:new P(.82,1.58,3.42),weaponAim:new P(.98,1.16,3.52),magazineLoad:new P(-.88,1.72,4.04),magazineInspect:new P(-.72,1.86,3.98),pistolScale:.68,magazineScale:.86,cartridgeScale:.96,insertionScaleFactor:.82,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.48,-4.4)}:s==="compact-landscape"?{mode:s,weaponRest:new P(1,1.12,3.65),weaponInsertion:new P(.92,1.4,3.38),weaponAim:new P(1,1.12,3.58),magazineLoad:new P(-.72,2.18,4.04),magazineInspect:new P(-.58,2.32,3.98),pistolScale:.82,magazineScale:.82,cartridgeScale:1.04,insertionScaleFactor:.78,cameraFov:46,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}:s==="tablet-landscape"?{mode:s,weaponRest:new P(1.05,.78,3.45),weaponInsertion:new P(1.18,1.12,3.22),weaponAim:new P(1.12,.84,3.4),magazineLoad:new P(-1.28,1.12,4.04),magazineInspect:new P(-1.05,1.27,3.98),pistolScale:.84,magazineScale:.92,cartridgeScale:1.04,insertionScaleFactor:.84,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.36,-4.4)}:{mode:s,weaponRest:new P(1.05,1.55,3.62),weaponInsertion:new P(.95,1.45,3.35),weaponAim:new P(1.15,.95,3.56),magazineLoad:new P(-1.08,1.5,4.04),magazineInspect:new P(-.88,1.62,3.98),pistolScale:.78,magazineScale:1,cartridgeScale:1.12,insertionScaleFactor:.85,cameraFov:43,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}},pn=(n,e,t=e.weaponAim)=>n.set(it.clamp(n.x,Math.min(e.weaponRest.x,t.x)-.18,Math.max(e.weaponRest.x,t.x)+.18),it.clamp(n.y,Math.min(e.weaponRest.y,t.y)-.3,Math.max(e.weaponRest.y,t.y)+.3),it.clamp(n.z,Math.min(e.weaponRest.z,t.z)-.35,Math.max(e.weaponRest.z,t.z)+.35)),pc=(n,e)=>{const t=e.clone().sub(n).normalize(),i=Math.abs(t.y)>.98?new P(0,0,1):new P(0,1,0),s=t.clone().cross(i).normalize(),r=s.clone().cross(t).normalize(),a=new gt().makeBasis(t,r,s);return new et().setFromRotationMatrix(a)},$e=(n,e,t=!0)=>{const i=new Ke(n,e);return i.castShadow=t,i},Tx=()=>{const n=new st;n.name="pistolRoot",n.userData.weapon="P220";const e=new yt;e.name="pistolStageAnchor",e.position.set(-.46,-.92,0),n.add(e);const t=new st,i=new tt({color:3159607,roughness:.45,metalness:.66}),s=new tt({color:8687758,roughness:.27,metalness:.82}),r=new tt({color:1054228,roughness:.34,metalness:.72}),a=new tt({color:1185814,roughness:.87,metalness:.05}),o=$e(new ot(1.28,.24,.42),i);o.position.set(.18,.22,0),n.add(o);const l=$e(new ot(.58,.2,.38),i);l.position.set(.7,.06,0),n.add(l);for(let z=0;z<3;z+=1){const O=$e(new ot(.065,.06,.42),r);O.position.set(.54+z*.16,-.065,0),n.add(O)}const c=$e(new ot(.12,.19,.12),r);c.position.set(-.66,.53,0),c.rotation.z=-.35,n.add(c);for(const z of[-.24,.24]){const O=$e(new ot(.22,.045,.04),r);O.position.set(-.24,.25,z),n.add(O)}const u=new st;u.name="pistolGrip",u.position.set(-.28,.08,0),u.rotation.z=-.18;const d=.98,f=$e(new ot(.48,d,.4),a);f.name="pistolGripBody",f.position.y=-.48,u.add(f);for(const z of[-.211,.211]){const O=$e(new ot(.34,.72,.025),i,!1);O.position.set(-.015,-.48,z),u.add(O);for(let W=0;W<5;W+=1){const J=$e(new ot(.26,.016,.018),r,!1);J.position.set(-.015,-.73+W*.12,z+Math.sign(z)*.018),u.add(J)}}const p=new yt;p.name="magazineSeatAnchor",p.position.set(0,.32,0),u.add(p),n.add(u);const v=$e(new di(.24,.035,7,18,Math.PI*1.16),i);v.position.set(.28,-.04,0),v.rotation.set(0,0,Math.PI*.95),n.add(v);const _=$e(new di(.095,.024,6,12,Math.PI*.72),r);_.position.set(.22,-.04,0),_.rotation.set(0,0,-.2),n.add(_);const m=new Sd;m.moveTo(-.79,-.185),m.lineTo(.79,-.185),m.lineTo(.79,.09),m.lineTo(.65,.185),m.lineTo(-.69,.185),m.lineTo(-.79,.08),m.closePath();const h=new $c(m,{depth:.4,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1});h.translate(0,0,-.2);const y=$e(h,s);y.position.set(.2,.48,0),t.add(y);const x=$e(new ot(1.28,.08,.32),s);x.position.set(.07,.69,0),t.add(x);const g=$e(new ot(.46,.012,.31),r,!1);g.name="chamberWindow",g.position.set(.23,.742,.04),t.add(g);for(const z of[-.126,.206]){const O=$e(new ot(.47,.018,.018),s,!1);O.position.set(.23,.749,z),t.add(O)}const b=new yt;b.name="chamberRoundSeat",b.position.set(.23,.752,.05),n.add(b);const E=new yt;E.name="ejectionPort",E.position.set(.23,.67,.25),t.add(E);for(let z=0;z<5;z+=1){const O=$e(new ot(.025,.24,.475),r,!1);O.position.set(-.42+z*.07,.48,0),O.rotation.z=-.15,t.add(O)}const C=$e(new ot(.08,.1,.08),r);C.position.set(.88,.77,0);const A=$e(new ot(.12,.1,.26),r);A.position.set(-.53,.77,0),t.add(C,A),n.add(t);const M=$e(new Yt(.095,.095,1.4,16),r);M.rotation.z=Math.PI/2,M.position.set(.36,.48,0),n.add(M);const S=$e(new di(.098,.026,8,16),s);S.position.set(1.01,.48,0),S.rotation.y=Math.PI/2,n.add(S);const T=new yt;T.name="muzzle",T.position.set(1.13,.48,0),n.add(T);const I={barrel:new st,muzzle:new st,magazine:new st,optic:new st,rail:new st,grip:new st};return I.barrel.name="attachmentSocketBarrel",I.barrel.position.set(.83,.48,0),I.muzzle.name="attachmentSocketMuzzle",I.muzzle.position.set(1.08,.48,0),I.magazine.name="attachmentSocketMagazine",I.magazine.position.set(0,-.99,0),I.optic.name="attachmentSocketOptic",I.optic.position.set(-.29,.74,0),I.rail.name="attachmentSocketRail",I.rail.position.set(.68,-.18,0),I.grip.name="attachmentSocketGrip",I.grip.position.set(0,-.48,0),n.add(I.barrel,I.muzzle,I.rail),t.add(I.optic),u.add(I.magazine,I.grip),{root:n,materials:[i,s,r,a],stageAnchor:e,grip:u,gripBody:f,slide:t,muzzle:T,magazineSeatAnchor:p,ejectionPort:E,chamberRoundSeat:b,attachmentSockets:I}},Ax=n=>{const e=new st;e.name=`attachment-${n}`;const t=ut[n],i=t.rarity==="advanced",s=new tt({color:1581088,roughness:.45,metalness:.65}),r=new tt({color:8227207,roughness:.3,metalness:.8}),a=new tt({color:198149,roughness:1}),o=new tt({color:12446034,emissive:7646229,emissiveIntensity:.6}),l=(c,u,d,f,p,v,_=s)=>{const m=$e(new ot(c,u,d),_);return m.position.set(f,p,v),e.add(m),m};if(t.slot==="barrel"){const c=$e(new Yt(.105,.105,.45,16),r);c.rotation.z=Math.PI/2,c.position.x=.15,e.add(c)}else if(t.slot==="muzzle"){const c=i?.38:.23;l(c,.26,.33,c/2,0,0,r);const u=$e(new tr(.092,16),a);u.rotation.y=Math.PI/2,u.position.x=c+.001,e.add(u);for(let d=0;d<(i?2:1);d+=1){const f=.1+d*.16;l(.075,.015,.23,f,.133,0,a);for(const p of[-1,1])l(.075,.09,.012,f,.035,p*.17,a)}}else if(t.slot==="magazine"){const c=i?.32:.12;if(l(.48,c,.38,0,-c/2,0,i?r:s),l(.54,.055,.42,0,-c,0),i)for(const u of[-1,1])l(.06,.17,.009,0,-.15,u*.196,a)}else if(t.slot==="optic"&&n!=="pistolScope")l(.12,.04,.17,1.17,.02,0),l(.075,.12,.09,1.17,.08,0,o);else if(n==="pistolScope"){l(.36,.055,.32,0,.025,0);for(const c of[-1,1])l(.09,.27,.038,.025,.18,c*.15,r);l(.09,.04,.34,.025,.32,0,r),l(.016,.23,.26,.025,.18,0,new tt({color:7789256,transparent:!0,opacity:.36,metalness:.1,roughness:.1})),l(.08,.007,.018,.025,.19,0,o),l(.1,.09,.07,-.05,.085,.18)}else if(t.slot==="rail"){if(l(i?.44:.32,i?.23:.14,i?.31:.22,0,-.02,0),n!=="tacticalLight"){const c=$e(new tr(.035,12),new Lt({color:15880266}));c.rotation.y=Math.PI/2,c.position.set(i?.225:.165,-.04,i?.09:0),e.add(c)}if(n!=="laserSight"){const c=$e(new Yt(.075,.075,.09,12),r);c.rotation.z=Math.PI/2,c.position.set(.23,-.02,-.055),e.add(c);const u=$e(new tr(.059,12),new Lt({color:15330507}));u.rotation.y=Math.PI/2,u.position.set(.28,-.02,-.055),e.add(u)}}else if(t.slot==="grip"){const c=new tt({color:i?8485217:3160885,roughness:.95,metalness:0});for(const u of[-1,1]){l(.38,.77,.035,-.015,0,u*.236,c);for(let d=0;d<7;d+=1){const f=l(.29,.014,.01,-.015,-.3+d*.1,u*.26);i&&(f.rotation.z=.35,l(.29,.014,.01,-.015,-.3+d*.1,u*.263).rotation.z=-.35)}for(const d of[-.3,.3]){const f=$e(new Yt(.025,.025,.015,8),r);f.rotation.x=Math.PI/2,f.position.set(-.015,d,u*.275),e.add(f)}}}return e},Rx=()=>{const n=new st;n.name="magazineRoot";const e=new yt;e.name="magazineStageAnchor",e.position.set(0,-.7,0),n.add(e);const t=new yt,i=new st,s=[],r=new tt({color:3160374,roughness:.42,metalness:.7}),a=new tt({color:1120021,roughness:.5,metalness:.62}),o=new tt({color:593164,roughness:.7,metalness:.45}),l=1.08,c=$e(new ot(.46,l,.34),r);c.name="magazineBody",c.position.y=-.02,n.add(c),t.name="magazineInsertAnchor",t.position.set(0,.655,0),n.add(t);const u=$e(new ot(.3,.89,.018),a,!1);u.position.set(0,-.02,.18),n.add(u);for(let m=0;m<6;m+=1){const h=.35-m*.14,y=$e(new Di(.045,.09,4,8),o,!1);y.scale.set(1,1,.22),y.position.set(0,h,.205);const x=$e(new Di(.027,.058,4,8),new tt({color:16777215,roughness:.32,metalness:.2,emissive:1118481}),!1);x.scale.set(1,1,.2),x.position.set(0,h,.224),x.visible=!1,s.push(x),i.add(y,x)}const d=$e(new ot(.18,.12,.36),a);d.position.set(-.14,.58,0),d.rotation.z=-.18;const f=d.clone();f.position.x=.14,f.rotation.z=.18;const p=$e(new ot(.56,.13,.42),a);p.name="magazineBasePlate",p.position.y=-.61;const v=$e(new ot(.4,.025,.32),r,!1);v.position.y=-.69;const _=new st;return _.name="magazineFeedEnd",_.add(d,f),n.add(i,_,p,v),{root:n,stageAnchor:e,body:c,feedEnd:_,basePlate:p,magazineInsertAnchor:t,roundDisplay:i,witnessRounds:s}},Gd=()=>{const n=new st,e=new tt({color:7374179,roughness:.94,emissive:528650}),t=new tt({color:4545347,roughness:1}),i=new tt({color:3163196,roughness:1}),s=new tt({color:1383449,roughness:1}),r=new tt({color:9612107,roughness:.8,emissive:1384454,emissiveIntensity:.2}),a=$e(new ot(.68,.38,.43),s);a.position.y=.12,n.add(a);const o=$e(new Di(.48,.78,6,10),i);o.name="body",o.position.y=.85,o.scale.set(1,1,.7),n.add(o);const l=$e(new ot(.52,.18,.025),r,!1);l.position.set(.08,.88,.36),l.rotation.z=-.15,n.add(l);const c=new st;c.position.set(.08,1.69,.03),c.rotation.z=-.08;const u=$e(new Bi(.4,1),e);u.scale.set(.86,1.08,.9),c.add(u);const d=$e(new ot(.31,.19,.31),t);d.position.set(.02,-.28,.06),c.add(d);const f=new Lt({color:13303642});for(const x of[-.13,.13]){const g=$e(new Xn(.035,6,5),f,!1);g.position.set(x,.06,.35),c.add(g)}n.add(c);const p=(x,g)=>{const b=new st;b.position.set(x*(g?.5:.24),g?1.18:.04,0);const E=$e(new Di(g?.12:.16,g?.58:.68,5,7),g?e:s);E.position.y=g?-.38:-.46,E.rotation.z=g?x*.1:0,b.add(E);const C=$e(new Di(g?.105:.14,g?.52:.62,5,7),g?t:s);return C.position.set(g?x*.08:0,g?-.84:-.97,g?.12:0),C.rotation.z=g?x*-.18:0,b.add(C),b},v=p(-1,!0),_=p(1,!0);v.rotation.x=.9,_.rotation.x=1.05;const m=p(-1,!1),h=p(1,!1);n.add(v,_,m,h);const y=$e(new di(.58,.035,7,28),new Lt({color:16738632,transparent:!0,opacity:.82}),!1);return y.name="specialThreatHalo",y.position.set(.08,1.72,-.18),y.visible=!1,n.add(y),{root:n,torso:o,head:c,leftArm:v,rightArm:_,leftLeg:m,rightLeg:h,threatHalo:y}},Iu=(n,e=1)=>{const t=new st;t.scale.setScalar(e);const i=new tt({color:13215062,roughness:.32,metalness:.78}),s=bt[n],r=new tt({color:s.color,roughness:.4,metalness:.26,emissive:s.color,emissiveIntensity:s.wound>0?.15:.05}),a=$e(new Yt(.055,.058,.27,10),i),o=$e(new Yt(.064,.064,.025,10),i);o.position.y=-.145;const l=$e(new Vc(.055,.14,10),r);l.position.y=.205,t.add(a,o,l);const c=Object.fromEntries(Object.keys(bt).map((u,d)=>[u,d%4]));for(let u=0;u<c[n];u+=1){const d=$e(new di(.059,.008,5,10),r,!1);d.rotation.x=Math.PI/2,d.position.y=.09-u*.045,t.add(d)}return t.userData.ammoType=n,t},{stops:aa,interpolationSpeed:Cx,tintColor:Px,emissiveColor:Lx,maxEmissiveIntensity:Ix}=Mx,Dx=aa.at(-1)[0];class Ux{surfaces;glow=new Ze(Lx);target=0;displayed=0;constructor(e){this.surfaces=e.map(t=>{const{color:i,emissive:s,emissiveIntensity:r}=t,a=Math.max(i.r,i.g,i.b);return{material:t,color:i.clone(),emissive:s.clone(),emissiveIntensity:r,tint:new Ze(Px).multiplyScalar(.12+a),glowStrength:.32+a}})}setHeat(e,t=!1){this.target=Math.min(e,Dx),t&&this.apply(this.target)}update(e){if(this.displayed===this.target)return;const t=it.damp(this.displayed,this.target,Cx,e);this.apply(Math.abs(t-this.target)<.001?this.target:t)}apply(e){if(this.displayed=e,e===0){for(const{material:f,color:p,emissive:v,emissiveIntensity:_}of this.surfaces)f.color.copy(p),f.emissive.copy(v),f.emissiveIntensity=_;return}const t=aa.findIndex(f=>e<=f[0]),[i,s,r]=aa[t-1],[a,o,l]=aa[t],c=(e-i)/(a-i),u=it.lerp(s,o,c),d=it.lerp(r,l,c)*Ix;for(const{material:f,color:p,emissive:v,emissiveIntensity:_,tint:m,glowStrength:h}of this.surfaces){f.color.copy(p).lerp(m,u);const y=d*h;f.emissive.setRGB(v.r*_+this.glow.r*y,v.g*_+this.glow.g*y,v.b*_+this.glow.b*y),f.emissiveIntensity=1}}}const Nx={remnant:[5268814,12297339,12445787],pouncer:[7690060,13868402,16755801],rambeast:[5333355,12238001,7463146],burstSac:[7487812,14975586,16759366],artillery:[3624784,10136442,11990137],broodmother:[4800344,12031128,16755350],colossus:[4147788,13157283,14917202]};function Fx(n,e){const t=new st,i=[],s=[],[r,a,o]=Nx[n],l=new tt({color:r,roughness:.81,flatShading:!0}),c=new tt({color:3355705,roughness:.9,flatShading:!0}),u=new tt({color:a,roughness:.6,flatShading:!0}),d=new tt({color:o,emissive:o,emissiveIntensity:.32,roughness:.53}),f=new Lt({color:o}),p=new Bi(1,1),v=new ot,_=[l,c,u,d,f],m=new Set([p,v]);function h(T,I,F,z,O=t){m.add(T);const W=new Ke(T,I);return W.position.set(...F),W.scale.set(...z),W.castShadow=!0,O.add(W),W}function y(T,I,F=l,z=t){return h(p,F,T,I,z)}function x(T,I,F,z,O,W=t){const J=new P(...T),U=new P(...I),Y=U.clone().sub(J),re=h(new Yt(z,F,Y.length(),6),O,T,[1,1,1],W);return re.position.lerp(U,.5),re.quaternion.setFromUnitVectors(new P(0,1,0),Y.normalize()),re}function g(T,I,F,z,O,W=0){for(const[J,U]of T.entries())for(const Y of[-1,1]){const re=new st;t.add(re),i.push(re),re.position.set(Y*I,z,U);const te=J%2===0?.19:-.18,fe=[Y*F*.7,W-z*.32,te],Oe=[Y*F,.04-z,te+.12];x([0,0,0],fe,O,O*.7,l,re),y(fe,[O,O,O],u,re),x(fe,Oe,O*.7,O*.28,c,re),y(Oe,[O*.8,.07,O*1.3],u,re)}}function b(T,I,F){y([0,T,I],[F,F*.7,F*.88],l);for(const z of[-1,1])y([z*F*.59,T+F*.13,I+F*.7],[F*.17,.045,.05],f)}function E(T,I,F){const z=h(v,u,T,I);return z.rotation.z=F,s.push(z),z}let C=1,A=.68;if(n==="remnant"){const T=Gd();e&&T.torso.material.color.setHex(8885110),T.root.scale.setScalar(.7),T.root.position.y=.94,t.add(T.root),i.push(T.leftLeg,T.rightLeg),C=1.49,A=.51}else if(n==="pouncer"){y([0,.64,-.17],[.35,.29,.88]),y([0,.67,-.71],[.39,.37,.46]),g([-.6,.47],.19,.46,.63,.14),b(.61,.72,.3),x([0,.74,-.8],[0,.97,-1.44],.14,.025,l);for(const T of[-.48,-.18,.12])x([0,.88,T],[0,1.08,T-.16],.1,.015,u);C=.7}else if(n==="rambeast"){y([0,.92,-.33],[.57,.53,.9]),y([0,1.13,.4],[.73,.7,.65]),g([-.57,.48],.32,.39,.9,.22),b(.92,.94,.52),E([0,1.1,1.25],[.85,.56,.22],0).rotation.x=-.33;for(const T of[-1,1])E([T*.46,1.55,.45],[.42,.19,.78],-T*.38);A=.89}else if(n==="burstSac"){y([0,.91,0],[.65,.79,.61],d);for(const T of[-1,1])y([T*.44,.78,.03],[.29,.61,.44],l),y([T*.29,1.36,.19],[.18,.29,.19],u);g([-.27,.3],.26,.33,.48,.13),b(.5,.5,.25),C=.96}else if(n==="artillery"){y([0,.49,-.05],[.65,.47,.77]),g([-.42,.39],.37,.45,.49,.18);const T=new st;T.position.set(0,.7,.13),T.rotation.x=.58,t.add(T),x([0,-.17,0],[0,.94,0],.21,.54,u,T),h(new Yt(.465,.465,.024,12),c,[0,.956,0],[1,1,1],T),y([0,.974,0],[.24,.02,.24],d,T);for(const I of[-1,1])y([I*.52,.63,-.08],[.22,.26,.39],d);C=1.08,A=.9}else if(n==="broodmother"){y([0,1.29,-.3],[.63,.72,.91]),y([0,1.25,.46],[.46,.41,.59]),g([-.67,-.11,.47],.36,.79,1.3,.14,.56);for(const[T,I]of[[-.4,-.46],[.39,-.46],[0,-.83]])y([T,.91,I],[.26,.43,.27],u),y([T,.8,I+.17],[.16,.19,.12],d);b(1.08,.89,.3),C=1.37,A=1.28}else{y([0,1.53,-.16],[1.19,.79,1.42]),y([0,1.67,.62],[1.04,.82,.81]),g([-.9,-.04,.78],.69,.63,1.47,.32,.15);for(const T of[-.88,-.16,.56])for(const I of[-1,1])E([I*.78,2.01,T],[.78,.35,.58],-I*.42);E([0,2.41,-.03],[.7,.35,1.48],.02),b(1.48,1.31,.6),E([0,1.82,1.52],[.88,.35,.48],0),C=1.74,A=1.51}const M=e?.69:n==="colossus"?1.24:1;t.scale.setScalar(M);const S=new st;return S.add(t),{root:S,rig:t,limbs:i,plates:s,organ:d,aimHeight:C*M,radius:A*M,bodyScale:M,dispose(){const T=new Set(_);S.traverse(I=>{if(I instanceof Ke){m.add(I.geometry);for(const F of Array.isArray(I.material)?I.material:[I.material])T.add(F)}}),m.forEach(I=>I.dispose()),T.forEach(I=>I.dispose()),S.removeFromParent()}}}const It=-.68,rs=5,Gs=9.8,as=1.35;function Du(n){n.removeFromParent(),n.geometry.dispose(),n.material.dispose()}class zx{root=new st;arena=new st;actors=new Map;effects=[];bounds={halfWidth:8,depth:16};selected=null;fresh=!0;time=0;constructor(){this.root.add(this.arena),this.buildRange()}buildRange(){const e=new tt({color:5596011,roughness:.96}),t=new tt({color:4543578,roughness:.86}),i=new tt({color:2700600,metalness:.38,roughness:.7}),s=new tt({color:1515811,metalness:.24,roughness:.82}),r=new tt({color:12295506,roughness:.9}),a=new Lt({color:12442576}),o=new Lt({color:16759130}),l=new ot,c=(p,v,_)=>{const m=new Ke(l,_);return m.position.set(...v),m.scale.set(...p),m.receiveShadow=!0,this.arena.add(m),m},u=as-Gs,d=(as+u)/2;c([35,.15,34],[0,It-.13,d],s),c([rs*2+.26,.09,Gs+.25],[0,It-.045,d],t);for(const p of[-1,1]){const v=p*(rs+.18);c([.22,.3,Gs+.55],[v,It+.09,d],e),c([.068,.015,Gs],[p*(rs-.05),It+.008,d],r),c([.4,4.4,15],[v+p*.58,It+2,d-.3],e);for(let _=0;_<4;_++){const m=u+1+_*2.7;c([.23,4.5,.23],[v+p*.33,It+2.1,m],i),c([.09,.08,1.5],[v+p*.37,It+.62,m+.85],a)}}c([18,6.1,.36],[0,It+2.85,u-.85],e);for(const p of[-1,1]){c([1.7,3.4,.18],[p*.88,It+1.7,u-.6],i),c([.11,3.55,.25],[p*1.82,It+1.75,u-.47],s);for(let v=0;v<4;v++)c([1.58,.038,.1],[p*.88,It+.45+v*.82,u-.45],s);c([.15,.29,.13],[p*2.1,It+2.67,u-.54],o);for(const v of[u,as])c([.9,.014,.12],[p*(rs-.48),It+.015,v],r)}c([4,.24,.34],[0,It+3.52,u-.5],s),c([2.7,.075,.08],[0,It+3.54,u-.28],a),c([18,.22,16],[0,It+4.66,d-1.5],s);for(const p of[u-.24,d,as]){c([11.5,.21,.2],[0,It+4.43,p],i);for(const v of[-1,1])c([1.35,.05,.1],[v*3.65,It+4.3,p],a)}for(const p of[-1,1])c([3,.15,.09],[p*3.9,It+1.03,u-.63],r),c([3.2,.54,.12],[p*3.8,It+.59,u-.64],i);this.arena.add(new Rd(13163498,7836039,1.08));const f=new Ld(12901866,1.45);f.position.set(3.4,6,-8),this.arena.add(f)}resize(e){const t=it.degToRad(e.fov/2),i=e.position.z-as,s=(rs+.6)/(Math.tan(t)*e.aspect*.96);this.arena.position.z=-Math.max(0,s-i),this.arena.updateMatrixWorld(!0)}place(e){return new P(e.x*rs/this.bounds.halfWidth,It+.016,as-e.z*Gs/this.bounds.depth)}sync(e,t,i){i&&(this.bounds=i),this.selected=t;const s=new Set;for(const r of e){if(r.hp<=0)continue;s.add(r.id);let a=this.actors.get(r.id);a&&(a.enemy.archetype!==r.archetype||a.death!==null)&&(this.removeActor(r.id),a=void 0);const o=this.place(r);if(a)r.hp<a.enemy.hp&&(a.hurt=1),o.equals(a.destination)||(a.origin.copy(a.model.root.position),a.destination.copy(o),a.move=0);else{const c=Fx(r.archetype,!!r.ownerId||!!r.small),u=new Ke(new Ra(c.radius+.04,c.radius+.16,40),new Lt({color:13041509,toneMapped:!1,side:bn}));u.rotation.x=-Math.PI/2,u.position.y=.014,c.root.add(u),c.root.position.copy(o),this.arena.add(c.root),a={enemy:r,model:c,ring:u,destination:o,origin:o.clone(),move:1,action:"",actionTime:0,hurt:0,death:null,birth:this.fresh?1:0,prepared:!1},this.actors.set(r.id,a)}r.prepared!==void 0&&(a.prepared=r.prepared),a.enemy={...r},a.ring.visible=r.id===t,a.model.rig.rotation.y=Math.atan2(-r.x,Math.max(.1,r.z))+(r.archetype==="remnant"?.06:.3);const l=Math.max(0,r.hp/r.maxHp);a.model.plates.forEach((c,u,d)=>{c.visible=u===0||l>.77*u/d.length})}for(const[r,a]of this.actors)s.has(r)||a.death!==null||(a.ring.visible=!1,a.death=0);this.fresh=!1,this.arena.updateMatrixWorld(!0)}target(e=this.selected){const t=e&&this.actors.get(e);return t?t.model.root.localToWorld(new P(0,t.model.aimHeight,.07)):new P(0,.65,-4)}pick(e){let t=1/0,i;for(const[s,r]of this.actors){if(r.death!==null)continue;const a=e.intersectObject(r.model.rig,!0).find(({object:o})=>o.visible);a&&a.distance<t&&(t=a.distance,i=s)}return i}addEffect(e,t,i){this.root.add(e),this.effects.push({mesh:e,age:0,duration:t,update:i}),i(0)}shot(e,t,i){const s=this.target(e),r=new Ke(new Yt(.014,.024,1,5),new Lt({color:16764791,transparent:!0,depthWrite:!1})),a=s.clone().sub(t);r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().normalize()),r.scale.y=a.length()*.27,this.addEffect(r,.1,l=>{r.position.lerpVectors(t,s,.14+.72*l),r.material.opacity=1-l});const o=this.actors.get(e);o&&(o.hurt=1),i>0&&this.flash(s,Math.min(1.1,.32+Math.sqrt(i)*.12),16753734)}burst(e){this.flash(this.target(e),1.35,16749397)}flash(e,t,i){const s=new Ke(new Bi(1,1),new Lt({color:i,transparent:!0,wireframe:!0,depthWrite:!1}));s.position.copy(e),this.addEffect(s,.32,r=>{s.scale.setScalar(.08+t*(1-(1-r)**2)),s.material.opacity=.92*(1-r)})}action(e,t,i){const s=this.actors.get(e);if(s&&(s.action=t,s.actionTime=0,s.prepared=["prepare","brace","aim","windup"].includes(t),t==="ranged")){const r=this.target(e),a=i.clone();a.y-=.32;const o=new Ke(new Bi(.19,1),new Lt({color:13363303}));this.addEffect(o,.28,l=>{o.position.lerpVectors(r,a,l)})}}tick(e){this.time+=e;for(const[t,i]of this.actors){const{model:s,enemy:r}=i;if(i.death!==null){i.death+=e;const _=Math.min(1,i.death/.28);s.rig.rotation.z=_*.95,s.rig.scale.setScalar(s.bodyScale*(1-_**2)),_>=1&&this.removeActor(t);continue}i.move=Math.min(1,i.move+e*3.6),i.actionTime=Math.min(1,i.actionTime+e*3.1),i.hurt=Math.max(0,i.hurt-e*5.5),i.birth=Math.min(1,i.birth+e*4),s.root.position.lerpVectors(i.origin,i.destination,it.smoothstep(i.move,0,1));const a=Math.sin(this.time*3+r.z)*.018,o=Math.sin(i.move*Math.PI),l=Math.sin(i.actionTime*Math.PI),c=i.action==="leap"?o*.62:0,u=Math.sin(i.hurt*Math.PI),d=i.prepared&&["pouncer","rambeast","colossus"].includes(r.archetype),f=r.archetype==="colossus"?(1-r.hp/r.maxHp)*.065:0;s.rig.position.y=Math.abs(a)+c,s.rig.rotation.x=u*-.13+(d?.13:0)+f,(i.action==="charge"||i.action==="heavyAdvance")&&(s.rig.rotation.x+=o*.17),r.archetype==="artillery"&&i.prepared&&(s.rig.rotation.x-=.23),s.rig.rotation.z=u*.055;const p=s.bodyScale*(.56+.44*i.birth);s.rig.scale.set(p,p*(1+a-(d?.22:0)+(i.action==="summon"?.17*l:0)),p);const v=o*.18+.016;s.limbs.forEach((_,m)=>{_.rotation.x=Math.sin(this.time*6.8+m*2.32)*v}),s.organ.emissiveIntensity=i.prepared?.8+Math.sin(this.time*6)*.35:.34+u}for(let t=this.effects.length-1;t>=0;t--){const i=this.effects[t];i.age+=e,i.age>=i.duration?(Du(i.mesh),this.effects.splice(t,1)):i.update(i.age/i.duration)}}removeActor(e){this.actors.get(e)?.model.dispose(),this.actors.delete(e)}reset(){this.actors.forEach((e,t)=>this.removeActor(t)),this.effects.forEach(e=>Du(e.mesh)),this.effects.length=0,this.fresh=!0,this.selected=null,this.bounds={halfWidth:8,depth:16}}}class Wd{constructor(e){this.host=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setClearColor(527370,1),this.renderer.outputColorSpace=cn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zu,this.renderer.domElement.setAttribute("aria-label","다가오는 감염체와 장전 동작을 보여 주는 3D 전투 화면"),this.host.append(this.renderer.domElement),this.renderer.domElement.addEventListener("pointerup",this.pickEnemy),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.scene.fog=new pa(725262,.044),this.buildEnvironment(),this.buildActors(),this.buildShotEffectPools(),this.presentationDebug&&this.buildPresentationDebug(),this.resize(),window.addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",this.handleVisibilityChange),window.addEventListener("blur",this.handleBlur),window.addEventListener("focus",this.handleFocus),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(this.host)),this.audio.setActive(!this.paused),this.tick()}host;scene=new Np;legacyFloor=new st;labArena;camera=new ln(43,1,.1,100);renderer=new ux({antialias:!0,alpha:!1,powerPreference:"high-performance"});clock=new wm;audio=new gx;enemyActors=[0,1].map(()=>({id:"",model:Gd(),targetZ:-6.1,fallen:!1,special:!1,x:0,posture:""}));firingStance="hip";holdingAim=!1;actorIndex=0;get actor(){return this.enemyActors[this.actorIndex]}get zombieModel(){return this.actor.model}get zombieTargetZ(){return this.actor.targetZ}set zombieTargetZ(e){this.actor.targetZ=e}get zombieFallen(){return this.actor.fallen}set zombieFallen(e){this.actor.fallen=e}get specialThreat(){return this.actor.special}set specialThreat(e){this.actor.special=e}onSelectTarget;pistolModel=Tx();weaponHeatVisual=new Ux(this.pistolModel.materials);magazineModel=Rx();muzzleFlash=new po(16757578,0,7);cartridges=[];muzzleSmokePool=[];casingPool=[];attachmentVisuals={};attachmentVisualIds={};presentationDebug=new URLSearchParams(window.location.search).get("presentationDebug")==="1";debugBounds={grip:new Mn,magazineBody:new Mn,magazineFull:new Mn,magazineBase:new Mn,magazineFeed:new Mn};debugSmokeMarkers=[];debugOverlay;presentationState="대기";lastMagazineDiagnostic="아직 착좌하지 않음";lastSmokeDiagnostic="아직 발사하지 않음";magazineParentingDiagnostic="부모 전환 전";seatedMagazineLocalMatrix;layout=Lu(1280,720);baseAimQuaternion=new et;baseWeaponPosition=new P;elapsed=0;paused=document.hidden;windowBlurred=!1;animationInProgress=!1;resizeObserver;animationFrame=0;prototypeFlash=0;prototypeHeavyKick=!1;shotEffectSequence=0;playbackSpeed=1;firingSpeed=1;destroyed=!1;chamberCheckCleanup;destroy(){this.destroyed=!0,this.labArena?.reset(),this.chamberCheckCleanup?.(),cancelAnimationFrame(this.animationFrame),window.removeEventListener("resize",this.resize),window.visualViewport?.removeEventListener("resize",this.resize),document.removeEventListener("visibilitychange",this.handleVisibilityChange),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("focus",this.handleFocus),this.resizeObserver?.disconnect(),this.renderer.domElement.removeEventListener("pointerup",this.pickEnemy),this.debugOverlay?.remove(),this.audio.setActive(!1),this.scene.traverse(e=>{if(!(e instanceof Ke))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),this.renderer.dispose()}setAudioPreferences(e){this.audio.setPreferences(e)}setPlaybackSpeed(e){this.playbackSpeed=yx(e)}setExploring(e){for(const t of this.enemyActors)t.model.root.visible=!e&&!!t.id;this.pistolModel.root.visible=!e,this.magazineModel.root.visible=!e}isDestroyed(){return this.destroyed}setAttachments(e){for(const i of Object.keys(this.pistolModel.attachmentSockets)){const s=e[i],r=this.attachmentVisuals[i];if(this.attachmentVisualIds[i]!==s&&(r&&this.disposeObject(r),delete this.attachmentVisuals[i],delete this.attachmentVisualIds[i],s)){const a=Ax(s);i==="magazine"?(a.position.y=-.675,this.magazineModel.root.add(a)):this.pistolModel.attachmentSockets[i].add(a),this.attachmentVisuals[i]=a,this.attachmentVisualIds[i]=s}}const t=e.muzzle;this.pistolModel.muzzle.position.x=1.13+(t==="compensator"?.23:t?.38:0)}wait(e){return this.tween(e,()=>{})}setTestDistance(e,t){const i=2+5*Math.log2(1+e);t&&this.resetZombie(i),this.setZombie(i,1,1),this.aimPistolAtTarget(this.getZombieTarget())}setWeaponHeat(e,t=!1){this.weaponHeatVisual.setHeat(e,t)}resetTestScene(e){this.resetTestEffects(),this.setTestDistance(e,!0)}resetTestEffects(){this.prototypeFlash=0,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0;for(const e of[...this.muzzleSmokePool,...this.casingPool])e.active=!1,e.root.visible=!1;this.presentationState="탄창 편집"}showTestShot(e,t=!1,i=0){this.showGunFlash(e,this.getZombieTarget(),t),i>0&&this.animateExplosion(this.getZombieTarget(),i)}showGunFlash(e,t,i){this.presentationState=e,this.aimPistolAtTarget(t),this.prototypeFlash=.14,this.prototypeHeavyKick=i,this.muzzleFlash.intensity=8,this.spawnMuzzleSmoke(),this.ejectShellCasing()}getLabArena(){if(!this.labArena){this.labArena=new zx,this.legacyFloor.visible=!1;for(const e of this.enemyActors)e.model.root.visible=!1;this.scene.add(this.labArena.root),this.scene.fog=new pa(1450017,.027),this.renderer.setClearColor(1450017,1),this.resize()}return this.labArena}resetLabScene(){this.getLabArena().reset(),this.resetTestEffects(),this.resetWeaponPose(),this.setWeaponHeat(0,!0)}setLabEnemies(e,t,i){const s=this.getLabArena();s.sync(e,t,i),t&&this.prototypeFlash<=0&&this.aimPistolAtTarget(s.target(t))}showLabShot(e,t,i=!1,s=0){const r=this.getLabArena();this.showGunFlash(t,r.target(e),i),r.shot(e,this.pistolModel.muzzle.getWorldPosition(new P),s)}showLabAction(e,t){this.labArena?.action(e,t,this.camera.position)}showLabBurst(e){this.labArena?.burst(e)}showTestVictory(){this.zombieFallen=!0,this.zombieModel.root.rotation.z=1.38,this.zombieModel.root.position.y=-.78}setZombie(e,t,i,s="normal",r=!1){this.zombieTargetZ=1.1-e*.72;const a=1+Math.min(i-1,10)*.025;this.zombieModel.root.scale.setScalar(a);const o=this.zombieModel.torso.material,l={contaminator:6771775,groundshaker:5983042,screecher:4018785,shieldCharger:4348268,frenzied:7356985,disruptor:5849966};o.color.setHex(l[s]??3163196),o.emissive.setHex(r?16734986:t<.35?3346701:528650),o.emissiveIntensity=r?.75:.32,this.specialThreat=!!l[s],this.zombieModel.threatHalo.visible=this.specialThreat,this.zombieModel.threatHalo.material.color.setHex(s==="contaminator"?10211914:s==="groundshaker"?16747084:6932479)}setEnemies(e,t,i){for(const[s,r]of this.enemyActors.entries()){const a=e.find(l=>l.lane===s);if(r.model.root.visible=!!a,!a)continue;this.actorIndex=s,r.id!==a.id&&this.resetZombie(a.state.distance),r.id=a.id,this.setZombie(a.state.distance,a.state.hp/a.state.maxHp,1,a.state.type,a.state.ignitedActions>0);const o=fx(a.state);r.posture=a.state.behavior?.phase??"",o&&r.model.threatHalo.material.color.setHex(o.color),r.model.torso.rotation.x=r.posture==="guard"?-.1:r.posture==="windup"?.14:r.posture==="recovery"?.08:0,r.x=i?(s===0?-1:1)*(.78+a.state.distance*.075):0,r.model.root.position.x=r.x,r.model.threatHalo.visible=i&&a.id===t||r.special,i&&a.id===t&&!o&&r.model.threatHalo.material.color.setHex(13172557)}this.actorIndex=Math.max(0,this.enemyActors.findIndex(s=>s.id===t)),this.holdingAim&&!this.animationInProgress&&this.aimPistolAtTarget(this.getZombieTarget())}pickEnemy=e=>{const t=this.renderer.domElement.getBoundingClientRect(),i=new xe((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),s=new Em;if(s.setFromCamera(i,this.camera),this.labArena){const a=this.labArena.pick(s);a&&this.onSelectTarget?.(a);return}const r=this.enemyActors.filter(a=>a.model.root.visible).map(a=>({actor:a,hit:s.intersectObject(a.model.root,!0)[0]})).filter(a=>a.hit).sort((a,o)=>a.hit.distance-o.hit.distance);r[0]&&this.onSelectTarget?.(r[0].actor.id)};async animateEnemyAdvance(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateAdvance(t)}finally{this.actorIndex=i}}}async animateEnemySpawn(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateSpawn(t)}finally{this.actorIndex=i}}}setQuickFiring(e){this.firingSpeed=e?2:1}async animateLoading(e,t=!1){if(this.holdingAim=!1,t){this.audio.prepare(),this.clearCartridges(),this.resetWeaponPose(),this.resetCameraPose(),this.setMagazineRounds(e),this.magazineModel.root.visible=!0,this.magazineModel.roundDisplay.visible=!1,this.attachMagazineAtSeat(),this.aimPistolAtTarget(this.getZombieTarget()),this.animationInProgress=!1,this.presentationState="사격 준비";return}this.presentationState="탄약 삽입",this.animationInProgress=!0,this.audio.prepare(),await this.animateWeaponToReloadPose(),this.clearCartridges();const i=this.magazineModel.root;i.parent!==this.scene&&this.scene.attach(i),this.magazineModel.roundDisplay.visible=!0,this.setMagazineRounds([]),i.visible=!0,await this.animateMagazinePresentation();for(let p=0;p<e.length;p+=1){const v=e[p];if(!v)continue;const _=Iu(v,this.layout.cartridgeScale);_.position.copy(this.layout.magazineLoad).add(new P(.16,.98,.02)),_.rotation.z=-.04,this.scene.add(_),this.cartridges.push(_),await this.gunTween(ft.roundInsert,m=>{const h=this.easeOutBack(m);_.position.y=it.lerp(this.layout.magazineLoad.y+.98,this.layout.magazineLoad.y+.49,h),_.position.x=it.lerp(this.layout.magazineLoad.x+.16,this.layout.magazineLoad.x+.02,h),_.rotation.z=it.lerp(-.04,-.12,h),this.camera.position.y=this.layout.cameraPosition.y-Math.sin(m*Math.PI)*.018}),this.audio.insertRound(v,p),await this.gunWait(ft.roundSettle),_.visible=!1,this.setMagazineRounds(e.slice(0,p+1))}this.camera.position.y=this.layout.cameraPosition.y;const s=i.position.clone();await this.gunTween(ft.magazineInspectMove,p=>{const v=this.easeInOut(p);i.position.lerpVectors(s,this.layout.magazineInspect,v),i.rotation.set(it.lerp(-.04,.015,v),it.lerp(.02,-.08,v),it.lerp(-.12,.035,v))}),await this.gunTween(ft.magazineInspectHold,p=>{this.presentationState="탄창 확인",i.rotation.y=-.08+Math.sin(p*Math.PI)*.11,i.position.y=this.layout.magazineInspect.y+Math.sin(p*Math.PI)*.025});const r=i.position.clone(),a=i.quaternion.clone(),o=this.pistolModel.root.position.clone(),l=this.pistolModel.root.quaternion.clone(),c=new et().setFromEuler(new St(-.02,-.04,-.08)),u=i.scale.x,d=this.layout.pistolScale*this.layout.insertionScaleFactor;if(await this.gunTween(ft.magazineApproach,p=>{this.presentationState="탄창 접근";const v=this.easeInOut(p);this.pistolModel.root.position.lerpVectors(o,this.layout.weaponInsertion,v),pn(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.slerpQuaternions(l,c,v),this.pistolModel.root.scale.setScalar(it.lerp(this.layout.pistolScale,d,v)),this.pistolModel.root.updateMatrixWorld(!0);const _=this.getMagazineInsertionPose(Vn.magazineApproachDistance,d);i.position.lerpVectors(r,_.position,v),i.quaternion.slerpQuaternions(a,_.quaternion,v),i.scale.setScalar(it.lerp(u,d,v))}),this.magazineModel.roundDisplay.visible=!1,await this.gunTween(ft.magazineSeat,p=>{this.presentationState="탄창 착좌",this.pistolModel.root.position.y=this.layout.weaponInsertion.y+Math.sin(p*Math.PI)*.035,pn(this.pistolModel.root.position,this.layout),this.pistolModel.root.updateMatrixWorld(!0);const v=this.getMagazineInsertionPose(it.lerp(Vn.magazineApproachDistance,0,this.easeOutBack(p)),d);i.position.copy(v.position),i.quaternion.copy(v.quaternion)}),this.attachMagazineAtSeat(),this.magazineModel.roundDisplay.visible=!1,!this.isMagazineSeated())throw new Error("탄창이 실제 착좌 기준점에 도달하지 못했습니다.");this.presentationState="탄창 착좌 완료",this.captureMagazineDiagnostic(),this.audio.magazineSeat(),this.presentationDebug&&await this.wait(800),await this.gunWait(ft.magazineSeatingPause),await this.animateChamber();const f=e[0];if(!f)throw new Error("약실 확인에 사용할 탄약이 없습니다.");await this.animateChamberCheck(f),!this.destroyed&&(this.captureMagazineDiagnostic(),await this.animateAimSequence(d),this.clearCartridges(),this.animationInProgress=!1,this.presentationState="사격 준비")}async animateShot(e,t=0){this.presentationState=`발사 · ${bt[e].name}`,this.animationInProgress=!0;const i=bt[e],s=this.getZombieTarget();this.aimPistolAtTarget(s),this.pistolModel.root.updateMatrixWorld(!0);const r=this.createProjectile(e),a=new P;this.pistolModel.muzzle.getWorldPosition(a),r.position.copy(a),this.scene.add(r),this.muzzleFlash.color.setHex(i.color),this.muzzleFlash.intensity=bt[e].recoil>=3?10:7.5,this.spawnMuzzleSmoke(),this.ejectShellCasing(),this.audio.shot(e);const o=Vn.slideTravel*(bt[e].recoil>=3?1.12:1);await this.gunTween(ft.shotTravel,u=>{const d=Math.min(u*1.55,1);r.position.lerpVectors(a,s,d*d),this.pistolModel.slide.position.x=-o*Math.sin(Math.min(u*2.2,1)*Math.PI);const f=Math.sin(Math.min(u*1.7,1)*Math.PI),p=new et().setFromAxisAngle(new P(0,0,1),Vn.weaponRecoil*f),v=new P(1,0,0).applyQuaternion(this.baseAimQuaternion);this.pistolModel.root.quaternion.copy(this.baseAimQuaternion).multiply(p),this.pistolModel.root.position.copy(this.baseWeaponPosition).addScaledVector(v,-.075*f),pn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.camera.position.x=Math.sin(u*Math.PI*7)*Vn.cameraShake*(1-u),this.muzzleFlash.intensity=8*Math.max(0,1-u*4)}),this.disposeObject(r),this.audio.impact(e),t>0&&this.audio.explosion(),await Promise.all([this.animateImpact(e,s),this.animateHitReaction(e),...t>0?[this.animateExplosion(s,t)]:[]]);const l=this.pistolModel.root.position.clone(),c=this.pistolModel.root.quaternion.clone();await this.gunTween(ft.shotSettle,u=>{const d=this.easeInOut(u);this.pistolModel.root.position.lerpVectors(l,this.baseWeaponPosition,d),pn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(c,this.baseAimQuaternion,d)}),this.camera.position.x=this.layout.cameraPosition.x,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0,this.animationInProgress=!1,this.presentationState="발사 후 연기 잔류"}async animateMagazineDiscard(){this.holdingAim=!1,this.presentationState="탄창 배출",this.animationInProgress=!0;const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0),e.parent!==this.scene&&this.scene.attach(e),this.magazineModel.roundDisplay.visible=!1;const t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=t.clone().add(new P(-.04,-.18,.12)),a=i.clone().multiply(new et().setFromEuler(new St(.06,.02,-.08)));this.audio.magazineRelease(),await this.gunTween(ft.magazineRelease,c=>{const u=this.easeInOut(c);e.position.lerpVectors(t,r,u),e.quaternion.slerpQuaternions(i,a,u)}),this.presentationState="탄창 폐기";const o=r.clone().add(new P(-.72,-.82,.62)),l=a.clone().multiply(new et().setFromEuler(new St(1.35,-.28,-.72)));await this.gunTween(ft.magazineDiscard,c=>{const u=c*c;e.position.lerpVectors(r,o,u),e.quaternion.slerpQuaternions(a,l,c),e.scale.setScalar(it.lerp(s,s*.9,c))}),e.visible=!1,e.position.copy(this.layout.magazineLoad),e.rotation.set(-.04,.02,-.12),e.scale.setScalar(this.layout.magazineScale),this.setMagazineRounds([]),await this.animateWeaponToReloadPose(),this.animationInProgress=!1,this.presentationState="탄창 폐기 완료"}async animateAdvance(e){this.audio.growl(),await this.animateDistanceChange(e)}async animateDistanceChange(e){const t=this.zombieModel.root.position.z,i=1.1-e*.72;await this.tween(ft.advance,s=>{this.zombieModel.root.position.z=it.lerp(t,i,this.easeInOut(s)),this.zombieModel.root.position.x=this.actor.x+Math.sin(s*Math.PI*4)*.07}),this.zombieModel.root.position.x=this.actor.x,this.zombieTargetZ=i}async animateReacquisition(e,t=1){this.presentationState="재조준",this.animationInProgress=!0;const i=(e?1:.25)*t,s=this.baseWeaponPosition.clone(),r=s.clone().add(new P(-.025-i*.025,.015,0)),a=this.baseAimQuaternion.clone().multiply(new et().setFromAxisAngle(new P(0,0,1),Vn.weaponRecoil*(.18+i*.22))),o=bx(e?2:0);this.pistolModel.root.position.copy(r),this.pistolModel.root.quaternion.copy(a),await this.gunTween(o,l=>{const c=this.easeInOut(l);this.pistolModel.root.position.lerpVectors(r,s,c),pn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(a,this.baseAimQuaternion,c)}),this.animationInProgress=!1,this.presentationState="재조준 완료"}async animateDeath(){this.zombieFallen=!0,this.audio.death(),await this.tween(ft.death,e=>{const t=this.easeInOut(e);this.zombieModel.root.rotation.z=t*1.38,this.zombieModel.root.rotation.x=t*-.25,this.zombieModel.root.position.y=-t*.78,this.zombieModel.leftArm.rotation.x=.9-t*.8,this.zombieModel.rightArm.rotation.x=1.05-t*1.05})}async animateSpawn(e){this.zombieFallen=!0;const t=this.zombieModel.root;t.visible=!0,t.rotation.set(0,0,0),t.position.set(this.actor.x,-.9,1.1-e*.72),await this.tween(ft.spawn,i=>{t.position.y=it.lerp(-.9,0,this.easeOutBack(i))}),this.zombieTargetZ=t.position.z,this.zombieFallen=!1}resetZombie(e){this.zombieTargetZ=1.1-e*.72,this.zombieFallen=!1,this.zombieModel.root.visible=!0,this.zombieModel.root.rotation.set(0,0,0),this.zombieModel.root.position.set(0,0,this.zombieTargetZ),this.zombieModel.leftArm.rotation.x=.9,this.zombieModel.rightArm.rotation.x=1.05}buildActors(){for(const t of this.enemyActors)t.model.root.position.z=t.targetZ,t.model.root.visible=!1,this.scene.add(t.model.root);this.pistolModel.root.position.copy(this.layout.weaponRest),this.pistolModel.root.rotation.set(-.02,-.04,-.08);const e=new po(14741223,2.2,4.5);e.position.set(.2,1.25,1.2),this.pistolModel.root.add(e),this.muzzleFlash.position.set(0,0,0),this.pistolModel.muzzle.add(this.muzzleFlash),this.scene.add(this.pistolModel.root),this.scene.add(this.magazineModel.root),this.attachMagazineAtSeat()}buildEnvironment(){this.scene.add(this.legacyFloor),this.scene.add(new Rd(10401701,526856,1.3));const e=new Ld(14155745,2.35);e.position.set(-3,7,4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const t=new po(9240402,1.5,16);t.position.set(2.5,1.8,-5),this.scene.add(t);const i=new tt({color:1054483,roughness:.95,metalness:.05}),s=new Ke(new Ui(28,35),i);s.rotation.x=-Math.PI/2,s.position.set(0,-.9,-5),s.receiveShadow=!0,this.legacyFloor.add(s);const r=new Lt({color:2372907,transparent:!0,opacity:.68});for(let c=0;c<8;c+=1){const u=new Ke(new Ui(.025,18),r);u.rotation.x=-Math.PI/2,u.position.set((c-3.5)*1.4,-.892,-6),this.legacyFloor.add(u)}for(let c=0;c<12;c+=1){const u=new Ke(new Ui(12,.018),r);u.rotation.x=-Math.PI/2,u.position.set(0,-.89,2-c*1.5),this.legacyFloor.add(u)}const a=new tt({color:1054740,roughness:1}),o=new Ke(new ot(.3,5,24),a);o.position.set(-5.6,1.4,-5);const l=o.clone();l.position.x=5.6,this.legacyFloor.add(o,l)}async animateChamber(){const e=this.pistolModel.slide;this.presentationState="슬라이드 후퇴",this.audio.slidePull(),await this.gunTween(ft.slidePull,t=>{e.position.x=it.lerp(0,-.34,this.easeInOut(t))}),await this.gunWait(ft.slideHold),this.presentationState="슬라이드 후방 정지",this.audio.slideRelease(),this.presentationState="슬라이드 전진",await this.gunTween(ft.slideRelease,t=>{e.position.x=it.lerp(-.34,0,this.easeOutBack(t))}),e.position.x=0}async animateChamberCheck(e){const t=this.pistolModel.root,i=this.pistolModel.slide,s=t.position.clone(),r=t.quaternion.clone(),a=t.scale.clone(),o=i.position.clone(),l=this.camera.position.clone(),c=this.camera.quaternion.clone(),u=s.clone().add(new P(this.layout.mode==="portrait"?-.16:-.18,this.layout.mode==="portrait"?.18:.16,this.layout.mode==="portrait"?.72:.34));pn(u,this.layout);const d=r.clone().multiply(new et().setFromEuler(new St(.32,-.065,.045))),f=Iu(e,.62);f.name="chamberedRoundInspection",f.rotation.z=-Math.PI/2,this.pistolModel.chamberRoundSeat.add(f);let p=!1;const v=()=>{p||(p=!0,t.position.copy(s),t.quaternion.copy(r),t.scale.copy(a),i.position.copy(o),this.camera.position.copy(l),this.camera.quaternion.copy(c),this.disposeObject(f),this.chamberCheckCleanup===v&&(this.chamberCheckCleanup=void 0))};this.chamberCheckCleanup=v;try{if(this.presentationState="약실 확인",await this.gunTween(ft.chamberCheckMove,_=>{if(p)return;const m=this.easeInOut(_);t.position.lerpVectors(s,u,m),t.quaternion.slerpQuaternions(r,d,m),i.position.x=it.lerp(o.x,-Vn.chamberCheckSlideTravel,m)}),p||(await this.gunWait(ft.chamberCheckHold),p))return;await this.gunTween(ft.chamberCheckReturn,_=>{if(p)return;const m=this.easeInOut(_);t.position.lerpVectors(u,s,m),t.quaternion.slerpQuaternions(d,r,m),i.position.x=it.lerp(-Vn.chamberCheckSlideTravel,o.x,m)})}finally{v()}}resetCameraPose(){this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget)}async animateMagazinePresentation(){const e=this.magazineModel.root,t=this.layout.magazineLoad.clone(),i=t.clone().add(new P(-.32,-.78,.16)),s=new et().setFromEuler(new St(-.04,.02,-.12)),r=s.clone().multiply(new et().setFromEuler(new St(-.08,.08,-.24)));e.position.copy(i),e.quaternion.copy(r),e.scale.setScalar(this.layout.magazineScale*.9),this.presentationState="탄창 꺼내기",await this.gunTween(ft.magazinePresent,a=>{const o=this.easeOutBack(a);e.position.lerpVectors(i,t,o),e.quaternion.slerpQuaternions(r,s,o),e.scale.setScalar(it.lerp(this.layout.magazineScale*.9,this.layout.magazineScale,o))}),e.position.copy(t),e.quaternion.copy(s),e.scale.setScalar(this.layout.magazineScale)}async animateAimSequence(e){const t=this.pistolModel.root,i=t.position.clone(),s=t.quaternion.clone(),r=t.scale.x,a=this.getZombieTarget();t.scale.setScalar(this.layout.pistolScale),this.aimPistolAtTarget(a);const o=this.baseWeaponPosition.clone(),l=this.baseAimQuaternion.clone();t.position.copy(i),t.quaternion.copy(s),t.scale.setScalar(r);const c=o.clone().add(new P(-.09,.075,.035));pn(c,this.layout,this.baseWeaponPosition);const u=l.clone().multiply(new et().setFromEuler(new St(0,-.025,.055)));this.presentationState="대략 조준",await this.gunTween(ft.roughAim,d=>{const f=this.easeInOut(d);t.position.lerpVectors(i,c,f),pn(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(s,u,f),t.scale.setScalar(it.lerp(e,this.layout.pistolScale,f)),this.camera.position.copy(this.layout.cameraPosition).add(new P(-.025*Math.sin(f*Math.PI),.014*Math.sin(f*Math.PI),-.035*Math.sin(f*Math.PI))),this.camera.lookAt(this.layout.cameraTarget)}),this.presentationState="정밀 조준",await this.gunTween(ft.preciseAim,d=>{const f=this.easeInOut(d);t.position.lerpVectors(c,o,f),pn(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(u,l,f);const p=1-f;this.camera.position.copy(this.layout.cameraPosition).add(new P(-.018*p,.008*p,-.025*p)),this.camera.lookAt(this.layout.cameraTarget)}),this.aimPistolAtTarget(a),this.resetCameraPose()}buildShotEffectPools(){for(let e=0;e<Vt.smokePoolSize;e+=1){const t=new st;t.name=`muzzleSmoke${e}`;const i=new Xn(1,6,5),s=new Lt({color:14870756,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),r=[new P(0,0,0),new P(.62,.35,.28),new P(1.05,.8,-.24)];for(let a=0;a<r.length;a+=1){const o=new Ke(i,s);o.renderOrder=20,o.position.copy(r[a]??new P),o.scale.setScalar(1-a*.18),t.add(o)}t.visible=!1,this.scene.add(t),this.muzzleSmokePool.push({root:t,material:s,velocity:new P,age:0,baseScale:1,active:!1})}for(let e=0;e<Vt.casingPoolSize;e+=1){const t=new st,i=new tt({color:13082699,roughness:.3,metalness:.82,transparent:!0}),s=new tt({color:3747096,roughness:.48,metalness:.45,transparent:!0}),r=new Ke(new Yt(.043,.048,.18,8),i),a=new Ke(new Yt(.054,.054,.018,8),i),o=new Ke(new Yt(.034,.034,.006,8),s);a.position.y=-.096,o.position.y=.093,r.castShadow=!0,a.castShadow=!0,t.add(r,a,o),t.visible=!1,this.scene.add(t),this.casingPool.push({root:t,materials:[i,s],velocity:new P,angularVelocity:new P,age:0,active:!1})}}buildPresentationDebug(){const e=document.createElement("pre");e.className="presentation-debug",e.dataset.testid="presentation-debug",e.setAttribute("aria-label","프레젠테이션 진단 정보"),this.host.append(e),this.debugOverlay=e;const t=(s,r,a)=>{const o=new Lt({color:a,depthTest:!1,toneMapped:!1}),l=new Ke(r,o);l.userData.presentationDebug=!0,l.renderOrder=1e3,s.add(l)};t(this.pistolModel.magazineSeatAnchor,new di(.085,.018,8,20),65365),t(this.magazineModel.magazineInsertAnchor,new Xc(.055),16719925),t(this.pistolModel.muzzle,new Xn(.052,10,8),65535),t(this.pistolModel.ejectionPort,new ot(.085,.085,.085),16776960),t(this.pistolModel.root,new Am(.25).geometry,16777215),t(this.magazineModel.root,new Bi(.048,0),16743167);const i=[65365,16719925,16743167,5609983,16750848];Object.values(this.debugBounds).forEach((s,r)=>{const a=new Tm(s,i[r]??16777215);a.userData.presentationDebug=!0,a.renderOrder=999;const o=a.material;o.depthTest=!1,o.transparent=!0,o.opacity=.82,this.scene.add(a)});for(let s=0;s<this.muzzleSmokePool.length;s+=1){const r=new Ke(new Xn(.07,8,6),new Lt({color:16711935,depthTest:!1,toneMapped:!1}));r.name=`smokeDebugMarker${s}`,r.userData.presentationDebug=!0,r.visible=!1,r.renderOrder=1001,this.scene.add(r),this.debugSmokeMarkers.push(r)}}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}isDescendantOf(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parent}return!1}measureVisibleBounds(e,t){this.scene.updateMatrixWorld(!0);const i=new Mn().makeEmpty(),s=t?t.matrixWorld.clone().invert():void 0;return e.traverse(r=>{if(!(r instanceof Ke)||r.userData.presentationDebug||!this.isEffectivelyVisible(r))return;r.geometry.computeBoundingBox();const a=r.geometry.boundingBox;if(a)for(const o of[a.min.x,a.max.x])for(const l of[a.min.y,a.max.y])for(const c of[a.min.z,a.max.z]){const u=new P(o,l,c).applyMatrix4(r.matrixWorld);s&&u.applyMatrix4(s),i.expandByPoint(u)}}),i}formatVector(e){return`${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)}`}formatBounds(e){return e.isEmpty()?"표시 안 됨":`X[${e.min.x.toFixed(3)}, ${e.max.x.toFixed(3)}] Y[${e.min.y.toFixed(3)}, ${e.max.y.toFixed(3)}] Z[${e.min.z.toFixed(3)}, ${e.max.z.toFixed(3)}]`}captureMagazineDiagnostic(){const e=this.measureVisibleBounds(this.pistolModel.gripBody,this.pistolModel.grip),t=this.measureVisibleBounds(this.magazineModel.body,this.pistolModel.grip),i=this.measureVisibleBounds(this.magazineModel.root,this.pistolModel.grip),s=this.measureVisibleBounds(this.magazineModel.basePlate,this.pistolModel.grip),r=this.measureVisibleBounds(this.magazineModel.feedEnd,this.pistolModel.grip),a=Math.max(0,e.min.y-t.min.y),o=t.getCenter(new P).x-e.getCenter(new P).x,l=t.getCenter(new P).z-e.getCenter(new P).z,c=[];this.scene.traverse(u=>{u.name==="magazineRoot"&&c.push(u)}),this.lastMagazineDiagnostic=[`손잡이 축 손잡이 ${this.formatBounds(e)}`,`손잡이 축 탄창 몸체 ${this.formatBounds(t)}`,`손잡이 축 탄창 전체 ${this.formatBounds(i)}`,`손잡이 축 바닥판 ${this.formatBounds(s)}`,`손잡이 축 급탄부 ${this.formatBounds(r)}`,`몸체 하단 돌출 ${a.toFixed(4)} · 중심 X/Z 오차 ${o.toFixed(4)}/${l.toFixed(4)}`,`${this.magazineParentingDiagnostic} · 슬라이드 중 상대 변형 ${this.getSeatedMagazineLocalDrift()}`,`월드 손잡이 ${this.formatBounds(this.measureVisibleBounds(this.pistolModel.gripBody))}`,`월드 탄창 몸체 ${this.formatBounds(this.measureVisibleBounds(this.magazineModel.body))}`,`탄창 UUID ${this.magazineModel.root.uuid} · 장면 내 magazineRoot ${c.length}개`].join(`
`)}captureSmokeDiagnostic(e){this.scene.updateMatrixWorld(!0);const t=e.root.getWorldPosition(new P),i=t.clone().project(this.camera),s=this.renderer.domElement.clientWidth,r=this.renderer.domElement.clientHeight,a=(i.x*.5+.5)*s,o=(-i.y*.5+.5)*r,l=this.camera.position.distanceTo(t),c=r/(2*Math.tan(it.degToRad(this.camera.fov)/2)*Math.max(l,.001)),u=e.root.scale.x*2*c;this.lastSmokeDiagnostic=[`월드 ${this.formatVector(t)}`,`NDC ${this.formatVector(i)} · 화면 ${a.toFixed(1)}, ${o.toFixed(1)} px`,`추정 지름 ${u.toFixed(1)} px · 불투명도 ${e.material.opacity.toFixed(3)} · 나이 ${(e.age*1e3).toFixed(0)} ms`,`활성 장면 하위 ${this.isDescendantOf(e.root,this.scene)} · 유효 표시 ${this.isEffectivelyVisible(e.root)} · 카메라 레이어 ${!!(e.root.layers.mask&this.camera.layers.mask)}`].join(`
`)}updatePresentationDebug(){if(!this.presentationDebug||!this.debugOverlay)return;this.debugBounds.grip.copy(this.measureVisibleBounds(this.pistolModel.gripBody)),this.debugBounds.magazineBody.copy(this.measureVisibleBounds(this.magazineModel.body)),this.debugBounds.magazineFull.copy(this.measureVisibleBounds(this.magazineModel.root)),this.debugBounds.magazineBase.copy(this.measureVisibleBounds(this.magazineModel.basePlate)),this.debugBounds.magazineFeed.copy(this.measureVisibleBounds(this.magazineModel.feedEnd));const e=this.pistolModel.magazineSeatAnchor.getWorldPosition(new P),t=this.magazineModel.magazineInsertAnchor.getWorldPosition(new P),i=this.pistolModel.magazineSeatAnchor.getWorldQuaternion(new et),s=this.magazineModel.magazineInsertAnchor.getWorldQuaternion(new et);let r=0,a;this.muzzleSmokePool.forEach((o,l)=>{const c=this.debugSmokeMarkers[l];c&&(c.visible=o.active,o.active&&c.position.copy(o.root.position)),o.active&&(r+=1,a??=o)}),a&&a.age<.08&&this.captureSmokeDiagnostic(a),this.debugOverlay.dataset.enemyDepth=this.zombieModel.root.position.z.toFixed(3),this.debugOverlay.textContent=["프레젠테이션 진단 모드","초록 고리=착좌 · 빨강 팔면체=삽입 · 청록=총구 · 노랑=배출구 · 자홍=연기",`상태 ${this.presentationState}`,`앵커 거리 ${e.distanceTo(t).toFixed(5)} · 회전차 ${it.radToDeg(i.angleTo(s)).toFixed(3)}°`,`탄창 부모 ${this.magazineModel.root.parent?.name||"(이름 없음)"} · 활성 연기 ${r}`,"","[최근 착좌 측정]",this.lastMagazineDiagnostic,"","[최근 연기 측정]",this.lastSmokeDiagnostic].join(`
`)}spawnMuzzleSmoke(){const e=this.muzzleSmokePool.find(l=>!l.active)??this.muzzleSmokePool[0];if(!e)return;const t=new P,i=new et,s=new P;this.pistolModel.muzzle.getWorldPosition(t),this.pistolModel.muzzle.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.07),a=new P(1,0,0).applyQuaternion(i).normalize(),o=new P(0,0,1).applyQuaternion(i).normalize();e.root.position.copy(t).addScaledVector(a,Vt.smokeMuzzleOffset*s.x),e.root.quaternion.copy(i),e.velocity.copy(a).multiplyScalar(Vt.smokeForwardSpeed).addScaledVector(new P(0,1,0),Vt.smokeUpSpeed).addScaledVector(o,Vt.smokeOutwardSpeed+r),e.baseScale=Math.max(s.x,.72)*Vt.smokeInitialScale,e.root.scale.setScalar(e.baseScale),e.material.opacity=Vt.smokeInitialOpacity,e.age=0,e.active=!0,e.root.visible=!0}ejectShellCasing(){const e=this.casingPool.find(o=>!o.active)??this.casingPool[0];if(!e)return;const t=new P,i=new et,s=new P;this.pistolModel.ejectionPort.getWorldPosition(t),this.pistolModel.ejectionPort.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.12),a=new P(-.28+r*.35,Vt.casingUpSpeed+r,Vt.casingOutwardSpeed+r*.45);e.root.position.copy(t),e.root.quaternion.copy(i).multiply(new et().setFromEuler(new St(r,0,r*.6))),e.root.scale.setScalar(Math.max(s.x,.72)*Vt.casingScale),e.velocity.copy(a.applyQuaternion(i)),e.angularVelocity.set(10.5+r*8,15.5-r*7,8.5+r*5),e.materials.forEach(o=>{o.opacity=1}),e.age=0,e.active=!0,e.root.visible=!0,this.shotEffectSequence+=1}effectVariation(e,t){return Math.sin((e+1)*12.9898)*t}updateShotEffects(e){const t=e*this.playbackSpeed*this.firingSpeed;for(const i of this.muzzleSmokePool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Vt.smokeLifetime/1e3),1);i.root.position.addScaledVector(i.velocity,t),i.root.scale.setScalar(i.baseScale*(1+Vt.smokeExpansion*this.easeInOut(s)));const r=it.clamp((s-Vt.smokeFadeDelay)/(1-Vt.smokeFadeDelay),0,1);i.material.opacity=Vt.smokeInitialOpacity*Math.pow(1-r,1.25),s>=1&&(i.active=!1,i.root.visible=!1)}for(const i of this.casingPool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Vt.casingLifetime/1e3),1);i.velocity.y-=Vt.casingGravity*t,i.root.position.addScaledVector(i.velocity,t),i.root.rotateX(i.angularVelocity.x*t),i.root.rotateY(i.angularVelocity.y*t),i.root.rotateZ(i.angularVelocity.z*t);const r=it.clamp((1-s)*5,0,1);i.materials.forEach(a=>{a.opacity=r}),s>=1&&(i.active=!1,i.root.visible=!1)}}createProjectile(e){const t=new st,i=bt[e].color,s=bt[e].recoil>=3?.065:.042,r=new Ke(new Xn(s,7,7),new Lt({color:i}));if(t.add(r),bt[e].actionShock>0||bt[e].wound>0){const a=new Ke(new Yt(s*.35,s,bt[e].actionShock>0?.85:.42,6),new Lt({color:i,transparent:!0,opacity:.68}));a.rotation.x=Math.PI/2,a.position.z=.3,t.add(a)}return t}async animateExplosion(e,t){const i=new st;i.position.copy(e);const s=new Lt({color:16755778,transparent:!0,opacity:.8,depthWrite:!1}),r=new Ke(new Xn(.2,16,12),s),a=new Lt({color:16766603,transparent:!0,opacity:1,side:bn,depthWrite:!1}),o=new Ke(new Ra(.26,.32,32),a);o.quaternion.copy(this.camera.quaternion),i.add(r,o),this.scene.add(i);const l=1+Math.min(2,t/8);await this.gunTween(360,c=>{r.scale.setScalar(1+c*l*3),o.scale.setScalar(1+c*l*5),s.opacity=.8*(1-c)**2,a.opacity=1-c}),this.disposeObject(i)}async animateImpact(e,t){const i=new st;i.position.copy(t);const s=bt[e].color,r=bt[e].recoil>=3?7:bt[e].wound>0?5:3,a=[];for(let o=0;o<r;o+=1){const l=bt[e].wound>0?new Xn(.045,5,4):new qc(.04),c=new Lt({color:s,transparent:!0,opacity:.9}),u=new Ke(l,c);u.userData.direction=new P(Math.cos(o*2.4),Math.sin(o*1.8),Math.sin(o)*.4).normalize(),a.push(u),i.add(u)}this.scene.add(i),await this.gunTween(ft.impact,o=>{for(const l of a){const c=l.userData.direction;l.position.copy(c).multiplyScalar(o*(bt[e].recoil>=3?.42:.25)),l.material.opacity=1-o}}),this.disposeObject(i)}async animateHitReaction(e){const t=Vn.hitLean*(bt[e].recoil>=3?1.5:1);await this.gunTween(ft.hitReaction,i=>{const s=Math.sin(i*Math.PI);this.zombieModel.root.rotation.z=s*t,this.zombieModel.root.position.x=this.actor.x-s*t,this.zombieModel.head.rotation.x=s*.12}),this.zombieModel.root.rotation.z=0,this.zombieModel.root.position.x=this.actor.x,this.zombieModel.head.rotation.x=0}clearCartridges(){for(const e of this.cartridges)this.disposeObject(e);this.cartridges.length=0}setMagazineRounds(e){for(let t=0;t<this.magazineModel.witnessRounds.length;t+=1){const i=this.magazineModel.witnessRounds[t],s=e[t];if(!i||(i.visible=!!s,!s))continue;const r=i.material;r.color.setHex(bt[s].color),r.emissive.setHex(bt[s].color),r.emissiveIntensity=bt[s].wound>0?.32:.12,i.userData.ammoType=s,i.userData.sequenceIndex=t}}getMagazineInsertionPose(e,t){this.pistolModel.root.updateMatrixWorld(!0),this.magazineModel.magazineInsertAnchor.updateMatrix();const i=new P,s=new et;this.pistolModel.magazineSeatAnchor.getWorldPosition(i),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(s);const r=new P(0,-1,0).applyQuaternion(s);i.addScaledVector(r,e*t);const o=new gt().compose(i,s,new P(t,t,t)).multiply(this.magazineModel.magazineInsertAnchor.matrix.clone().invert()),l=new P,c=new P;return o.decompose(l,s,c),{position:l,quaternion:s}}attachMagazineAtSeat(){const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0);const t=e.getWorldPosition(new P),i=e.getWorldQuaternion(new et);this.pistolModel.magazineSeatAnchor.attach(e),this.magazineModel.magazineInsertAnchor.updateMatrix(),this.magazineModel.magazineInsertAnchor.matrix.clone().invert().decompose(e.position,e.quaternion,e.scale),this.pistolModel.root.updateMatrixWorld(!0);const r=e.getWorldPosition(new P),a=e.getWorldQuaternion(new et);this.magazineParentingDiagnostic=`부모 전환 위치 점프 ${t.distanceTo(r).toFixed(6)} · 회전 점프 ${it.radToDeg(i.angleTo(a)).toFixed(6)}°`,this.seatedMagazineLocalMatrix=e.matrix.clone()}getSeatedMagazineLocalDrift(){if(!this.seatedMagazineLocalMatrix)return"측정 전";this.magazineModel.root.updateMatrix();const e=new P,t=new et,i=new P,s=new P,r=new et,a=new P;return this.magazineModel.root.matrix.decompose(e,t,i),this.seatedMagazineLocalMatrix.decompose(s,r,a),`${e.distanceTo(s).toFixed(6)} / ${it.radToDeg(t.angleTo(r)).toFixed(6)}° / ${i.distanceTo(a).toFixed(6)}`}isMagazineSeated(){if(this.magazineModel.root.parent!==this.pistolModel.magazineSeatAnchor)return!1;const e=new P,t=new P,i=new et,s=new et;return this.pistolModel.magazineSeatAnchor.getWorldPosition(e),this.magazineModel.magazineInsertAnchor.getWorldPosition(t),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(i),this.magazineModel.magazineInsertAnchor.getWorldQuaternion(s),e.distanceToSquared(t)<1e-6&&i.angleTo(s)<1e-6&&this.magazineModel.root.scale.distanceToSquared(new P(1,1,1))<1e-6}getZombieTarget(){return this.labArena?this.labArena.target():this.zombieModel.root.position.clone().add(new P(0,1.05,.15))}aimPistolAtTarget(e){const t=this.pistolModel.root;if(this.holdingAim=!0,this.firingStance==="aimed"){const i=this.layout.cameraPosition,r=(this.layout.weaponAim.z-i.z)/(e.z-i.z);t.position.lerpVectors(i,e,r),t.position.y-=.85*this.layout.pistolScale}else t.position.copy(this.layout.weaponAim);t.quaternion.copy(pc(t.position,e));for(let i=0;i<4;i+=1){t.updateMatrixWorld(!0);const s=new P;this.pistolModel.muzzle.getWorldPosition(s);const r=new P(1,0,0).applyQuaternion(t.quaternion).normalize(),a=e.clone().sub(s).normalize(),o=new et().setFromUnitVectors(r,a);t.quaternion.premultiply(o).normalize()}t.updateMatrixWorld(!0),this.baseAimQuaternion.copy(t.quaternion),this.baseWeaponPosition.copy(t.position)}disposeObject(e){e.removeFromParent(),e.traverse(t=>{if(!(t instanceof Ke))return;t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.dispose())})}resetWeaponPose(){this.holdingAim=!1,this.chamberCheckCleanup?.(),this.pistolModel.root.position.copy(this.layout.weaponRest),pn(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.setFromEuler(new St(-.02,-.04,-.08)),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.pistolModel.slide.position.set(0,0,0)}async animateWeaponToReloadPose(){const e=this.pistolModel.root,t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=new et().setFromEuler(new St(-.02,-.04,-.08));t.distanceToSquared(this.layout.weaponRest)<1e-6&&i.angleTo(r)<1e-4&&Math.abs(s-this.layout.pistolScale)<1e-4||(this.presentationState="재장전 자세 전환",await this.gunTween(ft.weaponReloadTransition,o=>{const l=this.easeInOut(o);e.position.lerpVectors(t,this.layout.weaponRest,l),pn(e.position,this.layout),e.quaternion.slerpQuaternions(i,r,l),e.scale.setScalar(it.lerp(s,this.layout.pistolScale,l))})),this.resetWeaponPose()}resize=()=>{if(this.destroyed)return;const e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;const i=Sx(),s=Hd(i.width,i.height);this.layout=Lu(e,t,s),this.labArena&&(this.layout.pistolScale*=.76,this.layout.cameraPosition.y=2.75,this.layout.cameraTarget.y=.64),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.camera.aspect=Math.max(e,1)/Math.max(t,1),this.camera.fov=this.layout.cameraFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.labArena?.resize(this.camera),Ex(this.layout,this.camera,this.pistolModel.stageAnchor.position,this.magazineModel.stageAnchor.position,this.getZombieTarget(),this.labArena?{...Vd,weaponAim:{x:.82,y:.95},weaponRest:{x:.82,y:.95}}:void 0),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.magazineModel.root.scale.setScalar(this.magazineModel.root.parent===this.pistolModel.magazineSeatAnchor?1:this.layout.magazineScale),this.animationInProgress||(this.holdingAim?this.aimPistolAtTarget(this.getZombieTarget()):this.pistolModel.root.position.copy(this.layout.weaponRest)),pn(this.pistolModel.root.position,this.layout,this.holdingAim?this.baseWeaponPosition:this.layout.weaponAim),this.renderer.setSize(e,t,!1)};handleVisibilityChange=()=>{this.updateActivity()};handleBlur=()=>{this.windowBlurred=!0,this.updateActivity()};handleFocus=()=>{this.windowBlurred=!1,this.updateActivity()};updateActivity(){this.paused=document.hidden||this.windowBlurred,this.audio.setActive(!this.paused),this.clock.getDelta()}tick=()=>{if(this.destroyed)return;const e=Math.min(this.clock.getDelta(),.05);if(this.paused||!this.host.isConnected){this.animationFrame=requestAnimationFrame(this.tick);return}if(this.elapsed+=e,this.updateShotEffects(e),this.labArena?.tick(e),this.weaponHeatVisual.update(e),this.prototypeFlash>0){this.prototypeFlash=Math.max(0,this.prototypeFlash-e);const t=this.prototypeFlash/.14;this.muzzleFlash.intensity=8*t,this.pistolModel.slide.position.x=-.34*t*(this.prototypeHeavyKick?1.12:1)}this.updatePresentationDebug();for(const t of this.enemyActors){const i=t.model;if(!t.fallen){i.root.position.y=Math.sin(this.elapsed*2.35)*.032;const s=Math.sin(this.elapsed*3.1)*.16;if(i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,i.leftArm.rotation.z=-.08+s*.35,i.rightArm.rotation.z=.08-s*.35,t.posture&&(i.leftArm.rotation.x=t.posture==="guard"?1.55:t.posture==="recovery"?.35:1.1,i.rightArm.rotation.x=t.posture==="guard"?1.65:t.posture==="recovery"?.4:1.25),i.head.rotation.y=Math.sin(this.elapsed*1.45)*.045,i.threatHalo.visible){const r=1+Math.sin(this.elapsed*4.2)*.055;i.threatHalo.scale.setScalar(r),i.threatHalo.rotation.z=this.elapsed*.18}}i.root.position.z+=(t.targetZ-i.root.position.z)*Math.min(e*4,1)}this.renderer.render(this.scene,this.camera),this.animationFrame=requestAnimationFrame(this.tick)};tween(e,t,i=()=>this.firingSpeed){return new Promise(s=>{let r=0,a=performance.now();const o=l=>{if(this.destroyed){s();return}const c=Math.min(Math.max(l-a,0),50);a=l,this.paused||(r+=c*i());const u=Math.min(r/e,1);t(u),u<1?requestAnimationFrame(o):s()};requestAnimationFrame(o)})}gunTween(e,t){return this.tween(e,t,()=>this.playbackSpeed*this.firingSpeed)}gunWait(e){return this.gunTween(e,()=>{})}easeInOut(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}easeOutBack(e){return 1+(1.32+1)*Math.pow(e-1,3)+1.32*Math.pow(e-1,2)}}const $d={damageMultiplierPerPoint:.01,turnCoolingRate:.5},mc={radius:1,consumption:.5};function gc(n){return 100+n*($d.damageMultiplierPerPoint*100)}function Kc(n){return gc(n)/100}const Qc=Object.freeze({halfWidth:8,depth:16,neighborRadius:3}),ci=4,Xd=.15;function va(n){const e=n.reduce((t,i)=>Math.max(t,i.order),0);return Number.isSafeInteger(e+1)?e+1:([...n].sort((t,i)=>t.order-i.order).forEach((t,i)=>{t.order=i+1}),n.length+1)}const Ox={approach:1,advance:1,preparation:1,summonHp:35,burstDamage:32,burstRadius:3.2};function Si(n,e,t,i={}){return Object.freeze({name:n,hp:e,footprint:t,contact:0,stats:Object.freeze({...Ox,...i})})}const Ft=Object.freeze({remnant:Si("잔존자",90,.4),pouncer:Si("도약수",60,.52,{advance:3}),rambeast:Si("충각수",325,.72,{approach:.8,advance:3.3}),burstSac:Si("파열낭",45,.46,{approach:.7}),artillery:Si("포격체",100,.66,{approach:0,preparation:3}),broodmother:Si("무덤어미",350,1,{approach:.6}),colossus:Si("성채수",2e3,1.4,{approach:.5,advance:2.5,preparation:2})}),Kn=n=>({...Ft[n.archetype].stats,...n.overrides});function Bx(n){const e=n.halfWidth*2,t=Math.hypot(e,n.depth),i=2*Ft.remnant.footprint;return e>=i&&n.depth>=i&&Number.isSafeInteger(Math.ceil(t*100))&&Number.isFinite(n.neighborRadius)&&n.neighborRadius>=0}const kx=n=>Ft[n.archetype].contact,_a=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function fr(n,e,t){return n.filter(i=>i.id!==e.id&&_a(i.position,e.position)<=t+Number.EPSILON*t*4)}function La(n,e,t){const i=Ft[t.archetype].footprint,{x:s,z:r}=t.position;return Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s)<=n.halfWidth-i&&r>=i&&r<=n.depth-i&&e.every(a=>a.id===t.id||_a(t.position,a.position)+1e-12>=i+Ft[a.archetype].footprint+Xd)}function el(n,e,t,i=0){const s=Ft[t.archetype].footprint,r={x:Math.max(s-n.halfWidth,Math.min(n.halfWidth-s,t.position.x)),z:Math.max(s,Math.min(n.depth-s,t.position.z))},a=o=>Math.hypot(o.x,o.z)>=i&&La(n,e,{...t,position:o});if(a(r))return r;for(let o=1;o<=12;o++){const l=o*8;for(let c=0;c<l;c++){const u=c*Math.PI*2/l,d={x:r.x+Math.cos(u)*o*.5,z:r.z+Math.sin(u)*o*.5};if(a(d))return d}}}function Hx(n,e,t,i){if(e.length>=ci)return;const s=e.find(a=>a.id===t.ownerId);if(!s)return;const r=Ft[s.archetype].footprint+Ft[t.archetype].footprint+Xd;for(const a of[1.25,.625,0]){const o=r+a;for(let l=0;l<12;l++){const c=l*Math.PI/6,u={x:i.x+o*Math.cos(c),z:i.z+o*Math.sin(c)};if(La(n,e,{...t,position:u}))return u}}}const Vx=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function Gx(n){const e=Math.hypot(n.x,n.z);return e>0&&e<.05?"0.05 m 미만":Vx.format(e)+" m"}const xa={growth:25,shield:8,regeneration:5,hive:10,absorption:20,share:25,childHp:12,childStep:.65,frenzy:8,coldCooling:25,coldHp:10,acceleration:15},Pt=xa,tl={overgrowth:{name:"과잉 성장",detail:`등장 시 최대 체력 +${Pt.growth}%. 남은 체력 비율 유지`},carapace:{name:"경화",detail:`보호막 ${Pt.shield}. 감염체 행동 단계 종료 시 보호막을 완전히 회복합니다.`},regeneration:{name:"재생",detail:`적 행동 종료 시 생존자마다 최대 체력의 ${Pt.regeneration}% 회복`},undying:{name:"불사",detail:"첫 사망 후 다음 사격 준비 때 체력 1로 한 번 부활"},hiveMind:{name:"군체 의식",detail:`다른 적이 죽을 때마다 이동과 원거리 피해 +${Pt.hive}% 누적`},absorption:{name:"영양 흡수",detail:`사망 지점에 가장 가까운 생존자가 자기 최대 체력의 ${Pt.absorption}% 회복`},symbiosis:{name:"공생",detail:`직접 타격 피해의 ${Pt.share}%를 가장 가까운 다른 적이 분담 (내림)`},division:{name:"분열",detail:`초기 적의 첫 사망 시 소형 잔존자 1마리 등장. 기본 체력 ${Pt.childHp}, 이동 ${Pt.childStep} m`},frenzy:{name:"광란",detail:`잃은 체력 비율의 제곱에 따라 이동 최대 +${Pt.frenzy}%`},lowTemperature:{name:"저온 지대",detail:`턴 종료 시 총기 냉각량 +${Pt.coldCooling}%, 감염체 최대 체력 +${Pt.coldHp}%.`},acceleration:{name:"가속 변이",detail:`접근·도약·돌진·강습 이동 거리 +${Pt.acceleration}%`}},Wx=Object.keys(tl);function $x(n,e){const t=e.includes("division"),i=n.length>1||n.some(r=>r.archetype==="broodmother")||t&&e.includes("undying"),s=t||n.some(r=>{const a=Kn(r);return r.archetype==="broodmother"||r.archetype!=="artillery"&&(r.archetype==="pouncer"?a.advance>0:a.approach>0)});return new Set(e).size===e.length&&e.every(r=>{switch(r){case"symbiosis":case"hiveMind":case"absorption":return i;case"acceleration":case"frenzy":return s;default:return Object.hasOwn(tl,r)}})}function Xx(n,e){const t=(e.includes("overgrowth")?Pt.growth:0)+(e.includes("lowTemperature")?Pt.coldHp:0),i=t?Math.max(1,Math.round(n.hp*(100+t)/100)):n.hp,s=n.initialHp===void 0?i:Math.max(1,Math.round(i*n.initialHp/n.hp)),r=e.includes("carapace")?Pt.shield:0;return{maxHp:i,hp:s,maxShield:r,shield:r}}function oa(n,e){return n.filter(t=>t.hp>0&&t.id!==e.id).sort((t,i)=>_a(t.position,e.position)-_a(i.position,e.position)||t.order-i.order||t.id.localeCompare(i.id))[0]}function qd(n,e){n.hp>0&&(n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*e/100)))}function qx(n,e){if(n.mutations.includes("hiveMind"))for(const t of e)t.hiveStacks++;if(n.mutations.includes("absorption")){const t=oa(e,n);t&&qd(t,Pt.absorption)}return n.mutations.includes("undying")&&!n.revivalSpent&&(n.revivalSpent=!0,n.revivalPending=!0),n.mutations.includes("division")&&n.origin==="initial"&&!n.splitSpent?(n.splitSpent=!0,!0):!1}function Yd(n){n.mutations.includes("regeneration")&&qd(n,Pt.regeneration)}function Uu(n,e){const t=n.mutations.includes("acceleration")?Pt.acceleration:0,i=n.mutations.includes("frenzy")?Pt.frenzy*(1-n.hp/n.maxHp)**2:0,s=t+Pt.hive*n.hiveStacks+i;return s===0?e:e*(100+s)/100}const Yx=(n,e)=>Math.round(e*(100+Pt.hive*n.hiveStacks)/100);function jx(n){if(n.hp<=0||n.revivalPending||n.shield>=n.maxShield)return 0;const e=n.maxShield-n.shield;return n.shield=n.maxShield,e}const Zx=(n,e,t)=>t.includes("lowTemperature")?Math.min(e,Math.max(0,n*(1+Pt.coldCooling/100))):n,Jx={common:65,advanced:35,rare:0,epic:0},jd={extendedBarrel:{summary:"단일 직접 타격 기본 피해 +3",directModifiers:[{kind:"baseDamage",condition:"single",value:3}]},matchBarrel:{summary:"다단 직접 타격의 2타부터 기본 피해 +2",directModifiers:[{kind:"baseDamage",condition:"afterFirst",value:2}]},heavyBarrel:{summary:"다단 직접 타격의 첫 타격 −2, 마지막 타격 +4",directModifiers:[{kind:"baseDamage",condition:"firstMulti",value:-2},{kind:"baseDamage",condition:"lastMulti",value:4}]},extendedMagazine:{summary:"탄창 용량 +1",directModifiers:[]},lightweightMagazine:{summary:"탄창 3칸 · 양 끝 탄의 첫 타격 +6"}},nl={compensator:{summary:"턴 종료 시 열 손실 1 감소",directModifiers:[{kind:"cooling",value:-1}]},muzzleBrake:{summary:"매 턴 두 번째와 네 번째 발사 시 열 +1",directModifiers:[{kind:"heatOnShot",positions:[2,4],value:1}]},linearCompensator:{summary:"전투 첫 발사 직전 열 +3",directModifiers:[{kind:"openingHeat",value:3}]},extraPowerSpringMagazine:{summary:"양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6",directModifiers:[{kind:"baseDamage",condition:"matchingEnds",value:6}]},lightweightMagazine:{summary:"탄창 용량 -1 · 첫 번째 및 마지막 탄약의 첫 직접 타격 기본 피해 각각 +6",directModifiers:[{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:6}]},laserLightModule:{summary:"취약한 적에게 발동한 충격 전이율 +20%p",directModifiers:[{kind:"vulnerableTransferBps",value:2e3}]},infraredAimingModule:{summary:"기폭 후 폭발치 소모율 −10%p",directModifiers:[{kind:"explosionConsumptionPercent",value:-10}]},ergonomicGrip:{summary:"후속탄의 직전 피해 계승률 +15%p",directModifiers:[{kind:"inheritancePercent",value:15}]},slimGrip:{summary:"상태만 부여한 탄 다음 탄의 첫 타격 +5",directModifiers:[{kind:"baseDamage",condition:"afterStatus",value:5}]}};function Zd(n){return n.reduce((e,t,i)=>t>n[e]?i:e,0)}const yn=n=>n.hit===0,Nu=n=>n.slot===n.magazine.length-1,Fu=n=>n.magazine[n.slot]===n.magazine[n.slot-1],Kx={first:yn,every:()=>!0,single:n=>n.hits===1,afterFirst:n=>n.hit>0,firstMulti:n=>n.hits>1&&yn(n),lastMulti:n=>n.hits>1&&n.hit===n.hits-1},Qx={matchingEnds:n=>yn(n)&&Nu(n)&&n.magazine[0]===n.magazine[n.slot],edge:n=>yn(n)&&(n.slot===0||Nu(n)),firstAgainst:n=>n.target.directHitsThisTurn===0,repeatedTarget:(n,e)=>yn(n)&&n.target.shotsThisTurn+1>=e,lowHealth:(n,e)=>yn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,highHealth:(n,e)=>yn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100>=n.target.maxHp*e,consecutive:n=>yn(n)&&Fu(n),alternating:n=>yn(n)&&!Fu(n)&&n.magazine.indexOf(n.magazine[n.slot])<n.slot,copy:n=>yn(n)&&n.magazine[n.slot]==="copy",afterStatus:n=>yn(n)&&n.setupBefore};class Un{constructor(e={},t="current"){this.era=t,this.modifiers=Jc(e).flatMap(i=>((t==="original"?jd[i]?.directModifiers:void 0)??(t!=="current"?nl[i]?.directModifiers:void 0)??ut[i].modifiers).map(r=>({mod:r,id:i})))}era;modifiers;direct(e,t,i=[]){let s=e;for(const{id:r,mod:a}of this.modifiers){let o;if(a.kind==="highestBaseDamagePercent"&&t.hit===t.highestHit)o=Math.ceil(t.originalBase*a.value/100);else if(a.kind==="baseDamage"){if(a.condition==="matchingEnds"&&this.era==="current"&&"magazine"in t&&t.magazine.length<2||!(Kx[a.condition]?.(t)??("target"in t&&Qx[a.condition]?.(t,a.threshold??0))))continue;o=a.value}else continue;const l=Math.max(0,s+o);i.push({id:r,kind:"baseDamage",before:s,after:l,hit:t.hit}),s=l}return s}transferRate(e,t,i,s){if(!e&&this.era!=="current")return 0;const r=e?this.adjust("transferBps",e,i,{hit:s}):0;return t?this.adjust("vulnerableTransferBps",r,i,{hit:s}):r}adjust(e,t,i,s={}){let r=t;for(const{id:a,mod:o}of this.modifiers){if(o.kind!==e||o.kind==="heatOnShot"&&!o.positions.includes(s.shot??0))continue;const l=Math.max(0,Math.min(s.max??1/0,r+o.value));l!==r&&i.push({id:a,kind:e,before:r,after:l,hit:s.hit}),r=l}return r}}function Jd(n,e){const t=n.hp,i=Math.min(n.shield??0,e),s=Math.max(0,t-(e-i)),r=t===1/0?0:t-s,a={...n,hp:s};return i&&(a.shield=n.shield-i),s||(a.wound=0,a.explosionStack=0,a.previousQualifyingHit=null,a.qualifyingHitCount=0),{next:a,allocation:{assigned:e,absorbed:i,before:t,after:s,removed:r}}}function ya(n,e,t,i=0,s,r=[],a,o){const l=typeof t=="number"?n.vulnerable?.percent??0:t.vulnerabilityPercent,c=E=>l?Math.round(E*(100+l)/100):E,u=typeof t=="number"?c(t):Math.round(t.base*(100+l)*t.heatPercent/1e4);if(n.hp<=0||n.phase==="victory"||n.phase==="defeat"||!(u>0))return;if(!Number.isInteger(u))throw new RangeError("보정 피해는 반올림이 끝난 정수여야 합니다.");if(!Number.isSafeInteger(i)||i<0)throw new RangeError("전이율은 0 이상의 정수 베이시스 포인트여야 합니다.");const d=e!=="environment"&&e!=="explosion"&&e!=="burst",f=n.previousQualifyingHit;let p=d&&f?Math.max(f.ownTransferBps,i):0;d&&f&&s&&(p||n.vulnerable)&&(p=s.transferRate(p,!!n.vulnerable,r,a));const v=d&&f?Number(BigInt(f.finalDamage)*BigInt(p)/10000n):0,_=c(v),m=c(n.wound),h=u+m+_,y=o===void 0?0:Math.floor(h*xa.share/100),{next:x,allocation:g}=Jd(n,h-y),b={source:e,modifiedDamage:u,ownTransferBps:i,appliedTransferBps:p,impactBonus:_,woundDamage:m,damage:h,...g};return x.hp>0&&d&&(x.previousQualifyingHit={finalDamage:h,ownTransferBps:i},x.qualifyingHitCount++),{hit:b,state:x,forwarded:y}}function ey(n,e,t,i,s=0,r,a,o=[],l,c=[],u=s,d){const f=[...n],p=f[e],v=[];let _=0,m=null;if(!t||!p||p.hp<=0||p.phase==="victory"||p.phase==="defeat")return{formation:f,hits:v,attemptedHits:_,explosion:m,remainingAtOrigin:0};const h=l??f.flatMap((E,C)=>E.hp>0&&Math.abs(C-e)<=mc.radius?[C]:[]),y=p.explosionStack;for(const[E,C]of i.entries()){const A=c[E]??e,M=f[A];if(M.hp<=0)continue;_++;const S=d?.(f,M),T=S&&f.indexOf(S),I=ya(M,t,typeof C=="number"?C:C(M),E===0?u:s,a,o,E,T);if(I){if(I.forwarded&&S&&T!==void 0){const{next:F,allocation:z}=Jd(S,I.forwarded);f[T]=F,I.hit.shared={lane:T,...z}}v.push({...I.hit,directIndex:E,lane:A}),f[A]={...I.state,directHitsThisTurn:M.directHitsThisTurn+1}}}if(y>0){m={origin:e,power:y,hits:[]};for(const E of h){const C=ya(f[E],"explosion",y);C&&(m.hits.push({lane:E,hit:C.hit}),f[E]=C.state)}}const x=(r?.consumption??mc.consumption)*100,g=y&&a?a.adjust("explosionConsumptionPercent",x,o,{max:100}):x,b=Math.floor(y*(100-g)/100);for(const E of h){const C=f[E];if(!C.hp)continue;const A=E===e?b:C.explosionStack,M=E===e?r?.stack:r?.adjacentStack,S=A+(M??0);S!==C.explosionStack&&(f[E]={...C,explosionStack:S})}return{formation:f,hits:v,attemptedHits:_,explosion:m,remainingAtOrigin:b}}const ty={standard:{role:"attack",name:"표준탄",family:"HEALTH",base:8,heat:14},reinforced:{role:"attack",name:"강화탄",family:"HEALTH",base:16,heat:3},follow_up:{role:"attack",name:"후속탄",family:"HEALTH",base:8,previousRatio:.5,heat:5},finisher:{role:"attack",name:"종결탄",family:"HEALTH",base:8,lastBonus:1,heat:12},execution:{role:"attack",name:"처형탄",family:"HEALTH",base:6,threshold:30,bonus:2.5,heat:9},vulnerability:{role:"attack",name:"취약탄",family:"HEALTH",base:0,percent:25,turns:2,heat:5},pain:{role:"attack",name:"고통탄",family:"HEALTH",base:10,bonusFactor:2,heat:7},resonance:{role:"attack",name:"동조탄",family:"HEALTH",base:6,perRound:4,heat:4},mixed:{role:"attack",name:"혼합탄",family:"HEALTH",base:8,perType:2,heat:6},copy:{role:"attack",name:"복제탄",family:"HEALTH",base:0,heat:0},wounding_round:{role:"attack",name:"절개탄",family:"WOUND",base:9,wound:3,heat:5},serrated_round:{role:"attack",name:"톱니탄",family:"WOUND",base:3,wound:6,heat:5},split_round:{role:"attack",name:"분열탄",family:"HEALTH",base:3,hits:3,heat:5},pursuit_round:{role:"attack",name:"추격탄",family:"HEALTH",base:7,pursuitDamage:5,heat:5},echo_round:{role:"attack",name:"반향탄",family:"HEALTH",base:5,echoDamage:5,heat:5},conduit_round:{role:"attack",name:"매개탄",family:"IMPACT",base:4,transferBps:4e3,heat:5},pulse_round:{role:"attack",name:"맥동탄",family:"IMPACT",base:4,hits:2,transferBps:2e3,heat:5},wedge_round:{role:"attack",name:"쐐기탄",family:"HEALTH",base:2,secondHit:8,heat:5},convergence_round:{role:"attack",name:"집속탄",family:"HEALTH",base:4,perPriorHit:2,heat:5},explosive:{role:"attack",name:"폭발탄",family:"EXPLOSION",base:10,heat:9,stack:3},highExplosive:{role:"attack",name:"고폭탄",family:"EXPLOSION",base:6,heat:5,stack:6},stickyCharge:{role:"attack",name:"접착폭약탄",family:"EXPLOSION",base:1,heat:5,stack:8},dispersal:{role:"attack",name:"확산탄",family:"EXPLOSION",base:5,heat:5,stack:3,adjacentStack:5},residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumption:.25}};function Rn(n,e,t,i){return{role:"support",family:"SUPPORT",base:0,heat:0,name:n,scope:e,summary:t,detail:i}}const ny={amplify_round:Rn("증폭탄","다음 탄","중첩 ×2","고유 상처·폭발치 부여량을 두 배로 늘립니다. 인접 부여도 포함합니다."),lead_round:Rn("선도탄","남은 탄","첫 타격 +6","첫 발로 장전하면 뒤따르는 공격탄마다 첫 타격의 기본 피해가 6 증가합니다."),repeat_round:Rn("반복탄","다음 탄","첫 타격 1회 추가","첫 고유 타격의 기본값으로 주 표적을 한 번 더 타격합니다."),overheat_round:Rn("과열탄","남은 탄","열 +12 · 발열 ×2","즉시 열을 12 얻고 이후 공격탄의 고유 발열을 두 배로 늘립니다."),terminal_round:Rn("종착탄","다음 탄","뒤 칸당 +5","다음 공격 뒤에 장전된 탄 한 발당 첫 타격 +5. 종결탄과 그 복제는 마지막 탄 조건도 충족합니다."),insulate_round:Rn("보온탄","턴 종료","냉각 0 · 열 +20","즉시 열을 20 얻고 이번 턴 종료 시 냉각을 건너뜁니다. 적은 평소처럼 행동합니다."),heat_charge_round:Rn("열전환탄","다음 탄","소모 열 ×1.5","현재 열의 절반을 내림하여 최대 20 소모하고 그 1.5배를 내림해 첫 타격에 더합니다."),preserve_round:Rn("보존탄","다음 탄","보존 · 첫 타격 +10","다음 특수 공격탄의 재고를 보존하고 첫 타격 +10. 표준탄이나 원본 없는 복제탄은 효과만 소모합니다."),bank_round:Rn("축적탄","다음 턴","선행 공격당 +6","앞서 활성화한 공격탄마다 다음 턴 첫 공격의 첫 타격에 +6, 최대 +18."),conduct_round:Rn("전도탄","다음 탄","모든 타격 전이 50%","다음 공격의 모든 직접 타격에 고유 충격 전이율 최소 50%를 적용합니다.")},Ae={...ty,vent_round:{role:"attack",name:"방열탄",family:"HEALTH",base:8,heat:0,detail:"열을 최대 20 소모해 첫 타격에 더하고 남은 열로 피해를 계산합니다."},bequest_round:{role:"attack",name:"유산탄",family:"HEALTH",base:10,heat:3,detail:"가장 가까운 다른 적에게 상처와 기폭 후 폭발치의 절반을 내림해 복사합니다. 표적 처치 시 전부 넘깁니다."},relay_round:{role:"attack",name:"중계탄",family:"HEALTH",base:9,heat:5,detail:"주 표적 전환 시 직전 공격의 직접 피해 75%를 내림해 최대 24 더합니다."},transmute_round:{role:"attack",name:"전환탄",family:"HEALTH",base:6,heat:4,detail:"상처를 최대 4 소모합니다. 기폭 후 표적이 생존하면 소모량의 세 배를 폭발치로 부여합니다."},fork_round:{role:"attack",name:"분기탄",family:"HEALTH",base:8,heat:4,detail:"주 표적과 가장 가까운 인접 적에게 각각 기본 피해 8을 줍니다."},linked_round:{role:"attack",name:"연동탄",family:"HEALTH",base:6,heat:4,detail:"앞서 활성화한 지원탄 종류마다 기본 피해 6의 타격을 최대 두 번 추가합니다."},...ny},iy={...Ae,wounding_round:{...Ae.wounding_round,base:5},explosive:{...Ae.explosive,base:5,heat:5,stack:4},dispersal:{...Ae.dispersal,base:3,stack:2,adjacentStack:2},relay_round:{...Ae.relay_round,base:6},fork_round:{...Ae.fork_round,base:6}};function Mt(n){return typeof n=="string"&&Object.hasOwn(Ae,n)}function nn(n){return Ae[n].role==="support"}class sy{constructor(e){this.bank=e}bank;activated=new Set;pending=new Map;attacks=0;prepared=0;activate(e,t,i){const s=e==="heat_charge_round"?Math.min(20,Math.floor(i/2)):0,r=e==="heat_charge_round"?Math.floor(s*1.5):e==="bank_round"?Math.min(18,this.attacks*6):1,a=this.pending.get(e),o=e==="lead_round"&&t!==0?"첫 탄 조건 불충족":r?a&&a.value>=r?"중복 · 추가 효과 없음":"":e==="bank_round"?"앞선 공격 없음":"사용할 열 없음",l={index:t,round:e,value:r,heatBefore:i,heatAfter:i-(o?0:s),applied:!o,note:o||(e==="bank_round"||e==="heat_charge_round"?"+"+r:Ae[e].summary)};return this.activated.add(e),o||(this.pending.set(e,l),e==="bank_round"&&(this.prepared=r)),l}consumeAttack(){this.attacks++,this.bank=0;for(const e of this.pending.keys())Ae[e].scope==="다음 탄"&&this.pending.delete(e)}}function Ma(n,e){const t=Array.from(n);return e>0&&t.length===e&&t.every(Mt)?Object.freeze(t):null}function ry(n,e,t=0,i="current"){const s=i!=="current",r=s?iy:Ae,a=new Map;for(const g of n)a.set(g,(a.get(g)??0)+1);const o=Math.max(0,...a.values());let l={source:null,bonus:0};const c=new sy(t);let u,d=0,f,p=!1;const v=new Un(e,i);function _(g,b,E){const C=[],A=E.hasFired?E.weaponHeat:v.adjust("openingHeat",E.weaponHeat,C),M=c.activate(g,b,A);return!s&&M.applied&&(g==="overheat_round"&&(M.heatAfter+=12),g==="insulate_round"&&(M.heatAfter+=20)),M.heatAfter+=v.adjust("heatOnShot",0,C,{shot:b+1}),f=void 0,p=!s&&M.applied,{...M,activations:C}}function m(g,b,E,C,A,M,S){const T=n[E];if(nn(T))throw new Error("지원탄에는 공격 표적을 지정할 수 없습니다.");let I=g[b];const F=c.pending,z=[];if(T!=="copy"){const ee=r[T].base;let j=0;if(T==="follow_up"){const we=v.adjust("inheritancePercent",r.follow_up.previousRatio*100,z);j=d*we/100}if(T==="finisher"&&E===n.length-1&&(j=ee*r.finisher.lastBonus),T==="execution"&&Number.isFinite(I.maxHp)&&I.hp*100<=I.maxHp*r.execution.threshold&&(j=ee*r.execution.bonus),T==="resonance"&&(j=o*r.resonance.perRound),T==="mixed"&&(j=a.size*r.mixed.perType),T==="convergence_round"&&(j=I.qualifyingHitCount*r[T].perPriorHit),T==="relay_round"&&u!==void 0&&b!==u){const we=s?75:v.adjust("inheritancePercent",75,z);j=Math.min(24,Math.floor(d*we/100))}l={source:T,bonus:j},T==="linked_round"&&(l.linkedHits=Math.min(2,c.activated.size)),T==="pursuit_round"&&f!==void 0&&f!==r[T].family&&(l.pursuitDamage=r[T].pursuitDamage)}const{source:O,bonus:W}=l;let J=C.hasFired?C.weaponHeat:v.adjust("openingHeat",C.weaponHeat,z);const U=O==="vent_round"?Math.min(J,20):0;J-=U;const Y=O==="transmute_round"?Math.min(4,I.wound):0;Y&&(I={...I,wound:I.wound-Y},g=g.map((ee,j)=>j===b?I:ee));let re=O?I.vulnerable?.percent??0:0;O==="pain"&&(re*=r.pain.bonusFactor);const te=O?r[O]:void 0,fe=te?.base??0,Oe=te&&"hits"in te?te.hits:1,V=fe>0?Array(Oe).fill(fe):[];te&&"secondHit"in te&&V.push(te.secondHit),l.pursuitDamage&&V.push(l.pursuitDamage);const G=[];O==="fork_round"&&M!==void 0&&(G[V.length]=M,V.push(fe));for(let ee=0;ee<(l.linkedHits??0);ee++)V.push(s?4:6);F.has("repeat_round")&&fe&&V.push(fe);const ae=F.has("terminal_round")&&fe?(O==="finisher"&&!W?fe:0)+(s?0:(n.length-E-1)*5):0,Z=F.has("preserve_round")&&T!=="standard"&&(s||!!O),ve=U+ae+(Z&&!s?10:0)+c.bank+(F.get("heat_charge_round")?.value??0)+(F.has("lead_round")?6:0),pe=F.has("amplify_round")?2:1,Ie=te&&"transferBps"in te?te.transferBps:0,nt=F.has("conduct_round"),Ne=nt&&!s?Math.max(5e3,Ie):Ie,D=I.hp;let ie=0;const Q=[],ce=Zd(V),se=V.map((ee,j)=>we=>{const Ve=v.direct(ee+(j===0?W+ve:0),{magazine:n,slot:E,hit:j,hits:V.length,originalBase:ee,highestHit:ce,setupBefore:p,target:we},z);Q.push({original:ee,adjusted:Ve});const dt=G[j]===void 0?re:we.vulnerable?.percent??0;return ie+=Ve*(100+dt)/100,{base:Ve,vulnerabilityPercent:dt,heatPercent:gc(J)}}),me=te&&"stack"in te?{...te,stack:te.stack*pe,adjacentStack:("adjacentStack"in te?te.adjacentStack:0)*pe}:void 0,ne=ey(g,b,O?T:null,se,Ne,me,v,z,A,G,nt&&s?Math.max(3e3,Ne):Ne,S);I=ne.formation[b];const{hits:le,explosion:ke,attemptedHits:He}=ne,L=V.slice(0,He).reduce((ee,j)=>ee+j,0),w=le.reduce((ee,j)=>ee+j.damage,0)+(ke?.hits.find(ee=>ee.lane===b)?.hit.damage??0);d=le.reduce((ee,j)=>ee+j.modifiedDamage,0);const k=I.hp,q=O==="vulnerability"&&k>0,oe=k>0&&te&&"wound"in te?te.wound*pe:0,K=q?v.adjust("vulnerabilityPercent",r.vulnerability.percent,z):0,Re=!!me?.stack&&k>0||!!me?.adjacentStack&&ne.formation.some((ee,j)=>ee.hp>0&&j!==b&&(A?.includes(j)??Math.abs(j-b)===1));p=s?q&&!le.length&&!ke?.hits.length:q||oe>0||k>0&&Y>0||Re;const ge=q?{percent:K,remaining:r.vulnerability.turns}:I.vulnerable,Ce=J+v.adjust("heatOnShot",r[T].heat*(F.has("overheat_round")?2:1),z,{shot:E+1});u=b,f=r[T].family;const Pe=k>0&&te&&"echoDamage"in te?te.echoDamage:void 0,ue=k>0?Y*(s?2:3):0;ne.formation[b]={...I,shotsThisTurn:I.shotsThisTurn+1,wound:I.wound+oe,explosionStack:I.explosionStack+ue,vulnerable:ge};const be=D===1/0?0:D-k,ze={amplify_round:!!oe||Re,conduct_round:le.some(ee=>ee.ownTransferBps>Ie),repeat_round:!!fe&&le.some(ee=>ee.directIndex===V.length-1),preserve_round:Z,terminal_round:!!ae,overheat_round:r[T].heat>0,lead_round:!!fe,heat_charge_round:!!fe,bank_round:!1,insulate_round:!1},De=[...F.values()].filter(ee=>["다음 탄","남은 탄"].includes(r[ee.round].scope)).map(ee=>({index:ee.index,useful:ze[ee.round]})),ye=c.bank;c.consumeAttack();const Xe={index:E,round:T,supportUses:De,preserved:Z,bankUsed:ye,spentHeat:U,convertedWound:Y,convertedStack:ue,before:D,after:k,removed:be,baseDamage:L,preHeatDamage:ie,damage:w,percent:re,applied:q,heatBefore:J,heatAfter:Ce,hits:le,woundApplied:oe,source:O,bonus:W,explosion:ke,appliedVulnerability:K,activations:z,directBases:Q},N=s||k>0?2:1,de=Math.floor(g[b].wound/N),_e=Math.floor(ne.remainingAtOrigin/N),Ee=O==="bequest_round"&&(de||_e)&&(!s||le.some(ee=>ee.lane===b&&ee.after===0))?{wound:de,explosionStack:_e}:void 0;return{formation:ne.formation,shot:Xe,echoPower:Pe,inheritance:Ee}}function h(g,b,E){const C=[],A=ya(g,"echo",{base:b,vulnerabilityPercent:g.vulnerable?.percent??0,heatPercent:gc(E)},0,v,C);return A&&{...A,activations:C}}function y(g){const b=[];return{cooling:c.pending.has("insulate_round")?0:v.adjust("cooling",g*$d.turnCoolingRate,b),activations:b}}function x(g,b,E,C){g.inheritance={...C,lane:b},E.wound+=C.wound,E.explosionStack+=C.explosionStack,s||(p=!0)}return{fire:m,echo:h,cool:y,activate:_,support:c,inherit:x}}function ay(n){return{...n,shotsThisTurn:0,directHitsThisTurn:0,wound:Math.floor(n.wound/2),previousQualifyingHit:null,qualifyingHitCount:0}}function oy(n){const e=n.vulnerable;return{...n,vulnerable:e&&e.remaining>1?{...e,remaining:e.remaining-1}:null}}const cy={artillery:12,shockwave:18},ly=2,Kd=.5;function il(n,e=!1,t=[],i="initial"){return{...structuredClone(n),...Xx(n,t),mutations:t,origin:i,aiStep:0,life:1,settledLife:0,revivalSpent:!1,revivalPending:!1,splitSpent:!1,hiveStacks:0,awaitingPlanning:i==="division",shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0,wound:0,explosionStack:n.initialExplosion??0,...e&&n.archetype==="broodmother"?{summonsRemaining:ly}:{},bossPhase:e&&n.archetype==="colossus"?(n.initialHp??n.hp)<=n.hp*Kd?2:1:void 0,vulnerable:n.initialVulnerability?{percent:n.initialVulnerability,remaining:Ae.vulnerability.turns}:null}}function uy(n,e,t){return n.map(i=>il(i,e,t)).sort((i,s)=>i.order-s.order)}const xr=n=>n.hp>0||n.revivalPending,Qd=n=>Math.hypot(n.position.x,n.position.z);function eh(n){return n.enemies.some(xr)||n.divisionQueue.length>0}function th({arena:n,enemies:e,divisionQueue:t},i){const s=e.filter(xr);for(const r of[...t]){if(s.length>=ci)break;const a={id:"split-"+r.id,order:0,archetype:"remnant",hp:xa.childHp,position:r.position,overrides:{approach:xa.childStep}};for(;e.some(c=>c.id===a.id);)a.id+="-";const o=el(n,s,a,Qd(r));if(!o)continue;const l=il({...a,position:o,order:va(e)},!0,r.mutations,"division");e.push(l),s.push(l),t.splice(t.indexOf(r),1),i.push({type:"spawn",enemyId:l.id})}}function nh(n){n.bossPhase===1&&n.hp>0&&n.hp<=n.maxHp*Kd&&(n.bossPhase=2,n.aiStep=0)}function ih(n){const{enemies:e,divisionQueue:t}=n,i=[],s=[];for(;;){const a=e.find(u=>!u.hp&&u.settledLife<u.life);if(!a)break;if(a.settledLife=a.life,s.push(a),i.push({type:"death",enemyId:a.id}),a.archetype!=="burstSac")continue;const{burstDamage:o,burstRadius:l}=Kn(a),c=[];for(const u of fr(e,a,l)){const d=ya(u,"burst",o);d&&(Object.assign(u,d.state),c.push({targetId:u.id,hit:d.hit}))}i.push({type:"burst",enemyId:a.id,hits:c})}const r=e.filter(a=>a.hp>0);r.forEach(nh);for(const a of s)qx(a,r)&&t.push({id:a.id,position:{...a.position},mutations:a.mutations});return th(n,i),i}function dy(n){const{enemies:e,arena:t}=n,i=[];e.forEach(Yd);for(const s of e){const r=jx(s);r&&i.push({type:"shieldRestore",enemyId:s.id,amount:r,max:s.maxShield})}for(const s of e){if(!s.revivalPending)continue;const r=el(t,e.filter(xr),s,Qd(s));if(!r)throw new RangeError("부활 위치를 확보할 수 없습니다.");s.position=r,s.life++,s.revivalPending=!1,s.hp=1,s.shield=0,nh(s),i.push({type:"revive",enemyId:s.id})}th(n,i);for(const s of e)s.awaitingPlanning=!1;return i}function yr(n,e=n.aiStep){if(n.bossPhase===2)return e%2===0?"windup":"ranged";if(n.summonsRemaining===0)return"move";const{preparation:t}=Kn(n);switch(n.archetype){case"pouncer":return e%(t+1)<t?"prepare":"leap";case"artillery":return e<t?"aim":"ranged";case"broodmother":return e%(t+1)===0?"summon":"move";case"rambeast":case"colossus":{const i=e%(t+2);return i===0?"move":i<=t?n.archetype==="colossus"?"windup":"brace":n.archetype==="colossus"?"heavyAdvance":"charge"}default:return"move"}}const hy=new Set(["prepare","brace","aim","windup"]);function fy(n){return n.hp>0&&n.aiStep>0&&hy.has(yr(n,n.aiStep-1))}function py(n){const e=yr(n);if(n.bossPhase===2)return e==="windup"?"2단계 · 충격파 준비":"2단계 · 충격파";const{preparation:t}=Kn(n),s=e==="aim"?`포격 준비 ${n.aiStep+1}/${t}`:{move:"접근",prepare:"도약 준비",leap:"도약",brace:"돌진 준비",charge:"돌진",aim:"포격 준비",ranged:"포격",summon:"소환",skipSummon:"소환 대기",windup:"강습 준비",heavyAdvance:"강습"}[e];return n.bossPhase===1?`1단계 · ${s}`:s}function sl(n,e=yr(n)){return e==="move"?Uu(n,Kn(n).approach):e==="leap"||e==="charge"||e==="heavyAdvance"?Uu(n,Kn(n).advance):0}function sh(n,e=yr(n)){if(n.hp<=0)return;if(e==="ranged"){const r=n.bossPhase===2?"shockwave":"artillery";return{kind:"ranged",cause:r,damage:Yx(n,cy[r])}}const t=Math.hypot(n.position.x,n.position.z),i=sl(n,e);if(i>0&&Math.max(0,t-i)<=kx(n))return{kind:"contact"}}function rh(n,e,t,i=!1){let s=yr(t);const r=[],a=Kn(t),o=sh(t,s);switch(t.aiStep++,s){case"ranged":i&&t.archetype==="artillery"&&(t.aiStep=0);break;case"summon":{let l=e.length+1;for(;e.some(d=>d.id===`spawn-${l}`);)l++;const c={id:`spawn-${l}`,order:0,archetype:"remnant",hp:a.summonHp,position:t.position,ownerId:t.id},u=Hx(n,e.filter(xr),c,t.position);if(!u){s="skipSummon";break}e.push(il({...c,position:u,order:va(e)},i,t.mutations,"summon")),t.summonsRemaining!==void 0&&t.summonsRemaining--,r.push({type:"spawn",enemyId:c.id,ownerId:t.id});break}case"move":case"leap":case"charge":case"heavyAdvance":{const l=Math.hypot(t.position.x,t.position.z),c=sl(t,s),u=Math.max(0,l-c),d=l>0?u/l:0;t.position={x:t.position.x*d,z:t.position.z*d};break}}return{action:s,threat:o,events:r}}function my(n,e){const t=new Map,i=structuredClone(e.filter(xr)),s=i.filter(r=>r.hp>0&&!r.awaitingPlanning);for(const r of s){const{threat:a}=rh(n,i,r,!0);a&&t.set(r.id,{inTurns:1,threat:a})}i.forEach(Yd);for(const r of s){if(t.has(r.id))continue;const a=sh(r);a&&t.set(r.id,{inTurns:2,threat:a})}return t}function ah(n){if(!Object.entries(n).every(([e,t])=>Mt(e)&&e!=="standard"&&Number.isSafeInteger(t)&&t>=0))throw new RangeError("특수탄 보유량은 0 이상의 정수여야 합니다.");return{...n}}function pr(n,e,t=[]){if(e==="standard")return 1/0;const i=n[e]??0;return!Number.isSafeInteger(i)||i<0?0:i-t.filter(s=>s===e).length}function Zs(n,e,t){const i=[];for(let s=0;s<t;s++){const r=e[s];i.push(Mt(r)&&pr(n,r,i)>0?r:null)}return i}function As(n,e){const t=Zs(n,e,e.length);return e.every((i,s)=>t[s]===i)}function zu(n,e){if(e==="standard")return n;const t=pr(n,e);if(t<1)throw new RangeError("남은 탄약이 부족합니다.");return{...n,[e]:t-1}}function vc(n,e,t,i,s=[]){if(n.enemies.length>ci)throw new RangeError("최대 네 마리까지 배치할 수 있습니다.");if(i!==void 0&&(!Number.isSafeInteger(i)||i<=0))throw new RangeError("진입 체력이 올바르지 않습니다.");const r=uy(n.enemies,i!==void 0,s);return{arena:{...n.arena},enemies:r,playerHp:i,mutations:s,divisionQueue:[],targetId:r.find(a=>a.id===t)?.id??r[0]?.id??"",weaponHeat:n.initialHeat??0,hasFired:!1,turns:0,phase:"planning",ownedAmmo:{...e},remainingAmmo:ah(e),stats:{cartridges:0,hits:0,damageTaken:0,usedAmmo:{},hpRemoved:0,absorbed:0,overkill:0,kills:0,summons:0,damage:{direct:0,echo:0,wound:0,impact:0,explosion:0,burst:0},activations:{}}}}function oh(n,e){return n.phase!=="planning"||!n.enemies.some(t=>t.id===e&&t.hp>0)?n:{...n,targetId:e}}function Ws(n){const e=n.enemies.find(i=>i.id===n.targetId);if(e&&e.hp>0)return;const t=n.enemies.filter(i=>i.hp>0);n.targetId=(t.find(i=>i.order>(e?.order??-1/0))??t[0])?.id??""}function gy(n,e,t,i){const s=n.enemies.find(d=>d.id===n.targetId),r=n.enemies.indexOf(s),a=fr(n.enemies.filter(d=>d.hp>0),s,n.arena.neighborRadius),o=n.enemies.flatMap((d,f)=>d===s||a.includes(d)?[f]:[]),l=oa(a,s),c=e.fire(n.enemies,r,t,n,o,l&&n.enemies.indexOf(l),n.mutations.includes("symbiosis")?oa:void 0);n.enemies=c.formation;const u=ih(n);if(c.inheritance){const d=oa(i?fr(n.enemies,s,n.arena.neighborRadius):n.enemies,s);d&&e.inherit(c.shot,n.enemies.indexOf(d),d,c.inheritance)}return{...c,events:u}}function ca(n,e){n.hits++;const t=e.removed+(e.shared?.removed??0),i=e.absorbed+(e.shared?.absorbed??0);n.hpRemoved+=t,n.absorbed+=i,n.overkill+=e.damage-t-i,n.damage.wound+=e.woundDamage,n.damage.impact+=e.impactBonus;const s=e.source==="echo"||e.source==="explosion"||e.source==="burst"?e.source:"direct";n.damage[s]+=e.modifiedDamage}function Jr(n,e){for(const{id:t}of e)n.activations[t]=(n.activations[t]??0)+1}function Kr(n,e){for(const t of e)if(t.type==="death"&&n.kills++,t.type==="spawn"&&n.summons++,t.type==="burst")for(const{hit:i}of t.hits)ca(n,i)}function*_c(n,e,t={},i="current"){if(n.phase!=="planning"||e.length>jn(t))return;const s=Ma(e,e.length);if(!s||!As(n.remainingAmmo,s)||!n.enemies.some(_=>_.hp>0))return;const r=structuredClone(n);r.phase="firing",Ws(r);const a=ry(s,t,n.bank,i),o=[],l=(_,m=[])=>({..._,state:structuredClone(r),events:m});function c(_){return Ws(r),r.phase=_,delete r.bank,delete r.effects,r.finalStock={...r.remainingAmmo},r.remainingAmmo=ah(r.ownedAmmo),r.weaponHeat=0,l({kind:_})}for(const[_,m]of s.entries()){if(!r.enemies.some(b=>b.hp>0))break;if(r.stats.cartridges++,r.stats.usedAmmo[m]=(r.stats.usedAmmo[m]??0)+1,nn(m)){const b=a.activate(m,_,r);Jr(r.stats,b.activations),r.hasFired=!0,r.weaponHeat=b.heatAfter,r.remainingAmmo=zu(r.remainingAmmo,m),r.effects=[...a.support.pending.values()],yield l({kind:"support",support:b});continue}const h=r.targetId,{shot:y,echoPower:x,events:g}=gy(r,a,_,i!=="current");y.preserved||(r.remainingAmmo=zu(r.remainingAmmo,m)),r.effects=[...a.support.pending.values()],r.bank=a.support.bank;for(const b of y.hits)ca(r.stats,b);for(const{hit:b}of y.explosion?.hits??[])ca(r.stats,b);Jr(r.stats,y.activations),r.weaponHeat=y.heatAfter,r.hasFired=!0,x&&o.push({shotIndex:_,targetId:h,power:x,heat:y.heatBefore}),Kr(r.stats,g),Ws(r),yield l({kind:"shot",shot:y,targetId:h},g)}for(const _ of o){const m=r.enemies.find(g=>g.id===_.targetId&&g.hp>0);if(!m)continue;const h=a.echo(m,_.power,_.heat);if(!h)continue;Object.assign(m,h.state);const y={shotIndex:_.shotIndex,hit:h.hit,activations:h.activations};ca(r.stats,h.hit),Jr(r.stats,h.activations);const x=ih(r);Kr(r.stats,x),Ws(r),yield l({kind:"echo",echo:y,targetId:_.targetId},x)}const{cooling:u,activations:d}=a.cool(r.weaponHeat),f=Zx(u,r.weaponHeat,r.mutations);if(r.bank=a.support.prepared,delete r.effects,r.turns++,r.weaponHeat-=f,r.enemies=r.enemies.map(ay),Jr(r.stats,d),yield l({kind:"turn",cooling:f,activations:d}),!eh(r)){yield c("victory");return}const p=r.enemies.filter(_=>_.hp>0&&!_.awaitingPlanning);r.phase="approach";for(const _ of p){if(_.hp<=0)continue;const{action:m,events:h,threat:y}=rh(r.arena,r.enemies,_,r.playerHp!==void 0);let x=0,g=!1;if(y&&(r.playerHp===void 0?g=!0:(x=y.kind==="contact"?r.playerHp:Math.min(r.playerHp,y.damage),r.playerHp-=x,r.stats.damageTaken+=x,g=r.playerHp===0,g&&(r.deathCause=y.kind==="contact"?"contact":y.cause))),Kr(r.stats,h),yield l({kind:"approach",actorId:_.id,action:m,damage:x,lethal:g},h),g){yield c("defeat");return}}r.enemies=r.enemies.map(oy);const v=dy(r);Kr(r.stats,v),Ws(r),r.phase="planning",yield l({kind:"cleanup"},v)}function vy(n){return n.state.enemies.some(e=>e.hp>0)?n.kind==="approach"?n.lethal?0:500:n.kind==="support"||n.kind==="shot"||n.kind==="echo"?300:0:eh(n.state)&&(n.kind==="shot"||n.kind==="echo")?650:0}function Dt(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function ch(n,e){const t=URL.createObjectURL(new Blob([e],{type:"application/json"})),i=document.createElement("a");i.href=t,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}const _y={explosive:1,highExplosive:3,stickyCharge:1,dispersal:1,residual:1},xy=n=>_y[n]??0,yy=n=>xy(n)>=3,Mo=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),My=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),by={planning:"사격 준비",firing:"자동 사격 중",approach:"감염체 행동",victory:"승리",defeat:"패배"},lh=`<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${At("heat")} 무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;function uh(n,e,t,i,s=[]){const r=d=>n.querySelector(d),{state:a}=t,o=t.frames.at(-1);if(r("[data-phase-label]").textContent=s.length?"사격 후 행동 예상":by[a.phase],e.setAttachments(t.loadout),i==="shot"&&o?.kind==="shot"&&e.showLabShot(o.targetId,Ae[o.shot.round].name,yy(o.shot.round),o.shot.explosion?.power),i==="approach"&&o?.kind==="approach"&&e.showLabAction(o.actorId,o.action),i&&o?.kind===i)for(const d of o.events)d.type==="burst"&&e.showLabBurst(d.enemyId);e.setLabEnemies(a.enemies.map(d=>({...d,...d.position,small:d.origin==="division",prepared:fy(d)})),a.targetId,a.arena),e.setWeaponHeat(a.weaponHeat,i==="reset"||i==="victory"||i==="defeat"),r("[data-weapon-heat]").textContent=Mo.format(a.weaponHeat),r("[data-heat-multiplier]").textContent="×"+Kc(a.weaponHeat).toFixed(2),r("[data-turns]").textContent=String(a.turns);const l=new Map(o?.events.flatMap(d=>d.type==="shieldRestore"?[[d.enemyId,d.amount]]:[])),c=s.find(d=>d.kind==="turn")?.state,u=a.playerHp!==void 0&&a.phase==="planning"?my(a.arena,c?.enemies??a.enemies):void 0;r(".lab-targets").innerHTML=a.enemies.filter(d=>d.hp>0||d.revivalPending).map(d=>{const f=d.origin==="division"?"소형 잔존자":Ft[d.archetype].name;if(d.revivalPending)return`<button class="target-card" disabled><strong>${d.order} · ${f}</strong><span>↻ 부활 대기 · 체력 1${d.maxShield?" · 보호막 0":""}</span></button>`;const p=c?.enemies.find(E=>E.id===d.id)??d,v=sl(p),_=p.hp<=0?p.revivalPending?"↻ 부활 예정":"처치 예상":d.awaitingPlanning?"분열 직후 · 대기":py(p)+(v&&a.playerHp!==void 0?" "+My.format(v)+" m":""),m=a.playerHp===void 0?[]:fr(a.enemies.filter(E=>E.hp>0),d,a.arena.neighborRadius),h=u?.get(d.id);let y="";if(h){const{inTurns:E,threat:C}=h,A=C.kind==="contact"||a.playerHp<=C.damage,M=C.kind==="contact"?"접촉 즉사":`피해 ${C.damage}${A?" · 치명":""}`;y=`<span class="threat-forecast" data-threat-turn="${E}"><span>${E===1?"이번 턴":"다음 턴"} 예상</span> <strong${A&&E===1?' class="fatal-intent"':""}>${M}</strong></span>`}const x=[m.length?`<span>인접 ${m.map(E=>E.order+"번").join("·")}</span>`:"",d.hiveStacks?`<span>군체 ×${d.hiveStacks}</span>`:"",d.ownerId?"<span>새끼</span>":"",d.wound?`<span>${At("wound")} 상처 ${d.wound}</span>`:"",d.vulnerable?`<span>${At("vulnerability")} 취약 +${d.vulnerable.percent}% · ${d.vulnerable.remaining}턴</span>`:"",d.explosionStack?`<span>${At("explosive")} 폭발치 ${d.explosionStack}</span>`:""].filter(Boolean),g=l.get(d.id),b=d.maxShield?`<span class="enemy-shield">${At("shield")} 보호막 ${d.shield} / ${d.maxShield}</span>
        <i class="shield-bar" aria-hidden="true"><i style="width:${100*d.shield/d.maxShield}%"></i></i>
        ${g?`<span class="enemy-shield">↻ 보호막 +${g} 회복</span>`:""}`:"";return`<button class="target-card" data-target="${Dt(d.id)}" aria-pressed="${a.targetId===d.id}" ${a.phase==="planning"?"":"disabled"}>
        <strong>${d.order} · ${f}</strong><b>${Mo.format(d.hp)} / ${Mo.format(d.maxHp)} 체력</b>
        <i><i style="width:${100*d.hp/d.maxHp}%"></i></i>
        ${b}<span>${Gx(d.position)} · ${_}</span>${y}
        ${x.length?`<em class="lab-target-statuses">${x.join("")}</em>`:""}</button>`}).join("")+(a.divisionQueue.length?`<span class="spawn-queue">분열 대기 ${a.divisionQueue.length}마리</span>`:"")}const ba="zombie-shot.combat-lab.v1.setup.",Zn=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Rs=(n,e)=>Object.keys(n).every(t=>e.includes(t)),xs=n=>typeof n=="string"&&n.trim().length>0,Us=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=0,Sa=n=>Us(n)&&n>0,wa=n=>typeof n=="number"&&Number.isFinite(n),la=n=>wa(n)&&n>=0,Ou=n=>wa(n)&&n>0,xc=n=>n===void 0||Us(n),dh=n=>n.version===1&&xs(n.id)&&xs(n.name)&&typeof n.purpose=="string",Bu={approach:la,advance:la,preparation:Sa,summonHp:Sa,burstDamage:Us,burstRadius:la};function Sy(n){return Zn(n)&&Rs(n,["id","order","position","hp","archetype","overrides","ownerId","initialHp","initialVulnerability","initialExplosion"])&&xs(n.id)&&Us(n.order)&&xs(n.archetype)&&Object.hasOwn(Ft,n.archetype)&&Zn(n.position)&&Rs(n.position,["x","z"])&&wa(n.position.x)&&wa(n.position.z)&&Sa(n.hp)&&(n.initialHp===void 0||Sa(n.initialHp)&&n.initialHp<=n.hp)&&xc(n.initialVulnerability)&&xc(n.initialExplosion)&&(n.ownerId===void 0||xs(n.ownerId))&&(n.overrides===void 0||Zn(n.overrides)&&Object.entries(n.overrides).every(([e,t])=>Object.hasOwn(Bu,e)&&Bu[e](t)))}function hh(n){if(!Zn(n)||!Rs(n,["version","id","name","purpose","seed","arena","enemies","initialHeat"])||!dh(n)||!Us(n.seed)||!xc(n.initialHeat)||!Zn(n.arena)||!Rs(n.arena,["halfWidth","depth","neighborRadius"])||!Ou(n.arena.halfWidth)||!Ou(n.arena.depth)||!la(n.arena.neighborRadius)||!Array.isArray(n.enemies)||n.enemies.length>ci||!n.enemies.every(Sy))return!1;const e=n,{enemies:t}=e;return Bx(e.arena)&&new Set(t.map(i=>i.id)).size===t.length&&new Set(t.map(i=>i.order)).size===t.length&&t.every(i=>La(e.arena,t,i)&&(i.ownerId===void 0||i.archetype==="remnant"&&t.some(s=>s.id===i.ownerId&&s.archetype==="broodmother")))}function wy(n,e){if(!Zn(n)||!Rs(n,["version","id","name","purpose","weapon","ownedAmmo","attachments","magazine","recipes"])||!dh(n)||n.weapon!=="p220"||!Zn(n.ownedAmmo)||!Zn(n.attachments)||!Object.entries(n.ownedAmmo).every(([s,r])=>Mt(s)&&s!=="standard"&&Us(r))||!Object.entries(n.attachments).every(([s,r])=>Qn.includes(s)&&typeof r=="string"&&pi(r,"p220",s)))return!1;const t=jn(n.attachments),i=s=>Array.isArray(s)&&!!Ma(s,t);return Array.isArray(n.magazine)&&(e?n.magazine.length===0:i(n.magazine))&&As(n.ownedAmmo,n.magazine)&&(n.recipes===void 0||Array.isArray(n.recipes)&&n.recipes.every(i))}function mr(n,e=!1){return Zn(n)&&n.version===1&&Rs(n,["version","stage","build","targetId"])&&hh(n.stage)&&wy(n.build,e)&&(n.targetId===void 0||n.stage.enemies.some(t=>t.id===n.targetId))}function fh(n){let e;try{e=JSON.parse(n)}catch{throw new Error("설정 JSON을 읽을 수 없습니다.")}if(!mr(e))throw new Error("설정 버전, 배치, 장비 또는 탄약을 확인하세요.");return e}function ph(n){if(!mr(n))throw new Error("배치와 탄창을 확인하세요.");return JSON.stringify(n,null,2)}function Ey(n,e,t=localStorage){if(!xs(n))throw new Error("저장할 이름을 입력하세요.");t.setItem(ba+n.trim(),ph(e))}function Ty(n,e=localStorage){const t=e.getItem(ba+n.trim());if(!t)throw new Error("저장된 설정이 없습니다.");return fh(t)}function Ay(n=localStorage){const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);i?.startsWith(ba)&&e.push(i.slice(ba.length))}return e.sort((t,i)=>t.localeCompare(i,"ko"))}class yc{slots;loadout;hidden=[];constructor(e,t,i){this.loadout=Object.freeze({...e}),this.slots=Object.freeze(Zs(i,t,jn(e)))}get locked(){return Ma(this.slots,jn(this.loadout))}fit(e){const t=Zs(e,this.slots,this.slots.length);t.some((i,s)=>i!==this.slots[s])&&(this.slots=Object.freeze(t))}setLoadout(e,t){const i=jn(e);if(i!==this.slots.length){const s=[...this.slots,...this.hidden];this.hidden=s.slice(i),this.slots=Object.freeze(Zs(t,s,i))}this.loadout=Object.freeze({...e})}equip(e,t,i){if(t&&!pi(t,"p220",e))return!1;const s={...this.loadout};return t?s[e]=t:delete s[e],this.setLoadout(s,i),!0}edit(e,t,i){if(!Number.isInteger(e)||e<0||e>=this.slots.length||t!==null&&!Mt(t))return!1;const s=this.slots.map((r,a)=>a===e?t:r);return As(i,s)?(this.slots=Object.freeze(s),!0):!1}swap(e,t){if(this.slots[e]===void 0||this.slots[t]===void 0)return!1;const i=[...this.slots];return[i[e],i[t]]=[i[t],i[e]],this.slots=Object.freeze(i),!0}load(e,t){if(e.length>this.slots.length)return!1;const i=Ma(e,e.length);return!i||!As(t,i)?!1:(this.slots=Object.freeze(Zs(t,i,this.slots.length)),this.hidden=[],!0)}clear(){this.slots=Object.freeze(this.slots.map(()=>null)),this.hidden=[]}}class mh{constructor(e,t,i,s=[]){if(this.onChange=t,this.entryHp=i,this.mutations=s,!mr(e,i!==void 0)||!e.stage.enemies.length)throw new Error("시작 배치를 확인하세요.");this.starting=structuredClone(e),this.state=vc(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations),this.plan=new yc(e.build.attachments,e.build.magazine,this.state.remainingAmmo)}onChange;entryHp;mutations;starting;state;plan;get slots(){return this.plan.slots}get loadout(){return this.plan.loadout}get snapshot(){return structuredClone(this.starting)}committedCells=[];lastMagazine;intended;modified=!1;history=[];frames=[];generation=0;timer;get shots(){return this.frames.flatMap(e=>e.kind==="shot"?[e.shot]:[])}get echoes(){return this.frames.flatMap(e=>e.kind==="echo"?[e.echo]:[])}get canFire(){return this.state.phase==="planning"&&this.slots.some(Mt)&&As(this.state.remainingAmmo,this.slots)}currentBuild(){const e=this.plan.locked??this.intended;if(!e||e.length!==this.slots.length)return;const t=structuredClone(this.starting.build);return t.attachments={...this.loadout},t.magazine=[...e],this.modified&&(t.id="custom-build",t.name="사용자 빌드",t.recipes=[]),t}edited(e=!0,t=!1){if(e){this.modified=!0;const i=t&&this.intended?.length===this.slots.length?this.intended:void 0;this.intended=this.plan.locked??i,this.onChange()}return e}equip(e,t){return this.state.phase==="planning"&&this.edited(this.plan.equip(e,t,this.state.remainingAmmo),!0)}clearAttachments(){return this.state.phase!=="planning"?!1:(this.plan.setLoadout({},this.state.remainingAmmo),this.edited(!0,!0))}edit(e,t){return this.state.phase==="planning"&&this.edited(this.plan.edit(e,t,this.state.remainingAmmo))}swap(e,t){return this.state.phase==="planning"&&this.edited(this.plan.swap(e,t))}clearMagazine(){return this.state.phase!=="planning"?!1:(this.plan.clear(),this.edited())}loadRecipe(e){return this.state.phase!=="planning"||!this.plan.load(e,this.state.remainingAmmo)?!1:(this.intended=this.plan.locked??void 0,this.starting.build.magazine.every((t,i)=>t===e[i])||(this.modified=!0),this.onChange(),!0)}selectTarget(e){const t=oh(this.state,e);return t===this.state?!1:(this.state=t,this.onChange(),!0)}preview(){const e=this.slots.filter(Mt);return this.canFire?[..._c(this.state,e,this.loadout)]:[]}fire(){const e=this.slots.filter(Mt);if(!this.canFire)return!1;const t=_c(this.state,e,{...this.loadout}),i={targetId:this.state.targetId,magazine:[...e],attachments:{...this.loadout},fired:[]};this.committedCells=this.slots.flatMap((a,o)=>a?[o]:[]),this.history.push(i),this.intended=this.lastMagazine=e,this.frames=[];const s=++this.generation,r=()=>{for(;s===this.generation;){const a=t.next();if(a.done)return;const o=a.value;if(this.frames.push(o),o.kind==="shot"&&i.fired.push({targetId:o.targetId,round:o.shot.round,damage:o.shot.damage}),this.state=o.state,o.kind==="cleanup"&&this.plan.fit(this.state.remainingAmmo),this.onChange(o.kind),s!==this.generation)return;const l=vy(o);if(l>0){this.timer=setTimeout(r,l);return}}};return r(),!0}reset(e=this.starting){return!mr(e,this.entryHp!==void 0)||!e.stage.enemies.length?!1:(this.cancel(),this.starting=structuredClone(e),this.state=vc(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations),this.plan=new yc(e.build.attachments,e.build.magazine,this.state.remainingAmmo),this.frames=[],this.history=[],this.committedCells=[],this.lastMagazine=this.intended=void 0,this.modified=!1,this.onChange("reset"),!0)}cancel(){++this.generation,clearTimeout(this.timer)}}function Ry(n,e){n.innerHTML=`<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;const t=n.querySelector(".lab-loadout-grid"),i=Qn.map(r=>{const a=document.createElement("label");a.innerHTML=`<b>${Ts[r]}</b><select data-equipment="${r}"><option value="">미장착</option>
      ${Pa.filter(l=>ut[l].slot===r).map(l=>`<option value="${l}">${ut[l].name}</option>`).join("")}</select>
      <small hidden><span class="attachment-rarity"></span> · <span data-effect></span></small>`,t.append(a);const o=a.querySelector("select");return o.onchange=()=>e.equip(r,o.value||void 0),{slot:r,select:o,detail:a.querySelector("small"),rarity:a.querySelector(".attachment-rarity"),effect:a.querySelector("[data-effect]")}}),s=n.querySelector("[data-clear-equipment]");return s.onclick=()=>e.clearAttachments(),()=>{const r=Object.keys(e.loadout).length;n.querySelector("[data-equipped-count]").textContent=`${r} / ${i.length}`;const a=e.state.phase!=="planning";for(const{slot:o,select:l,detail:c,rarity:u,effect:d}of i){const f=e.loadout[o];if(l.value=f??"",l.disabled=a,c.hidden=!f,!f)continue;const p=ut[f];u.dataset.rarity=p.rarity,u.textContent=Zc[p.rarity],d.textContent=p.summary}s.disabled=a||!r}}function at(n,e,t){const i=Xu(n);return`<span class="ammo-stat" data-ammo-stat="${n}"${t?` data-ammo-description="${Dt(t)}"`:""}>${At(n)}<span class="sr-only">${i}${e===""?"":" "}</span>${e===""?"":`<b>${Dt(e)}</b>`}</span>`}function Cs(n,{live:e=!1,unit:t=""}={}){const i=n===1/0;return`<span class="ammo-stat" data-ammo-stat="stock"${i?' data-ammo-description="현재 탄약 무제한"':""}>${At("stock")}<span class="sr-only">${Xu("stock")} </span><b${e?" data-stock":""}${i?' aria-hidden="true"':""}>${i?"∞":n+t}</b>${i?'<span class="sr-only">무제한</span>':""}</span>`}const gh=()=>at("copy","","같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음"),Nt=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3}).format;function ku(n,e,t){const i=n.length>1&&n.every(s=>s===n[0])?`${Nt(n[0])}×${n.length}`:n.map(Nt).join("→");return at("damage",i,[e,...n.map((s,r)=>`${r+1}타 ${Nt(s)}`),t].filter(Boolean).join(" · "))}function vh(n,e=new Un,t){const i=Ae[t?.source??n],s=i===Ae.relay_round?i.detail.replace("75%",e.adjust("inheritancePercent",75,[])+"%"):"detail"in i?i.detail:void 0;if(t?.directBases.length){const a=t.directBases.map(o=>o.adjusted);return ku(a,"보너스 반영 기본 피해",s)}if(n==="copy")return gh();if(i.role==="support")return at("support",i.scope,i.detail);const r="secondHit"in i?[i.base,i.secondHit]:Array("hits"in i?i.hits:1).fill(i.base);if(i.base){const a=Zd(r),o=r.map((l,c)=>e.direct(l,{hit:c,hits:r.length,originalBase:l,highestHit:a}));if(o.some((l,c)=>l!==r[c]))return ku(o,"장착 효과 반영 기본 피해",s)}return"secondHit"in i?at("damage",`${i.base}→${i.secondHit}`,`기본 피해 · 첫 타격 ${i.base}, 두 번째 타격 ${i.secondHit}`):"hits"in i?at("damage",`${i.base}×${i.hits}`,`기본 피해 ${i.base}씩 ${i.hits}회 타격`):at("damage",i.base,s)}function Jn(n,e=!1,t=new Un,i){const s=i?.shot,r=Ae[s?.source??n],a=[];if(r.role==="support")a.push(at("support",r.scope+" · "+r.summary,i?.supportDetail?`${i.supportDetail} · ${r.detail}`:r.detail));else{(n!=="copy"||s?.directBases.length)&&a.push(vh(n,t,s));const c=s?s.heatAfter-s.heatBefore:Ae[n].heat;a.push(at("heat","+"+Nt(c),s?`발열 +${Nt(c)} · 타격 시 열 ${Nt(s.heatBefore)} (피해 ×${Nt(Kc(s.heatBefore))})`:void 0))}n==="copy"&&a.push(s?.source?at("copy","",`${Ae[s.source].name} 복제`):gh());const o=i?.amplified?2:1;if("stack"in r&&r.stack){const c=r.stack*o;a.push(at("explosive","+"+c,`생존한 표적에 폭발치 +${c}`))}if("adjacentStack"in r){const c=r.adjacentStack*o;a.push(at("spread","+"+c,`인접한 적에게 폭발치 +${c}`))}if(r.role==="attack"&&(n!=="copy"||s?.source)){const c=("consumption"in r?r.consumption:mc.consumption)*100,u=t.adjust("explosionConsumptionPercent",c,[],{max:100});("consumption"in r||u!==c)&&a.push(at("consumption",Nt(u)+"%",`기폭할 때 표적의 폭발치 ${Nt(u)}% 소모`))}if("wound"in r){const c=s?.woundApplied??r.wound;a.push(at("wound","+"+c,s?`표적에 적용된 상처 +${c}`:`생존한 표적에 상처 +${c}`))}if("transferBps"in r){const c=s?.hits[0]?.ownTransferBps??r.transferBps,u=t.transferRate(c,!1,[])/100,d=t.transferRate(c,!0,[])/100;a.push(at("transfer",Nt(u)+"%",`같은 표적의 이번 턴 직전 유효 타격 피해 중 ${Nt(u)}% 전이 · 두 타격 중 높은 고유 전이율 적용`+(u!==d?` · 취약한 표적에게는 ${Nt(d)}%`:"")))}if(!("transferBps"in r)&&s?.hits[0]?.ownTransferBps){const c=s.hits[0].ownTransferBps/100;a.push(at("transfer",Nt(c)+"%","지원 반영 고유 충격 전이율 "+Nt(c)+"%"))}const l=s?.hits.filter(c=>c.appliedTransferBps);if(l?.length&&a.push(at("transfer","",l.map(c=>`${c.directIndex+1}타 전이율 ${Nt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`).join(" · "))),"turns"in r){const c=s?s.appliedVulnerability:t.adjust("vulnerabilityPercent",r.percent,[]);a.push(at("vulnerability",`+${c}%`,`취약 상태인 표적이 받는 피해 +${c}%`),at("turns",`${r.turns}턴`,`취약 상태가 ${r.turns}턴 동안 지속`))}if("previousRatio"in r){const c=t.adjust("inheritancePercent",r.previousRatio*100,[]);a.push(at("followUp",Nt(c)+"%",`직전 공격탄의 보정 직접 피해 중 ${Nt(c)}% 추가`+(s?` · ${n==="copy"?"복제한":"이번"} 추가 피해 +${Nt(s.bonus)}`:"")))}if("lastBonus"in r&&a.push(at("finisher",`×${1+r.lastBonus}`,`탄창의 마지막 탄일 때 기본 피해 ${1+r.lastBonus}배`)),"threshold"in r&&a.push(at("execution",`×${1+r.bonus}`,`표적의 남은 체력이 ${r.threshold}% 이하일 때 기본 피해 ${1+r.bonus}배`)),"bonusFactor"in r&&a.push(at("vulnerability",`×${r.bonusFactor}`,`표적이 취약 상태일 때 이 탄에 적용되는 취약 추가 피해율 ${r.bonusFactor}배`)),"perRound"in r&&a.push(at("resonance","+"+r.perRound,`탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${r.perRound}`)),"perType"in r&&a.push(at("mixed","+"+r.perType,`탄창에 장전된 서로 다른 탄종 하나당 피해 +${r.perType}`)),"perPriorHit"in r&&a.push(at("convergence","+"+r.perPriorHit,`이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${r.perPriorHit}`)),"pursuitDamage"in r&&a.push(at("pursuit","+"+r.pursuitDamage,`직전 탄의 계열이 다를 때 추가 타격 +${r.pursuitDamage}`)),"echoDamage"in r&&a.push(at("echo","+"+r.echoDamage,`표적이 살아 있으면 턴 종료 시 추가 타격 +${r.echoDamage}`)),s?.bonus&&!("previousRatio"in r)&&a.push(at("damage","",`탄 고유 조건으로 기본 피해 +${Nt(s.bonus)}`)),i?.resourceDetail&&a.push(at("support","",i.resourceDetail)),s?.hits.length&&a.push(at("damage","",`직접 타격 피해 · ${s.hits.map(c=>`${c.directIndex+1}타 ${c.damage}`).join(" · ")}`)),s?.explosion?.hits.length&&a.push(at("explosive","",`기폭 피해 · ${s.explosion.hits.map(({hit:c})=>c.damage).join(" / ")}`)),i?.echo){const c=i.echo,u=c.appliedTransferBps?` · 전이율 ${Nt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`:"";a.push(at("echo","",`턴 종료 반향 피해 ${c.damage}${u}`))}return`<span class="ammo-stats-row"${e?"":` data-ammo-info tabindex="0" role="group" aria-label="${Ae[n].name} 능력치"`}>${a.join("")}</span>`}const $s={standard:"일반 피해",reinforced:"일반 피해",split_round:"다회 피해",pursuit_round:"다회 피해",echo_round:"다회 피해",wedge_round:"다회 피해",follow_up:"추가 피해",finisher:"추가 피해",execution:"추가 피해",resonance:"추가 피해",mixed:"추가 피해",vulnerability:"취약",pain:"취약",wounding_round:"상처 피해",serrated_round:"상처 피해",conduit_round:"충격 피해",pulse_round:"충격 피해",convergence_round:"충격 피해",explosive:"폭발 피해",highExplosive:"폭발 피해",stickyCharge:"폭발 피해",dispersal:"폭발 피해",residual:"폭발 피해",copy:"미분류",vent_round:"열 소모",bequest_round:"상태 상속",relay_round:"추가 피해",transmute_round:"상처 전환",fork_round:"다회 피해",linked_round:"다회 피해",amplify_round:"지원",lead_round:"지원",repeat_round:"지원",overheat_round:"지원",terminal_round:"지원",insulate_round:"지원",heat_charge_round:"지원",preserve_round:"지원",bank_round:"지원",conduct_round:"지원"},bo={category:"탄종별",base:"피해량",heat:"발열"},Xs=["category","base","heat"];function Cy(n,e,t){const i=new Map;for(const d of e.querySelectorAll("[data-round]"))Mt(d.dataset.round)&&i.set(d.dataset.round,d);const s=Object.keys($s).filter(Mt),r=[...new Set(s.map(d=>$s[d]))];let a="category";const o={base:!1,heat:!0},l=document.createElement("select");l.setAttribute("aria-label","탄약 분류"),l.innerHTML='<option value="">전체</option><option value="attack">공격</option><option value="support">지원</option>',n.before(l),l.addEventListener("change",c);function c(){for(const[p,v]of Xs.entries()){const _=u[p],m=v===a,h=m&&v!=="category";_.tabIndex=m?0:-1,_.setAttribute("aria-selected",String(m)),_.textContent=bo[v]+(h?o[v]?" ↑":" ↓":""),_.setAttribute("aria-label",bo[v]+(h?o[v]?" 오름차순":" 내림차순":"")),_.title=h?(v==="base"?"기본 피해":"발열")+(o[v]?" 높은 순으로 전환":" 낮은 순으로 전환"):bo[v],m&&e.setAttribute("aria-labelledby",_.id)}const d=document.createDocumentFragment(),f=s.filter(p=>t(p)&&(!l.value||Ae[p].role===l.value));if(a==="category"){let p="";f.sort((v,_)=>r.indexOf($s[v])-r.indexOf($s[_]));for(const v of f){const _=$s[v];if(_!==p){const m=document.createElement("h4");m.textContent=_,d.append(m),p=_}d.append(i.get(v))}}else{const p=a,v=f.sort((_,m)=>{if(p==="base"&&(_==="copy"||m==="copy"))return+(_==="copy")-+(m==="copy");const h=Ae[_][p]-Ae[m][p];return o[p]?h:-h});for(const _ of v)d.append(i.get(_))}e.replaceChildren(d),e.scrollTop=0}const u=Xs.map((d,f)=>{const p=document.createElement("button");return p.type="button",p.id=`ammo-sort-${d}`,p.setAttribute("role","tab"),p.setAttribute("aria-controls",e.id),p.addEventListener("click",()=>{d===a&&d!=="category"&&(o[d]=!o[d]),a=d,c()}),p.addEventListener("keydown",v=>{const _={ArrowLeft:-1,ArrowRight:1,Home:-f,End:Xs.length-1-f};if(v.key===" "&&v.stopPropagation(),!Object.hasOwn(_,v.key))return;v.preventDefault();const m=(f+_[v.key]+Xs.length)%Xs.length;m!==f&&(u[m].focus(),u[m].click())}),n.append(p),p});return c(),c}const ps=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),Py=new Intl.NumberFormat("ko-KR",{minimumFractionDigits:2,maximumFractionDigits:2}),Ly={SUPPORT:"지원",HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"},Ii=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3});function Iy(n){if(!n.source)return"복제 대상 없음";const e={follow_up:"후속",relay_round:"표적 전환",finisher:"종결",execution:"처형",resonance:"동조",mixed:"혼합",convergence_round:"집속"},t=[];return n.round==="copy"&&t.push(`${Ae[n.source].name} 복제`),n.bonus&&t.push(`${e[n.source]} +${n.bonus}`),n.applied?t.push(`취약 ${n.appliedVulnerability}% · ${Ae.vulnerability.turns}턴`):n.percent&&t.push(`취약 +${n.percent}%`),n.woundApplied&&t.push(`상처 +${n.woundApplied}`),t.join(" · ")}function rl(n,e){const t=[];if(n.source==="vent_round"&&!n.spentHeat&&t.push("사용할 열 없음"),n.spentHeat&&t.push("열 "+(n.heatBefore+n.spentHeat)+" → "+n.heatBefore),n.convertedWound&&t.push("상처 −"+n.convertedWound+" · 폭발치 +"+n.convertedStack),n.bankUsed&&t.push("축적 +"+n.bankUsed+(n.hits.length?" 사용":" · 타격 없이 소모")),n.inheritance){const{lane:i,wound:s,explosionStack:r}=n.inheritance;t.push(e[i]+" 상속 · 상처 +"+s+" · 폭발치 +"+r)}return n.preserved&&t.push("재고 보존"),t.join(" · ")}function Ps(n){const{absorbed:e,removed:t}=n;return[e&&`보호막 −${e}`,t&&`체력 −${t}`].filter(Boolean).join(" · ")}function _h(n,e,t=!1){if(!t&&!n.shared&&!n.absorbed)return"";const i=n.shared;return`${e[n.lane??0]} ${Ps(n)}`+(i?` · ${e[i.lane]} 분담 ${i.assigned} (${Ps(i)})`:"")}function xh(n,e){const t=n.woundDamage?` <small>${At("wound")} 상처 +${n.woundDamage}</small>`:"",i=n.impactBonus?` <small>${At("transfer")} 전이 +${n.impactBonus}</small>`:"";return`<span class="lab-hit"><span>${e}</span> <b data-hit-damage>${n.damage}</b>${t}${i}</span>`}const Dy={baseDamage:"기본 피해",capacity:"탄창 용량",cooling:"냉각량",openingHeat:"시작 열",heatOnShot:"발사 열",vulnerabilityPercent:"취약 증폭률",transferBps:"전이율",vulnerableTransferBps:"전이율",explosionConsumptionPercent:"폭발치 소모율",inheritancePercent:"직전 피해 계승률"};function al(n){const e=n.kind.endsWith("Bps")?100:1,t=e===100||n.kind.endsWith("Percent")?"%":"",i=n.hit===void 0?"":`${n.hit+1}타 · `,s=(n.after-n.before)/e;return`${i}${ut[n.id].name} · ${Dy[n.kind]} ${Ii.format(n.before/e)}${t} → ${Ii.format(n.after/e)}${t} (${s>0?"+":""}${Ii.format(s)}${t?"%p":""})`}function Uy(n,e,t){const i=Number.isFinite(n.before)?`체력 ${n.before} → ${n.after}${n.damage!==n.removed?` · 실제 감소 ${n.removed}`:""}`:"",s=[Iy(n),rl(n,t),i,...n.hits.map(l=>_h(l,t))].filter(Boolean).join(" · "),r=n.explosion?.hits.map(({lane:l,hit:c})=>`<span class="lab-hit lab-blast-hit">${At("explosive")} ${t[l]} 폭발 <b data-blast-damage>${c.modifiedDamage}</b>${c.woundDamage?` <small>${At("wound")} 상처 +${c.woundDamage}</small>`:""}</span>`).join("")??"",a=n.hits.reduce((l,c)=>l+c.damage,0),o=r||n.hits.length>1||n.hits.some(l=>l.woundDamage||l.impactBonus)?`<div class="lab-hits">${n.hits.map(l=>xh(l,`${t[l.lane??0]} · ${l.directIndex+1}타`)).join("")}${r}</div>`:"";return`<li><strong class="lab-shot-name">${n.index+1} · ${Ae[n.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${Ii.format(n.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${Ii.format(n.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${Py.format(Kc(n.heatBefore))}</em></span><b data-final-damage>${Ii.format(a)}</b></div>
    </div>
    ${s?`<small>${s}</small>`:""}${o}
    <details class="lab-shot-detail"><summary>판정 상세 · ${e} · 열 ${ps.format(n.heatBefore)} → ${ps.format(n.heatAfter)}</summary>
    <div>${n.directBases.map(({original:l,adjusted:c},u)=>`<span>${u+1}타 · 기본 ${l} → ${Ii.format(c)} · 최종 ${n.hits.find(d=>d.directIndex===u)?.damage??0}</span>`).join("")}
    ${n.activations.map(l=>`<span>${al(l)}</span>`).join("")}</div></details></li>`}function Ny(n,e){const{shot:t,state:i}=n,s=i.enemies.map(o=>e(o.id)),r=[Ae[t.round].name+" → "+e(n.targetId),At("damage")+" 피해 "+t.damage],a=t.hits.map(o=>_h(o,s,!!i.enemies[o.lane??0]?.maxShield)).filter(Boolean);t.source==="fork_round"&&!t.hits.some(o=>o.shared)&&r.push(...t.hits.map(o=>s[o.lane]+" 직접 "+o.damage));for(const{lane:o,hit:l}of t.explosion?.hits??[])i.enemies[o]?.maxShield?r.push(s[o]+" 폭발 "+Ps(l)):o!==t.explosion?.origin&&r.push(At("explosive")+" "+s[o]+" 폭발 "+l.damage);return t.woundApplied&&r.push("상처 +"+t.woundApplied),r.push(rl(t,s)),`<li>${r.filter(Boolean).join(" · ")}${a.map(o=>`<span class="allocation">${o}</span>`).join("")}</li>`}function Fy({shotIndex:n,hit:e,activations:t},i){return`<li data-echo><strong class="lab-shot-name">${n+1} · 반향 · ${i}</strong>
    <div class="lab-hits">${xh(e,"턴 종료 타격")}${t.map(al).join(" · ")}</div>
    ${e.absorbed?`<small>${Ps(e)}</small>`:Number.isFinite(e.before)?`<small>체력 ${e.before} → ${e.after}</small>`:""}</li>`}function yh(n,e,t,i="laboratory"){const s=i==="laboratory",r=Object.keys(Ae).filter(Mt);n.innerHTML=`<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-selected></span></div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    <output class="volley-effects" aria-live="polite"></output>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${s?'<details class="lab-equipment"></details>':""}
    <details class="ammo-drawer" open><summary>탄약 선택</summary>
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${r.map(h=>`<button data-round="${h}" data-family="${Ae[h].family}" data-ammo-info>
        <i class="round-mark" aria-hidden="true"></i><b class="lab-ammo-name">${Ae[h].name} <small>${nn(h)?"지원":"공격"}</small></b>
        <span class="sr-only">${Ly[Ae[h].family]} 계열 </span>${Cs(h==="standard"?1/0:0,{live:!0})}${Jn(h,!0)}</button>`).join("")}</div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;const a=h=>n.querySelector(h),o=[...n.querySelectorAll("[data-round]")],l=Cy(a(".lab-sort-tabs"),a(".lab-choices"),h=>pr(e.state.ownedAmmo,h)>0),c=s?Ry(a(".lab-equipment"),e):void 0;let u=0,d,f=new Un,p=[];const v=a(".recipe-error");n.addEventListener("click",h=>{const y=h.target.closest("button");if(!y||y.disabled||!t()||e.state.phase!=="planning")return;const{slot:x,round:g,shift:b,recipe:E}=y.dataset;if(v.textContent="",y.hasAttribute("data-fire")){e.fire();return}if(E!==void 0){const C=p[Number(E)];C&&!e.loadRecipe(C)&&(v.textContent=C.length>e.slots.length?"탄창 용량이 다릅니다.":"이 배열에 필요한 탄약이 부족합니다.");return}if(x!==void 0)u=Number(x);else if(Mt(g))e.edit(u,g)&&(u=(u+1)%e.slots.length);else if(b){const C=u+Number(b);e.swap(u,C)&&(u=C)}else if(y.hasAttribute("data-clear"))e.edit(u,null);else return;m()});function _(h){if(!t()||h.defaultPrevented||h.isComposing||h.repeat||h.ctrlKey||h.altKey||h.metaKey||h.target instanceof Element&&h.target.closest("input, textarea, select, summary, [contenteditable]")||e.state.phase!=="planning")return;const y=/^[1-5]$/.test(h.key)&&n.querySelector(`[data-slot="${Number(h.key)-1}"]`);y?(h.preventDefault(),u=Number(y.dataset.slot),e.edit(u,null),a(`[data-slot="${Number(h.key)-1}"]`).focus()):h.code==="KeyR"?(h.preventDefault(),e.fire()):h.code==="Space"&&!(h.target instanceof Element&&h.target.closest("button:not([data-slot])"))&&(h.preventDefault(),u=0,e.clearMagazine(),a("[data-slot]").focus())}window.addEventListener("keydown",_);function m(h=e.preview()){d!==e.loadout&&(d=e.loadout,f=new Un(d),o.forEach(V=>{V.querySelector(".ammo-stats-row").outerHTML=Jn(V.dataset.round,!0,f)}));const y=e.state,x=y.phase==="planning",g=e.snapshot,b=h.filter(V=>V.kind==="shot"||V.kind==="support"),E=e.frames.filter(V=>V.kind==="shot"||V.kind==="support"),C=new Set(E.map(V=>V.kind==="support"?V.support.index:V.shot.index)),A=x?b:E,M=x?h:e.frames,S=e.frames.at(-1),T=e.slots.flatMap((V,G)=>V?[G]:[]),I=T.indexOf(u);function F(V,G,ae){const Z=new Map;for(const ve of V){if(ve.kind!=="support")continue;const pe=ve.support,Ie=Ae[pe.round],nt=V.flatMap(ie=>{if(ie.kind!=="shot")return[];const Q=ie.shot.supportUses.find(ce=>ce.index===pe.index);return Q?[{slot:G[ie.shot.index]+1,useful:Q.useful}]:[]}),Ne=(Ie.scope==="다음 탄"||Ie.scope==="남은 탄")&&!nt.length&&pe.applied&&ae,D=[Ie.name,Ie.scope,pe.note,...nt.map(ie=>ie.slot+"번 칸"+(ie.useful?"":" · 적용 효과 없음")),Ne?"남은 대상 없음":"",pe.heatBefore!==pe.heatAfter?"열 "+pe.heatBefore+" → "+pe.heatAfter:""];Z.set(pe.index,{text:D.filter(Boolean).join(" · "),warning:!pe.applied||Ne||nt.length>0&&nt.every(ie=>!ie.useful)})}return Z}const z=F(b,T,!0),O=F(E,e.committedCells,y.phase!=="firing"),W=(y.effects??[]).map(V=>Ae[V.round].scope+" · "+V.note);!x&&S?.kind==="support"&&!S.support.applied&&W.push(Ae[S.support.round].name+" · "+S.support.note),y.bank&&W.push("이번 턴 첫 공격 +"+y.bank),x&&T.length&&e.slots.every(V=>!V||nn(V))&&W.push("지원탄만 장전 · 적 행동 진행");const J=h.at(-1)?.state;x&&b.length<T.length&&W.push("표적 소진 · 남은 탄 미사용"),!s&&J?.phase==="defeat"&&W.push("사망 예상");const U=h.find(V=>V.kind==="turn");if(U?.state.divisionQueue.length&&W.push("분열 대기 "+U.state.divisionQueue.length),J&&U&&J.phase==="planning"){const V=U.state.enemies.filter(ae=>ae.revivalPending).length;V&&W.push("다음 턴 부활 "+V);const G=J.enemies.filter(ae=>ae.origin==="division"&&ae.hp>0&&!y.enemies.some(Z=>Z.id===ae.id));G.length&&W.push("분열체 등장 "+G.length)}x&&I>=0&&W.push(z.get(I)?.text??""),a(".volley-effects").textContent=W.filter(Boolean).join(" / ");const Y=document.activeElement,re=Y?.dataset.slot,te=Y?.dataset.recipe,fe=V=>{const G=y.enemies.find(ae=>ae.id===V)??J?.enemies.find(ae=>ae.id===V)??g.stage.enemies.find(ae=>ae.id===V);return G?`${"origin"in G&&G.origin==="division"?"소형 잔존자":Ft[G.archetype].name} ${G.order}`:"표적"};c?.(),u=Math.min(u,e.slots.length-1),a("[data-selected]").textContent=x?`${u+1}번 칸 편집`:"",a(".lab-slots").innerHTML=e.slots.map((V,G)=>{const ae=(x?T:e.committedCells).indexOf(G),Z=A.find(ne=>(ne.kind==="shot"?ne.shot.index:ne.support.index)===ae),ve=Z?.kind==="shot"&&Z.shot.round===V?Z.shot:void 0,pe=ve?.supportUses.some(ne=>ne.useful&&A.some(le=>le.kind==="support"&&le.support.index===ne.index&&le.support.round==="amplify_round")),Ie=M.find(ne=>ne.kind==="echo"&&ne.echo.shotIndex===ae),nt=(x?z:O).get(ae)?.text,Ne=V?Jn(V,!0,f,{shot:ve,amplified:pe,supportDetail:nt,echo:Ie?.kind==="echo"?Ie.echo.hit:void 0,resourceDetail:ve&&Z?rl(ve,Z.state.enemies.map(ne=>fe(ne.id))):void 0}):"",D=V!==null&&(y.phase==="victory"&&!C.has(ae)||x&&b.length>0&&ae>=b.length),ie=x&&z.get(ae)?.warning,Q=e.slots[u],ce=Q&&nn(Q)&&Ae[Q].scope==="남은 탄",se=b.some(ne=>ne.kind==="shot"&&ne.shot.index===ae&&ne.shot.supportUses.some(le=>le.index===I&&(!ce||le.useful))),me=S?.kind==="support"&&S.support.index===ae&&!x;return`<button ${se&&V?"data-recipient":""} ${me&&V?"data-activating":""} data-slot="${G}" data-round-id="${V??""}" data-family="${V?Ae[V].family:""}" aria-pressed="${G===u}" ${x?"":"disabled"}${V?" data-ammo-info":""}><small>${G+1}${se&&V?" · 대상":ie?' <span aria-hidden="true">⚠</span><span class="sr-only">효과 없음</span>':""}</small><i class="round-mark"></i><b>${V?Ae[V].name:"빈 칸"}</b><span>${D?x?"미발사 예상":"미발사":V?vh(V,f,ve):"—"}</span>${V?`<template data-ammo-details>${Ne}</template>`:""}</button>`}).join(""),re!==void 0&&x&&n.querySelector(`[data-slot="${re}"]`)?.focus({preventScroll:!0}),o.forEach(V=>{const G=V.dataset.round,ae=e.slots.filter((Z,ve)=>ve!==u);V.disabled=!x||pr(y.remainingAmmo,G,ae)<=0,V.querySelector("[data-stock]").textContent=G==="standard"?"∞":String(y.remainingAmmo[G]??0)}),n.querySelectorAll("[data-shift],[data-clear]").forEach(V=>{const G=u+Number(V.dataset.shift??0);V.disabled=!x||G<0||G>=e.slots.length}),a("[data-fire]").disabled=!e.canFire;const Oe=[...s?[{label:"추천 탄창",rounds:g.build.magazine},...(g.build.recipes??[]).map((V,G)=>({label:`배열 ${G+2}`,rounds:V}))]:[],...e.lastMagazine?[{label:"직전 탄창",rounds:e.lastMagazine}]:[],{label:"표준탄 채우기",rounds:Array(e.slots.length).fill("standard")}];p=Oe.map(V=>V.rounds),a(".lab-recipes").innerHTML=Oe.map(({label:V,rounds:G},ae)=>`<button data-recipe="${ae}" ${x?"":"disabled"}>${V}${G.length>e.slots.length?" · 용량 불일치":As(y.remainingAmmo,G)?"":" · 부족"}</button>`).join(""),te!==void 0&&x&&n.querySelector(`[data-recipe="${te}"]`)?.focus({preventScroll:!0}),a("[data-preview]").innerHTML=b.length?`<ol>${h.map(V=>{const G=V.events.flatMap(Z=>Z.type==="burst"?Z.hits.map(({targetId:ve,hit:pe})=>`<li>파열 → ${fe(ve)} · ${Ps(pe)}</li>`):[]).join("");return(V.kind==="shot"?Ny(V,fe):V.kind==="support"?`<li>${z.get(V.support.index)?.text}</li>`:V.kind==="echo"?`<li>${At("echo")} 반향 → ${fe(V.targetId)} · 피해 ${V.echo.hit.damage}${V.state.enemies.some(Z=>Z.id===V.targetId&&Z.maxShield)?" · "+Ps(V.echo.hit):""}</li>`:V.kind==="turn"?`<li>냉각 −${ps.format(V.cooling)} · 열 ${ps.format(V.state.weaponHeat)}</li>`:V.kind==="cleanup"?V.events.map(Z=>{if(Z.type==="shieldRestore")return`<li>${At("shield")} ${fe(Z.enemyId)} · 보호막 +${Z.amount} → ${Z.max} / ${Z.max}</li>`;if(Z.type==="revive"){const ve=V.state.enemies.find(pe=>pe.id===Z.enemyId);return`<li>${fe(Z.enemyId)} 부활 · 체력 1${ve?.maxShield?" · 보호막 0":""}</li>`}return""}).join(""):V.kind==="approach"&&V.damage?`<li>${fe(V.actorId)} → 체력 −${V.damage}${V.lethal?" · 사망":""}</li>`:"")+G}).join("")}</ol>`:x?"탄약을 한 발 이상 장전하세요.":"사격 준비 중 확인할 수 있습니다.",a("[data-log]").innerHTML=e.frames.length?`<ol>${e.frames.map(V=>V.kind==="shot"?Uy(V.shot,fe(V.targetId),V.state.enemies.map(G=>fe(G.id))):V.kind==="support"?`<li>${O.get(V.support.index)?.text}</li>`:V.kind==="echo"?Fy(V.echo,fe(V.targetId)):V.kind==="turn"?`<li>냉각 −${ps.format(V.cooling)} · 열 ${ps.format(V.state.weaponHeat)} ${V.activations.map(al).join(" · ")}</li>`:"").join("")}</ol>`:"<p>아직 발사한 탄이 없습니다.</p>"}return{render:m,reset(){u=0,v.textContent="",l()},destroy(){window.removeEventListener("keydown",_)}}}const Hu={approach:"접근 거리",advance:"특수 접근 거리",preparation:"준비 행동 수",summonHp:"새끼 체력",burstDamage:"파열 피해",burstRadius:"파열 반경"},zy={remnant:["approach"],pouncer:["preparation","advance"],rambeast:["approach","preparation","advance"],burstSac:["approach","burstDamage","burstRadius"],artillery:["preparation"],broodmother:["approach","preparation","summonHp"],colossus:["approach","preparation","advance"]},Oy={remnant:"●",pouncer:"◆",rambeast:"⬟",burstSac:"✹",artillery:"▲",broodmother:"✦",colossus:"⬢"},ua=n=>Math.round(n*100)/100;function Gn(n,e,t,i=!1){return`<label>${e}<input type="number" data-field="${n}" step="${i?"1":"any"}" value="${ua(t)}"></label>`}function By(n,e,t,i){let s=t??e.enemies[0]?.id,r=s?null:"remnant",a=!1,o="";const l=()=>e.enemies.find(m=>m.id===s),c=()=>{e.id="custom-stage",e.name="사용자 배치",e.purpose="",i(s)};function u(){const m=l(),{arena:h,enemies:y}=e,x=m?Kn(m):null,g=m?.archetype==="burstSac"&&x!==null,b=g?x.burstRadius:h.neighborRadius,E=m?fr(y,m,b):[],C=[...y].sort((A,M)=>A.order-M.order);n.innerHTML=`<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${y.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries(Ft).map(([A,M])=>`<button data-place="${A}" aria-pressed="${r===A}" ${y.length>=ci?"disabled":""}>${M.name}</button>`).join("")}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${h.halfWidth*2}/${h.depth}">${C.map(A=>{const M=Ft[A.archetype].footprint;return`<button data-marker="${Dt(A.id)}" class="floor-marker" data-near="${E.includes(A)}" data-type="${A.archetype}" aria-label="${Ft[A.archetype].name} ${A.order} 선택" aria-pressed="${A.id===s}" style="left:${(A.position.x/h.halfWidth+1)*50}%;bottom:${A.position.z/h.depth*100}%;width:${M/h.halfWidth*100}%;height:${2*M/h.depth*100}%"><b>${Oy[A.archetype]}</b><small>${A.order}</small></button>`}).join("")}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${o||(r?`${Ft[r].name} · 놓을 위치를 누르세요.`:m?"바닥을 누르거나 표식을 끌어 위치를 바꿉니다.":"감염체를 고른 뒤 바닥을 누르세요.")}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${y.length?"":"disabled"}>모두 비우기</button></div>
    <div class="edit-roster">${C.map(A=>`<button data-enemy="${Dt(A.id)}" aria-pressed="${A.id===s}"><b>${A.order} · ${Ft[A.archetype].name}</b><span>HP ${A.hp.toLocaleString("ko-KR")}</span></button>`).join("")||"<p>배치된 감염체가 없습니다.</p>"}</div>
    ${m&&x?`<div class="section-title"><h3>${Ft[m.archetype].name}</h3><div><button data-duplicate ${y.length>=ci?"disabled":""}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${Gn("x","좌우 X",m.position.x)}${Gn("z","앞뒤 Z",m.position.z)}${Gn("hp","최대 체력",m.hp,!0)}</div>
    <p class="neighbor-readout">${g?"사망 파열":"인접 폭발"} · 반경 ${ua(b)} m · ${E.length?E.map(A=>`${A.order}번 ${Ft[A.archetype].name}`).join(", "):"인접 표적 없음"}</p>
    <details data-advanced ${a?"open":""}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${Gn("distance","시작 거리 (m)",Math.hypot(m.position.x,m.position.z))}
    ${zy[m.archetype].map(A=>Gn(A,A==="preparation"&&m.archetype==="broodmother"?"소환 사이 이동 횟수":Hu[A],x[A],["preparation","summonHp","burstDamage"].includes(A))).join("")}
    ${Gn("initialHp","시작 체력",m.initialHp??m.hp,!0)}${Gn("initialVulnerability","시작 취약 %",m.initialVulnerability??0,!0)}${Gn("initialExplosion","시작 폭발치",m.initialExplosion??0,!0)}${Gn("initialHeat","시작 열",e.initialHeat??0,!0)}
    ${m.archetype==="remnant"?`<label>소환 주인<select data-owner><option value="">독립</option>${y.filter(A=>A.archetype==="broodmother").map(A=>`<option value="${Dt(A.id)}" ${m.ownerId===A.id?"selected":""}>무덤어미 ${A.order}</option>`).join("")}</select></label>`:""}</div></details>`:""}
    </section>`,n.querySelector("details")?.addEventListener("toggle",A=>{a=A.target.open})}function d(){const m=e.enemies.length+1;let h="e"+m;for(;e.enemies.some(y=>y.id===h);)h+="-new";return{id:h,order:m}}function f(m){s=m,r=null,o="",i(m),u()}function p(m,h){const y=e.enemies.find(g=>g.id===h),x=y?{...y,position:m}:r&&e.enemies.length<ci?{...d(),archetype:r,hp:Ft[r].hp,position:m}:void 0;x&&(La(e.arena,e.enemies,x)?(y?y.position=m:(x.order=va(e.enemies),e.enemies.push(x)),s=x.id,r=null,o="",c()):o="경계 안의 겹치지 않는 위치를 선택하세요.",u())}function v(m,h,y){const x=m.getBoundingClientRect();return{x:ua(((h-x.left)/x.width*2-1)*e.arena.halfWidth),z:ua((1-(y-x.top)/x.height)*e.arena.depth)}}let _;n.onpointerdown=m=>{const h=m.target.closest("[data-marker]");!h||m.button!==0||(h.setPointerCapture(m.pointerId),_={id:h.dataset.marker,startX:m.clientX,startY:m.clientY,pointer:m.pointerId,marker:h})},n.onpointermove=m=>{if(!_||_.pointer!==m.pointerId)return;const h=_.marker.parentElement,y=v(h,m.clientX,m.clientY);_.marker.style.left=`${(y.x/e.arena.halfWidth+1)*50}%`,_.marker.style.bottom=`${y.z/e.arena.depth*100}%`},n.onpointercancel=()=>{_=void 0,u()},n.onpointerup=m=>{if(!_||_.pointer!==m.pointerId)return;const{id:h,startX:y,startY:x,marker:g}=_;_=void 0,Math.hypot(m.clientX-y,m.clientY-x)>4?p(v(g.parentElement,m.clientX,m.clientY),h):f(h)},n.onclick=m=>{const h=m.target,y=h.closest(".arena-floor");if(y&&!h.closest("[data-marker]")){p(v(y,m.clientX,m.clientY),r?void 0:s);return}const x=h.closest("button");if(!x||x.disabled)return;const g=l();if(o="",x.dataset.place)r=x.dataset.place,s=void 0;else if(x.dataset.enemy||x.dataset.marker){f(x.dataset.enemy??x.dataset.marker);return}else if(x.hasAttribute("data-empty"))e.enemies=[],s=void 0,r="remnant",c();else if(g&&x.hasAttribute("data-remove"))e.enemies=e.enemies.filter(b=>b.id!==g.id&&b.ownerId!==g.id),s=e.enemies[0]?.id,s||(r="remnant"),c();else if(g&&x.hasAttribute("data-duplicate")&&e.enemies.length<ci){const b={...structuredClone(g),...d()},E=el(e.arena,e.enemies,b);E?(b.position=E,b.order=va(e.enemies),e.enemies.push(b),s=b.id,c()):o="복제할 공간이 없습니다."}else return;u()},n.onchange=m=>{const h=m.target,y=h.dataset.field,x=l();if(!x)return;const g=structuredClone(x),b={...e,enemies:e.enemies.map(E=>E.id===x.id?g:E)};if(h.hasAttribute("data-owner"))h.value?g.ownerId=h.value:delete g.ownerId;else{const E=h.valueAsNumber;if(y==="x"||y==="z")g.position[y]=E;else if(y==="distance"){const C=E/Math.hypot(g.position.x,g.position.z);g.position={x:g.position.x*C,z:g.position.z*C}}else if(y==="hp"||y==="initialHp"||y==="initialExplosion"||y==="initialVulnerability")g[y]=E;else if(y==="initialHeat")b.initialHeat=E;else if(y&&Object.hasOwn(Hu,y))g.overrides={...g.overrides,[y]:E};else return}hh(b)?(Object.assign(e,b),o="",c()):o="좌표, 체력 또는 행동 수치를 확인하세요.",u()},u()}function Ia(n){if(n!==null&&typeof n=="object"&&!Object.isFrozen(n)){for(const e of Object.values(n))Ia(e);Object.freeze(n)}return n}function Gt(n,e,t,i,s,r,a){const o={};return Qn.forEach((l,c)=>{const u=r[c];u&&(o[l]=u)}),{version:1,id:n,name:e,purpose:t,weapon:"p220",magazine:i,ownedAmmo:s,attachments:o,...a&&{recipes:a}}}const un=Ia([Gt("B0","표준 대조군","표준탄 네 발의 기준 피해",["standard","standard","standard","standard"],{},[]),Gt("B1","취약·후속 연쇄","취약을 걸고 매개 피해와 후속 피해를 연결",["vulnerability","reinforced","conduit_round","follow_up","finisher"],{vulnerability:4,reinforced:4,conduit_round:4,follow_up:4,finisher:4},["extendedBarrel","muzzleBrake","extendedMagazine","pistolScope","laserLightModule","ergonomicGrip"]),Gt("B2","상처·다단 집중","상처를 입힌 뒤 반복 타격과 집속",["serrated_round","split_round","conduit_round","split_round","convergence_round"],{serrated_round:4,split_round:8,conduit_round:4,convergence_round:4},["matchBarrel","compensator","extendedMagazine","reflexSight","tacticalLight","rubberGrip"]),Gt("B3","충격 전달","연속 맥동 타격 뒤 집속 효과를 복제",["conduit_round","pulse_round","pulse_round","convergence_round","copy"],{conduit_round:6,pulse_round:12,convergence_round:6,copy:6},["heavyBarrel","muzzleBrake","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),Gt("B4","반복 기폭","폭발탄과 분열탄을 교차해 인접 적에게 피해",["explosive","split_round","explosive","split_round","explosive"],{explosive:12,split_round:8},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),Gt("B5","공간 확산","이웃에 폭발 중첩을 퍼뜨리고 잔류탄으로 기폭",["dispersal","highExplosive","dispersal","split_round","residual"],{dispersal:6,highExplosive:3,split_round:3,residual:3},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),Gt("B6","압축 삼연발","첫 탄과 끝 탄의 화력을 후속탄과 조합",["reinforced","follow_up","finisher"],{reinforced:4,follow_up:4,finisher:4},["extendedBarrel","linearCompensator","lightweightMagazine","adjustableIronSight",void 0,"ergonomicGrip"]),Gt("B7","지연 반향","반향의 턴 종료 타격과 상처·매개·집속 결합",["wounding_round","echo_round","conduit_round","echo_round","convergence_round"],{wounding_round:4,echo_round:8,conduit_round:4,convergence_round:4},["extendedBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","rubberGrip"]),Gt("B8","취약·처형","고통탄과 후속타로 체력을 낮추고 처형",["vulnerability","pain","follow_up","execution"],{vulnerability:4,pain:4,follow_up:4,execution:4},["extendedBarrel","linearCompensator",void 0,"microRedDot","laserSight","slimGrip"]),Gt("B9","대형 표적 지속전","톱니탄 두 발의 상처를 다단 타격으로 누적",["serrated_round","serrated_round","conduit_round","pulse_round","convergence_round"],{serrated_round:20,conduit_round:10,pulse_round:10,convergence_round:10},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),Gt("B10","증폭과 전환","상처 6을 12로 늘린 뒤 일부를 폭발치로 바꾼다.",["amplify_round","serrated_round","transmute_round","split_round"],{amplify_round:2,serrated_round:2,transmute_round:2,split_round:2},[]),Gt("B11","선도와 연동","선도탄을 맨 앞에 두고 서로 다른 두 지원으로 연동탄을 강화한다.",["lead_round","repeat_round","linked_round","standard"],{lead_round:2,repeat_round:2,linked_round:2},[]),Gt("B12","열 소모와 보온","발열을 두 배로 늘리고 열을 소비한 뒤 냉각을 막는다.",["overheat_round","standard","vent_round","insulate_round"],{overheat_round:2,vent_round:2,insulate_round:2},[],[["overheat_round","vent_round","standard","insulate_round"]]),Gt("B13","열전환과 축적","현재 열은 다음 타격에, 선행 공격 횟수는 다음 턴에 사용한다.",["standard","heat_charge_round","reinforced","bank_round"],{heat_charge_round:2,reinforced:2,bank_round:2},[]),Gt("B14","종결과 보존","종결탄을 보존해 다음 탄창에서도 사용한다.",["terminal_round","preserve_round","finisher","standard"],{terminal_round:1,preserve_round:1,finisher:1},[],[["standard","standard","standard","finisher"]]),Gt("B15","상속과 인계","상처를 남긴 표적을 유산탄으로 처치한 뒤 자동 전환된 표적을 공격한다.",["serrated_round","reinforced","bequest_round","relay_round"],{serrated_round:2,reinforced:2,bequest_round:2,relay_round:2},[]),Gt("B16","인접 전도","같은 배열을 밀집 전장과 산개 전장에서 비교한다.",["standard","conduct_round","fork_round","standard"],{conduct_round:2,fork_round:2},[]),Gt("B17","공격 전용 비교","지원 슬롯을 모두 공격에 사용한다.",["standard","reinforced","fork_round","vent_round"],{reinforced:2,fork_round:2,vent_round:2},[])]);function xt(n,e,t,i,s,r){return{id:"e"+n,order:n,archetype:e,hp:t,position:{x:i,z:s},...r?{ownerId:r}:{}}}function mn(n,e,t,i,s=Number(n.slice(1))){return{version:1,id:n,name:e,purpose:t,seed:s,arena:{...Qc},enemies:i}}const Mh=[xt(1,"burstSac",45,0,9),xt(2,"remnant",60,-1.2,9.5),xt(3,"remnant",90,1.25,9.6)],ky=Mh.map(n=>{const e=Math.sign(n.position.x)*5,t=Math.sqrt(n.position.x**2+n.position.z**2-e**2);return{...n,position:{x:e,z:t}}}),Ea=Ia([mn("T01","단일 표적","표준탄의 한 탄창 피해를 비교한다.",[xt(1,"remnant",120,0,8)]),mn("T02","자동 표적 전환","처치 직후 다음 탄이 어느 적에게 가는지 확인한다.",[xt(1,"remnant",50,-2.8,7),xt(2,"remnant",50,0,9),xt(3,"remnant",50,2.8,11)]),mn("T03","도약 준비","잔존자를 공격하는 동안 도약수가 몸을 낮춘다.",[xt(1,"remnant",90,-2,8),xt(2,"pouncer",60,2,9)]),mn("T04","무거운 충각","버티는 충각수에게 취약·후속 연쇄를 반복한다.",[xt(1,"rambeast",325,0,10)]),mn("T05","밀집한 무리","폭발과 파열낭이 이웃에게 닿는다.",Mh),mn("T06","흩어진 무리","밀집 시험과 같은 적을 폭발 반경 밖에 둔다.",ky,5),mn("T07","포격 예고","충전 중인 포격체가 발사하기 전에 처치한다.",[xt(1,"remnant",70,-2.3,8),xt(2,"artillery",100,2,10)]),mn("T08","무덤어미 집중","새끼를 거느리는 무덤어미 본체를 겨눈다.",[xt(1,"broodmother",350,0,9)]),mn("T09","파열과 소환","파열낭을 먼저 터뜨리고 어미를 집중 공격한다.",[xt(1,"burstSac",40,-1.8,9),xt(2,"broodmother",300,0,9),xt(3,"remnant",35,.25,10.8,"e2")]),mn("T10","네 마리 혼성전","충격을 이어가며 접근 속도가 다른 네 적을 상대한다.",[xt(1,"pouncer",60,-3.6,10),xt(2,"rambeast",250,-1,12),xt(3,"remnant",50,1.8,10),xt(4,"remnant",50,4.2,11)]),mn("T11","성채수 2,000 HP","지속 피해와 유한 탄약을 측정하는 대형 표적 시험.",[xt(1,"colossus",2e3,0,13)]),mn("T12","가득 찬 소환 자리","네 자리가 찼을 때의 소환 시도와 어미 처치 후 남는 새끼를 확인한다.",[xt(1,"broodmother",350,0,10),xt(2,"remnant",35,-2,10,"e1"),xt(3,"remnant",35,2,10,"e1"),xt(4,"remnant",35,.5,12,"e1")])]);function gn(n,e,t,i,s,r=[]){return{version:1,id:n,stageId:n,buildId:e,alternatives:r,difficulty:t,calibration:"기준 정책 승리",notes:i+"탄창 · "+s+"발"}}const Js=Ia([gn("T01","B0","입문",3,11,["B10","B11","B13","B14","B17"]),gn("T02","B6","입문",2,6,["B15"]),gn("T03","B6","표준",2,5,["B8"]),gn("T04","B1","표준",3,12),gn("T05","B5","표준",2,7,["B16","B12","B15"]),gn("T06","B5","배치 비교",3,15),gn("T07","B6","표준",2,5),gn("T08","B1","압박",3,15,["B2"]),gn("T09","B4","압박",3,15),gn("T10","B3","압박",6,28),gn("T11","B9","지속전 시험",9,44),gn("T12","B2","소환 시험",4,19,["B7"])]);function bh(n,e){const t=n.arena,i=[...n.enemies].sort((r,a)=>r.order-a.order).map(r=>{const a=Kn(r);return[r.id,r.order,r.archetype,r.ownerId??null,r.position.x,r.position.z,r.hp,r.initialHp??r.hp,r.initialVulnerability??0,r.initialExplosion??0,a.approach,a.advance,a.preparation,a.summonHp,a.burstDamage,a.burstRadius]}),s=Object.keys(Ae).filter(Mt).map(r=>e.ownedAmmo[r]??0);return JSON.stringify([n.id,n.seed,n.initialHeat??0,t.halfWidth,t.depth,t.neighborRadius,i,e.id,e.weapon,s,Qn.map(r=>e.attachments[r]??null),e.magazine,e.recipes??[]])}const Hy=new Map(Js.map(n=>{const e=Ea.find(i=>i.id===n.stageId),t=un.find(i=>i.id===n.buildId);return[n.id,bh(e,t)]}));function Vy(n,e){return Hy.get(e.id)===bh(n.stage,n.build)}const Mc=Object.keys(Ae).filter(Mt);function Gy(){return{version:1,stage:{version:1,id:"custom-stage",name:"사용자 배치",purpose:"",seed:1,arena:{...Qc},enemies:[]},build:{...structuredClone(un[0]),id:"custom-build",name:"사용자 빌드",ownedAmmo:Object.fromEntries(Mc.filter(n=>n!=="standard").map(n=>[n,5]))}}}function Wy(n,e,t){let i=structuredClone(e);const s=()=>new yc(i.build.attachments,i.build.magazine,i.build.ownedAmmo);let r=s(),a=!0,o=0;n.innerHTML=`<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small>표준탄 ${Cs(1/0)}</small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;const l=h=>n.querySelector(h),c=h=>{l(".editor-message").textContent=h},u=()=>{const h=r.locked;if(!h)return;const y={...i,build:{...i.build,attachments:{...r.loadout},magazine:[...h]}};return mr(y)?structuredClone(y):void 0};function d(){const h=new Un(r.loadout),y=!!u();l("[data-start-custom]").disabled=!i.stage.enemies.length||!y,l("[data-draft-title]").textContent=i.stage.name,l("[data-export]").disabled=l("[data-save]").disabled=!y;const x=un.map(g=>`<option value="${g.id}" ${i.build.id===g.id?"selected":""}>${g.id} · ${g.name}</option>`).join("");l("[data-editor-build]").innerHTML=(un.some(g=>g.id===i.build.id)?"":'<option selected value="">사용자 빌드</option>')+x,l(".editor-magazine").innerHTML=r.slots.map((g,b)=>`<label>${b+1}번 칸<select data-editor-slot="${b}"><option value="">빈 칸</option>${Mc.map(E=>`<option value="${E}" ${g===E?"selected":""} ${pr(i.build.ownedAmmo,E,r.slots.filter((C,A)=>A!==b))>0?"":"disabled"}>${Ae[E].name} · ${Ae[E].role==="support"?"지원":"공격"}</option>`).join("")}</select></label>`).join(""),l(".editor-equipment").innerHTML=Qn.map(g=>`<label>${Ts[g]}<select data-gear="${g}"><option value="">미장착</option>${Pa.filter(b=>ut[b].slot===g).map(b=>`<option value="${b}" ${r.loadout[g]===b?"selected":""}>${ut[b].name}</option>`).join("")}</select></label>`).join(""),l(".editor-stock").innerHTML=Mc.filter(g=>g!=="standard").map(g=>`<label>${Ae[g].name}${Jn(g,!1,h)}<input data-owned="${g}" type="number" min="0" step="1" value="${i.build.ownedAmmo[g]??0}"></label>`).join("")}function f(){By(l(".arena-editor"),i.stage,i.targetId,h=>{h?i.targetId=h:delete i.targetId,d()})}function p(){try{l("[data-saved]").innerHTML=Ay().map(h=>`<option value="${Dt(h)}">${Dt(h)}</option>`).join("")}catch{c("이 브라우저에서 로컬 저장소를 읽을 수 없습니다.")}l("[data-load]").disabled=!l("[data-saved]").options.length}function v(h){++o,i=structuredClone(h),r=s(),f(),d()}function _(h){i.build=structuredClone(h),r=s(),d()}function m(){Object.assign(i.build,{id:"custom-build",name:"사용자 빌드",purpose:"",recipes:[]}),d()}return n.onchange=async h=>{const y=h.target,x=y.dataset;if(!y.closest(".arena-editor")){if(x.import!==void 0&&y.files?.[0]){const g=++o;try{const b=fh(await y.files[0].text());a&&o===g&&(v(b),c("설정을 가져왔습니다."))}catch(b){a&&o===g&&c(b.message)}y.value="";return}if(x.editorBuild!==void 0){const g=un.find(b=>b.id===y.value);g&&_(g)}else if(x.editorSlot!==void 0)r.edit(Number(x.editorSlot),y.value||null,i.build.ownedAmmo)&&m();else if(x.gear)r.equip(x.gear,y.value||void 0,i.build.ownedAmmo)&&m();else if(Mt(x.owned)&&x.owned!=="standard"){const g=y.valueAsNumber;if(!Number.isSafeInteger(g)||g<0){c("보유량은 0 이상의 정수입니다."),d();return}i.build.ownedAmmo[x.owned]=g,r.fit(i.build.ownedAmmo),m()}}},n.onclick=h=>{const y=h.target.closest("button");if(!y||y.disabled||y.closest(".arena-editor"))return;const x=u();try{if(y.hasAttribute("data-start-custom")&&x&&x.stage.enemies.length)t(x);else if(y.hasAttribute("data-save")&&x){const g=l("[data-save-name]").value;Ey(g,x),p(),l("[data-saved]").value=g.trim(),c("설정을 저장했습니다.")}else y.hasAttribute("data-load")?(v(Ty(l("[data-saved]").value)),c("설정을 불러왔습니다.")):y.hasAttribute("data-export")&&x&&ch("zombie-shot-setup.json",ph(x))}catch(g){c(g.message)}},f(),d(),p(),{current:u,destroy(){a=!1,n.onclick=n.onchange=null}}}const $y=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function wi(n,e){return structuredClone({version:1,stage:Ea.find(t=>t.id===n.stageId),build:e??un.find(t=>t.id===n.buildId)})}const Xy=()=>un.map(n=>`<option value="${n.id}">${n.id} · ${n.name}</option>`).join("");function qy(n){n.innerHTML=`<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${So}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${Js.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${lh}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${Xy()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;const e=qu(n),t=b=>n.querySelector(b),i=t("main");let s=Js[0],r="scenarios",a=structuredClone(un[0]),o=!1,l,c;const u=document.createElement("div");u.className="lab-scene",t(".scene-dock").append(u);const d=new Wd(u),f=new mh(wi(s),x),p=yh(t(".lab-planner"),f,()=>r==="run");d.onSelectTarget=b=>{r==="run"&&f.selectTarget(b)};function v(b){r==="run"&&(a=f.currentBuild(),f.cancel()),r==="editor"&&(c=l?.current(),a=c?.build,o=!0,l?.destroy(),l=void 0),r=b,i.dataset.screen=b,i.dataset.phase=b==="run"?f.state.phase:b,t(".scenario-hub").hidden=b!=="scenarios",t(".setup-screen").hidden=b!=="editor",t(".run-screen").hidden=b!=="run",n.querySelectorAll("[data-nav]").forEach(E=>E.setAttribute("aria-pressed",String(E.dataset.nav===b))),d.resetLabScene(),i.scrollTop=0}function _(){v("scenarios"),t(".scene-dock").append(u),y()}function m(b){v("editor"),l=Wy(t(".setup-screen"),b,h)}function h(b){v("run"),t(".run-scene-dock").append(u),o=!0,f.reset(b)}function y(){const{stage:b,build:E}=wi(s);t(".stage-list").innerHTML=Js.map(A=>`<button data-stage="${A.id}" aria-pressed="${A.id===s.id}"><small>${A.id}</small><b>${Ea.find(M=>M.id===A.stageId).name}</b></button>`).join(""),t(".scenario-caption").innerHTML=`<div class="section-title"><span class="stage-tag">${b.id} · ${s.difficulty}</span><small>감염체 ${b.enemies.length}마리</small></div><h2>${b.name}</h2><p>${b.purpose}</p>`,d.resetLabScene(),d.setAttachments(E.attachments),d.setLabEnemies(b.enemies.map(A=>({...A,...A.position,maxHp:A.hp})),b.enemies[0].id,b.arena);const C=s.alternatives.map(A=>un.find(M=>M.id===A));t(".scenario-build").innerHTML=`<div class="section-title"><h3>추천 빌드 · ${E.name}</h3><small>${E.id} / P220</small></div>
      <div class="recipe-strip">${E.magazine.map((A,M)=>`<span data-family="${Ae[A].family}"><small>${M+1}</small>${Ae[A].name}</span>`).join("")}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <small class="calibration-note">${s.calibration} · ${s.notes}</small><div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${o?`<button data-current-build ${a?"":"disabled"}>현재 빌드로 시작${a?"":" · 빈 칸"}</button>`:""}
      ${C.map(A=>`<button data-alt="${A.id}">${A.id} 비교 · ${A.name}</button>`).join("")}</div>`}function x(b){if(r!=="run")return;const{state:E}=f,C=f.snapshot;b==="reset"&&(d.resetLabScene(),p.reset(),t("[data-run-build]").value=un.find(I=>I.id===C.build.id)?.id??un[0].id),uh(n,d,f,b);const A=!f.modified&&Vy(C,s);i.dataset.phase=E.phase,t("[data-stage-title]").textContent=C.stage.name;const M=Ea.some(I=>I.id===C.stage.id)?C.stage.id:"사용자 전장";t("[data-run-id]").textContent=`${M} / ${C.build.name} · ${A?s.difficulty:"사용자 비교"}`;const S=E.phase==="victory"||E.phase==="defeat",T=t(".combat-result");if(T.hidden=!S,S){const{stats:I}=E,F=f.frames.find(O=>O.kind==="approach"&&O.lethal),z=E.phase==="victory"?"승리":F?.kind==="approach"&&F.action==="ranged"?"포격 · 패배":"접촉 · 패배";T.innerHTML=`<div class="section-title"><h2>${z}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${E.turns}회</b></span><span>활성화 <b>${I.cartridges}발</b></span><span>체력 감소 <b>${$y.format(I.hpRemoved)}</b></span><span>처치 <b>${I.kills}</b></span><span>소환 <b>${I.summons}</b></span></div>
        <details><summary>탄종별 활성화</summary><p>${Object.entries(I.usedAmmo).flatMap(([O,W])=>Mt(O)?[`${Ae[O].name} ${W}발`]:[]).join(" · ")}</p></details>`}p.render()}n.addEventListener("click",g);function g(b){const E=b.target.closest("button");if(!E||E.disabled)return;const C=E.dataset;if(C.nav==="scenarios")r!=="scenarios"&&_();else if(C.nav==="editor")r!=="editor"&&m(r==="run"?f.snapshot:c??Gy());else if(C.stage)s=Js.find(A=>A.id===C.stage),y();else if(C.startRecommended!==void 0)h(wi(s));else if(C.currentBuild!==void 0&&a)h(wi(s,a));else if(C.alt)h(wi(s,un.find(A=>A.id===C.alt)));else if(C.editStage!==void 0)m(wi(s));else if(C.target)f.selectTarget(C.target);else if(C.retry!==void 0)f.reset();else if(C.restore!==void 0)h(wi(s));else if(C.editCopy!==void 0)m(f.snapshot);else if(C.applyBuild!==void 0)h({...f.snapshot,build:un.find(A=>A.id===t("[data-run-build]").value)});else if(C.resultJson!==void 0&&f.state.finalStock){const{state:A}=f;ch("zombie-shot-result.json",JSON.stringify({version:1,revision:So,setup:f.snapshot,outcome:A.phase,turns:A.turns,...A.stats,remainingBeforeRestore:A.finalStock,restoredStock:A.remainingAmmo,actions:f.history},null,2))}}return _(),()=>{f.cancel(),l?.destroy(),p.destroy(),d.destroy(),n.removeEventListener("click",g),e(),n.replaceChildren()}}function ki(n){let e=2166136261;for(const t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function zt(n,e,t,...i){const s=i.map(([r,a,o,l,c],u)=>({id:"e"+(u+1),order:u+1,archetype:r,hp:a,position:{x:o,z:l},...c?{overrides:c}:{}}));return{version:1,id:n,name:e,purpose:t,arena:{...Qc},seed:0,enemies:s}}const Sh=[zt("service-door","정비 통로","잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.",["remnant",82,0,5]),zt("springwell","승강기 구덩이","도약 준비를 보고 다음 탄창의 화력을 정하세요.",["pouncer",83,0,6])],wh=[zt("tank","배수조","파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.",["burstSac",52,-1,5],["remnant",68,1,5]),zt("platform","검문 승강장","포격체가 조준하는 동안 화력을 모으세요.",["artillery",115,0,8,{preparation:1}]),zt("ramp","차량 경사로","충각수가 준비하는 동안 연속 탄창을 시험하세요.",["rambeast",145,0,6])],bc=[zt("wires","끊어진 전선로","두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.",["pouncer",78,-1,5],["remnant",98,1,6]),zt("drums","연료 집적소","파열낭을 중심으로 모인 적에게 폭발을 연결하세요.",["burstSac",55,0,5],["remnant",90,-1.5,5.6],["remnant",84,1.5,5.5]),zt("canal","유출 수로","도약과 포격 중 먼저 끊을 행동을 고르세요.",["pouncer",80,-2,5],["artillery",112,2.3,8,{preparation:2}]),zt("nursery","부화실","무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.",["broodmother",202,0,7]),zt("axle","폐차 차고","충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.",["rambeast",137,0,4.5],["remnant",70,2.2,5.5])],Eh=[zt("vault","격납고 입구","밀집한 파열낭을 이용해 충각수를 노리세요.",["burstSac",61,0,4.4],["rambeast",180,-1.8,5],["pouncer",92,1.5,5]),zt("silo","분리 저장고","멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.",["artillery",141,-3,8],["pouncer",102,2,5.3],["remnant",60,0,5]),zt("brood","수문 배양실","무덤어미와 파열낭이 함께 있는 전장입니다.",["burstSac",56,-1.8,5.5],["broodmother",239,0,5.3]),zt("junction","방폭 격벽","양쪽의 충각수가 번갈아 압박합니다.",["rambeast",166,-1.2,4.4],["rambeast",152,1.2,7])],Th=[zt("nest","위험 구역 · 산란장","포격을 차단하거나 무덤어미부터 제거할 수 있습니다.",["artillery",139,-1.7,7],["broodmother",249,.7,6.5]),zt("furnace","위험 구역 · 소각로","세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.",["burstSac",63,0,4],["rambeast",168,-1.8,4.6],["pouncer",109,1.6,4.5],["remnant",66,0,6]),zt("bunker","위험 구역 · 참호","도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.",["rambeast",169,-1,6.4],["artillery",145,3.3,6],["pouncer",111,.8,5.6])],Ah=zt("relay-crossfire","중계기 통로","가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.",["remnant",74,0,2.1],["artillery",62,3,7.2,{preparation:1}],["pouncer",108,-2,7]),Rh=zt("valve-cluster","밸브 제어실","도약수와 포격체가 파열낭 주변에 모여 있습니다.",["burstSac",53,0,5.8],["artillery",125,-1.5,6.8,{preparation:1}],["remnant",94,1.3,6.2],["pouncer",100,.3,8.1]),Ch=zt("extraction-gate","탈출 수문 · 성채수","성채수 체력 50%부터 원거리 충격파를 준비합니다.",["colossus",460,0,8],["burstSac",68,-2.2,8],["artillery",112,2.4,8.5]);[...Sh,...wh,...bc,...Eh,...Th];function Da(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const ol=11,Ph="linear-ammo-v5",Ot={hp:100,capacity:12,startingAmmo:{reinforced:2},rewardStrength:{normal:1,danger:3},victoryCredits:{normal:2,danger:3,boss:4},duplicationsPerShop:1,firstReroll:0,prices:{ammo:2,duplication:3,catalyst:3,attachment:{common:3,advanced:4,rare:5}},salePrice:1,rerollBase:1,rerollStep:1},Yy=[{pool:Sh,kind:"normal"},{pool:wh,kind:"normal"},{pool:bc,kind:"normal"},{pool:[...bc,Ah],kind:"normal"},{pool:[...Eh,Rh],kind:"normal"},{pool:Th,kind:"danger"},{pool:[Ch],kind:"boss"}];function Lh(n,e){const t=Da(Wx,ki(n+":mutations:"+e.id+":"+e.stage.id)),i=[];for(;;){const s=t.find(r=>!i.includes(r)&&$x(e.stage.enemies,[...i,r]));if(!s)return i;i.push(s)}}function jy(n){const e=new Set;return Yy.map(({pool:t,kind:i},s)=>{const r="encounter-"+(s+1),a=Da(t,ki(n+":stage:"+r)),o=a.find(l=>!e.has(l.id))??a[0];return e.add(o.id),{id:r,kind:i,stage:o}})}const Zy=Object.freeze(["reinforced","follow_up","finisher","execution","vulnerability","pain","resonance","mixed","copy","wounding_round","serrated_round","split_round","pursuit_round","echo_round","conduit_round","pulse_round","wedge_round","convergence_round","explosive","highExplosive","stickyCharge","dispersal","residual"]),$t=Object.freeze([...Zy,"vent_round","bequest_round","relay_round","transmute_round","fork_round","linked_round","amplify_round","lead_round","repeat_round","overheat_round","terminal_round","insulate_round","heat_charge_round","preserve_round","bank_round","conduct_round"]);function Sc(n,e,t=!1){switch(n){case"amplify_round":return $t.some(i=>{const s=Ae[i];return!!e[i]&&("wound"in s||"stack"in s&&s.stack>0)});case"terminal_round":return!t||!!e.finisher;case"preserve_round":return $t.some(i=>!nn(i)&&!!e[i]);default:return!0}}function Jy(n,e,t){const i=Da(e,ki(n)),s=i.find(r=>nn(r)&&!0);return i.filter(r=>!nn(r)||r===s).slice(0,3)}const Ci=$t.filter(n=>"wound"in Ae[n]),$n=$t.filter(n=>{const e=Ae[n];return"stack"in e&&e.stack>0}),Ih=$t.filter(nn),sr=[...$t.filter(n=>"hits"in Ae[n]||"secondHit"in Ae[n]),"repeat_round"],ls=$t.filter(n=>Ae[n].base>=10),us=["conduit_round","pulse_round","conduct_round"],Ks=["follow_up","relay_round"],ms=["vent_round","heat_charge_round"],Ky=["overheat_round","insulate_round"],Vu=["lead_round","terminal_round","resonance","mixed","bank_round","convergence_round"],Qy=[...Ci,...$n,"vulnerability"],eM=$t.filter(n=>!nn(n)),tM=eM.filter(n=>Ae[n].family!==Ae.pursuit_round.family),nM=[[Ci,[...sr,"transmute_round","echo_round"],1],[[...Ci,...$n],["amplify_round"],1],[[...Ci,...$n],["bequest_round"],.7],[$n,["residual"],1],[$n,$n,.65],[["vulnerability"],["pain"],1],[["vulnerability"],[...us,...ls,"execution","finisher"],.75],[us,[...sr,...ls],.8],[us,us,.65],[sr,["convergence_round"],1],[tM,["pursuit_round"],.8],[Ky,ms,1],[["overheat_round"],["insulate_round"],.8],[$t.filter(n=>Ae[n].heat>=9),[...ms,"overheat_round"],.5],[["reinforced"],[...Ks,"repeat_round","copy"],1],[[...ls,"execution","resonance","mixed","split_round","wedge_round"],Ks,.65],[["copy"],[...Ci,...$n,...Ks,"resonance","mixed","execution","split_round"],.7],[Ih,["linked_round"],1],[["lead_round"],[...ls,...Ks,...us],.55],[["terminal_round"],["finisher"],1],[["preserve_round"],[...ls,...Ci,...$n,"split_round"],.6],[["resonance"],["resonance"],.8]],iM={matchBarrel:[[...sr,"fork_round","linked_round","pursuit_round"],1],heavyBarrel:[ls,.9],extendedMagazine:[Vu,.85],enhancedExtendedMagazine:[Vu,.85],muzzleBrake:[ms,.7],linearCompensator:[ms,.8],compensator:[ms,.65],lightweightMagazine:[ms,.5],laserSight:[["vulnerability"],1],tacticalLight:[us,1],laserLightModule:[["vulnerability"],1],infraredAimingModule:[[...$n,"residual"],1],ergonomicGrip:[[...Ks,"copy"],1],slimGrip:[[...Qy,...Ih],.85],reflexSight:[["fork_round"],.8],microRedDot:[["execution"],.5]},wc=new Map;for(const[n,e,t]of nM)for(const[i,s]of[[n,e],[e,n]])for(const r of i){const a=wc.get(r)??new Map;for(const o of s)a.set(o,Math.max(a.get(o)??0,t));wc.set(r,a)}function sM({ownedAmmo:n,attachments:e}){const t=new Map;function i(r,a){t.set(r,Math.max(t.get(r)??0,Math.min(1,a)))}const s=$t.filter(r=>(n[r]??0)>0);for(const r of s)wc.get(r)?.forEach((a,o)=>i(o,a)),n[r]>=2&&i("resonance",.5);s.length>=2&&i("mixed",.5);for(const r of Jc(e)){const a=iM[r];if(a)for(const o of a[0])i(o,a[1]);if(r==="texturedGrip"||r==="rubberGrip"||r==="extraPowerSpringMagazine")for(const o of s)Ae[o].base>0&&n[o]===1&&i(o,.8);if(r==="laserLightModule"&&n.vulnerability)for(const o of sr)i(o,.8)}return Ci.some(r=>n[r])&&(e.rail==="infraredAimingModule"||n.residual)&&i("transmute_round",1),t}function rM(n){const e=sM(n);return $t.filter(t=>!nn(t)||Sc(t,n.ownedAmmo)).map(t=>({round:t,score:e.get(t)??0}))}function aM(n,e,t){const i=[...n],s=()=>i.splice(Math.floor(t()*i.length),1)[0].round,r=s(),a=s(),o=i.map(({score:u})=>1+Ot.rewardStrength[e]*u);let l=t()*o.reduce((u,d)=>u+d,0);const c=o.findIndex(u=>(l-=u)<0);return[r,a,i.at(c).round]}function oM(n,e,t){if(e.kind==="boss")return[];const i=n+":ammo-reward:"+e.id,s=aM(rM(t),e.kind,ki(i));return Da(s,ki(i+":display"))}function cM(n,e="p220",t=Math.random,i=hx,s=!1){const r=Pa.filter(p=>!n.includes(p)&&pi(p,e)&&(!s||p!=="enhancedExtendedMagazine"));if(!r.length)return;const a=s?Cu:Cu.filter(p=>r.some(v=>ut[v].rarity===p)),o=s?Jx:i,l=a.reduce((p,v)=>p+o[v],0);let c=t()*l;const u=a.find(p=>(c-=o[p],c<0)),d=r.filter(p=>ut[p].rarity===u),f=d.length?d:r;return f[Math.min(f.length-1,Math.floor(t()*f.length))]}const lM={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduct_round||n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduct_round||n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.transmute_round&&(n.wounding_round||n.serrated_round)||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),rubberGrip:n=>Vi(n)>0};function uM(n){return!!(n.fork_round||n.repeat_round||n.linked_round&&$t.some(e=>nn(e)&&n[e])||n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&Mt(e)&&!nn(e)&&Ae[e].family!=="HEALTH"))}function Dh(n,e,t="current"){if(t==="current"){if(e==="slimGrip")return!!(n.vulnerability||n.wounding_round||n.serrated_round||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal||$t.some(i=>nn(i)&&n[i]));if(e==="ergonomicGrip")return!!(n.follow_up||n.relay_round||n.copy);if(e==="laserLightModule")return!!n.vulnerability}return t==="original"&&(e==="matchBarrel"||e==="heavyBarrel")?uM(n):lM[e]?.(n)!==!1}function dM(n,e,t="current"){return pi(e,"p220")&&!Object.values(n.attachments).includes(e)&&!n.ownedAttachments.includes(e)&&Dh(n.ownedAmmo,e,t)}function hM(n,e,t=[],i="current"){const s=Pa.filter(r=>t.includes(r)||!dM(n,r,i));return cM(s,"p220",e,void 0,i==="original")}function Vi(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function fM(n,e){const t={...n};for(const i of e){if(!Mt(i)||i==="standard"||!t[i])return;t[i]===1?delete t[i]:t[i]=t[i]-1}return t}function pM(n,e,t,i){const s=Math.max(0,Vi(n)+i-e),r=s?$t.filter(o=>o!==t&&(n[o]??0)>0):[],a=r.reduce((o,l)=>o+n[l],0)>=s;return{overflow:s,discardOptions:r,canExchange:a}}const Uh=(n,e,t)=>({id:n,name:Ae[e].name,detail:"조우당 보유량 +1발",effect:{kind:"ammo",round:e,amount:1},price:t});function cl(n){if(!n.progression||!Ns(n.phase))return[];const e=n.phase==="reward",t=e?n.progression.reward:$t.filter(s=>(n.ownedAmmo[s]??0)>0),i=e?"reward":"duplicate";return t.map(s=>({...Uh(n.depth+"/"+i+"/"+s,s,e?0:Ot.prices.duplication),source:i}))}const mM=(n,e,t)=>({id:n,name:ut[e].name,detail:(t==="original"?jd[e]?.summary:void 0)??(t!=="current"?nl[e]?.summary:void 0)??ut[e].summary,effect:{kind:"attachment",item:e},price:Ot.prices.attachment[ut[e].rarity]});function gM(n,e){const t=e?Ot.victoryCredits[n.kind]:0,i=e?n.appliedMutationIds.length:0;return{baseVictoryCredits:t,mutationBonus:i,totalCredits:t+i}}function Nh(n,e,t,i,s="current"){const r=e+"/shop/"+t,a=n+":"+r,o=Jy(a+":ammo",$t).slice(0,2);if(s==="current"&&o.includes("amplify_round")&&!Sc("amplify_round",i.ownedAmmo)){const c=o[0]==="amplify_round"?1:0,u=$t.filter(d=>Sc("amplify_round",{[d]:1}));u.includes(o[c])||(o[c]=u[Math.floor(ki(a+":pair")()*u.length)])}const l=hM(i,ki(a+":gear"),[],s);return[...o.map(c=>Uh(r+"/"+c,c,Ot.prices.ammo)),l?mM(r+"/"+l,l,s):{id:r+"/empty",name:"부착물",detail:"제공 가능한 부착물 없음",effect:{kind:"unavailable"},price:0},{id:e+"/shop/catalyst",name:"변이 촉진제",detail:"이번 작전 동안 변이 한도 +1 · 소모되지 않음",effect:{kind:"catalyst",visit:e},price:Ot.prices.catalyst}]}const Fh=n=>Ot.rerollBase+Ot.rerollStep*n,zh=n=>n===0?Ot.firstReroll:Fh(n),Ns=n=>n==="reward"||n==="shop";function gr(n,e,t,i){const s=Mt(t)&&t!=="standard"?n.ownedAmmo[t]??0:0,r=e==="sell"?Ot.salePrice:0,o=(e==="sell"?n.phase==="shop":e==="discard"&&Ns(n.phase))&&!n.pending&&Number.isSafeInteger(i)&&i>0&&i<=s,l=o?i:0;return{valid:o,owned:s,remaining:s-l,usedAfter:Vi(n.ownedAmmo)-l,unitPrice:r,creditsGain:r*l}}function Oh(n,e){let t="",i=e.detail,s=0,r=[];e.source==="duplicate"&&(!n.progression||n.progression.duplications>=Ot.duplicationsPerShop)?t="복제 완료":(e.effect.kind==="catalyst"?n.catalystVisit===e.effect.visit:n.purchased.includes(e.id))?t="구매 완료":n.credits<e.price&&(t="보급권 부족");const a=e.effect;if(a.kind==="unavailable"&&(t=e.detail),a.kind==="ammo"){const o=pM(n.ownedAmmo,n.capacity,a.round,a.amount);({overflow:s,discardOptions:r}=o),o.canExchange||(t||="교환할 보유 특수탄 부족")}if(a.kind==="attachment"){const o=ut[a.item];(!pi(a.item,"p220")||n.ownedAttachments.includes(a.item))&&(t||="장착 또는 보유 중"),i+=n.attachments[o.slot]?" · 보관":" · 빈 슬롯에 장착",o.slot==="magazine"&&(i+=" · 장착 시 "+jn({...n.attachments,magazine:a.item})+"칸"),Dh(n.ownedAmmo,a.item)||(i+=" · 현재 보유탄으로 발동 불가")}return{reason:t,disabled:!!t,detail:i,overflow:s,discardOptions:r}}const Ec=Ns,Kt=n=>n.schedule[n.depth-1];function Bh(n,e="LOCAL",t=n){return{version:ol,generation:Ph,seed:n,instanceId:t,buildId:e,attachmentBalanceRevision:0,contentBalanceRevision:0,progression:{since:0,reward:[],duplications:0},revision:0,phase:"entry",depth:1,schedule:jy(n),hp:Ot.hp,maxHp:Ot.hp,credits:0,catalysts:0,catalystVisit:null,capacity:Ot.capacity,ownedAmmo:{...Ot.startingAmmo},ownedAttachments:[],attachments:{},offers:[],purchased:[],rerolls:0,pending:null,encounters:0,activeMs:0,log:[]}}function In(n,e,t){return{...n,...t,revision:n.revision+1,log:[...n.log,{...e,atRevision:n.revision}]}}function vM(n){return Math.min(n.catalysts,Lh(n.seed,Kt(n)).length)}function kh(n,e,t,i){const s=Kt(n);if(n.phase!=="entry"||i!==n.revision||e!==s.id||!Number.isSafeInteger(t)||t<0||t>n.catalysts)return n;const r=Lh(n.seed,s).slice(0,t);return r.length!==t?n:In(n,{type:"enter",encounterId:e,count:t,appliedMutationIds:r},{phase:"combat",schedule:n.schedule.map(a=>a===s?{...a,appliedMutationIds:r}:a)})}function Hh(n,e,t,i,s="current"){const r=Kt(n);if(i!==n.revision||n.phase!=="combat"||e!==r.id||!r.appliedMutationIds||!Array.isArray(t))return n;let a=vc(r.stage,n.ownedAmmo,void 0,n.hp,r.appliedMutationIds);const o=[];for(const{targetId:p,magazine:v}of t){const _=oh(a,p);if(_===a||!Array.isArray(v))return n;const m=[..._c(_,v,n.attachments,s)].at(-1);if(!m)return n;a=m.state,o.push({targetId:p,magazine:[...v]})}if(a.phase!=="victory"&&a.phase!=="defeat")return n;const l={hp:a.playerHp,damageTaken:a.stats.damageTaken,turns:a.turns,shots:a.stats.cartridges,hits:a.stats.hits,...a.deathCause&&{deathCause:a.deathCause}},c=a.phase==="victory",u=c?r.kind==="boss"?"victory":"reward":"death",d=gM(r,c),f=u==="reward"&&n.progression?oM(n.seed,r,n):void 0;return In(n,{type:"fight",encounterId:e,kind:r.kind,volleys:o,result:l,settlement:d,...f&&{reward:f}},{...f&&n.progression&&{progression:{...n.progression,reward:[...f]}},phase:u,hp:l.hp,credits:n.credits+d.totalCredits,encounters:n.encounters+Number(c)})}function Vh(n,e){return{...n,phase:"shop",rerolls:0,...n.progression&&{progression:{...n.progression,reward:[],duplications:0}},offers:Nh(n.seed,Kt(n).id,0,n,e),purchased:[]}}function Gh(n,e,t="current"){if(e!==n.revision||!Ns(n.phase)||n.pending)return n;const i=In(n,{type:n.phase==="reward"&&n.progression?.reward.length?"skipReward":"advance"},{});return n.phase==="reward"?Vh(i,t):{...i,phase:"entry",depth:n.depth+1,rerolls:0,offers:[],purchased:[]}}function Wh(n,e,t="current"){const i=n.progression?zh(n.rerolls):Fh(n.rerolls);if(e!==n.revision||n.phase!=="shop"||n.pending||n.credits<i)return n;const s=n.rerolls+1;return In(n,{type:"reroll",...n.progression&&{cost:i}},{credits:n.credits-i,rerolls:s,purchased:[],offers:Nh(n.seed,Kt(n).id,s,n,t)})}function $h(n,e,t){return t!==n.revision||n.pending?.offerId!==e?n:In(n,{type:"cancelExchange",offerId:e},{pending:null})}function Tc(n,e,t,i=[]){if(t!==n.revision||!Ns(n.phase)||!Array.isArray(i)||n.pending&&n.pending.offerId!==e)return n;const s=(n.phase==="shop"?n.offers.find(u=>u.id===e):void 0)??cl(n).find(u=>u.id===e);if(!s||s.effect.kind==="unavailable")return n;const r=Oh(n,s);if(r.disabled)return n;if(s.effect.kind==="catalyst"){const u=Kt(n).id;return i.length||n.pending||s.effect.visit!==u||n.catalystVisit===u?n:In(n,{type:"take",offerId:e,discarded:[]},{credits:n.credits-Ot.prices.catalyst,catalysts:n.catalysts+1,catalystVisit:u})}if(r.overflow&&!n.pending)return i.length?n:In(n,{type:"exchange",offerId:e},{pending:{offerId:e}});if(i.length!==r.overflow||i.some(u=>!r.discardOptions.includes(u)))return n;const a=fM(n.ownedAmmo,i);if(!a)return n;const o=s.source==="reward"?"claimReward":s.source==="duplicate"?"duplicate":"take",l=In(n,{type:o,offerId:e,discarded:[...i]},{ownedAmmo:a,pending:null,purchased:s.source?n.purchased:[...n.purchased,e],credits:n.credits-s.price}),c=s.effect;if(c.kind==="ammo")a[c.round]=(a[c.round]??0)+c.amount;else{l.ownedAttachments=[...l.ownedAttachments,c.item];const u=ut[c.item].slot;l.attachments[u]||(l.attachments={...l.attachments,[u]:c.item})}return o==="claimReward"?Vh(l,"current"):(o==="duplicate"&&n.progression&&(l.progression={...n.progression,duplications:n.progression.duplications+1}),l)}function Xh(n,e,t,i,s){if(e!==n.revision)return n;const r=gr(n,t,i,s);if(!r.valid)return n;const a={...n.ownedAmmo};return r.remaining>0?a[i]=r.remaining:delete a[i],In(n,{type:t,round:i,quantity:s},{ownedAmmo:a,credits:n.credits+r.creditsGain})}function qh(n,e,t,i){if(n.revision!==e||!Ns(n.phase)||n.pending||!Qn.includes(t)||(n.attachments[t]??null)===i)return n;const s={...n.attachments};if(i===null)delete s[t];else{if(!n.ownedAttachments.includes(i)||!pi(i,"p220",t))return n;s[t]=i}return In(n,{type:"equipment",slot:t,item:i},{attachments:s})}function _M(n,e){const t=document.createElement("dialog");t.className="ammo-transaction run-equipment",t.setAttribute("aria-labelledby","equipment-title"),n.append(t);let i="barrel";function s(r){if(!Ec(r.phase)||r.pending)return;const a=r.attachments[i],o=r.ownedAttachments.filter(u=>u!==a&&pi(u,"p220",i)),l=a?[a,...o]:o,c=u=>i==="magazine"?` · 탄창 ${jn(r.attachments)} → ${jn({...r.attachments,magazine:u})}칸`:"";t.innerHTML=`<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${Qn.map(u=>{const d=r.attachments[u];return`<button data-equipment-slot="${u}" aria-pressed="${i===u}"><small>${Ts[u]}</small>${d?ut[d].name:"빈 슬롯"}</button>`}).join("")}</div>
      <h3>${Ts[i]}</h3><ul>${l.map(u=>`<li><strong>${ut[u].name}</strong>
        <small><span class="attachment-rarity" data-rarity="${ut[u].rarity}">${Zc[ut[u].rarity]}</span> · ${a===u?"장착 중":"보관"}</small>
        <p>${ut[u].summary}</p><button data-item="${u}">${a===u?"해제"+c():"장착"+c(u)}</button></li>`).join("")}</ul>
      ${l.length?"":"<p>보유 부착물 없음</p>"}`,t.querySelector("[data-close]").onclick=()=>t.close();for(const u of t.querySelectorAll("[data-equipment-slot]"))u.onclick=()=>{i=u.dataset.equipmentSlot,s(r)};for(const u of t.querySelectorAll("[data-item]"))u.onclick=()=>{const d=u.dataset.item;e(r.revision,i,a===d?null:d)};t.open||t.showModal(),t.querySelector("[aria-pressed=true]").focus({preventScroll:!0})}return{show:s,refresh(r){t.open&&(r&&!r.pending&&Ec(r.phase)?s(r):t.close())}}}function xM(n){return{version:1,stage:Kt(n).stage,build:{version:1,weapon:"p220",id:"run",name:"탈출 장비",purpose:"",ownedAmmo:n.ownedAmmo,magazine:[],attachments:n.attachments}}}function yM(n,e,t,i,s,r){const a=xM(i),o=Kt(i).appliedMutationIds,l=o.map(_=>tl[_]),c=l.length?`<details class="mutation-strip">
    <summary>${At("mutation")} 변이 ${l.length} · ${l.map(_=>_.name).join(" · ")}</summary>
    ${l.map(_=>`<p><b>${_.name}</b> ${_.detail}</p>`).join("")}</details>`:"";n.innerHTML=`<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${Dt(a.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    ${c}${lh}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`,n.querySelector(".run-scene-dock").append(e);let u=!0;const d=new mh(a,p,i.hp,o),f=yh(n.querySelector(".lab-planner"),d,()=>u,"extraction");function p(_){if(!u)return;const m=d.state;_==="reset"&&(t.resetLabScene(),f.reset()),n.dataset.phase=m.phase;const h=d.preview();if(uh(n,t,d,_,h),s(m.playerHp??i.hp),m.phase==="defeat"||m.phase==="victory"){r(d.history);return}f.render(h)}function v(_){const h=_.target.closest("button[data-target]");h&&!h.disabled&&d.selectTarget(h.dataset.target)}return n.addEventListener("click",v),t.onSelectTarget=_=>{u&&d.selectTarget(_)},p("reset"),()=>{u=!1,d.cancel(),f.destroy(),t.onSelectTarget=void 0,n.removeEventListener("click",v)}}function MM(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction",i.setAttribute("aria-labelledby","ammo-transaction-title"),i.innerHTML=`<form data-ammo-info><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2><div data-transaction-stats></div>
    <p data-terms hidden></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`,n.append(i);const s=p=>i.querySelector(p),r=s("input"),a=s("[data-confirm-ammo]"),o=s("[data-less]"),l=s("[data-more]");let c;const u=(p,v)=>`<div><dt>${p}</dt><dd>${v}</dd></div>`;function d(){if(!c)return;const{run:p,mode:v,round:_}=c,m=r.valueAsNumber,h=gr(p,v,_,m);o.disabled=!Number.isInteger(m)||m<=1,l.disabled=!Number.isInteger(m)||m>=h.owned,a.disabled=!h.valid,s("dl").innerHTML=h.valid?u("거래 후 남는 탄약",`${At("stock")}${h.remaining}발`)+(v==="sell"?u("받을 보급권",`+${h.creditsGain}장`):""):u("선택 가능 수량",`1~${h.owned}발`),a.textContent=(h.valid?m+"발 ":"")+(v==="sell"?"판매 확정":"영구 폐기")}function f(){c=void 0,i.open&&i.close()}return o.onclick=()=>{r.stepDown(),d()},l.onclick=()=>{r.stepUp(),d()},r.oninput=d,s("[data-cancel]").onclick=f,i.addEventListener("cancel",f),s("form").onsubmit=p=>{if(p.preventDefault(),!c||!i.open||a.disabled)return;const{run:v,mode:_,round:m}=c,h=r.valueAsNumber;f(),t(v.revision,_,m,h)},{open(p,v){const _=e();if(!_||i.open)return;const m=gr(_,p,v,1);if(!m.valid)return;c={run:_,mode:p,round:v},s("[data-operation]").textContent=p==="sell"?"상점 판매":"휴대 탄약 폐기",s("h2").textContent=Ae[v].name,s("[data-transaction-stats]").innerHTML=Jn(v,!1,new Un(_.attachments));const h=s("[data-terms]");h.hidden=p!=="sell",h.textContent=`1발당 보급권 ${m.unitPrice}장`,r.max=String(m.owned),r.value="1",d(),i.showModal(),s("[data-cancel]").focus({preventScroll:!0})},close:f,destroy(){f(),i.remove()}}}const bM=n=>`${Math.floor(n/6e4)}분 ${Math.floor(n/1e3)%60}초`;function SM(n){return`<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">단일 무기 작전 · P220</span>
      <h1>동굴<br><em>탈출</em></h1>
      <p>정체를 알 수 없는 동굴에 갇혔습니다. 탄창을 꾸려 탈출 수문까지 돌파하세요.</p>
      <div class="cover-actions">${n?`<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${n.depth} / ${n.schedule.length}전 · 체력 ${n.hp}${n.phase==="combat"?" · 조우 진입부터 재개":""}</small>`:""}
        <button class="${n?"":"primary"}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`}function wM(n){return`<div class="operation-status"><span>체력 <b><strong data-hp>${n.hp}</strong> / ${n.maxHp}</b></span>
    <span>보급권 <b data-credits>${n.credits}장</b></span><span>조우 <b>${n.depth} / ${n.schedule.length}</b></span></div>`}const Yh={normal:"일반 교전",danger:"위험 교전",boss:"보스 교전"};function EM(n){const{stage:e,kind:t,id:i}=Kt(n),s=vM(n),r=Array.from({length:s+1},(a,o)=>`<option value="${o}">${o}개</option>`).join("");return`<div class="lab-columns entry-screen" data-inventory-revision="${n.revision}">
    <section class="lab-field"><div class="field-head"><h2>${Dt(e.name)}</h2><strong>${Yh[t]}</strong></div>
      <div class="run-scene-dock"></div>
      <div class="entry-roster">${e.enemies.map(a=>Ft[a.archetype].name).join(" · ")}</div>
    </section>
    <section class="run-panel entry-controls">
      <span class="sector-label">${At("mutation")} 변이 촉진제 ${n.catalysts}개</span>
      <label>변이 수 <select data-count ${s?"":"disabled"}>${r}</select> / 최대 ${s}개</label>
      <p>${s?"진입하면 변이가 공개되고 고정됩니다.":"상점에서 촉진제를 사면 변이를 선택할 수 있습니다."}</p>
      <div class="entry-credits">${At("credits")} 승리 보급권 <b>기본 ${Ot.victoryCredits[t]} + 변이 <output data-bonus>0</output>장</b></div>
      <button class="primary" data-enter="${i}">전투 진입 →</button>
    </section></div>`}const jh=n=>Object.keys(n.ownedAmmo).filter(Mt).filter(e=>e!=="standard"&&(n.ownedAmmo[e]??0)>0);function TM(n){const e=new Un(n.attachments),t=jh(n),i=Vi(n.ownedAmmo);return`<details class="run-kit" data-inventory-revision="${n.revision}"><summary>휴대 장비 <span>P220 · ${jn(n.attachments)}칸</span><span>탄약 ${i}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${Ae.standard.name}${Jn("standard",!1,e)}</span>${Cs(1/0)}</li>
    ${t.map(s=>`<li data-ammo-info><span class="kit-ammo">${Ae[s].name}${Jn(s,!1,e)}</span><span class="kit-quantity">${Cs(n.ownedAmmo[s]??0,{unit:"발"})}
      ${gr(n,"discard",s,1).valid?`<button data-open-discard="${s}" aria-label="${Ae[s].name} 폐기">폐기</button>`:""}</span></li>`).join("")}</ul></section>
    <section><h3>변이 촉진제 ${n.catalysts}개</h3><h3>부착물</h3><ul>${Qn.map(s=>{const r=n.attachments[s];return`<li>${Ts[s]}<b title="${r?Dt(ut[r].summary):""}">${r?ut[r].name:"빈 슬롯"}</b></li>`}).join("")}</ul></section></div></details>
    <button data-manage ${Ec(n.phase)&&!n.pending?"":"disabled"}>부착물 관리</button>`}function AM(n){const e=new Un(n.attachments),t=jh(n);return t.length?`<ul class="sale-list">${t.map(i=>{const s=gr(n,"sell",i,1);return`<li data-ammo-info><div><strong>${Ae[i].name}</strong>${Jn(i,!1,e)}<span class="sale-terms">${Cs(s.owned,{unit:"발"})} · 보급권 ${s.unitPrice}장/발</span></div>
      <button data-open-sell="${i}" aria-label="${Ae[i].name} 판매">판매</button></li>`}).join("")}</ul>`:'<p class="sale-empty">판매할 특수탄이 없습니다.</p>'}function ll(n,e){const t=Oh(n,e),i=e.effect,s=i.kind==="attachment"?ut[i.item]:void 0,r=n.pending?.offerId===e.id,a=t.disabled||!!n.pending&&!r,o=i.kind==="ammo"&&i.round,l=e.source==="reward",c=e.source==="duplicate",u=c&&ul(n),d=r?"교환 확정":t.overflow?"교환할 탄 선택":l?"선택":c?"복제 확정":"구매",f=o?n.ownedAmmo[o]??0:0,p=Dt(t.reason||d);return`<article class="offer-card" data-offer-kind="${i.kind}"${s?` data-rarity="${s.rarity}"`:""}${o?" data-ammo-info":""}>
    ${o&&i.kind==="ammo"?`<span class="sector-label ammo-category">${Ae[o].role==="support"?"지원":"공격"} · 특수탄</span>
      <div class="ammo-offer-head"><h2><i class="round-mark" aria-hidden="true"></i>${Dt(e.name)}</h2>${Cs(f)}</div>
      ${Jn(o,!1,new Un(n.attachments))}<small>${c?`조우당 보유량 ${f}발${u?"":` → ${f+1}발`}`:l?"":`조우당 보유량 +${i.amount}발`}</small>`:`${s?`<span class="sector-label">${Ts[s.slot]} · ${Zc[s.rarity]}</span>`:i.kind==="catalyst"?`<span class="sector-label">${At("mutation")} 방문당 1개 · 보유 ${n.catalysts}개</span>`:""}
        <h2>${Dt(e.name)}</h2><p>${Dt(t.detail)}</p>`}
    ${i.kind==="unavailable"?"":`<div class="offer-control">
      ${r?`<label>보유 한도 초과 · 폐기할 탄약 1발<select data-exchange><option value="">탄종 선택</option>
        ${t.discardOptions.map(v=>`<option value="${v}">${Ae[v].name} (${n.ownedAmmo[v]}발) −1발</option>`).join("")}</select></label>
        <button data-cancel-exchange>취소</button>`:""}
      <small>${l?"무료 · 1발":`보급권 ${e.price}장`}</small>
      <button class="primary" data-offer="${Dt(e.id)}" aria-label="${Dt(e.name)} ${p}" ${a||r?"disabled":""}>${p}</button></div>`}</article>`}function Ac(n){const e=Kt(n),t=n.log.find(o=>o.type==="fight"&&o.encounterId===e.id);if(t?.type!=="fight")return"";const{baseVictoryCredits:i,mutationBonus:s,totalCredits:r}=t.settlement,a=(o,l)=>`<div><dt>${o}</dt><dd>+${l}</dd></div>`;return`<dl class="settlement-credits">
    ${a(Yh[t.kind]+" 승리",i)}
    ${a("변이 "+s+"개",s)}
    <div class="settlement-total"><dt>합계</dt><dd>${At("credits")}+${r}</dd></div>
  </dl>`}function RM(n){const e=cl(n);return e.length?`<section class="run-panel reward-panel" data-inventory-revision="${n.revision}">
    <div class="reward-heading"><div><span class="sector-label">${n.depth}번째 조우 · ${Dt(Kt(n).stage.name)}</span>
      <h1>교전 보상</h1></div>${Ac(n)}</div>
    <div class="panel-heading"><strong>탄약 선택 · 1종</strong><span>휴대 탄약 ${Vi(n.ownedAmmo)} / ${n.capacity}발</span></div>
    <div class="offer-grid">${e.map(t=>ll(n,t)).join("")}</div>
    <div class="trade-navigation"><button data-advance ${n.pending?"disabled":""}>건너뛰기 →</button></div>
  </section>`:`<section class="run-panel settlement-panel" data-inventory-revision="${n.revision}">
    <span class="sector-label">${n.depth}번째 조우 · ${Dt(Kt(n).stage.name)}</span>
    <h1>보급권 정산</h1>${Ac(n)}
    <button data-advance class="primary">상점으로 →</button>
  </section>`}function ul(n){return(n.progression?.duplications??0)>=Ot.duplicationsPerShop}function CM(n,e){const t=cl(n),i=ul(n),s=i?t.find(r=>n.log.some(a=>a.type==="duplicate"&&a.offerId===r.id)):t.find(r=>r.id===(n.pending?.offerId??e))??t[0];return`<div class="duplication-panel">
    <div><span class="sector-label">탄약 복제 · 방문당 ${Ot.duplicationsPerShop}회</span>
      <p>복제 비용 ${At("credits")} 보급권 ${Ot.prices.duplication}장 · 남은 공간 ${n.capacity-Vi(n.ownedAmmo)}발</p>
      ${i?'<strong role="status">이번 상점에서 복제 완료</strong>':""}
      ${s?`<label>${i?"복제한 탄약":"복제할 탄약 선택"}<select data-duplicate-choice ${n.pending||i?"disabled":""}>
        ${t.map(r=>r.effect.kind==="ammo"?`<option value="${r.id}" ${r===s?"selected":""}>${r.name} · ${n.ownedAmmo[r.effect.round]}발</option>`:"").join("")}
      </select></label>`:i?"":"<p>복제할 특수탄이 없습니다.</p>"}</div>
    ${s?ll(n,s):""}
  </div>`}function PM(n,e="buy",t){const i=zh(n.rerolls);return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div>
    <span class="sector-label">${n.depth}번째 조우 · ${Dt(Kt(n).stage.name)}</span>
    <h1>상점</h1></div></div>
    <div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      ${Object.entries({buy:"구매",sell:"판매",duplicate:"탄약 복제"}).map(([s,r])=>`<button data-shop-tab="${s}" aria-pressed="${e===s}" ${n.pending&&e!==s?"disabled":""}>${r}</button>`).join("")}</div>
      <span>휴대 탄약 <b>${Vi(n.ownedAmmo)} / ${n.capacity}발</b></span></div>
    ${e==="duplicate"?CM(n,t):e==="sell"?AM(n):`<div class="offer-grid shop-offers">${n.offers.map(s=>ll(n,s)).join("")}</div>`}
    <div class="trade-navigation">
      ${e==="buy"?`<button data-reroll ${n.credits<i||n.pending?"disabled":""}>진열 교체 · ${i?`보급권 ${i}장`:"무료"}</button>`:""}
      ${e==="duplicate"&&!n.pending?`<button data-close-duplicate>${ul(n)?"구매로 돌아가기":"취소"}</button>`:""}
      <button data-advance class="primary" ${n.pending?"disabled":""}>다음 조우 →</button>
    </div></section>`}function LM(n){const e=n.phase==="victory",t=n.log.at(-1),i=t?.type==="fight"?t.result.deathCause:void 0,s=i&&{contact:"근접 접촉 · 즉사",artillery:"포격체의 포격 · 체력 소진",shockwave:"성채수의 충격파 · 체력 소진"}[i],r=Object.values(n.attachments).map(o=>ut[o].name),a=Object.keys(n.ownedAmmo).filter(Mt).sort((o,l)=>(n.ownedAmmo[l]??0)-(n.ownedAmmo[o]??0)).slice(0,3);return`<section class="run-panel outcome ${e?"extracted":"fallen"}"><span class="sector-label">작전 종료</span>
    <h1>${e?"탈출 성공":"작전 중 사망"}</h1>
    ${e?Ac(n):""}
    ${!e&&s?`<p class="death-cause">${s}</p>`:""}
    <div class="summary-stats"><div>활동 시간<b>${bM(n.activeMs)}</b></div>
      <div>조우 승리<b>${n.encounters}회</b></div><div>도달 지점<b>${n.depth} / ${n.schedule.length}</b></div></div>
    <p>P220 · ${a.map(o=>Ae[o].name+" "+n.ownedAmmo[o]+"발").join(" · ")||"표준탄"}</p>
    ${r.length?`<p>${r.join(" · ")}</p>`:""}<button class="primary" data-new>새 작전 →</button></section>`}const Ni=`zombie-shot.extraction.linear.v${ol}`,IM="zombie-shot.extraction.linear.v10",DM="zombie-shot.extraction.linear.v9",UM="zombie-shot.extraction.linear.v8",NM="zombie-shot.extraction.linear.v7",FM="zombie-shot.extraction.v1";function qs(n,e=FM){const t=n.getItem(e);if(!t)return!1;try{return!["victory","death"].includes(JSON.parse(t)?.phase)}catch{return!0}}function zM(n,e,t){const i=e.atRevision;switch(e.type){case"enter":return kh(n,e.encounterId,e.count,i);case"fight":return Hh(n,e.encounterId,e.volleys,i,t);case"skipReward":case"advance":return Gh(n,i,t);case"reroll":return Wh(n,i,t);case"exchange":return Tc(n,e.offerId,i);case"cancelExchange":return $h(n,e.offerId,i);case"claimReward":case"duplicate":case"take":return Tc(n,e.offerId,i,e.discarded);case"discard":case"sell":return Xh(n,i,e.type,e.round,e.quantity);case"equipment":return qh(n,i,e.slot,e.item);default:return n}}function Qr(n,e){const t=e==="expanded"?{attachmentBalanceRevision:n.revision}:{contentBalanceRevision:n.revision};return{...n,...t,offers:n.offers.map(i=>{if(i.effect.kind!=="attachment")return i;const s=i.effect.item,r=(e==="expanded"?nl[s]?.summary:void 0)??ut[s].summary;return{...i,detail:r}})}}function Gu(n){return{...n,progression:{since:n.revision,reward:[],duplications:0}}}function ds(n=localStorage,e=!1){try{let t=function(c){return r===c.revision&&r>0&&(c=Qr(c,"expanded")),a===c.revision&&a>0&&(c=Qr(c,"current")),o===c.revision&&o>0&&(c=Gu(c)),c};const i=n.getItem(Ni);if(!i)return null;const s=JSON.parse(i);if(s?.version!==ol||s.generation!==Ph||typeof s.seed!="string"||typeof s.buildId!="string"||typeof s.instanceId!="string"||!Number.isFinite(s.activeMs)||s.activeMs<0||!Array.isArray(s.log)||s.log.length!==s.revision||!e&&["death","victory"].includes(s.phase))return null;const r=s.attachmentBalanceRevision;if(r!==void 0&&(!Number.isSafeInteger(r)||r<0||r>s.revision))return null;const a=s.contentBalanceRevision;if(a!==void 0&&(r===void 0||!Number.isSafeInteger(a)||a<r||a>s.revision))return null;const o=s.progression?.since;if(s.progression!==void 0&&(a===void 0||!Number.isSafeInteger(o)||o<a||o>s.revision))return null;let l=Bh(s.seed,s.buildId,s.instanceId);o!==0&&delete l.progression,a!==0&&delete l.contentBalanceRevision,r!==0&&delete l.attachmentBalanceRevision;for(const c of s.log){l=t(l);const u=l.attachmentBalanceRevision===void 0?"original":l.contentBalanceRevision===void 0?"expanded":"current",d=zM(l,c,u);if(d===l)return null;l=d}l=t(l),l.activeMs=s.activeMs;for(const c of Object.keys(l))if(JSON.stringify(l[c])!==JSON.stringify(s[c]))return null;return r===void 0&&(l=Qr(l,"expanded")),a===void 0&&(l=Qr(l,"current")),o===void 0?Gu(l):l}catch{return null}}function Wu(n,e=localStorage){try{if(n.revision===0){const t=e.getItem(Ni);t&&!ds(e,!0)&&e.setItem(Ni+".recovery",t)}return e.setItem(Ni,JSON.stringify(n)),!0}catch{return!1}}const os=n=>!!n&&n.phase!=="death"&&n.phase!=="victory";function OM(n){n.innerHTML=`<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${Dt(So)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div></main>`;const e=qu(n),t=U=>n.querySelector(U),i=t("main"),s=t(".run-content"),r=t(".save-alert"),a=document.createElement("div");a.className="lab-scene";let o;const l=()=>o??=new Wd(a);let c=null,u=!0,d=!0,f=null,p,v=!1,_="buy",m;const h=MM(i,()=>d?null:c,(U,Y,re,te)=>{c&&!d&&S(Xh(c,U,Y,re,te))}),y=_M(i,(U,Y,re)=>{c&&!d&&S(qh(c,U,Y,re))});let x;function g(){u=!1,p?.(),h.close(),y.refresh(null),i.scrollTop=0;for(const U of i.children)U instanceof HTMLElement&&U!==r&&(U.inert=!0);r.innerHTML="저장 실패로 작전을 중단했습니다. 저장 공간과 권한을 확인한 뒤 마지막 저장에서 재개하세요. <button data-reload>다시 불러오기</button>"}try{c=ds(localStorage,!0),(c?.phase==="death"||c?.phase==="victory")&&(d=!1);const U=localStorage.getItem(Ni);!c&&U?r.textContent="저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.":!c&&qs(localStorage,IM)?r.textContent="탄약 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!c&&qs(localStorage,DM)?r.textContent="변이 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!c&&(qs(localStorage,UM)||qs(localStorage,NM))?r.textContent="이전 작전은 보급 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!c&&qs(localStorage)&&(r.textContent="이전 갈래길 작전 기록은 보관되어 있습니다. 새 작전으로 동굴 탈출을 시작하세요.")}catch{g()}function b(U){try{if(Wu(U,localStorage))return c=U,!0}catch{}return g(),!1}function E(U){u&&(navigator.locks?navigator.locks.request(Ni,()=>{u&&U()}).catch(g):U())}function C(){if(!u||!os(c))return;const U=c;E(()=>{try{const Y=ds(localStorage);if(Y?.instanceId!==U.instanceId||Y.revision!==U.revision||Y.activeMs>=U.activeMs)return;Wu({...Y,activeMs:U.activeMs},localStorage)||g()}catch{g()}})}function A(){const U=performance.now();c&&f!==null&&(c={...c,activeMs:c.activeMs+Math.max(0,Math.round(U-f))}),f=!d&&os(c)&&!document.hidden?U:null}function M(U=!1){const Y=U?i.scrollTop:0;h.close(),p?.(),p=void 0,v=t(".run-kit")?.open??v;const re=d||!c;y.refresh(re?null:c);const te=re?"title":c.phase;i.dataset.runPhase=te,te!=="shop"?(_="buy",m=void 0):c?.pending&&!c.offers.some(Z=>Z.id===c?.pending?.offerId)&&(_="duplicate",m=c.pending.offerId),i.scrollTop=0,t(".run-hud").innerHTML=re?"":wM(c);const fe=t("[data-home]");fe.hidden=re||!os(c),fe.disabled=!1,fe.textContent=te==="combat"?"중단 · 조우 입구 저장":"작전 중단",t(".kit-dock").innerHTML=re?"":TM(c);const Oe=t(".run-kit");if(Oe&&(Oe.open=v),delete s.dataset.phase,re){s.innerHTML=SM(os(c)?c:null),t(".cover-art").append(a);const Z=l();Z.resetLabScene(),Z.setAttachments({}),Z.setLabEnemies([{id:"sentry",archetype:"rambeast",x:1.2,z:6.7,hp:1,maxHp:1},{id:"guard",archetype:"remnant",x:-2,z:8,hp:1,maxHp:1}],null);return}const V=c;switch(V.phase){case"entry":{const{stage:Z}=Kt(V);s.innerHTML=EM(V),t(".run-scene-dock").append(a);const ve=l();ve.resetLabScene(),ve.setAttachments(V.attachments),ve.setLabEnemies(Z.enemies.map(pe=>({...pe,...pe.position,maxHp:pe.hp})),null,Z.arena);break}case"combat":{const Z=Kt(V).id;p=yM(s,a,l(),V,ve=>{t("[data-hp]").textContent=String(ve),fe.disabled=s.dataset.phase!=="planning"},ve=>{!d&&c&&S(Hh(c,Z,ve,V.revision))});break}case"reward":s.innerHTML=RM(V);break;case"shop":s.innerHTML=PM(V,_,m);break;default:s.innerHTML=LM(V)}const G=V.log.at(-1),ae=G?.type==="take"&&V.ownedAttachments.find(Z=>G.offerId.endsWith("/"+Z));if(ae){const Z=ut[ae],ve=document.createElement("div");ve.className="gear-receipt",ve.setAttribute("role","status"),ve.textContent=Z.name+(V.attachments[Z.slot]===ae?" 장착":" 보관");const pe=document.createElement("button");pe.dataset.manage="",pe.textContent="부착물 관리",ve.append(pe),s.querySelector(".panel-heading")?.after(ve)}i.scrollTop=Y}function S(U){if(U===c||!c)return;const Y=c;E(()=>{if(d||c?.instanceId!==Y.instanceId||c.revision!==Y.revision)return;let re=c.activeMs;if(u)try{const fe=ds(localStorage);if(!fe||fe.instanceId!==c.instanceId||fe.revision!==c.revision){c=fe,d=!0,f=null,M();return}re=fe.activeMs}catch{return g()}const te=Y.phase===U.phase&&Y.depth===U.depth;A(),b({...U,activeMs:Math.max(re,c?.activeMs??Y.activeMs)})&&(A(),M(te))})}function T(){const U=c,Y=d;E(()=>{if(!(c!==U||d!==Y)){if(u){const re=ds(localStorage,!0);if(re?.instanceId!==U?.instanceId||re?.revision!==U?.revision){c=re,d=!0,f=null,M();return}}I()}})}function I(){const U=crypto.getRandomValues(new Uint32Array(3)).join("-"),Y=new URLSearchParams(location.search).get("seed")?.slice(0,96)||U;b(Bh(Y,Yu,U))&&(d=!1,v=!1,f=null,r.textContent=u?"":r.textContent,A(),M())}function F(U){const Y=U.target.closest("button");if(!Y||Y.disabled)return;if(!u){Y.matches("[data-reload]")&&location.reload();return}if(Y.closest("dialog"))return;const re=d?"title":c?.phase+"/"+c?.depth+"/"+c?.revision;if(U.detail>0&&x&&re!==x.screen&&(U.detail>1||U.timeStamp-x.time<360)&&Math.hypot(U.clientX-x.x,U.clientY-x.y)<10){U.stopPropagation();return}x={screen:re,x:U.clientX,y:U.clientY,time:U.timeStamp};const te=Y.dataset;if("new"in te)!d||!os(c)?T():(t(".replace-save").hidden=!1,t(".cover-actions").hidden=!0,t("[data-cancel-new]").focus());else if("confirmNew"in te&&d)T();else if("cancelNew"in te)t(".replace-save").hidden=!0,t(".cover-actions").hidden=!1,t("[data-new]").focus();else if("continue"in te&&d&&os(c))d=!1,A(),M();else if("home"in te&&!d)A(),d=!0,f=null,C(),M();else if(c&&!d){const fe=Y.closest("[data-inventory-revision]")?.dataset.inventoryRevision;if(fe!==void 0&&Number(fe)!==c.revision)return;const Oe="closeDuplicate"in te?"buy":te.shopTab;if(te.enter){const V=Number(t("[data-count]").value);S(kh(c,te.enter,V,Number(fe)))}else if(Oe==="buy"||Oe==="sell"||Oe==="duplicate")c.phase==="shop"&&!c.pending&&_!==Oe&&(_=Oe,M(!0),t(`[data-shop-tab="${_}"]`).focus({preventScroll:!0}));else if(Mt(te.openDiscard))h.open("discard",te.openDiscard);else if(Mt(te.openSell))h.open("sell",te.openSell);else if("manage"in te)y.show(c);else if(te.offer){const V=s.querySelector("[data-exchange]")?.value;S(Tc(c,te.offer,Number(fe),Mt(V)?[V]:[]))}else"cancelExchange"in te&&c.pending?S($h(c,c.pending.offerId,Number(fe))):"advance"in te?S(Gh(c,Number(fe))):"reroll"in te&&S(Wh(c,Number(fe)))}}function z(U){const Y=U.target;if(!(Y instanceof HTMLSelectElement))return;if(Y.matches("[data-count]")&&c?.phase==="entry"){t("[data-bonus]").textContent=Y.value;return}if(Y.matches("[data-duplicate-choice]")&&c?.phase==="shop"&&!c.pending&&!d){m=Y.value,M(!0),t("[data-duplicate-choice]").focus({preventScroll:!0});return}if(!Y.matches("[data-exchange]")||!c?.pending)return;const te=Y.closest(".offer-card")?.querySelector("[data-offer]");te&&te.dataset.offer===c.pending.offerId&&(te.disabled=!Mt(Y.value))}function O(){A(),document.hidden&&!d&&C()}function W(){A(),d||C(),f=null}function J(U){if(!u||U.storageArea!==localStorage||U.key!==null&&U.key!==Ni)return;const Y=ds(localStorage,!0);Y?.instanceId===c?.instanceId&&Y?.revision===c?.revision||(c=Y,d=!0,f=null,M())}return n.addEventListener("click",F,!0),n.addEventListener("change",z),document.addEventListener("visibilitychange",O),window.addEventListener("pagehide",W),window.addEventListener("pageshow",O),window.addEventListener("storage",J),M(),()=>{W(),h.destroy(),p?.(),o?.destroy(),n.removeEventListener("click",F,!0),n.removeEventListener("change",z),document.removeEventListener("visibilitychange",O),window.removeEventListener("pagehide",W),window.removeEventListener("pageshow",O),window.removeEventListener("storage",J),e(),n.replaceChildren()}}const Rc=document.querySelector("#app");if(!Rc)throw new Error("게임 루트 요소를 찾을 수 없습니다.");const BM=new URLSearchParams(location.search).get("lab")==="1";BM?qy(Rc):OM(Rc);
//# sourceMappingURL=index-BBcDjwcA.js.map
