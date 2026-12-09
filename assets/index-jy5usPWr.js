(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ea="m13 2-2 6-6-2 3 6-6 3 7 1 2 6 3-6 7-2-6-3 2-6-4 3Z",Ah="m12 2 2.2 6.1L20 5.4l-2.7 5.4 4.7 1.3-5.2 2.2 2 5.7-5.1-3.2L12 22l-1.8-5.2L5.1 20l2-5.7L2 12.1l4.7-1.3L4 5.4l5.8 2.7L12 2Z",Rh='<path d="M3 20V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Z"/>',Ta="explosion",wu={support:["지원",'<path d="M3 12h14m-5-5 5 5-5 5M20 4v16"/>'],damage:["기본 피해",'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'],heat:["발열",'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8m6-11h2m-2 4h2"/><circle cx="12" cy="18" r="1.1"/>',"heat"],wound:["상처",'<path d="M5 4l14 16M19 4L5 20"/>',"wound"],explosive:["표적 폭발치",`<path d="${Ea}"/>`,Ta],spread:["주변 폭발치",`<path d="${Ea}" transform="translate(0 3.6) scale(.66)"/><path d="M15 12h2l4-6m-4 0h4v4m-4 2 4 6m-4 0h4v-4"/>`,Ta],consumption:["기폭 소모율",`<path d="${Ea}" transform="translate(4 0) scale(.68)"/><path d="M12 16v6m-4-4 4 4 4-4"/>`,Ta],transfer:["충격 전이율",`<path d="${Ah}" transform="translate(0 5.1) scale(.56)"/><path d="M14 12h8m-4-4 4 4-4 4"/>`,"impact"],vulnerability:["취약",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/><path d="m12 2-2 7 5 2-5 4 2 7"/>',"vulnerability"],turns:["지속 시간",'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],copy:["복제",'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'],echo:["반향 타격",'<path d="M20 8a9 9 0 1 0 .5 7M20 3v5h-5M12 8v4l3 2"/>'],stock:["현재 탄약",'<path d="m4 8 3-4 3 4v12H4Zm10 0 3-4 3 4v12h-6ZM4 16h6m4 0h6"/>',"stock"],followUp:["직전 직접 피해 계승",'<circle cx="6" cy="12" r="3"/><path d="M3 5h5M2 19h6m4-7h10m-5-5 5 5-5 5"/>'],finisher:["마지막 탄 피해 배율",'<path d="M2 9h4v7H2zm7 0h4v7H9z"/><path d="M17 7h5v11h-5z" fill="currentColor"/>'],execution:["처형 피해 배율",'<path d="M6 16a9 9 0 1 1 12 0v3h-3v2H9v-2H6Z"/><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>'],resonance:["최다 탄종당 추가 피해",Rh],mixed:["서로 다른 탄종당 추가 피해",'<path d="M2 20v-7q2-4 4 0v7Zm8 0v-9l2-5 2 5v9Zm8 0V5h4v15Zm0-4h4"/>'],convergence:["이전 타격당 추가 피해",'<circle cx="15" cy="12" r="6"/><path d="M2 5l5 2m-6 5h8m-7 7 5-2m6-5h4m-2-2v4"/>'],pursuit:["계열 전환 추가 타격",'<path d="M2 19V9l2.5-4L7 9v10Zm16 0V8h4v11Zm-8-7h6m-3-3 3 3-3 3"/>']};function Eu(n){return wu[n][0]}function Yt(n){const[,e,t]=wu[n];return`<svg class="combat-icon" data-combat-icon="${n}"${t?` data-icon-color="${t}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const vr="[data-ammo-stat]",_r="[data-ammo-info]",Ch=520,Ph=8;function Tu(n){const e=document.createElement("div");e.id="ammo-stat-tooltip",e.className="ammo-stat-tooltip",e.setAttribute("role","tooltip"),e.hidden=!0;let t,i=null,s,r,a=-1/0,o,l=-1/0;const c=new AbortController;function u(){window.clearTimeout(r),r=void 0}function d(){u(),t&&(i===null?t.removeAttribute("aria-describedby"):t.setAttribute("aria-describedby",i)),t=void 0,s=void 0,e.hidden=!0,m.disconnect()}function f(){if(!t?.isConnected||!t.getClientRects().length){d();return}const v=t.getBoundingClientRect(),M=t.closest(".lab-choices")?.getBoundingClientRect();if(v.bottom<=Math.max(M?.top??0,0)||v.top>=Math.min(M?.bottom??1/0,window.innerHeight)){d();return}const{offsetWidth:T,offsetHeight:C}=e,E=8,b=v.bottom+E,S=v.top-C-E,R=b+C<=window.innerHeight||S<E?b:S;e.style.top=`${Math.max(E,Math.min(R,window.innerHeight-C-E))}px`,e.style.left=`${Math.max(E,Math.min(v.left,window.innerWidth-T-E))}px`}const m=new MutationObserver(v=>{t&&v.some(M=>M.target===t&&Array.from(M.removedNodes).some(T=>T instanceof Element&&T.matches(".ammo-stats-row")))?d():f()});function g(v,M){if(v===t&&M===s)return;d();const T=v.querySelector("[data-ammo-details]")?.content??v,E=(v.matches(vr)?[v]:Array.from(T.querySelectorAll(vr))).map(b=>{const S=document.createElement("span");S.innerHTML=Yt(b.dataset.ammoStat);const R=b.dataset.ammoDescription??b.textContent??"";return S.append(R.trim()),S});E.length&&((v.closest("dialog[open]")??n).append(e),e.replaceChildren(...E),e.hidden=!1,t=v,s=M,i=t.getAttribute("aria-describedby"),M==="keyboard"&&t.setAttribute("aria-describedby",[i,e.id].filter(Boolean).join(" ")),f(),t&&m.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","open"]}))}function _(v,M=!1){if(!(v instanceof Element)||e.contains(v)||v.closest("input, textarea, select"))return null;const T=v.closest(_r);return T?.querySelector("[data-ammo-details]")?T:v.closest(M?`${vr}, ${_r}`:_r)??v.closest(vr)}function p(){o&&window.clearTimeout(o.timer)}const{signal:h}=c;function x(v){return v.pointerType==="mouse"&&performance.now()-a>700&&s!=="touch"}e.addEventListener("click",d,{signal:h}),n.addEventListener("pointerover",v=>{if(!x(v))return;if(e.contains(v.target)){u();return}const M=_(v.target,!0);M&&_(v.relatedTarget,!0)!==M&&(u(),r=window.setTimeout(()=>g(M,"mouse"),180))},{signal:h}),n.addEventListener("pointerout",v=>{!x(v)||e.contains(v.relatedTarget)||_(v.target,!0)===_(v.relatedTarget,!0)&&!e.contains(v.target)||(u(),s==="mouse"&&(r=window.setTimeout(d,180)))},{signal:h}),n.addEventListener("focusin",v=>{const M=v.target;M instanceof HTMLElement&&M.matches(`${_r}:focus-visible`)&&g(M,"keyboard")},{signal:h}),n.addEventListener("focusout",v=>{s==="keyboard"&&v.target===t&&d()},{signal:h}),document.addEventListener("pointerdown",v=>{if(!v.isPrimary||v.button!==0||(v.pointerType!=="mouse"&&(a=performance.now()),e.contains(v.target)))return;l=-1/0,p(),o=void 0,d();const M=n.contains(v.target)?_(v.target):null;v.pointerType==="mouse"||!M||(o={pointer:v.pointerId,x:v.clientX,y:v.clientY,fired:!1,timer:window.setTimeout(()=>{o&&(o.fired=!0,g(M,"touch"))},Ch)})},{signal:h,capture:!0}),document.addEventListener("pointermove",v=>{o?.pointer!==v.pointerId||Math.hypot(v.clientX-o.x,v.clientY-o.y)<Ph||(p(),o.fired&&d())},{signal:h,capture:!0});function y(v){v.pointerType!=="mouse"&&(a=performance.now()),o?.pointer===v.pointerId&&(p(),o.fired&&(l=performance.now()),o=void 0,v.type==="pointercancel"&&d())}return document.addEventListener("pointerup",y,{signal:h,capture:!0}),document.addEventListener("pointercancel",y,{signal:h,capture:!0}),document.addEventListener("click",v=>{v.detail===0||performance.now()-l>750||(l=-1/0,v.preventDefault(),v.stopImmediatePropagation())},{signal:h,capture:!0}),n.addEventListener("contextmenu",v=>{o&&v.preventDefault()},{signal:h}),document.addEventListener("scroll",v=>{e.contains(v.target)||(p(),s==="keyboard"?f():d())},{signal:h,capture:!0}),window.addEventListener("resize",d,{signal:h}),document.addEventListener("visibilitychange",()=>{document.hidden&&(p(),d())},{signal:h}),document.addEventListener("keydown",v=>{v.key!=="Escape"||!t&&!o||(v.preventDefault(),p(),d())},{signal:h,capture:!0}),()=>{c.abort(),p(),d(),e.remove()}}const qc="a2b6366884b6e847868f411c32a64fb80cf77c72".trim(),Au=qc?qc.slice(0,7):"LOCAL",fo=`BUILD ${Au}`;const mc="179",Lh=0,Yc=1,Ih=2,Ru=1,Cu=2,kn=3,oi=0,Jt=1,fn=2,si=0,ls=1,jc=2,Zc=3,Jc=4,Dh=5,Ti=100,Uh=101,Nh=102,Fh=103,Oh=104,zh=200,Bh=201,kh=202,Hh=203,po=204,mo=205,Vh=206,Gh=207,Wh=208,$h=209,Xh=210,qh=211,Yh=212,jh=213,Zh=214,go=0,vo=1,_o=2,ps=3,xo=4,yo=5,Mo=6,bo=7,Pu=0,Jh=1,Kh=2,ri=0,Qh=1,ef=2,tf=3,nf=4,sf=5,rf=6,af=7,Lu=300,ms=301,gs=302,So=303,wo=304,ga=306,Eo=1e3,Ri=1001,To=1002,yn=1003,of=1004,xr=1005,An=1006,Aa=1007,Ci=1008,Cn=1009,Iu=1010,Du=1011,js=1012,gc=1013,Ni=1014,Gn=1015,ur=1016,vc=1017,_c=1018,Zs=1020,Uu=35902,Nu=1021,Fu=1022,xn=1023,Js=1026,Ks=1027,Ou=1028,xc=1029,zu=1030,yc=1031,Mc=1033,Xr=33776,qr=33777,Yr=33778,jr=33779,Ao=35840,Ro=35841,Co=35842,Po=35843,Lo=36196,Io=37492,Do=37496,Uo=37808,No=37809,Fo=37810,Oo=37811,zo=37812,Bo=37813,ko=37814,Ho=37815,Vo=37816,Go=37817,Wo=37818,$o=37819,Xo=37820,qo=37821,Zr=36492,Yo=36494,jo=36495,Bu=36283,Zo=36284,Jo=36285,Ko=36286,cf=3200,lf=3201,ku=0,uf=1,ii="",sn="srgb",vs="srgb-linear",na="linear",ht="srgb",Hi=7680,Kc=519,df=512,hf=513,ff=514,Hu=515,pf=516,mf=517,gf=518,vf=519,Qc=35044,el="300 es",Rn=2e3,ia=2001;class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const Gs=Math.PI/180,Qs=180/Math.PI;function Bi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function bc(n,e){return(n%e+e)%e}function _f(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ws(n,e,t){return(1-t)*n+t*e}function yf(n,e,t,i){return Ws(n,e,1-Math.exp(-t*i))}function Mf(n,e=1){return e-Math.abs(bc(n,e*2)-e)}function bf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ef(n,e){return n+Math.random()*(e-n)}function Tf(n){return n*(.5-Math.random())}function Af(n){n!==void 0&&(tl=n);let e=tl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rf(n){return n*Gs}function Cf(n){return n*Qs}function Pf(n){return(n&n-1)===0&&n!==0}function Lf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function If(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Df(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const st={DEG2RAD:Gs,RAD2DEG:Qs,generateUUID:Bi,clamp:je,euclideanModulo:bc,mapLinear:_f,inverseLerp:xf,lerp:Ws,damp:yf,pingpong:Mf,smoothstep:bf,smootherstep:Sf,randInt:wf,randFloat:Ef,randFloatSpread:Tf,seededRandom:Af,degToRad:Rf,radToDeg:Cf,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:If,setQuaternionFromProperEuler:Df,normalize:Xt,denormalize:rs};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3];const f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==m||u!==g){let p=1-o;const h=l*f+c*m+u*g+d*_,x=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const M=Math.sqrt(y),T=Math.atan2(M,h*x);p=Math.sin(p*T)/M,o=Math.sin(o*T)/M}const v=o*x;if(l=l*p+f*v,c=c*p+m*v,u=u*p+g*v,d=d*p+_*v,p===1-o){const M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*m-c*f,e[t+1]=l*g+u*f+c*d-o*m,e[t+2]=c*g+u*m+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"YZX":this._x=f*u*d+c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d-f*m*g;break;case"XZY":this._x=f*u*d-c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new P,nl=new nt;class qe{constructor(e,t,i,s,r,a,o,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],g=i[8],_=s[0],p=s[3],h=s[6],x=s[1],y=s[4],v=s[7],M=s[2],T=s[5],C=s[8];return r[0]=a*_+o*x+l*M,r[3]=a*p+o*y+l*T,r[6]=a*h+o*v+l*C,r[1]=c*_+u*x+d*M,r[4]=c*p+u*y+d*T,r[7]=c*h+u*v+d*C,r[2]=f*_+m*x+g*M,r[5]=f*p+m*y+g*T,r[8]=f*h+m*v+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,m=c*r-a*l,g=t*d+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new qe;function Vu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uf(){const n=sa("canvas");return n.style.display="block",n}const il={};function us(n){n in il||(il[n]=!0,console.warn(n))}function Nf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const sl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){const n={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vs]:{primaries:e,whitePoint:i,transfer:na,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}const ot=Ff();function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vi;class Of{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vi===void 0&&(Vi=sa("canvas")),Vi.width=e.width,Vi.height=e.height;const s=Vi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wn(t[i]/255)*255):t[i]=Wn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zf=0;class Sc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Of.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bf=0;const La=new P;class Kt extends Es{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,i=Ri,s=Ri,r=An,a=Ci,o=xn,l=Cn,c=Kt.DEFAULT_ANISOTROPY,u=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Bi(),this.name="",this.source=new Sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eo:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Eo:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Lu;Kt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(m+1)/2,M=(h+1)/2,T=(u+f)/4,C=(d+_)/4,E=(g+p)/4;return y>v&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=C/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=C/r,s=E/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kf extends Es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Kt(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends kf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gu extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hf extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yr.copy(i.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Mr.subVectors(this.max,Ps),Gi.subVectors(e.a,Ps),Wi.subVectors(e.b,Ps),$i.subVectors(e.c,Ps),Zn.subVectors(Wi,Gi),Jn.subVectors($i,Wi),gi.subVectors(Gi,$i);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-gi.z,gi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,gi.z,0,-gi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-gi.y,gi.x,0];return!Ia(t,Gi,Wi,$i,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Ia(t,Gi,Wi,$i,Mr))?!1:(br.crossVectors(Zn,Jn),t=[br.x,br.y,br.z],Ia(t,Gi,Wi,$i,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Dn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,yr=new vn,Gi=new P,Wi=new P,$i=new P,Zn=new P,Jn=new P,gi=new P,Ps=new P,Mr=new P,br=new P,vi=new P;function Ia(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vi.fromArray(n,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),u=i.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Vf=new vn,Ls=new P,Da=new P;class va{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Vf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);const t=Ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ls,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(Da)),this.expandByPoint(Ls.copy(e.center).sub(Da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Un=new P,Ua=new P,Sr=new P,Kn=new P,Na=new P,wr=new P,Fa=new P;class wc{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ua.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Ua);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=Kn.dot(this.direction),l=-Kn.dot(Sr),c=Kn.lengthSq(),u=Math.abs(1-a*a);let d,f,m,g;if(u>0)if(d=a*l-o,f=a*o-l,g=r*u,d>=0)if(f>=-g)if(f<=g){const _=1/u;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ua).addScaledVector(Sr,f),m}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,i,s,r){Na.subVectors(t,e),wr.subVectors(i,e),Fa.crossVectors(Na,wr);let a=this.direction.dot(Fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);const l=o*this.direction.dot(wr.crossVectors(Kn,wr));if(l<0)return null;const c=o*this.direction.dot(Na.cross(Kn));if(c<0||l+c>a)return null;const u=-o*Kn.dot(Fa);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,s,r,a,o,l,c,u,d,f,m,g,_,p){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,f,m,g,_,p)}set(e,t,i,s,r,a,o,l,c,u,d,f,m,g,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,g=c*u,_=c*d;t[0]=f+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,g=c*u,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,m=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gf,e,Wf)}lookAt(e,t,i){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Qn.crossVectors(i,tn),Qn.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Qn.crossVectors(i,tn)),Qn.normalize(),Er.crossVectors(tn,Qn),s[0]=Qn.x,s[4]=Er.x,s[8]=tn.x,s[1]=Qn.y,s[5]=Er.y,s[9]=tn.y,s[2]=Qn.z,s[6]=Er.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],g=i[2],_=i[6],p=i[10],h=i[14],x=i[3],y=i[7],v=i[11],M=i[15],T=s[0],C=s[4],E=s[8],b=s[12],S=s[1],R=s[5],D=s[9],O=s[13],z=s[2],H=s[6],G=s[10],N=s[14],F=s[3],ee=s[7],Y=s[11],de=s[15];return r[0]=a*T+o*S+l*z+c*F,r[4]=a*C+o*R+l*H+c*ee,r[8]=a*E+o*D+l*G+c*Y,r[12]=a*b+o*O+l*N+c*de,r[1]=u*T+d*S+f*z+m*F,r[5]=u*C+d*R+f*H+m*ee,r[9]=u*E+d*D+f*G+m*Y,r[13]=u*b+d*O+f*N+m*de,r[2]=g*T+_*S+p*z+h*F,r[6]=g*C+_*R+p*H+h*ee,r[10]=g*E+_*D+p*G+h*Y,r[14]=g*b+_*O+p*N+h*de,r[3]=x*T+y*S+v*z+M*F,r[7]=x*C+y*R+v*H+M*ee,r[11]=x*E+y*D+v*G+M*Y,r[15]=x*b+y*O+v*N+M*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],h=e[15];return g*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*m-i*l*m)+_*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*u-r*l*u)+p*(+t*c*d-t*o*m-r*a*d+i*a*m+r*o*u-i*c*u)+h*(-s*o*u-t*l*d+t*o*f+s*a*d-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],h=e[15],x=d*p*c-_*f*c+_*l*m-o*p*m-d*l*h+o*f*h,y=g*f*c-u*p*c-g*l*m+a*p*m+u*l*h-a*f*h,v=u*_*c-g*d*c+g*o*m-a*_*m-u*o*h+a*d*h,M=g*d*l-u*_*l-g*o*f+a*_*f+u*o*p-a*d*p,T=t*x+i*y+s*v+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=x*C,e[1]=(_*f*r-d*p*r-_*s*m+i*p*m+d*s*h-i*f*h)*C,e[2]=(o*p*r-_*l*r+_*s*c-i*p*c-o*s*h+i*l*h)*C,e[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*m-i*l*m)*C,e[4]=y*C,e[5]=(u*p*r-g*f*r+g*s*m-t*p*m-u*s*h+t*f*h)*C,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*h-t*l*h)*C,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*m+t*l*m)*C,e[8]=v*C,e[9]=(g*d*r-u*_*r-g*i*m+t*_*m+u*i*h-t*d*h)*C,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*h+t*o*h)*C,e[11]=(u*o*r-a*d*r-u*i*c+t*d*c+a*i*m-t*o*m)*C,e[12]=M*C,e[13]=(u*_*s-g*d*s+g*i*f-t*_*f-u*i*p+t*d*p)*C,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*p-t*o*p)*C,e[15]=(a*d*s-u*o*s+u*i*l-t*d*l-a*i*f+t*o*f)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,m=r*u,g=r*d,_=a*u,p=a*d,h=o*d,x=l*c,y=l*u,v=l*d,M=i.x,T=i.y,C=i.z;return s[0]=(1-(_+h))*M,s[1]=(m+v)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(m-v)*T,s[5]=(1-(f+h))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+y)*C,s[9]=(p-x)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Xi.set(s[0],s[1],s[2]).length();const a=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);const c=1/r,u=1/a,d=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,t.setFromRotationMatrix(mn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Rn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ia)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Rn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ia)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Xi=new P,mn=new pt,Gf=new P(0,0,0),Wf=new P(1,1,1),Qn=new P,Er=new P,tn=new P,al=new pt,ol=new nt;class wt{constructor(e=0,t=0,i=0,s=wt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(al,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ol.setFromEuler(this),this.setFromQuaternion(ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wt.DEFAULT_ORDER="XYZ";class Ec{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $f=0;const cl=new P,qi=new nt,Nn=new pt,Tr=new P,Is=new P,Xf=new P,qf=new nt,ll=new P(1,0,0),ul=new P(0,1,0),dl=new P(0,0,1),hl={type:"added"},Yf={type:"removed"},Yi={type:"childadded",child:null},Oa={type:"childremoved",child:null};class yt extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new P,t=new wt,i=new nt,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(ll,e)}rotateY(e){return this.rotateOnAxis(ul,e)}rotateZ(e){return this.rotateOnAxis(dl,e)}translateOnAxis(e,t){return cl.copy(e).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ll,e)}translateY(e){return this.translateOnAxis(ul,e)}translateZ(e){return this.translateOnAxis(dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Tr.copy(e):Tr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Is,Tr,this.up):Nn.lookAt(Tr,Is,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Nn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hl),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yf),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hl),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}yt.DEFAULT_UP=new P(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new P,Fn=new P,za=new P,On=new P,ji=new P,Zi=new P,fl=new P,Ba=new P,ka=new P,Ha=new P,Va=new ft,Ga=new ft,Wa=new ft;class _n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Fn.subVectors(i,t),za.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Fn),l=gn.dot(za),c=Fn.dot(Fn),u=Fn.dot(za),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Va.setScalar(0),Ga.setScalar(0),Wa.setScalar(0),Va.fromBufferAttribute(e,t),Ga.fromBufferAttribute(e,i),Wa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Ga,r.y),a.addScaledVector(Wa,r.z),a}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Fn.subVectors(e,t),gn.cross(Fn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),gn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ji.subVectors(s,i),Zi.subVectors(r,i),Ba.subVectors(e,i);const l=ji.dot(Ba),c=Zi.dot(Ba);if(l<=0&&c<=0)return t.copy(i);ka.subVectors(e,s);const u=ji.dot(ka),d=Zi.dot(ka);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(ji,a);Ha.subVectors(e,r);const m=ji.dot(Ha),g=Zi.dot(Ha);if(g>=0&&m<=g)return t.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Zi,o);const p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return fl.subVectors(r,s),o=(d-u)/(d-u+(m-g)),t.copy(s).addScaledVector(fl,o);const h=1/(p+_+f);return a=_*h,o=f*h,t.copy(i).addScaledVector(ji,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function $a(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=bc(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=$a(a,r,e+1/3),this.g=$a(a,r,e),this.b=$a(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){const i=Wu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return ot.workingToColorSpace(Wt.copy(this),e),Math.round(je(Wt.r*255,0,255))*65536+Math.round(je(Wt.g*255,0,255))*256+Math.round(je(Wt.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=sn){ot.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,s=Wt.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(Ar);const i=Ws(ei.h,Ar.h,t),s=Ws(ei.s,Ar.s,t),r=Ws(ei.l,Ar.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Ke;Ke.NAMES=Wu;let jf=0;class Ts extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=ls,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==po&&(i.blendSrc=this.blendSrc),this.blendDst!==mo&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xt extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new P,Rr=new ge;let Zf=0;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=rs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}}class $u extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xu extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class tt extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Jf=0;const ln=new pt,Xa=new yt,Ji=new P,nn=new vn,Ds=new vn,Ft=new P;class Vt extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Xu:$u)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(nn.min,Ds.min),nn.expandByPoint(Ft),Ft.addVectors(nn.max,Ds.max),nn.expandByPoint(Ft)):(nn.expandByPoint(Ds.min),nn.expandByPoint(Ds.max))}nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ft.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),Ft.add(Ji)),s=Math.max(s,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new P,l[E]=new P;const c=new P,u=new P,d=new P,f=new ge,m=new ge,g=new ge,_=new P,p=new P;function h(E,b,S){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(c),d.sub(c),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),o[E].add(_),o[b].add(_),o[S].add(_),l[E].add(p),l[b].add(p),l[S].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,b=x.length;E<b;++E){const S=x[E],R=S.start,D=S.count;for(let O=R,z=R+D;O<z;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new P,v=new P,M=new P,T=new P;function C(E){M.fromBufferAttribute(s,E),T.copy(M);const b=o[E];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(T,b);const R=v.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,b=x.length;E<b;++E){const S=x[E],R=S.start,D=S.count;for(let O=R,z=R+D;O<z;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let h=0;h<u;h++)f[g++]=c[m++]}return new Mn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pl=new pt,_i=new wc,Cr=new va,ml=new P,Pr=new P,Lr=new P,Ir=new P,qa=new P,Dr=new P,gl=new P,Ur=new P;class Ze extends yt{constructor(e=new Vt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(qa.fromBufferAttribute(d,e),a?Dr.addScaledVector(qa,u):Dr.addScaledVector(qa.sub(t),u))}t.add(Dr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(Cr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Cr,ml)===null||_i.origin.distanceToSquared(ml)>(e.far-e.near)**2))&&(pl.copy(r).invert(),_i.copy(e.ray).applyMatrix4(pl),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=a[p.materialIndex],x=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=x,M=y;v<M;v+=3){const T=o.getX(v),C=o.getX(v+1),E=o.getX(v+2);s=Nr(this,h,e,i,c,u,d,T,C,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const x=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);s=Nr(this,a,e,i,c,u,d,x,y,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=a[p.materialIndex],x=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=x,M=y;v<M;v+=3){const T=v,C=v+1,E=v+2;s=Nr(this,h,e,i,c,u,d,T,C,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const x=p,y=p+1,v=p+2;s=Nr(this,a,e,i,c,u,d,x,y,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Kf(n,e,t,i,s,r,a,o){let l;if(e.side===Jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===oi,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:n}}function Nr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Pr),n.getVertexPosition(l,Lr),n.getVertexPosition(c,Ir);const u=Kf(n,e,t,i,Pr,Lr,Ir,gl);if(u){const d=new P;_n.getBarycoord(gl,Pr,Lr,Ir,d),s&&(u.uv=_n.getInterpolatedAttribute(s,o,l,c,d,new ge)),r&&(u.uv1=_n.getInterpolatedAttribute(r,o,l,c,d,new ge)),a&&(u.normal=_n.getInterpolatedAttribute(a,o,l,c,d,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};_n.getNormal(Pr,Lr,Ir,f.normal),u.face=f,u.barycoord=d}return u}class Je extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function g(_,p,h,x,y,v,M,T,C,E,b){const S=v/C,R=M/E,D=v/2,O=M/2,z=T/2,H=C+1,G=E+1;let N=0,F=0;const ee=new P;for(let Y=0;Y<G;Y++){const de=Y*R-O;for(let X=0;X<H;X++){const ye=X*S-D;ee[_]=ye*x,ee[p]=de*y,ee[h]=z,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[p]=0,ee[h]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(X/C),d.push(1-Y/E),N+=1}}for(let Y=0;Y<E;Y++)for(let de=0;de<C;de++){const X=f+de+H*Y,ye=f+de+H*(Y+1),Ne=f+(de+1)+H*(Y+1),q=f+(de+1)+H*Y;l.push(X,ye,q),l.push(ye,Ne,q),F+=6}o.addGroup(m,F,b),m+=F,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _s(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=_s(n[t]);for(const s in i)e[s]=i[s]}return e}function Qf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const ep={clone:_s,merge:qt};var tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Yu extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new P,vl=new ge,_l=new ge;class rn extends Yu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,vl,_l),t.subVectors(_l,vl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ki=-90,Qi=1;class ip extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Ki,Qi,e,t);s.layers=this.layers,this.add(s);const r=new rn(Ki,Qi,e,t);r.layers=this.layers,this.add(r);const a=new rn(Ki,Qi,e,t);a.layers=this.layers,this.add(a);const o=new rn(Ki,Qi,e,t);o.layers=this.layers,this.add(o);const l=new rn(Ki,Qi,e,t);l.layers=this.layers,this.add(l);const c=new rn(Ki,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ju extends Kt{constructor(e=[],t=ms,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sp extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ju(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:si});r.uniforms.tEquirect.value=t;const a=new Ze(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=An),new ip(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class it extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rp={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ra{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new ra(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ap extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ja=new P,op=new P,cp=new qe;class wi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ja.subVectors(i,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ja),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cp.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new va,lp=new ge(.5,.5),Fr=new P;class Tc{constructor(e=new wi,t=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],m=r[7],g=r[8],_=r[9],p=r[10],h=r[11],x=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-a,m-u,h-g,M-x).normalize(),s[1].setComponents(c+a,m+u,h+g,M+x).normalize(),s[2].setComponents(c+o,m+d,h+_,M+y).normalize(),s[3].setComponents(c-o,m-d,h-_,M-y).normalize(),i)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,m-f,h-p,M-v).normalize();else if(s[4].setComponents(c-l,m-f,h-p,M-v).normalize(),t===Rn)s[5].setComponents(c+l,m+f,h+p,M+v).normalize();else if(t===ia)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);const t=lp.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Fr.x=s.normal.x>0?e.max.x:e.min.x,Fr.y=s.normal.y>0?e.max.y:e.min.y,Fr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ac extends Ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const aa=new P,oa=new P,xl=new pt,Us=new wc,Or=new va,Za=new P,yl=new P;class up extends yt{constructor(e=new Vt,t=new Ac){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)aa.fromBufferAttribute(t,s-1),oa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=aa.distanceTo(oa);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,e.ray.intersectsSphere(Or)===!1)return;xl.copy(s).invert(),Us.copy(e.ray).applyMatrix4(xl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const h=u.getX(_),x=u.getX(_+1),y=zr(this,e,Us,l,h,x,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(m),h=zr(this,e,Us,l,_,p,g-1);h&&t.push(h)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const h=zr(this,e,Us,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=zr(this,e,Us,l,g-1,m,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function zr(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),oa.fromBufferAttribute(o,r),t.distanceSqToSegment(aa,oa,Za,yl)>i)return;Za.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Za);if(!(c<e.near||c>e.far))return{distance:c,point:yl.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Ml=new P,bl=new P;class Zu extends up{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ml.fromBufferAttribute(t,s),bl.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ml.distanceTo(bl);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ju extends Kt{constructor(e,t,i=Ni,s,r,a,o=yn,l=yn,c,u=Js,d=1){if(u!==Js&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ai extends Vt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,f=t,m=2*d+f,g=i*2+r,_=s+1,p=new P,h=new P;for(let x=0;x<=g;x++){let y=0,v=0,M=0,T=0;if(x<=i){const b=x/i,S=b*Math.PI/2;v=-u-e*Math.cos(S),M=e*Math.sin(S),T=-e*Math.cos(S),y=b*d}else if(x<=i+r){const b=(x-i)/r;v=-u+b*t,M=e,T=0,y=d+b*f}else{const b=(x-i-r)/i,S=b*Math.PI/2;v=u+e*Math.sin(S),M=e*Math.cos(S),T=e*Math.sin(S),y=d+f+b*d}const C=Math.max(0,Math.min(1,y/m));let E=0;x===0?E=.5/s:x===g&&(E=-.5/s);for(let b=0;b<=s;b++){const S=b/s,R=S*Math.PI*2,D=Math.sin(R),O=Math.cos(R);h.x=-M*O,h.y=v,h.z=M*D,o.push(h.x,h.y,h.z),p.set(-M*O,T,M*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+E,C)}if(x>0){const b=(x-1)*_;for(let S=0;S<s;S++){const R=b+S,D=b+S+1,O=x*_+S,z=x*_+S+1;a.push(R,D,O),a.push(D,z,O)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class $s extends Vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new P,u=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const m=i+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ht extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],m=[];let g=0;const _=[],p=i/2;let h=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(m,2));function x(){const v=new P,M=new P;let T=0;const C=(t-e)/i;for(let E=0;E<=r;E++){const b=[],S=E/r,R=S*(t-e)+e;for(let D=0;D<=s;D++){const O=D/s,z=O*l+o,H=Math.sin(z),G=Math.cos(z);M.x=R*H,M.y=-S*i+p,M.z=R*G,d.push(M.x,M.y,M.z),v.set(H,C,G).normalize(),f.push(v.x,v.y,v.z),m.push(O,1-S),b.push(g++)}_.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){const S=_[b][E],R=_[b+1][E],D=_[b+1][E+1],O=_[b][E+1];(e>0||b!==0)&&(u.push(S,R,O),T+=3),(t>0||b!==r-1)&&(u.push(R,D,O),T+=3)}c.addGroup(h,T,0),h+=T}function y(v){const M=g,T=new ge,C=new P;let E=0;const b=v===!0?e:t,S=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*S,0),f.push(0,S,0),m.push(.5,.5),g++;const R=g;for(let D=0;D<=s;D++){const z=D/s*l+o,H=Math.cos(z),G=Math.sin(z);C.x=b*G,C.y=p*S,C.z=b*H,d.push(C.x,C.y,C.z),f.push(0,S,0),T.x=H*.5+.5,T.y=G*.5*S+.5,m.push(T.x,T.y),g++}for(let D=0;D<s;D++){const O=M+D,z=R+D;v===!0?u.push(z,z+1,O):u.push(z+1,z,O),E+=3}c.addGroup(h,E,v===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rc extends Ht{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Rc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dr extends Vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new P,v=new P,M=new P;for(let T=0;T<t.length;T+=3)m(t[T+0],y),m(t[T+1],v),m(t[T+2],M),l(y,v,M,x)}function l(x,y,v,M){const T=M+1,C=[];for(let E=0;E<=T;E++){C[E]=[];const b=x.clone().lerp(v,E/T),S=y.clone().lerp(v,E/T),R=T-E;for(let D=0;D<=R;D++)D===0&&E===T?C[E][D]=b:C[E][D]=b.clone().lerp(S,D/R)}for(let E=0;E<T;E++)for(let b=0;b<2*(T-E)-1;b++){const S=Math.floor(b/2);b%2===0?(f(C[E][S+1]),f(C[E+1][S]),f(C[E][S])):(f(C[E][S+1]),f(C[E+1][S+1]),f(C[E+1][S]))}}function c(x){const y=new P;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){const x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=p(x)/2/Math.PI+.5,M=h(x)/Math.PI+.5;a.push(v,1-M)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){const y=a[x+0],v=a[x+2],M=a[x+4],T=Math.max(y,v,M),C=Math.min(y,v,M);T>.9&&C<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),M<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function m(x,y){const v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){const x=new P,y=new P,v=new P,M=new P,T=new ge,C=new ge,E=new ge;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),E.set(a[S+4],a[S+5]),M.copy(x).add(y).add(v).divideScalar(3);const R=p(M);_(T,S+0,x,R),_(C,S+2,y,R),_(E,S+4,v,R)}}function _(x,y,v,M){M<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=M/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.vertices,e.indices,e.radius,e.details)}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],f=i[s+1]-u,m=(a-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],r=[],a=[],o=new P,l=new pt;for(let m=0;m<=e;m++){const g=m/e;s[m]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(je(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(je(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cc extends Ln{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dp extends Cc{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,m*=u,s(a,o,f,m)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Br=new P,Ja=new Pc,Ka=new Pc,Qa=new Pc;class hp extends Ln{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Br.subVectors(s[0],s[1]).add(s[0]),c=Br);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Br.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ja.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,_,p),Ka.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,_,p),Qa.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Ka.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Qa.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Ja.calc(l),Ka.calc(l),Qa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sl(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function fp(n,e){const t=1-n;return t*t*e}function pp(n,e){return 2*(1-n)*n*e}function mp(n,e){return n*n*e}function Xs(n,e,t,i){return fp(n,e)+pp(n,t)+mp(n,i)}function gp(n,e){const t=1-n;return t*t*t*e}function vp(n,e){const t=1-n;return 3*t*t*n*e}function _p(n,e){return 3*(1-n)*n*n*e}function xp(n,e){return n*n*n*e}function qs(n,e,t,i,s){return gp(n,e)+vp(n,t)+_p(n,i)+xp(n,s)}class Ku extends Ln{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yp extends Ln{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y),qs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qu extends Ln{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends Ln{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends Ln{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bp extends Ln{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y),Xs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Sl(o,l.x,c.x,u.x,d.x),Sl(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var Qo=Object.freeze({__proto__:null,ArcCurve:dp,CatmullRomCurve3:hp,CubicBezierCurve:Ku,CubicBezierCurve3:yp,EllipseCurve:Cc,LineCurve:Qu,LineCurve3:Mp,QuadraticBezierCurve:ed,QuadraticBezierCurve3:bp,SplineCurve:td});class Sp extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Qo[s.type]().fromJSON(s))}return this}}class wl extends Sp{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qu(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new ed(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Ku(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new td(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new Cc(e,t,i,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nd extends wl{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new wl().fromJSON(s))}return this}}function wp(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=id(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Cp(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let u=-1/0,d=-1/0;for(let f=t;f<s;f+=t){const m=n[f],g=n[f+1];m<o&&(o=m),g<l&&(l=g),m>u&&(u=m),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return er(r,a,t,o,l,c,0),a}function id(n,e,t,i,s){let r;if(s===kp(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=El(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=El(a/i|0,n[a],n[a+1],r);return r&&xs(r,r.next)&&(nr(r),r=r.next),r}function Oi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(xs(t,t.next)||At(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function er(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Up(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Tp(n,i,s,r):Ep(n)){e.push(l.i,n.i,c.i),nr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ap(Oi(n),e),er(n,e,t,i,s,r,2)):a===2&&Rp(n,e,t,i,s,r):er(Oi(n),e,t,i,s,r,1);break}}}function Ep(n){const e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),m=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=m&&Bs(s,o,r,l,a,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tp(n,e,t,i){const s=n.prev,r=n,a=n.next;if(At(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,f=a.y,m=Math.min(o,l,c),g=Math.min(u,d,f),_=Math.max(o,l,c),p=Math.max(u,d,f),h=ec(m,g,e,t,i),x=ec(_,p,e,t,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=h&&v&&v.z<=x;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Bs(o,u,l,d,c,f,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Bs(o,u,l,d,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=h;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Bs(o,u,l,d,c,f,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Bs(o,u,l,d,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ap(n,e){let t=n;do{const i=t.prev,s=t.next.next;!xs(i,s)&&rd(i,t,t.next,s)&&tr(i,s)&&tr(s,i)&&(e.push(i.i,t.i,s.i),nr(t),nr(t.next),t=n=s),t=t.next}while(t!==n);return Oi(t)}function Rp(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Op(a,o)){let l=ad(a,o);a=Oi(a,a.next),l=Oi(l,l.next),er(a,e,t,i,s,r,0),er(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Cp(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=id(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Fp(c))}s.sort(Pp);for(let r=0;r<s.length;r++)t=Lp(s[r],t);return t}function Pp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Lp(n,e){const t=Ip(n,e);if(!t)return e;const i=ad(t,n);return Oi(i,i.next),Oi(t,t.next)}function Ip(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(xs(n,t))return t;do{if(xs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&sd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);tr(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Dp(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Dp(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function Up(n,e,t,i){let s=n;do s.z===0&&(s.z=ec(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ec(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function sd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bs(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&sd(n,e,t,i,s,r,a,o)}function Op(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zp(n,e)&&(tr(n,e)&&tr(e,n)&&Bp(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||xs(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xs(n,e){return n.x===e.x&&n.y===e.y}function rd(n,e,t,i){const s=Hr(At(n,e,t)),r=Hr(At(n,e,i)),a=Hr(At(t,i,n)),o=Hr(At(t,i,e));return!!(s!==r&&a!==o||s===0&&kr(n,t,e)||r===0&&kr(n,i,e)||a===0&&kr(t,n,i)||o===0&&kr(t,e,i))}function kr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Hr(n){return n>0?1:n<0?-1:0}function zp(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function tr(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function Bp(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ad(n,e){const t=tc(n.i,n.x,n.y),i=tc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function El(n,e,t,i){const s=tc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kp(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Hp{static triangulate(e,t,i=2){return wp(e,t,i)}}class os{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return os.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Tl(e),Al(i,e);let a=e.length;t.forEach(Tl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Al(i,t[l]);const o=Hp.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Tl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Al(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Lc extends Vt{constructor(e=new nd([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Vp;let y,v=!1,M,T,C,E;h&&(y=h.getSpacedPoints(u),v=!0,f=!1,M=h.computeFrenetFrames(u,!1),T=new P,C=new P,E=new P),f||(p=0,m=0,g=0,_=0);const b=o.extractPoints(c);let S=b.shape;const R=b.holes;if(!os.isClockWise(S)){S=S.reverse();for(let te=0,K=R.length;te<K;te++){const ae=R[te];os.isClockWise(ae)&&(R[te]=ae.reverse())}}function O(te){const ae=10000000000000001e-36;let J=te[0];for(let ce=1;ce<=te.length;ce++){const oe=ce%te.length,me=te[oe],Ve=me.x-J.x,ke=me.y-J.y,L=Ve*Ve+ke*ke,w=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(J.x),Math.abs(J.y)),V=ae*w*w;if(L<=V){te.splice(oe,1),ce--;continue}J=me}}O(S),R.forEach(O);const z=R.length,H=S;for(let te=0;te<z;te++){const K=R[te];S=S.concat(K)}function G(te,K,ae){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(K,ae)}const N=S.length;function F(te,K,ae){let J,ce,oe;const me=te.x-K.x,Ve=te.y-K.y,ke=ae.x-te.x,L=ae.y-te.y,w=me*me+Ve*Ve,V=me*L-Ve*ke;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(w),re=Math.sqrt(ke*ke+L*L),Z=K.x-Ve/j,Pe=K.y+me/j,pe=ae.x-L/re,Re=ae.y+ke/re,le=((pe-Z)*L-(Re-Pe)*ke)/(me*L-Ve*ke);J=Z+me*le-te.x,ce=Pe+Ve*le-te.y;const Q=J*J+ce*ce;if(Q<=2)return new ge(J,ce);oe=Math.sqrt(Q/2)}else{let j=!1;me>Number.EPSILON?ke>Number.EPSILON&&(j=!0):me<-Number.EPSILON?ke<-Number.EPSILON&&(j=!0):Math.sign(Ve)===Math.sign(L)&&(j=!0),j?(J=-Ve,ce=me,oe=Math.sqrt(w)):(J=me,ce=Ve,oe=Math.sqrt(w/2))}return new ge(J/oe,ce/oe)}const ee=[];for(let te=0,K=H.length,ae=K-1,J=te+1;te<K;te++,ae++,J++)ae===K&&(ae=0),J===K&&(J=0),ee[te]=F(H[te],H[ae],H[J]);const Y=[];let de,X=ee.concat();for(let te=0,K=z;te<K;te++){const ae=R[te];de=[];for(let J=0,ce=ae.length,oe=ce-1,me=J+1;J<ce;J++,oe++,me++)oe===ce&&(oe=0),me===ce&&(me=0),de[J]=F(ae[J],ae[oe],ae[me]);Y.push(de),X=X.concat(de)}let ye;if(p===0)ye=os.triangulateShape(H,R);else{const te=[],K=[];for(let ae=0;ae<p;ae++){const J=ae/p,ce=m*Math.cos(J*Math.PI/2),oe=g*Math.sin(J*Math.PI/2)+_;for(let me=0,Ve=H.length;me<Ve;me++){const ke=G(H[me],ee[me],oe);Se(ke.x,ke.y,-ce),J===0&&te.push(ke)}for(let me=0,Ve=z;me<Ve;me++){const ke=R[me];de=Y[me];const L=[];for(let w=0,V=ke.length;w<V;w++){const j=G(ke[w],de[w],oe);Se(j.x,j.y,-ce),J===0&&L.push(j)}J===0&&K.push(L)}}ye=os.triangulateShape(te,K)}const Ne=ye.length,q=g+_;for(let te=0;te<N;te++){const K=f?G(S[te],X[te],q):S[te];v?(C.copy(M.normals[0]).multiplyScalar(K.x),T.copy(M.binormals[0]).multiplyScalar(K.y),E.copy(y[0]).add(C).add(T),Se(E.x,E.y,E.z)):Se(K.x,K.y,0)}for(let te=1;te<=u;te++)for(let K=0;K<N;K++){const ae=f?G(S[K],X[K],q):S[K];v?(C.copy(M.normals[te]).multiplyScalar(ae.x),T.copy(M.binormals[te]).multiplyScalar(ae.y),E.copy(y[te]).add(C).add(T),Se(E.x,E.y,E.z)):Se(ae.x,ae.y,d/u*te)}for(let te=p-1;te>=0;te--){const K=te/p,ae=m*Math.cos(K*Math.PI/2),J=g*Math.sin(K*Math.PI/2)+_;for(let ce=0,oe=H.length;ce<oe;ce++){const me=G(H[ce],ee[ce],J);Se(me.x,me.y,d+ae)}for(let ce=0,oe=R.length;ce<oe;ce++){const me=R[ce];de=Y[ce];for(let Ve=0,ke=me.length;Ve<ke;Ve++){const L=G(me[Ve],de[Ve],J);v?Se(L.x,L.y+y[u-1].y,y[u-1].x+ae):Se(L.x,L.y,d+ae)}}}se(),ne();function se(){const te=s.length/3;if(f){let K=0,ae=N*K;for(let J=0;J<Ne;J++){const ce=ye[J];Ue(ce[2]+ae,ce[1]+ae,ce[0]+ae)}K=u+p*2,ae=N*K;for(let J=0;J<Ne;J++){const ce=ye[J];Ue(ce[0]+ae,ce[1]+ae,ce[2]+ae)}}else{for(let K=0;K<Ne;K++){const ae=ye[K];Ue(ae[2],ae[1],ae[0])}for(let K=0;K<Ne;K++){const ae=ye[K];Ue(ae[0]+N*u,ae[1]+N*u,ae[2]+N*u)}}i.addGroup(te,s.length/3-te,0)}function ne(){const te=s.length/3;let K=0;we(H,K),K+=H.length;for(let ae=0,J=R.length;ae<J;ae++){const ce=R[ae];we(ce,K),K+=ce.length}i.addGroup(te,s.length/3-te,1)}function we(te,K){let ae=te.length;for(;--ae>=0;){const J=ae;let ce=ae-1;ce<0&&(ce=te.length-1);for(let oe=0,me=u+p*2;oe<me;oe++){const Ve=N*oe,ke=N*(oe+1),L=K+J+Ve,w=K+ce+Ve,V=K+ce+ke,j=K+J+ke;ct(L,w,V,j)}}}function Se(te,K,ae){l.push(te),l.push(K),l.push(ae)}function Ue(te,K,ae){Ce(te),Ce(K),Ce(ae);const J=s.length/3,ce=x.generateTopUV(i,s,J-3,J-2,J-1);I(ce[0]),I(ce[1]),I(ce[2])}function ct(te,K,ae,J){Ce(te),Ce(K),Ce(J),Ce(K),Ce(ae),Ce(J);const ce=s.length/3,oe=x.generateSideWallUV(i,s,ce-6,ce-3,ce-2,ce-1);I(oe[0]),I(oe[1]),I(oe[3]),I(oe[1]),I(oe[2]),I(oe[3])}function Ce(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function I(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Gp(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qo[s.type]().fromJSON(s)),new Lc(i,e.options)}}const Vp={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ge(r,a),new ge(o,l),new ge(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],h=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-d),new ge(f,1-g),new ge(_,1-h)]:[new ge(o,1-l),new ge(u,1-d),new ge(m,1-g),new ge(p,1-h)]}};function Gp(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class li extends dr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new li(e.radius,e.detail)}}class ir extends dr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ir(e.radius,e.detail)}}class Di extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,m=[],g=[],_=[],p=[];for(let h=0;h<u;h++){const x=h*f-a;for(let y=0;y<c;y++){const v=y*d-r;g.push(v,-x,0),_.push(0,0,1),p.push(y/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<o;x++){const y=x+c*h,v=x+c*(h+1),M=x+1+c*(h+1),T=x+1+c*h;m.push(y,v,T),m.push(v,M,T)}this.setIndex(m),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.widthSegments,e.heightSegments)}}class hr extends Vt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const f=(t-e)/s,m=new P,g=new ge;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const h=r+p/i*a;m.x=d*Math.cos(h),m.y=d*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){const p=_*(i+1);for(let h=0;h<i;h++){const x=h+p,y=x,v=x+i+1,M=x+i+2,T=x+1;o.push(y,v,T),o.push(v,M,T)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class En extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new P,f=new P,m=[],g=[],_=[],p=[];for(let h=0;h<=i;h++){const x=[],y=h/i;let v=0;h===0&&a===0?v=.5/t:h===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const T=M/t;d.x=-e*Math.cos(s+T*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(T+v,1-y),x.push(c++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<t;x++){const y=u[h][x+1],v=u[h][x],M=u[h+1][x],T=u[h+1][x+1];(h!==0||a>0)&&m.push(y,v,T),(h!==i-1||l<Math.PI)&&m.push(v,M,T)}this.setIndex(m),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ic extends dr{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ic(e.radius,e.detail)}}class $n extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new P,d=new P,f=new P;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,x=(s+1)*m+g;a.push(_,p,x),a.push(p,h,x)}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class et extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ku,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wp extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $p extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Dc extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class od extends Dc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const eo=new pt,Rl=new P,Cl=new P;class cd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Rl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rl),Cl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cl),t.updateMatrixWorld(),eo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pl=new pt,Ns=new P,to=new P;class Xp extends cd{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ns.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ns),to.copy(i.position),to.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(to),i.updateMatrixWorld(),s.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Pl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl,i.coordinateSystem,i.reversedDepth)}}class no extends Dc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ld extends Yu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qp extends cd{constructor(){super(new ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ud extends Dc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yp extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class jp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Ll=new pt;class Zp{constructor(e,t,i=0,s=1/0){this.ray=new wc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ll.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ll),this}intersectObject(e,t=!0,i=[]){return nc(e,this,i,t),i.sort(Il),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,i,t);return i.sort(Il),i}}function Il(n,e){return n.distance-e.distance}function nc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)nc(r[a],e,t,!0)}}class Jp extends Zu{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Vt;r.setIndex(new Mn(i,1)),r.setAttribute("position",new tt(s,3)),super(r,new Ac({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kp extends Zu{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Vt;s.setAttribute("position",new tt(t,3)),s.setAttribute("color",new tt(i,3));const r=new Ac({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new Ke,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function Dl(n,e,t,i){const s=Qp(i);switch(t){case Nu:return n*e;case Ou:return n*e/s.components*s.byteLength;case xc:return n*e/s.components*s.byteLength;case zu:return n*e*2/s.components*s.byteLength;case yc:return n*e*2/s.components*s.byteLength;case Fu:return n*e*3/s.components*s.byteLength;case xn:return n*e*4/s.components*s.byteLength;case Mc:return n*e*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Po:return Math.max(n,16)*Math.max(e,8)/4;case Ao:case Co:return Math.max(n,8)*Math.max(e,8)/2;case Lo:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zr:case Yo:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bu:case Zo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jo:case Ko:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(n){switch(n){case Cn:case Iu:return{byteLength:1,components:1};case js:case Du:case ur:return{byteLength:2,components:1};case vc:case _c:return{byteLength:2,components:4};case Ni:case gc:case Gn:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);function dd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function em(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:tm,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:cm,batching_pars_vertex:lm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:hm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:xm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:Sm,common:wm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Im,envmap_fragment:Dm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:qm,envmap_vertex:Om,fog_vertex:zm,fog_pars_vertex:Bm,fog_fragment:km,fog_pars_fragment:Hm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:$m,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:jm,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:Km,lights_physical_pars_fragment:Qm,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:c0,map_particle_fragment:l0,map_particle_pars_fragment:u0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:h0,morphinstance_vertex:f0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:v0,normal_fragment_begin:_0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:b0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:A0,opaque_fragment:R0,packing:C0,premultiplied_alpha_fragment:P0,project_vertex:L0,dithering_fragment:I0,dithering_pars_fragment:D0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:O0,shadowmap_vertex:z0,shadowmask_pars_fragment:B0,skinbase_vertex:k0,skinning_pars_vertex:H0,skinning_vertex:V0,skinnormal_vertex:G0,specularmap_fragment:W0,specularmap_pars_fragment:$0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:j0,uv_pars_fragment:Z0,uv_pars_vertex:J0,uv_vertex:K0,worldpos_vertex:Q0,background_vert:eg,background_frag:tg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distanceRGBA_vert:cg,distanceRGBA_frag:lg,equirect_vert:ug,equirect_frag:dg,linedashed_vert:hg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:vg,meshmatcap_vert:_g,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:bg,meshphong_frag:Sg,meshphysical_vert:wg,meshphysical_frag:Eg,meshtoon_vert:Tg,meshtoon_frag:Ag,points_vert:Rg,points_frag:Cg,shadow_vert:Pg,shadow_frag:Lg,sprite_vert:Ig,sprite_frag:Dg},xe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Tn={basic:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:qt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:qt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:qt([xe.points,xe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:qt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:qt([xe.common,xe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:qt([xe.sprite,xe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:qt([xe.common,xe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:qt([xe.lights,xe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Tn.physical={uniforms:qt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Vr={r:0,b:0,g:0},yi=new wt,Ug=new pt;function Ng(n,e,t,i,s,r,a){const o=new Ke(0);let l=r===!0?0:1,c,u,d=null,f=0,m=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const M=g(y);M===null?h(o,l):M&&M.isColor&&(h(M,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,v){const M=g(v);M&&(M.isCubeTexture||M.mapping===ga)?(u===void 0&&(u=new Ze(new Je(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:_s(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),yi.copy(v.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(yi)),u.material.toneMapped=ot.getTransfer(M.colorSpace)!==ht,(d!==M||f!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,f=M.version,m=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ze(new Di(2,2),new ci({name:"BackgroundMaterial",uniforms:_s(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,m=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,v){y.getRGB(Vr,qu(n)),i.buffers.color.setClear(Vr.r,Vr.g,Vr.b,v,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(o,l)},render:_,addToRenderList:p,dispose:x}}function Fg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(S,R,D,O,z){let H=!1;const G=d(O,D,R);r!==G&&(r=G,c(r.object)),H=m(S,O,D,z),H&&g(S,O,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(S,R,D,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,R,D){const O=D.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let H=z[R.id];H===void 0&&(H={},z[R.id]=H);let G=H[O];return G===void 0&&(G=f(l()),H[O]=G),G}function f(S){const R=[],D=[],O=[];for(let z=0;z<t;z++)R[z]=0,D[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:O,object:S,attributes:{},index:null}}function m(S,R,D,O){const z=r.attributes,H=R.attributes;let G=0;const N=D.getAttributes();for(const F in N)if(N[F].location>=0){const Y=z[F];let de=H[F];if(de===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),Y===void 0||Y.attribute!==de||de&&Y.data!==de.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(S,R,D,O){const z={},H=R.attributes;let G=0;const N=D.getAttributes();for(const F in N)if(N[F].location>=0){let Y=H[F];Y===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const de={};de.attribute=Y,Y&&Y.data&&(de.data=Y.data),z[F]=de,G++}r.attributes=z,r.attributesNum=G,r.index=O}function _(){const S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function p(S){h(S,0)}function h(S,R){const D=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;D[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),z[S]!==R&&(n.vertexAttribDivisor(S,R),z[S]=R)}function x(){const S=r.newAttributes,R=r.enabledAttributes;for(let D=0,O=R.length;D<O;D++)R[D]!==S[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function y(S,R,D,O,z,H,G){G===!0?n.vertexAttribIPointer(S,R,D,z,H):n.vertexAttribPointer(S,R,D,O,z,H)}function v(S,R,D,O){_();const z=O.attributes,H=D.getAttributes(),G=R.defaultAttributeValues;for(const N in H){const F=H[N];if(F.location>=0){let ee=z[N];if(ee===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){const Y=ee.normalized,de=ee.itemSize,X=e.get(ee);if(X===void 0)continue;const ye=X.buffer,Ne=X.type,q=X.bytesPerElement,se=Ne===n.INT||Ne===n.UNSIGNED_INT||ee.gpuType===gc;if(ee.isInterleavedBufferAttribute){const ne=ee.data,we=ne.stride,Se=ee.offset;if(ne.isInstancedInterleavedBuffer){for(let Ue=0;Ue<F.locationSize;Ue++)h(F.location+Ue,ne.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ue=0;Ue<F.locationSize;Ue++)p(F.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Ue=0;Ue<F.locationSize;Ue++)y(F.location+Ue,de/F.locationSize,Ne,Y,we*q,(Se+de/F.locationSize*Ue)*q,se)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)h(F.location+ne,ee.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<F.locationSize;ne++)p(F.location+ne);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let ne=0;ne<F.locationSize;ne++)y(F.location+ne,de/F.locationSize,Ne,Y,de*q,de/F.locationSize*ne*q,se)}}else if(G!==void 0){const Y=G[N];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(F.location,Y);break;case 3:n.vertexAttrib3fv(F.location,Y);break;case 4:n.vertexAttrib4fv(F.location,Y);break;default:n.vertexAttrib1fv(F.location,Y)}}}}x()}function M(){E();for(const S in i){const R=i[S];for(const D in R){const O=R[D];for(const z in O)u(O[z].object),delete O[z];delete R[D]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const R=i[S.id];for(const D in R){const O=R[D];for(const z in O)u(O[z].object),delete O[z];delete R[D]}delete i[S.id]}function C(S){for(const R in i){const D=i[R];if(D[S.id]===void 0)continue;const O=D[S.id];for(const z in O)u(O[z].object),delete O[z];delete D[S.id]}}function E(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Og(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,i,1)}function l(c,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==xn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const E=C===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Cn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!E)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:T}}function Bg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new wi,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const x=r?0:i,y=x*4;let v=h.clippingState||null;l.value=v,v=u(g,f,y,m);for(let M=0;M!==y;++M)v[M]=t[M];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=m+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,v=m;y!==_;++y,v+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function kg(n){let e=new WeakMap;function t(a,o){return o===So?a.mapping=ms:o===wo&&(a.mapping=gs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===So||o===wo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new sp(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const cs=4,Ul=[.125,.215,.35,.446,.526,.582],Ai=20,io=new ld,Nl=new Ke;let so=null,ro=0,ao=0,oo=!1;const Ei=(1+Math.sqrt(5))/2,es=1/Ei,Fl=[new P(-Ei,es,0),new P(Ei,es,0),new P(-es,0,Ei),new P(es,0,Ei),new P(0,Ei,-es),new P(0,Ei,es),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Hg=new P;class Ol{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Hg}=r;so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(so,ro,ao),this._renderer.xr.enabled=oo,e.scissorTest=!1,Gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:ur,format:xn,colorSpace:vs,depthBuffer:!1},s=zl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(r)),this._blurMaterial=Gg(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,i,s,r){const l=new rn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Nl),d.toneMapping=ri,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new xt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new Ze(new Je,_);let h=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,h=!0):(_.color.copy(Nl),h=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const M=this._cubeSize;Gr(s,v*M,y>2?M:0,M,M),d.setRenderTarget(s),h&&d.render(p,l),d.render(e,l)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ms||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Gr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,io)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fl[(s-r-1)%Fl.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ze(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ai-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):Ai;p>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ai}`);const h=[];let x=0;for(let C=0;C<Ai;++C){const E=C/_,b=Math.exp(-E*E/2);h.push(b),C===0?x+=b:C<p&&(x+=2*b)}for(let C=0;C<h.length;C++)h[C]=h[C]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const v=this._sizeLods[s],M=3*v*(s>y-cs?s-y+cs:0),T=4*(this._cubeSize-v);Gr(t,M,T,3*v,2*v),l.setRenderTarget(t),l.render(d,io)}}function Vg(n){const e=[],t=[],i=[];let s=n;const r=n-cs+1+Ul.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-cs?l=Ul[a-n+cs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,_=3,p=2,h=1,x=new Float32Array(_*g*m),y=new Float32Array(p*g*m),v=new Float32Array(h*g*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,E=T>2?0:-1,b=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];x.set(b,_*g*T),y.set(f,p*g*T);const S=[T,T,T,T,T,T];v.set(S,h*g*T)}const M=new Vt;M.setAttribute("position",new Mn(x,_)),M.setAttribute("uv",new Mn(y,p)),M.setAttribute("faceIndex",new Mn(v,h)),e.push(M),s>cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zl(n,e,t){const i=new Fi(n,e,t);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Gg(n,e,t){const i=new Float32Array(Ai),s=new P(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Bl(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function kl(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function Wg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===So||l===wo,u=l===ms||l===gs;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ol(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Ol(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $g(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&us("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xg(n,e,t,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let y=0,v=x.length;y<v;y+=3){const M=x[y+0],T=x[y+1],C=x[y+2];f.push(M,T,T,C,C,M)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const M=y+0,T=y+1,C=y+2;f.push(M,T,T,C,C,M)}}else return;const p=new(Vu(f)?Xu:$u)(f,1);p.version=_;const h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function qg(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*a),t.update(m,i,1)}function c(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*a,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function d(f,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,_,0,g);let h=0;for(let x=0;x<g;x++)h+=m[x]*_[x];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Yg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jg(n,e,t){const i=new WeakMap,s=new ft;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let S=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let M=o.attributes.position.count*v,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*T*4*d),E=new Gu(C,M,T,d);E.type=Gn,E.needsUpdate=!0;const b=v*4;for(let R=0;R<d;R++){const D=h[R],O=x[R],z=y[R],H=M*T*4*R;for(let G=0;G<D.count;G++){const N=G*b;g===!0&&(s.fromBufferAttribute(D,G),C[H+N+0]=s.x,C[H+N+1]=s.y,C[H+N+2]=s.z,C[H+N+3]=0),_===!0&&(s.fromBufferAttribute(O,G),C[H+N+4]=s.x,C[H+N+5]=s.y,C[H+N+6]=s.z,C[H+N+7]=0),p===!0&&(s.fromBufferAttribute(z,G),C[H+N+8]=s.x,C[H+N+9]=s.y,C[H+N+10]=s.z,C[H+N+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:E,size:new ge(M,T)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Zg(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const hd=new Kt,Hl=new Ju(1,1),fd=new Gu,pd=new Hf,md=new ju,Vl=[],Gl=[],Wl=new Float32Array(16),$l=new Float32Array(9),Xl=new Float32Array(4);function As(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Vl[s];if(r===void 0&&(r=new Float32Array(s),Vl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _a(n,e){let t=Gl[e];t===void 0&&(t=new Int32Array(e),Gl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function Qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function ev(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function tv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Xl.set(i),n.uniformMatrix2fv(this.addr,!1,Xl),Nt(t,i)}}function nv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;$l.set(i),n.uniformMatrix3fv(this.addr,!1,$l),Nt(t,i)}}function iv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Wl.set(i),n.uniformMatrix4fv(this.addr,!1,Wl),Nt(t,i)}}function sv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function cv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function hv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hl.compareFunction=Hu,r=Hl):r=hd,t.setTexture2D(e||r,s)}function fv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pd,s)}function pv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||md,s)}function mv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fd,s)}function gv(n){switch(n){case 5126:return Jg;case 35664:return Kg;case 35665:return Qg;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function vv(n,e){n.uniform1fv(this.addr,e)}function _v(n,e){const t=As(e,this.size,2);n.uniform2fv(this.addr,t)}function xv(n,e){const t=As(e,this.size,3);n.uniform3fv(this.addr,t)}function yv(n,e){const t=As(e,this.size,4);n.uniform4fv(this.addr,t)}function Mv(n,e){const t=As(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bv(n,e){const t=As(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sv(n,e){const t=As(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wv(n,e){n.uniform1iv(this.addr,e)}function Ev(n,e){n.uniform2iv(this.addr,e)}function Tv(n,e){n.uniform3iv(this.addr,e)}function Av(n,e){n.uniform4iv(this.addr,e)}function Rv(n,e){n.uniform1uiv(this.addr,e)}function Cv(n,e){n.uniform2uiv(this.addr,e)}function Pv(n,e){n.uniform3uiv(this.addr,e)}function Lv(n,e){n.uniform4uiv(this.addr,e)}function Iv(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hd,r[a])}function Dv(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function Uv(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||md,r[a])}function Nv(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fd,r[a])}function Fv(n){switch(n){case 5126:return vv;case 35664:return _v;case 35665:return xv;case 35666:return yv;case 35674:return Mv;case 35675:return bv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}class Ov{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}}class zv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}}class Bv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const co=/(\w+)(\])?(\[|\.)?/g;function ql(n,e){n.seq.push(e),n.map[e.id]=e}function kv(n,e,t){const i=n.name,s=i.length;for(co.lastIndex=0;;){const r=co.exec(i),a=co.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ql(t,c===void 0?new Ov(o,n,e):new zv(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Bv(o),ql(t,d)),t=d}}}class Jr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);kv(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Yl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Hv=37297;let Vv=0;function Gv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const jl=new qe;function Wv(n){ot._getMatrix(jl,ot.workingColorSpace,n);const e=`mat3( ${jl.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case na:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gv(n.getShaderSource(e),o)}else return r}function $v(n,e){const t=Wv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xv(n,e){let t;switch(e){case Qh:t="Linear";break;case ef:t="Reinhard";break;case tf:t="Cineon";break;case nf:t="ACESFilmic";break;case rf:t="AgX";break;case af:t="Neutral";break;case sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new P;function qv(){ot.getLuminanceCoefficients(Wr);const n=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function jv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ks(n){return n!==""}function Jl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(n){return n.replace(Jv,Qv)}const Kv=new Map;function Qv(n,e){let t=Ye[e];if(t===void 0){const i=Kv.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ic(t)}const e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(n){return n.replace(e_,t_)}function t_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function n_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function i_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function r_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pu:e="ENVMAP_BLENDING_MULTIPLY";break;case Jh:e="ENVMAP_BLENDING_MIX";break;case Kh:e="ENVMAP_BLENDING_ADD";break}return e}function a_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function o_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=n_(t),c=i_(t),u=s_(t),d=r_(t),f=a_(t),m=Yv(t),g=jv(r),_=s.createProgram();let p,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ks).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ks).join(`
`),h.length>0&&(h+=`
`)):(p=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),h=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ri?Xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,$v("linearToOutputTexel",t.outputColorSpace),qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=ic(a),a=Jl(a,t),a=Kl(a,t),o=ic(o),o=Jl(o,t),o=Kl(o,t),a=Ql(a),o=Ql(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=x+p+a,v=x+h+o,M=Yl(s,s.VERTEX_SHADER,y),T=Yl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,M),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(T)||"",H=D.trim(),G=O.trim(),N=z.trim();let F=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,M,T);else{const Y=Zl(s,M,"vertex"),de=Zl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+Y+`
`+de)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||N==="")&&(ee=!1);ee&&(R.diagnostics={runnable:F,programLog:H,vertexShader:{log:G,prefix:p},fragmentShader:{log:N,prefix:h}})}s.deleteShader(M),s.deleteShader(T),E=new Jr(s,_),b=Zv(s,_)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Hv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=T,this}let c_=0;class l_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new u_(e),t.set(e,i)),i}}class u_{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}}function d_(n,e,t,i,s,r,a){const o=new Ec,l=new l_,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,R,D,O){const z=D.fog,H=O.geometry,G=b.isMeshStandardMaterial?D.environment:null,N=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),F=N&&N.mapping===ga?N.image.height:null,ee=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const Y=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=Y!==void 0?Y.length:0;let X=0;H.morphAttributes.position!==void 0&&(X=1),H.morphAttributes.normal!==void 0&&(X=2),H.morphAttributes.color!==void 0&&(X=3);let ye,Ne,q,se;if(ee){const lt=Tn[ee];ye=lt.vertexShader,Ne=lt.fragmentShader}else ye=b.vertexShader,Ne=b.fragmentShader,l.update(b),q=l.getVertexShaderID(b),se=l.getFragmentShaderID(b);const ne=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Se=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,ct=!!b.map,Ce=!!b.matcap,I=!!N,te=!!b.aoMap,K=!!b.lightMap,ae=!!b.bumpMap,J=!!b.normalMap,ce=!!b.displacementMap,oe=!!b.emissiveMap,me=!!b.metalnessMap,Ve=!!b.roughnessMap,ke=b.anisotropy>0,L=b.clearcoat>0,w=b.dispersion>0,V=b.iridescence>0,j=b.sheen>0,re=b.transmission>0,Z=ke&&!!b.anisotropyMap,Pe=L&&!!b.clearcoatMap,pe=L&&!!b.clearcoatNormalMap,Re=L&&!!b.clearcoatRoughnessMap,le=V&&!!b.iridescenceMap,Q=V&&!!b.iridescenceThicknessMap,_e=j&&!!b.sheenColorMap,Oe=j&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,Me=!!b.specularColorMap,Xe=!!b.specularIntensityMap,U=re&&!!b.transmissionMap,fe=re&&!!b.thicknessMap,ve=!!b.gradientMap,Ae=!!b.alphaMap,ue=b.alphaTest>0,ie=!!b.alphaHash,De=!!b.extensions;let $e=ri;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&($e=n.toneMapping);const gt={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:ye,fragmentShader:Ne,defines:b.defines,customVertexShaderID:q,customFragmentShaderID:se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:Se,instancingColor:Se&&O.instanceColor!==null,instancingMorph:Se&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:vs,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:Ce,envMap:I,envMapMode:I&&N.mapping,envMapCubeUVHeight:F,aoMap:te,lightMap:K,bumpMap:ae,normalMap:J,displacementMap:f&&ce,emissiveMap:oe,normalMapObjectSpace:J&&b.normalMapType===uf,normalMapTangentSpace:J&&b.normalMapType===ku,metalnessMap:me,roughnessMap:Ve,anisotropy:ke,anisotropyMap:Z,clearcoat:L,clearcoatMap:Pe,clearcoatNormalMap:pe,clearcoatRoughnessMap:Re,dispersion:w,iridescence:V,iridescenceMap:le,iridescenceThicknessMap:Q,sheen:j,sheenColorMap:_e,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:Me,specularIntensityMap:Xe,transmission:re,transmissionMap:U,thicknessMap:fe,gradientMap:ve,opaque:b.transparent===!1&&b.blending===ls&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ue,alphaHash:ie,combine:b.combine,mapUv:ct&&_(b.map.channel),aoMapUv:te&&_(b.aoMap.channel),lightMapUv:K&&_(b.lightMap.channel),bumpMapUv:ae&&_(b.bumpMap.channel),normalMapUv:J&&_(b.normalMap.channel),displacementMapUv:ce&&_(b.displacementMap.channel),emissiveMapUv:oe&&_(b.emissiveMap.channel),metalnessMapUv:me&&_(b.metalnessMap.channel),roughnessMapUv:Ve&&_(b.roughnessMap.channel),anisotropyMapUv:Z&&_(b.anisotropyMap.channel),clearcoatMapUv:Pe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(b.sheenRoughnessMap.channel),specularMapUv:Ie&&_(b.specularMap.channel),specularColorMapUv:Me&&_(b.specularColorMap.channel),specularIntensityMapUv:Xe&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:fe&&_(b.thicknessMap.channel),alphaMapUv:Ae&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(J||ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(ct||Ae),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:X,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function h(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const S=g[b.type];let R;if(S){const D=Tn[S];R=ep.clone(D.uniforms)}else R=b.uniforms;return R}function M(b,S){let R;for(let D=0,O=u.length;D<O;D++){const z=u[D];if(z.cacheKey===S){R=z,++R.usedTimes;break}}return R===void 0&&(R=new o_(n,S,b,r),u.push(R)),R}function T(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:v,acquireProgram:M,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:E}}function h_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function f_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,m,g,_,p){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=p),e++,h}function o(d,f,m,g,_,p){const h=a(d,f,m,g,_,p);m.transmission>0?i.push(h):m.transparent===!0?s.push(h):t.push(h)}function l(d,f,m,g,_,p){const h=a(d,f,m,g,_,p);m.transmission>0?i.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||f_),i.length>1&&i.sort(f||tu),s.length>1&&s.sort(f||tu)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function p_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new nu,n.set(i,[a])):s>=r.length?(a=new nu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function m_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ke};break;case"SpotLight":t={position:new P,direction:new P,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function g_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let v_=0;function __(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function x_(n){const e=new m_,t=g_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new pt,a=new pt;function o(c){let u=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,x=0,y=0,v=0,M=0,T=0,C=0;c.sort(__);for(let b=0,S=c.length;b<S;b++){const R=c[b],D=R.color,O=R.intensity,z=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*O,d+=D.g*O,f+=D.b*O;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],O);C++}else if(R.isDirectionalLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const N=R.shadow,F=t.get(R);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=R.shadow.matrix,x++}i.directional[m]=G,m++}else if(R.isSpotLight){const G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(D).multiplyScalar(O),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[_]=G;const N=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,N.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[_]=N.matrix,R.castShadow){const F=t.get(R);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=H,v++}_++}else if(R.isRectAreaLight){const G=e.get(R);G.color.copy(D).multiplyScalar(O),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=G,p++}else if(R.isPointLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const N=R.shadow,F=t.get(R);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,F.shadowCameraNear=N.camera.near,F.shadowCameraFar=N.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=G,g++}else if(R.isHemisphereLight){const G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(O),G.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[h]=G,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const E=i.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==p||E.hemiLength!==h||E.numDirectionalShadows!==x||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==M||E.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=p,E.hemiLength=h,E.numDirectionalShadows=x,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=M,E.numLightProbes=C,i.version=v_++)}function l(c,u){let d=0,f=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let h=0,x=c.length;h<x;h++){const y=c[h];if(y.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(y.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function iu(n){const e=new x_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function y_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new iu(n),e.set(s,[o])):r>=a.length?(o=new iu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function S_(n,e,t){let i=new Tc;const s=new ge,r=new ge,a=new ft,o=new Wp({depthPacking:lf}),l=new $p,c={},u=t.maxTextureSize,d={[oi]:Jt,[Jt]:oi,[fn]:fn},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:M_,fragmentShader:b_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ze(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let h=this.type;this.render=function(T,C,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(si),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=h!==kn&&this.type===kn,z=h===kn&&this.type!==kn;for(let H=0,G=T.length;H<G;H++){const N=T[H],F=N.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const ee=F.getFrameExtents();if(s.multiply(ee),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,F.mapSize.y=r.y)),F.map===null||O===!0||z===!0){const de=this.type!==kn?{minFilter:yn,magFilter:yn}:{};F.map!==null&&F.map.dispose(),F.map=new Fi(s.x,s.y,de),F.map.texture.name=N.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const Y=F.getViewportCount();for(let de=0;de<Y;de++){const X=F.getViewport(de);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(a),F.updateMatrices(N,de),i=F.getFrustum(),v(C,E,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===kn&&x(F,E),F.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,R)};function x(T,C){const E=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,E,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,E,m,_,null)}function y(T,C,E,b){let S=null;const R=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=E.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const D=S.uuid,O=C.uuid;let z=c[D];z===void 0&&(z={},c[D]=z);let H=z[O];H===void 0&&(H=S.clone(),z[O]=H,C.addEventListener("dispose",M)),S=H}if(S.visible=C.visible,S.wireframe=C.wireframe,b===kn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=E}return S}function v(T,C,E,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===kn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const O=e.update(T),z=T.material;if(Array.isArray(z)){const H=O.groups;for(let G=0,N=H.length;G<N;G++){const F=H[G],ee=z[F.materialIndex];if(ee&&ee.visible){const Y=y(T,ee,b,S);T.onBeforeShadow(n,T,C,E,O,Y,F),n.renderBufferDirect(E,null,O,Y,T,F),T.onAfterShadow(n,T,C,E,O,Y,F)}}}else if(z.visible){const H=y(T,z,b,S);T.onBeforeShadow(n,T,C,E,O,H,null),n.renderBufferDirect(E,null,O,H,T,null),T.onAfterShadow(n,T,C,E,O,H,null)}}const D=T.children;for(let O=0,z=D.length;O<z;O++)v(D[O],C,E,b,S)}function M(T){T.target.removeEventListener("dispose",M);for(const E in c){const b=c[E],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const w_={[go]:vo,[_o]:Mo,[xo]:bo,[ps]:yo,[vo]:go,[Mo]:_o,[bo]:xo,[yo]:ps};function E_(n,e){function t(){let U=!1;const fe=new ft;let ve=null;const Ae=new ft(0,0,0,0);return{setMask:function(ue){ve!==ue&&!U&&(n.colorMask(ue,ue,ue,ue),ve=ue)},setLocked:function(ue){U=ue},setClear:function(ue,ie,De,$e,gt){gt===!0&&(ue*=$e,ie*=$e,De*=$e),fe.set(ue,ie,De,$e),Ae.equals(fe)===!1&&(n.clearColor(ue,ie,De,$e),Ae.copy(fe))},reset:function(){U=!1,ve=null,Ae.set(-1,0,0,0)}}}function i(){let U=!1,fe=!1,ve=null,Ae=null,ue=null;return{setReversed:function(ie){if(fe!==ie){const De=e.get("EXT_clip_control");ie?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),fe=ie;const $e=ue;ue=null,this.setClear($e)}},getReversed:function(){return fe},setTest:function(ie){ie?ne(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ie){ve!==ie&&!U&&(n.depthMask(ie),ve=ie)},setFunc:function(ie){if(fe&&(ie=w_[ie]),Ae!==ie){switch(ie){case go:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case _o:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case xo:n.depthFunc(n.EQUAL);break;case yo:n.depthFunc(n.GEQUAL);break;case Mo:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=ie}},setLocked:function(ie){U=ie},setClear:function(ie){ue!==ie&&(fe&&(ie=1-ie),n.clearDepth(ie),ue=ie)},reset:function(){U=!1,ve=null,Ae=null,ue=null,fe=!1}}}function s(){let U=!1,fe=null,ve=null,Ae=null,ue=null,ie=null,De=null,$e=null,gt=null;return{setTest:function(lt){U||(lt?ne(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(lt){fe!==lt&&!U&&(n.stencilMask(lt),fe=lt)},setFunc:function(lt,In,Sn){(ve!==lt||Ae!==In||ue!==Sn)&&(n.stencilFunc(lt,In,Sn),ve=lt,Ae=In,ue=Sn)},setOp:function(lt,In,Sn){(ie!==lt||De!==In||$e!==Sn)&&(n.stencilOp(lt,In,Sn),ie=lt,De=In,$e=Sn)},setLocked:function(lt){U=lt},setClear:function(lt){gt!==lt&&(n.clearStencil(lt),gt=lt)},reset:function(){U=!1,fe=null,ve=null,Ae=null,ue=null,ie=null,De=null,$e=null,gt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,h=null,x=null,y=null,v=null,M=null,T=null,C=new Ke(0,0,0),E=0,b=!1,S=null,R=null,D=null,O=null,z=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,N=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=N>=2);let ee=null,Y={};const de=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),ye=new ft().fromArray(de),Ne=new ft().fromArray(X);function q(U,fe,ve,Ae){const ue=new Uint8Array(4),ie=n.createTexture();n.bindTexture(U,ie),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ve;De++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(fe+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return ie}const se={};se[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(ps),ae(!1),J(Yc),ne(n.CULL_FACE),te(si);function ne(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function we(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Se(U,fe){return d[U]!==fe?(n.bindFramebuffer(U,fe),d[U]=fe,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=fe),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ue(U,fe){let ve=m,Ae=!1;if(U){ve=f.get(fe),ve===void 0&&(ve=[],f.set(fe,ve));const ue=U.textures;if(ve.length!==ue.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,De=ue.length;ie<De;ie++)ve[ie]=n.COLOR_ATTACHMENT0+ie;ve.length=ue.length,Ae=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ve)}function ct(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Ce={[Ti]:n.FUNC_ADD,[Uh]:n.FUNC_SUBTRACT,[Nh]:n.FUNC_REVERSE_SUBTRACT};Ce[Fh]=n.MIN,Ce[Oh]=n.MAX;const I={[zh]:n.ZERO,[Bh]:n.ONE,[kh]:n.SRC_COLOR,[po]:n.SRC_ALPHA,[Xh]:n.SRC_ALPHA_SATURATE,[Wh]:n.DST_COLOR,[Vh]:n.DST_ALPHA,[Hh]:n.ONE_MINUS_SRC_COLOR,[mo]:n.ONE_MINUS_SRC_ALPHA,[$h]:n.ONE_MINUS_DST_COLOR,[Gh]:n.ONE_MINUS_DST_ALPHA,[qh]:n.CONSTANT_COLOR,[Yh]:n.ONE_MINUS_CONSTANT_COLOR,[jh]:n.CONSTANT_ALPHA,[Zh]:n.ONE_MINUS_CONSTANT_ALPHA};function te(U,fe,ve,Ae,ue,ie,De,$e,gt,lt){if(U===si){_===!0&&(we(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),U!==Dh){if(U!==p||lt!==b){if((h!==Ti||v!==Ti)&&(n.blendEquation(n.FUNC_ADD),h=Ti,v=Ti),lt)switch(U){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,M=null,T=null,C.set(0,0,0),E=0,p=U,b=lt}return}ue=ue||fe,ie=ie||ve,De=De||Ae,(fe!==h||ue!==v)&&(n.blendEquationSeparate(Ce[fe],Ce[ue]),h=fe,v=ue),(ve!==x||Ae!==y||ie!==M||De!==T)&&(n.blendFuncSeparate(I[ve],I[Ae],I[ie],I[De]),x=ve,y=Ae,M=ie,T=De),($e.equals(C)===!1||gt!==E)&&(n.blendColor($e.r,$e.g,$e.b,gt),C.copy($e),E=gt),p=U,b=!1}function K(U,fe){U.side===fn?we(n.CULL_FACE):ne(n.CULL_FACE);let ve=U.side===Jt;fe&&(ve=!ve),ae(ve),U.blending===ls&&U.transparent===!1?te(si):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Ae=U.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function J(U){U!==Lh?(ne(n.CULL_FACE),U!==R&&(U===Yc?n.cullFace(n.BACK):U===Ih?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),R=U}function ce(U){U!==D&&(G&&n.lineWidth(U),D=U)}function oe(U,fe,ve){U?(ne(n.POLYGON_OFFSET_FILL),(O!==fe||z!==ve)&&(n.polygonOffset(fe,ve),O=fe,z=ve)):we(n.POLYGON_OFFSET_FILL)}function me(U){U?ne(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=n.TEXTURE0+H-1),ee!==U&&(n.activeTexture(U),ee=U)}function ke(U,fe,ve){ve===void 0&&(ee===null?ve=n.TEXTURE0+H-1:ve=ee);let Ae=Y[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},Y[ve]=Ae),(Ae.type!==U||Ae.texture!==fe)&&(ee!==ve&&(n.activeTexture(ve),ee=ve),n.bindTexture(U,fe||se[U]),Ae.type=U,Ae.texture=fe)}function L(){const U=Y[ee];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(U){ye.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ye.copy(U))}function Oe(U){Ne.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ne.copy(U))}function Ie(U,fe){let ve=c.get(fe);ve===void 0&&(ve=new WeakMap,c.set(fe,ve));let Ae=ve.get(U);Ae===void 0&&(Ae=n.getUniformBlockIndex(fe,U.name),ve.set(U,Ae))}function Me(U,fe){const Ae=c.get(fe).get(U);l.get(fe)!==Ae&&(n.uniformBlockBinding(fe,Ae,U.__bindingPointIndex),l.set(fe,Ae))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ee=null,Y={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,h=null,x=null,y=null,v=null,M=null,T=null,C=new Ke(0,0,0),E=0,b=!1,S=null,R=null,D=null,O=null,z=null,ye.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:we,bindFramebuffer:Se,drawBuffers:Ue,useProgram:ct,setBlending:te,setMaterial:K,setFlipSided:ae,setCullFace:J,setLineWidth:ce,setPolygonOffset:oe,setScissorTest:me,activeTexture:Ve,bindTexture:ke,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:le,texImage3D:Q,updateUBOMapping:Ie,uniformBlockBinding:Me,texStorage2D:pe,texStorage3D:Re,texSubImage2D:j,texSubImage3D:re,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pe,scissor:_e,viewport:Oe,reset:Xe}}function T_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return m?new OffscreenCanvas(L,w):sa("canvas")}function _(L,w,V){let j=1;const re=ke(L);if((re.width>V||re.height>V)&&(j=V/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(j*re.width),Pe=Math.floor(j*re.height);d===void 0&&(d=g(Z,Pe));const pe=w?g(Z,Pe):d;return pe.width=Z,pe.height=Pe,pe.getContext("2d").drawImage(L,0,0,Z,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Z+"x"+Pe+")."),pe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function p(L){return L.generateMipmaps}function h(L){n.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,w,V,j,re=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=w;if(w===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),w===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),w===n.RGBA){const Pe=re?na:ot.getTransfer(j);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Pe===ht?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(L,w){let V;return L?w===null||w===Ni||w===Zs?V=n.DEPTH24_STENCIL8:w===Gn?V=n.DEPTH32F_STENCIL8:w===js&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===Zs?V=n.DEPTH_COMPONENT24:w===Gn?V=n.DEPTH_COMPONENT32F:w===js&&(V=n.DEPTH_COMPONENT16),V}function M(L,w){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==yn&&L.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){const w=L.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&u.delete(w)}function C(L){const w=L.target;w.removeEventListener("dispose",C),S(w)}function E(L){const w=i.get(L);if(w.__webglInit===void 0)return;const V=L.source,j=f.get(V);if(j){const re=j[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(L),Object.keys(j).length===0&&f.delete(V)}i.remove(L)}function b(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const V=L.source,j=f.get(V);delete j[w.__cacheKey],a.memory.textures--}function S(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let re=0;re<w.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(w.__webglFramebuffer[j][re]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=L.textures;for(let j=0,re=V.length;j<re;j++){const Z=i.get(V[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(V[j])}i.remove(L)}let R=0;function D(){R=0}function O(){const L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function z(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function H(L,w){const V=i.get(L);if(L.isVideoTexture&&me(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(V,L,w);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function G(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){se(V,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function N(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){se(V,L,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function F(L,w){const V=i.get(L);if(L.version>0&&V.__version!==L.version){ne(V,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}const ee={[Eo]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[To]:n.MIRRORED_REPEAT},Y={[yn]:n.NEAREST,[of]:n.NEAREST_MIPMAP_NEAREST,[xr]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},de={[df]:n.NEVER,[vf]:n.ALWAYS,[hf]:n.LESS,[Hu]:n.LEQUAL,[ff]:n.EQUAL,[gf]:n.GEQUAL,[pf]:n.GREATER,[mf]:n.NOTEQUAL};function X(L,w){if(w.type===Gn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===An||w.magFilter===Aa||w.magFilter===xr||w.magFilter===Ci||w.minFilter===An||w.minFilter===Aa||w.minFilter===xr||w.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ee[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ee[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ee[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Y[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,de[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===yn||w.minFilter!==xr&&w.minFilter!==Ci||w.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ye(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));const j=w.source;let re=f.get(j);re===void 0&&(re={},f.set(j,re));const Z=z(w);if(Z!==L.__cacheKey){re[Z]===void 0&&(re[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[Z].usedTimes++;const Pe=re[L.__cacheKey];Pe!==void 0&&(re[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(w)),L.__cacheKey=Z,L.__webglTexture=re[Z].texture}return V}function Ne(L,w,V){return Math.floor(Math.floor(L/V)/w)}function q(L,w,V,j){const Z=L.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,j,w.data);else{Z.sort((Q,_e)=>Q.start-_e.start);let Pe=0;for(let Q=1;Q<Z.length;Q++){const _e=Z[Pe],Oe=Z[Q],Ie=_e.start+_e.count,Me=Ne(Oe.start,w.width,4),Xe=Ne(_e.start,w.width,4);Oe.start<=Ie+1&&Me===Xe&&Ne(Oe.start+Oe.count-1,w.width,4)===Me?_e.count=Math.max(_e.count,Oe.start+Oe.count-_e.start):(++Pe,Z[Pe]=Oe)}Z.length=Pe+1;const pe=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Q=0,_e=Z.length;Q<_e;Q++){const Oe=Z[Q],Ie=Math.floor(Oe.start/4),Me=Math.ceil(Oe.count/4),Xe=Ie%w.width,U=Math.floor(Ie/w.width),fe=Me,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Xe,U,fe,ve,V,j,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function se(L,w,V){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);const re=ye(L,w),Z=w.source;t.bindTexture(j,L.__webglTexture,n.TEXTURE0+V);const Pe=i.get(Z);if(Z.version!==Pe.__version||re===!0){t.activeTexture(n.TEXTURE0+V);const pe=ot.getPrimaries(ot.workingColorSpace),Re=w.colorSpace===ii?null:ot.getPrimaries(w.colorSpace),le=w.colorSpace===ii||pe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Q=_(w.image,!1,s.maxTextureSize);Q=Ve(w,Q);const _e=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type);let Ie=y(w.internalFormat,_e,Oe,w.colorSpace,w.isVideoTexture);X(j,w);let Me;const Xe=w.mipmaps,U=w.isVideoTexture!==!0,fe=Pe.__version===void 0||re===!0,ve=Z.dataReady,Ae=M(w,Q);if(w.isDepthTexture)Ie=v(w.format===Ks,w.type),fe&&(U?t.texStorage2D(n.TEXTURE_2D,1,Ie,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,Ie,Q.width,Q.height,0,_e,Oe,null));else if(w.isDataTexture)if(Xe.length>0){U&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,Xe[0].width,Xe[0].height);for(let ue=0,ie=Xe.length;ue<ie;ue++)Me=Xe[ue],U?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,_e,Oe,Me.data):t.texImage2D(n.TEXTURE_2D,ue,Ie,Me.width,Me.height,0,_e,Oe,Me.data);w.generateMipmaps=!1}else U?(fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,Q.width,Q.height),ve&&q(w,Q,_e,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ie,Q.width,Q.height,0,_e,Oe,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ie,Xe[0].width,Xe[0].height,Q.depth);for(let ue=0,ie=Xe.length;ue<ie;ue++)if(Me=Xe[ue],w.format!==xn)if(_e!==null)if(U){if(ve)if(w.layerUpdates.size>0){const De=Dl(Me.width,Me.height,w.format,w.type);for(const $e of w.layerUpdates){const gt=Me.data.subarray($e*De/Me.data.BYTES_PER_ELEMENT,($e+1)*De/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,$e,Me.width,Me.height,1,_e,gt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,Q.depth,_e,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Ie,Me.width,Me.height,Q.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,Q.depth,_e,Oe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Ie,Me.width,Me.height,Q.depth,0,_e,Oe,Me.data)}else{U&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,Xe[0].width,Xe[0].height);for(let ue=0,ie=Xe.length;ue<ie;ue++)Me=Xe[ue],w.format!==xn?_e!==null?U?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Ie,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,_e,Oe,Me.data):t.texImage2D(n.TEXTURE_2D,ue,Ie,Me.width,Me.height,0,_e,Oe,Me.data)}else if(w.isDataArrayTexture)if(U){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ie,Q.width,Q.height,Q.depth),ve)if(w.layerUpdates.size>0){const ue=Dl(Q.width,Q.height,w.format,w.type);for(const ie of w.layerUpdates){const De=Q.data.subarray(ie*ue/Q.data.BYTES_PER_ELEMENT,(ie+1)*ue/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,Q.width,Q.height,1,_e,Oe,De)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_e,Oe,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,Q.width,Q.height,Q.depth,0,_e,Oe,Q.data);else if(w.isData3DTexture)U?(fe&&t.texStorage3D(n.TEXTURE_3D,Ae,Ie,Q.width,Q.height,Q.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_e,Oe,Q.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,Q.width,Q.height,Q.depth,0,_e,Oe,Q.data);else if(w.isFramebufferTexture){if(fe)if(U)t.texStorage2D(n.TEXTURE_2D,Ae,Ie,Q.width,Q.height);else{let ue=Q.width,ie=Q.height;for(let De=0;De<Ae;De++)t.texImage2D(n.TEXTURE_2D,De,Ie,ue,ie,0,_e,Oe,null),ue>>=1,ie>>=1}}else if(Xe.length>0){if(U&&fe){const ue=ke(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ie,ue.width,ue.height)}for(let ue=0,ie=Xe.length;ue<ie;ue++)Me=Xe[ue],U?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,_e,Oe,Me):t.texImage2D(n.TEXTURE_2D,ue,Ie,_e,Oe,Me);w.generateMipmaps=!1}else if(U){if(fe){const ue=ke(Q);t.texStorage2D(n.TEXTURE_2D,Ae,Ie,ue.width,ue.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Oe,Q)}else t.texImage2D(n.TEXTURE_2D,0,Ie,_e,Oe,Q);p(w)&&h(j),Pe.__version=Z.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ne(L,w,V){if(w.image.length!==6)return;const j=ye(L,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const Z=i.get(re);if(re.version!==Z.__version||j===!0){t.activeTexture(n.TEXTURE0+V);const Pe=ot.getPrimaries(ot.workingColorSpace),pe=w.colorSpace===ii?null:ot.getPrimaries(w.colorSpace),Re=w.colorSpace===ii||Pe===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const le=w.isCompressedTexture||w.image[0].isCompressedTexture,Q=w.image[0]&&w.image[0].isDataTexture,_e=[];for(let ie=0;ie<6;ie++)!le&&!Q?_e[ie]=_(w.image[ie],!0,s.maxCubemapSize):_e[ie]=Q?w.image[ie].image:w.image[ie],_e[ie]=Ve(w,_e[ie]);const Oe=_e[0],Ie=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),Xe=y(w.internalFormat,Ie,Me,w.colorSpace),U=w.isVideoTexture!==!0,fe=Z.__version===void 0||j===!0,ve=re.dataReady;let Ae=M(w,Oe);X(n.TEXTURE_CUBE_MAP,w);let ue;if(le){U&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Xe,Oe.width,Oe.height);for(let ie=0;ie<6;ie++){ue=_e[ie].mipmaps;for(let De=0;De<ue.length;De++){const $e=ue[De];w.format!==xn?Ie!==null?U?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,$e.width,$e.height,Ie,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Xe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,$e.width,$e.height,Ie,Me,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Xe,$e.width,$e.height,0,Ie,Me,$e.data)}}}else{if(ue=w.mipmaps,U&&fe){ue.length>0&&Ae++;const ie=ke(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Xe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Q){U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_e[ie].width,_e[ie].height,Ie,Me,_e[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,_e[ie].width,_e[ie].height,0,Ie,Me,_e[ie].data);for(let De=0;De<ue.length;De++){const gt=ue[De].image[ie].image;U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,gt.width,gt.height,Ie,Me,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Xe,gt.width,gt.height,0,Ie,Me,gt.data)}}else{U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ie,Me,_e[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,Ie,Me,_e[ie]);for(let De=0;De<ue.length;De++){const $e=ue[De];U?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Ie,Me,$e.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Xe,Ie,Me,$e.image[ie])}}}p(w)&&h(n.TEXTURE_CUBE_MAP),Z.__version=re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function we(L,w,V,j,re,Z){const Pe=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Re=y(V.internalFormat,Pe,pe,V.colorSpace),le=i.get(w),Q=i.get(V);if(Q.__renderTarget=w,!le.__hasExternalTextures){const _e=Math.max(1,w.width>>Z),Oe=Math.max(1,w.height>>Z);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Z,Re,_e,Oe,w.depth,0,Pe,pe,null):t.texImage2D(re,Z,Re,_e,Oe,0,Pe,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),oe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,re,Q.__webglTexture,0,ce(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,re,Q.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(L,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const j=w.depthTexture,re=j&&j.isDepthTexture?j.type:null,Z=v(w.stencilBuffer,re),Pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ce(w);oe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Z,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,L)}else{const j=w.textures;for(let re=0;re<j.length;re++){const Z=j[re],Pe=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),Re=y(Z.internalFormat,Pe,pe,Z.colorSpace),le=ce(w);V&&oe(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Re,w.width,w.height):oe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,Re,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Re,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const re=j.__webglTexture,Z=ce(w);if(w.depthTexture.format===Js)oe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(w.depthTexture.format===Ks)oe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ct(L){const w=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=j}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const j=L.texture.mipmaps;j&&j.length>0?Ue(w.__webglFramebuffer[0],L):Ue(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),Se(w.__webglDepthbuffer[j],L,!1);else{const re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}else{const j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Se(w.__webglDepthbuffer,L,!1);else{const re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(L,w,V){const j=i.get(L);w!==void 0&&we(j.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ct(L)}function I(L){const w=L.texture,V=i.get(L),j=i.get(w);L.addEventListener("dispose",C);const re=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Pe=re.length>1;if(Pe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Re=0;Re<w.mipmaps.length;Re++)V.__webglFramebuffer[pe][Re]=n.createFramebuffer()}else V.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)V.__webglFramebuffer[pe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let pe=0,Re=re.length;pe<Re;pe++){const le=i.get(re[pe]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&oe(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<re.length;pe++){const Re=re[pe];V.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);const le=r.convert(Re.format,Re.colorSpace),Q=r.convert(Re.type),_e=y(Re.internalFormat,le,Q,Re.colorSpace,L.isXRRenderTarget===!0),Oe=ce(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,_e,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),X(n.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)we(V.__webglFramebuffer[pe][Re],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re);else we(V.__webglFramebuffer[pe],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(w)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let pe=0,Re=re.length;pe<Re;pe++){const le=re[pe],Q=i.get(le);let _e=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,Q.__webglTexture),X(_e,le),we(V.__webglFramebuffer,L,le,n.COLOR_ATTACHMENT0+pe,_e,0),p(le)&&h(_e)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),X(pe,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)we(V.__webglFramebuffer[Re],L,w,n.COLOR_ATTACHMENT0,pe,Re);else we(V.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,pe,0);p(w)&&h(pe),t.unbindTexture()}L.depthBuffer&&ct(L)}function te(L){const w=L.textures;for(let V=0,j=w.length;V<j;V++){const re=w[V];if(p(re)){const Z=x(L),Pe=i.get(re).__webglTexture;t.bindTexture(Z,Pe),h(Z),t.unbindTexture()}}}const K=[],ae=[];function J(L){if(L.samples>0){if(oe(L)===!1){const w=L.textures,V=L.width,j=L.height;let re=n.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(L),pe=w.length>1;if(pe)for(let le=0;le<w.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Re=L.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let le=0;le<w.length;le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[le]);const Q=i.get(w[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,re,n.NEAREST),l===!0&&(K.length=0,ae.length=0,K.push(n.COLOR_ATTACHMENT0+le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(Z),ae.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let le=0;le<w.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[le]);const Q=i.get(w[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ce(L){return Math.min(s.maxSamples,L.samples)}function oe(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(L){const w=a.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function Ve(L,w){const V=L.colorSpace,j=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==vs&&V!==ii&&(ot.getTransfer(V)===ht?(j!==xn||re!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=Ce,this.setupRenderTarget=I,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=we,this.useMultisampledRTT=oe}function A_(n,e){function t(i,s=ii){let r;const a=ot.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.BYTE;if(i===Du)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===Nu)return n.ALPHA;if(i===Fu)return n.RGB;if(i===xn)return n.RGBA;if(i===Js)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===Ou)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===zu)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===jr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ao||i===Ro||i===Co||i===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===Io||i===Do)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lo||i===Io)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Do)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uo||i===No||i===Fo||i===Oo||i===zo||i===Bo||i===ko||i===Ho||i===Vo||i===Go||i===Wo||i===$o||i===Xo||i===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zr||i===Yo||i===jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zr)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bu||i===Zo||i===Jo||i===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class gd extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`;class P_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ci({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L_ extends Es{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,g=null;const _=new P_,p={},h=t.getContextAttributes();let x=null,y=null;const v=[],M=[],T=new ge;let C=null;const E=new rn;E.viewport=new ft;const b=new rn;b.viewport=new ft;const S=[E,b],R=new Yp;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=v[q];return se===void 0&&(se=new Ya,v[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=v[q];return se===void 0&&(se=new Ya,v[q]=se),se.getGripSpace()},this.getHand=function(q){let se=v[q];return se===void 0&&(se=new Ya,v[q]=se),se.getHandSpace()};function z(q){const se=M.indexOf(q.inputSource);if(se===-1)return;const ne=v[se];ne!==void 0&&(ne.update(q.inputSource,q.frame,c||a),ne.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let q=0;q<v.length;q++){const se=M[q];se!==null&&(M[q]=null,v[q].disconnect(se))}D=null,O=null,_.reset();for(const q in p)delete p[q];e.setRenderTarget(x),m=null,f=null,d=null,s=null,y=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),h.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,t)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,we=null,Se=null;h.depth&&(Se=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=h.stencil?Ks:Js,we=h.stencil?Zs:Ni);const Ue={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=d.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Fi(f.textureWidth,f.textureHeight,{format:xn,type:Cn,depthTexture:new Ju(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ne={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Fi(m.framebufferWidth,m.framebufferHeight,{format:xn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(q){for(let se=0;se<q.removed.length;se++){const ne=q.removed[se],we=M.indexOf(ne);we>=0&&(M[we]=null,v[we].disconnect(ne))}for(let se=0;se<q.added.length;se++){const ne=q.added[se];let we=M.indexOf(ne);if(we===-1){for(let Ue=0;Ue<v.length;Ue++)if(Ue>=M.length){M.push(ne),we=Ue;break}else if(M[Ue]===null){M[Ue]=ne,we=Ue;break}if(we===-1)break}const Se=v[we];Se&&Se.connect(ne)}}const N=new P,F=new P;function ee(q,se,ne){N.setFromMatrixPosition(se.matrixWorld),F.setFromMatrixPosition(ne.matrixWorld);const we=N.distanceTo(F),Se=se.projectionMatrix.elements,Ue=ne.projectionMatrix.elements,ct=Se[14]/(Se[10]-1),Ce=Se[14]/(Se[10]+1),I=(Se[9]+1)/Se[5],te=(Se[9]-1)/Se[5],K=(Se[8]-1)/Se[0],ae=(Ue[8]+1)/Ue[0],J=ct*K,ce=ct*ae,oe=we/(-K+ae),me=oe*-K;if(se.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(me),q.translateZ(oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Se[10]===-1)q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ve=ct+oe,ke=Ce+oe,L=J-me,w=ce+(we-me),V=I*Ce/ke*Ve,j=te*Ce/ke*Ve;q.projectionMatrix.makePerspective(L,w,V,j,Ve,ke),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Y(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let se=q.near,ne=q.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(ne=_.depthFar)),R.near=b.near=E.near=se,R.far=b.far=E.far=ne,(D!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,O=R.far),R.layers.mask=q.layers.mask|6,E.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;const we=q.parent,Se=R.cameras;Y(R,we);for(let Ue=0;Ue<Se.length;Ue++)Y(Se[Ue],we);Se.length===2?ee(R,E,b):R.projectionMatrix.copy(E.projectionMatrix),de(q,R,we)};function de(q,se,ne){ne===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Qs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(q){return p[q]};let X=null;function ye(q,se){if(u=se.getViewerPose(c||a),g=se,u!==null){const ne=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let we=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,we=!0);for(let Ce=0;Ce<ne.length;Ce++){const I=ne[Ce];let te=null;if(m!==null)te=m.getViewport(I);else{const ae=d.getViewSubImage(f,I);te=ae.viewport,Ce===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let K=S[Ce];K===void 0&&(K=new rn,K.layers.enable(Ce),K.viewport=new ft,S[Ce]=K),K.matrix.fromArray(I.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(I.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),Ce===0&&(R.matrix.copy(K.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),we===!0&&R.cameras.push(K)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Ce=d.getDepthInformation(ne[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(Ce,s.renderState)}if(Se&&Se.includes("camera-access")&&(e.state.unbindTexture(),d))for(let Ce=0;Ce<ne.length;Ce++){const I=ne[Ce].camera;if(I){let te=p[I];te||(te=new gd,p[I]=te);const K=d.getCameraImage(I);te.sourceTexture=K}}}for(let ne=0;ne<v.length;ne++){const we=M[ne],Se=v[ne];we!==null&&Se!==void 0&&Se.update(we,se,c||a)}X&&X(q,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const Ne=new dd;Ne.setAnimationLoop(ye),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}}const Mi=new wt,I_=new pt;function D_(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,qu(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,x,y,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,v)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,x,y):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Jt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Jt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const x=e.get(h),y=x.envMap,v=x.envMapRotation;y&&(p.envMap.value=y,Mi.copy(v),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),p.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(Mi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,x,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*x,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,x){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const x=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U_(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(g(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",p));const M=y.program;i.updateUBOMapping(x,M);const T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){const y=d();x.__bindingPointIndex=y;const v=n.createBuffer(),M=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=s[x.id],v=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){const E=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,S=E.length;b<S;b++){const R=E[b];if(m(R,T,b,M)===!0){const D=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let H=0;H<O.length;H++){const G=O[H],N=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,D+z,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,z),z+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,y,v,M){const T=x.value,C=y+"_"+v;if(M[C]===void 0)return typeof T=="number"||typeof T=="boolean"?M[C]=T:M[C]=T.clone(),!0;{const E=M[C];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return M[C]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(x){const y=x.uniforms;let v=0;const M=16;for(let C=0,E=y.length;C<E;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,R=b.length;S<R;S++){const D=b[S],O=Array.isArray(D.value)?D.value:[D.value];for(let z=0,H=O.length;z<H;z++){const G=O[z],N=_(G),F=v%M,ee=F%N.boundary,Y=F+ee;v+=ee,Y!==0&&M-Y<N.storage&&(v+=M-Y),D.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=N.storage}}}const T=v%M;return T>0&&(v+=M-T),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class N_{constructor(e={}){const{canvas:t=Uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=sn;let T=0,C=0,E=null,b=-1,S=null;const R=new ft,D=new ft;let O=null;const z=new Ke(0);let H=0,G=t.width,N=t.height,F=1,ee=null,Y=null;const de=new ft(0,0,G,N),X=new ft(0,0,G,N);let ye=!1;const Ne=new Tc;let q=!1,se=!1;const ne=new pt,we=new P,Se=new ft,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Ce(){return E===null?F:1}let I=i;function te(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mc}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ue,!1),I===null){const B="webgl2";if(I=te(B,A),I===null)throw te(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let K,ae,J,ce,oe,me,Ve,ke,L,w,V,j,re,Z,Pe,pe,Re,le,Q,_e,Oe,Ie,Me,Xe;function U(){K=new $g(I),K.init(),Ie=new A_(I,K),ae=new zg(I,K,e,Ie),J=new E_(I,K),ae.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),ce=new Yg(I),oe=new h_,me=new T_(I,K,J,oe,ae,Ie,ce),Ve=new kg(v),ke=new Wg(v),L=new em(I),Me=new Fg(I,L),w=new Xg(I,L,ce,Me),V=new Zg(I,w,L,ce),Q=new jg(I,ae,me),pe=new Bg(oe),j=new d_(v,Ve,ke,K,ae,Me,pe),re=new D_(v,oe),Z=new p_,Pe=new y_(K),le=new Ng(v,Ve,ke,J,V,m,l),Re=new S_(v,V,ae),Xe=new U_(I,ce,ae,J),_e=new Og(I,K,ce),Oe=new qg(I,K,ce),ce.programs=j.programs,v.capabilities=ae,v.extensions=K,v.properties=oe,v.renderLists=Z,v.shadowMap=Re,v.state=J,v.info=ce}U();const fe=new L_(v,I);this.xr=fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=K.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=K.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(G,N,!1))},this.getSize=function(A){return A.set(G,N)},this.setSize=function(A,B,W=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,N=B,t.width=Math.floor(A*F),t.height=Math.floor(B*F),W===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(G*F,N*F).floor()},this.setDrawingBufferSize=function(A,B,W){G=A,N=B,F=W,t.width=Math.floor(A*W),t.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,B,W,$){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,B,W,$),J.viewport(R.copy(de).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(X)},this.setScissor=function(A,B,W,$){A.isVector4?X.set(A.x,A.y,A.z,A.w):X.set(A,B,W,$),J.scissor(D.copy(X).multiplyScalar(F).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){J.setScissorTest(ye=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,W=!0){let $=0;if(A){let k=!1;if(E!==null){const he=E.texture.format;k=he===Mc||he===yc||he===xc}if(k){const he=E.texture.type,be=he===Cn||he===Ni||he===js||he===Zs||he===vc||he===_c,Le=le.getClearColor(),Ee=le.getClearAlpha(),Be=Le.r,He=Le.g,Fe=Le.b;be?(g[0]=Be,g[1]=He,g[2]=Fe,g[3]=Ee,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Be,_[1]=He,_[2]=Fe,_[3]=Ee,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}B&&($|=I.DEPTH_BUFFER_BIT),W&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),le.dispose(),Z.dispose(),Pe.dispose(),oe.dispose(),Ve.dispose(),ke.dispose(),V.dispose(),Me.dispose(),Xe.dispose(),j.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Sn),fe.removeEventListener("sessionend",Hc),pi.stop()};function ve(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const A=ce.autoReset,B=Re.enabled,W=Re.autoUpdate,$=Re.needsUpdate,k=Re.type;U(),ce.autoReset=A,Re.enabled=B,Re.autoUpdate=W,Re.needsUpdate=$,Re.type=k}function ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){const B=A.target;B.removeEventListener("dispose",ie),De(B)}function De(A){$e(A),oe.remove(A)}function $e(A){const B=oe.get(A).programs;B!==void 0&&(B.forEach(function(W){j.releaseProgram(W)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,$,k,he){B===null&&(B=Ue);const be=k.isMesh&&k.matrixWorld.determinant()<0,Le=Mh(A,B,W,$,k);J.setMaterial($,be);let Ee=W.index,Be=1;if($.wireframe===!0){if(Ee=w.getWireframeAttribute(W),Ee===void 0)return;Be=2}const He=W.drawRange,Fe=W.attributes.position;let Qe=He.start*Be,ut=(He.start+He.count)*Be;he!==null&&(Qe=Math.max(Qe,he.start*Be),ut=Math.min(ut,(he.start+he.count)*Be)),Ee!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,Ee.count)):Fe!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,Fe.count));const Rt=ut-Qe;if(Rt<0||Rt===1/0)return;Me.setup(k,$,Le,W,Ee);let vt,mt=_e;if(Ee!==null&&(vt=L.get(Ee),mt=Oe,mt.setIndex(vt)),k.isMesh)$.wireframe===!0?(J.setLineWidth($.wireframeLinewidth*Ce()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(k.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),J.setLineWidth(ze*Ce()),k.isLineSegments?mt.setMode(I.LINES):k.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else k.isPoints?mt.setMode(I.POINTS):k.isSprite&&mt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))mt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ze=k._multiDrawStarts,Et=k._multiDrawCounts,rt=k._multiDrawCount,Qt=Ee?L.get(Ee).bytesPerElement:1,ki=oe.get($).currentProgram.getUniforms();for(let en=0;en<rt;en++)ki.setValue(I,"_gl_DrawID",en),mt.render(ze[en]/Qt,Et[en])}else if(k.isInstancedMesh)mt.renderInstances(Qe,Rt,k.count);else if(W.isInstancedBufferGeometry){const ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,ze);mt.renderInstances(Qe,Rt,Et)}else mt.render(Qe,Rt)};function gt(A,B,W){A.transparent===!0&&A.side===fn&&A.forceSinglePass===!1?(A.side=Jt,A.needsUpdate=!0,gr(A,B,W),A.side=oi,A.needsUpdate=!0,gr(A,B,W),A.side=fn):gr(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),h=Pe.get(W),h.init(B),y.push(h),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),A!==W&&A.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),h.setupLights();const $=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const he=k.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){const Le=he[be];gt(Le,W,k),$.add(Le)}else gt(he,W,k),$.add(he)}),h=y.pop(),$},this.compileAsync=function(A,B,W=null){const $=this.compile(A,B,W);return new Promise(k=>{function he(){if($.forEach(function(be){oe.get(be).currentProgram.isReady()&&$.delete(be)}),$.size===0){k(A);return}setTimeout(he,10)}K.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let lt=null;function In(A){lt&&lt(A)}function Sn(){pi.stop()}function Hc(){pi.start()}const pi=new dd;pi.setAnimationLoop(In),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(A){lt=A,fe.setAnimationLoop(A),A===null?pi.stop():pi.start()},fe.addEventListener("sessionstart",Sn),fe.addEventListener("sessionend",Hc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(B),B=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,E),h=Pe.get(A,y.length),h.init(B),y.push(h),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ne.setFromProjectionMatrix(ne,Rn,B.reversedDepth),se=this.localClippingEnabled,q=pe.init(this.clippingPlanes,se),p=Z.get(A,x.length),p.init(),x.push(p),fe.enabled===!0&&fe.isPresenting===!0){const he=v.xr.getDepthSensingMesh();he!==null&&Sa(he,B,-1/0,v.sortObjects)}Sa(A,B,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ee,Y),ct=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ct&&le.addToRenderList(p,A),this.info.render.frame++,q===!0&&pe.beginShadows();const W=h.state.shadowsArray;Re.render(W,A,B),q===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,k=p.transmissive;if(h.setupLights(),B.isArrayCamera){const he=B.cameras;if(k.length>0)for(let be=0,Le=he.length;be<Le;be++){const Ee=he[be];Gc($,k,A,Ee)}ct&&le.render(A);for(let be=0,Le=he.length;be<Le;be++){const Ee=he[be];Vc(p,A,Ee,Ee.viewport)}}else k.length>0&&Gc($,k,A,B),ct&&le.render(A),Vc(p,A,B);E!==null&&C===0&&(me.updateMultisampleRenderTarget(E),me.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(v,A,B),Me.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(h=y[y.length-1],q===!0&&pe.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Sa(A,B,W,$){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)h.pushLight(A),A.castShadow&&h.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ne.intersectsSprite(A)){$&&Se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);const be=V.update(A),Le=A.material;Le.visible&&p.push(A,be,Le,W,Se.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ne.intersectsObject(A))){const be=V.update(A),Le=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Se.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Se.copy(be.boundingSphere.center)),Se.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(Le)){const Ee=be.groups;for(let Be=0,He=Ee.length;Be<He;Be++){const Fe=Ee[Be],Qe=Le[Fe.materialIndex];Qe&&Qe.visible&&p.push(A,be,Qe,W,Se.z,Fe)}}else Le.visible&&p.push(A,be,Le,W,Se.z,null)}}const he=A.children;for(let be=0,Le=he.length;be<Le;be++)Sa(he[be],B,W,$)}function Vc(A,B,W,$){const k=A.opaque,he=A.transmissive,be=A.transparent;h.setupLightsView(W),q===!0&&pe.setGlobalState(v.clippingPlanes,W),$&&J.viewport(R.copy($)),k.length>0&&mr(k,B,W),he.length>0&&mr(he,B,W),be.length>0&&mr(be,B,W),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Gc(A,B,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[$.id]===void 0&&(h.state.transmissionRenderTarget[$.id]=new Fi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?ur:Cn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const he=h.state.transmissionRenderTarget[$.id],be=$.viewport||R;he.setSize(be.z*v.transmissionResolutionScale,be.w*v.transmissionResolutionScale);const Le=v.getRenderTarget(),Ee=v.getActiveCubeFace(),Be=v.getActiveMipmapLevel();v.setRenderTarget(he),v.getClearColor(z),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),ct&&le.render(W);const He=v.toneMapping;v.toneMapping=ri;const Fe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),h.setupLightsView($),q===!0&&pe.setGlobalState(v.clippingPlanes,$),mr(A,W,$),me.updateMultisampleRenderTarget(he),me.updateRenderTargetMipmap(he),K.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ut=0,Rt=B.length;ut<Rt;ut++){const vt=B[ut],mt=vt.object,ze=vt.geometry,Et=vt.material,rt=vt.group;if(Et.side===fn&&mt.layers.test($.layers)){const Qt=Et.side;Et.side=Jt,Et.needsUpdate=!0,Wc(mt,W,$,ze,Et,rt),Et.side=Qt,Et.needsUpdate=!0,Qe=!0}}Qe===!0&&(me.updateMultisampleRenderTarget(he),me.updateRenderTargetMipmap(he))}v.setRenderTarget(Le,Ee,Be),v.setClearColor(z,H),Fe!==void 0&&($.viewport=Fe),v.toneMapping=He}function mr(A,B,W){const $=B.isScene===!0?B.overrideMaterial:null;for(let k=0,he=A.length;k<he;k++){const be=A[k],Le=be.object,Ee=be.geometry,Be=be.group;let He=be.material;He.allowOverride===!0&&$!==null&&(He=$),Le.layers.test(W.layers)&&Wc(Le,B,W,Ee,He,Be)}}function Wc(A,B,W,$,k,he){A.onBeforeRender(v,B,W,$,k,he),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(v,B,W,$,A,he),k.transparent===!0&&k.side===fn&&k.forceSinglePass===!1?(k.side=Jt,k.needsUpdate=!0,v.renderBufferDirect(W,B,$,k,A,he),k.side=oi,k.needsUpdate=!0,v.renderBufferDirect(W,B,$,k,A,he),k.side=fn):v.renderBufferDirect(W,B,$,k,A,he),A.onAfterRender(v,B,W,$,k,he)}function gr(A,B,W){B.isScene!==!0&&(B=Ue);const $=oe.get(A),k=h.state.lights,he=h.state.shadowsArray,be=k.state.version,Le=j.getParameters(A,k.state,he,B,W),Ee=j.getProgramCacheKey(Le);let Be=$.programs;$.environment=A.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(A.isMeshStandardMaterial?ke:Ve).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",ie),Be=new Map,$.programs=Be);let He=Be.get(Ee);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===be)return Xc(A,Le),He}else Le.uniforms=j.getUniforms(A),A.onBeforeCompile(Le,v),He=j.acquireProgram(Le,Ee),Be.set(Ee,He),$.uniforms=Le.uniforms;const Fe=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=pe.uniform),Xc(A,Le),$.needsLights=Sh(A),$.lightsStateVersion=be,$.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.lightProbe.value=k.state.probe,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.directionalShadowMap.value=k.state.directionalShadowMap,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotShadowMap.value=k.state.spotShadowMap,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMap.value=k.state.pointShadowMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function $c(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Jr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Xc(A,B){const W=oe.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Mh(A,B,W,$,k){B.isScene!==!0&&(B=Ue),me.resetTextureUnits();const he=B.fog,be=$.isMeshStandardMaterial?B.environment:null,Le=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:vs,Ee=($.isMeshStandardMaterial?ke:Ve).get($.envMap||be),Be=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Fe=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,ut=!!W.morphAttributes.color;let Rt=ri;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Rt=v.toneMapping);const vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=vt!==void 0?vt.length:0,ze=oe.get($),Et=h.state.lights;if(q===!0&&(se===!0||A!==S)){const $t=A===S&&$.id===b;pe.setState($,A,$t)}let rt=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Et.state.version||ze.outputColorSpace!==Le||k.isBatchedMesh&&ze.batching===!1||!k.isBatchedMesh&&ze.batching===!0||k.isBatchedMesh&&ze.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ze.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ze.instancing===!1||!k.isInstancedMesh&&ze.instancing===!0||k.isSkinnedMesh&&ze.skinning===!1||!k.isSkinnedMesh&&ze.skinning===!0||k.isInstancedMesh&&ze.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ze.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ze.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ze.instancingMorph===!1&&k.morphTexture!==null||ze.envMap!==Ee||$.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==pe.numPlanes||ze.numIntersection!==pe.numIntersection)||ze.vertexAlphas!==Be||ze.vertexTangents!==He||ze.morphTargets!==Fe||ze.morphNormals!==Qe||ze.morphColors!==ut||ze.toneMapping!==Rt||ze.morphTargetsCount!==mt)&&(rt=!0):(rt=!0,ze.__version=$.version);let Qt=ze.currentProgram;rt===!0&&(Qt=gr($,B,k));let ki=!1,en=!1,Cs=!1;const Tt=Qt.getUniforms(),on=ze.uniforms;if(J.useProgram(Qt.program)&&(ki=!0,en=!0,Cs=!0),$.id!==b&&(b=$.id,en=!0),ki||S!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",A.projectionMatrix),Tt.setValue(I,"viewMatrix",A.matrixWorldInverse);const jt=Tt.map.cameraPosition;jt!==void 0&&jt.setValue(I,we.setFromMatrixPosition(A.matrixWorld)),ae.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,en=!0,Cs=!0)}if(k.isSkinnedMesh){Tt.setOptional(I,k,"bindMatrix"),Tt.setOptional(I,k,"bindMatrixInverse");const $t=k.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Tt.setValue(I,"boneTexture",$t.boneTexture,me))}k.isBatchedMesh&&(Tt.setOptional(I,k,"batchingTexture"),Tt.setValue(I,"batchingTexture",k._matricesTexture,me),Tt.setOptional(I,k,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",k._indirectTexture,me),Tt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",k._colorsTexture,me));const cn=W.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Q.update(k,W,Qt),(en||ze.receiveShadow!==k.receiveShadow)&&(ze.receiveShadow=k.receiveShadow,Tt.setValue(I,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(on.envMap.value=Ee,on.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(on.envMapIntensity.value=B.environmentIntensity),en&&(Tt.setValue(I,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&bh(on,Cs),he&&$.fog===!0&&re.refreshFogUniforms(on,he),re.refreshMaterialUniforms(on,$,F,N,h.state.transmissionRenderTarget[A.id]),Jr.upload(I,$c(ze),on,me)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Jr.upload(I,$c(ze),on,me),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Tt.setValue(I,"center",k.center),Tt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Tt.setValue(I,"normalMatrix",k.normalMatrix),Tt.setValue(I,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const $t=$.uniformsGroups;for(let jt=0,wa=$t.length;jt<wa;jt++){const mi=$t[jt];Xe.update(mi,Qt),Xe.bind(mi,Qt)}}return Qt}function bh(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Sh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,B,W){const $=oe.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),oe.get(A.texture).__webglTexture=B,oe.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const W=oe.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const wh=I.createFramebuffer();this.setRenderTarget=function(A,B=0,W=0){E=A,T=B,C=W;let $=!0,k=null,he=!1,be=!1;if(A){const Ee=oe.get(A);if(Ee.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Ee.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(Ee.__hasExternalTextures)me.rebindTextures(A,oe.get(A.texture).__webglTexture,oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Fe=A.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&oe.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}const Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(be=!0);const He=oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[B])?k=He[B][W]:k=He[B],he=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?k=oe.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?k=He[W]:k=He,R.copy(A.viewport),D.copy(A.scissor),O=A.scissorTest}else R.copy(de).multiplyScalar(F).floor(),D.copy(X).multiplyScalar(F).floor(),O=ye;if(W!==0&&(k=wh),J.bindFramebuffer(I.FRAMEBUFFER,k)&&$&&J.drawBuffers(A,k),J.viewport(R),J.scissor(D),J.setScissorTest(O),he){const Ee=oe.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,W)}else if(be){const Ee=B;for(let Be=0;Be<A.textures.length;Be++){const He=oe.get(A.textures[Be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Be,He.__webglTexture,W,Ee)}}else if(A!==null&&W!==0){const Ee=oe.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(A,B,W,$,k,he,be,Le=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){J.bindFramebuffer(I.FRAMEBUFFER,Ee);try{const Be=A.textures[Le],He=Be.format,Fe=Be.type;if(!ae.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-$&&W>=0&&W<=A.height-k&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le),I.readPixels(B,W,$,k,Ie.convert(He),Ie.convert(Fe),he))}finally{const Be=E!==null?oe.get(E).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,$,k,he,be,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee)if(B>=0&&B<=A.width-$&&W>=0&&W<=A.height-k){J.bindFramebuffer(I.FRAMEBUFFER,Ee);const Be=A.textures[Le],He=Be.format,Fe=Be.type;if(!ae.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,he.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le),I.readPixels(B,W,$,k,Ie.convert(He),Ie.convert(Fe),0);const ut=E!==null?oe.get(E).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,ut);const Rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nf(I,Rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,he),I.deleteBuffer(Qe),I.deleteSync(Rt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,W=0){const $=Math.pow(2,-W),k=Math.floor(A.image.width*$),he=Math.floor(A.image.height*$),be=B!==null?B.x:0,Le=B!==null?B.y:0;me.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,be,Le,k,he),J.unbindTexture()};const Eh=I.createFramebuffer(),Th=I.createFramebuffer();this.copyTextureToTexture=function(A,B,W=null,$=null,k=0,he=null){he===null&&(k!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=k,k=0):he=0);let be,Le,Ee,Be,He,Fe,Qe,ut,Rt;const vt=A.isCompressedTexture?A.mipmaps[he]:A.image;if(W!==null)be=W.max.x-W.min.x,Le=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,He=W.min.y,Fe=W.isBox3?W.min.z:0;else{const cn=Math.pow(2,-k);be=Math.floor(vt.width*cn),Le=Math.floor(vt.height*cn),A.isDataArrayTexture?Ee=vt.depth:A.isData3DTexture?Ee=Math.floor(vt.depth*cn):Ee=1,Be=0,He=0,Fe=0}$!==null?(Qe=$.x,ut=$.y,Rt=$.z):(Qe=0,ut=0,Rt=0);const mt=Ie.convert(B.format),ze=Ie.convert(B.type);let Et;B.isData3DTexture?(me.setTexture3D(B,0),Et=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(me.setTexture2DArray(B,0),Et=I.TEXTURE_2D_ARRAY):(me.setTexture2D(B,0),Et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const rt=I.getParameter(I.UNPACK_ROW_LENGTH),Qt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ki=I.getParameter(I.UNPACK_SKIP_PIXELS),en=I.getParameter(I.UNPACK_SKIP_ROWS),Cs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Be),I.pixelStorei(I.UNPACK_SKIP_ROWS,He),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);const Tt=A.isDataArrayTexture||A.isData3DTexture,on=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const cn=oe.get(A),$t=oe.get(B),jt=oe.get(cn.__renderTarget),wa=oe.get($t.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,jt.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let mi=0;mi<Ee;mi++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,oe.get(A).__webglTexture,k,Fe+mi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,oe.get(B).__webglTexture,he,Rt+mi)),I.blitFramebuffer(Be,He,be,Le,Qe,ut,be,Le,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||oe.has(A)){const cn=oe.get(A),$t=oe.get(B);J.bindFramebuffer(I.READ_FRAMEBUFFER,Eh),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,Th);for(let jt=0;jt<Ee;jt++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,k,Fe+jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,k),on?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$t.__webglTexture,he,Rt+jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$t.__webglTexture,he),k!==0?I.blitFramebuffer(Be,He,be,Le,Qe,ut,be,Le,I.COLOR_BUFFER_BIT,I.NEAREST):on?I.copyTexSubImage3D(Et,he,Qe,ut,Rt+jt,Be,He,be,Le):I.copyTexSubImage2D(Et,he,Qe,ut,Be,He,be,Le);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Et,he,Qe,ut,Rt,be,Le,Ee,mt,ze,vt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Et,he,Qe,ut,Rt,be,Le,Ee,mt,vt.data):I.texSubImage3D(Et,he,Qe,ut,Rt,be,Le,Ee,mt,ze,vt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,he,Qe,ut,be,Le,mt,ze,vt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,he,Qe,ut,vt.width,vt.height,mt,vt.data):I.texSubImage2D(I.TEXTURE_2D,he,Qe,ut,be,Le,mt,ze,vt);I.pixelStorei(I.UNPACK_ROW_LENGTH,rt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ki),I.pixelStorei(I.UNPACK_SKIP_ROWS,en),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Cs),he===0&&B.generateMipmaps&&I.generateMipmap(Et),J.unbindTexture()},this.copyTextureToTexture3D=function(A,B,W=null,$=null,k=0){return us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,W,$,k)},this.initRenderTarget=function(A){oe.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){T=0,C=0,E=null,J.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const ni=(n,e,t,i,s,r)=>({name:n,action:e,next:t,opportunities:1,directDamagePercent:i,movement:s,color:r}),F_={shieldCharger:{initial:"guard",guardBreak:{pressure:18,hits:3},phases:{guard:ni("방어","guard","windup",60,1.5,7714798),windup:ni("돌진 준비","charge","recovery",140,5,16753487),recovery:ni("회복","recover","guard",130,0,8119486)}},frenzied:{initial:"windup",phases:{windup:ni("광란 준비","frenzy","recovery",150,3.5,16744543),recovery:ni("회복","recover","windup",125,0,8119486)}},disruptor:{initial:"prepare",phases:{prepare:ni("교란 준비","prepareDisruption","disruption",100,1.7,13870591),disruption:ni("교란 직전","disrupt","recovery",120,0,16753487),recovery:ni("회복","recover","prepare",120,0,8119486)}}},vd={p220:{id:"p220",name:"P220",role:"기본 탄약으로도 안정적인 범용 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:6,firepowerAdjustment:0,ratings:{magazine:"●●○",firepower:"●●●",difficulty:"●"}},m1911:{id:"m1911",name:"M1911 9mm",role:"4발 탄창과 같은 계열의 연속 사격",trait:"familyChain",traitLabel:"같은 계열 연속 탄 · 주효과 +1",traitDetail:"직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:-1,ratings:{magazine:"●●●",firepower:"●●",difficulty:"●●"}},desertEagle:{id:"desertEagle",name:"데저트 이글",role:"고화력 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:1,ratings:{magazine:"●●○",firepower:"●●●●",difficulty:"●●●"}},m500:{id:"m500",name:"S&W M500",role:"4발 고정 · 강한 한 발과 실린더 도박",trait:"cylinder",traitLabel:"실린더 회전 · 첫 탄 주효과 +50%",traitDetail:"장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.",baseMagazineCapacity:4,maximumMagazineCapacity:4,firepowerAdjustment:2,ratings:{magazine:"●●",firepower:"●●●●●",difficulty:"●●●●"}}},su=Object.keys(vd),ru=["common","advanced","rare","epic"],O_={common:"일반",advanced:"고급",rare:"희귀",epic:"영웅"},z_={common:65,advanced:35,rare:0,epic:0},jn=["barrel","muzzle","magazine","optic","rail","grip"],ys={barrel:"총열",muzzle:"총구",magazine:"탄창",optic:"조준 장치",rail:"전술 레일",grip:"손잡이"};function Ct(n,e,t,i,s,r,...a){return{id:n,englishName:e,name:t,slot:i,rarity:s,summary:r,modifiers:a,compatibleWeapons:i==="magazine"?su.filter(o=>o!=="m500"):su}}const bt={extendedBarrel:Ct("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","단일 직접 타격 기본 피해 +3",{kind:"baseDamage",condition:"single",value:3}),matchBarrel:Ct("matchBarrel","Match Barrel","정밀 총열","barrel","advanced","다단 직접 타격의 2타부터 기본 피해 +2",{kind:"baseDamage",condition:"afterFirst",value:2}),heavyBarrel:Ct("heavyBarrel","Heavy Barrel","중량 총열","barrel","advanced","다단 직접 타격의 첫 타격 −2, 마지막 타격 +4",{kind:"baseDamage",condition:"firstMulti",value:-2},{kind:"baseDamage",condition:"lastMulti",value:4}),compensator:Ct("compensator","Compensator","보정기","muzzle","common","턴 종료 시 열 손실 1 감소",{kind:"cooling",value:-1}),muzzleBrake:Ct("muzzleBrake","Muzzle Brake","제동기","muzzle","advanced","매 턴 두 번째와 네 번째 발사 시 열 +1",{kind:"heatOnShot",positions:[2,4],value:1}),linearCompensator:Ct("linearCompensator","Linear Compensator","선형 보정기","muzzle","advanced","전투 첫 발사 직전 열 +3",{kind:"openingHeat",value:3}),extendedMagazine:Ct("extendedMagazine","Extended Magazine","확장 탄창","magazine","common","탄창 용량 +1",{kind:"capacity",value:1}),extraPowerSpringMagazine:Ct("extraPowerSpringMagazine","Extra-Power Spring Magazine","강화 스프링 탄창","magazine","advanced","양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6",{kind:"baseDamage",condition:"matchingEnds",value:6}),lightweightMagazine:Ct("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","탄창 3칸 · 양 끝 탄의 첫 타격 +6",{kind:"setCapacity",value:3},{kind:"baseDamage",condition:"edge",value:6}),reflexSight:Ct("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","매 턴 각 적에게 가하는 첫 직접 타격 +4",{kind:"baseDamage",condition:"firstAgainst",value:4}),pistolScope:Ct("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3",{kind:"baseDamage",condition:"repeatedTarget",threshold:3,value:3}),microRedDot:Ct("microRedDot","Micro Red Dot","마이크로 레드닷","optic","common","남은 체력 50% 이하 표적에 첫 타격 +3",{kind:"baseDamage",condition:"lowHealth",threshold:50,value:3}),adjustableIronSight:Ct("adjustableIronSight","Adjustable Iron Sight","조절식 가늠자","optic","common","남은 체력 80% 이상 표적에 첫 타격 +4",{kind:"baseDamage",condition:"highHealth",threshold:80,value:4}),laserSight:Ct("laserSight","Laser Sight","레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalLight:Ct("tacticalLight","Tactical Light","전술 조명","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Ct("laserLightModule","Laser-Light Module","레이저·조명 모듈","rail","advanced","취약한 적에게 발동한 충격 전이율 +20%p",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Ct("infraredAimingModule","Infrared Aiming Module","적외선 조준 모듈","rail","advanced","기폭 후 폭발치 소모율 −10%p",{kind:"explosionConsumptionPercent",value:-10}),texturedGrip:Ct("texturedGrip","Textured Grip","텍스처 그립","grip","common","직전과 같은 탄종이면 첫 타격 +3",{kind:"baseDamage",condition:"consecutive",value:3}),ergonomicGrip:Ct("ergonomicGrip","Ergonomic Grip","인체공학 그립","grip","advanced","후속탄의 직전 피해 계승률 +15%p",{kind:"inheritancePercent",value:15}),rubberGrip:Ct("rubberGrip","Rubber Grip","고무 그립","grip","common","앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4",{kind:"baseDamage",condition:"alternating",value:4}),slimGrip:Ct("slimGrip","Slim Grip","슬림 그립","grip","common","상태만 부여한 탄 다음 탄의 첫 타격 +5",{kind:"baseDamage",condition:"afterStatus",value:5})},xa=Object.keys(bt),hi=(n,e,t)=>{if(!Object.hasOwn(bt,n))return!1;const i=bt[n];return i.compatibleWeapons.includes(e)&&(!t||i.slot===t)},_d=()=>({disabledSlots:{}}),xd=(n,e=_d(),t="p220")=>jn.flatMap(i=>{const s=n[i];return s&&hi(s,t,i)&&!e.disabledSlots[i]?[s]:[]}),Xn=(n,e=_d(),t="p220")=>{const i=vd[t],r=xd(n,e,t).flatMap(a=>bt[a].modifiers).reduce((a,o)=>o.kind==="setCapacity"?o.value:o.kind==="capacity"?a+o.value:a,i.baseMagazineCapacity);return Math.max(1,Math.min(i.maximumMagazineCapacity,r))},B_=n=>n.behavior?F_[n.behavior.archetype].phases[n.behavior.phase]:void 0,k_={ball:"Ball Round",hollowPoint:"Hollow Point",lowRecoil:"Low-Recoil Round",plusP:"+P Round",relay:"Relay Round",frangible:"Frangible Round",suppression:"Suppression Round",execution:"Execution Round",kickback:"Kickback Round",laceration:"Laceration Round",retreat:"Retreat Round",advance:"Advance Round",mimic:"Mimic Round",explosive:"Explosive Round",highExplosive:"High-Explosive Round",stickyCharge:"Sticky Charge Round",incendiary:"Incendiary Round",highHeat:"High-Heat Round",lowHeat:"Low-Heat Round",accelerant:"Accelerant Round",ignition:"Ignition Round",kindling:"Kindling Round",wounding:"Wounding Round",serrated:"Serrated Round",retreatCutter:"Retreat Cutter",rupture:"Rupture Round",deepCut:"Deep-Cut Round",reopening:"Reopening Round",scar:"Scar Round",flatNose:"Flat Nose",heavy:"Heavy Round",reducedImpact:"Reduced-Impact Round",hammer:"Hammer Round",impactRelay:"Impact Relay Round",resonance:"Resonance Round",alternator:"Alternator Round",bridge:"Bridge Round",afterimage:"Afterimage Round",opening:"Opening Round",finisher:"Finisher Round",core:"Core Round",crosslink:"Crosslink Round",mosaic:"Mosaic Round",focus:"Focus Round",lightLoad:"Light-Load Round",mirror:"Mirror Round"},au={ball:{family:"HEALTH",primaryPayload:"firepower"},hollowPoint:{family:"HEALTH",primaryPayload:"firepower"},lowRecoil:{family:"HEALTH",primaryPayload:"firepower"},plusP:{family:"HEALTH",primaryPayload:"firepower"},relay:{family:"HEALTH",primaryPayload:"firepower"},frangible:{family:"HEALTH",primaryPayload:"firepower"},suppression:{family:"HEALTH",primaryPayload:"firepower"},execution:{family:"HEALTH",primaryPayload:"firepower"},kickback:{family:"HEALTH",primaryPayload:"firepower"},laceration:{family:"HEALTH",primaryPayload:"firepower"},retreat:{family:"HEALTH",primaryPayload:"firepower"},advance:{family:"HEALTH",primaryPayload:"firepower"},wounding:{family:"WOUND",primaryPayload:"wound"},serrated:{family:"WOUND",primaryPayload:"wound"},retreatCutter:{family:"WOUND",primaryPayload:"wound"},rupture:{family:"WOUND",primaryPayload:"wound"},deepCut:{family:"WOUND",primaryPayload:"wound"},reopening:{family:"WOUND",primaryPayload:"wound"},scar:{family:"WOUND",primaryPayload:"wound"},explosive:{family:"EXPLOSION",primaryPayload:"explosive"},highExplosive:{family:"EXPLOSION",primaryPayload:"explosive"},stickyCharge:{family:"EXPLOSION",primaryPayload:"explosive"},flatNose:{family:"IMPACT",primaryPayload:"actionShock"},reducedImpact:{family:"IMPACT",primaryPayload:"actionShock"},hammer:{family:"IMPACT",primaryPayload:"actionShock"},impactRelay:{family:"IMPACT",primaryPayload:"actionShock"},resonance:{family:"IMPACT",primaryPayload:"actionShock"},heavy:{family:"IMPACT",primaryPayload:"actionShock"},incendiary:{family:"BURN",primaryPayload:"burn"},highHeat:{family:"BURN",primaryPayload:"burn"},lowHeat:{family:"BURN",primaryPayload:"burn"},accelerant:{family:"BURN",primaryPayload:"burn"},ignition:{family:"BURN",primaryPayload:"burn"},kindling:{family:"BURN",primaryPayload:"firepower"},mimic:{family:"HEALTH",primaryPayload:"firepower"},alternator:{family:"HEALTH",primaryPayload:"firepower"},bridge:{family:"HEALTH",primaryPayload:"firepower"},afterimage:{family:"HEALTH",primaryPayload:"firepower"},opening:{family:"HEALTH",primaryPayload:"firepower"},finisher:{family:"HEALTH",primaryPayload:"firepower"},core:{family:"HEALTH",primaryPayload:"firepower"},crosslink:{family:"HEALTH",primaryPayload:"firepower"},mosaic:{family:"HEALTH",primaryPayload:"firepower"},focus:{family:"HEALTH",primaryPayload:"firepower"},lightLoad:{family:"HEALTH",primaryPayload:"firepower"},mirror:{family:"HEALTH",primaryPayload:"firepower"}},Ge=(n,e,t,i,s,r,a,o=0,l=0,c=1,u={})=>({...au[n],primaryEffects:[au[n].primaryPayload],category:u.rules?.some(d=>d.layer==="magazine")?"layout":u.rules?.length?"sequence":"direct",layers:["enemy",...new Set(u.rules?.map(d=>d.layer)??[])],rules:[],id:n,name:e,englishName:k_[n],shortName:t,role:i,rarity:"common",tags:s,color:r,cssColor:`#${r.toString(16).padStart(6,"0")}`,firepower:a,wound:o,explosive:0,burn:0,burnDamage:0,actionShock:l,recoil:c,...u}),St={ball:Ge("ball","표준탄","표준탄","기준 체력 피해",["health"],14206626,5,0,0,1,{supply:"infinite"}),hollowPoint:Ge("hollowPoint","중공탄","중공탄","현재 체력 10당 피해 +1, 최대 +3",["health"],16747681,3,0,0,1,{healthScale:{divisor:10,cap:3}}),lowRecoil:Ge("lowRecoil","저반동탄","저반동","기본 화력 3",["health"],10733262,3,0,0,0),plusP:Ge("plusP","고압탄","고압탄","높은 피해 · 반동 3",["health"],15310949,8,0,0,3),relay:Ge("relay","연계탄","연계탄","바로 다음 탄 화력 +4",["health"],13613550,2,0,0,0,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"firepower",mode:"add",amount:4}}]}),frangible:Ge("frangible","파쇄탄","파쇄","취약한 적에게 피해 +2",["health"],15833773,4,0,0,1,{vulnerableBonus:2}),suppression:Ge("suppression","제압탄","제압","충격으로 다음 행동이 중단될 적에게 피해 +3",["health"],9221324,3,0,0,1,{suppressedBonus:3}),execution:Ge("execution","처형탄","처형","체력 30% 이하 적에게 피해 +4",["health"],15104119,3,0,0,1,{execution:{percent:30,bonus:4}}),kickback:Ge("kickback","반동탄","반동탄","기본 화력 2",["health"],16168813,2,0,0,0),laceration:Ge("laceration","열상탄","열상","기본 화력 5 · 취약 대상 체력 피해 +100%",["health"],15038874,5,0,0,1,{vulnerableDamagePercentBonus:50}),retreat:Ge("retreat","후퇴탄","후퇴","현재 거리에서 사격 후 2m 후퇴",["health"],10274978,3,0,0,1,{moveAfter:2}),advance:Ge("advance","돌진탄","돌진탄","2m 전진한 거리에서 강한 사격",["health"],14982003,6,0,0,2,{moveBefore:-2}),wounding:Ge("wounding","절개탄","절개탄","피해 2 · 상처 +3 · 임계치 도달 시 취약",["wound"],14977961,2,3),serrated:Ge("serrated","톱니탄","톱니","피해 2 · 상처 +5 · 반동 3",["wound"],13593229,2,5,0,3),retreatCutter:Ge("retreatCutter","후퇴 절개탄","후퇴 절개","피해 1 · 상처 +2 · 사격 후 2m 후퇴",["wound"],10714012,1,2,0,1,{moveAfter:2}),rupture:Ge("rupture","파열탄","파열탄","이 탄으로 취약 발동 시 추가 피해 4",["wound"],13920653,2,3,0,1,{vulnerableTriggerDamage:4}),deepCut:Ge("deepCut","심부 절개탄","심부 절개","이 탄으로 취약 발동 시 지속시간 +1턴",["wound"],11823772,2,3,0,1,{vulnerableExtraTurns:1}),reopening:Ge("reopening","재개방탄","재개방탄","사격 시작 시 취약 상태인 표적에게 상처 +3",["wound"],15833275,2,3,0,1,{vulnerableWoundBonus:3}),scar:Ge("scar","흉터탄","흉터탄","이 탄으로 취약 발동 시 초과분에 더해 상처 최대 2 보존 · 임계치 미만 유지",["wound"],12226206,2,3,0,1,{woundRetention:2}),explosive:Ge("explosive","폭발탄","폭발탄","폭발 +2 · 충격 탄약 명중 시 전량 기폭",["explosive"],16753485,3,0,0,1,{explosive:2}),highExplosive:Ge("highExplosive","고폭탄","고폭탄","폭발 +3 · 높은 화력과 반동 · 충격 탄약으로 기폭",["explosive"],16740669,4,0,0,3,{explosive:3}),stickyCharge:Ge("stickyCharge","접착폭약탄","접착폭약탄","폭발 +4 · 낮은 화력 · 충격 탄약으로 기폭",["explosive"],16764259,1,0,0,2,{explosive:4}),flatNose:Ge("flatNose","평두탄","평두","충격 +4",["impact"],7399122,1,0,4),reducedImpact:Ge("reducedImpact","저충격탄","저충격탄","충격 +2 · 반동 없음",["impact"],11000015,1,0,2,0),hammer:Ge("hammer","강타탄","강타탄","충격 +6 · 반동 3",["impact"],4834483,1,0,6,3),impactRelay:Ge("impactRelay","연쇄충격탄","연쇄충격","바로 다음 탄 충격 +3 · 충격 없는 탄도 적용",["impact"],8635903,1,0,1,1,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"actionShock",mode:"add",amount:3}}]}),resonance:Ge("resonance","충격증폭탄","충격증폭탄","충격 +2 · 현재 충격 2당 추가 +1, 추가 최대 +4",["impact"],11319295,1,0,2,1,{shockScale:{divisor:2,cap:4}}),heavy:Ge("heavy","중량탄","중량","피해 3 · 충격 +2 · 반동 2",["impact","health"],13145599,3,0,2,2,{primaryEffects:["firepower","actionShock"]}),incendiary:Ge("incendiary","소이탄","소이탄","일반 화상 피해",["burn"],16750927,3,0,0,1,{burn:8,burnDamage:2}),highHeat:Ge("highHeat","고열탄","고열탄","고반동 강한 화상 피해",["burn"],16737086,2,0,0,3,{rarity:"uncommon",burn:12,burnDamage:3}),lowHeat:Ge("lowHeat","저열탄","저열탄","저반동 약한 화상 피해",["burn"],16761981,2,0,0,0,{burn:4,burnDamage:1}),accelerant:Ge("accelerant","연소촉진탄","연소촉진","바로 다음 탄 화상 축적 +50% · 소수점 버림",["burn"],15382622,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"burn",mode:"percent",amount:50}}]}),ignition:Ge("ignition","점화탄","점화탄","낮은 피해, 누적 화상이 높을수록 강한 화상 피해",["burn"],16091223,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,burnScalePercent:50}),kindling:Ge("kindling","발화탄","발화탄","점화 상태 추가 피해",["burn"],16765048,3,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,ignitedBonus:3}),mimic:Ge("mimic","복사탄","복사탄","직전 탄의 계산된 주효과를 100% 복사 · 첫 발은 효과 없음",["health"],13087214,0,0,0,1,{rarity:"uncommon",rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"copyPrevious",percent:100}}]}),alternator:Ge("alternator","교차탄","교차탄","직전 탄과 다른 계열이면 화력 +4",["health"],9551836,2,0,0,1,{rules:[{layer:"ammo",condition:{type:"previousFamily",relation:"different"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),bridge:Ge("bridge","매개탄","매개탄","직전·다음 탄의 계열이 다르면 다음 탄 주효과 +50% · 소수점 버림",["health"],11385817,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"bridgeDifferent"},action:{type:"next",target:"primary",mode:"percent",amount:50}}]}),afterimage:Ge("afterimage","잔향탄","잔향탄","화력 1 + 직전 탄 주효과 50% 재발동 · 소수점 버림",["health"],11904713,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"replayPrevious",percent:50}}]}),opening:Ge("opening","초탄","초탄","첫 장전 칸이면 화력 +3",["health"],15454101,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"first"},action:{type:"self",target:"primary",mode:"add",amount:3}}]}),finisher:Ge("finisher","종결탄","종결탄","마지막 장전 칸이면 화력 +4",["health"],15314574,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"last"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),core:Ge("core","중심탄","중심탄","첫·마지막 장전 칸이 아니면 화력 +2",["health"],13551781,4,0,0,1,{rules:[{layer:"magazine",condition:{type:"interior"},action:{type:"self",target:"primary",mode:"add",amount:2}}]}),crosslink:Ge("crosslink","교차배열탄","교차배열","양옆 장전 탄의 계열이 다르면 화력 +4",["health"],9360063,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"adjacentDifferent"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),mosaic:Ge("mosaic","혼합탄","혼합탄","장전 계열 수 −1만큼 화력 증가 · 최대 +4",["health"],13673683,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"familyDiversity"},scaleBy:"extraFamilies",action:{type:"self",target:"primary",mode:"add",amount:1}}]}),focus:Ge("focus","집중탄","집중탄","모든 장전 탄이 같은 계열이면 화력 +4",["health"],11452129,2,0,0,1,{rules:[{layer:"magazine",condition:{type:"monoFamily"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),lightLoad:Ge("lightLoad","경량장전탄","경량장전","빈 칸마다 화력 +2 · 장탄수를 줄일수록 강화",["health"],12112828,4,0,0,0,{rules:[{layer:"magazine",condition:{type:"emptySlots"},scaleBy:"emptySlots",action:{type:"self",target:"primary",mode:"add",amount:2}}]}),mirror:Ge("mirror","대칭탄","대칭탄","장전 순서 반대편 탄이 같은 계열이면 화력 +3 · 자기 자신 제외",["health"],11194074,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"symmetricSame"},action:{type:"self",target:"primary",mode:"add",amount:3}}]})},yd={muted:!1,volume:.65},H_=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:yd.volume));class V_{context;masterGain;preferences={...yd};active=!0;activityRevision=0;unavailable=!1;prepare(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();e&&this.resumeContext(e)}setPreferences(e){this.preferences={muted:e.muted,volume:H_(e.volume)},this.applyMasterGain()}setActive(e){this.active=e;const t=++this.activityRevision,i=this.context;i&&(e?!this.preferences.muted&&this.preferences.volume>0&&this.resumeContext(i):(this.applyMasterGain(!0),i.state==="running"&&i.suspend().then(()=>{this.active&&t!==this.activityRevision&&this.resumeContext(i)}).catch(()=>{})))}insertRound(e,t){this.tone(430+St[e].wound*16+t*18,.045,.045,"square"),this.tone(180,.028,.025,"triangle",.022)}magazineSeat(){this.noise(.055,.05,760),this.tone(145,.07,.08,"square"),this.tone(520,.035,.035,"triangle",.045)}magazineRelease(){this.tone(185,.04,.05,"square"),this.noise(.075,.035,620,.025)}slidePull(){this.noise(.13,.035,980),this.tone(165,.1,.04,"sawtooth")}slideRelease(){this.noise(.045,.06,1250),this.tone(245,.055,.075,"square"),this.tone(720,.025,.028,"triangle",.025)}shot(e){const t=St[e];this.noise(t.recoil>=3?.16:.12,t.recoil>=3?.16:.135,t.actionShock>0?1800:1250),this.tone(108-t.recoil*10,.11,.09,"sawtooth"),t.actionShock>0&&this.tone(880,.055,.025,"sine",.015)}explosion(){this.noise(.3,.18,550),this.tone(70,.24,.12,"sine")}impact(e){St[e].recoil>=3?(this.noise(.09,.065,2100),this.tone(285,.06,.035,"square")):this.tone(St[e].actionShock>0?390:310,.045,.035,"triangle")}growl(){this.tone(72,.18,.024,"sawtooth")}death(){this.noise(.24,.04,480),this.tone(105,.35,.045,"sawtooth"),this.tone(62,.42,.035,"square",.13)}getContext(){if(!(this.unavailable||typeof AudioContext>"u"))try{return this.context??=new AudioContext,this.masterGain||(this.masterGain=this.context.createGain(),this.masterGain.connect(this.context.destination)),this.applyMasterGain(!0),this.context}catch{this.unavailable=!0;return}}tone(e,t,i,s,r=0){const a=this.getPlayableContext();if(!a)return;const o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=s,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(40,e*.72),o+t),c.gain.setValueAtTime(Math.max(i,.001),o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c).connect(this.masterGain),l.start(o),l.stop(o+t)}noise(e,t,i,s=0){const r=this.getPlayableContext();if(!r)return;const a=Math.max(1,Math.floor(r.sampleRate*e)),o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let f=0;f<a;f+=1)l[f]=(Math.random()*2-1)*Math.pow(1-f/a,2.4);const c=r.createBufferSource(),u=r.createBiquadFilter(),d=r.createGain();u.type="lowpass",u.frequency.value=i,d.gain.value=t,c.buffer=o,c.connect(u).connect(d).connect(this.masterGain),c.start(r.currentTime+s)}getPlayableContext(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();if(!(!e||e.state!=="running"))return e}applyMasterGain(e=!1){if(!this.masterGain||!this.context)return;const t=this.active&&!this.preferences.muted?this.preferences.volume:0,i=this.context.currentTime;this.masterGain.gain.cancelScheduledValues(i),e?this.masterGain.gain.setValueAtTime(t,i):this.masterGain.gain.setTargetAtTime(t,i,.025)}resumeContext(e){!this.active||this.preferences.muted||this.preferences.volume===0||e.state!=="suspended"||e.resume().then(()=>this.applyMasterGain()).catch(()=>{})}}const G_=.5,W_=2,$_={speed:1},X_=n=>Math.min(W_,Math.max(G_,Number.isFinite(n)?n:$_.speed)),dt={weaponReloadTransition:280,magazinePresent:210,roundInsert:210,roundSettle:55,magazineInspectMove:240,magazineInspectHold:560,magazineApproach:360,magazineSeat:210,magazineSeatingPause:90,slidePull:180,slideHold:65,slideRelease:135,chamberCheckMove:150,chamberCheckHold:105,chamberCheckReturn:170,roughAim:280,preciseAim:220,shotTravel:185,shotSettle:120,reacquireBase:170,reacquirePerRecoil:45,hitReaction:145,impact:170,magazineRelease:95,magazineDiscard:360,advance:600,death:650,spawn:480},zn={magazineApproachDistance:.72,slideTravel:.34,chamberCheckSlideTravel:.04,weaponRecoil:.19,cameraShake:.032,hitLean:.11},Ot={smokePoolSize:6,smokeLifetime:900,smokeInitialScale:.15,smokeExpansion:1.05,smokeInitialOpacity:.5,smokeFadeDelay:.2,smokeMuzzleOffset:.16,smokeForwardSpeed:.42,smokeUpSpeed:.38,smokeOutwardSpeed:.16,casingPoolSize:6,casingLifetime:950,casingScale:.78,casingGravity:2.8,casingUpSpeed:1.05,casingOutwardSpeed:1.2},q_={interpolationSpeed:9,tintColor:16738120,emissiveColor:16730140,maxEmissiveIntensity:1.1,stops:[[0,0,0],[25,.22,.08],[50,.4,.23],[100,.64,.56],[150,.8,1]]},Y_=n=>{if(!Number.isFinite(n)||n<0)throw new Error("재조준 시간에는 0 이상의 연출 강도이 필요합니다.");return Math.round(dt.reacquireBase+n*dt.reacquirePerRecoil)},ts={portraitMaxWidth:600,portraitMinAspectRatio:1.2,tabletPortraitMaxWidth:900,tabletLandscapeMaxWidth:1220,tabletLandscapeMinHeight:650,compactLandscapeMaxHeight:500},Md=(n,e)=>{const t=Math.max(n,1),i=Math.max(e,1),s=t>i;return t<=ts.portraitMaxWidth&&i/t>=ts.portraitMinAspectRatio?"portrait":i<=ts.compactLandscapeMaxHeight&&s?"compact-landscape":!s&&t<=ts.tabletPortraitMaxWidth?"tablet-portrait":s&&t<=ts.tabletLandscapeMaxWidth&&i>=ts.tabletLandscapeMinHeight?"tablet-landscape":"desktop"},j_=()=>({width:window.visualViewport?.width??window.innerWidth,height:window.visualViewport?.height??window.innerHeight}),bd={weaponRest:{x:.66,y:.92},weaponInsertion:{x:.65,y:.92},weaponAim:{x:.66,y:.92},magazineLoad:{x:.32,y:.92},magazineInspect:{x:.35,y:.92}},Z_=(n,e,t)=>{const i=t.x*2-1,s=1-t.y*2,r=new pt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,a=r[0]-i*r[3],o=r[4]-i*r[7],l=(r[8]-i*r[11])*n.z+r[12]-i*r[15],c=r[1]-s*r[3],u=r[5]-s*r[7],d=(r[9]-s*r[11])*n.z+r[13]-s*r[15],f=a*u-c*o;return Math.abs(f)<Number.EPSILON||(n.x=(-l*u+o*d)/f,n.y=(-a*d+l*c)/f),n},J_=(n,e,t,i,s,r=bd)=>{const a=(m,g,_,p,h)=>{const x=p.clone().multiplyScalar(_).applyQuaternion(g).add(m),y=Z_(x.clone(),e,h);m.add(y.sub(x))},o=new nt().setFromEuler(new wt(-.02,-.04,-.08)),l=new nt().setFromEuler(new wt(-.02,-.04,-.08)),c=new nt().setFromEuler(new wt(-.04,.02,-.12)),u=new nt().setFromEuler(new wt(.015,-.08,.035)),d=n.pistolScale*n.insertionScaleFactor;a(n.weaponRest,o,n.pistolScale,t,r.weaponRest),a(n.weaponInsertion,l,d,t,r.weaponInsertion);let f=sc(n.weaponAim,s);return a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),f=sc(n.weaponAim,s),a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),a(n.magazineLoad,c,n.magazineScale,i,r.magazineLoad),a(n.magazineInspect,u,n.magazineScale,i,r.magazineInspect),n},ou=(n,e,t)=>{const i=n>=900&&n<=1220&&e>=420&&e<=620,s=t??(n<=600?"portrait":i?"tablet-landscape":Md(n,e));return s==="portrait"?{mode:s,weaponRest:new P(.5,1.65,3.72),weaponInsertion:new P(.58,1.82,3.48),weaponAim:new P(.82,1.55,3.62),magazineLoad:new P(-.56,2.08,4.04),magazineInspect:new P(-.48,2.3,3.98),pistolScale:.5,magazineScale:.72,cartridgeScale:.88,insertionScaleFactor:.85,cameraFov:48,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.55,-4.4)}:s==="tablet-portrait"?{mode:s,weaponRest:new P(.78,1.38,3.65),weaponInsertion:new P(.82,1.58,3.42),weaponAim:new P(.98,1.16,3.52),magazineLoad:new P(-.88,1.72,4.04),magazineInspect:new P(-.72,1.86,3.98),pistolScale:.68,magazineScale:.86,cartridgeScale:.96,insertionScaleFactor:.82,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.48,-4.4)}:s==="compact-landscape"?{mode:s,weaponRest:new P(1,1.12,3.65),weaponInsertion:new P(.92,1.4,3.38),weaponAim:new P(1,1.12,3.58),magazineLoad:new P(-.72,2.18,4.04),magazineInspect:new P(-.58,2.32,3.98),pistolScale:.82,magazineScale:.82,cartridgeScale:1.04,insertionScaleFactor:.78,cameraFov:46,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}:s==="tablet-landscape"?{mode:s,weaponRest:new P(1.05,.78,3.45),weaponInsertion:new P(1.18,1.12,3.22),weaponAim:new P(1.12,.84,3.4),magazineLoad:new P(-1.28,1.12,4.04),magazineInspect:new P(-1.05,1.27,3.98),pistolScale:.84,magazineScale:.92,cartridgeScale:1.04,insertionScaleFactor:.84,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.36,-4.4)}:{mode:s,weaponRest:new P(1.05,1.55,3.62),weaponInsertion:new P(.95,1.45,3.35),weaponAim:new P(1.15,.95,3.56),magazineLoad:new P(-1.08,1.5,4.04),magazineInspect:new P(-.88,1.62,3.98),pistolScale:.78,magazineScale:1,cartridgeScale:1.12,insertionScaleFactor:.85,cameraFov:43,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}},un=(n,e,t=e.weaponAim)=>n.set(st.clamp(n.x,Math.min(e.weaponRest.x,t.x)-.18,Math.max(e.weaponRest.x,t.x)+.18),st.clamp(n.y,Math.min(e.weaponRest.y,t.y)-.3,Math.max(e.weaponRest.y,t.y)+.3),st.clamp(n.z,Math.min(e.weaponRest.z,t.z)-.35,Math.max(e.weaponRest.z,t.z)+.35)),sc=(n,e)=>{const t=e.clone().sub(n).normalize(),i=Math.abs(t.y)>.98?new P(0,0,1):new P(0,1,0),s=t.clone().cross(i).normalize(),r=s.clone().cross(t).normalize(),a=new pt().makeBasis(t,r,s);return new nt().setFromRotationMatrix(a)},We=(n,e,t=!0)=>{const i=new Ze(n,e);return i.castShadow=t,i},K_=()=>{const n=new it;n.name="pistolRoot",n.userData.weapon="P220";const e=new yt;e.name="pistolStageAnchor",e.position.set(-.46,-.92,0),n.add(e);const t=new it,i=new et({color:3159607,roughness:.45,metalness:.66}),s=new et({color:8687758,roughness:.27,metalness:.82}),r=new et({color:1054228,roughness:.34,metalness:.72}),a=new et({color:1185814,roughness:.87,metalness:.05}),o=We(new Je(1.28,.24,.42),i);o.position.set(.18,.22,0),n.add(o);const l=We(new Je(.58,.2,.38),i);l.position.set(.7,.06,0),n.add(l);for(let z=0;z<3;z+=1){const H=We(new Je(.065,.06,.42),r);H.position.set(.54+z*.16,-.065,0),n.add(H)}const c=We(new Je(.12,.19,.12),r);c.position.set(-.66,.53,0),c.rotation.z=-.35,n.add(c);for(const z of[-.24,.24]){const H=We(new Je(.22,.045,.04),r);H.position.set(-.24,.25,z),n.add(H)}const u=new it;u.name="pistolGrip",u.position.set(-.28,.08,0),u.rotation.z=-.18;const d=.98,f=We(new Je(.48,d,.4),a);f.name="pistolGripBody",f.position.y=-.48,u.add(f);for(const z of[-.211,.211]){const H=We(new Je(.34,.72,.025),i,!1);H.position.set(-.015,-.48,z),u.add(H);for(let G=0;G<5;G+=1){const N=We(new Je(.26,.016,.018),r,!1);N.position.set(-.015,-.73+G*.12,z+Math.sign(z)*.018),u.add(N)}}const m=new yt;m.name="magazineSeatAnchor",m.position.set(0,.32,0),u.add(m),n.add(u);const g=We(new $n(.24,.035,7,18,Math.PI*1.16),i);g.position.set(.28,-.04,0),g.rotation.set(0,0,Math.PI*.95),n.add(g);const _=We(new $n(.095,.024,6,12,Math.PI*.72),r);_.position.set(.22,-.04,0),_.rotation.set(0,0,-.2),n.add(_);const p=new nd;p.moveTo(-.79,-.185),p.lineTo(.79,-.185),p.lineTo(.79,.09),p.lineTo(.65,.185),p.lineTo(-.69,.185),p.lineTo(-.79,.08),p.closePath();const h=new Lc(p,{depth:.4,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1});h.translate(0,0,-.2);const x=We(h,s);x.position.set(.2,.48,0),t.add(x);const y=We(new Je(1.28,.08,.32),s);y.position.set(.07,.69,0),t.add(y);const v=We(new Je(.46,.012,.31),r,!1);v.name="chamberWindow",v.position.set(.23,.742,.04),t.add(v);for(const z of[-.126,.206]){const H=We(new Je(.47,.018,.018),s,!1);H.position.set(.23,.749,z),t.add(H)}const M=new yt;M.name="chamberRoundSeat",M.position.set(.23,.752,.05),n.add(M);const T=new yt;T.name="ejectionPort",T.position.set(.23,.67,.25),t.add(T);for(let z=0;z<5;z+=1){const H=We(new Je(.025,.24,.475),r,!1);H.position.set(-.42+z*.07,.48,0),H.rotation.z=-.15,t.add(H)}const C=We(new Je(.08,.1,.08),r);C.position.set(.88,.77,0);const E=We(new Je(.12,.1,.26),r);E.position.set(-.53,.77,0),t.add(C,E),n.add(t);const b=We(new Ht(.095,.095,1.4,16),r);b.rotation.z=Math.PI/2,b.position.set(.36,.48,0),n.add(b);const S=We(new $n(.098,.026,8,16),s);S.position.set(1.01,.48,0),S.rotation.y=Math.PI/2,n.add(S);const R=new yt;R.name="muzzle",R.position.set(1.13,.48,0),n.add(R);const D={barrel:new it,muzzle:new it,magazine:new it,optic:new it,rail:new it,grip:new it};return D.barrel.name="attachmentSocketBarrel",D.barrel.position.set(.83,.48,0),D.muzzle.name="attachmentSocketMuzzle",D.muzzle.position.set(1.08,.48,0),D.magazine.name="attachmentSocketMagazine",D.magazine.position.set(0,-.99,0),D.optic.name="attachmentSocketOptic",D.optic.position.set(-.29,.74,0),D.rail.name="attachmentSocketRail",D.rail.position.set(.68,-.18,0),D.grip.name="attachmentSocketGrip",D.grip.position.set(0,-.48,0),n.add(D.barrel,D.muzzle,D.rail),t.add(D.optic),u.add(D.magazine,D.grip),{root:n,materials:[i,s,r,a],stageAnchor:e,grip:u,gripBody:f,slide:t,muzzle:R,magazineSeatAnchor:m,ejectionPort:T,chamberRoundSeat:M,attachmentSockets:D}},Q_=n=>{const e=new it;e.name=`attachment-${n}`;const t=bt[n],i=t.rarity==="advanced",s=new et({color:1581088,roughness:.45,metalness:.65}),r=new et({color:8227207,roughness:.3,metalness:.8}),a=new et({color:198149,roughness:1}),o=new et({color:12446034,emissive:7646229,emissiveIntensity:.6}),l=(c,u,d,f,m,g,_=s)=>{const p=We(new Je(c,u,d),_);return p.position.set(f,m,g),e.add(p),p};if(t.slot==="barrel"){const c=We(new Ht(.105,.105,.45,16),r);c.rotation.z=Math.PI/2,c.position.x=.15,e.add(c)}else if(t.slot==="muzzle"){const c=i?.38:.23;l(c,.26,.33,c/2,0,0,r);const u=We(new $s(.092,16),a);u.rotation.y=Math.PI/2,u.position.x=c+.001,e.add(u);for(let d=0;d<(i?2:1);d+=1){const f=.1+d*.16;l(.075,.015,.23,f,.133,0,a);for(const m of[-1,1])l(.075,.09,.012,f,.035,m*.17,a)}}else if(t.slot==="magazine"){const c=i?.32:.12;if(l(.48,c,.38,0,-c/2,0,i?r:s),l(.54,.055,.42,0,-c,0),i)for(const u of[-1,1])l(.06,.17,.009,0,-.15,u*.196,a)}else if(t.slot==="optic"&&n!=="pistolScope")l(.12,.04,.17,1.17,.02,0),l(.075,.12,.09,1.17,.08,0,o);else if(n==="pistolScope"){l(.36,.055,.32,0,.025,0);for(const c of[-1,1])l(.09,.27,.038,.025,.18,c*.15,r);l(.09,.04,.34,.025,.32,0,r),l(.016,.23,.26,.025,.18,0,new et({color:7789256,transparent:!0,opacity:.36,metalness:.1,roughness:.1})),l(.08,.007,.018,.025,.19,0,o),l(.1,.09,.07,-.05,.085,.18)}else if(t.slot==="rail"){if(l(i?.44:.32,i?.23:.14,i?.31:.22,0,-.02,0),n!=="tacticalLight"){const c=We(new $s(.035,12),new xt({color:15880266}));c.rotation.y=Math.PI/2,c.position.set(i?.225:.165,-.04,i?.09:0),e.add(c)}if(n!=="laserSight"){const c=We(new Ht(.075,.075,.09,12),r);c.rotation.z=Math.PI/2,c.position.set(.23,-.02,-.055),e.add(c);const u=We(new $s(.059,12),new xt({color:15330507}));u.rotation.y=Math.PI/2,u.position.set(.28,-.02,-.055),e.add(u)}}else if(t.slot==="grip"){const c=new et({color:i?8485217:3160885,roughness:.95,metalness:0});for(const u of[-1,1]){l(.38,.77,.035,-.015,0,u*.236,c);for(let d=0;d<7;d+=1){const f=l(.29,.014,.01,-.015,-.3+d*.1,u*.26);i&&(f.rotation.z=.35,l(.29,.014,.01,-.015,-.3+d*.1,u*.263).rotation.z=-.35)}for(const d of[-.3,.3]){const f=We(new Ht(.025,.025,.015,8),r);f.rotation.x=Math.PI/2,f.position.set(-.015,d,u*.275),e.add(f)}}}return e},ex=()=>{const n=new it;n.name="magazineRoot";const e=new yt;e.name="magazineStageAnchor",e.position.set(0,-.7,0),n.add(e);const t=new yt,i=new it,s=[],r=new et({color:3160374,roughness:.42,metalness:.7}),a=new et({color:1120021,roughness:.5,metalness:.62}),o=new et({color:593164,roughness:.7,metalness:.45}),l=1.08,c=We(new Je(.46,l,.34),r);c.name="magazineBody",c.position.y=-.02,n.add(c),t.name="magazineInsertAnchor",t.position.set(0,.655,0),n.add(t);const u=We(new Je(.3,.89,.018),a,!1);u.position.set(0,-.02,.18),n.add(u);for(let p=0;p<6;p+=1){const h=.35-p*.14,x=We(new ai(.045,.09,4,8),o,!1);x.scale.set(1,1,.22),x.position.set(0,h,.205);const y=We(new ai(.027,.058,4,8),new et({color:16777215,roughness:.32,metalness:.2,emissive:1118481}),!1);y.scale.set(1,1,.2),y.position.set(0,h,.224),y.visible=!1,s.push(y),i.add(x,y)}const d=We(new Je(.18,.12,.36),a);d.position.set(-.14,.58,0),d.rotation.z=-.18;const f=d.clone();f.position.x=.14,f.rotation.z=.18;const m=We(new Je(.56,.13,.42),a);m.name="magazineBasePlate",m.position.y=-.61;const g=We(new Je(.4,.025,.32),r,!1);g.position.y=-.69;const _=new it;return _.name="magazineFeedEnd",_.add(d,f),n.add(i,_,m,g),{root:n,stageAnchor:e,body:c,feedEnd:_,basePlate:m,magazineInsertAnchor:t,roundDisplay:i,witnessRounds:s}},Sd=()=>{const n=new it,e=new et({color:7374179,roughness:.94,emissive:528650}),t=new et({color:4545347,roughness:1}),i=new et({color:3163196,roughness:1}),s=new et({color:1383449,roughness:1}),r=new et({color:9612107,roughness:.8,emissive:1384454,emissiveIntensity:.2}),a=We(new Je(.68,.38,.43),s);a.position.y=.12,n.add(a);const o=We(new ai(.48,.78,6,10),i);o.name="body",o.position.y=.85,o.scale.set(1,1,.7),n.add(o);const l=We(new Je(.52,.18,.025),r,!1);l.position.set(.08,.88,.36),l.rotation.z=-.15,n.add(l);const c=new it;c.position.set(.08,1.69,.03),c.rotation.z=-.08;const u=We(new li(.4,1),e);u.scale.set(.86,1.08,.9),c.add(u);const d=We(new Je(.31,.19,.31),t);d.position.set(.02,-.28,.06),c.add(d);const f=new xt({color:13303642});for(const y of[-.13,.13]){const v=We(new En(.035,6,5),f,!1);v.position.set(y,.06,.35),c.add(v)}n.add(c);const m=(y,v)=>{const M=new it;M.position.set(y*(v?.5:.24),v?1.18:.04,0);const T=We(new ai(v?.12:.16,v?.58:.68,5,7),v?e:s);T.position.y=v?-.38:-.46,T.rotation.z=v?y*.1:0,M.add(T);const C=We(new ai(v?.105:.14,v?.52:.62,5,7),v?t:s);return C.position.set(v?y*.08:0,v?-.84:-.97,v?.12:0),C.rotation.z=v?y*-.18:0,M.add(C),M},g=m(-1,!0),_=m(1,!0);g.rotation.x=.9,_.rotation.x=1.05;const p=m(-1,!1),h=m(1,!1);n.add(g,_,p,h);const x=We(new $n(.58,.035,7,28),new xt({color:16738632,transparent:!0,opacity:.82}),!1);return x.name="specialThreatHalo",x.position.set(.08,1.72,-.18),x.visible=!1,n.add(x),{root:n,torso:o,head:c,leftArm:g,rightArm:_,leftLeg:p,rightLeg:h,threatHalo:x}},cu=(n,e=1)=>{const t=new it;t.scale.setScalar(e);const i=new et({color:13215062,roughness:.32,metalness:.78}),s=St[n],r=new et({color:s.color,roughness:.4,metalness:.26,emissive:s.color,emissiveIntensity:s.wound>0?.15:.05}),a=We(new Ht(.055,.058,.27,10),i),o=We(new Ht(.064,.064,.025,10),i);o.position.y=-.145;const l=We(new Rc(.055,.14,10),r);l.position.y=.205,t.add(a,o,l);const c=Object.fromEntries(Object.keys(St).map((u,d)=>[u,d%4]));for(let u=0;u<c[n];u+=1){const d=We(new $n(.059,.008,5,10),r,!1);d.rotation.x=Math.PI/2,d.position.y=.09-u*.045,t.add(d)}return t.userData.ammoType=n,t},{stops:Kr,interpolationSpeed:tx,tintColor:nx,emissiveColor:ix,maxEmissiveIntensity:sx}=q_,rx=Kr.at(-1)[0];class ax{surfaces;glow=new Ke(ix);target=0;displayed=0;constructor(e){this.surfaces=e.map(t=>{const{color:i,emissive:s,emissiveIntensity:r}=t,a=Math.max(i.r,i.g,i.b);return{material:t,color:i.clone(),emissive:s.clone(),emissiveIntensity:r,tint:new Ke(nx).multiplyScalar(.12+a),glowStrength:.32+a}})}setHeat(e,t=!1){this.target=Math.min(e,rx),t&&this.apply(this.target)}update(e){if(this.displayed===this.target)return;const t=st.damp(this.displayed,this.target,tx,e);this.apply(Math.abs(t-this.target)<.001?this.target:t)}apply(e){if(this.displayed=e,e===0){for(const{material:f,color:m,emissive:g,emissiveIntensity:_}of this.surfaces)f.color.copy(m),f.emissive.copy(g),f.emissiveIntensity=_;return}const t=Kr.findIndex(f=>e<=f[0]),[i,s,r]=Kr[t-1],[a,o,l]=Kr[t],c=(e-i)/(a-i),u=st.lerp(s,o,c),d=st.lerp(r,l,c)*sx;for(const{material:f,color:m,emissive:g,emissiveIntensity:_,tint:p,glowStrength:h}of this.surfaces){f.color.copy(m).lerp(p,u);const x=d*h;f.emissive.setRGB(g.r*_+this.glow.r*x,g.g*_+this.glow.g*x,g.b*_+this.glow.b*x),f.emissiveIntensity=1}}}function ox(n){const e=new it,t=new et({color:3492171,metalness:.55,roughness:.48}),i=new et({color:12424284,metalness:.45,roughness:.44}),s=new xt({color:n==="device"?16750689:10417638}),r=(l,c,u,d,f)=>{const m=new Ze(l,c);return m.position.set(u,d,f),e.add(m),m};let a;if(n==="rescue")r(new ai(.22,.43,4,12),i,0,.61,0),r(new En(.21,12,8),t,0,1.23,0),r(new Je(.24,.08,.04),s,0,1.24,.2),a=r(new li(1,1),new xt({color:14869705,wireframe:!0}),0,.85,0),a.scale.set(.55,.85,.47);else if(n==="cache"){r(new Je(1.35,.75,.82),t,0,.4,0),r(new Je(1.43,.15,.9),i,0,.84,0);for(const l of[-.44,.44])r(new Je(.095,.76,.85),i,l,.4,0);r(new Je(.28,.25,.08),s,0,.64,.45)}else if(n==="device"){r(new Ht(.46,.57,.2,12),t,0,.12,0),r(new Ht(.18,.26,1.05,12),i,0,.73,0);for(const l of[.48,.74,1])r(new $n(.3,.052,8,24),s,0,l,0).rotation.x=Math.PI/2;r(new ir(.23),s,0,1.44,0)}else r(new ir(.22),s,0,.14,0);const o=r(new hr(.76,.83,40),new xt({color:13041509,side:fn}),0,.025,0);return o.rotation.x=-Math.PI/2,{root:e,ring:o,web:a,dispose(){e.removeFromParent(),e.traverse(l=>{l instanceof Ze&&(l.geometry.dispose(),[t,i,s].includes(l.material)||l.material.dispose())});for(const l of[t,i,s])l.dispose()}}}const cx={remnant:[5268814,12297339,12445787],pouncer:[7690060,13868402,16755801],rambeast:[5333355,12238001,7463146],burstSac:[7487812,14975586,16759366],artillery:[3624784,10136442,11990137],broodmother:[4800344,12031128,16755350],colossus:[4147788,13157283,14917202]};function lx(n,e){const t=new it,i=[],s=[],[r,a,o]=cx[n],l=new et({color:r,roughness:.81,flatShading:!0}),c=new et({color:3355705,roughness:.9,flatShading:!0}),u=new et({color:a,roughness:.6,flatShading:!0}),d=new et({color:o,emissive:o,emissiveIntensity:.32,roughness:.53}),f=new xt({color:o}),m=new li(1,1),g=new Je,_=[l,c,u,d,f],p=new Set([m,g]);function h(R,D,O,z,H=t){p.add(R);const G=new Ze(R,D);return G.position.set(...O),G.scale.set(...z),G.castShadow=!0,H.add(G),G}function x(R,D,O=l,z=t){return h(m,O,R,D,z)}function y(R,D,O,z,H,G=t){const N=new P(...R),F=new P(...D),ee=F.clone().sub(N),Y=h(new Ht(z,O,ee.length(),6),H,R,[1,1,1],G);return Y.position.lerp(F,.5),Y.quaternion.setFromUnitVectors(new P(0,1,0),ee.normalize()),Y}function v(R,D,O,z,H,G=0){for(const[N,F]of R.entries())for(const ee of[-1,1]){const Y=new it;t.add(Y),i.push(Y),Y.position.set(ee*D,z,F);const de=N%2===0?.19:-.18,X=[ee*O*.7,G-z*.32,de],ye=[ee*O,.04-z,de+.12];y([0,0,0],X,H,H*.7,l,Y),x(X,[H,H,H],u,Y),y(X,ye,H*.7,H*.28,c,Y),x(ye,[H*.8,.07,H*1.3],u,Y)}}function M(R,D,O){x([0,R,D],[O,O*.7,O*.88],l);for(const z of[-1,1])x([z*O*.59,R+O*.13,D+O*.7],[O*.17,.045,.05],f)}function T(R,D,O){const z=h(g,u,R,D);return z.rotation.z=O,s.push(z),z}let C=1,E=.68;if(n==="remnant"){const R=Sd();e&&R.torso.material.color.setHex(8885110),R.root.scale.setScalar(.7),R.root.position.y=.94,t.add(R.root),i.push(R.leftLeg,R.rightLeg),C=1.49,E=.51}else if(n==="pouncer"){x([0,.64,-.17],[.35,.29,.88]),x([0,.67,-.71],[.39,.37,.46]),v([-.6,.47],.19,.46,.63,.14),M(.61,.72,.3),y([0,.74,-.8],[0,.97,-1.44],.14,.025,l);for(const R of[-.48,-.18,.12])y([0,.88,R],[0,1.08,R-.16],.1,.015,u);C=.7}else if(n==="rambeast"){x([0,.92,-.33],[.57,.53,.9]),x([0,1.13,.4],[.73,.7,.65]),v([-.57,.48],.32,.39,.9,.22),M(.92,.94,.52),T([0,1.1,1.25],[.85,.56,.22],0).rotation.x=-.33;for(const R of[-1,1])T([R*.46,1.55,.45],[.42,.19,.78],-R*.38);E=.89}else if(n==="burstSac"){x([0,.91,0],[.65,.79,.61],d);for(const R of[-1,1])x([R*.44,.78,.03],[.29,.61,.44],l),x([R*.29,1.36,.19],[.18,.29,.19],u);v([-.27,.3],.26,.33,.48,.13),M(.5,.5,.25),C=.96}else if(n==="artillery"){x([0,.49,-.05],[.65,.47,.77]),v([-.42,.39],.37,.45,.49,.18);const R=new it;R.position.set(0,.7,.13),R.rotation.x=.58,t.add(R),y([0,-.17,0],[0,.94,0],.21,.54,u,R),h(new Ht(.465,.465,.024,12),c,[0,.956,0],[1,1,1],R),x([0,.974,0],[.24,.02,.24],d,R);for(const D of[-1,1])x([D*.52,.63,-.08],[.22,.26,.39],d);C=1.08,E=.9}else if(n==="broodmother"){x([0,1.29,-.3],[.63,.72,.91]),x([0,1.25,.46],[.46,.41,.59]),v([-.67,-.11,.47],.36,.79,1.3,.14,.56);for(const[R,D]of[[-.4,-.46],[.39,-.46],[0,-.83]])x([R,.91,D],[.26,.43,.27],u),x([R,.8,D+.17],[.16,.19,.12],d);M(1.08,.89,.3),C=1.37,E=1.28}else{x([0,1.53,-.16],[1.19,.79,1.42]),x([0,1.67,.62],[1.04,.82,.81]),v([-.9,-.04,.78],.69,.63,1.47,.32,.15);for(const R of[-.88,-.16,.56])for(const D of[-1,1])T([D*.78,2.01,R],[.78,.35,.58],-D*.42);T([0,2.41,-.03],[.7,.35,1.48],.02),M(1.48,1.31,.6),T([0,1.82,1.52],[.88,.35,.48],0),C=1.74,E=1.51}const b=e?.69:n==="colossus"?1.24:1;t.scale.setScalar(b);const S=new it;return S.add(t),{root:S,rig:t,limbs:i,plates:s,organ:d,aimHeight:C*b,radius:E*b,bodyScale:b,dispose(){const R=new Set(_);S.traverse(D=>{if(D instanceof Ze){p.add(D.geometry);for(const O of Array.isArray(D.material)?D.material:[D.material])R.add(O)}}),p.forEach(D=>D.dispose()),R.forEach(D=>D.dispose()),S.removeFromParent()}}}const Pt=-.68,ns=5,Fs=9.8,is=1.35;function lu(n){n.removeFromParent(),n.geometry.dispose(),n.material.dispose()}class ux{root=new it;arena=new it;actors=new Map;effects=[];bounds={halfWidth:8,depth:16};prop;selected=null;fresh=!0;time=0;constructor(){this.root.add(this.arena),this.buildRange()}buildRange(){const e=new et({color:5596011,roughness:.96}),t=new et({color:4543578,roughness:.86}),i=new et({color:2700600,metalness:.38,roughness:.7}),s=new et({color:1515811,metalness:.24,roughness:.82}),r=new et({color:12295506,roughness:.9}),a=new xt({color:12442576}),o=new xt({color:16759130}),l=new Je,c=(m,g,_)=>{const p=new Ze(l,_);return p.position.set(...g),p.scale.set(...m),p.receiveShadow=!0,this.arena.add(p),p},u=is-Fs,d=(is+u)/2;c([35,.15,34],[0,Pt-.13,d],s),c([ns*2+.26,.09,Fs+.25],[0,Pt-.045,d],t);for(const m of[-1,1]){const g=m*(ns+.18);c([.22,.3,Fs+.55],[g,Pt+.09,d],e),c([.068,.015,Fs],[m*(ns-.05),Pt+.008,d],r),c([.4,4.4,15],[g+m*.58,Pt+2,d-.3],e);for(let _=0;_<4;_++){const p=u+1+_*2.7;c([.23,4.5,.23],[g+m*.33,Pt+2.1,p],i),c([.09,.08,1.5],[g+m*.37,Pt+.62,p+.85],a)}}c([18,6.1,.36],[0,Pt+2.85,u-.85],e);for(const m of[-1,1]){c([1.7,3.4,.18],[m*.88,Pt+1.7,u-.6],i),c([.11,3.55,.25],[m*1.82,Pt+1.75,u-.47],s);for(let g=0;g<4;g++)c([1.58,.038,.1],[m*.88,Pt+.45+g*.82,u-.45],s);c([.15,.29,.13],[m*2.1,Pt+2.67,u-.54],o);for(const g of[u,is])c([.9,.014,.12],[m*(ns-.48),Pt+.015,g],r)}c([4,.24,.34],[0,Pt+3.52,u-.5],s),c([2.7,.075,.08],[0,Pt+3.54,u-.28],a),c([18,.22,16],[0,Pt+4.66,d-1.5],s);for(const m of[u-.24,d,is]){c([11.5,.21,.2],[0,Pt+4.43,m],i);for(const g of[-1,1])c([1.35,.05,.1],[g*3.65,Pt+4.3,m],a)}for(const m of[-1,1])c([3,.15,.09],[m*3.9,Pt+1.03,u-.63],r),c([3.2,.54,.12],[m*3.8,Pt+.59,u-.64],i);this.arena.add(new od(13163498,7836039,1.08));const f=new ud(12901866,1.45);f.position.set(3.4,6,-8),this.arena.add(f)}resize(e){const t=st.degToRad(e.fov/2),i=e.position.z-is,s=(ns+.6)/(Math.tan(t)*e.aspect*.96);this.arena.position.z=-Math.max(0,s-i),this.arena.updateMatrixWorld(!0)}place(e){return new P(e.x*ns/this.bounds.halfWidth,Pt+.016,is-e.z*Fs/this.bounds.depth)}sync(e,t,i,s){i&&(this.bounds=i),this.selected=t;const r=new Set;for(const a of e){if(a.hp<=0)continue;r.add(a.id);let o=this.actors.get(a.id);o&&(o.enemy.archetype!==a.archetype||o.death!==null)&&(this.removeActor(a.id),o=void 0);const l=this.place(a);if(o)a.hp<o.enemy.hp&&(o.hurt=1),l.equals(o.destination)||(o.origin.copy(o.model.root.position),o.destination.copy(l),o.move=0);else{const u=lx(a.archetype,!!a.ownerId),d=new Ze(new hr(u.radius+.04,u.radius+.16,40),new xt({color:13041509,toneMapped:!1,side:fn}));d.rotation.x=-Math.PI/2,d.position.y=.014,u.root.add(d),u.root.position.copy(l),this.arena.add(u.root),o={enemy:a,model:u,ring:d,destination:l,origin:l.clone(),move:1,action:"",actionTime:0,hurt:0,death:null,birth:this.fresh?1:0,prepared:!1},this.actors.set(a.id,o)}a.prepared!==void 0&&(o.prepared=a.prepared),o.enemy={...a},o.ring.visible=a.id===t,o.model.rig.rotation.y=Math.atan2(-a.x,Math.max(.1,a.z))+(a.archetype==="remnant"?.06:.3);const c=Math.max(0,a.hp/a.maxHp);o.model.plates.forEach((u,d,f)=>{u.visible=d===0||c>.77*d/f.length})}for(const[a,o]of this.actors)r.has(a)||o.death!==null||(o.ring.visible=!1,o.death=0);this.syncMission(s),this.fresh=!1,this.arena.updateMatrixWorld(!0)}syncMission(e){if(this.prop&&this.prop.visual.id!==e?.id&&(this.prop.model.dispose(),this.prop=void 0),!!e){if(!this.prop){const t=ox(e.kind);if(this.prop={visual:e,model:t},this.arena.add(t.root),e.markedId){const i=this.actors.get(e.markedId);i&&(i.model.root.add(t.root),t.root.position.y=i.model.aimHeight+1)}else t.root.position.copy(this.place({x:-5.1,z:6.3}))}this.prop.visual=e,this.prop.model.ring.visible=e.selectable&&this.selected===e.id,this.prop.model.web&&(this.prop.model.web.visible=!!e.webIntact)}}target(e=this.selected){if(this.prop&&this.prop.visual.id===e)return this.prop.model.root.localToWorld(new P(0,.75,.07));const t=e&&this.actors.get(e);return t?t.model.root.localToWorld(new P(0,t.model.aimHeight,.07)):new P(0,.65,-4)}pick(e){let t=1/0,i;for(const[s,r]of this.actors){if(r.death!==null)continue;const a=e.intersectObject(r.model.rig,!0).find(({object:o})=>o.visible);a&&a.distance<t&&(t=a.distance,i=s)}if(this.prop&&(this.prop.visual.selectable||this.prop.visual.markedId)){const s=e.intersectObject(this.prop.model.root,!0).find(({object:r})=>r.visible);s&&s.distance<t&&(i=this.prop.visual.markedId??this.prop.visual.id)}return i}addEffect(e,t,i){this.root.add(e),this.effects.push({mesh:e,age:0,duration:t,update:i}),i(0)}shot(e,t,i){const s=this.target(e),r=new Ze(new Ht(.014,.024,1,5),new xt({color:16764791,transparent:!0,depthWrite:!1})),a=s.clone().sub(t);r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().normalize()),r.scale.y=a.length()*.27,this.addEffect(r,.1,l=>{r.position.lerpVectors(t,s,.14+.72*l),r.material.opacity=1-l});const o=this.actors.get(e);o&&(o.hurt=1),i>0&&this.flash(s,Math.min(1.1,.32+Math.sqrt(i)*.12),16753734)}burst(e){this.flash(this.target(e),1.35,16749397)}flash(e,t,i){const s=new Ze(new li(1,1),new xt({color:i,transparent:!0,wireframe:!0,depthWrite:!1}));s.position.copy(e),this.addEffect(s,.32,r=>{s.scale.setScalar(.08+t*(1-(1-r)**2)),s.material.opacity=.92*(1-r)})}action(e,t,i){const s=this.actors.get(e);if(s&&(s.action=t,s.actionTime=0,s.prepared=["prepare","brace","aim","windup"].includes(t),t==="ranged")){const r=this.target(e),a=i.clone();a.y-=.32;const o=new Ze(new li(.19,1),new xt({color:13363303}));this.addEffect(o,.28,l=>{o.position.lerpVectors(r,a,l)})}}tick(e){this.time+=e;for(const[t,i]of this.actors){const{model:s,enemy:r}=i;if(i.death!==null){i.death+=e;const _=Math.min(1,i.death/.28);s.rig.rotation.z=_*.95,s.rig.scale.setScalar(s.bodyScale*(1-_**2)),_>=1&&this.removeActor(t);continue}i.move=Math.min(1,i.move+e*3.6),i.actionTime=Math.min(1,i.actionTime+e*3.1),i.hurt=Math.max(0,i.hurt-e*5.5),i.birth=Math.min(1,i.birth+e*4),s.root.position.lerpVectors(i.origin,i.destination,st.smoothstep(i.move,0,1));const a=Math.sin(this.time*3+r.z)*.018,o=Math.sin(i.move*Math.PI),l=Math.sin(i.actionTime*Math.PI),c=i.action==="leap"?o*.62:0,u=Math.sin(i.hurt*Math.PI),d=i.prepared&&["pouncer","rambeast","colossus"].includes(r.archetype),f=r.archetype==="colossus"?(1-r.hp/r.maxHp)*.065:0;s.rig.position.y=Math.abs(a)+c,s.rig.rotation.x=u*-.13+(d?.13:0)+f,(i.action==="charge"||i.action==="heavyAdvance")&&(s.rig.rotation.x+=o*.17),r.archetype==="artillery"&&i.prepared&&(s.rig.rotation.x-=.23),s.rig.rotation.z=u*.055;const m=s.bodyScale*(.56+.44*i.birth);s.rig.scale.set(m,m*(1+a-(d?.22:0)+(i.action==="summon"?.17*l:0)),m);const g=o*.18+.016;s.limbs.forEach((_,p)=>{_.rotation.x=Math.sin(this.time*6.8+p*2.32)*g}),s.organ.emissiveIntensity=i.prepared?.8+Math.sin(this.time*6)*.35:.34+u}for(let t=this.effects.length-1;t>=0;t--){const i=this.effects[t];i.age+=e,i.age>=i.duration?(lu(i.mesh),this.effects.splice(t,1)):i.update(i.age/i.duration)}}removeActor(e){this.actors.get(e)?.model.dispose(),this.actors.delete(e)}reset(){this.syncMission(),this.actors.forEach((e,t)=>this.removeActor(t)),this.effects.forEach(e=>lu(e.mesh)),this.effects.length=0,this.fresh=!0,this.selected=null,this.bounds={halfWidth:8,depth:16}}}class wd{constructor(e){this.host=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setClearColor(527370,1),this.renderer.outputColorSpace=sn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cu,this.renderer.domElement.setAttribute("aria-label","다가오는 감염체와 장전 동작을 보여 주는 3D 전투 화면"),this.host.append(this.renderer.domElement),this.renderer.domElement.addEventListener("pointerup",this.pickEnemy),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.scene.fog=new ra(725262,.044),this.buildEnvironment(),this.buildActors(),this.buildShotEffectPools(),this.presentationDebug&&this.buildPresentationDebug(),this.resize(),window.addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",this.handleVisibilityChange),window.addEventListener("blur",this.handleBlur),window.addEventListener("focus",this.handleFocus),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(this.host)),this.audio.setActive(!this.paused),this.tick()}host;scene=new ap;legacyFloor=new it;labArena;camera=new rn(43,1,.1,100);renderer=new N_({antialias:!0,alpha:!1,powerPreference:"high-performance"});clock=new jp;audio=new V_;enemyActors=[0,1].map(()=>({id:"",model:Sd(),targetZ:-6.1,fallen:!1,special:!1,x:0,posture:""}));firingStance="hip";holdingAim=!1;actorIndex=0;get actor(){return this.enemyActors[this.actorIndex]}get zombieModel(){return this.actor.model}get zombieTargetZ(){return this.actor.targetZ}set zombieTargetZ(e){this.actor.targetZ=e}get zombieFallen(){return this.actor.fallen}set zombieFallen(e){this.actor.fallen=e}get specialThreat(){return this.actor.special}set specialThreat(e){this.actor.special=e}onSelectTarget;pistolModel=K_();weaponHeatVisual=new ax(this.pistolModel.materials);magazineModel=ex();muzzleFlash=new no(16757578,0,7);cartridges=[];muzzleSmokePool=[];casingPool=[];attachmentVisuals={};attachmentVisualIds={};presentationDebug=new URLSearchParams(window.location.search).get("presentationDebug")==="1";debugBounds={grip:new vn,magazineBody:new vn,magazineFull:new vn,magazineBase:new vn,magazineFeed:new vn};debugSmokeMarkers=[];debugOverlay;presentationState="대기";lastMagazineDiagnostic="아직 착좌하지 않음";lastSmokeDiagnostic="아직 발사하지 않음";magazineParentingDiagnostic="부모 전환 전";seatedMagazineLocalMatrix;layout=ou(1280,720);baseAimQuaternion=new nt;baseWeaponPosition=new P;elapsed=0;paused=document.hidden;windowBlurred=!1;animationInProgress=!1;resizeObserver;animationFrame=0;prototypeFlash=0;prototypeHeavyKick=!1;shotEffectSequence=0;playbackSpeed=1;firingSpeed=1;destroyed=!1;chamberCheckCleanup;destroy(){this.destroyed=!0,this.labArena?.reset(),this.chamberCheckCleanup?.(),cancelAnimationFrame(this.animationFrame),window.removeEventListener("resize",this.resize),window.visualViewport?.removeEventListener("resize",this.resize),document.removeEventListener("visibilitychange",this.handleVisibilityChange),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("focus",this.handleFocus),this.resizeObserver?.disconnect(),this.renderer.domElement.removeEventListener("pointerup",this.pickEnemy),this.debugOverlay?.remove(),this.audio.setActive(!1),this.scene.traverse(e=>{if(!(e instanceof Ze))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),this.renderer.dispose()}setAudioPreferences(e){this.audio.setPreferences(e)}setPlaybackSpeed(e){this.playbackSpeed=X_(e)}setExploring(e){for(const t of this.enemyActors)t.model.root.visible=!e&&!!t.id;this.pistolModel.root.visible=!e,this.magazineModel.root.visible=!e}isDestroyed(){return this.destroyed}setAttachments(e){for(const i of Object.keys(this.pistolModel.attachmentSockets)){const s=e[i],r=this.attachmentVisuals[i];if(this.attachmentVisualIds[i]!==s&&(r&&this.disposeObject(r),delete this.attachmentVisuals[i],delete this.attachmentVisualIds[i],s)){const a=Q_(s);i==="magazine"?(a.position.y=-.675,this.magazineModel.root.add(a)):this.pistolModel.attachmentSockets[i].add(a),this.attachmentVisuals[i]=a,this.attachmentVisualIds[i]=s}}const t=e.muzzle;this.pistolModel.muzzle.position.x=1.13+(t==="compensator"?.23:t?.38:0)}wait(e){return this.tween(e,()=>{})}setTestDistance(e,t){const i=2+5*Math.log2(1+e);t&&this.resetZombie(i),this.setZombie(i,1,1),this.aimPistolAtTarget(this.getZombieTarget())}setWeaponHeat(e,t=!1){this.weaponHeatVisual.setHeat(e,t)}resetTestScene(e){this.resetTestEffects(),this.setTestDistance(e,!0)}resetTestEffects(){this.prototypeFlash=0,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0;for(const e of[...this.muzzleSmokePool,...this.casingPool])e.active=!1,e.root.visible=!1;this.presentationState="탄창 편집"}showTestShot(e,t=!1,i=0){this.showGunFlash(e,this.getZombieTarget(),t),i>0&&this.animateExplosion(this.getZombieTarget(),i)}showGunFlash(e,t,i){this.presentationState=e,this.aimPistolAtTarget(t),this.prototypeFlash=.14,this.prototypeHeavyKick=i,this.muzzleFlash.intensity=8,this.spawnMuzzleSmoke(),this.ejectShellCasing()}getLabArena(){if(!this.labArena){this.labArena=new ux,this.legacyFloor.visible=!1;for(const e of this.enemyActors)e.model.root.visible=!1;this.scene.add(this.labArena.root),this.scene.fog=new ra(1450017,.027),this.renderer.setClearColor(1450017,1),this.resize()}return this.labArena}resetLabScene(){this.getLabArena().reset(),this.resetTestEffects(),this.resetWeaponPose(),this.setWeaponHeat(0,!0)}setLabEnemies(e,t,i,s){const r=this.getLabArena();r.sync(e,t,i,s),t&&this.prototypeFlash<=0&&this.aimPistolAtTarget(r.target(t))}showLabShot(e,t,i=!1,s=0){const r=this.getLabArena();this.showGunFlash(t,r.target(e),i),r.shot(e,this.pistolModel.muzzle.getWorldPosition(new P),s)}showLabAction(e,t){this.labArena?.action(e,t,this.camera.position)}showLabBurst(e){this.labArena?.burst(e)}showTestVictory(){this.zombieFallen=!0,this.zombieModel.root.rotation.z=1.38,this.zombieModel.root.position.y=-.78}setZombie(e,t,i,s="normal",r=!1){this.zombieTargetZ=1.1-e*.72;const a=1+Math.min(i-1,10)*.025;this.zombieModel.root.scale.setScalar(a);const o=this.zombieModel.torso.material,l={contaminator:6771775,groundshaker:5983042,screecher:4018785,shieldCharger:4348268,frenzied:7356985,disruptor:5849966};o.color.setHex(l[s]??3163196),o.emissive.setHex(r?16734986:t<.35?3346701:528650),o.emissiveIntensity=r?.75:.32,this.specialThreat=!!l[s],this.zombieModel.threatHalo.visible=this.specialThreat,this.zombieModel.threatHalo.material.color.setHex(s==="contaminator"?10211914:s==="groundshaker"?16747084:6932479)}setEnemies(e,t,i){for(const[s,r]of this.enemyActors.entries()){const a=e.find(l=>l.lane===s);if(r.model.root.visible=!!a,!a)continue;this.actorIndex=s,r.id!==a.id&&this.resetZombie(a.state.distance),r.id=a.id,this.setZombie(a.state.distance,a.state.hp/a.state.maxHp,1,a.state.type,a.state.ignitedActions>0);const o=B_(a.state);r.posture=a.state.behavior?.phase??"",o&&r.model.threatHalo.material.color.setHex(o.color),r.model.torso.rotation.x=r.posture==="guard"?-.1:r.posture==="windup"?.14:r.posture==="recovery"?.08:0,r.x=i?(s===0?-1:1)*(.78+a.state.distance*.075):0,r.model.root.position.x=r.x,r.model.threatHalo.visible=i&&a.id===t||r.special,i&&a.id===t&&!o&&r.model.threatHalo.material.color.setHex(13172557)}this.actorIndex=Math.max(0,this.enemyActors.findIndex(s=>s.id===t)),this.holdingAim&&!this.animationInProgress&&this.aimPistolAtTarget(this.getZombieTarget())}pickEnemy=e=>{const t=this.renderer.domElement.getBoundingClientRect(),i=new ge((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),s=new Zp;if(s.setFromCamera(i,this.camera),this.labArena){const a=this.labArena.pick(s);a&&this.onSelectTarget?.(a);return}const r=this.enemyActors.filter(a=>a.model.root.visible).map(a=>({actor:a,hit:s.intersectObject(a.model.root,!0)[0]})).filter(a=>a.hit).sort((a,o)=>a.hit.distance-o.hit.distance);r[0]&&this.onSelectTarget?.(r[0].actor.id)};async animateEnemyAdvance(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateAdvance(t)}finally{this.actorIndex=i}}}async animateEnemySpawn(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateSpawn(t)}finally{this.actorIndex=i}}}setQuickFiring(e){this.firingSpeed=e?2:1}async animateLoading(e,t=!1){if(this.holdingAim=!1,t){this.audio.prepare(),this.clearCartridges(),this.resetWeaponPose(),this.resetCameraPose(),this.setMagazineRounds(e),this.magazineModel.root.visible=!0,this.magazineModel.roundDisplay.visible=!1,this.attachMagazineAtSeat(),this.aimPistolAtTarget(this.getZombieTarget()),this.animationInProgress=!1,this.presentationState="사격 준비";return}this.presentationState="탄약 삽입",this.animationInProgress=!0,this.audio.prepare(),await this.animateWeaponToReloadPose(),this.clearCartridges();const i=this.magazineModel.root;i.parent!==this.scene&&this.scene.attach(i),this.magazineModel.roundDisplay.visible=!0,this.setMagazineRounds([]),i.visible=!0,await this.animateMagazinePresentation();for(let m=0;m<e.length;m+=1){const g=e[m];if(!g)continue;const _=cu(g,this.layout.cartridgeScale);_.position.copy(this.layout.magazineLoad).add(new P(.16,.98,.02)),_.rotation.z=-.04,this.scene.add(_),this.cartridges.push(_),await this.gunTween(dt.roundInsert,p=>{const h=this.easeOutBack(p);_.position.y=st.lerp(this.layout.magazineLoad.y+.98,this.layout.magazineLoad.y+.49,h),_.position.x=st.lerp(this.layout.magazineLoad.x+.16,this.layout.magazineLoad.x+.02,h),_.rotation.z=st.lerp(-.04,-.12,h),this.camera.position.y=this.layout.cameraPosition.y-Math.sin(p*Math.PI)*.018}),this.audio.insertRound(g,m),await this.gunWait(dt.roundSettle),_.visible=!1,this.setMagazineRounds(e.slice(0,m+1))}this.camera.position.y=this.layout.cameraPosition.y;const s=i.position.clone();await this.gunTween(dt.magazineInspectMove,m=>{const g=this.easeInOut(m);i.position.lerpVectors(s,this.layout.magazineInspect,g),i.rotation.set(st.lerp(-.04,.015,g),st.lerp(.02,-.08,g),st.lerp(-.12,.035,g))}),await this.gunTween(dt.magazineInspectHold,m=>{this.presentationState="탄창 확인",i.rotation.y=-.08+Math.sin(m*Math.PI)*.11,i.position.y=this.layout.magazineInspect.y+Math.sin(m*Math.PI)*.025});const r=i.position.clone(),a=i.quaternion.clone(),o=this.pistolModel.root.position.clone(),l=this.pistolModel.root.quaternion.clone(),c=new nt().setFromEuler(new wt(-.02,-.04,-.08)),u=i.scale.x,d=this.layout.pistolScale*this.layout.insertionScaleFactor;if(await this.gunTween(dt.magazineApproach,m=>{this.presentationState="탄창 접근";const g=this.easeInOut(m);this.pistolModel.root.position.lerpVectors(o,this.layout.weaponInsertion,g),un(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.slerpQuaternions(l,c,g),this.pistolModel.root.scale.setScalar(st.lerp(this.layout.pistolScale,d,g)),this.pistolModel.root.updateMatrixWorld(!0);const _=this.getMagazineInsertionPose(zn.magazineApproachDistance,d);i.position.lerpVectors(r,_.position,g),i.quaternion.slerpQuaternions(a,_.quaternion,g),i.scale.setScalar(st.lerp(u,d,g))}),this.magazineModel.roundDisplay.visible=!1,await this.gunTween(dt.magazineSeat,m=>{this.presentationState="탄창 착좌",this.pistolModel.root.position.y=this.layout.weaponInsertion.y+Math.sin(m*Math.PI)*.035,un(this.pistolModel.root.position,this.layout),this.pistolModel.root.updateMatrixWorld(!0);const g=this.getMagazineInsertionPose(st.lerp(zn.magazineApproachDistance,0,this.easeOutBack(m)),d);i.position.copy(g.position),i.quaternion.copy(g.quaternion)}),this.attachMagazineAtSeat(),this.magazineModel.roundDisplay.visible=!1,!this.isMagazineSeated())throw new Error("탄창이 실제 착좌 기준점에 도달하지 못했습니다.");this.presentationState="탄창 착좌 완료",this.captureMagazineDiagnostic(),this.audio.magazineSeat(),this.presentationDebug&&await this.wait(800),await this.gunWait(dt.magazineSeatingPause),await this.animateChamber();const f=e[0];if(!f)throw new Error("약실 확인에 사용할 탄약이 없습니다.");await this.animateChamberCheck(f),!this.destroyed&&(this.captureMagazineDiagnostic(),await this.animateAimSequence(d),this.clearCartridges(),this.animationInProgress=!1,this.presentationState="사격 준비")}async animateShot(e,t=0){this.presentationState=`발사 · ${St[e].name}`,this.animationInProgress=!0;const i=St[e],s=this.getZombieTarget();this.aimPistolAtTarget(s),this.pistolModel.root.updateMatrixWorld(!0);const r=this.createProjectile(e),a=new P;this.pistolModel.muzzle.getWorldPosition(a),r.position.copy(a),this.scene.add(r),this.muzzleFlash.color.setHex(i.color),this.muzzleFlash.intensity=St[e].recoil>=3?10:7.5,this.spawnMuzzleSmoke(),this.ejectShellCasing(),this.audio.shot(e);const o=zn.slideTravel*(St[e].recoil>=3?1.12:1);await this.gunTween(dt.shotTravel,u=>{const d=Math.min(u*1.55,1);r.position.lerpVectors(a,s,d*d),this.pistolModel.slide.position.x=-o*Math.sin(Math.min(u*2.2,1)*Math.PI);const f=Math.sin(Math.min(u*1.7,1)*Math.PI),m=new nt().setFromAxisAngle(new P(0,0,1),zn.weaponRecoil*f),g=new P(1,0,0).applyQuaternion(this.baseAimQuaternion);this.pistolModel.root.quaternion.copy(this.baseAimQuaternion).multiply(m),this.pistolModel.root.position.copy(this.baseWeaponPosition).addScaledVector(g,-.075*f),un(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.camera.position.x=Math.sin(u*Math.PI*7)*zn.cameraShake*(1-u),this.muzzleFlash.intensity=8*Math.max(0,1-u*4)}),this.disposeObject(r),this.audio.impact(e),t>0&&this.audio.explosion(),await Promise.all([this.animateImpact(e,s),this.animateHitReaction(e),...t>0?[this.animateExplosion(s,t)]:[]]);const l=this.pistolModel.root.position.clone(),c=this.pistolModel.root.quaternion.clone();await this.gunTween(dt.shotSettle,u=>{const d=this.easeInOut(u);this.pistolModel.root.position.lerpVectors(l,this.baseWeaponPosition,d),un(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(c,this.baseAimQuaternion,d)}),this.camera.position.x=this.layout.cameraPosition.x,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0,this.animationInProgress=!1,this.presentationState="발사 후 연기 잔류"}async animateMagazineDiscard(){this.holdingAim=!1,this.presentationState="탄창 배출",this.animationInProgress=!0;const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0),e.parent!==this.scene&&this.scene.attach(e),this.magazineModel.roundDisplay.visible=!1;const t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=t.clone().add(new P(-.04,-.18,.12)),a=i.clone().multiply(new nt().setFromEuler(new wt(.06,.02,-.08)));this.audio.magazineRelease(),await this.gunTween(dt.magazineRelease,c=>{const u=this.easeInOut(c);e.position.lerpVectors(t,r,u),e.quaternion.slerpQuaternions(i,a,u)}),this.presentationState="탄창 폐기";const o=r.clone().add(new P(-.72,-.82,.62)),l=a.clone().multiply(new nt().setFromEuler(new wt(1.35,-.28,-.72)));await this.gunTween(dt.magazineDiscard,c=>{const u=c*c;e.position.lerpVectors(r,o,u),e.quaternion.slerpQuaternions(a,l,c),e.scale.setScalar(st.lerp(s,s*.9,c))}),e.visible=!1,e.position.copy(this.layout.magazineLoad),e.rotation.set(-.04,.02,-.12),e.scale.setScalar(this.layout.magazineScale),this.setMagazineRounds([]),await this.animateWeaponToReloadPose(),this.animationInProgress=!1,this.presentationState="탄창 폐기 완료"}async animateAdvance(e){this.audio.growl(),await this.animateDistanceChange(e)}async animateDistanceChange(e){const t=this.zombieModel.root.position.z,i=1.1-e*.72;await this.tween(dt.advance,s=>{this.zombieModel.root.position.z=st.lerp(t,i,this.easeInOut(s)),this.zombieModel.root.position.x=this.actor.x+Math.sin(s*Math.PI*4)*.07}),this.zombieModel.root.position.x=this.actor.x,this.zombieTargetZ=i}async animateReacquisition(e,t=1){this.presentationState="재조준",this.animationInProgress=!0;const i=(e?1:.25)*t,s=this.baseWeaponPosition.clone(),r=s.clone().add(new P(-.025-i*.025,.015,0)),a=this.baseAimQuaternion.clone().multiply(new nt().setFromAxisAngle(new P(0,0,1),zn.weaponRecoil*(.18+i*.22))),o=Y_(e?2:0);this.pistolModel.root.position.copy(r),this.pistolModel.root.quaternion.copy(a),await this.gunTween(o,l=>{const c=this.easeInOut(l);this.pistolModel.root.position.lerpVectors(r,s,c),un(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(a,this.baseAimQuaternion,c)}),this.animationInProgress=!1,this.presentationState="재조준 완료"}async animateDeath(){this.zombieFallen=!0,this.audio.death(),await this.tween(dt.death,e=>{const t=this.easeInOut(e);this.zombieModel.root.rotation.z=t*1.38,this.zombieModel.root.rotation.x=t*-.25,this.zombieModel.root.position.y=-t*.78,this.zombieModel.leftArm.rotation.x=.9-t*.8,this.zombieModel.rightArm.rotation.x=1.05-t*1.05})}async animateSpawn(e){this.zombieFallen=!0;const t=this.zombieModel.root;t.visible=!0,t.rotation.set(0,0,0),t.position.set(this.actor.x,-.9,1.1-e*.72),await this.tween(dt.spawn,i=>{t.position.y=st.lerp(-.9,0,this.easeOutBack(i))}),this.zombieTargetZ=t.position.z,this.zombieFallen=!1}resetZombie(e){this.zombieTargetZ=1.1-e*.72,this.zombieFallen=!1,this.zombieModel.root.visible=!0,this.zombieModel.root.rotation.set(0,0,0),this.zombieModel.root.position.set(0,0,this.zombieTargetZ),this.zombieModel.leftArm.rotation.x=.9,this.zombieModel.rightArm.rotation.x=1.05}buildActors(){for(const t of this.enemyActors)t.model.root.position.z=t.targetZ,t.model.root.visible=!1,this.scene.add(t.model.root);this.pistolModel.root.position.copy(this.layout.weaponRest),this.pistolModel.root.rotation.set(-.02,-.04,-.08);const e=new no(14741223,2.2,4.5);e.position.set(.2,1.25,1.2),this.pistolModel.root.add(e),this.muzzleFlash.position.set(0,0,0),this.pistolModel.muzzle.add(this.muzzleFlash),this.scene.add(this.pistolModel.root),this.scene.add(this.magazineModel.root),this.attachMagazineAtSeat()}buildEnvironment(){this.scene.add(this.legacyFloor),this.scene.add(new od(10401701,526856,1.3));const e=new ud(14155745,2.35);e.position.set(-3,7,4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const t=new no(9240402,1.5,16);t.position.set(2.5,1.8,-5),this.scene.add(t);const i=new et({color:1054483,roughness:.95,metalness:.05}),s=new Ze(new Di(28,35),i);s.rotation.x=-Math.PI/2,s.position.set(0,-.9,-5),s.receiveShadow=!0,this.legacyFloor.add(s);const r=new xt({color:2372907,transparent:!0,opacity:.68});for(let c=0;c<8;c+=1){const u=new Ze(new Di(.025,18),r);u.rotation.x=-Math.PI/2,u.position.set((c-3.5)*1.4,-.892,-6),this.legacyFloor.add(u)}for(let c=0;c<12;c+=1){const u=new Ze(new Di(12,.018),r);u.rotation.x=-Math.PI/2,u.position.set(0,-.89,2-c*1.5),this.legacyFloor.add(u)}const a=new et({color:1054740,roughness:1}),o=new Ze(new Je(.3,5,24),a);o.position.set(-5.6,1.4,-5);const l=o.clone();l.position.x=5.6,this.legacyFloor.add(o,l)}async animateChamber(){const e=this.pistolModel.slide;this.presentationState="슬라이드 후퇴",this.audio.slidePull(),await this.gunTween(dt.slidePull,t=>{e.position.x=st.lerp(0,-.34,this.easeInOut(t))}),await this.gunWait(dt.slideHold),this.presentationState="슬라이드 후방 정지",this.audio.slideRelease(),this.presentationState="슬라이드 전진",await this.gunTween(dt.slideRelease,t=>{e.position.x=st.lerp(-.34,0,this.easeOutBack(t))}),e.position.x=0}async animateChamberCheck(e){const t=this.pistolModel.root,i=this.pistolModel.slide,s=t.position.clone(),r=t.quaternion.clone(),a=t.scale.clone(),o=i.position.clone(),l=this.camera.position.clone(),c=this.camera.quaternion.clone(),u=s.clone().add(new P(this.layout.mode==="portrait"?-.16:-.18,this.layout.mode==="portrait"?.18:.16,this.layout.mode==="portrait"?.72:.34));un(u,this.layout);const d=r.clone().multiply(new nt().setFromEuler(new wt(.32,-.065,.045))),f=cu(e,.62);f.name="chamberedRoundInspection",f.rotation.z=-Math.PI/2,this.pistolModel.chamberRoundSeat.add(f);let m=!1;const g=()=>{m||(m=!0,t.position.copy(s),t.quaternion.copy(r),t.scale.copy(a),i.position.copy(o),this.camera.position.copy(l),this.camera.quaternion.copy(c),this.disposeObject(f),this.chamberCheckCleanup===g&&(this.chamberCheckCleanup=void 0))};this.chamberCheckCleanup=g;try{if(this.presentationState="약실 확인",await this.gunTween(dt.chamberCheckMove,_=>{if(m)return;const p=this.easeInOut(_);t.position.lerpVectors(s,u,p),t.quaternion.slerpQuaternions(r,d,p),i.position.x=st.lerp(o.x,-zn.chamberCheckSlideTravel,p)}),m||(await this.gunWait(dt.chamberCheckHold),m))return;await this.gunTween(dt.chamberCheckReturn,_=>{if(m)return;const p=this.easeInOut(_);t.position.lerpVectors(u,s,p),t.quaternion.slerpQuaternions(d,r,p),i.position.x=st.lerp(-zn.chamberCheckSlideTravel,o.x,p)})}finally{g()}}resetCameraPose(){this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget)}async animateMagazinePresentation(){const e=this.magazineModel.root,t=this.layout.magazineLoad.clone(),i=t.clone().add(new P(-.32,-.78,.16)),s=new nt().setFromEuler(new wt(-.04,.02,-.12)),r=s.clone().multiply(new nt().setFromEuler(new wt(-.08,.08,-.24)));e.position.copy(i),e.quaternion.copy(r),e.scale.setScalar(this.layout.magazineScale*.9),this.presentationState="탄창 꺼내기",await this.gunTween(dt.magazinePresent,a=>{const o=this.easeOutBack(a);e.position.lerpVectors(i,t,o),e.quaternion.slerpQuaternions(r,s,o),e.scale.setScalar(st.lerp(this.layout.magazineScale*.9,this.layout.magazineScale,o))}),e.position.copy(t),e.quaternion.copy(s),e.scale.setScalar(this.layout.magazineScale)}async animateAimSequence(e){const t=this.pistolModel.root,i=t.position.clone(),s=t.quaternion.clone(),r=t.scale.x,a=this.getZombieTarget();t.scale.setScalar(this.layout.pistolScale),this.aimPistolAtTarget(a);const o=this.baseWeaponPosition.clone(),l=this.baseAimQuaternion.clone();t.position.copy(i),t.quaternion.copy(s),t.scale.setScalar(r);const c=o.clone().add(new P(-.09,.075,.035));un(c,this.layout,this.baseWeaponPosition);const u=l.clone().multiply(new nt().setFromEuler(new wt(0,-.025,.055)));this.presentationState="대략 조준",await this.gunTween(dt.roughAim,d=>{const f=this.easeInOut(d);t.position.lerpVectors(i,c,f),un(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(s,u,f),t.scale.setScalar(st.lerp(e,this.layout.pistolScale,f)),this.camera.position.copy(this.layout.cameraPosition).add(new P(-.025*Math.sin(f*Math.PI),.014*Math.sin(f*Math.PI),-.035*Math.sin(f*Math.PI))),this.camera.lookAt(this.layout.cameraTarget)}),this.presentationState="정밀 조준",await this.gunTween(dt.preciseAim,d=>{const f=this.easeInOut(d);t.position.lerpVectors(c,o,f),un(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(u,l,f);const m=1-f;this.camera.position.copy(this.layout.cameraPosition).add(new P(-.018*m,.008*m,-.025*m)),this.camera.lookAt(this.layout.cameraTarget)}),this.aimPistolAtTarget(a),this.resetCameraPose()}buildShotEffectPools(){for(let e=0;e<Ot.smokePoolSize;e+=1){const t=new it;t.name=`muzzleSmoke${e}`;const i=new En(1,6,5),s=new xt({color:14870756,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),r=[new P(0,0,0),new P(.62,.35,.28),new P(1.05,.8,-.24)];for(let a=0;a<r.length;a+=1){const o=new Ze(i,s);o.renderOrder=20,o.position.copy(r[a]??new P),o.scale.setScalar(1-a*.18),t.add(o)}t.visible=!1,this.scene.add(t),this.muzzleSmokePool.push({root:t,material:s,velocity:new P,age:0,baseScale:1,active:!1})}for(let e=0;e<Ot.casingPoolSize;e+=1){const t=new it,i=new et({color:13082699,roughness:.3,metalness:.82,transparent:!0}),s=new et({color:3747096,roughness:.48,metalness:.45,transparent:!0}),r=new Ze(new Ht(.043,.048,.18,8),i),a=new Ze(new Ht(.054,.054,.018,8),i),o=new Ze(new Ht(.034,.034,.006,8),s);a.position.y=-.096,o.position.y=.093,r.castShadow=!0,a.castShadow=!0,t.add(r,a,o),t.visible=!1,this.scene.add(t),this.casingPool.push({root:t,materials:[i,s],velocity:new P,angularVelocity:new P,age:0,active:!1})}}buildPresentationDebug(){const e=document.createElement("pre");e.className="presentation-debug",e.dataset.testid="presentation-debug",e.setAttribute("aria-label","프레젠테이션 진단 정보"),this.host.append(e),this.debugOverlay=e;const t=(s,r,a)=>{const o=new xt({color:a,depthTest:!1,toneMapped:!1}),l=new Ze(r,o);l.userData.presentationDebug=!0,l.renderOrder=1e3,s.add(l)};t(this.pistolModel.magazineSeatAnchor,new $n(.085,.018,8,20),65365),t(this.magazineModel.magazineInsertAnchor,new ir(.055),16719925),t(this.pistolModel.muzzle,new En(.052,10,8),65535),t(this.pistolModel.ejectionPort,new Je(.085,.085,.085),16776960),t(this.pistolModel.root,new Kp(.25).geometry,16777215),t(this.magazineModel.root,new li(.048,0),16743167);const i=[65365,16719925,16743167,5609983,16750848];Object.values(this.debugBounds).forEach((s,r)=>{const a=new Jp(s,i[r]??16777215);a.userData.presentationDebug=!0,a.renderOrder=999;const o=a.material;o.depthTest=!1,o.transparent=!0,o.opacity=.82,this.scene.add(a)});for(let s=0;s<this.muzzleSmokePool.length;s+=1){const r=new Ze(new En(.07,8,6),new xt({color:16711935,depthTest:!1,toneMapped:!1}));r.name=`smokeDebugMarker${s}`,r.userData.presentationDebug=!0,r.visible=!1,r.renderOrder=1001,this.scene.add(r),this.debugSmokeMarkers.push(r)}}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}isDescendantOf(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parent}return!1}measureVisibleBounds(e,t){this.scene.updateMatrixWorld(!0);const i=new vn().makeEmpty(),s=t?t.matrixWorld.clone().invert():void 0;return e.traverse(r=>{if(!(r instanceof Ze)||r.userData.presentationDebug||!this.isEffectivelyVisible(r))return;r.geometry.computeBoundingBox();const a=r.geometry.boundingBox;if(a)for(const o of[a.min.x,a.max.x])for(const l of[a.min.y,a.max.y])for(const c of[a.min.z,a.max.z]){const u=new P(o,l,c).applyMatrix4(r.matrixWorld);s&&u.applyMatrix4(s),i.expandByPoint(u)}}),i}formatVector(e){return`${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)}`}formatBounds(e){return e.isEmpty()?"표시 안 됨":`X[${e.min.x.toFixed(3)}, ${e.max.x.toFixed(3)}] Y[${e.min.y.toFixed(3)}, ${e.max.y.toFixed(3)}] Z[${e.min.z.toFixed(3)}, ${e.max.z.toFixed(3)}]`}captureMagazineDiagnostic(){const e=this.measureVisibleBounds(this.pistolModel.gripBody,this.pistolModel.grip),t=this.measureVisibleBounds(this.magazineModel.body,this.pistolModel.grip),i=this.measureVisibleBounds(this.magazineModel.root,this.pistolModel.grip),s=this.measureVisibleBounds(this.magazineModel.basePlate,this.pistolModel.grip),r=this.measureVisibleBounds(this.magazineModel.feedEnd,this.pistolModel.grip),a=Math.max(0,e.min.y-t.min.y),o=t.getCenter(new P).x-e.getCenter(new P).x,l=t.getCenter(new P).z-e.getCenter(new P).z,c=[];this.scene.traverse(u=>{u.name==="magazineRoot"&&c.push(u)}),this.lastMagazineDiagnostic=[`손잡이 축 손잡이 ${this.formatBounds(e)}`,`손잡이 축 탄창 몸체 ${this.formatBounds(t)}`,`손잡이 축 탄창 전체 ${this.formatBounds(i)}`,`손잡이 축 바닥판 ${this.formatBounds(s)}`,`손잡이 축 급탄부 ${this.formatBounds(r)}`,`몸체 하단 돌출 ${a.toFixed(4)} · 중심 X/Z 오차 ${o.toFixed(4)}/${l.toFixed(4)}`,`${this.magazineParentingDiagnostic} · 슬라이드 중 상대 변형 ${this.getSeatedMagazineLocalDrift()}`,`월드 손잡이 ${this.formatBounds(this.measureVisibleBounds(this.pistolModel.gripBody))}`,`월드 탄창 몸체 ${this.formatBounds(this.measureVisibleBounds(this.magazineModel.body))}`,`탄창 UUID ${this.magazineModel.root.uuid} · 장면 내 magazineRoot ${c.length}개`].join(`
`)}captureSmokeDiagnostic(e){this.scene.updateMatrixWorld(!0);const t=e.root.getWorldPosition(new P),i=t.clone().project(this.camera),s=this.renderer.domElement.clientWidth,r=this.renderer.domElement.clientHeight,a=(i.x*.5+.5)*s,o=(-i.y*.5+.5)*r,l=this.camera.position.distanceTo(t),c=r/(2*Math.tan(st.degToRad(this.camera.fov)/2)*Math.max(l,.001)),u=e.root.scale.x*2*c;this.lastSmokeDiagnostic=[`월드 ${this.formatVector(t)}`,`NDC ${this.formatVector(i)} · 화면 ${a.toFixed(1)}, ${o.toFixed(1)} px`,`추정 지름 ${u.toFixed(1)} px · 불투명도 ${e.material.opacity.toFixed(3)} · 나이 ${(e.age*1e3).toFixed(0)} ms`,`활성 장면 하위 ${this.isDescendantOf(e.root,this.scene)} · 유효 표시 ${this.isEffectivelyVisible(e.root)} · 카메라 레이어 ${!!(e.root.layers.mask&this.camera.layers.mask)}`].join(`
`)}updatePresentationDebug(){if(!this.presentationDebug||!this.debugOverlay)return;this.debugBounds.grip.copy(this.measureVisibleBounds(this.pistolModel.gripBody)),this.debugBounds.magazineBody.copy(this.measureVisibleBounds(this.magazineModel.body)),this.debugBounds.magazineFull.copy(this.measureVisibleBounds(this.magazineModel.root)),this.debugBounds.magazineBase.copy(this.measureVisibleBounds(this.magazineModel.basePlate)),this.debugBounds.magazineFeed.copy(this.measureVisibleBounds(this.magazineModel.feedEnd));const e=this.pistolModel.magazineSeatAnchor.getWorldPosition(new P),t=this.magazineModel.magazineInsertAnchor.getWorldPosition(new P),i=this.pistolModel.magazineSeatAnchor.getWorldQuaternion(new nt),s=this.magazineModel.magazineInsertAnchor.getWorldQuaternion(new nt);let r=0,a;this.muzzleSmokePool.forEach((o,l)=>{const c=this.debugSmokeMarkers[l];c&&(c.visible=o.active,o.active&&c.position.copy(o.root.position)),o.active&&(r+=1,a??=o)}),a&&a.age<.08&&this.captureSmokeDiagnostic(a),this.debugOverlay.dataset.enemyDepth=this.zombieModel.root.position.z.toFixed(3),this.debugOverlay.textContent=["프레젠테이션 진단 모드","초록 고리=착좌 · 빨강 팔면체=삽입 · 청록=총구 · 노랑=배출구 · 자홍=연기",`상태 ${this.presentationState}`,`앵커 거리 ${e.distanceTo(t).toFixed(5)} · 회전차 ${st.radToDeg(i.angleTo(s)).toFixed(3)}°`,`탄창 부모 ${this.magazineModel.root.parent?.name||"(이름 없음)"} · 활성 연기 ${r}`,"","[최근 착좌 측정]",this.lastMagazineDiagnostic,"","[최근 연기 측정]",this.lastSmokeDiagnostic].join(`
`)}spawnMuzzleSmoke(){const e=this.muzzleSmokePool.find(l=>!l.active)??this.muzzleSmokePool[0];if(!e)return;const t=new P,i=new nt,s=new P;this.pistolModel.muzzle.getWorldPosition(t),this.pistolModel.muzzle.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.07),a=new P(1,0,0).applyQuaternion(i).normalize(),o=new P(0,0,1).applyQuaternion(i).normalize();e.root.position.copy(t).addScaledVector(a,Ot.smokeMuzzleOffset*s.x),e.root.quaternion.copy(i),e.velocity.copy(a).multiplyScalar(Ot.smokeForwardSpeed).addScaledVector(new P(0,1,0),Ot.smokeUpSpeed).addScaledVector(o,Ot.smokeOutwardSpeed+r),e.baseScale=Math.max(s.x,.72)*Ot.smokeInitialScale,e.root.scale.setScalar(e.baseScale),e.material.opacity=Ot.smokeInitialOpacity,e.age=0,e.active=!0,e.root.visible=!0}ejectShellCasing(){const e=this.casingPool.find(o=>!o.active)??this.casingPool[0];if(!e)return;const t=new P,i=new nt,s=new P;this.pistolModel.ejectionPort.getWorldPosition(t),this.pistolModel.ejectionPort.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.12),a=new P(-.28+r*.35,Ot.casingUpSpeed+r,Ot.casingOutwardSpeed+r*.45);e.root.position.copy(t),e.root.quaternion.copy(i).multiply(new nt().setFromEuler(new wt(r,0,r*.6))),e.root.scale.setScalar(Math.max(s.x,.72)*Ot.casingScale),e.velocity.copy(a.applyQuaternion(i)),e.angularVelocity.set(10.5+r*8,15.5-r*7,8.5+r*5),e.materials.forEach(o=>{o.opacity=1}),e.age=0,e.active=!0,e.root.visible=!0,this.shotEffectSequence+=1}effectVariation(e,t){return Math.sin((e+1)*12.9898)*t}updateShotEffects(e){const t=e*this.playbackSpeed*this.firingSpeed;for(const i of this.muzzleSmokePool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Ot.smokeLifetime/1e3),1);i.root.position.addScaledVector(i.velocity,t),i.root.scale.setScalar(i.baseScale*(1+Ot.smokeExpansion*this.easeInOut(s)));const r=st.clamp((s-Ot.smokeFadeDelay)/(1-Ot.smokeFadeDelay),0,1);i.material.opacity=Ot.smokeInitialOpacity*Math.pow(1-r,1.25),s>=1&&(i.active=!1,i.root.visible=!1)}for(const i of this.casingPool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Ot.casingLifetime/1e3),1);i.velocity.y-=Ot.casingGravity*t,i.root.position.addScaledVector(i.velocity,t),i.root.rotateX(i.angularVelocity.x*t),i.root.rotateY(i.angularVelocity.y*t),i.root.rotateZ(i.angularVelocity.z*t);const r=st.clamp((1-s)*5,0,1);i.materials.forEach(a=>{a.opacity=r}),s>=1&&(i.active=!1,i.root.visible=!1)}}createProjectile(e){const t=new it,i=St[e].color,s=St[e].recoil>=3?.065:.042,r=new Ze(new En(s,7,7),new xt({color:i}));if(t.add(r),St[e].actionShock>0||St[e].wound>0){const a=new Ze(new Ht(s*.35,s,St[e].actionShock>0?.85:.42,6),new xt({color:i,transparent:!0,opacity:.68}));a.rotation.x=Math.PI/2,a.position.z=.3,t.add(a)}return t}async animateExplosion(e,t){const i=new it;i.position.copy(e);const s=new xt({color:16755778,transparent:!0,opacity:.8,depthWrite:!1}),r=new Ze(new En(.2,16,12),s),a=new xt({color:16766603,transparent:!0,opacity:1,side:fn,depthWrite:!1}),o=new Ze(new hr(.26,.32,32),a);o.quaternion.copy(this.camera.quaternion),i.add(r,o),this.scene.add(i);const l=1+Math.min(2,t/8);await this.gunTween(360,c=>{r.scale.setScalar(1+c*l*3),o.scale.setScalar(1+c*l*5),s.opacity=.8*(1-c)**2,a.opacity=1-c}),this.disposeObject(i)}async animateImpact(e,t){const i=new it;i.position.copy(t);const s=St[e].color,r=St[e].recoil>=3?7:St[e].wound>0?5:3,a=[];for(let o=0;o<r;o+=1){const l=St[e].wound>0?new En(.045,5,4):new Ic(.04),c=new xt({color:s,transparent:!0,opacity:.9}),u=new Ze(l,c);u.userData.direction=new P(Math.cos(o*2.4),Math.sin(o*1.8),Math.sin(o)*.4).normalize(),a.push(u),i.add(u)}this.scene.add(i),await this.gunTween(dt.impact,o=>{for(const l of a){const c=l.userData.direction;l.position.copy(c).multiplyScalar(o*(St[e].recoil>=3?.42:.25)),l.material.opacity=1-o}}),this.disposeObject(i)}async animateHitReaction(e){const t=zn.hitLean*(St[e].recoil>=3?1.5:1);await this.gunTween(dt.hitReaction,i=>{const s=Math.sin(i*Math.PI);this.zombieModel.root.rotation.z=s*t,this.zombieModel.root.position.x=this.actor.x-s*t,this.zombieModel.head.rotation.x=s*.12}),this.zombieModel.root.rotation.z=0,this.zombieModel.root.position.x=this.actor.x,this.zombieModel.head.rotation.x=0}clearCartridges(){for(const e of this.cartridges)this.disposeObject(e);this.cartridges.length=0}setMagazineRounds(e){for(let t=0;t<this.magazineModel.witnessRounds.length;t+=1){const i=this.magazineModel.witnessRounds[t],s=e[t];if(!i||(i.visible=!!s,!s))continue;const r=i.material;r.color.setHex(St[s].color),r.emissive.setHex(St[s].color),r.emissiveIntensity=St[s].wound>0?.32:.12,i.userData.ammoType=s,i.userData.sequenceIndex=t}}getMagazineInsertionPose(e,t){this.pistolModel.root.updateMatrixWorld(!0),this.magazineModel.magazineInsertAnchor.updateMatrix();const i=new P,s=new nt;this.pistolModel.magazineSeatAnchor.getWorldPosition(i),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(s);const r=new P(0,-1,0).applyQuaternion(s);i.addScaledVector(r,e*t);const o=new pt().compose(i,s,new P(t,t,t)).multiply(this.magazineModel.magazineInsertAnchor.matrix.clone().invert()),l=new P,c=new P;return o.decompose(l,s,c),{position:l,quaternion:s}}attachMagazineAtSeat(){const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0);const t=e.getWorldPosition(new P),i=e.getWorldQuaternion(new nt);this.pistolModel.magazineSeatAnchor.attach(e),this.magazineModel.magazineInsertAnchor.updateMatrix(),this.magazineModel.magazineInsertAnchor.matrix.clone().invert().decompose(e.position,e.quaternion,e.scale),this.pistolModel.root.updateMatrixWorld(!0);const r=e.getWorldPosition(new P),a=e.getWorldQuaternion(new nt);this.magazineParentingDiagnostic=`부모 전환 위치 점프 ${t.distanceTo(r).toFixed(6)} · 회전 점프 ${st.radToDeg(i.angleTo(a)).toFixed(6)}°`,this.seatedMagazineLocalMatrix=e.matrix.clone()}getSeatedMagazineLocalDrift(){if(!this.seatedMagazineLocalMatrix)return"측정 전";this.magazineModel.root.updateMatrix();const e=new P,t=new nt,i=new P,s=new P,r=new nt,a=new P;return this.magazineModel.root.matrix.decompose(e,t,i),this.seatedMagazineLocalMatrix.decompose(s,r,a),`${e.distanceTo(s).toFixed(6)} / ${st.radToDeg(t.angleTo(r)).toFixed(6)}° / ${i.distanceTo(a).toFixed(6)}`}isMagazineSeated(){if(this.magazineModel.root.parent!==this.pistolModel.magazineSeatAnchor)return!1;const e=new P,t=new P,i=new nt,s=new nt;return this.pistolModel.magazineSeatAnchor.getWorldPosition(e),this.magazineModel.magazineInsertAnchor.getWorldPosition(t),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(i),this.magazineModel.magazineInsertAnchor.getWorldQuaternion(s),e.distanceToSquared(t)<1e-6&&i.angleTo(s)<1e-6&&this.magazineModel.root.scale.distanceToSquared(new P(1,1,1))<1e-6}getZombieTarget(){return this.labArena?this.labArena.target():this.zombieModel.root.position.clone().add(new P(0,1.05,.15))}aimPistolAtTarget(e){const t=this.pistolModel.root;if(this.holdingAim=!0,this.firingStance==="aimed"){const i=this.layout.cameraPosition,r=(this.layout.weaponAim.z-i.z)/(e.z-i.z);t.position.lerpVectors(i,e,r),t.position.y-=.85*this.layout.pistolScale}else t.position.copy(this.layout.weaponAim);t.quaternion.copy(sc(t.position,e));for(let i=0;i<4;i+=1){t.updateMatrixWorld(!0);const s=new P;this.pistolModel.muzzle.getWorldPosition(s);const r=new P(1,0,0).applyQuaternion(t.quaternion).normalize(),a=e.clone().sub(s).normalize(),o=new nt().setFromUnitVectors(r,a);t.quaternion.premultiply(o).normalize()}t.updateMatrixWorld(!0),this.baseAimQuaternion.copy(t.quaternion),this.baseWeaponPosition.copy(t.position)}disposeObject(e){e.removeFromParent(),e.traverse(t=>{if(!(t instanceof Ze))return;t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.dispose())})}resetWeaponPose(){this.holdingAim=!1,this.chamberCheckCleanup?.(),this.pistolModel.root.position.copy(this.layout.weaponRest),un(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.setFromEuler(new wt(-.02,-.04,-.08)),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.pistolModel.slide.position.set(0,0,0)}async animateWeaponToReloadPose(){const e=this.pistolModel.root,t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=new nt().setFromEuler(new wt(-.02,-.04,-.08));t.distanceToSquared(this.layout.weaponRest)<1e-6&&i.angleTo(r)<1e-4&&Math.abs(s-this.layout.pistolScale)<1e-4||(this.presentationState="재장전 자세 전환",await this.gunTween(dt.weaponReloadTransition,o=>{const l=this.easeInOut(o);e.position.lerpVectors(t,this.layout.weaponRest,l),un(e.position,this.layout),e.quaternion.slerpQuaternions(i,r,l),e.scale.setScalar(st.lerp(s,this.layout.pistolScale,l))})),this.resetWeaponPose()}resize=()=>{if(this.destroyed)return;const e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;const i=j_(),s=Md(i.width,i.height);this.layout=ou(e,t,s),this.labArena&&(this.layout.pistolScale*=.76,this.layout.cameraPosition.y=2.75,this.layout.cameraTarget.y=.64),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.camera.aspect=Math.max(e,1)/Math.max(t,1),this.camera.fov=this.layout.cameraFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.labArena?.resize(this.camera),J_(this.layout,this.camera,this.pistolModel.stageAnchor.position,this.magazineModel.stageAnchor.position,this.getZombieTarget(),this.labArena?{...bd,weaponAim:{x:.82,y:.95},weaponRest:{x:.82,y:.95}}:void 0),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.magazineModel.root.scale.setScalar(this.magazineModel.root.parent===this.pistolModel.magazineSeatAnchor?1:this.layout.magazineScale),this.animationInProgress||(this.holdingAim?this.aimPistolAtTarget(this.getZombieTarget()):this.pistolModel.root.position.copy(this.layout.weaponRest)),un(this.pistolModel.root.position,this.layout,this.holdingAim?this.baseWeaponPosition:this.layout.weaponAim),this.renderer.setSize(e,t,!1)};handleVisibilityChange=()=>{this.updateActivity()};handleBlur=()=>{this.windowBlurred=!0,this.updateActivity()};handleFocus=()=>{this.windowBlurred=!1,this.updateActivity()};updateActivity(){this.paused=document.hidden||this.windowBlurred,this.audio.setActive(!this.paused),this.clock.getDelta()}tick=()=>{if(this.destroyed)return;const e=Math.min(this.clock.getDelta(),.05);if(this.paused||!this.host.isConnected){this.animationFrame=requestAnimationFrame(this.tick);return}if(this.elapsed+=e,this.updateShotEffects(e),this.labArena?.tick(e),this.weaponHeatVisual.update(e),this.prototypeFlash>0){this.prototypeFlash=Math.max(0,this.prototypeFlash-e);const t=this.prototypeFlash/.14;this.muzzleFlash.intensity=8*t,this.pistolModel.slide.position.x=-.34*t*(this.prototypeHeavyKick?1.12:1)}this.updatePresentationDebug();for(const t of this.enemyActors){const i=t.model;if(!t.fallen){i.root.position.y=Math.sin(this.elapsed*2.35)*.032;const s=Math.sin(this.elapsed*3.1)*.16;if(i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,i.leftArm.rotation.z=-.08+s*.35,i.rightArm.rotation.z=.08-s*.35,t.posture&&(i.leftArm.rotation.x=t.posture==="guard"?1.55:t.posture==="recovery"?.35:1.1,i.rightArm.rotation.x=t.posture==="guard"?1.65:t.posture==="recovery"?.4:1.25),i.head.rotation.y=Math.sin(this.elapsed*1.45)*.045,i.threatHalo.visible){const r=1+Math.sin(this.elapsed*4.2)*.055;i.threatHalo.scale.setScalar(r),i.threatHalo.rotation.z=this.elapsed*.18}}i.root.position.z+=(t.targetZ-i.root.position.z)*Math.min(e*4,1)}this.renderer.render(this.scene,this.camera),this.animationFrame=requestAnimationFrame(this.tick)};tween(e,t,i=()=>this.firingSpeed){return new Promise(s=>{let r=0,a=performance.now();const o=l=>{if(this.destroyed){s();return}const c=Math.min(Math.max(l-a,0),50);a=l,this.paused||(r+=c*i());const u=Math.min(r/e,1);t(u),u<1?requestAnimationFrame(o):s()};requestAnimationFrame(o)})}gunTween(e,t){return this.tween(e,t,()=>this.playbackSpeed*this.firingSpeed)}gunWait(e){return this.gunTween(e,()=>{})}easeInOut(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}easeOutBack(e){return 1+(1.32+1)*Math.pow(e-1,3)+1.32*Math.pow(e-1,2)}}const Vn={missionFailureMode:"minor",failureHeal:2,web:[16,20,24],survivorHp:18,cache:[30,38,46],heat:{min:10,max:32},bonusCredits:1},Pi={rescue:{name:"생존자 구조",tag:"combat",weight:1},cache:{name:"봉인된 보급함",tag:"combat",weight:1},specimen:{name:"감염체 표본",tag:"fixedGroup",weight:1},device:{name:"열 반응 장치",tag:"combat",weight:1}};function dx(n,e=Vn.missionFailureMode){const t={definition:n,status:"offered",failureMode:e};if(n.kind!=="specimen"){const i=n.kind==="rescue"?n.web+n.survivorHp:n.kind==="cache"?n.threshold:1;t.neutral={recipient:"neutral",hp:i,maxHp:i,wound:0,vulnerable:null,explosionStack:0,shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0}}return t}function ya(n){const e=n.neutral.hp,t=n.definition.kind==="rescue"?n.definition.survivorHp:0;return{web:Math.max(0,e-t),survivor:Math.min(e,t)}}function zi(n){return n?.status==="active"&&n.neutral?n.definition.id:void 0}function hs(n,e,t){if(n.status!=="active"||(n.status=e?"succeeded":"failed",e||n.failureMode==="none"))return;const i=t.find(s=>s.hp>0&&s.hp<s.maxHp);if(i){const s=Math.min(Vn.failureHeal,i.maxHp-i.hp);i.hp+=s,n.failureHeal={targetId:i.id,amount:s}}}function hx(n){if(!(!n||n.status==="offered"||n.status==="active"))return{id:n.definition.id,status:n.status}}const Ed={damageMultiplierPerPoint:.01,turnCoolingRate:.5},rc={radius:1,consumption:.5};function ac(n){return 100+n*(Ed.damageMultiplierPerPoint*100)}function Nc(n){return ac(n)/100}const Fc=Object.freeze({halfWidth:8,depth:16,neighborRadius:3}),Li=4,Td=.15;function oc(n){const e=n.reduce((t,i)=>Math.max(t,i.order),0);return Number.isSafeInteger(e+1)?e+1:([...n].sort((t,i)=>t.order-i.order).forEach((t,i)=>{t.order=i+1}),n.length+1)}const fx={approach:1,advance:1,preparation:1,summonHp:35,burstDamage:32,burstRadius:3.2};function bi(n,e,t,i={}){return Object.freeze({name:n,hp:e,footprint:t,contact:0,stats:Object.freeze({...fx,...i})})}const Dt=Object.freeze({remnant:bi("잔존자",90,.4),pouncer:bi("도약수",60,.52,{advance:3}),rambeast:bi("충각수",325,.72,{approach:.8,advance:3.3}),burstSac:bi("파열낭",45,.46,{approach:.7}),artillery:bi("포격체",100,.66,{approach:0,preparation:3}),broodmother:bi("무덤어미",350,1,{approach:.6}),colossus:bi("성채수",2e3,1.4,{approach:.5,advance:2.5,preparation:2})}),ui=n=>({...Dt[n.archetype].stats,...n.overrides});function px(n){const e=n.halfWidth*2,t=Math.hypot(e,n.depth),i=2*Dt.remnant.footprint;return e>=i&&n.depth>=i&&Number.isSafeInteger(Math.ceil(t*100))&&Number.isFinite(n.neighborRadius)&&n.neighborRadius>=0}const mx=n=>Dt[n.archetype].contact,ca=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function sr(n,e,t){return n.filter(i=>i.id!==e.id&&ca(i.position,e.position)<=t+Number.EPSILON*t*4)}function rr(n,e,t){const i=Dt[t.archetype].footprint,{x:s,z:r}=t.position;return Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s)<=n.halfWidth-i&&r>=i&&r<=n.depth-i&&e.every(a=>a.id===t.id||ca(t.position,a.position)+1e-12>=i+Dt[a.archetype].footprint+Td)}function gx(n,e,t){const i=Dt[t.archetype].footprint,s={x:Math.max(i-n.halfWidth,Math.min(n.halfWidth-i,t.position.x)),z:Math.max(i,Math.min(n.depth-i,t.position.z))};if(rr(n,e,{...t,position:s}))return s;for(let r=1;r<=12;r++){const a=r*8;for(let o=0;o<a;o++){const l=o*Math.PI*2/a,c={x:s.x+Math.cos(l)*r*.5,z:s.z+Math.sin(l)*r*.5};if(rr(n,e,{...t,position:c}))return c}}}function vx(n,e,t,i){if(e.length>=Li)return;const s=e.find(a=>a.id===t.ownerId);if(!s)return;const r=Dt[s.archetype].footprint+Dt[t.archetype].footprint+Td;for(const a of[1.25,.625,0]){const o=r+a;for(let l=0;l<12;l++){const c=l*Math.PI/6,u={x:i.x+o*Math.cos(c),z:i.z+o*Math.sin(c)};if(rr(n,e,{...t,position:u}))return u}}}const _x=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),xx=n=>_x.format(Math.hypot(n.x,n.z))+" m",Hn=n=>n.hit===0,uu=n=>n.slot===n.magazine.length-1,du=n=>n.magazine[n.slot]===n.magazine[n.slot-1],yx={single:n=>n.hits===1,afterFirst:n=>n.hit>0,firstMulti:n=>n.hits>1&&Hn(n),lastMulti:n=>n.hits>1&&n.hit===n.hits-1},Mx={matchingEnds:n=>Hn(n)&&uu(n)&&n.magazine[0]===n.magazine[n.slot],edge:n=>Hn(n)&&(n.slot===0||uu(n)),firstAgainst:n=>n.target.recipient!=="neutral"&&n.target.directHitsThisTurn===0,repeatedTarget:(n,e)=>n.target.recipient!=="neutral"&&Hn(n)&&n.target.shotsThisTurn+1>=e,lowHealth:(n,e)=>Hn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,highHealth:(n,e)=>Hn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100>=n.target.maxHp*e,consecutive:n=>Hn(n)&&du(n),alternating:n=>Hn(n)&&!du(n)&&n.magazine.indexOf(n.magazine[n.slot])<n.slot,afterStatus:n=>Hn(n)&&n.statusOnlyBefore};class Pn{modifiers;constructor(e={}){this.modifiers=xd(e).flatMap(t=>bt[t].modifiers.map(i=>({mod:i,id:t})))}direct(e,t,i=[]){let s=e;for(const{id:r,mod:a}of this.modifiers){if(a.kind!=="baseDamage"||!(yx[a.condition]?.(t)??("target"in t&&Mx[a.condition]?.(t,a.threshold??0))))continue;const l=Math.max(0,s+a.value);i.push({id:r,kind:a.kind,before:s,after:l,hit:t.hit}),s=l}return s}transferRate(e,t,i,s){const r=this.adjust("transferBps",e,i,{hit:s});return t?this.adjust("vulnerableTransferBps",r,i,{hit:s}):r}adjust(e,t,i,s={}){let r=t;for(const{id:a,mod:o}of this.modifiers){if(o.kind!==e||o.kind==="heatOnShot"&&!o.positions.includes(s.shot??0))continue;const l=Math.max(0,Math.min(s.max??1/0,r+o.value));l!==r&&i.push({id:a,kind:e,before:r,after:l,hit:s.hit}),r=l}return r}}function la(n,e,t,i=0,s,r=[],a){const o=typeof t=="number"?n.vulnerable?.percent??0:t.vulnerabilityPercent,l=T=>o?Math.round(T*(100+o)/100):T,c=typeof t=="number"?l(t):Math.round(t.base*(100+o)*t.heatPercent/1e4);if(n.hp<=0||n.phase==="victory"||n.phase==="defeat"||!(c>0))return;if(!Number.isInteger(c))throw new RangeError("보정 피해는 반올림이 끝난 정수여야 합니다.");if(!Number.isSafeInteger(i)||i<0)throw new RangeError("전이율은 0 이상의 정수 베이시스 포인트여야 합니다.");const u=n.hp,d=e!=="environment"&&e!=="explosion"&&e!=="burst",f=n.previousQualifyingHit;let m=d&&f?Math.max(f.ownTransferBps,i):0;m&&s&&(m=s.transferRate(m,!!n.vulnerable,r,a));const g=d&&f?Number(BigInt(f.finalDamage)*BigInt(m)/10000n):0,_=l(g),p=l(n.wound),h=c+p+_,x=Math.max(0,u-h),y=u===1/0?0:u-x,v={source:e,modifiedDamage:c,ownTransferBps:i,appliedTransferBps:m,impactBonus:_,woundDamage:p,damage:h,before:u,after:x,removed:y},M={...n,hp:x};return x===0?(M.wound=0,M.explosionStack=0,M.previousQualifyingHit=null,M.qualifyingHitCount=0):d&&(M.previousQualifyingHit={finalDamage:h,ownTransferBps:i},M.qualifyingHitCount++),{hit:v,state:M}}function bx(n,e,t,i,s=0,r,a,o=[],l,c=[],u=s){const d=[...n],f=d[e],m=[];let g=0,_=null;if(!t||!f||f.hp<=0||f.phase==="victory"||f.phase==="defeat")return{formation:d,hits:m,attemptedHits:g,explosion:_,remainingAtOrigin:0};const p=l??d.flatMap((M,T)=>M.hp>0&&Math.abs(T-e)<=rc.radius?[T]:[]),h=f.explosionStack;for(const[M,T]of i.entries()){const C=c[M]??e,E=d[C];if(E.hp<=0)continue;g++;const b=la(E,t,typeof T=="number"?T:T(E),M===0?u:s,a,o,M);b&&(m.push({...b.hit,directIndex:M,lane:C}),d[C]={...b.state,directHitsThisTurn:E.directHitsThisTurn+1})}if(h>0){_={origin:e,power:h,hits:[]};for(const M of p){const T=la(d[M],"explosion",h);T&&(_.hits.push({lane:M,hit:T.hit}),d[M]=T.state)}}const x=(r?.consumption??rc.consumption)*100,y=h&&a?a.adjust("explosionConsumptionPercent",x,o,{max:100}):x,v=Math.floor(h*(100-y)/100);for(const M of p){const T=d[M];if(!T.hp)continue;const C=M===e?v:T.explosionStack,E=M===e?r?.stack:r?.adjacentStack,b=C+(E??0);b!==T.explosionStack&&(d[M]={...T,explosionStack:b})}return{formation:d,hits:m,attemptedHits:g,explosion:_,remainingAtOrigin:v}}const Sx={standard:{role:"attack",name:"표준탄",family:"HEALTH",base:9,heat:14},reinforced:{role:"attack",name:"강화탄",family:"HEALTH",base:20,heat:3},follow_up:{role:"attack",name:"후속탄",family:"HEALTH",base:8,previousRatio:.5,heat:5},finisher:{role:"attack",name:"종결탄",family:"HEALTH",base:8,lastBonus:1,heat:12},execution:{role:"attack",name:"처형탄",family:"HEALTH",base:6,threshold:30,bonus:2.5,heat:9},vulnerability:{role:"attack",name:"취약탄",family:"HEALTH",base:0,percent:25,turns:2,heat:5},pain:{role:"attack",name:"고통탄",family:"HEALTH",base:10,bonusFactor:2,heat:7},resonance:{role:"attack",name:"동조탄",family:"HEALTH",base:6,perRound:4,heat:4},mixed:{role:"attack",name:"혼합탄",family:"HEALTH",base:8,perType:2,heat:6},copy:{role:"attack",name:"복제탄",family:"HEALTH",base:0,heat:0},wounding_round:{role:"attack",name:"절개탄",family:"WOUND",base:5,wound:3,heat:5},serrated_round:{role:"attack",name:"톱니탄",family:"WOUND",base:3,wound:6,heat:5},split_round:{role:"attack",name:"분열탄",family:"HEALTH",base:3,hits:3,heat:5},pursuit_round:{role:"attack",name:"추격탄",family:"HEALTH",base:7,pursuitDamage:5,heat:5},echo_round:{role:"attack",name:"반향탄",family:"HEALTH",base:5,echoDamage:5,heat:5},conduit_round:{role:"attack",name:"매개탄",family:"IMPACT",base:4,transferBps:4e3,heat:5},pulse_round:{role:"attack",name:"맥동탄",family:"IMPACT",base:4,hits:2,transferBps:2e3,heat:5},wedge_round:{role:"attack",name:"쐐기탄",family:"HEALTH",base:2,secondHit:8,heat:5},convergence_round:{role:"attack",name:"집속탄",family:"HEALTH",base:4,perPriorHit:2,heat:5},explosive:{role:"attack",name:"폭발탄",family:"EXPLOSION",base:5,heat:5,stack:4},highExplosive:{role:"attack",name:"고폭탄",family:"EXPLOSION",base:6,heat:5,stack:6},stickyCharge:{role:"attack",name:"접착폭약탄",family:"EXPLOSION",base:1,heat:5,stack:8},dispersal:{role:"attack",name:"확산탄",family:"EXPLOSION",base:3,heat:5,stack:2,adjacentStack:2},residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumption:.25}};function wn(n,e,t,i){return{role:"support",family:"SUPPORT",base:0,heat:0,name:n,scope:e,summary:t,detail:i}}const wx={amplify_round:wn("증폭탄","다음 탄","중첩 ×2","고유 상처·폭발치 부여량을 두 배로 늘립니다. 인접 부여도 포함합니다."),lead_round:wn("선도탄","남은 탄","첫 타격 +6","첫 발로 장전하면 뒤따르는 공격탄마다 첫 타격의 기본 피해가 6 증가합니다."),repeat_round:wn("반복탄","다음 탄","첫 타격 1회 추가","첫 고유 타격의 기본값으로 주 표적을 한 번 더 타격합니다."),overheat_round:wn("과열탄","남은 탄","고유 발열 ×2","이후 공격탄의 고유 발열만 두 배로 늘립니다."),terminal_round:wn("종착탄","다음 탄","종결 조건 충족","다음 공격이 종결탄 또는 그 복제이면 마지막 탄 조건을 충족합니다. 다른 공격도 효과를 소모합니다."),insulate_round:wn("보온탄","턴 종료","냉각량 0","이번 턴의 일반 냉각을 건너뜁니다. 적은 평소처럼 행동합니다."),heat_charge_round:wn("열전환탄","다음 탄","소모 열 ×1.5","현재 열의 절반을 내림하여 최대 20 소모하고 그 1.5배를 내림해 첫 타격에 더합니다."),preserve_round:wn("보존탄","다음 탄","특수탄 1발 보존","다음 공격탄이 특수탄이면 재고를 보존합니다. 표준탄도 효과를 소모합니다."),bank_round:wn("축적탄","다음 턴","선행 공격당 +6","앞서 활성화한 공격탄마다 다음 턴 첫 공격의 첫 타격에 +6, 최대 +18."),conduct_round:wn("전도탄","다음 탄","전이율 ≥30%","첫 직접 타격의 고유 충격 전이율을 최소 30%로 올립니다.")},Te={...Sx,vent_round:{role:"attack",name:"방열탄",family:"HEALTH",base:8,heat:0,detail:"열을 최대 20 소모해 첫 타격에 더하고 남은 열로 피해를 계산합니다."},bequest_round:{role:"attack",name:"유산탄",family:"HEALTH",base:10,heat:3,detail:"직접 처치 시 남은 상처·기폭 후 폭발치의 절반을 가장 가까운 이웃에게 넘깁니다."},relay_round:{role:"attack",name:"중계탄",family:"HEALTH",base:6,heat:5,detail:"주 표적 전환 시 직전 공격의 직접 피해 75%를 내림해 최대 24 더합니다."},transmute_round:{role:"attack",name:"전환탄",family:"HEALTH",base:6,heat:4,detail:"상처를 최대 4 소모합니다. 기폭 후 표적이 생존하면 소모량의 두 배를 폭발치로 부여합니다."},fork_round:{role:"attack",name:"분기탄",family:"HEALTH",base:6,heat:4,detail:"주 표적과 가장 가까운 인접 적에게 각각 기본 피해 6을 줍니다."},linked_round:{role:"attack",name:"연동탄",family:"HEALTH",base:6,heat:4,detail:"앞서 활성화한 지원탄 종류마다 기본 피해 4의 타격을 최대 두 번 추가합니다."},...wx};function Mt(n){return typeof n=="string"&&Object.hasOwn(Te,n)}function bn(n){return Te[n].role==="support"}class Ex{constructor(e){this.bank=e}bank;activated=new Set;pending=new Map;attacks=0;prepared=0;activate(e,t,i){const s=e==="heat_charge_round"?Math.min(20,Math.floor(i/2)):0,r=e==="heat_charge_round"?Math.floor(s*1.5):e==="bank_round"?Math.min(18,this.attacks*6):1,a=this.pending.get(e),o=e==="lead_round"&&t!==0?"첫 탄 조건 불충족":r?a&&a.value>=r?"중복 · 추가 효과 없음":"":e==="bank_round"?"앞선 공격 없음":"사용할 열 없음",l={index:t,round:e,value:r,heatBefore:i,heatAfter:i-(o?0:s),applied:!o,note:o||(e==="bank_round"||e==="heat_charge_round"?"+"+r:Te[e].summary)};return this.activated.add(e),o||(this.pending.set(e,l),e==="bank_round"&&(this.prepared=r)),l}consumeAttack(){this.attacks++,this.bank=0;for(const e of this.pending.keys())Te[e].scope==="다음 탄"&&this.pending.delete(e)}}function ua(n,e){const t=Array.from(n);return e>0&&t.length===e&&t.every(Mt)?Object.freeze(t):null}function Tx(n,e,t=0){const i=new Map;for(const p of n)i.set(p,(i.get(p)??0)+1);const s=Math.max(0,...i.values());let r={source:null,bonus:0};const a=new Ex(t);let o,l=0,c,u=!1;const d=new Pn(e);function f(p,h,x){const y=[],v=x.hasFired?x.weaponHeat:d.adjust("openingHeat",x.weaponHeat,y),M=a.activate(p,h,v);return M.heatAfter+=d.adjust("heatOnShot",0,y,{shot:h+1}),c=void 0,u=!1,{...M,activations:y}}function m(p,h,x,y,v,M,T=h){const C=n[x];if(bn(C))throw new Error("지원탄에는 공격 표적을 지정할 수 없습니다.");let E=p[h];const b=a.pending,S=[];if(C!=="copy"){const le=Te[C].base;let Q=0;if(C==="follow_up"){const _e=d.adjust("inheritancePercent",Te.follow_up.previousRatio*100,S);Q=l*_e/100}C==="finisher"&&x===n.length-1&&(Q=le*Te.finisher.lastBonus),C==="execution"&&Number.isFinite(E.maxHp)&&E.hp*100<=E.maxHp*Te.execution.threshold&&(Q=le*Te.execution.bonus),C==="resonance"&&(Q=s*Te.resonance.perRound),C==="mixed"&&(Q=i.size*Te.mixed.perType),C==="convergence_round"&&(Q=E.qualifyingHitCount*Te[C].perPriorHit),C==="relay_round"&&o!==void 0&&T!==o&&(Q=Math.min(24,Math.floor(l*.75))),r={source:C,bonus:Q},C==="linked_round"&&(r.linkedHits=Math.min(2,a.activated.size)),C==="pursuit_round"&&c!==void 0&&c!==Te[C].family&&(r.pursuitDamage=Te[C].pursuitDamage)}const{source:R,bonus:D}=r;let O=y.hasFired?y.weaponHeat:d.adjust("openingHeat",y.weaponHeat,S);const z=R==="vent_round"?Math.min(O,20):0;O-=z;const H=R==="transmute_round"?Math.min(4,E.wound):0;H&&(E={...E,wound:E.wound-H},p=p.map((le,Q)=>Q===h?E:le));let G=R?E.vulnerable?.percent??0:0;R==="pain"&&(G*=Te.pain.bonusFactor);const N=R?Te[R]:void 0,F=N?.base??0,ee=N&&"hits"in N?N.hits:1,Y=F>0?Array(ee).fill(F):[];N&&"secondHit"in N&&Y.push(N.secondHit),r.pursuitDamage&&Y.push(r.pursuitDamage);const de=[];R==="fork_round"&&M!==void 0&&(de[Y.length]=M,Y.push(F));for(let le=0;le<(r.linkedHits??0);le++)Y.push(4);b.has("repeat_round")&&F&&Y.push(F);const X=R==="finisher"&&!D&&b.has("terminal_round")?F:0,ye=z+X+a.bank+(b.get("heat_charge_round")?.value??0)+(b.has("lead_round")?6:0),Ne=b.has("amplify_round")?2:1,q=N&&"transferBps"in N?N.transferBps:0,se=E.hp;let ne=0;const we=[],Se=Y.map((le,Q)=>_e=>{const Oe=d.direct(le+(Q===0?D+ye:0),{magazine:n,slot:x,hit:Q,hits:Y.length,statusOnlyBefore:u,target:_e},S);we.push({original:le,adjusted:Oe});const Ie=de[Q]===void 0?G:_e.vulnerable?.percent??0;return ne+=Oe*(100+Ie)/100,{base:Oe,vulnerabilityPercent:Ie,heatPercent:ac(O)}}),Ue=E.recipient!=="neutral",ct=Ue&&N&&"stack"in N?{...N,stack:N.stack*Ne,adjacentStack:("adjacentStack"in N?N.adjacentStack:0)*Ne}:void 0,Ce=bx(p,h,R?C:null,Se,q,ct,d,S,v,de,b.has("conduct_round")?Math.max(3e3,q):q);E=Ce.formation[h];const{hits:I,explosion:te,attemptedHits:K}=Ce,ae=Y.slice(0,K).reduce((le,Q)=>le+Q,0),J=I.reduce((le,Q)=>le+Q.damage,0)+(te?.hits.find(le=>le.lane===h)?.hit.damage??0);l=I.reduce((le,Q)=>le+Q.modifiedDamage,0);const ce=E.hp,oe=Ue&&R==="vulnerability"&&ce>0,me=Ue&&ce>0&&N&&"wound"in N?N.wound*Ne:0,Ve=oe?d.adjust("vulnerabilityPercent",Te.vulnerability.percent,S):0;u=oe&&!I.length&&!te?.hits.length;const ke=oe?{percent:Ve,remaining:Te.vulnerability.turns}:E.vulnerable,L=O+d.adjust("heatOnShot",Te[C].heat*(b.has("overheat_round")?2:1),S,{shot:x+1});o=T,c=Te[C].family;const w=ce>0&&N&&"echoDamage"in N?N.echoDamage:void 0;Ce.formation[h]={...E,shotsThisTurn:E.shotsThisTurn+1,wound:E.wound+me,explosionStack:E.explosionStack+(ce>0?H*2:0),vulnerable:ke};const V=se===1/0?0:se-ce,j={amplify_round:!!me||!!ct?.stack&&ce>0||!!ct?.adjacentStack&&Ce.formation.some((le,Q)=>Q!==h&&v?.includes(Q)&&le.hp>0),conduct_round:!!F&&q<3e3,repeat_round:!!F&&I.some(le=>le.directIndex===Y.length-1),preserve_round:C!=="standard",terminal_round:!!X,overheat_round:Te[C].heat>0,lead_round:!!F,heat_charge_round:!!F,bank_round:!1,insulate_round:!1},re=[...b.values()].filter(le=>["다음 탄","남은 탄"].includes(Te[le.round].scope)).map(le=>({index:le.index,useful:j[le.round]})),Z=b.has("preserve_round")&&C!=="standard",Pe=a.bank;a.consumeAttack();const pe={...!Ue&&{neutralTarget:!0},index:x,round:C,supportUses:re,preserved:Z,bankUsed:Pe,spentHeat:z,convertedWound:H,before:se,after:ce,removed:V,baseDamage:ae,preHeatDamage:ne,damage:J,percent:G,applied:oe,heatBefore:O,heatAfter:L,hits:I,woundApplied:me,source:R,bonus:D,explosion:te,appliedVulnerability:Ve,activations:S,directBases:we},Re=Ue&&R==="bequest_round"&&I.some(le=>le.lane===h&&le.after===0)?{wound:Math.floor(p[h].wound/2),explosionStack:Math.floor(Ce.remainingAtOrigin/2)}:void 0;return{formation:Ce.formation,shot:pe,echoPower:w,inheritance:Re}}function g(p,h,x){const y=[],v=la(p,"echo",{base:h,vulnerabilityPercent:p.vulnerable?.percent??0,heatPercent:ac(x)},0,d,y);return v&&{...v,activations:y}}function _(p){const h=[];return{cooling:a.pending.has("insulate_round")?0:d.adjust("cooling",p*Ed.turnCoolingRate,h),activations:h}}return{fire:m,echo:g,cool:_,activate:f,support:a}}function hu(n){return{...n,shotsThisTurn:0,directHitsThisTurn:0,wound:Math.floor(n.wound/2),previousQualifyingHit:null,qualifyingHitCount:0}}function Ax(n){const e=n.vulnerable;return{...n,vulnerable:e&&e.remaining>1?{...e,remaining:e.remaining-1}:null}}const Rx={artillery:12,shockwave:18},Cx=2,Ad=.5;function Rd(n,e=!1){return{...structuredClone(n),maxHp:n.hp,hp:n.initialHp??n.hp,aiStep:0,deathProcessed:!1,shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0,wound:0,explosionStack:n.initialExplosion??0,...e&&n.archetype==="broodmother"?{summonsRemaining:Cx}:{},bossPhase:e&&n.archetype==="colossus"?(n.initialHp??n.hp)<=n.hp*Ad?2:1:void 0,vulnerable:n.initialVulnerability?{percent:n.initialVulnerability,remaining:Te.vulnerability.turns}:null}}function Px(n,e){return n.map(t=>Rd(t,e)).sort((t,i)=>t.order-i.order)}function Cd(n){const e=[];for(;;){const t=n.find(a=>a.hp===0&&!a.deathProcessed);if(!t)break;if(t.deathProcessed=!0,e.push({type:"death",enemyId:t.id}),t.archetype==="broodmother")for(const a of n.filter(o=>o.hp>0&&o.ownerId===t.id))a.hp=0,a.deathProcessed=!0,e.push({type:"collapse",enemyId:a.id,ownerId:t.id});if(t.archetype!=="burstSac")continue;const{burstDamage:i,burstRadius:s}=ui(t),r=[];for(const a of sr(n,t,s)){const o=la(a,"burst",i);o&&(Object.assign(a,o.state),r.push({targetId:a.id,hit:o.hit}))}e.push({type:"burst",enemyId:t.id,hits:r})}for(const t of n)t.bossPhase===1&&t.hp>0&&t.hp<=t.maxHp*Ad&&(t.bossPhase=2,t.aiStep=0);return e}function Ma(n,e=n.aiStep){if(n.bossPhase===2)return e%2===0?"windup":"ranged";if(n.summonsRemaining===0)return"move";const{preparation:t}=ui(n);switch(n.archetype){case"pouncer":return e%(t+1)<t?"prepare":"leap";case"artillery":return e<t?"aim":"ranged";case"broodmother":return e%(t+1)===0?"summon":"move";case"rambeast":case"colossus":{const i=e%(t+2);return i===0?"move":i<=t?n.archetype==="colossus"?"windup":"brace":n.archetype==="colossus"?"heavyAdvance":"charge"}default:return"move"}}const Lx=new Set(["prepare","brace","aim","windup"]);function Ix(n){return n.hp>0&&n.aiStep>0&&Lx.has(Ma(n,n.aiStep-1))}function Dx(n){const e=Ma(n);if(n.bossPhase===2)return e==="windup"?"2단계 · 충격파 준비":"2단계 · 충격파";const{preparation:t}=ui(n),s=e==="aim"?`포격 준비 ${n.aiStep+1}/${t}`:{move:"접근",prepare:"도약 준비",leap:"도약",brace:"돌진 준비",charge:"돌진",aim:"포격 준비",ranged:"포격",summon:"소환",skipSummon:"소환 대기",windup:"강습 준비",heavyAdvance:"강습"}[e];return n.bossPhase===1?`1단계 · ${s}`:s}function Pd(n,e){return n==="move"?ui(e).approach:n==="leap"||n==="charge"||n==="heavyAdvance"?ui(e).advance:0}function Ld(n,e=Ma(n)){if(n.hp<=0)return;if(e==="ranged"){const r=n.bossPhase===2?"shockwave":"artillery";return{kind:"ranged",cause:r,damage:Rx[r]}}const t=Math.hypot(n.position.x,n.position.z),i=Pd(e,n);if(i>0&&Math.max(0,t-i)<=mx(n))return{kind:"contact"}}function Id(n,e,t,i=!1){let s=Ma(t);const r=[],a=ui(t),o=Ld(t,s);switch(t.aiStep++,s){case"ranged":i&&t.archetype==="artillery"&&(t.aiStep=0);break;case"summon":{let l=e.length+1;for(;e.some(d=>d.id===`spawn-${l}`);)l++;const c={id:`spawn-${l}`,order:0,archetype:"remnant",hp:a.summonHp,position:t.position,ownerId:t.id},u=vx(n,e.filter(d=>d.hp>0),c,t.position);if(!u){s="skipSummon";break}e.push(Rd({...c,position:u,order:oc(e)})),t.summonsRemaining!==void 0&&t.summonsRemaining--,r.push({type:"spawn",enemyId:c.id,ownerId:t.id});break}case"move":case"leap":case"charge":case"heavyAdvance":{const l=Math.hypot(t.position.x,t.position.z),c=Pd(s,t),u=Math.max(0,l-c),d=l>0?u/l:0;t.position={x:t.position.x*d,z:t.position.z*d};break}}return{action:s,threat:o,events:r}}function Ux(n,e){const t=new Map,i=structuredClone(e.filter(r=>r.hp>0)),s=[...i];for(const r of s){const{threat:a}=Id(n,i,r,!0);a&&t.set(r.id,{inTurns:1,threat:a})}for(const r of s){if(t.has(r.id))continue;const a=Ld(r);a&&t.set(r.id,{inTurns:2,threat:a})}return t}function Dd(n){if(!Object.entries(n).every(([e,t])=>Mt(e)&&e!=="standard"&&Number.isSafeInteger(t)&&t>=0))throw new RangeError("특수탄 보유량은 0 이상의 정수여야 합니다.");return{...n}}function ar(n,e,t=[]){if(e==="standard")return 1/0;const i=n[e]??0;return!Number.isSafeInteger(i)||i<0?0:i-t.filter(s=>s===e).length}function Hs(n,e,t){const i=[];for(let s=0;s<t;s++){const r=e[s];i.push(Mt(r)&&ar(n,r,i)>0?r:null)}return i}function Ms(n,e){const t=Hs(n,e,e.length);return e.every((i,s)=>t[s]===i)}function fu(n,e){if(e==="standard")return n;const t=ar(n,e);if(t<1)throw new RangeError("남은 탄약이 부족합니다.");return{...n,[e]:t-1}}function pu(n,e,t,i,s){if(n.enemies.length>Li)throw new RangeError("최대 네 마리까지 배치할 수 있습니다.");if(i!==void 0&&(!Number.isSafeInteger(i)||i<=0))throw new RangeError("진입 체력이 올바르지 않습니다.");const r=Px(n.enemies,i!==void 0);return{arena:{...n.arena},enemies:r,playerHp:i,...s&&{mission:dx(s)},targetId:r.find(a=>a.id===t)?.id??r[0]?.id??"",weaponHeat:n.initialHeat??0,hasFired:!1,turns:0,phase:"planning",ownedAmmo:{...e},remainingAmmo:Dd(e),stats:{cartridges:0,hits:0,damageTaken:0,usedAmmo:{},hpRemoved:0,overkill:0,kills:0,summons:0,collapses:0,damage:{direct:0,echo:0,wound:0,impact:0,explosion:0,burst:0},activations:{}}}}function Nx(n,e){return n.phase!=="planning"||e!==zi(n.mission)&&!n.enemies.some(t=>t.id===e&&t.hp>0)?n:{...n,targetId:e}}function Fx(n,e){const t=n.mission;if(n.phase!=="planning"||n.hasFired||!t||t.status!==(e?"offered":"active"))return n;const i={...n,mission:{...t,status:e?"active":"offered"}};return Ys(i),i}function Ys(n){if(n.targetId===zi(n.mission))return;const e=n.enemies.find(i=>i.id===n.targetId);if(e&&e.hp>0)return;const t=n.enemies.filter(i=>i.hp>0);n.targetId=(t.find(i=>i.order>(e?.order??-1/0))??t[0])?.id??""}function mu(n){const e=n.mission;if(e?.status!=="active"||e.definition.kind!=="specimen")return!1;const t=e.definition.markedId;return n.enemies.every(i=>i.hp<=0||i.id===t)}function gu(n,e,t,i){const s=n.mission;if(s?.status==="active"){const r=s.definition;r.kind==="specimen"?n.enemies.some(a=>a.id===r.markedId&&a.hp===0)&&hs(s,e,n.enemies):t===r.id&&(r.kind==="device"&&i!==void 0?(s.contactHeat=i,hs(s,i>=r.minHeat&&i<=r.maxHeat,n.enemies)):s.neutral.hp===0&&hs(s,r.kind==="cache",n.enemies))}Ys(n)}function Ox(n,e,t){const i=n.mission;if(i?.neutral&&n.targetId===zi(i)){const f=e.fire([i.neutral],0,t,n,[],void 0,n.targetId);return i.neutral=f.formation[0],{...f,events:[]}}const s=n.enemies.find(f=>f.id===n.targetId),r=n.enemies.indexOf(s),a=sr(n.enemies.filter(f=>f.hp>0),s,n.arena.neighborRadius),o=n.enemies.flatMap((f,m)=>f===s||a.includes(f)?[m]:[]),l=f=>[...f].sort((m,g)=>ca(m.position,s.position)-ca(g.position,s.position)||m.order-g.order||m.id.localeCompare(g.id))[0],c=l(a),u=e.fire(n.enemies,r,t,n,o,c&&n.enemies.indexOf(c));n.enemies=u.formation;const d=Cd(n.enemies);if(u.inheritance){const f=l(sr(n.enemies.filter(m=>m.hp>0),s,n.arena.neighborRadius));f&&(u.shot.inheritance={...u.inheritance,lane:n.enemies.indexOf(f)},f.wound+=u.inheritance.wound,f.explosionStack+=u.inheritance.explosionStack)}return{...u,events:d}}function Qr(n,e){n.hits++,n.hpRemoved+=e.removed,n.overkill+=e.damage-e.removed,n.damage.wound+=e.woundDamage,n.damage.impact+=e.impactBonus;const t=e.source==="echo"||e.source==="explosion"||e.source==="burst"?e.source:"direct";n.damage[t]+=e.modifiedDamage}function $r(n,e){for(const{id:t}of e)n.activations[t]=(n.activations[t]??0)+1}function lo(n,e){for(const t of e)if(t.type==="death"&&n.kills++,t.type==="collapse"&&n.collapses++,t.type==="spawn"&&n.summons++,t.type==="burst")for(const{hit:i}of t.hits)Qr(n,i)}function*vu(n,e,t={}){if(n.phase!=="planning"||e.length>Xn(t))return;const i=ua(e,e.length);if(!i||!Ms(n.remainingAmmo,i)||!n.enemies.some(g=>g.hp>0))return;const s=structuredClone(n);s.phase="firing",s.mission?.status==="offered"&&(s.mission.status="skipped"),Ys(s);const r=s.mission?.definition.kind==="cache"&&s.targetId===zi(s.mission),a=Tx(i,t,n.bank),o=[],l=(g,_=[])=>({...g,state:structuredClone(s),events:_});function c(g){return s.mission?.status==="active"&&hs(s.mission,!1,s.enemies),Ys(s),s.phase=g,delete s.bank,delete s.effects,s.finalStock={...s.remainingAmmo},s.remainingAmmo=Dd(s.ownedAmmo),s.weaponHeat=0,l({kind:g})}for(const[g,_]of i.entries()){if(!s.enemies.some(M=>M.hp>0))break;if(s.stats.cartridges++,s.stats.usedAmmo[_]=(s.stats.usedAmmo[_]??0)+1,bn(_)){const M=a.activate(_,g,s);$r(s.stats,M.activations),s.hasFired=!0,s.weaponHeat=M.heatAfter,s.remainingAmmo=fu(s.remainingAmmo,_),s.effects=[...a.support.pending.values()],yield l({kind:"support",support:M});continue}const p=s.targetId,h=mu(s),{shot:x,echoPower:y,events:v}=Ox(s,a,g);x.preserved||(s.remainingAmmo=fu(s.remainingAmmo,_)),s.effects=[...a.support.pending.values()],s.bank=a.support.bank;for(const M of x.hits)Qr(s.stats,M);for(const{hit:M}of x.explosion?.hits??[])Qr(s.stats,M);$r(s.stats,x.activations),s.weaponHeat=x.heatAfter,s.hasFired=!0,y&&o.push({shotIndex:g,targetId:p,power:y,heat:x.heatBefore}),lo(s.stats,v),gu(s,h,p,x.hits.length?x.heatBefore:void 0),yield l({kind:"shot",shot:x,targetId:p},v)}for(const g of o){const _=mu(s),p=s.mission?.neutral&&zi(s.mission)===g.targetId?s.mission.neutral:void 0,h=s.enemies.find(T=>T.id===g.targetId&&T.hp>0),x=p??h;if(!x)continue;const y=a.echo(x,g.power,g.heat);if(!y)continue;Object.assign(x,y.state);const v={shotIndex:g.shotIndex,hit:y.hit,activations:y.activations};Qr(s.stats,y.hit),$r(s.stats,y.activations);const M=Cd(s.enemies);lo(s.stats,M),gu(s,_,g.targetId),yield l({kind:"echo",echo:v,targetId:g.targetId},M)}const u=s.mission;u?.status==="active"&&(u.definition.kind==="rescue"&&ya(u).web===0?hs(u,!0,s.enemies):r&&hs(u,!1,s.enemies),u.neutral&&(u.neutral=hu(u.neutral)),Ys(s));const{cooling:d,activations:f}=a.cool(s.weaponHeat);s.bank=a.support.prepared,delete s.effects,s.turns++,s.weaponHeat-=d,s.enemies=s.enemies.map(hu),$r(s.stats,f),yield l({kind:"turn",cooling:d,activations:f});const m=s.enemies.filter(g=>g.hp>0);if(!m.length){yield c("victory");return}s.phase="approach";for(const g of m){if(g.hp<=0)continue;const{action:_,events:p,threat:h}=Id(s.arena,s.enemies,g,s.playerHp!==void 0);let x=0,y=!1;if(h&&(s.playerHp===void 0?y=!0:(x=h.kind==="contact"?s.playerHp:Math.min(s.playerHp,h.damage),s.playerHp-=x,s.stats.damageTaken+=x,y=s.playerHp===0,y&&(s.deathCause=h.kind==="contact"?"contact":h.cause))),lo(s.stats,p),yield l({kind:"approach",actorId:g.id,action:_,damage:x,lethal:y},p),y){yield c("defeat");return}}s.enemies=s.enemies.map(Ax),s.phase="planning",yield l({kind:"cleanup"})}function zx(n){return n.state.enemies.some(e=>e.hp>0)?n.kind==="approach"?n.lethal?0:500:n.kind==="support"||n.kind==="shot"||n.kind==="echo"?300:0:0}function kt(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Ud(n,e){const t=URL.createObjectURL(new Blob([e],{type:"application/json"})),i=document.createElement("a");i.href=t,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}const Bx={explosive:1,highExplosive:3,stickyCharge:1,dispersal:1,residual:1},kx=n=>Bx[n]??0,Hx=n=>kx(n)>=3,uo=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),Vx={planning:"사격 준비",firing:"자동 사격 중",approach:"감염체 행동",victory:"승리",defeat:"패배"},Nd=`<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${Yt("heat")} 무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;function Fd(n,e,t,i){const s=d=>n.querySelector(d),{state:r}=t,a=t.frames.at(-1);if(s("[data-phase-label]").textContent=Vx[r.phase],e.setAttachments(t.loadout),i==="shot"&&a?.kind==="shot"&&e.showLabShot(a.targetId,Te[a.shot.round].name,Hx(a.shot.round),a.shot.explosion?.power),i==="approach"&&a?.kind==="approach"&&e.showLabAction(a.actorId,a.action),i&&a?.kind===i)for(const d of a.events)d.type==="burst"&&e.showLabBurst(d.enemyId);const o=r.mission,l=o&&(o.status==="offered"||o.status==="active"),c=l&&o.definition.kind==="specimen"?o.definition.markedId:void 0;e.setLabEnemies(r.enemies.map(d=>({...d,...d.position,prepared:Ix(d)})),r.targetId,r.arena,l?{id:o.definition.id,kind:o.definition.kind,selectable:!!zi(o),webIntact:o.definition.kind==="rescue"&&ya(o).web>0,markedId:c}:void 0),e.setWeaponHeat(r.weaponHeat,i==="reset"||i==="victory"||i==="defeat"),s("[data-weapon-heat]").textContent=uo.format(r.weaponHeat),s("[data-heat-multiplier]").textContent="×"+Nc(r.weaponHeat).toFixed(2),s("[data-turns]").textContent=String(r.turns);const u=r.playerHp!==void 0&&r.phase==="planning"?Ux(r.arena,r.enemies):void 0;s(".lab-targets").innerHTML=r.enemies.filter(d=>d.hp>0).map(d=>{const f=r.playerHp===void 0?[]:sr(r.enemies.filter(p=>p.hp>0),d,r.arena.neighborRadius),m=u?.get(d.id);let g="";if(m){const{inTurns:p,threat:h}=m,x=h.kind==="contact"||r.playerHp<=h.damage,y=h.kind==="contact"?"접촉 즉사":`피해 ${h.damage}${x?" · 치명":""}`;g=`<span class="threat-forecast" data-threat-turn="${p}"><span>${p===1?"이번 턴":"다음 턴"} 예상</span> <strong${x&&p===1?' class="fatal-intent"':""}>${y}</strong></span>`}const _=[f.length?`<span>인접 ${f.map(p=>p.order+"번").join("·")}</span>`:"",d.ownerId?"<span>새끼</span>":"",d.wound?`<span>${Yt("wound")} 상처 ${d.wound}</span>`:"",d.vulnerable?`<span>${Yt("vulnerability")} 취약 +${d.vulnerable.percent}% · ${d.vulnerable.remaining}턴</span>`:"",d.explosionStack?`<span>${Yt("explosive")} 폭발치 ${d.explosionStack}</span>`:""].filter(Boolean);return`<button class="target-card" data-target="${kt(d.id)}" aria-pressed="${r.targetId===d.id}" ${r.phase==="planning"?"":"disabled"}><strong>${d.order} · ${Dt[d.archetype].name}${c===d.id?' <small class="specimen-mark">◆ 표본</small>':""}</strong><b>${uo.format(d.hp)} / ${uo.format(d.maxHp)} 체력</b><i><i style="width:${100*d.hp/d.maxHp}%"></i></i><span>${xx(d.position)} · ${Dx(d)}</span>${g}${_.length?`<em class="lab-target-statuses">${_.join("")}</em>`:""}</button>`}).join("")}const da="zombie-shot.combat-lab.v1.setup.",qn=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),bs=(n,e)=>Object.keys(n).every(t=>e.includes(t)),fs=n=>typeof n=="string"&&n.trim().length>0,Rs=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=0,ha=n=>Rs(n)&&n>0,fa=n=>typeof n=="number"&&Number.isFinite(n),ea=n=>fa(n)&&n>=0,_u=n=>fa(n)&&n>0,cc=n=>n===void 0||Rs(n),Od=n=>n.version===1&&fs(n.id)&&fs(n.name)&&typeof n.purpose=="string",xu={approach:ea,advance:ea,preparation:ha,summonHp:ha,burstDamage:Rs,burstRadius:ea};function Gx(n){return qn(n)&&bs(n,["id","order","position","hp","archetype","overrides","ownerId","initialHp","initialVulnerability","initialExplosion"])&&fs(n.id)&&Rs(n.order)&&fs(n.archetype)&&Object.hasOwn(Dt,n.archetype)&&qn(n.position)&&bs(n.position,["x","z"])&&fa(n.position.x)&&fa(n.position.z)&&ha(n.hp)&&(n.initialHp===void 0||ha(n.initialHp)&&n.initialHp<=n.hp)&&cc(n.initialVulnerability)&&cc(n.initialExplosion)&&(n.ownerId===void 0||fs(n.ownerId))&&(n.overrides===void 0||qn(n.overrides)&&Object.entries(n.overrides).every(([e,t])=>Object.hasOwn(xu,e)&&xu[e](t)))}function zd(n){if(!qn(n)||!bs(n,["version","id","name","purpose","seed","arena","enemies","initialHeat"])||!Od(n)||!Rs(n.seed)||!cc(n.initialHeat)||!qn(n.arena)||!bs(n.arena,["halfWidth","depth","neighborRadius"])||!_u(n.arena.halfWidth)||!_u(n.arena.depth)||!ea(n.arena.neighborRadius)||!Array.isArray(n.enemies)||n.enemies.length>Li||!n.enemies.every(Gx))return!1;const e=n,{enemies:t}=e;return px(e.arena)&&new Set(t.map(i=>i.id)).size===t.length&&new Set(t.map(i=>i.order)).size===t.length&&t.every(i=>rr(e.arena,t,i)&&(i.ownerId===void 0||i.archetype==="remnant"&&t.some(s=>s.id===i.ownerId&&s.archetype==="broodmother")))}function Wx(n,e){if(!qn(n)||!bs(n,["version","id","name","purpose","weapon","ownedAmmo","attachments","magazine","recipes"])||!Od(n)||n.weapon!=="p220"||!qn(n.ownedAmmo)||!qn(n.attachments)||!Object.entries(n.ownedAmmo).every(([s,r])=>Mt(s)&&s!=="standard"&&Rs(r))||!Object.entries(n.attachments).every(([s,r])=>jn.includes(s)&&typeof r=="string"&&hi(r,"p220",s)))return!1;const t=Xn(n.attachments),i=s=>Array.isArray(s)&&!!ua(s,t);return Array.isArray(n.magazine)&&(e?n.magazine.length===0:i(n.magazine))&&Ms(n.ownedAmmo,n.magazine)&&(n.recipes===void 0||Array.isArray(n.recipes)&&n.recipes.every(i))}function or(n,e=!1){return qn(n)&&n.version===1&&bs(n,["version","stage","build","targetId"])&&zd(n.stage)&&Wx(n.build,e)&&(n.targetId===void 0||n.stage.enemies.some(t=>t.id===n.targetId))}function Bd(n){let e;try{e=JSON.parse(n)}catch{throw new Error("설정 JSON을 읽을 수 없습니다.")}if(!or(e))throw new Error("설정 버전, 배치, 장비 또는 탄약을 확인하세요.");return e}function kd(n){if(!or(n))throw new Error("배치와 탄창을 확인하세요.");return JSON.stringify(n,null,2)}function $x(n,e,t=localStorage){if(!fs(n))throw new Error("저장할 이름을 입력하세요.");t.setItem(da+n.trim(),kd(e))}function Xx(n,e=localStorage){const t=e.getItem(da+n.trim());if(!t)throw new Error("저장된 설정이 없습니다.");return Bd(t)}function qx(n=localStorage){const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);i?.startsWith(da)&&e.push(i.slice(da.length))}return e.sort((t,i)=>t.localeCompare(i,"ko"))}class lc{slots;loadout;hidden=[];constructor(e,t,i){this.loadout=Object.freeze({...e}),this.slots=Object.freeze(Hs(i,t,Xn(e)))}get locked(){return ua(this.slots,Xn(this.loadout))}fit(e){const t=Hs(e,this.slots,this.slots.length);t.some((i,s)=>i!==this.slots[s])&&(this.slots=Object.freeze(t))}setLoadout(e,t){const i=Xn(e);if(i!==this.slots.length){const s=[...this.slots,...this.hidden];this.hidden=s.slice(i),this.slots=Object.freeze(Hs(t,s,i))}this.loadout=Object.freeze({...e})}equip(e,t,i){if(t&&!hi(t,"p220",e))return!1;const s={...this.loadout};return t?s[e]=t:delete s[e],this.setLoadout(s,i),!0}edit(e,t,i){if(!Number.isInteger(e)||e<0||e>=this.slots.length||t!==null&&!Mt(t))return!1;const s=this.slots.map((r,a)=>a===e?t:r);return Ms(i,s)?(this.slots=Object.freeze(s),!0):!1}swap(e,t){if(this.slots[e]===void 0||this.slots[t]===void 0)return!1;const i=[...this.slots];return[i[e],i[t]]=[i[t],i[e]],this.slots=Object.freeze(i),!0}load(e,t){if(e.length>this.slots.length)return!1;const i=ua(e,e.length);return!i||!Ms(t,i)?!1:(this.slots=Object.freeze(Hs(t,i,this.slots.length)),this.hidden=[],!0)}clear(){this.slots=Object.freeze(this.slots.map(()=>null)),this.hidden=[]}}class Hd{constructor(e,t,i,s){if(this.onChange=t,this.entryHp=i,this.mission=s,!or(e,i!==void 0)||!e.stage.enemies.length)throw new Error("시작 배치를 확인하세요.");this.starting=structuredClone(e),this.state=pu(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mission),this.plan=new lc(e.build.attachments,e.build.magazine,this.state.remainingAmmo)}onChange;entryHp;mission;starting;state;plan;get slots(){return this.plan.slots}get loadout(){return this.plan.loadout}get snapshot(){return structuredClone(this.starting)}committedCells=[];lastMagazine;intended;modified=!1;history=[];frames=[];generation=0;timer;get shots(){return this.frames.flatMap(e=>e.kind==="shot"?[e.shot]:[])}get echoes(){return this.frames.flatMap(e=>e.kind==="echo"?[e.echo]:[])}get canFire(){return this.state.phase==="planning"&&this.slots.some(Mt)&&Ms(this.state.remainingAmmo,this.slots)}currentBuild(){const e=this.plan.locked??this.intended;if(!e||e.length!==this.slots.length)return;const t=structuredClone(this.starting.build);return t.attachments={...this.loadout},t.magazine=[...e],this.modified&&(t.id="custom-build",t.name="사용자 빌드",t.recipes=[]),t}edited(e=!0,t=!1){if(e){this.modified=!0;const i=t&&this.intended?.length===this.slots.length?this.intended:void 0;this.intended=this.plan.locked??i,this.onChange()}return e}equip(e,t){return this.state.phase==="planning"&&this.edited(this.plan.equip(e,t,this.state.remainingAmmo),!0)}clearAttachments(){return this.state.phase!=="planning"?!1:(this.plan.setLoadout({},this.state.remainingAmmo),this.edited(!0,!0))}edit(e,t){return this.state.phase==="planning"&&this.edited(this.plan.edit(e,t,this.state.remainingAmmo))}swap(e,t){return this.state.phase==="planning"&&this.edited(this.plan.swap(e,t))}clearMagazine(){return this.state.phase!=="planning"?!1:(this.plan.clear(),this.edited())}loadRecipe(e){return this.state.phase!=="planning"||!this.plan.load(e,this.state.remainingAmmo)?!1:(this.intended=this.plan.locked??void 0,this.starting.build.magazine.every((t,i)=>t===e[i])||(this.modified=!0),this.onChange(),!0)}selectTarget(e){const t=Nx(this.state,e);return t===this.state?!1:(this.state=t,this.onChange(),!0)}participate(e){const t=Fx(this.state,e);return t===this.state?!1:(this.state=t,this.onChange(),!0)}preview(){const e=this.slots.filter(Mt);return this.canFire?[...vu(this.state,e,this.loadout)]:[]}fire(){const e=this.slots.filter(Mt);if(!this.canFire)return!1;const t=vu(this.state,e,{...this.loadout}),i={targetId:this.state.targetId,magazine:[...e],attachments:{...this.loadout},fired:[]};this.committedCells=this.slots.flatMap((a,o)=>a?[o]:[]),this.history.push(i),this.intended=this.lastMagazine=e,this.frames=[];const s=++this.generation,r=()=>{for(;s===this.generation;){const a=t.next();if(a.done)return;const o=a.value;if(this.frames.push(o),o.kind==="shot"&&i.fired.push({targetId:o.targetId,round:o.shot.round,damage:o.shot.damage}),this.state=o.state,o.kind==="cleanup"&&this.plan.fit(this.state.remainingAmmo),this.onChange(o.kind),s!==this.generation)return;const l=zx(o);if(l>0){this.timer=setTimeout(r,l);return}}};return r(),!0}reset(e=this.starting){return!or(e,this.entryHp!==void 0)||!e.stage.enemies.length?!1:(this.cancel(),this.starting=structuredClone(e),this.state=pu(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mission),this.plan=new lc(e.build.attachments,e.build.magazine,this.state.remainingAmmo),this.frames=[],this.history=[],this.committedCells=[],this.lastMagazine=this.intended=void 0,this.modified=!1,this.onChange("reset"),!0)}cancel(){++this.generation,clearTimeout(this.timer)}}function Yx(n,e){n.innerHTML=`<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;const t=n.querySelector(".lab-loadout-grid"),i=jn.map(r=>{const a=document.createElement("label");a.innerHTML=`<b>${ys[r]}</b><select data-equipment="${r}"><option value="">미장착</option>
      ${xa.filter(l=>bt[l].slot===r).map(l=>`<option value="${l}">${bt[l].name}</option>`).join("")}</select><small></small>`,t.append(a);const o=a.querySelector("select");return o.onchange=()=>e.equip(r,o.value||void 0),{slot:r,select:o,detail:a.querySelector("small")}}),s=n.querySelector("[data-clear-equipment]");return s.onclick=()=>e.clearAttachments(),()=>{const r=Object.keys(e.loadout).length;n.querySelector("[data-equipped-count]").textContent=`${r} / ${i.length}`;const a=e.state.phase!=="planning";for(const{slot:o,select:l,detail:c}of i){const u=e.loadout[o];l.value=u??"",l.disabled=a,c.textContent=u?bt[u].summary:""}s.disabled=a||!r}}function at(n,e,t){const i=Eu(n);return`<span class="ammo-stat" data-ammo-stat="${n}"${t?` data-ammo-description="${kt(t)}"`:""}>${Yt(n)}<span class="sr-only">${i}${e===""?"":" "}</span>${e===""?"":`<b>${kt(e)}</b>`}</span>`}function Ss(n,{live:e=!1,unit:t=""}={}){const i=n===1/0;return`<span class="ammo-stat" data-ammo-stat="stock"${i?' data-ammo-description="현재 탄약 무제한"':""}>${Yt("stock")}<span class="sr-only">${Eu("stock")} </span><b${e?" data-stock":""}${i?' aria-hidden="true"':""}>${i?"∞":n+t}</b>${i?'<span class="sr-only">무제한</span>':""}</span>`}const Vd=()=>at("copy","","같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음"),Bt=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3}).format;function yu(n,e,t){const i=n.length>1&&n.every(s=>s===n[0])?`${Bt(n[0])}×${n.length}`:n.map(Bt).join("→");return at("damage",i,[e,...n.map((s,r)=>`${r+1}타 ${Bt(s)}`),t].filter(Boolean).join(" · "))}function Gd(n,e=new Pn,t){const i=Te[t?.source??n],s="detail"in i?i.detail:void 0;if(t?.directBases.length){const a=t.directBases.map(o=>o.adjusted);return yu(a,"보너스 반영 기본 피해",s)}if(n==="copy")return Vd();if(i.role==="support")return at("support",i.scope,i.detail);const r="secondHit"in i?[i.base,i.secondHit]:Array("hits"in i?i.hits:1).fill(i.base);if(i.base&&n!=="pursuit_round"&&n!=="linked_round"&&n!=="fork_round"){const a=r.map((o,l)=>e.direct(o,{hit:l,hits:r.length}));if(a.some((o,l)=>o!==r[l]))return yu(a,"장착 효과 반영 기본 피해",s)}return"secondHit"in i?at("damage",`${i.base}→${i.secondHit}`,`기본 피해 · 첫 타격 ${i.base}, 두 번째 타격 ${i.secondHit}`):"hits"in i?at("damage",`${i.base}×${i.hits}`,`기본 피해 ${i.base}씩 ${i.hits}회 타격`):at("damage",i.base,s)}function Yn(n,e=!1,t=new Pn,i){const s=i?.shot,r=Te[s?.source??n],a=[];if(r.role==="support")a.push(at("support",r.scope+" · "+r.summary,i?.supportDetail?`${i.supportDetail} · ${r.detail}`:r.detail));else{(n!=="copy"||s?.directBases.length)&&a.push(Gd(n,t,s));const c=s?s.heatAfter-s.heatBefore:Te[n].heat;a.push(at("heat","+"+Bt(c),s?`발열 +${Bt(c)} · 타격 시 열 ${Bt(s.heatBefore)} (피해 ×${Bt(Nc(s.heatBefore))})`:void 0))}n==="copy"&&a.push(s?.source?at("copy","",`${Te[s.source].name} 복제`):Vd());const o=i?.amplified?2:1;if(!s?.neutralTarget&&"stack"in r&&r.stack){const c=r.stack*o;a.push(at("explosive","+"+c,`생존한 표적에 폭발치 +${c}`))}if(!s?.neutralTarget&&"adjacentStack"in r){const c=r.adjacentStack*o;a.push(at("spread","+"+c,`인접한 적에게 폭발치 +${c}`))}if(r.role==="attack"&&(n!=="copy"||s?.source)){const c=("consumption"in r?r.consumption:rc.consumption)*100,u=t.adjust("explosionConsumptionPercent",c,[],{max:100});("consumption"in r||u!==c)&&a.push(at("consumption",Bt(u)+"%",`기폭할 때 표적의 폭발치 ${Bt(u)}% 소모`))}if(!s?.neutralTarget&&"wound"in r){const c=s?.woundApplied??r.wound;a.push(at("wound","+"+c,s?`표적에 적용된 상처 +${c}`:`생존한 표적에 상처 +${c}`))}if("transferBps"in r){const c=t.transferRate(r.transferBps,!1,[])/100,u=t.transferRate(r.transferBps,!0,[])/100;a.push(at("transfer",Bt(c)+"%",`같은 표적의 이번 턴 직전 유효 타격 피해 중 ${Bt(c)}% 전이 · 두 타격 중 높은 고유 전이율 적용`+(c!==u?` · 취약한 표적에게는 ${Bt(u)}%`:"")))}const l=s?.hits.filter(c=>c.appliedTransferBps);if(l?.length&&a.push(at("transfer","",l.map(c=>`${c.directIndex+1}타 전이율 ${Bt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`).join(" · "))),!s?.neutralTarget&&"turns"in r){const c=s?s.appliedVulnerability:t.adjust("vulnerabilityPercent",r.percent,[]);a.push(at("vulnerability",`+${c}%`,`취약 상태인 표적이 받는 피해 +${c}%`),at("turns",`${r.turns}턴`,`취약 상태가 ${r.turns}턴 동안 지속`))}if("previousRatio"in r){const c=t.adjust("inheritancePercent",r.previousRatio*100,[]);a.push(at("followUp",Bt(c)+"%",`직전 공격탄의 보정 직접 피해 중 ${Bt(c)}% 추가`+(s?` · ${n==="copy"?"복제한":"이번"} 추가 피해 +${Bt(s.bonus)}`:"")))}if("lastBonus"in r&&a.push(at("finisher",`×${1+r.lastBonus}`,`탄창의 마지막 탄일 때 기본 피해 ${1+r.lastBonus}배`)),"threshold"in r&&a.push(at("execution",`×${1+r.bonus}`,`표적의 남은 체력이 ${r.threshold}% 이하일 때 기본 피해 ${1+r.bonus}배`)),"bonusFactor"in r&&a.push(at("vulnerability",`×${r.bonusFactor}`,`표적이 취약 상태일 때 이 탄에 적용되는 취약 추가 피해율 ${r.bonusFactor}배`)),"perRound"in r&&a.push(at("resonance","+"+r.perRound,`탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${r.perRound}`)),"perType"in r&&a.push(at("mixed","+"+r.perType,`탄창에 장전된 서로 다른 탄종 하나당 피해 +${r.perType}`)),"perPriorHit"in r&&a.push(at("convergence","+"+r.perPriorHit,`이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${r.perPriorHit}`)),"pursuitDamage"in r&&a.push(at("pursuit","+"+r.pursuitDamage,`직전 탄의 계열이 다를 때 추가 타격 +${r.pursuitDamage}`)),"echoDamage"in r&&a.push(at("echo","+"+r.echoDamage,`표적이 살아 있으면 턴 종료 시 추가 타격 +${r.echoDamage}`)),s?.bonus&&!("previousRatio"in r)&&a.push(at("damage","",`탄 고유 조건으로 기본 피해 +${Bt(s.bonus)}`)),i?.resourceDetail&&a.push(at("support","",i.resourceDetail)),s?.hits.length&&a.push(at("damage","",`직접 타격 피해 · ${s.hits.map(c=>`${c.directIndex+1}타 ${c.damage}`).join(" · ")}`)),s?.explosion?.hits.length&&a.push(at("explosive","",`기폭 피해 · ${s.explosion.hits.map(({hit:c})=>c.damage).join(" / ")}`)),i?.echo){const c=i.echo,u=c.appliedTransferBps?` · 전이율 ${Bt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`:"";a.push(at("echo","",`턴 종료 반향 피해 ${c.damage}${u}`))}return`<span class="ammo-stats-row"${e?"":` data-ammo-info tabindex="0" role="group" aria-label="${Te[n].name} 능력치"`}>${a.join("")}</span>`}const Os={standard:"일반 피해",reinforced:"일반 피해",split_round:"다회 피해",pursuit_round:"다회 피해",echo_round:"다회 피해",wedge_round:"다회 피해",follow_up:"추가 피해",finisher:"추가 피해",execution:"추가 피해",resonance:"추가 피해",mixed:"추가 피해",vulnerability:"취약",pain:"취약",wounding_round:"상처 피해",serrated_round:"상처 피해",conduit_round:"충격 피해",pulse_round:"충격 피해",convergence_round:"충격 피해",explosive:"폭발 피해",highExplosive:"폭발 피해",stickyCharge:"폭발 피해",dispersal:"폭발 피해",residual:"폭발 피해",copy:"미분류",vent_round:"열 소모",bequest_round:"처치 효과",relay_round:"추가 피해",transmute_round:"상처 전환",fork_round:"다회 피해",linked_round:"다회 피해",amplify_round:"지원",lead_round:"지원",repeat_round:"지원",overheat_round:"지원",terminal_round:"지원",insulate_round:"지원",heat_charge_round:"지원",preserve_round:"지원",bank_round:"지원",conduct_round:"지원"},ho={category:"탄종별",base:"피해량",heat:"발열"},zs=["category","base","heat"];function jx(n,e,t){const i=new Map;for(const d of e.querySelectorAll("[data-round]"))Mt(d.dataset.round)&&i.set(d.dataset.round,d);const s=Object.keys(Os).filter(Mt),r=[...new Set(s.map(d=>Os[d]))];let a="category";const o={base:!1,heat:!0},l=document.createElement("select");l.setAttribute("aria-label","탄약 분류"),l.innerHTML='<option value="">전체</option><option value="attack">공격</option><option value="support">지원</option>',n.before(l),l.addEventListener("change",c);function c(){for(const[m,g]of zs.entries()){const _=u[m],p=g===a,h=p&&g!=="category";_.tabIndex=p?0:-1,_.setAttribute("aria-selected",String(p)),_.textContent=ho[g]+(h?o[g]?" ↑":" ↓":""),_.setAttribute("aria-label",ho[g]+(h?o[g]?" 오름차순":" 내림차순":"")),_.title=h?(g==="base"?"기본 피해":"발열")+(o[g]?" 높은 순으로 전환":" 낮은 순으로 전환"):ho[g],p&&e.setAttribute("aria-labelledby",_.id)}const d=document.createDocumentFragment(),f=s.filter(m=>t(m)&&(!l.value||Te[m].role===l.value));if(a==="category"){let m="";f.sort((g,_)=>r.indexOf(Os[g])-r.indexOf(Os[_]));for(const g of f){const _=Os[g];if(_!==m){const p=document.createElement("h4");p.textContent=_,d.append(p),m=_}d.append(i.get(g))}}else{const m=a,g=f.sort((_,p)=>{if(m==="base"&&(_==="copy"||p==="copy"))return+(_==="copy")-+(p==="copy");const h=Te[_][m]-Te[p][m];return o[m]?h:-h});for(const _ of g)d.append(i.get(_))}e.replaceChildren(d),e.scrollTop=0}const u=zs.map((d,f)=>{const m=document.createElement("button");return m.type="button",m.id=`ammo-sort-${d}`,m.setAttribute("role","tab"),m.setAttribute("aria-controls",e.id),m.addEventListener("click",()=>{d===a&&d!=="category"&&(o[d]=!o[d]),a=d,c()}),m.addEventListener("keydown",g=>{const _={ArrowLeft:-1,ArrowRight:1,Home:-f,End:zs.length-1-f};if(g.key===" "&&g.stopPropagation(),!Object.hasOwn(_,g.key))return;g.preventDefault();const p=(f+_[g.key]+zs.length)%zs.length;p!==f&&(u[p].focus(),u[p].click())}),n.append(m),m});return c(),c}const pa=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),Zx=new Intl.NumberFormat("ko-KR",{minimumFractionDigits:2,maximumFractionDigits:2}),Jx={SUPPORT:"지원",HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"},Ii=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3});function Kx(n){if(!n.source)return"복제 대상 없음";const e={follow_up:"후속",relay_round:"표적 전환",finisher:"종결",execution:"처형",resonance:"동조",mixed:"혼합",convergence_round:"집속"},t=[];return n.round==="copy"&&t.push(`${Te[n.source].name} 복제`),n.bonus&&t.push(`${e[n.source]} +${n.bonus}`),n.applied?t.push(`취약 ${n.appliedVulnerability}% · ${Te.vulnerability.turns}턴`):n.percent&&t.push(`취약 +${n.percent}%`),n.woundApplied&&t.push(`상처 +${n.woundApplied}`),t.join(" · ")}function Oc(n,e){const t=[];if(n.source==="vent_round"&&!n.spentHeat&&t.push("사용할 열 없음"),n.spentHeat&&t.push("열 "+(n.heatBefore+n.spentHeat)+" → "+n.heatBefore),n.convertedWound&&t.push("상처 −"+n.convertedWound+" · 폭발치 +"+(n.after?n.convertedWound*2:0)),n.bankUsed&&t.push("축적 +"+n.bankUsed+(n.hits.length?" 사용":" · 타격 없이 소모")),n.inheritance){const{lane:i,wound:s,explosionStack:r}=n.inheritance;t.push(e[i]+" 상속 · 상처 +"+s+" · 폭발치 +"+r)}return n.preserved&&t.push("재고 보존"),t.join(" · ")}function Wd(n,e){const t=n.woundDamage?` <small>${Yt("wound")} 상처 +${n.woundDamage}</small>`:"",i=n.impactBonus?` <small>${Yt("transfer")} 전이 +${n.impactBonus}</small>`:"";return`<span class="lab-hit"><span>${e}</span> <b data-hit-damage>${n.damage}</b>${t}${i}</span>`}const Qx={baseDamage:"기본 피해",capacity:"탄창 용량",setCapacity:"탄창 용량",cooling:"냉각량",openingHeat:"시작 열",heatOnShot:"발사 열",vulnerabilityPercent:"취약 증폭률",transferBps:"전이율",vulnerableTransferBps:"전이율",explosionConsumptionPercent:"폭발치 소모율",inheritancePercent:"직전 피해 계승률"};function zc(n){const e=n.kind.endsWith("Bps")?100:1,t=e===100||n.kind.endsWith("Percent")?"%":"",i=n.hit===void 0?"":`${n.hit+1}타 · `,s=(n.after-n.before)/e;return`${i}${bt[n.id].name} · ${Qx[n.kind]} ${Ii.format(n.before/e)}${t} → ${Ii.format(n.after/e)}${t} (${s>0?"+":""}${Ii.format(s)}${t?"%p":""})`}function ey(n,e,t){const i=Number.isFinite(n.before)?`체력 ${n.before} → ${n.after}${n.damage!==n.removed?` · 실제 감소 ${n.removed}`:""}`:"",s=[Kx(n),Oc(n,t),i].filter(Boolean).join(" · "),r=n.explosion?.hits.map(({lane:l,hit:c})=>`<span class="lab-hit lab-blast-hit">${Yt("explosive")} ${t[l]} 폭발 <b data-blast-damage>${c.modifiedDamage}</b>${c.woundDamage?` <small>${Yt("wound")} 상처 +${c.woundDamage}</small>`:""}</span>`).join("")??"",a=n.hits.reduce((l,c)=>l+c.damage,0),o=r||n.hits.length>1||n.hits.some(l=>l.woundDamage||l.impactBonus)?`<div class="lab-hits">${n.hits.map(l=>Wd(l,`${t[l.lane??0]} · ${l.directIndex+1}타`)).join("")}${r}</div>`:"";return`<li><strong class="lab-shot-name">${n.index+1} · ${Te[n.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${Ii.format(n.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${Ii.format(n.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${Zx.format(Nc(n.heatBefore))}</em></span><b data-final-damage>${Ii.format(a)}</b></div>
    </div>
    ${s?`<small>${s}</small>`:""}${o}
    <details class="lab-shot-detail"><summary>판정 상세 · ${e} · 열 ${pa.format(n.heatBefore)} → ${pa.format(n.heatAfter)}</summary>
    <div>${n.directBases.map(({original:l,adjusted:c},u)=>`<span>${u+1}타 · 기본 ${l} → ${Ii.format(c)} · 최종 ${n.hits.find(d=>d.directIndex===u)?.damage??0}</span>`).join("")}
    ${n.activations.map(l=>`<span>${zc(l)}</span>`).join("")}</div></details></li>`}function ty(n,e){const{shot:t,state:i}=n,s=n.targetId===i.mission?.definition.id?[e(n.targetId)]:i.enemies.map(a=>e(a.id)),r=[Te[t.round].name+" → "+e(n.targetId),Yt("damage")+" 피해 "+t.damage];t.source==="fork_round"&&r.push(...t.hits.map(a=>s[a.lane]+" 직접 "+a.damage));for(const{lane:a,hit:o}of t.explosion?.hits??[])a!==t.explosion?.origin&&r.push(Yt("explosive")+" "+s[a]+" 폭발 "+o.damage);return t.woundApplied&&r.push("상처 +"+t.woundApplied),r.push(Oc(t,s)),`<li>${r.filter(Boolean).join(" · ")}</li>`}function ny({shotIndex:n,hit:e,activations:t},i){return`<li data-echo><strong class="lab-shot-name">${n+1} · 반향 · ${i}</strong>
    <div class="lab-hits">${Wd(e,"턴 종료 타격")}${t.map(zc).join(" · ")}</div>
    ${Number.isFinite(e.before)?`<small>체력 ${e.before} → ${e.after}</small>`:""}</li>`}function $d(n,e,t,i="laboratory"){const s=i==="laboratory",r=Object.keys(Te).filter(Mt);n.innerHTML=`<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-selected></span></div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    <output class="volley-effects" aria-live="polite"></output>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${s?'<details class="lab-equipment"></details>':""}
    <details class="ammo-drawer" open><summary>탄약 선택</summary>
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${r.map(h=>`<button data-round="${h}" data-family="${Te[h].family}" data-ammo-info>
        <i class="round-mark" aria-hidden="true"></i><b class="lab-ammo-name">${Te[h].name} <small>${bn(h)?"지원":"공격"}</small></b>
        <span class="sr-only">${Jx[Te[h].family]} 계열 </span>${Ss(h==="standard"?1/0:0,{live:!0})}${Yn(h,!0)}</button>`).join("")}</div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;const a=h=>n.querySelector(h),o=[...n.querySelectorAll("[data-round]")],l=jx(a(".lab-sort-tabs"),a(".lab-choices"),h=>ar(e.state.ownedAmmo,h)>0),c=s?Yx(a(".lab-equipment"),e):void 0;let u=0,d,f=new Pn,m=[];const g=a(".recipe-error");n.addEventListener("click",h=>{const x=h.target.closest("button");if(!x||x.disabled||!t()||e.state.phase!=="planning")return;const{slot:y,round:v,shift:M,recipe:T}=x.dataset;if(g.textContent="",x.hasAttribute("data-fire")){e.fire();return}if(T!==void 0){const C=m[Number(T)];C&&!e.loadRecipe(C)&&(g.textContent=C.length>e.slots.length?"탄창 용량이 다릅니다.":"이 배열에 필요한 탄약이 부족합니다.");return}if(y!==void 0)u=Number(y);else if(Mt(v))e.edit(u,v)&&(u=(u+1)%e.slots.length);else if(M){const C=u+Number(M);e.swap(u,C)&&(u=C)}else if(x.hasAttribute("data-clear"))e.edit(u,null);else return;p()});function _(h){if(!t()||h.defaultPrevented||h.isComposing||h.repeat||h.ctrlKey||h.altKey||h.metaKey||h.target instanceof Element&&h.target.closest("input, textarea, select, summary, [contenteditable]")||e.state.phase!=="planning")return;const x=/^[1-5]$/.test(h.key)&&n.querySelector(`[data-slot="${Number(h.key)-1}"]`);x?(h.preventDefault(),u=Number(x.dataset.slot),e.edit(u,null),a(`[data-slot="${Number(h.key)-1}"]`).focus()):h.code==="KeyR"?(h.preventDefault(),e.fire()):h.code==="Space"&&!(h.target instanceof Element&&h.target.closest("button:not([data-slot])"))&&(h.preventDefault(),u=0,e.clearMagazine(),a("[data-slot]").focus())}window.addEventListener("keydown",_);function p(h=e.preview()){d!==e.loadout&&(d=e.loadout,f=new Pn(d),o.forEach(X=>{X.querySelector(".ammo-stats-row").outerHTML=Yn(X.dataset.round,!0,f)}));const x=e.state,y=x.phase==="planning",v=e.snapshot,M=h.filter(X=>X.kind==="shot"||X.kind==="support"),T=e.frames.filter(X=>X.kind==="shot"||X.kind==="support"),C=new Set(T.map(X=>X.kind==="support"?X.support.index:X.shot.index)),E=y?M:T,b=y?h:e.frames,S=e.frames.at(-1),R=e.slots.flatMap((X,ye)=>X?[ye]:[]),D=R.indexOf(u);function O(X,ye,Ne){const q=new Map;for(const se of X){if(se.kind!=="support")continue;const ne=se.support,we=Te[ne.round],Se=X.flatMap(Ce=>{if(Ce.kind!=="shot")return[];const I=Ce.shot.supportUses.find(te=>te.index===ne.index);return I?[{slot:ye[Ce.shot.index]+1,useful:I.useful}]:[]}),Ue=(we.scope==="다음 탄"||we.scope==="남은 탄")&&!Se.length&&ne.applied&&Ne,ct=[we.name,we.scope,ne.note,...Se.map(Ce=>Ce.slot+"번 칸"+(Ce.useful?"":" · 적용 효과 없음")),Ue?"남은 대상 없음":"",ne.heatBefore!==ne.heatAfter?"열 "+ne.heatBefore+" → "+ne.heatAfter:""];q.set(ne.index,{text:ct.filter(Boolean).join(" · "),warning:!ne.applied||Ue||Se.length>0&&Se.every(Ce=>!Ce.useful)})}return q}const z=O(M,R,!0),H=O(T,e.committedCells,x.phase!=="firing"),G=(x.effects??[]).map(X=>Te[X.round].scope+" · "+X.note);!y&&S?.kind==="support"&&!S.support.applied&&G.push(Te[S.support.round].name+" · "+S.support.note),x.bank&&G.push("이번 턴 첫 공격 +"+x.bank),y&&R.length&&e.slots.every(X=>!X||bn(X))&&G.push("지원탄만 장전 · 적 행동 진행"),y&&M.length<R.length&&G.push("승리 후 남은 탄 미사용"),y&&D>=0&&G.push(z.get(D)?.text??""),a(".volley-effects").textContent=G.filter(Boolean).join(" / ");const N=document.activeElement,F=N?.dataset.slot,ee=N?.dataset.recipe,Y=X=>{if(X===x.mission?.definition.id)return Pi[x.mission.definition.kind].name;const ye=x.enemies.find(Ne=>Ne.id===X)??v.stage.enemies.find(Ne=>Ne.id===X);return ye?`${Dt[ye.archetype].name} ${ye.order}`:"표적"};c?.(),u=Math.min(u,e.slots.length-1),a("[data-selected]").textContent=y?`${u+1}번 칸 편집`:"",a(".lab-slots").innerHTML=e.slots.map((X,ye)=>{const Ne=(y?R:e.committedCells).indexOf(ye),q=E.find(J=>(J.kind==="shot"?J.shot.index:J.support.index)===Ne),se=q?.kind==="shot"&&q.shot.round===X?q.shot:void 0,ne=se?.supportUses.some(J=>J.useful&&E.some(ce=>ce.kind==="support"&&ce.support.index===J.index&&ce.support.round==="amplify_round")),we=b.find(J=>J.kind==="echo"&&J.echo.shotIndex===Ne),Se=(y?z:H).get(Ne)?.text,Ue=X?Yn(X,!0,f,{shot:se,amplified:ne,supportDetail:Se,echo:we?.kind==="echo"?we.echo.hit:void 0,resourceDetail:se&&q?Oc(se,q.state.enemies.map(J=>Y(J.id))):void 0}):"",ct=X!==null&&(x.phase==="victory"&&!C.has(Ne)||y&&M.length>0&&Ne>=M.length),Ce=y&&z.get(Ne)?.warning,I=e.slots[u],te=I&&bn(I)&&Te[I].scope==="남은 탄",K=M.some(J=>J.kind==="shot"&&J.shot.index===Ne&&J.shot.supportUses.some(ce=>ce.index===D&&(!te||ce.useful))),ae=S?.kind==="support"&&S.support.index===Ne&&!y;return`<button ${K&&X?"data-recipient":""} ${ae&&X?"data-activating":""} data-slot="${ye}" data-round-id="${X??""}" data-family="${X?Te[X].family:""}" aria-pressed="${ye===u}" ${y?"":"disabled"}${X?" data-ammo-info":""}><small>${ye+1}${K&&X?" · 대상":Ce?' <span aria-hidden="true">⚠</span><span class="sr-only">효과 없음</span>':""}</small><i class="round-mark"></i><b>${X?Te[X].name:"빈 칸"}</b><span>${ct?y?"미발사 예상":"미발사":X?Gd(X,f,se):"—"}</span>${X?`<template data-ammo-details>${Ue}</template>`:""}</button>`}).join(""),F!==void 0&&y&&n.querySelector(`[data-slot="${F}"]`)?.focus({preventScroll:!0}),o.forEach(X=>{const ye=X.dataset.round,Ne=e.slots.filter((q,se)=>se!==u);X.disabled=!y||ar(x.remainingAmmo,ye,Ne)<=0,X.querySelector("[data-stock]").textContent=ye==="standard"?"∞":String(x.remainingAmmo[ye]??0)}),n.querySelectorAll("[data-shift],[data-clear]").forEach(X=>{const ye=u+Number(X.dataset.shift??0);X.disabled=!y||ye<0||ye>=e.slots.length}),a("[data-fire]").disabled=!e.canFire;const de=[...s?[{label:"추천 탄창",rounds:v.build.magazine},...(v.build.recipes??[]).map((X,ye)=>({label:`배열 ${ye+2}`,rounds:X}))]:[],...e.lastMagazine?[{label:"직전 탄창",rounds:e.lastMagazine}]:[],{label:"표준탄 채우기",rounds:Array(e.slots.length).fill("standard")}];m=de.map(X=>X.rounds),a(".lab-recipes").innerHTML=de.map(({label:X,rounds:ye},Ne)=>`<button data-recipe="${Ne}" ${y?"":"disabled"}>${X}${ye.length>e.slots.length?" · 용량 불일치":Ms(x.remainingAmmo,ye)?"":" · 부족"}</button>`).join(""),ee!==void 0&&y&&n.querySelector(`[data-recipe="${ee}"]`)?.focus({preventScroll:!0}),a("[data-preview]").innerHTML=M.length?`<ol>${h.map(X=>X.kind==="shot"?ty(X,Y):X.kind==="support"?`<li>${z.get(X.support.index)?.text}</li>`:X.kind==="echo"?`<li>${Yt("echo")} 반향 → ${Y(X.targetId)} · 피해 ${X.echo.hit.damage}</li>`:"").join("")}</ol>`:y?"탄약을 한 발 이상 장전하세요.":"사격 준비 중 확인할 수 있습니다.",a("[data-log]").innerHTML=e.frames.length?`<ol>${e.frames.map(X=>X.kind==="shot"?ey(X.shot,Y(X.targetId),X.targetId===x.mission?.definition.id?[Y(X.targetId)]:X.state.enemies.map(ye=>Y(ye.id))):X.kind==="support"?`<li>${H.get(X.support.index)?.text}</li>`:X.kind==="echo"?ny(X.echo,Y(X.targetId)):X.kind==="turn"?`<li>냉각 −${pa.format(X.cooling)} · 열 ${pa.format(X.state.weaponHeat)} ${X.activations.map(zc).join(" · ")}</li>`:"").join("")}</ol>`:"<p>아직 발사한 탄이 없습니다.</p>"}return{render:p,reset(){u=0,g.textContent="",l()},destroy(){window.removeEventListener("keydown",_)}}}const Mu={approach:"접근 거리",advance:"특수 접근 거리",preparation:"준비 행동 수",summonHp:"새끼 체력",burstDamage:"파열 피해",burstRadius:"파열 반경"},iy={remnant:["approach"],pouncer:["preparation","advance"],rambeast:["approach","preparation","advance"],burstSac:["approach","burstDamage","burstRadius"],artillery:["preparation"],broodmother:["approach","preparation","summonHp"],colossus:["approach","preparation","advance"]},sy={remnant:"●",pouncer:"◆",rambeast:"⬟",burstSac:"✹",artillery:"▲",broodmother:"✦",colossus:"⬢"},ta=n=>Math.round(n*100)/100;function Bn(n,e,t,i=!1){return`<label>${e}<input type="number" data-field="${n}" step="${i?"1":"any"}" value="${ta(t)}"></label>`}function ry(n,e,t,i){let s=t??e.enemies[0]?.id,r=s?null:"remnant",a=!1,o="";const l=()=>e.enemies.find(p=>p.id===s),c=()=>{e.id="custom-stage",e.name="사용자 배치",e.purpose="",i(s)};function u(){const p=l(),{arena:h,enemies:x}=e,y=p?ui(p):null,v=p?.archetype==="burstSac"&&y!==null,M=v?y.burstRadius:h.neighborRadius,T=p?sr(x,p,M):[],C=[...x].sort((E,b)=>E.order-b.order);n.innerHTML=`<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${x.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries(Dt).map(([E,b])=>`<button data-place="${E}" aria-pressed="${r===E}" ${x.length>=Li?"disabled":""}>${b.name}</button>`).join("")}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${h.halfWidth*2}/${h.depth}">${C.map(E=>{const b=Dt[E.archetype].footprint;return`<button data-marker="${kt(E.id)}" class="floor-marker" data-near="${T.includes(E)}" data-type="${E.archetype}" aria-label="${Dt[E.archetype].name} ${E.order} 선택" aria-pressed="${E.id===s}" style="left:${(E.position.x/h.halfWidth+1)*50}%;bottom:${E.position.z/h.depth*100}%;width:${b/h.halfWidth*100}%;height:${2*b/h.depth*100}%"><b>${sy[E.archetype]}</b><small>${E.order}</small></button>`}).join("")}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${o||(r?`${Dt[r].name} · 놓을 위치를 누르세요.`:p?"바닥을 누르거나 표식을 끌어 위치를 바꿉니다.":"감염체를 고른 뒤 바닥을 누르세요.")}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${x.length?"":"disabled"}>모두 비우기</button></div>
    <div class="edit-roster">${C.map(E=>`<button data-enemy="${kt(E.id)}" aria-pressed="${E.id===s}"><b>${E.order} · ${Dt[E.archetype].name}</b><span>HP ${E.hp.toLocaleString("ko-KR")}</span></button>`).join("")||"<p>배치된 감염체가 없습니다.</p>"}</div>
    ${p&&y?`<div class="section-title"><h3>${Dt[p.archetype].name}</h3><div><button data-duplicate ${x.length>=Li?"disabled":""}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${Bn("x","좌우 X",p.position.x)}${Bn("z","앞뒤 Z",p.position.z)}${Bn("hp","최대 체력",p.hp,!0)}</div>
    <p class="neighbor-readout">${v?"사망 파열":"인접 폭발"} · 반경 ${ta(M)} m · ${T.length?T.map(E=>`${E.order}번 ${Dt[E.archetype].name}`).join(", "):"인접 표적 없음"}</p>
    <details data-advanced ${a?"open":""}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${Bn("distance","시작 거리 (m)",Math.hypot(p.position.x,p.position.z))}
    ${iy[p.archetype].map(E=>Bn(E,E==="preparation"&&p.archetype==="broodmother"?"소환 사이 이동 횟수":Mu[E],y[E],["preparation","summonHp","burstDamage"].includes(E))).join("")}
    ${Bn("initialHp","시작 체력",p.initialHp??p.hp,!0)}${Bn("initialVulnerability","시작 취약 %",p.initialVulnerability??0,!0)}${Bn("initialExplosion","시작 폭발치",p.initialExplosion??0,!0)}${Bn("initialHeat","시작 열",e.initialHeat??0,!0)}
    ${p.archetype==="remnant"?`<label>소환 주인<select data-owner><option value="">독립</option>${x.filter(E=>E.archetype==="broodmother").map(E=>`<option value="${kt(E.id)}" ${p.ownerId===E.id?"selected":""}>무덤어미 ${E.order}</option>`).join("")}</select></label>`:""}</div></details>`:""}
    </section>`,n.querySelector("details")?.addEventListener("toggle",E=>{a=E.target.open})}function d(){const p=e.enemies.length+1;let h="e"+p;for(;e.enemies.some(x=>x.id===h);)h+="-new";return{id:h,order:p}}function f(p){s=p,r=null,o="",i(p),u()}function m(p,h){const x=e.enemies.find(v=>v.id===h),y=x?{...x,position:p}:r&&e.enemies.length<Li?{...d(),archetype:r,hp:Dt[r].hp,position:p}:void 0;y&&(rr(e.arena,e.enemies,y)?(x?x.position=p:(y.order=oc(e.enemies),e.enemies.push(y)),s=y.id,r=null,o="",c()):o="경계 안의 겹치지 않는 위치를 선택하세요.",u())}function g(p,h,x){const y=p.getBoundingClientRect();return{x:ta(((h-y.left)/y.width*2-1)*e.arena.halfWidth),z:ta((1-(x-y.top)/y.height)*e.arena.depth)}}let _;n.onpointerdown=p=>{const h=p.target.closest("[data-marker]");!h||p.button!==0||(h.setPointerCapture(p.pointerId),_={id:h.dataset.marker,startX:p.clientX,startY:p.clientY,pointer:p.pointerId,marker:h})},n.onpointermove=p=>{if(!_||_.pointer!==p.pointerId)return;const h=_.marker.parentElement,x=g(h,p.clientX,p.clientY);_.marker.style.left=`${(x.x/e.arena.halfWidth+1)*50}%`,_.marker.style.bottom=`${x.z/e.arena.depth*100}%`},n.onpointercancel=()=>{_=void 0,u()},n.onpointerup=p=>{if(!_||_.pointer!==p.pointerId)return;const{id:h,startX:x,startY:y,marker:v}=_;_=void 0,Math.hypot(p.clientX-x,p.clientY-y)>4?m(g(v.parentElement,p.clientX,p.clientY),h):f(h)},n.onclick=p=>{const h=p.target,x=h.closest(".arena-floor");if(x&&!h.closest("[data-marker]")){m(g(x,p.clientX,p.clientY),r?void 0:s);return}const y=h.closest("button");if(!y||y.disabled)return;const v=l();if(o="",y.dataset.place)r=y.dataset.place,s=void 0;else if(y.dataset.enemy||y.dataset.marker){f(y.dataset.enemy??y.dataset.marker);return}else if(y.hasAttribute("data-empty"))e.enemies=[],s=void 0,r="remnant",c();else if(v&&y.hasAttribute("data-remove"))e.enemies=e.enemies.filter(M=>M.id!==v.id&&M.ownerId!==v.id),s=e.enemies[0]?.id,s||(r="remnant"),c();else if(v&&y.hasAttribute("data-duplicate")&&e.enemies.length<Li){const M={...structuredClone(v),...d()},T=gx(e.arena,e.enemies,M);T?(M.position=T,M.order=oc(e.enemies),e.enemies.push(M),s=M.id,c()):o="복제할 공간이 없습니다."}else return;u()},n.onchange=p=>{const h=p.target,x=h.dataset.field,y=l();if(!y)return;const v=structuredClone(y),M={...e,enemies:e.enemies.map(T=>T.id===y.id?v:T)};if(h.hasAttribute("data-owner"))h.value?v.ownerId=h.value:delete v.ownerId;else{const T=h.valueAsNumber;if(x==="x"||x==="z")v.position[x]=T;else if(x==="distance"){const C=T/Math.hypot(v.position.x,v.position.z);v.position={x:v.position.x*C,z:v.position.z*C}}else if(x==="hp"||x==="initialHp"||x==="initialExplosion"||x==="initialVulnerability")v[x]=T;else if(x==="initialHeat")M.initialHeat=T;else if(x&&Object.hasOwn(Mu,x))v.overrides={...v.overrides,[x]:T};else return}zd(M)?(Object.assign(e,M),o="",c()):o="좌표, 체력 또는 행동 수치를 확인하세요.",u()},u()}function ba(n){if(n!==null&&typeof n=="object"&&!Object.isFrozen(n)){for(const e of Object.values(n))ba(e);Object.freeze(n)}return n}function zt(n,e,t,i,s,r,a){const o={};return jn.forEach((l,c)=>{const u=r[c];u&&(o[l]=u)}),{version:1,id:n,name:e,purpose:t,weapon:"p220",magazine:i,ownedAmmo:s,attachments:o,...a&&{recipes:a}}}const an=ba([zt("B0","표준 대조군","표준탄 네 발의 기준 피해",["standard","standard","standard","standard"],{},[]),zt("B1","취약·후속 연쇄","취약을 걸고 매개 피해와 후속 피해를 연결",["vulnerability","reinforced","conduit_round","follow_up","finisher"],{vulnerability:4,reinforced:4,conduit_round:4,follow_up:4,finisher:4},["extendedBarrel","muzzleBrake","extendedMagazine","pistolScope","laserLightModule","ergonomicGrip"]),zt("B2","상처·다단 집중","상처를 입힌 뒤 반복 타격과 집속",["serrated_round","split_round","conduit_round","split_round","convergence_round"],{serrated_round:4,split_round:8,conduit_round:4,convergence_round:4},["matchBarrel","compensator","extendedMagazine","reflexSight","tacticalLight","rubberGrip"]),zt("B3","충격 전달","연속 맥동 타격 뒤 집속 효과를 복제",["conduit_round","pulse_round","pulse_round","convergence_round","copy"],{conduit_round:6,pulse_round:12,convergence_round:6,copy:6},["heavyBarrel","muzzleBrake","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),zt("B4","반복 기폭","폭발탄과 분열탄을 교차해 인접 적에게 피해",["explosive","split_round","explosive","split_round","explosive"],{explosive:12,split_round:8},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),zt("B5","공간 확산","이웃에 폭발 중첩을 퍼뜨리고 잔류탄으로 기폭",["dispersal","highExplosive","dispersal","split_round","residual"],{dispersal:6,highExplosive:3,split_round:3,residual:3},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),zt("B6","압축 삼연발","첫 탄과 끝 탄의 화력을 후속탄과 조합",["reinforced","follow_up","finisher"],{reinforced:4,follow_up:4,finisher:4},["extendedBarrel","linearCompensator","lightweightMagazine","adjustableIronSight",void 0,"ergonomicGrip"]),zt("B7","지연 반향","반향의 턴 종료 타격과 상처·매개·집속 결합",["wounding_round","echo_round","conduit_round","echo_round","convergence_round"],{wounding_round:4,echo_round:8,conduit_round:4,convergence_round:4},["extendedBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","rubberGrip"]),zt("B8","취약·처형","고통탄과 후속타로 체력을 낮추고 처형",["vulnerability","pain","follow_up","execution"],{vulnerability:4,pain:4,follow_up:4,execution:4},["extendedBarrel","linearCompensator",void 0,"microRedDot","laserSight","slimGrip"]),zt("B9","대형 표적 지속전","톱니탄 두 발의 상처를 다단 타격으로 누적",["serrated_round","serrated_round","conduit_round","pulse_round","convergence_round"],{serrated_round:20,conduit_round:10,pulse_round:10,convergence_round:10},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),zt("B10","증폭과 전환","상처 6을 12로 늘린 뒤 일부를 폭발치로 바꾼다.",["amplify_round","serrated_round","transmute_round","split_round"],{amplify_round:2,serrated_round:2,transmute_round:2,split_round:2},[]),zt("B11","선도와 연동","선도탄을 맨 앞에 두고 서로 다른 두 지원으로 연동탄을 강화한다.",["lead_round","repeat_round","linked_round","standard"],{lead_round:2,repeat_round:2,linked_round:2},[]),zt("B12","열 소모와 보온","발열을 두 배로 늘리고 열을 소비한 뒤 냉각을 막는다.",["overheat_round","standard","vent_round","insulate_round"],{overheat_round:2,vent_round:2,insulate_round:2},[],[["overheat_round","vent_round","standard","insulate_round"]]),zt("B13","열전환과 축적","현재 열은 다음 타격에, 선행 공격 횟수는 다음 턴에 사용한다.",["standard","heat_charge_round","reinforced","bank_round"],{heat_charge_round:2,reinforced:2,bank_round:2},[]),zt("B14","종결과 보존","종결탄을 보존해 다음 탄창에서도 사용한다.",["terminal_round","preserve_round","finisher","standard"],{terminal_round:1,preserve_round:1,finisher:1},[],[["standard","standard","standard","finisher"]]),zt("B15","상속과 인계","상처를 남긴 표적을 유산탄으로 처치한 뒤 자동 전환된 표적을 공격한다.",["serrated_round","reinforced","bequest_round","relay_round"],{serrated_round:2,reinforced:2,bequest_round:2,relay_round:2},[]),zt("B16","인접 전도","같은 배열을 밀집 전장과 산개 전장에서 비교한다.",["standard","conduct_round","fork_round","standard"],{conduct_round:2,fork_round:2},[]),zt("B17","공격 전용 비교","지원 슬롯을 모두 공격에 사용한다.",["standard","reinforced","fork_round","vent_round"],{reinforced:2,fork_round:2,vent_round:2},[])]);function _t(n,e,t,i,s,r){return{id:"e"+n,order:n,archetype:e,hp:t,position:{x:i,z:s},...r?{ownerId:r}:{}}}function dn(n,e,t,i,s=Number(n.slice(1))){return{version:1,id:n,name:e,purpose:t,seed:s,arena:{...Fc},enemies:i}}const Xd=[_t(1,"burstSac",45,0,9),_t(2,"remnant",60,-1.2,9.5),_t(3,"remnant",90,1.25,9.6)],ay=Xd.map(n=>{const e=Math.sign(n.position.x)*5,t=Math.sqrt(n.position.x**2+n.position.z**2-e**2);return{...n,position:{x:e,z:t}}}),ma=ba([dn("T01","단일 표적","표준탄의 한 탄창 피해를 비교한다.",[_t(1,"remnant",120,0,8)]),dn("T02","자동 표적 전환","처치 직후 다음 탄이 어느 적에게 가는지 확인한다.",[_t(1,"remnant",50,-2.8,7),_t(2,"remnant",50,0,9),_t(3,"remnant",50,2.8,11)]),dn("T03","도약 준비","잔존자를 공격하는 동안 도약수가 몸을 낮춘다.",[_t(1,"remnant",90,-2,8),_t(2,"pouncer",60,2,9)]),dn("T04","무거운 충각","버티는 충각수에게 취약·후속 연쇄를 반복한다.",[_t(1,"rambeast",325,0,10)]),dn("T05","밀집한 무리","폭발과 파열낭이 이웃에게 닿는다.",Xd),dn("T06","흩어진 무리","밀집 시험과 같은 적을 폭발 반경 밖에 둔다.",ay,5),dn("T07","포격 예고","충전 중인 포격체가 발사하기 전에 처치한다.",[_t(1,"remnant",70,-2.3,8),_t(2,"artillery",100,2,10)]),dn("T08","무덤어미 집중","새끼를 거느리는 무덤어미 본체를 겨눈다.",[_t(1,"broodmother",350,0,9)]),dn("T09","파열과 붕괴","파열낭을 먼저 터뜨리고 어미를 집중 공격한다.",[_t(1,"burstSac",40,-1.8,9),_t(2,"broodmother",300,0,9),_t(3,"remnant",35,.25,10.8,"e2")]),dn("T10","네 마리 혼성전","충격을 이어가며 접근 속도가 다른 네 적을 상대한다.",[_t(1,"pouncer",60,-3.6,10),_t(2,"rambeast",250,-1,12),_t(3,"remnant",50,1.8,10),_t(4,"remnant",50,4.2,11)]),dn("T11","성채수 2,000 HP","지속 피해와 유한 탄약을 측정하는 대형 표적 시험.",[_t(1,"colossus",2e3,0,13)]),dn("T12","가득 찬 소환 자리","네 자리가 차 있을 때의 소환과 어미 처치 후 붕괴를 본다.",[_t(1,"broodmother",350,0,10),_t(2,"remnant",35,-2,10,"e1"),_t(3,"remnant",35,2,10,"e1"),_t(4,"remnant",35,.5,12,"e1")])]);function hn(n,e,t,i,s,r=[]){return{version:1,id:n,stageId:n,buildId:e,alternatives:r,difficulty:t,calibration:"기준 정책 승리",notes:i+"탄창 · "+s+"발"}}const Vs=ba([hn("T01","B0","입문",3,10,["B10","B11","B13","B14","B17"]),hn("T02","B6","입문",2,6,["B15"]),hn("T03","B6","표준",2,5,["B8"]),hn("T04","B1","표준",2,10),hn("T05","B5","표준",2,8,["B16","B12","B15"]),hn("T06","B5","배치 비교",4,16),hn("T07","B6","표준",2,6),hn("T08","B1","압박",3,12,["B2"]),hn("T09","B4","압박",4,18),hn("T10","B3","압박",6,28),hn("T11","B9","지속전 시험",9,45),hn("T12","B2","소환 시험",3,12,["B7"])]);function qd(n,e){const t=n.arena,i=[...n.enemies].sort((r,a)=>r.order-a.order).map(r=>{const a=ui(r);return[r.id,r.order,r.archetype,r.ownerId??null,r.position.x,r.position.z,r.hp,r.initialHp??r.hp,r.initialVulnerability??0,r.initialExplosion??0,a.approach,a.advance,a.preparation,a.summonHp,a.burstDamage,a.burstRadius]}),s=Object.keys(Te).filter(Mt).map(r=>e.ownedAmmo[r]??0);return JSON.stringify([n.id,n.seed,n.initialHeat??0,t.halfWidth,t.depth,t.neighborRadius,i,e.id,e.weapon,s,jn.map(r=>e.attachments[r]??null),e.magazine,e.recipes??[]])}const oy=new Map(Vs.map(n=>{const e=ma.find(i=>i.id===n.stageId),t=an.find(i=>i.id===n.buildId);return[n.id,qd(e,t)]}));function cy(n,e){return oy.get(e.id)===qd(n.stage,n.build)}const uc=Object.keys(Te).filter(Mt);function ly(){return{version:1,stage:{version:1,id:"custom-stage",name:"사용자 배치",purpose:"",seed:1,arena:{...Fc},enemies:[]},build:{...structuredClone(an[0]),id:"custom-build",name:"사용자 빌드",ownedAmmo:Object.fromEntries(uc.filter(n=>n!=="standard").map(n=>[n,5]))}}}function uy(n,e,t){let i=structuredClone(e);const s=()=>new lc(i.build.attachments,i.build.magazine,i.build.ownedAmmo);let r=s(),a=!0,o=0;n.innerHTML=`<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small>표준탄 ${Ss(1/0)}</small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;const l=h=>n.querySelector(h),c=h=>{l(".editor-message").textContent=h},u=()=>{const h=r.locked;if(!h)return;const x={...i,build:{...i.build,attachments:{...r.loadout},magazine:[...h]}};return or(x)?structuredClone(x):void 0};function d(){const h=new Pn(r.loadout),x=!!u();l("[data-start-custom]").disabled=!i.stage.enemies.length||!x,l("[data-draft-title]").textContent=i.stage.name,l("[data-export]").disabled=l("[data-save]").disabled=!x;const y=an.map(v=>`<option value="${v.id}" ${i.build.id===v.id?"selected":""}>${v.id} · ${v.name}</option>`).join("");l("[data-editor-build]").innerHTML=(an.some(v=>v.id===i.build.id)?"":'<option selected value="">사용자 빌드</option>')+y,l(".editor-magazine").innerHTML=r.slots.map((v,M)=>`<label>${M+1}번 칸<select data-editor-slot="${M}"><option value="">빈 칸</option>${uc.map(T=>`<option value="${T}" ${v===T?"selected":""} ${ar(i.build.ownedAmmo,T,r.slots.filter((C,E)=>E!==M))>0?"":"disabled"}>${Te[T].name} · ${Te[T].role==="support"?"지원":"공격"}</option>`).join("")}</select></label>`).join(""),l(".editor-equipment").innerHTML=jn.map(v=>`<label>${ys[v]}<select data-gear="${v}"><option value="">미장착</option>${xa.filter(M=>bt[M].slot===v).map(M=>`<option value="${M}" ${r.loadout[v]===M?"selected":""}>${bt[M].name}</option>`).join("")}</select></label>`).join(""),l(".editor-stock").innerHTML=uc.filter(v=>v!=="standard").map(v=>`<label>${Te[v].name}${Yn(v,!1,h)}<input data-owned="${v}" type="number" min="0" step="1" value="${i.build.ownedAmmo[v]??0}"></label>`).join("")}function f(){ry(l(".arena-editor"),i.stage,i.targetId,h=>{h?i.targetId=h:delete i.targetId,d()})}function m(){try{l("[data-saved]").innerHTML=qx().map(h=>`<option value="${kt(h)}">${kt(h)}</option>`).join("")}catch{c("이 브라우저에서 로컬 저장소를 읽을 수 없습니다.")}l("[data-load]").disabled=!l("[data-saved]").options.length}function g(h){++o,i=structuredClone(h),r=s(),f(),d()}function _(h){i.build=structuredClone(h),r=s(),d()}function p(){Object.assign(i.build,{id:"custom-build",name:"사용자 빌드",purpose:"",recipes:[]}),d()}return n.onchange=async h=>{const x=h.target,y=x.dataset;if(!x.closest(".arena-editor")){if(y.import!==void 0&&x.files?.[0]){const v=++o;try{const M=Bd(await x.files[0].text());a&&o===v&&(g(M),c("설정을 가져왔습니다."))}catch(M){a&&o===v&&c(M.message)}x.value="";return}if(y.editorBuild!==void 0){const v=an.find(M=>M.id===x.value);v&&_(v)}else if(y.editorSlot!==void 0)r.edit(Number(y.editorSlot),x.value||null,i.build.ownedAmmo)&&p();else if(y.gear)r.equip(y.gear,x.value||void 0,i.build.ownedAmmo)&&p();else if(Mt(y.owned)&&y.owned!=="standard"){const v=x.valueAsNumber;if(!Number.isSafeInteger(v)||v<0){c("보유량은 0 이상의 정수입니다."),d();return}i.build.ownedAmmo[y.owned]=v,r.fit(i.build.ownedAmmo),p()}}},n.onclick=h=>{const x=h.target.closest("button");if(!x||x.disabled||x.closest(".arena-editor"))return;const y=u();try{if(x.hasAttribute("data-start-custom")&&y&&y.stage.enemies.length)t(y);else if(x.hasAttribute("data-save")&&y){const v=l("[data-save-name]").value;$x(v,y),m(),l("[data-saved]").value=v.trim(),c("설정을 저장했습니다.")}else x.hasAttribute("data-load")?(g(Xx(l("[data-saved]").value)),c("설정을 불러왔습니다.")):x.hasAttribute("data-export")&&y&&Ud("zombie-shot-setup.json",kd(y))}catch(v){c(v.message)}},f(),d(),m(),{current:u,destroy(){a=!1,n.onclick=n.onchange=null}}}const dy=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function Si(n,e){return structuredClone({version:1,stage:ma.find(t=>t.id===n.stageId),build:e??an.find(t=>t.id===n.buildId)})}const hy=()=>an.map(n=>`<option value="${n.id}">${n.id} · ${n.name}</option>`).join("");function fy(n){n.innerHTML=`<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${fo}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${Vs.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${Nd}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${hy()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;const e=Tu(n),t=M=>n.querySelector(M),i=t("main");let s=Vs[0],r="scenarios",a=structuredClone(an[0]),o=!1,l,c;const u=document.createElement("div");u.className="lab-scene",t(".scene-dock").append(u);const d=new wd(u),f=new Hd(Si(s),y),m=$d(t(".lab-planner"),f,()=>r==="run");d.onSelectTarget=M=>{r==="run"&&f.selectTarget(M)};function g(M){r==="run"&&(a=f.currentBuild(),f.cancel()),r==="editor"&&(c=l?.current(),a=c?.build,o=!0,l?.destroy(),l=void 0),r=M,i.dataset.screen=M,i.dataset.phase=M==="run"?f.state.phase:M,t(".scenario-hub").hidden=M!=="scenarios",t(".setup-screen").hidden=M!=="editor",t(".run-screen").hidden=M!=="run",n.querySelectorAll("[data-nav]").forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.nav===M))),d.resetLabScene(),i.scrollTop=0}function _(){g("scenarios"),t(".scene-dock").append(u),x()}function p(M){g("editor"),l=uy(t(".setup-screen"),M,h)}function h(M){g("run"),t(".run-scene-dock").append(u),o=!0,f.reset(M)}function x(){const{stage:M,build:T}=Si(s);t(".stage-list").innerHTML=Vs.map(E=>`<button data-stage="${E.id}" aria-pressed="${E.id===s.id}"><small>${E.id}</small><b>${ma.find(b=>b.id===E.stageId).name}</b></button>`).join(""),t(".scenario-caption").innerHTML=`<div class="section-title"><span class="stage-tag">${M.id} · ${s.difficulty}</span><small>감염체 ${M.enemies.length}마리</small></div><h2>${M.name}</h2><p>${M.purpose}</p>`,d.resetLabScene(),d.setAttachments(T.attachments),d.setLabEnemies(M.enemies.map(E=>({...E,...E.position,maxHp:E.hp})),M.enemies[0].id,M.arena);const C=s.alternatives.map(E=>an.find(b=>b.id===E));t(".scenario-build").innerHTML=`<div class="section-title"><h3>추천 빌드 · ${T.name}</h3><small>${T.id} / P220</small></div>
      <div class="recipe-strip">${T.magazine.map((E,b)=>`<span data-family="${Te[E].family}"><small>${b+1}</small>${Te[E].name}</span>`).join("")}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <small class="calibration-note">${s.calibration} · ${s.notes}</small><div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${o?`<button data-current-build ${a?"":"disabled"}>현재 빌드로 시작${a?"":" · 빈 칸"}</button>`:""}
      ${C.map(E=>`<button data-alt="${E.id}">${E.id} 비교 · ${E.name}</button>`).join("")}</div>`}function y(M){if(r!=="run")return;const{state:T}=f,C=f.snapshot;M==="reset"&&(d.resetLabScene(),m.reset(),t("[data-run-build]").value=an.find(D=>D.id===C.build.id)?.id??an[0].id),Fd(n,d,f,M);const E=!f.modified&&cy(C,s);i.dataset.phase=T.phase,t("[data-stage-title]").textContent=C.stage.name;const b=ma.some(D=>D.id===C.stage.id)?C.stage.id:"사용자 전장";t("[data-run-id]").textContent=`${b} / ${C.build.name} · ${E?s.difficulty:"사용자 비교"}`;const S=T.phase==="victory"||T.phase==="defeat",R=t(".combat-result");if(R.hidden=!S,S){const{stats:D}=T,O=f.frames.find(H=>H.kind==="approach"&&H.lethal),z=T.phase==="victory"?"승리":O?.kind==="approach"&&O.action==="ranged"?"포격 · 패배":"접촉 · 패배";R.innerHTML=`<div class="section-title"><h2>${z}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${T.turns}회</b></span><span>활성화 <b>${D.cartridges}발</b></span><span>체력 감소 <b>${dy.format(D.hpRemoved)}</b></span><span>처치 <b>${D.kills}</b></span><span>소환 <b>${D.summons}</b></span><span>종속 붕괴 <b>${D.collapses}</b></span></div>
        <details><summary>탄종별 활성화</summary><p>${Object.entries(D.usedAmmo).flatMap(([H,G])=>Mt(H)?[`${Te[H].name} ${G}발`]:[]).join(" · ")}</p></details>`}m.render()}n.addEventListener("click",v);function v(M){const T=M.target.closest("button");if(!T||T.disabled)return;const C=T.dataset;if(C.nav==="scenarios")r!=="scenarios"&&_();else if(C.nav==="editor")r!=="editor"&&p(r==="run"?f.snapshot:c??ly());else if(C.stage)s=Vs.find(E=>E.id===C.stage),x();else if(C.startRecommended!==void 0)h(Si(s));else if(C.currentBuild!==void 0&&a)h(Si(s,a));else if(C.alt)h(Si(s,an.find(E=>E.id===C.alt)));else if(C.editStage!==void 0)p(Si(s));else if(C.target)f.selectTarget(C.target);else if(C.retry!==void 0)f.reset();else if(C.restore!==void 0)h(Si(s));else if(C.editCopy!==void 0)p(f.snapshot);else if(C.applyBuild!==void 0)h({...f.snapshot,build:an.find(E=>E.id===t("[data-run-build]").value)});else if(C.resultJson!==void 0&&f.state.finalStock){const{state:E}=f;Ud("zombie-shot-result.json",JSON.stringify({version:1,revision:fo,setup:f.snapshot,outcome:E.phase,turns:E.turns,...E.stats,remainingBeforeRestore:E.finalStock,restoredStock:E.remainingAmmo,actions:f.history},null,2))}}return _(),()=>{f.cancel(),l?.destroy(),m.destroy(),d.destroy(),n.removeEventListener("click",v),e(),n.replaceChildren()}}function cr(n){let e=2166136261;for(const t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function It(n,e,t,...i){const s=i.map(([r,a,o,l,c],u)=>({id:"e"+(u+1),order:u+1,archetype:r,hp:a,position:{x:o,z:l},...c?{overrides:c}:{}}));return{version:1,id:n,name:e,purpose:t,arena:{...Fc},seed:0,enemies:s}}const Yd=[It("service-door","정비 통로","잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.",["remnant",82,0,5]),It("springwell","승강기 구덩이","도약 준비를 보고 다음 탄창의 화력을 정하세요.",["pouncer",83,0,6])],jd=[It("tank","배수조","파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.",["burstSac",52,-1,5],["remnant",68,1,5]),It("platform","검문 승강장","포격체가 조준하는 동안 화력을 모으세요.",["artillery",115,0,8,{preparation:1}]),It("ramp","차량 경사로","충각수가 준비하는 동안 연속 탄창을 시험하세요.",["rambeast",145,0,6])],dc=[It("wires","끊어진 전선로","두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.",["pouncer",78,-1,5],["remnant",98,1,6]),It("drums","연료 집적소","파열낭을 중심으로 모인 적에게 폭발을 연결하세요.",["burstSac",55,0,5],["remnant",90,-1.5,5.6],["remnant",84,1.5,5.5]),It("canal","유출 수로","도약과 포격 중 먼저 끊을 행동을 고르세요.",["pouncer",80,-2,5],["artillery",112,2.3,8,{preparation:2}]),It("nursery","부화실","무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.",["broodmother",202,0,7]),It("axle","폐차 차고","충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.",["rambeast",137,0,4.5],["remnant",70,2.2,5.5])],Zd=[It("vault","격납고 입구","밀집한 파열낭을 이용해 충각수를 노리세요.",["burstSac",61,0,4.4],["rambeast",180,-1.8,5],["pouncer",92,1.5,5]),It("silo","분리 저장고","멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.",["artillery",141,-3,8],["pouncer",102,2,5.3],["remnant",60,0,5]),It("brood","수문 배양실","무덤어미와 파열낭이 함께 있는 전장입니다.",["burstSac",56,-1.8,5.5],["broodmother",239,0,5.3]),It("junction","방폭 격벽","양쪽의 충각수가 번갈아 압박합니다.",["rambeast",166,-1.2,4.4],["rambeast",152,1.2,7])],Jd=[It("nest","위험 구역 · 산란장","포격을 차단하거나 무덤어미부터 제거할 수 있습니다.",["artillery",139,-1.7,7],["broodmother",249,.7,6.5]),It("furnace","위험 구역 · 소각로","세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.",["burstSac",63,0,4],["rambeast",168,-1.8,4.6],["pouncer",109,1.6,4.5],["remnant",66,0,6]),It("bunker","위험 구역 · 참호","도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.",["rambeast",169,-1,6.4],["artillery",145,3.3,6],["pouncer",111,.8,5.6])],Kd=It("relay-crossfire","중계기 통로","가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.",["remnant",74,0,2.1],["artillery",62,3,7.2,{preparation:1}],["pouncer",108,-2,7]),Qd=It("valve-cluster","밸브 제어실","도약수와 포격체가 파열낭 주변에 모여 있습니다.",["burstSac",53,0,5.8],["artillery",125,-1.5,6.8,{preparation:1}],["remnant",94,1.3,6.2],["pouncer",100,.3,8.1]),eh=It("extraction-gate","탈출 수문 · 성채수","성채수 체력 50%부터 원거리 충격파를 준비합니다.",["colossus",460,0,8],["burstSac",68,-2.2,8],["artillery",112,2.4,8.5]);[...Yd,...jd,...dc,...Zd,...Jd];function Bc(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const th="linear-missions-v1",Zt={hp:100,capacity:12,startingAmmo:{reinforced:2,split_round:1,follow_up:1},normalCredits:1,dangerCredits:2,firstCredits:2,clearHeal:4,prices:{ammo:2,attachment:4},salePrice:1,rerollBase:1,rerollStep:1},py=[{pool:Yd,kind:"normal",tier:0,opportunity:!1},{pool:jd,kind:"normal",tier:0,opportunity:!0},{pool:dc,kind:"normal",tier:1,opportunity:!0},{pool:[...dc,Kd],kind:"normal",tier:1,opportunity:!1},{pool:[...Zd,Qd],kind:"normal",tier:2,opportunity:!0},{pool:Jd,kind:"danger",tier:2,opportunity:!0},{pool:[eh],kind:"boss",tier:2,opportunity:!1}];function my(n,e,t,i,s){const r=["combat"];n.enemies.length>=2&&n.enemies.every(d=>!d.ownerId&&d.archetype!=="broodmother")&&r.push("fixedGroup");const a=Object.keys(Pi).filter(d=>r.includes(Pi[d].tag)),o=a.length>1?a.filter(d=>d!==s):a;let l=i()*o.reduce((d,f)=>d+Pi[f].weight,0);const c=o.find(d=>(l-=Pi[d].weight)<0);if(!c)return;const u={id:e+"/"+c,bonusCredits:Vn.bonusCredits};switch(c){case"rescue":return{...u,kind:c,web:Vn.web[t],survivorHp:Vn.survivorHp};case"cache":return{...u,kind:c,threshold:Vn.cache[t]};case"device":return{...u,kind:c,minHeat:Vn.heat.min,maxHeat:Vn.heat.max};case"specimen":return{...u,kind:c,markedId:Bc(n.enemies,i)[0].id}}}function gy(n){const e=new Set;let t;return py.map(({pool:i,kind:s,opportunity:r,tier:a},o)=>{const l="encounter-"+(o+1),c=Bc(i,cr(n+":stage:"+l)),u=c.find(f=>!e.has(f.id))??c[0];e.add(u.id);const d=r?my(u,l,a,cr(n+":mission:"+l),t):void 0;return d&&(t=d.kind),{id:l,kind:s,stage:u,...d&&{mission:d}}})}const nh=(n,e)=>e===1?Zt.firstCredits:n.kind==="danger"?Zt.dangerCredits:Zt.normalCredits,vy=Object.freeze(["reinforced","follow_up","finisher","execution","vulnerability","pain","resonance","mixed","copy","wounding_round","serrated_round","split_round","pursuit_round","echo_round","conduit_round","pulse_round","wedge_round","convergence_round","explosive","highExplosive","stickyCharge","dispersal","residual"]),ws=Object.freeze([...vy,"vent_round","bequest_round","relay_round","transmute_round","fork_round","linked_round","amplify_round","lead_round","repeat_round","overheat_round","terminal_round","insulate_round","heat_charge_round","preserve_round","bank_round","conduct_round"]);function _y(n,e){switch(n){case"amplify_round":return ws.some(t=>{const i=Te[t];return!!e[t]&&("wound"in i||"stack"in i&&i.stack>0)});case"terminal_round":return!!e.finisher;case"preserve_round":return ws.some(t=>!bn(t)&&!!e[t]);default:return!0}}function ih(n,e,t){const i=Bc(e,cr(n)),s=i.find(r=>bn(r)&&(!t||_y(r,t)));return t&&s?[...i.filter(r=>!bn(r)).slice(0,2),s]:i.filter(r=>!bn(r)||r===s).slice(0,3)}function xy(n,e="p220",t=Math.random,i=z_){const s=xa.filter(u=>!n.includes(u)&&hi(u,e));if(!s.length)return;const r=ru.reduce((u,d)=>u+i[d],0);let a=t()*r;const o=ru.find(u=>(a-=i[u],a<0)),l=s.filter(u=>bt[u].rarity===o),c=l.length?l:s;return c[Math.min(c.length-1,Math.floor(t()*c.length))]}const yy={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduct_round||n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduct_round||n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.transmute_round&&(n.wounding_round||n.serrated_round)||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),matchBarrel:bu,heavyBarrel:bu,rubberGrip:n=>fr(n)>0};function bu(n){return!!(n.fork_round||n.repeat_round||n.linked_round&&ws.some(e=>bn(e)&&n[e])||n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&Mt(e)&&!bn(e)&&Te[e].family!=="HEALTH"))}const sh=(n,e)=>yy[e]?.(n)!==!1;function My(n,e){return hi(e,"p220")&&!Object.values(n.attachments).includes(e)&&!n.ownedAttachments.includes(e)&&sh(n.ownedAmmo,e)}function rh(n,e,t=[]){const i=xa.filter(s=>t.includes(s)||!My(n,s));return xy(i,"p220",e)}function fr(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function by(n,e){const t={...n};for(const i of e){if(!Mt(i)||i==="standard"||!t[i])return;t[i]===1?delete t[i]:t[i]=t[i]-1}return t}function Sy(n,e,t,i){const s=Math.max(0,fr(n)+i-e),r=s?ws.filter(o=>o!==t&&(n[o]??0)>0):[],a=r.reduce((o,l)=>o+n[l],0)>=s;return{overflow:s,discardOptions:r,canExchange:a}}const ah=(n,e,t=0)=>({id:n,name:Te[e].name,detail:"조우당 보유량 +1발",effect:{kind:"ammo",round:e,amount:1},price:t}),oh=(n,e,t=0)=>({id:n,name:bt[e].name,detail:bt[e].summary,effect:{kind:"attachment",item:e},price:t});function wy(n,e,t,i){const s=e.id+"/reward",r=n+":"+s,o=ih(r,t===1?["wounding_round","conduit_round","explosive"]:ws,t===2?i.ownedAmmo:void 0).map(u=>ah(s+"/"+u,u));if(e.kind!=="danger")return o;const l=cr(r+":gear"),c=[];for(;c.length<3;){const u=rh(i,l,c);if(!u)break;c.push(u)}return[...c.map(u=>oh(s+"/"+u,u)),...o].slice(0,3)}function ch(n,e,t,i){const s=e+"/shop/"+t,r=n+":"+s,a=ih(r+":ammo",ws).slice(0,2),o=rh(i,cr(r+":gear"));return[...a.map(l=>ah(s+"/"+l,l,Zt.prices.ammo)),o?oh(s+"/"+o,o,Zt.prices.attachment):{id:s+"/empty",name:"부착물",detail:"제공 가능한 부착물 없음",effect:{kind:"unavailable"},price:0}]}const lh=n=>Zt.rerollBase+Zt.rerollStep*n,Ey=(n,e,t)=>Math.min(t,n+e),pr=n=>n==="reward"||n==="shop";function lr(n,e,t,i){const s=Mt(t)&&t!=="standard"?n.ownedAmmo[t]??0:0,r=e==="sell"?Zt.salePrice:0,o=(e==="sell"?n.phase==="shop":e==="discard"&&pr(n.phase))&&!n.pending&&Number.isSafeInteger(i)&&i>0&&i<=s,l=o?i:0;return{valid:o,owned:s,remaining:s-l,usedAfter:fr(n.ownedAmmo)-l,unitPrice:r,creditsGain:r*l}}function uh(n,e){let t="",i=e.detail,s=0,r=[];n.purchased.includes(e.id)?t="구매 완료":n.credits<e.price&&(t="보급권 부족");const a=e.effect;if(a.kind==="unavailable"&&(t=e.detail),a.kind==="ammo"){const o=Sy(n.ownedAmmo,n.capacity,a.round,a.amount);({overflow:s,discardOptions:r}=o),o.canExchange||(t||="교환할 보유 특수탄 부족")}if(a.kind==="attachment"){const o=bt[a.item];(!hi(a.item,"p220")||n.ownedAttachments.includes(a.item))&&(t||="장착 또는 보유 중"),i+=n.attachments[o.slot]?" · 보관":" · 빈 슬롯에 장착",o.slot==="magazine"&&(i+=" · 장착 시 "+Xn({...n.attachments,magazine:a.item})+"칸"),sh(n.ownedAmmo,a.item)||(i+=" · 현재 보유탄으로 발동 불가")}return{reason:t,disabled:!!t,detail:i,overflow:s,discardOptions:r}}const hc=pr,fi=n=>n.schedule[n.depth-1];function dh(n,e="LOCAL",t=n){return{version:7,generation:th,seed:n,instanceId:t,buildId:e,revision:0,phase:"combat",depth:1,schedule:gy(n),hp:Zt.hp,maxHp:Zt.hp,credits:0,capacity:Zt.capacity,ownedAmmo:{...Zt.startingAmmo},ownedAttachments:[],attachments:{},offers:[],purchased:[],rerolls:0,pending:null,encounters:0,activeMs:0,log:[]}}function di(n,e,t){return{...n,...t,revision:n.revision+1,log:[...n.log,{...e,atRevision:n.revision}]}}function hh(n,e,t,i){const s=fi(n);if(i!==n.revision||n.phase!=="combat"||e!==s.id||![t.hp,t.turns,t.shots,t.hits].every(c=>Number.isSafeInteger(c)&&c>=0)||t.hp>n.hp||t.deathCause!==void 0&&(t.hp!==0||!["contact","artillery","shockwave"].includes(t.deathCause)))return n;const r=t.mission;if(s.mission?!r||r.id!==s.mission.id||!["succeeded","failed","skipped"].includes(r.status):r!==void 0)return n;const a=t.hp===0?"death":s.kind==="boss"?"victory":"reward",o=a==="reward",l=r?.status==="succeeded"?s.mission.bonusCredits:0;return di(n,{type:"fight",encounterId:e,result:structuredClone(t)},{phase:a,hp:o?Ey(t.hp,Zt.clearHeal,n.maxHp):t.hp,credits:n.credits+(o?nh(s,n.depth)+l:0),offers:o?wy(n.seed,s,n.depth,n):[],encounters:n.encounters+ +(t.hp>0)})}function fh(n){return{...n,phase:"shop",rerolls:0,offers:ch(n.seed,fi(n).id,0,n),purchased:[]}}function ph(n,e){if(e!==n.revision||!pr(n.phase)||n.pending)return n;const t=di(n,{type:"advance"},{});return n.phase==="reward"?fh(t):{...t,phase:"combat",depth:n.depth+1,rerolls:0,offers:[],purchased:[]}}function mh(n,e){const t=lh(n.rerolls);if(e!==n.revision||n.phase!=="shop"||n.pending||n.credits<t)return n;const i=n.rerolls+1;return di(n,{type:"reroll"},{credits:n.credits-t,rerolls:i,purchased:[],offers:ch(n.seed,fi(n).id,i,n)})}function gh(n,e,t){return t!==n.revision||n.pending?.offerId!==e?n:di(n,{type:"cancelExchange",offerId:e},{pending:null})}function fc(n,e,t,i=[]){if(t!==n.revision||!pr(n.phase)||n.pending&&n.pending.offerId!==e)return n;const s=n.offers.find(c=>c.id===e);if(!s||s.effect.kind==="unavailable")return n;const r=uh(n,s);if(r.disabled)return n;if(r.overflow&&!n.pending)return i.length?n:di(n,{type:"exchange",offerId:e},{pending:{offerId:e}});if(i.length!==r.overflow||i.some(c=>!r.discardOptions.includes(c)))return n;const a=by(n.ownedAmmo,i);if(!a)return n;const o=di(n,{type:"take",offerId:e,discarded:[...i]},{ownedAmmo:a,pending:null,purchased:[...n.purchased,e],credits:n.credits-s.price}),l=s.effect;if(l.kind==="ammo")a[l.round]=(a[l.round]??0)+l.amount;else{o.ownedAttachments=[...o.ownedAttachments,l.item];const c=bt[l.item].slot;o.attachments[c]||(o.attachments={...o.attachments,[c]:l.item})}return n.phase==="reward"?fh(o):o}function vh(n,e,t,i,s){if(e!==n.revision)return n;const r=lr(n,t,i,s);if(!r.valid)return n;const a={...n.ownedAmmo};return r.remaining>0?a[i]=r.remaining:delete a[i],di(n,{type:t,round:i,quantity:s},{ownedAmmo:a,credits:n.credits+r.creditsGain})}function _h(n,e,t,i){if(n.revision!==e||!pr(n.phase)||n.pending||!jn.includes(t)||(n.attachments[t]??null)===i)return n;const s={...n.attachments};if(i===null)delete s[t];else{if(!n.ownedAttachments.includes(i)||!hi(i,"p220",t))return n;s[t]=i}return di(n,{type:"equipment",slot:t,item:i},{attachments:s})}function Ty(n,e){const t=document.createElement("dialog");t.className="ammo-transaction run-equipment",t.setAttribute("aria-labelledby","equipment-title"),n.append(t);let i="barrel";function s(r){if(!hc(r.phase)||r.pending)return;const a=r.attachments[i],o=r.ownedAttachments.filter(u=>u!==a&&hi(u,"p220",i)),l=a?[a,...o]:o,c=u=>i==="magazine"?` · 탄창 ${Xn(r.attachments)} → ${Xn({...r.attachments,magazine:u})}칸`:"";t.innerHTML=`<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${jn.map(u=>{const d=r.attachments[u];return`<button data-equipment-slot="${u}" aria-pressed="${i===u}"><small>${ys[u]}</small>${d?bt[d].name:"빈 슬롯"}</button>`}).join("")}</div>
      <h3>${ys[i]}</h3><ul>${l.map(u=>`<li><strong>${bt[u].name} · ${a===u?"장착 중":"보관"}</strong>
        <p>${bt[u].summary}</p><button data-item="${u}">${a===u?"해제"+c():"장착"+c(u)}</button></li>`).join("")}</ul>
      ${l.length?"":"<p>보유 부착물 없음</p>"}`,t.querySelector("[data-close]").onclick=()=>t.close();for(const u of t.querySelectorAll("[data-equipment-slot]"))u.onclick=()=>{i=u.dataset.equipmentSlot,s(r)};for(const u of t.querySelectorAll("[data-item]"))u.onclick=()=>{const d=u.dataset.item;e(r.revision,i,a===d?null:d)};t.open||t.showModal(),t.querySelector("[aria-pressed=true]").focus({preventScroll:!0})}return{show:s,refresh(r){t.open&&(r&&!r.pending&&hc(r.phase)?s(r):t.close())}}}const kc={offered:"선택 임무",active:"도전 중",skipped:"미참여",succeeded:"성공",failed:"실패"};function Ay(n,e){const t=n.definition;switch(t.kind){case"rescue":{const i=ya(n);return`사격·반향이 끝날 때 거미줄 제거, 생존자 보호 · 거미줄 <b>${i.web}</b> · 생명 <b>${i.survivor}</b>`}case"cache":return`첫 조준 사격 한 턴에 개봉 · 남은 내구도 <b>${n.neutral.hp} / ${t.threshold}</b>`;case"device":return`첫 직접 타격의 열 ${at("heat",t.minHeat+"~"+t.maxHeat,"첫 명중의 피해 계산 열 · 양 끝 포함 · 이 탄의 발열은 명중 뒤 적용")} · 양 끝 포함`;case"specimen":return`표본 <b>${e.enemies.find(i=>i.id===t.markedId)?.order}번</b>을 마지막에 처치 · 동시 처치 제외`}}function Ry(n,e){const t=e.at(-1)?.state,i=t?.mission;if(!t||!i||n.mission?.status!=="active")return"";const s=[];if(i.definition.kind==="rescue"){const{web:r,survivor:a}=ya(i);s.push(r?"거미줄 "+r:"거미줄 제거",a?"생존자 체력 "+a:"생존자 사망")}if(i.definition.kind==="cache"&&s.push("남은 내구도 "+i.neutral.hp),i.definition.kind==="device"&&s.push(i.contactHeat===void 0?"장치 미접촉":"접촉 열 "+i.contactHeat),(i.status==="succeeded"||i.status==="failed")&&s.push(kc[i.status]),i.definition.kind==="specimen"&&i.status==="active"){const r=i.definition.markedId;s.push("표본 체력 "+t.enemies.find(a=>a.id===r).hp,"다른 감염체 "+t.enemies.filter(a=>a.hp>0&&a.id!==r).length+"마리")}return i.failureHeal&&s.push(xh(t,i)),t?.phase==="defeat"&&s.push("전투 패배"),s.length?`<output class="mission-forecast">예상 · ${s.join(" · ")}</output>`:""}function xh(n,e){return`${n.enemies.find(t=>t.id===e.failureHeal?.targetId)?.order}번 감염체 체력 +${e.failureHeal.amount}`}function Cy(n){const e=n.mission;if(!e)return"";const t=e.definition,i=n.phase==="planning"&&!n.hasFired,s=zi(e),r=e.status==="offered"||e.status==="active",a={rescue:"거미줄",cache:"보급함",device:"장치",specimen:"표본"},o=e.failureMode==="minor"?"부상 감염체 하나 체력 최대 +"+Vn.failureHeal:"추가 효과 없음";return`<div class="mission-info" data-mission-kind="${t.kind}" data-mission-status="${e.status}">
    <div class="mission-heading"><strong>${Pi[t.kind].name}</strong><span>${kc[e.status]}</span>
      ${i?`<button data-participate aria-pressed="${e.status==="active"}">${e.status==="active"?"도전 해제":"도전"}</button>`:""}
      ${s?`<button data-target="${kt(s)}" aria-pressed="${n.targetId===s}" ${n.phase==="planning"?"":"disabled"}>${a[t.kind]} 조준</button>`:""}
    </div>${r?`<p>${Ay(e,n)}</p>
    <small>성공 후 승리 +${t.bonusCredits}장 · 실패 시 ${o}</small>`:""}
    ${e.contactHeat!==void 0?`<b>접촉 열 ${e.contactHeat}</b>`:""}
    ${e.failureHeal?`<small>${xh(n,e)}</small>`:""}
    </div>`}function Py(n){return{version:1,stage:fi(n).stage,build:{version:1,weapon:"p220",id:"run",name:"탈출 장비",purpose:"",ownedAmmo:n.ownedAmmo,magazine:[],attachments:n.attachments}}}function Ly(n,e,t,i,s,r){const a=Py(i);n.innerHTML=`<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${kt(a.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    <div data-mission-panel></div>${Nd}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`,n.querySelector(".run-scene-dock").append(e);let o=!0;const l=new Hd(a,d,i.hp,fi(i).mission),c=$d(n.querySelector(".lab-planner"),l,()=>o,"extraction"),u=document.createElement("div");n.querySelector("[data-fire]").before(u);function d(m){if(!o)return;const g=l.state;if(m==="reset"&&(t.resetLabScene(),c.reset()),n.dataset.phase=g.phase,Fd(n,t,l,m),s(g.playerHp??i.hp),g.phase==="defeat"||g.phase==="victory"){const p=hx(g.mission);r({...p&&{mission:p},hp:g.playerHp??0,turns:g.turns,shots:g.stats.cartridges,hits:g.stats.hits,...g.deathCause?{deathCause:g.deathCause}:{}});return}const _=l.preview();n.querySelector("[data-mission-panel]").innerHTML=Cy(g),u.innerHTML=Ry(g,_),c.render(_)}function f(m){const g=m.target;g.closest("[data-participate]")&&l.participate(l.state.mission?.status!=="active");const _=g.closest("button[data-target]");_&&!_.disabled&&l.selectTarget(_.dataset.target)}return n.addEventListener("click",f),t.onSelectTarget=m=>{o&&l.selectTarget(m)},d("reset"),()=>{o=!1,l.cancel(),c.destroy(),t.onSelectTarget=void 0,n.removeEventListener("click",f)}}function Iy(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction",i.setAttribute("aria-labelledby","ammo-transaction-title"),i.innerHTML=`<form data-ammo-info><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2><div data-transaction-stats></div>
    <p data-terms hidden></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`,n.append(i);const s=m=>i.querySelector(m),r=s("input"),a=s("[data-confirm-ammo]"),o=s("[data-less]"),l=s("[data-more]");let c;const u=(m,g)=>`<div><dt>${m}</dt><dd>${g}</dd></div>`;function d(){if(!c)return;const{run:m,mode:g,round:_}=c,p=r.valueAsNumber,h=lr(m,g,_,p);o.disabled=!Number.isInteger(p)||p<=1,l.disabled=!Number.isInteger(p)||p>=h.owned,a.disabled=!h.valid,s("dl").innerHTML=h.valid?u("거래 후 남는 탄약",`${Yt("stock")}${h.remaining}발`)+(g==="sell"?u("받을 보급권",`+${h.creditsGain}장`):""):u("선택 가능 수량",`1~${h.owned}발`),a.textContent=(h.valid?p+"발 ":"")+(g==="sell"?"판매 확정":"영구 폐기")}function f(){c=void 0,i.open&&i.close()}return o.onclick=()=>{r.stepDown(),d()},l.onclick=()=>{r.stepUp(),d()},r.oninput=d,s("[data-cancel]").onclick=f,i.addEventListener("cancel",f),s("form").onsubmit=m=>{if(m.preventDefault(),!c||!i.open||a.disabled)return;const{run:g,mode:_,round:p}=c,h=r.valueAsNumber;f(),t(g.revision,_,p,h)},{open(m,g){const _=e();if(!_||i.open)return;const p=lr(_,m,g,1);if(!p.valid)return;c={run:_,mode:m,round:g},s("[data-operation]").textContent=m==="sell"?"상점 판매":"휴대 탄약 폐기",s("h2").textContent=Te[g].name,s("[data-transaction-stats]").innerHTML=Yn(g,!1,new Pn(_.attachments));const h=s("[data-terms]");h.hidden=m!=="sell",h.textContent=`1발당 보급권 ${p.unitPrice}장`,r.max=String(p.owned),r.value="1",d(),i.showModal(),s("[data-cancel]").focus({preventScroll:!0})},close:f,destroy(){f(),i.remove()}}}const Dy=n=>`${Math.floor(n/6e4)}분 ${Math.floor(n/1e3)%60}초`;function Uy(n){return`<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">단일 무기 작전 · P220</span>
      <h1>동굴<br><em>탈출</em></h1>
      <p>정체를 알 수 없는 동굴에 갇혔습니다. 탄창을 꾸려 탈출 수문까지 돌파하세요.</p>
      <div class="cover-actions">${n?`<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${n.depth} / ${n.schedule.length}전 · 체력 ${n.hp}${n.phase==="combat"?" · 조우 진입부터 재개":""}</small>`:""}
        <button class="${n?"":"primary"}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`}function Ny(n){return`<div class="operation-status"><span>체력 <b><strong data-hp>${n.hp}</strong> / ${n.maxHp}</b></span>
    <span>보급권 <b data-credits>${n.credits}장</b></span><span>조우 <b>${n.depth} / ${n.schedule.length}</b></span></div>`}const yh=n=>Object.keys(n.ownedAmmo).filter(Mt).filter(e=>e!=="standard"&&(n.ownedAmmo[e]??0)>0);function Fy(n){const e=new Pn(n.attachments),t=yh(n),i=fr(n.ownedAmmo);return`<details class="run-kit" data-inventory-revision="${n.revision}"><summary>휴대 장비 <span>P220 · ${Xn(n.attachments)}칸</span><span>탄약 ${i}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${Te.standard.name}${Yn("standard",!1,e)}</span>${Ss(1/0)}</li>
    ${t.map(s=>`<li data-ammo-info><span class="kit-ammo">${Te[s].name}${Yn(s,!1,e)}</span><span class="kit-quantity">${Ss(n.ownedAmmo[s]??0,{unit:"발"})}
      ${lr(n,"discard",s,1).valid?`<button data-open-discard="${s}" aria-label="${Te[s].name} 폐기">폐기</button>`:""}</span></li>`).join("")}</ul></section>
    <section><h3>부착물</h3><ul>${jn.map(s=>{const r=n.attachments[s];return`<li>${ys[s]}<b title="${r?kt(bt[r].summary):""}">${r?bt[r].name:"빈 슬롯"}</b></li>`}).join("")}</ul></section></div></details>
    <button data-manage ${hc(n.phase)&&!n.pending?"":"disabled"}>부착물 관리</button>`}function Oy(n){const e=new Pn(n.attachments),t=yh(n);return t.length?`<ul class="sale-list">${t.map(i=>{const s=lr(n,"sell",i,1);return`<li data-ammo-info><div><strong>${Te[i].name}</strong>${Yn(i,!1,e)}<span class="sale-terms">${Ss(s.owned,{unit:"발"})} · 보급권 ${s.unitPrice}장/발</span></div>
      <button data-open-sell="${i}" aria-label="${Te[i].name} 판매">판매</button></li>`}).join("")}</ul>`:'<p class="sale-empty">판매할 특수탄이 없습니다.</p>'}function zy(n,e){const t=uh(n,e),i=e.effect,s=i.kind==="attachment"?bt[i.item]:void 0,r=n.pending?.offerId===e.id,a=t.disabled||!!n.pending&&!r,o=i.kind==="ammo"&&i.round,l=r?"교환 확정":n.phase==="shop"?"구매":"선택";return`<article class="offer-card" data-offer-kind="${i.kind}"${o?` data-ammo-info data-reward-round="${o}"`:""}>
    ${o&&i.kind==="ammo"?`<div class="ammo-offer-head"><h2>${kt(e.name)}</h2>${Ss(n.ownedAmmo[o]??0)}</div>
      ${Yn(o,!1,new Pn(n.attachments))}<small>조우당 보유량 +${i.amount}발</small>`:`${s?`<span class="sector-label">${ys[s.slot]} · ${O_[s.rarity]}</span>`:""}
        <h2>${kt(e.name)}</h2><p>${kt(t.detail)}</p>`}
    ${i.kind==="unavailable"?"":`<div class="offer-control">
      ${r?`<label>교환할 보유 탄약 1발<select data-exchange><option value="">탄종 선택</option>
        ${t.discardOptions.map(c=>`<option value="${c}">${Te[c].name} −1발</option>`).join("")}</select></label>
        <button data-cancel-exchange>취소</button>`:""}
      <small>${e.price?"보급권 "+e.price+"장":"무료"}</small>
      <button class="primary" data-offer="${kt(e.id)}" ${a||r?"disabled":""}>${kt(t.reason||l)}</button></div>`}</article>`}function By(n){const e=fi(n),t=n.log.find(r=>r.type==="fight"&&r.encounterId===e.id);if(t?.type!=="fight")return"";const i=t.result.mission,s=Math.min(n.maxHp-t.result.hp,Zt.clearHeal);return`<p class="reward-receipt">보급권 +${nh(e,n.depth)}장 · 체력 +${s}
    ${i&&e.mission?`<span>${Pi[e.mission.kind].name} · ${kc[i.status]}${i.status==="succeeded"?" · 보너스 +"+e.mission.bonusCredits+"장":""}</span>`:""}</p>`}function ky(n,e="buy"){const t=n.phase==="shop",i=lh(n.rerolls);return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div>
    <span class="sector-label">${n.depth}번째 조우 · ${kt(fi(n).stage.name)}</span>
    <h1>${t?"상점":"전투 보급"}</h1></div></div>
    ${t?`<div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      <button data-shop-tab="buy" aria-pressed="${e==="buy"}">구매</button><button data-shop-tab="sell" aria-pressed="${e==="sell"}" ${n.pending?"disabled":""}>판매</button></div>
      <span>휴대 탄약 <b>${fr(n.ownedAmmo)} / ${n.capacity}발</b></span></div>`:By(n)}
    ${t&&e==="sell"?Oy(n):`<div class="offer-grid shop-offers">${n.offers.map(s=>zy(n,s)).join("")}</div>`}
    <div class="trade-navigation">
      ${t&&e==="buy"?`<button data-reroll ${n.credits<i||n.pending?"disabled":""}>진열 교체 · 보급권 ${i}장</button>`:""}
      <button data-advance class="${t?"primary":"leave-node"}" ${n.pending?"disabled":""}>${t?"다음 조우":"선택 없이 상점으로"} →</button>
    </div></section>`}function Hy(n){const e=n.phase==="victory",t=n.log.at(-1),i=t?.type==="fight"?t.result.deathCause:void 0,s=i&&{contact:"근접 접촉 · 즉사",artillery:"포격체의 포격 · 체력 소진",shockwave:"성채수의 충격파 · 체력 소진"}[i],r=Object.values(n.attachments).map(o=>bt[o].name),a=Object.keys(n.ownedAmmo).filter(Mt).sort((o,l)=>(n.ownedAmmo[l]??0)-(n.ownedAmmo[o]??0)).slice(0,3);return`<section class="run-panel outcome ${e?"extracted":"fallen"}"><span class="sector-label">작전 종료</span>
    <h1>${e?"탈출 성공":"작전 중 사망"}</h1>
    ${!e&&s?`<p class="death-cause">${s}</p>`:""}
    <div class="summary-stats"><div>활동 시간<b>${Dy(n.activeMs)}</b></div>
      <div>조우 승리<b>${n.encounters}회</b></div><div>도달 지점<b>${n.depth} / ${n.schedule.length}</b></div></div>
    <p>P220 · ${a.map(o=>Te[o].name+" "+n.ownedAmmo[o]+"발").join(" · ")||"표준탄"}</p>
    ${r.length?`<p>${r.join(" · ")}</p>`:""}<button class="primary" data-new>새 작전 →</button></section>`}const Ui="zombie-shot.extraction.linear.v7",Vy="zombie-shot.extraction.v1";function Gy(n){const e=n.getItem(Vy);if(!e)return!1;try{return!["victory","death"].includes(JSON.parse(e)?.phase)}catch{return!0}}function Wy(n,e){const t=e.atRevision;switch(e.type){case"fight":return hh(n,e.encounterId,e.result,t);case"advance":return ph(n,t);case"reroll":return mh(n,t);case"exchange":return fc(n,e.offerId,t);case"cancelExchange":return gh(n,e.offerId,t);case"take":return fc(n,e.offerId,t,e.discarded);case"discard":case"sell":return vh(n,t,e.type,e.round,e.quantity);case"equipment":return _h(n,t,e.slot,e.item);default:return n}}function as(n=localStorage,e=!1){try{const t=n.getItem(Ui);if(!t)return null;const i=JSON.parse(t);if(i?.version!==7||i.generation!==th||typeof i.seed!="string"||typeof i.buildId!="string"||typeof i.instanceId!="string"||!Number.isFinite(i.activeMs)||i.activeMs<0||!Array.isArray(i.log)||i.log.length!==i.revision||!e&&["death","victory"].includes(i.phase))return null;let s=dh(i.seed,i.buildId,i.instanceId);for(const r of i.log){const a=Wy(s,r);if(a===s)return null;s=a}s.activeMs=i.activeMs;for(const r of Object.keys(s))if(JSON.stringify(s[r])!==JSON.stringify(i[r]))return null;return s}catch{return null}}function Su(n,e=localStorage){try{if(n.revision===0){const t=e.getItem(Ui);t&&!as(e,!0)&&e.setItem(Ui+".recovery",t)}return e.setItem(Ui,JSON.stringify(n)),!0}catch{return!1}}const ss=n=>!!n&&n.phase!=="death"&&n.phase!=="victory";function $y(n){n.innerHTML=`<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${kt(fo)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div></main>`;const e=Tu(n),t=N=>n.querySelector(N),i=t("main"),s=t(".run-content"),r=t(".save-alert"),a=document.createElement("div");a.className="lab-scene";let o;const l=()=>o??=new wd(a);let c=null,u=!0,d=!0,f=null,m,g=!1,_="buy";const p=Iy(i,()=>d?null:c,(N,F,ee,Y)=>{c&&!d&&b(vh(c,N,F,ee,Y))}),h=Ty(i,(N,F,ee)=>{c&&!d&&b(_h(c,N,F,ee))});let x;function y(){u=!1,r.textContent="이 브라우저에 작전을 저장할 수 없습니다. 창을 닫으면 진행 상황이 사라집니다."}try{c=as(localStorage,!0),(c?.phase==="death"||c?.phase==="victory")&&(d=!1);const N=localStorage.getItem(Ui);!c&&N?r.textContent="저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.":!c&&Gy(localStorage)&&(r.textContent="이전 갈래길 작전 기록은 보관되어 있습니다. 새 작전으로 동굴 탈출을 시작하세요.")}catch{y()}function v(){if(c&&u)try{Su(c,localStorage)||y()}catch{y()}}function M(N){u&&navigator.locks?navigator.locks.request(Ui,N):N()}function T(){if(!u||!ss(c))return;const N=c;M(()=>{try{const F=as(localStorage);if(F?.instanceId!==N.instanceId||F.revision!==N.revision||F.activeMs>=N.activeMs)return;Su({...F,activeMs:N.activeMs},localStorage)||y()}catch{y()}})}function C(){const N=performance.now();c&&f!==null&&(c={...c,activeMs:c.activeMs+Math.max(0,Math.round(N-f))}),f=!d&&ss(c)&&!document.hidden?N:null}function E(N=!1){const F=N?i.scrollTop:0;p.close(),m?.(),m=void 0,g=t(".run-kit")?.open??g;const ee=d||!c;h.refresh(ee?null:c);const Y=ee?"title":c.phase;i.dataset.runPhase=Y,Y!=="shop"&&(_="buy"),i.scrollTop=0,t(".run-hud").innerHTML=ee?"":Ny(c);const de=t("[data-home]");de.hidden=ee||!ss(c),de.disabled=!1,de.textContent=Y==="combat"?"중단 · 조우 입구 저장":"작전 중단",t(".kit-dock").innerHTML=ee?"":Fy(c);const X=t(".run-kit");if(X&&(X.open=g),delete s.dataset.phase,ee){s.innerHTML=Uy(ss(c)?c:null),t(".cover-art").append(a);const se=l();se.resetLabScene(),se.setAttachments({}),se.setLabEnemies([{id:"sentry",archetype:"rambeast",x:1.2,z:6.7,hp:1,maxHp:1},{id:"guard",archetype:"remnant",x:-2,z:8,hp:1,maxHp:1}],null);return}const ye=c;switch(ye.phase){case"combat":{const se=fi(ye).id;m=Ly(s,a,l(),ye,ne=>{t("[data-hp]").textContent=String(ne),de.disabled=s.dataset.phase!=="planning"},ne=>{!d&&c&&b(hh(c,se,ne,ye.revision))});break}case"reward":case"shop":s.innerHTML=ky(ye,_);break;default:s.innerHTML=Hy(ye)}const Ne=ye.log.at(-1),q=Ne?.type==="take"&&ye.ownedAttachments.find(se=>Ne.offerId.endsWith("/"+se));if(q){const se=bt[q],ne=document.createElement("div");ne.className="gear-receipt",ne.setAttribute("role","status"),ne.textContent=se.name+(ye.attachments[se.slot]===q?" 장착":" 보관");const we=document.createElement("button");we.dataset.manage="",we.textContent="부착물 관리",ne.append(we),s.querySelector(".panel-heading")?.after(ne)}i.scrollTop=F}function b(N){if(N===c||!c)return;const F=c;M(()=>{if(d||c?.instanceId!==F.instanceId||c.revision!==F.revision)return;let ee=c.activeMs;if(u)try{const de=as(localStorage);if(!de||de.instanceId!==c.instanceId||de.revision!==c.revision){c=de,d=!0,f=null,E();return}ee=de.activeMs}catch{y()}const Y=F.phase===N.phase&&F.depth===N.depth;C(),c={...N,activeMs:Math.max(ee,c?.activeMs??F.activeMs)},C(),v(),E(Y)})}function S(){const N=c,F=d;M(()=>{if(!(c!==N||d!==F)){if(u){const ee=as(localStorage,!0);if(ee?.instanceId!==N?.instanceId||ee?.revision!==N?.revision){c=ee,d=!0,f=null,E();return}}R()}})}function R(){const N=crypto.getRandomValues(new Uint32Array(3)).join("-"),F=new URLSearchParams(location.search).get("seed")?.slice(0,96)||N;c=dh(F,Au,N),d=!1,g=!1,f=null,r.textContent=u?"":r.textContent,C(),v(),E()}function D(N){const F=N.target.closest("button");if(!F||F.disabled||F.closest("dialog"))return;const ee=d?"title":c?.phase+"/"+c?.depth+"/"+c?.revision;if(N.detail>0&&x&&ee!==x.screen&&(N.detail>1||N.timeStamp-x.time<360)&&Math.hypot(N.clientX-x.x,N.clientY-x.y)<10){N.stopPropagation();return}x={screen:ee,x:N.clientX,y:N.clientY,time:N.timeStamp};const Y=F.dataset;if("new"in Y)!d||!ss(c)?S():(t(".replace-save").hidden=!1,t(".cover-actions").hidden=!0,t("[data-cancel-new]").focus());else if("confirmNew"in Y&&d)S();else if("cancelNew"in Y)t(".replace-save").hidden=!0,t(".cover-actions").hidden=!1,t("[data-new]").focus();else if("continue"in Y&&d&&ss(c))d=!1,C(),E();else if("home"in Y&&!d)C(),d=!0,f=null,T(),E();else if(c&&!d){const de=F.closest("[data-inventory-revision]")?.dataset.inventoryRevision;if(de!==void 0&&Number(de)!==c.revision)return;if(Y.shopTab==="buy"||Y.shopTab==="sell")c.phase==="shop"&&!c.pending&&_!==Y.shopTab&&(_=Y.shopTab,E(!0),t(`[data-shop-tab="${_}"]`).focus({preventScroll:!0}));else if(Mt(Y.openDiscard))p.open("discard",Y.openDiscard);else if(Mt(Y.openSell))p.open("sell",Y.openSell);else if("manage"in Y)h.show(c);else if(Y.offer){const X=s.querySelector("[data-exchange]")?.value;b(fc(c,Y.offer,Number(de),Mt(X)?[X]:[]))}else"cancelExchange"in Y&&c.pending?b(gh(c,c.pending.offerId,Number(de))):"advance"in Y?b(ph(c,Number(de))):"reroll"in Y&&b(mh(c,Number(de)))}}function O(N){const F=N.target;if(!(F instanceof HTMLSelectElement)||!F.matches("[data-exchange]")||!c?.pending)return;const Y=F.closest(".offer-card")?.querySelector("[data-offer]");Y&&Y.dataset.offer===c.pending.offerId&&(Y.disabled=!Mt(F.value))}function z(){C(),document.hidden&&!d&&T()}function H(){C(),d||T(),f=null}function G(N){if(!u||N.storageArea!==localStorage||N.key!==null&&N.key!==Ui)return;const F=as(localStorage,!0);F?.instanceId===c?.instanceId&&F?.revision===c?.revision||(c=F,d=!0,f=null,E())}return n.addEventListener("click",D,!0),n.addEventListener("change",O),document.addEventListener("visibilitychange",z),window.addEventListener("pagehide",H),window.addEventListener("pageshow",z),window.addEventListener("storage",G),E(),()=>{H(),p.destroy(),m?.(),o?.destroy(),n.removeEventListener("click",D,!0),n.removeEventListener("change",O),document.removeEventListener("visibilitychange",z),window.removeEventListener("pagehide",H),window.removeEventListener("pageshow",z),window.removeEventListener("storage",G),e(),n.replaceChildren()}}const pc=document.querySelector("#app");if(!pc)throw new Error("게임 루트 요소를 찾을 수 없습니다.");const Xy=new URLSearchParams(location.search).get("lab")==="1";Xy?fy(pc):$y(pc);
//# sourceMappingURL=index-jy5usPWr.js.map
