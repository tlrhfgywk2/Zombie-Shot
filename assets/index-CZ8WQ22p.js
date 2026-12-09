(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Va="m13 2-2 6-6-2 3 6-6 3 7 1 2 6 3-6 7-2-6-3 2-6-4 3Z",zf="m12 2 2.2 6.1L20 5.4l-2.7 5.4 4.7 1.3-5.2 2.2 2 5.7-5.1-3.2L12 22l-1.8-5.2L5.1 20l2-5.7L2 12.1l4.7-1.3L4 5.4l5.8 2.7L12 2Z",kf='<path d="M3 20V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Z"/>',Ga="explosion",uu={support:["지원",'<path d="M3 12h14m-5-5 5 5-5 5M20 4v16"/>'],damage:["기본 피해",'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'],heat:["발열",'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8m6-11h2m-2 4h2"/><circle cx="12" cy="18" r="1.1"/>',"heat"],wound:["상처",'<path d="M5 4l14 16M19 4L5 20"/>',"wound"],explosive:["표적 폭발치",`<path d="${Va}"/>`,Ga],spread:["주변 폭발치",`<path d="${Va}" transform="translate(0 3.6) scale(.66)"/><path d="M15 12h2l4-6m-4 0h4v4m-4 2 4 6m-4 0h4v-4"/>`,Ga],consumption:["기폭 소모율",`<path d="${Va}" transform="translate(4 0) scale(.68)"/><path d="M12 16v6m-4-4 4 4 4-4"/>`,Ga],transfer:["충격 전이율",`<path d="${zf}" transform="translate(0 5.1) scale(.56)"/><path d="M14 12h8m-4-4 4 4-4 4"/>`,"impact"],vulnerability:["취약",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/><path d="m12 2-2 7 5 2-5 4 2 7"/>',"vulnerability"],turns:["지속 시간",'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],copy:["복제",'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'],echo:["반향 타격",'<path d="M20 8a9 9 0 1 0 .5 7M20 3v5h-5M12 8v4l3 2"/>'],stock:["현재 탄약",'<path d="m4 8 3-4 3 4v12H4Zm10 0 3-4 3 4v12h-6ZM4 16h6m4 0h6"/>',"stock"],followUp:["직전 직접 피해 계승",'<circle cx="6" cy="12" r="3"/><path d="M3 5h5M2 19h6m4-7h10m-5-5 5 5-5 5"/>'],finisher:["마지막 탄 피해 배율",'<path d="M2 9h4v7H2zm7 0h4v7H9z"/><path d="M17 7h5v11h-5z" fill="currentColor"/>'],execution:["처형 피해 배율",'<path d="M6 16a9 9 0 1 1 12 0v3h-3v2H9v-2H6Z"/><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>'],resonance:["최다 탄종당 추가 피해",kf],mixed:["서로 다른 탄종당 추가 피해",'<path d="M2 20v-7q2-4 4 0v7Zm8 0v-9l2-5 2 5v9Zm8 0V5h4v15Zm0-4h4"/>'],convergence:["이전 타격당 추가 피해",'<circle cx="15" cy="12" r="6"/><path d="M2 5l5 2m-6 5h8m-7 7 5-2m6-5h4m-2-2v4"/>'],pursuit:["계열 전환 추가 타격",'<path d="M2 19V9l2.5-4L7 9v10Zm16 0V8h4v11Zm-8-7h6m-3-3 3 3-3 3"/>']};function hu(n){return uu[n][0]}function Kt(n){const[,e,t]=uu[n];return`<svg class="combat-icon" data-combat-icon="${n}"${t?` data-icon-color="${t}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const Tr="[data-ammo-stat]",Rr="[data-ammo-info]",Bf=520,Hf=8;function fu(n){const e=document.createElement("div");e.id="ammo-stat-tooltip",e.className="ammo-stat-tooltip",e.setAttribute("role","tooltip"),e.hidden=!0;let t,i=null,s,r,a=-1/0,o,c=-1/0;const l=new AbortController;function d(){window.clearTimeout(r),r=void 0}function u(){d(),t&&(i===null?t.removeAttribute("aria-describedby"):t.setAttribute("aria-describedby",i)),t=void 0,s=void 0,e.hidden=!0,p.disconnect()}function f(){if(!t?.isConnected||!t.getClientRects().length){u();return}const v=t.getBoundingClientRect(),S=t.closest(".lab-choices")?.getBoundingClientRect();if(v.bottom<=Math.max(S?.top??0,0)||v.top>=Math.min(S?.bottom??1/0,window.innerHeight)){u();return}const{offsetWidth:E,offsetHeight:C}=e,A=8,M=v.bottom+A,b=v.top-C-A,R=M+C<=window.innerHeight||b<A?M:b;e.style.top=`${Math.max(A,Math.min(R,window.innerHeight-C-A))}px`,e.style.left=`${Math.max(A,Math.min(v.left,window.innerWidth-E-A))}px`}const p=new MutationObserver(v=>{t&&v.some(S=>S.target===t&&Array.from(S.removedNodes).some(E=>E instanceof Element&&E.matches(".ammo-stats-row")))?u():f()});function g(v,S){if(v===t&&S===s)return;u();const E=v.querySelector("[data-ammo-details]")?.content??v,A=(v.matches(Tr)?[v]:Array.from(E.querySelectorAll(Tr))).map(M=>{const b=document.createElement("span");b.innerHTML=Kt(M.dataset.ammoStat);const R=M.dataset.ammoDescription??M.textContent??"";return b.append(R.trim()),b});A.length&&((v.closest("dialog[open]")??n).append(e),e.replaceChildren(...A),e.hidden=!1,t=v,s=S,i=t.getAttribute("aria-describedby"),S==="keyboard"&&t.setAttribute("aria-describedby",[i,e.id].filter(Boolean).join(" ")),f(),t&&p.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","open"]}))}function _(v,S=!1){if(!(v instanceof Element)||e.contains(v)||v.closest("input, textarea, select"))return null;const E=v.closest(Rr);return E?.querySelector("[data-ammo-details]")?E:v.closest(S?`${Tr}, ${Rr}`:Rr)??v.closest(Tr)}function m(){o&&window.clearTimeout(o.timer)}const{signal:h}=l;function x(v){return v.pointerType==="mouse"&&performance.now()-a>700&&s!=="touch"}e.addEventListener("click",u,{signal:h}),n.addEventListener("pointerover",v=>{if(!x(v))return;if(e.contains(v.target)){d();return}const S=_(v.target,!0);S&&_(v.relatedTarget,!0)!==S&&(d(),r=window.setTimeout(()=>g(S,"mouse"),180))},{signal:h}),n.addEventListener("pointerout",v=>{!x(v)||e.contains(v.relatedTarget)||_(v.target,!0)===_(v.relatedTarget,!0)&&!e.contains(v.target)||(d(),s==="mouse"&&(r=window.setTimeout(u,180)))},{signal:h}),n.addEventListener("focusin",v=>{const S=v.target;S instanceof HTMLElement&&S.matches(`${Rr}:focus-visible`)&&g(S,"keyboard")},{signal:h}),n.addEventListener("focusout",v=>{s==="keyboard"&&v.target===t&&u()},{signal:h}),document.addEventListener("pointerdown",v=>{if(!v.isPrimary||v.button!==0||(v.pointerType!=="mouse"&&(a=performance.now()),e.contains(v.target)))return;c=-1/0,m(),o=void 0,u();const S=n.contains(v.target)?_(v.target):null;v.pointerType==="mouse"||!S||(o={pointer:v.pointerId,x:v.clientX,y:v.clientY,fired:!1,timer:window.setTimeout(()=>{o&&(o.fired=!0,g(S,"touch"))},Bf)})},{signal:h,capture:!0}),document.addEventListener("pointermove",v=>{o?.pointer!==v.pointerId||Math.hypot(v.clientX-o.x,v.clientY-o.y)<Hf||(m(),o.fired&&u())},{signal:h,capture:!0});function y(v){v.pointerType!=="mouse"&&(a=performance.now()),o?.pointer===v.pointerId&&(m(),o.fired&&(c=performance.now()),o=void 0,v.type==="pointercancel"&&u())}return document.addEventListener("pointerup",y,{signal:h,capture:!0}),document.addEventListener("pointercancel",y,{signal:h,capture:!0}),document.addEventListener("click",v=>{v.detail===0||performance.now()-c>750||(c=-1/0,v.preventDefault(),v.stopImmediatePropagation())},{signal:h,capture:!0}),n.addEventListener("contextmenu",v=>{o&&v.preventDefault()},{signal:h}),document.addEventListener("scroll",v=>{e.contains(v.target)||(m(),s==="keyboard"?f():u())},{signal:h,capture:!0}),window.addEventListener("resize",u,{signal:h}),document.addEventListener("visibilitychange",()=>{document.hidden&&(m(),u())},{signal:h}),document.addEventListener("keydown",v=>{v.key!=="Escape"||!t&&!o||(v.preventDefault(),m(),u())},{signal:h,capture:!0}),()=>{l.abort(),m(),u(),e.remove()}}const Rl="c56289bff7d949d98c308e118055ffb0de94de48".trim(),pu=Rl?Rl.slice(0,7):"LOCAL",Lo=`BUILD ${pu}`;const zc="179",Vf=0,Cl=1,Gf=2,mu=1,gu=2,Yn=3,mi=0,tn=1,wn=2,hi=0,gs=1,Pl=2,Ll=3,Il=4,Wf=5,Di=100,$f=101,Xf=102,qf=103,jf=104,Yf=200,Zf=201,Jf=202,Kf=203,Io=204,Do=205,Qf=206,ep=207,tp=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,Uo=0,No=1,Fo=2,Ms=3,Oo=4,zo=5,ko=6,Bo=7,vu=0,cp=1,lp=2,fi=0,dp=1,up=2,hp=3,fp=4,pp=5,mp=6,gp=7,_u=300,bs=301,Ss=302,Ho=303,Vo=304,La=306,Go=1e3,Ni=1001,Wo=1002,Tn=1003,vp=1004,Cr=1005,Un=1006,Wa=1007,Fi=1008,On=1009,xu=1010,yu=1011,or=1012,kc=1013,Gi=1014,Kn=1015,Mr=1016,Bc=1017,Hc=1018,cr=1020,Mu=35902,bu=1021,Su=1022,An=1023,lr=1026,dr=1027,wu=1028,Vc=1029,Eu=1030,Gc=1031,Wc=1033,na=33776,ia=33777,sa=33778,ra=33779,$o=35840,Xo=35841,qo=35842,jo=35843,Yo=36196,Zo=37492,Jo=37496,Ko=37808,Qo=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,ac=37816,oc=37817,cc=37818,lc=37819,dc=37820,uc=37821,aa=36492,hc=36494,fc=36495,Au=36283,pc=36284,mc=36285,gc=36286,_p=3200,xp=3201,Tu=0,yp=1,ui="",dn="srgb",ws="srgb-linear",ma="linear",pt="srgb",Zi=7680,Dl=519,Mp=512,bp=513,Sp=514,Ru=515,wp=516,Ep=517,Ap=518,Tp=519,Ul=35044,Nl="300 es",Nn=2e3,ga=2001;class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const tr=Math.PI/180,ur=180/Math.PI;function qi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function $c(n,e){return(n%e+e)%e}function Rp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cp(n,e,t){return n!==e?(t-n)/(e-n):0}function nr(n,e,t){return(1-t)*n+t*e}function Pp(n,e,t,i){return nr(n,e,1-Math.exp(-t*i))}function Lp(n,e=1){return e-Math.abs($c(n,e*2)-e)}function Ip(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Dp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Up(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Np(n,e){return n+Math.random()*(e-n)}function Fp(n){return n*(.5-Math.random())}function Op(n){n!==void 0&&(Fl=n);let e=Fl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zp(n){return n*tr}function kp(n){return n*ur}function Bp(n){return(n&n-1)===0&&n!==0}function Hp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*d,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*d,o*l);break;case"XZX":n.set(o*d,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*d,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const rt={DEG2RAD:tr,RAD2DEG:ur,generateUUID:qi,clamp:Je,euclideanModulo:$c,mapLinear:Rp,inverseLerp:Cp,lerp:nr,damp:Pp,pingpong:Lp,smoothstep:Ip,smootherstep:Dp,randInt:Up,randFloat:Np,randFloatSpread:Fp,seededRandom:Op,degToRad:zp,radToDeg:kp,isPowerOfTwo:Bp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:Gp,normalize:Zt,denormalize:fs};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==p||d!==g){let m=1-o;const h=c*f+l*p+d*g+u*_,x=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const S=Math.sqrt(y),E=Math.atan2(S,h*x);m=Math.sin(m*E)/S,o=Math.sin(o*E)/S}const v=o*x;if(c=c*m+f*v,l=l*m+p*v,d=d*m+g*v,u=u*m+_*v,m===1-o){const S=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=S,l*=S,d*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+c*p-l*f,e[t+1]=c*g+d*f+l*u-o*p,e[t+2]=l*g+d*p+o*f-c*u,e[t+3]=d*g-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),u=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*d*u+l*p*g,this._y=l*p*u-f*d*g,this._z=l*d*g+f*p*u,this._w=l*d*u-f*p*g;break;case"YXZ":this._x=f*d*u+l*p*g,this._y=l*p*u-f*d*g,this._z=l*d*g-f*p*u,this._w=l*d*u+f*p*g;break;case"ZXY":this._x=f*d*u-l*p*g,this._y=l*p*u+f*d*g,this._z=l*d*g+f*p*u,this._w=l*d*u-f*p*g;break;case"ZYX":this._x=f*d*u-l*p*g,this._y=l*p*u+f*d*g,this._z=l*d*g-f*p*u,this._w=l*d*u+f*p*g;break;case"YZX":this._x=f*d*u+l*p*g,this._y=l*p*u+f*d*g,this._z=l*d*g-f*p*u,this._w=l*d*u-f*p*g;break;case"XZY":this._x=f*d*u-l*p*g,this._y=l*p*u-f*d*g,this._z=l*d*g+f*p*u,this._w=l*d*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),u=Math.sin((1-t)*d)/l,f=Math.sin(t*d)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*d,this.y=i+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new P,Ol=new it;class je{constructor(e,t,i,s,r,a,o,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],h=s[6],x=s[1],y=s[4],v=s[7],S=s[2],E=s[5],C=s[8];return r[0]=a*_+o*x+c*S,r[3]=a*m+o*y+c*E,r[6]=a*h+o*v+c*C,r[1]=l*_+d*x+u*S,r[4]=l*m+d*y+u*E,r[7]=l*h+d*v+u*C,r[2]=f*_+p*x+g*S,r[5]=f*m+p*y+g*E,r[8]=f*h+p*v+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,f=o*c-d*r,p=l*r-a*c,g=t*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*l-d*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xa=new je;function Cu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wp(){const n=va("canvas");return n.style.display="block",n}const zl={};function vs(n){n in zl||(zl[n]=!0,console.warn(n))}function $p(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const kl=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){const n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const lt=Xp();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ji;class qp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ji===void 0&&(Ji=va("canvas")),Ji.width=e.width,Ji.height=e.height;const s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ji}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=va("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jp=0;class Xc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qa(s[a].image)):r.push(qa(s[a]))}else r=qa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yp=0;const ja=new P;class nn extends Ds{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=Ni,s=Ni,r=Un,a=Fi,o=An,c=On,l=nn.DEFAULT_ANISOTROPY,d=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=qi(),this.name="",this.source=new Xc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Go:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Go:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=_u;nn.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,i=0,s=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],d=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,v=(p+1)/2,S=(h+1)/2,E=(d+f)/4,C=(u+_)/4,A=(g+m)/4;return y>v&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=C/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=A/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-d)/x,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zp extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new nn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends Zp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Pu extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Lr.subVectors(this.max,Bs),Ki.subVectors(e.a,Bs),Qi.subVectors(e.b,Bs),es.subVectors(e.c,Bs),si.subVectors(Qi,Ki),ri.subVectors(es,Qi),Mi.subVectors(Ki,es);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Mi.z,Mi.y,si.z,0,-si.x,ri.z,0,-ri.x,Mi.z,0,-Mi.x,-si.y,si.x,0,-ri.y,ri.x,0,-Mi.y,Mi.x,0];return!Ya(t,Ki,Qi,es,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,Ki,Qi,es,Lr))?!1:(Ir.crossVectors(si,ri),t=[Ir.x,Ir.y,Ir.z],Ya(t,Ki,Qi,es,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new P,new P,new P,new P,new P,new P,new P,new P],yn=new P,Pr=new Sn,Ki=new P,Qi=new P,es=new P,si=new P,ri=new P,Mi=new P,Bs=new P,Lr=new P,Ir=new P,bi=new P;function Ya(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bi.fromArray(n,r);const o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),d=i.dot(bi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Kp=new Sn,Hs=new P,Za=new P;class Ia{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);const t=Hs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(Za)),this.expandByPoint(Hs.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Gn=new P,Ja=new P,Dr=new P,ai=new P,Ka=new P,Ur=new P,Qa=new P;class qc{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ja.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Ja);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Dr),o=ai.dot(this.direction),c=-ai.dot(Dr),l=ai.lengthSq(),d=Math.abs(1-a*a);let u,f,p,g;if(d>0)if(u=a*c-o,f=a*o-c,g=r*d,u>=0)if(f>=-g)if(f<=g){const _=1/d;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ja).addScaledVector(Dr,f),p}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);const i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,r){Ka.subVectors(t,e),Ur.subVectors(i,e),Qa.crossVectors(Ka,Ur);let a=this.direction.dot(Qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,e);const c=o*this.direction.dot(Ur.crossVectors(ai,Ur));if(c<0)return null;const l=o*this.direction.dot(Ka.cross(ai));if(l<0||c+l>a)return null;const d=-o*ai.dot(Qa);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,s,r,a,o,c,l,d,u,f,p,g,_,m){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,u,f,p,g,_,m)}set(e,t,i,s,r,a,o,c,l,d,u,f,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=u,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*d,p=a*u,g=o*d,_=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,p=c*u,g=l*d,_=l*u;t[0]=f+_*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,p=c*u,g=l*d,_=l*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,p=a*u,g=o*d,_=o*u;t[0]=c*d,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=f*u+_,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,i){const s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),oi.crossVectors(i,cn),oi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),oi.crossVectors(i,cn)),oi.normalize(),Nr.crossVectors(cn,oi),s[0]=oi.x,s[4]=Nr.x,s[8]=cn.x,s[1]=oi.y,s[5]=Nr.y,s[9]=cn.y,s[2]=oi.z,s[6]=Nr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],x=i[3],y=i[7],v=i[11],S=i[15],E=s[0],C=s[4],A=s[8],M=s[12],b=s[1],R=s[5],D=s[9],N=s[13],z=s[2],V=s[6],B=s[10],j=s[14],W=s[3],re=s[7],ce=s[11],K=s[15];return r[0]=a*E+o*b+c*z+l*W,r[4]=a*C+o*R+c*V+l*re,r[8]=a*A+o*D+c*B+l*ce,r[12]=a*M+o*N+c*j+l*K,r[1]=d*E+u*b+f*z+p*W,r[5]=d*C+u*R+f*V+p*re,r[9]=d*A+u*D+f*B+p*ce,r[13]=d*M+u*N+f*j+p*K,r[2]=g*E+_*b+m*z+h*W,r[6]=g*C+_*R+m*V+h*re,r[10]=g*A+_*D+m*B+h*ce,r[14]=g*M+_*N+m*j+h*K,r[3]=x*E+y*b+v*z+S*W,r[7]=x*C+y*R+v*V+S*re,r[11]=x*A+y*D+v*B+S*ce,r[15]=x*M+y*N+v*j+S*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*p-i*c*p)+_*(+t*c*p-t*l*f+r*a*f-s*a*p+s*l*d-r*c*d)+m*(+t*l*u-t*o*p-r*a*u+i*a*p+r*o*d-i*l*d)+h*(-s*o*d-t*c*u+t*o*f+s*a*u-i*a*f+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],x=u*m*l-_*f*l+_*c*p-o*m*p-u*c*h+o*f*h,y=g*f*l-d*m*l-g*c*p+a*m*p+d*c*h-a*f*h,v=d*_*l-g*u*l+g*o*p-a*_*p-d*o*h+a*u*h,S=g*u*c-d*_*c-g*o*f+a*_*f+d*o*m-a*u*m,E=t*x+i*y+s*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=x*C,e[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*h-i*f*h)*C,e[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*h+i*c*h)*C,e[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*p-i*c*p)*C,e[4]=y*C,e[5]=(d*m*r-g*f*r+g*s*p-t*m*p-d*s*h+t*f*h)*C,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*h-t*c*h)*C,e[7]=(a*f*r-d*c*r+d*s*l-t*f*l-a*s*p+t*c*p)*C,e[8]=v*C,e[9]=(g*u*r-d*_*r-g*i*p+t*_*p+d*i*h-t*u*h)*C,e[10]=(a*_*r-g*o*r+g*i*l-t*_*l-a*i*h+t*o*h)*C,e[11]=(d*o*r-a*u*r-d*i*l+t*u*l+a*i*p-t*o*p)*C,e[12]=S*C,e[13]=(d*_*s-g*u*s+g*i*f-t*_*f-d*i*m+t*u*m)*C,e[14]=(g*o*s-a*_*s-g*i*c+t*_*c+a*i*m-t*o*m)*C,e[15]=(a*u*s-d*o*s+d*i*c-t*u*c-a*i*f+t*o*f)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,f=r*l,p=r*d,g=r*u,_=a*d,m=a*u,h=o*u,x=c*l,y=c*d,v=c*u,S=i.x,E=i.y,C=i.z;return s[0]=(1-(_+h))*S,s[1]=(p+v)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+h))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+y)*C,s[9]=(m-x)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ts.set(s[0],s[1],s[2]).length();const a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);const l=1/r,d=1/a,u=1/o;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=d,Mn.elements[5]*=d,Mn.elements[6]*=d,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Nn,c=!1){const l=this.elements,d=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ga)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Nn,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Nn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ga)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ts=new P,Mn=new vt,Qp=new P(0,0,0),em=new P(1,1,1),oi=new P,Nr=new P,cn=new P,Hl=new vt,Vl=new it;class Et{constructor(e=0,t=0,i=0,s=Et.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Et.DEFAULT_ORDER="XYZ";class jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tm=0;const Gl=new P,ns=new it,Wn=new vt,Fr=new P,Vs=new P,nm=new P,im=new it,Wl=new P(1,0,0),$l=new P(0,1,0),Xl=new P(0,0,1),ql={type:"added"},sm={type:"removed"},is={type:"childadded",child:null},eo={type:"childremoved",child:null};class St extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new P,t=new Et,i=new it,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new je}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Wl,e)}rotateY(e){return this.rotateOnAxis($l,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wl,e)}translateY(e){return this.translateOnAxis($l,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Vs,Fr,this.up):Wn.lookAt(Fr,Vs,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Wn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ql),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ql),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}St.DEFAULT_UP=new P(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new P,$n=new P,to=new P,Xn=new P,ss=new P,rs=new P,jl=new P,no=new P,io=new P,so=new P,ro=new gt,ao=new gt,oo=new gt;class En{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),$n.subVectors(i,t),to.subVectors(e,t);const a=bn.dot(bn),o=bn.dot($n),c=bn.dot(to),l=$n.dot($n),d=$n.dot(to),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-o*d)*f,g=(a*d-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(a,Xn.y),c.addScaledVector(o,Xn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return ro.setScalar(0),ao.setScalar(0),oo.setScalar(0),ro.fromBufferAttribute(e,t),ao.fromBufferAttribute(e,i),oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ro,r.x),a.addScaledVector(ao,r.y),a.addScaledVector(oo,r.z),a}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),$n.subVectors(e,t),bn.cross($n).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),bn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return En.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,i),rs.subVectors(r,i),no.subVectors(e,i);const c=ss.dot(no),l=rs.dot(no);if(c<=0&&l<=0)return t.copy(i);io.subVectors(e,s);const d=ss.dot(io),u=rs.dot(io);if(d>=0&&u<=d)return t.copy(s);const f=c*u-d*l;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(ss,a);so.subVectors(e,r);const p=ss.dot(so),g=rs.dot(so);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(rs,o);const m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return jl.subVectors(r,s),o=(u-d)/(u-d+(p-g)),t.copy(s).addScaledVector(jl,o);const h=1/(m+_+f);return a=_*h,o=f*h,t.copy(i).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Or={h:0,s:0,l:0};function co(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=$c(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=co(a,r,e+1/3),this.g=co(a,r,e),this.b=co(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const i=Lu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return lt.workingToColorSpace(qt.copy(this),e),Math.round(Je(qt.r*255,0,255))*65536+Math.round(Je(qt.g*255,0,255))*256+Math.round(Je(qt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(qt.copy(this),t);const i=qt.r,s=qt.g,r=qt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=dn){lt.workingToColorSpace(qt.copy(this),e);const t=qt.r,i=qt.g,s=qt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Or);const i=nr(ci.h,Or.h,t),s=nr(ci.s,Or.s,t),r=nr(ci.l,Or.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new Qe;Qe.NAMES=Lu;let rm=0;class Us extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=gs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Do,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Io&&(i.blendSrc=this.blendSrc),this.blendDst!==Do&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Lt extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new P,zr=new ve;let am=0;class Rn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ul,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}}class Iu extends Rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Du extends Rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class nt extends Rn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let om=0;const mn=new vt,lo=new St,as=new P,ln=new Sn,Gs=new Sn,Bt=new P;class Wt extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?Du:Iu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(ln.min,Gs.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,Gs.max),ln.expandByPoint(Bt)):(ln.expandByPoint(Gs.min),ln.expandByPoint(Gs.max))}ln.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Bt.fromBufferAttribute(o,l),c&&(as.fromBufferAttribute(e,l),Bt.add(as)),s=Math.max(s,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new P,c[A]=new P;const l=new P,d=new P,u=new P,f=new ve,p=new ve,g=new ve,_=new P,m=new P;function h(A,M,b){l.fromBufferAttribute(i,A),d.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),d.sub(l),u.sub(l),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(R),o[A].add(_),o[M].add(_),o[b].add(_),c[A].add(m),c[M].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,M=x.length;A<M;++A){const b=x[A],R=b.start,D=b.count;for(let N=R,z=R+D;N<z;N+=3)h(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new P,v=new P,S=new P,E=new P;function C(A){S.fromBufferAttribute(s,A),E.copy(S);const M=o[A];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(E,M);const R=v.dot(c[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,R)}for(let A=0,M=x.length;A<M;++A){const b=x[A],R=b.start,D=b.count;for(let N=R,z=R+D;N<z;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,d=new P,u=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,f=new l.constructor(c.length*d);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*d;for(let h=0;h<d;h++)f[g++]=l[p++]}return new Rn(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){const f=l[d],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],u=r[l];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yl=new vt,Si=new qc,kr=new Ia,Zl=new P,Br=new P,Hr=new P,Vr=new P,uo=new P,Gr=new P,Jl=new P,Wr=new P;class tt extends St{constructor(e=new Wt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],u=r[c];d!==0&&(uo.fromBufferAttribute(u,e),a?Gr.addScaledVector(uo,d):Gr.addScaledVector(uo.sub(t),d))}t.add(Gr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(kr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(kr,Zl)===null||Si.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&(Yl.copy(r).invert(),Si.copy(e.ray).applyMatrix4(Yl),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,S=y;v<S;v+=3){const E=o.getX(v),C=o.getX(v+1),A=o.getX(v+2);s=$r(this,h,e,i,l,d,u,E,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const x=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=$r(this,a,e,i,l,d,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,S=y;v<S;v+=3){const E=v,C=v+1,A=v+2;s=$r(this,h,e,i,l,d,u,E,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const x=m,y=m+1,v=m+2;s=$r(this,a,e,i,l,d,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function cm(n,e,t,i,s,r,a,o){let c;if(e.side===tn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===mi,o),c===null)return null;Wr.copy(o),Wr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Wr);return l<t.near||l>t.far?null:{distance:l,point:Wr.clone(),object:n}}function $r(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Br),n.getVertexPosition(c,Hr),n.getVertexPosition(l,Vr);const d=cm(n,e,t,i,Br,Hr,Vr,Jl);if(d){const u=new P;En.getBarycoord(Jl,Br,Hr,Vr,u),s&&(d.uv=En.getInterpolatedAttribute(s,o,c,l,u,new ve)),r&&(d.uv1=En.getInterpolatedAttribute(r,o,c,l,u,new ve)),a&&(d.normal=En.getInterpolatedAttribute(a,o,c,l,u,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};En.getNormal(Br,Hr,Vr,f.normal),d.face=f,d.barycoord=u}return d}class ct extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(u,2));function g(_,m,h,x,y,v,S,E,C,A,M){const b=v/C,R=S/A,D=v/2,N=S/2,z=E/2,V=C+1,B=A+1;let j=0,W=0;const re=new P;for(let ce=0;ce<B;ce++){const K=ce*R-N;for(let H=0;H<V;H++){const pe=H*b-D;re[_]=pe*x,re[m]=K*y,re[h]=z,l.push(re.x,re.y,re.z),re[_]=0,re[m]=0,re[h]=E>0?1:-1,d.push(re.x,re.y,re.z),u.push(H/C),u.push(1-ce/A),j+=1}}for(let ce=0;ce<A;ce++)for(let K=0;K<C;K++){const H=f+K+V*ce,pe=f+K+V*(ce+1),Ae=f+(K+1)+V*(ce+1),F=f+(K+1)+V*ce;c.push(H,pe,F),c.push(pe,Ae,F),W+=6}o.addGroup(p,W,M),p+=W,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Es(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=Es(n[t]);for(const s in i)e[s]=i[s]}return e}function lm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const dm={clone:Es,merge:Jt};var um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Nu extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new P,Kl=new ve,Ql=new ve;class un extends Nu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Kl,Ql),t.subVectors(Ql,Kl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const os=-90,cs=1;class fm extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(os,cs,e,t);s.layers=this.layers,this.add(s);const r=new un(os,cs,e,t);r.layers=this.layers,this.add(r);const a=new un(os,cs,e,t);a.layers=this.layers,this.add(a);const o=new un(os,cs,e,t);o.layers=this.layers,this.add(o);const c=new un(os,cs,e,t);c.layers=this.layers,this.add(c);const l=new un(os,cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Fu extends nn{constructor(e=[],t=bs,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pm extends Wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:hi});r.uniforms.tEquirect.value=t;const a=new tt(s,r),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Un),new fm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class at extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mm={type:"move"};class ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class _a{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new _a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gm extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Et,this.environmentIntensity=1,this.environmentRotation=new Et,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fo=new P,vm=new P,_m=new je;class Li{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=fo.subVectors(i,t).cross(vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(fo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||_m.getNormalMatrix(e),s=this.coplanarPoint(fo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Ia,xm=new ve(.5,.5),Xr=new P;class Yc{constructor(e=new Li,t=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Nn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],h=r[11],x=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,p-d,h-g,S-x).normalize(),s[1].setComponents(l+a,p+d,h+g,S+x).normalize(),s[2].setComponents(l+o,p+u,h+_,S+y).normalize(),s[3].setComponents(l-o,p-u,h-_,S-y).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,h-m,S-v).normalize();else if(s[4].setComponents(l-c,p-f,h-m,S-v).normalize(),t===Nn)s[5].setComponents(l+c,p+f,h+m,S+v).normalize();else if(t===ga)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const t=xm.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zc extends Us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xa=new P,ya=new P,ed=new vt,Ws=new qc,qr=new Ia,po=new P,td=new P;class ym extends St{constructor(e=new Wt,t=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)xa.fromBufferAttribute(t,s-1),ya.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=xa.distanceTo(ya);e.setAttribute("lineDistance",new nt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;ed.copy(s).invert(),Ws.copy(e.ray).applyMatrix4(ed);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const h=d.getX(_),x=d.getX(_+1),y=jr(this,e,Ws,c,h,x,_);y&&t.push(y)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(p),h=jr(this,e,Ws,c,_,m,g-1);h&&t.push(h)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const h=jr(this,e,Ws,c,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=jr(this,e,Ws,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jr(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(xa.fromBufferAttribute(o,s),ya.fromBufferAttribute(o,r),t.distanceSqToSegment(xa,ya,po,td)>i)return;po.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(po);if(!(l<e.near||l>e.far))return{distance:l,point:td.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const nd=new P,id=new P;class Ou extends ym{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)nd.fromBufferAttribute(t,s),id.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+nd.distanceTo(id);e.setAttribute("lineDistance",new nt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zu extends nn{constructor(e,t,i=Gi,s,r,a,o=Tn,c=Tn,l,d=lr,u=1){if(d!==lr&&d!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ki extends Wt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],d=t/2,u=Math.PI/2*e,f=t,p=2*u+f,g=i*2+r,_=s+1,m=new P,h=new P;for(let x=0;x<=g;x++){let y=0,v=0,S=0,E=0;if(x<=i){const M=x/i,b=M*Math.PI/2;v=-d-e*Math.cos(b),S=e*Math.sin(b),E=-e*Math.cos(b),y=M*u}else if(x<=i+r){const M=(x-i)/r;v=-d+M*t,S=e,E=0,y=u+M*f}else{const M=(x-i-r)/i,b=M*Math.PI/2;v=d+e*Math.sin(b),S=e*Math.cos(b),E=e*Math.sin(b),y=u+f+M*u}const C=Math.max(0,Math.min(1,y/p));let A=0;x===0?A=.5/s:x===g&&(A=-.5/s);for(let M=0;M<=s;M++){const b=M/s,R=b*Math.PI*2,D=Math.sin(R),N=Math.cos(R);h.x=-S*N,h.y=v,h.z=S*D,o.push(h.x,h.y,h.z),m.set(-S*N,E,S*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+A,C)}if(x>0){const M=(x-1)*_;for(let b=0;b<s;b++){const R=M+b,D=M+b+1,N=x*_+b,z=x*_+b+1;a.push(R,D,N),a.push(D,z,N)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ir extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new P,d=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=i+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jt extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let h=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(p,2));function x(){const v=new P,S=new P;let E=0;const C=(t-e)/i;for(let A=0;A<=r;A++){const M=[],b=A/r,R=b*(t-e)+e;for(let D=0;D<=s;D++){const N=D/s,z=N*c+o,V=Math.sin(z),B=Math.cos(z);S.x=R*V,S.y=-b*i+m,S.z=R*B,u.push(S.x,S.y,S.z),v.set(V,C,B).normalize(),f.push(v.x,v.y,v.z),p.push(N,1-b),M.push(g++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){const b=_[M][A],R=_[M+1][A],D=_[M+1][A+1],N=_[M][A+1];(e>0||M!==0)&&(d.push(b,R,N),E+=3),(t>0||M!==r-1)&&(d.push(R,D,N),E+=3)}l.addGroup(h,E,0),h+=E}function y(v){const S=g,E=new ve,C=new P;let A=0;const M=v===!0?e:t,b=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;const R=g;for(let D=0;D<=s;D++){const z=D/s*c+o,V=Math.cos(z),B=Math.sin(z);C.x=M*B,C.y=m*b,C.z=M*V,u.push(C.x,C.y,C.z),f.push(0,b,0),E.x=V*.5+.5,E.y=B*.5*b+.5,p.push(E.x,E.y),g++}for(let D=0;D<s;D++){const N=S+D,z=R+D;v===!0?d.push(z,z+1,N):d.push(z+1,z,N),A+=3}l.addGroup(h,A,v===!0?1:2),h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jc extends jt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Jc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class br extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),d(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new P,v=new P,S=new P;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],v),p(t[E+2],S),c(y,v,S,x)}function c(x,y,v,S){const E=S+1,C=[];for(let A=0;A<=E;A++){C[A]=[];const M=x.clone().lerp(v,A/E),b=y.clone().lerp(v,A/E),R=E-A;for(let D=0;D<=R;D++)D===0&&A===E?C[A][D]=M:C[A][D]=M.clone().lerp(b,D/R)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){const b=Math.floor(M/2);M%2===0?(f(C[A][b+1]),f(C[A+1][b]),f(C[A][b])):(f(C[A][b+1]),f(C[A+1][b+1]),f(C[A+1][b]))}}function l(x){const y=new P;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function d(){const x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=m(x)/2/Math.PI+.5,S=h(x)/Math.PI+.5;a.push(v,1-S)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const y=a[x+0],v=a[x+2],S=a[x+4],E=Math.max(y,v,S),C=Math.min(y,v,S);E>.9&&C<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,y){const v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){const x=new P,y=new P,v=new P,S=new P,E=new ve,C=new ve,A=new ve;for(let M=0,b=0;M<r.length;M+=9,b+=6){x.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),S.copy(x).add(y).add(v).divideScalar(3);const R=m(S);_(E,b+0,x,R),_(C,b+2,y,R),_(A,b+4,v,R)}}function _(x,y,v,S){S<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.vertices,e.indices,e.radius,e.details)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const d=i[s],f=i[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ve:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],r=[],a=[],o=new P,c=new vt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Kc extends kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*d-p*u+this.aX,l=f*u+p*d+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mm extends Kc{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qc(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,u){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,p=(o-a)/d-(c-a)/(d+u)+(c-o)/u;f*=d,p*=d,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Yr=new P,mo=new Qc,go=new Qc,vo=new Qc;class bm extends kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),l=Yr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),mo.initNonuniformCatmullRom(l.x,u.x,f.x,d.x,g,_,m),go.initNonuniformCatmullRom(l.y,u.y,f.y,d.y,g,_,m),vo.initNonuniformCatmullRom(l.z,u.z,f.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(l.x,u.x,f.x,d.x,this.tension),go.initCatmullRom(l.y,u.y,f.y,d.y,this.tension),vo.initCatmullRom(l.z,u.z,f.z,d.z,this.tension));return i.set(mo.calc(c),go.calc(c),vo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function sd(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Sm(n,e){const t=1-n;return t*t*e}function wm(n,e){return 2*(1-n)*n*e}function Em(n,e){return n*n*e}function sr(n,e,t,i){return Sm(n,e)+wm(n,t)+Em(n,i)}function Am(n,e){const t=1-n;return t*t*t*e}function Tm(n,e){const t=1-n;return 3*t*t*n*e}function Rm(n,e){return 3*(1-n)*n*n*e}function Cm(n,e){return n*n*n*e}function rr(n,e,t,i,s){return Am(n,e)+Tm(n,t)+Rm(n,i)+Cm(n,s)}class ku extends kn{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pm extends kn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y),rr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bu extends kn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lm extends kn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hu extends kn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Im extends kn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y),sr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vu extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(sd(o,c.x,l.x,d.x,u.x),sd(o,c.y,l.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ve().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:Mm,CatmullRomCurve3:bm,CubicBezierCurve:ku,CubicBezierCurve3:Pm,EllipseCurve:Kc,LineCurve:Bu,LineCurve3:Lm,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Im,SplineCurve:Vu});class Dm extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const d=c[l];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class rd extends Dm{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Bu(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Hu(this.currentPoint.clone(),new ve(e,t),new ve(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new ku(this.currentPoint.clone(),new ve(e,t),new ve(i,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Vu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new Kc(e,t,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gu extends rd{constructor(e){super(e),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new rd().fromJSON(s))}return this}}function Um(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Wu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=km(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let d=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const p=n[f],g=n[f+1];p<o&&(o=p),g<c&&(c=g),p>d&&(d=p),g>u&&(u=g)}l=Math.max(d-o,u-c),l=l!==0?32767/l:0}return hr(r,a,t,o,c,l,0),a}function Wu(n,e,t,i,s){let r;if(s===Zm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ad(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ad(a/i|0,n[a],n[a+1],r);return r&&As(r,r.next)&&(pr(r),r=r.next),r}function $i(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(As(t,t.next)||Ct(t.prev,t,t.next)===0)){if(pr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function hr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Wm(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Fm(n,i,s,r):Nm(n)){e.push(c.i,n.i,l.i),pr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Om($i(n),e),hr(n,e,t,i,s,r,2)):a===2&&zm(n,e,t,i,s,r):hr($i(n),e,t,i,s,r,1);break}}}function Nm(n){const e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,d=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=u&&g.y<=p&&Zs(s,o,r,c,a,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fm(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Ct(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,d=s.y,u=r.y,f=a.y,p=Math.min(o,c,l),g=Math.min(d,u,f),_=Math.max(o,c,l),m=Math.max(d,u,f),h=_c(p,g,e,t,i),x=_c(_,m,e,t,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=h&&v&&v.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,d,c,u,l,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Zs(o,d,c,u,l,f,v.x,v.y)&&Ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=h;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,d,c,u,l,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Zs(o,d,c,u,l,f,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Om(n,e){let t=n;do{const i=t.prev,s=t.next.next;!As(i,s)&&Xu(i,t,t.next,s)&&fr(i,s)&&fr(s,i)&&(e.push(i.i,t.i,s.i),pr(t),pr(t.next),t=n=s),t=t.next}while(t!==n);return $i(t)}function zm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qm(a,o)){let c=qu(a,o);a=$i(a,a.next),c=$i(c,c.next),hr(a,e,t,i,s,r,0),hr(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function km(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Wu(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Xm(l))}s.sort(Bm);for(let r=0;r<s.length;r++)t=Hm(s[r],t);return t}function Bm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Hm(n,e){const t=Vm(n,e);if(!t)return e;const i=qu(t,n);return $i(i,i.next),$i(t,t.next)}function Vm(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(As(n,t))return t;do{if(As(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let d=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&$u(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);fr(t,n)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Gm(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Gm(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function Wm(n,e,t,i){let s=n;do s.z===0&&(s.z=_c(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$m(s)}function $m(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function _c(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Xm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $u(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Zs(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&$u(n,e,t,i,s,r,a,o)}function qm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!jm(n,e)&&(fr(n,e)&&fr(e,n)&&Ym(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||As(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function As(n,e){return n.x===e.x&&n.y===e.y}function Xu(n,e,t,i){const s=Jr(Ct(n,e,t)),r=Jr(Ct(n,e,i)),a=Jr(Ct(t,i,n)),o=Jr(Ct(t,i,e));return!!(s!==r&&a!==o||s===0&&Zr(n,t,e)||r===0&&Zr(n,i,e)||a===0&&Zr(t,n,i)||o===0&&Zr(t,e,i))}function Zr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jr(n){return n>0?1:n<0?-1:0}function jm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fr(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function Ym(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function qu(n,e){const t=xc(n.i,n.x,n.y),i=xc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ad(n,e,t,i){const s=xc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Jm{static triangulate(e,t,i=2){return Um(e,t,i)}}class ps{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return ps.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];od(e),cd(i,e);let a=e.length;t.forEach(od);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,cd(i,t[c]);const o=Jm.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function od(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class el extends Wt{constructor(e=new Gu([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Km;let y,v=!1,S,E,C,A;h&&(y=h.getSpacedPoints(d),v=!0,f=!1,S=h.computeFrenetFrames(d,!1),E=new P,C=new P,A=new P),f||(m=0,p=0,g=0,_=0);const M=o.extractPoints(l);let b=M.shape;const R=M.holes;if(!ps.isClockWise(b)){b=b.reverse();for(let te=0,J=R.length;te<J;te++){const se=R[te];ps.isClockWise(se)&&(R[te]=se.reverse())}}function N(te){const se=10000000000000001e-36;let Y=te[0];for(let de=1;de<=te.length;de++){const oe=de%te.length,ge=te[oe],$e=ge.x-Y.x,He=ge.y-Y.y,L=$e*$e+He*He,w=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(Y.x),Math.abs(Y.y)),G=se*w*w;if(L<=G){te.splice(oe,1),de--;continue}Y=ge}}N(b),R.forEach(N);const z=R.length,V=b;for(let te=0;te<z;te++){const J=R[te];b=b.concat(J)}function B(te,J,se){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(J,se)}const j=b.length;function W(te,J,se){let Y,de,oe;const ge=te.x-J.x,$e=te.y-J.y,He=se.x-te.x,L=se.y-te.y,w=ge*ge+$e*$e,G=ge*L-$e*He;if(Math.abs(G)>Number.EPSILON){const q=Math.sqrt(w),ae=Math.sqrt(He*He+L*L),Z=J.x-$e/q,Ie=J.y+ge/q,ee=se.x-L/ae,me=se.y+He/ae,Ce=((ee-Z)*L-(me-Ie)*He)/(ge*L-$e*He);Y=Z+ge*Ce-te.x,de=Ie+$e*Ce-te.y;const le=Y*Y+de*de;if(le<=2)return new ve(Y,de);oe=Math.sqrt(le/2)}else{let q=!1;ge>Number.EPSILON?He>Number.EPSILON&&(q=!0):ge<-Number.EPSILON?He<-Number.EPSILON&&(q=!0):Math.sign($e)===Math.sign(L)&&(q=!0),q?(Y=-$e,de=ge,oe=Math.sqrt(w)):(Y=ge,de=$e,oe=Math.sqrt(w/2))}return new ve(Y/oe,de/oe)}const re=[];for(let te=0,J=V.length,se=J-1,Y=te+1;te<J;te++,se++,Y++)se===J&&(se=0),Y===J&&(Y=0),re[te]=W(V[te],V[se],V[Y]);const ce=[];let K,H=re.concat();for(let te=0,J=z;te<J;te++){const se=R[te];K=[];for(let Y=0,de=se.length,oe=de-1,ge=Y+1;Y<de;Y++,oe++,ge++)oe===de&&(oe=0),ge===de&&(ge=0),K[Y]=W(se[Y],se[oe],se[ge]);ce.push(K),H=H.concat(K)}let pe;if(m===0)pe=ps.triangulateShape(V,R);else{const te=[],J=[];for(let se=0;se<m;se++){const Y=se/m,de=p*Math.cos(Y*Math.PI/2),oe=g*Math.sin(Y*Math.PI/2)+_;for(let ge=0,$e=V.length;ge<$e;ge++){const He=B(V[ge],re[ge],oe);_e(He.x,He.y,-de),Y===0&&te.push(He)}for(let ge=0,$e=z;ge<$e;ge++){const He=R[ge];K=ce[ge];const L=[];for(let w=0,G=He.length;w<G;w++){const q=B(He[w],K[w],oe);_e(q.x,q.y,-de),Y===0&&L.push(q)}Y===0&&J.push(L)}}pe=ps.triangulateShape(te,J)}const Ae=pe.length,F=g+_;for(let te=0;te<j;te++){const J=f?B(b[te],H[te],F):b[te];v?(C.copy(S.normals[0]).multiplyScalar(J.x),E.copy(S.binormals[0]).multiplyScalar(J.y),A.copy(y[0]).add(C).add(E),_e(A.x,A.y,A.z)):_e(J.x,J.y,0)}for(let te=1;te<=d;te++)for(let J=0;J<j;J++){const se=f?B(b[J],H[J],F):b[J];v?(C.copy(S.normals[te]).multiplyScalar(se.x),E.copy(S.binormals[te]).multiplyScalar(se.y),A.copy(y[te]).add(C).add(E),_e(A.x,A.y,A.z)):_e(se.x,se.y,u/d*te)}for(let te=m-1;te>=0;te--){const J=te/m,se=p*Math.cos(J*Math.PI/2),Y=g*Math.sin(J*Math.PI/2)+_;for(let de=0,oe=V.length;de<oe;de++){const ge=B(V[de],re[de],Y);_e(ge.x,ge.y,u+se)}for(let de=0,oe=R.length;de<oe;de++){const ge=R[de];K=ce[de];for(let $e=0,He=ge.length;$e<He;$e++){const L=B(ge[$e],K[$e],Y);v?_e(L.x,L.y+y[d-1].y,y[d-1].x+se):_e(L.x,L.y,u+se)}}}ne(),Q();function ne(){const te=s.length/3;if(f){let J=0,se=j*J;for(let Y=0;Y<Ae;Y++){const de=pe[Y];Re(de[2]+se,de[1]+se,de[0]+se)}J=d+m*2,se=j*J;for(let Y=0;Y<Ae;Y++){const de=pe[Y];Re(de[0]+se,de[1]+se,de[2]+se)}}else{for(let J=0;J<Ae;J++){const se=pe[J];Re(se[2],se[1],se[0])}for(let J=0;J<Ae;J++){const se=pe[J];Re(se[0]+j*d,se[1]+j*d,se[2]+j*d)}}i.addGroup(te,s.length/3-te,0)}function Q(){const te=s.length/3;let J=0;ye(V,J),J+=V.length;for(let se=0,Y=R.length;se<Y;se++){const de=R[se];ye(de,J),J+=de.length}i.addGroup(te,s.length/3-te,1)}function ye(te,J){let se=te.length;for(;--se>=0;){const Y=se;let de=se-1;de<0&&(de=te.length-1);for(let oe=0,ge=d+m*2;oe<ge;oe++){const $e=j*oe,He=j*(oe+1),L=J+Y+$e,w=J+de+$e,G=J+de+He,q=J+Y+He;Ke(L,w,G,q)}}}function _e(te,J,se){c.push(te),c.push(J),c.push(se)}function Re(te,J,se){Te(te),Te(J),Te(se);const Y=s.length/3,de=x.generateTopUV(i,s,Y-3,Y-2,Y-1);I(de[0]),I(de[1]),I(de[2])}function Ke(te,J,se,Y){Te(te),Te(J),Te(Y),Te(J),Te(se),Te(Y);const de=s.length/3,oe=x.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);I(oe[0]),I(oe[1]),I(oe[3]),I(oe[1]),I(oe[2]),I(oe[3])}function Te(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function I(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Qm(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new el(i,e.options)}}const Km={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],d=e[s*3+1];return[new ve(r,a),new ve(o,c),new ve(l,d)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],d=e[i*3+1],u=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new ve(a,1-c),new ve(l,1-u),new ve(f,1-g),new ve(_,1-h)]:[new ve(o,1-c),new ve(d,1-u),new ve(p,1-g),new ve(m,1-h)]}};function Qm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Xi extends br{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xi(e.radius,e.detail)}}class tl extends br{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tl(e.radius,e.detail)}}class Bi extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,u=e/o,f=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<d;h++){const x=h*f-a;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<o;x++){const y=x+l*h,v=x+l*(h+1),S=x+1+l*(h+1),E=x+1+l*h;p.push(y,v,E),p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Da extends Wt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],d=[];let u=e;const f=(t-e)/s,p=new P,g=new ve;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const h=r+m/i*a;p.x=u*Math.cos(h),p.y=u*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let h=0;h<i;h++){const x=h+m,y=x,v=x+i+1,S=x+i+2,E=x+1;o.push(y,v,E),o.push(v,S,E)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jn extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],u=new P,f=new P,p=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const x=[],y=h/i;let v=0;h===0&&a===0?v=.5/t:h===i&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const E=S/t;u.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+v,1-y),x.push(l++)}d.push(x)}for(let h=0;h<i;h++)for(let x=0;x<t;x++){const y=d[h][x+1],v=d[h][x],S=d[h+1][x],E=d[h+1][x+1];(h!==0||a>0)&&p.push(y,v,E),(h!==i-1||c<Math.PI)&&p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nl extends br{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nl(e.radius,e.detail)}}class pi extends Wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],d=new P,u=new P,f=new P;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,h=(s+1)*(p-1)+g,x=(s+1)*p+g;a.push(_,m,x),a.push(m,h,x)}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class st extends Us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class e0 extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t0 extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class il extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ju extends il{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _o=new vt,ld=new P,dd=new P;class Yu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yc,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),_o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ud=new vt,$s=new P,xo=new P;class n0 extends Yu{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),i.position.copy($s),xo.copy(i.position),xo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(xo),i.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud,i.coordinateSystem,i.reversedDepth)}}class yo extends il{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new n0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zu extends Nu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class i0 extends Yu{constructor(){super(new Zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ju extends il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new i0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class s0 extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class r0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const hd=new vt;class a0{constructor(e,t,i=0,s=1/0){this.ray=new qc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new jc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(e,t=!0,i=[]){return yc(e,this,i,t),i.sort(fd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)yc(e[s],this,i,t);return i.sort(fd),i}}function fd(n,e){return n.distance-e.distance}function yc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)yc(r[a],e,t,!0)}}class o0 extends Ou{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Wt;r.setIndex(new Rn(i,1)),r.setAttribute("position",new nt(s,3)),super(r,new Zc({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class c0 extends Ou{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Wt;s.setAttribute("position",new nt(t,3)),s.setAttribute("color",new nt(i,3));const r=new Zc({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new Qe,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function pd(n,e,t,i){const s=l0(i);switch(t){case bu:return n*e;case wu:return n*e/s.components*s.byteLength;case Vc:return n*e/s.components*s.byteLength;case Eu:return n*e*2/s.components*s.byteLength;case Gc:return n*e*2/s.components*s.byteLength;case Su:return n*e*3/s.components*s.byteLength;case An:return n*e*4/s.components*s.byteLength;case Wc:return n*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:case jo:return Math.max(n,16)*Math.max(e,8)/4;case $o:case qo:return Math.max(n,8)*Math.max(e,8)/2;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case aa:case hc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Au:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(n){switch(n){case On:case xu:return{byteLength:1,components:1};case or:case yu:case Mr:return{byteLength:2,components:1};case Bc:case Hc:return{byteLength:2,components:4};case Gi:case kc:case Kn:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);function Ku(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function d0(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,d);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,lg=`struct PhysicalMaterial {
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
}`,dg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,_v=`#define DISTANCE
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
}`,xv=`#define DISTANCE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Lv=`#define NORMAL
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
}`,Iv=`#define PHONG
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
}`,Dv=`#define PHONG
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
}`,Uv=`#define STANDARD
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define TOON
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
}`,Ov=`#define TOON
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
}`,zv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Vv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:u0,alphahash_pars_fragment:h0,alphamap_fragment:f0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:v0,aomap_pars_fragment:_0,batching_pars_vertex:x0,batching_vertex:y0,begin_vertex:M0,beginnormal_vertex:b0,bsdfs:S0,iridescence_fragment:w0,bumpmap_pars_fragment:E0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:C0,color_fragment:P0,color_pars_fragment:L0,color_pars_vertex:I0,color_vertex:D0,common:U0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:z0,emissivemap_fragment:k0,emissivemap_pars_fragment:B0,colorspace_fragment:H0,colorspace_pars_fragment:V0,envmap_fragment:G0,envmap_common_pars_fragment:W0,envmap_pars_fragment:$0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:ig,envmap_vertex:q0,fog_vertex:j0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:Q0,lights_lambert_fragment:eg,lights_lambert_pars_fragment:tg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:og,lights_physical_fragment:cg,lights_physical_pars_fragment:lg,lights_fragment_begin:dg,lights_fragment_maps:ug,lights_fragment_end:hg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:xg,map_particle_pars_fragment:yg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Sg,morphcolor_vertex:wg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Tg,normal_fragment_begin:Rg,normal_fragment_maps:Cg,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Ig,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Og,opaque_fragment:zg,packing:kg,premultiplied_alpha_fragment:Bg,project_vertex:Hg,dithering_fragment:Vg,dithering_pars_fragment:Gg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:jg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:Jg,skinning_vertex:Kg,skinnormal_vertex:Qg,specularmap_fragment:ev,specularmap_pars_fragment:tv,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:sv,transmission_pars_fragment:rv,uv_pars_fragment:av,uv_pars_vertex:ov,uv_vertex:cv,worldpos_vertex:lv,background_vert:dv,background_frag:uv,backgroundCube_vert:hv,backgroundCube_frag:fv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:vv,distanceRGBA_vert:_v,distanceRGBA_frag:xv,equirect_vert:yv,equirect_frag:Mv,linedashed_vert:bv,linedashed_frag:Sv,meshbasic_vert:wv,meshbasic_frag:Ev,meshlambert_vert:Av,meshlambert_frag:Tv,meshmatcap_vert:Rv,meshmatcap_frag:Cv,meshnormal_vert:Pv,meshnormal_frag:Lv,meshphong_vert:Iv,meshphong_frag:Dv,meshphysical_vert:Uv,meshphysical_frag:Nv,meshtoon_vert:Fv,meshtoon_frag:Ov,points_vert:zv,points_frag:kv,shadow_vert:Bv,shadow_frag:Hv,sprite_vert:Vv,sprite_frag:Gv},Me={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Dn={basic:{uniforms:Jt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Jt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Jt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Jt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Jt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Jt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Jt([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Jt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Jt([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Jt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Jt([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Jt([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Jt([Me.lights,Me.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Dn.physical={uniforms:Jt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Kr={r:0,b:0,g:0},Ei=new Et,Wv=new vt;function $v(n,e,t,i,s,r,a){const o=new Qe(0);let c=r===!0?0:1,l,d,u=null,f=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const S=g(y);S===null?h(o,c):S&&S.isColor&&(h(S,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){const S=g(v);S&&(S.isCubeTexture||S.mapping===La)?(d===void 0&&(d=new tt(new ct(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Es(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ei.copy(v.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Ei)),d.material.toneMapped=lt.getTransfer(S.colorSpace)!==pt,(u!==S||f!==S.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=S,f=S.version,p=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new tt(new Bi(2,2),new gi({name:"BackgroundMaterial",uniforms:Es(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,v){y.getRGB(Kr,Uu(n)),i.buffers.color.setClear(Kr.r,Kr.g,Kr.b,v,a)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(o,c)},render:_,addToRenderList:m,dispose:x}}function Xv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(b,R,D,N,z){let V=!1;const B=u(N,D,R);r!==B&&(r=B,l(r.object)),V=p(b,N,D,z),V&&g(b,N,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(b,R,D,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function d(b){return n.deleteVertexArray(b)}function u(b,R,D){const N=D.wireframe===!0;let z=i[b.id];z===void 0&&(z={},i[b.id]=z);let V=z[R.id];V===void 0&&(V={},z[R.id]=V);let B=V[N];return B===void 0&&(B=f(c()),V[N]=B),B}function f(b){const R=[],D=[],N=[];for(let z=0;z<t;z++)R[z]=0,D[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function p(b,R,D,N){const z=r.attributes,V=R.attributes;let B=0;const j=D.getAttributes();for(const W in j)if(j[W].location>=0){const ce=z[W];let K=V[W];if(K===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),ce===void 0||ce.attribute!==K||K&&ce.data!==K.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(b,R,D,N){const z={},V=R.attributes;let B=0;const j=D.getAttributes();for(const W in j)if(j[W].location>=0){let ce=V[W];ce===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));const K={};K.attribute=ce,ce&&ce.data&&(K.data=ce.data),z[W]=K,B++}r.attributes=z,r.attributesNum=B,r.index=N}function _(){const b=r.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function m(b){h(b,0)}function h(b,R){const D=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;D[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),z[b]!==R&&(n.vertexAttribDivisor(b,R),z[b]=R)}function x(){const b=r.newAttributes,R=r.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==b[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function y(b,R,D,N,z,V,B){B===!0?n.vertexAttribIPointer(b,R,D,z,V):n.vertexAttribPointer(b,R,D,N,z,V)}function v(b,R,D,N){_();const z=N.attributes,V=D.getAttributes(),B=R.defaultAttributeValues;for(const j in V){const W=V[j];if(W.location>=0){let re=z[j];if(re===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){const ce=re.normalized,K=re.itemSize,H=e.get(re);if(H===void 0)continue;const pe=H.buffer,Ae=H.type,F=H.bytesPerElement,ne=Ae===n.INT||Ae===n.UNSIGNED_INT||re.gpuType===kc;if(re.isInterleavedBufferAttribute){const Q=re.data,ye=Q.stride,_e=re.offset;if(Q.isInstancedInterleavedBuffer){for(let Re=0;Re<W.locationSize;Re++)h(W.location+Re,Q.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Re=0;Re<W.locationSize;Re++)m(W.location+Re);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Re=0;Re<W.locationSize;Re++)y(W.location+Re,K/W.locationSize,Ae,ce,ye*F,(_e+K/W.locationSize*Re)*F,ne)}else{if(re.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)h(W.location+Q,re.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Q=0;Q<W.locationSize;Q++)y(W.location+Q,K/W.locationSize,Ae,ce,K*F,K/W.locationSize*Q*F,ne)}}else if(B!==void 0){const ce=B[j];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(W.location,ce);break;case 3:n.vertexAttrib3fv(W.location,ce);break;case 4:n.vertexAttrib4fv(W.location,ce);break;default:n.vertexAttrib1fv(W.location,ce)}}}}x()}function S(){A();for(const b in i){const R=i[b];for(const D in R){const N=R[D];for(const z in N)d(N[z].object),delete N[z];delete R[D]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const D in R){const N=R[D];for(const z in N)d(N[z].object),delete N[z];delete R[D]}delete i[b.id]}function C(b){for(const R in i){const D=i[R];if(D[b.id]===void 0)continue;const N=D[b.id];for(const z in N)d(N[z].object),delete N[z];delete D[b.id]}}function A(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function qv(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,i,1)}function c(l,d,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,d,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function jv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==An&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==On&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Kn&&!A)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function Yv(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Li,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{const x=r?0:i,y=x*4;let v=h.clippingState||null;c.value=v,v=d(g,f,y,p);for(let S=0;S!==y;++S)v[S]=t[S];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const h=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,v=p;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Zv(n){let e=new WeakMap;function t(a,o){return o===Ho?a.mapping=bs:o===Vo&&(a.mapping=Ss),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ho||o===Vo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new pm(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ms=4,md=[.125,.215,.35,.446,.526,.582],Ui=20,Mo=new Zu,gd=new Qe;let bo=null,So=0,wo=0,Eo=!1;const Ii=(1+Math.sqrt(5))/2,ls=1/Ii,vd=[new P(-Ii,ls,0),new P(Ii,ls,0),new P(-ls,0,Ii),new P(ls,0,Ii),new P(0,Ii,-ls),new P(0,Ii,ls),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Jv=new P;class _d{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Jv}=r;bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bo,So,wo),this._renderer.xr.enabled=Eo,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Mr,format:An,colorSpace:ws,depthBuffer:!1},s=xd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(r)),this._blurMaterial=Qv(r,e,t)}return s}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Mo)}_sceneToCubeUV(e,t,i,s,r){const c=new un(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(gd),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Lt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new tt(new ct,_);let h=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,h=!0):(_.color.copy(gd),h=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));const S=this._cubeSize;Qr(s,v*S,y>2?S:0,S,S),u.setRenderTarget(s),h&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===bs||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Qr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Mo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vd[(s-r-1)%vd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new tt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ui-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const h=[];let x=0;for(let C=0;C<Ui;++C){const A=C/_,M=Math.exp(-A*A/2);h.push(M),C===0?x+=M:C<m&&(x+=2*M)}for(let C=0;C<h.length;C++)h[C]=h[C]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const v=this._sizeLods[s],S=3*v*(s>y-ms?s-y+ms:0),E=4*(this._cubeSize-v);Qr(t,S,E,3*v,2*v),c.setRenderTarget(t),c.render(u,Mo)}}function Kv(n){const e=[],t=[],i=[];let s=n;const r=n-ms+1+md.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>n-ms?c=md[a-n+ms-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,u=1+l,f=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,_=3,m=2,h=1,x=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(h*g*p);for(let E=0;E<p;E++){const C=E%3*2/3-1,A=E>2?0:-1,M=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];x.set(M,_*g*E),y.set(f,m*g*E);const b=[E,E,E,E,E,E];v.set(b,h*g*E)}const S=new Wt;S.setAttribute("position",new Rn(x,_)),S.setAttribute("uv",new Rn(y,m)),S.setAttribute("faceIndex",new Rn(v,h)),e.push(S),s>ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xd(n,e,t){const i=new Wi(n,e,t);return i.texture.mapping=La,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Qv(n,e,t){const i=new Float32Array(Ui),s=new P(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function yd(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Md(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function e_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ho||c===Vo,d=c===bs||c===Ss;if(l||d){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new _d(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new _d(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function t_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n_(n,e,t,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let y=0,v=x.length;y<v;y+=3){const S=x[y+0],E=x[y+1],C=x[y+2];f.push(S,E,E,C,C,S)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const S=y+0,E=y+1,C=y+2;f.push(S,E,E,C,C,S)}}else return;const m=new(Cu(f)?Du:Iu)(f,1);m.version=_;const h=r.get(u);h&&e.remove(h),r.set(u,m)}function d(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function i_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),t.update(p,i,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function u(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/a,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let h=0;for(let x=0;x<g;x++)h+=p[x]*_[x];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function s_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function r_(n,e,t){const i=new WeakMap,s=new gt;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let S=o.attributes.position.count*v,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const C=new Float32Array(S*E*4*u),A=new Pu(C,S,E,u);A.type=Kn,A.needsUpdate=!0;const M=v*4;for(let R=0;R<u;R++){const D=h[R],N=x[R],z=y[R],V=S*E*4*R;for(let B=0;B<D.count;B++){const j=B*M;g===!0&&(s.fromBufferAttribute(D,B),C[V+j+0]=s.x,C[V+j+1]=s.y,C[V+j+2]=s.z,C[V+j+3]=0),_===!0&&(s.fromBufferAttribute(N,B),C[V+j+4]=s.x,C[V+j+5]=s.y,C[V+j+6]=s.z,C[V+j+7]=0),m===!0&&(s.fromBufferAttribute(z,B),C[V+j+8]=s.x,C[V+j+9]=s.y,C[V+j+10]=s.z,C[V+j+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ve(S,E)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function a_(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Qu=new nn,bd=new zu(1,1),eh=new Pu,th=new Jp,nh=new Fu,Sd=[],wd=[],Ed=new Float32Array(16),Ad=new Float32Array(9),Td=new Float32Array(4);function Ns(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ua(n,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function o_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function c_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function l_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function d_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function u_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Td.set(i),n.uniformMatrix2fv(this.addr,!1,Td),kt(t,i)}}function h_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Ad.set(i),n.uniformMatrix3fv(this.addr,!1,Ad),kt(t,i)}}function f_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;Ed.set(i),n.uniformMatrix4fv(this.addr,!1,Ed),kt(t,i)}}function p_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function m_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function g_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function v_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function __(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function y_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function M_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function b_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bd.compareFunction=Ru,r=bd):r=Qu,t.setTexture2D(e||r,s)}function S_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||th,s)}function w_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nh,s)}function E_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||eh,s)}function A_(n){switch(n){case 5126:return o_;case 35664:return c_;case 35665:return l_;case 35666:return d_;case 35674:return u_;case 35675:return h_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return v_;case 5125:return __;case 36294:return x_;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}function T_(n,e){n.uniform1fv(this.addr,e)}function R_(n,e){const t=Ns(e,this.size,2);n.uniform2fv(this.addr,t)}function C_(n,e){const t=Ns(e,this.size,3);n.uniform3fv(this.addr,t)}function P_(n,e){const t=Ns(e,this.size,4);n.uniform4fv(this.addr,t)}function L_(n,e){const t=Ns(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function I_(n,e){const t=Ns(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function D_(n,e){const t=Ns(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function U_(n,e){n.uniform1iv(this.addr,e)}function N_(n,e){n.uniform2iv(this.addr,e)}function F_(n,e){n.uniform3iv(this.addr,e)}function O_(n,e){n.uniform4iv(this.addr,e)}function z_(n,e){n.uniform1uiv(this.addr,e)}function k_(n,e){n.uniform2uiv(this.addr,e)}function B_(n,e){n.uniform3uiv(this.addr,e)}function H_(n,e){n.uniform4uiv(this.addr,e)}function V_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Qu,r[a])}function G_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||th,r[a])}function W_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nh,r[a])}function $_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||eh,r[a])}function X_(n){switch(n){case 5126:return T_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return L_;case 35675:return I_;case 35676:return D_;case 5124:case 35670:return U_;case 35667:case 35671:return N_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return z_;case 36294:return k_;case 36295:return B_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return $_}}class q_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A_(t.type)}}class j_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X_(t.type)}}class Y_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ao=/(\w+)(\])?(\[|\.)?/g;function Rd(n,e){n.seq.push(e),n.map[e.id]=e}function Z_(n,e,t){const i=n.name,s=i.length;for(Ao.lastIndex=0;;){const r=Ao.exec(i),a=Ao.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rd(t,l===void 0?new q_(o,n,e):new j_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Y_(o),Rd(t,u)),t=u}}}class oa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Z_(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Cd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const J_=37297;let K_=0;function Q_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Pd=new je;function ex(n){lt._getMatrix(Pd,lt.workingColorSpace,n);const e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case ma:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ld(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Q_(n.getShaderSource(e),o)}else return r}function tx(n,e){const t=ex(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nx(n,e){let t;switch(e){case dp:t="Linear";break;case up:t="Reinhard";break;case hp:t="Cineon";break;case fp:t="ACESFilmic";break;case mp:t="AgX";break;case gp:t="Neutral";break;case pp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ea=new P;function ix(){lt.getLuminanceCoefficients(ea);const n=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function rx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ax(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Js(n){return n!==""}function Id(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(n){return n.replace(ox,lx)}const cx=new Map;function lx(n,e){let t=Ze[e];if(t===void 0){const i=cx.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mc(t)}const dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(n){return n.replace(dx,ux)}function ux(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function hx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bs:case Ss:e="ENVMAP_TYPE_CUBE";break;case La:e="ENVMAP_TYPE_CUBE_UV";break}return e}function px(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function mx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vu:e="ENVMAP_BLENDING_MULTIPLY";break;case cp:e="ENVMAP_BLENDING_MIX";break;case lp:e="ENVMAP_BLENDING_ADD";break}return e}function gx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=hx(t),l=fx(t),d=px(t),u=mx(t),f=gx(t),p=sx(t),g=rx(r),_=s.createProgram();let m,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),h.length>0&&(h+=`
`)):(m=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),h=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==fi?nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,tx("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=Mc(a),a=Id(a,t),a=Dd(a,t),o=Mc(o),o=Id(o,t),o=Dd(o,t),a=Ud(a),o=Ud(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=x+m+a,v=x+h+o,S=Cd(s,s.VERTEX_SHADER,y),E=Cd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,S),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(E)||"",V=D.trim(),B=N.trim(),j=z.trim();let W=!0,re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,S,E);else{const ce=Ld(s,S,"vertex"),K=Ld(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ce+`
`+K)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||j==="")&&(re=!1);re&&(R.diagnostics={runnable:W,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:j,prefix:h}})}s.deleteShader(S),s.deleteShader(E),A=new oa(s,_),M=ax(s,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,J_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let _x=0;class xx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new yx(e),t.set(e,i)),i}}class yx{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}}function Mx(n,e,t,i,s,r,a){const o=new jc,c=new xx,l=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,R,D,N){const z=D.fog,V=N.geometry,B=M.isMeshStandardMaterial?D.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),W=j&&j.mapping===La?j.image.height:null,re=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,K=ce!==void 0?ce.length:0;let H=0;V.morphAttributes.position!==void 0&&(H=1),V.morphAttributes.normal!==void 0&&(H=2),V.morphAttributes.color!==void 0&&(H=3);let pe,Ae,F,ne;if(re){const ut=Dn[re];pe=ut.vertexShader,Ae=ut.fragmentShader}else pe=M.vertexShader,Ae=M.fragmentShader,c.update(M),F=c.getVertexShaderID(M),ne=c.getFragmentShaderID(M);const Q=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),_e=N.isInstancedMesh===!0,Re=N.isBatchedMesh===!0,Ke=!!M.map,Te=!!M.matcap,I=!!j,te=!!M.aoMap,J=!!M.lightMap,se=!!M.bumpMap,Y=!!M.normalMap,de=!!M.displacementMap,oe=!!M.emissiveMap,ge=!!M.metalnessMap,$e=!!M.roughnessMap,He=M.anisotropy>0,L=M.clearcoat>0,w=M.dispersion>0,G=M.iridescence>0,q=M.sheen>0,ae=M.transmission>0,Z=He&&!!M.anisotropyMap,Ie=L&&!!M.clearcoatMap,ee=L&&!!M.clearcoatNormalMap,me=L&&!!M.clearcoatRoughnessMap,Ce=G&&!!M.iridescenceMap,le=G&&!!M.iridescenceThicknessMap,be=q&&!!M.sheenColorMap,Be=q&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Se=!!M.specularColorMap,qe=!!M.specularIntensityMap,U=ae&&!!M.transmissionMap,fe=ae&&!!M.thicknessMap,xe=!!M.gradientMap,Le=!!M.alphaMap,ue=M.alphaTest>0,ie=!!M.alphaHash,Ne=!!M.extensions;let Xe=fi;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xe=n.toneMapping);const yt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:pe,fragmentShader:Ae,defines:M.defines,customVertexShaderID:F,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Re,batchingColor:Re&&N._colorsTexture!==null,instancing:_e,instancingColor:_e&&N.instanceColor!==null,instancingMorph:_e&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ws,alphaToCoverage:!!M.alphaToCoverage,map:Ke,matcap:Te,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:W,aoMap:te,lightMap:J,bumpMap:se,normalMap:Y,displacementMap:f&&de,emissiveMap:oe,normalMapObjectSpace:Y&&M.normalMapType===yp,normalMapTangentSpace:Y&&M.normalMapType===Tu,metalnessMap:ge,roughnessMap:$e,anisotropy:He,anisotropyMap:Z,clearcoat:L,clearcoatMap:Ie,clearcoatNormalMap:ee,clearcoatRoughnessMap:me,dispersion:w,iridescence:G,iridescenceMap:Ce,iridescenceThicknessMap:le,sheen:q,sheenColorMap:be,sheenRoughnessMap:Be,specularMap:Fe,specularColorMap:Se,specularIntensityMap:qe,transmission:ae,transmissionMap:U,thicknessMap:fe,gradientMap:xe,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:Le,alphaTest:ue,alphaHash:ie,combine:M.combine,mapUv:Ke&&_(M.map.channel),aoMapUv:te&&_(M.aoMap.channel),lightMapUv:J&&_(M.lightMap.channel),bumpMapUv:se&&_(M.bumpMap.channel),normalMapUv:Y&&_(M.normalMap.channel),displacementMapUv:de&&_(M.displacementMap.channel),emissiveMapUv:oe&&_(M.emissiveMap.channel),metalnessMapUv:ge&&_(M.metalnessMap.channel),roughnessMapUv:$e&&_(M.roughnessMap.channel),anisotropyMapUv:Z&&_(M.anisotropyMap.channel),clearcoatMapUv:Ie&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(M.sheenRoughnessMap.channel),specularMapUv:Fe&&_(M.specularMap.channel),specularColorMapUv:Se&&_(M.specularColorMap.channel),specularIntensityMapUv:qe&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:Le&&_(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Y||He),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Ke||Le),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:H,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ke&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:oe&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function h(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const b=g[M.type];let R;if(b){const D=Dn[b];R=dm.clone(D.uniforms)}else R=M.uniforms;return R}function S(M,b){let R;for(let D=0,N=d.length;D<N;D++){const z=d[D];if(z.cacheKey===b){R=z,++R.usedTimes;break}}return R===void 0&&(R=new vx(n,b,M,r),d.push(R)),R}function E(M){if(--M.usedTimes===0){const b=d.indexOf(M);d[b]=d[d.length-1],d.pop(),M.destroy()}}function C(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:C,programs:d,dispose:A}}function bx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Od(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,p,g,_,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=_,h.group=m),e++,h}function o(u,f,p,g,_,m){const h=a(u,f,p,g,_,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function c(u,f,p,g,_,m){const h=a(u,f,p,g,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function l(u,f){t.length>1&&t.sort(u||Sx),i.length>1&&i.sort(f||Fd),s.length>1&&s.sort(f||Fd)}function d(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function wx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Od,n.set(i,[a])):s>=r.length?(a=new Od,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ex(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Qe};break;case"SpotLight":t={position:new P,direction:new P,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Ax(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Tx=0;function Rx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cx(n){const e=new Ex,t=Ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const s=new P,r=new vt,a=new vt;function o(l){let d=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,x=0,y=0,v=0,S=0,E=0,C=0;l.sort(Rx);for(let M=0,b=l.length;M<b;M++){const R=l[M],D=R.color,N=R.intensity,z=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=D.r*N,u+=D.g*N,f+=D.b*N;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],N);C++}else if(R.isDirectionalLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,W=t.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=R.shadow.matrix,x++}i.directional[p]=B,p++}else if(R.isSpotLight){const B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(D).multiplyScalar(N),B.distance=z,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[_]=B;const j=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[_]=j.matrix,R.castShadow){const W=t.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=V,v++}_++}else if(R.isRectAreaLight){const B=e.get(R);B.color.copy(D).multiplyScalar(N),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=B,m++}else if(R.isPointLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const j=R.shadow,W=t.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=B,g++}else if(R.isHemisphereLight){const B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(N),B.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[h]=B,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==h||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=h,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=C,i.version=Tx++)}function c(l,d){let u=0,f=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let h=0,x=l.length;h<x;h++){const y=l[h];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function zd(n){const e=new Cx(n),t=[],i=[];function s(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Px(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new zd(n),e.set(s,[o])):r>=a.length?(o=new zd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Dx(n,e,t){let i=new Yc;const s=new ve,r=new ve,a=new gt,o=new e0({depthPacking:xp}),c=new t0,l={},d=t.maxTextureSize,u={[mi]:tn,[tn]:mi,[wn]:wn},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Lx,fragmentShader:Ix}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Wt;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let h=this.type;this.render=function(E,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(hi),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=h!==Yn&&this.type===Yn,z=h===Yn&&this.type!==Yn;for(let V=0,B=E.length;V<B;V++){const j=E[V],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const re=W.getFrameExtents();if(s.multiply(re),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/re.x),s.x=r.x*re.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/re.y),s.y=r.y*re.y,W.mapSize.y=r.y)),W.map===null||N===!0||z===!0){const K=this.type!==Yn?{minFilter:Tn,magFilter:Tn}:{};W.map!==null&&W.map.dispose(),W.map=new Wi(s.x,s.y,K),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ce=W.getViewportCount();for(let K=0;K<ce;K++){const H=W.getViewport(K);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),D.viewport(a),W.updateMatrices(j,K),i=W.getFrustum(),v(C,A,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Yn&&x(W,A),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,R)};function x(E,C){const A=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Wi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,A,p,_,null)}function y(E,C,A,M){let b=null;const R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const D=b.uuid,N=C.uuid;let z=l[D];z===void 0&&(z={},l[D]=z);let V=z[N];V===void 0&&(V=b.clone(),z[N]=V,C.addEventListener("dispose",S)),b=V}if(b.visible=C.visible,b.wireframe=C.wireframe,M===Yn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=n.properties.get(b);D.light=A}return b}function v(E,C,A,M,b){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Yn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const N=e.update(E),z=E.material;if(Array.isArray(z)){const V=N.groups;for(let B=0,j=V.length;B<j;B++){const W=V[B],re=z[W.materialIndex];if(re&&re.visible){const ce=y(E,re,M,b);E.onBeforeShadow(n,E,C,A,N,ce,W),n.renderBufferDirect(A,null,N,ce,E,W),E.onAfterShadow(n,E,C,A,N,ce,W)}}}else if(z.visible){const V=y(E,z,M,b);E.onBeforeShadow(n,E,C,A,N,V,null),n.renderBufferDirect(A,null,N,V,E,null),E.onAfterShadow(n,E,C,A,N,V,null)}}const D=E.children;for(let N=0,z=D.length;N<z;N++)v(D[N],C,A,M,b)}function S(E){E.target.removeEventListener("dispose",S);for(const A in l){const M=l[A],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const Ux={[Uo]:No,[Fo]:ko,[Oo]:Bo,[Ms]:zo,[No]:Uo,[ko]:Fo,[Bo]:Oo,[zo]:Ms};function Nx(n,e){function t(){let U=!1;const fe=new gt;let xe=null;const Le=new gt(0,0,0,0);return{setMask:function(ue){xe!==ue&&!U&&(n.colorMask(ue,ue,ue,ue),xe=ue)},setLocked:function(ue){U=ue},setClear:function(ue,ie,Ne,Xe,yt){yt===!0&&(ue*=Xe,ie*=Xe,Ne*=Xe),fe.set(ue,ie,Ne,Xe),Le.equals(fe)===!1&&(n.clearColor(ue,ie,Ne,Xe),Le.copy(fe))},reset:function(){U=!1,xe=null,Le.set(-1,0,0,0)}}}function i(){let U=!1,fe=!1,xe=null,Le=null,ue=null;return{setReversed:function(ie){if(fe!==ie){const Ne=e.get("EXT_clip_control");ie?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),fe=ie;const Xe=ue;ue=null,this.setClear(Xe)}},getReversed:function(){return fe},setTest:function(ie){ie?Q(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ie){xe!==ie&&!U&&(n.depthMask(ie),xe=ie)},setFunc:function(ie){if(fe&&(ie=Ux[ie]),Le!==ie){switch(ie){case Uo:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Fo:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case zo:n.depthFunc(n.GEQUAL);break;case ko:n.depthFunc(n.GREATER);break;case Bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=ie}},setLocked:function(ie){U=ie},setClear:function(ie){ue!==ie&&(fe&&(ie=1-ie),n.clearDepth(ie),ue=ie)},reset:function(){U=!1,xe=null,Le=null,ue=null,fe=!1}}}function s(){let U=!1,fe=null,xe=null,Le=null,ue=null,ie=null,Ne=null,Xe=null,yt=null;return{setTest:function(ut){U||(ut?Q(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(ut){fe!==ut&&!U&&(n.stencilMask(ut),fe=ut)},setFunc:function(ut,Hn,Ln){(xe!==ut||Le!==Hn||ue!==Ln)&&(n.stencilFunc(ut,Hn,Ln),xe=ut,Le=Hn,ue=Ln)},setOp:function(ut,Hn,Ln){(ie!==ut||Ne!==Hn||Xe!==Ln)&&(n.stencilOp(ut,Hn,Ln),ie=ut,Ne=Hn,Xe=Ln)},setLocked:function(ut){U=ut},setClear:function(ut){yt!==ut&&(n.clearStencil(ut),yt=ut)},reset:function(){U=!1,fe=null,xe=null,Le=null,ue=null,ie=null,Ne=null,Xe=null,yt=null}}}const r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let d={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,x=null,y=null,v=null,S=null,E=null,C=new Qe(0,0,0),A=0,M=!1,b=null,R=null,D=null,N=null,z=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,j=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let re=null,ce={};const K=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),pe=new gt().fromArray(K),Ae=new gt().fromArray(H);function F(U,fe,xe,Le){const ue=new Uint8Array(4),ie=n.createTexture();n.bindTexture(U,ie),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<xe;Ne++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(fe+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return ie}const ne={};ne[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Ms),se(!1),Y(Cl),Q(n.CULL_FACE),te(hi);function Q(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function ye(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function _e(U,fe){return u[U]!==fe?(n.bindFramebuffer(U,fe),u[U]=fe,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Re(U,fe){let xe=p,Le=!1;if(U){xe=f.get(fe),xe===void 0&&(xe=[],f.set(fe,xe));const ue=U.textures;if(xe.length!==ue.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Ne=ue.length;ie<Ne;ie++)xe[ie]=n.COLOR_ATTACHMENT0+ie;xe.length=ue.length,Le=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Le=!0);Le&&n.drawBuffers(xe)}function Ke(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Te={[Di]:n.FUNC_ADD,[$f]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};Te[qf]=n.MIN,Te[jf]=n.MAX;const I={[Yf]:n.ZERO,[Zf]:n.ONE,[Jf]:n.SRC_COLOR,[Io]:n.SRC_ALPHA,[ip]:n.SRC_ALPHA_SATURATE,[tp]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[Do]:n.ONE_MINUS_SRC_ALPHA,[np]:n.ONE_MINUS_DST_COLOR,[ep]:n.ONE_MINUS_DST_ALPHA,[sp]:n.CONSTANT_COLOR,[rp]:n.ONE_MINUS_CONSTANT_COLOR,[ap]:n.CONSTANT_ALPHA,[op]:n.ONE_MINUS_CONSTANT_ALPHA};function te(U,fe,xe,Le,ue,ie,Ne,Xe,yt,ut){if(U===hi){_===!0&&(ye(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),U!==Wf){if(U!==m||ut!==M){if((h!==Di||v!==Di)&&(n.blendEquation(n.FUNC_ADD),h=Di,v=Di),ut)switch(U){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFunc(n.ONE,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,S=null,E=null,C.set(0,0,0),A=0,m=U,M=ut}return}ue=ue||fe,ie=ie||xe,Ne=Ne||Le,(fe!==h||ue!==v)&&(n.blendEquationSeparate(Te[fe],Te[ue]),h=fe,v=ue),(xe!==x||Le!==y||ie!==S||Ne!==E)&&(n.blendFuncSeparate(I[xe],I[Le],I[ie],I[Ne]),x=xe,y=Le,S=ie,E=Ne),(Xe.equals(C)===!1||yt!==A)&&(n.blendColor(Xe.r,Xe.g,Xe.b,yt),C.copy(Xe),A=yt),m=U,M=!1}function J(U,fe){U.side===wn?ye(n.CULL_FACE):Q(n.CULL_FACE);let xe=U.side===tn;fe&&(xe=!xe),se(xe),U.blending===gs&&U.transparent===!1?te(hi):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Le=U.stencilWrite;o.setTest(Le),Le&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function Y(U){U!==Vf?(Q(n.CULL_FACE),U!==R&&(U===Cl?n.cullFace(n.BACK):U===Gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),R=U}function de(U){U!==D&&(B&&n.lineWidth(U),D=U)}function oe(U,fe,xe){U?(Q(n.POLYGON_OFFSET_FILL),(N!==fe||z!==xe)&&(n.polygonOffset(fe,xe),N=fe,z=xe)):ye(n.POLYGON_OFFSET_FILL)}function ge(U){U?Q(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function $e(U){U===void 0&&(U=n.TEXTURE0+V-1),re!==U&&(n.activeTexture(U),re=U)}function He(U,fe,xe){xe===void 0&&(re===null?xe=n.TEXTURE0+V-1:xe=re);let Le=ce[xe];Le===void 0&&(Le={type:void 0,texture:void 0},ce[xe]=Le),(Le.type!==U||Le.texture!==fe)&&(re!==xe&&(n.activeTexture(xe),re=xe),n.bindTexture(U,fe||ne[U]),Le.type=U,Le.texture=fe)}function L(){const U=ce[re];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(U){pe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),pe.copy(U))}function Be(U){Ae.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ae.copy(U))}function Fe(U,fe){let xe=l.get(fe);xe===void 0&&(xe=new WeakMap,l.set(fe,xe));let Le=xe.get(U);Le===void 0&&(Le=n.getUniformBlockIndex(fe,U.name),xe.set(U,Le))}function Se(U,fe){const Le=l.get(fe).get(U);c.get(fe)!==Le&&(n.uniformBlockBinding(fe,Le,U.__bindingPointIndex),c.set(fe,Le))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},re=null,ce={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,x=null,y=null,v=null,S=null,E=null,C=new Qe(0,0,0),A=0,M=!1,b=null,R=null,D=null,N=null,z=null,pe.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ye,bindFramebuffer:_e,drawBuffers:Re,useProgram:Ke,setBlending:te,setMaterial:J,setFlipSided:se,setCullFace:Y,setLineWidth:de,setPolygonOffset:oe,setScissorTest:ge,activeTexture:$e,bindTexture:He,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Ce,texImage3D:le,updateUBOMapping:Fe,uniformBlockBinding:Se,texStorage2D:ee,texStorage3D:me,texSubImage2D:q,texSubImage3D:ae,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ie,scissor:be,viewport:Be,reset:qe}}function Fx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,d=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):va("canvas")}function _(L,w,G){let q=1;const ae=He(L);if((ae.width>G||ae.height>G)&&(q=G/Math.max(ae.width,ae.height)),q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(q*ae.width),Ie=Math.floor(q*ae.height);u===void 0&&(u=g(Z,Ie));const ee=w?g(Z,Ie):u;return ee.width=Z,ee.height=Ie,ee.getContext("2d").drawImage(L,0,0,Z,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Z+"x"+Ie+")."),ee}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function m(L){return L.generateMipmaps}function h(L){n.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,w,G,q,ae=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=w;if(w===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),w===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),w===n.RGBA){const Ie=ae?ma:lt.getTransfer(q);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=Ie===pt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(L,w){let G;return L?w===null||w===Gi||w===cr?G=n.DEPTH24_STENCIL8:w===Kn?G=n.DEPTH32F_STENCIL8:w===or&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===cr?G=n.DEPTH_COMPONENT24:w===Kn?G=n.DEPTH_COMPONENT32F:w===or&&(G=n.DEPTH_COMPONENT16),G}function S(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==Un?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){const w=L.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&d.delete(w)}function C(L){const w=L.target;w.removeEventListener("dispose",C),b(w)}function A(L){const w=i.get(L);if(w.__webglInit===void 0)return;const G=L.source,q=f.get(G);if(q){const ae=q[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(L),Object.keys(q).length===0&&f.delete(G)}i.remove(L)}function M(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const G=L.source,q=f.get(G);delete q[w.__cacheKey],a.memory.textures--}function b(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let ae=0;ae<w.__webglFramebuffer[q].length;ae++)n.deleteFramebuffer(w.__webglFramebuffer[q][ae]);else n.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)n.deleteFramebuffer(w.__webglFramebuffer[q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=L.textures;for(let q=0,ae=G.length;q<ae;q++){const Z=i.get(G[q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[q])}i.remove(L)}let R=0;function D(){R=0}function N(){const L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function z(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function V(L,w){const G=i.get(L);if(L.isVideoTexture&&ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const q=L.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,L,w);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function B(L,w){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ne(G,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function j(L,w){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ne(G,L,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function W(L,w){const G=i.get(L);if(L.version>0&&G.__version!==L.version){Q(G,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const re={[Go]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},ce={[Tn]:n.NEAREST,[vp]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},K={[Mp]:n.NEVER,[Tp]:n.ALWAYS,[bp]:n.LESS,[Ru]:n.LEQUAL,[Sp]:n.EQUAL,[Ap]:n.GEQUAL,[wp]:n.GREATER,[Ep]:n.NOTEQUAL};function H(L,w){if(w.type===Kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Un||w.magFilter===Wa||w.magFilter===Cr||w.magFilter===Fi||w.minFilter===Un||w.minFilter===Wa||w.minFilter===Cr||w.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,re[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,re[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,re[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ce[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ce[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,K[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tn||w.minFilter!==Cr&&w.minFilter!==Fi||w.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function pe(L,w){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",E));const q=w.source;let ae=f.get(q);ae===void 0&&(ae={},f.set(q,ae));const Z=z(w);if(Z!==L.__cacheKey){ae[Z]===void 0&&(ae[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ae[Z].usedTimes++;const Ie=ae[L.__cacheKey];Ie!==void 0&&(ae[L.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(w)),L.__cacheKey=Z,L.__webglTexture=ae[Z].texture}return G}function Ae(L,w,G){return Math.floor(Math.floor(L/G)/w)}function F(L,w,G,q){const Z=L.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,q,w.data);else{Z.sort((le,be)=>le.start-be.start);let Ie=0;for(let le=1;le<Z.length;le++){const be=Z[Ie],Be=Z[le],Fe=be.start+be.count,Se=Ae(Be.start,w.width,4),qe=Ae(be.start,w.width,4);Be.start<=Fe+1&&Se===qe&&Ae(Be.start+Be.count-1,w.width,4)===Se?be.count=Math.max(be.count,Be.start+Be.count-be.start):(++Ie,Z[Ie]=Be)}Z.length=Ie+1;const ee=n.getParameter(n.UNPACK_ROW_LENGTH),me=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let le=0,be=Z.length;le<be;le++){const Be=Z[le],Fe=Math.floor(Be.start/4),Se=Math.ceil(Be.count/4),qe=Fe%w.width,U=Math.floor(Fe/w.width),fe=Se,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,qe,U,fe,xe,G,q,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ee),n.pixelStorei(n.UNPACK_SKIP_PIXELS,me),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function ne(L,w,G){let q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=n.TEXTURE_3D);const ae=pe(L,w),Z=w.source;t.bindTexture(q,L.__webglTexture,n.TEXTURE0+G);const Ie=i.get(Z);if(Z.version!==Ie.__version||ae===!0){t.activeTexture(n.TEXTURE0+G);const ee=lt.getPrimaries(lt.workingColorSpace),me=w.colorSpace===ui?null:lt.getPrimaries(w.colorSpace),Ce=w.colorSpace===ui||ee===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let le=_(w.image,!1,s.maxTextureSize);le=$e(w,le);const be=r.convert(w.format,w.colorSpace),Be=r.convert(w.type);let Fe=y(w.internalFormat,be,Be,w.colorSpace,w.isVideoTexture);H(q,w);let Se;const qe=w.mipmaps,U=w.isVideoTexture!==!0,fe=Ie.__version===void 0||ae===!0,xe=Z.dataReady,Le=S(w,le);if(w.isDepthTexture)Fe=v(w.format===dr,w.type),fe&&(U?t.texStorage2D(n.TEXTURE_2D,1,Fe,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Fe,le.width,le.height,0,be,Be,null));else if(w.isDataTexture)if(qe.length>0){U&&fe&&t.texStorage2D(n.TEXTURE_2D,Le,Fe,qe[0].width,qe[0].height);for(let ue=0,ie=qe.length;ue<ie;ue++)Se=qe[ue],U?xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Se.width,Se.height,be,Be,Se.data):t.texImage2D(n.TEXTURE_2D,ue,Fe,Se.width,Se.height,0,be,Be,Se.data);w.generateMipmaps=!1}else U?(fe&&t.texStorage2D(n.TEXTURE_2D,Le,Fe,le.width,le.height),xe&&F(w,le,be,Be)):t.texImage2D(n.TEXTURE_2D,0,Fe,le.width,le.height,0,be,Be,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Fe,qe[0].width,qe[0].height,le.depth);for(let ue=0,ie=qe.length;ue<ie;ue++)if(Se=qe[ue],w.format!==An)if(be!==null)if(U){if(xe)if(w.layerUpdates.size>0){const Ne=pd(Se.width,Se.height,w.format,w.type);for(const Xe of w.layerUpdates){const yt=Se.data.subarray(Xe*Ne/Se.data.BYTES_PER_ELEMENT,(Xe+1)*Ne/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Xe,Se.width,Se.height,1,be,yt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Se.width,Se.height,le.depth,be,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Fe,Se.width,Se.height,le.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Se.width,Se.height,le.depth,be,Be,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Fe,Se.width,Se.height,le.depth,0,be,Be,Se.data)}else{U&&fe&&t.texStorage2D(n.TEXTURE_2D,Le,Fe,qe[0].width,qe[0].height);for(let ue=0,ie=qe.length;ue<ie;ue++)Se=qe[ue],w.format!==An?be!==null?U?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Fe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Se.width,Se.height,be,Be,Se.data):t.texImage2D(n.TEXTURE_2D,ue,Fe,Se.width,Se.height,0,be,Be,Se.data)}else if(w.isDataArrayTexture)if(U){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Fe,le.width,le.height,le.depth),xe)if(w.layerUpdates.size>0){const ue=pd(le.width,le.height,w.format,w.type);for(const ie of w.layerUpdates){const Ne=le.data.subarray(ie*ue/le.data.BYTES_PER_ELEMENT,(ie+1)*ue/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,le.width,le.height,1,be,Be,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,be,Be,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,le.width,le.height,le.depth,0,be,Be,le.data);else if(w.isData3DTexture)U?(fe&&t.texStorage3D(n.TEXTURE_3D,Le,Fe,le.width,le.height,le.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,be,Be,le.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,le.width,le.height,le.depth,0,be,Be,le.data);else if(w.isFramebufferTexture){if(fe)if(U)t.texStorage2D(n.TEXTURE_2D,Le,Fe,le.width,le.height);else{let ue=le.width,ie=le.height;for(let Ne=0;Ne<Le;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Fe,ue,ie,0,be,Be,null),ue>>=1,ie>>=1}}else if(qe.length>0){if(U&&fe){const ue=He(qe[0]);t.texStorage2D(n.TEXTURE_2D,Le,Fe,ue.width,ue.height)}for(let ue=0,ie=qe.length;ue<ie;ue++)Se=qe[ue],U?xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,be,Be,Se):t.texImage2D(n.TEXTURE_2D,ue,Fe,be,Be,Se);w.generateMipmaps=!1}else if(U){if(fe){const ue=He(le);t.texStorage2D(n.TEXTURE_2D,Le,Fe,ue.width,ue.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Be,le)}else t.texImage2D(n.TEXTURE_2D,0,Fe,be,Be,le);m(w)&&h(q),Ie.__version=Z.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Q(L,w,G){if(w.image.length!==6)return;const q=pe(L,w),ae=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);const Z=i.get(ae);if(ae.version!==Z.__version||q===!0){t.activeTexture(n.TEXTURE0+G);const Ie=lt.getPrimaries(lt.workingColorSpace),ee=w.colorSpace===ui?null:lt.getPrimaries(w.colorSpace),me=w.colorSpace===ui||Ie===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,be=[];for(let ie=0;ie<6;ie++)!Ce&&!le?be[ie]=_(w.image[ie],!0,s.maxCubemapSize):be[ie]=le?w.image[ie].image:w.image[ie],be[ie]=$e(w,be[ie]);const Be=be[0],Fe=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),qe=y(w.internalFormat,Fe,Se,w.colorSpace),U=w.isVideoTexture!==!0,fe=Z.__version===void 0||q===!0,xe=ae.dataReady;let Le=S(w,Be);H(n.TEXTURE_CUBE_MAP,w);let ue;if(Ce){U&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,qe,Be.width,Be.height);for(let ie=0;ie<6;ie++){ue=be[ie].mipmaps;for(let Ne=0;Ne<ue.length;Ne++){const Xe=ue[Ne];w.format!==An?Fe!==null?U?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,0,0,Xe.width,Xe.height,Fe,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,qe,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,0,0,Xe.width,Xe.height,Fe,Se,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,qe,Xe.width,Xe.height,0,Fe,Se,Xe.data)}}}else{if(ue=w.mipmaps,U&&fe){ue.length>0&&Le++;const ie=He(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,qe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(le){U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,be[ie].width,be[ie].height,Fe,Se,be[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,qe,be[ie].width,be[ie].height,0,Fe,Se,be[ie].data);for(let Ne=0;Ne<ue.length;Ne++){const yt=ue[Ne].image[ie].image;U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,0,0,yt.width,yt.height,Fe,Se,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,qe,yt.width,yt.height,0,Fe,Se,yt.data)}}else{U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Fe,Se,be[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,qe,Fe,Se,be[ie]);for(let Ne=0;Ne<ue.length;Ne++){const Xe=ue[Ne];U?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,0,0,Fe,Se,Xe.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,qe,Fe,Se,Xe.image[ie])}}}m(w)&&h(n.TEXTURE_CUBE_MAP),Z.__version=ae.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ye(L,w,G,q,ae,Z){const Ie=r.convert(G.format,G.colorSpace),ee=r.convert(G.type),me=y(G.internalFormat,Ie,ee,G.colorSpace),Ce=i.get(w),le=i.get(G);if(le.__renderTarget=w,!Ce.__hasExternalTextures){const be=Math.max(1,w.width>>Z),Be=Math.max(1,w.height>>Z);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Z,me,be,Be,w.depth,0,Ie,ee,null):t.texImage2D(ae,Z,me,be,Be,0,Ie,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),oe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ae,le.__webglTexture,0,de(w)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ae,le.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(L,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const q=w.depthTexture,ae=q&&q.isDepthTexture?q.type:null,Z=v(w.stencilBuffer,ae),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=de(w);oe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,Z,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,L)}else{const q=w.textures;for(let ae=0;ae<q.length;ae++){const Z=q[ae],Ie=r.convert(Z.format,Z.colorSpace),ee=r.convert(Z.type),me=y(Z.internalFormat,Ie,ee,Z.colorSpace),Ce=de(w);G&&oe(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,me,w.width,w.height):oe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,me,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const ae=q.__webglTexture,Z=de(w);if(w.depthTexture.format===lr)oe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(w.depthTexture.format===dr)oe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ke(L){const w=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const q=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){const ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",ae)};q.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=q}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const q=L.texture.mipmaps;q&&q.length>0?Re(w.__webglFramebuffer[0],L):Re(w.__webglFramebuffer,L)}else if(G){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=n.createRenderbuffer(),_e(w.__webglDepthbuffer[q],L,!1);else{const ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Z)}}else{const q=L.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),_e(w.__webglDepthbuffer,L,!1);else{const ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(L,w,G){const q=i.get(L);w!==void 0&&ye(q.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ke(L)}function I(L){const w=L.texture,G=i.get(L),q=i.get(w);L.addEventListener("dispose",C);const ae=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Ie=ae.length>1;if(Ie||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=w.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ee]=[];for(let me=0;me<w.mipmaps.length;me++)G.__webglFramebuffer[ee][me]=n.createFramebuffer()}else G.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)G.__webglFramebuffer[ee]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ee=0,me=ae.length;ee<me;ee++){const Ce=i.get(ae[ee]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&oe(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ee=0;ee<ae.length;ee++){const me=ae[ee];G.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ee]);const Ce=r.convert(me.format,me.colorSpace),le=r.convert(me.type),be=y(me.internalFormat,Ce,le,me.colorSpace,L.isXRRenderTarget===!0),Be=de(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,be,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,G.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),H(n.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ye(G.__webglFramebuffer[ee][me],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me);else ye(G.__webglFramebuffer[ee],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);m(w)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ee=0,me=ae.length;ee<me;ee++){const Ce=ae[ee],le=i.get(Ce);let be=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,le.__webglTexture),H(be,Ce),ye(G.__webglFramebuffer,L,Ce,n.COLOR_ATTACHMENT0+ee,be,0),m(Ce)&&h(be)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,q.__webglTexture),H(ee,w),w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ye(G.__webglFramebuffer[me],L,w,n.COLOR_ATTACHMENT0,ee,me);else ye(G.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,ee,0);m(w)&&h(ee),t.unbindTexture()}L.depthBuffer&&Ke(L)}function te(L){const w=L.textures;for(let G=0,q=w.length;G<q;G++){const ae=w[G];if(m(ae)){const Z=x(L),Ie=i.get(ae).__webglTexture;t.bindTexture(Z,Ie),h(Z),t.unbindTexture()}}}const J=[],se=[];function Y(L){if(L.samples>0){if(oe(L)===!1){const w=L.textures,G=L.width,q=L.height;let ae=n.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(L),ee=w.length>1;if(ee)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const me=L.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const le=i.get(w[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,ae,n.NEAREST),c===!0&&(J.length=0,se.length=0,J.push(n.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.resolveDepthBuffer===!1&&(J.push(Z),se.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const le=i.get(w[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function de(L){return Math.min(s.maxSamples,L.samples)}function oe(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ge(L){const w=a.render.frame;d.get(L)!==w&&(d.set(L,w),L.update())}function $e(L,w){const G=L.colorSpace,q=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==ws&&G!==ui&&(lt.getTransfer(G)===pt?(q!==An||ae!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Te,this.setupRenderTarget=I,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=oe}function Ox(n,e){function t(i,s=ui){let r;const a=lt.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.BYTE;if(i===yu)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===bu)return n.ALPHA;if(i===Su)return n.RGB;if(i===An)return n.RGBA;if(i===lr)return n.DEPTH_COMPONENT;if(i===dr)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===Eu)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Xo||i===qo||i===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yo||i===Zo||i===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yo||i===Zo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ko||i===Qo||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===cc||i===lc||i===dc||i===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===aa||i===hc||i===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===aa)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Au||i===pc||i===mc||i===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class ih extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`;class Bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ih(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new gi({vertexShader:zx,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hx extends Ds{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,p=null,g=null;const _=new Bx,m={},h=t.getContextAttributes();let x=null,y=null;const v=[],S=[],E=new ve;let C=null;const A=new un;A.viewport=new gt;const M=new un;M.viewport=new gt;const b=[A,M],R=new s0;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let ne=v[F];return ne===void 0&&(ne=new ho,v[F]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(F){let ne=v[F];return ne===void 0&&(ne=new ho,v[F]=ne),ne.getGripSpace()},this.getHand=function(F){let ne=v[F];return ne===void 0&&(ne=new ho,v[F]=ne),ne.getHandSpace()};function z(F){const ne=S.indexOf(F.inputSource);if(ne===-1)return;const Q=v[ne];Q!==void 0&&(Q.update(F.inputSource,F.frame,l||a),Q.dispatchEvent({type:F.type,data:F.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",B);for(let F=0;F<v.length;F++){const ne=S[F];ne!==null&&(S[F]=null,v[F].disconnect(ne))}D=null,N=null,_.reset();for(const F in m)delete m[F];e.setRenderTarget(x),p=null,f=null,u=null,s=null,y=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",B),h.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ye=null,_e=null;h.depth&&(_e=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=h.stencil?dr:lr,ye=h.stencil?cr:Gi);const Re={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Wi(f.textureWidth,f.textureHeight,{format:An,type:On,depthTexture:new zu(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Q={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Wi(p.framebufferWidth,p.framebufferHeight,{format:An,type:On,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(F){for(let ne=0;ne<F.removed.length;ne++){const Q=F.removed[ne],ye=S.indexOf(Q);ye>=0&&(S[ye]=null,v[ye].disconnect(Q))}for(let ne=0;ne<F.added.length;ne++){const Q=F.added[ne];let ye=S.indexOf(Q);if(ye===-1){for(let Re=0;Re<v.length;Re++)if(Re>=S.length){S.push(Q),ye=Re;break}else if(S[Re]===null){S[Re]=Q,ye=Re;break}if(ye===-1)break}const _e=v[ye];_e&&_e.connect(Q)}}const j=new P,W=new P;function re(F,ne,Q){j.setFromMatrixPosition(ne.matrixWorld),W.setFromMatrixPosition(Q.matrixWorld);const ye=j.distanceTo(W),_e=ne.projectionMatrix.elements,Re=Q.projectionMatrix.elements,Ke=_e[14]/(_e[10]-1),Te=_e[14]/(_e[10]+1),I=(_e[9]+1)/_e[5],te=(_e[9]-1)/_e[5],J=(_e[8]-1)/_e[0],se=(Re[8]+1)/Re[0],Y=Ke*J,de=Ke*se,oe=ye/(-J+se),ge=oe*-J;if(ne.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ge),F.translateZ(oe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),_e[10]===-1)F.projectionMatrix.copy(ne.projectionMatrix),F.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const $e=Ke+oe,He=Te+oe,L=Y-ge,w=de+(ye-ge),G=I*Te/He*$e,q=te*Te/He*$e;F.projectionMatrix.makePerspective(L,w,G,q,$e,He),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ce(F,ne){ne===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(ne.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let ne=F.near,Q=F.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),R.near=M.near=A.near=ne,R.far=M.far=A.far=Q,(D!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,N=R.far),R.layers.mask=F.layers.mask|6,A.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const ye=F.parent,_e=R.cameras;ce(R,ye);for(let Re=0;Re<_e.length;Re++)ce(_e[Re],ye);_e.length===2?re(R,A,M):R.projectionMatrix.copy(A.projectionMatrix),K(F,R,ye)};function K(F,ne,Q){Q===null?F.matrix.copy(ne.matrixWorld):(F.matrix.copy(Q.matrixWorld),F.matrix.invert(),F.matrix.multiply(ne.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(ne.projectionMatrix),F.projectionMatrixInverse.copy(ne.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ur*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(F){return m[F]};let H=null;function pe(F,ne){if(d=ne.getViewerPose(l||a),g=ne,d!==null){const Q=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ye=!1;Q.length!==R.cameras.length&&(R.cameras.length=0,ye=!0);for(let Te=0;Te<Q.length;Te++){const I=Q[Te];let te=null;if(p!==null)te=p.getViewport(I);else{const se=u.getViewSubImage(f,I);te=se.viewport,Te===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let J=b[Te];J===void 0&&(J=new un,J.layers.enable(Te),J.viewport=new gt,b[Te]=J),J.matrix.fromArray(I.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(I.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(te.x,te.y,te.width,te.height),Te===0&&(R.matrix.copy(J.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ye===!0&&R.cameras.push(J)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Te=u.getDepthInformation(Q[0]);Te&&Te.isValid&&Te.texture&&_.init(Te,s.renderState)}if(_e&&_e.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Te=0;Te<Q.length;Te++){const I=Q[Te].camera;if(I){let te=m[I];te||(te=new ih,m[I]=te);const J=u.getCameraImage(I);te.sourceTexture=J}}}for(let Q=0;Q<v.length;Q++){const ye=S[Q],_e=v[Q];ye!==null&&_e!==void 0&&_e.update(ye,ne,l||a)}H&&H(F,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Ae=new Ku;Ae.setAnimationLoop(pe),this.setAnimationLoop=function(F){H=F},this.dispose=function(){}}}const Ai=new Et,Vx=new vt;function Gx(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Uu(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,x,y,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),u(m,h)):h.isMeshPhongMaterial?(r(m,h),d(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,v)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,x,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===tn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===tn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=e.get(h),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Ai)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,x,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===tn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wx(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const v=y.program;i.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(g(x),v=d(x),s[x.id]=v,x.addEventListener("dispose",m));const S=y.program;i.updateUBOMapping(x,S);const E=e.render.frame;r[x.id]!==E&&(f(x),r[x.id]=E)}function d(x){const y=u();x.__bindingPointIndex=y;const v=n.createBuffer(),S=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=s[x.id],v=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,C=v.length;E<C;E++){const A=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=A.length;M<b;M++){const R=A[M];if(p(R,E,M,S)===!0){const D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let V=0;V<N.length;V++){const B=N[V],j=_(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,D+z,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,y,v,S){const E=x.value,C=y+"_"+v;if(S[C]===void 0)return typeof E=="number"||typeof E=="boolean"?S[C]=E:S[C]=E.clone(),!0;{const A=S[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return S[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(x){const y=x.uniforms;let v=0;const S=16;for(let C=0,A=y.length;C<A;C++){const M=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,R=M.length;b<R;b++){const D=M[b],N=Array.isArray(D.value)?D.value:[D.value];for(let z=0,V=N.length;z<V;z++){const B=N[z],j=_(B),W=v%S,re=W%j.boundary,ce=W+re;v+=re,ce!==0&&S-ce<j.storage&&(v+=S-ce),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=j.storage}}}const E=v%S;return E>0&&(v+=S-E),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}class $x{constructor(e={}){const{canvas:t=Wp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=dn;let E=0,C=0,A=null,M=-1,b=null;const R=new gt,D=new gt;let N=null;const z=new Qe(0);let V=0,B=t.width,j=t.height,W=1,re=null,ce=null;const K=new gt(0,0,B,j),H=new gt(0,0,B,j);let pe=!1;const Ae=new Yc;let F=!1,ne=!1;const Q=new vt,ye=new P,_e=new gt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function Te(){return A===null?W:1}let I=i;function te(T,O){return t.getContext(T,O)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ue,!1),I===null){const O="webgl2";if(I=te(O,T),I===null)throw te(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let J,se,Y,de,oe,ge,$e,He,L,w,G,q,ae,Z,Ie,ee,me,Ce,le,be,Be,Fe,Se,qe;function U(){J=new t_(I),J.init(),Fe=new Ox(I,J),se=new jv(I,J,e,Fe),Y=new Nx(I,J),se.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),de=new s_(I),oe=new bx,ge=new Fx(I,J,Y,oe,se,Fe,de),$e=new Zv(v),He=new e_(v),L=new d0(I),Se=new Xv(I,L),w=new n_(I,L,de,Se),G=new a_(I,w,L,de),le=new r_(I,se,ge),ee=new Yv(oe),q=new Mx(v,$e,He,J,se,Se,ee),ae=new Gx(v,oe),Z=new wx,Ie=new Px(J),Ce=new $v(v,$e,He,Y,G,p,c),me=new Dx(v,G,se),qe=new Wx(I,de,se,Y),be=new qv(I,J,de),Be=new i_(I,J,de),de.programs=q.programs,v.capabilities=se,v.extensions=J,v.properties=oe,v.renderLists=Z,v.shadowMap=me,v.state=Y,v.info=de}U();const fe=new Hx(v,I);this.xr=fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=J.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=J.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(B,j,!1))},this.getSize=function(T){return T.set(B,j)},this.setSize=function(T,O,$=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,j=O,t.width=Math.floor(T*W),t.height=Math.floor(O*W),$===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(B*W,j*W).floor()},this.setDrawingBufferSize=function(T,O,$){B=T,j=O,W=$,t.width=Math.floor(T*$),t.height=Math.floor(O*$),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,O,$,X){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,O,$,X),Y.viewport(R.copy(K).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(H)},this.setScissor=function(T,O,$,X){T.isVector4?H.set(T.x,T.y,T.z,T.w):H.set(T,O,$,X),Y.scissor(D.copy(H).multiplyScalar(W).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){Y.setScissorTest(pe=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,$=!0){let X=0;if(T){let k=!1;if(A!==null){const he=A.texture.format;k=he===Wc||he===Gc||he===Vc}if(k){const he=A.texture.type,Ee=he===On||he===Gi||he===or||he===cr||he===Bc||he===Hc,De=Ce.getClearColor(),Pe=Ce.getClearAlpha(),ke=De.r,Ve=De.g,Oe=De.b;Ee?(g[0]=ke,g[1]=Ve,g[2]=Oe,g[3]=Pe,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=ke,_[1]=Ve,_[2]=Oe,_[3]=Pe,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}O&&(X|=I.DEPTH_BUFFER_BIT),$&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce.dispose(),Z.dispose(),Ie.dispose(),oe.dispose(),$e.dispose(),He.dispose(),G.dispose(),Se.dispose(),qe.dispose(),q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ln),fe.removeEventListener("sessionend",bl),xi.stop()};function xe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=de.autoReset,O=me.enabled,$=me.autoUpdate,X=me.needsUpdate,k=me.type;U(),de.autoReset=T,me.enabled=O,me.autoUpdate=$,me.needsUpdate=X,me.type=k}function ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){const O=T.target;O.removeEventListener("dispose",ie),Ne(O)}function Ne(T){Xe(T),oe.remove(T)}function Xe(T){const O=oe.get(T).programs;O!==void 0&&(O.forEach(function($){q.releaseProgram($)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,$,X,k,he){O===null&&(O=Re);const Ee=k.isMesh&&k.matrixWorld.determinant()<0,De=If(T,O,$,X,k);Y.setMaterial(X,Ee);let Pe=$.index,ke=1;if(X.wireframe===!0){if(Pe=w.getWireframeAttribute($),Pe===void 0)return;ke=2}const Ve=$.drawRange,Oe=$.attributes.position;let et=Ve.start*ke,ht=(Ve.start+Ve.count)*ke;he!==null&&(et=Math.max(et,he.start*ke),ht=Math.min(ht,(he.start+he.count)*ke)),Pe!==null?(et=Math.max(et,0),ht=Math.min(ht,Pe.count)):Oe!=null&&(et=Math.max(et,0),ht=Math.min(ht,Oe.count));const Pt=ht-et;if(Pt<0||Pt===1/0)return;Se.setup(k,X,De,$,Pe);let Mt,_t=be;if(Pe!==null&&(Mt=L.get(Pe),_t=Be,_t.setIndex(Mt)),k.isMesh)X.wireframe===!0?(Y.setLineWidth(X.wireframeLinewidth*Te()),_t.setMode(I.LINES)):_t.setMode(I.TRIANGLES);else if(k.isLine){let ze=X.linewidth;ze===void 0&&(ze=1),Y.setLineWidth(ze*Te()),k.isLineSegments?_t.setMode(I.LINES):k.isLineLoop?_t.setMode(I.LINE_LOOP):_t.setMode(I.LINE_STRIP)}else k.isPoints?_t.setMode(I.POINTS):k.isSprite&&_t.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))_t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ze=k._multiDrawStarts,At=k._multiDrawCounts,ot=k._multiDrawCount,an=Pe?L.get(Pe).bytesPerElement:1,Yi=oe.get(X).currentProgram.getUniforms();for(let on=0;on<ot;on++)Yi.setValue(I,"_gl_DrawID",on),_t.render(ze[on]/an,At[on])}else if(k.isInstancedMesh)_t.renderInstances(et,Pt,k.count);else if($.isInstancedBufferGeometry){const ze=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,At=Math.min($.instanceCount,ze);_t.renderInstances(et,Pt,At)}else _t.render(et,Pt)};function yt(T,O,$){T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Ar(T,O,$),T.side=mi,T.needsUpdate=!0,Ar(T,O,$),T.side=wn):Ar(T,O,$)}this.compile=function(T,O,$=null){$===null&&($=T),h=Ie.get($),h.init(O),y.push(h),$.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),T!==$&&T.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),h.setupLights();const X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const he=k.material;if(he)if(Array.isArray(he))for(let Ee=0;Ee<he.length;Ee++){const De=he[Ee];yt(De,$,k),X.add(De)}else yt(he,$,k),X.add(he)}),h=y.pop(),X},this.compileAsync=function(T,O,$=null){const X=this.compile(T,O,$);return new Promise(k=>{function he(){if(X.forEach(function(Ee){oe.get(Ee).currentProgram.isReady()&&X.delete(Ee)}),X.size===0){k(T);return}setTimeout(he,10)}J.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ut=null;function Hn(T){ut&&ut(T)}function Ln(){xi.stop()}function bl(){xi.start()}const xi=new Ku;xi.setAnimationLoop(Hn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(T){ut=T,fe.setAnimationLoop(T),T===null?xi.stop():xi.start()},fe.addEventListener("sessionstart",Ln),fe.addEventListener("sessionend",bl),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(O),O=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,A),h=Ie.get(T,y.length),h.init(O),y.push(h),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ae.setFromProjectionMatrix(Q,Nn,O.reversedDepth),ne=this.localClippingEnabled,F=ee.init(this.clippingPlanes,ne),m=Z.get(T,x.length),m.init(),x.push(m),fe.enabled===!0&&fe.isPresenting===!0){const he=v.xr.getDepthSensingMesh();he!==null&&Ba(he,O,-1/0,v.sortObjects)}Ba(T,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(re,ce),Ke=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ke&&Ce.addToRenderList(m,T),this.info.render.frame++,F===!0&&ee.beginShadows();const $=h.state.shadowsArray;me.render($,T,O),F===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(h.setupLights(),O.isArrayCamera){const he=O.cameras;if(k.length>0)for(let Ee=0,De=he.length;Ee<De;Ee++){const Pe=he[Ee];wl(X,k,T,Pe)}Ke&&Ce.render(T);for(let Ee=0,De=he.length;Ee<De;Ee++){const Pe=he[Ee];Sl(m,T,Pe,Pe.viewport)}}else k.length>0&&wl(X,k,T,O),Ke&&Ce.render(T),Sl(m,T,O);A!==null&&C===0&&(ge.updateMultisampleRenderTarget(A),ge.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,O),Se.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],F===!0&&ee.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ba(T,O,$,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ae.intersectsSprite(T)){X&&_e.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);const Ee=G.update(T),De=T.material;De.visible&&m.push(T,Ee,De,$,_e.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ae.intersectsObject(T))){const Ee=G.update(T),De=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_e.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),_e.copy(Ee.boundingSphere.center)),_e.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(De)){const Pe=Ee.groups;for(let ke=0,Ve=Pe.length;ke<Ve;ke++){const Oe=Pe[ke],et=De[Oe.materialIndex];et&&et.visible&&m.push(T,Ee,et,$,_e.z,Oe)}}else De.visible&&m.push(T,Ee,De,$,_e.z,null)}}const he=T.children;for(let Ee=0,De=he.length;Ee<De;Ee++)Ba(he[Ee],O,$,X)}function Sl(T,O,$,X){const k=T.opaque,he=T.transmissive,Ee=T.transparent;h.setupLightsView($),F===!0&&ee.setGlobalState(v.clippingPlanes,$),X&&Y.viewport(R.copy(X)),k.length>0&&Er(k,O,$),he.length>0&&Er(he,O,$),Ee.length>0&&Er(Ee,O,$),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function wl(T,O,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[X.id]===void 0&&(h.state.transmissionRenderTarget[X.id]=new Wi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Mr:On,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const he=h.state.transmissionRenderTarget[X.id],Ee=X.viewport||R;he.setSize(Ee.z*v.transmissionResolutionScale,Ee.w*v.transmissionResolutionScale);const De=v.getRenderTarget(),Pe=v.getActiveCubeFace(),ke=v.getActiveMipmapLevel();v.setRenderTarget(he),v.getClearColor(z),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Ke&&Ce.render($);const Ve=v.toneMapping;v.toneMapping=fi;const Oe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),h.setupLightsView(X),F===!0&&ee.setGlobalState(v.clippingPlanes,X),Er(T,$,X),ge.updateMultisampleRenderTarget(he),ge.updateRenderTargetMipmap(he),J.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ht=0,Pt=O.length;ht<Pt;ht++){const Mt=O[ht],_t=Mt.object,ze=Mt.geometry,At=Mt.material,ot=Mt.group;if(At.side===wn&&_t.layers.test(X.layers)){const an=At.side;At.side=tn,At.needsUpdate=!0,El(_t,$,X,ze,At,ot),At.side=an,At.needsUpdate=!0,et=!0}}et===!0&&(ge.updateMultisampleRenderTarget(he),ge.updateRenderTargetMipmap(he))}v.setRenderTarget(De,Pe,ke),v.setClearColor(z,V),Oe!==void 0&&(X.viewport=Oe),v.toneMapping=Ve}function Er(T,O,$){const X=O.isScene===!0?O.overrideMaterial:null;for(let k=0,he=T.length;k<he;k++){const Ee=T[k],De=Ee.object,Pe=Ee.geometry,ke=Ee.group;let Ve=Ee.material;Ve.allowOverride===!0&&X!==null&&(Ve=X),De.layers.test($.layers)&&El(De,O,$,Pe,Ve,ke)}}function El(T,O,$,X,k,he){T.onBeforeRender(v,O,$,X,k,he),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,O,$,X,T,he),k.transparent===!0&&k.side===wn&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,v.renderBufferDirect($,O,X,k,T,he),k.side=mi,k.needsUpdate=!0,v.renderBufferDirect($,O,X,k,T,he),k.side=wn):v.renderBufferDirect($,O,X,k,T,he),T.onAfterRender(v,O,$,X,k,he)}function Ar(T,O,$){O.isScene!==!0&&(O=Re);const X=oe.get(T),k=h.state.lights,he=h.state.shadowsArray,Ee=k.state.version,De=q.getParameters(T,k.state,he,O,$),Pe=q.getProgramCacheKey(De);let ke=X.programs;X.environment=T.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(T.isMeshStandardMaterial?He:$e).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",ie),ke=new Map,X.programs=ke);let Ve=ke.get(Pe);if(Ve!==void 0){if(X.currentProgram===Ve&&X.lightsStateVersion===Ee)return Tl(T,De),Ve}else De.uniforms=q.getUniforms(T),T.onBeforeCompile(De,v),Ve=q.acquireProgram(De,Pe),ke.set(Pe,Ve),X.uniforms=De.uniforms;const Oe=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),Tl(T,De),X.needsLights=Uf(T),X.lightsStateVersion=Ee,X.needsLights&&(Oe.ambientLightColor.value=k.state.ambient,Oe.lightProbe.value=k.state.probe,Oe.directionalLights.value=k.state.directional,Oe.directionalLightShadows.value=k.state.directionalShadow,Oe.spotLights.value=k.state.spot,Oe.spotLightShadows.value=k.state.spotShadow,Oe.rectAreaLights.value=k.state.rectArea,Oe.ltc_1.value=k.state.rectAreaLTC1,Oe.ltc_2.value=k.state.rectAreaLTC2,Oe.pointLights.value=k.state.point,Oe.pointLightShadows.value=k.state.pointShadow,Oe.hemisphereLights.value=k.state.hemi,Oe.directionalShadowMap.value=k.state.directionalShadowMap,Oe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Oe.spotShadowMap.value=k.state.spotShadowMap,Oe.spotLightMatrix.value=k.state.spotLightMatrix,Oe.spotLightMap.value=k.state.spotLightMap,Oe.pointShadowMap.value=k.state.pointShadowMap,Oe.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ve,X.uniformsList=null,Ve}function Al(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=oa.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Tl(T,O){const $=oe.get(T);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function If(T,O,$,X,k){O.isScene!==!0&&(O=Re),ge.resetTextureUnits();const he=O.fog,Ee=X.isMeshStandardMaterial?O.environment:null,De=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ws,Pe=(X.isMeshStandardMaterial?He:$e).get(X.envMap||Ee),ke=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!$.morphAttributes.position,et=!!$.morphAttributes.normal,ht=!!$.morphAttributes.color;let Pt=fi;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pt=v.toneMapping);const Mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_t=Mt!==void 0?Mt.length:0,ze=oe.get(X),At=h.state.lights;if(F===!0&&(ne===!0||T!==b)){const Yt=T===b&&X.id===M;ee.setState(X,T,Yt)}let ot=!1;X.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==At.state.version||ze.outputColorSpace!==De||k.isBatchedMesh&&ze.batching===!1||!k.isBatchedMesh&&ze.batching===!0||k.isBatchedMesh&&ze.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ze.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ze.instancing===!1||!k.isInstancedMesh&&ze.instancing===!0||k.isSkinnedMesh&&ze.skinning===!1||!k.isSkinnedMesh&&ze.skinning===!0||k.isInstancedMesh&&ze.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ze.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ze.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ze.instancingMorph===!1&&k.morphTexture!==null||ze.envMap!==Pe||X.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ee.numPlanes||ze.numIntersection!==ee.numIntersection)||ze.vertexAlphas!==ke||ze.vertexTangents!==Ve||ze.morphTargets!==Oe||ze.morphNormals!==et||ze.morphColors!==ht||ze.toneMapping!==Pt||ze.morphTargetsCount!==_t)&&(ot=!0):(ot=!0,ze.__version=X.version);let an=ze.currentProgram;ot===!0&&(an=Ar(X,O,k));let Yi=!1,on=!1,ks=!1;const Tt=an.getUniforms(),fn=ze.uniforms;if(Y.useProgram(an.program)&&(Yi=!0,on=!0,ks=!0),X.id!==M&&(M=X.id,on=!0),Yi||b!==T){Y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",T.projectionMatrix),Tt.setValue(I,"viewMatrix",T.matrixWorldInverse);const Qt=Tt.map.cameraPosition;Qt!==void 0&&Qt.setValue(I,ye.setFromMatrixPosition(T.matrixWorld)),se.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,on=!0,ks=!0)}if(k.isSkinnedMesh){Tt.setOptional(I,k,"bindMatrix"),Tt.setOptional(I,k,"bindMatrixInverse");const Yt=k.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Tt.setValue(I,"boneTexture",Yt.boneTexture,ge))}k.isBatchedMesh&&(Tt.setOptional(I,k,"batchingTexture"),Tt.setValue(I,"batchingTexture",k._matricesTexture,ge),Tt.setOptional(I,k,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",k._indirectTexture,ge),Tt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",k._colorsTexture,ge));const pn=$.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&le.update(k,$,an),(on||ze.receiveShadow!==k.receiveShadow)&&(ze.receiveShadow=k.receiveShadow,Tt.setValue(I,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fn.envMap.value=Pe,fn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(fn.envMapIntensity.value=O.environmentIntensity),on&&(Tt.setValue(I,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&Df(fn,ks),he&&X.fog===!0&&ae.refreshFogUniforms(fn,he),ae.refreshMaterialUniforms(fn,X,W,j,h.state.transmissionRenderTarget[T.id]),oa.upload(I,Al(ze),fn,ge)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(oa.upload(I,Al(ze),fn,ge),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(I,"center",k.center),Tt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Tt.setValue(I,"normalMatrix",k.normalMatrix),Tt.setValue(I,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Yt=X.uniformsGroups;for(let Qt=0,Ha=Yt.length;Qt<Ha;Qt++){const yi=Yt[Qt];qe.update(yi,an),qe.bind(yi,an)}}return an}function Df(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Uf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,$){const X=oe.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),oe.get(T.texture).__webglTexture=O,oe.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const $=oe.get(T);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0};const Nf=I.createFramebuffer();this.setRenderTarget=function(T,O=0,$=0){A=T,E=O,C=$;let X=!0,k=null,he=!1,Ee=!1;if(T){const Pe=oe.get(T);if(Pe.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Pe.__webglFramebuffer===void 0)ge.setupRenderTarget(T);else if(Pe.__hasExternalTextures)ge.rebindTextures(T,oe.get(T.texture).__webglTexture,oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Oe=T.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&oe.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(T)}}const ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ee=!0);const Ve=oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?k=Ve[O][$]:k=Ve[O],he=!0):T.samples>0&&ge.useMultisampledRTT(T)===!1?k=oe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[$]:k=Ve,R.copy(T.viewport),D.copy(T.scissor),N=T.scissorTest}else R.copy(K).multiplyScalar(W).floor(),D.copy(H).multiplyScalar(W).floor(),N=pe;if($!==0&&(k=Nf),Y.bindFramebuffer(I.FRAMEBUFFER,k)&&X&&Y.drawBuffers(T,k),Y.viewport(R),Y.scissor(D),Y.setScissorTest(N),he){const Pe=oe.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pe.__webglTexture,$)}else if(Ee){const Pe=O;for(let ke=0;ke<T.textures.length;ke++){const Ve=oe.get(T.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,$,Pe)}}else if(T!==null&&$!==0){const Pe=oe.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pe.__webglTexture,$)}M=-1},this.readRenderTargetPixels=function(T,O,$,X,k,he,Ee,De=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){Y.bindFramebuffer(I.FRAMEBUFFER,Pe);try{const ke=T.textures[De],Ve=ke.format,Oe=ke.type;if(!se.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&$>=0&&$<=T.height-k&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(O,$,X,k,Fe.convert(Ve),Fe.convert(Oe),he))}finally{const ke=A!==null?oe.get(A).__webglFramebuffer:null;Y.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,O,$,X,k,he,Ee,De=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(O>=0&&O<=T.width-X&&$>=0&&$<=T.height-k){Y.bindFramebuffer(I.FRAMEBUFFER,Pe);const ke=T.textures[De],Ve=ke.format,Oe=ke.type;if(!se.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.bufferData(I.PIXEL_PACK_BUFFER,he.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(O,$,X,k,Fe.convert(Ve),Fe.convert(Oe),0);const ht=A!==null?oe.get(A).__webglFramebuffer:null;Y.bindFramebuffer(I.FRAMEBUFFER,ht);const Pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $p(I,Pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,he),I.deleteBuffer(et),I.deleteSync(Pt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,$=0){const X=Math.pow(2,-$),k=Math.floor(T.image.width*X),he=Math.floor(T.image.height*X),Ee=O!==null?O.x:0,De=O!==null?O.y:0;ge.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,Ee,De,k,he),Y.unbindTexture()};const Ff=I.createFramebuffer(),Of=I.createFramebuffer();this.copyTextureToTexture=function(T,O,$=null,X=null,k=0,he=null){he===null&&(k!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=k,k=0):he=0);let Ee,De,Pe,ke,Ve,Oe,et,ht,Pt;const Mt=T.isCompressedTexture?T.mipmaps[he]:T.image;if($!==null)Ee=$.max.x-$.min.x,De=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,Ve=$.min.y,Oe=$.isBox3?$.min.z:0;else{const pn=Math.pow(2,-k);Ee=Math.floor(Mt.width*pn),De=Math.floor(Mt.height*pn),T.isDataArrayTexture?Pe=Mt.depth:T.isData3DTexture?Pe=Math.floor(Mt.depth*pn):Pe=1,ke=0,Ve=0,Oe=0}X!==null?(et=X.x,ht=X.y,Pt=X.z):(et=0,ht=0,Pt=0);const _t=Fe.convert(O.format),ze=Fe.convert(O.type);let At;O.isData3DTexture?(ge.setTexture3D(O,0),At=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ge.setTexture2DArray(O,0),At=I.TEXTURE_2D_ARRAY):(ge.setTexture2D(O,0),At=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const ot=I.getParameter(I.UNPACK_ROW_LENGTH),an=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Yi=I.getParameter(I.UNPACK_SKIP_PIXELS),on=I.getParameter(I.UNPACK_SKIP_ROWS),ks=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);const Tt=T.isDataArrayTexture||T.isData3DTexture,fn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const pn=oe.get(T),Yt=oe.get(O),Qt=oe.get(pn.__renderTarget),Ha=oe.get(Yt.__renderTarget);Y.bindFramebuffer(I.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let yi=0;yi<Pe;yi++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,oe.get(T).__webglTexture,k,Oe+yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,oe.get(O).__webglTexture,he,Pt+yi)),I.blitFramebuffer(ke,Ve,Ee,De,et,ht,Ee,De,I.DEPTH_BUFFER_BIT,I.NEAREST);Y.bindFramebuffer(I.READ_FRAMEBUFFER,null),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||oe.has(T)){const pn=oe.get(T),Yt=oe.get(O);Y.bindFramebuffer(I.READ_FRAMEBUFFER,Ff),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,Of);for(let Qt=0;Qt<Pe;Qt++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pn.__webglTexture,k,Oe+Qt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pn.__webglTexture,k),fn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,he,Pt+Qt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,he),k!==0?I.blitFramebuffer(ke,Ve,Ee,De,et,ht,Ee,De,I.COLOR_BUFFER_BIT,I.NEAREST):fn?I.copyTexSubImage3D(At,he,et,ht,Pt+Qt,ke,Ve,Ee,De):I.copyTexSubImage2D(At,he,et,ht,ke,Ve,Ee,De);Y.bindFramebuffer(I.READ_FRAMEBUFFER,null),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fn?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(At,he,et,ht,Pt,Ee,De,Pe,_t,ze,Mt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(At,he,et,ht,Pt,Ee,De,Pe,_t,Mt.data):I.texSubImage3D(At,he,et,ht,Pt,Ee,De,Pe,_t,ze,Mt):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,he,et,ht,Ee,De,_t,ze,Mt.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,he,et,ht,Mt.width,Mt.height,_t,Mt.data):I.texSubImage2D(I.TEXTURE_2D,he,et,ht,Ee,De,_t,ze,Mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,an),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yi),I.pixelStorei(I.UNPACK_SKIP_ROWS,on),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ks),he===0&&O.generateMipmaps&&I.generateMipmap(At),Y.unbindTexture()},this.copyTextureToTexture3D=function(T,O,$=null,X=null,k=0){return vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,$,X,k)},this.initRenderTarget=function(T){oe.get(T).__webglFramebuffer===void 0&&ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ge.setTextureCube(T,0):T.isData3DTexture?ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ge.setTexture2DArray(T,0):ge.setTexture2D(T,0),Y.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,Y.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const di=(n,e,t,i,s,r)=>({name:n,action:e,next:t,opportunities:1,directDamagePercent:i,movement:s,color:r}),Xx={shieldCharger:{initial:"guard",guardBreak:{pressure:18,hits:3},phases:{guard:di("방어","guard","windup",60,1.5,7714798),windup:di("돌진 준비","charge","recovery",140,5,16753487),recovery:di("회복","recover","guard",130,0,8119486)}},frenzied:{initial:"windup",phases:{windup:di("광란 준비","frenzy","recovery",150,3.5,16744543),recovery:di("회복","recover","windup",125,0,8119486)}},disruptor:{initial:"prepare",phases:{prepare:di("교란 준비","prepareDisruption","disruption",100,1.7,13870591),disruption:di("교란 직전","disrupt","recovery",120,0,16753487),recovery:di("회복","recover","prepare",120,0,8119486)}}},sh={p220:{id:"p220",name:"P220",role:"기본 탄약으로도 안정적인 범용 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:6,firepowerAdjustment:0,ratings:{magazine:"●●○",firepower:"●●●",difficulty:"●"}},m1911:{id:"m1911",name:"M1911 9mm",role:"4발 탄창과 같은 계열의 연속 사격",trait:"familyChain",traitLabel:"같은 계열 연속 탄 · 주효과 +1",traitDetail:"직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:-1,ratings:{magazine:"●●●",firepower:"●●",difficulty:"●●"}},desertEagle:{id:"desertEagle",name:"데저트 이글",role:"고화력 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:1,ratings:{magazine:"●●○",firepower:"●●●●",difficulty:"●●●"}},m500:{id:"m500",name:"S&W M500",role:"4발 고정 · 강한 한 발과 실린더 도박",trait:"cylinder",traitLabel:"실린더 회전 · 첫 탄 주효과 +50%",traitDetail:"장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.",baseMagazineCapacity:4,maximumMagazineCapacity:4,firepowerAdjustment:2,ratings:{magazine:"●●",firepower:"●●●●●",difficulty:"●●●●"}}},kd=Object.keys(sh),Bd=["common","advanced","rare","epic"],qx={common:"일반",advanced:"고급",rare:"희귀",epic:"영웅"},jx={common:65,advanced:35,rare:0,epic:0},Bn=["barrel","muzzle","magazine","optic","rail","grip"],Ts={barrel:"총열",muzzle:"총구",magazine:"탄창",optic:"조준 장치",rail:"전술 레일",grip:"손잡이"};function It(n,e,t,i,s,r,...a){return{id:n,englishName:e,name:t,slot:i,rarity:s,summary:r,modifiers:a,compatibleWeapons:i==="magazine"?kd.filter(o=>o!=="m500"):kd}}const Ye={extendedBarrel:It("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","단일 직접 타격 기본 피해 +3",{kind:"baseDamage",condition:"single",value:3}),matchBarrel:It("matchBarrel","Match Barrel","정밀 총열","barrel","advanced","다단 직접 타격의 2타부터 기본 피해 +2",{kind:"baseDamage",condition:"afterFirst",value:2}),heavyBarrel:It("heavyBarrel","Heavy Barrel","중량 총열","barrel","advanced","다단 직접 타격의 첫 타격 −2, 마지막 타격 +4",{kind:"baseDamage",condition:"firstMulti",value:-2},{kind:"baseDamage",condition:"lastMulti",value:4}),compensator:It("compensator","Compensator","보정기","muzzle","common","턴 종료 시 열 손실 1 감소",{kind:"cooling",value:-1}),muzzleBrake:It("muzzleBrake","Muzzle Brake","제동기","muzzle","advanced","매 턴 두 번째와 네 번째 발사 시 열 +1",{kind:"heatOnShot",positions:[2,4],value:1}),linearCompensator:It("linearCompensator","Linear Compensator","선형 보정기","muzzle","advanced","전투 첫 발사 직전 열 +3",{kind:"openingHeat",value:3}),extendedMagazine:It("extendedMagazine","Extended Magazine","확장 탄창","magazine","common","탄창 용량 +1",{kind:"capacity",value:1}),extraPowerSpringMagazine:It("extraPowerSpringMagazine","Extra-Power Spring Magazine","강화 스프링 탄창","magazine","advanced","양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6",{kind:"baseDamage",condition:"matchingEnds",value:6}),lightweightMagazine:It("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","탄창 3칸 · 양 끝 탄의 첫 타격 +6",{kind:"setCapacity",value:3},{kind:"baseDamage",condition:"edge",value:6}),reflexSight:It("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","매 턴 각 적에게 가하는 첫 직접 타격 +4",{kind:"baseDamage",condition:"firstAgainst",value:4}),pistolScope:It("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3",{kind:"baseDamage",condition:"repeatedTarget",threshold:3,value:3}),microRedDot:It("microRedDot","Micro Red Dot","마이크로 레드닷","optic","common","남은 체력 50% 이하 표적에 첫 타격 +3",{kind:"baseDamage",condition:"lowHealth",threshold:50,value:3}),adjustableIronSight:It("adjustableIronSight","Adjustable Iron Sight","조절식 가늠자","optic","common","남은 체력 80% 이상 표적에 첫 타격 +4",{kind:"baseDamage",condition:"highHealth",threshold:80,value:4}),laserSight:It("laserSight","Laser Sight","레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalLight:It("tacticalLight","Tactical Light","전술 조명","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:It("laserLightModule","Laser-Light Module","레이저·조명 모듈","rail","advanced","취약한 적에게 발동한 충격 전이율 +20%p",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:It("infraredAimingModule","Infrared Aiming Module","적외선 조준 모듈","rail","advanced","기폭 후 폭발치 소모율 −10%p",{kind:"explosionConsumptionPercent",value:-10}),texturedGrip:It("texturedGrip","Textured Grip","텍스처 그립","grip","common","직전과 같은 탄종이면 첫 타격 +3",{kind:"baseDamage",condition:"consecutive",value:3}),ergonomicGrip:It("ergonomicGrip","Ergonomic Grip","인체공학 그립","grip","advanced","후속탄의 직전 피해 계승률 +15%p",{kind:"inheritancePercent",value:15}),rubberGrip:It("rubberGrip","Rubber Grip","고무 그립","grip","common","앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4",{kind:"baseDamage",condition:"alternating",value:4}),slimGrip:It("slimGrip","Slim Grip","슬림 그립","grip","common","상태만 부여한 탄 다음 탄의 첫 타격 +5",{kind:"baseDamage",condition:"afterStatus",value:5})},Fs=Object.keys(Ye),rn=(n,e,t)=>{if(!Object.hasOwn(Ye,n))return!1;const i=Ye[n];return i.compatibleWeapons.includes(e)&&(!t||i.slot===t)},rh=()=>({disabledSlots:{}}),ah=(n,e=rh(),t="p220")=>Bn.flatMap(i=>{const s=n[i];return s&&rn(s,t,i)&&!e.disabledSlots[i]?[s]:[]}),xn=(n,e=rh(),t="p220")=>{const i=sh[t],r=ah(n,e,t).flatMap(a=>Ye[a].modifiers).reduce((a,o)=>o.kind==="setCapacity"?o.value:o.kind==="capacity"?a+o.value:a,i.baseMagazineCapacity);return Math.max(1,Math.min(i.maximumMagazineCapacity,r))},Yx=n=>n.behavior?Xx[n.behavior.archetype].phases[n.behavior.phase]:void 0,Zx={ball:"Ball Round",hollowPoint:"Hollow Point",lowRecoil:"Low-Recoil Round",plusP:"+P Round",relay:"Relay Round",frangible:"Frangible Round",suppression:"Suppression Round",execution:"Execution Round",kickback:"Kickback Round",laceration:"Laceration Round",retreat:"Retreat Round",advance:"Advance Round",mimic:"Mimic Round",explosive:"Explosive Round",highExplosive:"High-Explosive Round",stickyCharge:"Sticky Charge Round",incendiary:"Incendiary Round",highHeat:"High-Heat Round",lowHeat:"Low-Heat Round",accelerant:"Accelerant Round",ignition:"Ignition Round",kindling:"Kindling Round",wounding:"Wounding Round",serrated:"Serrated Round",retreatCutter:"Retreat Cutter",rupture:"Rupture Round",deepCut:"Deep-Cut Round",reopening:"Reopening Round",scar:"Scar Round",flatNose:"Flat Nose",heavy:"Heavy Round",reducedImpact:"Reduced-Impact Round",hammer:"Hammer Round",impactRelay:"Impact Relay Round",resonance:"Resonance Round",alternator:"Alternator Round",bridge:"Bridge Round",afterimage:"Afterimage Round",opening:"Opening Round",finisher:"Finisher Round",core:"Core Round",crosslink:"Crosslink Round",mosaic:"Mosaic Round",focus:"Focus Round",lightLoad:"Light-Load Round",mirror:"Mirror Round"},Hd={ball:{family:"HEALTH",primaryPayload:"firepower"},hollowPoint:{family:"HEALTH",primaryPayload:"firepower"},lowRecoil:{family:"HEALTH",primaryPayload:"firepower"},plusP:{family:"HEALTH",primaryPayload:"firepower"},relay:{family:"HEALTH",primaryPayload:"firepower"},frangible:{family:"HEALTH",primaryPayload:"firepower"},suppression:{family:"HEALTH",primaryPayload:"firepower"},execution:{family:"HEALTH",primaryPayload:"firepower"},kickback:{family:"HEALTH",primaryPayload:"firepower"},laceration:{family:"HEALTH",primaryPayload:"firepower"},retreat:{family:"HEALTH",primaryPayload:"firepower"},advance:{family:"HEALTH",primaryPayload:"firepower"},wounding:{family:"WOUND",primaryPayload:"wound"},serrated:{family:"WOUND",primaryPayload:"wound"},retreatCutter:{family:"WOUND",primaryPayload:"wound"},rupture:{family:"WOUND",primaryPayload:"wound"},deepCut:{family:"WOUND",primaryPayload:"wound"},reopening:{family:"WOUND",primaryPayload:"wound"},scar:{family:"WOUND",primaryPayload:"wound"},explosive:{family:"EXPLOSION",primaryPayload:"explosive"},highExplosive:{family:"EXPLOSION",primaryPayload:"explosive"},stickyCharge:{family:"EXPLOSION",primaryPayload:"explosive"},flatNose:{family:"IMPACT",primaryPayload:"actionShock"},reducedImpact:{family:"IMPACT",primaryPayload:"actionShock"},hammer:{family:"IMPACT",primaryPayload:"actionShock"},impactRelay:{family:"IMPACT",primaryPayload:"actionShock"},resonance:{family:"IMPACT",primaryPayload:"actionShock"},heavy:{family:"IMPACT",primaryPayload:"actionShock"},incendiary:{family:"BURN",primaryPayload:"burn"},highHeat:{family:"BURN",primaryPayload:"burn"},lowHeat:{family:"BURN",primaryPayload:"burn"},accelerant:{family:"BURN",primaryPayload:"burn"},ignition:{family:"BURN",primaryPayload:"burn"},kindling:{family:"BURN",primaryPayload:"firepower"},mimic:{family:"HEALTH",primaryPayload:"firepower"},alternator:{family:"HEALTH",primaryPayload:"firepower"},bridge:{family:"HEALTH",primaryPayload:"firepower"},afterimage:{family:"HEALTH",primaryPayload:"firepower"},opening:{family:"HEALTH",primaryPayload:"firepower"},finisher:{family:"HEALTH",primaryPayload:"firepower"},core:{family:"HEALTH",primaryPayload:"firepower"},crosslink:{family:"HEALTH",primaryPayload:"firepower"},mosaic:{family:"HEALTH",primaryPayload:"firepower"},focus:{family:"HEALTH",primaryPayload:"firepower"},lightLoad:{family:"HEALTH",primaryPayload:"firepower"},mirror:{family:"HEALTH",primaryPayload:"firepower"}},Ge=(n,e,t,i,s,r,a,o=0,c=0,l=1,d={})=>({...Hd[n],primaryEffects:[Hd[n].primaryPayload],category:d.rules?.some(u=>u.layer==="magazine")?"layout":d.rules?.length?"sequence":"direct",layers:["enemy",...new Set(d.rules?.map(u=>u.layer)??[])],rules:[],id:n,name:e,englishName:Zx[n],shortName:t,role:i,rarity:"common",tags:s,color:r,cssColor:`#${r.toString(16).padStart(6,"0")}`,firepower:a,wound:o,explosive:0,burn:0,burnDamage:0,actionShock:c,recoil:l,...d}),wt={ball:Ge("ball","표준탄","표준탄","기준 체력 피해",["health"],14206626,5,0,0,1,{supply:"infinite"}),hollowPoint:Ge("hollowPoint","중공탄","중공탄","현재 체력 10당 피해 +1, 최대 +3",["health"],16747681,3,0,0,1,{healthScale:{divisor:10,cap:3}}),lowRecoil:Ge("lowRecoil","저반동탄","저반동","기본 화력 3",["health"],10733262,3,0,0,0),plusP:Ge("plusP","고압탄","고압탄","높은 피해 · 반동 3",["health"],15310949,8,0,0,3),relay:Ge("relay","연계탄","연계탄","바로 다음 탄 화력 +4",["health"],13613550,2,0,0,0,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"firepower",mode:"add",amount:4}}]}),frangible:Ge("frangible","파쇄탄","파쇄","취약한 적에게 피해 +2",["health"],15833773,4,0,0,1,{vulnerableBonus:2}),suppression:Ge("suppression","제압탄","제압","충격으로 다음 행동이 중단될 적에게 피해 +3",["health"],9221324,3,0,0,1,{suppressedBonus:3}),execution:Ge("execution","처형탄","처형","체력 30% 이하 적에게 피해 +4",["health"],15104119,3,0,0,1,{execution:{percent:30,bonus:4}}),kickback:Ge("kickback","반동탄","반동탄","기본 화력 2",["health"],16168813,2,0,0,0),laceration:Ge("laceration","열상탄","열상","기본 화력 5 · 취약 대상 체력 피해 +100%",["health"],15038874,5,0,0,1,{vulnerableDamagePercentBonus:50}),retreat:Ge("retreat","후퇴탄","후퇴","현재 거리에서 사격 후 2m 후퇴",["health"],10274978,3,0,0,1,{moveAfter:2}),advance:Ge("advance","돌진탄","돌진탄","2m 전진한 거리에서 강한 사격",["health"],14982003,6,0,0,2,{moveBefore:-2}),wounding:Ge("wounding","절개탄","절개탄","피해 2 · 상처 +3 · 임계치 도달 시 취약",["wound"],14977961,2,3),serrated:Ge("serrated","톱니탄","톱니","피해 2 · 상처 +5 · 반동 3",["wound"],13593229,2,5,0,3),retreatCutter:Ge("retreatCutter","후퇴 절개탄","후퇴 절개","피해 1 · 상처 +2 · 사격 후 2m 후퇴",["wound"],10714012,1,2,0,1,{moveAfter:2}),rupture:Ge("rupture","파열탄","파열탄","이 탄으로 취약 발동 시 추가 피해 4",["wound"],13920653,2,3,0,1,{vulnerableTriggerDamage:4}),deepCut:Ge("deepCut","심부 절개탄","심부 절개","이 탄으로 취약 발동 시 지속시간 +1턴",["wound"],11823772,2,3,0,1,{vulnerableExtraTurns:1}),reopening:Ge("reopening","재개방탄","재개방탄","사격 시작 시 취약 상태인 표적에게 상처 +3",["wound"],15833275,2,3,0,1,{vulnerableWoundBonus:3}),scar:Ge("scar","흉터탄","흉터탄","이 탄으로 취약 발동 시 초과분에 더해 상처 최대 2 보존 · 임계치 미만 유지",["wound"],12226206,2,3,0,1,{woundRetention:2}),explosive:Ge("explosive","폭발탄","폭발탄","폭발 +2 · 충격 탄약 명중 시 전량 기폭",["explosive"],16753485,3,0,0,1,{explosive:2}),highExplosive:Ge("highExplosive","고폭탄","고폭탄","폭발 +3 · 높은 화력과 반동 · 충격 탄약으로 기폭",["explosive"],16740669,4,0,0,3,{explosive:3}),stickyCharge:Ge("stickyCharge","접착폭약탄","접착폭약탄","폭발 +4 · 낮은 화력 · 충격 탄약으로 기폭",["explosive"],16764259,1,0,0,2,{explosive:4}),flatNose:Ge("flatNose","평두탄","평두","충격 +4",["impact"],7399122,1,0,4),reducedImpact:Ge("reducedImpact","저충격탄","저충격탄","충격 +2 · 반동 없음",["impact"],11000015,1,0,2,0),hammer:Ge("hammer","강타탄","강타탄","충격 +6 · 반동 3",["impact"],4834483,1,0,6,3),impactRelay:Ge("impactRelay","연쇄충격탄","연쇄충격","바로 다음 탄 충격 +3 · 충격 없는 탄도 적용",["impact"],8635903,1,0,1,1,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"actionShock",mode:"add",amount:3}}]}),resonance:Ge("resonance","충격증폭탄","충격증폭탄","충격 +2 · 현재 충격 2당 추가 +1, 추가 최대 +4",["impact"],11319295,1,0,2,1,{shockScale:{divisor:2,cap:4}}),heavy:Ge("heavy","중량탄","중량","피해 3 · 충격 +2 · 반동 2",["impact","health"],13145599,3,0,2,2,{primaryEffects:["firepower","actionShock"]}),incendiary:Ge("incendiary","소이탄","소이탄","일반 화상 피해",["burn"],16750927,3,0,0,1,{burn:8,burnDamage:2}),highHeat:Ge("highHeat","고열탄","고열탄","고반동 강한 화상 피해",["burn"],16737086,2,0,0,3,{rarity:"uncommon",burn:12,burnDamage:3}),lowHeat:Ge("lowHeat","저열탄","저열탄","저반동 약한 화상 피해",["burn"],16761981,2,0,0,0,{burn:4,burnDamage:1}),accelerant:Ge("accelerant","연소촉진탄","연소촉진","바로 다음 탄 화상 축적 +50% · 소수점 버림",["burn"],15382622,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"burn",mode:"percent",amount:50}}]}),ignition:Ge("ignition","점화탄","점화탄","낮은 피해, 누적 화상이 높을수록 강한 화상 피해",["burn"],16091223,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,burnScalePercent:50}),kindling:Ge("kindling","발화탄","발화탄","점화 상태 추가 피해",["burn"],16765048,3,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,ignitedBonus:3}),mimic:Ge("mimic","복사탄","복사탄","직전 탄의 계산된 주효과를 100% 복사 · 첫 발은 효과 없음",["health"],13087214,0,0,0,1,{rarity:"uncommon",rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"copyPrevious",percent:100}}]}),alternator:Ge("alternator","교차탄","교차탄","직전 탄과 다른 계열이면 화력 +4",["health"],9551836,2,0,0,1,{rules:[{layer:"ammo",condition:{type:"previousFamily",relation:"different"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),bridge:Ge("bridge","매개탄","매개탄","직전·다음 탄의 계열이 다르면 다음 탄 주효과 +50% · 소수점 버림",["health"],11385817,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"bridgeDifferent"},action:{type:"next",target:"primary",mode:"percent",amount:50}}]}),afterimage:Ge("afterimage","잔향탄","잔향탄","화력 1 + 직전 탄 주효과 50% 재발동 · 소수점 버림",["health"],11904713,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"replayPrevious",percent:50}}]}),opening:Ge("opening","초탄","초탄","첫 장전 칸이면 화력 +3",["health"],15454101,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"first"},action:{type:"self",target:"primary",mode:"add",amount:3}}]}),finisher:Ge("finisher","종결탄","종결탄","마지막 장전 칸이면 화력 +4",["health"],15314574,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"last"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),core:Ge("core","중심탄","중심탄","첫·마지막 장전 칸이 아니면 화력 +2",["health"],13551781,4,0,0,1,{rules:[{layer:"magazine",condition:{type:"interior"},action:{type:"self",target:"primary",mode:"add",amount:2}}]}),crosslink:Ge("crosslink","교차배열탄","교차배열","양옆 장전 탄의 계열이 다르면 화력 +4",["health"],9360063,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"adjacentDifferent"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),mosaic:Ge("mosaic","혼합탄","혼합탄","장전 계열 수 −1만큼 화력 증가 · 최대 +4",["health"],13673683,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"familyDiversity"},scaleBy:"extraFamilies",action:{type:"self",target:"primary",mode:"add",amount:1}}]}),focus:Ge("focus","집중탄","집중탄","모든 장전 탄이 같은 계열이면 화력 +4",["health"],11452129,2,0,0,1,{rules:[{layer:"magazine",condition:{type:"monoFamily"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),lightLoad:Ge("lightLoad","경량장전탄","경량장전","빈 칸마다 화력 +2 · 장탄수를 줄일수록 강화",["health"],12112828,4,0,0,0,{rules:[{layer:"magazine",condition:{type:"emptySlots"},scaleBy:"emptySlots",action:{type:"self",target:"primary",mode:"add",amount:2}}]}),mirror:Ge("mirror","대칭탄","대칭탄","장전 순서 반대편 탄이 같은 계열이면 화력 +3 · 자기 자신 제외",["health"],11194074,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"symmetricSame"},action:{type:"self",target:"primary",mode:"add",amount:3}}]})},oh={muted:!1,volume:.65},Jx=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:oh.volume));class Kx{context;masterGain;preferences={...oh};active=!0;activityRevision=0;unavailable=!1;prepare(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();e&&this.resumeContext(e)}setPreferences(e){this.preferences={muted:e.muted,volume:Jx(e.volume)},this.applyMasterGain()}setActive(e){this.active=e;const t=++this.activityRevision,i=this.context;i&&(e?!this.preferences.muted&&this.preferences.volume>0&&this.resumeContext(i):(this.applyMasterGain(!0),i.state==="running"&&i.suspend().then(()=>{this.active&&t!==this.activityRevision&&this.resumeContext(i)}).catch(()=>{})))}insertRound(e,t){this.tone(430+wt[e].wound*16+t*18,.045,.045,"square"),this.tone(180,.028,.025,"triangle",.022)}magazineSeat(){this.noise(.055,.05,760),this.tone(145,.07,.08,"square"),this.tone(520,.035,.035,"triangle",.045)}magazineRelease(){this.tone(185,.04,.05,"square"),this.noise(.075,.035,620,.025)}slidePull(){this.noise(.13,.035,980),this.tone(165,.1,.04,"sawtooth")}slideRelease(){this.noise(.045,.06,1250),this.tone(245,.055,.075,"square"),this.tone(720,.025,.028,"triangle",.025)}shot(e){const t=wt[e];this.noise(t.recoil>=3?.16:.12,t.recoil>=3?.16:.135,t.actionShock>0?1800:1250),this.tone(108-t.recoil*10,.11,.09,"sawtooth"),t.actionShock>0&&this.tone(880,.055,.025,"sine",.015)}explosion(){this.noise(.3,.18,550),this.tone(70,.24,.12,"sine")}impact(e){wt[e].recoil>=3?(this.noise(.09,.065,2100),this.tone(285,.06,.035,"square")):this.tone(wt[e].actionShock>0?390:310,.045,.035,"triangle")}growl(){this.tone(72,.18,.024,"sawtooth")}death(){this.noise(.24,.04,480),this.tone(105,.35,.045,"sawtooth"),this.tone(62,.42,.035,"square",.13)}getContext(){if(!(this.unavailable||typeof AudioContext>"u"))try{return this.context??=new AudioContext,this.masterGain||(this.masterGain=this.context.createGain(),this.masterGain.connect(this.context.destination)),this.applyMasterGain(!0),this.context}catch{this.unavailable=!0;return}}tone(e,t,i,s,r=0){const a=this.getPlayableContext();if(!a)return;const o=a.currentTime+r,c=a.createOscillator(),l=a.createGain();c.type=s,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(40,e*.72),o+t),l.gain.setValueAtTime(Math.max(i,.001),o),l.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(l).connect(this.masterGain),c.start(o),c.stop(o+t)}noise(e,t,i,s=0){const r=this.getPlayableContext();if(!r)return;const a=Math.max(1,Math.floor(r.sampleRate*e)),o=r.createBuffer(1,a,r.sampleRate),c=o.getChannelData(0);for(let f=0;f<a;f+=1)c[f]=(Math.random()*2-1)*Math.pow(1-f/a,2.4);const l=r.createBufferSource(),d=r.createBiquadFilter(),u=r.createGain();d.type="lowpass",d.frequency.value=i,u.gain.value=t,l.buffer=o,l.connect(d).connect(u).connect(this.masterGain),l.start(r.currentTime+s)}getPlayableContext(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();if(!(!e||e.state!=="running"))return e}applyMasterGain(e=!1){if(!this.masterGain||!this.context)return;const t=this.active&&!this.preferences.muted?this.preferences.volume:0,i=this.context.currentTime;this.masterGain.gain.cancelScheduledValues(i),e?this.masterGain.gain.setValueAtTime(t,i):this.masterGain.gain.setTargetAtTime(t,i,.025)}resumeContext(e){!this.active||this.preferences.muted||this.preferences.volume===0||e.state!=="suspended"||e.resume().then(()=>this.applyMasterGain()).catch(()=>{})}}const Qx=.5,ey=2,ty={speed:1},ny=n=>Math.min(ey,Math.max(Qx,Number.isFinite(n)?n:ty.speed)),ft={weaponReloadTransition:280,magazinePresent:210,roundInsert:210,roundSettle:55,magazineInspectMove:240,magazineInspectHold:560,magazineApproach:360,magazineSeat:210,magazineSeatingPause:90,slidePull:180,slideHold:65,slideRelease:135,chamberCheckMove:150,chamberCheckHold:105,chamberCheckReturn:170,roughAim:280,preciseAim:220,shotTravel:185,shotSettle:120,reacquireBase:170,reacquirePerRecoil:45,hitReaction:145,impact:170,magazineRelease:95,magazineDiscard:360,advance:600,death:650,spawn:480},qn={magazineApproachDistance:.72,slideTravel:.34,chamberCheckSlideTravel:.04,weaponRecoil:.19,cameraShake:.032,hitLean:.11},Ht={smokePoolSize:6,smokeLifetime:900,smokeInitialScale:.15,smokeExpansion:1.05,smokeInitialOpacity:.5,smokeFadeDelay:.2,smokeMuzzleOffset:.16,smokeForwardSpeed:.42,smokeUpSpeed:.38,smokeOutwardSpeed:.16,casingPoolSize:6,casingLifetime:950,casingScale:.78,casingGravity:2.8,casingUpSpeed:1.05,casingOutwardSpeed:1.2},iy={interpolationSpeed:9,tintColor:16738120,emissiveColor:16730140,maxEmissiveIntensity:1.1,stops:[[0,0,0],[25,.22,.08],[50,.4,.23],[100,.64,.56],[150,.8,1]]},sy=n=>{if(!Number.isFinite(n)||n<0)throw new Error("재조준 시간에는 0 이상의 연출 강도이 필요합니다.");return Math.round(ft.reacquireBase+n*ft.reacquirePerRecoil)},ds={portraitMaxWidth:600,portraitMinAspectRatio:1.2,tabletPortraitMaxWidth:900,tabletLandscapeMaxWidth:1220,tabletLandscapeMinHeight:650,compactLandscapeMaxHeight:500},ch=(n,e)=>{const t=Math.max(n,1),i=Math.max(e,1),s=t>i;return t<=ds.portraitMaxWidth&&i/t>=ds.portraitMinAspectRatio?"portrait":i<=ds.compactLandscapeMaxHeight&&s?"compact-landscape":!s&&t<=ds.tabletPortraitMaxWidth?"tablet-portrait":s&&t<=ds.tabletLandscapeMaxWidth&&i>=ds.tabletLandscapeMinHeight?"tablet-landscape":"desktop"},ry=()=>({width:window.visualViewport?.width??window.innerWidth,height:window.visualViewport?.height??window.innerHeight}),lh={weaponRest:{x:.66,y:.92},weaponInsertion:{x:.65,y:.92},weaponAim:{x:.66,y:.92},magazineLoad:{x:.32,y:.92},magazineInspect:{x:.35,y:.92}},ay=(n,e,t)=>{const i=t.x*2-1,s=1-t.y*2,r=new vt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,a=r[0]-i*r[3],o=r[4]-i*r[7],c=(r[8]-i*r[11])*n.z+r[12]-i*r[15],l=r[1]-s*r[3],d=r[5]-s*r[7],u=(r[9]-s*r[11])*n.z+r[13]-s*r[15],f=a*d-l*o;return Math.abs(f)<Number.EPSILON||(n.x=(-c*d+o*u)/f,n.y=(-a*u+c*l)/f),n},oy=(n,e,t,i,s,r=lh)=>{const a=(p,g,_,m,h)=>{const x=m.clone().multiplyScalar(_).applyQuaternion(g).add(p),y=ay(x.clone(),e,h);p.add(y.sub(x))},o=new it().setFromEuler(new Et(-.02,-.04,-.08)),c=new it().setFromEuler(new Et(-.02,-.04,-.08)),l=new it().setFromEuler(new Et(-.04,.02,-.12)),d=new it().setFromEuler(new Et(.015,-.08,.035)),u=n.pistolScale*n.insertionScaleFactor;a(n.weaponRest,o,n.pistolScale,t,r.weaponRest),a(n.weaponInsertion,c,u,t,r.weaponInsertion);let f=bc(n.weaponAim,s);return a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),f=bc(n.weaponAim,s),a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),a(n.magazineLoad,l,n.magazineScale,i,r.magazineLoad),a(n.magazineInspect,d,n.magazineScale,i,r.magazineInspect),n},Vd=(n,e,t)=>{const i=n>=900&&n<=1220&&e>=420&&e<=620,s=t??(n<=600?"portrait":i?"tablet-landscape":ch(n,e));return s==="portrait"?{mode:s,weaponRest:new P(.5,1.65,3.72),weaponInsertion:new P(.58,1.82,3.48),weaponAim:new P(.82,1.55,3.62),magazineLoad:new P(-.56,2.08,4.04),magazineInspect:new P(-.48,2.3,3.98),pistolScale:.5,magazineScale:.72,cartridgeScale:.88,insertionScaleFactor:.85,cameraFov:48,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.55,-4.4)}:s==="tablet-portrait"?{mode:s,weaponRest:new P(.78,1.38,3.65),weaponInsertion:new P(.82,1.58,3.42),weaponAim:new P(.98,1.16,3.52),magazineLoad:new P(-.88,1.72,4.04),magazineInspect:new P(-.72,1.86,3.98),pistolScale:.68,magazineScale:.86,cartridgeScale:.96,insertionScaleFactor:.82,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.48,-4.4)}:s==="compact-landscape"?{mode:s,weaponRest:new P(1,1.12,3.65),weaponInsertion:new P(.92,1.4,3.38),weaponAim:new P(1,1.12,3.58),magazineLoad:new P(-.72,2.18,4.04),magazineInspect:new P(-.58,2.32,3.98),pistolScale:.82,magazineScale:.82,cartridgeScale:1.04,insertionScaleFactor:.78,cameraFov:46,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}:s==="tablet-landscape"?{mode:s,weaponRest:new P(1.05,.78,3.45),weaponInsertion:new P(1.18,1.12,3.22),weaponAim:new P(1.12,.84,3.4),magazineLoad:new P(-1.28,1.12,4.04),magazineInspect:new P(-1.05,1.27,3.98),pistolScale:.84,magazineScale:.92,cartridgeScale:1.04,insertionScaleFactor:.84,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.36,-4.4)}:{mode:s,weaponRest:new P(1.05,1.55,3.62),weaponInsertion:new P(.95,1.45,3.35),weaponAim:new P(1.15,.95,3.56),magazineLoad:new P(-1.08,1.5,4.04),magazineInspect:new P(-.88,1.62,3.98),pistolScale:.78,magazineScale:1,cartridgeScale:1.12,insertionScaleFactor:.85,cameraFov:43,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}},gn=(n,e,t=e.weaponAim)=>n.set(rt.clamp(n.x,Math.min(e.weaponRest.x,t.x)-.18,Math.max(e.weaponRest.x,t.x)+.18),rt.clamp(n.y,Math.min(e.weaponRest.y,t.y)-.3,Math.max(e.weaponRest.y,t.y)+.3),rt.clamp(n.z,Math.min(e.weaponRest.z,t.z)-.35,Math.max(e.weaponRest.z,t.z)+.35)),bc=(n,e)=>{const t=e.clone().sub(n).normalize(),i=Math.abs(t.y)>.98?new P(0,0,1):new P(0,1,0),s=t.clone().cross(i).normalize(),r=s.clone().cross(t).normalize(),a=new vt().makeBasis(t,r,s);return new it().setFromRotationMatrix(a)},We=(n,e,t=!0)=>{const i=new tt(n,e);return i.castShadow=t,i},cy=()=>{const n=new at;n.name="pistolRoot",n.userData.weapon="P220";const e=new St;e.name="pistolStageAnchor",e.position.set(-.46,-.92,0),n.add(e);const t=new at,i=new st({color:3159607,roughness:.45,metalness:.66}),s=new st({color:8687758,roughness:.27,metalness:.82}),r=new st({color:1054228,roughness:.34,metalness:.72}),a=new st({color:1185814,roughness:.87,metalness:.05}),o=We(new ct(1.28,.24,.42),i);o.position.set(.18,.22,0),n.add(o);const c=We(new ct(.58,.2,.38),i);c.position.set(.7,.06,0),n.add(c);for(let z=0;z<3;z+=1){const V=We(new ct(.065,.06,.42),r);V.position.set(.54+z*.16,-.065,0),n.add(V)}const l=We(new ct(.12,.19,.12),r);l.position.set(-.66,.53,0),l.rotation.z=-.35,n.add(l);for(const z of[-.24,.24]){const V=We(new ct(.22,.045,.04),r);V.position.set(-.24,.25,z),n.add(V)}const d=new at;d.name="pistolGrip",d.position.set(-.28,.08,0),d.rotation.z=-.18;const u=.98,f=We(new ct(.48,u,.4),a);f.name="pistolGripBody",f.position.y=-.48,d.add(f);for(const z of[-.211,.211]){const V=We(new ct(.34,.72,.025),i,!1);V.position.set(-.015,-.48,z),d.add(V);for(let B=0;B<5;B+=1){const j=We(new ct(.26,.016,.018),r,!1);j.position.set(-.015,-.73+B*.12,z+Math.sign(z)*.018),d.add(j)}}const p=new St;p.name="magazineSeatAnchor",p.position.set(0,.32,0),d.add(p),n.add(d);const g=We(new pi(.24,.035,7,18,Math.PI*1.16),i);g.position.set(.28,-.04,0),g.rotation.set(0,0,Math.PI*.95),n.add(g);const _=We(new pi(.095,.024,6,12,Math.PI*.72),r);_.position.set(.22,-.04,0),_.rotation.set(0,0,-.2),n.add(_);const m=new Gu;m.moveTo(-.79,-.185),m.lineTo(.79,-.185),m.lineTo(.79,.09),m.lineTo(.65,.185),m.lineTo(-.69,.185),m.lineTo(-.79,.08),m.closePath();const h=new el(m,{depth:.4,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1});h.translate(0,0,-.2);const x=We(h,s);x.position.set(.2,.48,0),t.add(x);const y=We(new ct(1.28,.08,.32),s);y.position.set(.07,.69,0),t.add(y);const v=We(new ct(.46,.012,.31),r,!1);v.name="chamberWindow",v.position.set(.23,.742,.04),t.add(v);for(const z of[-.126,.206]){const V=We(new ct(.47,.018,.018),s,!1);V.position.set(.23,.749,z),t.add(V)}const S=new St;S.name="chamberRoundSeat",S.position.set(.23,.752,.05),n.add(S);const E=new St;E.name="ejectionPort",E.position.set(.23,.67,.25),t.add(E);for(let z=0;z<5;z+=1){const V=We(new ct(.025,.24,.475),r,!1);V.position.set(-.42+z*.07,.48,0),V.rotation.z=-.15,t.add(V)}const C=We(new ct(.08,.1,.08),r);C.position.set(.88,.77,0);const A=We(new ct(.12,.1,.26),r);A.position.set(-.53,.77,0),t.add(C,A),n.add(t);const M=We(new jt(.095,.095,1.4,16),r);M.rotation.z=Math.PI/2,M.position.set(.36,.48,0),n.add(M);const b=We(new pi(.098,.026,8,16),s);b.position.set(1.01,.48,0),b.rotation.y=Math.PI/2,n.add(b);const R=new St;R.name="muzzle",R.position.set(1.13,.48,0),n.add(R);const D={barrel:new at,muzzle:new at,magazine:new at,optic:new at,rail:new at,grip:new at};return D.barrel.name="attachmentSocketBarrel",D.barrel.position.set(.83,.48,0),D.muzzle.name="attachmentSocketMuzzle",D.muzzle.position.set(1.08,.48,0),D.magazine.name="attachmentSocketMagazine",D.magazine.position.set(0,-.99,0),D.optic.name="attachmentSocketOptic",D.optic.position.set(-.29,.74,0),D.rail.name="attachmentSocketRail",D.rail.position.set(.68,-.18,0),D.grip.name="attachmentSocketGrip",D.grip.position.set(0,-.48,0),n.add(D.barrel,D.muzzle,D.rail),t.add(D.optic),d.add(D.magazine,D.grip),{root:n,materials:[i,s,r,a],stageAnchor:e,grip:d,gripBody:f,slide:t,muzzle:R,magazineSeatAnchor:p,ejectionPort:E,chamberRoundSeat:S,attachmentSockets:D}},ly=n=>{const e=new at;e.name=`attachment-${n}`;const t=Ye[n],i=t.rarity==="advanced",s=new st({color:1581088,roughness:.45,metalness:.65}),r=new st({color:8227207,roughness:.3,metalness:.8}),a=new st({color:198149,roughness:1}),o=new st({color:12446034,emissive:7646229,emissiveIntensity:.6}),c=(l,d,u,f,p,g,_=s)=>{const m=We(new ct(l,d,u),_);return m.position.set(f,p,g),e.add(m),m};if(t.slot==="barrel"){const l=We(new jt(.105,.105,.45,16),r);l.rotation.z=Math.PI/2,l.position.x=.15,e.add(l)}else if(t.slot==="muzzle"){const l=i?.38:.23;c(l,.26,.33,l/2,0,0,r);const d=We(new ir(.092,16),a);d.rotation.y=Math.PI/2,d.position.x=l+.001,e.add(d);for(let u=0;u<(i?2:1);u+=1){const f=.1+u*.16;c(.075,.015,.23,f,.133,0,a);for(const p of[-1,1])c(.075,.09,.012,f,.035,p*.17,a)}}else if(t.slot==="magazine"){const l=i?.32:.12;if(c(.48,l,.38,0,-l/2,0,i?r:s),c(.54,.055,.42,0,-l,0),i)for(const d of[-1,1])c(.06,.17,.009,0,-.15,d*.196,a)}else if(t.slot==="optic"&&n!=="pistolScope")c(.12,.04,.17,1.17,.02,0),c(.075,.12,.09,1.17,.08,0,o);else if(n==="pistolScope"){c(.36,.055,.32,0,.025,0);for(const l of[-1,1])c(.09,.27,.038,.025,.18,l*.15,r);c(.09,.04,.34,.025,.32,0,r),c(.016,.23,.26,.025,.18,0,new st({color:7789256,transparent:!0,opacity:.36,metalness:.1,roughness:.1})),c(.08,.007,.018,.025,.19,0,o),c(.1,.09,.07,-.05,.085,.18)}else if(t.slot==="rail"){if(c(i?.44:.32,i?.23:.14,i?.31:.22,0,-.02,0),n!=="tacticalLight"){const l=We(new ir(.035,12),new Lt({color:15880266}));l.rotation.y=Math.PI/2,l.position.set(i?.225:.165,-.04,i?.09:0),e.add(l)}if(n!=="laserSight"){const l=We(new jt(.075,.075,.09,12),r);l.rotation.z=Math.PI/2,l.position.set(.23,-.02,-.055),e.add(l);const d=We(new ir(.059,12),new Lt({color:15330507}));d.rotation.y=Math.PI/2,d.position.set(.28,-.02,-.055),e.add(d)}}else if(t.slot==="grip"){const l=new st({color:i?8485217:3160885,roughness:.95,metalness:0});for(const d of[-1,1]){c(.38,.77,.035,-.015,0,d*.236,l);for(let u=0;u<7;u+=1){const f=c(.29,.014,.01,-.015,-.3+u*.1,d*.26);i&&(f.rotation.z=.35,c(.29,.014,.01,-.015,-.3+u*.1,d*.263).rotation.z=-.35)}for(const u of[-.3,.3]){const f=We(new jt(.025,.025,.015,8),r);f.rotation.x=Math.PI/2,f.position.set(-.015,u,d*.275),e.add(f)}}}return e},dy=()=>{const n=new at;n.name="magazineRoot";const e=new St;e.name="magazineStageAnchor",e.position.set(0,-.7,0),n.add(e);const t=new St,i=new at,s=[],r=new st({color:3160374,roughness:.42,metalness:.7}),a=new st({color:1120021,roughness:.5,metalness:.62}),o=new st({color:593164,roughness:.7,metalness:.45}),c=1.08,l=We(new ct(.46,c,.34),r);l.name="magazineBody",l.position.y=-.02,n.add(l),t.name="magazineInsertAnchor",t.position.set(0,.655,0),n.add(t);const d=We(new ct(.3,.89,.018),a,!1);d.position.set(0,-.02,.18),n.add(d);for(let m=0;m<6;m+=1){const h=.35-m*.14,x=We(new ki(.045,.09,4,8),o,!1);x.scale.set(1,1,.22),x.position.set(0,h,.205);const y=We(new ki(.027,.058,4,8),new st({color:16777215,roughness:.32,metalness:.2,emissive:1118481}),!1);y.scale.set(1,1,.2),y.position.set(0,h,.224),y.visible=!1,s.push(y),i.add(x,y)}const u=We(new ct(.18,.12,.36),a);u.position.set(-.14,.58,0),u.rotation.z=-.18;const f=u.clone();f.position.x=.14,f.rotation.z=.18;const p=We(new ct(.56,.13,.42),a);p.name="magazineBasePlate",p.position.y=-.61;const g=We(new ct(.4,.025,.32),r,!1);g.position.y=-.69;const _=new at;return _.name="magazineFeedEnd",_.add(u,f),n.add(i,_,p,g),{root:n,stageAnchor:e,body:l,feedEnd:_,basePlate:p,magazineInsertAnchor:t,roundDisplay:i,witnessRounds:s}},dh=()=>{const n=new at,e=new st({color:7374179,roughness:.94,emissive:528650}),t=new st({color:4545347,roughness:1}),i=new st({color:3163196,roughness:1}),s=new st({color:1383449,roughness:1}),r=new st({color:9612107,roughness:.8,emissive:1384454,emissiveIntensity:.2}),a=We(new ct(.68,.38,.43),s);a.position.y=.12,n.add(a);const o=We(new ki(.48,.78,6,10),i);o.name="body",o.position.y=.85,o.scale.set(1,1,.7),n.add(o);const c=We(new ct(.52,.18,.025),r,!1);c.position.set(.08,.88,.36),c.rotation.z=-.15,n.add(c);const l=new at;l.position.set(.08,1.69,.03),l.rotation.z=-.08;const d=We(new Xi(.4,1),e);d.scale.set(.86,1.08,.9),l.add(d);const u=We(new ct(.31,.19,.31),t);u.position.set(.02,-.28,.06),l.add(u);const f=new Lt({color:13303642});for(const y of[-.13,.13]){const v=We(new Jn(.035,6,5),f,!1);v.position.set(y,.06,.35),l.add(v)}n.add(l);const p=(y,v)=>{const S=new at;S.position.set(y*(v?.5:.24),v?1.18:.04,0);const E=We(new ki(v?.12:.16,v?.58:.68,5,7),v?e:s);E.position.y=v?-.38:-.46,E.rotation.z=v?y*.1:0,S.add(E);const C=We(new ki(v?.105:.14,v?.52:.62,5,7),v?t:s);return C.position.set(v?y*.08:0,v?-.84:-.97,v?.12:0),C.rotation.z=v?y*-.18:0,S.add(C),S},g=p(-1,!0),_=p(1,!0);g.rotation.x=.9,_.rotation.x=1.05;const m=p(-1,!1),h=p(1,!1);n.add(g,_,m,h);const x=We(new pi(.58,.035,7,28),new Lt({color:16738632,transparent:!0,opacity:.82}),!1);return x.name="specialThreatHalo",x.position.set(.08,1.72,-.18),x.visible=!1,n.add(x),{root:n,torso:o,head:l,leftArm:g,rightArm:_,leftLeg:m,rightLeg:h,threatHalo:x}},Gd=(n,e=1)=>{const t=new at;t.scale.setScalar(e);const i=new st({color:13215062,roughness:.32,metalness:.78}),s=wt[n],r=new st({color:s.color,roughness:.4,metalness:.26,emissive:s.color,emissiveIntensity:s.wound>0?.15:.05}),a=We(new jt(.055,.058,.27,10),i),o=We(new jt(.064,.064,.025,10),i);o.position.y=-.145;const c=We(new Jc(.055,.14,10),r);c.position.y=.205,t.add(a,o,c);const l=Object.fromEntries(Object.keys(wt).map((d,u)=>[d,u%4]));for(let d=0;d<l[n];d+=1){const u=We(new pi(.059,.008,5,10),r,!1);u.rotation.x=Math.PI/2,u.position.y=.09-d*.045,t.add(u)}return t.userData.ammoType=n,t},{stops:ca,interpolationSpeed:uy,tintColor:hy,emissiveColor:fy,maxEmissiveIntensity:py}=iy,my=ca.at(-1)[0];class gy{surfaces;glow=new Qe(fy);target=0;displayed=0;constructor(e){this.surfaces=e.map(t=>{const{color:i,emissive:s,emissiveIntensity:r}=t,a=Math.max(i.r,i.g,i.b);return{material:t,color:i.clone(),emissive:s.clone(),emissiveIntensity:r,tint:new Qe(hy).multiplyScalar(.12+a),glowStrength:.32+a}})}setHeat(e,t=!1){this.target=Math.min(e,my),t&&this.apply(this.target)}update(e){if(this.displayed===this.target)return;const t=rt.damp(this.displayed,this.target,uy,e);this.apply(Math.abs(t-this.target)<.001?this.target:t)}apply(e){if(this.displayed=e,e===0){for(const{material:f,color:p,emissive:g,emissiveIntensity:_}of this.surfaces)f.color.copy(p),f.emissive.copy(g),f.emissiveIntensity=_;return}const t=ca.findIndex(f=>e<=f[0]),[i,s,r]=ca[t-1],[a,o,c]=ca[t],l=(e-i)/(a-i),d=rt.lerp(s,o,l),u=rt.lerp(r,c,l)*py;for(const{material:f,color:p,emissive:g,emissiveIntensity:_,tint:m,glowStrength:h}of this.surfaces){f.color.copy(p).lerp(m,d);const x=u*h;f.emissive.setRGB(g.r*_+this.glow.r*x,g.g*_+this.glow.g*x,g.b*_+this.glow.b*x),f.emissiveIntensity=1}}}const vy={remnant:[5268814,12297339,12445787],pouncer:[7690060,13868402,16755801],rambeast:[5333355,12238001,7463146],burstSac:[7487812,14975586,16759366],artillery:[3624784,10136442,11990137],broodmother:[4800344,12031128,16755350],colossus:[4147788,13157283,14917202]};function _y(n,e){const t=new at,i=[],s=[],[r,a,o]=vy[n],c=new st({color:r,roughness:.81,flatShading:!0}),l=new st({color:3355705,roughness:.9,flatShading:!0}),d=new st({color:a,roughness:.6,flatShading:!0}),u=new st({color:o,emissive:o,emissiveIntensity:.32,roughness:.53}),f=new Lt({color:o}),p=new Xi(1,1),g=new ct,_=[c,l,d,u,f],m=new Set([p,g]);function h(R,D,N,z,V=t){m.add(R);const B=new tt(R,D);return B.position.set(...N),B.scale.set(...z),B.castShadow=!0,V.add(B),B}function x(R,D,N=c,z=t){return h(p,N,R,D,z)}function y(R,D,N,z,V,B=t){const j=new P(...R),W=new P(...D),re=W.clone().sub(j),ce=h(new jt(z,N,re.length(),6),V,R,[1,1,1],B);return ce.position.lerp(W,.5),ce.quaternion.setFromUnitVectors(new P(0,1,0),re.normalize()),ce}function v(R,D,N,z,V,B=0){for(const[j,W]of R.entries())for(const re of[-1,1]){const ce=new at;t.add(ce),i.push(ce),ce.position.set(re*D,z,W);const K=j%2===0?.19:-.18,H=[re*N*.7,B-z*.32,K],pe=[re*N,.04-z,K+.12];y([0,0,0],H,V,V*.7,c,ce),x(H,[V,V,V],d,ce),y(H,pe,V*.7,V*.28,l,ce),x(pe,[V*.8,.07,V*1.3],d,ce)}}function S(R,D,N){x([0,R,D],[N,N*.7,N*.88],c);for(const z of[-1,1])x([z*N*.59,R+N*.13,D+N*.7],[N*.17,.045,.05],f)}function E(R,D,N){const z=h(g,d,R,D);return z.rotation.z=N,s.push(z),z}let C=1,A=.68;if(n==="remnant"){const R=dh();e&&R.torso.material.color.setHex(8885110),R.root.scale.setScalar(.7),R.root.position.y=.94,t.add(R.root),i.push(R.leftLeg,R.rightLeg),C=1.49,A=.51}else if(n==="pouncer"){x([0,.64,-.17],[.35,.29,.88]),x([0,.67,-.71],[.39,.37,.46]),v([-.6,.47],.19,.46,.63,.14),S(.61,.72,.3),y([0,.74,-.8],[0,.97,-1.44],.14,.025,c);for(const R of[-.48,-.18,.12])y([0,.88,R],[0,1.08,R-.16],.1,.015,d);C=.7}else if(n==="rambeast"){x([0,.92,-.33],[.57,.53,.9]),x([0,1.13,.4],[.73,.7,.65]),v([-.57,.48],.32,.39,.9,.22),S(.92,.94,.52),E([0,1.1,1.25],[.85,.56,.22],0).rotation.x=-.33;for(const R of[-1,1])E([R*.46,1.55,.45],[.42,.19,.78],-R*.38);A=.89}else if(n==="burstSac"){x([0,.91,0],[.65,.79,.61],u);for(const R of[-1,1])x([R*.44,.78,.03],[.29,.61,.44],c),x([R*.29,1.36,.19],[.18,.29,.19],d);v([-.27,.3],.26,.33,.48,.13),S(.5,.5,.25),C=.96}else if(n==="artillery"){x([0,.49,-.05],[.65,.47,.77]),v([-.42,.39],.37,.45,.49,.18);const R=new at;R.position.set(0,.7,.13),R.rotation.x=.58,t.add(R),y([0,-.17,0],[0,.94,0],.21,.54,d,R),h(new jt(.465,.465,.024,12),l,[0,.956,0],[1,1,1],R),x([0,.974,0],[.24,.02,.24],u,R);for(const D of[-1,1])x([D*.52,.63,-.08],[.22,.26,.39],u);C=1.08,A=.9}else if(n==="broodmother"){x([0,1.29,-.3],[.63,.72,.91]),x([0,1.25,.46],[.46,.41,.59]),v([-.67,-.11,.47],.36,.79,1.3,.14,.56);for(const[R,D]of[[-.4,-.46],[.39,-.46],[0,-.83]])x([R,.91,D],[.26,.43,.27],d),x([R,.8,D+.17],[.16,.19,.12],u);S(1.08,.89,.3),C=1.37,A=1.28}else{x([0,1.53,-.16],[1.19,.79,1.42]),x([0,1.67,.62],[1.04,.82,.81]),v([-.9,-.04,.78],.69,.63,1.47,.32,.15);for(const R of[-.88,-.16,.56])for(const D of[-1,1])E([D*.78,2.01,R],[.78,.35,.58],-D*.42);E([0,2.41,-.03],[.7,.35,1.48],.02),S(1.48,1.31,.6),E([0,1.82,1.52],[.88,.35,.48],0),C=1.74,A=1.51}const M=e?.69:n==="colossus"?1.24:1;t.scale.setScalar(M);const b=new at;return b.add(t),{root:b,rig:t,limbs:i,plates:s,organ:u,aimHeight:C*M,radius:A*M,bodyScale:M,dispose(){const R=new Set(_);b.traverse(D=>{if(D instanceof tt){m.add(D.geometry);for(const N of Array.isArray(D.material)?D.material:[D.material])R.add(N)}}),m.forEach(D=>D.dispose()),R.forEach(D=>D.dispose()),b.removeFromParent()}}}const Dt=-.68,us=5,Xs=9.8,hs=1.35;function Wd(n){n.removeFromParent(),n.geometry.dispose(),n.material.dispose()}class xy{root=new at;arena=new at;actors=new Map;effects=[];bounds={halfWidth:8,depth:16};selected=null;fresh=!0;time=0;constructor(){this.root.add(this.arena),this.buildRange()}buildRange(){const e=new st({color:5596011,roughness:.96}),t=new st({color:4543578,roughness:.86}),i=new st({color:2700600,metalness:.38,roughness:.7}),s=new st({color:1515811,metalness:.24,roughness:.82}),r=new st({color:12295506,roughness:.9}),a=new Lt({color:12442576}),o=new Lt({color:16759130}),c=new ct,l=(p,g,_)=>{const m=new tt(c,_);return m.position.set(...g),m.scale.set(...p),m.receiveShadow=!0,this.arena.add(m),m},d=hs-Xs,u=(hs+d)/2;l([35,.15,34],[0,Dt-.13,u],s),l([us*2+.26,.09,Xs+.25],[0,Dt-.045,u],t);for(const p of[-1,1]){const g=p*(us+.18);l([.22,.3,Xs+.55],[g,Dt+.09,u],e),l([.068,.015,Xs],[p*(us-.05),Dt+.008,u],r),l([.4,4.4,15],[g+p*.58,Dt+2,u-.3],e);for(let _=0;_<4;_++){const m=d+1+_*2.7;l([.23,4.5,.23],[g+p*.33,Dt+2.1,m],i),l([.09,.08,1.5],[g+p*.37,Dt+.62,m+.85],a)}}l([18,6.1,.36],[0,Dt+2.85,d-.85],e);for(const p of[-1,1]){l([1.7,3.4,.18],[p*.88,Dt+1.7,d-.6],i),l([.11,3.55,.25],[p*1.82,Dt+1.75,d-.47],s);for(let g=0;g<4;g++)l([1.58,.038,.1],[p*.88,Dt+.45+g*.82,d-.45],s);l([.15,.29,.13],[p*2.1,Dt+2.67,d-.54],o);for(const g of[d,hs])l([.9,.014,.12],[p*(us-.48),Dt+.015,g],r)}l([4,.24,.34],[0,Dt+3.52,d-.5],s),l([2.7,.075,.08],[0,Dt+3.54,d-.28],a),l([18,.22,16],[0,Dt+4.66,u-1.5],s);for(const p of[d-.24,u,hs]){l([11.5,.21,.2],[0,Dt+4.43,p],i);for(const g of[-1,1])l([1.35,.05,.1],[g*3.65,Dt+4.3,p],a)}for(const p of[-1,1])l([3,.15,.09],[p*3.9,Dt+1.03,d-.63],r),l([3.2,.54,.12],[p*3.8,Dt+.59,d-.64],i);this.arena.add(new ju(13163498,7836039,1.08));const f=new Ju(12901866,1.45);f.position.set(3.4,6,-8),this.arena.add(f)}resize(e){const t=rt.degToRad(e.fov/2),i=e.position.z-hs,s=(us+.6)/(Math.tan(t)*e.aspect*.96);this.arena.position.z=-Math.max(0,s-i),this.arena.updateMatrixWorld(!0)}place(e){return new P(e.x*us/this.bounds.halfWidth,Dt+.016,hs-e.z*Xs/this.bounds.depth)}sync(e,t,i){i&&(this.bounds=i),this.selected=t;const s=new Set;for(const r of e){if(r.hp<=0)continue;s.add(r.id);let a=this.actors.get(r.id);a&&(a.enemy.archetype!==r.archetype||a.death!==null)&&(this.removeActor(r.id),a=void 0);const o=this.place(r);if(a)r.hp<a.enemy.hp&&(a.hurt=1),o.equals(a.destination)||(a.origin.copy(a.model.root.position),a.destination.copy(o),a.move=0);else{const l=_y(r.archetype,!!r.ownerId),d=new tt(new Da(l.radius+.04,l.radius+.16,40),new Lt({color:13041509,toneMapped:!1,side:wn}));d.rotation.x=-Math.PI/2,d.position.y=.014,l.root.add(d),l.root.position.copy(o),this.arena.add(l.root),a={enemy:r,model:l,ring:d,destination:o,origin:o.clone(),move:1,action:"",actionTime:0,hurt:0,death:null,birth:this.fresh?1:0,prepared:!1},this.actors.set(r.id,a)}r.prepared!==void 0&&(a.prepared=r.prepared),a.enemy={...r},a.ring.visible=r.id===t,a.model.rig.rotation.y=Math.atan2(-r.x,Math.max(.1,r.z))+(r.archetype==="remnant"?.06:.3);const c=Math.max(0,r.hp/r.maxHp);a.model.plates.forEach((l,d,u)=>{l.visible=d===0||c>.77*d/u.length})}for(const[r,a]of this.actors)s.has(r)||a.death!==null||(a.ring.visible=!1,a.death=0);this.fresh=!1,this.arena.updateMatrixWorld(!0)}target(e=this.selected){const t=e&&this.actors.get(e);return t?t.model.root.localToWorld(new P(0,t.model.aimHeight,.07)):new P(0,.65,-4)}pick(e){let t=1/0,i;for(const[s,r]of this.actors){if(r.death!==null)continue;const a=e.intersectObject(r.model.rig,!0).find(({object:o})=>o.visible);a&&a.distance<t&&(t=a.distance,i=s)}return i}addEffect(e,t,i){this.root.add(e),this.effects.push({mesh:e,age:0,duration:t,update:i}),i(0)}shot(e,t,i){const s=this.target(e),r=new tt(new jt(.014,.024,1,5),new Lt({color:16764791,transparent:!0,depthWrite:!1})),a=s.clone().sub(t);r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().normalize()),r.scale.y=a.length()*.27,this.addEffect(r,.1,c=>{r.position.lerpVectors(t,s,.14+.72*c),r.material.opacity=1-c});const o=this.actors.get(e);o&&(o.hurt=1),i>0&&this.flash(s,Math.min(1.1,.32+Math.sqrt(i)*.12),16753734)}burst(e){this.flash(this.target(e),1.35,16749397)}flash(e,t,i){const s=new tt(new Xi(1,1),new Lt({color:i,transparent:!0,wireframe:!0,depthWrite:!1}));s.position.copy(e),this.addEffect(s,.32,r=>{s.scale.setScalar(.08+t*(1-(1-r)**2)),s.material.opacity=.92*(1-r)})}action(e,t,i){const s=this.actors.get(e);if(s&&(s.action=t,s.actionTime=0,s.prepared=["prepare","brace","aim","windup"].includes(t),t==="ranged")){const r=this.target(e),a=i.clone();a.y-=.32;const o=new tt(new Xi(.19,1),new Lt({color:13363303}));this.addEffect(o,.28,c=>{o.position.lerpVectors(r,a,c)})}}tick(e){this.time+=e;for(const[t,i]of this.actors){const{model:s,enemy:r}=i;if(i.death!==null){i.death+=e;const _=Math.min(1,i.death/.28);s.rig.rotation.z=_*.95,s.rig.scale.setScalar(s.bodyScale*(1-_**2)),_>=1&&this.removeActor(t);continue}i.move=Math.min(1,i.move+e*3.6),i.actionTime=Math.min(1,i.actionTime+e*3.1),i.hurt=Math.max(0,i.hurt-e*5.5),i.birth=Math.min(1,i.birth+e*4),s.root.position.lerpVectors(i.origin,i.destination,rt.smoothstep(i.move,0,1));const a=Math.sin(this.time*3+r.z)*.018,o=Math.sin(i.move*Math.PI),c=Math.sin(i.actionTime*Math.PI),l=i.action==="leap"?o*.62:0,d=Math.sin(i.hurt*Math.PI),u=i.prepared&&["pouncer","rambeast","colossus"].includes(r.archetype),f=r.archetype==="colossus"?(1-r.hp/r.maxHp)*.065:0;s.rig.position.y=Math.abs(a)+l,s.rig.rotation.x=d*-.13+(u?.13:0)+f,(i.action==="charge"||i.action==="heavyAdvance")&&(s.rig.rotation.x+=o*.17),r.archetype==="artillery"&&i.prepared&&(s.rig.rotation.x-=.23),s.rig.rotation.z=d*.055;const p=s.bodyScale*(.56+.44*i.birth);s.rig.scale.set(p,p*(1+a-(u?.22:0)+(i.action==="summon"?.17*c:0)),p);const g=o*.18+.016;s.limbs.forEach((_,m)=>{_.rotation.x=Math.sin(this.time*6.8+m*2.32)*g}),s.organ.emissiveIntensity=i.prepared?.8+Math.sin(this.time*6)*.35:.34+d}for(let t=this.effects.length-1;t>=0;t--){const i=this.effects[t];i.age+=e,i.age>=i.duration?(Wd(i.mesh),this.effects.splice(t,1)):i.update(i.age/i.duration)}}removeActor(e){this.actors.get(e)?.model.dispose(),this.actors.delete(e)}reset(){this.actors.forEach((e,t)=>this.removeActor(t)),this.effects.forEach(e=>Wd(e.mesh)),this.effects.length=0,this.fresh=!0,this.selected=null,this.bounds={halfWidth:8,depth:16}}}class uh{constructor(e){this.host=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setClearColor(527370,1),this.renderer.outputColorSpace=dn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gu,this.renderer.domElement.setAttribute("aria-label","다가오는 감염체와 장전 동작을 보여 주는 3D 전투 화면"),this.host.append(this.renderer.domElement),this.renderer.domElement.addEventListener("pointerup",this.pickEnemy),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.scene.fog=new _a(725262,.044),this.buildEnvironment(),this.buildActors(),this.buildShotEffectPools(),this.presentationDebug&&this.buildPresentationDebug(),this.resize(),window.addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",this.handleVisibilityChange),window.addEventListener("blur",this.handleBlur),window.addEventListener("focus",this.handleFocus),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(this.host)),this.audio.setActive(!this.paused),this.tick()}host;scene=new gm;legacyFloor=new at;labArena;camera=new un(43,1,.1,100);renderer=new $x({antialias:!0,alpha:!1,powerPreference:"high-performance"});clock=new r0;audio=new Kx;enemyActors=[0,1].map(()=>({id:"",model:dh(),targetZ:-6.1,fallen:!1,special:!1,x:0,posture:""}));firingStance="hip";holdingAim=!1;actorIndex=0;get actor(){return this.enemyActors[this.actorIndex]}get zombieModel(){return this.actor.model}get zombieTargetZ(){return this.actor.targetZ}set zombieTargetZ(e){this.actor.targetZ=e}get zombieFallen(){return this.actor.fallen}set zombieFallen(e){this.actor.fallen=e}get specialThreat(){return this.actor.special}set specialThreat(e){this.actor.special=e}onSelectTarget;pistolModel=cy();weaponHeatVisual=new gy(this.pistolModel.materials);magazineModel=dy();muzzleFlash=new yo(16757578,0,7);cartridges=[];muzzleSmokePool=[];casingPool=[];attachmentVisuals={};attachmentVisualIds={};presentationDebug=new URLSearchParams(window.location.search).get("presentationDebug")==="1";debugBounds={grip:new Sn,magazineBody:new Sn,magazineFull:new Sn,magazineBase:new Sn,magazineFeed:new Sn};debugSmokeMarkers=[];debugOverlay;presentationState="대기";lastMagazineDiagnostic="아직 착좌하지 않음";lastSmokeDiagnostic="아직 발사하지 않음";magazineParentingDiagnostic="부모 전환 전";seatedMagazineLocalMatrix;layout=Vd(1280,720);baseAimQuaternion=new it;baseWeaponPosition=new P;elapsed=0;paused=document.hidden;windowBlurred=!1;animationInProgress=!1;resizeObserver;animationFrame=0;prototypeFlash=0;prototypeHeavyKick=!1;shotEffectSequence=0;playbackSpeed=1;firingSpeed=1;destroyed=!1;chamberCheckCleanup;destroy(){this.destroyed=!0,this.labArena?.reset(),this.chamberCheckCleanup?.(),cancelAnimationFrame(this.animationFrame),window.removeEventListener("resize",this.resize),window.visualViewport?.removeEventListener("resize",this.resize),document.removeEventListener("visibilitychange",this.handleVisibilityChange),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("focus",this.handleFocus),this.resizeObserver?.disconnect(),this.renderer.domElement.removeEventListener("pointerup",this.pickEnemy),this.debugOverlay?.remove(),this.audio.setActive(!1),this.scene.traverse(e=>{if(!(e instanceof tt))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),this.renderer.dispose()}setAudioPreferences(e){this.audio.setPreferences(e)}setPlaybackSpeed(e){this.playbackSpeed=ny(e)}setExploring(e){for(const t of this.enemyActors)t.model.root.visible=!e&&!!t.id;this.pistolModel.root.visible=!e,this.magazineModel.root.visible=!e}isDestroyed(){return this.destroyed}setAttachments(e){for(const i of Object.keys(this.pistolModel.attachmentSockets)){const s=e[i],r=this.attachmentVisuals[i];if(this.attachmentVisualIds[i]!==s&&(r&&this.disposeObject(r),delete this.attachmentVisuals[i],delete this.attachmentVisualIds[i],s)){const a=ly(s);i==="magazine"?(a.position.y=-.675,this.magazineModel.root.add(a)):this.pistolModel.attachmentSockets[i].add(a),this.attachmentVisuals[i]=a,this.attachmentVisualIds[i]=s}}const t=e.muzzle;this.pistolModel.muzzle.position.x=1.13+(t==="compensator"?.23:t?.38:0)}wait(e){return this.tween(e,()=>{})}setTestDistance(e,t){const i=2+5*Math.log2(1+e);t&&this.resetZombie(i),this.setZombie(i,1,1),this.aimPistolAtTarget(this.getZombieTarget())}setWeaponHeat(e,t=!1){this.weaponHeatVisual.setHeat(e,t)}resetTestScene(e){this.resetTestEffects(),this.setTestDistance(e,!0)}resetTestEffects(){this.prototypeFlash=0,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0;for(const e of[...this.muzzleSmokePool,...this.casingPool])e.active=!1,e.root.visible=!1;this.presentationState="탄창 편집"}showTestShot(e,t=!1,i=0){this.showGunFlash(e,this.getZombieTarget(),t),i>0&&this.animateExplosion(this.getZombieTarget(),i)}showGunFlash(e,t,i){this.presentationState=e,this.aimPistolAtTarget(t),this.prototypeFlash=.14,this.prototypeHeavyKick=i,this.muzzleFlash.intensity=8,this.spawnMuzzleSmoke(),this.ejectShellCasing()}getLabArena(){if(!this.labArena){this.labArena=new xy,this.legacyFloor.visible=!1;for(const e of this.enemyActors)e.model.root.visible=!1;this.scene.add(this.labArena.root),this.scene.fog=new _a(1450017,.027),this.renderer.setClearColor(1450017,1),this.resize()}return this.labArena}resetLabScene(){this.getLabArena().reset(),this.resetTestEffects(),this.resetWeaponPose(),this.setWeaponHeat(0,!0)}setLabEnemies(e,t,i){const s=this.getLabArena();s.sync(e,t,i),t&&this.prototypeFlash<=0&&this.aimPistolAtTarget(s.target(t))}showLabShot(e,t,i=!1,s=0){const r=this.getLabArena();this.showGunFlash(t,r.target(e),i),r.shot(e,this.pistolModel.muzzle.getWorldPosition(new P),s)}showLabAction(e,t){this.labArena?.action(e,t,this.camera.position)}showLabBurst(e){this.labArena?.burst(e)}showTestVictory(){this.zombieFallen=!0,this.zombieModel.root.rotation.z=1.38,this.zombieModel.root.position.y=-.78}setZombie(e,t,i,s="normal",r=!1){this.zombieTargetZ=1.1-e*.72;const a=1+Math.min(i-1,10)*.025;this.zombieModel.root.scale.setScalar(a);const o=this.zombieModel.torso.material,c={contaminator:6771775,groundshaker:5983042,screecher:4018785,shieldCharger:4348268,frenzied:7356985,disruptor:5849966};o.color.setHex(c[s]??3163196),o.emissive.setHex(r?16734986:t<.35?3346701:528650),o.emissiveIntensity=r?.75:.32,this.specialThreat=!!c[s],this.zombieModel.threatHalo.visible=this.specialThreat,this.zombieModel.threatHalo.material.color.setHex(s==="contaminator"?10211914:s==="groundshaker"?16747084:6932479)}setEnemies(e,t,i){for(const[s,r]of this.enemyActors.entries()){const a=e.find(c=>c.lane===s);if(r.model.root.visible=!!a,!a)continue;this.actorIndex=s,r.id!==a.id&&this.resetZombie(a.state.distance),r.id=a.id,this.setZombie(a.state.distance,a.state.hp/a.state.maxHp,1,a.state.type,a.state.ignitedActions>0);const o=Yx(a.state);r.posture=a.state.behavior?.phase??"",o&&r.model.threatHalo.material.color.setHex(o.color),r.model.torso.rotation.x=r.posture==="guard"?-.1:r.posture==="windup"?.14:r.posture==="recovery"?.08:0,r.x=i?(s===0?-1:1)*(.78+a.state.distance*.075):0,r.model.root.position.x=r.x,r.model.threatHalo.visible=i&&a.id===t||r.special,i&&a.id===t&&!o&&r.model.threatHalo.material.color.setHex(13172557)}this.actorIndex=Math.max(0,this.enemyActors.findIndex(s=>s.id===t)),this.holdingAim&&!this.animationInProgress&&this.aimPistolAtTarget(this.getZombieTarget())}pickEnemy=e=>{const t=this.renderer.domElement.getBoundingClientRect(),i=new ve((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),s=new a0;if(s.setFromCamera(i,this.camera),this.labArena){const a=this.labArena.pick(s);a&&this.onSelectTarget?.(a);return}const r=this.enemyActors.filter(a=>a.model.root.visible).map(a=>({actor:a,hit:s.intersectObject(a.model.root,!0)[0]})).filter(a=>a.hit).sort((a,o)=>a.hit.distance-o.hit.distance);r[0]&&this.onSelectTarget?.(r[0].actor.id)};async animateEnemyAdvance(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateAdvance(t)}finally{this.actorIndex=i}}}async animateEnemySpawn(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateSpawn(t)}finally{this.actorIndex=i}}}setQuickFiring(e){this.firingSpeed=e?2:1}async animateLoading(e,t=!1){if(this.holdingAim=!1,t){this.audio.prepare(),this.clearCartridges(),this.resetWeaponPose(),this.resetCameraPose(),this.setMagazineRounds(e),this.magazineModel.root.visible=!0,this.magazineModel.roundDisplay.visible=!1,this.attachMagazineAtSeat(),this.aimPistolAtTarget(this.getZombieTarget()),this.animationInProgress=!1,this.presentationState="사격 준비";return}this.presentationState="탄약 삽입",this.animationInProgress=!0,this.audio.prepare(),await this.animateWeaponToReloadPose(),this.clearCartridges();const i=this.magazineModel.root;i.parent!==this.scene&&this.scene.attach(i),this.magazineModel.roundDisplay.visible=!0,this.setMagazineRounds([]),i.visible=!0,await this.animateMagazinePresentation();for(let p=0;p<e.length;p+=1){const g=e[p];if(!g)continue;const _=Gd(g,this.layout.cartridgeScale);_.position.copy(this.layout.magazineLoad).add(new P(.16,.98,.02)),_.rotation.z=-.04,this.scene.add(_),this.cartridges.push(_),await this.gunTween(ft.roundInsert,m=>{const h=this.easeOutBack(m);_.position.y=rt.lerp(this.layout.magazineLoad.y+.98,this.layout.magazineLoad.y+.49,h),_.position.x=rt.lerp(this.layout.magazineLoad.x+.16,this.layout.magazineLoad.x+.02,h),_.rotation.z=rt.lerp(-.04,-.12,h),this.camera.position.y=this.layout.cameraPosition.y-Math.sin(m*Math.PI)*.018}),this.audio.insertRound(g,p),await this.gunWait(ft.roundSettle),_.visible=!1,this.setMagazineRounds(e.slice(0,p+1))}this.camera.position.y=this.layout.cameraPosition.y;const s=i.position.clone();await this.gunTween(ft.magazineInspectMove,p=>{const g=this.easeInOut(p);i.position.lerpVectors(s,this.layout.magazineInspect,g),i.rotation.set(rt.lerp(-.04,.015,g),rt.lerp(.02,-.08,g),rt.lerp(-.12,.035,g))}),await this.gunTween(ft.magazineInspectHold,p=>{this.presentationState="탄창 확인",i.rotation.y=-.08+Math.sin(p*Math.PI)*.11,i.position.y=this.layout.magazineInspect.y+Math.sin(p*Math.PI)*.025});const r=i.position.clone(),a=i.quaternion.clone(),o=this.pistolModel.root.position.clone(),c=this.pistolModel.root.quaternion.clone(),l=new it().setFromEuler(new Et(-.02,-.04,-.08)),d=i.scale.x,u=this.layout.pistolScale*this.layout.insertionScaleFactor;if(await this.gunTween(ft.magazineApproach,p=>{this.presentationState="탄창 접근";const g=this.easeInOut(p);this.pistolModel.root.position.lerpVectors(o,this.layout.weaponInsertion,g),gn(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.slerpQuaternions(c,l,g),this.pistolModel.root.scale.setScalar(rt.lerp(this.layout.pistolScale,u,g)),this.pistolModel.root.updateMatrixWorld(!0);const _=this.getMagazineInsertionPose(qn.magazineApproachDistance,u);i.position.lerpVectors(r,_.position,g),i.quaternion.slerpQuaternions(a,_.quaternion,g),i.scale.setScalar(rt.lerp(d,u,g))}),this.magazineModel.roundDisplay.visible=!1,await this.gunTween(ft.magazineSeat,p=>{this.presentationState="탄창 착좌",this.pistolModel.root.position.y=this.layout.weaponInsertion.y+Math.sin(p*Math.PI)*.035,gn(this.pistolModel.root.position,this.layout),this.pistolModel.root.updateMatrixWorld(!0);const g=this.getMagazineInsertionPose(rt.lerp(qn.magazineApproachDistance,0,this.easeOutBack(p)),u);i.position.copy(g.position),i.quaternion.copy(g.quaternion)}),this.attachMagazineAtSeat(),this.magazineModel.roundDisplay.visible=!1,!this.isMagazineSeated())throw new Error("탄창이 실제 착좌 기준점에 도달하지 못했습니다.");this.presentationState="탄창 착좌 완료",this.captureMagazineDiagnostic(),this.audio.magazineSeat(),this.presentationDebug&&await this.wait(800),await this.gunWait(ft.magazineSeatingPause),await this.animateChamber();const f=e[0];if(!f)throw new Error("약실 확인에 사용할 탄약이 없습니다.");await this.animateChamberCheck(f),!this.destroyed&&(this.captureMagazineDiagnostic(),await this.animateAimSequence(u),this.clearCartridges(),this.animationInProgress=!1,this.presentationState="사격 준비")}async animateShot(e,t=0){this.presentationState=`발사 · ${wt[e].name}`,this.animationInProgress=!0;const i=wt[e],s=this.getZombieTarget();this.aimPistolAtTarget(s),this.pistolModel.root.updateMatrixWorld(!0);const r=this.createProjectile(e),a=new P;this.pistolModel.muzzle.getWorldPosition(a),r.position.copy(a),this.scene.add(r),this.muzzleFlash.color.setHex(i.color),this.muzzleFlash.intensity=wt[e].recoil>=3?10:7.5,this.spawnMuzzleSmoke(),this.ejectShellCasing(),this.audio.shot(e);const o=qn.slideTravel*(wt[e].recoil>=3?1.12:1);await this.gunTween(ft.shotTravel,d=>{const u=Math.min(d*1.55,1);r.position.lerpVectors(a,s,u*u),this.pistolModel.slide.position.x=-o*Math.sin(Math.min(d*2.2,1)*Math.PI);const f=Math.sin(Math.min(d*1.7,1)*Math.PI),p=new it().setFromAxisAngle(new P(0,0,1),qn.weaponRecoil*f),g=new P(1,0,0).applyQuaternion(this.baseAimQuaternion);this.pistolModel.root.quaternion.copy(this.baseAimQuaternion).multiply(p),this.pistolModel.root.position.copy(this.baseWeaponPosition).addScaledVector(g,-.075*f),gn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.camera.position.x=Math.sin(d*Math.PI*7)*qn.cameraShake*(1-d),this.muzzleFlash.intensity=8*Math.max(0,1-d*4)}),this.disposeObject(r),this.audio.impact(e),t>0&&this.audio.explosion(),await Promise.all([this.animateImpact(e,s),this.animateHitReaction(e),...t>0?[this.animateExplosion(s,t)]:[]]);const c=this.pistolModel.root.position.clone(),l=this.pistolModel.root.quaternion.clone();await this.gunTween(ft.shotSettle,d=>{const u=this.easeInOut(d);this.pistolModel.root.position.lerpVectors(c,this.baseWeaponPosition,u),gn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(l,this.baseAimQuaternion,u)}),this.camera.position.x=this.layout.cameraPosition.x,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0,this.animationInProgress=!1,this.presentationState="발사 후 연기 잔류"}async animateMagazineDiscard(){this.holdingAim=!1,this.presentationState="탄창 배출",this.animationInProgress=!0;const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0),e.parent!==this.scene&&this.scene.attach(e),this.magazineModel.roundDisplay.visible=!1;const t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=t.clone().add(new P(-.04,-.18,.12)),a=i.clone().multiply(new it().setFromEuler(new Et(.06,.02,-.08)));this.audio.magazineRelease(),await this.gunTween(ft.magazineRelease,l=>{const d=this.easeInOut(l);e.position.lerpVectors(t,r,d),e.quaternion.slerpQuaternions(i,a,d)}),this.presentationState="탄창 폐기";const o=r.clone().add(new P(-.72,-.82,.62)),c=a.clone().multiply(new it().setFromEuler(new Et(1.35,-.28,-.72)));await this.gunTween(ft.magazineDiscard,l=>{const d=l*l;e.position.lerpVectors(r,o,d),e.quaternion.slerpQuaternions(a,c,l),e.scale.setScalar(rt.lerp(s,s*.9,l))}),e.visible=!1,e.position.copy(this.layout.magazineLoad),e.rotation.set(-.04,.02,-.12),e.scale.setScalar(this.layout.magazineScale),this.setMagazineRounds([]),await this.animateWeaponToReloadPose(),this.animationInProgress=!1,this.presentationState="탄창 폐기 완료"}async animateAdvance(e){this.audio.growl(),await this.animateDistanceChange(e)}async animateDistanceChange(e){const t=this.zombieModel.root.position.z,i=1.1-e*.72;await this.tween(ft.advance,s=>{this.zombieModel.root.position.z=rt.lerp(t,i,this.easeInOut(s)),this.zombieModel.root.position.x=this.actor.x+Math.sin(s*Math.PI*4)*.07}),this.zombieModel.root.position.x=this.actor.x,this.zombieTargetZ=i}async animateReacquisition(e,t=1){this.presentationState="재조준",this.animationInProgress=!0;const i=(e?1:.25)*t,s=this.baseWeaponPosition.clone(),r=s.clone().add(new P(-.025-i*.025,.015,0)),a=this.baseAimQuaternion.clone().multiply(new it().setFromAxisAngle(new P(0,0,1),qn.weaponRecoil*(.18+i*.22))),o=sy(e?2:0);this.pistolModel.root.position.copy(r),this.pistolModel.root.quaternion.copy(a),await this.gunTween(o,c=>{const l=this.easeInOut(c);this.pistolModel.root.position.lerpVectors(r,s,l),gn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(a,this.baseAimQuaternion,l)}),this.animationInProgress=!1,this.presentationState="재조준 완료"}async animateDeath(){this.zombieFallen=!0,this.audio.death(),await this.tween(ft.death,e=>{const t=this.easeInOut(e);this.zombieModel.root.rotation.z=t*1.38,this.zombieModel.root.rotation.x=t*-.25,this.zombieModel.root.position.y=-t*.78,this.zombieModel.leftArm.rotation.x=.9-t*.8,this.zombieModel.rightArm.rotation.x=1.05-t*1.05})}async animateSpawn(e){this.zombieFallen=!0;const t=this.zombieModel.root;t.visible=!0,t.rotation.set(0,0,0),t.position.set(this.actor.x,-.9,1.1-e*.72),await this.tween(ft.spawn,i=>{t.position.y=rt.lerp(-.9,0,this.easeOutBack(i))}),this.zombieTargetZ=t.position.z,this.zombieFallen=!1}resetZombie(e){this.zombieTargetZ=1.1-e*.72,this.zombieFallen=!1,this.zombieModel.root.visible=!0,this.zombieModel.root.rotation.set(0,0,0),this.zombieModel.root.position.set(0,0,this.zombieTargetZ),this.zombieModel.leftArm.rotation.x=.9,this.zombieModel.rightArm.rotation.x=1.05}buildActors(){for(const t of this.enemyActors)t.model.root.position.z=t.targetZ,t.model.root.visible=!1,this.scene.add(t.model.root);this.pistolModel.root.position.copy(this.layout.weaponRest),this.pistolModel.root.rotation.set(-.02,-.04,-.08);const e=new yo(14741223,2.2,4.5);e.position.set(.2,1.25,1.2),this.pistolModel.root.add(e),this.muzzleFlash.position.set(0,0,0),this.pistolModel.muzzle.add(this.muzzleFlash),this.scene.add(this.pistolModel.root),this.scene.add(this.magazineModel.root),this.attachMagazineAtSeat()}buildEnvironment(){this.scene.add(this.legacyFloor),this.scene.add(new ju(10401701,526856,1.3));const e=new Ju(14155745,2.35);e.position.set(-3,7,4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const t=new yo(9240402,1.5,16);t.position.set(2.5,1.8,-5),this.scene.add(t);const i=new st({color:1054483,roughness:.95,metalness:.05}),s=new tt(new Bi(28,35),i);s.rotation.x=-Math.PI/2,s.position.set(0,-.9,-5),s.receiveShadow=!0,this.legacyFloor.add(s);const r=new Lt({color:2372907,transparent:!0,opacity:.68});for(let l=0;l<8;l+=1){const d=new tt(new Bi(.025,18),r);d.rotation.x=-Math.PI/2,d.position.set((l-3.5)*1.4,-.892,-6),this.legacyFloor.add(d)}for(let l=0;l<12;l+=1){const d=new tt(new Bi(12,.018),r);d.rotation.x=-Math.PI/2,d.position.set(0,-.89,2-l*1.5),this.legacyFloor.add(d)}const a=new st({color:1054740,roughness:1}),o=new tt(new ct(.3,5,24),a);o.position.set(-5.6,1.4,-5);const c=o.clone();c.position.x=5.6,this.legacyFloor.add(o,c)}async animateChamber(){const e=this.pistolModel.slide;this.presentationState="슬라이드 후퇴",this.audio.slidePull(),await this.gunTween(ft.slidePull,t=>{e.position.x=rt.lerp(0,-.34,this.easeInOut(t))}),await this.gunWait(ft.slideHold),this.presentationState="슬라이드 후방 정지",this.audio.slideRelease(),this.presentationState="슬라이드 전진",await this.gunTween(ft.slideRelease,t=>{e.position.x=rt.lerp(-.34,0,this.easeOutBack(t))}),e.position.x=0}async animateChamberCheck(e){const t=this.pistolModel.root,i=this.pistolModel.slide,s=t.position.clone(),r=t.quaternion.clone(),a=t.scale.clone(),o=i.position.clone(),c=this.camera.position.clone(),l=this.camera.quaternion.clone(),d=s.clone().add(new P(this.layout.mode==="portrait"?-.16:-.18,this.layout.mode==="portrait"?.18:.16,this.layout.mode==="portrait"?.72:.34));gn(d,this.layout);const u=r.clone().multiply(new it().setFromEuler(new Et(.32,-.065,.045))),f=Gd(e,.62);f.name="chamberedRoundInspection",f.rotation.z=-Math.PI/2,this.pistolModel.chamberRoundSeat.add(f);let p=!1;const g=()=>{p||(p=!0,t.position.copy(s),t.quaternion.copy(r),t.scale.copy(a),i.position.copy(o),this.camera.position.copy(c),this.camera.quaternion.copy(l),this.disposeObject(f),this.chamberCheckCleanup===g&&(this.chamberCheckCleanup=void 0))};this.chamberCheckCleanup=g;try{if(this.presentationState="약실 확인",await this.gunTween(ft.chamberCheckMove,_=>{if(p)return;const m=this.easeInOut(_);t.position.lerpVectors(s,d,m),t.quaternion.slerpQuaternions(r,u,m),i.position.x=rt.lerp(o.x,-qn.chamberCheckSlideTravel,m)}),p||(await this.gunWait(ft.chamberCheckHold),p))return;await this.gunTween(ft.chamberCheckReturn,_=>{if(p)return;const m=this.easeInOut(_);t.position.lerpVectors(d,s,m),t.quaternion.slerpQuaternions(u,r,m),i.position.x=rt.lerp(-qn.chamberCheckSlideTravel,o.x,m)})}finally{g()}}resetCameraPose(){this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget)}async animateMagazinePresentation(){const e=this.magazineModel.root,t=this.layout.magazineLoad.clone(),i=t.clone().add(new P(-.32,-.78,.16)),s=new it().setFromEuler(new Et(-.04,.02,-.12)),r=s.clone().multiply(new it().setFromEuler(new Et(-.08,.08,-.24)));e.position.copy(i),e.quaternion.copy(r),e.scale.setScalar(this.layout.magazineScale*.9),this.presentationState="탄창 꺼내기",await this.gunTween(ft.magazinePresent,a=>{const o=this.easeOutBack(a);e.position.lerpVectors(i,t,o),e.quaternion.slerpQuaternions(r,s,o),e.scale.setScalar(rt.lerp(this.layout.magazineScale*.9,this.layout.magazineScale,o))}),e.position.copy(t),e.quaternion.copy(s),e.scale.setScalar(this.layout.magazineScale)}async animateAimSequence(e){const t=this.pistolModel.root,i=t.position.clone(),s=t.quaternion.clone(),r=t.scale.x,a=this.getZombieTarget();t.scale.setScalar(this.layout.pistolScale),this.aimPistolAtTarget(a);const o=this.baseWeaponPosition.clone(),c=this.baseAimQuaternion.clone();t.position.copy(i),t.quaternion.copy(s),t.scale.setScalar(r);const l=o.clone().add(new P(-.09,.075,.035));gn(l,this.layout,this.baseWeaponPosition);const d=c.clone().multiply(new it().setFromEuler(new Et(0,-.025,.055)));this.presentationState="대략 조준",await this.gunTween(ft.roughAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(i,l,f),gn(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(s,d,f),t.scale.setScalar(rt.lerp(e,this.layout.pistolScale,f)),this.camera.position.copy(this.layout.cameraPosition).add(new P(-.025*Math.sin(f*Math.PI),.014*Math.sin(f*Math.PI),-.035*Math.sin(f*Math.PI))),this.camera.lookAt(this.layout.cameraTarget)}),this.presentationState="정밀 조준",await this.gunTween(ft.preciseAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(l,o,f),gn(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(d,c,f);const p=1-f;this.camera.position.copy(this.layout.cameraPosition).add(new P(-.018*p,.008*p,-.025*p)),this.camera.lookAt(this.layout.cameraTarget)}),this.aimPistolAtTarget(a),this.resetCameraPose()}buildShotEffectPools(){for(let e=0;e<Ht.smokePoolSize;e+=1){const t=new at;t.name=`muzzleSmoke${e}`;const i=new Jn(1,6,5),s=new Lt({color:14870756,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),r=[new P(0,0,0),new P(.62,.35,.28),new P(1.05,.8,-.24)];for(let a=0;a<r.length;a+=1){const o=new tt(i,s);o.renderOrder=20,o.position.copy(r[a]??new P),o.scale.setScalar(1-a*.18),t.add(o)}t.visible=!1,this.scene.add(t),this.muzzleSmokePool.push({root:t,material:s,velocity:new P,age:0,baseScale:1,active:!1})}for(let e=0;e<Ht.casingPoolSize;e+=1){const t=new at,i=new st({color:13082699,roughness:.3,metalness:.82,transparent:!0}),s=new st({color:3747096,roughness:.48,metalness:.45,transparent:!0}),r=new tt(new jt(.043,.048,.18,8),i),a=new tt(new jt(.054,.054,.018,8),i),o=new tt(new jt(.034,.034,.006,8),s);a.position.y=-.096,o.position.y=.093,r.castShadow=!0,a.castShadow=!0,t.add(r,a,o),t.visible=!1,this.scene.add(t),this.casingPool.push({root:t,materials:[i,s],velocity:new P,angularVelocity:new P,age:0,active:!1})}}buildPresentationDebug(){const e=document.createElement("pre");e.className="presentation-debug",e.dataset.testid="presentation-debug",e.setAttribute("aria-label","프레젠테이션 진단 정보"),this.host.append(e),this.debugOverlay=e;const t=(s,r,a)=>{const o=new Lt({color:a,depthTest:!1,toneMapped:!1}),c=new tt(r,o);c.userData.presentationDebug=!0,c.renderOrder=1e3,s.add(c)};t(this.pistolModel.magazineSeatAnchor,new pi(.085,.018,8,20),65365),t(this.magazineModel.magazineInsertAnchor,new tl(.055),16719925),t(this.pistolModel.muzzle,new Jn(.052,10,8),65535),t(this.pistolModel.ejectionPort,new ct(.085,.085,.085),16776960),t(this.pistolModel.root,new c0(.25).geometry,16777215),t(this.magazineModel.root,new Xi(.048,0),16743167);const i=[65365,16719925,16743167,5609983,16750848];Object.values(this.debugBounds).forEach((s,r)=>{const a=new o0(s,i[r]??16777215);a.userData.presentationDebug=!0,a.renderOrder=999;const o=a.material;o.depthTest=!1,o.transparent=!0,o.opacity=.82,this.scene.add(a)});for(let s=0;s<this.muzzleSmokePool.length;s+=1){const r=new tt(new Jn(.07,8,6),new Lt({color:16711935,depthTest:!1,toneMapped:!1}));r.name=`smokeDebugMarker${s}`,r.userData.presentationDebug=!0,r.visible=!1,r.renderOrder=1001,this.scene.add(r),this.debugSmokeMarkers.push(r)}}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}isDescendantOf(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parent}return!1}measureVisibleBounds(e,t){this.scene.updateMatrixWorld(!0);const i=new Sn().makeEmpty(),s=t?t.matrixWorld.clone().invert():void 0;return e.traverse(r=>{if(!(r instanceof tt)||r.userData.presentationDebug||!this.isEffectivelyVisible(r))return;r.geometry.computeBoundingBox();const a=r.geometry.boundingBox;if(a)for(const o of[a.min.x,a.max.x])for(const c of[a.min.y,a.max.y])for(const l of[a.min.z,a.max.z]){const d=new P(o,c,l).applyMatrix4(r.matrixWorld);s&&d.applyMatrix4(s),i.expandByPoint(d)}}),i}formatVector(e){return`${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)}`}formatBounds(e){return e.isEmpty()?"표시 안 됨":`X[${e.min.x.toFixed(3)}, ${e.max.x.toFixed(3)}] Y[${e.min.y.toFixed(3)}, ${e.max.y.toFixed(3)}] Z[${e.min.z.toFixed(3)}, ${e.max.z.toFixed(3)}]`}captureMagazineDiagnostic(){const e=this.measureVisibleBounds(this.pistolModel.gripBody,this.pistolModel.grip),t=this.measureVisibleBounds(this.magazineModel.body,this.pistolModel.grip),i=this.measureVisibleBounds(this.magazineModel.root,this.pistolModel.grip),s=this.measureVisibleBounds(this.magazineModel.basePlate,this.pistolModel.grip),r=this.measureVisibleBounds(this.magazineModel.feedEnd,this.pistolModel.grip),a=Math.max(0,e.min.y-t.min.y),o=t.getCenter(new P).x-e.getCenter(new P).x,c=t.getCenter(new P).z-e.getCenter(new P).z,l=[];this.scene.traverse(d=>{d.name==="magazineRoot"&&l.push(d)}),this.lastMagazineDiagnostic=[`손잡이 축 손잡이 ${this.formatBounds(e)}`,`손잡이 축 탄창 몸체 ${this.formatBounds(t)}`,`손잡이 축 탄창 전체 ${this.formatBounds(i)}`,`손잡이 축 바닥판 ${this.formatBounds(s)}`,`손잡이 축 급탄부 ${this.formatBounds(r)}`,`몸체 하단 돌출 ${a.toFixed(4)} · 중심 X/Z 오차 ${o.toFixed(4)}/${c.toFixed(4)}`,`${this.magazineParentingDiagnostic} · 슬라이드 중 상대 변형 ${this.getSeatedMagazineLocalDrift()}`,`월드 손잡이 ${this.formatBounds(this.measureVisibleBounds(this.pistolModel.gripBody))}`,`월드 탄창 몸체 ${this.formatBounds(this.measureVisibleBounds(this.magazineModel.body))}`,`탄창 UUID ${this.magazineModel.root.uuid} · 장면 내 magazineRoot ${l.length}개`].join(`
`)}captureSmokeDiagnostic(e){this.scene.updateMatrixWorld(!0);const t=e.root.getWorldPosition(new P),i=t.clone().project(this.camera),s=this.renderer.domElement.clientWidth,r=this.renderer.domElement.clientHeight,a=(i.x*.5+.5)*s,o=(-i.y*.5+.5)*r,c=this.camera.position.distanceTo(t),l=r/(2*Math.tan(rt.degToRad(this.camera.fov)/2)*Math.max(c,.001)),d=e.root.scale.x*2*l;this.lastSmokeDiagnostic=[`월드 ${this.formatVector(t)}`,`NDC ${this.formatVector(i)} · 화면 ${a.toFixed(1)}, ${o.toFixed(1)} px`,`추정 지름 ${d.toFixed(1)} px · 불투명도 ${e.material.opacity.toFixed(3)} · 나이 ${(e.age*1e3).toFixed(0)} ms`,`활성 장면 하위 ${this.isDescendantOf(e.root,this.scene)} · 유효 표시 ${this.isEffectivelyVisible(e.root)} · 카메라 레이어 ${!!(e.root.layers.mask&this.camera.layers.mask)}`].join(`
`)}updatePresentationDebug(){if(!this.presentationDebug||!this.debugOverlay)return;this.debugBounds.grip.copy(this.measureVisibleBounds(this.pistolModel.gripBody)),this.debugBounds.magazineBody.copy(this.measureVisibleBounds(this.magazineModel.body)),this.debugBounds.magazineFull.copy(this.measureVisibleBounds(this.magazineModel.root)),this.debugBounds.magazineBase.copy(this.measureVisibleBounds(this.magazineModel.basePlate)),this.debugBounds.magazineFeed.copy(this.measureVisibleBounds(this.magazineModel.feedEnd));const e=this.pistolModel.magazineSeatAnchor.getWorldPosition(new P),t=this.magazineModel.magazineInsertAnchor.getWorldPosition(new P),i=this.pistolModel.magazineSeatAnchor.getWorldQuaternion(new it),s=this.magazineModel.magazineInsertAnchor.getWorldQuaternion(new it);let r=0,a;this.muzzleSmokePool.forEach((o,c)=>{const l=this.debugSmokeMarkers[c];l&&(l.visible=o.active,o.active&&l.position.copy(o.root.position)),o.active&&(r+=1,a??=o)}),a&&a.age<.08&&this.captureSmokeDiagnostic(a),this.debugOverlay.dataset.enemyDepth=this.zombieModel.root.position.z.toFixed(3),this.debugOverlay.textContent=["프레젠테이션 진단 모드","초록 고리=착좌 · 빨강 팔면체=삽입 · 청록=총구 · 노랑=배출구 · 자홍=연기",`상태 ${this.presentationState}`,`앵커 거리 ${e.distanceTo(t).toFixed(5)} · 회전차 ${rt.radToDeg(i.angleTo(s)).toFixed(3)}°`,`탄창 부모 ${this.magazineModel.root.parent?.name||"(이름 없음)"} · 활성 연기 ${r}`,"","[최근 착좌 측정]",this.lastMagazineDiagnostic,"","[최근 연기 측정]",this.lastSmokeDiagnostic].join(`
`)}spawnMuzzleSmoke(){const e=this.muzzleSmokePool.find(c=>!c.active)??this.muzzleSmokePool[0];if(!e)return;const t=new P,i=new it,s=new P;this.pistolModel.muzzle.getWorldPosition(t),this.pistolModel.muzzle.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.07),a=new P(1,0,0).applyQuaternion(i).normalize(),o=new P(0,0,1).applyQuaternion(i).normalize();e.root.position.copy(t).addScaledVector(a,Ht.smokeMuzzleOffset*s.x),e.root.quaternion.copy(i),e.velocity.copy(a).multiplyScalar(Ht.smokeForwardSpeed).addScaledVector(new P(0,1,0),Ht.smokeUpSpeed).addScaledVector(o,Ht.smokeOutwardSpeed+r),e.baseScale=Math.max(s.x,.72)*Ht.smokeInitialScale,e.root.scale.setScalar(e.baseScale),e.material.opacity=Ht.smokeInitialOpacity,e.age=0,e.active=!0,e.root.visible=!0}ejectShellCasing(){const e=this.casingPool.find(o=>!o.active)??this.casingPool[0];if(!e)return;const t=new P,i=new it,s=new P;this.pistolModel.ejectionPort.getWorldPosition(t),this.pistolModel.ejectionPort.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.12),a=new P(-.28+r*.35,Ht.casingUpSpeed+r,Ht.casingOutwardSpeed+r*.45);e.root.position.copy(t),e.root.quaternion.copy(i).multiply(new it().setFromEuler(new Et(r,0,r*.6))),e.root.scale.setScalar(Math.max(s.x,.72)*Ht.casingScale),e.velocity.copy(a.applyQuaternion(i)),e.angularVelocity.set(10.5+r*8,15.5-r*7,8.5+r*5),e.materials.forEach(o=>{o.opacity=1}),e.age=0,e.active=!0,e.root.visible=!0,this.shotEffectSequence+=1}effectVariation(e,t){return Math.sin((e+1)*12.9898)*t}updateShotEffects(e){const t=e*this.playbackSpeed*this.firingSpeed;for(const i of this.muzzleSmokePool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Ht.smokeLifetime/1e3),1);i.root.position.addScaledVector(i.velocity,t),i.root.scale.setScalar(i.baseScale*(1+Ht.smokeExpansion*this.easeInOut(s)));const r=rt.clamp((s-Ht.smokeFadeDelay)/(1-Ht.smokeFadeDelay),0,1);i.material.opacity=Ht.smokeInitialOpacity*Math.pow(1-r,1.25),s>=1&&(i.active=!1,i.root.visible=!1)}for(const i of this.casingPool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Ht.casingLifetime/1e3),1);i.velocity.y-=Ht.casingGravity*t,i.root.position.addScaledVector(i.velocity,t),i.root.rotateX(i.angularVelocity.x*t),i.root.rotateY(i.angularVelocity.y*t),i.root.rotateZ(i.angularVelocity.z*t);const r=rt.clamp((1-s)*5,0,1);i.materials.forEach(a=>{a.opacity=r}),s>=1&&(i.active=!1,i.root.visible=!1)}}createProjectile(e){const t=new at,i=wt[e].color,s=wt[e].recoil>=3?.065:.042,r=new tt(new Jn(s,7,7),new Lt({color:i}));if(t.add(r),wt[e].actionShock>0||wt[e].wound>0){const a=new tt(new jt(s*.35,s,wt[e].actionShock>0?.85:.42,6),new Lt({color:i,transparent:!0,opacity:.68}));a.rotation.x=Math.PI/2,a.position.z=.3,t.add(a)}return t}async animateExplosion(e,t){const i=new at;i.position.copy(e);const s=new Lt({color:16755778,transparent:!0,opacity:.8,depthWrite:!1}),r=new tt(new Jn(.2,16,12),s),a=new Lt({color:16766603,transparent:!0,opacity:1,side:wn,depthWrite:!1}),o=new tt(new Da(.26,.32,32),a);o.quaternion.copy(this.camera.quaternion),i.add(r,o),this.scene.add(i);const c=1+Math.min(2,t/8);await this.gunTween(360,l=>{r.scale.setScalar(1+l*c*3),o.scale.setScalar(1+l*c*5),s.opacity=.8*(1-l)**2,a.opacity=1-l}),this.disposeObject(i)}async animateImpact(e,t){const i=new at;i.position.copy(t);const s=wt[e].color,r=wt[e].recoil>=3?7:wt[e].wound>0?5:3,a=[];for(let o=0;o<r;o+=1){const c=wt[e].wound>0?new Jn(.045,5,4):new nl(.04),l=new Lt({color:s,transparent:!0,opacity:.9}),d=new tt(c,l);d.userData.direction=new P(Math.cos(o*2.4),Math.sin(o*1.8),Math.sin(o)*.4).normalize(),a.push(d),i.add(d)}this.scene.add(i),await this.gunTween(ft.impact,o=>{for(const c of a){const l=c.userData.direction;c.position.copy(l).multiplyScalar(o*(wt[e].recoil>=3?.42:.25)),c.material.opacity=1-o}}),this.disposeObject(i)}async animateHitReaction(e){const t=qn.hitLean*(wt[e].recoil>=3?1.5:1);await this.gunTween(ft.hitReaction,i=>{const s=Math.sin(i*Math.PI);this.zombieModel.root.rotation.z=s*t,this.zombieModel.root.position.x=this.actor.x-s*t,this.zombieModel.head.rotation.x=s*.12}),this.zombieModel.root.rotation.z=0,this.zombieModel.root.position.x=this.actor.x,this.zombieModel.head.rotation.x=0}clearCartridges(){for(const e of this.cartridges)this.disposeObject(e);this.cartridges.length=0}setMagazineRounds(e){for(let t=0;t<this.magazineModel.witnessRounds.length;t+=1){const i=this.magazineModel.witnessRounds[t],s=e[t];if(!i||(i.visible=!!s,!s))continue;const r=i.material;r.color.setHex(wt[s].color),r.emissive.setHex(wt[s].color),r.emissiveIntensity=wt[s].wound>0?.32:.12,i.userData.ammoType=s,i.userData.sequenceIndex=t}}getMagazineInsertionPose(e,t){this.pistolModel.root.updateMatrixWorld(!0),this.magazineModel.magazineInsertAnchor.updateMatrix();const i=new P,s=new it;this.pistolModel.magazineSeatAnchor.getWorldPosition(i),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(s);const r=new P(0,-1,0).applyQuaternion(s);i.addScaledVector(r,e*t);const o=new vt().compose(i,s,new P(t,t,t)).multiply(this.magazineModel.magazineInsertAnchor.matrix.clone().invert()),c=new P,l=new P;return o.decompose(c,s,l),{position:c,quaternion:s}}attachMagazineAtSeat(){const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0);const t=e.getWorldPosition(new P),i=e.getWorldQuaternion(new it);this.pistolModel.magazineSeatAnchor.attach(e),this.magazineModel.magazineInsertAnchor.updateMatrix(),this.magazineModel.magazineInsertAnchor.matrix.clone().invert().decompose(e.position,e.quaternion,e.scale),this.pistolModel.root.updateMatrixWorld(!0);const r=e.getWorldPosition(new P),a=e.getWorldQuaternion(new it);this.magazineParentingDiagnostic=`부모 전환 위치 점프 ${t.distanceTo(r).toFixed(6)} · 회전 점프 ${rt.radToDeg(i.angleTo(a)).toFixed(6)}°`,this.seatedMagazineLocalMatrix=e.matrix.clone()}getSeatedMagazineLocalDrift(){if(!this.seatedMagazineLocalMatrix)return"측정 전";this.magazineModel.root.updateMatrix();const e=new P,t=new it,i=new P,s=new P,r=new it,a=new P;return this.magazineModel.root.matrix.decompose(e,t,i),this.seatedMagazineLocalMatrix.decompose(s,r,a),`${e.distanceTo(s).toFixed(6)} / ${rt.radToDeg(t.angleTo(r)).toFixed(6)}° / ${i.distanceTo(a).toFixed(6)}`}isMagazineSeated(){if(this.magazineModel.root.parent!==this.pistolModel.magazineSeatAnchor)return!1;const e=new P,t=new P,i=new it,s=new it;return this.pistolModel.magazineSeatAnchor.getWorldPosition(e),this.magazineModel.magazineInsertAnchor.getWorldPosition(t),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(i),this.magazineModel.magazineInsertAnchor.getWorldQuaternion(s),e.distanceToSquared(t)<1e-6&&i.angleTo(s)<1e-6&&this.magazineModel.root.scale.distanceToSquared(new P(1,1,1))<1e-6}getZombieTarget(){return this.labArena?this.labArena.target():this.zombieModel.root.position.clone().add(new P(0,1.05,.15))}aimPistolAtTarget(e){const t=this.pistolModel.root;if(this.holdingAim=!0,this.firingStance==="aimed"){const i=this.layout.cameraPosition,r=(this.layout.weaponAim.z-i.z)/(e.z-i.z);t.position.lerpVectors(i,e,r),t.position.y-=.85*this.layout.pistolScale}else t.position.copy(this.layout.weaponAim);t.quaternion.copy(bc(t.position,e));for(let i=0;i<4;i+=1){t.updateMatrixWorld(!0);const s=new P;this.pistolModel.muzzle.getWorldPosition(s);const r=new P(1,0,0).applyQuaternion(t.quaternion).normalize(),a=e.clone().sub(s).normalize(),o=new it().setFromUnitVectors(r,a);t.quaternion.premultiply(o).normalize()}t.updateMatrixWorld(!0),this.baseAimQuaternion.copy(t.quaternion),this.baseWeaponPosition.copy(t.position)}disposeObject(e){e.removeFromParent(),e.traverse(t=>{if(!(t instanceof tt))return;t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.dispose())})}resetWeaponPose(){this.holdingAim=!1,this.chamberCheckCleanup?.(),this.pistolModel.root.position.copy(this.layout.weaponRest),gn(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.setFromEuler(new Et(-.02,-.04,-.08)),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.pistolModel.slide.position.set(0,0,0)}async animateWeaponToReloadPose(){const e=this.pistolModel.root,t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=new it().setFromEuler(new Et(-.02,-.04,-.08));t.distanceToSquared(this.layout.weaponRest)<1e-6&&i.angleTo(r)<1e-4&&Math.abs(s-this.layout.pistolScale)<1e-4||(this.presentationState="재장전 자세 전환",await this.gunTween(ft.weaponReloadTransition,o=>{const c=this.easeInOut(o);e.position.lerpVectors(t,this.layout.weaponRest,c),gn(e.position,this.layout),e.quaternion.slerpQuaternions(i,r,c),e.scale.setScalar(rt.lerp(s,this.layout.pistolScale,c))})),this.resetWeaponPose()}resize=()=>{if(this.destroyed)return;const e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;const i=ry(),s=ch(i.width,i.height);this.layout=Vd(e,t,s),this.labArena&&(this.layout.pistolScale*=.76,this.layout.cameraPosition.y=2.75,this.layout.cameraTarget.y=.64),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.camera.aspect=Math.max(e,1)/Math.max(t,1),this.camera.fov=this.layout.cameraFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.labArena?.resize(this.camera),oy(this.layout,this.camera,this.pistolModel.stageAnchor.position,this.magazineModel.stageAnchor.position,this.getZombieTarget(),this.labArena?{...lh,weaponAim:{x:.82,y:.95},weaponRest:{x:.82,y:.95}}:void 0),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.magazineModel.root.scale.setScalar(this.magazineModel.root.parent===this.pistolModel.magazineSeatAnchor?1:this.layout.magazineScale),this.animationInProgress||(this.holdingAim?this.aimPistolAtTarget(this.getZombieTarget()):this.pistolModel.root.position.copy(this.layout.weaponRest)),gn(this.pistolModel.root.position,this.layout,this.holdingAim?this.baseWeaponPosition:this.layout.weaponAim),this.renderer.setSize(e,t,!1)};handleVisibilityChange=()=>{this.updateActivity()};handleBlur=()=>{this.windowBlurred=!0,this.updateActivity()};handleFocus=()=>{this.windowBlurred=!1,this.updateActivity()};updateActivity(){this.paused=document.hidden||this.windowBlurred,this.audio.setActive(!this.paused),this.clock.getDelta()}tick=()=>{if(this.destroyed)return;const e=Math.min(this.clock.getDelta(),.05);if(this.paused||!this.host.isConnected){this.animationFrame=requestAnimationFrame(this.tick);return}if(this.elapsed+=e,this.updateShotEffects(e),this.labArena?.tick(e),this.weaponHeatVisual.update(e),this.prototypeFlash>0){this.prototypeFlash=Math.max(0,this.prototypeFlash-e);const t=this.prototypeFlash/.14;this.muzzleFlash.intensity=8*t,this.pistolModel.slide.position.x=-.34*t*(this.prototypeHeavyKick?1.12:1)}this.updatePresentationDebug();for(const t of this.enemyActors){const i=t.model;if(!t.fallen){i.root.position.y=Math.sin(this.elapsed*2.35)*.032;const s=Math.sin(this.elapsed*3.1)*.16;if(i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,i.leftArm.rotation.z=-.08+s*.35,i.rightArm.rotation.z=.08-s*.35,t.posture&&(i.leftArm.rotation.x=t.posture==="guard"?1.55:t.posture==="recovery"?.35:1.1,i.rightArm.rotation.x=t.posture==="guard"?1.65:t.posture==="recovery"?.4:1.25),i.head.rotation.y=Math.sin(this.elapsed*1.45)*.045,i.threatHalo.visible){const r=1+Math.sin(this.elapsed*4.2)*.055;i.threatHalo.scale.setScalar(r),i.threatHalo.rotation.z=this.elapsed*.18}}i.root.position.z+=(t.targetZ-i.root.position.z)*Math.min(e*4,1)}this.renderer.render(this.scene,this.camera),this.animationFrame=requestAnimationFrame(this.tick)};tween(e,t,i=()=>this.firingSpeed){return new Promise(s=>{let r=0,a=performance.now();const o=c=>{if(this.destroyed){s();return}const l=Math.min(Math.max(c-a,0),50);a=c,this.paused||(r+=l*i());const d=Math.min(r/e,1);t(d),d<1?requestAnimationFrame(o):s()};requestAnimationFrame(o)})}gunTween(e,t){return this.tween(e,t,()=>this.playbackSpeed*this.firingSpeed)}gunWait(e){return this.gunTween(e,()=>{})}easeInOut(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}easeOutBack(e){return 1+(1.32+1)*Math.pow(e-1,3)+1.32*Math.pow(e-1,2)}}const hh={damageMultiplierPerPoint:.01,turnCoolingRate:.5},Sc={radius:1,consumption:.5};function wc(n){return 100+n*(hh.damageMultiplierPerPoint*100)}function rl(n){return wc(n)/100}const al=Object.freeze({halfWidth:8,depth:16,neighborRadius:3}),Oi=4,fh=.15;function Ec(n){const e=n.reduce((t,i)=>Math.max(t,i.order),0);return Number.isSafeInteger(e+1)?e+1:([...n].sort((t,i)=>t.order-i.order).forEach((t,i)=>{t.order=i+1}),n.length+1)}const yy={approach:1,advance:1,preparation:1,summonHp:35,burstDamage:32,burstRadius:3.2};function Ti(n,e,t,i={}){return Object.freeze({name:n,hp:e,footprint:t,contact:0,stats:Object.freeze({...yy,...i})})}const Ot=Object.freeze({remnant:Ti("잔존자",90,.4),pouncer:Ti("도약수",60,.52,{advance:3}),rambeast:Ti("충각수",325,.72,{approach:.8,advance:3.3}),burstSac:Ti("파열낭",45,.46,{approach:.7}),artillery:Ti("포격체",100,.66,{approach:0,preparation:3}),broodmother:Ti("무덤어미",350,1,{approach:.6}),colossus:Ti("성채수",2e3,1.4,{approach:.5,advance:2.5,preparation:2})}),vi=n=>({...Ot[n.archetype].stats,...n.overrides});function My(n){const e=n.halfWidth*2,t=Math.hypot(e,n.depth),i=2*Ot.remnant.footprint;return e>=i&&n.depth>=i&&Number.isSafeInteger(Math.ceil(t*100))&&Number.isFinite(n.neighborRadius)&&n.neighborRadius>=0}const by=n=>Ot[n.archetype].contact,Ma=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function mr(n,e,t){return n.filter(i=>i.id!==e.id&&Ma(i.position,e.position)<=t+Number.EPSILON*t*4)}function gr(n,e,t){const i=Ot[t.archetype].footprint,{x:s,z:r}=t.position;return Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s)<=n.halfWidth-i&&r>=i&&r<=n.depth-i&&e.every(a=>a.id===t.id||Ma(t.position,a.position)+1e-12>=i+Ot[a.archetype].footprint+fh)}function Sy(n,e,t){const i=Ot[t.archetype].footprint,s={x:Math.max(i-n.halfWidth,Math.min(n.halfWidth-i,t.position.x)),z:Math.max(i,Math.min(n.depth-i,t.position.z))};if(gr(n,e,{...t,position:s}))return s;for(let r=1;r<=12;r++){const a=r*8;for(let o=0;o<a;o++){const c=o*Math.PI*2/a,l={x:s.x+Math.cos(c)*r*.5,z:s.z+Math.sin(c)*r*.5};if(gr(n,e,{...t,position:l}))return l}}}function wy(n,e,t,i){if(e.length>=Oi)return;const s=e.find(a=>a.id===t.ownerId);if(!s)return;const r=Ot[s.archetype].footprint+Ot[t.archetype].footprint+fh;for(const a of[1.25,.625,0]){const o=r+a;for(let c=0;c<12;c++){const l=c*Math.PI/6,d={x:i.x+o*Math.cos(l),z:i.z+o*Math.sin(l)};if(gr(n,e,{...t,position:d}))return d}}}const Ey=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),Ay=n=>Ey.format(Math.hypot(n.x,n.z))+" m",Zn=n=>n.hit===0,$d=n=>n.slot===n.magazine.length-1,Xd=n=>n.magazine[n.slot]===n.magazine[n.slot-1],Ty={single:n=>n.hits===1,afterFirst:n=>n.hit>0,firstMulti:n=>n.hits>1&&Zn(n),lastMulti:n=>n.hits>1&&n.hit===n.hits-1},Ry={matchingEnds:n=>Zn(n)&&$d(n)&&n.magazine[0]===n.magazine[n.slot],edge:n=>Zn(n)&&(n.slot===0||$d(n)),firstAgainst:n=>n.target.directHitsThisTurn===0,repeatedTarget:(n,e)=>Zn(n)&&n.target.shotsThisTurn+1>=e,lowHealth:(n,e)=>Zn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,highHealth:(n,e)=>Zn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100>=n.target.maxHp*e,consecutive:n=>Zn(n)&&Xd(n),alternating:n=>Zn(n)&&!Xd(n)&&n.magazine.indexOf(n.magazine[n.slot])<n.slot,afterStatus:n=>Zn(n)&&n.statusOnlyBefore};class zn{modifiers;constructor(e={}){this.modifiers=ah(e).flatMap(t=>Ye[t].modifiers.map(i=>({mod:i,id:t})))}direct(e,t,i=[]){let s=e;for(const{id:r,mod:a}of this.modifiers){if(a.kind!=="baseDamage"||!(Ty[a.condition]?.(t)??("target"in t&&Ry[a.condition]?.(t,a.threshold??0))))continue;const c=Math.max(0,s+a.value);i.push({id:r,kind:a.kind,before:s,after:c,hit:t.hit}),s=c}return s}transferRate(e,t,i,s){const r=this.adjust("transferBps",e,i,{hit:s});return t?this.adjust("vulnerableTransferBps",r,i,{hit:s}):r}adjust(e,t,i,s={}){let r=t;for(const{id:a,mod:o}of this.modifiers){if(o.kind!==e||o.kind==="heatOnShot"&&!o.positions.includes(s.shot??0))continue;const c=Math.max(0,Math.min(s.max??1/0,r+o.value));c!==r&&i.push({id:a,kind:e,before:r,after:c,hit:s.hit}),r=c}return r}}function ba(n,e,t,i=0,s,r=[],a){const o=typeof t=="number"?n.vulnerable?.percent??0:t.vulnerabilityPercent,c=E=>o?Math.round(E*(100+o)/100):E,l=typeof t=="number"?c(t):Math.round(t.base*(100+o)*t.heatPercent/1e4);if(n.hp<=0||n.phase==="victory"||n.phase==="defeat"||!(l>0))return;if(!Number.isInteger(l))throw new RangeError("보정 피해는 반올림이 끝난 정수여야 합니다.");if(!Number.isSafeInteger(i)||i<0)throw new RangeError("전이율은 0 이상의 정수 베이시스 포인트여야 합니다.");const d=n.hp,u=e!=="environment"&&e!=="explosion"&&e!=="burst",f=n.previousQualifyingHit;let p=u&&f?Math.max(f.ownTransferBps,i):0;p&&s&&(p=s.transferRate(p,!!n.vulnerable,r,a));const g=u&&f?Number(BigInt(f.finalDamage)*BigInt(p)/10000n):0,_=c(g),m=c(n.wound),h=l+m+_,x=Math.max(0,d-h),y=d===1/0?0:d-x,v={source:e,modifiedDamage:l,ownTransferBps:i,appliedTransferBps:p,impactBonus:_,woundDamage:m,damage:h,before:d,after:x,removed:y},S={...n,hp:x};return x===0?(S.wound=0,S.explosionStack=0,S.previousQualifyingHit=null,S.qualifyingHitCount=0):u&&(S.previousQualifyingHit={finalDamage:h,ownTransferBps:i},S.qualifyingHitCount++),{hit:v,state:S}}function Cy(n,e,t,i,s=0,r,a,o=[],c,l=[],d=s){const u=[...n],f=u[e],p=[];let g=0,_=null;if(!t||!f||f.hp<=0||f.phase==="victory"||f.phase==="defeat")return{formation:u,hits:p,attemptedHits:g,explosion:_,remainingAtOrigin:0};const m=c??u.flatMap((S,E)=>S.hp>0&&Math.abs(E-e)<=Sc.radius?[E]:[]),h=f.explosionStack;for(const[S,E]of i.entries()){const C=l[S]??e,A=u[C];if(A.hp<=0)continue;g++;const M=ba(A,t,typeof E=="number"?E:E(A),S===0?d:s,a,o,S);M&&(p.push({...M.hit,directIndex:S,lane:C}),u[C]={...M.state,directHitsThisTurn:A.directHitsThisTurn+1})}if(h>0){_={origin:e,power:h,hits:[]};for(const S of m){const E=ba(u[S],"explosion",h);E&&(_.hits.push({lane:S,hit:E.hit}),u[S]=E.state)}}const x=(r?.consumption??Sc.consumption)*100,y=h&&a?a.adjust("explosionConsumptionPercent",x,o,{max:100}):x,v=Math.floor(h*(100-y)/100);for(const S of m){const E=u[S];if(!E.hp)continue;const C=S===e?v:E.explosionStack,A=S===e?r?.stack:r?.adjacentStack,M=C+(A??0);M!==E.explosionStack&&(u[S]={...E,explosionStack:M})}return{formation:u,hits:p,attemptedHits:g,explosion:_,remainingAtOrigin:v}}const ph={standard:{role:"attack",name:"표준탄",family:"HEALTH",base:9,heat:14},reinforced:{role:"attack",name:"강화탄",family:"HEALTH",base:20,heat:3},follow_up:{role:"attack",name:"후속탄",family:"HEALTH",base:8,previousRatio:.5,heat:5},finisher:{role:"attack",name:"종결탄",family:"HEALTH",base:8,lastBonus:1,heat:12},execution:{role:"attack",name:"처형탄",family:"HEALTH",base:6,threshold:30,bonus:2.5,heat:9},vulnerability:{role:"attack",name:"취약탄",family:"HEALTH",base:0,percent:25,turns:2,heat:5},pain:{role:"attack",name:"고통탄",family:"HEALTH",base:10,bonusFactor:2,heat:7},resonance:{role:"attack",name:"동조탄",family:"HEALTH",base:6,perRound:4,heat:4},mixed:{role:"attack",name:"혼합탄",family:"HEALTH",base:8,perType:2,heat:6},copy:{role:"attack",name:"복제탄",family:"HEALTH",base:0,heat:0},wounding_round:{role:"attack",name:"절개탄",family:"WOUND",base:5,wound:3,heat:5},serrated_round:{role:"attack",name:"톱니탄",family:"WOUND",base:3,wound:6,heat:5},split_round:{role:"attack",name:"분열탄",family:"HEALTH",base:3,hits:3,heat:5},pursuit_round:{role:"attack",name:"추격탄",family:"HEALTH",base:7,pursuitDamage:5,heat:5},echo_round:{role:"attack",name:"반향탄",family:"HEALTH",base:5,echoDamage:5,heat:5},conduit_round:{role:"attack",name:"매개탄",family:"IMPACT",base:4,transferBps:4e3,heat:5},pulse_round:{role:"attack",name:"맥동탄",family:"IMPACT",base:4,hits:2,transferBps:2e3,heat:5},wedge_round:{role:"attack",name:"쐐기탄",family:"HEALTH",base:2,secondHit:8,heat:5},convergence_round:{role:"attack",name:"집속탄",family:"HEALTH",base:4,perPriorHit:2,heat:5},explosive:{role:"attack",name:"폭발탄",family:"EXPLOSION",base:5,heat:5,stack:4},highExplosive:{role:"attack",name:"고폭탄",family:"EXPLOSION",base:6,heat:5,stack:6},stickyCharge:{role:"attack",name:"접착폭약탄",family:"EXPLOSION",base:1,heat:5,stack:8},dispersal:{role:"attack",name:"확산탄",family:"EXPLOSION",base:3,heat:5,stack:2,adjacentStack:2},residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumption:.25}};function In(n,e,t,i){return{role:"support",family:"SUPPORT",base:0,heat:0,name:n,scope:e,summary:t,detail:i}}const Py={amplify_round:In("증폭탄","다음 탄","중첩 ×2","고유 상처·폭발치 부여량을 두 배로 늘립니다. 인접 부여도 포함합니다."),lead_round:In("선도탄","남은 탄","첫 타격 +6","첫 발로 장전하면 뒤따르는 공격탄마다 첫 타격의 기본 피해가 6 증가합니다."),repeat_round:In("반복탄","다음 탄","첫 타격 1회 추가","첫 고유 타격의 기본값으로 주 표적을 한 번 더 타격합니다."),overheat_round:In("과열탄","남은 탄","고유 발열 ×2","이후 공격탄의 고유 발열만 두 배로 늘립니다."),terminal_round:In("종착탄","다음 탄","종결 조건 충족","다음 공격이 종결탄 또는 그 복제이면 마지막 탄 조건을 충족합니다. 다른 공격도 효과를 소모합니다."),insulate_round:In("보온탄","턴 종료","냉각량 0","이번 턴의 일반 냉각을 건너뜁니다. 적은 평소처럼 행동합니다."),heat_charge_round:In("열전환탄","다음 탄","소모 열 ×1.5","현재 열의 절반을 내림하여 최대 20 소모하고 그 1.5배를 내림해 첫 타격에 더합니다."),preserve_round:In("보존탄","다음 탄","특수탄 1발 보존","다음 공격탄이 특수탄이면 재고를 보존합니다. 표준탄도 효과를 소모합니다."),bank_round:In("축적탄","다음 턴","선행 공격당 +6","앞서 활성화한 공격탄마다 다음 턴 첫 공격의 첫 타격에 +6, 최대 +18."),conduct_round:In("전도탄","다음 탄","전이율 ≥30%","첫 직접 타격의 고유 충격 전이율을 최소 30%로 올립니다.")},we={...ph,vent_round:{role:"attack",name:"방열탄",family:"HEALTH",base:8,heat:0,detail:"열을 최대 20 소모해 첫 타격에 더하고 남은 열로 피해를 계산합니다."},bequest_round:{role:"attack",name:"유산탄",family:"HEALTH",base:10,heat:3,detail:"직접 처치 시 남은 상처·기폭 후 폭발치의 절반을 가장 가까운 이웃에게 넘깁니다."},relay_round:{role:"attack",name:"중계탄",family:"HEALTH",base:6,heat:5,detail:"주 표적 전환 시 직전 공격의 직접 피해 75%를 내림해 최대 24 더합니다."},transmute_round:{role:"attack",name:"전환탄",family:"HEALTH",base:6,heat:4,detail:"상처를 최대 4 소모합니다. 기폭 후 표적이 생존하면 소모량의 두 배를 폭발치로 부여합니다."},fork_round:{role:"attack",name:"분기탄",family:"HEALTH",base:6,heat:4,detail:"주 표적과 가장 가까운 인접 적에게 각각 기본 피해 6을 줍니다."},linked_round:{role:"attack",name:"연동탄",family:"HEALTH",base:6,heat:4,detail:"앞서 활성화한 지원탄 종류마다 기본 피해 4의 타격을 최대 두 번 추가합니다."},...Py};function xt(n){return typeof n=="string"&&Object.hasOwn(we,n)}function Os(n){return typeof n=="string"&&Object.hasOwn(ph,n)}function Cn(n){return we[n].role==="support"}class Ly{constructor(e){this.bank=e}bank;activated=new Set;pending=new Map;attacks=0;prepared=0;activate(e,t,i){const s=e==="heat_charge_round"?Math.min(20,Math.floor(i/2)):0,r=e==="heat_charge_round"?Math.floor(s*1.5):e==="bank_round"?Math.min(18,this.attacks*6):1,a=this.pending.get(e),o=e==="lead_round"&&t!==0?"첫 탄 조건 불충족":r?a&&a.value>=r?"중복 · 추가 효과 없음":"":e==="bank_round"?"앞선 공격 없음":"사용할 열 없음",c={index:t,round:e,value:r,heatBefore:i,heatAfter:i-(o?0:s),applied:!o,note:o||(e==="bank_round"||e==="heat_charge_round"?"+"+r:we[e].summary)};return this.activated.add(e),o||(this.pending.set(e,c),e==="bank_round"&&(this.prepared=r)),c}consumeAttack(){this.attacks++,this.bank=0;for(const e of this.pending.keys())we[e].scope==="다음 탄"&&this.pending.delete(e)}}function Sa(n,e){const t=Array.from(n);return e>0&&t.length===e&&t.every(xt)?Object.freeze(t):null}function Iy(n,e,t=0){const i=new Map;for(const m of n)i.set(m,(i.get(m)??0)+1);const s=Math.max(0,...i.values());let r={source:null,bonus:0};const a=new Ly(t);let o,c=0,l,d=!1;const u=new zn(e);function f(m,h,x){const y=[],v=x.hasFired?x.weaponHeat:u.adjust("openingHeat",x.weaponHeat,y),S=a.activate(m,h,v);return S.heatAfter+=u.adjust("heatOnShot",0,y,{shot:h+1}),l=void 0,d=!1,{...S,activations:y}}function p(m,h,x,y,v,S){const E=n[x];if(Cn(E))throw new Error("지원탄에는 공격 표적을 지정할 수 없습니다.");let C=m[h];const A=a.pending,M=[];if(E!=="copy"){const ee=we[E].base;let me=0;if(E==="follow_up"){const Ce=u.adjust("inheritancePercent",we.follow_up.previousRatio*100,M);me=c*Ce/100}E==="finisher"&&x===n.length-1&&(me=ee*we.finisher.lastBonus),E==="execution"&&Number.isFinite(C.maxHp)&&C.hp*100<=C.maxHp*we.execution.threshold&&(me=ee*we.execution.bonus),E==="resonance"&&(me=s*we.resonance.perRound),E==="mixed"&&(me=i.size*we.mixed.perType),E==="convergence_round"&&(me=C.qualifyingHitCount*we[E].perPriorHit),E==="relay_round"&&o!==void 0&&h!==o&&(me=Math.min(24,Math.floor(c*.75))),r={source:E,bonus:me},E==="linked_round"&&(r.linkedHits=Math.min(2,a.activated.size)),E==="pursuit_round"&&l!==void 0&&l!==we[E].family&&(r.pursuitDamage=we[E].pursuitDamage)}const{source:b,bonus:R}=r;let D=y.hasFired?y.weaponHeat:u.adjust("openingHeat",y.weaponHeat,M);const N=b==="vent_round"?Math.min(D,20):0;D-=N;const z=b==="transmute_round"?Math.min(4,C.wound):0;z&&(C={...C,wound:C.wound-z},m=m.map((ee,me)=>me===h?C:ee));let V=b?C.vulnerable?.percent??0:0;b==="pain"&&(V*=we.pain.bonusFactor);const B=b?we[b]:void 0,j=B?.base??0,W=B&&"hits"in B?B.hits:1,re=j>0?Array(W).fill(j):[];B&&"secondHit"in B&&re.push(B.secondHit),r.pursuitDamage&&re.push(r.pursuitDamage);const ce=[];b==="fork_round"&&S!==void 0&&(ce[re.length]=S,re.push(j));for(let ee=0;ee<(r.linkedHits??0);ee++)re.push(4);A.has("repeat_round")&&j&&re.push(j);const K=b==="finisher"&&!R&&A.has("terminal_round")?j:0,H=N+K+a.bank+(A.get("heat_charge_round")?.value??0)+(A.has("lead_round")?6:0),pe=A.has("amplify_round")?2:1,Ae=B&&"transferBps"in B?B.transferBps:0,F=C.hp;let ne=0;const Q=[],ye=re.map((ee,me)=>Ce=>{const le=u.direct(ee+(me===0?R+H:0),{magazine:n,slot:x,hit:me,hits:re.length,statusOnlyBefore:d,target:Ce},M);Q.push({original:ee,adjusted:le});const be=ce[me]===void 0?V:Ce.vulnerable?.percent??0;return ne+=le*(100+be)/100,{base:le,vulnerabilityPercent:be,heatPercent:wc(D)}}),_e=B&&"stack"in B?{...B,stack:B.stack*pe,adjacentStack:("adjacentStack"in B?B.adjacentStack:0)*pe}:void 0,Re=Cy(m,h,b?E:null,ye,Ae,_e,u,M,v,ce,A.has("conduct_round")?Math.max(3e3,Ae):Ae);C=Re.formation[h];const{hits:Ke,explosion:Te,attemptedHits:I}=Re,te=re.slice(0,I).reduce((ee,me)=>ee+me,0),J=Ke.reduce((ee,me)=>ee+me.damage,0)+(Te?.hits.find(ee=>ee.lane===h)?.hit.damage??0);c=Ke.reduce((ee,me)=>ee+me.modifiedDamage,0);const se=C.hp,Y=b==="vulnerability"&&se>0,de=se>0&&B&&"wound"in B?B.wound*pe:0,oe=Y?u.adjust("vulnerabilityPercent",we.vulnerability.percent,M):0;d=Y&&!Ke.length&&!Te?.hits.length;const ge=Y?{percent:oe,remaining:we.vulnerability.turns}:C.vulnerable,$e=D+u.adjust("heatOnShot",we[E].heat*(A.has("overheat_round")?2:1),M,{shot:x+1});o=h,l=we[E].family;const He=se>0&&B&&"echoDamage"in B?B.echoDamage:void 0;Re.formation[h]={...C,shotsThisTurn:C.shotsThisTurn+1,wound:C.wound+de,explosionStack:C.explosionStack+(se>0?z*2:0),vulnerable:ge};const L=F===1/0?0:F-se,w={amplify_round:!!de||!!_e?.stack&&se>0||!!_e?.adjacentStack&&Re.formation.some((ee,me)=>me!==h&&v?.includes(me)&&ee.hp>0),conduct_round:!!j&&Ae<3e3,repeat_round:!!j&&Ke.some(ee=>ee.directIndex===re.length-1),preserve_round:E!=="standard",terminal_round:!!K,overheat_round:we[E].heat>0,lead_round:!!j,heat_charge_round:!!j,bank_round:!1,insulate_round:!1},G=[...A.values()].filter(ee=>["다음 탄","남은 탄"].includes(we[ee.round].scope)).map(ee=>({index:ee.index,useful:w[ee.round]})),q=A.has("preserve_round")&&E!=="standard",ae=a.bank;a.consumeAttack();const Z={index:x,round:E,supportUses:G,preserved:q,bankUsed:ae,spentHeat:N,convertedWound:z,before:F,after:se,removed:L,baseDamage:te,preHeatDamage:ne,damage:J,percent:V,applied:Y,heatBefore:D,heatAfter:$e,hits:Ke,woundApplied:de,source:b,bonus:R,explosion:Te,appliedVulnerability:oe,activations:M,directBases:Q},Ie=b==="bequest_round"&&Ke.some(ee=>ee.lane===h&&ee.after===0)?{wound:Math.floor(m[h].wound/2),explosionStack:Math.floor(Re.remainingAtOrigin/2)}:void 0;return{formation:Re.formation,shot:Z,echoPower:He,inheritance:Ie}}function g(m,h,x){const y=[],v=ba(m,"echo",{base:h,vulnerabilityPercent:m.vulnerable?.percent??0,heatPercent:wc(x)},0,u,y);return v&&{...v,activations:y}}function _(m){const h=[];return{cooling:a.pending.has("insulate_round")?0:u.adjust("cooling",m*hh.turnCoolingRate,h),activations:h}}return{fire:p,echo:g,cool:_,activate:f,support:a}}function Dy(n){return{...n,shotsThisTurn:0,directHitsThisTurn:0,wound:Math.floor(n.wound/2),previousQualifyingHit:null,qualifyingHitCount:0}}function Uy(n){const e=n.vulnerable;return{...n,vulnerable:e&&e.remaining>1?{...e,remaining:e.remaining-1}:null}}const Ny={artillery:12,shockwave:18},Fy=2,mh=.5;function gh(n,e=!1){return{...structuredClone(n),maxHp:n.hp,hp:n.initialHp??n.hp,aiStep:0,deathProcessed:!1,shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0,wound:0,explosionStack:n.initialExplosion??0,...e&&n.archetype==="broodmother"?{summonsRemaining:Fy}:{},bossPhase:e&&n.archetype==="colossus"?(n.initialHp??n.hp)<=n.hp*mh?2:1:void 0,vulnerable:n.initialVulnerability?{percent:n.initialVulnerability,remaining:we.vulnerability.turns}:null}}function Oy(n,e){return n.map(t=>gh(t,e)).sort((t,i)=>t.order-i.order)}function qd(n){const e=[];for(;;){const t=n.find(a=>a.hp===0&&!a.deathProcessed);if(!t)break;if(t.deathProcessed=!0,e.push({type:"death",enemyId:t.id}),t.archetype==="broodmother")for(const a of n.filter(o=>o.hp>0&&o.ownerId===t.id))a.hp=0,a.deathProcessed=!0,e.push({type:"collapse",enemyId:a.id,ownerId:t.id});if(t.archetype!=="burstSac")continue;const{burstDamage:i,burstRadius:s}=vi(t),r=[];for(const a of mr(n,t,s)){const o=ba(a,"burst",i);o&&(Object.assign(a,o.state),r.push({targetId:a.id,hit:o.hit}))}e.push({type:"burst",enemyId:t.id,hits:r})}for(const t of n)t.bossPhase===1&&t.hp>0&&t.hp<=t.maxHp*mh&&(t.bossPhase=2,t.aiStep=0);return e}function Na(n,e=n.aiStep){if(n.bossPhase===2)return e%2===0?"windup":"ranged";if(n.summonsRemaining===0)return"move";const{preparation:t}=vi(n);switch(n.archetype){case"pouncer":return e%(t+1)<t?"prepare":"leap";case"artillery":return e<t?"aim":"ranged";case"broodmother":return e%(t+1)===0?"summon":"move";case"rambeast":case"colossus":{const i=e%(t+2);return i===0?"move":i<=t?n.archetype==="colossus"?"windup":"brace":n.archetype==="colossus"?"heavyAdvance":"charge"}default:return"move"}}const zy=new Set(["prepare","brace","aim","windup"]);function ky(n){return n.hp>0&&n.aiStep>0&&zy.has(Na(n,n.aiStep-1))}function By(n){const e=Na(n);if(n.bossPhase===2)return e==="windup"?"2단계 · 충격파 준비":"2단계 · 충격파";const{preparation:t}=vi(n),s=e==="aim"?`포격 준비 ${n.aiStep+1}/${t}`:{move:"접근",prepare:"도약 준비",leap:"도약",brace:"돌진 준비",charge:"돌진",aim:"포격 준비",ranged:"포격",summon:"소환",skipSummon:"소환 대기",windup:"강습 준비",heavyAdvance:"강습"}[e];return n.bossPhase===1?`1단계 · ${s}`:s}function vh(n,e){return n==="move"?vi(e).approach:n==="leap"||n==="charge"||n==="heavyAdvance"?vi(e).advance:0}function _h(n,e=Na(n)){if(n.hp<=0)return;if(e==="ranged"){const r=n.bossPhase===2?"shockwave":"artillery";return{kind:"ranged",cause:r,damage:Ny[r]}}const t=Math.hypot(n.position.x,n.position.z),i=vh(e,n);if(i>0&&Math.max(0,t-i)<=by(n))return{kind:"contact"}}function xh(n,e,t,i=!1){let s=Na(t);const r=[],a=vi(t),o=_h(t,s);switch(t.aiStep++,s){case"ranged":i&&t.archetype==="artillery"&&(t.aiStep=0);break;case"summon":{let c=e.length+1;for(;e.some(u=>u.id===`spawn-${c}`);)c++;const l={id:`spawn-${c}`,order:0,archetype:"remnant",hp:a.summonHp,position:t.position,ownerId:t.id},d=wy(n,e.filter(u=>u.hp>0),l,t.position);if(!d){s="skipSummon";break}e.push(gh({...l,position:d,order:Ec(e)})),t.summonsRemaining!==void 0&&t.summonsRemaining--,r.push({type:"spawn",enemyId:l.id,ownerId:t.id});break}case"move":case"leap":case"charge":case"heavyAdvance":{const c=Math.hypot(t.position.x,t.position.z),l=vh(s,t),d=Math.max(0,c-l),u=c>0?d/c:0;t.position={x:t.position.x*u,z:t.position.z*u};break}}return{action:s,threat:o,events:r}}function Hy(n,e){const t=new Map,i=structuredClone(e.filter(r=>r.hp>0)),s=[...i];for(const r of s){const{threat:a}=xh(n,i,r,!0);a&&t.set(r.id,{inTurns:1,threat:a})}for(const r of s){if(t.has(r.id))continue;const a=_h(r);a&&t.set(r.id,{inTurns:2,threat:a})}return t}function yh(n){if(!Object.entries(n).every(([e,t])=>xt(e)&&e!=="standard"&&Number.isSafeInteger(t)&&t>=0))throw new RangeError("특수탄 보유량은 0 이상의 정수여야 합니다.");return{...n}}function vr(n,e,t=[]){if(e==="standard")return 1/0;const i=n[e]??0;return!Number.isSafeInteger(i)||i<0?0:i-t.filter(s=>s===e).length}function Ks(n,e,t){const i=[];for(let s=0;s<t;s++){const r=e[s];i.push(xt(r)&&vr(n,r,i)>0?r:null)}return i}function Rs(n,e){const t=Ks(n,e,e.length);return e.every((i,s)=>t[s]===i)}function jd(n,e){if(e==="standard")return n;const t=vr(n,e);if(t<1)throw new RangeError("남은 탄약이 부족합니다.");return{...n,[e]:t-1}}function Yd(n,e,t,i){if(n.enemies.length>Oi)throw new RangeError("최대 네 마리까지 배치할 수 있습니다.");if(i!==void 0&&(!Number.isSafeInteger(i)||i<=0))throw new RangeError("진입 체력이 올바르지 않습니다.");const s=Oy(n.enemies,i!==void 0);return{arena:{...n.arena},enemies:s,playerHp:i,targetId:s.find(r=>r.id===t)?.id??s[0]?.id??"",weaponHeat:n.initialHeat??0,hasFired:!1,turns:0,phase:"planning",ownedAmmo:{...e},remainingAmmo:yh(e),stats:{cartridges:0,hits:0,damageTaken:0,usedAmmo:{},hpRemoved:0,overkill:0,kills:0,summons:0,collapses:0,damage:{direct:0,echo:0,wound:0,impact:0,explosion:0,burst:0},activations:{}}}}function Vy(n,e){return n.phase!=="planning"||!n.enemies.some(t=>t.id===e&&t.hp>0)?n:{...n,targetId:e}}function Zd(n,e){if(n.enemies.some(i=>i.hp>0&&i.id===e.id))return;const t=n.enemies.filter(i=>i.hp>0);n.targetId=(t.find(i=>i.order>e.order)??t[0])?.id??""}function la(n,e){n.hits++,n.hpRemoved+=e.removed,n.overkill+=e.damage-e.removed,n.damage.wound+=e.woundDamage,n.damage.impact+=e.impactBonus;const t=e.source==="echo"||e.source==="explosion"||e.source==="burst"?e.source:"direct";n.damage[t]+=e.modifiedDamage}function ta(n,e){for(const{id:t}of e)n.activations[t]=(n.activations[t]??0)+1}function To(n,e){for(const t of e)if(t.type==="death"&&n.kills++,t.type==="collapse"&&n.collapses++,t.type==="spawn"&&n.summons++,t.type==="burst")for(const{hit:i}of t.hits)la(n,i)}function*Jd(n,e,t={}){if(n.phase!=="planning"||e.length>xn(t))return;const i=Sa(e,e.length);if(!i||!Rs(n.remainingAmmo,i)||!n.enemies.some(f=>f.hp>0))return;const s=structuredClone(n);s.phase="firing";const r=Iy(i,t,n.bank),a=[],o=(f,p=[])=>({...f,state:structuredClone(s),events:p});function c(f){return s.phase=f,delete s.bank,delete s.effects,s.finalStock={...s.remainingAmmo},s.remainingAmmo=yh(s.ownedAmmo),s.weaponHeat=0,o({kind:f})}for(const[f,p]of i.entries()){if(!s.enemies.some(M=>M.hp>0))break;if(s.stats.cartridges++,s.stats.usedAmmo[p]=(s.stats.usedAmmo[p]??0)+1,Cn(p)){const M=r.activate(p,f,s);ta(s.stats,M.activations),s.hasFired=!0,s.weaponHeat=M.heatAfter,s.remainingAmmo=jd(s.remainingAmmo,p),s.effects=[...r.support.pending.values()],yield o({kind:"support",support:M});continue}const g=s.enemies.find(M=>M.id===s.targetId&&M.hp>0)??s.enemies.find(M=>M.hp>0);s.targetId=g.id;const _=s.enemies.indexOf(g),m=mr(s.enemies.filter(M=>M.hp>0),g,s.arena.neighborRadius),h=s.enemies.flatMap((M,b)=>M===g||m.includes(M)?[b]:[]),x=M=>[...M].sort((b,R)=>Ma(b.position,g.position)-Ma(R.position,g.position)||b.order-R.order||b.id.localeCompare(R.id))[0],y=x(m),{formation:v,shot:S,echoPower:E,inheritance:C}=r.fire(s.enemies,_,f,s,h,y&&s.enemies.indexOf(y));s.enemies=v,S.preserved||(s.remainingAmmo=jd(s.remainingAmmo,p)),s.effects=[...r.support.pending.values()],s.bank=r.support.bank;for(const M of S.hits)la(s.stats,M);for(const{hit:M}of S.explosion?.hits??[])la(s.stats,M);ta(s.stats,S.activations),s.weaponHeat=S.heatAfter,s.hasFired=!0,E&&a.push({shotIndex:f,targetId:g.id,power:E,heat:S.heatBefore});const A=qd(s.enemies);if(C){const M=x(mr(s.enemies.filter(b=>b.hp>0),g,s.arena.neighborRadius));M&&(S.inheritance={...C,lane:s.enemies.indexOf(M)},M.wound+=C.wound,M.explosionStack+=C.explosionStack)}To(s.stats,A),Zd(s,g),yield o({kind:"shot",shot:S,targetId:g.id},A)}for(const f of a){const p=s.enemies.findIndex(x=>x.id===f.targetId&&x.hp>0);if(p<0)continue;const g=r.echo(s.enemies[p],f.power,f.heat);if(!g)continue;const _=s.enemies.find(x=>x.id===s.targetId);s.enemies[p]=g.state;const m={shotIndex:f.shotIndex,hit:g.hit,activations:g.activations};la(s.stats,g.hit),ta(s.stats,g.activations);const h=qd(s.enemies);To(s.stats,h),Zd(s,_),yield o({kind:"echo",echo:m,targetId:f.targetId},h)}const{cooling:l,activations:d}=r.cool(s.weaponHeat);s.bank=r.support.prepared,delete s.effects,s.turns++,s.weaponHeat-=l,s.enemies=s.enemies.map(Dy),ta(s.stats,d),yield o({kind:"turn",cooling:l,activations:d});const u=s.enemies.filter(f=>f.hp>0);if(!u.length){yield c("victory");return}s.phase="approach";for(const f of u){if(f.hp<=0)continue;const{action:p,events:g,threat:_}=xh(s.arena,s.enemies,f,s.playerHp!==void 0);let m=0,h=!1;if(_&&(s.playerHp===void 0?h=!0:(m=_.kind==="contact"?s.playerHp:Math.min(s.playerHp,_.damage),s.playerHp-=m,s.stats.damageTaken+=m,h=s.playerHp===0,h&&(s.deathCause=_.kind==="contact"?"contact":_.cause))),To(s.stats,g),yield o({kind:"approach",actorId:f.id,action:p,damage:m,lethal:h},g),h){yield c("defeat");return}}s.enemies=s.enemies.map(Uy),s.phase="planning",yield o({kind:"cleanup"})}function Gy(n){return n.state.enemies.some(e=>e.hp>0)?n.kind==="approach"?n.lethal?0:500:n.kind==="support"||n.kind==="shot"||n.kind==="echo"?300:0:0}function mt(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Mh(n,e){const t=URL.createObjectURL(new Blob([e],{type:"application/json"})),i=document.createElement("a");i.href=t,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}const Wy={explosive:1,highExplosive:3,stickyCharge:1,dispersal:1,residual:1},$y=n=>Wy[n]??0,Xy=n=>$y(n)>=3,Ro=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),qy={planning:"사격 준비",firing:"자동 사격 중",approach:"감염체 행동",victory:"승리",defeat:"패배"},bh=`<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${Kt("heat")} 무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;function Sh(n,e,t,i){const s=c=>n.querySelector(c),{state:r}=t,a=t.frames.at(-1);if(s("[data-phase-label]").textContent=qy[r.phase],e.setAttachments(t.loadout),i==="shot"&&a?.kind==="shot"&&e.showLabShot(a.targetId,we[a.shot.round].name,Xy(a.shot.round),a.shot.explosion?.power),i==="approach"&&a?.kind==="approach"&&e.showLabAction(a.actorId,a.action),i&&a?.kind===i)for(const c of a.events)c.type==="burst"&&e.showLabBurst(c.enemyId);e.setLabEnemies(r.enemies.map(c=>({...c,...c.position,prepared:ky(c)})),r.targetId,r.arena),e.setWeaponHeat(r.weaponHeat,i==="reset"||i==="victory"||i==="defeat"),s("[data-weapon-heat]").textContent=Ro.format(r.weaponHeat),s("[data-heat-multiplier]").textContent="×"+rl(r.weaponHeat).toFixed(2),s("[data-turns]").textContent=String(r.turns);const o=r.playerHp!==void 0&&r.phase==="planning"?Hy(r.arena,r.enemies):void 0;s(".lab-targets").innerHTML=r.enemies.filter(c=>c.hp>0).map(c=>{const l=r.playerHp===void 0?[]:mr(r.enemies.filter(p=>p.hp>0),c,r.arena.neighborRadius),d=o?.get(c.id);let u="";if(d){const{inTurns:p,threat:g}=d,_=g.kind==="contact"||r.playerHp<=g.damage,m=g.kind==="contact"?"접촉 즉사":`피해 ${g.damage}${_?" · 치명":""}`;u=`<span class="threat-forecast" data-threat-turn="${p}"><span>${p===1?"이번 턴":"다음 턴"} 예상</span> <strong${_&&p===1?' class="fatal-intent"':""}>${m}</strong></span>`}const f=[l.length?`<span>인접 ${l.map(p=>p.order+"번").join("·")}</span>`:"",c.ownerId?"<span>새끼</span>":"",c.wound?`<span>${Kt("wound")} 상처 ${c.wound}</span>`:"",c.vulnerable?`<span>${Kt("vulnerability")} 취약 +${c.vulnerable.percent}% · ${c.vulnerable.remaining}턴</span>`:"",c.explosionStack?`<span>${Kt("explosive")} 폭발치 ${c.explosionStack}</span>`:""].filter(Boolean);return`<button class="target-card" data-target="${mt(c.id)}" aria-pressed="${r.targetId===c.id}" ${r.phase==="planning"?"":"disabled"}><strong>${c.order} · ${Ot[c.archetype].name}</strong><b>${Ro.format(c.hp)} / ${Ro.format(c.maxHp)} 체력</b><i><i style="width:${100*c.hp/c.maxHp}%"></i></i><span>${Ay(c.position)} · ${By(c)}</span>${u}${f.length?`<em class="lab-target-statuses">${f.join("")}</em>`:""}</button>`}).join("")}const wa="zombie-shot.combat-lab.v1.setup.",ti=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Cs=(n,e)=>Object.keys(n).every(t=>e.includes(t)),xs=n=>typeof n=="string"&&n.trim().length>0,zs=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=0,Ea=n=>zs(n)&&n>0,Aa=n=>typeof n=="number"&&Number.isFinite(n),da=n=>Aa(n)&&n>=0,Kd=n=>Aa(n)&&n>0,Ac=n=>n===void 0||zs(n),wh=n=>n.version===1&&xs(n.id)&&xs(n.name)&&typeof n.purpose=="string",Qd={approach:da,advance:da,preparation:Ea,summonHp:Ea,burstDamage:zs,burstRadius:da};function jy(n){return ti(n)&&Cs(n,["id","order","position","hp","archetype","overrides","ownerId","initialHp","initialVulnerability","initialExplosion"])&&xs(n.id)&&zs(n.order)&&xs(n.archetype)&&Object.hasOwn(Ot,n.archetype)&&ti(n.position)&&Cs(n.position,["x","z"])&&Aa(n.position.x)&&Aa(n.position.z)&&Ea(n.hp)&&(n.initialHp===void 0||Ea(n.initialHp)&&n.initialHp<=n.hp)&&Ac(n.initialVulnerability)&&Ac(n.initialExplosion)&&(n.ownerId===void 0||xs(n.ownerId))&&(n.overrides===void 0||ti(n.overrides)&&Object.entries(n.overrides).every(([e,t])=>Object.hasOwn(Qd,e)&&Qd[e](t)))}function ol(n){if(!ti(n)||!Cs(n,["version","id","name","purpose","seed","arena","enemies","initialHeat"])||!wh(n)||!zs(n.seed)||!Ac(n.initialHeat)||!ti(n.arena)||!Cs(n.arena,["halfWidth","depth","neighborRadius"])||!Kd(n.arena.halfWidth)||!Kd(n.arena.depth)||!da(n.arena.neighborRadius)||!Array.isArray(n.enemies)||n.enemies.length>Oi||!n.enemies.every(jy))return!1;const e=n,{enemies:t}=e;return My(e.arena)&&new Set(t.map(i=>i.id)).size===t.length&&new Set(t.map(i=>i.order)).size===t.length&&t.every(i=>gr(e.arena,t,i)&&(i.ownerId===void 0||i.archetype==="remnant"&&t.some(s=>s.id===i.ownerId&&s.archetype==="broodmother")))}function Yy(n,e){if(!ti(n)||!Cs(n,["version","id","name","purpose","weapon","ownedAmmo","attachments","magazine","recipes"])||!wh(n)||n.weapon!=="p220"||!ti(n.ownedAmmo)||!ti(n.attachments)||!Object.entries(n.ownedAmmo).every(([s,r])=>xt(s)&&s!=="standard"&&zs(r))||!Object.entries(n.attachments).every(([s,r])=>Bn.includes(s)&&typeof r=="string"&&rn(r,"p220",s)))return!1;const t=xn(n.attachments),i=s=>Array.isArray(s)&&!!Sa(s,t);return Array.isArray(n.magazine)&&(e?n.magazine.length===0:i(n.magazine))&&Rs(n.ownedAmmo,n.magazine)&&(n.recipes===void 0||Array.isArray(n.recipes)&&n.recipes.every(i))}function _r(n,e=!1){return ti(n)&&n.version===1&&Cs(n,["version","stage","build","targetId"])&&ol(n.stage)&&Yy(n.build,e)&&(n.targetId===void 0||n.stage.enemies.some(t=>t.id===n.targetId))}function Eh(n){let e;try{e=JSON.parse(n)}catch{throw new Error("설정 JSON을 읽을 수 없습니다.")}if(!_r(e))throw new Error("설정 버전, 배치, 장비 또는 탄약을 확인하세요.");return e}function Ah(n){if(!_r(n))throw new Error("배치와 탄창을 확인하세요.");return JSON.stringify(n,null,2)}function Zy(n,e,t=localStorage){if(!xs(n))throw new Error("저장할 이름을 입력하세요.");t.setItem(wa+n.trim(),Ah(e))}function Jy(n,e=localStorage){const t=e.getItem(wa+n.trim());if(!t)throw new Error("저장된 설정이 없습니다.");return Eh(t)}function Ky(n=localStorage){const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);i?.startsWith(wa)&&e.push(i.slice(wa.length))}return e.sort((t,i)=>t.localeCompare(i,"ko"))}class Tc{slots;loadout;hidden=[];constructor(e,t,i){this.loadout=Object.freeze({...e}),this.slots=Object.freeze(Ks(i,t,xn(e)))}get locked(){return Sa(this.slots,xn(this.loadout))}fit(e){const t=Ks(e,this.slots,this.slots.length);t.some((i,s)=>i!==this.slots[s])&&(this.slots=Object.freeze(t))}setLoadout(e,t){const i=xn(e);if(i!==this.slots.length){const s=[...this.slots,...this.hidden];this.hidden=s.slice(i),this.slots=Object.freeze(Ks(t,s,i))}this.loadout=Object.freeze({...e})}equip(e,t,i){if(t&&!rn(t,"p220",e))return!1;const s={...this.loadout};return t?s[e]=t:delete s[e],this.setLoadout(s,i),!0}edit(e,t,i){if(!Number.isInteger(e)||e<0||e>=this.slots.length||t!==null&&!xt(t))return!1;const s=this.slots.map((r,a)=>a===e?t:r);return Rs(i,s)?(this.slots=Object.freeze(s),!0):!1}swap(e,t){if(this.slots[e]===void 0||this.slots[t]===void 0)return!1;const i=[...this.slots];return[i[e],i[t]]=[i[t],i[e]],this.slots=Object.freeze(i),!0}load(e,t){if(e.length>this.slots.length)return!1;const i=Sa(e,e.length);return!i||!Rs(t,i)?!1:(this.slots=Object.freeze(Ks(t,i,this.slots.length)),this.hidden=[],!0)}clear(){this.slots=Object.freeze(this.slots.map(()=>null)),this.hidden=[]}}class Th{constructor(e,t,i){if(this.onChange=t,this.entryHp=i,!_r(e,i!==void 0)||!e.stage.enemies.length)throw new Error("시작 배치를 확인하세요.");this.starting=structuredClone(e),this.state=Yd(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp),this.plan=new Tc(e.build.attachments,e.build.magazine,this.state.remainingAmmo)}onChange;entryHp;starting;state;plan;get slots(){return this.plan.slots}get loadout(){return this.plan.loadout}get snapshot(){return structuredClone(this.starting)}committedCells=[];lastMagazine;intended;modified=!1;history=[];frames=[];generation=0;timer;get shots(){return this.frames.flatMap(e=>e.kind==="shot"?[e.shot]:[])}get echoes(){return this.frames.flatMap(e=>e.kind==="echo"?[e.echo]:[])}get canFire(){return this.state.phase==="planning"&&this.slots.some(xt)&&Rs(this.state.remainingAmmo,this.slots)}currentBuild(){const e=this.plan.locked??this.intended;if(!e||e.length!==this.slots.length)return;const t=structuredClone(this.starting.build);return t.attachments={...this.loadout},t.magazine=[...e],this.modified&&(t.id="custom-build",t.name="사용자 빌드",t.recipes=[]),t}edited(e=!0,t=!1){if(e){this.modified=!0;const i=t&&this.intended?.length===this.slots.length?this.intended:void 0;this.intended=this.plan.locked??i,this.onChange()}return e}equip(e,t){return this.state.phase==="planning"&&this.edited(this.plan.equip(e,t,this.state.remainingAmmo),!0)}clearAttachments(){return this.state.phase!=="planning"?!1:(this.plan.setLoadout({},this.state.remainingAmmo),this.edited(!0,!0))}edit(e,t){return this.state.phase==="planning"&&this.edited(this.plan.edit(e,t,this.state.remainingAmmo))}swap(e,t){return this.state.phase==="planning"&&this.edited(this.plan.swap(e,t))}clearMagazine(){return this.state.phase!=="planning"?!1:(this.plan.clear(),this.edited())}loadRecipe(e){return this.state.phase!=="planning"||!this.plan.load(e,this.state.remainingAmmo)?!1:(this.intended=this.plan.locked??void 0,this.starting.build.magazine.every((t,i)=>t===e[i])||(this.modified=!0),this.onChange(),!0)}selectTarget(e){return this.state.phase!=="planning"||!this.state.enemies.some(t=>t.id===e&&t.hp>0)?!1:(this.state=Vy(this.state,e),this.onChange(),!0)}preview(){const e=this.slots.filter(xt);return this.canFire?[...Jd(this.state,e,this.loadout)]:[]}fire(){const e=this.slots.filter(xt);if(!this.canFire)return!1;const t=Jd(this.state,e,{...this.loadout}),i={targetId:this.state.targetId,magazine:[...e],attachments:{...this.loadout},fired:[]};this.committedCells=this.slots.flatMap((a,o)=>a?[o]:[]),this.history.push(i),this.intended=this.lastMagazine=e,this.frames=[];const s=++this.generation,r=()=>{for(;s===this.generation;){const a=t.next();if(a.done)return;const o=a.value;if(this.frames.push(o),o.kind==="shot"&&i.fired.push({targetId:o.targetId,round:o.shot.round,damage:o.shot.damage}),this.state=o.state,o.kind==="cleanup"&&this.plan.fit(this.state.remainingAmmo),this.onChange(o.kind),s!==this.generation)return;const c=Gy(o);if(c>0){this.timer=setTimeout(r,c);return}}};return r(),!0}reset(e=this.starting){return!_r(e,this.entryHp!==void 0)||!e.stage.enemies.length?!1:(this.cancel(),this.starting=structuredClone(e),this.state=Yd(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp),this.plan=new Tc(e.build.attachments,e.build.magazine,this.state.remainingAmmo),this.frames=[],this.history=[],this.committedCells=[],this.lastMagazine=this.intended=void 0,this.modified=!1,this.onChange("reset"),!0)}cancel(){++this.generation,clearTimeout(this.timer)}}function Qy(n,e){n.innerHTML=`<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;const t=n.querySelector(".lab-loadout-grid"),i=Bn.map(r=>{const a=document.createElement("label");a.innerHTML=`<b>${Ts[r]}</b><select data-equipment="${r}"><option value="">미장착</option>
      ${Fs.filter(c=>Ye[c].slot===r).map(c=>`<option value="${c}">${Ye[c].name}</option>`).join("")}</select><small></small>`,t.append(a);const o=a.querySelector("select");return o.onchange=()=>e.equip(r,o.value||void 0),{slot:r,select:o,detail:a.querySelector("small")}}),s=n.querySelector("[data-clear-equipment]");return s.onclick=()=>e.clearAttachments(),()=>{const r=Object.keys(e.loadout).length;n.querySelector("[data-equipped-count]").textContent=`${r} / ${i.length}`;const a=e.state.phase!=="planning";for(const{slot:o,select:c,detail:l}of i){const d=e.loadout[o];c.value=d??"",c.disabled=a,l.textContent=d?Ye[d].summary:""}s.disabled=a||!r}}function dt(n,e,t){const i=hu(n);return`<span class="ammo-stat" data-ammo-stat="${n}"${t?` data-ammo-description="${mt(t)}"`:""}>${Kt(n)}<span class="sr-only">${i}${e===""?"":" "}</span>${e===""?"":`<b>${mt(e)}</b>`}</span>`}function Ps(n,{live:e=!1,unit:t=""}={}){const i=n===1/0;return`<span class="ammo-stat" data-ammo-stat="stock"${i?' data-ammo-description="현재 탄약 무제한"':""}>${Kt("stock")}<span class="sr-only">${hu("stock")} </span><b${e?" data-stock":""}${i?' aria-hidden="true"':""}>${i?"∞":n+t}</b>${i?'<span class="sr-only">무제한</span>':""}</span>`}const Rh=()=>dt("copy","","같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음"),Gt=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3}).format;function eu(n,e,t){const i=n.length>1&&n.every(s=>s===n[0])?`${Gt(n[0])}×${n.length}`:n.map(Gt).join("→");return dt("damage",i,[e,...n.map((s,r)=>`${r+1}타 ${Gt(s)}`),t].filter(Boolean).join(" · "))}function Ch(n,e=new zn,t){const i=we[t?.source??n],s="detail"in i?i.detail:void 0;if(t?.directBases.length){const a=t.directBases.map(o=>o.adjusted);return eu(a,"보너스 반영 기본 피해",s)}if(n==="copy")return Rh();if(i.role==="support")return dt("support",i.scope,i.detail);const r="secondHit"in i?[i.base,i.secondHit]:Array("hits"in i?i.hits:1).fill(i.base);if(i.base&&n!=="pursuit_round"&&n!=="linked_round"&&n!=="fork_round"){const a=r.map((o,c)=>e.direct(o,{hit:c,hits:r.length}));if(a.some((o,c)=>o!==r[c]))return eu(a,"장착 효과 반영 기본 피해",s)}return"secondHit"in i?dt("damage",`${i.base}→${i.secondHit}`,`기본 피해 · 첫 타격 ${i.base}, 두 번째 타격 ${i.secondHit}`):"hits"in i?dt("damage",`${i.base}×${i.hits}`,`기본 피해 ${i.base}씩 ${i.hits}회 타격`):dt("damage",i.base,s)}function ni(n,e=!1,t=new zn,i){const s=i?.shot,r=we[s?.source??n],a=[];if(r.role==="support")a.push(dt("support",r.scope+" · "+r.summary,i?.supportDetail?`${i.supportDetail} · ${r.detail}`:r.detail));else{(n!=="copy"||s?.directBases.length)&&a.push(Ch(n,t,s));const l=s?s.heatAfter-s.heatBefore:we[n].heat;a.push(dt("heat","+"+Gt(l),s?`발열 +${Gt(l)} · 타격 시 열 ${Gt(s.heatBefore)} (피해 ×${Gt(rl(s.heatBefore))})`:void 0))}n==="copy"&&a.push(s?.source?dt("copy","",`${we[s.source].name} 복제`):Rh());const o=i?.amplified?2:1;if("stack"in r&&r.stack){const l=r.stack*o;a.push(dt("explosive","+"+l,`생존한 표적에 폭발치 +${l}`))}if("adjacentStack"in r){const l=r.adjacentStack*o;a.push(dt("spread","+"+l,`인접한 적에게 폭발치 +${l}`))}if(r.role==="attack"&&(n!=="copy"||s?.source)){const l=("consumption"in r?r.consumption:Sc.consumption)*100,d=t.adjust("explosionConsumptionPercent",l,[],{max:100});("consumption"in r||d!==l)&&a.push(dt("consumption",Gt(d)+"%",`기폭할 때 표적의 폭발치 ${Gt(d)}% 소모`))}if("wound"in r){const l=s?.woundApplied??r.wound;a.push(dt("wound","+"+l,s?`표적에 적용된 상처 +${l}`:`생존한 표적에 상처 +${l}`))}if("transferBps"in r){const l=t.transferRate(r.transferBps,!1,[])/100,d=t.transferRate(r.transferBps,!0,[])/100;a.push(dt("transfer",Gt(l)+"%",`같은 표적의 이번 턴 직전 유효 타격 피해 중 ${Gt(l)}% 전이 · 두 타격 중 높은 고유 전이율 적용`+(l!==d?` · 취약한 표적에게는 ${Gt(d)}%`:"")))}const c=s?.hits.filter(l=>l.appliedTransferBps);if(c?.length&&a.push(dt("transfer","",c.map(l=>`${l.directIndex+1}타 전이율 ${Gt(l.appliedTransferBps/100)}% · 전이 피해 +${l.impactBonus}`).join(" · "))),"turns"in r){const l=s?s.appliedVulnerability:t.adjust("vulnerabilityPercent",r.percent,[]);a.push(dt("vulnerability",`+${l}%`,`취약 상태인 표적이 받는 피해 +${l}%`),dt("turns",`${r.turns}턴`,`취약 상태가 ${r.turns}턴 동안 지속`))}if("previousRatio"in r){const l=t.adjust("inheritancePercent",r.previousRatio*100,[]);a.push(dt("followUp",Gt(l)+"%",`직전 공격탄의 보정 직접 피해 중 ${Gt(l)}% 추가`+(s?` · ${n==="copy"?"복제한":"이번"} 추가 피해 +${Gt(s.bonus)}`:"")))}if("lastBonus"in r&&a.push(dt("finisher",`×${1+r.lastBonus}`,`탄창의 마지막 탄일 때 기본 피해 ${1+r.lastBonus}배`)),"threshold"in r&&a.push(dt("execution",`×${1+r.bonus}`,`표적의 남은 체력이 ${r.threshold}% 이하일 때 기본 피해 ${1+r.bonus}배`)),"bonusFactor"in r&&a.push(dt("vulnerability",`×${r.bonusFactor}`,`표적이 취약 상태일 때 이 탄에 적용되는 취약 추가 피해율 ${r.bonusFactor}배`)),"perRound"in r&&a.push(dt("resonance","+"+r.perRound,`탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${r.perRound}`)),"perType"in r&&a.push(dt("mixed","+"+r.perType,`탄창에 장전된 서로 다른 탄종 하나당 피해 +${r.perType}`)),"perPriorHit"in r&&a.push(dt("convergence","+"+r.perPriorHit,`이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${r.perPriorHit}`)),"pursuitDamage"in r&&a.push(dt("pursuit","+"+r.pursuitDamage,`직전 탄의 계열이 다를 때 추가 타격 +${r.pursuitDamage}`)),"echoDamage"in r&&a.push(dt("echo","+"+r.echoDamage,`표적이 살아 있으면 턴 종료 시 추가 타격 +${r.echoDamage}`)),s?.bonus&&!("previousRatio"in r)&&a.push(dt("damage","",`탄 고유 조건으로 기본 피해 +${Gt(s.bonus)}`)),i?.resourceDetail&&a.push(dt("support","",i.resourceDetail)),s?.hits.length&&a.push(dt("damage","",`직접 타격 피해 · ${s.hits.map(l=>`${l.directIndex+1}타 ${l.damage}`).join(" · ")}`)),s?.explosion?.hits.length&&a.push(dt("explosive","",`기폭 피해 · ${s.explosion.hits.map(({hit:l})=>l.damage).join(" / ")}`)),i?.echo){const l=i.echo,d=l.appliedTransferBps?` · 전이율 ${Gt(l.appliedTransferBps/100)}% · 전이 피해 +${l.impactBonus}`:"";a.push(dt("echo","",`턴 종료 반향 피해 ${l.damage}${d}`))}return`<span class="ammo-stats-row"${e?"":` data-ammo-info tabindex="0" role="group" aria-label="${we[n].name} 능력치"`}>${a.join("")}</span>`}const qs={standard:"일반 피해",reinforced:"일반 피해",split_round:"다회 피해",pursuit_round:"다회 피해",echo_round:"다회 피해",wedge_round:"다회 피해",follow_up:"추가 피해",finisher:"추가 피해",execution:"추가 피해",resonance:"추가 피해",mixed:"추가 피해",vulnerability:"취약",pain:"취약",wounding_round:"상처 피해",serrated_round:"상처 피해",conduit_round:"충격 피해",pulse_round:"충격 피해",convergence_round:"충격 피해",explosive:"폭발 피해",highExplosive:"폭발 피해",stickyCharge:"폭발 피해",dispersal:"폭발 피해",residual:"폭발 피해",copy:"미분류",vent_round:"열 소모",bequest_round:"처치 효과",relay_round:"추가 피해",transmute_round:"상처 전환",fork_round:"다회 피해",linked_round:"다회 피해",amplify_round:"지원",lead_round:"지원",repeat_round:"지원",overheat_round:"지원",terminal_round:"지원",insulate_round:"지원",heat_charge_round:"지원",preserve_round:"지원",bank_round:"지원",conduct_round:"지원"},Co={category:"탄종별",base:"피해량",heat:"발열"},js=["category","base","heat"];function eM(n,e,t){const i=new Map;for(const u of e.querySelectorAll("[data-round]"))xt(u.dataset.round)&&i.set(u.dataset.round,u);const s=Object.keys(qs).filter(xt),r=[...new Set(s.map(u=>qs[u]))];let a="category";const o={base:!1,heat:!0},c=document.createElement("select");c.setAttribute("aria-label","탄약 분류"),c.innerHTML='<option value="">전체</option><option value="attack">공격</option><option value="support">지원</option>',n.before(c),c.addEventListener("change",l);function l(){for(const[p,g]of js.entries()){const _=d[p],m=g===a,h=m&&g!=="category";_.tabIndex=m?0:-1,_.setAttribute("aria-selected",String(m)),_.textContent=Co[g]+(h?o[g]?" ↑":" ↓":""),_.setAttribute("aria-label",Co[g]+(h?o[g]?" 오름차순":" 내림차순":"")),_.title=h?(g==="base"?"기본 피해":"발열")+(o[g]?" 높은 순으로 전환":" 낮은 순으로 전환"):Co[g],m&&e.setAttribute("aria-labelledby",_.id)}const u=document.createDocumentFragment(),f=s.filter(p=>t(p)&&(!c.value||we[p].role===c.value));if(a==="category"){let p="";f.sort((g,_)=>r.indexOf(qs[g])-r.indexOf(qs[_]));for(const g of f){const _=qs[g];if(_!==p){const m=document.createElement("h4");m.textContent=_,u.append(m),p=_}u.append(i.get(g))}}else{const p=a,g=f.sort((_,m)=>{if(p==="base"&&(_==="copy"||m==="copy"))return+(_==="copy")-+(m==="copy");const h=we[_][p]-we[m][p];return o[p]?h:-h});for(const _ of g)u.append(i.get(_))}e.replaceChildren(u),e.scrollTop=0}const d=js.map((u,f)=>{const p=document.createElement("button");return p.type="button",p.id=`ammo-sort-${u}`,p.setAttribute("role","tab"),p.setAttribute("aria-controls",e.id),p.addEventListener("click",()=>{u===a&&u!=="category"&&(o[u]=!o[u]),a=u,l()}),p.addEventListener("keydown",g=>{const _={ArrowLeft:-1,ArrowRight:1,Home:-f,End:js.length-1-f};if(g.key===" "&&g.stopPropagation(),!Object.hasOwn(_,g.key))return;g.preventDefault();const m=(f+_[g.key]+js.length)%js.length;m!==f&&(d[m].focus(),d[m].click())}),n.append(p),p});return l(),l}const Ta=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),tM=new Intl.NumberFormat("ko-KR",{minimumFractionDigits:2,maximumFractionDigits:2}),nM={SUPPORT:"지원",HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"},zi=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3});function iM(n){if(!n.source)return"복제 대상 없음";const e={follow_up:"후속",relay_round:"표적 전환",finisher:"종결",execution:"처형",resonance:"동조",mixed:"혼합",convergence_round:"집속"},t=[];return n.round==="copy"&&t.push(`${we[n.source].name} 복제`),n.bonus&&t.push(`${e[n.source]} +${n.bonus}`),n.applied?t.push(`취약 ${n.appliedVulnerability}% · ${we.vulnerability.turns}턴`):n.percent&&t.push(`취약 +${n.percent}%`),n.woundApplied&&t.push(`상처 +${n.woundApplied}`),t.join(" · ")}function cl(n,e){const t=[];if(n.source==="vent_round"&&!n.spentHeat&&t.push("사용할 열 없음"),n.spentHeat&&t.push("열 "+(n.heatBefore+n.spentHeat)+" → "+n.heatBefore),n.convertedWound&&t.push("상처 −"+n.convertedWound+" · 폭발치 +"+(n.after?n.convertedWound*2:0)),n.bankUsed&&t.push("축적 +"+n.bankUsed+(n.hits.length?" 사용":" · 타격 없이 소모")),n.inheritance){const{lane:i,wound:s,explosionStack:r}=n.inheritance;t.push(e[i]+" 상속 · 상처 +"+s+" · 폭발치 +"+r)}return n.preserved&&t.push("재고 보존"),t.join(" · ")}function Ph(n,e){const t=n.woundDamage?` <small>${Kt("wound")} 상처 +${n.woundDamage}</small>`:"",i=n.impactBonus?` <small>${Kt("transfer")} 전이 +${n.impactBonus}</small>`:"";return`<span class="lab-hit"><span>${e}</span> <b data-hit-damage>${n.damage}</b>${t}${i}</span>`}const sM={baseDamage:"기본 피해",capacity:"탄창 용량",setCapacity:"탄창 용량",cooling:"냉각량",openingHeat:"시작 열",heatOnShot:"발사 열",vulnerabilityPercent:"취약 증폭률",transferBps:"전이율",vulnerableTransferBps:"전이율",explosionConsumptionPercent:"폭발치 소모율",inheritancePercent:"직전 피해 계승률"};function ll(n){const e=n.kind.endsWith("Bps")?100:1,t=e===100||n.kind.endsWith("Percent")?"%":"",i=n.hit===void 0?"":`${n.hit+1}타 · `,s=(n.after-n.before)/e;return`${i}${Ye[n.id].name} · ${sM[n.kind]} ${zi.format(n.before/e)}${t} → ${zi.format(n.after/e)}${t} (${s>0?"+":""}${zi.format(s)}${t?"%p":""})`}function rM(n,e,t){const i=Number.isFinite(n.before)?`체력 ${n.before} → ${n.after}${n.damage!==n.removed?` · 실제 감소 ${n.removed}`:""}`:"",s=[iM(n),cl(n,t),i].filter(Boolean).join(" · "),r=n.explosion?.hits.map(({lane:c,hit:l})=>`<span class="lab-hit lab-blast-hit">${Kt("explosive")} ${t[c]} 폭발 <b data-blast-damage>${l.modifiedDamage}</b>${l.woundDamage?` <small>${Kt("wound")} 상처 +${l.woundDamage}</small>`:""}</span>`).join("")??"",a=n.hits.reduce((c,l)=>c+l.damage,0),o=r||n.hits.length>1||n.hits.some(c=>c.woundDamage||c.impactBonus)?`<div class="lab-hits">${n.hits.map(c=>Ph(c,`${t[c.lane??0]} · ${c.directIndex+1}타`)).join("")}${r}</div>`:"";return`<li><strong class="lab-shot-name">${n.index+1} · ${we[n.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${zi.format(n.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${zi.format(n.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${tM.format(rl(n.heatBefore))}</em></span><b data-final-damage>${zi.format(a)}</b></div>
    </div>
    ${s?`<small>${s}</small>`:""}${o}
    <details class="lab-shot-detail"><summary>판정 상세 · ${e} · 열 ${Ta.format(n.heatBefore)} → ${Ta.format(n.heatAfter)}</summary>
    <div>${n.directBases.map(({original:c,adjusted:l},d)=>`<span>${d+1}타 · 기본 ${c} → ${zi.format(l)} · 최종 ${n.hits.find(u=>u.directIndex===d)?.damage??0}</span>`).join("")}
    ${n.activations.map(c=>`<span>${ll(c)}</span>`).join("")}</div></details></li>`}function aM(n,e){const{shot:t,state:i}=n,s=i.enemies.map(a=>e(a.id)),r=[we[t.round].name+" → "+e(n.targetId),Kt("damage")+" 피해 "+t.damage];t.source==="fork_round"&&r.push(...t.hits.map(a=>s[a.lane]+" 직접 "+a.damage));for(const{lane:a,hit:o}of t.explosion?.hits??[])a!==t.explosion?.origin&&r.push(Kt("explosive")+" "+s[a]+" 폭발 "+o.damage);return t.woundApplied&&r.push("상처 +"+t.woundApplied),r.push(cl(t,s)),`<li>${r.filter(Boolean).join(" · ")}</li>`}function oM({shotIndex:n,hit:e,activations:t},i){return`<li data-echo><strong class="lab-shot-name">${n+1} · 반향 · ${i}</strong>
    <div class="lab-hits">${Ph(e,"턴 종료 타격")}${t.map(ll).join(" · ")}</div>
    ${Number.isFinite(e.before)?`<small>체력 ${e.before} → ${e.after}</small>`:""}</li>`}function Lh(n,e,t,i="laboratory"){const s=i==="laboratory",r=Object.keys(we).filter(xt);n.innerHTML=`<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-selected></span></div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    <output class="volley-effects" aria-live="polite"></output>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${s?'<details class="lab-equipment"></details>':""}
    <details class="ammo-drawer" open><summary>탄약 선택</summary>
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${r.map(h=>`<button data-round="${h}" data-family="${we[h].family}" data-ammo-info>
        <i class="round-mark" aria-hidden="true"></i><b class="lab-ammo-name">${we[h].name} <small>${Cn(h)?"지원":"공격"}</small></b>
        <span class="sr-only">${nM[we[h].family]} 계열 </span>${Ps(h==="standard"?1/0:0,{live:!0})}${ni(h,!0)}</button>`).join("")}</div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;const a=h=>n.querySelector(h),o=[...n.querySelectorAll("[data-round]")],c=eM(a(".lab-sort-tabs"),a(".lab-choices"),h=>vr(e.state.ownedAmmo,h)>0),l=s?Qy(a(".lab-equipment"),e):void 0;let d=0,u,f=new zn,p=[];const g=a(".recipe-error");n.addEventListener("click",h=>{const x=h.target.closest("button");if(!x||x.disabled||!t()||e.state.phase!=="planning")return;const{slot:y,round:v,shift:S,recipe:E}=x.dataset;if(g.textContent="",x.hasAttribute("data-fire")){e.fire();return}if(E!==void 0){const C=p[Number(E)];C&&!e.loadRecipe(C)&&(g.textContent=C.length>e.slots.length?"탄창 용량이 다릅니다.":"이 배열에 필요한 탄약이 부족합니다.");return}if(y!==void 0)d=Number(y);else if(xt(v))e.edit(d,v)&&(d=(d+1)%e.slots.length);else if(S){const C=d+Number(S);e.swap(d,C)&&(d=C)}else if(x.hasAttribute("data-clear"))e.edit(d,null);else return;m()});function _(h){if(!t()||h.defaultPrevented||h.isComposing||h.repeat||h.ctrlKey||h.altKey||h.metaKey||h.target instanceof Element&&h.target.closest("input, textarea, select, summary, [contenteditable]")||e.state.phase!=="planning")return;const x=/^[1-5]$/.test(h.key)&&n.querySelector(`[data-slot="${Number(h.key)-1}"]`);x?(h.preventDefault(),d=Number(x.dataset.slot),e.edit(d,null),a(`[data-slot="${Number(h.key)-1}"]`).focus()):h.code==="KeyR"?(h.preventDefault(),e.fire()):h.code==="Space"&&!(h.target instanceof Element&&h.target.closest("button:not([data-slot])"))&&(h.preventDefault(),d=0,e.clearMagazine(),a("[data-slot]").focus())}window.addEventListener("keydown",_);function m(){u!==e.loadout&&(u=e.loadout,f=new zn(u),o.forEach(H=>{H.querySelector(".ammo-stats-row").outerHTML=ni(H.dataset.round,!0,f)}));const h=e.state,x=h.phase==="planning",y=e.snapshot,v=e.preview(),S=v.filter(H=>H.kind==="shot"||H.kind==="support"),E=e.frames.filter(H=>H.kind==="shot"||H.kind==="support"),C=new Set(E.map(H=>H.kind==="support"?H.support.index:H.shot.index)),A=x?S:E,M=x?v:e.frames,b=e.frames.at(-1),R=e.slots.flatMap((H,pe)=>H?[pe]:[]),D=R.indexOf(d);function N(H,pe,Ae){const F=new Map;for(const ne of H){if(ne.kind!=="support")continue;const Q=ne.support,ye=we[Q.round],_e=H.flatMap(Te=>{if(Te.kind!=="shot")return[];const I=Te.shot.supportUses.find(te=>te.index===Q.index);return I?[{slot:pe[Te.shot.index]+1,useful:I.useful}]:[]}),Re=(ye.scope==="다음 탄"||ye.scope==="남은 탄")&&!_e.length&&Q.applied&&Ae,Ke=[ye.name,ye.scope,Q.note,..._e.map(Te=>Te.slot+"번 칸"+(Te.useful?"":" · 적용 효과 없음")),Re?"남은 대상 없음":"",Q.heatBefore!==Q.heatAfter?"열 "+Q.heatBefore+" → "+Q.heatAfter:""];F.set(Q.index,{text:Ke.filter(Boolean).join(" · "),warning:!Q.applied||Re||_e.length>0&&_e.every(Te=>!Te.useful)})}return F}const z=N(S,R,!0),V=N(E,e.committedCells,h.phase!=="firing"),B=(h.effects??[]).map(H=>we[H.round].scope+" · "+H.note);!x&&b?.kind==="support"&&!b.support.applied&&B.push(we[b.support.round].name+" · "+b.support.note),h.bank&&B.push("이번 턴 첫 공격 +"+h.bank),x&&R.length&&e.slots.every(H=>!H||Cn(H))&&B.push("지원탄만 장전 · 적 행동 진행"),x&&S.length<R.length&&B.push("승리 후 남은 탄 미사용"),x&&D>=0&&B.push(z.get(D)?.text??""),a(".volley-effects").textContent=B.filter(Boolean).join(" / ");const j=document.activeElement,W=j?.dataset.slot,re=j?.dataset.recipe,ce=H=>{const pe=h.enemies.find(Ae=>Ae.id===H)??y.stage.enemies.find(Ae=>Ae.id===H);return pe?`${Ot[pe.archetype].name} ${pe.order}`:"표적"};l?.(),d=Math.min(d,e.slots.length-1),a("[data-selected]").textContent=x?`${d+1}번 칸 편집`:"",a(".lab-slots").innerHTML=e.slots.map((H,pe)=>{const Ae=(x?R:e.committedCells).indexOf(pe),F=A.find(Y=>(Y.kind==="shot"?Y.shot.index:Y.support.index)===Ae),ne=F?.kind==="shot"&&F.shot.round===H?F.shot:void 0,Q=ne?.supportUses.some(Y=>Y.useful&&A.some(de=>de.kind==="support"&&de.support.index===Y.index&&de.support.round==="amplify_round")),ye=M.find(Y=>Y.kind==="echo"&&Y.echo.shotIndex===Ae),_e=(x?z:V).get(Ae)?.text,Re=H?ni(H,!0,f,{shot:ne,amplified:Q,supportDetail:_e,echo:ye?.kind==="echo"?ye.echo.hit:void 0,resourceDetail:ne&&F?cl(ne,F.state.enemies.map(Y=>ce(Y.id))):void 0}):"",Ke=H!==null&&(h.phase==="victory"&&!C.has(Ae)||x&&S.length>0&&Ae>=S.length),Te=x&&z.get(Ae)?.warning,I=e.slots[d],te=I&&Cn(I)&&we[I].scope==="남은 탄",J=S.some(Y=>Y.kind==="shot"&&Y.shot.index===Ae&&Y.shot.supportUses.some(de=>de.index===D&&(!te||de.useful))),se=b?.kind==="support"&&b.support.index===Ae&&!x;return`<button ${J&&H?"data-recipient":""} ${se&&H?"data-activating":""} data-slot="${pe}" data-round-id="${H??""}" data-family="${H?we[H].family:""}" aria-pressed="${pe===d}" ${x?"":"disabled"}${H?" data-ammo-info":""}><small>${pe+1}${J&&H?" · 대상":Te?' <span aria-hidden="true">⚠</span><span class="sr-only">효과 없음</span>':""}</small><i class="round-mark"></i><b>${H?we[H].name:"빈 칸"}</b><span>${Ke?x?"미발사 예상":"미발사":H?Ch(H,f,ne):"—"}</span>${H?`<template data-ammo-details>${Re}</template>`:""}</button>`}).join(""),W!==void 0&&x&&n.querySelector(`[data-slot="${W}"]`)?.focus({preventScroll:!0}),o.forEach(H=>{const pe=H.dataset.round,Ae=e.slots.filter((F,ne)=>ne!==d);H.disabled=!x||vr(h.remainingAmmo,pe,Ae)<=0,H.querySelector("[data-stock]").textContent=pe==="standard"?"∞":String(h.remainingAmmo[pe]??0)}),n.querySelectorAll("[data-shift],[data-clear]").forEach(H=>{const pe=d+Number(H.dataset.shift??0);H.disabled=!x||pe<0||pe>=e.slots.length}),a("[data-fire]").disabled=!e.canFire;const K=[...s?[{label:"추천 탄창",rounds:y.build.magazine},...(y.build.recipes??[]).map((H,pe)=>({label:`배열 ${pe+2}`,rounds:H}))]:[],...e.lastMagazine?[{label:"직전 탄창",rounds:e.lastMagazine}]:[],{label:"표준탄 채우기",rounds:Array(e.slots.length).fill("standard")}];p=K.map(H=>H.rounds),a(".lab-recipes").innerHTML=K.map(({label:H,rounds:pe},Ae)=>`<button data-recipe="${Ae}" ${x?"":"disabled"}>${H}${pe.length>e.slots.length?" · 용량 불일치":Rs(h.remainingAmmo,pe)?"":" · 부족"}</button>`).join(""),re!==void 0&&x&&n.querySelector(`[data-recipe="${re}"]`)?.focus({preventScroll:!0}),a("[data-preview]").innerHTML=S.length?`<ol>${v.map(H=>H.kind==="shot"?aM(H,ce):H.kind==="support"?`<li>${z.get(H.support.index)?.text}</li>`:H.kind==="echo"?`<li>${Kt("echo")} 반향 → ${ce(H.targetId)} · 피해 ${H.echo.hit.damage}</li>`:"").join("")}</ol>`:x?"탄약을 한 발 이상 장전하세요.":"사격 준비 중 확인할 수 있습니다.",a("[data-log]").innerHTML=e.frames.length?`<ol>${e.frames.map(H=>H.kind==="shot"?rM(H.shot,ce(H.targetId),H.state.enemies.map(pe=>ce(pe.id))):H.kind==="support"?`<li>${V.get(H.support.index)?.text}</li>`:H.kind==="echo"?oM(H.echo,ce(H.targetId)):H.kind==="turn"?`<li>냉각 −${Ta.format(H.cooling)} · 열 ${Ta.format(H.state.weaponHeat)} ${H.activations.map(ll).join(" · ")}</li>`:"").join("")}</ol>`:"<p>아직 발사한 탄이 없습니다.</p>"}return{render:m,reset(){d=0,g.textContent="",c()},destroy(){window.removeEventListener("keydown",_)}}}const tu={approach:"접근 거리",advance:"특수 접근 거리",preparation:"준비 행동 수",summonHp:"새끼 체력",burstDamage:"파열 피해",burstRadius:"파열 반경"},cM={remnant:["approach"],pouncer:["preparation","advance"],rambeast:["approach","preparation","advance"],burstSac:["approach","burstDamage","burstRadius"],artillery:["preparation"],broodmother:["approach","preparation","summonHp"],colossus:["approach","preparation","advance"]},lM={remnant:"●",pouncer:"◆",rambeast:"⬟",burstSac:"✹",artillery:"▲",broodmother:"✦",colossus:"⬢"},ua=n=>Math.round(n*100)/100;function jn(n,e,t,i=!1){return`<label>${e}<input type="number" data-field="${n}" step="${i?"1":"any"}" value="${ua(t)}"></label>`}function dM(n,e,t,i){let s=t??e.enemies[0]?.id,r=s?null:"remnant",a=!1,o="";const c=()=>e.enemies.find(m=>m.id===s),l=()=>{e.id="custom-stage",e.name="사용자 배치",e.purpose="",i(s)};function d(){const m=c(),{arena:h,enemies:x}=e,y=m?vi(m):null,v=m?.archetype==="burstSac"&&y!==null,S=v?y.burstRadius:h.neighborRadius,E=m?mr(x,m,S):[],C=[...x].sort((A,M)=>A.order-M.order);n.innerHTML=`<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${x.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries(Ot).map(([A,M])=>`<button data-place="${A}" aria-pressed="${r===A}" ${x.length>=Oi?"disabled":""}>${M.name}</button>`).join("")}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${h.halfWidth*2}/${h.depth}">${C.map(A=>{const M=Ot[A.archetype].footprint;return`<button data-marker="${mt(A.id)}" class="floor-marker" data-near="${E.includes(A)}" data-type="${A.archetype}" aria-label="${Ot[A.archetype].name} ${A.order} 선택" aria-pressed="${A.id===s}" style="left:${(A.position.x/h.halfWidth+1)*50}%;bottom:${A.position.z/h.depth*100}%;width:${M/h.halfWidth*100}%;height:${2*M/h.depth*100}%"><b>${lM[A.archetype]}</b><small>${A.order}</small></button>`}).join("")}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${o||(r?`${Ot[r].name} · 놓을 위치를 누르세요.`:m?"바닥을 누르거나 표식을 끌어 위치를 바꿉니다.":"감염체를 고른 뒤 바닥을 누르세요.")}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${x.length?"":"disabled"}>모두 비우기</button></div>
    <div class="edit-roster">${C.map(A=>`<button data-enemy="${mt(A.id)}" aria-pressed="${A.id===s}"><b>${A.order} · ${Ot[A.archetype].name}</b><span>HP ${A.hp.toLocaleString("ko-KR")}</span></button>`).join("")||"<p>배치된 감염체가 없습니다.</p>"}</div>
    ${m&&y?`<div class="section-title"><h3>${Ot[m.archetype].name}</h3><div><button data-duplicate ${x.length>=Oi?"disabled":""}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${jn("x","좌우 X",m.position.x)}${jn("z","앞뒤 Z",m.position.z)}${jn("hp","최대 체력",m.hp,!0)}</div>
    <p class="neighbor-readout">${v?"사망 파열":"인접 폭발"} · 반경 ${ua(S)} m · ${E.length?E.map(A=>`${A.order}번 ${Ot[A.archetype].name}`).join(", "):"인접 표적 없음"}</p>
    <details data-advanced ${a?"open":""}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${jn("distance","시작 거리 (m)",Math.hypot(m.position.x,m.position.z))}
    ${cM[m.archetype].map(A=>jn(A,A==="preparation"&&m.archetype==="broodmother"?"소환 사이 이동 횟수":tu[A],y[A],["preparation","summonHp","burstDamage"].includes(A))).join("")}
    ${jn("initialHp","시작 체력",m.initialHp??m.hp,!0)}${jn("initialVulnerability","시작 취약 %",m.initialVulnerability??0,!0)}${jn("initialExplosion","시작 폭발치",m.initialExplosion??0,!0)}${jn("initialHeat","시작 열",e.initialHeat??0,!0)}
    ${m.archetype==="remnant"?`<label>소환 주인<select data-owner><option value="">독립</option>${x.filter(A=>A.archetype==="broodmother").map(A=>`<option value="${mt(A.id)}" ${m.ownerId===A.id?"selected":""}>무덤어미 ${A.order}</option>`).join("")}</select></label>`:""}</div></details>`:""}
    </section>`,n.querySelector("details")?.addEventListener("toggle",A=>{a=A.target.open})}function u(){const m=e.enemies.length+1;let h="e"+m;for(;e.enemies.some(x=>x.id===h);)h+="-new";return{id:h,order:m}}function f(m){s=m,r=null,o="",i(m),d()}function p(m,h){const x=e.enemies.find(v=>v.id===h),y=x?{...x,position:m}:r&&e.enemies.length<Oi?{...u(),archetype:r,hp:Ot[r].hp,position:m}:void 0;y&&(gr(e.arena,e.enemies,y)?(x?x.position=m:(y.order=Ec(e.enemies),e.enemies.push(y)),s=y.id,r=null,o="",l()):o="경계 안의 겹치지 않는 위치를 선택하세요.",d())}function g(m,h,x){const y=m.getBoundingClientRect();return{x:ua(((h-y.left)/y.width*2-1)*e.arena.halfWidth),z:ua((1-(x-y.top)/y.height)*e.arena.depth)}}let _;n.onpointerdown=m=>{const h=m.target.closest("[data-marker]");!h||m.button!==0||(h.setPointerCapture(m.pointerId),_={id:h.dataset.marker,startX:m.clientX,startY:m.clientY,pointer:m.pointerId,marker:h})},n.onpointermove=m=>{if(!_||_.pointer!==m.pointerId)return;const h=_.marker.parentElement,x=g(h,m.clientX,m.clientY);_.marker.style.left=`${(x.x/e.arena.halfWidth+1)*50}%`,_.marker.style.bottom=`${x.z/e.arena.depth*100}%`},n.onpointercancel=()=>{_=void 0,d()},n.onpointerup=m=>{if(!_||_.pointer!==m.pointerId)return;const{id:h,startX:x,startY:y,marker:v}=_;_=void 0,Math.hypot(m.clientX-x,m.clientY-y)>4?p(g(v.parentElement,m.clientX,m.clientY),h):f(h)},n.onclick=m=>{const h=m.target,x=h.closest(".arena-floor");if(x&&!h.closest("[data-marker]")){p(g(x,m.clientX,m.clientY),r?void 0:s);return}const y=h.closest("button");if(!y||y.disabled)return;const v=c();if(o="",y.dataset.place)r=y.dataset.place,s=void 0;else if(y.dataset.enemy||y.dataset.marker){f(y.dataset.enemy??y.dataset.marker);return}else if(y.hasAttribute("data-empty"))e.enemies=[],s=void 0,r="remnant",l();else if(v&&y.hasAttribute("data-remove"))e.enemies=e.enemies.filter(S=>S.id!==v.id&&S.ownerId!==v.id),s=e.enemies[0]?.id,s||(r="remnant"),l();else if(v&&y.hasAttribute("data-duplicate")&&e.enemies.length<Oi){const S={...structuredClone(v),...u()},E=Sy(e.arena,e.enemies,S);E?(S.position=E,S.order=Ec(e.enemies),e.enemies.push(S),s=S.id,l()):o="복제할 공간이 없습니다."}else return;d()},n.onchange=m=>{const h=m.target,x=h.dataset.field,y=c();if(!y)return;const v=structuredClone(y),S={...e,enemies:e.enemies.map(E=>E.id===y.id?v:E)};if(h.hasAttribute("data-owner"))h.value?v.ownerId=h.value:delete v.ownerId;else{const E=h.valueAsNumber;if(x==="x"||x==="z")v.position[x]=E;else if(x==="distance"){const C=E/Math.hypot(v.position.x,v.position.z);v.position={x:v.position.x*C,z:v.position.z*C}}else if(x==="hp"||x==="initialHp"||x==="initialExplosion"||x==="initialVulnerability")v[x]=E;else if(x==="initialHeat")S.initialHeat=E;else if(x&&Object.hasOwn(tu,x))v.overrides={...v.overrides,[x]:E};else return}ol(S)?(Object.assign(e,S),o="",l()):o="좌표, 체력 또는 행동 수치를 확인하세요.",d()},d()}function Fa(n){if(n!==null&&typeof n=="object"&&!Object.isFrozen(n)){for(const e of Object.values(n))Fa(e);Object.freeze(n)}return n}function Vt(n,e,t,i,s,r,a){const o={};return Bn.forEach((c,l)=>{const d=r[l];d&&(o[c]=d)}),{version:1,id:n,name:e,purpose:t,weapon:"p220",magazine:i,ownedAmmo:s,attachments:o,...a&&{recipes:a}}}const hn=Fa([Vt("B0","표준 대조군","표준탄 네 발의 기준 피해",["standard","standard","standard","standard"],{},[]),Vt("B1","취약·후속 연쇄","취약을 걸고 매개 피해와 후속 피해를 연결",["vulnerability","reinforced","conduit_round","follow_up","finisher"],{vulnerability:4,reinforced:4,conduit_round:4,follow_up:4,finisher:4},["extendedBarrel","muzzleBrake","extendedMagazine","pistolScope","laserLightModule","ergonomicGrip"]),Vt("B2","상처·다단 집중","상처를 입힌 뒤 반복 타격과 집속",["serrated_round","split_round","conduit_round","split_round","convergence_round"],{serrated_round:4,split_round:8,conduit_round:4,convergence_round:4},["matchBarrel","compensator","extendedMagazine","reflexSight","tacticalLight","rubberGrip"]),Vt("B3","충격 전달","연속 맥동 타격 뒤 집속 효과를 복제",["conduit_round","pulse_round","pulse_round","convergence_round","copy"],{conduit_round:6,pulse_round:12,convergence_round:6,copy:6},["heavyBarrel","muzzleBrake","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),Vt("B4","반복 기폭","폭발탄과 분열탄을 교차해 인접 적에게 피해",["explosive","split_round","explosive","split_round","explosive"],{explosive:12,split_round:8},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),Vt("B5","공간 확산","이웃에 폭발 중첩을 퍼뜨리고 잔류탄으로 기폭",["dispersal","highExplosive","dispersal","split_round","residual"],{dispersal:6,highExplosive:3,split_round:3,residual:3},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),Vt("B6","압축 삼연발","첫 탄과 끝 탄의 화력을 후속탄과 조합",["reinforced","follow_up","finisher"],{reinforced:4,follow_up:4,finisher:4},["extendedBarrel","linearCompensator","lightweightMagazine","adjustableIronSight",void 0,"ergonomicGrip"]),Vt("B7","지연 반향","반향의 턴 종료 타격과 상처·매개·집속 결합",["wounding_round","echo_round","conduit_round","echo_round","convergence_round"],{wounding_round:4,echo_round:8,conduit_round:4,convergence_round:4},["extendedBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","rubberGrip"]),Vt("B8","취약·처형","고통탄과 후속타로 체력을 낮추고 처형",["vulnerability","pain","follow_up","execution"],{vulnerability:4,pain:4,follow_up:4,execution:4},["extendedBarrel","linearCompensator",void 0,"microRedDot","laserSight","slimGrip"]),Vt("B9","대형 표적 지속전","톱니탄 두 발의 상처를 다단 타격으로 누적",["serrated_round","serrated_round","conduit_round","pulse_round","convergence_round"],{serrated_round:20,conduit_round:10,pulse_round:10,convergence_round:10},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),Vt("B10","증폭과 전환","상처 6을 12로 늘린 뒤 일부를 폭발치로 바꾼다.",["amplify_round","serrated_round","transmute_round","split_round"],{amplify_round:2,serrated_round:2,transmute_round:2,split_round:2},[]),Vt("B11","선도와 연동","선도탄을 맨 앞에 두고 서로 다른 두 지원으로 연동탄을 강화한다.",["lead_round","repeat_round","linked_round","standard"],{lead_round:2,repeat_round:2,linked_round:2},[]),Vt("B12","열 소모와 보온","발열을 두 배로 늘리고 열을 소비한 뒤 냉각을 막는다.",["overheat_round","standard","vent_round","insulate_round"],{overheat_round:2,vent_round:2,insulate_round:2},[],[["overheat_round","vent_round","standard","insulate_round"]]),Vt("B13","열전환과 축적","현재 열은 다음 타격에, 선행 공격 횟수는 다음 턴에 사용한다.",["standard","heat_charge_round","reinforced","bank_round"],{heat_charge_round:2,reinforced:2,bank_round:2},[]),Vt("B14","종결과 보존","종결탄을 보존해 다음 탄창에서도 사용한다.",["terminal_round","preserve_round","finisher","standard"],{terminal_round:1,preserve_round:1,finisher:1},[],[["standard","standard","standard","finisher"]]),Vt("B15","상속과 인계","상처를 남긴 표적을 유산탄으로 처치한 뒤 자동 전환된 표적을 공격한다.",["serrated_round","reinforced","bequest_round","relay_round"],{serrated_round:2,reinforced:2,bequest_round:2,relay_round:2},[]),Vt("B16","인접 전도","같은 배열을 밀집 전장과 산개 전장에서 비교한다.",["standard","conduct_round","fork_round","standard"],{conduct_round:2,fork_round:2},[]),Vt("B17","공격 전용 비교","지원 슬롯을 모두 공격에 사용한다.",["standard","reinforced","fork_round","vent_round"],{reinforced:2,fork_round:2,vent_round:2},[])]);function bt(n,e,t,i,s,r){return{id:"e"+n,order:n,archetype:e,hp:t,position:{x:i,z:s},...r?{ownerId:r}:{}}}function vn(n,e,t,i,s=Number(n.slice(1))){return{version:1,id:n,name:e,purpose:t,seed:s,arena:{...al},enemies:i}}const Ih=[bt(1,"burstSac",45,0,9),bt(2,"remnant",60,-1.2,9.5),bt(3,"remnant",90,1.25,9.6)],uM=Ih.map(n=>{const e=Math.sign(n.position.x)*5,t=Math.sqrt(n.position.x**2+n.position.z**2-e**2);return{...n,position:{x:e,z:t}}}),Ra=Fa([vn("T01","단일 표적","표준탄의 한 탄창 피해를 비교한다.",[bt(1,"remnant",120,0,8)]),vn("T02","자동 표적 전환","처치 직후 다음 탄이 어느 적에게 가는지 확인한다.",[bt(1,"remnant",50,-2.8,7),bt(2,"remnant",50,0,9),bt(3,"remnant",50,2.8,11)]),vn("T03","도약 준비","잔존자를 공격하는 동안 도약수가 몸을 낮춘다.",[bt(1,"remnant",90,-2,8),bt(2,"pouncer",60,2,9)]),vn("T04","무거운 충각","버티는 충각수에게 취약·후속 연쇄를 반복한다.",[bt(1,"rambeast",325,0,10)]),vn("T05","밀집한 무리","폭발과 파열낭이 이웃에게 닿는다.",Ih),vn("T06","흩어진 무리","밀집 시험과 같은 적을 폭발 반경 밖에 둔다.",uM,5),vn("T07","포격 예고","충전 중인 포격체가 발사하기 전에 처치한다.",[bt(1,"remnant",70,-2.3,8),bt(2,"artillery",100,2,10)]),vn("T08","무덤어미 집중","새끼를 거느리는 무덤어미 본체를 겨눈다.",[bt(1,"broodmother",350,0,9)]),vn("T09","파열과 붕괴","파열낭을 먼저 터뜨리고 어미를 집중 공격한다.",[bt(1,"burstSac",40,-1.8,9),bt(2,"broodmother",300,0,9),bt(3,"remnant",35,.25,10.8,"e2")]),vn("T10","네 마리 혼성전","충격을 이어가며 접근 속도가 다른 네 적을 상대한다.",[bt(1,"pouncer",60,-3.6,10),bt(2,"rambeast",250,-1,12),bt(3,"remnant",50,1.8,10),bt(4,"remnant",50,4.2,11)]),vn("T11","성채수 2,000 HP","지속 피해와 유한 탄약을 측정하는 대형 표적 시험.",[bt(1,"colossus",2e3,0,13)]),vn("T12","가득 찬 소환 자리","네 자리가 차 있을 때의 소환과 어미 처치 후 붕괴를 본다.",[bt(1,"broodmother",350,0,10),bt(2,"remnant",35,-2,10,"e1"),bt(3,"remnant",35,2,10,"e1"),bt(4,"remnant",35,.5,12,"e1")])]);function _n(n,e,t,i,s,r=[]){return{version:1,id:n,stageId:n,buildId:e,alternatives:r,difficulty:t,calibration:"기준 정책 승리",notes:i+"탄창 · "+s+"발"}}const Qs=Fa([_n("T01","B0","입문",3,10,["B10","B11","B13","B14","B17"]),_n("T02","B6","입문",2,6,["B15"]),_n("T03","B6","표준",2,5,["B8"]),_n("T04","B1","표준",2,10),_n("T05","B5","표준",2,8,["B16","B12","B15"]),_n("T06","B5","배치 비교",4,16),_n("T07","B6","표준",2,6),_n("T08","B1","압박",3,12,["B2"]),_n("T09","B4","압박",4,18),_n("T10","B3","압박",6,28),_n("T11","B9","지속전 시험",9,45),_n("T12","B2","소환 시험",3,12,["B7"])]);function Dh(n,e){const t=n.arena,i=[...n.enemies].sort((r,a)=>r.order-a.order).map(r=>{const a=vi(r);return[r.id,r.order,r.archetype,r.ownerId??null,r.position.x,r.position.z,r.hp,r.initialHp??r.hp,r.initialVulnerability??0,r.initialExplosion??0,a.approach,a.advance,a.preparation,a.summonHp,a.burstDamage,a.burstRadius]}),s=Object.keys(we).filter(xt).map(r=>e.ownedAmmo[r]??0);return JSON.stringify([n.id,n.seed,n.initialHeat??0,t.halfWidth,t.depth,t.neighborRadius,i,e.id,e.weapon,s,Bn.map(r=>e.attachments[r]??null),e.magazine,e.recipes??[]])}const hM=new Map(Qs.map(n=>{const e=Ra.find(i=>i.id===n.stageId),t=hn.find(i=>i.id===n.buildId);return[n.id,Dh(e,t)]}));function fM(n,e){return hM.get(e.id)===Dh(n.stage,n.build)}const Rc=Object.keys(we).filter(xt);function pM(){return{version:1,stage:{version:1,id:"custom-stage",name:"사용자 배치",purpose:"",seed:1,arena:{...al},enemies:[]},build:{...structuredClone(hn[0]),id:"custom-build",name:"사용자 빌드",ownedAmmo:Object.fromEntries(Rc.filter(n=>n!=="standard").map(n=>[n,5]))}}}function mM(n,e,t){let i=structuredClone(e);const s=()=>new Tc(i.build.attachments,i.build.magazine,i.build.ownedAmmo);let r=s(),a=!0,o=0;n.innerHTML=`<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small>표준탄 ${Ps(1/0)}</small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;const c=h=>n.querySelector(h),l=h=>{c(".editor-message").textContent=h},d=()=>{const h=r.locked;if(!h)return;const x={...i,build:{...i.build,attachments:{...r.loadout},magazine:[...h]}};return _r(x)?structuredClone(x):void 0};function u(){const h=new zn(r.loadout),x=!!d();c("[data-start-custom]").disabled=!i.stage.enemies.length||!x,c("[data-draft-title]").textContent=i.stage.name,c("[data-export]").disabled=c("[data-save]").disabled=!x;const y=hn.map(v=>`<option value="${v.id}" ${i.build.id===v.id?"selected":""}>${v.id} · ${v.name}</option>`).join("");c("[data-editor-build]").innerHTML=(hn.some(v=>v.id===i.build.id)?"":'<option selected value="">사용자 빌드</option>')+y,c(".editor-magazine").innerHTML=r.slots.map((v,S)=>`<label>${S+1}번 칸<select data-editor-slot="${S}"><option value="">빈 칸</option>${Rc.map(E=>`<option value="${E}" ${v===E?"selected":""} ${vr(i.build.ownedAmmo,E,r.slots.filter((C,A)=>A!==S))>0?"":"disabled"}>${we[E].name} · ${we[E].role==="support"?"지원":"공격"}</option>`).join("")}</select></label>`).join(""),c(".editor-equipment").innerHTML=Bn.map(v=>`<label>${Ts[v]}<select data-gear="${v}"><option value="">미장착</option>${Fs.filter(S=>Ye[S].slot===v).map(S=>`<option value="${S}" ${r.loadout[v]===S?"selected":""}>${Ye[S].name}</option>`).join("")}</select></label>`).join(""),c(".editor-stock").innerHTML=Rc.filter(v=>v!=="standard").map(v=>`<label>${we[v].name}${ni(v,!1,h)}<input data-owned="${v}" type="number" min="0" step="1" value="${i.build.ownedAmmo[v]??0}"></label>`).join("")}function f(){dM(c(".arena-editor"),i.stage,i.targetId,h=>{h?i.targetId=h:delete i.targetId,u()})}function p(){try{c("[data-saved]").innerHTML=Ky().map(h=>`<option value="${mt(h)}">${mt(h)}</option>`).join("")}catch{l("이 브라우저에서 로컬 저장소를 읽을 수 없습니다.")}c("[data-load]").disabled=!c("[data-saved]").options.length}function g(h){++o,i=structuredClone(h),r=s(),f(),u()}function _(h){i.build=structuredClone(h),r=s(),u()}function m(){Object.assign(i.build,{id:"custom-build",name:"사용자 빌드",purpose:"",recipes:[]}),u()}return n.onchange=async h=>{const x=h.target,y=x.dataset;if(!x.closest(".arena-editor")){if(y.import!==void 0&&x.files?.[0]){const v=++o;try{const S=Eh(await x.files[0].text());a&&o===v&&(g(S),l("설정을 가져왔습니다."))}catch(S){a&&o===v&&l(S.message)}x.value="";return}if(y.editorBuild!==void 0){const v=hn.find(S=>S.id===x.value);v&&_(v)}else if(y.editorSlot!==void 0)r.edit(Number(y.editorSlot),x.value||null,i.build.ownedAmmo)&&m();else if(y.gear)r.equip(y.gear,x.value||void 0,i.build.ownedAmmo)&&m();else if(xt(y.owned)&&y.owned!=="standard"){const v=x.valueAsNumber;if(!Number.isSafeInteger(v)||v<0){l("보유량은 0 이상의 정수입니다."),u();return}i.build.ownedAmmo[y.owned]=v,r.fit(i.build.ownedAmmo),m()}}},n.onclick=h=>{const x=h.target.closest("button");if(!x||x.disabled||x.closest(".arena-editor"))return;const y=d();try{if(x.hasAttribute("data-start-custom")&&y&&y.stage.enemies.length)t(y);else if(x.hasAttribute("data-save")&&y){const v=c("[data-save-name]").value;Zy(v,y),p(),c("[data-saved]").value=v.trim(),l("설정을 저장했습니다.")}else x.hasAttribute("data-load")?(g(Jy(c("[data-saved]").value)),l("설정을 불러왔습니다.")):x.hasAttribute("data-export")&&y&&Mh("zombie-shot-setup.json",Ah(y))}catch(v){l(v.message)}},f(),u(),p(),{current:d,destroy(){a=!1,n.onclick=n.onchange=null}}}const gM=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function Ri(n,e){return structuredClone({version:1,stage:Ra.find(t=>t.id===n.stageId),build:e??hn.find(t=>t.id===n.buildId)})}const vM=()=>hn.map(n=>`<option value="${n.id}">${n.id} · ${n.name}</option>`).join("");function _M(n){n.innerHTML=`<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${Lo}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${Qs.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${bh}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${vM()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;const e=fu(n),t=S=>n.querySelector(S),i=t("main");let s=Qs[0],r="scenarios",a=structuredClone(hn[0]),o=!1,c,l;const d=document.createElement("div");d.className="lab-scene",t(".scene-dock").append(d);const u=new uh(d),f=new Th(Ri(s),y),p=Lh(t(".lab-planner"),f,()=>r==="run");u.onSelectTarget=S=>{r==="run"&&f.selectTarget(S)};function g(S){r==="run"&&(a=f.currentBuild(),f.cancel()),r==="editor"&&(l=c?.current(),a=l?.build,o=!0,c?.destroy(),c=void 0),r=S,i.dataset.screen=S,i.dataset.phase=S==="run"?f.state.phase:S,t(".scenario-hub").hidden=S!=="scenarios",t(".setup-screen").hidden=S!=="editor",t(".run-screen").hidden=S!=="run",n.querySelectorAll("[data-nav]").forEach(E=>E.setAttribute("aria-pressed",String(E.dataset.nav===S))),u.resetLabScene(),i.scrollTop=0}function _(){g("scenarios"),t(".scene-dock").append(d),x()}function m(S){g("editor"),c=mM(t(".setup-screen"),S,h)}function h(S){g("run"),t(".run-scene-dock").append(d),o=!0,f.reset(S)}function x(){const{stage:S,build:E}=Ri(s);t(".stage-list").innerHTML=Qs.map(A=>`<button data-stage="${A.id}" aria-pressed="${A.id===s.id}"><small>${A.id}</small><b>${Ra.find(M=>M.id===A.stageId).name}</b></button>`).join(""),t(".scenario-caption").innerHTML=`<div class="section-title"><span class="stage-tag">${S.id} · ${s.difficulty}</span><small>감염체 ${S.enemies.length}마리</small></div><h2>${S.name}</h2><p>${S.purpose}</p>`,u.resetLabScene(),u.setAttachments(E.attachments),u.setLabEnemies(S.enemies.map(A=>({...A,...A.position,maxHp:A.hp})),S.enemies[0].id,S.arena);const C=s.alternatives.map(A=>hn.find(M=>M.id===A));t(".scenario-build").innerHTML=`<div class="section-title"><h3>추천 빌드 · ${E.name}</h3><small>${E.id} / P220</small></div>
      <div class="recipe-strip">${E.magazine.map((A,M)=>`<span data-family="${we[A].family}"><small>${M+1}</small>${we[A].name}</span>`).join("")}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <small class="calibration-note">${s.calibration} · ${s.notes}</small><div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${o?`<button data-current-build ${a?"":"disabled"}>현재 빌드로 시작${a?"":" · 빈 칸"}</button>`:""}
      ${C.map(A=>`<button data-alt="${A.id}">${A.id} 비교 · ${A.name}</button>`).join("")}</div>`}function y(S){if(r!=="run")return;const{state:E}=f,C=f.snapshot;S==="reset"&&(u.resetLabScene(),p.reset(),t("[data-run-build]").value=hn.find(D=>D.id===C.build.id)?.id??hn[0].id),Sh(n,u,f,S);const A=!f.modified&&fM(C,s);i.dataset.phase=E.phase,t("[data-stage-title]").textContent=C.stage.name;const M=Ra.some(D=>D.id===C.stage.id)?C.stage.id:"사용자 전장";t("[data-run-id]").textContent=`${M} / ${C.build.name} · ${A?s.difficulty:"사용자 비교"}`;const b=E.phase==="victory"||E.phase==="defeat",R=t(".combat-result");if(R.hidden=!b,b){const{stats:D}=E,N=f.frames.find(V=>V.kind==="approach"&&V.lethal),z=E.phase==="victory"?"승리":N?.kind==="approach"&&N.action==="ranged"?"포격 · 패배":"접촉 · 패배";R.innerHTML=`<div class="section-title"><h2>${z}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${E.turns}회</b></span><span>활성화 <b>${D.cartridges}발</b></span><span>체력 감소 <b>${gM.format(D.hpRemoved)}</b></span><span>처치 <b>${D.kills}</b></span><span>소환 <b>${D.summons}</b></span><span>종속 붕괴 <b>${D.collapses}</b></span></div>
        <details><summary>탄종별 활성화</summary><p>${Object.entries(D.usedAmmo).flatMap(([V,B])=>xt(V)?[`${we[V].name} ${B}발`]:[]).join(" · ")}</p></details>`}p.render()}n.addEventListener("click",v);function v(S){const E=S.target.closest("button");if(!E||E.disabled)return;const C=E.dataset;if(C.nav==="scenarios")r!=="scenarios"&&_();else if(C.nav==="editor")r!=="editor"&&m(r==="run"?f.snapshot:l??pM());else if(C.stage)s=Qs.find(A=>A.id===C.stage),x();else if(C.startRecommended!==void 0)h(Ri(s));else if(C.currentBuild!==void 0&&a)h(Ri(s,a));else if(C.alt)h(Ri(s,hn.find(A=>A.id===C.alt)));else if(C.editStage!==void 0)m(Ri(s));else if(C.target)f.selectTarget(C.target);else if(C.retry!==void 0)f.reset();else if(C.restore!==void 0)h(Ri(s));else if(C.editCopy!==void 0)m(f.snapshot);else if(C.applyBuild!==void 0)h({...f.snapshot,build:hn.find(A=>A.id===t("[data-run-build]").value)});else if(C.resultJson!==void 0&&f.state.finalStock){const{state:A}=f;Mh("zombie-shot-result.json",JSON.stringify({version:1,revision:Lo,setup:f.snapshot,outcome:A.phase,turns:A.turns,...A.stats,remainingBeforeRestore:A.finalStock,restoredStock:A.remainingAmmo,actions:f.history},null,2))}}return _(),()=>{f.cancel(),c?.destroy(),p.destroy(),u.destroy(),n.removeEventListener("click",v),e(),n.replaceChildren()}}function Ft(n){let e=2166136261;for(const t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Uh="run-economy-pacing-v1",$t={capacityUpgrade:3,normalCredits:2,dangerCredits:4,heal:24,cacheHp:15,shopHealPrice:2,shopInjectorPrice:2,shopCapacityPrice:3,tradeRounds:2,weights:{normal:30,danger:15,shop:10,supply:12,medical:8,workshop:8,lockedCache:7,event:10},vehicleSearchHp:9,collapseHp:15,foundCredits:2,baggagePacks:2},Ue={length:18,hp:100,capacity:12,capacityUpgrade:1,startingMap:1,startingRope:2,startingPack:0,startingInjector:0,normalCredits:1,dangerCredits:2,injectorHeal:20,salePrice:1,medical:{basicHp:6,intensiveHp:18,intensivePrice:1},prices:{ammo:2,attachment:4,map:1,rope:2,pack:1},startingAmmo:{reinforced:2,split_round:1,follow_up:1},twoChoices:.4,weights:{normal:30,danger:15,supply:12,workshop:4,lockedCache:3,event:18},facilities:[{kind:"medical",min:4,max:5},{kind:"shop",min:6,max:7},{kind:"medical",min:9,max:11},{kind:"shop",min:12,max:14},{kind:"medical",min:16,max:17}],cacheCredits:2,cacheHp:30,passageCredits:3,survivor:{rounds:1,healingItems:1,fallbackCredits:1},vehicleRarity:{common:85,advanced:15},collapse:{common:{hp:15,discovery:.8},advanced:{hp:35,discovery:.8,injuryChance:.2,injuryHp:10}},mysteriousInjector:{min:-30,max:30},keepsakeCredits:1,ammoOffers:3,ammoReward:1,doubleAmmo:2,gamblePrice:1,gambleChance:.5},Nh=(n,e)=>{const t=n===6?Ue:$t;return e?t.dangerCredits:t.normalCredits},Fh=n=>n===6?Ue.survivor.rounds:$t.tradeRounds,dl={normal:"일반 교전",danger:"위험 교전",boss:"최종 보스",shop:"상점",supply:"보급소",medical:"의료소",workshop:"정비소",lockedCache:"잠긴 보급 창고",event:"이벤트"},Oh={survivor:"부상당한 생존자",vehicle:"버려진 군용 차량",merchant:"의문의 상인",collapse:"무너진 건물",lab:"버려진 연구소",keepsake:"생존자의 유품",tuner:"불법 개조 작업장",nest:"감염체 소굴",passage:"차단된 피난 통로",medkit:"오염된 응급함",baggage:"생존자의 짐",sealed:"봉인된 군용 상자"},xM={...Oh,recoveredSurvivor:"건강한 생존자"},yM=Object.keys(Oh);function Nt(n,e,t,...i){const s=i.map(([r,a,o,c,l],d)=>({id:"e"+(d+1),order:d+1,archetype:r,hp:a,position:{x:o,z:c},...l?{overrides:l}:{}}));return{version:1,id:n,name:e,purpose:t,arena:{...al},seed:0,enemies:s}}const zh=[Nt("service-door","정비 통로","잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.",["remnant",82,0,5]),Nt("springwell","승강기 구덩이","도약 준비를 보고 다음 탄창의 화력을 정하세요.",["pouncer",83,0,6])],kh=[Nt("tank","배수조","파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.",["burstSac",52,-1,5],["remnant",68,1,5]),Nt("platform","검문 승강장","포격체가 조준하는 동안 화력을 모으세요.",["artillery",115,0,8,{preparation:1}]),Nt("ramp","차량 경사로","충각수가 준비하는 동안 연속 탄창을 시험하세요.",["rambeast",145,0,6])],Bh=[Nt("wires","끊어진 전선로","두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.",["pouncer",78,-1,5],["remnant",98,1,6]),Nt("drums","연료 집적소","파열낭을 중심으로 모인 적에게 폭발을 연결하세요.",["burstSac",55,0,5],["remnant",90,-1.5,5.6],["remnant",84,1.5,5.5]),Nt("canal","유출 수로","도약과 포격 중 먼저 끊을 행동을 고르세요.",["pouncer",80,-2,5],["artillery",112,2.3,8,{preparation:2}]),Nt("nursery","부화실","무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.",["broodmother",202,0,7]),Nt("axle","폐차 차고","충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.",["rambeast",137,0,4.5],["remnant",70,2.2,5.5])],Hh=[Nt("vault","격납고 입구","밀집한 파열낭을 이용해 충각수를 노리세요.",["burstSac",61,0,4.4],["rambeast",180,-1.8,5],["pouncer",92,1.5,5]),Nt("silo","분리 저장고","멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.",["artillery",141,-3,8],["pouncer",102,2,5.3],["remnant",60,0,5]),Nt("brood","수문 배양실","무덤어미와 파열낭이 함께 있는 전장입니다.",["burstSac",56,-1.8,5.5],["broodmother",239,0,5.3]),Nt("junction","방폭 격벽","양쪽의 충각수가 번갈아 압박합니다.",["rambeast",166,-1.2,4.4],["rambeast",152,1.2,7])],Vh=[Nt("nest","위험 구역 · 산란장","포격을 차단하거나 무덤어미부터 제거할 수 있습니다.",["artillery",139,-1.7,7],["broodmother",249,.7,6.5]),Nt("furnace","위험 구역 · 소각로","세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.",["burstSac",63,0,4],["rambeast",168,-1.8,4.6],["pouncer",109,1.6,4.5],["remnant",66,0,6]),Nt("bunker","위험 구역 · 참호","도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.",["rambeast",169,-1,6.4],["artillery",145,3.3,6],["pouncer",111,.8,5.6])],Gh=Nt("relay-crossfire","중계기 통로","가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.",["remnant",74,0,2.1],["artillery",62,3,7.2,{preparation:1}],["pouncer",108,-2,7]),Wh=Nt("valve-cluster","밸브 제어실","도약수와 포격체가 파열낭 주변에 모여 있습니다.",["burstSac",53,0,5.8],["artillery",125,-1.5,6.8,{preparation:1}],["remnant",94,1.3,6.2],["pouncer",100,.3,8.1]),$h=Nt("extraction-gate","탈출 수문 · 성채수","성채수 체력 50%부터 원거리 충격파를 준비합니다.",["colossus",460,0,8],["burstSac",68,-2.2,8],["artillery",112,2.4,8.5]);[...zh,...kh,...Bh,...Hh,...Vh];const MM=[["wounding_round","serrated_round","split_round","wedge_round","echo_round","convergence_round"],["conduit_round","pulse_round","follow_up","pursuit_round","vulnerability","pain"],["explosive","highExplosive","dispersal","residual","stickyCharge","copy"],["reinforced","finisher","execution","mixed","resonance","copy"]];function Qn(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}function Xh(n,e,t,i){const s=i===6?Ue.weights:$t.weights,r=Object.keys(s).filter(o=>!e.includes(o)&&(t||o!=="event"));let a=n()*r.reduce((o,c)=>o+s[c],0);return r.find(o=>(a-=s[o])<0)??r.at(-1)}function qh(n,e,t){const i=t-e+1,s=2**32,r=s-s%i;let a;do a=Math.floor(n()*s);while(a>=r);return e+a%i}function Oa(n,e,t,i,s){const r=Ft(n+":node:"+t),a=i==="danger"?Vh:e===1?zh:e<=4?kh:e<12?Bh:Hh;let o;if(i==="boss")o=$h;else if(i==="normal"||i==="danger"){const l=new Map;s.forEach((d,u)=>d.forEach(f=>{f.stage&&l.set(f.stage.id,u+1)})),o=Qn(a,r).sort((d,u)=>(l.get(d.id)??0)-(l.get(u.id)??0))[0],i==="normal"&&e===9&&(o=Gh),i==="normal"&&e===15&&(o=Wh)}const c=e===1?Qn(["wounding_round","conduit_round","explosive"],r):Qn(MM,r).map(l=>Qn(l,r)[0]);return{id:t,kind:i,name:o?.name??dl[i],...o&&{stage:o},ammo:[...new Set(c)],offerSeed:n+":goods:"+t}}function bM(n,e=6){const t=new Map;if(e===6)for(const{kind:s,min:r,max:a}of Ue.facilities)t.set(qh(Ft(n+":facility:"+s+":"+r),r,a),s);const i=[];for(let s=1;s<=Ue.length;s++){const r=Ft(n+":fork:"+s),a=[];if(s===Ue.length)a.push("boss");else{const l=(e===6?Ft(n+":junction-size:"+s):r)()<Ue.twoChoices?2:3,d=t.get(s);for(d&&a.push(d);a.length<l;)a.push(Xh(r,a,!0,e))}const o=e===6?Ft(n+":slot-order:"+s):r;i.push(Qn(a,o).map((c,l)=>Oa(n,s,s+"-"+(l+1),c,i)))}return i}function jh(n,e="p220",t=Math.random,i=jx){const s=Fs.filter(d=>!n.includes(d)&&rn(d,e));if(!s.length)return;const r=Bd.reduce((d,u)=>d+i[u],0);let a=t()*r;const o=Bd.find(d=>(a-=i[d],a<0)),c=s.filter(d=>Ye[d].rarity===o),l=c.length?c:s;return l[Math.min(l.length-1,Math.floor(t()*l.length))]}const Yh=Object.freeze(["reinforced","follow_up","finisher","execution","vulnerability","pain","resonance","mixed","copy","wounding_round","serrated_round","split_round","pursuit_round","echo_round","conduit_round","pulse_round","wedge_round","convergence_round","explosive","highExplosive","stickyCharge","dispersal","residual"]),Ls=Object.freeze([...Yh,"vent_round","bequest_round","relay_round","transmute_round","fork_round","linked_round","amplify_round","lead_round","repeat_round","overheat_round","terminal_round","insulate_round","heat_charge_round","preserve_round","bank_round","conduct_round"]),za=n=>n===4?Yh:Ls;function SM(n,e){switch(n){case"amplify_round":return Ls.some(t=>{const i=we[t];return!!e[t]&&("wound"in i||"stack"in i&&i.stack>0)});case"terminal_round":return!!e.finisher;case"preserve_round":return Ls.some(t=>!Cn(t)&&!!e[t]);default:return!0}}function Zh(n,e,t){const i=Qn(e,Ft(n)),s=i.find(r=>Cn(r)&&(!t||SM(r,t)));return t&&s?[...i.filter(r=>!Cn(r)).slice(0,2),s]:i.filter(r=>!Cn(r)||r===s).slice(0,3)}const wM=["injector","mysteriousInjector"],Jh=(n,e)=>({map:n.mapCharges,rope:n.ropes,pack:n.packs,injector:n.injectors,mysteriousInjector:n.mysteriousInjectors??0})[e],Kh={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduct_round||n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduct_round||n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.transmute_round&&(n.wounding_round||n.serrated_round)||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),matchBarrel:nu,heavyBarrel:nu,rubberGrip:n=>Sr(n)>0};function nu(n){return!!(n.fork_round||n.repeat_round||n.linked_round&&Ls.some(e=>Cn(e)&&n[e])||n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&xt(e)&&!Cn(e)&&we[e].family!=="HEALTH"))}function Qh(n,e){return rn(e,"p220")&&!Object.values(n.attachments).includes(e)&&!n.ownedAttachments.includes(e)&&Kh[e]?.(n.ownedAmmo)!==!1}function iu(n,e,t=[]){const i=Fs.filter(s=>t.includes(s)||!Qh(n,s));return jh(i,"p220",e)}function Sr(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function xr(n,e,t,i){const s=xt(t)&&t!=="standard"?n.ownedAmmo[t]??0:0,r=e==="sell"?Ue.salePrice:0,o=(e==="sell"?n.phase==="shop":e==="discard"&&ka(n.phase))&&!n.pending&&!n.materials?.rounds.length&&!n.materials?.item&&Number.isSafeInteger(i)&&i>0&&i<=s,c=o?i:0;return{valid:o,owned:s,remaining:s-c,usedAfter:Sr(n.ownedAmmo)-c,unitPrice:r,creditsGain:r*c}}const ka=n=>!["combat","victory","death"].includes(n),ef=Ls,tf=()=>({rounds:[],item:null}),Pn={map:{name:"찢어진 지도",detail:"현재 갈래길의 모든 장소 종류를 확인합니다."},rope:{name:"등반 로프",detail:"선택한 경로 대신 다른 종류의 우회로를 확보합니다."},pack:{name:"비상 탄약팩",detail:"특수탄 "+Ue.ammoOffers+"종 중 하나를 골라 조우당 보유량 +"+Ue.ammoReward+"발"},injector:{name:"응급 주사기",detail:"체력 +"+Ue.injectorHeal},mysteriousInjector:{name:"의문의 주사기",detail:`정체를 알 수 없는 약물입니다. 체력이 최대 ${Ue.mysteriousInjector.max} 회복되거나 최대 30 감소합니다.`}};function en(n,e,t,i,s=0,r=0){return{id:n,effect:e,name:t,detail:i,price:s,hpCost:r}}const Cc=(n,e,t=Ue.ammoReward,i=0)=>en("ammo-"+(n+1),{kind:"ammo",round:e,amount:t},we[e].name,"조우당 보유량 +"+t+"발",i),Hi=(n,e,t=0)=>en(n,{kind:"attachment",item:e},Ye[e].name,Ye[e].summary,t),Pc=(n,e,t,i=0)=>en(n,{kind:"heal",amount:t},e,"체력 +"+t,i),Lc=(n=0)=>Pc("heal","응급 처치",$t.heal,n),Ic=(n,e=0)=>en("capacity",{kind:"capacity",amount:n},"탄약 주머니","특수탄 휴대 한도 +"+n+"발",e),Fn=(n,e=1,t=0)=>en(n,{kind:n,amount:e},Pn[n].name+(e>1?" ×"+e:""),Pn[n].detail,t),Is=(n,e)=>en("unavailable",{kind:"unavailable"},n,e);function ys(n,e=ef,t=Ue.ammoReward,i=5){return(i===4?Qn(e,Ft(n)).slice(0,Ue.ammoOffers):Zh(n,e)).map((r,a)=>Cc(a,r,t))}const nf=(n,e)=>Fs.filter(t=>Ye[t].rarity===e&&Qh(n,t));function ii(n,e,t){return Qn(nf(n,e),Ft(t))[0]}function sf(n,e,t=6,i=!1){const s=t===4||n.id.startsWith("1-")&&n.kind==="normal"?n.ammo:Zh(n.offerSeed+":p220-v5",Ls,i?e.ownedAmmo:void 0),r=s.slice(0,Ue.ammoOffers).map((o,c)=>Cc(c,o)),a=Ft(n.offerSeed);switch(n.kind){case"boss":case"event":return[];case"normal":return r;case"supply":return ys(n.offerSeed,za(t),Ue.ammoReward,t);case"danger":{const o=[];for(let c=0;c<Ue.ammoOffers;c++){const l=iu(e,a,o);l&&o.push(l)}return[...o.map((c,l)=>Hi("gear-"+(l+1),c)),...r].slice(0,Ue.ammoOffers)}case"shop":{const o=iu(e,a),c=[...s.slice(0,2).map((d,u)=>Cc(u,d,Ue.ammoReward,Ue.prices.ammo)),...o?[Hi("gear",o,Ue.prices.attachment)]:[]],l=["map","rope","pack"].map(d=>Fn(d,1,Ue.prices[d]));return t===6?[...c,...l]:[...c,Lc($t.shopHealPrice),...l,Fn("injector",1,$t.shopInjectorPrice),Ic($t.capacityUpgrade,$t.shopCapacityPrice)]}case"medical":return t===6?[Pc("basic-care","기본 응급 처치",Ue.medical.basicHp),Pc("intensive-care","집중 치료",Ue.medical.intensiveHp,Ue.medical.intensivePrice)]:[Lc()];case"workshop":return[Ic(t===6?Ue.capacityUpgrade:$t.capacityUpgrade)];case"lockedCache":{const o=ii(e,"advanced",n.offerSeed);if(!o)return[Is("고급 부착물","받을 수 있는 호환 부착물 없음")];const c={...Hi("cache-credits",o),requireUsableGear:!0};return[{...c,price:Ue.cacheCredits},{...c,id:"cache-hp",hpCost:t===6?Ue.cacheHp:$t.cacheHp}]}}}function wr(n,e){const t={...n};for(const i of e){if(!xt(i)||i==="standard"||!t[i])return;t[i]===1?delete t[i]:t[i]=t[i]-1}return t}function ul(n,e){const{effect:t}=e,i=[];e.price&&i.push("보급권 "+e.price+"장"),e.hpCost&&i.push("체력 "+e.hpCost),e.ropeCost&&i.push("등반 로프 "+e.ropeCost+"개"),e.roundCost&&i.push("보유 특수탄 "+e.roundCost.map(l=>we[l].name).join(" + ")),e.healingCost&&i.push(Pn[e.healingCost.item].name+" "+e.healingCost.amount+"개"),e.itemCost&&i.push(Ye[e.itemCost].name+" 반납");const s=wr(n.ownedAmmo,e.roundCost??[]);let r="";n.purchased.includes(e.id)?r="구매 완료":n.credits<e.price?r="보급권 부족":n.hp<=e.hpCost?r="체력 부족":n.ropes<(e.ropeCost??0)?r="로프 부족":e.healingCost&&Jh(n,e.healingCost.item)<e.healingCost.amount?r="보유 주사기 부족":(!s||e.itemCost&&!n.ownedAttachments.includes(e.itemCost))&&(r="재료 부족");let a=e.detail,o=[],c=0;if(t.kind==="unavailable"&&(r=e.detail),t.kind==="search"&&t.target!=="vehicle"&&!nf(n,t.target).length&&(r="받을 수 있는 호환 부착물 없음"),t.kind==="ammo")(!xt(t.round)||t.round==="standard")&&(r="선택할 수 없는 탄약"),c=Math.max(0,Sr(s??{})+(t.amount??1)-n.capacity),c&&(o=ef.filter(l=>l!==t.round&&(s?.[l]??0)>0),o.reduce((l,d)=>l+s[d],0)<c&&(r||="교환할 보유 특수탄 부족"));else if(t.kind==="attachment"||t.kind==="fight"){const l=Ye[t.item];(!rn(t.item,"p220")||n.ownedAttachments.includes(t.item))&&(r||="이미 보유한 부착물");const d={...n.attachments};if(e.itemCost){const f=Ye[e.itemCost].slot;d[f]===e.itemCost&&delete d[f],Ye[e.itemCost].rarity!==l.rarity&&(r||="등급 불일치")}const u=d[l.slot];a+=" · "+(u?Ye[u].name+" 유지 · 새 부착물 보관":"빈 슬롯에 장착"),(l.slot==="magazine"||e.itemCost&&Ye[e.itemCost].slot==="magazine")&&((!u||!e.itemCost)&&(d[l.slot]=t.item),a+=" · "+(u&&!e.itemCost?"장착 시 ":"")+"탄창 "+xn(n.attachments)+" → "+xn(d)+"칸"),Kh[t.item]?.(s??{})===!1&&(a+=" · 현재 보유탄으로 발동 불가",(e.requireUsableGear||e.itemCost||e.roundCost||t.kind==="fight")&&(r||="발동에 필요한 보유탄 부족"))}else if(t.kind==="heal"){n.hp>=n.maxHp&&(r||="체력 가득 참");const l=Math.min(n.maxHp-n.hp,t.amount);a="체력 +"+l+" ("+n.hp+" → "+(n.hp+l)+")"}return e.extraCredits&&(a+=" · 보급권 +"+e.extraCredits+"장"),{detail:a,cost:i.join(" · ")||"무료",disabled:!!r,reason:r,discardOptions:o,overflow:c,remaining:s??{}}}const EM={survivor:{status:"active"},recoveredSurvivor:{status:"active",requires:["helpedSurvivor"]},vehicle:{status:"active"},merchant:{status:"disabled"},collapse:{status:"active"},lab:{status:"disabled"},keepsake:{status:"active"},tuner:{status:"disabled"},nest:{status:"active"},passage:{status:"active"},medkit:{status:"active"},baggage:{status:"retired"},sealed:{status:"active"}};function hl(n){return(n.version===6?Object.entries(EM).flatMap(([t,i])=>i.status==="active"&&(!i.requires||i.requires.every(s=>n.eventUnlocks?.includes(s)))?[t]:[]):yM).filter(t=>!n.seenEvents.includes(t))}const AM={survivor:"부상자가 담벼락에 기대어 있습니다. 도우면 나중에 다시 마주칠지도 모릅니다.",recoveredSurvivor:"전에 도왔던 생존자가 당신을 알아보고 답례를 건넵니다.",vehicle:"버려진 차량에 쓸 만한 부착물이 남아 있을지도 모릅니다.",collapse:"잔해 안쪽에 장비가 보입니다. 깊이 들어갈수록 더 크게 다칠 수 있습니다.",medkit:"오염된 응급함에 정체를 알 수 없는 주사기 하나가 남아 있습니다."},Ca=(n,e="보급권 회수")=>en("credits",{kind:"credits",amount:n},e,"보급권 +"+n+"장"),ha=()=>Is("부착물 확보","받을 수 있는 호환 부착물 없음");function rf(n,e,t){const i=e.item;if(!i)return Is("부착물 교환",n.ownedAttachments.length?"반납할 부착물 선택":"반납할 부착물 없음");const s=ii(n,Ye[i].rarity,t+":exchange:"+i);return s?{...Hi("exchange-"+i,s),itemCost:i}:ha()}const Ci=n=>Number((n*100).toFixed(2))+"%";function TM(n,e,t,i){switch(n){case"survivor":{const s={kind:"unlock",unlock:"helpedSurvivor"},r=i.rounds;return[r.length===Ue.survivor.rounds&&wr(t.ownedAmmo,r)?{...en("donate",s,"특수탄 기부","선택한 특수탄을 건넵니다."),roundCost:r}:Is("특수탄 기부","기부할 특수탄 "+Ue.survivor.rounds+"발 선택"),...wM.map(o=>({...en("donate-"+o,s,Fn(o).name+" 기부","주사기를 건넵니다."),healingCost:{item:o,amount:Ue.survivor.healingItems}}))]}case"recoveredSurvivor":{const s=ii(t,"common",e+":survivor-gift");return[s?{...Hi("gift",s),requireUsableGear:!0}:Ca(Ue.survivor.fallbackCredits,"보급권 받기")]}case"vehicle":{const{common:s,advanced:r}=Ue.vehicleRarity,a=s+r;return[en("search",{kind:"search",target:"vehicle"},"차량 수색",`일반 부착물 ${Ci(s/a)} · 고급 부착물 ${Ci(r/a)}. 해당 등급에 후보가 없으면 다른 등급을 찾습니다.`)]}case"collapse":{const{common:s,advanced:r}=Ue.collapse;return[en("search-common",{kind:"search",target:"common"},"일반 수색",`일반 부착물 ${Ci(s.discovery)} · 빈손 ${Ci(1-s.discovery)}`,0,s.hp),en("search-advanced",{kind:"search",target:"advanced"},"심층 수색",`고급 부착물 ${Ci(r.discovery)} · 빈손 ${Ci(1-r.discovery)}. 수색 결과와 별개로 ${Ci(r.injuryChance)} 확률로 체력을 ${r.injuryHp} 더 잃습니다. 사망할 수 있습니다.`,0,r.hp)]}case"keepsake":return[Fn("map"),Ca(Ue.keepsakeCredits)];case"medkit":return[Fn("mysteriousInjector")]}}function RM(n,e,t){if(n==="vehicle"){const{common:a,advanced:o}=Ue.vehicleRarity,c=Ft(e+":vehicle-rarity")()*(a+o)<a?"common":"advanced",l=c==="common"?"advanced":"common";return{item:ii(t,c,e+":vehicle-item:"+c)??ii(t,l,e+":vehicle-item:"+l),injury:0}}const i=Ft(e+":collapse-discovery:"+n)()<Ue.collapse[n].discovery,s=Ue.collapse.advanced,r=n==="advanced"&&Ft(e+":collapse-injury")()<s.injuryChance?s.injuryHp:0;return{item:i?ii(t,n,e+":collapse-item:"+n):void 0,injury:r}}function CM(n,e,t,i,s){if(s===6){const o=TM(n,e,t,i);if(o)return o}const r=za(s),{rounds:a}=i;switch(n){case"survivor":case"merchant":{if(a.length!==$t.tradeRounds)return[Is(n==="survivor"?"생존자 돕기":"탄약 맞교환","반납할 보유 특수탄 2발 선택")];const o=wr(t.ownedAmmo,a);if(!o)return[Is("탄약 교환","반납할 보유 특수탄 부족")];const c=e+":"+a.join(",");if(n==="survivor"){const l=ii({...t,ownedAmmo:o},"common",c);return[l?{...Hi("donate",l),roundCost:a}:ha()]}return ys(c,r.filter(l=>!a.includes(l)),Ue.doubleAmmo,s).map(l=>({...l,roundCost:a}))}case"vehicle":case"collapse":{const o=ii(t,n==="vehicle"?"common":"advanced",e),c=o?{...Hi("search",o),requireUsableGear:!0,hpCost:n==="vehicle"?$t.vehicleSearchHp:$t.collapseHp}:ha();return n==="vehicle"?[Ca($t.foundCredits),c]:[c]}case"lab":{const o=we[r[Math.floor(Ft(e+":family-kind")()*r.length)]].family;return[...ys(e+":family",r.filter(c=>we[c].family===o),Ue.doubleAmmo,s),Ca($t.foundCredits)]}case"keepsake":return[Fn("map"),ys(e,r,Ue.ammoReward,s)[0]];case"tuner":return[rf(t,i,e)];case"nest":{const o=ii(t,"advanced",e);return[o?en("enter-nest",{kind:"fight",item:o},"소굴 진입","위험 교전 승리 시 "+Ye[o].name+" · 보급권 +"+Nh(s,!0)+"장"):ha()]}case"passage":return[{...Fn("map"),id:"secure-passage",ropeCost:1,extraCredits:Ue.passageCredits}];case"medkit":return[Lc(),Fn("injector")];case"recoveredSurvivor":return[];case"baggage":return[Ic($t.capacityUpgrade),Fn("pack",$t.baggagePacks)];case"sealed":return[en("pay-seal",{kind:"gamble"},"봉인 해제",`${Ue.gambleChance*100}% 특수탄 ${Ue.doubleAmmo}발 · ${(1-Ue.gambleChance)*100}% 빈 상자`,Ue.gamblePrice)]}}function PM(n,e=5){const t=za(e);return Ft(n+":seal")()<Ue.gambleChance?ys(n+":prize",t,Ue.doubleAmmo,e).slice(0,1):[]}const Rt={hp:100,capacity:12,capacityUpgrade:3,startingMap:1,startingScout:2,normalCredits:2,dangerCredits:4,heal:24,eventHeal:16,riskHp:9,salePrice:1,prices:{ammo:2,attachment:4,heal:2,map:2,scout:2,capacity:3},startingAmmo:{reinforced:2,split_round:1,follow_up:1}},LM={normal:"일반 조우",danger:"위험 조우",boss:"최종 조우",shop:"상점",event:"사건"},af={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),matchBarrel:su,heavyBarrel:su,rubberGrip:n=>fl(n)>0};function su(n){return!!(n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&Os(e)&&we[e].family!=="HEALTH"))}function IM(n,e,t=!1){return rn(e,"p220")&&!Object.values(n.attachments).includes(e)&&(t||!n.ownedAttachments.includes(e))&&af[e]?.(n.ownedAmmo)!==!1}function DM(n,e,t=[],i=!1){const s=Fs.filter(r=>t.includes(r)||!IM(n,r,i));return jh(s,"p220",e)}function fl(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function UM(n,e,t,i){const s=Os(t)&&t!=="standard"?n.ownedAmmo[t]??0:0,r=e==="sell"?Rt.salePrice:0,o=(e==="sell"?n.phase==="shop":e==="discard"&&(n.phase==="route"||n.phase==="reward"||n.phase==="shop"||n.phase==="event"))&&Number.isSafeInteger(i)&&i>0&&i<=s,c=o?i:0;return{valid:o,owned:s,remaining:s-c,usedAfter:fl(n.ownedAmmo)-c,unitPrice:r,creditsGain:r*c}}function ji(n,e,t,i=0,s=0){return{id:n.kind==="ammo"?n.round:n.kind==="attachment"?n.item:n.kind,effect:n,name:e,detail:t,price:i,hpCost:s}}const Po=(n,e=0,t=0)=>ji({kind:"ammo",round:n},we[n].name,"조우당 보유량 +1발",e,t),ru=(n,e=0)=>ji({kind:"attachment",item:n},Ye[n].name,Ye[n].summary,e),Ys=(n,e=0)=>ji({kind:"heal",amount:n},"응급 처치","체력 +"+n,e),Dc=(n,e)=>ji({kind:"map",amount:1},"찢어진 지도",e?"길 한 곳의 목적지 확인 1회":"현재부터 세 지점의 유형 확인",n),Uc=(n,e)=>ji({kind:"scout",amount:1},"야시경 전지",e?"현재 갈림길 전체 유형 확인 1회":"현재 목적지 한 곳 상세 정찰",n),au=(n=0)=>ji({kind:"capacity",amount:Rt.capacityUpgrade},"탄약 주머니","특수탄 휴대 한도 +"+Rt.capacityUpgrade+"발",n);function NM(n,e=!1){const t=n.ammo.map(i=>Po(i));switch(n.kind){case"shop":return[...n.ammo.slice(0,2).map(i=>Po(i,Rt.prices.ammo)),Ys(Rt.heal,Rt.prices.heal),Dc(e?1:Rt.prices.map,e),Uc(Rt.prices.scout,e),au(Rt.prices.capacity)];case"event":{switch(n.event){case"clinic":return[Ys(Rt.eventHeal),t[0]];case"relay":return[Uc(0,e),Dc(0,e),Ys(Rt.eventHeal)];case"cache":return[Po(n.ammo[0],0,Rt.riskHp),ji({kind:"credits",amount:2},"보급권 회수","보급권 +2장"),Ys(Rt.eventHeal)];case"workbench":return[au(1),t[0],Ys(Rt.eventHeal)]}return[]}default:return t.slice(0,3)}}function of(n,e,t=!1){if(n.kind==="boss")return[];const i=NM(n,t);if(n.kind!=="shop"&&n.kind!=="danger")return i;const s=Ft(n.offerSeed),r=[];for(let a=0;a<(n.kind==="danger"?3:1);a++){const o=DM(e,s,r,t);o&&r.push(o)}return n.kind==="danger"?[...r.map(a=>ru(a)),...i].slice(0,3):(i.splice(2,0,...r.map(a=>ru(a,Rt.prices.attachment))),i)}function FM(n,e,t=!1){const{effect:i}=e,s=e.price?"보급권 "+e.price+"장":e.hpCost?"체력 "+e.hpCost:"무료";let r=n.credits<e.price||n.hp<=e.hpCost||n.purchased.includes(e.id),a=e.detail;!t&&i.kind==="map"&&(a=Dc(0,!1).detail),!t&&i.kind==="scout"&&(a=Uc(0,!1).detail);let o=[];if(i.kind==="ammo"){const c=n.ownedAmmo[i.round]??0;a+=" · "+c+" → "+(c+1)+"발",fl(n.ownedAmmo)>=n.capacity&&(o=Object.keys(n.ownedAmmo).filter(Os).filter(l=>l!==i.round&&(n.ownedAmmo[l]??0)>0),r||=!o.length,a+=" · 보유 탄약 1발 교환")}else if(i.kind==="attachment"){const{slot:c}=Ye[i.item],l=n.attachments[c];r||=l===i.item||!t&&n.ownedAttachments.includes(i.item);const d=xn(n.attachments),u=xn({...n.attachments,[c]:i.item});a+=" · "+(l?Ye[l].name+" 유지 · 새 부착물 보관":"빈 슬롯에 장착")+(c==="magazine"?" · 장착 시 탄창 "+d+" → "+u+"칸":""),af[i.item]?.(n.ownedAmmo)===!1&&(a+=" · 현재 보유탄으로 발동 불가")}else i.kind==="heal"&&(r||=n.hp>=n.maxHp,a="체력 "+n.hp+" → "+Math.min(n.maxHp,n.hp+i.amount));return{detail:a,cost:s,disabled:r,discardOptions:o}}function OM(n,e,t){return{version:3,legacyRecords:0,inspected:[],ownedAttachments:[],seed:n,buildId:e,revision:0,phase:"route",depth:0,route:t,currentId:null,hp:Rt.hp,maxHp:Rt.hp,credits:0,capacity:Rt.capacity,ownedAmmo:{...Rt.startingAmmo},attachments:{},mapCharges:Rt.startingMap,scoutCharges:Rt.startingScout,offers:[],purchased:[],mapped:[],scouted:[],activeMs:0,encounters:0,log:[{type:"start",depth:0}]}}const zM=n=>n.route[n.depth-1]?.find(e=>e.id===n.currentId);function cf(n,e){return e.kind==="boss"||n.mapped.includes(e.id)||n.scouted.includes(e.id)||n.inspected.includes(e.id)}function kM(n){return n.route.slice(n.depth,n.depth+3)}function lf(n){return n.phase!=="route"?[]:(n.route[n.depth]??[]).map(e=>{const t=n.mapped.includes(e.id)||n.legacyRecords>0&&e.kind==="boss",i=n.inspected.includes(e.id),s=cf(n,e);return{id:e.id,name:i||t?e.name:s?LM[e.kind]:"목적지 미확인",known:s,mapped:t,inspected:i,kind:s?e.kind:void 0}})}function BM(n,e,t,i=n.revision){if(n.revision!==i||!lf(n).some(a=>a.id===t))return n;const s={type:e,depth:n.depth,nodeId:t,atRevision:i},r={revision:n.revision+1,log:[...n.log,s]};if(e==="map"){const a=kM(n).flat().filter(o=>!cf(n,o));return!n.mapCharges||!a.length?n:{...n,...r,mapCharges:n.mapCharges-1,scouted:[...n.scouted,...a.map(o=>o.id)]}}return e!=="scout"||!n.scoutCharges||n.inspected.includes(t)?n:{...n,...r,scoutCharges:n.scoutCharges-1,inspected:[...n.inspected,t]}}function HM(n,e,t){const i=lf(n),s=i.find(o=>o.id===t);if(!s)return n;const r=o=>({revision:n.revision+1,log:[...n.log,o]});if(e==="map")return s.mapped||s.kind==="boss"||n.mapCharges<=0?n:{...n,...r({type:"map",depth:n.depth,nodeId:t}),mapped:[...n.mapped,t],mapCharges:n.mapCharges-1};const a=i.filter(o=>!o.known);return!a.length||n.scoutCharges<=0?n:{...n,...r({type:"scout",depth:n.depth,nodeId:t}),scouted:[...n.scouted,...a.map(o=>o.id)],scoutCharges:n.scoutCharges-1}}function VM(n,e,t=!1){if(n.phase!=="route")return n;const i=n.route[n.depth]?.find(c=>c.id===e);if(!i)return n;const s=n.depth+1,r=i.kind==="event"||i.kind==="shop"?i.kind:"combat",a=r==="combat"?[]:of(i,n,t),o=[...n.log,{type:"route",depth:s,nodeId:e,stageId:i.stage?.id}];return a.length&&o.push({type:"offers",depth:s,nodeId:e,offerIds:a.map(c=>c.id),offers:a}),{...n,revision:n.revision+1,depth:s,phase:r,currentId:e,offers:a,purchased:[],log:o}}function GM(n,e,t,i=!1){const s=zM(n);if(!s||s.id!==e||n.phase!=="combat"||t.hp>n.hp||t.deathCause!==void 0&&(t.hp!==0||!["contact","artillery","shockwave"].includes(t.deathCause))||![t.hp,t.turns,t.shots,t.hits].every(d=>Number.isSafeInteger(d)&&d>=0))return n;const r=t.hp,a=r?s.kind==="boss"?"victory":"reward":"death",o=a==="reward"?s.kind==="danger"?Rt.dangerCredits:Rt.normalCredits:0,c=a==="reward"?of(s,n,i):[],l=[...n.log,{type:"fight",depth:n.depth,nodeId:e,stageId:s.stage?.id,result:{...t},hpChange:r-n.hp,creditsChange:o}];return a==="reward"?l.push({type:"offers",depth:n.depth,nodeId:e,offerIds:c.map(d=>d.id),offers:c}):l.push({type:a,depth:n.depth,nodeId:e}),{...n,phase:a,revision:n.revision+1,hp:r,offers:c,purchased:[],log:l,credits:n.credits+o,encounters:n.encounters+ +(r>0)}}const df=(n,e)=>n.currentId===e&&(n.phase==="shop"||n.phase==="event"||n.phase==="reward"),uf=n=>({...n,phase:"route",currentId:null,offers:[],purchased:[]});function WM(n,e,t=n.revision){return n.revision!==t||!df(n,e)?n:uf({...n,revision:n.revision+1,log:[...n.log,{type:"leave",depth:n.depth,nodeId:e}]})}function $M(n,e,t,i,s=n.revision){return hf(n,e,t,i,s,!1)}function XM(n,e,t,i){return hf(n,e,t,i,n.revision,!0)}function hf(n,e,t,i,s,r){if(n.revision!==s||!df(n,e))return n;const a=n.offers.find(u=>u.id===t);if(!a)return n;const o=FM(n,a,r);if(o.disabled||(o.discardOptions.length?!i||!o.discardOptions.includes(i):i!==void 0))return n;const c={...n,revision:n.revision+1,hp:n.hp-a.hpCost,credits:n.credits-a.price,purchased:[...n.purchased,t]},l={type:"take",depth:n.depth,nodeId:e,offerId:t},d=a.effect;switch(d.kind){case"ammo":{if(c.ownedAmmo={...n.ownedAmmo},i){const u=c.ownedAmmo[i]-1;u?c.ownedAmmo[i]=u:delete c.ownedAmmo[i],l.discarded=i}c.ownedAmmo[d.round]=(c.ownedAmmo[d.round]??0)+1;break}case"attachment":{const u=Ye[d.item].slot;if(!rn(d.item,"p220",u))return n;n.ownedAttachments.includes(d.item)||(c.ownedAttachments=[...n.ownedAttachments,d.item]),r&&(l.replaced=n.attachments[u]),(r||!n.attachments[u])&&(c.attachments={...n.attachments,[u]:d.item});break}case"heal":c.hp=Math.min(n.maxHp,c.hp+d.amount);break;case"credits":c.credits+=d.amount;break;case"capacity":c.capacity+=d.amount;break;case"map":c.mapCharges+=d.amount;break;case"scout":c.scoutCharges+=d.amount;break}return l.creditsChange=c.credits-n.credits,l.hpChange=c.hp-n.hp,c.log=[...n.log,l],n.phase==="shop"?c:uf(c)}function qM(n,e,t,i,s){if(n.revision!==e)return n;const r=UM(n,t,i,s);if(!r.valid)return n;const a={...n.ownedAmmo};r.remaining>0?a[i]=r.remaining:delete a[i];const o={type:t,depth:n.depth,nodeId:n.currentId??void 0,atRevision:e,round:i,quantity:s,creditsChange:r.creditsGain};return{...n,revision:n.revision+1,ownedAmmo:a,credits:n.credits+r.creditsGain,log:[...n.log,o]}}const jM=n=>["route","reward","shop","event"].includes(n);function YM(n,e,t,i){if(n.revision!==e||!jM(n.phase)||!Bn.includes(t)||(n.attachments[t]??null)===i)return n;const s={...n.attachments};if(i===null)delete s[t];else{if(!n.ownedAttachments.includes(i)||!rn(i,"p220",t))return n;s[t]=i}const r={type:"equipment",depth:n.depth,slot:t,item:i,atRevision:e};return{...n,attachments:s,revision:n.revision+1,log:[...n.log,r]}}const fa=n=>Number.isSafeInteger(n)&&n>=0,Nc=n=>typeof n=="string"&&n.length>0;function ZM(n){return!Array.isArray(n)||n.length!==18?!1:n.every((e,t)=>Array.isArray(e)&&e.length===(t===17?1:2)&&e.every((i,s)=>!i||i.id!==t+1+"-"+(s+1)||!Nc(i.name)||!Nc(i.offerSeed)||!Array.isArray(i.ammo)||i.ammo.length<3||!i.ammo.every(r=>Os(r)&&r!=="standard")||i.kind==="boss"!=(t===17)?!1:i.kind==="event"?["clinic","relay","cache","workbench"].includes(i.event??""):i.kind==="shop"?!0:["normal","danger","boss"].includes(i.kind)&&ol(i.stage)&&i.stage.enemies.length>0))}function JM(n){if(!n||!n.effect||!Nc(n.name)||typeof n.detail!="string"||!fa(n.price)||!fa(n.hpCost))return!1;const e=n.effect;return e.kind==="ammo"?Os(e.round)&&e.round!=="standard"&&n.id===e.round:e.kind==="attachment"?rn(e.item,"p220")&&n.id===e.item:["heal","credits","capacity","map","scout"].includes(e.kind)&&n.id===e.kind&&fa(e.amount)&&e.amount>0}function KM(n){try{const e=JSON.parse(n);if(!e||e.version!==1&&e.version!==2&&e.version!==3||typeof e.seed!="string"||typeof e.buildId!="string"||!Array.isArray(e.log)||!Number.isFinite(e.activeMs)||e.activeMs<0||!ZM(e.route)||e.phase==="victory"||e.phase==="death")return null;let t=OM(e.seed,e.buildId,e.route);const i=e.version<3?e.log.length:e.legacyRecords;if(!fa(i)||i>e.log.length)return null;t.legacyRecords=i;for(const[s,r]of e.log.entries()){const a=s<i;if(s===i&&s>0&&t.log.length!==s)return null;const o=r.nodeId??"";switch(r.type){case"route":t=VM(t,o,a);break;case"scout":case"map":t=a?HM(t,r.type,o):BM(t,r.type,o,r.atRevision);break;case"equipment":if(a||r.item===void 0||!r.slot||r.atRevision===void 0)return null;t=YM(t,r.atRevision,r.slot,r.item);break;case"fight":if(!r.result)return null;t=GM(t,o,r.result,a);break;case"offers":{const c=t.log.at(-1);if(c?.type!=="offers"||c.nodeId!==o||c.depth!==r.depth)return null;const l=r.offers??t.offers;if(!Array.isArray(l)||!l.every(JM)||new Set(l.map(d=>d.id)).size!==l.length||JSON.stringify(l.map(d=>d.id))!==JSON.stringify(r.offerIds))return null;t={...t,offers:l,log:[...t.log.slice(0,-1),r]};break}case"take":t=(a?XM:$M)(t,o,r.offerId??"",r.discarded);break;case"leave":t=WM(t,o);break;case"discard":case"sell":if(e.version===1||!Os(r.round)||r.quantity===void 0||r.atRevision===void 0)return null;t=qM(t,r.atRevision,r.type,r.round,r.quantity);break}}t.activeMs=e.activeMs;for(const s of Object.keys(t))if(!(e.version<3&&["version","legacyRecords","inspected","ownedAttachments"].includes(s))&&JSON.stringify(t[s])!==JSON.stringify(e[s]))return null;return t}catch{return null}}const Vi="zombie-shot.extraction.v1";function QM(n){return n.effect.kind==="scout"||n.effect.kind==="map"?{...Fn(n.effect.kind==="scout"?"rope":"map",n.effect.amount,n.price),hpCost:n.hpCost}:n.effect.kind==="ammo"||n.effect.kind==="attachment"?{...n,effect:n.effect}:{...n,effect:{kind:n.effect.kind,amount:n.effect.amount}}}function eb(n,e){const t=gl(n.seed,n.buildId,4),i=n.route.slice(0,n.depth).map(u=>u.map(f=>({id:f.id,kind:f.kind,name:f.name,ammo:f.ammo,offerSeed:f.offerSeed,...f.stage&&{stage:f.stage}}))),s={...t,baseline:{kind:"historical",source:e},route:[...i,...t.route.slice(n.depth)],revision:n.revision,depth:n.depth,phase:n.phase,currentId:n.currentId,credits:n.credits,hp:n.hp,maxHp:n.maxHp,ownedAmmo:n.ownedAmmo,capacity:n.capacity,ownedAttachments:n.ownedAttachments,attachments:n.attachments,mapCharges:n.mapCharges,ropes:n.scoutCharges,offers:n.offers.map(QM),purchased:n.purchased.map(u=>u==="scout"?"rope":u),activeMs:n.activeMs,encounters:n.encounters,log:[{type:"start",depth:n.depth}]};if(s.phase!=="route")return s;const r=ml(s),a=r.route[n.depth];if(a.length===1)return r;const o=new Set;for(const[u,f]of n.log.entries())f.depth!==n.depth||f.type!=="map"&&f.type!=="scout"||(u>=n.legacyRecords&&f.type==="map"&&(r.fork.mapUsed=!0),u<n.legacyRecords&&f.type==="scout"||u>=n.legacyRecords&&f.type==="map"?n.route[n.depth].forEach(p=>o.add(p.id)):f.nodeId&&o.add(f.nodeId));const c=[],l=new Set,d=a.map(u=>u.kind);for(const[u,f]of n.route[n.depth].entries()){if(!o.has(f.id)||l.has(f.kind))continue;const p=d.indexOf(f.kind);p>=0&&(d[p]=d[u]),d[u]=f.kind,l.add(f.kind),c.push(a[u].id)}return r.route[n.depth]=a.map((u,f)=>u.kind===d[f]?u:Oa(s.seed,n.depth+1,u.id,d[f],i)),c.length&&(r.fork.revealed=c),r}function ou(n){const e=KM(n);return e?eb(e,n):null}function tb(n,e){if(e.atRevision!==n.revision)return n;const t=e.nodeId??"";switch(e.type){case"route":return _f(n,t);case"map":return gf(n);case"rope":return vf(n,t);case"pack":return Af(n);case"injector":return wf(n);case"mysteriousInjector":return Ef(n);case"decline":return Tf(n,t);case"materials":return e.materials?pa(n,t,e.materials):n;case"fight":return e.result?xf(n,t,e.result):n;case"take":return Rf(n,t,e.offerId??"",e.discarded);case"leave":return yf(n,t);case"equipment":return e.slot&&e.item!==void 0?Pf(n,e.atRevision,e.slot,e.item):n;case"sell":case"discard":return e.round&&e.quantity!==void 0?Cf(n,e.atRevision,e.type,e.round,e.quantity):n;default:return n}}function er(n=localStorage,e=!1){try{const t=n.getItem(Vi);if(!t)return null;const i=JSON.parse(t);if(!i||(i.phase==="death"||i.phase==="victory")&&(!e||i.version!==6))return null;if([1,2,3].includes(i.version))return ou(t);if(i.version===4&&i.generation!==void 0||i.version===5&&i.generation!=="p220-40-v1"||i.version===6&&i.generation!==Uh||![4,5,6].includes(i.version)||typeof i.seed!="string"||typeof i.buildId!="string"||!Number.isFinite(i.activeMs)||i.activeMs<0||!Array.isArray(i.log)||!i.log.length)return null;let s=i.baseline?.kind==="seed"?gl(i.seed,i.buildId,i.version):i.baseline?.kind==="historical"&&typeof i.baseline.source=="string"?ou(i.baseline.source):null;if(!s||s.version!==i.version)return null;for(const r of i.log.slice(1)){const a=tb(s,r);if(a===s)return null;s=a}s.activeMs=i.activeMs;for(const r of Object.keys(s))if(JSON.stringify(s[r])!==JSON.stringify(i[r]))return null;return s}catch{return null}}function cu(n,e=localStorage){try{if(n.revision===0){const t=e.getItem(Vi);if(t){let i;try{i=JSON.parse(t)}catch{}i?.phase!=="victory"&&i?.phase!=="death"&&!er(e)&&e.setItem(Vi+".recovery",t)}}return e.setItem(Vi,JSON.stringify(n)),!0}catch{return!1}}const _i=n=>n.route[n.depth-1]?.find(e=>e.id===n.currentId),ff=n=>n.eventFight?.stage??_i(n)?.stage,pl=n=>n.pending?.offers??n.offers,lu=n=>n.pending?.id??n.currentId;function pf(n,e,t,i){const s=n.route[n.depth],r=Xh(i,s.map(o=>o.kind),hl(n).length>0,n.version);if(!r)return;const a=[...n.route];return a[n.depth]=s.map((o,c)=>c===e?Oa(n.seed,n.depth+1,t,r,a.slice(0,n.depth)):o),a}function ml(n){let e=n.route;const t=e[n.depth];if(!hl(n).length){const a=t.findIndex(o=>o.kind==="event");a>=0&&(e=pf(n,a,t[a].id,Ft(n.seed+":exhausted:"+n.depth)))}const i=Ft(n.seed+":free:"+n.depth),s=n.version===6&&t.find(a=>a.kind==="shop"||a.kind==="medical"),r=[s?s.id:e[n.depth][Math.floor(i()*t.length)].id];return{...n,route:e,fork:{revealed:r,mapUsed:!1,replacements:0}}}function gl(n,e="LOCAL",t=6){return ml({version:t,...t!==4&&{generation:t===6?Uh:"p220-40-v1",supportOffered:!1},...t===6&&{eventUnlocks:[],mysteriousInjectors:0},baseline:{kind:"seed"},seed:n,buildId:e,revision:0,phase:"route",depth:0,route:bM(n,t),currentId:null,hp:Ue.hp,maxHp:Ue.hp,credits:0,capacity:Ue.capacity,ownedAmmo:{...Ue.startingAmmo},attachments:{},ownedAttachments:[],mapCharges:Ue.startingMap,ropes:Ue.startingRope,packs:Ue.startingPack,injectors:Ue.startingInjector,seenEvents:[],activeEvent:null,eventFight:null,materialBag:null,materials:tf(),pending:null,fork:{revealed:[],mapUsed:!1,replacements:0},offers:[],purchased:[],activeMs:0,encounters:0,log:[{type:"start",depth:0}]})}function sn(n,e,t){return{...n,...t,revision:n.revision+1,log:[...n.log,{...e,depth:t.depth??n.depth,atRevision:n.revision}]}}function mf(n){return n.phase!=="route"||n.pending?[]:n.route[n.depth].map(({id:e,kind:t})=>{const i=t==="boss"||n.fork.mapUsed||n.fork.revealed.includes(e);return{id:e,known:i,kind:i?t:void 0,name:i?dl[t]:"미확인 경로"}})}function gf(n,e=n.revision){return e!==n.revision||!n.mapCharges||!mf(n).some(t=>!t.known)?n:sn(n,{type:"map"},{mapCharges:n.mapCharges-1,fork:{...n.fork,mapUsed:!0}})}function vf(n,e,t=n.revision){if(t!==n.revision||!n.ropes||n.phase!=="route"||n.pending)return n;const i=n.route[n.depth],s=i.findIndex(c=>c.id===e);if(s<0||i.length<=1)return n;const r=n.fork.replacements+1,a=n.depth+1+"-"+(s+1)+"-r"+r,o=pf(n,s,a,Ft(n.seed+":rope:"+a+":"+e));return o?sn(n,{type:"rope",nodeId:e},{route:o,ropes:n.ropes-1,fork:{...n.fork,replacements:r,revealed:n.fork.revealed.filter(c=>c!==e)}}):n}const nb={normal:"combat",danger:"combat",boss:"combat",shop:"shop",supply:"supply",medical:"medical",workshop:"workshop",lockedCache:"lockedCache",event:"event"};function vl(n){if(n.phase==="workshop"||n.phase==="event"&&n.activeEvent==="tuner")return"attachment";if(n.phase==="event"&&(n.activeEvent==="survivor"||n.activeEvent==="merchant"))return"rounds"}function _l(n,e){const t=n.materialBag??n;if(n.activeEvent)return CM(n.activeEvent,e.offerSeed,t,n.materials,n.version);const i=sf(e,n,n.version);return e.kind==="workshop"&&i.push(rf(t,n.materials,e.offerSeed)),i}function _f(n,e,t=n.revision){if(n.revision!==t||n.phase!=="route"||n.pending)return n;const i=n.route[n.depth]?.find(a=>a.id===e);if(!i)return n;let s=null;if(i.kind==="event"){const a=hl(n),o=Qn(a,Ft(i.offerSeed+":event"))[0];if(!o)return n;s=o}const r=sn(n,{type:"route",nodeId:e,stageId:i.stage?.id},{phase:nb[i.kind],depth:n.depth+1,currentId:e,purchased:[],activeEvent:s,seenEvents:s?[...n.seenEvents,s]:n.seenEvents});return vl(r)&&(r.materialBag={ownedAmmo:n.ownedAmmo,attachments:n.attachments,ownedAttachments:n.ownedAttachments}),r.offers=r.phase==="combat"?[]:_l(r,i),r}const yr=n=>ml({...n,phase:"route",currentId:null,activeEvent:null,eventFight:null,offers:[],purchased:[],materials:tf(),materialBag:null,pending:null});function Fc(n,e){const t=Ye[e].slot;return{ownedAttachments:[...n.ownedAttachments,e],attachments:n.attachments[t]?n.attachments:{...n.attachments,[t]:e}}}function xf(n,e,t,i=n.revision){const s=_i(n);if(i!==n.revision||!s||s.id!==e||n.phase!=="combat"||t.hp>n.hp||t.deathCause!==void 0&&(t.hp!==0||!["contact","artillery","shockwave"].includes(t.deathCause))||![t.hp,t.turns,t.shots,t.hits].every(d=>Number.isSafeInteger(d)&&d>=0))return n;const r=t.hp===0?"death":s.kind==="boss"?"victory":"reward",a=r==="reward",o=n.eventFight,c=n.version!==4&&!n.supportOffered&&a&&!o&&s.kind==="normal"&&n.depth>1,l=sn(n,{type:"fight",nodeId:e,stageId:ff(n)?.id,result:{...t},...a&&o&&{item:o.item}},{phase:r,...c&&{supportOffered:!0},hp:t.hp,encounters:n.encounters+ +(t.hp>0),credits:n.credits+(a?Nh(n.version,!!o||s.kind==="danger"):0),offers:a&&!o?sf(s,n,n.version,c):[],purchased:[]});return a&&o?yr({...l,...Fc(l,o.item)}):l}const xl=(n,e)=>n.currentId===e&&ka(n.phase)&&n.phase!=="route"&&!n.pending;function yf(n,e,t=n.revision){return t!==n.revision||!xl(n,e)?n:yr(sn(n,{type:"leave",nodeId:e},{}))}function pa(n,e,t,i=n.revision){if(i!==n.revision||!xl(n,e)||!n.materialBag)return n;const s=vl(n);if(s==="rounds"){if(t.item!==null||!Array.isArray(t.rounds)||t.rounds.length>Fh(n.version)||!wr(n.ownedAmmo,t.rounds))return n}else if(s==="attachment"){if(t.rounds.length||t.item!==null&&(!n.ownedAttachments.includes(t.item)||!rn(t.item,"p220")))return n}else return n;const r={rounds:[...t.rounds].sort(),item:t.item};if(JSON.stringify(r)===JSON.stringify(n.materials))return n;const a=sn(n,{type:"materials",nodeId:e,materials:r},{materials:r});return a.offers=_l(a,_i(a)),a}const Mf=n=>!n.pending&&(n.phase==="route"||n.phase==="shop"),bf=n=>ka(n.phase)&&!n.pending&&!n.materials.rounds.length&&!n.materials.item,Sf=n=>bf(n)&&n.injectors>0&&n.hp<n.maxHp,yl=n=>n.version===6&&bf(n)&&(n.mysteriousInjectors??0)>0;function wf(n,e=n.revision){return n.revision!==e||!Sf(n)?n:sn(n,{type:"injector"},{injectors:n.injectors-1,hp:Math.min(n.maxHp,n.hp+Ue.injectorHeal)})}function Ef(n,e=n.revision){if(e!==n.revision||!yl(n))return n;const t=n.log.filter(o=>o.type==="mysteriousInjector").length,{min:i,max:s}=Ue.mysteriousInjector,r=qh(Ft(n.seed+":mysterious-injector:"+t),i,s),a=Math.max(0,Math.min(n.maxHp,n.hp+r));return sn(n,{type:"mysteriousInjector",outcome:{kind:"injector",hpChange:a-n.hp}},{mysteriousInjectors:n.mysteriousInjectors-1,hp:a,...a===0&&{phase:"death",offers:[]}})}function Af(n,e=n.revision){if(n.revision!==e||!Mf(n)||!n.packs)return n;const i="pack-"+(n.log.filter(r=>r.type==="pack").length+1),s=ys(n.seed+":"+i,za(n.version),Ue.ammoReward,n.version).map(r=>({...r,id:i+"-"+r.id}));return sn(n,{type:"pack"},{packs:n.packs-1,pending:{kind:"pack",id:i,offers:s}})}function Tf(n,e,t=n.revision){if(n.revision!==t||n.pending?.id!==e)return n;const i=sn(n,{type:"decline",nodeId:e},{pending:null});return n.pending.kind==="pack"?i:yr(i)}function Rf(n,e,t,i,s=n.revision){if(n.revision!==s||(n.pending?n.pending.id!==e:!xl(n,e)))return n;const r=pl(n).find(u=>u.id===t);if(!r)return n;const a=ul(n,r),o=i===void 0?[]:Array.isArray(i)?i:[i];if(a.disabled||o.length!==a.overflow||o.some(u=>!a.discardOptions.includes(u)))return n;const c=wr(a.remaining,o);if(!c)return n;const l=r.effect;if(l.kind==="search"){const{item:u,injury:f}=RM(l.target,_i(n).offerSeed,n),p=Math.max(0,n.hp-r.hpCost-f),g={kind:"search",site:l.target==="vehicle"?"vehicle":"collapse",hpChange:p-n.hp,injury:f},_=sn(n,{type:"take",nodeId:e,offerId:t,...u&&{item:u},outcome:g},{hp:p,...u&&Fc(n,u)});return p>0?yr(_):{..._,phase:"death",offers:[]}}const d=sn(n,{type:"take",nodeId:e,offerId:t,...o.length&&{discarded:[...o]},...l.kind==="attachment"&&{item:l.item},...l.kind==="unlock"&&{unlock:l.unlock}},{ownedAmmo:c,hp:n.hp-r.hpCost,credits:n.credits-r.price+(r.extraCredits??0),ropes:n.ropes-(r.ropeCost??0),...r.healingCost?.item==="injector"&&{injectors:n.injectors-r.healingCost.amount},...r.healingCost?.item==="mysteriousInjector"&&{mysteriousInjectors:n.mysteriousInjectors-r.healingCost.amount},purchased:n.pending?n.purchased:[...n.purchased,t]});if(r.itemCost){d.ownedAttachments=d.ownedAttachments.filter(f=>f!==r.itemCost);const u=Ye[r.itemCost].slot;d.attachments[u]===r.itemCost&&(d.attachments={...d.attachments},delete d.attachments[u])}switch(l.kind){case"ammo":c[l.round]=(c[l.round]??0)+(l.amount??1);break;case"attachment":Object.assign(d,Fc(d,l.item));break;case"heal":d.hp=Math.min(d.maxHp,d.hp+l.amount);break;case"credits":d.credits+=l.amount;break;case"capacity":d.capacity+=l.amount;break;case"map":d.mapCharges+=l.amount;break;case"rope":d.ropes+=l.amount;break;case"pack":d.packs+=l.amount;break;case"injector":d.injectors+=l.amount;break;case"mysteriousInjector":d.mysteriousInjectors=(d.mysteriousInjectors??0)+l.amount;break;case"unlock":d.eventUnlocks=[...new Set([...d.eventUnlocks??[],l.unlock])];break;case"fight":{const u=Oa(n.seed,n.depth,e+"-nest","danger",n.route.slice(0,n.depth-1)).stage;return{...d,phase:"combat",offers:[],eventFight:{stage:u,item:l.item}}}case"gamble":return{...d,offers:[],pending:{kind:"gamble",id:e+"-seal",offers:PM(_i(n).offerSeed,n.version)}};case"unavailable":return n}return n.pending?.kind==="pack"?{...d,pending:null}:n.phase==="shop"?d:yr(d)}function Cf(n,e,t,i,s){if(n.revision!==e)return n;const r=xr(n,t,i,s);if(!r.valid)return n;const a={...n.ownedAmmo};r.remaining>0?a[i]=r.remaining:delete a[i];const o=sn(n,{type:t,nodeId:n.currentId??void 0,round:i,quantity:s},{ownedAmmo:a,credits:n.credits+r.creditsGain});return o.activeEvent==="recoveredSurvivor"&&(o.offers=_l(o,_i(o))),o}const Pa=ka;function Pf(n,e,t,i){if(n.revision!==e||!Pa(n.phase)||n.pending||!Bn.includes(t)||(n.attachments[t]??null)===i)return n;const s={...n.attachments};if(i===null)delete s[t];else{if(!n.ownedAttachments.includes(i)||!rn(i,"p220",t))return n;s[t]=i}return sn(n,{type:"equipment",slot:t,item:i},{attachments:s})}function ib(n,e){const t=document.createElement("dialog");t.className="ammo-transaction run-equipment",t.setAttribute("aria-labelledby","equipment-title"),n.append(t);let i="barrel";function s(r){if(!Pa(r.phase)||r.pending)return;const a=r.attachments[i],o=r.ownedAttachments.filter(d=>d!==a&&rn(d,"p220",i)),c=a?[a,...o]:o,l=d=>i==="magazine"?` · 탄창 ${xn(r.attachments)} → ${xn({...r.attachments,magazine:d})}칸`:"";t.innerHTML=`<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${Bn.map(d=>{const u=r.attachments[d];return`<button data-equipment-slot="${d}" aria-pressed="${i===d}"><small>${Ts[d]}</small>${u?Ye[u].name:"빈 슬롯"}</button>`}).join("")}</div>
      <h3>${Ts[i]}</h3><ul>${c.map(d=>`<li><strong>${Ye[d].name} · ${a===d?"장착 중":"보관"}</strong>
        <p>${Ye[d].summary}</p><button data-item="${d}">${a===d?"해제"+l():"장착"+l(d)}</button></li>`).join("")}</ul>
      ${c.length?"":"<p>보유 부착물 없음</p>"}`,t.querySelector("[data-close]").onclick=()=>t.close();for(const d of t.querySelectorAll("[data-equipment-slot]"))d.onclick=()=>{i=d.dataset.equipmentSlot,s(r)};for(const d of t.querySelectorAll("[data-item]"))d.onclick=()=>{const u=d.dataset.item;e(r.revision,i,a===u?null:u)};t.open||t.showModal(),t.querySelector("[aria-pressed=true]").focus({preventScroll:!0})}return{show:s,refresh(r){t.open&&(r&&!r.pending&&Pa(r.phase)?s(r):t.close())}}}function sb(n){const e=ff(n);if(!e)throw new Error("조우 배치를 찾을 수 없습니다.");return{version:1,stage:e,build:{version:1,weapon:"p220",id:"run",name:"탈출 장비",purpose:"",ownedAmmo:n.ownedAmmo,magazine:[],attachments:n.attachments}}}function rb(n,e,t,i,s,r){const a=sb(i);n.innerHTML=`<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${mt(a.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    ${bh}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`,n.querySelector(".run-scene-dock").append(e);let o=!0;const c=new Th(a,d,i.hp),l=Lh(n.querySelector(".lab-planner"),c,()=>o,"extraction");function d(f){if(!o)return;const p=c.state;if(f==="reset"&&(t.resetLabScene(),l.reset()),n.dataset.phase=p.phase,Sh(n,t,c,f),s(p.playerHp??i.hp),p.phase==="defeat"||p.phase==="victory"){r({hp:p.playerHp??0,turns:p.turns,shots:p.stats.cartridges,hits:p.stats.hits,...p.deathCause?{deathCause:p.deathCause}:{}});return}l.render()}function u(f){const p=f.target.closest("button[data-target]");p&&!p.disabled&&c.selectTarget(p.dataset.target)}return n.addEventListener("click",u),t.onSelectTarget=f=>{o&&c.selectTarget(f)},d("reset"),()=>{o=!1,c.cancel(),l.destroy(),t.onSelectTarget=void 0,n.removeEventListener("click",u)}}function ab(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction",i.setAttribute("aria-labelledby","ammo-transaction-title"),i.innerHTML=`<form data-ammo-info><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2><div data-transaction-stats></div>
    <p data-terms hidden></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`,n.append(i);const s=p=>i.querySelector(p),r=s("input"),a=s("[data-confirm-ammo]"),o=s("[data-less]"),c=s("[data-more]");let l;const d=(p,g)=>`<div><dt>${p}</dt><dd>${g}</dd></div>`;function u(){if(!l)return;const{run:p,mode:g,round:_}=l,m=r.valueAsNumber,h=xr(p,g,_,m);o.disabled=!Number.isInteger(m)||m<=1,c.disabled=!Number.isInteger(m)||m>=h.owned,a.disabled=!h.valid,s("dl").innerHTML=h.valid?d("거래 후 남는 탄약",`${Kt("stock")}${h.remaining}발`)+(g==="sell"?d("받을 보급권",`+${h.creditsGain}장`):""):d("선택 가능 수량",`1~${h.owned}발`),a.textContent=(h.valid?m+"발 ":"")+(g==="sell"?"판매 확정":"영구 폐기")}function f(){l=void 0,i.open&&i.close()}return o.onclick=()=>{r.stepDown(),u()},c.onclick=()=>{r.stepUp(),u()},r.oninput=u,s("[data-cancel]").onclick=f,i.addEventListener("cancel",f),s("form").onsubmit=p=>{if(p.preventDefault(),!l||!i.open||a.disabled)return;const{run:g,mode:_,round:m}=l,h=r.valueAsNumber;f(),t(g.revision,_,m,h)},{open(p,g){const _=e();if(!_||i.open)return;const m=xr(_,p,g,1);if(!m.valid)return;l={run:_,mode:p,round:g},s("[data-operation]").textContent=p==="sell"?"상점 판매":"휴대 탄약 폐기",s("h2").textContent=we[g].name,s("[data-transaction-stats]").innerHTML=ni(g,!1,new zn(_.attachments));const h=s("[data-terms]");h.hidden=p!=="sell",h.textContent=`1발당 보급권 ${m.unitPrice}장`,r.max=String(m.owned),r.value="1",u(),i.showModal(),s("[data-cancel]").focus({preventScroll:!0})},close:f,destroy(){f(),i.remove()}}}const ob=n=>`${Math.floor(n/6e4)}분 ${Math.floor(n/1e3)%60}초`;function cb(n){return`<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">단일 무기 작전 · P220</span>
      <h1>격리구역<br><em>탈출</em></h1>
      <p>탄창을 편성하고 갈림길을 골라 마지막 검문선을 돌파하세요.</p>
      <div class="cover-actions">${n?`<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${n.depth} / ${n.route.length} 지점 · 체력 ${n.hp}${n.phase==="combat"?" · 조우 진입부터 재개":""}</small>`:""}
        <button class="${n?"":"primary"}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`}function lb(n){return`<div class="operation-status"><span>체력 <b><strong data-hp>${n.hp}</strong> / ${n.maxHp}</b></span>
    <span>보급권 <b data-credits>${n.credits}장</b></span><span>진행 <b>${n.depth} / ${n.route.length}</b></span></div>`}const Ml=n=>Object.keys(n.ownedAmmo).filter(xt).filter(e=>e!=="standard"&&(n.ownedAmmo[e]??0)>0);function db(n,e=!1){const t=new zn(n.attachments),i=Ml(n),s=Sr(n.ownedAmmo);return`<details class="run-kit" data-inventory-revision="${n.revision}"><summary>휴대 장비 <span>P220 · ${xn(n.attachments)}칸</span><span>탄약 ${s}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${we.standard.name}${ni("standard",!1,t)}</span>${Ps(1/0)}</li>
    ${i.map(r=>`<li data-ammo-info><span class="kit-ammo">${we[r].name}${ni(r,!1,t)}</span><span class="kit-quantity">${Ps(n.ownedAmmo[r]??0,{unit:"발"})}
      ${xr(n,"discard",r,1).valid?`<button data-open-discard="${r}" aria-label="${we[r].name} 폐기">폐기</button>`:""}</span></li>`).join("")}</ul></section>
    <section><h3>부착물</h3><ul>${Bn.map(r=>{const a=n.attachments[r];return`<li>${Ts[r]}<b title="${a?mt(Ye[a].summary):""}">${a?Ye[a].name:"빈 슬롯"}</b></li>`}).join("")}</ul></section><section class="kit-items"><h3>탐색 물품</h3><ul>
    ${Object.keys(Pn).filter(r=>r!=="mysteriousInjector"||n.version===6).map(r=>{const a=Jh(n,r);return`<li><span>${ar(r)} ${Pn[r].name} ×${a}</span>${r==="pack"?e?"<span><button data-open-pack>1개 개봉</button> <button data-cancel-pack>취소</button></span>":`<button data-prepare-pack ${a&&Mf(n)?"":"disabled"}>열기</button>`:r==="injector"?`<button data-inject ${Sf(n)?"":"disabled"}>체력 +${Ue.injectorHeal}</button>`:r==="mysteriousInjector"?`<button data-inject-mysterious title="${mt(Pn[r].detail)}" ${yl(n)?"":"disabled"}>사용</button>`:""}</li>`}).join("")}</ul></section></div></details>
    <button data-manage ${Pa(n.phase)&&!n.pending?"":"disabled"}>부착물 관리</button>`}const ub={normal:"M3 12h5m8 0h5M12 3v5m0 8v5M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z",danger:"m12 3 10 17H2Zm0 5v6m0 2v1",boss:"M4 9a8 8 0 0 1 16 0v6l-4 2v4H8v-4l-4-2Zm3 2 3 1m4 0 3-1",shop:"m3 9 2-5h14l2 5v3H3Zm2 3v8h14v-8m-10 8v-6h5v6",supply:"m3 7 9-4 9 4-9 4Zm0 0v10l9 4 9-4V7m-9 4v10",medical:"M8 3h8v5h5v8h-5v5H8v-5H3V8h5Z",workshop:"M15 3a6 6 0 0 0-7 8L3 17a2.5 2.5 0 0 0 4 4l6-7a6 6 0 0 0 8-7l-4 4-4-4Z",lockedCache:"M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3m-4 5v2",event:"M5 21V3m0 1q4-3 8 0t7 0v9q-4 3-8 0t-7 0",unknown:"M8 8a4 4 0 1 1 7 3c-2 1-3 2-3 5m0 3v1",map:"m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3Zm7-3v15m6-12v15",rope:"M8 15c-7-1-5-11 2-12 7-2 12 3 11 9s-8 8-12 4C5 12 7 6 12 6s7 6 4 9c-3 2-6 0-6-3s3-4 4-2M8 15l-3 6",pack:"M3 7h18v13H3Zm2-3h14v3M8 11v5m4-5v5m4-5v5",injector:"m4 20 4-4m-2-3 7-7 5 5-7 7Zm6-9 8 8m-5-5 3-3m-2-2 5 5"};function ar(n){return`<svg class="route-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ub[n==="mysteriousInjector"?"injector":n]}"/></svg>`}function hb(n,e=!1){const t=mf(n),i=t.length>1;return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div><span class="sector-label">이동 · ${n.depth+1}번째 지점</span>
    <h1>${i?"갈래길":"마지막 검문선"}</h1></div></div>
    ${i?`<div class="route-tools"><button data-map title="${Pn.map.detail}" ${!e&&n.mapCharges&&t.some(s=>!s.known)?"":"disabled"}>
      ${ar("map")} 지도 ×${n.mapCharges}<small>${n.fork.mapUsed?"확인 완료":"모든 장소 확인"}</small></button>
      <button data-target-rope title="${Pn.rope.detail}" aria-pressed="${e}" ${n.ropes?"":"disabled"}>
      ${ar("rope")} 로프 ×${n.ropes}<small>${e?"선택 취소":"우회로 확보"}</small></button></div>`:""}
    <div class="fork-grid">${t.map((s,r)=>`<article class="fork-card" data-kind="${s.kind??"unknown"}">
      <div class="fork-glyph">${ar(s.kind??"unknown")}</div><div class="fork-title"><span class="sector-label">${i?"경로 "+(r+1):"탈출로"}</span><h2>${mt(s.name)}</h2></div>
      <div class="fork-actions">${e?`<button data-rope="${mt(s.id)}">이 경로 우회</button>`:`<button class="primary" data-enter="${mt(s.id)}">진입 <span>→</span></button>`}</div></article>`).join("")}</div></section>`}function fb(n){const e=new zn(n.attachments),t=Ml(n);return t.length?`<ul class="sale-list">${t.map(i=>{const s=xr(n,"sell",i,1);return`<li data-ammo-info><div><strong>${we[i].name}</strong>${ni(i,!1,e)}<span class="sale-terms">${Ps(s.owned,{unit:"발"})} · 보급권 ${s.unitPrice}장/발</span></div>
      <button data-open-sell="${i}" aria-label="${we[i].name} 판매">판매</button></li>`}).join("")}</ul>`:'<p class="sale-empty">판매할 특수탄이 없습니다.</p>'}function pb(n){const e=vl(n);if(!e)return"";if(e==="attachment")return`<label class="material-picker">반납할 부착물<select data-material-item ${n.ownedAttachments.length?"":"disabled"}><option value="">부착물 선택</option>
    ${n.ownedAttachments.map(r=>`<option value="${r}" ${r===n.materials.item?"selected":""}>${Ye[r].name}${Object.values(n.attachments).includes(r)?" · 장착 중":""}</option>`).join("")}</select></label>`;const t=n.materials.rounds,i=Fh(n.version);return`<div class="material-picker"><b>${n.version===6?"기부할":"반납할"} 보유 특수탄 · ${t.length} / ${i}발</b>
    <div>${Ml(n).map(r=>{const a=n.ownedAmmo[r]-t.filter(o=>o===r).length;return`<button data-material-round="${r}" ${a&&t.length<i?"":"disabled"}>${we[r].name} ×${a}</button>`}).join(" ")||"보유 특수탄 없음"}</div>${t.length?`<span>${t.map(r=>we[r].name).join(" + ")} <button data-clear-material>선택 초기화</button></span>`:""}</div>`}function mb(n,e,t){const i=new zn(n.attachments),s=ul(n,e),r=e.effect.kind;if(r==="unavailable")return`<article class="offer-card" data-offer-kind="unavailable"><h2>${mt(e.name)}</h2>
    <div class="offer-control"><button disabled data-offer="${mt(e.id)}">${mt(s.reason)}</button></div></article>`;const a=e.effect.kind==="ammo"?e.effect.round:void 0,o=e.effect.kind==="attachment"?Ye[e.effect.item]:void 0,l=o?Ts[o.slot]+" · "+qx[o.rarity]:{ammo:"탄약",attachment:"부착물",heal:"치료",credits:"보급권",capacity:"휴대 용량",map:"지도",rope:"로프",pack:"탄약팩",injector:"주사기",mysteriousInjector:"주사기",unlock:"기부",search:"수색",gamble:"도박",fight:"위험 교전",unavailable:"이용 불가"}[r],d=r in Pn?ar(r):"",u=r==="unlock"?"기부하기":r==="search"?"수색하기":e.roundCost||e.itemCost?"교환 확정":n.phase==="shop"&&!n.pending?"구매":n.phase==="medical"&&n.version===6?"치료받기":"선택",f=e.effect.kind==="ammo"?e.effect.amount??1:0,p=a&&n.activeEvent==="lab"?{SUPPORT:"지원",HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"}[we[a].family]+" 계열 · ":"";return`<article class="offer-card" data-offer-kind="${r}"${a?` data-ammo-info data-reward-round="${a}"`:""}>
    ${a?`<div class="ammo-offer-head"><h2>${mt(e.name)}</h2>${Ps(n.ownedAmmo[a]??0)}</div>${ni(a,!1,i)}<small>${p}획득 +${f}발</small>`:`<span class="sector-label">${d}${l}</span><h2>${mt(e.name)}</h2><p>${mt(s.detail)}</p>`}
    <div class="offer-control">${s.overflow&&s.discardOptions.length?Array.from({length:s.overflow},(g,_)=>`<label>교환할 보유 탄약 1발${s.overflow>1?" ("+(_+1)+"/"+s.overflow+")":""}<select data-discard="${t}">
      <option value="">탄종 선택</option>${s.discardOptions.map(m=>`<option value="${m}">${we[m].name} −1발</option>`).join("")}</select></label>`).join(""):""}
    <small>${mt(s.cost)}</small><button class="primary" data-offer="${mt(e.id)}" data-index="${t}" ${s.disabled||s.overflow?"disabled":""}>
    ${mt(s.reason||u)}</button></div></article>`}function du(n,e="buy"){const t=n.pending,i=!t&&n.phase==="shop",s=_i(n),r=n.version===6&&!t&&n.activeEvent&&AM[n.activeEvent],a=t?t.kind==="pack"?"개봉한 비상 탄약팩":"군용 상자 개봉 결과":n.phase==="reward"?"전투 보급":n.activeEvent?xM[n.activeEvent]:s.name;return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div><span class="sector-label">
    ${t?.kind==="pack"?"휴대 장비":dl[s.kind]+" · "+n.depth+"번째 지점"}</span><h1>${mt(a)}</h1></div></div>
    ${r?`<p class="event-brief">${mt(r)}</p>`:""}
    ${t?"":pb(n)}
    ${i?`<div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      <button data-shop-tab="buy" aria-pressed="${e==="buy"}">구매</button><button data-shop-tab="sell" aria-pressed="${e==="sell"}">판매</button></div>
      <span>휴대 탄약 <b>${Sr(n.ownedAmmo)}발</b></span></div>`:""}
    ${i&&e==="sell"?fb(n):`<div class="offer-grid${i&&n.version===6?" shop-offers":""}">${pl(n).map((o,c)=>mb(n,o,c)).join("")}</div>`}
    ${t&&!t.offers.length?"<p>빈 상자입니다.</p>":""}
    <button class="leave-node" ${t?"data-decline":"data-leave"}>${t?t.offers.length?"보상 포기":"떠나기":i?"상점 떠나기":n.phase==="medical"&&n.version===6?"치료 없이 떠나기":"건너뛰기"} →</button></section>`}function Lf(n){if(n?.unlock==="helpedSurvivor")return"생존자에게 물품을 건넸습니다.";const e=n?.outcome;if(!e)return"";const t=e.hpChange,i=t===0?"체력 변화 없음":t>0?`체력 ${t} 회복`:`체력 ${-t} 감소`;return e.kind==="injector"?"의문의 주사기 사용 · "+i:[n.item?Ye[n.item].name+" 발견":"부착물을 찾지 못했습니다.",e.injury?"추가 부상":"",t?i:""].filter(Boolean).join(" · ")}function gb(n){const e=n.phase==="victory",t=n.log.find(c=>c.type==="fight"&&c.result?.hp===0)?.result?.deathCause,i=n.log.at(-1),s=i?.outcome,r=s?s.kind==="injector"?"의문의 주사기 · 체력 소진":"건물 수색 중 부상 · 체력 소진":t&&{contact:"근접 접촉 · 즉사",artillery:"포격체의 포격 · 체력 소진",shockwave:"성채수의 충격파 · 체력 소진"}[t],a=Object.values(n.attachments).map(c=>Ye[c].name),o=Object.keys(n.ownedAmmo).filter(xt).sort((c,l)=>(n.ownedAmmo[l]??0)-(n.ownedAmmo[c]??0)).slice(0,3);return`<section class="run-panel outcome ${e?"extracted":"fallen"}"><span class="sector-label">작전 종료</span>
    <h1>${e?"탈출 성공":"작전 중 사망"}</h1>
    ${!e&&r?`<p class="death-cause">${r}</p>`:""}
    ${!e&&s?`<p>${mt(Lf(i))}</p>`:""}
    <div class="summary-stats"><div>활동 시간<b>${ob(n.activeMs)}</b></div>
      <div>조우 승리<b>${n.encounters}회</b></div><div>도달 지점<b>${n.depth} / ${n.route.length}</b></div></div>
    <p>P220 · ${o.map(c=>we[c].name+" "+n.ownedAmmo[c]+"발").join(" · ")||"표준탄"}</p>
    ${a.length?`<p>${a.join(" · ")}</p>`:""}<button class="primary" data-new>새 작전 →</button></section>`}const Pi=n=>!!n&&n.phase!=="death"&&n.phase!=="victory";function vb(n){n.innerHTML=`<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${mt(Lo)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div>
    <dialog class="ammo-transaction" aria-labelledby="injector-title" data-injector-dialog>
      <h2 id="injector-title">${Pn.mysteriousInjector.name}</h2>
      <p>${mt(Pn.mysteriousInjector.detail)} 체력이 다하면 사망합니다.</p>
      <div class="trade-actions"><button data-cancel-injector autofocus>취소</button><button class="primary" data-confirm-injector>1개 사용</button></div>
    </dialog></main>`;const e=fu(n),t=K=>n.querySelector(K),i=t("main"),s=t(".run-content"),r=t(".save-alert"),a=t("[data-injector-dialog]");let o=-1;t("[data-cancel-injector]").onclick=()=>a.close(),t("[data-confirm-injector]").onclick=()=>{a.open&&(a.close(),!p&&u&&N(Ef(u,o)))};const c=document.createElement("div");c.className="lab-scene";let l;const d=()=>l??=new uh(c);let u=null,f=!0,p=!0,g=null,_,m=!1,h=!1,x=!1,y="buy";const v=ab(i,()=>p?null:u,(K,H,pe,Ae)=>{u&&!p&&N(Cf(u,K,H,pe,Ae))}),S=ib(i,(K,H,pe)=>{u&&!p&&N(Pf(u,K,H,pe))});let E;function C(){f=!1,r.textContent="이 브라우저에 작전을 저장할 수 없습니다. 창을 닫으면 진행 상황이 사라집니다."}try{u=er(localStorage,!0),u?.phase==="death"&&u.log.at(-1)?.outcome&&(p=!1);const K=localStorage.getItem(Vi);if(!u&&K){let H=!1;try{H=["death","victory"].includes(JSON.parse(K)?.phase)}catch{}H||(r.textContent="저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.")}}catch{C()}function A(){if(u&&f)try{cu(u,localStorage)||C()}catch{C()}}function M(K){f&&navigator.locks?navigator.locks.request(Vi,K):K()}function b(){if(!f||!Pi(u))return;const K=u;M(()=>{try{const H=er(localStorage);if(H?.seed!==K.seed||H.revision!==K.revision||H.activeMs>=K.activeMs)return;cu({...H,activeMs:K.activeMs},localStorage)||C()}catch{C()}})}function R(){const K=performance.now();u&&g!==null&&(u={...u,activeMs:u.activeMs+Math.max(0,Math.round(K-g))}),g=!p&&Pi(u)&&!document.hidden?K:null}function D(K=!1){const H=K?i.scrollTop:0;v.close(),a.open&&a.close(),_?.(),_=void 0,m=t(".run-kit")?.open??m;const pe=p||!u;pe&&(h=!1,x=!1),S.refresh(pe?null:u);const Ae=pe?"title":u.pending?.kind??u.phase;i.dataset.runPhase=Ae,Ae!=="shop"&&(y="buy"),i.scrollTop=0,t(".run-hud").innerHTML=pe?"":lb(u);const F=t("[data-home]");F.hidden=pe||!Pi(u),F.disabled=!1,F.textContent=Ae==="combat"?"중단 · 조우 입구 저장":"작전 중단",t(".kit-dock").innerHTML=pe?"":db(u,x);const ne=t(".run-kit");if(ne&&(ne.open=m),delete s.dataset.phase,pe){s.innerHTML=cb(Pi(u)?u:null),t(".cover-art").append(c);const Te=d();Te.resetLabScene(),Te.setAttachments({}),Te.setLabEnemies([{id:"sentry",archetype:"rambeast",x:1.2,z:6.7,hp:1,maxHp:1},{id:"guard",archetype:"remnant",x:-2,z:8,hp:1,maxHp:1}],null);return}const Q=u;if(Q.pending)s.innerHTML=du(Q);else switch(Q.phase){case"route":s.innerHTML=hb(Q,h);break;case"combat":{const I=_i(Q).id;_=rb(s,c,d(),Q,te=>{t("[data-hp]").textContent=String(te),F.disabled=s.dataset.phase!=="planning"},te=>{!p&&u&&N(xf(u,I,te,Q.revision))});break}case"supply":case"medical":case"workshop":case"lockedCache":case"reward":case"shop":case"event":s.innerHTML=du(Q,y);break;default:s.innerHTML=gb(Q)}const ye=Q.log.at(-1),_e=ye?.item,Re=(ye?.type==="take"||ye?.type==="fight")&&_e&&rn(_e,"p220")?Ye[_e]:null,Ke=Lf(ye);if(Pi(Q)&&(Re||Ke)){const Te=document.createElement("div");if(Te.className="gear-receipt",Te.setAttribute("role","status"),Te.textContent=Ke||Re&&Re.name+(Q.attachments[Re.slot]===_e?" 장착":" 보관")||"",Re){const I=document.createElement("button");I.dataset.manage="",I.textContent="부착물 관리",Te.append(I)}s.querySelector(".panel-heading")?.after(Te)}i.scrollTop=H}function N(K){if(K===u||!u)return;const H=u;M(()=>{if(p||u?.seed!==H.seed||u.revision!==H.revision)return;let pe=u.activeMs;if(f)try{const F=er(localStorage);if(!F||F.seed!==u.seed||F.revision!==u.revision){u=F,p=!0,g=null,D();return}pe=F.activeMs}catch{C()}const Ae=!K.log.at(-1)?.outcome&&H.phase===K.phase&&H.depth===K.depth&&H.pending?.id===K.pending?.id;h=!1,x=!1,R(),u={...K,activeMs:Math.max(pe,u?.activeMs??H.activeMs)},R(),A(),D(Ae)})}function z(){const K=u,H=p;M(()=>{u!==K||p!==H||V()})}function V(){const K=new URLSearchParams(location.search).get("seed")?.slice(0,96)||crypto.getRandomValues(new Uint32Array(2)).join("-");u=gl(K,pu),p=!1,m=!1,h=!1,x=!1,g=null,r.textContent=f?"":r.textContent,R(),A(),D()}function B(K){const H=K.target.closest("button");if(!H||H.disabled||H.closest("dialog"))return;const pe=p?"title":u?.phase+"/"+u?.depth+"/"+u?.revision+"/"+h+"/"+x;if(!H.matches("[data-prepare-pack],[data-cancel-pack],[data-target-rope]")&&K.detail>1&&E&&pe!==E.screen&&Math.hypot(K.clientX-E.x,K.clientY-E.y)<10){K.stopPropagation();return}E={screen:pe,x:K.clientX,y:K.clientY};const F=H.dataset;if("new"in F)!p||!Pi(u)?z():(t(".replace-save").hidden=!1,t(".cover-actions").hidden=!0,t("[data-cancel-new]").focus());else if("confirmNew"in F&&p)z();else if("cancelNew"in F)t(".replace-save").hidden=!0,t(".cover-actions").hidden=!1,t("[data-new]").focus();else if("continue"in F&&p&&Pi(u))p=!1,R(),D();else if("home"in F&&!p)R(),p=!0,g=null,b(),D();else if(u&&!p){const ne=H.closest("[data-inventory-revision]")?.dataset.inventoryRevision;if(ne!==void 0&&Number(ne)!==u.revision)return;if(F.shopTab==="buy"||F.shopTab==="sell")u.phase==="shop"&&y!==F.shopTab&&(y=F.shopTab,D(!0),t(`[data-shop-tab="${y}"]`).focus({preventScroll:!0}));else if(xt(F.openDiscard))v.open("discard",F.openDiscard);else if(xt(F.openSell))v.open("sell",F.openSell);else if("manage"in F)S.show(u);else if("targetRope"in F)h=!h,D(!0);else if(F.rope&&h)N(vf(u,F.rope,Number(ne)));else if(F.enter&&!h)N(_f(u,F.enter,Number(ne)));else if("map"in F)N(gf(u,Number(ne)));else if("preparePack"in F||"cancelPack"in F)x="preparePack"in F,D(!0);else if("openPack"in F&&x)N(Af(u,Number(ne)));else if("inject"in F)N(wf(u,Number(ne)));else if("injectMysterious"in F&&yl(u))o=u.revision,a.showModal();else if(xt(F.materialRound)&&u.currentId)N(pa(u,u.currentId,{rounds:[...u.materials.rounds,F.materialRound],item:null},Number(ne)));else if("clearMaterial"in F&&u.currentId)N(pa(u,u.currentId,{rounds:[],item:null},Number(ne)));else if("decline"in F&&u.pending)N(Tf(u,u.pending.id,Number(ne)));else if(F.offer&&lu(u)){const Q=Array.from(s.querySelectorAll(`[data-discard="${Number(F.index)}"]`),ye=>ye.value).filter(xt);N(Rf(u,lu(u),F.offer,Q,Number(ne)))}else"leave"in F&&u.currentId&&N(yf(u,u.currentId,Number(ne)))}}function j(K){const H=K.target;if(!(H instanceof HTMLSelectElement)||!u)return;const pe=Number(H.closest("[data-inventory-revision]")?.dataset.inventoryRevision);if("materialItem"in H.dataset&&u.currentId){const ye=u.ownedAttachments.find(_e=>_e===H.value)??null;N(pa(u,u.currentId,{rounds:[],item:ye},pe))}if(!("discard"in H.dataset)||pe!==u.revision)return;const Ae=Number(H.dataset.discard),F=pl(u)[Ae];if(!F)return;const ne=ul(u,F),Q=Array.from(s.querySelectorAll(`[data-discard="${Ae}"]`),ye=>ye.value);t(`[data-index="${Ae}"]`).disabled=ne.disabled||Q.some(ye=>!xt(ye)||!ne.discardOptions.includes(ye)||Q.filter(_e=>_e===ye).length>(ne.remaining[ye]??0))}function W(){R(),document.hidden&&!p&&b()}function re(){R(),p||b(),g=null}function ce(K){if(!f||K.storageArea!==localStorage||K.key!==null&&K.key!==Vi)return;const H=er(localStorage);H?.seed===u?.seed&&H?.revision===u?.revision||(u=H,p=!0,g=null,D())}return n.addEventListener("click",B,!0),n.addEventListener("change",j),document.addEventListener("visibilitychange",W),window.addEventListener("pagehide",re),window.addEventListener("pageshow",W),window.addEventListener("storage",ce),D(),()=>{re(),v.destroy(),_?.(),l?.destroy(),n.removeEventListener("click",B,!0),n.removeEventListener("change",j),document.removeEventListener("visibilitychange",W),window.removeEventListener("pagehide",re),window.removeEventListener("pageshow",W),window.removeEventListener("storage",ce),e(),n.replaceChildren()}}const Oc=document.querySelector("#app");if(!Oc)throw new Error("게임 루트 요소를 찾을 수 없습니다.");const _b=new URLSearchParams(location.search).get("lab")==="1";_b?_M(Oc):vb(Oc);
//# sourceMappingURL=index-CZ8WQ22p.js.map
