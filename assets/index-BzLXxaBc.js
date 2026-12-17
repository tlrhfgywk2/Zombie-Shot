(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const jo="m13 2-2 6-6-2 3 6-6 3 7 1 2 6 3-6 7-2-6-3 2-6-4 3Z",Jp="m12 2 2.2 6.1L20 5.4l-2.7 5.4 4.7 1.3-5.2 2.2 2 5.7-5.1-3.2L12 22l-1.8-5.2L5.1 20l2-5.7L2 12.1l4.7-1.3L4 5.4l5.8 2.7L12 2Z",Qp='<path d="M3 20V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Z"/>',Yo="explosion",bh={grip:["손잡이",'<path d="M5 3h14v4h-3l-3 13H5L8 7H5zM8 7h8m-8 4 6-2m-7 6 6-2m-7 6 6-2"/>'],shield:["보호막",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/>'],mutation:["변이",'<path d="M5 2c0 11 14 9 14 20M19 2C19 13 5 11 5 22M6 5h12M9 9h6M9 15h6M6 19h12"/>'],support:["지원",'<path d="M3 12h14m-5-5 5 5-5 5M20 4v16"/>'],damage:["기본 피해",'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'],heat:["발열",'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8m6-11h2m-2 4h2"/><circle cx="12" cy="18" r="1.1"/>',"heat"],wound:["상처",'<path d="M5 4l14 16M19 4L5 20"/>',"wound"],explosive:["표적 폭발치",`<path d="${jo}"/>`,Yo],spread:["주변 폭발치",`<path d="${jo}" transform="translate(0 3.6) scale(.66)"/><path d="M15 12h2l4-6m-4 0h4v4m-4 2 4 6m-4 0h4v-4"/>`,Yo],consumption:["기폭 소모율",`<path d="${jo}" transform="translate(4 0) scale(.68)"/><path d="M12 16v6m-4-4 4 4 4-4"/>`,Yo],transfer:["충격 전이율",`<path d="${Jp}" transform="translate(0 5.1) scale(.56)"/><path d="M14 12h8m-4-4 4 4-4 4"/>`,"impact"],vulnerability:["취약",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/><path d="m12 2-2 7 5 2-5 4 2 7"/>',"vulnerability"],turns:["지속 시간",'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],copy:["복제",'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'],echo:["반향 타격",'<path d="M20 8a9 9 0 1 0 .5 7M20 3v5h-5M12 8v4l3 2"/>'],credits:["보급권",'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Zm11 0v3m0 2v2m0 2v3"/>'],stock:["현재 탄약",'<path d="m4 8 3-4 3 4v12H4Zm10 0 3-4 3 4v12h-6ZM4 16h6m4 0h6"/>',"stock"],followUp:["직전 직접 피해 계승",'<circle cx="6" cy="12" r="3"/><path d="M3 5h5M2 19h6m4-7h10m-5-5 5 5-5 5"/>'],finisher:["마지막 탄 피해 배율",'<path d="M2 9h4v7H2zm7 0h4v7H9z"/><path d="M17 7h5v11h-5z" fill="currentColor"/>'],execution:["처형 피해 배율",'<path d="M6 16a9 9 0 1 1 12 0v3h-3v2H9v-2H6Z"/><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>'],resonance:["최다 탄종당 추가 피해",Qp],mixed:["서로 다른 탄종당 추가 피해",'<path d="M2 20v-7q2-4 4 0v7Zm8 0v-9l2-5 2 5v9Zm8 0V5h4v15Zm0-4h4"/>'],convergence:["이전 타격당 추가 피해",'<circle cx="15" cy="12" r="6"/><path d="M2 5l5 2m-6 5h8m-7 7 5-2m6-5h4m-2-2v4"/>'],pursuit:["계열 전환 추가 타격",'<path d="M2 19V9l2.5-4L7 9v10Zm16 0V8h4v11Zm-8-7h6m-3-3 3 3-3 3"/>']};function Sh(n){return bh[n][0]}function pt(n){const[,e,t]=bh[n];return`<svg class="combat-icon" data-combat-icon="${n}"${t?` data-icon-color="${t}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const Sa="[data-ammo-stat]",Sr="[data-ammo-info]",em=520,tm=8,mo=new WeakMap;function wh(n){const e=document.createElement("div");e.id="ammo-stat-tooltip",e.className="ammo-stat-tooltip",e.setAttribute("role","tooltip"),e.hidden=!0;let t,i,s=null,r,a,o=-1/0,c,l=-1/0;const d=new AbortController;function u(){window.clearTimeout(a),a=void 0}function f(){u(),i?.clear(),i=void 0,t&&(s===null?t.removeAttribute("aria-describedby"):t.setAttribute("aria-describedby",s)),t=void 0,r=void 0,e.hidden=!0,g.disconnect()}function h(){if(!t?.isConnected||!t.getClientRects().length){f();return}const M=t.getBoundingClientRect(),w=t.closest(".lab-choices")?.getBoundingClientRect();if(M.bottom<=Math.max(w?.top??0,0)||M.top>=Math.min(w?.bottom??1/0,window.innerHeight)){f();return}const{offsetWidth:R,offsetHeight:T}=e,b=8,S=t.closest(".lab-slots"),A=S?.getBoundingClientRect()??M,U=(S?.parentElement?.querySelector(".lab-recipes")?.getBoundingClientRect()?.bottom??A.bottom)+b,F=U+T<=window.innerHeight?U:A.bottom+b,z=A.top-T-b,O=F+T<=window.innerHeight||z<b?F:z;e.style.top=`${Math.max(b,Math.min(O,window.innerHeight-T-b))}px`,e.style.left=`${Math.max(b,Math.min(M.left,window.innerWidth-R-b))}px`}const g=new MutationObserver(M=>{t&&M.some(w=>w.target===t&&Array.from(w.removedNodes).some(R=>R instanceof Element&&R.matches(".ammo-stats-row")))?f():h()});function v(M,w){if(M===t&&w===r||(f(),!M.isConnected))return;const R=M.closest(Sr);R&&(i=mo.get(R)?.(R));const T=M.querySelector("[data-ammo-details]")?.content??M,S=(M.matches(Sa)?[M]:Array.from(T.querySelectorAll(Sa))).map(A=>{const D=document.createElement("span");D.innerHTML=pt(A.dataset.ammoStat);const U=A.dataset.ammoDescription??A.textContent??"";return D.append(U.trim()),D});if(i){const A=i.lines.map(D=>{const U=document.createElement("span");return U.className="grip-detail",U.innerHTML=pt("grip"),U.append(D),U});S.unshift(...A)}if(!S.length){f();return}(M.closest("dialog[open]")??n).append(e),e.replaceChildren(...S),e.hidden=!1,t=M,r=w,s=t.getAttribute("aria-describedby"),w==="keyboard"&&t.setAttribute("aria-describedby",[s,e.id].filter(Boolean).join(" ")),h(),t&&g.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","open"]})}function m(M,w=!1){if(!(M instanceof Element)||e.contains(M)||M.closest("input, textarea, select"))return null;const R=M.closest(Sr);return R&&(mo.has(R)||R.querySelector("[data-ammo-details]"))?R:M.closest(w?`${Sa}, ${Sr}`:Sr)??M.closest(Sa)}function p(){c&&window.clearTimeout(c.timer)}const{signal:_}=d;function y(M){return M.pointerType==="mouse"&&performance.now()-o>700&&r!=="touch"}n.addEventListener("ammo-redraw",M=>{M.target instanceof HTMLElement&&t&&M.target.contains(t)&&f(),u()},{signal:_}),window.addEventListener("blur",f,{signal:_}),e.addEventListener("click",f,{signal:_}),n.addEventListener("pointermove",M=>{if(!y(M)||r!=="keyboard"||!M.movementX&&!M.movementY)return;const w=m(M.target,!0);e.contains(M.target)||(f(),w&&(a=window.setTimeout(()=>v(w,"mouse"),180)))},{signal:_}),n.addEventListener("pointerover",M=>{if(!y(M)||r==="keyboard")return;if(e.contains(M.target)){u();return}const w=m(M.target,!0);w&&m(M.relatedTarget,!0)!==w&&(u(),a=window.setTimeout(()=>v(w,"mouse"),180))},{signal:_}),n.addEventListener("pointerout",M=>{!y(M)||e.contains(M.relatedTarget)||m(M.target,!0)===m(M.relatedTarget,!0)&&!e.contains(M.target)||(u(),r==="mouse"&&(a=window.setTimeout(f,180)))},{signal:_}),n.addEventListener("focusin",M=>{const w=M.target;w instanceof HTMLElement&&w.matches(`${Sr}:focus-visible`)&&v(w,"keyboard")},{signal:_}),n.addEventListener("focusout",M=>{r==="keyboard"&&M.target===t&&f()},{signal:_}),document.addEventListener("pointerdown",M=>{if(!M.isPrimary||M.button!==0||(M.pointerType!=="mouse"&&(o=performance.now()),e.contains(M.target)))return;l=-1/0,p(),c=void 0,f();const w=n.contains(M.target)?m(M.target):null;M.pointerType==="mouse"||!w||(c={pointer:M.pointerId,x:M.clientX,y:M.clientY,fired:!1,timer:window.setTimeout(()=>{c&&(c.fired=!0,v(w,"touch"))},em)})},{signal:_,capture:!0}),document.addEventListener("pointermove",M=>{c?.pointer!==M.pointerId||Math.hypot(M.clientX-c.x,M.clientY-c.y)<tm||(p(),c.fired&&f())},{signal:_,capture:!0});function x(M){M.pointerType!=="mouse"&&(o=performance.now()),c?.pointer===M.pointerId&&(p(),c.fired&&(l=performance.now()),c=void 0,M.type==="pointercancel"&&f())}return document.addEventListener("pointerup",x,{signal:_,capture:!0}),document.addEventListener("pointercancel",x,{signal:_,capture:!0}),document.addEventListener("click",M=>{M.detail===0||performance.now()-l>750||(l=-1/0,M.preventDefault(),M.stopImmediatePropagation())},{signal:_,capture:!0}),n.addEventListener("click",M=>{if(performance.now()-o>700||!(M.target instanceof Element))return;const w=M.target.closest("[data-slot], [data-grip-name]"),R=w?.closest(".planner-head, .lab-slots");if(!w||!R)return;const T=w.hasAttribute("data-slot")?`[data-slot="${w.dataset.slot}"]`:"[data-grip-name]";requestAnimationFrame(()=>{const b=R.querySelector(T);b&&!_.aborted&&!b.matches(":disabled")&&v(b,"touch")})},{signal:_,capture:!0}),n.addEventListener("contextmenu",M=>{c&&M.preventDefault()},{signal:_}),document.addEventListener("scroll",M=>{e.contains(M.target)||(p(),r==="keyboard"?h():f())},{signal:_,capture:!0}),window.addEventListener("resize",f,{signal:_}),document.addEventListener("visibilitychange",()=>{document.hidden&&(p(),f())},{signal:_}),document.addEventListener("keydown",M=>{M.key!=="Escape"||!t&&!c||(M.preventDefault(),p(),f())},{signal:_,capture:!0}),()=>{d.abort(),p(),f(),e.remove()}}const Vd="4c4a3be22adf10a5e667e9293e09eb57a9c911a8".trim(),Eh=Vd?Vd.slice(0,7):"LOCAL",Ol=`BUILD ${Eh}`;const qc="179",nm=0,Gd=1,im=2,Th=1,Ah=2,gi=3,$i=0,cn=1,kn=2,ki=0,Qs=1,$d=2,Wd=3,Xd=4,sm=5,ls=100,rm=101,am=102,om=103,lm=104,cm=200,dm=201,um=202,hm=203,kl=204,Bl=205,fm=206,pm=207,mm=208,gm=209,vm=210,_m=211,xm=212,ym=213,Mm=214,Hl=0,Vl=1,Gl=2,sr=3,$l=4,Wl=5,Xl=6,ql=7,Rh=0,bm=1,Sm=2,Bi=0,wm=1,Em=2,Tm=3,Am=4,Rm=5,Cm=6,Pm=7,Ch=300,rr=301,ar=302,jl=303,Yl=304,Uo=306,Zl=1e3,us=1001,Kl=1002,Vn=1003,Lm=1004,wa=1005,Kn=1006,Zo=1007,hs=1008,ii=1009,Ph=1010,Lh=1011,Kr=1012,jc=1013,gs=1014,xi=1015,ha=1016,Yc=1017,Zc=1018,Jr=1020,Ih=35902,Dh=1021,Nh=1022,Hn=1023,Qr=1026,ea=1027,Uh=1028,Kc=1029,Fh=1030,Jc=1031,Qc=1033,Qa=33776,eo=33777,to=33778,no=33779,Jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,dc=37813,uc=37814,hc=37815,fc=37816,pc=37817,mc=37818,gc=37819,vc=37820,_c=37821,io=36492,xc=36494,yc=36495,zh=36283,Mc=36284,bc=36285,Sc=36286,Im=3200,Dm=3201,Oh=0,Nm=1,Fi="",vn="srgb",or="srgb-linear",go="linear",_t="srgb",As=7680,qd=519,Um=512,Fm=513,zm=514,kh=515,Om=516,km=517,Bm=518,Hm=519,jd=35044,Yd="300 es",Jn=2e3,vo=2001;class mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zd=1234567;const Gr=Math.PI/180,ta=180/Math.PI;function bs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function ed(n,e){return(n%e+e)%e}function Vm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Gm(n,e,t){return n!==e?(t-n)/(e-n):0}function $r(n,e,t){return(1-t)*n+t*e}function $m(n,e,t,i){return $r(n,e,1-Math.exp(-t*i))}function Wm(n,e=1){return e-Math.abs(ed(n,e*2)-e)}function Xm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ym(n,e){return n+Math.random()*(e-n)}function Zm(n){return n*(.5-Math.random())}function Km(n){n!==void 0&&(Zd=n);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(n){return n*Gr}function Qm(n){return n*ta}function e0(n){return(n&n-1)===0&&n!==0}function t0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function n0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function i0(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),h=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*d,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*d,o*l);break;case"XZX":n.set(o*d,c*g,c*h,o*l);break;case"YXY":n.set(c*h,o*d,c*g,o*l);break;case"ZYZ":n.set(c*g,c*h,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ws(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ot={DEG2RAD:Gr,RAD2DEG:ta,generateUUID:bs,clamp:Je,euclideanModulo:ed,mapLinear:Vm,inverseLerp:Gm,lerp:$r,damp:$m,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:jm,randFloat:Ym,randFloatSpread:Zm,seededRandom:Km,degToRad:Jm,radToDeg:Qm,isPowerOfTwo:e0,ceilPowerOfTwo:t0,floorPowerOfTwo:n0,setQuaternionFromProperEuler:i0,normalize:an,denormalize:Ws};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],u=i[s+3];const f=r[a+0],h=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==h||d!==g){let m=1-o;const p=c*f+l*h+d*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const M=Math.sqrt(y),w=Math.atan2(M,p*_);m=Math.sin(m*w)/M,o=Math.sin(o*w)/M}const x=o*_;if(c=c*m+f*x,l=l*m+h*x,d=d*m+g*x,u=u*m+v*x,m===1-o){const M=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=M,l*=M,d*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],u=r[a],f=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+d*u+c*h-l*f,e[t+1]=c*g+d*f+l*u-o*h,e[t+2]=l*g+d*h+o*f-c*u,e[t+3]=d*g-o*u-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),u=o(r/2),f=c(i/2),h=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*d*u+l*h*g,this._y=l*h*u-f*d*g,this._z=l*d*g+f*h*u,this._w=l*d*u-f*h*g;break;case"YXZ":this._x=f*d*u+l*h*g,this._y=l*h*u-f*d*g,this._z=l*d*g-f*h*u,this._w=l*d*u+f*h*g;break;case"ZXY":this._x=f*d*u-l*h*g,this._y=l*h*u+f*d*g,this._z=l*d*g+f*h*u,this._w=l*d*u-f*h*g;break;case"ZYX":this._x=f*d*u-l*h*g,this._y=l*h*u+f*d*g,this._z=l*d*g-f*h*u,this._w=l*d*u+f*h*g;break;case"YZX":this._x=f*d*u+l*h*g,this._y=l*h*u+f*d*g,this._z=l*d*g-f*h*u,this._w=l*d*u-f*h*g;break;case"XZY":this._x=f*d*u-l*h*g,this._y=l*h*u-f*d*g,this._z=l*d*g+f*h*u,this._w=l*d*u+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],f=i+o+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(i>o&&i>u){const h=2*Math.sqrt(1+i-o-u);this._w=(d-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>u){const h=2*Math.sqrt(1+o-i-u);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+u-i-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const h=1-t;return this._w=h*a+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),u=Math.sin((1-t)*d)/l,f=Math.sin(t*d)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*d,this.y=i+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ko.copy(this).projectOnVector(e),this.sub(Ko)}reflect(e){return this.sub(Ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new P,Kd=new rt;class Ze{constructor(e,t,i,s,r,a,o,c,l){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],f=i[2],h=i[5],g=i[8],v=s[0],m=s[3],p=s[6],_=s[1],y=s[4],x=s[7],M=s[2],w=s[5],R=s[8];return r[0]=a*v+o*_+c*M,r[3]=a*m+o*y+c*w,r[6]=a*p+o*x+c*R,r[1]=l*v+d*_+u*M,r[4]=l*m+d*y+u*w,r[7]=l*p+d*x+u*R,r[2]=f*v+h*_+g*M,r[5]=f*m+h*y+g*w,r[8]=f*p+h*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,f=o*c-d*r,h=l*r-a*c,g=t*u+i*f+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*l-d*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Jo.makeScale(e,t)),this}rotate(e){return this.premultiply(Jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Jo=new Ze;function Bh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function s0(){const n=_o("canvas");return n.style.display="block",n}const Jd={};function er(n){n in Jd||(Jd[n]=!0,console.warn(n))}function r0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Qd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){const n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?go:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:e,whitePoint:i,transfer:go,toXYZ:Qd,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Qd,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const ft=a0();function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class o0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=_o("canvas")),Rs.width=e.width,Rs.height=e.height;const s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_o("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yi(t[i]/255)*255):t[i]=yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let l0=0;class td{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?o0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let c0=0;const el=new P;class dn extends mr{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,i=us,s=us,r=Kn,a=hs,o=Hn,c=ii,l=dn.DEFAULT_ANISOTROPY,d=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=bs(),this.name="",this.source=new td(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Ch;dn.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,s=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],d=c[4],u=c[8],f=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(h+1)/2,M=(p+1)/2,w=(d+f)/4,R=(u+v)/4,T=(g+m)/4;return y>x&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=R/i):x>M?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=R/r,s=T/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-d)*(f-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-d)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class d0 extends mr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new dn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new td(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vs extends d0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hh extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class u0 extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class On{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),Ta.subVectors(this.max,wr),Cs.subVectors(e.a,wr),Ps.subVectors(e.b,wr),Ls.subVectors(e.c,wr),Ai.subVectors(Ps,Cs),Ri.subVectors(Ls,Ps),Ji.subVectors(Cs,Ls);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return!tl(t,Cs,Ps,Ls,Ta)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,Cs,Ps,Ls,Ta))?!1:(Aa.crossVectors(Ai,Ri),t=[Aa.x,Aa.y,Aa.z],tl(t,Cs,Ps,Ls,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,Ea=new On,Cs=new P,Ps=new P,Ls=new P,Ai=new P,Ri=new P,Ji=new P,wr=new P,Ta=new P,Aa=new P,Qi=new P;function tl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qi.fromArray(n,r);const o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),d=i.dot(Qi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const h0=new On,Er=new P,nl=new P;class Fo{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):h0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(nl)),this.expandByPoint(Er.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ci=new P,il=new P,Ra=new P,Ci=new P,sl=new P,Ca=new P,rl=new P;class nd{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){il.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(il);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Ci.dot(this.direction),c=-Ci.dot(Ra),l=Ci.lengthSq(),d=Math.abs(1-a*a);let u,f,h,g;if(d>0)if(u=a*c-o,f=a*o-c,g=r*d,u>=0)if(f>=-g)if(f<=g){const v=1/d;u*=v,f*=v,h=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(il).addScaledVector(Ra,f),h}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,s,r){sl.subVectors(t,e),Ca.subVectors(i,e),rl.crossVectors(sl,Ca);let a=this.direction.dot(rl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,e);const c=o*this.direction.dot(Ca.crossVectors(Ci,Ca));if(c<0)return null;const l=o*this.direction.dot(sl.cross(Ci));if(l<0||c+l>a)return null;const d=-o*Ci.dot(rl);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,i,s,r,a,o,c,l,d,u,f,h,g,v,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,u,f,h,g,v,m)}set(e,t,i,s,r,a,o,c,l,d,u,f,h,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=u,p[14]=f,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*d,h=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=h+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+h*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,h=c*u,g=l*d,v=l*u;t[0]=f+v*o,t[4]=g*o-h,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=h*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,h=c*u,g=l*d,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,h=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=g*l-h,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=h*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,h=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-f*u,t[8]=g*u+h,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=h*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*c,h=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=f*u+v,t[5]=a*d,t[9]=h*u-g,t[2]=g*u-h,t[6]=o*d,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,p0)}lookAt(e,t,i){const s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Pi.crossVectors(i,pn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Pi.crossVectors(i,pn)),Pi.normalize(),Pa.crossVectors(pn,Pi),s[0]=Pi.x,s[4]=Pa.x,s[8]=pn.x,s[1]=Pi.y,s[5]=Pa.y,s[9]=pn.y,s[2]=Pi.z,s[6]=Pa.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],f=i[9],h=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],y=i[7],x=i[11],M=i[15],w=s[0],R=s[4],T=s[8],b=s[12],S=s[1],A=s[5],D=s[9],U=s[13],F=s[2],z=s[6],O=s[10],X=s[14],G=s[3],ie=s[7],ce=s[11],Z=s[15];return r[0]=a*w+o*S+c*F+l*G,r[4]=a*R+o*A+c*z+l*ie,r[8]=a*T+o*D+c*O+l*ce,r[12]=a*b+o*U+c*X+l*Z,r[1]=d*w+u*S+f*F+h*G,r[5]=d*R+u*A+f*z+h*ie,r[9]=d*T+u*D+f*O+h*ce,r[13]=d*b+u*U+f*X+h*Z,r[2]=g*w+v*S+m*F+p*G,r[6]=g*R+v*A+m*z+p*ie,r[10]=g*T+v*D+m*O+p*ce,r[14]=g*b+v*U+m*X+p*Z,r[3]=_*w+y*S+x*F+M*G,r[7]=_*R+y*A+x*z+M*ie,r[11]=_*T+y*D+x*O+M*ce,r[15]=_*b+y*U+x*X+M*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],f=e[10],h=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*h-i*c*h)+v*(+t*c*h-t*l*f+r*a*f-s*a*h+s*l*d-r*c*d)+m*(+t*l*u-t*o*h-r*a*u+i*a*h+r*o*d-i*l*d)+p*(-s*o*d-t*c*u+t*o*f+s*a*u-i*a*f+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],f=e[10],h=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*l-v*f*l+v*c*h-o*m*h-u*c*p+o*f*p,y=g*f*l-d*m*l-g*c*h+a*m*h+d*c*p-a*f*p,x=d*v*l-g*u*l+g*o*h-a*v*h-d*o*p+a*u*p,M=g*u*c-d*v*c-g*o*f+a*v*f+d*o*m-a*u*m,w=t*_+i*y+s*x+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=_*R,e[1]=(v*f*r-u*m*r-v*s*h+i*m*h+u*s*p-i*f*p)*R,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*p+i*c*p)*R,e[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*h-i*c*h)*R,e[4]=y*R,e[5]=(d*m*r-g*f*r+g*s*h-t*m*h-d*s*p+t*f*p)*R,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*R,e[7]=(a*f*r-d*c*r+d*s*l-t*f*l-a*s*h+t*c*h)*R,e[8]=x*R,e[9]=(g*u*r-d*v*r-g*i*h+t*v*h+d*i*p-t*u*p)*R,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*p+t*o*p)*R,e[11]=(d*o*r-a*u*r-d*i*l+t*u*l+a*i*h-t*o*h)*R,e[12]=M*R,e[13]=(d*v*s-g*u*s+g*i*f-t*v*f-d*i*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*R,e[15]=(a*u*s-d*o*s+d*i*c-t*u*c-a*i*f+t*o*f)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,f=r*l,h=r*d,g=r*u,v=a*d,m=a*u,p=o*u,_=c*l,y=c*d,x=c*u,M=i.x,w=i.y,R=i.z;return s[0]=(1-(v+p))*M,s[1]=(h+x)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(h-x)*w,s[5]=(1-(f+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+y)*R,s[9]=(m-_)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Is.set(s[0],s[1],s[2]).length();const a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);const l=1/r,d=1/a,u=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Jn,c=!1){const l=this.elements,d=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===vo)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Jn,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Jn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===vo)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Is=new P,Un=new yt,f0=new P(0,0,0),p0=new P(1,1,1),Pi=new P,Pa=new P,pn=new P,tu=new yt,nu=new rt;class At{constructor(e=0,t=0,i=0,s=At.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}At.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let m0=0;const iu=new P,Ds=new rt,di=new yt,La=new P,Tr=new P,g0=new P,v0=new rt,su=new P(1,0,0),ru=new P(0,1,0),au=new P(0,0,1),ou={type:"added"},_0={type:"removed"},Ns={type:"childadded",child:null},al={type:"childremoved",child:null};class wt extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new P,t=new At,i=new rt,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ze}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?La.copy(e):La.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Tr,La,this.up):di.lookAt(La,Tr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(di),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_0),al.child=e,this.dispatchEvent(al),al.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,v0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}wt.DEFAULT_UP=new P(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new P,ui=new P,ol=new P,hi=new P,Us=new P,Fs=new P,lu=new P,ll=new P,cl=new P,dl=new P,ul=new xt,hl=new xt,fl=new xt;class Bn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),ui.subVectors(i,t),ol.subVectors(e,t);const a=Fn.dot(Fn),o=Fn.dot(ui),c=Fn.dot(ol),l=ui.dot(ui),d=ui.dot(ol),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,h=(l*c-o*d)*f,g=(a*d-o*c)*f;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return ul.setScalar(0),hl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,i),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),ui.subVectors(e,t),Fn.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Bn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Us.subVectors(s,i),Fs.subVectors(r,i),ll.subVectors(e,i);const c=Us.dot(ll),l=Fs.dot(ll);if(c<=0&&l<=0)return t.copy(i);cl.subVectors(e,s);const d=Us.dot(cl),u=Fs.dot(cl);if(d>=0&&u<=d)return t.copy(s);const f=c*u-d*l;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Us,a);dl.subVectors(e,r);const h=Us.dot(dl),g=Fs.dot(dl);if(g>=0&&h<=g)return t.copy(r);const v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Fs,o);const m=d*g-h*u;if(m<=0&&u-d>=0&&h-g>=0)return lu.subVectors(r,s),o=(u-d)/(u-d+(h-g)),t.copy(s).addScaledVector(lu,o);const p=1/(m+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function pl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=ed(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=pl(a,r,e+1/3),this.g=pl(a,r,e),this.b=pl(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const i=Vh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ft.workingToColorSpace(nn.copy(this),e),Math.round(Je(nn.r*255,0,255))*65536+Math.round(Je(nn.g*255,0,255))*256+Math.round(Je(nn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(nn.copy(this),t);const i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=vn){ft.workingToColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,s=nn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Ia);const i=$r(Li.h,Ia.h,t),s=$r(Li.s,Ia.s,t),r=$r(Li.l,Ia.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new et;et.NAMES=Vh;let x0=0;class gr extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Qs,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Bl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Bl&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zt extends gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new At,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new P,Da=new be;let y0=0;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jd,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ws(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jd&&(e.usage=this.usage),e}}class Gh extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class $h extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class it extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let M0=0;const wn=new yt,ml=new wt,zs=new P,mn=new On,Ar=new On,Yt=new P;class en extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?$h:Gh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(mn.min,Ar.min),mn.expandByPoint(Yt),Yt.addVectors(mn.max,Ar.max),mn.expandByPoint(Yt)):(mn.expandByPoint(Ar.min),mn.expandByPoint(Ar.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Yt.fromBufferAttribute(o,l),c&&(zs.fromBufferAttribute(e,l),Yt.add(zs)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new P,c[T]=new P;const l=new P,d=new P,u=new P,f=new be,h=new be,g=new be,v=new P,m=new P;function p(T,b,S){l.fromBufferAttribute(i,T),d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,T),h.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),d.sub(l),u.sub(l),h.sub(f),g.sub(f);const A=1/(h.x*g.y-g.x*h.y);isFinite(A)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(A),m.copy(u).multiplyScalar(h.x).addScaledVector(d,-g.x).multiplyScalar(A),o[T].add(v),o[b].add(v),o[S].add(v),c[T].add(m),c[b].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,b=_.length;T<b;++T){const S=_[T],A=S.start,D=S.count;for(let U=A,F=A+D;U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new P,x=new P,M=new P,w=new P;function R(T){M.fromBufferAttribute(s,T),w.copy(M);const b=o[T];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(w,b);const A=x.dot(c[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,b=_.length;T<b;++T){const S=_[T],A=S.start,D=S.count;for(let U=A,F=A+D;U<F;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,d=new P,u=new P;if(e)for(let f=0,h=e.count;f<h;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,f=new l.constructor(c.length*d);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?h=c[v]*o.data.stride+o.offset:h=c[v]*d;for(let p=0;p<d;p++)f[g++]=l[h++]}return new Gn(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){const f=l[d],h=e(f,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,f=l.length;u<f;u++){const h=l[u];d.push(h.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],u=r[l];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cu=new yt,es=new nd,Na=new Fo,du=new P,Ua=new P,Fa=new P,za=new P,gl=new P,Oa=new P,uu=new P,ka=new P;class nt extends wt{constructor(e=new en,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],u=r[c];d!==0&&(gl.fromBufferAttribute(u,e),a?Oa.addScaledVector(gl,d):Oa.addScaledVector(gl.sub(t),d))}t.add(Oa)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Na.containsPoint(es.origin)===!1&&(es.intersectSphere(Na,du)===null||es.origin.distanceToSquared(du)>(e.far-e.near)**2))&&(cu.copy(r).invert(),es.copy(e.ray).applyMatrix4(cu),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,M=y;x<M;x+=3){const w=o.getX(x),R=o.getX(x+1),T=o.getX(x+2);s=Ba(this,p,e,i,l,d,u,w,R,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Ba(this,a,e,i,l,d,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,M=y;x<M;x+=3){const w=x,R=x+1,T=x+2;s=Ba(this,p,e,i,l,d,u,w,R,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;s=Ba(this,a,e,i,l,d,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function b0(n,e,t,i,s,r,a,o){let c;if(e.side===cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===$i,o),c===null)return null;ka.copy(o),ka.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ka);return l<t.near||l>t.far?null:{distance:l,point:ka.clone(),object:n}}function Ba(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ua),n.getVertexPosition(c,Fa),n.getVertexPosition(l,za);const d=b0(n,e,t,i,Ua,Fa,za,uu);if(d){const u=new P;Bn.getBarycoord(uu,Ua,Fa,za,u),s&&(d.uv=Bn.getInterpolatedAttribute(s,o,c,l,u,new be)),r&&(d.uv1=Bn.getInterpolatedAttribute(r,o,c,l,u,new be)),a&&(d.normal=Bn.getInterpolatedAttribute(a,o,c,l,u,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};Bn.getNormal(Ua,Fa,za,f.normal),d.face=f,d.barycoord=u}return d}class ht extends en{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],u=[];let f=0,h=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(u,2));function g(v,m,p,_,y,x,M,w,R,T,b){const S=x/R,A=M/T,D=x/2,U=M/2,F=w/2,z=R+1,O=T+1;let X=0,G=0;const ie=new P;for(let ce=0;ce<O;ce++){const Z=ce*A-U;for(let te=0;te<z;te++){const Q=te*S-D;ie[v]=Q*_,ie[m]=Z*y,ie[p]=F,l.push(ie.x,ie.y,ie.z),ie[v]=0,ie[m]=0,ie[p]=w>0?1:-1,d.push(ie.x,ie.y,ie.z),u.push(te/R),u.push(1-ce/T),X+=1}}for(let ce=0;ce<T;ce++)for(let Z=0;Z<R;Z++){const te=f+Z+z*ce,Q=f+Z+z*(ce+1),oe=f+(Z+1)+z*(ce+1),B=f+(Z+1)+z*ce;c.push(te,Q,B),c.push(Q,oe,B),G+=6}o.addGroup(h,G,b),h+=G,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function lr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){const e={};for(let t=0;t<n.length;t++){const i=lr(n[t]);for(const s in i)e[s]=i[s]}return e}function S0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const w0={clone:lr,merge:on};var E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=S0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Xh extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new P,hu=new be,fu=new be;class _n extends Xh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,hu,fu),t.subVectors(fu,hu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Os=-90,ks=1;class A0 extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Os,ks,e,t);s.layers=this.layers,this.add(s);const r=new _n(Os,ks,e,t);r.layers=this.layers,this.add(r);const a=new _n(Os,ks,e,t);a.layers=this.layers,this.add(a);const o=new _n(Os,ks,e,t);o.layers=this.layers,this.add(o);const c=new _n(Os,ks,e,t);c.layers=this.layers,this.add(c);const l=new _n(Os,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class qh extends dn{constructor(e=[],t=rr,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class R0 extends vs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new Wi({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ki});r.uniforms.tEquirect.value=t;const a=new nt(s,r),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=Kn),new A0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class lt extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C0={type:"move"};class vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&f>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class xo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new xo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class P0 extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new At,this.environmentIntensity=1,this.environmentRotation=new At,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _l=new P,L0=new P,I0=new Ze;class as{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=_l.subVectors(i,t).cross(L0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(_l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||I0.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new Fo,D0=new be(.5,.5),Ha=new P;class sd{constructor(e=new as,t=new as,i=new as,s=new as,r=new as,a=new as){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],f=r[6],h=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],y=r[13],x=r[14],M=r[15];if(s[0].setComponents(l-a,h-d,p-g,M-_).normalize(),s[1].setComponents(l+a,h+d,p+g,M+_).normalize(),s[2].setComponents(l+o,h+u,p+v,M+y).normalize(),s[3].setComponents(l-o,h-u,p-v,M-y).normalize(),i)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,h-f,p-m,M-x).normalize();else if(s[4].setComponents(l-c,h-f,p-m,M-x).normalize(),t===Jn)s[5].setComponents(l+c,h+f,p+m,M+x).normalize();else if(t===vo)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=D0.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ha.x=s.normal.x>0?e.max.x:e.min.x,Ha.y=s.normal.y>0?e.max.y:e.min.y,Ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rd extends gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yo=new P,Mo=new P,pu=new yt,Rr=new nd,Va=new Fo,xl=new P,mu=new P;class N0 extends wt{constructor(e=new en,t=new rd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yo.fromBufferAttribute(t,s-1),Mo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yo.distanceTo(Mo);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;pu.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(pu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const h=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=h,m=g-1;v<m;v+=l){const p=d.getX(v),_=d.getX(v+1),y=Ga(this,e,Rr,c,p,_,v);y&&t.push(y)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(h),p=Ga(this,e,Rr,c,v,m,g-1);p&&t.push(p)}}else{const h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=h,m=g-1;v<m;v+=l){const p=Ga(this,e,Rr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ga(this,e,Rr,c,g-1,h,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ga(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(yo.fromBufferAttribute(o,s),Mo.fromBufferAttribute(o,r),t.distanceSqToSegment(yo,Mo,xl,mu)>i)return;xl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(xl);if(!(l<e.near||l>e.far))return{distance:l,point:mu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const gu=new P,vu=new P;class jh extends N0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)gu.fromBufferAttribute(t,s),vu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gu.distanceTo(vu);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yh extends dn{constructor(e,t,i=gs,s,r,a,o=Vn,c=Vn,l,d=Qr,u=1){if(d!==Qr&&d!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new td(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ps extends en{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],d=t/2,u=Math.PI/2*e,f=t,h=2*u+f,g=i*2+r,v=s+1,m=new P,p=new P;for(let _=0;_<=g;_++){let y=0,x=0,M=0,w=0;if(_<=i){const b=_/i,S=b*Math.PI/2;x=-d-e*Math.cos(S),M=e*Math.sin(S),w=-e*Math.cos(S),y=b*u}else if(_<=i+r){const b=(_-i)/r;x=-d+b*t,M=e,w=0,y=u+b*f}else{const b=(_-i-r)/i,S=b*Math.PI/2;x=d+e*Math.sin(S),M=e*Math.cos(S),w=e*Math.sin(S),y=u+f+b*u}const R=Math.max(0,Math.min(1,y/h));let T=0;_===0?T=.5/s:_===g&&(T=-.5/s);for(let b=0;b<=s;b++){const S=b/s,A=S*Math.PI*2,D=Math.sin(A),U=Math.cos(A);p.x=-M*U,p.y=x,p.z=M*D,o.push(p.x,p.y,p.z),m.set(-M*U,w,M*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+T,R)}if(_>0){const b=(_-1)*v;for(let S=0;S<s;S++){const A=b+S,D=b+S+1,U=_*v+S,F=_*v+S+1;a.push(A,D,U),a.push(D,F,U)}}}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Wr extends en{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new P,d=new be;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const h=i+u/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sn extends en{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],h=[];let g=0;const v=[],m=i/2;let p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(h,2));function _(){const x=new P,M=new P;let w=0;const R=(t-e)/i;for(let T=0;T<=r;T++){const b=[],S=T/r,A=S*(t-e)+e;for(let D=0;D<=s;D++){const U=D/s,F=U*c+o,z=Math.sin(F),O=Math.cos(F);M.x=A*z,M.y=-S*i+m,M.z=A*O,u.push(M.x,M.y,M.z),x.set(z,R,O).normalize(),f.push(x.x,x.y,x.z),h.push(U,1-S),b.push(g++)}v.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){const S=v[b][T],A=v[b+1][T],D=v[b+1][T+1],U=v[b][T+1];(e>0||b!==0)&&(d.push(S,A,U),w+=3),(t>0||b!==r-1)&&(d.push(A,D,U),w+=3)}l.addGroup(p,w,0),p+=w}function y(x){const M=g,w=new be,R=new P;let T=0;const b=x===!0?e:t,S=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),f.push(0,S,0),h.push(.5,.5),g++;const A=g;for(let D=0;D<=s;D++){const F=D/s*c+o,z=Math.cos(F),O=Math.sin(F);R.x=b*O,R.y=m*S,R.z=b*z,u.push(R.x,R.y,R.z),f.push(0,S,0),w.x=z*.5+.5,w.y=O*.5*S+.5,h.push(w.x,w.y),g++}for(let D=0;D<s;D++){const U=M+D,F=A+D;x===!0?d.push(F,F+1,U):d.push(F+1,F,U),T+=3}l.addGroup(p,T,x===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ad extends sn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ad(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fa extends en{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),d(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new P,x=new P,M=new P;for(let w=0;w<t.length;w+=3)h(t[w+0],y),h(t[w+1],x),h(t[w+2],M),c(y,x,M,_)}function c(_,y,x,M){const w=M+1,R=[];for(let T=0;T<=w;T++){R[T]=[];const b=_.clone().lerp(x,T/w),S=y.clone().lerp(x,T/w),A=w-T;for(let D=0;D<=A;D++)D===0&&T===w?R[T][D]=b:R[T][D]=b.clone().lerp(S,D/A)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){const S=Math.floor(b/2);b%2===0?(f(R[T][S+1]),f(R[T+1][S]),f(R[T][S])):(f(R[T][S+1]),f(R[T+1][S+1]),f(R[T+1][S]))}}function l(_){const y=new P;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function d(){const _=new P;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;a.push(x,1-M)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],M=a[_+4],w=Math.max(y,x,M),R=Math.min(y,x,M);w>.9&&R<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function h(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const _=new P,y=new P,x=new P,M=new P,w=new be,R=new be,T=new be;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),w.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),T.set(a[S+4],a[S+5]),M.copy(_).add(y).add(x).divideScalar(3);const A=m(M);v(w,S+0,_,A),v(R,S+2,y,A),v(T,S+4,x,A)}}function v(_,y,x,M){M<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.vertices,e.indices,e.radius,e.details)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const d=i[s],f=i[s+1]-d,h=(a-d)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new be:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],r=[],a=[],o=new P,c=new yt;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Je(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,g))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Je(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class od extends si{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new be){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*d-h*u+this.aX,l=f*u+h*d+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class U0 extends od{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ld(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,u){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,h=(o-a)/d-(c-a)/(d+u)+(c-o)/u;f*=d,h*=d,s(a,o,f,h)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const $a=new P,yl=new ld,Ml=new ld,bl=new ld;class F0 extends si{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:($a.subVectors(s[0],s[1]).add(s[0]),l=$a);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:($a.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=$a),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(d),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),yl.initNonuniformCatmullRom(l.x,u.x,f.x,d.x,g,v,m),Ml.initNonuniformCatmullRom(l.y,u.y,f.y,d.y,g,v,m),bl.initNonuniformCatmullRom(l.z,u.z,f.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,u.x,f.x,d.x,this.tension),Ml.initCatmullRom(l.y,u.y,f.y,d.y,this.tension),bl.initCatmullRom(l.z,u.z,f.z,d.z,this.tension));return i.set(yl.calc(c),Ml.calc(c),bl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _u(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function z0(n,e){const t=1-n;return t*t*e}function O0(n,e){return 2*(1-n)*n*e}function k0(n,e){return n*n*e}function Xr(n,e,t,i){return z0(n,e)+O0(n,t)+k0(n,i)}function B0(n,e){const t=1-n;return t*t*t*e}function H0(n,e){const t=1-n;return 3*t*t*n*e}function V0(n,e){return 3*(1-n)*n*n*e}function G0(n,e){return n*n*n*e}function qr(n,e,t,i,s){return B0(n,e)+H0(n,t)+V0(n,i)+G0(n,s)}class Zh extends si{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qr(e,s.x,r.x,a.x,o.x),qr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $0 extends si{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qr(e,s.x,r.x,a.x,o.x),qr(e,s.y,r.y,a.y,o.y),qr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kh extends si{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class W0 extends si{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends si{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Xr(e,s.x,r.x,a.x),Xr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class X0 extends si{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Xr(e,s.x,r.x,a.x),Xr(e,s.y,r.y,a.y),Xr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qh extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(_u(o,c.x,l.x,d.x,u.x),_u(o,c.y,l.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new be().fromArray(s))}return this}}var wc=Object.freeze({__proto__:null,ArcCurve:U0,CatmullRomCurve3:F0,CubicBezierCurve:Zh,CubicBezierCurve3:$0,EllipseCurve:od,LineCurve:Kh,LineCurve3:W0,QuadraticBezierCurve:Jh,QuadraticBezierCurve3:X0,SplineCurve:Qh});class q0 extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const d=c[l];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new wc[s.type]().fromJSON(s))}return this}}class xu extends q0{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Kh(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Jh(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Zh(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Qh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new od(e,t,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ef extends xu{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new xu().fromJSON(s))}return this}}function j0(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=tf(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Q0(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let d=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const h=n[f],g=n[f+1];h<o&&(o=h),g<c&&(c=g),h>d&&(d=h),g>u&&(u=g)}l=Math.max(d-o,u-c),l=l!==0?32767/l:0}return na(r,a,t,o,c,l,0),a}function tf(n,e,t,i,s){let r;if(s===dg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=yu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=yu(a/i|0,n[a],n[a+1],r);return r&&cr(r,r.next)&&(sa(r),r=r.next),r}function _s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(cr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(sa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function na(n,e,t,i,s,r,a){if(!n)return;!a&&r&&sg(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Z0(n,i,s,r):Y0(n)){e.push(c.i,n.i,l.i),sa(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=K0(_s(n),e),na(n,e,t,i,s,r,2)):a===2&&J0(n,e,t,i,s,r):na(_s(n),e,t,i,s,r,1);break}}}function Y0(n){const e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,d=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),h=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=u&&g.y<=h&&Fr(s,o,r,c,a,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Z0(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Nt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,d=s.y,u=r.y,f=a.y,h=Math.min(o,c,l),g=Math.min(d,u,f),v=Math.max(o,c,l),m=Math.max(d,u,f),p=Ec(h,g,e,t,i),_=Ec(v,m,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Fr(o,d,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Fr(o,d,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Fr(o,d,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Fr(o,d,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function K0(n,e){let t=n;do{const i=t.prev,s=t.next.next;!cr(i,s)&&sf(i,t,t.next,s)&&ia(i,s)&&ia(s,i)&&(e.push(i.i,t.i,s.i),sa(t),sa(t.next),t=n=s),t=t.next}while(t!==n);return _s(t)}function J0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&og(a,o)){let c=rf(a,o);a=_s(a,a.next),c=_s(c,c.next),na(a,e,t,i,s,r,0),na(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Q0(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=tf(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(ag(l))}s.sort(eg);for(let r=0;r<s.length;r++)t=tg(s[r],t);return t}function eg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function tg(n,e){const t=ng(n,e);if(!t)return e;const i=rf(t,n);return _s(i,i.next),_s(t,t.next)}function ng(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(cr(n,t))return t;do{if(cr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let d=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&nf(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);ia(t,n)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&ig(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function ig(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function sg(n,e,t,i){let s=n;do s.z===0&&(s.z=Ec(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rg(s)}function rg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ec(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ag(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function nf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Fr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&nf(n,e,t,i,s,r,a,o)}function og(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!lg(n,e)&&(ia(n,e)&&ia(e,n)&&cg(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||cr(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function cr(n,e){return n.x===e.x&&n.y===e.y}function sf(n,e,t,i){const s=Xa(Nt(n,e,t)),r=Xa(Nt(n,e,i)),a=Xa(Nt(t,i,n)),o=Xa(Nt(t,i,e));return!!(s!==r&&a!==o||s===0&&Wa(n,t,e)||r===0&&Wa(n,i,e)||a===0&&Wa(t,n,i)||o===0&&Wa(t,e,i))}function Wa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xa(n){return n>0?1:n<0?-1:0}function lg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ia(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function cg(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rf(n,e){const t=Tc(n.i,n.x,n.y),i=Tc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function yu(n,e,t,i){const s=Tc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function sa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class ug{static triangulate(e,t,i=2){return j0(e,t,i)}}class js{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return js.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Mu(e),bu(i,e);let a=e.length;t.forEach(Mu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,bu(i,t[c]);const o=ug.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Mu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function bu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class cd extends en{constructor(e=new ef([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:hg;let y,x=!1,M,w,R,T;p&&(y=p.getSpacedPoints(d),x=!0,f=!1,M=p.computeFrenetFrames(d,!1),w=new P,R=new P,T=new P),f||(m=0,h=0,g=0,v=0);const b=o.extractPoints(l);let S=b.shape;const A=b.holes;if(!js.isClockWise(S)){S=S.reverse();for(let q=0,K=A.length;q<K;q++){const re=A[q];js.isClockWise(re)&&(A[q]=re.reverse())}}function U(q){const re=10000000000000001e-36;let ne=q[0];for(let ve=1;ve<=q.length;ve++){const de=ve%q.length,_e=q[de],He=_e.x-ne.x,ze=_e.y-ne.y,L=He*He+ze*ze,E=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(ne.x),Math.abs(ne.y)),$=re*E*E;if(L<=$){q.splice(de,1),ve--;continue}ne=_e}}U(S),A.forEach(U);const F=A.length,z=S;for(let q=0;q<F;q++){const K=A[q];S=S.concat(K)}function O(q,K,re){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(K,re)}const X=S.length;function G(q,K,re){let ne,ve,de;const _e=q.x-K.x,He=q.y-K.y,ze=re.x-q.x,L=re.y-q.y,E=_e*_e+He*He,$=_e*L-He*ze;if(Math.abs($)>Number.EPSILON){const J=Math.sqrt(E),ue=Math.sqrt(ze*ze+L*L),ee=K.x-He/J,De=K.y+_e/J,xe=re.x-L/ue,Re=re.y+ze/ue,Ce=((xe-ee)*L-(Re-De)*ze)/(_e*L-He*ze);ne=ee+_e*Ce-q.x,ve=De+He*Ce-q.y;const he=ne*ne+ve*ve;if(he<=2)return new be(ne,ve);de=Math.sqrt(he/2)}else{let J=!1;_e>Number.EPSILON?ze>Number.EPSILON&&(J=!0):_e<-Number.EPSILON?ze<-Number.EPSILON&&(J=!0):Math.sign(He)===Math.sign(L)&&(J=!0),J?(ne=-He,ve=_e,de=Math.sqrt(E)):(ne=_e,ve=He,de=Math.sqrt(E/2))}return new be(ne/de,ve/de)}const ie=[];for(let q=0,K=z.length,re=K-1,ne=q+1;q<K;q++,re++,ne++)re===K&&(re=0),ne===K&&(ne=0),ie[q]=G(z[q],z[re],z[ne]);const ce=[];let Z,te=ie.concat();for(let q=0,K=F;q<K;q++){const re=A[q];Z=[];for(let ne=0,ve=re.length,de=ve-1,_e=ne+1;ne<ve;ne++,de++,_e++)de===ve&&(de=0),_e===ve&&(_e=0),Z[ne]=G(re[ne],re[de],re[_e]);ce.push(Z),te=te.concat(Z)}let Q;if(m===0)Q=js.triangulateShape(z,A);else{const q=[],K=[];for(let re=0;re<m;re++){const ne=re/m,ve=h*Math.cos(ne*Math.PI/2),de=g*Math.sin(ne*Math.PI/2)+v;for(let _e=0,He=z.length;_e<He;_e++){const ze=O(z[_e],ie[_e],de);se(ze.x,ze.y,-ve),ne===0&&q.push(ze)}for(let _e=0,He=F;_e<He;_e++){const ze=A[_e];Z=ce[_e];const L=[];for(let E=0,$=ze.length;E<$;E++){const J=O(ze[E],Z[E],de);se(J.x,J.y,-ve),ne===0&&L.push(J)}ne===0&&K.push(L)}}Q=js.triangulateShape(q,K)}const oe=Q.length,B=g+v;for(let q=0;q<X;q++){const K=f?O(S[q],te[q],B):S[q];x?(R.copy(M.normals[0]).multiplyScalar(K.x),w.copy(M.binormals[0]).multiplyScalar(K.y),T.copy(y[0]).add(R).add(w),se(T.x,T.y,T.z)):se(K.x,K.y,0)}for(let q=1;q<=d;q++)for(let K=0;K<X;K++){const re=f?O(S[K],te[K],B):S[K];x?(R.copy(M.normals[q]).multiplyScalar(re.x),w.copy(M.binormals[q]).multiplyScalar(re.y),T.copy(y[q]).add(R).add(w),se(T.x,T.y,T.z)):se(re.x,re.y,u/d*q)}for(let q=m-1;q>=0;q--){const K=q/m,re=h*Math.cos(K*Math.PI/2),ne=g*Math.sin(K*Math.PI/2)+v;for(let ve=0,de=z.length;ve<de;ve++){const _e=O(z[ve],ie[ve],ne);se(_e.x,_e.y,u+re)}for(let ve=0,de=A.length;ve<de;ve++){const _e=A[ve];Z=ce[ve];for(let He=0,ze=_e.length;He<ze;He++){const L=O(_e[He],Z[He],ne);x?se(L.x,L.y+y[d-1].y,y[d-1].x+re):se(L.x,L.y,u+re)}}}N(),W();function N(){const q=s.length/3;if(f){let K=0,re=X*K;for(let ne=0;ne<oe;ne++){const ve=Q[ne];ge(ve[2]+re,ve[1]+re,ve[0]+re)}K=d+m*2,re=X*K;for(let ne=0;ne<oe;ne++){const ve=Q[ne];ge(ve[0]+re,ve[1]+re,ve[2]+re)}}else{for(let K=0;K<oe;K++){const re=Q[K];ge(re[2],re[1],re[0])}for(let K=0;K<oe;K++){const re=Q[K];ge(re[0]+X*d,re[1]+X*d,re[2]+X*d)}}i.addGroup(q,s.length/3-q,0)}function W(){const q=s.length/3;let K=0;le(z,K),K+=z.length;for(let re=0,ne=A.length;re<ne;re++){const ve=A[re];le(ve,K),K+=ve.length}i.addGroup(q,s.length/3-q,1)}function le(q,K){let re=q.length;for(;--re>=0;){const ne=re;let ve=re-1;ve<0&&(ve=q.length-1);for(let de=0,_e=d+m*2;de<_e;de++){const He=X*de,ze=X*(de+1),L=K+ne+He,E=K+ve+He,$=K+ve+ze,J=K+ne+ze;Se(L,E,$,J)}}}function se(q,K,re){c.push(q),c.push(K),c.push(re)}function ge(q,K,re){Ae(q),Ae(K),Ae(re);const ne=s.length/3,ve=_.generateTopUV(i,s,ne-3,ne-2,ne-1);I(ve[0]),I(ve[1]),I(ve[2])}function Se(q,K,re,ne){Ae(q),Ae(K),Ae(ne),Ae(K),Ae(re),Ae(ne);const ve=s.length/3,de=_.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);I(de[0]),I(de[1]),I(de[3]),I(de[1]),I(de[2]),I(de[3])}function Ae(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function I(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return fg(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wc[s.type]().fromJSON(s)),new cd(i,e.options)}}const hg={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],d=e[s*3+1];return[new be(r,a),new be(o,c),new be(l,d)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],d=e[i*3+1],u=e[i*3+2],f=e[s*3],h=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new be(a,1-c),new be(l,1-u),new be(f,1-g),new be(v,1-p)]:[new be(o,1-c),new be(d,1-u),new be(h,1-g),new be(m,1-p)]}};function fg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class xs extends fa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xs(e.radius,e.detail)}}class dd extends fa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dd(e.radius,e.detail)}}class ms extends en{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,u=e/o,f=t/c,h=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const _=p*f-a;for(let y=0;y<l;y++){const x=y*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const y=_+l*p,x=_+l*(p+1),M=_+1+l*(p+1),w=_+1+l*p;h.push(y,x,w),h.push(x,M,w)}this.setIndex(h),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}class zo extends en{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],d=[];let u=e;const f=(t-e)/s,h=new P,g=new be;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*a;h.x=u*Math.cos(p),h.y=u*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,d.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,y=_,x=_+i+1,M=_+i+2,w=_+1;o.push(y,x,w),o.push(x,M,w)}}this.setIndex(o),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vi extends en{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],u=new P,f=new P,h=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],y=p/i;let x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const w=M/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-y),_.push(l++)}d.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const y=d[p][_+1],x=d[p][_],M=d[p+1][_],w=d[p+1][_+1];(p!==0||a>0)&&h.push(y,x,w),(p!==i-1||c<Math.PI)&&h.push(x,M,w)}this.setIndex(h),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ud extends fa{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ud(e.radius,e.detail)}}class Hi extends en{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],d=new P,u=new P,f=new P;for(let h=0;h<=i;h++)for(let g=0;g<=s;g++){const v=g/s*r,m=h/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=s;g++){const v=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,_=(s+1)*h+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class at extends gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new At,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pg extends gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mg extends gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hd extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class af extends hd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Sl=new yt,Su=new P,wu=new P;class of{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sd,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Eu=new yt,Cr=new P,wl=new P;class gg extends of{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Cr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Cr),wl.copy(i.position),wl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wl),i.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Eu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu,i.coordinateSystem,i.reversedDepth)}}class El extends hd{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class lf extends Xh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vg extends of{constructor(){super(new lf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cf extends hd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new vg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _g extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class xg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Tu=new yt;class yg{constructor(e,t,i=0,s=1/0){this.ray=new nd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new id,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(e,t=!0,i=[]){return Ac(e,this,i,t),i.sort(Au),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ac(e[s],this,i,t);return i.sort(Au),i}}function Au(n,e){return n.distance-e.distance}function Ac(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Ac(r[a],e,t,!0)}}class Mg extends jh{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new en;r.setIndex(new Gn(i,1)),r.setAttribute("position",new it(s,3)),super(r,new rd({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class bg extends jh{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new en;s.setAttribute("position",new it(t,3)),s.setAttribute("color",new it(i,3));const r=new rd({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new et,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function Ru(n,e,t,i){const s=Sg(i);switch(t){case Dh:return n*e;case Uh:return n*e/s.components*s.byteLength;case Kc:return n*e/s.components*s.byteLength;case Fh:return n*e*2/s.components*s.byteLength;case Jc:return n*e*2/s.components*s.byteLength;case Nh:return n*e*3/s.components*s.byteLength;case Hn:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(n,16)*Math.max(e,8)/4;case Jl:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case io:case xc:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zh:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sg(n){switch(n){case ii:case Ph:return{byteLength:1,components:1};case Kr:case Lh:case ha:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case gs:case jc:case xi:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);function df(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function wg(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,d),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,d);else{u.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<u.length;h++){const g=u[f],v=u[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let h=0,g=u.length;h<g;h++){const v=u[h];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,Ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Og=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hv=`#ifdef USE_GRADIENTMAP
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
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gv=`uniform bool receiveShadow;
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
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,Sv=`struct PhysicalMaterial {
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
}`,wv=`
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nv=`#if defined( USE_POINTS_UV )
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
#endif`,Uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ov=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qv=`#ifdef USE_NORMALMAP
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
#endif`,jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,__=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,z_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,$_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,j_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,K_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Eg,alphahash_pars_fragment:Tg,alphamap_fragment:Ag,alphamap_pars_fragment:Rg,alphatest_fragment:Cg,alphatest_pars_fragment:Pg,aomap_fragment:Lg,aomap_pars_fragment:Ig,batching_pars_vertex:Dg,batching_vertex:Ng,begin_vertex:Ug,beginnormal_vertex:Fg,bsdfs:zg,iridescence_fragment:Og,bumpmap_pars_fragment:kg,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Gg,color_fragment:$g,color_pars_fragment:Wg,color_pars_vertex:Xg,color_vertex:qg,common:jg,cube_uv_reflection_fragment:Yg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:ev,colorspace_fragment:tv,colorspace_pars_fragment:nv,envmap_fragment:iv,envmap_common_pars_fragment:sv,envmap_pars_fragment:rv,envmap_pars_vertex:av,envmap_physical_pars_fragment:vv,envmap_vertex:ov,fog_vertex:lv,fog_pars_vertex:cv,fog_fragment:dv,fog_pars_fragment:uv,gradientmap_pars_fragment:hv,lightmap_pars_fragment:fv,lights_lambert_fragment:pv,lights_lambert_pars_fragment:mv,lights_pars_begin:gv,lights_toon_fragment:_v,lights_toon_pars_fragment:xv,lights_phong_fragment:yv,lights_phong_pars_fragment:Mv,lights_physical_fragment:bv,lights_physical_pars_fragment:Sv,lights_fragment_begin:wv,lights_fragment_maps:Ev,lights_fragment_end:Tv,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Pv,map_fragment:Lv,map_pars_fragment:Iv,map_particle_fragment:Dv,map_particle_pars_fragment:Nv,metalnessmap_fragment:Uv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:zv,morphcolor_vertex:Ov,morphnormal_vertex:kv,morphtarget_pars_vertex:Bv,morphtarget_vertex:Hv,normal_fragment_begin:Vv,normal_fragment_maps:Gv,normal_pars_fragment:$v,normal_pars_vertex:Wv,normal_vertex:Xv,normalmap_pars_fragment:qv,clearcoat_normal_fragment_begin:jv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:Zv,iridescence_pars_fragment:Kv,opaque_fragment:Jv,packing:Qv,premultiplied_alpha_fragment:e_,project_vertex:t_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:o_,shadowmap_vertex:l_,shadowmask_pars_fragment:c_,skinbase_vertex:d_,skinning_pars_vertex:u_,skinning_vertex:h_,skinnormal_vertex:f_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:v_,transmission_fragment:__,transmission_pars_fragment:x_,uv_pars_fragment:y_,uv_pars_vertex:M_,uv_vertex:b_,worldpos_vertex:S_,background_vert:w_,background_frag:E_,backgroundCube_vert:T_,backgroundCube_frag:A_,cube_vert:R_,cube_frag:C_,depth_vert:P_,depth_frag:L_,distanceRGBA_vert:I_,distanceRGBA_frag:D_,equirect_vert:N_,equirect_frag:U_,linedashed_vert:F_,linedashed_frag:z_,meshbasic_vert:O_,meshbasic_frag:k_,meshlambert_vert:B_,meshlambert_frag:H_,meshmatcap_vert:V_,meshmatcap_frag:G_,meshnormal_vert:$_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:j_,meshphysical_frag:Y_,meshtoon_vert:Z_,meshtoon_frag:K_,points_vert:J_,points_frag:Q_,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},we={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Yn={basic:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:on([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:on([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:on([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:on([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:on([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:on([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:on([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:on([we.lights,we.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Yn.physical={uniforms:on([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const qa={r:0,b:0,g:0},ns=new At,sx=new yt;function rx(n,e,t,i,s,r,a){const o=new et(0);let c=r===!0?0:1,l,d,u=null,f=0,h=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const M=g(y);M===null?p(o,c):M&&M.isColor&&(p(M,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Uo)?(d===void 0&&(d=new nt(new ht(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:lr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ns.copy(x.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(ns)),d.material.toneMapped=ft.getTransfer(M.colorSpace)!==_t,(u!==M||f!==M.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new nt(new ms(2,2),new Wi({name:"BackgroundMaterial",uniforms:lr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(qa,Wh(n)),i.buffers.color.setClear(qa.r,qa.g,qa.b,x,a)}function _(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:m,dispose:_}}function ax(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(S,A,D,U,F){let z=!1;const O=u(U,D,A);r!==O&&(r=O,l(r.object)),z=h(S,U,D,F),z&&g(S,U,D,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(S,A,D,U),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function d(S){return n.deleteVertexArray(S)}function u(S,A,D){const U=D.wireframe===!0;let F=i[S.id];F===void 0&&(F={},i[S.id]=F);let z=F[A.id];z===void 0&&(z={},F[A.id]=z);let O=z[U];return O===void 0&&(O=f(c()),z[U]=O),O}function f(S){const A=[],D=[],U=[];for(let F=0;F<t;F++)A[F]=0,D[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:U,object:S,attributes:{},index:null}}function h(S,A,D,U){const F=r.attributes,z=A.attributes;let O=0;const X=D.getAttributes();for(const G in X)if(X[G].location>=0){const ce=F[G];let Z=z[G];if(Z===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),ce===void 0||ce.attribute!==Z||Z&&ce.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(S,A,D,U){const F={},z=A.attributes;let O=0;const X=D.getAttributes();for(const G in X)if(X[G].location>=0){let ce=z[G];ce===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));const Z={};Z.attribute=ce,ce&&ce.data&&(Z.data=ce.data),F[G]=Z,O++}r.attributes=F,r.attributesNum=O,r.index=U}function v(){const S=r.newAttributes;for(let A=0,D=S.length;A<D;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){const D=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;D[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),F[S]!==A&&(n.vertexAttribDivisor(S,A),F[S]=A)}function _(){const S=r.newAttributes,A=r.enabledAttributes;for(let D=0,U=A.length;D<U;D++)A[D]!==S[D]&&(n.disableVertexAttribArray(D),A[D]=0)}function y(S,A,D,U,F,z,O){O===!0?n.vertexAttribIPointer(S,A,D,F,z):n.vertexAttribPointer(S,A,D,U,F,z)}function x(S,A,D,U){v();const F=U.attributes,z=D.getAttributes(),O=A.defaultAttributeValues;for(const X in z){const G=z[X];if(G.location>=0){let ie=F[X];if(ie===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){const ce=ie.normalized,Z=ie.itemSize,te=e.get(ie);if(te===void 0)continue;const Q=te.buffer,oe=te.type,B=te.bytesPerElement,N=oe===n.INT||oe===n.UNSIGNED_INT||ie.gpuType===jc;if(ie.isInterleavedBufferAttribute){const W=ie.data,le=W.stride,se=ie.offset;if(W.isInstancedInterleavedBuffer){for(let ge=0;ge<G.locationSize;ge++)p(G.location+ge,W.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ge=0;ge<G.locationSize;ge++)m(G.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ge=0;ge<G.locationSize;ge++)y(G.location+ge,Z/G.locationSize,oe,ce,le*B,(se+Z/G.locationSize*ge)*B,N)}else{if(ie.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)p(G.location+W,ie.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let W=0;W<G.locationSize;W++)m(G.location+W);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let W=0;W<G.locationSize;W++)y(G.location+W,Z/G.locationSize,oe,ce,Z*B,Z/G.locationSize*W*B,N)}}else if(O!==void 0){const ce=O[X];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(G.location,ce);break;case 3:n.vertexAttrib3fv(G.location,ce);break;case 4:n.vertexAttrib4fv(G.location,ce);break;default:n.vertexAttrib1fv(G.location,ce)}}}}_()}function M(){T();for(const S in i){const A=i[S];for(const D in A){const U=A[D];for(const F in U)d(U[F].object),delete U[F];delete A[D]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const D in A){const U=A[D];for(const F in U)d(U[F].object),delete U[F];delete A[D]}delete i[S.id]}function R(S){for(const A in i){const D=i[A];if(D[S.id]===void 0)continue;const U=D[S.id];for(const F in U)d(U[F].object),delete U[F];delete D[S.id]}}function T(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function ox(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let h=0;for(let g=0;g<u;g++)h+=d[g];t.update(h,i,1)}function c(l,d,u,f){if(u===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)a(l[g],d[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,d,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function lx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Hn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const T=R===ha&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ii&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==xi&&!T)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:M,maxSamples:w}}function cx(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new as,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||i!==0||s;return s=f,i=u.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,h){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{const _=r?0:i,y=_*4;let x=p.clippingState||null;c.value=x,x=d(g,f,y,h);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,h,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=h+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=h;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function dx(n){let e=new WeakMap;function t(a,o){return o===jl?a.mapping=rr:o===Yl&&(a.mapping=ar),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===jl||o===Yl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new R0(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Ys=4,Cu=[.125,.215,.35,.446,.526,.582],cs=20,Tl=new lf,Pu=new et;let Al=null,Rl=0,Cl=0,Pl=!1;const os=(1+Math.sqrt(5))/2,Bs=1/os,Lu=[new P(-os,Bs,0),new P(os,Bs,0),new P(-Bs,0,os),new P(Bs,0,os),new P(0,os,-Bs),new P(0,os,Bs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ux=new P;class Iu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=ux}=r;Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:ha,format:Hn,colorSpace:or,depthBuffer:!1},s=Du(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(r)),this._blurMaterial=fx(r,e,t)}return s}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,i,s,r){const c=new _n(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Pu),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new zt({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new nt(new ht,v);let p=!1;const _=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(Pu),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));const M=this._cubeSize;ja(s,x*M,y>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===rr||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;ja(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Tl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lu[(s-r-1)%Lu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new nt(this._lodPlanes[s],l),f=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*cs-1),v=r/g,m=isFinite(r)?1+Math.floor(d*v):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);const p=[];let _=0;for(let R=0;R<cs;++R){const T=R/v,b=Math.exp(-T*T/2);p.push(b),R===0?_+=b:R<m&&(_+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const x=this._sizeLods[s],M=3*x*(s>y-Ys?s-y+Ys:0),w=4*(this._cubeSize-x);ja(t,M,w,3*x,2*x),c.setRenderTarget(t),c.render(u,Tl)}}function hx(n){const e=[],t=[],i=[];let s=n;const r=n-Ys+1+Cu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Ys?c=Cu[a-n+Ys-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,u=1+l,f=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*h),y=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let w=0;w<h;w++){const R=w%3*2/3-1,T=w>2?0:-1,b=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];_.set(b,v*g*w),y.set(f,m*g*w);const S=[w,w,w,w,w,w];x.set(S,p*g*w)}const M=new en;M.setAttribute("position",new Gn(_,v)),M.setAttribute("uv",new Gn(y,m)),M.setAttribute("faceIndex",new Gn(x,p)),e.push(M),s>Ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Du(n,e,t){const i=new vs(n,e,t);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ja(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fx(n,e,t){const i=new Float32Array(cs),s=new P(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Nu(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Uu(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function fd(){return`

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
	`}function px(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===jl||c===Yl,d=c===rr||c===ar;if(l||d){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Iu(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const h=o.image;return l&&h&&h.height>0||d&&h&&s(h)?(t===null&&(t=new Iu(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function mx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gx(n,e,t,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const h=r.get(f);h&&(e.remove(h),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const h in f)e.update(f[h],n.ARRAY_BUFFER)}function l(u){const f=[],h=u.index,g=u.attributes.position;let v=0;if(h!==null){const _=h.array;v=h.version;for(let y=0,x=_.length;y<x;y+=3){const M=_[y+0],w=_[y+1],R=_[y+2];f.push(M,w,w,R,R,M)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const M=y+0,w=y+1,R=y+2;f.push(M,w,w,R,R,M)}}else return;const m=new(Bh(f)?$h:Gh)(f,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function d(u){const f=r.get(u);if(f){const h=u.index;h!==null&&f.version<h.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function vx(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,f*a,g),t.update(h,i,g))}function d(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function u(f,h,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*v[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function _x(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function xx(n,e,t){const i=new WeakMap,s=new xt;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var h=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let M=o.attributes.position.count*x,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const R=new Float32Array(M*w*4*u),T=new Hh(R,M,w,u);T.type=xi,T.needsUpdate=!0;const b=x*4;for(let A=0;A<u;A++){const D=p[A],U=_[A],F=y[A],z=M*w*4*A;for(let O=0;O<D.count;O++){const X=O*b;g===!0&&(s.fromBufferAttribute(D,O),R[z+X+0]=s.x,R[z+X+1]=s.y,R[z+X+2]=s.z,R[z+X+3]=0),v===!0&&(s.fromBufferAttribute(U,O),R[z+X+4]=s.x,R[z+X+5]=s.y,R[z+X+6]=s.z,R[z+X+7]=0),m===!0&&(s.fromBufferAttribute(F,O),R[z+X+8]=s.x,R[z+X+9]=s.y,R[z+X+10]=s.z,R[z+X+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new be(M,w)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function yx(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const uf=new dn,Fu=new Yh(1,1),hf=new Hh,ff=new u0,pf=new qh,zu=[],Ou=[],ku=new Float32Array(16),Bu=new Float32Array(9),Hu=new Float32Array(4);function vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Oo(n,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Ex(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;Hu.set(i),n.uniformMatrix2fv(this.addr,!1,Hu),jt(t,i)}}function Tx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;Bu.set(i),n.uniformMatrix3fv(this.addr,!1,Bu),jt(t,i)}}function Ax(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;ku.set(i),n.uniformMatrix4fv(this.addr,!1,ku),jt(t,i)}}function Rx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Ix(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Fx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fu.compareFunction=kh,r=Fu):r=uf,t.setTexture2D(e||r,s)}function zx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ff,s)}function Ox(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pf,s)}function kx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hf,s)}function Bx(n){switch(n){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Ex;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Ix;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return kx}}function Hx(n,e){n.uniform1fv(this.addr,e)}function Vx(n,e){const t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gx(n,e){const t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function $x(n,e){const t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function Wx(n,e){const t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xx(n,e){const t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qx(n,e){const t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jx(n,e){n.uniform1iv(this.addr,e)}function Yx(n,e){n.uniform2iv(this.addr,e)}function Zx(n,e){n.uniform3iv(this.addr,e)}function Kx(n,e){n.uniform4iv(this.addr,e)}function Jx(n,e){n.uniform1uiv(this.addr,e)}function Qx(n,e){n.uniform2uiv(this.addr,e)}function ey(n,e){n.uniform3uiv(this.addr,e)}function ty(n,e){n.uniform4uiv(this.addr,e)}function ny(n,e,t){const i=this.cache,s=e.length,r=Oo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||uf,r[a])}function iy(n,e,t){const i=this.cache,s=e.length,r=Oo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ff,r[a])}function sy(n,e,t){const i=this.cache,s=e.length,r=Oo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||pf,r[a])}function ry(n,e,t){const i=this.cache,s=e.length,r=Oo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hf,r[a])}function ay(n){switch(n){case 5126:return Hx;case 35664:return Vx;case 35665:return Gx;case 35666:return $x;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return jx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return Qx;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}class oy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bx(t.type)}}class ly{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ay(t.type)}}class cy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function Vu(n,e){n.seq.push(e),n.map[e.id]=e}function dy(n,e,t){const i=n.name,s=i.length;for(Ll.lastIndex=0;;){const r=Ll.exec(i),a=Ll.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Vu(t,l===void 0?new oy(o,n,e):new ly(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new cy(o),Vu(t,u)),t=u}}}class so{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dy(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Gu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const uy=37297;let hy=0;function fy(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const $u=new Ze;function py(n){ft._getMatrix($u,ft.workingColorSpace,n);const e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case go:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fy(n.getShaderSource(e),o)}else return r}function my(n,e){const t=py(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gy(n,e){let t;switch(e){case wm:t="Linear";break;case Em:t="Reinhard";break;case Tm:t="Cineon";break;case Am:t="ACESFilmic";break;case Cm:t="AgX";break;case Pm:t="Neutral";break;case Rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ya=new P;function vy(){ft.getLuminanceCoefficients(Ya);const n=Ya.x.toFixed(4),e=Ya.y.toFixed(4),t=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function xy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zr(n){return n!==""}function Xu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(n){return n.replace(My,Sy)}const by=new Map;function Sy(n,e){let t=Ke[e];if(t===void 0){const i=by.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rc(t)}const wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(n){return n.replace(wy,Ey)}function Ey(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ty(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Th?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ay(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case ar:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ry(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function Cy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rh:e="ENVMAP_BLENDING_MULTIPLY";break;case bm:e="ENVMAP_BLENDING_MIX";break;case Sm:e="ENVMAP_BLENDING_ADD";break}return e}function Py(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ly(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Ty(t),l=Ay(t),d=Ry(t),u=Cy(t),f=Py(t),h=_y(t),g=xy(r),v=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(m=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Bi?gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,my("linearToOutputTexel",t.outputColorSpace),vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=Rc(a),a=Xu(a,t),a=qu(a,t),o=Rc(o),o=Xu(o,t),o=qu(o,t),a=ju(a),o=ju(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+a,x=_+p+o,M=Gu(s,s.VERTEX_SHADER,y),w=Gu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,M),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(A){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(w)||"",z=D.trim(),O=U.trim(),X=F.trim();let G=!0,ie=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,w);else{const ce=Wu(s,M,"vertex"),Z=Wu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+ce+`
`+Z)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||X==="")&&(ie=!1);ie&&(A.diagnostics={runnable:G,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(M),s.deleteShader(w),T=new so(s,v),b=yy(s,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,uy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}let Iy=0;class Dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ny(e),t.set(e,i)),i}}class Ny{constructor(e){this.id=Iy++,this.code=e,this.usedTimes=0}}function Uy(n,e,t,i,s,r,a){const o=new id,c=new Dy,l=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,D,U){const F=D.fog,z=U.geometry,O=b.isMeshStandardMaterial?D.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||O),G=X&&X.mapping===Uo?X.image.height:null,ie=g[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const ce=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Z=ce!==void 0?ce.length:0;let te=0;z.morphAttributes.position!==void 0&&(te=1),z.morphAttributes.normal!==void 0&&(te=2),z.morphAttributes.color!==void 0&&(te=3);let Q,oe,B,N;if(ie){const dt=Yn[ie];Q=dt.vertexShader,oe=dt.fragmentShader}else Q=b.vertexShader,oe=b.fragmentShader,c.update(b),B=c.getVertexShaderID(b),N=c.getFragmentShaderID(b);const W=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),se=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,Se=!!b.map,Ae=!!b.matcap,I=!!X,q=!!b.aoMap,K=!!b.lightMap,re=!!b.bumpMap,ne=!!b.normalMap,ve=!!b.displacementMap,de=!!b.emissiveMap,_e=!!b.metalnessMap,He=!!b.roughnessMap,ze=b.anisotropy>0,L=b.clearcoat>0,E=b.dispersion>0,$=b.iridescence>0,J=b.sheen>0,ue=b.transmission>0,ee=ze&&!!b.anisotropyMap,De=L&&!!b.clearcoatMap,xe=L&&!!b.clearcoatNormalMap,Re=L&&!!b.clearcoatRoughnessMap,Ce=$&&!!b.iridescenceMap,he=$&&!!b.iridescenceThicknessMap,Ee=J&&!!b.sheenColorMap,Ve=J&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,ye=!!b.specularColorMap,$e=!!b.specularIntensityMap,k=ue&&!!b.transmissionMap,pe=ue&&!!b.thicknessMap,Me=!!b.gradientMap,Pe=!!b.alphaMap,fe=b.alphaTest>0,ae=!!b.alphaHash,Ie=!!b.extensions;let je=Bi;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(je=n.toneMapping);const ct={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Q,fragmentShader:oe,defines:b.defines,customVertexShaderID:B,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:se,instancingColor:se&&U.instanceColor!==null,instancingMorph:se&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:or,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:Ae,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:G,aoMap:q,lightMap:K,bumpMap:re,normalMap:ne,displacementMap:f&&ve,emissiveMap:de,normalMapObjectSpace:ne&&b.normalMapType===Nm,normalMapTangentSpace:ne&&b.normalMapType===Oh,metalnessMap:_e,roughnessMap:He,anisotropy:ze,anisotropyMap:ee,clearcoat:L,clearcoatMap:De,clearcoatNormalMap:xe,clearcoatRoughnessMap:Re,dispersion:E,iridescence:$,iridescenceMap:Ce,iridescenceThicknessMap:he,sheen:J,sheenColorMap:Ee,sheenRoughnessMap:Ve,specularMap:Ue,specularColorMap:ye,specularIntensityMap:$e,transmission:ue,transmissionMap:k,thicknessMap:pe,gradientMap:Me,opaque:b.transparent===!1&&b.blending===Qs&&b.alphaToCoverage===!1,alphaMap:Pe,alphaTest:fe,alphaHash:ae,combine:b.combine,mapUv:Se&&v(b.map.channel),aoMapUv:q&&v(b.aoMap.channel),lightMapUv:K&&v(b.lightMap.channel),bumpMapUv:re&&v(b.bumpMap.channel),normalMapUv:ne&&v(b.normalMap.channel),displacementMapUv:ve&&v(b.displacementMap.channel),emissiveMapUv:de&&v(b.emissiveMap.channel),metalnessMapUv:_e&&v(b.metalnessMap.channel),roughnessMapUv:He&&v(b.roughnessMap.channel),anisotropyMapUv:ee&&v(b.anisotropyMap.channel),clearcoatMapUv:De&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(b.sheenRoughnessMap.channel),specularMapUv:Ue&&v(b.specularMap.channel),specularColorMapUv:ye&&v(b.specularColorMap.channel),specularIntensityMapUv:$e&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:pe&&v(b.thicknessMap.channel),alphaMapUv:Pe&&v(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ne||ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Se||Pe),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&ft.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&ft.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kn,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=g[b.type];let A;if(S){const D=Yn[S];A=w0.clone(D.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let D=0,U=d.length;D<U;D++){const F=d[D];if(F.cacheKey===S){A=F,++A.usedTimes;break}}return A===void 0&&(A=new Ly(n,S,b,r),d.push(A)),A}function w(b){if(--b.usedTimes===0){const S=d.indexOf(b);d[S]=d[d.length-1],d.pop(),b.destroy()}}function R(b){c.remove(b)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:w,releaseShaderCache:R,programs:d,dispose:T}}function Fy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ku(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,h,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:h,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,h,g,v,m){const p=a(u,f,h,g,v,m);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(u,f,h,g,v,m){const p=a(u,f,h,g,v,m);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||zy),i.length>1&&i.sort(f||Zu),s.length>1&&s.sort(f||Zu)}function d(){for(let u=e,f=n.length;u<f;u++){const h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function Oy(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ku,n.set(i,[a])):s>=r.length?(a=new Ku,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ky(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new et};break;case"SpotLight":t={position:new P,direction:new P,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function By(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Hy=0;function Vy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gy(n){const e=new ky,t=By(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const s=new P,r=new yt,a=new yt;function o(l){let d=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,M=0,w=0,R=0;l.sort(Vy);for(let b=0,S=l.length;b<S;b++){const A=l[b],D=A.color,U=A.intensity,F=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=D.r*U,u+=D.g*U,f+=D.b*U;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],U);R++}else if(A.isDirectionalLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const X=A.shadow,G=t.get(A);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.directionalShadow[h]=G,i.directionalShadowMap[h]=z,i.directionalShadowMatrix[h]=A.shadow.matrix,_++}i.directional[h]=O,h++}else if(A.isSpotLight){const O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(D).multiplyScalar(U),O.distance=F,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[v]=O;const X=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,X.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[v]=X.matrix,A.castShadow){const G=t.get(A);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=z,x++}v++}else if(A.isRectAreaLight){const O=e.get(A);O.color.copy(D).multiplyScalar(U),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=O,m++}else if(A.isPointLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const X=A.shadow,G=t.get(A);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=O,g++}else if(A.isHemisphereLight){const O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(U),O.groundColor.copy(A.groundColor).multiplyScalar(U),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const T=i.hash;(T.directionalLength!==h||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==M||T.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,T.directionalLength=h,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=M,T.numLightProbes=R,i.version=Hy++)}function c(l,d){let u=0,f=0,h=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const y=l[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Ju(n){const e=new Gy(n),t=[],i=[];function s(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function $y(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ju(n),e.set(s,[o])):r>=a.length?(o=new Ju(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`;function qy(n,e,t){let i=new sd;const s=new be,r=new be,a=new xt,o=new pg({depthPacking:Dm}),c=new mg,l={},d=t.maxTextureSize,u={[$i]:cn,[cn]:$i,[kn]:kn},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new nt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let p=this.type;this.render=function(w,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ki),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=p!==gi&&this.type===gi,F=p===gi&&this.type!==gi;for(let z=0,O=w.length;z<O;z++){const X=w[z],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ie=G.getFrameExtents();if(s.multiply(ie),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y)),G.map===null||U===!0||F===!0){const Z=this.type!==gi?{minFilter:Vn,magFilter:Vn}:{};G.map!==null&&G.map.dispose(),G.map=new vs(s.x,s.y,Z),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const ce=G.getViewportCount();for(let Z=0;Z<ce;Z++){const te=G.getViewport(Z);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),D.viewport(a),G.updateMatrices(X,Z),i=G.getFrustum(),x(R,T,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===gi&&_(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,A)};function _(w,R){const T=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vs(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,T,f,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,T,h,v,null)}function y(w,R,T,b){let S=null;const A=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=T.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=S.uuid,U=R.uuid;let F=l[D];F===void 0&&(F={},l[D]=F);let z=F[U];z===void 0&&(z=S.clone(),F[U]=z,R.addEventListener("dispose",M)),S=z}if(S.visible=R.visible,S.wireframe=R.wireframe,b===gi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=T}return S}function x(w,R,T,b,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===gi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const U=e.update(w),F=w.material;if(Array.isArray(F)){const z=U.groups;for(let O=0,X=z.length;O<X;O++){const G=z[O],ie=F[G.materialIndex];if(ie&&ie.visible){const ce=y(w,ie,b,S);w.onBeforeShadow(n,w,R,T,U,ce,G),n.renderBufferDirect(T,null,U,ce,w,G),w.onAfterShadow(n,w,R,T,U,ce,G)}}}else if(F.visible){const z=y(w,F,b,S);w.onBeforeShadow(n,w,R,T,U,z,null),n.renderBufferDirect(T,null,U,z,w,null),w.onAfterShadow(n,w,R,T,U,z,null)}}const D=w.children;for(let U=0,F=D.length;U<F;U++)x(D[U],R,T,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(const T in l){const b=l[T],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const jy={[Hl]:Vl,[Gl]:Xl,[$l]:ql,[sr]:Wl,[Vl]:Hl,[Xl]:Gl,[ql]:$l,[Wl]:sr};function Yy(n,e){function t(){let k=!1;const pe=new xt;let Me=null;const Pe=new xt(0,0,0,0);return{setMask:function(fe){Me!==fe&&!k&&(n.colorMask(fe,fe,fe,fe),Me=fe)},setLocked:function(fe){k=fe},setClear:function(fe,ae,Ie,je,ct){ct===!0&&(fe*=je,ae*=je,Ie*=je),pe.set(fe,ae,Ie,je),Pe.equals(pe)===!1&&(n.clearColor(fe,ae,Ie,je),Pe.copy(pe))},reset:function(){k=!1,Me=null,Pe.set(-1,0,0,0)}}}function i(){let k=!1,pe=!1,Me=null,Pe=null,fe=null;return{setReversed:function(ae){if(pe!==ae){const Ie=e.get("EXT_clip_control");ae?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),pe=ae;const je=fe;fe=null,this.setClear(je)}},getReversed:function(){return pe},setTest:function(ae){ae?W(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(ae){Me!==ae&&!k&&(n.depthMask(ae),Me=ae)},setFunc:function(ae){if(pe&&(ae=jy[ae]),Pe!==ae){switch(ae){case Hl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=ae}},setLocked:function(ae){k=ae},setClear:function(ae){fe!==ae&&(pe&&(ae=1-ae),n.clearDepth(ae),fe=ae)},reset:function(){k=!1,Me=null,Pe=null,fe=null,pe=!1}}}function s(){let k=!1,pe=null,Me=null,Pe=null,fe=null,ae=null,Ie=null,je=null,ct=null;return{setTest:function(dt){k||(dt?W(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(dt){pe!==dt&&!k&&(n.stencilMask(dt),pe=dt)},setFunc:function(dt,Dn,Mn){(Me!==dt||Pe!==Dn||fe!==Mn)&&(n.stencilFunc(dt,Dn,Mn),Me=dt,Pe=Dn,fe=Mn)},setOp:function(dt,Dn,Mn){(ae!==dt||Ie!==Dn||je!==Mn)&&(n.stencilOp(dt,Dn,Mn),ae=dt,Ie=Dn,je=Mn)},setLocked:function(dt){k=dt},setClear:function(dt){ct!==dt&&(n.clearStencil(dt),ct=dt)},reset:function(){k=!1,pe=null,Me=null,Pe=null,fe=null,ae=null,Ie=null,je=null,ct=null}}}const r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let d={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,M=null,w=null,R=new et(0,0,0),T=0,b=!1,S=null,A=null,D=null,U=null,F=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=X>=2);let ie=null,ce={};const Z=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),Q=new xt().fromArray(Z),oe=new xt().fromArray(te);function B(k,pe,Me,Pe){const fe=new Uint8Array(4),ae=n.createTexture();n.bindTexture(k,ae),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Me;Ie++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(pe+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ae}const N={};N[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(n.DEPTH_TEST),a.setFunc(sr),re(!1),ne(Gd),W(n.CULL_FACE),q(ki);function W(k){d[k]!==!0&&(n.enable(k),d[k]=!0)}function le(k){d[k]!==!1&&(n.disable(k),d[k]=!1)}function se(k,pe){return u[k]!==pe?(n.bindFramebuffer(k,pe),u[k]=pe,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ge(k,pe){let Me=h,Pe=!1;if(k){Me=f.get(pe),Me===void 0&&(Me=[],f.set(pe,Me));const fe=k.textures;if(Me.length!==fe.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ie=fe.length;ae<Ie;ae++)Me[ae]=n.COLOR_ATTACHMENT0+ae;Me.length=fe.length,Pe=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(Me)}function Se(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const Ae={[ls]:n.FUNC_ADD,[rm]:n.FUNC_SUBTRACT,[am]:n.FUNC_REVERSE_SUBTRACT};Ae[om]=n.MIN,Ae[lm]=n.MAX;const I={[cm]:n.ZERO,[dm]:n.ONE,[um]:n.SRC_COLOR,[kl]:n.SRC_ALPHA,[vm]:n.SRC_ALPHA_SATURATE,[mm]:n.DST_COLOR,[fm]:n.DST_ALPHA,[hm]:n.ONE_MINUS_SRC_COLOR,[Bl]:n.ONE_MINUS_SRC_ALPHA,[gm]:n.ONE_MINUS_DST_COLOR,[pm]:n.ONE_MINUS_DST_ALPHA,[_m]:n.CONSTANT_COLOR,[xm]:n.ONE_MINUS_CONSTANT_COLOR,[ym]:n.CONSTANT_ALPHA,[Mm]:n.ONE_MINUS_CONSTANT_ALPHA};function q(k,pe,Me,Pe,fe,ae,Ie,je,ct,dt){if(k===ki){v===!0&&(le(n.BLEND),v=!1);return}if(v===!1&&(W(n.BLEND),v=!0),k!==sm){if(k!==m||dt!==b){if((p!==ls||x!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,x=ls),dt)switch(k){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $d:n.blendFunc(n.ONE,n.ONE);break;case Wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $d:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,M=null,w=null,R.set(0,0,0),T=0,m=k,b=dt}return}fe=fe||pe,ae=ae||Me,Ie=Ie||Pe,(pe!==p||fe!==x)&&(n.blendEquationSeparate(Ae[pe],Ae[fe]),p=pe,x=fe),(Me!==_||Pe!==y||ae!==M||Ie!==w)&&(n.blendFuncSeparate(I[Me],I[Pe],I[ae],I[Ie]),_=Me,y=Pe,M=ae,w=Ie),(je.equals(R)===!1||ct!==T)&&(n.blendColor(je.r,je.g,je.b,ct),R.copy(je),T=ct),m=k,b=!1}function K(k,pe){k.side===kn?le(n.CULL_FACE):W(n.CULL_FACE);let Me=k.side===cn;pe&&(Me=!Me),re(Me),k.blending===Qs&&k.transparent===!1?q(ki):q(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Pe=k.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function ne(k){k!==nm?(W(n.CULL_FACE),k!==A&&(k===Gd?n.cullFace(n.BACK):k===im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),A=k}function ve(k){k!==D&&(O&&n.lineWidth(k),D=k)}function de(k,pe,Me){k?(W(n.POLYGON_OFFSET_FILL),(U!==pe||F!==Me)&&(n.polygonOffset(pe,Me),U=pe,F=Me)):le(n.POLYGON_OFFSET_FILL)}function _e(k){k?W(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function He(k){k===void 0&&(k=n.TEXTURE0+z-1),ie!==k&&(n.activeTexture(k),ie=k)}function ze(k,pe,Me){Me===void 0&&(ie===null?Me=n.TEXTURE0+z-1:Me=ie);let Pe=ce[Me];Pe===void 0&&(Pe={type:void 0,texture:void 0},ce[Me]=Pe),(Pe.type!==k||Pe.texture!==pe)&&(ie!==Me&&(n.activeTexture(Me),ie=Me),n.bindTexture(k,pe||N[k]),Pe.type=k,Pe.texture=pe)}function L(){const k=ce[ie];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(k){Q.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function Ve(k){oe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),oe.copy(k))}function Ue(k,pe){let Me=l.get(pe);Me===void 0&&(Me=new WeakMap,l.set(pe,Me));let Pe=Me.get(k);Pe===void 0&&(Pe=n.getUniformBlockIndex(pe,k.name),Me.set(k,Pe))}function ye(k,pe){const Pe=l.get(pe).get(k);c.get(pe)!==Pe&&(n.uniformBlockBinding(pe,Pe,k.__bindingPointIndex),c.set(pe,Pe))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ie=null,ce={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,M=null,w=null,R=new et(0,0,0),T=0,b=!1,S=null,A=null,D=null,U=null,F=null,Q.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:le,bindFramebuffer:se,drawBuffers:ge,useProgram:Se,setBlending:q,setMaterial:K,setFlipSided:re,setCullFace:ne,setLineWidth:ve,setPolygonOffset:de,setScissorTest:_e,activeTexture:He,bindTexture:ze,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Ce,texImage3D:he,updateUBOMapping:Ue,uniformBlockBinding:ye,texStorage2D:xe,texStorage3D:Re,texSubImage2D:J,texSubImage3D:ue,compressedTexSubImage2D:ee,compressedTexSubImage3D:De,scissor:Ee,viewport:Ve,reset:$e}}function Zy(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,d=new WeakMap;let u;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return h?new OffscreenCanvas(L,E):_o("canvas")}function v(L,E,$){let J=1;const ue=ze(L);if((ue.width>$||ue.height>$)&&(J=$/Math.max(ue.width,ue.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ee=Math.floor(J*ue.width),De=Math.floor(J*ue.height);u===void 0&&(u=g(ee,De));const xe=E?g(ee,De):u;return xe.width=ee,xe.height=De,xe.getContext("2d").drawImage(L,0,0,ee,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ee+"x"+De+")."),xe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,E,$,J,ue=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=E;if(E===n.RED&&($===n.FLOAT&&(ee=n.R32F),$===n.HALF_FLOAT&&(ee=n.R16F),$===n.UNSIGNED_BYTE&&(ee=n.R8)),E===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.R8UI),$===n.UNSIGNED_SHORT&&(ee=n.R16UI),$===n.UNSIGNED_INT&&(ee=n.R32UI),$===n.BYTE&&(ee=n.R8I),$===n.SHORT&&(ee=n.R16I),$===n.INT&&(ee=n.R32I)),E===n.RG&&($===n.FLOAT&&(ee=n.RG32F),$===n.HALF_FLOAT&&(ee=n.RG16F),$===n.UNSIGNED_BYTE&&(ee=n.RG8)),E===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RG8UI),$===n.UNSIGNED_SHORT&&(ee=n.RG16UI),$===n.UNSIGNED_INT&&(ee=n.RG32UI),$===n.BYTE&&(ee=n.RG8I),$===n.SHORT&&(ee=n.RG16I),$===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),$===n.UNSIGNED_INT&&(ee=n.RGB32UI),$===n.BYTE&&(ee=n.RGB8I),$===n.SHORT&&(ee=n.RGB16I),$===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),$===n.UNSIGNED_INT&&(ee=n.RGBA32UI),$===n.BYTE&&(ee=n.RGBA8I),$===n.SHORT&&(ee=n.RGBA16I),$===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),E===n.RGBA){const De=ue?go:ft.getTransfer(J);$===n.FLOAT&&(ee=n.RGBA32F),$===n.HALF_FLOAT&&(ee=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ee=De===_t?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(L,E){let $;return L?E===null||E===gs||E===Jr?$=n.DEPTH24_STENCIL8:E===xi?$=n.DEPTH32F_STENCIL8:E===Kr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===gs||E===Jr?$=n.DEPTH_COMPONENT24:E===xi?$=n.DEPTH_COMPONENT32F:E===Kr&&($=n.DEPTH_COMPONENT16),$}function M(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==Kn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function w(L){const E=L.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&d.delete(E)}function R(L){const E=L.target;E.removeEventListener("dispose",R),S(E)}function T(L){const E=i.get(L);if(E.__webglInit===void 0)return;const $=L.source,J=f.get($);if(J){const ue=J[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(L),Object.keys(J).length===0&&f.delete($)}i.remove(L)}function b(L){const E=i.get(L);n.deleteTexture(E.__webglTexture);const $=L.source,J=f.get($);delete J[E.__cacheKey],a.memory.textures--}function S(L){const E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let ue=0;ue<E.__webglFramebuffer[J].length;ue++)n.deleteFramebuffer(E.__webglFramebuffer[J][ue]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=L.textures;for(let J=0,ue=$.length;J<ue;J++){const ee=i.get($[J]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove($[J])}i.remove(L)}let A=0;function D(){A=0}function U(){const L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function F(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function z(L,E){const $=i.get(L);if(L.isVideoTexture&&_e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N($,L,E);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+E)}function O(L,E){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){N($,L,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+E)}function X(L,E){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){N($,L,E);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+E)}function G(L,E){const $=i.get(L);if(L.version>0&&$.__version!==L.version){W($,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+E)}const ie={[Zl]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},ce={[Vn]:n.NEAREST,[Lm]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[Zo]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},Z={[Um]:n.NEVER,[Hm]:n.ALWAYS,[Fm]:n.LESS,[kh]:n.LEQUAL,[zm]:n.EQUAL,[Bm]:n.GEQUAL,[Om]:n.GREATER,[km]:n.NOTEQUAL};function te(L,E){if(E.type===xi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Kn||E.magFilter===Zo||E.magFilter===wa||E.magFilter===hs||E.minFilter===Kn||E.minFilter===Zo||E.minFilter===wa||E.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ie[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ie[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ie[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ce[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Z[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Vn||E.minFilter!==wa&&E.minFilter!==hs||E.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Q(L,E){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",w));const J=E.source;let ue=f.get(J);ue===void 0&&(ue={},f.set(J,ue));const ee=F(E);if(ee!==L.__cacheKey){ue[ee]===void 0&&(ue[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ue[ee].usedTimes++;const De=ue[L.__cacheKey];De!==void 0&&(ue[L.__cacheKey].usedTimes--,De.usedTimes===0&&b(E)),L.__cacheKey=ee,L.__webglTexture=ue[ee].texture}return $}function oe(L,E,$){return Math.floor(Math.floor(L/$)/E)}function B(L,E,$,J){const ee=L.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,$,J,E.data);else{ee.sort((he,Ee)=>he.start-Ee.start);let De=0;for(let he=1;he<ee.length;he++){const Ee=ee[De],Ve=ee[he],Ue=Ee.start+Ee.count,ye=oe(Ve.start,E.width,4),$e=oe(Ee.start,E.width,4);Ve.start<=Ue+1&&ye===$e&&oe(Ve.start+Ve.count-1,E.width,4)===ye?Ee.count=Math.max(Ee.count,Ve.start+Ve.count-Ee.start):(++De,ee[De]=Ve)}ee.length=De+1;const xe=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let he=0,Ee=ee.length;he<Ee;he++){const Ve=ee[he],Ue=Math.floor(Ve.start/4),ye=Math.ceil(Ve.count/4),$e=Ue%E.width,k=Math.floor(Ue/E.width),pe=ye,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,$e,k,pe,Me,$,J,E.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function N(L,E,$){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);const ue=Q(L,E),ee=E.source;t.bindTexture(J,L.__webglTexture,n.TEXTURE0+$);const De=i.get(ee);if(ee.version!==De.__version||ue===!0){t.activeTexture(n.TEXTURE0+$);const xe=ft.getPrimaries(ft.workingColorSpace),Re=E.colorSpace===Fi?null:ft.getPrimaries(E.colorSpace),Ce=E.colorSpace===Fi||xe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let he=v(E.image,!1,s.maxTextureSize);he=He(E,he);const Ee=r.convert(E.format,E.colorSpace),Ve=r.convert(E.type);let Ue=y(E.internalFormat,Ee,Ve,E.colorSpace,E.isVideoTexture);te(J,E);let ye;const $e=E.mipmaps,k=E.isVideoTexture!==!0,pe=De.__version===void 0||ue===!0,Me=ee.dataReady,Pe=M(E,he);if(E.isDepthTexture)Ue=x(E.format===ea,E.type),pe&&(k?t.texStorage2D(n.TEXTURE_2D,1,Ue,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ue,he.width,he.height,0,Ee,Ve,null));else if(E.isDataTexture)if($e.length>0){k&&pe&&t.texStorage2D(n.TEXTURE_2D,Pe,Ue,$e[0].width,$e[0].height);for(let fe=0,ae=$e.length;fe<ae;fe++)ye=$e[fe],k?Me&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,ye.width,ye.height,0,Ee,Ve,ye.data);E.generateMipmaps=!1}else k?(pe&&t.texStorage2D(n.TEXTURE_2D,Pe,Ue,he.width,he.height),Me&&B(E,he,Ee,Ve)):t.texImage2D(n.TEXTURE_2D,0,Ue,he.width,he.height,0,Ee,Ve,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Ue,$e[0].width,$e[0].height,he.depth);for(let fe=0,ae=$e.length;fe<ae;fe++)if(ye=$e[fe],E.format!==Hn)if(Ee!==null)if(k){if(Me)if(E.layerUpdates.size>0){const Ie=Ru(ye.width,ye.height,E.format,E.type);for(const je of E.layerUpdates){const ct=ye.data.subarray(je*Ie/ye.data.BYTES_PER_ELEMENT,(je+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,je,ye.width,ye.height,1,Ee,ct)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ye.width,ye.height,he.depth,Ee,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,ye.width,ye.height,he.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ye.width,ye.height,he.depth,Ee,Ve,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,ye.width,ye.height,he.depth,0,Ee,Ve,ye.data)}else{k&&pe&&t.texStorage2D(n.TEXTURE_2D,Pe,Ue,$e[0].width,$e[0].height);for(let fe=0,ae=$e.length;fe<ae;fe++)ye=$e[fe],E.format!==Hn?Ee!==null?k?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,ye.width,ye.height,Ee,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ue,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Me&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ye.width,ye.height,Ee,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,ye.width,ye.height,0,Ee,Ve,ye.data)}else if(E.isDataArrayTexture)if(k){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Ue,he.width,he.height,he.depth),Me)if(E.layerUpdates.size>0){const fe=Ru(he.width,he.height,E.format,E.type);for(const ae of E.layerUpdates){const Ie=he.data.subarray(ae*fe/he.data.BYTES_PER_ELEMENT,(ae+1)*fe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,he.width,he.height,1,Ee,Ve,Ie)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,Ve,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,he.width,he.height,he.depth,0,Ee,Ve,he.data);else if(E.isData3DTexture)k?(pe&&t.texStorage3D(n.TEXTURE_3D,Pe,Ue,he.width,he.height,he.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,Ve,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,he.width,he.height,he.depth,0,Ee,Ve,he.data);else if(E.isFramebufferTexture){if(pe)if(k)t.texStorage2D(n.TEXTURE_2D,Pe,Ue,he.width,he.height);else{let fe=he.width,ae=he.height;for(let Ie=0;Ie<Pe;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Ue,fe,ae,0,Ee,Ve,null),fe>>=1,ae>>=1}}else if($e.length>0){if(k&&pe){const fe=ze($e[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Ue,fe.width,fe.height)}for(let fe=0,ae=$e.length;fe<ae;fe++)ye=$e[fe],k?Me&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ee,Ve,ye):t.texImage2D(n.TEXTURE_2D,fe,Ue,Ee,Ve,ye);E.generateMipmaps=!1}else if(k){if(pe){const fe=ze(he);t.texStorage2D(n.TEXTURE_2D,Pe,Ue,fe.width,fe.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ve,he)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Ee,Ve,he);m(E)&&p(J),De.__version=ee.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function W(L,E,$){if(E.image.length!==6)return;const J=Q(L,E),ue=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);const ee=i.get(ue);if(ue.version!==ee.__version||J===!0){t.activeTexture(n.TEXTURE0+$);const De=ft.getPrimaries(ft.workingColorSpace),xe=E.colorSpace===Fi?null:ft.getPrimaries(E.colorSpace),Re=E.colorSpace===Fi||De===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,Ee=[];for(let ae=0;ae<6;ae++)!Ce&&!he?Ee[ae]=v(E.image[ae],!0,s.maxCubemapSize):Ee[ae]=he?E.image[ae].image:E.image[ae],Ee[ae]=He(E,Ee[ae]);const Ve=Ee[0],Ue=r.convert(E.format,E.colorSpace),ye=r.convert(E.type),$e=y(E.internalFormat,Ue,ye,E.colorSpace),k=E.isVideoTexture!==!0,pe=ee.__version===void 0||J===!0,Me=ue.dataReady;let Pe=M(E,Ve);te(n.TEXTURE_CUBE_MAP,E);let fe;if(Ce){k&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,$e,Ve.width,Ve.height);for(let ae=0;ae<6;ae++){fe=Ee[ae].mipmaps;for(let Ie=0;Ie<fe.length;Ie++){const je=fe[Ie];E.format!==Hn?Ue!==null?k?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,je.width,je.height,Ue,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,$e,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,je.width,je.height,Ue,ye,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,$e,je.width,je.height,0,Ue,ye,je.data)}}}else{if(fe=E.mipmaps,k&&pe){fe.length>0&&Pe++;const ae=ze(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,$e,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(he){k?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ee[ae].width,Ee[ae].height,Ue,ye,Ee[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,Ee[ae].width,Ee[ae].height,0,Ue,ye,Ee[ae].data);for(let Ie=0;Ie<fe.length;Ie++){const ct=fe[Ie].image[ae].image;k?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,ct.width,ct.height,Ue,ye,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,$e,ct.width,ct.height,0,Ue,ye,ct.data)}}else{k?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ue,ye,Ee[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,Ue,ye,Ee[ae]);for(let Ie=0;Ie<fe.length;Ie++){const je=fe[Ie];k?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,Ue,ye,je.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,$e,Ue,ye,je.image[ae])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),ee.__version=ue.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function le(L,E,$,J,ue,ee){const De=r.convert($.format,$.colorSpace),xe=r.convert($.type),Re=y($.internalFormat,De,xe,$.colorSpace),Ce=i.get(E),he=i.get($);if(he.__renderTarget=E,!Ce.__hasExternalTextures){const Ee=Math.max(1,E.width>>ee),Ve=Math.max(1,E.height>>ee);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ee,Re,Ee,Ve,E.depth,0,De,xe,null):t.texImage2D(ue,ee,Re,Ee,Ve,0,De,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),de(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ue,he.__webglTexture,0,ve(E)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ue,he.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(L,E,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){const J=E.depthTexture,ue=J&&J.isDepthTexture?J.type:null,ee=x(E.stencilBuffer,ue),De=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=ve(E);de(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,ee,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,L)}else{const J=E.textures;for(let ue=0;ue<J.length;ue++){const ee=J[ue],De=r.convert(ee.format,ee.colorSpace),xe=r.convert(ee.type),Re=y(ee.internalFormat,De,xe,ee.colorSpace),Ce=ve(E);$&&de(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Re,E.width,E.height):de(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Re,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const ue=J.__webglTexture,ee=ve(E);if(E.depthTexture.format===Qr)de(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(E.depthTexture.format===ea)de(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Se(L){const E=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",ue)};J.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=J}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const J=L.texture.mipmaps;J&&J.length>0?ge(E.__webglFramebuffer[0],L):ge(E.__webglFramebuffer,L)}else if($){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),se(E.__webglDepthbuffer[J],L,!1);else{const ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ee)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),se(E.__webglDepthbuffer,L,!1);else{const ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(L,E,$){const J=i.get(L);E!==void 0&&le(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Se(L)}function I(L){const E=L.texture,$=i.get(L),J=i.get(E);L.addEventListener("dispose",R);const ue=L.textures,ee=L.isWebGLCubeRenderTarget===!0,De=ue.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,a.memory.textures++),ee){$.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[xe]=[];for(let Re=0;Re<E.mipmaps.length;Re++)$.__webglFramebuffer[xe][Re]=n.createFramebuffer()}else $.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)$.__webglFramebuffer[xe]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(De)for(let xe=0,Re=ue.length;xe<Re;xe++){const Ce=i.get(ue[xe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&de(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xe=0;xe<ue.length;xe++){const Re=ue[xe];$.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);const Ce=r.convert(Re.format,Re.colorSpace),he=r.convert(Re.type),Ee=y(Re.internalFormat,Ce,he,Re.colorSpace,L.isXRRenderTarget===!0),Ve=ve(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ee,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,$.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),se($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),te(n.TEXTURE_CUBE_MAP,E);for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)le($.__webglFramebuffer[xe][Re],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re);else le($.__webglFramebuffer[xe],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let xe=0,Re=ue.length;xe<Re;xe++){const Ce=ue[xe],he=i.get(Ce);let Ee=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,he.__webglTexture),te(Ee,Ce),le($.__webglFramebuffer,L,Ce,n.COLOR_ATTACHMENT0+xe,Ee,0),m(Ce)&&p(Ee)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,J.__webglTexture),te(xe,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)le($.__webglFramebuffer[Re],L,E,n.COLOR_ATTACHMENT0,xe,Re);else le($.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,xe,0);m(E)&&p(xe),t.unbindTexture()}L.depthBuffer&&Se(L)}function q(L){const E=L.textures;for(let $=0,J=E.length;$<J;$++){const ue=E[$];if(m(ue)){const ee=_(L),De=i.get(ue).__webglTexture;t.bindTexture(ee,De),p(ee),t.unbindTexture()}}}const K=[],re=[];function ne(L){if(L.samples>0){if(de(L)===!1){const E=L.textures,$=L.width,J=L.height;let ue=n.COLOR_BUFFER_BIT;const ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(L),xe=E.length>1;if(xe)for(let Ce=0;Ce<E.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Re=L.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const he=i.get(E[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,$,J,0,0,$,J,ue,n.NEAREST),c===!0&&(K.length=0,re.length=0,K.push(n.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(ee),re.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Ce=0;Ce<E.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const he=i.get(E[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ve(L){return Math.min(s.maxSamples,L.samples)}function de(L){const E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function _e(L){const E=a.render.frame;d.get(L)!==E&&(d.set(L,E),L.update())}function He(L,E){const $=L.colorSpace,J=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==or&&$!==Fi&&(ft.getTransfer($)===_t?(J!==Hn||ue!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=Ae,this.setupRenderTarget=I,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=le,this.useMultisampledRTT=de}function Ky(n,e){function t(i,s=Fi){let r;const a=ft.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.BYTE;if(i===Lh)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===ha)return n.HALF_FLOAT;if(i===Dh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===Hn)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===ea)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===Fh)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===Qa||i===eo||i===to||i===no)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===dc||i===uc||i===hc||i===fc||i===pc||i===mc||i===gc||i===vc||i===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===io||i===xc||i===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===io)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zh||i===Mc||i===bc||i===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class mf extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`;class e1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wi({vertexShader:Jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new ms(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t1 extends mr{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,h=null,g=null;const v=new e1,m={},p=t.getContextAttributes();let _=null,y=null;const x=[],M=[],w=new be;let R=null;const T=new _n;T.viewport=new xt;const b=new _n;b.viewport=new xt;const S=[T,b],A=new _g;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let N=x[B];return N===void 0&&(N=new vl,x[B]=N),N.getTargetRaySpace()},this.getControllerGrip=function(B){let N=x[B];return N===void 0&&(N=new vl,x[B]=N),N.getGripSpace()},this.getHand=function(B){let N=x[B];return N===void 0&&(N=new vl,x[B]=N),N.getHandSpace()};function F(B){const N=M.indexOf(B.inputSource);if(N===-1)return;const W=x[N];W!==void 0&&(W.update(B.inputSource,B.frame,l||a),W.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let B=0;B<x.length;B++){const N=M[B];N!==null&&(M[B]=null,x[B].disconnect(N))}D=null,U=null,v.reset();for(const B in m)delete m[B];e.setRenderTarget(_),h=null,f=null,u=null,s=null,y=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,le=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=p.stencil?ea:Qr,le=p.stencil?Jr:gs);const ge={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=u.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new vs(f.textureWidth,f.textureHeight,{format:Hn,type:ii,depthTexture:new Yh(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const W={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new vs(h.framebufferWidth,h.framebufferHeight,{format:Hn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(B){for(let N=0;N<B.removed.length;N++){const W=B.removed[N],le=M.indexOf(W);le>=0&&(M[le]=null,x[le].disconnect(W))}for(let N=0;N<B.added.length;N++){const W=B.added[N];let le=M.indexOf(W);if(le===-1){for(let ge=0;ge<x.length;ge++)if(ge>=M.length){M.push(W),le=ge;break}else if(M[ge]===null){M[ge]=W,le=ge;break}if(le===-1)break}const se=x[le];se&&se.connect(W)}}const X=new P,G=new P;function ie(B,N,W){X.setFromMatrixPosition(N.matrixWorld),G.setFromMatrixPosition(W.matrixWorld);const le=X.distanceTo(G),se=N.projectionMatrix.elements,ge=W.projectionMatrix.elements,Se=se[14]/(se[10]-1),Ae=se[14]/(se[10]+1),I=(se[9]+1)/se[5],q=(se[9]-1)/se[5],K=(se[8]-1)/se[0],re=(ge[8]+1)/ge[0],ne=Se*K,ve=Se*re,de=le/(-K+re),_e=de*-K;if(N.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(_e),B.translateZ(de),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),se[10]===-1)B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const He=Se+de,ze=Ae+de,L=ne-_e,E=ve+(le-_e),$=I*Ae/ze*He,J=q*Ae/ze*He;B.projectionMatrix.makePerspective(L,E,$,J,He,ze),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ce(B,N){N===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(N.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let N=B.near,W=B.far;v.texture!==null&&(v.depthNear>0&&(N=v.depthNear),v.depthFar>0&&(W=v.depthFar)),A.near=b.near=T.near=N,A.far=b.far=T.far=W,(D!==A.near||U!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,U=A.far),A.layers.mask=B.layers.mask|6,T.layers.mask=A.layers.mask&3,b.layers.mask=A.layers.mask&5;const le=B.parent,se=A.cameras;ce(A,le);for(let ge=0;ge<se.length;ge++)ce(se[ge],le);se.length===2?ie(A,T,b):A.projectionMatrix.copy(T.projectionMatrix),Z(B,A,le)};function Z(B,N,W){W===null?B.matrix.copy(N.matrixWorld):(B.matrix.copy(W.matrixWorld),B.matrix.invert(),B.matrix.multiply(N.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ta*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(A)},this.getCameraTexture=function(B){return m[B]};let te=null;function Q(B,N){if(d=N.getViewerPose(l||a),g=N,d!==null){const W=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let le=!1;W.length!==A.cameras.length&&(A.cameras.length=0,le=!0);for(let Ae=0;Ae<W.length;Ae++){const I=W[Ae];let q=null;if(h!==null)q=h.getViewport(I);else{const re=u.getViewSubImage(f,I);q=re.viewport,Ae===0&&(e.setRenderTargetTextures(y,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(y))}let K=S[Ae];K===void 0&&(K=new _n,K.layers.enable(Ae),K.viewport=new xt,S[Ae]=K),K.matrix.fromArray(I.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(I.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(q.x,q.y,q.width,q.height),Ae===0&&(A.matrix.copy(K.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),le===!0&&A.cameras.push(K)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Ae=u.getDepthInformation(W[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(Ae,s.renderState)}if(se&&se.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Ae=0;Ae<W.length;Ae++){const I=W[Ae].camera;if(I){let q=m[I];q||(q=new mf,m[I]=q);const K=u.getCameraImage(I);q.sourceTexture=K}}}for(let W=0;W<x.length;W++){const le=M[W],se=x[W];le!==null&&se!==void 0&&se.update(le,N,l||a)}te&&te(B,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),g=null}const oe=new df;oe.setAnimationLoop(Q),this.setAnimationLoop=function(B){te=B},this.dispose=function(){}}}const is=new At,n1=new yt;function i1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Wh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,is.copy(x),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(is)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s1(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=d(_),s[_.id]=x,_.addEventListener("dispose",m));const M=y.program;i.updateUBOMapping(_,M);const w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function d(_){const y=u();_.__bindingPointIndex=y;const x=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,R=x.length;w<R;w++){const T=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,S=T.length;b<S;b++){const A=T[b];if(h(A,w,b,M)===!0){const D=A.__offset,U=Array.isArray(A.value)?A.value:[A.value];let F=0;for(let z=0;z<U.length;z++){const O=U[z],X=v(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,D+F,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,x,M){const w=_.value,R=y+"_"+x;if(M[R]===void 0)return typeof w=="number"||typeof w=="boolean"?M[R]=w:M[R]=w.clone(),!0;{const T=M[R];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return M[R]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(_){const y=_.uniforms;let x=0;const M=16;for(let R=0,T=y.length;R<T;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,A=b.length;S<A;S++){const D=b[S],U=Array.isArray(D.value)?D.value:[D.value];for(let F=0,z=U.length;F<z;F++){const O=U[F],X=v(O),G=x%M,ie=G%X.boundary,ce=G+ie;x+=ie,ce!==0&&M-ce<X.storage&&(x+=M-ce),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=X.storage}}}const w=x%M;return w>0&&(x+=M-w),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class r1{constructor(e={}){const{canvas:t=s0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let M=!1;this._outputColorSpace=vn;let w=0,R=0,T=null,b=-1,S=null;const A=new xt,D=new xt;let U=null;const F=new et(0);let z=0,O=t.width,X=t.height,G=1,ie=null,ce=null;const Z=new xt(0,0,O,X),te=new xt(0,0,O,X);let Q=!1;const oe=new sd;let B=!1,N=!1;const W=new yt,le=new P,se=new xt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function Ae(){return T===null?G:1}let I=i;function q(C,H){return t.getContext(C,H)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qc}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){const H="webgl2";if(I=q(H,C),I===null)throw q(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let K,re,ne,ve,de,_e,He,ze,L,E,$,J,ue,ee,De,xe,Re,Ce,he,Ee,Ve,Ue,ye,$e;function k(){K=new mx(I),K.init(),Ue=new Ky(I,K),re=new lx(I,K,e,Ue),ne=new Yy(I,K),re.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),ve=new _x(I),de=new Fy,_e=new Zy(I,K,ne,de,re,Ue,ve),He=new dx(x),ze=new px(x),L=new wg(I),ye=new ax(I,L),E=new gx(I,L,ve,ye),$=new yx(I,E,L,ve),he=new xx(I,re,_e),xe=new cx(de),J=new Uy(x,He,ze,K,re,ye,xe),ue=new i1(x,de),ee=new Oy,De=new $y(K),Ce=new rx(x,He,ze,ne,$,h,c),Re=new qy(x,$,re),$e=new s1(I,ve,re,ne),Ee=new ox(I,K,ve),Ve=new vx(I,K,ve),ve.programs=J.programs,x.capabilities=re,x.extensions=K,x.properties=de,x.renderLists=ee,x.shadowMap=Re,x.state=ne,x.info=ve}k();const pe=new t1(x,I);this.xr=pe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(O,X,!1))},this.getSize=function(C){return C.set(O,X)},this.setSize=function(C,H,j=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,X=H,t.width=Math.floor(C*G),t.height=Math.floor(H*G),j===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(O*G,X*G).floor()},this.setDrawingBufferSize=function(C,H,j){O=C,X=H,G=j,t.width=Math.floor(C*j),t.height=Math.floor(H*j),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,H,j,Y){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,H,j,Y),ne.viewport(A.copy(Z).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(te)},this.setScissor=function(C,H,j,Y){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,H,j,Y),ne.scissor(D.copy(te).multiplyScalar(G).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(C){ne.setScissorTest(Q=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,j=!0){let Y=0;if(C){let V=!1;if(T!==null){const me=T.texture.format;V=me===Qc||me===Jc||me===Kc}if(V){const me=T.texture.type,Te=me===ii||me===gs||me===Kr||me===Jr||me===Yc||me===Zc,Ne=Ce.getClearColor(),Le=Ce.getClearAlpha(),Ge=Ne.r,We=Ne.g,Oe=Ne.b;Te?(g[0]=Ge,g[1]=We,g[2]=Oe,g[3]=Le,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ge,v[1]=We,v[2]=Oe,v[3]=Le,I.clearBufferiv(I.COLOR,0,v))}else Y|=I.COLOR_BUFFER_BIT}H&&(Y|=I.DEPTH_BUFFER_BIT),j&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ce.dispose(),ee.dispose(),De.dispose(),de.dispose(),He.dispose(),ze.dispose(),$.dispose(),ye.dispose(),$e.dispose(),J.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Mn),pe.removeEventListener("sessionend",Ma),oi.stop()};function Me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=ve.autoReset,H=Re.enabled,j=Re.autoUpdate,Y=Re.needsUpdate,V=Re.type;k(),ve.autoReset=C,Re.enabled=H,Re.autoUpdate=j,Re.needsUpdate=Y,Re.type=V}function fe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ae(C){const H=C.target;H.removeEventListener("dispose",ae),Ie(H)}function Ie(C){je(C),de.remove(C)}function je(C){const H=de.get(C).programs;H!==void 0&&(H.forEach(function(j){J.releaseProgram(j)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,j,Y,V,me){H===null&&(H=ge);const Te=V.isMesh&&V.matrixWorld.determinant()<0,Ne=ba(C,H,j,Y,V);ne.setMaterial(Y,Te);let Le=j.index,Ge=1;if(Y.wireframe===!0){if(Le=E.getWireframeAttribute(j),Le===void 0)return;Ge=2}const We=j.drawRange,Oe=j.attributes.position;let tt=We.start*Ge,gt=(We.start+We.count)*Ge;me!==null&&(tt=Math.max(tt,me.start*Ge),gt=Math.min(gt,(me.start+me.count)*Ge)),Le!==null?(tt=Math.max(tt,0),gt=Math.min(gt,Le.count)):Oe!=null&&(tt=Math.max(tt,0),gt=Math.min(gt,Oe.count));const Ut=gt-tt;if(Ut<0||Ut===1/0)return;ye.setup(V,Y,Ne,j,Le);let bt,Mt=Ee;if(Le!==null&&(bt=L.get(Le),Mt=Ve,Mt.setIndex(bt)),V.isMesh)Y.wireframe===!0?(ne.setLineWidth(Y.wireframeLinewidth*Ae()),Mt.setMode(I.LINES)):Mt.setMode(I.TRIANGLES);else if(V.isLine){let Be=Y.linewidth;Be===void 0&&(Be=1),ne.setLineWidth(Be*Ae()),V.isLineSegments?Mt.setMode(I.LINES):V.isLineLoop?Mt.setMode(I.LINE_LOOP):Mt.setMode(I.LINE_STRIP)}else V.isPoints?Mt.setMode(I.POINTS):V.isSprite&&Mt.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Be=V._multiDrawStarts,Pt=V._multiDrawCounts,ut=V._multiDrawCount,hn=Le?L.get(Le).bytesPerElement:1,Ts=de.get(Y).currentProgram.getUniforms();for(let fn=0;fn<ut;fn++)Ts.setValue(I,"_gl_DrawID",fn),Mt.render(Be[fn]/hn,Pt[fn])}else if(V.isInstancedMesh)Mt.renderInstances(tt,Ut,V.count);else if(j.isInstancedBufferGeometry){const Be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pt=Math.min(j.instanceCount,Be);Mt.renderInstances(tt,Ut,Pt)}else Mt.render(tt,Ut)};function ct(C,H,j){C.transparent===!0&&C.side===kn&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,mt(C,H,j),C.side=$i,C.needsUpdate=!0,mt(C,H,j),C.side=kn):mt(C,H,j)}this.compile=function(C,H,j=null){j===null&&(j=C),p=De.get(j),p.init(H),y.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==j&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const Y=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const me=V.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){const Ne=me[Te];ct(Ne,j,V),Y.add(Ne)}else ct(me,j,V),Y.add(me)}),p=y.pop(),Y},this.compileAsync=function(C,H,j=null){const Y=this.compile(C,H,j);return new Promise(V=>{function me(){if(Y.forEach(function(Te){de.get(Te).currentProgram.isReady()&&Y.delete(Te)}),Y.size===0){V(C);return}setTimeout(me,10)}K.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let dt=null;function Dn(C){dt&&dt(C)}function Mn(){oi.stop()}function Ma(){oi.start()}const oi=new df;oi.setAnimationLoop(Dn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(C){dt=C,pe.setAnimationLoop(C),C===null?oi.stop():oi.start()},pe.addEventListener("sessionstart",Mn),pe.addEventListener("sessionend",Ma),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(H),H=pe.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,H,T),p=De.get(C,y.length),p.init(H),y.push(p),W.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),oe.setFromProjectionMatrix(W,Jn,H.reversedDepth),N=this.localClippingEnabled,B=xe.init(this.clippingPlanes,N),m=ee.get(C,_.length),m.init(),_.push(m),pe.enabled===!0&&pe.isPresenting===!0){const me=x.xr.getDepthSensingMesh();me!==null&&Ss(me,H,-1/0,x.sortObjects)}Ss(C,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ie,ce),Se=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Se&&Ce.addToRenderList(m,C),this.info.render.frame++,B===!0&&xe.beginShadows();const j=p.state.shadowsArray;Re.render(j,C,H),B===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){const me=H.cameras;if(V.length>0)for(let Te=0,Ne=me.length;Te<Ne;Te++){const Le=me[Te];Mr(Y,V,C,Le)}Se&&Ce.render(C);for(let Te=0,Ne=me.length;Te<Ne;Te++){const Le=me[Te];yr(m,C,Le,Le.viewport)}}else V.length>0&&Mr(Y,V,C,H),Se&&Ce.render(C),yr(m,C,H);T!==null&&R===0&&(_e.updateMultisampleRenderTarget(T),_e.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(x,C,H),ye.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],B===!0&&xe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ss(C,H,j,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||oe.intersectsSprite(C)){Y&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(W);const Te=$.update(C),Ne=C.material;Ne.visible&&m.push(C,Te,Ne,j,se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||oe.intersectsObject(C))){const Te=$.update(C),Ne=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),se.copy(Te.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(W)),Array.isArray(Ne)){const Le=Te.groups;for(let Ge=0,We=Le.length;Ge<We;Ge++){const Oe=Le[Ge],tt=Ne[Oe.materialIndex];tt&&tt.visible&&m.push(C,Te,tt,j,se.z,Oe)}}else Ne.visible&&m.push(C,Te,Ne,j,se.z,null)}}const me=C.children;for(let Te=0,Ne=me.length;Te<Ne;Te++)Ss(me[Te],H,j,Y)}function yr(C,H,j,Y){const V=C.opaque,me=C.transmissive,Te=C.transparent;p.setupLightsView(j),B===!0&&xe.setGlobalState(x.clippingPlanes,j),Y&&ne.viewport(A.copy(Y)),V.length>0&&ws(V,H,j),me.length>0&&ws(me,H,j),Te.length>0&&ws(Te,H,j),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Mr(C,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new vs(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?ha:ii,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const me=p.state.transmissionRenderTarget[Y.id],Te=Y.viewport||A;me.setSize(Te.z*x.transmissionResolutionScale,Te.w*x.transmissionResolutionScale);const Ne=x.getRenderTarget(),Le=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(me),x.getClearColor(F),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Se&&Ce.render(j);const We=x.toneMapping;x.toneMapping=Bi;const Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),B===!0&&xe.setGlobalState(x.clippingPlanes,Y),ws(C,j,Y),_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me),K.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let gt=0,Ut=H.length;gt<Ut;gt++){const bt=H[gt],Mt=bt.object,Be=bt.geometry,Pt=bt.material,ut=bt.group;if(Pt.side===kn&&Mt.layers.test(Y.layers)){const hn=Pt.side;Pt.side=cn,Pt.needsUpdate=!0,st(Mt,j,Y,Be,Pt,ut),Pt.side=hn,Pt.needsUpdate=!0,tt=!0}}tt===!0&&(_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me))}x.setRenderTarget(Ne,Le,Ge),x.setClearColor(F,z),Oe!==void 0&&(Y.viewport=Oe),x.toneMapping=We}function ws(C,H,j){const Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,me=C.length;V<me;V++){const Te=C[V],Ne=Te.object,Le=Te.geometry,Ge=Te.group;let We=Te.material;We.allowOverride===!0&&Y!==null&&(We=Y),Ne.layers.test(j.layers)&&st(Ne,H,j,Le,We,Ge)}}function st(C,H,j,Y,V,me){C.onBeforeRender(x,H,j,Y,V,me),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,H,j,Y,C,me),V.transparent===!0&&V.side===kn&&V.forceSinglePass===!1?(V.side=cn,V.needsUpdate=!0,x.renderBufferDirect(j,H,Y,V,C,me),V.side=$i,V.needsUpdate=!0,x.renderBufferDirect(j,H,Y,V,C,me),V.side=kn):x.renderBufferDirect(j,H,Y,V,C,me),C.onAfterRender(x,H,j,Y,V,me)}function mt(C,H,j){H.isScene!==!0&&(H=ge);const Y=de.get(C),V=p.state.lights,me=p.state.shadowsArray,Te=V.state.version,Ne=J.getParameters(C,V.state,me,H,j),Le=J.getProgramCacheKey(Ne);let Ge=Y.programs;Y.environment=C.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(C.isMeshStandardMaterial?ze:He).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",ae),Ge=new Map,Y.programs=Ge);let We=Ge.get(Le);if(We!==void 0){if(Y.currentProgram===We&&Y.lightsStateVersion===Te)return Es(C,Ne),We}else Ne.uniforms=J.getUniforms(C),C.onBeforeCompile(Ne,x),We=J.acquireProgram(Ne,Le),Ge.set(Le,We),Y.uniforms=Ne.uniforms;const Oe=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=xe.uniform),Es(C,Ne),Y.needsLights=jp(C),Y.lightsStateVersion=Te,Y.needsLights&&(Oe.ambientLightColor.value=V.state.ambient,Oe.lightProbe.value=V.state.probe,Oe.directionalLights.value=V.state.directional,Oe.directionalLightShadows.value=V.state.directionalShadow,Oe.spotLights.value=V.state.spot,Oe.spotLightShadows.value=V.state.spotShadow,Oe.rectAreaLights.value=V.state.rectArea,Oe.ltc_1.value=V.state.rectAreaLTC1,Oe.ltc_2.value=V.state.rectAreaLTC2,Oe.pointLights.value=V.state.point,Oe.pointLightShadows.value=V.state.pointShadow,Oe.hemisphereLights.value=V.state.hemi,Oe.directionalShadowMap.value=V.state.directionalShadowMap,Oe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Oe.spotShadowMap.value=V.state.spotShadowMap,Oe.spotLightMatrix.value=V.state.spotLightMatrix,Oe.spotLightMap.value=V.state.spotLightMap,Oe.pointShadowMap.value=V.state.pointShadowMap,Oe.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=We,Y.uniformsList=null,We}function Xn(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=so.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Es(C,H){const j=de.get(C);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function ba(C,H,j,Y,V){H.isScene!==!0&&(H=ge),_e.resetTextureUnits();const me=H.fog,Te=Y.isMeshStandardMaterial?H.environment:null,Ne=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:or,Le=(Y.isMeshStandardMaterial?ze:He).get(Y.envMap||Te),Ge=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,gt=!!j.morphAttributes.color;let Ut=Bi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ut=x.toneMapping);const bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Mt=bt!==void 0?bt.length:0,Be=de.get(Y),Pt=p.state.lights;if(B===!0&&(N===!0||C!==S)){const rn=C===S&&Y.id===b;xe.setState(Y,C,rn)}let ut=!1;Y.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Pt.state.version||Be.outputColorSpace!==Ne||V.isBatchedMesh&&Be.batching===!1||!V.isBatchedMesh&&Be.batching===!0||V.isBatchedMesh&&Be.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Be.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Be.instancing===!1||!V.isInstancedMesh&&Be.instancing===!0||V.isSkinnedMesh&&Be.skinning===!1||!V.isSkinnedMesh&&Be.skinning===!0||V.isInstancedMesh&&Be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Be.instancingMorph===!1&&V.morphTexture!==null||Be.envMap!==Le||Y.fog===!0&&Be.fog!==me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==xe.numPlanes||Be.numIntersection!==xe.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==We||Be.morphTargets!==Oe||Be.morphNormals!==tt||Be.morphColors!==gt||Be.toneMapping!==Ut||Be.morphTargetsCount!==Mt)&&(ut=!0):(ut=!0,Be.__version=Y.version);let hn=Be.currentProgram;ut===!0&&(hn=mt(Y,H,V));let Ts=!1,fn=!1,br=!1;const Lt=hn.getUniforms(),bn=Be.uniforms;if(ne.useProgram(hn.program)&&(Ts=!0,fn=!0,br=!0),Y.id!==b&&(b=Y.id,fn=!0),Ts||S!==C){ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Lt.setValue(I,"projectionMatrix",C.projectionMatrix),Lt.setValue(I,"viewMatrix",C.matrixWorldInverse);const ln=Lt.map.cameraPosition;ln!==void 0&&ln.setValue(I,le.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,fn=!0,br=!0)}if(V.isSkinnedMesh){Lt.setOptional(I,V,"bindMatrix"),Lt.setOptional(I,V,"bindMatrixInverse");const rn=V.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Lt.setValue(I,"boneTexture",rn.boneTexture,_e))}V.isBatchedMesh&&(Lt.setOptional(I,V,"batchingTexture"),Lt.setValue(I,"batchingTexture",V._matricesTexture,_e),Lt.setOptional(I,V,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",V._indirectTexture,_e),Lt.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",V._colorsTexture,_e));const Sn=j.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&he.update(V,j,hn),(fn||Be.receiveShadow!==V.receiveShadow)&&(Be.receiveShadow=V.receiveShadow,Lt.setValue(I,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(bn.envMap.value=Le,bn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(bn.envMapIntensity.value=H.environmentIntensity),fn&&(Lt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Be.needsLights&&qp(bn,br),me&&Y.fog===!0&&ue.refreshFogUniforms(bn,me),ue.refreshMaterialUniforms(bn,Y,G,X,p.state.transmissionRenderTarget[C.id]),so.upload(I,Xn(Be),bn,_e)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(so.upload(I,Xn(Be),bn,_e),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Lt.setValue(I,"center",V.center),Lt.setValue(I,"modelViewMatrix",V.modelViewMatrix),Lt.setValue(I,"normalMatrix",V.normalMatrix),Lt.setValue(I,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const rn=Y.uniformsGroups;for(let ln=0,qo=rn.length;ln<qo;ln++){const Ki=rn[ln];$e.update(Ki,hn),$e.bind(Ki,hn)}}return hn}function qp(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function jp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,H,j){const Y=de.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),de.get(C.texture).__webglTexture=H,de.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){const j=de.get(C);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const Yp=I.createFramebuffer();this.setRenderTarget=function(C,H=0,j=0){T=C,w=H,R=j;let Y=!0,V=null,me=!1,Te=!1;if(C){const Le=de.get(C);if(Le.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Le.__webglFramebuffer===void 0)_e.setupRenderTarget(C);else if(Le.__hasExternalTextures)_e.rebindTextures(C,de.get(C.texture).__webglTexture,de.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Oe=C.depthTexture;if(Le.__boundDepthTexture!==Oe){if(Oe!==null&&de.has(Oe)&&(C.width!==Oe.image.width||C.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(C)}}const Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);const We=de.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(We[H])?V=We[H][j]:V=We[H],me=!0):C.samples>0&&_e.useMultisampledRTT(C)===!1?V=de.get(C).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[j]:V=We,A.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else A.copy(Z).multiplyScalar(G).floor(),D.copy(te).multiplyScalar(G).floor(),U=Q;if(j!==0&&(V=Yp),ne.bindFramebuffer(I.FRAMEBUFFER,V)&&Y&&ne.drawBuffers(C,V),ne.viewport(A),ne.scissor(D),ne.setScissorTest(U),me){const Le=de.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,j)}else if(Te){const Le=H;for(let Ge=0;Ge<C.textures.length;Ge++){const We=de.get(C.textures[Ge]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ge,We.__webglTexture,j,Le)}}else if(C!==null&&j!==0){const Le=de.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(C,H,j,Y,V,me,Te,Ne=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Le=Le[Te]),Le){ne.bindFramebuffer(I.FRAMEBUFFER,Le);try{const Ge=C.textures[Ne],We=Ge.format,Oe=Ge.type;if(!re.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&j>=0&&j<=C.height-V&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne),I.readPixels(H,j,Y,V,Ue.convert(We),Ue.convert(Oe),me))}finally{const Ge=T!==null?de.get(T).__webglFramebuffer:null;ne.bindFramebuffer(I.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,H,j,Y,V,me,Te,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Le=Le[Te]),Le)if(H>=0&&H<=C.width-Y&&j>=0&&j<=C.height-V){ne.bindFramebuffer(I.FRAMEBUFFER,Le);const Ge=C.textures[Ne],We=Ge.format,Oe=Ge.type;if(!re.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.bufferData(I.PIXEL_PACK_BUFFER,me.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne),I.readPixels(H,j,Y,V,Ue.convert(We),Ue.convert(Oe),0);const gt=T!==null?de.get(T).__webglFramebuffer:null;ne.bindFramebuffer(I.FRAMEBUFFER,gt);const Ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await r0(I,Ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,me),I.deleteBuffer(tt),I.deleteSync(Ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,j=0){const Y=Math.pow(2,-j),V=Math.floor(C.image.width*Y),me=Math.floor(C.image.height*Y),Te=H!==null?H.x:0,Ne=H!==null?H.y:0;_e.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Te,Ne,V,me),ne.unbindTexture()};const Zp=I.createFramebuffer(),Kp=I.createFramebuffer();this.copyTextureToTexture=function(C,H,j=null,Y=null,V=0,me=null){me===null&&(V!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=V,V=0):me=0);let Te,Ne,Le,Ge,We,Oe,tt,gt,Ut;const bt=C.isCompressedTexture?C.mipmaps[me]:C.image;if(j!==null)Te=j.max.x-j.min.x,Ne=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,We=j.min.y,Oe=j.isBox3?j.min.z:0;else{const Sn=Math.pow(2,-V);Te=Math.floor(bt.width*Sn),Ne=Math.floor(bt.height*Sn),C.isDataArrayTexture?Le=bt.depth:C.isData3DTexture?Le=Math.floor(bt.depth*Sn):Le=1,Ge=0,We=0,Oe=0}Y!==null?(tt=Y.x,gt=Y.y,Ut=Y.z):(tt=0,gt=0,Ut=0);const Mt=Ue.convert(H.format),Be=Ue.convert(H.type);let Pt;H.isData3DTexture?(_e.setTexture3D(H,0),Pt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(_e.setTexture2DArray(H,0),Pt=I.TEXTURE_2D_ARRAY):(_e.setTexture2D(H,0),Pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const ut=I.getParameter(I.UNPACK_ROW_LENGTH),hn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ts=I.getParameter(I.UNPACK_SKIP_PIXELS),fn=I.getParameter(I.UNPACK_SKIP_ROWS),br=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);const Lt=C.isDataArrayTexture||C.isData3DTexture,bn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const Sn=de.get(C),rn=de.get(H),ln=de.get(Sn.__renderTarget),qo=de.get(rn.__renderTarget);ne.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let Ki=0;Ki<Le;Ki++)Lt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(C).__webglTexture,V,Oe+Ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(H).__webglTexture,me,Ut+Ki)),I.blitFramebuffer(Ge,We,Te,Ne,tt,gt,Te,Ne,I.DEPTH_BUFFER_BIT,I.NEAREST);ne.bindFramebuffer(I.READ_FRAMEBUFFER,null),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||de.has(C)){const Sn=de.get(C),rn=de.get(H);ne.bindFramebuffer(I.READ_FRAMEBUFFER,Zp),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,Kp);for(let ln=0;ln<Le;ln++)Lt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Sn.__webglTexture,V,Oe+ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Sn.__webglTexture,V),bn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,me,Ut+ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,me),V!==0?I.blitFramebuffer(Ge,We,Te,Ne,tt,gt,Te,Ne,I.COLOR_BUFFER_BIT,I.NEAREST):bn?I.copyTexSubImage3D(Pt,me,tt,gt,Ut+ln,Ge,We,Te,Ne):I.copyTexSubImage2D(Pt,me,tt,gt,Ge,We,Te,Ne);ne.bindFramebuffer(I.READ_FRAMEBUFFER,null),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else bn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Pt,me,tt,gt,Ut,Te,Ne,Le,Mt,Be,bt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(Pt,me,tt,gt,Ut,Te,Ne,Le,Mt,bt.data):I.texSubImage3D(Pt,me,tt,gt,Ut,Te,Ne,Le,Mt,Be,bt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,me,tt,gt,Te,Ne,Mt,Be,bt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,me,tt,gt,bt.width,bt.height,Mt,bt.data):I.texSubImage2D(I.TEXTURE_2D,me,tt,gt,Te,Ne,Mt,Be,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,hn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ts),I.pixelStorei(I.UNPACK_SKIP_ROWS,fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,br),me===0&&H.generateMipmaps&&I.generateMipmap(Pt),ne.unbindTexture()},this.copyTextureToTexture3D=function(C,H,j=null,Y=null,V=0){return er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,j,Y,V)},this.initRenderTarget=function(C){de.get(C).__webglFramebuffer===void 0&&_e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_e.setTextureCube(C,0):C.isData3DTexture?_e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_e.setTexture2DArray(C,0):_e.setTexture2D(C,0),ne.unbindTexture()},this.resetState=function(){w=0,R=0,T=null,ne.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const Di=(n,e,t,i,s,r)=>({name:n,action:e,next:t,opportunities:1,directDamagePercent:i,movement:s,color:r}),a1={shieldCharger:{initial:"guard",guardBreak:{pressure:18,hits:3},phases:{guard:Di("방어","guard","windup",60,1.5,7714798),windup:Di("돌진 준비","charge","recovery",140,5,16753487),recovery:Di("회복","recover","guard",130,0,8119486)}},frenzied:{initial:"windup",phases:{windup:Di("광란 준비","frenzy","recovery",150,3.5,16744543),recovery:Di("회복","recover","windup",125,0,8119486)}},disruptor:{initial:"prepare",phases:{prepare:Di("교란 준비","prepareDisruption","disruption",100,1.7,13870591),disruption:Di("교란 직전","disrupt","recovery",120,0,16753487),recovery:Di("회복","recover","prepare",120,0,8119486)}}},gf={p220:{id:"p220",name:"P220",role:"기본 탄약으로도 안정적인 범용 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:6,firepowerAdjustment:0,ratings:{magazine:"●●○",firepower:"●●●",difficulty:"●"}},m1911:{id:"m1911",name:"M1911 9mm",role:"4발 탄창과 같은 계열의 연속 사격",trait:"familyChain",traitLabel:"같은 계열 연속 탄 · 주효과 +1",traitDetail:"직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:-1,ratings:{magazine:"●●●",firepower:"●●",difficulty:"●●"}},desertEagle:{id:"desertEagle",name:"데저트 이글",role:"고화력 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:1,ratings:{magazine:"●●○",firepower:"●●●●",difficulty:"●●●"}},m500:{id:"m500",name:"S&W M500",role:"4발 고정 · 강한 한 발과 실린더 도박",trait:"cylinder",traitLabel:"실린더 회전 · 첫 탄 주효과 +50%",traitDetail:"장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.",baseMagazineCapacity:4,maximumMagazineCapacity:4,firepowerAdjustment:2,ratings:{magazine:"●●",firepower:"●●●●●",difficulty:"●●●●"}}},Qu=Object.keys(gf),eh=["common","advanced","rare","epic"],pd={common:"일반",advanced:"고급",rare:"희귀",epic:"영웅"},o1={common:65,advanced:35,rare:5,epic:0},ri=["barrel","muzzle","magazine","optic","rail","grip"],ei={barrel:"총열",muzzle:"총구",magazine:"탄창",optic:"조준 장치",rail:"전술 레일",grip:"손잡이"};function Fe(n,e,t,i,s,r,...a){return{id:n,englishName:e,name:t,slot:i,rarity:s,summary:r,modifiers:a,compatibleWeapons:i==="magazine"?Qu.filter(o=>o!=="m500"):Qu}}const Xi={extendedBarrel:Fe("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","첫 직접 타격의 기본 피해 +2",{kind:"baseDamage",condition:"first",value:2}),matchBarrel:Fe("matchBarrel","Match Barrel","정밀 총열","barrel","advanced","모든 직접 타격의 기본 피해 +1",{kind:"baseDamage",condition:"every",value:1}),heavyBarrel:Fe("heavyBarrel","Heavy Barrel","중량 총열","barrel","advanced","기본 피해가 가장 높은 직접 타격의 기본 피해 +25% (소수점 올림)",{kind:"highestBaseDamagePercent",value:25}),compensator:Fe("compensator","Compensator","보정기","muzzle","common","턴 종료 시 열 손실 7 감소",{kind:"cooling",value:-7}),muzzleBrake:Fe("muzzleBrake","Muzzle Brake","제동기","muzzle","advanced","매 턴 두 번째와 네 번째 발사 시 열 +5",{kind:"heatOnShot",positions:[2,4],value:5}),linearCompensator:Fe("linearCompensator","Linear Compensator","선형 보정기","muzzle","advanced","전투 첫 발사 직전 열 +18",{kind:"openingHeat",value:18}),extendedMagazine:Fe("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","탄창 용량 +1 · 모든 탄약의 첫 직접 타격 기본 피해 -1",{kind:"capacity",value:1},{kind:"baseDamage",condition:"first",value:-1}),extraPowerSpringMagazine:Fe("extraPowerSpringMagazine","Extra-Power Spring Magazine","강화 스프링 탄창","magazine","advanced","두 발 이상 장전하고 양 끝 탄종이 같으면 마지막 탄의 첫 타격 +11",{kind:"baseDamage",condition:"matchingEnds",value:11}),lightweightMagazine:Fe("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","탄창 용량 -1 · 양 끝 탄의 첫 타격 +10 · 전투 시작 열 +10",{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:10},{kind:"openingHeat",value:10}),enhancedExtendedMagazine:Fe("enhancedExtendedMagazine","Enhanced Extended Magazine","개량형 확장 탄창","magazine","rare","탄창 용량 +1",{kind:"capacity",value:1}),reflexSight:Fe("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","매 턴 각 적에게 가하는 첫 직접 타격 +4",{kind:"baseDamage",condition:"firstAgainst",value:4}),pistolScope:Fe("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3",{kind:"baseDamage",condition:"repeatedTarget",threshold:3,value:3}),microRedDot:Fe("microRedDot","Micro Red Dot","마이크로 레드닷","optic","common","남은 체력 50% 이하 표적에 첫 타격 +3",{kind:"baseDamage",condition:"lowHealth",threshold:50,value:3}),adjustableIronSight:Fe("adjustableIronSight","Adjustable Iron Sight","조절식 가늠자","optic","common","남은 체력 80% 이상 표적에 첫 타격 +4",{kind:"baseDamage",condition:"highHealth",threshold:80,value:4}),laserSight:Fe("laserSight","Laser Sight","레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalLight:Fe("tacticalLight","Tactical Light","전술 조명","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Fe("laserLightModule","Laser-Light Module","레이저·조명 모듈","rail","advanced","취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Fe("infraredAimingModule","Infrared Aiming Module","적외선 조준 모듈","rail","advanced","기폭 후 폭발치 소모율 −20%p",{kind:"explosionConsumptionPercent",value:-20}),texturedGrip:Fe("texturedGrip","Textured Grip","텍스처 그립","grip","common","직전과 같은 탄종이면 첫 타격 +3",{kind:"baseDamage",condition:"consecutive",value:3}),ergonomicGrip:Fe("ergonomicGrip","Ergonomic Grip","인체공학 그립","grip","advanced","후속·중계탄 계승률 +15%p · 복제탄 첫 타격 +3",{kind:"inheritancePercent",value:15},{kind:"baseDamage",condition:"copy",value:3}),rubberGrip:Fe("rubberGrip","Rubber Grip","고무 그립","grip","common","앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4",{kind:"baseDamage",condition:"alternating",value:4}),slimGrip:Fe("slimGrip","Slim Grip","슬림 그립","grip","common","상처·취약·폭발치 부여 또는 지원 발동 직후 첫 타격 +4",{kind:"baseDamage",condition:"afterStatus",value:4})},vf={lightweightBarrel:Fe("lightweightBarrel","Lightweight Barrel","경량 총열","barrel","common","단일 타격 피해 +1",{kind:"baseDamage",condition:"single",value:1}),extendedBarrel:Fe("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","단일 타격 피해 +3",{kind:"baseDamage",condition:"single",value:3}),matchBarrel:Xi.matchBarrel,heavyBarrel:Fe("heavyBarrel","Heavy Barrel","중량 총열","barrel","rare","기본 피해가 가장 높은 직접 타격의 기본 피해 +50% (올림)",{kind:"highestBaseDamagePercent",value:50}),compensator:Fe("compensator","Heat-Retaining Compensator","보열 보정기","muzzle","common","턴 종료 시 열 손실 5 감소",{kind:"cooling",value:-5}),muzzleBrake:Fe("muzzleBrake","Sustained-Fire Heater","연속 가열기","muzzle","advanced","매 턴 세 번째 공격탄부터 실제 사격 후 열 +5",{kind:"heatOnAttack",from:3,value:5}),linearCompensator:Fe("linearCompensator","Preheating Compensator","예열 보정기","muzzle","advanced","교전 첫 발사 직전 열 +18",{kind:"openingHeat",value:18}),tacticalMagazine:Fe("tacticalMagazine","Tactical Magazine","전술 탄창","magazine","common","열·상처 감소율 47.5% · 접근·돌진·도약 거리 −5%",{kind:"coolingRateBps",value:-250},{kind:"woundLossRateBps",value:-250},{kind:"movementPercent",value:-5}),extendedMagazine:Fe("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","용량 +1 · 열·상처 감소율 60% · 접근·돌진·도약 거리 +10%",{kind:"capacity",value:1},{kind:"coolingRateBps",value:1e3},{kind:"woundLossRateBps",value:1e3},{kind:"movementPercent",value:10}),lightweightMagazine:Fe("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","용량 −1 · 열·상처 감소율 40% · 접근·돌진·도약 거리 −10% · 취약 +1턴",{kind:"capacity",value:-1},{kind:"coolingRateBps",value:-1e3},{kind:"woundLossRateBps",value:-1e3},{kind:"movementPercent",value:-10},{kind:"vulnerabilityTurns",value:1}),enhancedExtendedMagazine:Fe("enhancedExtendedMagazine","Enhanced Extended Magazine","개량형 확장 탄창","magazine","rare","용량 +1 · 열·상처 감소율 55%",{kind:"capacity",value:1},{kind:"coolingRateBps",value:500},{kind:"woundLossRateBps",value:500}),reflexSight:Fe("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","교전 중 감염체별 최초 직접 타격 피해 +4",{kind:"baseDamage",condition:"firstInEncounter",value:4}),openingSight:Fe("openingSight","Opening Sight","선제 조준기","optic","common","이번 턴 공격 행동을 할 표적에 타격마다 피해 +1",{kind:"baseDamage",condition:"threatening",value:1}),microRedDot:Fe("microRedDot","Red Dot","레드닷","optic","advanced","남은 체력이 50% 이하인 표적에 타격마다 피해 +1",{kind:"baseDamage",condition:"lowHealthEachHit",threshold:50,value:1}),pistolScope:Fe("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 최초 직접 타격 피해 +3",{kind:"baseDamage",condition:"firstInTurn",value:3})},bo={...vf,laserSight:Xi.laserSight,tacticalLight:Fe("tacticalLight","Transfer Amplification Module","전이 증폭 모듈","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Fe("laserLightModule","Weakness Conduction Module","약점 전도 모듈","rail","advanced","취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Fe("infraredAimingModule","Detonation Control Module","기폭 제어 모듈","rail","advanced","기폭 후 폭발치 소모율 −20%p",{kind:"explosionConsumptionPercent",value:-20}),texturedGrip:Fe("texturedGrip","Consecutive-Fire Grip","연사 그립","grip","common","직전에 실제 발사한 탄과 탄종이 같으면 첫 타격 피해 +1",{kind:"baseDamage",condition:"consecutive",value:1})},ra={...vf,laserSight:Fe("laserSight","1mW Laser Sight","1mW 레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalFlashlight:Fe("tacticalFlashlight","Tactical Flashlight","전술 손전등","rail","common","교전 시작 시 모든 감염체에게 취약 1턴",{kind:"openingVulnerability",value:1}),highPowerLaserSight:Fe("highPowerLaserSight","5mW Laser Sight","5mW 레이저 사이트","rail","advanced","부여하는 취약 증폭률 +20%p",{kind:"vulnerabilityPercent",value:20}),highIntensityFlashlight:Fe("highIntensityFlashlight","High-Intensity Flashlight","고광량 손전등","rail","advanced","교전 시작 시 모든 감염체에게 취약 2턴",{kind:"openingVulnerability",value:2}),uvFlashlight:Fe("uvFlashlight","UV Flashlight","자외선 손전등","rail","advanced","취약한 감염체의 상처 감소 방지",{kind:"preventWoundDecay",value:1}),irFlashlight:Fe("irFlashlight","IR Flashlight","적외선 손전등","rail","advanced","취약한 감염체에 고유 폭발치 부여 시 +2 · 인접 대상별 판정",{kind:"vulnerableStacks",value:2}),focusedFlashlight:Fe("focusedFlashlight","Focused Flashlight","집광 손전등","rail","rare","매 턴 시작 시 가장 가까운 감염체에게 취약 1턴",{kind:"turnVulnerability",value:1}),texturedGrip:Fe("texturedGrip","Consecutive-Fire Grip","연사 그립","grip","common","직전에 발사한 탄과 같은 탄종이면 첫 타격 +2",{kind:"baseDamage",condition:"consecutive",value:2}),secondRoundGrip:Fe("secondRoundGrip","Rubber Grip","고무 그립","grip","common","두 번째 탄약의 첫 타격 +4",{kind:"baseDamage",condition:"second",value:4}),lastRoundGrip:Fe("lastRoundGrip","Ergonomic Grip","인체공학 그립","grip","common","마지막으로 장전한 탄약의 첫 타격 +4",{kind:"baseDamage",condition:"last",value:4}),lightweightGrip:Fe("lightweightGrip","Lightweight Grip","경량 그립","grip","advanced","홀수 번째 탄약의 첫 타격 +3",{kind:"baseDamage",condition:"odd",value:3}),heavyGrip:Fe("heavyGrip","Heavy Grip","중량 그립","grip","advanced","짝수 번째 탄약의 첫 타격 +3",{kind:"baseDamage",condition:"even",value:3}),tacticalGrip:Fe("tacticalGrip","Tactical Grip","전술 그립","grip","advanced","지원탄 바로 다음 탄약의 첫 타격 +5",{kind:"baseDamage",condition:"afterSupport",value:5}),customGrip:Fe("customGrip","Custom Grip","맞춤형 그립","grip","rare","장전한 탄종이 모두 다르면 각 공격탄의 첫 타격 +4",{kind:"baseDamage",condition:"distinct",value:4})};function It(n,e,t,i){const{id:s,englishName:r,name:a,slot:o,rarity:c}=n;return{...Fe(s,r,a,o,c,i(e.value),e),step:t,describe:i}}const Dt=ra,qi={lightweightBarrel:It(Dt.lightweightBarrel,{kind:"baseDamage",condition:"single",value:2},1,n=>`단일 타격 피해 +${n}`),extendedBarrel:It(Dt.extendedBarrel,{kind:"baseDamage",condition:"minimumBase",threshold:10,value:4},2,n=>`기본 피해 10 이상인 타격마다 피해 +${n}`),matchBarrel:It(Dt.matchBarrel,{kind:"baseDamage",condition:"multi",value:2},1,n=>`다단 타격마다 피해 +${n}`),heavyBarrel:It(Dt.heavyBarrel,{kind:"soloAttackPercent",value:100},10,n=>`공격탄이 1발뿐이면 첫 타격 기본 피해 +${n}%`),compensator:It(Dt.compensator,{kind:"cooling",value:-5},-3,n=>`턴 종료 시 열 손실 ${-n} 감소`),muzzleBrake:It(Dt.muzzleBrake,{kind:"heatOnAttack",from:3,value:5},2,n=>`매 턴 세 번째 공격탄부터 사격 후 열 +${n}`),linearCompensator:It(Dt.linearCompensator,{kind:"openingHeat",value:18},6,n=>`교전 첫 발사 직전 열 +${n}`),tacticalMagazine:Fe("tacticalMagazine","Tactical Magazine","전술 탄창","magazine","common","냉각률 35% · 적 이동 −10% · 강화 불가",{kind:"coolingRateBps",value:-1500},{kind:"movementPercent",value:-10}),extendedMagazine:Fe("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","용량 +1 · 냉각률 80% · 적 이동 +15% · 강화 불가",{kind:"capacity",value:1},{kind:"coolingRateBps",value:3e3},{kind:"movementPercent",value:15}),lightweightMagazine:Fe("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","용량 −1 · 냉각률 15% · 적 이동 −20% · 강화 불가",{kind:"capacity",value:-1},{kind:"coolingRateBps",value:-3500},{kind:"movementPercent",value:-20}),openingExtendedMagazine:Fe("openingExtendedMagazine","Opening Extended Magazine","초동 확장 탄창","magazine","rare","교전 첫 턴만 용량 +2 · 냉각률 50% · 적 이동 기본 · 강화 불가",{kind:"openingCapacity",value:2}),reflexSight:It(Dt.reflexSight,{kind:"baseDamage",condition:"firstInEncounter",value:4},3,n=>`교전 중 감염체별 최초 직접 타격 피해 +${n}`),openingSight:It(Dt.openingSight,{kind:"baseDamage",condition:"threatening",value:1},1,n=>`이번 턴 공격할 감염체에 타격마다 피해 +${n}`),microRedDot:It(Dt.microRedDot,{kind:"baseDamage",condition:"lowHealthEachHit",threshold:50,value:1},1,n=>`체력 50% 이하 감염체에 타격마다 피해 +${n}`),pistolScope:It(Dt.pistolScope,{kind:"baseDamage",condition:"firstInTurn",value:3},2,n=>`매 턴 최초 직접 타격 피해 +${n}`),laserSight:It(Dt.laserSight,{kind:"vulnerabilityPercent",value:10},5,n=>`취약 증폭률 +${n}%p`),tacticalFlashlight:It(Dt.tacticalFlashlight,{kind:"openingFlashPercent",value:25},8,n=>`교전 시작 시 모든 감염체에게 취약 ${n}% 1턴`),highPowerLaserSight:It(Dt.highPowerLaserSight,{kind:"reapplyPercent",value:10},3,n=>`취약이 끝날 때까지 재부여마다 증폭률 +${n}%p`),highIntensityFlashlight:It(Dt.highIntensityFlashlight,{kind:"deathFlashPercent",value:25},6,n=>`감염체 사망 시 다른 생존 감염체에게 취약 ${n}% 1턴`),focusedFlashlight:It(Dt.focusedFlashlight,{kind:"turnFlashPercent",value:25},4,n=>`매 턴 가장 가까운 감염체에게 취약 ${n}% 1턴`),texturedGrip:It(Dt.texturedGrip,{kind:"baseDamage",condition:"consecutive",value:2},1,n=>`같은 탄종 연속 발사 시 첫 타격 +${n}`),secondRoundGrip:It(Dt.secondRoundGrip,{kind:"baseDamage",condition:"second",value:5},3,n=>`두 번째 탄약 첫 타격 +${n}`),lastRoundGrip:It(Dt.lastRoundGrip,{kind:"baseDamage",condition:"last",value:4},3,n=>`마지막 탄약 첫 타격 +${n}`),lightweightGrip:It(Dt.lightweightGrip,{kind:"baseDamage",condition:"odd",value:3},1,n=>`홀수 번째 탄약 첫 타격 +${n}`),heavyGrip:It(Dt.heavyGrip,{kind:"baseDamage",condition:"even",value:3},1,n=>`짝수 번째 탄약 첫 타격 +${n}`),tacticalGrip:It(Dt.tacticalGrip,{kind:"baseDamage",condition:"afterSupport",value:5},3,n=>`지원탄 바로 다음 탄약 첫 타격 +${n}`),customGrip:It(Dt.customGrip,{kind:"baseDamage",condition:"distinct",value:4},1,n=>`모두 다른 탄종이면 각 공격탄 첫 타격 +${n}`)};function ai(n){return gd(n)&&"step"in qi[n]}function Vi(n,e,t="current"){if(t!=="current"||!gd(n))return un(n,t);const i=qi[n],s=e?.[n]??0;if(!("step"in i)||!Number.isSafeInteger(s)||s<=0)return i;const r=i.modifiers[0],a=r.value+i.step*s;return{...i,modifiers:[{...r,value:a}],summary:i.describe(a)}}function ko(n,e,t="current"){const i=un(n,t).name;return t==="current"&&ai(n)?i+" +"+(e?.[n]??0):i}function l1(n){if(!Object.hasOwn(Xi,n))throw new RangeError("이전 장비 ID를 확인하세요.");return Xi[n]}const md=Object.keys(qi),c1=Object.keys(Xi),d1=Object.keys(ra),u1=Object.keys(bo),_f=n=>n==="current"?md:n==="v13"?d1:n==="v12"?u1:c1,wi={...Xi,...bo,...ra,...qi},gd=n=>typeof n=="string"&&Object.hasOwn(qi,n);function un(n,e="current"){return e==="current"?gd(n)?qi[n]:void 0:e==="v13"?Object.hasOwn(ra,n)?ra[n]:void 0:e==="v12"?Object.hasOwn(bo,n)?bo[n]:void 0:Object.hasOwn(Xi,n)?Xi[n]:void 0}const Zi=(n,e,t,i="current")=>{const s=un(n,i);return!!s&&s.compatibleWeapons.includes(e)&&(!t||s.slot===t)},xf=()=>({disabledSlots:{}}),vd=(n,e=xf(),t="p220",i="current")=>ri.flatMap(s=>{const r=n[s];return r&&Zi(r,t,s,i)&&!e.disabledSlots[s]?[r]:[]}),ys=(n,e=xf(),t="p220",i="current",s=0)=>{const r=gf[t],o=vd(n,e,t,i).flatMap(c=>un(c,i).modifiers).reduce((c,l)=>l.kind==="capacity"||l.kind==="openingCapacity"&&s===0?c+l.value:c,r.baseMagazineCapacity);return Math.max(1,Math.min(r.maximumMagazineCapacity,o))},h1=n=>n.behavior?a1[n.behavior.archetype].phases[n.behavior.phase]:void 0,f1={ball:"Ball Round",hollowPoint:"Hollow Point",lowRecoil:"Low-Recoil Round",plusP:"+P Round",relay:"Relay Round",frangible:"Frangible Round",suppression:"Suppression Round",execution:"Execution Round",kickback:"Kickback Round",laceration:"Laceration Round",retreat:"Retreat Round",advance:"Advance Round",mimic:"Mimic Round",explosive:"Explosive Round",highExplosive:"High-Explosive Round",stickyCharge:"Sticky Charge Round",incendiary:"Incendiary Round",highHeat:"High-Heat Round",lowHeat:"Low-Heat Round",accelerant:"Accelerant Round",ignition:"Ignition Round",kindling:"Kindling Round",wounding:"Wounding Round",serrated:"Serrated Round",retreatCutter:"Retreat Cutter",rupture:"Rupture Round",deepCut:"Deep-Cut Round",reopening:"Reopening Round",scar:"Scar Round",flatNose:"Flat Nose",heavy:"Heavy Round",reducedImpact:"Reduced-Impact Round",hammer:"Hammer Round",impactRelay:"Impact Relay Round",resonance:"Resonance Round",alternator:"Alternator Round",bridge:"Bridge Round",afterimage:"Afterimage Round",opening:"Opening Round",finisher:"Finisher Round",core:"Core Round",crosslink:"Crosslink Round",mosaic:"Mosaic Round",focus:"Focus Round",lightLoad:"Light-Load Round",mirror:"Mirror Round"},th={ball:{family:"HEALTH",primaryPayload:"firepower"},hollowPoint:{family:"HEALTH",primaryPayload:"firepower"},lowRecoil:{family:"HEALTH",primaryPayload:"firepower"},plusP:{family:"HEALTH",primaryPayload:"firepower"},relay:{family:"HEALTH",primaryPayload:"firepower"},frangible:{family:"HEALTH",primaryPayload:"firepower"},suppression:{family:"HEALTH",primaryPayload:"firepower"},execution:{family:"HEALTH",primaryPayload:"firepower"},kickback:{family:"HEALTH",primaryPayload:"firepower"},laceration:{family:"HEALTH",primaryPayload:"firepower"},retreat:{family:"HEALTH",primaryPayload:"firepower"},advance:{family:"HEALTH",primaryPayload:"firepower"},wounding:{family:"WOUND",primaryPayload:"wound"},serrated:{family:"WOUND",primaryPayload:"wound"},retreatCutter:{family:"WOUND",primaryPayload:"wound"},rupture:{family:"WOUND",primaryPayload:"wound"},deepCut:{family:"WOUND",primaryPayload:"wound"},reopening:{family:"WOUND",primaryPayload:"wound"},scar:{family:"WOUND",primaryPayload:"wound"},explosive:{family:"EXPLOSION",primaryPayload:"explosive"},highExplosive:{family:"EXPLOSION",primaryPayload:"explosive"},stickyCharge:{family:"EXPLOSION",primaryPayload:"explosive"},flatNose:{family:"IMPACT",primaryPayload:"actionShock"},reducedImpact:{family:"IMPACT",primaryPayload:"actionShock"},hammer:{family:"IMPACT",primaryPayload:"actionShock"},impactRelay:{family:"IMPACT",primaryPayload:"actionShock"},resonance:{family:"IMPACT",primaryPayload:"actionShock"},heavy:{family:"IMPACT",primaryPayload:"actionShock"},incendiary:{family:"BURN",primaryPayload:"burn"},highHeat:{family:"BURN",primaryPayload:"burn"},lowHeat:{family:"BURN",primaryPayload:"burn"},accelerant:{family:"BURN",primaryPayload:"burn"},ignition:{family:"BURN",primaryPayload:"burn"},kindling:{family:"BURN",primaryPayload:"firepower"},mimic:{family:"HEALTH",primaryPayload:"firepower"},alternator:{family:"HEALTH",primaryPayload:"firepower"},bridge:{family:"HEALTH",primaryPayload:"firepower"},afterimage:{family:"HEALTH",primaryPayload:"firepower"},opening:{family:"HEALTH",primaryPayload:"firepower"},finisher:{family:"HEALTH",primaryPayload:"firepower"},core:{family:"HEALTH",primaryPayload:"firepower"},crosslink:{family:"HEALTH",primaryPayload:"firepower"},mosaic:{family:"HEALTH",primaryPayload:"firepower"},focus:{family:"HEALTH",primaryPayload:"firepower"},lightLoad:{family:"HEALTH",primaryPayload:"firepower"},mirror:{family:"HEALTH",primaryPayload:"firepower"}},Xe=(n,e,t,i,s,r,a,o=0,c=0,l=1,d={})=>({...th[n],primaryEffects:[th[n].primaryPayload],category:d.rules?.some(u=>u.layer==="magazine")?"layout":d.rules?.length?"sequence":"direct",layers:["enemy",...new Set(d.rules?.map(u=>u.layer)??[])],rules:[],id:n,name:e,englishName:f1[n],shortName:t,role:i,rarity:"common",tags:s,color:r,cssColor:`#${r.toString(16).padStart(6,"0")}`,firepower:a,wound:o,explosive:0,burn:0,burnDamage:0,actionShock:c,recoil:l,...d}),Tt={ball:Xe("ball","표준탄","표준탄","기준 체력 피해",["health"],14206626,5,0,0,1,{supply:"infinite"}),hollowPoint:Xe("hollowPoint","중공탄","중공탄","현재 체력 10당 피해 +1, 최대 +3",["health"],16747681,3,0,0,1,{healthScale:{divisor:10,cap:3}}),lowRecoil:Xe("lowRecoil","저반동탄","저반동","기본 화력 3",["health"],10733262,3,0,0,0),plusP:Xe("plusP","고압탄","고압탄","높은 피해 · 반동 3",["health"],15310949,8,0,0,3),relay:Xe("relay","연계탄","연계탄","바로 다음 탄 화력 +4",["health"],13613550,2,0,0,0,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"firepower",mode:"add",amount:4}}]}),frangible:Xe("frangible","파쇄탄","파쇄","취약한 적에게 피해 +2",["health"],15833773,4,0,0,1,{vulnerableBonus:2}),suppression:Xe("suppression","제압탄","제압","충격으로 다음 행동이 중단될 적에게 피해 +3",["health"],9221324,3,0,0,1,{suppressedBonus:3}),execution:Xe("execution","처형탄","처형","체력 30% 이하 적에게 피해 +4",["health"],15104119,3,0,0,1,{execution:{percent:30,bonus:4}}),kickback:Xe("kickback","반동탄","반동탄","기본 화력 2",["health"],16168813,2,0,0,0),laceration:Xe("laceration","열상탄","열상","기본 화력 5 · 취약 대상 체력 피해 +100%",["health"],15038874,5,0,0,1,{vulnerableDamagePercentBonus:50}),retreat:Xe("retreat","후퇴탄","후퇴","현재 거리에서 사격 후 2m 후퇴",["health"],10274978,3,0,0,1,{moveAfter:2}),advance:Xe("advance","돌진탄","돌진탄","2m 전진한 거리에서 강한 사격",["health"],14982003,6,0,0,2,{moveBefore:-2}),wounding:Xe("wounding","절개탄","절개탄","피해 2 · 상처 +3 · 임계치 도달 시 취약",["wound"],14977961,2,3),serrated:Xe("serrated","톱니탄","톱니","피해 2 · 상처 +5 · 반동 3",["wound"],13593229,2,5,0,3),retreatCutter:Xe("retreatCutter","후퇴 절개탄","후퇴 절개","피해 1 · 상처 +2 · 사격 후 2m 후퇴",["wound"],10714012,1,2,0,1,{moveAfter:2}),rupture:Xe("rupture","파열탄","파열탄","이 탄으로 취약 발동 시 추가 피해 4",["wound"],13920653,2,3,0,1,{vulnerableTriggerDamage:4}),deepCut:Xe("deepCut","심부 절개탄","심부 절개","이 탄으로 취약 발동 시 지속시간 +1턴",["wound"],11823772,2,3,0,1,{vulnerableExtraTurns:1}),reopening:Xe("reopening","재개방탄","재개방탄","사격 시작 시 취약 상태인 표적에게 상처 +3",["wound"],15833275,2,3,0,1,{vulnerableWoundBonus:3}),scar:Xe("scar","흉터탄","흉터탄","이 탄으로 취약 발동 시 초과분에 더해 상처 최대 2 보존 · 임계치 미만 유지",["wound"],12226206,2,3,0,1,{woundRetention:2}),explosive:Xe("explosive","폭발탄","폭발탄","폭발 +2 · 충격 탄약 명중 시 전량 기폭",["explosive"],16753485,3,0,0,1,{explosive:2}),highExplosive:Xe("highExplosive","고폭탄","고폭탄","폭발 +3 · 높은 화력과 반동 · 충격 탄약으로 기폭",["explosive"],16740669,4,0,0,3,{explosive:3}),stickyCharge:Xe("stickyCharge","접착폭약탄","접착폭약탄","폭발 +4 · 낮은 화력 · 충격 탄약으로 기폭",["explosive"],16764259,1,0,0,2,{explosive:4}),flatNose:Xe("flatNose","평두탄","평두","충격 +4",["impact"],7399122,1,0,4),reducedImpact:Xe("reducedImpact","저충격탄","저충격탄","충격 +2 · 반동 없음",["impact"],11000015,1,0,2,0),hammer:Xe("hammer","강타탄","강타탄","충격 +6 · 반동 3",["impact"],4834483,1,0,6,3),impactRelay:Xe("impactRelay","연쇄충격탄","연쇄충격","바로 다음 탄 충격 +3 · 충격 없는 탄도 적용",["impact"],8635903,1,0,1,1,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"actionShock",mode:"add",amount:3}}]}),resonance:Xe("resonance","충격증폭탄","충격증폭탄","충격 +2 · 현재 충격 2당 추가 +1, 추가 최대 +4",["impact"],11319295,1,0,2,1,{shockScale:{divisor:2,cap:4}}),heavy:Xe("heavy","중량탄","중량","피해 3 · 충격 +2 · 반동 2",["impact","health"],13145599,3,0,2,2,{primaryEffects:["firepower","actionShock"]}),incendiary:Xe("incendiary","소이탄","소이탄","일반 화상 피해",["burn"],16750927,3,0,0,1,{burn:8,burnDamage:2}),highHeat:Xe("highHeat","고열탄","고열탄","고반동 강한 화상 피해",["burn"],16737086,2,0,0,3,{rarity:"uncommon",burn:12,burnDamage:3}),lowHeat:Xe("lowHeat","저열탄","저열탄","저반동 약한 화상 피해",["burn"],16761981,2,0,0,0,{burn:4,burnDamage:1}),accelerant:Xe("accelerant","연소촉진탄","연소촉진","바로 다음 탄 화상 축적 +50% · 소수점 버림",["burn"],15382622,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"burn",mode:"percent",amount:50}}]}),ignition:Xe("ignition","점화탄","점화탄","낮은 피해, 누적 화상이 높을수록 강한 화상 피해",["burn"],16091223,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,burnScalePercent:50}),kindling:Xe("kindling","발화탄","발화탄","점화 상태 추가 피해",["burn"],16765048,3,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,ignitedBonus:3}),mimic:Xe("mimic","복사탄","복사탄","직전 탄의 계산된 주효과를 100% 복사 · 첫 발은 효과 없음",["health"],13087214,0,0,0,1,{rarity:"uncommon",rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"copyPrevious",percent:100}}]}),alternator:Xe("alternator","교차탄","교차탄","직전 탄과 다른 계열이면 화력 +4",["health"],9551836,2,0,0,1,{rules:[{layer:"ammo",condition:{type:"previousFamily",relation:"different"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),bridge:Xe("bridge","매개탄","매개탄","직전·다음 탄의 계열이 다르면 다음 탄 주효과 +50% · 소수점 버림",["health"],11385817,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"bridgeDifferent"},action:{type:"next",target:"primary",mode:"percent",amount:50}}]}),afterimage:Xe("afterimage","잔향탄","잔향탄","화력 1 + 직전 탄 주효과 50% 재발동 · 소수점 버림",["health"],11904713,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"replayPrevious",percent:50}}]}),opening:Xe("opening","초탄","초탄","첫 장전 칸이면 화력 +3",["health"],15454101,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"first"},action:{type:"self",target:"primary",mode:"add",amount:3}}]}),finisher:Xe("finisher","종결탄","종결탄","마지막 장전 칸이면 화력 +4",["health"],15314574,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"last"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),core:Xe("core","중심탄","중심탄","첫·마지막 장전 칸이 아니면 화력 +2",["health"],13551781,4,0,0,1,{rules:[{layer:"magazine",condition:{type:"interior"},action:{type:"self",target:"primary",mode:"add",amount:2}}]}),crosslink:Xe("crosslink","교차배열탄","교차배열","양옆 장전 탄의 계열이 다르면 화력 +4",["health"],9360063,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"adjacentDifferent"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),mosaic:Xe("mosaic","혼합탄","혼합탄","장전 계열 수 −1만큼 화력 증가 · 최대 +4",["health"],13673683,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"familyDiversity"},scaleBy:"extraFamilies",action:{type:"self",target:"primary",mode:"add",amount:1}}]}),focus:Xe("focus","집중탄","집중탄","모든 장전 탄이 같은 계열이면 화력 +4",["health"],11452129,2,0,0,1,{rules:[{layer:"magazine",condition:{type:"monoFamily"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),lightLoad:Xe("lightLoad","경량장전탄","경량장전","빈 칸마다 화력 +2 · 장탄수를 줄일수록 강화",["health"],12112828,4,0,0,0,{rules:[{layer:"magazine",condition:{type:"emptySlots"},scaleBy:"emptySlots",action:{type:"self",target:"primary",mode:"add",amount:2}}]}),mirror:Xe("mirror","대칭탄","대칭탄","장전 순서 반대편 탄이 같은 계열이면 화력 +3 · 자기 자신 제외",["health"],11194074,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"symmetricSame"},action:{type:"self",target:"primary",mode:"add",amount:3}}]})},yf={muted:!1,volume:.65},p1=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:yf.volume));class m1{context;masterGain;preferences={...yf};active=!0;activityRevision=0;unavailable=!1;prepare(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();e&&this.resumeContext(e)}setPreferences(e){this.preferences={muted:e.muted,volume:p1(e.volume)},this.applyMasterGain()}setActive(e){this.active=e;const t=++this.activityRevision,i=this.context;i&&(e?!this.preferences.muted&&this.preferences.volume>0&&this.resumeContext(i):(this.applyMasterGain(!0),i.state==="running"&&i.suspend().then(()=>{this.active&&t!==this.activityRevision&&this.resumeContext(i)}).catch(()=>{})))}insertRound(e,t){this.tone(430+Tt[e].wound*16+t*18,.045,.045,"square"),this.tone(180,.028,.025,"triangle",.022)}magazineSeat(){this.noise(.055,.05,760),this.tone(145,.07,.08,"square"),this.tone(520,.035,.035,"triangle",.045)}magazineRelease(){this.tone(185,.04,.05,"square"),this.noise(.075,.035,620,.025)}slidePull(){this.noise(.13,.035,980),this.tone(165,.1,.04,"sawtooth")}slideRelease(){this.noise(.045,.06,1250),this.tone(245,.055,.075,"square"),this.tone(720,.025,.028,"triangle",.025)}shot(e){const t=Tt[e];this.noise(t.recoil>=3?.16:.12,t.recoil>=3?.16:.135,t.actionShock>0?1800:1250),this.tone(108-t.recoil*10,.11,.09,"sawtooth"),t.actionShock>0&&this.tone(880,.055,.025,"sine",.015)}explosion(){this.noise(.3,.18,550),this.tone(70,.24,.12,"sine")}impact(e){Tt[e].recoil>=3?(this.noise(.09,.065,2100),this.tone(285,.06,.035,"square")):this.tone(Tt[e].actionShock>0?390:310,.045,.035,"triangle")}growl(){this.tone(72,.18,.024,"sawtooth")}death(){this.noise(.24,.04,480),this.tone(105,.35,.045,"sawtooth"),this.tone(62,.42,.035,"square",.13)}getContext(){if(!(this.unavailable||typeof AudioContext>"u"))try{return this.context??=new AudioContext,this.masterGain||(this.masterGain=this.context.createGain(),this.masterGain.connect(this.context.destination)),this.applyMasterGain(!0),this.context}catch{this.unavailable=!0;return}}tone(e,t,i,s,r=0){const a=this.getPlayableContext();if(!a)return;const o=a.currentTime+r,c=a.createOscillator(),l=a.createGain();c.type=s,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(40,e*.72),o+t),l.gain.setValueAtTime(Math.max(i,.001),o),l.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(l).connect(this.masterGain),c.start(o),c.stop(o+t)}noise(e,t,i,s=0){const r=this.getPlayableContext();if(!r)return;const a=Math.max(1,Math.floor(r.sampleRate*e)),o=r.createBuffer(1,a,r.sampleRate),c=o.getChannelData(0);for(let f=0;f<a;f+=1)c[f]=(Math.random()*2-1)*Math.pow(1-f/a,2.4);const l=r.createBufferSource(),d=r.createBiquadFilter(),u=r.createGain();d.type="lowpass",d.frequency.value=i,u.gain.value=t,l.buffer=o,l.connect(d).connect(u).connect(this.masterGain),l.start(r.currentTime+s)}getPlayableContext(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();if(!(!e||e.state!=="running"))return e}applyMasterGain(e=!1){if(!this.masterGain||!this.context)return;const t=this.active&&!this.preferences.muted?this.preferences.volume:0,i=this.context.currentTime;this.masterGain.gain.cancelScheduledValues(i),e?this.masterGain.gain.setValueAtTime(t,i):this.masterGain.gain.setTargetAtTime(t,i,.025)}resumeContext(e){!this.active||this.preferences.muted||this.preferences.volume===0||e.state!=="suspended"||e.resume().then(()=>this.applyMasterGain()).catch(()=>{})}}const g1=.5,v1=2,_1={speed:1},x1=n=>Math.min(v1,Math.max(g1,Number.isFinite(n)?n:_1.speed)),vt={weaponReloadTransition:280,magazinePresent:210,roundInsert:210,roundSettle:55,magazineInspectMove:240,magazineInspectHold:560,magazineApproach:360,magazineSeat:210,magazineSeatingPause:90,slidePull:180,slideHold:65,slideRelease:135,chamberCheckMove:150,chamberCheckHold:105,chamberCheckReturn:170,roughAim:280,preciseAim:220,shotTravel:185,shotSettle:120,reacquireBase:170,reacquirePerRecoil:45,hitReaction:145,impact:170,magazineRelease:95,magazineDiscard:360,advance:600,death:650,spawn:480},fi={magazineApproachDistance:.72,slideTravel:.34,chamberCheckSlideTravel:.04,weaponRecoil:.19,cameraShake:.032,hitLean:.11},Zt={smokePoolSize:6,smokeLifetime:900,smokeInitialScale:.15,smokeExpansion:1.05,smokeInitialOpacity:.5,smokeFadeDelay:.2,smokeMuzzleOffset:.16,smokeForwardSpeed:.42,smokeUpSpeed:.38,smokeOutwardSpeed:.16,casingPoolSize:6,casingLifetime:950,casingScale:.78,casingGravity:2.8,casingUpSpeed:1.05,casingOutwardSpeed:1.2},y1={interpolationSpeed:9,tintColor:16738120,emissiveColor:16730140,maxEmissiveIntensity:1.1,stops:[[0,0,0],[25,.22,.08],[50,.4,.23],[100,.64,.56],[150,.8,1]]},M1=n=>{if(!Number.isFinite(n)||n<0)throw new Error("재조준 시간에는 0 이상의 연출 강도이 필요합니다.");return Math.round(vt.reacquireBase+n*vt.reacquirePerRecoil)},Hs={portraitMaxWidth:600,portraitMinAspectRatio:1.2,tabletPortraitMaxWidth:900,tabletLandscapeMaxWidth:1220,tabletLandscapeMinHeight:650,compactLandscapeMaxHeight:500},Mf=(n,e)=>{const t=Math.max(n,1),i=Math.max(e,1),s=t>i;return t<=Hs.portraitMaxWidth&&i/t>=Hs.portraitMinAspectRatio?"portrait":i<=Hs.compactLandscapeMaxHeight&&s?"compact-landscape":!s&&t<=Hs.tabletPortraitMaxWidth?"tablet-portrait":s&&t<=Hs.tabletLandscapeMaxWidth&&i>=Hs.tabletLandscapeMinHeight?"tablet-landscape":"desktop"},b1=()=>({width:window.visualViewport?.width??window.innerWidth,height:window.visualViewport?.height??window.innerHeight}),bf={weaponRest:{x:.66,y:.92},weaponInsertion:{x:.65,y:.92},weaponAim:{x:.66,y:.92},magazineLoad:{x:.32,y:.92},magazineInspect:{x:.35,y:.92}},S1=(n,e,t)=>{const i=t.x*2-1,s=1-t.y*2,r=new yt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,a=r[0]-i*r[3],o=r[4]-i*r[7],c=(r[8]-i*r[11])*n.z+r[12]-i*r[15],l=r[1]-s*r[3],d=r[5]-s*r[7],u=(r[9]-s*r[11])*n.z+r[13]-s*r[15],f=a*d-l*o;return Math.abs(f)<Number.EPSILON||(n.x=(-c*d+o*u)/f,n.y=(-a*u+c*l)/f),n},w1=(n,e,t,i,s,r=bf)=>{const a=(h,g,v,m,p)=>{const _=m.clone().multiplyScalar(v).applyQuaternion(g).add(h),y=S1(_.clone(),e,p);h.add(y.sub(_))},o=new rt().setFromEuler(new At(-.02,-.04,-.08)),c=new rt().setFromEuler(new At(-.02,-.04,-.08)),l=new rt().setFromEuler(new At(-.04,.02,-.12)),d=new rt().setFromEuler(new At(.015,-.08,.035)),u=n.pistolScale*n.insertionScaleFactor;a(n.weaponRest,o,n.pistolScale,t,r.weaponRest),a(n.weaponInsertion,c,u,t,r.weaponInsertion);let f=Cc(n.weaponAim,s);return a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),f=Cc(n.weaponAim,s),a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),a(n.magazineLoad,l,n.magazineScale,i,r.magazineLoad),a(n.magazineInspect,d,n.magazineScale,i,r.magazineInspect),n},nh=(n,e,t)=>{const i=n>=900&&n<=1220&&e>=420&&e<=620,s=t??(n<=600?"portrait":i?"tablet-landscape":Mf(n,e));return s==="portrait"?{mode:s,weaponRest:new P(.5,1.65,3.72),weaponInsertion:new P(.58,1.82,3.48),weaponAim:new P(.82,1.55,3.62),magazineLoad:new P(-.56,2.08,4.04),magazineInspect:new P(-.48,2.3,3.98),pistolScale:.5,magazineScale:.72,cartridgeScale:.88,insertionScaleFactor:.85,cameraFov:48,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.55,-4.4)}:s==="tablet-portrait"?{mode:s,weaponRest:new P(.78,1.38,3.65),weaponInsertion:new P(.82,1.58,3.42),weaponAim:new P(.98,1.16,3.52),magazineLoad:new P(-.88,1.72,4.04),magazineInspect:new P(-.72,1.86,3.98),pistolScale:.68,magazineScale:.86,cartridgeScale:.96,insertionScaleFactor:.82,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.48,-4.4)}:s==="compact-landscape"?{mode:s,weaponRest:new P(1,1.12,3.65),weaponInsertion:new P(.92,1.4,3.38),weaponAim:new P(1,1.12,3.58),magazineLoad:new P(-.72,2.18,4.04),magazineInspect:new P(-.58,2.32,3.98),pistolScale:.82,magazineScale:.82,cartridgeScale:1.04,insertionScaleFactor:.78,cameraFov:46,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}:s==="tablet-landscape"?{mode:s,weaponRest:new P(1.05,.78,3.45),weaponInsertion:new P(1.18,1.12,3.22),weaponAim:new P(1.12,.84,3.4),magazineLoad:new P(-1.28,1.12,4.04),magazineInspect:new P(-1.05,1.27,3.98),pistolScale:.84,magazineScale:.92,cartridgeScale:1.04,insertionScaleFactor:.84,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.36,-4.4)}:{mode:s,weaponRest:new P(1.05,1.55,3.62),weaponInsertion:new P(.95,1.45,3.35),weaponAim:new P(1.15,.95,3.56),magazineLoad:new P(-1.08,1.5,4.04),magazineInspect:new P(-.88,1.62,3.98),pistolScale:.78,magazineScale:1,cartridgeScale:1.12,insertionScaleFactor:.85,cameraFov:43,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}},En=(n,e,t=e.weaponAim)=>n.set(ot.clamp(n.x,Math.min(e.weaponRest.x,t.x)-.18,Math.max(e.weaponRest.x,t.x)+.18),ot.clamp(n.y,Math.min(e.weaponRest.y,t.y)-.3,Math.max(e.weaponRest.y,t.y)+.3),ot.clamp(n.z,Math.min(e.weaponRest.z,t.z)-.35,Math.max(e.weaponRest.z,t.z)+.35)),Cc=(n,e)=>{const t=e.clone().sub(n).normalize(),i=Math.abs(t.y)>.98?new P(0,0,1):new P(0,1,0),s=t.clone().cross(i).normalize(),r=s.clone().cross(t).normalize(),a=new yt().makeBasis(t,r,s);return new rt().setFromRotationMatrix(a)},qe=(n,e,t=!0)=>{const i=new nt(n,e);return i.castShadow=t,i},E1=()=>{const n=new lt;n.name="pistolRoot",n.userData.weapon="P220";const e=new wt;e.name="pistolStageAnchor",e.position.set(-.46,-.92,0),n.add(e);const t=new lt,i=new at({color:3159607,roughness:.45,metalness:.66}),s=new at({color:8687758,roughness:.27,metalness:.82}),r=new at({color:1054228,roughness:.34,metalness:.72}),a=new at({color:1185814,roughness:.87,metalness:.05}),o=qe(new ht(1.28,.24,.42),i);o.position.set(.18,.22,0),n.add(o);const c=qe(new ht(.58,.2,.38),i);c.position.set(.7,.06,0),n.add(c);for(let F=0;F<3;F+=1){const z=qe(new ht(.065,.06,.42),r);z.position.set(.54+F*.16,-.065,0),n.add(z)}const l=qe(new ht(.12,.19,.12),r);l.position.set(-.66,.53,0),l.rotation.z=-.35,n.add(l);for(const F of[-.24,.24]){const z=qe(new ht(.22,.045,.04),r);z.position.set(-.24,.25,F),n.add(z)}const d=new lt;d.name="pistolGrip",d.position.set(-.28,.08,0),d.rotation.z=-.18;const u=.98,f=qe(new ht(.48,u,.4),a);f.name="pistolGripBody",f.position.y=-.48,d.add(f);for(const F of[-.211,.211]){const z=qe(new ht(.34,.72,.025),i,!1);z.position.set(-.015,-.48,F),d.add(z);for(let O=0;O<5;O+=1){const X=qe(new ht(.26,.016,.018),r,!1);X.position.set(-.015,-.73+O*.12,F+Math.sign(F)*.018),d.add(X)}}const h=new wt;h.name="magazineSeatAnchor",h.position.set(0,.32,0),d.add(h),n.add(d);const g=qe(new Hi(.24,.035,7,18,Math.PI*1.16),i);g.position.set(.28,-.04,0),g.rotation.set(0,0,Math.PI*.95),n.add(g);const v=qe(new Hi(.095,.024,6,12,Math.PI*.72),r);v.position.set(.22,-.04,0),v.rotation.set(0,0,-.2),n.add(v);const m=new ef;m.moveTo(-.79,-.185),m.lineTo(.79,-.185),m.lineTo(.79,.09),m.lineTo(.65,.185),m.lineTo(-.69,.185),m.lineTo(-.79,.08),m.closePath();const p=new cd(m,{depth:.4,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1});p.translate(0,0,-.2);const _=qe(p,s);_.position.set(.2,.48,0),t.add(_);const y=qe(new ht(1.28,.08,.32),s);y.position.set(.07,.69,0),t.add(y);const x=qe(new ht(.46,.012,.31),r,!1);x.name="chamberWindow",x.position.set(.23,.742,.04),t.add(x);for(const F of[-.126,.206]){const z=qe(new ht(.47,.018,.018),s,!1);z.position.set(.23,.749,F),t.add(z)}const M=new wt;M.name="chamberRoundSeat",M.position.set(.23,.752,.05),n.add(M);const w=new wt;w.name="ejectionPort",w.position.set(.23,.67,.25),t.add(w);for(let F=0;F<5;F+=1){const z=qe(new ht(.025,.24,.475),r,!1);z.position.set(-.42+F*.07,.48,0),z.rotation.z=-.15,t.add(z)}const R=qe(new ht(.08,.1,.08),r);R.position.set(.88,.77,0);const T=qe(new ht(.12,.1,.26),r);T.position.set(-.53,.77,0),t.add(R,T),n.add(t);const b=qe(new sn(.095,.095,1.4,16),r);b.rotation.z=Math.PI/2,b.position.set(.36,.48,0),n.add(b);const S=qe(new Hi(.098,.026,8,16),s);S.position.set(1.01,.48,0),S.rotation.y=Math.PI/2,n.add(S);const A=new wt;A.name="muzzle",A.position.set(1.13,.48,0),n.add(A);const D={barrel:new lt,muzzle:new lt,magazine:new lt,optic:new lt,rail:new lt,grip:new lt};return D.barrel.name="attachmentSocketBarrel",D.barrel.position.set(.83,.48,0),D.muzzle.name="attachmentSocketMuzzle",D.muzzle.position.set(1.08,.48,0),D.magazine.name="attachmentSocketMagazine",D.magazine.position.set(0,-.99,0),D.optic.name="attachmentSocketOptic",D.optic.position.set(-.29,.74,0),D.rail.name="attachmentSocketRail",D.rail.position.set(.68,-.18,0),D.grip.name="attachmentSocketGrip",D.grip.position.set(0,-.48,0),n.add(D.barrel,D.muzzle,D.rail),t.add(D.optic),d.add(D.magazine,D.grip),{root:n,materials:[i,s,r,a],stageAnchor:e,grip:d,gripBody:f,slide:t,muzzle:A,magazineSeatAnchor:h,ejectionPort:w,chamberRoundSeat:M,attachmentSockets:D}},T1=n=>{const e=new lt;e.name=`attachment-${n}`;const t=wi[n],i=t.rarity==="advanced",s=new at({color:1581088,roughness:.45,metalness:.65}),r=new at({color:8227207,roughness:.3,metalness:.8}),a=new at({color:198149,roughness:1}),o=new at({color:12446034,emissive:7646229,emissiveIntensity:.6}),c=(l,d,u,f,h,g,v=s)=>{const m=qe(new ht(l,d,u),v);return m.position.set(f,h,g),e.add(m),m};if(t.slot==="barrel"){const l=qe(new sn(.105,.105,.45,16),r);l.rotation.z=Math.PI/2,l.position.x=.15,e.add(l)}else if(t.slot==="muzzle"){const l=i?.38:.23;c(l,.26,.33,l/2,0,0,r);const d=qe(new Wr(.092,16),a);d.rotation.y=Math.PI/2,d.position.x=l+.001,e.add(d);for(let u=0;u<(i?2:1);u+=1){const f=.1+u*.16;c(.075,.015,.23,f,.133,0,a);for(const h of[-1,1])c(.075,.09,.012,f,.035,h*.17,a)}}else if(t.slot==="magazine"){const l=t.modifiers.find(f=>f.kind==="capacity"||f.kind==="openingCapacity")?.value??0,d=l>0,u=d?.32:l<0?.12:.19;if(c(.48,u,.38,0,-u/2,0,d?r:s),c(.54,.055,.42,0,-u,0),d)for(const f of[-1,1])c(.06,.17,.009,0,-.15,f*.196,a)}else if(t.slot==="optic"&&n!=="pistolScope")c(.12,.04,.17,1.17,.02,0),c(.075,.12,.09,1.17,.08,0,o);else if(n==="pistolScope"){c(.36,.055,.32,0,.025,0);for(const l of[-1,1])c(.09,.27,.038,.025,.18,l*.15,r);c(.09,.04,.34,.025,.32,0,r),c(.016,.23,.26,.025,.18,0,new at({color:7789256,transparent:!0,opacity:.36,metalness:.1,roughness:.1})),c(.08,.007,.018,.025,.19,0,o),c(.1,.09,.07,-.05,.085,.18)}else if(t.slot==="rail"){if(c(i?.44:.32,i?.23:.14,i?.31:.22,0,-.02,0),n!=="tacticalLight"&&!n.endsWith("Flashlight")){const l=qe(new Wr(.035,12),new zt({color:15880266}));l.rotation.y=Math.PI/2,l.position.set(i?.225:.165,-.04,i?.09:0),e.add(l)}if(n!=="laserSight"&&n!=="highPowerLaserSight"){const l=qe(new sn(.075,.075,.09,12),r);l.rotation.z=Math.PI/2,l.position.set(.23,-.02,-.055),e.add(l);const d=qe(new Wr(.059,12),new zt({color:15330507}));d.rotation.y=Math.PI/2,d.position.set(.28,-.02,-.055),e.add(d)}}else if(t.slot==="grip"){const l=new at({color:i?8485217:3160885,roughness:.95,metalness:0});for(const d of[-1,1]){c(.38,.77,.035,-.015,0,d*.236,l);for(let u=0;u<7;u+=1){const f=c(.29,.014,.01,-.015,-.3+u*.1,d*.26);i&&(f.rotation.z=.35,c(.29,.014,.01,-.015,-.3+u*.1,d*.263).rotation.z=-.35)}for(const u of[-.3,.3]){const f=qe(new sn(.025,.025,.015,8),r);f.rotation.x=Math.PI/2,f.position.set(-.015,u,d*.275),e.add(f)}}}return e},A1=()=>{const n=new lt;n.name="magazineRoot";const e=new wt;e.name="magazineStageAnchor",e.position.set(0,-.7,0),n.add(e);const t=new wt,i=new lt,s=[],r=new at({color:3160374,roughness:.42,metalness:.7}),a=new at({color:1120021,roughness:.5,metalness:.62}),o=new at({color:593164,roughness:.7,metalness:.45}),c=1.08,l=qe(new ht(.46,c,.34),r);l.name="magazineBody",l.position.y=-.02,n.add(l),t.name="magazineInsertAnchor",t.position.set(0,.655,0),n.add(t);const d=qe(new ht(.3,.89,.018),a,!1);d.position.set(0,-.02,.18),n.add(d);for(let m=0;m<6;m+=1){const p=.35-m*.14,_=qe(new ps(.045,.09,4,8),o,!1);_.scale.set(1,1,.22),_.position.set(0,p,.205);const y=qe(new ps(.027,.058,4,8),new at({color:16777215,roughness:.32,metalness:.2,emissive:1118481}),!1);y.scale.set(1,1,.2),y.position.set(0,p,.224),y.visible=!1,s.push(y),i.add(_,y)}const u=qe(new ht(.18,.12,.36),a);u.position.set(-.14,.58,0),u.rotation.z=-.18;const f=u.clone();f.position.x=.14,f.rotation.z=.18;const h=qe(new ht(.56,.13,.42),a);h.name="magazineBasePlate",h.position.y=-.61;const g=qe(new ht(.4,.025,.32),r,!1);g.position.y=-.69;const v=new lt;return v.name="magazineFeedEnd",v.add(u,f),n.add(i,v,h,g),{root:n,stageAnchor:e,body:l,feedEnd:v,basePlate:h,magazineInsertAnchor:t,roundDisplay:i,witnessRounds:s}},Sf=()=>{const n=new lt,e=new at({color:7374179,roughness:.94,emissive:528650}),t=new at({color:4545347,roughness:1}),i=new at({color:3163196,roughness:1}),s=new at({color:1383449,roughness:1}),r=new at({color:9612107,roughness:.8,emissive:1384454,emissiveIntensity:.2}),a=qe(new ht(.68,.38,.43),s);a.position.y=.12,n.add(a);const o=qe(new ps(.48,.78,6,10),i);o.name="body",o.position.y=.85,o.scale.set(1,1,.7),n.add(o);const c=qe(new ht(.52,.18,.025),r,!1);c.position.set(.08,.88,.36),c.rotation.z=-.15,n.add(c);const l=new lt;l.position.set(.08,1.69,.03),l.rotation.z=-.08;const d=qe(new xs(.4,1),e);d.scale.set(.86,1.08,.9),l.add(d);const u=qe(new ht(.31,.19,.31),t);u.position.set(.02,-.28,.06),l.add(u);const f=new zt({color:13303642});for(const y of[-.13,.13]){const x=qe(new vi(.035,6,5),f,!1);x.position.set(y,.06,.35),l.add(x)}n.add(l);const h=(y,x)=>{const M=new lt;M.position.set(y*(x?.5:.24),x?1.18:.04,0);const w=qe(new ps(x?.12:.16,x?.58:.68,5,7),x?e:s);w.position.y=x?-.38:-.46,w.rotation.z=x?y*.1:0,M.add(w);const R=qe(new ps(x?.105:.14,x?.52:.62,5,7),x?t:s);return R.position.set(x?y*.08:0,x?-.84:-.97,x?.12:0),R.rotation.z=x?y*-.18:0,M.add(R),M},g=h(-1,!0),v=h(1,!0);g.rotation.x=.9,v.rotation.x=1.05;const m=h(-1,!1),p=h(1,!1);n.add(g,v,m,p);const _=qe(new Hi(.58,.035,7,28),new zt({color:16738632,transparent:!0,opacity:.82}),!1);return _.name="specialThreatHalo",_.position.set(.08,1.72,-.18),_.visible=!1,n.add(_),{root:n,torso:o,head:l,leftArm:g,rightArm:v,leftLeg:m,rightLeg:p,threatHalo:_}},ih=(n,e=1)=>{const t=new lt;t.scale.setScalar(e);const i=new at({color:13215062,roughness:.32,metalness:.78}),s=Tt[n],r=new at({color:s.color,roughness:.4,metalness:.26,emissive:s.color,emissiveIntensity:s.wound>0?.15:.05}),a=qe(new sn(.055,.058,.27,10),i),o=qe(new sn(.064,.064,.025,10),i);o.position.y=-.145;const c=qe(new ad(.055,.14,10),r);c.position.y=.205,t.add(a,o,c);const l=Object.fromEntries(Object.keys(Tt).map((d,u)=>[d,u%4]));for(let d=0;d<l[n];d+=1){const u=qe(new Hi(.059,.008,5,10),r,!1);u.rotation.x=Math.PI/2,u.position.y=.09-d*.045,t.add(u)}return t.userData.ammoType=n,t},{stops:ro,interpolationSpeed:R1,tintColor:C1,emissiveColor:P1,maxEmissiveIntensity:L1}=y1,I1=ro.at(-1)[0];class D1{surfaces;glow=new et(P1);target=0;displayed=0;constructor(e){this.surfaces=e.map(t=>{const{color:i,emissive:s,emissiveIntensity:r}=t,a=Math.max(i.r,i.g,i.b);return{material:t,color:i.clone(),emissive:s.clone(),emissiveIntensity:r,tint:new et(C1).multiplyScalar(.12+a),glowStrength:.32+a}})}setHeat(e,t=!1){this.target=Math.min(e,I1),t&&this.apply(this.target)}update(e){if(this.displayed===this.target)return;const t=ot.damp(this.displayed,this.target,R1,e);this.apply(Math.abs(t-this.target)<.001?this.target:t)}apply(e){if(this.displayed=e,e===0){for(const{material:f,color:h,emissive:g,emissiveIntensity:v}of this.surfaces)f.color.copy(h),f.emissive.copy(g),f.emissiveIntensity=v;return}const t=ro.findIndex(f=>e<=f[0]),[i,s,r]=ro[t-1],[a,o,c]=ro[t],l=(e-i)/(a-i),d=ot.lerp(s,o,l),u=ot.lerp(r,c,l)*L1;for(const{material:f,color:h,emissive:g,emissiveIntensity:v,tint:m,glowStrength:p}of this.surfaces){f.color.copy(h).lerp(m,d);const _=u*p;f.emissive.setRGB(g.r*v+this.glow.r*_,g.g*v+this.glow.g*_,g.b*v+this.glow.b*_),f.emissiveIntensity=1}}}const N1={remnant:[5268814,12297339,12445787],pouncer:[7690060,13868402,16755801],rambeast:[5333355,12238001,7463146],burstSac:[7487812,14975586,16759366],artillery:[3624784,10136442,11990137],broodmother:[4800344,12031128,16755350],colossus:[4147788,13157283,14917202]};function U1(n,e){const t=new lt,i=[],s=[],[r,a,o]=N1[n],c=new at({color:r,roughness:.81,flatShading:!0}),l=new at({color:3355705,roughness:.9,flatShading:!0}),d=new at({color:a,roughness:.6,flatShading:!0}),u=new at({color:o,emissive:o,emissiveIntensity:.32,roughness:.53}),f=new zt({color:o}),h=new xs(1,1),g=new ht,v=[c,l,d,u,f],m=new Set([h,g]);function p(A,D,U,F,z=t){m.add(A);const O=new nt(A,D);return O.position.set(...U),O.scale.set(...F),O.castShadow=!0,z.add(O),O}function _(A,D,U=c,F=t){return p(h,U,A,D,F)}function y(A,D,U,F,z,O=t){const X=new P(...A),G=new P(...D),ie=G.clone().sub(X),ce=p(new sn(F,U,ie.length(),6),z,A,[1,1,1],O);return ce.position.lerp(G,.5),ce.quaternion.setFromUnitVectors(new P(0,1,0),ie.normalize()),ce}function x(A,D,U,F,z,O=0){for(const[X,G]of A.entries())for(const ie of[-1,1]){const ce=new lt;t.add(ce),i.push(ce),ce.position.set(ie*D,F,G);const Z=X%2===0?.19:-.18,te=[ie*U*.7,O-F*.32,Z],Q=[ie*U,.04-F,Z+.12];y([0,0,0],te,z,z*.7,c,ce),_(te,[z,z,z],d,ce),y(te,Q,z*.7,z*.28,l,ce),_(Q,[z*.8,.07,z*1.3],d,ce)}}function M(A,D,U){_([0,A,D],[U,U*.7,U*.88],c);for(const F of[-1,1])_([F*U*.59,A+U*.13,D+U*.7],[U*.17,.045,.05],f)}function w(A,D,U){const F=p(g,d,A,D);return F.rotation.z=U,s.push(F),F}let R=1,T=.68;if(n==="remnant"){const A=Sf();e&&A.torso.material.color.setHex(8885110),A.root.scale.setScalar(.7),A.root.position.y=.94,t.add(A.root),i.push(A.leftLeg,A.rightLeg),R=1.49,T=.51}else if(n==="pouncer"){_([0,.64,-.17],[.35,.29,.88]),_([0,.67,-.71],[.39,.37,.46]),x([-.6,.47],.19,.46,.63,.14),M(.61,.72,.3),y([0,.74,-.8],[0,.97,-1.44],.14,.025,c);for(const A of[-.48,-.18,.12])y([0,.88,A],[0,1.08,A-.16],.1,.015,d);R=.7}else if(n==="rambeast"){_([0,.92,-.33],[.57,.53,.9]),_([0,1.13,.4],[.73,.7,.65]),x([-.57,.48],.32,.39,.9,.22),M(.92,.94,.52),w([0,1.1,1.25],[.85,.56,.22],0).rotation.x=-.33;for(const A of[-1,1])w([A*.46,1.55,.45],[.42,.19,.78],-A*.38);T=.89}else if(n==="burstSac"){_([0,.91,0],[.65,.79,.61],u);for(const A of[-1,1])_([A*.44,.78,.03],[.29,.61,.44],c),_([A*.29,1.36,.19],[.18,.29,.19],d);x([-.27,.3],.26,.33,.48,.13),M(.5,.5,.25),R=.96}else if(n==="artillery"){_([0,.49,-.05],[.65,.47,.77]),x([-.42,.39],.37,.45,.49,.18);const A=new lt;A.position.set(0,.7,.13),A.rotation.x=.58,t.add(A),y([0,-.17,0],[0,.94,0],.21,.54,d,A),p(new sn(.465,.465,.024,12),l,[0,.956,0],[1,1,1],A),_([0,.974,0],[.24,.02,.24],u,A);for(const D of[-1,1])_([D*.52,.63,-.08],[.22,.26,.39],u);R=1.08,T=.9}else if(n==="broodmother"){_([0,1.29,-.3],[.63,.72,.91]),_([0,1.25,.46],[.46,.41,.59]),x([-.67,-.11,.47],.36,.79,1.3,.14,.56);for(const[A,D]of[[-.4,-.46],[.39,-.46],[0,-.83]])_([A,.91,D],[.26,.43,.27],d),_([A,.8,D+.17],[.16,.19,.12],u);M(1.08,.89,.3),R=1.37,T=1.28}else{_([0,1.53,-.16],[1.19,.79,1.42]),_([0,1.67,.62],[1.04,.82,.81]),x([-.9,-.04,.78],.69,.63,1.47,.32,.15);for(const A of[-.88,-.16,.56])for(const D of[-1,1])w([D*.78,2.01,A],[.78,.35,.58],-D*.42);w([0,2.41,-.03],[.7,.35,1.48],.02),M(1.48,1.31,.6),w([0,1.82,1.52],[.88,.35,.48],0),R=1.74,T=1.51}const b=e?.69:n==="colossus"?1.24:1;t.scale.setScalar(b);const S=new lt;return S.add(t),{root:S,rig:t,limbs:i,plates:s,organ:u,aimHeight:R*b,radius:T*b,bodyScale:b,dispose(){const A=new Set(v);S.traverse(D=>{if(D instanceof nt){m.add(D.geometry);for(const U of Array.isArray(D.material)?D.material:[D.material])A.add(U)}}),m.forEach(D=>D.dispose()),A.forEach(D=>D.dispose()),S.removeFromParent()}}}const kt=-.68,Vs=5,Pr=9.8,Gs=1.35;function sh(n){n.removeFromParent(),n.geometry.dispose(),n.material.dispose()}class F1{root=new lt;arena=new lt;actors=new Map;effects=[];bounds={halfWidth:8,depth:16};selected=null;fresh=!0;time=0;constructor(){this.root.add(this.arena),this.buildRange()}buildRange(){const e=new at({color:5596011,roughness:.96}),t=new at({color:4543578,roughness:.86}),i=new at({color:2700600,metalness:.38,roughness:.7}),s=new at({color:1515811,metalness:.24,roughness:.82}),r=new at({color:12295506,roughness:.9}),a=new zt({color:12442576}),o=new zt({color:16759130}),c=new ht,l=(h,g,v)=>{const m=new nt(c,v);return m.position.set(...g),m.scale.set(...h),m.receiveShadow=!0,this.arena.add(m),m},d=Gs-Pr,u=(Gs+d)/2;l([35,.15,34],[0,kt-.13,u],s),l([Vs*2+.26,.09,Pr+.25],[0,kt-.045,u],t);for(const h of[-1,1]){const g=h*(Vs+.18);l([.22,.3,Pr+.55],[g,kt+.09,u],e),l([.068,.015,Pr],[h*(Vs-.05),kt+.008,u],r),l([.4,4.4,15],[g+h*.58,kt+2,u-.3],e);for(let v=0;v<4;v++){const m=d+1+v*2.7;l([.23,4.5,.23],[g+h*.33,kt+2.1,m],i),l([.09,.08,1.5],[g+h*.37,kt+.62,m+.85],a)}}l([18,6.1,.36],[0,kt+2.85,d-.85],e);for(const h of[-1,1]){l([1.7,3.4,.18],[h*.88,kt+1.7,d-.6],i),l([.11,3.55,.25],[h*1.82,kt+1.75,d-.47],s);for(let g=0;g<4;g++)l([1.58,.038,.1],[h*.88,kt+.45+g*.82,d-.45],s);l([.15,.29,.13],[h*2.1,kt+2.67,d-.54],o);for(const g of[d,Gs])l([.9,.014,.12],[h*(Vs-.48),kt+.015,g],r)}l([4,.24,.34],[0,kt+3.52,d-.5],s),l([2.7,.075,.08],[0,kt+3.54,d-.28],a),l([18,.22,16],[0,kt+4.66,u-1.5],s);for(const h of[d-.24,u,Gs]){l([11.5,.21,.2],[0,kt+4.43,h],i);for(const g of[-1,1])l([1.35,.05,.1],[g*3.65,kt+4.3,h],a)}for(const h of[-1,1])l([3,.15,.09],[h*3.9,kt+1.03,d-.63],r),l([3.2,.54,.12],[h*3.8,kt+.59,d-.64],i);this.arena.add(new af(13163498,7836039,1.08));const f=new cf(12901866,1.45);f.position.set(3.4,6,-8),this.arena.add(f)}resize(e){const t=ot.degToRad(e.fov/2),i=e.position.z-Gs,s=(Vs+.6)/(Math.tan(t)*e.aspect*.96);this.arena.position.z=-Math.max(0,s-i),this.arena.updateMatrixWorld(!0)}place(e){return new P(e.x*Vs/this.bounds.halfWidth,kt+.016,Gs-e.z*Pr/this.bounds.depth)}sync(e,t,i){i&&(this.bounds=i),this.selected=t;const s=new Set;for(const r of e){if(r.hp<=0)continue;s.add(r.id);let a=this.actors.get(r.id);a&&(a.enemy.archetype!==r.archetype||a.death!==null)&&(this.removeActor(r.id),a=void 0);const o=this.place(r);if(a)r.hp<a.enemy.hp&&(a.hurt=1),o.equals(a.destination)||(a.origin.copy(a.model.root.position),a.destination.copy(o),a.move=0);else{const l=U1(r.archetype,!!r.ownerId||!!r.small),d=new nt(new zo(l.radius+.04,l.radius+.16,40),new zt({color:13041509,toneMapped:!1,side:kn}));d.rotation.x=-Math.PI/2,d.position.y=.014,l.root.add(d),l.root.position.copy(o),this.arena.add(l.root),a={enemy:r,model:l,ring:d,destination:o,origin:o.clone(),move:1,action:"",actionTime:0,hurt:0,death:null,birth:this.fresh?1:0,prepared:!1},this.actors.set(r.id,a)}r.prepared!==void 0&&(a.prepared=r.prepared),a.enemy={...r},a.ring.visible=r.id===t,a.model.rig.rotation.y=Math.atan2(-r.x,Math.max(.1,r.z))+(r.archetype==="remnant"?.06:.3);const c=Math.max(0,r.hp/r.maxHp);a.model.plates.forEach((l,d,u)=>{l.visible=d===0||c>.77*d/u.length})}for(const[r,a]of this.actors)s.has(r)||a.death!==null||(a.ring.visible=!1,a.death=0);this.fresh=!1,this.arena.updateMatrixWorld(!0)}target(e=this.selected){const t=e&&this.actors.get(e);return t?t.model.root.localToWorld(new P(0,t.model.aimHeight,.07)):new P(0,.65,-4)}pick(e){let t=1/0,i;for(const[s,r]of this.actors){if(r.death!==null)continue;const a=e.intersectObject(r.model.rig,!0).find(({object:o})=>o.visible);a&&a.distance<t&&(t=a.distance,i=s)}return i}addEffect(e,t,i){this.root.add(e),this.effects.push({mesh:e,age:0,duration:t,update:i}),i(0)}shot(e,t,i){const s=this.target(e),r=new nt(new sn(.014,.024,1,5),new zt({color:16764791,transparent:!0,depthWrite:!1})),a=s.clone().sub(t);r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().normalize()),r.scale.y=a.length()*.27,this.addEffect(r,.1,c=>{r.position.lerpVectors(t,s,.14+.72*c),r.material.opacity=1-c});const o=this.actors.get(e);o&&(o.hurt=1),i>0&&this.flash(s,Math.min(1.1,.32+Math.sqrt(i)*.12),16753734)}burst(e){this.flash(this.target(e),1.35,16749397)}flash(e,t,i){const s=new nt(new xs(1,1),new zt({color:i,transparent:!0,wireframe:!0,depthWrite:!1}));s.position.copy(e),this.addEffect(s,.32,r=>{s.scale.setScalar(.08+t*(1-(1-r)**2)),s.material.opacity=.92*(1-r)})}action(e,t,i){const s=this.actors.get(e);if(s&&(s.action=t,s.actionTime=0,s.prepared=["prepare","brace","aim","windup"].includes(t),t==="ranged")){const r=this.target(e),a=i.clone();a.y-=.32;const o=new nt(new xs(.19,1),new zt({color:13363303}));this.addEffect(o,.28,c=>{o.position.lerpVectors(r,a,c)})}}tick(e){this.time+=e;for(const[t,i]of this.actors){const{model:s,enemy:r}=i;if(i.death!==null){i.death+=e;const v=Math.min(1,i.death/.28);s.rig.rotation.z=v*.95,s.rig.scale.setScalar(s.bodyScale*(1-v**2)),v>=1&&this.removeActor(t);continue}i.move=Math.min(1,i.move+e*3.6),i.actionTime=Math.min(1,i.actionTime+e*3.1),i.hurt=Math.max(0,i.hurt-e*5.5),i.birth=Math.min(1,i.birth+e*4),s.root.position.lerpVectors(i.origin,i.destination,ot.smoothstep(i.move,0,1));const a=Math.sin(this.time*3+r.z)*.018,o=Math.sin(i.move*Math.PI),c=Math.sin(i.actionTime*Math.PI),l=i.action==="leap"?o*.62:0,d=Math.sin(i.hurt*Math.PI),u=i.prepared&&["pouncer","rambeast","colossus"].includes(r.archetype),f=r.archetype==="colossus"?(1-r.hp/r.maxHp)*.065:0;s.rig.position.y=Math.abs(a)+l,s.rig.rotation.x=d*-.13+(u?.13:0)+f,(i.action==="charge"||i.action==="heavyAdvance")&&(s.rig.rotation.x+=o*.17),r.archetype==="artillery"&&i.prepared&&(s.rig.rotation.x-=.23),s.rig.rotation.z=d*.055;const h=s.bodyScale*(.56+.44*i.birth);s.rig.scale.set(h,h*(1+a-(u?.22:0)+(i.action==="summon"?.17*c:0)),h);const g=o*.18+.016;s.limbs.forEach((v,m)=>{v.rotation.x=Math.sin(this.time*6.8+m*2.32)*g}),s.organ.emissiveIntensity=i.prepared?.8+Math.sin(this.time*6)*.35:.34+d}for(let t=this.effects.length-1;t>=0;t--){const i=this.effects[t];i.age+=e,i.age>=i.duration?(sh(i.mesh),this.effects.splice(t,1)):i.update(i.age/i.duration)}}removeActor(e){this.actors.get(e)?.model.dispose(),this.actors.delete(e)}reset(){this.actors.forEach((e,t)=>this.removeActor(t)),this.effects.forEach(e=>sh(e.mesh)),this.effects.length=0,this.fresh=!0,this.selected=null,this.bounds={halfWidth:8,depth:16}}}class wf{constructor(e){this.host=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setClearColor(527370,1),this.renderer.outputColorSpace=vn,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ah,this.renderer.domElement.setAttribute("aria-label","다가오는 감염체와 장전 동작을 보여 주는 3D 전투 화면"),this.host.append(this.renderer.domElement),this.renderer.domElement.addEventListener("pointerup",this.pickEnemy),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.scene.fog=new xo(725262,.044),this.buildEnvironment(),this.buildActors(),this.buildShotEffectPools(),this.presentationDebug&&this.buildPresentationDebug(),this.resize(),window.addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",this.handleVisibilityChange),window.addEventListener("blur",this.handleBlur),window.addEventListener("focus",this.handleFocus),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(this.host)),this.audio.setActive(!this.paused),this.tick()}host;scene=new P0;legacyFloor=new lt;labArena;camera=new _n(43,1,.1,100);renderer=new r1({antialias:!0,alpha:!1,powerPreference:"high-performance"});clock=new xg;audio=new m1;enemyActors=[0,1].map(()=>({id:"",model:Sf(),targetZ:-6.1,fallen:!1,special:!1,x:0,posture:""}));firingStance="hip";holdingAim=!1;actorIndex=0;get actor(){return this.enemyActors[this.actorIndex]}get zombieModel(){return this.actor.model}get zombieTargetZ(){return this.actor.targetZ}set zombieTargetZ(e){this.actor.targetZ=e}get zombieFallen(){return this.actor.fallen}set zombieFallen(e){this.actor.fallen=e}get specialThreat(){return this.actor.special}set specialThreat(e){this.actor.special=e}onSelectTarget;pistolModel=E1();weaponHeatVisual=new D1(this.pistolModel.materials);magazineModel=A1();muzzleFlash=new El(16757578,0,7);cartridges=[];muzzleSmokePool=[];casingPool=[];attachmentVisuals={};attachmentVisualIds={};presentationDebug=new URLSearchParams(window.location.search).get("presentationDebug")==="1";debugBounds={grip:new On,magazineBody:new On,magazineFull:new On,magazineBase:new On,magazineFeed:new On};debugSmokeMarkers=[];debugOverlay;presentationState="대기";lastMagazineDiagnostic="아직 착좌하지 않음";lastSmokeDiagnostic="아직 발사하지 않음";magazineParentingDiagnostic="부모 전환 전";seatedMagazineLocalMatrix;layout=nh(1280,720);baseAimQuaternion=new rt;baseWeaponPosition=new P;elapsed=0;paused=document.hidden;windowBlurred=!1;animationInProgress=!1;resizeObserver;animationFrame=0;prototypeFlash=0;prototypeHeavyKick=!1;shotEffectSequence=0;playbackSpeed=1;firingSpeed=1;destroyed=!1;chamberCheckCleanup;destroy(){this.destroyed=!0,this.labArena?.reset(),this.chamberCheckCleanup?.(),cancelAnimationFrame(this.animationFrame),window.removeEventListener("resize",this.resize),window.visualViewport?.removeEventListener("resize",this.resize),document.removeEventListener("visibilitychange",this.handleVisibilityChange),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("focus",this.handleFocus),this.resizeObserver?.disconnect(),this.renderer.domElement.removeEventListener("pointerup",this.pickEnemy),this.debugOverlay?.remove(),this.audio.setActive(!1),this.scene.traverse(e=>{if(!(e instanceof nt))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),this.renderer.dispose()}setAudioPreferences(e){this.audio.setPreferences(e)}setPlaybackSpeed(e){this.playbackSpeed=x1(e)}setExploring(e){for(const t of this.enemyActors)t.model.root.visible=!e&&!!t.id;this.pistolModel.root.visible=!e,this.magazineModel.root.visible=!e}isDestroyed(){return this.destroyed}setLabRounds(e){this.magazineModel.witnessRounds.forEach((t,i)=>{t.visible=i<e})}setAttachments(e,t){for(const s of Object.keys(this.pistolModel.attachmentSockets)){const r=s==="magazine"&&e.magazine==="openingExtendedMagazine"&&t===4?void 0:e[s],a=this.attachmentVisuals[s];if(this.attachmentVisualIds[s]!==r&&(a&&this.disposeObject(a),delete this.attachmentVisuals[s],delete this.attachmentVisualIds[s],r)){const o=T1(r);s==="magazine"?(o.position.y=-.675,this.magazineModel.root.add(o)):this.pistolModel.attachmentSockets[s].add(o),this.attachmentVisuals[s]=o,this.attachmentVisualIds[s]=r}}const i=e.muzzle;this.pistolModel.muzzle.position.x=1.13+(i==="compensator"?.23:i?.38:0)}wait(e){return this.tween(e,()=>{})}setTestDistance(e,t){const i=2+5*Math.log2(1+e);t&&this.resetZombie(i),this.setZombie(i,1,1),this.aimPistolAtTarget(this.getZombieTarget())}setWeaponHeat(e,t=!1){this.weaponHeatVisual.setHeat(e,t)}resetTestScene(e){this.resetTestEffects(),this.setTestDistance(e,!0)}resetTestEffects(){this.prototypeFlash=0,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0;for(const e of[...this.muzzleSmokePool,...this.casingPool])e.active=!1,e.root.visible=!1;this.presentationState="탄창 편집"}showTestShot(e,t=!1,i=0){this.showGunFlash(e,this.getZombieTarget(),t),i>0&&this.animateExplosion(this.getZombieTarget(),i)}showGunFlash(e,t,i){this.presentationState=e,this.aimPistolAtTarget(t),this.prototypeFlash=.14,this.prototypeHeavyKick=i,this.muzzleFlash.intensity=8,this.spawnMuzzleSmoke(),this.ejectShellCasing()}getLabArena(){if(!this.labArena){this.labArena=new F1,this.legacyFloor.visible=!1;for(const e of this.enemyActors)e.model.root.visible=!1;this.scene.add(this.labArena.root),this.scene.fog=new xo(1450017,.027),this.renderer.setClearColor(1450017,1),this.resize()}return this.labArena}resetLabScene(){this.setLabRounds(0),this.getLabArena().reset(),this.resetTestEffects(),this.resetWeaponPose(),this.setWeaponHeat(0,!0)}setLabEnemies(e,t,i){const s=this.getLabArena();s.sync(e,t,i),t&&this.prototypeFlash<=0&&this.aimPistolAtTarget(s.target(t))}showLabShot(e,t,i=!1,s=0){const r=this.getLabArena();this.showGunFlash(t,r.target(e),i),r.shot(e,this.pistolModel.muzzle.getWorldPosition(new P),s)}showLabAction(e,t){this.labArena?.action(e,t,this.camera.position)}showLabBurst(e){this.labArena?.burst(e)}showTestVictory(){this.zombieFallen=!0,this.zombieModel.root.rotation.z=1.38,this.zombieModel.root.position.y=-.78}setZombie(e,t,i,s="normal",r=!1){this.zombieTargetZ=1.1-e*.72;const a=1+Math.min(i-1,10)*.025;this.zombieModel.root.scale.setScalar(a);const o=this.zombieModel.torso.material,c={contaminator:6771775,groundshaker:5983042,screecher:4018785,shieldCharger:4348268,frenzied:7356985,disruptor:5849966};o.color.setHex(c[s]??3163196),o.emissive.setHex(r?16734986:t<.35?3346701:528650),o.emissiveIntensity=r?.75:.32,this.specialThreat=!!c[s],this.zombieModel.threatHalo.visible=this.specialThreat,this.zombieModel.threatHalo.material.color.setHex(s==="contaminator"?10211914:s==="groundshaker"?16747084:6932479)}setEnemies(e,t,i){for(const[s,r]of this.enemyActors.entries()){const a=e.find(c=>c.lane===s);if(r.model.root.visible=!!a,!a)continue;this.actorIndex=s,r.id!==a.id&&this.resetZombie(a.state.distance),r.id=a.id,this.setZombie(a.state.distance,a.state.hp/a.state.maxHp,1,a.state.type,a.state.ignitedActions>0);const o=h1(a.state);r.posture=a.state.behavior?.phase??"",o&&r.model.threatHalo.material.color.setHex(o.color),r.model.torso.rotation.x=r.posture==="guard"?-.1:r.posture==="windup"?.14:r.posture==="recovery"?.08:0,r.x=i?(s===0?-1:1)*(.78+a.state.distance*.075):0,r.model.root.position.x=r.x,r.model.threatHalo.visible=i&&a.id===t||r.special,i&&a.id===t&&!o&&r.model.threatHalo.material.color.setHex(13172557)}this.actorIndex=Math.max(0,this.enemyActors.findIndex(s=>s.id===t)),this.holdingAim&&!this.animationInProgress&&this.aimPistolAtTarget(this.getZombieTarget())}pickEnemy=e=>{const t=this.renderer.domElement.getBoundingClientRect(),i=new be((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),s=new yg;if(s.setFromCamera(i,this.camera),this.labArena){const a=this.labArena.pick(s);a&&this.onSelectTarget?.(a);return}const r=this.enemyActors.filter(a=>a.model.root.visible).map(a=>({actor:a,hit:s.intersectObject(a.model.root,!0)[0]})).filter(a=>a.hit).sort((a,o)=>a.hit.distance-o.hit.distance);r[0]&&this.onSelectTarget?.(r[0].actor.id)};async animateEnemyAdvance(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateAdvance(t)}finally{this.actorIndex=i}}}async animateEnemySpawn(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateSpawn(t)}finally{this.actorIndex=i}}}setQuickFiring(e){this.firingSpeed=e?2:1}async animateLoading(e,t=!1){if(this.holdingAim=!1,t){this.audio.prepare(),this.clearCartridges(),this.resetWeaponPose(),this.resetCameraPose(),this.setMagazineRounds(e),this.magazineModel.root.visible=!0,this.magazineModel.roundDisplay.visible=!1,this.attachMagazineAtSeat(),this.aimPistolAtTarget(this.getZombieTarget()),this.animationInProgress=!1,this.presentationState="사격 준비";return}this.presentationState="탄약 삽입",this.animationInProgress=!0,this.audio.prepare(),await this.animateWeaponToReloadPose(),this.clearCartridges();const i=this.magazineModel.root;i.parent!==this.scene&&this.scene.attach(i),this.magazineModel.roundDisplay.visible=!0,this.setMagazineRounds([]),i.visible=!0,await this.animateMagazinePresentation();for(let h=0;h<e.length;h+=1){const g=e[h];if(!g)continue;const v=ih(g,this.layout.cartridgeScale);v.position.copy(this.layout.magazineLoad).add(new P(.16,.98,.02)),v.rotation.z=-.04,this.scene.add(v),this.cartridges.push(v),await this.gunTween(vt.roundInsert,m=>{const p=this.easeOutBack(m);v.position.y=ot.lerp(this.layout.magazineLoad.y+.98,this.layout.magazineLoad.y+.49,p),v.position.x=ot.lerp(this.layout.magazineLoad.x+.16,this.layout.magazineLoad.x+.02,p),v.rotation.z=ot.lerp(-.04,-.12,p),this.camera.position.y=this.layout.cameraPosition.y-Math.sin(m*Math.PI)*.018}),this.audio.insertRound(g,h),await this.gunWait(vt.roundSettle),v.visible=!1,this.setMagazineRounds(e.slice(0,h+1))}this.camera.position.y=this.layout.cameraPosition.y;const s=i.position.clone();await this.gunTween(vt.magazineInspectMove,h=>{const g=this.easeInOut(h);i.position.lerpVectors(s,this.layout.magazineInspect,g),i.rotation.set(ot.lerp(-.04,.015,g),ot.lerp(.02,-.08,g),ot.lerp(-.12,.035,g))}),await this.gunTween(vt.magazineInspectHold,h=>{this.presentationState="탄창 확인",i.rotation.y=-.08+Math.sin(h*Math.PI)*.11,i.position.y=this.layout.magazineInspect.y+Math.sin(h*Math.PI)*.025});const r=i.position.clone(),a=i.quaternion.clone(),o=this.pistolModel.root.position.clone(),c=this.pistolModel.root.quaternion.clone(),l=new rt().setFromEuler(new At(-.02,-.04,-.08)),d=i.scale.x,u=this.layout.pistolScale*this.layout.insertionScaleFactor;if(await this.gunTween(vt.magazineApproach,h=>{this.presentationState="탄창 접근";const g=this.easeInOut(h);this.pistolModel.root.position.lerpVectors(o,this.layout.weaponInsertion,g),En(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.slerpQuaternions(c,l,g),this.pistolModel.root.scale.setScalar(ot.lerp(this.layout.pistolScale,u,g)),this.pistolModel.root.updateMatrixWorld(!0);const v=this.getMagazineInsertionPose(fi.magazineApproachDistance,u);i.position.lerpVectors(r,v.position,g),i.quaternion.slerpQuaternions(a,v.quaternion,g),i.scale.setScalar(ot.lerp(d,u,g))}),this.magazineModel.roundDisplay.visible=!1,await this.gunTween(vt.magazineSeat,h=>{this.presentationState="탄창 착좌",this.pistolModel.root.position.y=this.layout.weaponInsertion.y+Math.sin(h*Math.PI)*.035,En(this.pistolModel.root.position,this.layout),this.pistolModel.root.updateMatrixWorld(!0);const g=this.getMagazineInsertionPose(ot.lerp(fi.magazineApproachDistance,0,this.easeOutBack(h)),u);i.position.copy(g.position),i.quaternion.copy(g.quaternion)}),this.attachMagazineAtSeat(),this.magazineModel.roundDisplay.visible=!1,!this.isMagazineSeated())throw new Error("탄창이 실제 착좌 기준점에 도달하지 못했습니다.");this.presentationState="탄창 착좌 완료",this.captureMagazineDiagnostic(),this.audio.magazineSeat(),this.presentationDebug&&await this.wait(800),await this.gunWait(vt.magazineSeatingPause),await this.animateChamber();const f=e[0];if(!f)throw new Error("약실 확인에 사용할 탄약이 없습니다.");await this.animateChamberCheck(f),!this.destroyed&&(this.captureMagazineDiagnostic(),await this.animateAimSequence(u),this.clearCartridges(),this.animationInProgress=!1,this.presentationState="사격 준비")}async animateShot(e,t=0){this.presentationState=`발사 · ${Tt[e].name}`,this.animationInProgress=!0;const i=Tt[e],s=this.getZombieTarget();this.aimPistolAtTarget(s),this.pistolModel.root.updateMatrixWorld(!0);const r=this.createProjectile(e),a=new P;this.pistolModel.muzzle.getWorldPosition(a),r.position.copy(a),this.scene.add(r),this.muzzleFlash.color.setHex(i.color),this.muzzleFlash.intensity=Tt[e].recoil>=3?10:7.5,this.spawnMuzzleSmoke(),this.ejectShellCasing(),this.audio.shot(e);const o=fi.slideTravel*(Tt[e].recoil>=3?1.12:1);await this.gunTween(vt.shotTravel,d=>{const u=Math.min(d*1.55,1);r.position.lerpVectors(a,s,u*u),this.pistolModel.slide.position.x=-o*Math.sin(Math.min(d*2.2,1)*Math.PI);const f=Math.sin(Math.min(d*1.7,1)*Math.PI),h=new rt().setFromAxisAngle(new P(0,0,1),fi.weaponRecoil*f),g=new P(1,0,0).applyQuaternion(this.baseAimQuaternion);this.pistolModel.root.quaternion.copy(this.baseAimQuaternion).multiply(h),this.pistolModel.root.position.copy(this.baseWeaponPosition).addScaledVector(g,-.075*f),En(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.camera.position.x=Math.sin(d*Math.PI*7)*fi.cameraShake*(1-d),this.muzzleFlash.intensity=8*Math.max(0,1-d*4)}),this.disposeObject(r),this.audio.impact(e),t>0&&this.audio.explosion(),await Promise.all([this.animateImpact(e,s),this.animateHitReaction(e),...t>0?[this.animateExplosion(s,t)]:[]]);const c=this.pistolModel.root.position.clone(),l=this.pistolModel.root.quaternion.clone();await this.gunTween(vt.shotSettle,d=>{const u=this.easeInOut(d);this.pistolModel.root.position.lerpVectors(c,this.baseWeaponPosition,u),En(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(l,this.baseAimQuaternion,u)}),this.camera.position.x=this.layout.cameraPosition.x,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0,this.animationInProgress=!1,this.presentationState="발사 후 연기 잔류"}async animateMagazineDiscard(){this.holdingAim=!1,this.presentationState="탄창 배출",this.animationInProgress=!0;const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0),e.parent!==this.scene&&this.scene.attach(e),this.magazineModel.roundDisplay.visible=!1;const t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=t.clone().add(new P(-.04,-.18,.12)),a=i.clone().multiply(new rt().setFromEuler(new At(.06,.02,-.08)));this.audio.magazineRelease(),await this.gunTween(vt.magazineRelease,l=>{const d=this.easeInOut(l);e.position.lerpVectors(t,r,d),e.quaternion.slerpQuaternions(i,a,d)}),this.presentationState="탄창 폐기";const o=r.clone().add(new P(-.72,-.82,.62)),c=a.clone().multiply(new rt().setFromEuler(new At(1.35,-.28,-.72)));await this.gunTween(vt.magazineDiscard,l=>{const d=l*l;e.position.lerpVectors(r,o,d),e.quaternion.slerpQuaternions(a,c,l),e.scale.setScalar(ot.lerp(s,s*.9,l))}),e.visible=!1,e.position.copy(this.layout.magazineLoad),e.rotation.set(-.04,.02,-.12),e.scale.setScalar(this.layout.magazineScale),this.setMagazineRounds([]),await this.animateWeaponToReloadPose(),this.animationInProgress=!1,this.presentationState="탄창 폐기 완료"}async animateAdvance(e){this.audio.growl(),await this.animateDistanceChange(e)}async animateDistanceChange(e){const t=this.zombieModel.root.position.z,i=1.1-e*.72;await this.tween(vt.advance,s=>{this.zombieModel.root.position.z=ot.lerp(t,i,this.easeInOut(s)),this.zombieModel.root.position.x=this.actor.x+Math.sin(s*Math.PI*4)*.07}),this.zombieModel.root.position.x=this.actor.x,this.zombieTargetZ=i}async animateReacquisition(e,t=1){this.presentationState="재조준",this.animationInProgress=!0;const i=(e?1:.25)*t,s=this.baseWeaponPosition.clone(),r=s.clone().add(new P(-.025-i*.025,.015,0)),a=this.baseAimQuaternion.clone().multiply(new rt().setFromAxisAngle(new P(0,0,1),fi.weaponRecoil*(.18+i*.22))),o=M1(e?2:0);this.pistolModel.root.position.copy(r),this.pistolModel.root.quaternion.copy(a),await this.gunTween(o,c=>{const l=this.easeInOut(c);this.pistolModel.root.position.lerpVectors(r,s,l),En(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(a,this.baseAimQuaternion,l)}),this.animationInProgress=!1,this.presentationState="재조준 완료"}async animateDeath(){this.zombieFallen=!0,this.audio.death(),await this.tween(vt.death,e=>{const t=this.easeInOut(e);this.zombieModel.root.rotation.z=t*1.38,this.zombieModel.root.rotation.x=t*-.25,this.zombieModel.root.position.y=-t*.78,this.zombieModel.leftArm.rotation.x=.9-t*.8,this.zombieModel.rightArm.rotation.x=1.05-t*1.05})}async animateSpawn(e){this.zombieFallen=!0;const t=this.zombieModel.root;t.visible=!0,t.rotation.set(0,0,0),t.position.set(this.actor.x,-.9,1.1-e*.72),await this.tween(vt.spawn,i=>{t.position.y=ot.lerp(-.9,0,this.easeOutBack(i))}),this.zombieTargetZ=t.position.z,this.zombieFallen=!1}resetZombie(e){this.zombieTargetZ=1.1-e*.72,this.zombieFallen=!1,this.zombieModel.root.visible=!0,this.zombieModel.root.rotation.set(0,0,0),this.zombieModel.root.position.set(0,0,this.zombieTargetZ),this.zombieModel.leftArm.rotation.x=.9,this.zombieModel.rightArm.rotation.x=1.05}buildActors(){for(const t of this.enemyActors)t.model.root.position.z=t.targetZ,t.model.root.visible=!1,this.scene.add(t.model.root);this.pistolModel.root.position.copy(this.layout.weaponRest),this.pistolModel.root.rotation.set(-.02,-.04,-.08);const e=new El(14741223,2.2,4.5);e.position.set(.2,1.25,1.2),this.pistolModel.root.add(e),this.muzzleFlash.position.set(0,0,0),this.pistolModel.muzzle.add(this.muzzleFlash),this.scene.add(this.pistolModel.root),this.scene.add(this.magazineModel.root),this.attachMagazineAtSeat()}buildEnvironment(){this.scene.add(this.legacyFloor),this.scene.add(new af(10401701,526856,1.3));const e=new cf(14155745,2.35);e.position.set(-3,7,4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const t=new El(9240402,1.5,16);t.position.set(2.5,1.8,-5),this.scene.add(t);const i=new at({color:1054483,roughness:.95,metalness:.05}),s=new nt(new ms(28,35),i);s.rotation.x=-Math.PI/2,s.position.set(0,-.9,-5),s.receiveShadow=!0,this.legacyFloor.add(s);const r=new zt({color:2372907,transparent:!0,opacity:.68});for(let l=0;l<8;l+=1){const d=new nt(new ms(.025,18),r);d.rotation.x=-Math.PI/2,d.position.set((l-3.5)*1.4,-.892,-6),this.legacyFloor.add(d)}for(let l=0;l<12;l+=1){const d=new nt(new ms(12,.018),r);d.rotation.x=-Math.PI/2,d.position.set(0,-.89,2-l*1.5),this.legacyFloor.add(d)}const a=new at({color:1054740,roughness:1}),o=new nt(new ht(.3,5,24),a);o.position.set(-5.6,1.4,-5);const c=o.clone();c.position.x=5.6,this.legacyFloor.add(o,c)}async animateChamber(){const e=this.pistolModel.slide;this.presentationState="슬라이드 후퇴",this.audio.slidePull(),await this.gunTween(vt.slidePull,t=>{e.position.x=ot.lerp(0,-.34,this.easeInOut(t))}),await this.gunWait(vt.slideHold),this.presentationState="슬라이드 후방 정지",this.audio.slideRelease(),this.presentationState="슬라이드 전진",await this.gunTween(vt.slideRelease,t=>{e.position.x=ot.lerp(-.34,0,this.easeOutBack(t))}),e.position.x=0}async animateChamberCheck(e){const t=this.pistolModel.root,i=this.pistolModel.slide,s=t.position.clone(),r=t.quaternion.clone(),a=t.scale.clone(),o=i.position.clone(),c=this.camera.position.clone(),l=this.camera.quaternion.clone(),d=s.clone().add(new P(this.layout.mode==="portrait"?-.16:-.18,this.layout.mode==="portrait"?.18:.16,this.layout.mode==="portrait"?.72:.34));En(d,this.layout);const u=r.clone().multiply(new rt().setFromEuler(new At(.32,-.065,.045))),f=ih(e,.62);f.name="chamberedRoundInspection",f.rotation.z=-Math.PI/2,this.pistolModel.chamberRoundSeat.add(f);let h=!1;const g=()=>{h||(h=!0,t.position.copy(s),t.quaternion.copy(r),t.scale.copy(a),i.position.copy(o),this.camera.position.copy(c),this.camera.quaternion.copy(l),this.disposeObject(f),this.chamberCheckCleanup===g&&(this.chamberCheckCleanup=void 0))};this.chamberCheckCleanup=g;try{if(this.presentationState="약실 확인",await this.gunTween(vt.chamberCheckMove,v=>{if(h)return;const m=this.easeInOut(v);t.position.lerpVectors(s,d,m),t.quaternion.slerpQuaternions(r,u,m),i.position.x=ot.lerp(o.x,-fi.chamberCheckSlideTravel,m)}),h||(await this.gunWait(vt.chamberCheckHold),h))return;await this.gunTween(vt.chamberCheckReturn,v=>{if(h)return;const m=this.easeInOut(v);t.position.lerpVectors(d,s,m),t.quaternion.slerpQuaternions(u,r,m),i.position.x=ot.lerp(-fi.chamberCheckSlideTravel,o.x,m)})}finally{g()}}resetCameraPose(){this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget)}async animateMagazinePresentation(){const e=this.magazineModel.root,t=this.layout.magazineLoad.clone(),i=t.clone().add(new P(-.32,-.78,.16)),s=new rt().setFromEuler(new At(-.04,.02,-.12)),r=s.clone().multiply(new rt().setFromEuler(new At(-.08,.08,-.24)));e.position.copy(i),e.quaternion.copy(r),e.scale.setScalar(this.layout.magazineScale*.9),this.presentationState="탄창 꺼내기",await this.gunTween(vt.magazinePresent,a=>{const o=this.easeOutBack(a);e.position.lerpVectors(i,t,o),e.quaternion.slerpQuaternions(r,s,o),e.scale.setScalar(ot.lerp(this.layout.magazineScale*.9,this.layout.magazineScale,o))}),e.position.copy(t),e.quaternion.copy(s),e.scale.setScalar(this.layout.magazineScale)}async animateAimSequence(e){const t=this.pistolModel.root,i=t.position.clone(),s=t.quaternion.clone(),r=t.scale.x,a=this.getZombieTarget();t.scale.setScalar(this.layout.pistolScale),this.aimPistolAtTarget(a);const o=this.baseWeaponPosition.clone(),c=this.baseAimQuaternion.clone();t.position.copy(i),t.quaternion.copy(s),t.scale.setScalar(r);const l=o.clone().add(new P(-.09,.075,.035));En(l,this.layout,this.baseWeaponPosition);const d=c.clone().multiply(new rt().setFromEuler(new At(0,-.025,.055)));this.presentationState="대략 조준",await this.gunTween(vt.roughAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(i,l,f),En(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(s,d,f),t.scale.setScalar(ot.lerp(e,this.layout.pistolScale,f)),this.camera.position.copy(this.layout.cameraPosition).add(new P(-.025*Math.sin(f*Math.PI),.014*Math.sin(f*Math.PI),-.035*Math.sin(f*Math.PI))),this.camera.lookAt(this.layout.cameraTarget)}),this.presentationState="정밀 조준",await this.gunTween(vt.preciseAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(l,o,f),En(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(d,c,f);const h=1-f;this.camera.position.copy(this.layout.cameraPosition).add(new P(-.018*h,.008*h,-.025*h)),this.camera.lookAt(this.layout.cameraTarget)}),this.aimPistolAtTarget(a),this.resetCameraPose()}buildShotEffectPools(){for(let e=0;e<Zt.smokePoolSize;e+=1){const t=new lt;t.name=`muzzleSmoke${e}`;const i=new vi(1,6,5),s=new zt({color:14870756,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),r=[new P(0,0,0),new P(.62,.35,.28),new P(1.05,.8,-.24)];for(let a=0;a<r.length;a+=1){const o=new nt(i,s);o.renderOrder=20,o.position.copy(r[a]??new P),o.scale.setScalar(1-a*.18),t.add(o)}t.visible=!1,this.scene.add(t),this.muzzleSmokePool.push({root:t,material:s,velocity:new P,age:0,baseScale:1,active:!1})}for(let e=0;e<Zt.casingPoolSize;e+=1){const t=new lt,i=new at({color:13082699,roughness:.3,metalness:.82,transparent:!0}),s=new at({color:3747096,roughness:.48,metalness:.45,transparent:!0}),r=new nt(new sn(.043,.048,.18,8),i),a=new nt(new sn(.054,.054,.018,8),i),o=new nt(new sn(.034,.034,.006,8),s);a.position.y=-.096,o.position.y=.093,r.castShadow=!0,a.castShadow=!0,t.add(r,a,o),t.visible=!1,this.scene.add(t),this.casingPool.push({root:t,materials:[i,s],velocity:new P,angularVelocity:new P,age:0,active:!1})}}buildPresentationDebug(){const e=document.createElement("pre");e.className="presentation-debug",e.dataset.testid="presentation-debug",e.setAttribute("aria-label","프레젠테이션 진단 정보"),this.host.append(e),this.debugOverlay=e;const t=(s,r,a)=>{const o=new zt({color:a,depthTest:!1,toneMapped:!1}),c=new nt(r,o);c.userData.presentationDebug=!0,c.renderOrder=1e3,s.add(c)};t(this.pistolModel.magazineSeatAnchor,new Hi(.085,.018,8,20),65365),t(this.magazineModel.magazineInsertAnchor,new dd(.055),16719925),t(this.pistolModel.muzzle,new vi(.052,10,8),65535),t(this.pistolModel.ejectionPort,new ht(.085,.085,.085),16776960),t(this.pistolModel.root,new bg(.25).geometry,16777215),t(this.magazineModel.root,new xs(.048,0),16743167);const i=[65365,16719925,16743167,5609983,16750848];Object.values(this.debugBounds).forEach((s,r)=>{const a=new Mg(s,i[r]??16777215);a.userData.presentationDebug=!0,a.renderOrder=999;const o=a.material;o.depthTest=!1,o.transparent=!0,o.opacity=.82,this.scene.add(a)});for(let s=0;s<this.muzzleSmokePool.length;s+=1){const r=new nt(new vi(.07,8,6),new zt({color:16711935,depthTest:!1,toneMapped:!1}));r.name=`smokeDebugMarker${s}`,r.userData.presentationDebug=!0,r.visible=!1,r.renderOrder=1001,this.scene.add(r),this.debugSmokeMarkers.push(r)}}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}isDescendantOf(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parent}return!1}measureVisibleBounds(e,t){this.scene.updateMatrixWorld(!0);const i=new On().makeEmpty(),s=t?t.matrixWorld.clone().invert():void 0;return e.traverse(r=>{if(!(r instanceof nt)||r.userData.presentationDebug||!this.isEffectivelyVisible(r))return;r.geometry.computeBoundingBox();const a=r.geometry.boundingBox;if(a)for(const o of[a.min.x,a.max.x])for(const c of[a.min.y,a.max.y])for(const l of[a.min.z,a.max.z]){const d=new P(o,c,l).applyMatrix4(r.matrixWorld);s&&d.applyMatrix4(s),i.expandByPoint(d)}}),i}formatVector(e){return`${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)}`}formatBounds(e){return e.isEmpty()?"표시 안 됨":`X[${e.min.x.toFixed(3)}, ${e.max.x.toFixed(3)}] Y[${e.min.y.toFixed(3)}, ${e.max.y.toFixed(3)}] Z[${e.min.z.toFixed(3)}, ${e.max.z.toFixed(3)}]`}captureMagazineDiagnostic(){const e=this.measureVisibleBounds(this.pistolModel.gripBody,this.pistolModel.grip),t=this.measureVisibleBounds(this.magazineModel.body,this.pistolModel.grip),i=this.measureVisibleBounds(this.magazineModel.root,this.pistolModel.grip),s=this.measureVisibleBounds(this.magazineModel.basePlate,this.pistolModel.grip),r=this.measureVisibleBounds(this.magazineModel.feedEnd,this.pistolModel.grip),a=Math.max(0,e.min.y-t.min.y),o=t.getCenter(new P).x-e.getCenter(new P).x,c=t.getCenter(new P).z-e.getCenter(new P).z,l=[];this.scene.traverse(d=>{d.name==="magazineRoot"&&l.push(d)}),this.lastMagazineDiagnostic=[`손잡이 축 손잡이 ${this.formatBounds(e)}`,`손잡이 축 탄창 몸체 ${this.formatBounds(t)}`,`손잡이 축 탄창 전체 ${this.formatBounds(i)}`,`손잡이 축 바닥판 ${this.formatBounds(s)}`,`손잡이 축 급탄부 ${this.formatBounds(r)}`,`몸체 하단 돌출 ${a.toFixed(4)} · 중심 X/Z 오차 ${o.toFixed(4)}/${c.toFixed(4)}`,`${this.magazineParentingDiagnostic} · 슬라이드 중 상대 변형 ${this.getSeatedMagazineLocalDrift()}`,`월드 손잡이 ${this.formatBounds(this.measureVisibleBounds(this.pistolModel.gripBody))}`,`월드 탄창 몸체 ${this.formatBounds(this.measureVisibleBounds(this.magazineModel.body))}`,`탄창 UUID ${this.magazineModel.root.uuid} · 장면 내 magazineRoot ${l.length}개`].join(`
`)}captureSmokeDiagnostic(e){this.scene.updateMatrixWorld(!0);const t=e.root.getWorldPosition(new P),i=t.clone().project(this.camera),s=this.renderer.domElement.clientWidth,r=this.renderer.domElement.clientHeight,a=(i.x*.5+.5)*s,o=(-i.y*.5+.5)*r,c=this.camera.position.distanceTo(t),l=r/(2*Math.tan(ot.degToRad(this.camera.fov)/2)*Math.max(c,.001)),d=e.root.scale.x*2*l;this.lastSmokeDiagnostic=[`월드 ${this.formatVector(t)}`,`NDC ${this.formatVector(i)} · 화면 ${a.toFixed(1)}, ${o.toFixed(1)} px`,`추정 지름 ${d.toFixed(1)} px · 불투명도 ${e.material.opacity.toFixed(3)} · 나이 ${(e.age*1e3).toFixed(0)} ms`,`활성 장면 하위 ${this.isDescendantOf(e.root,this.scene)} · 유효 표시 ${this.isEffectivelyVisible(e.root)} · 카메라 레이어 ${!!(e.root.layers.mask&this.camera.layers.mask)}`].join(`
`)}updatePresentationDebug(){if(!this.presentationDebug||!this.debugOverlay)return;this.debugBounds.grip.copy(this.measureVisibleBounds(this.pistolModel.gripBody)),this.debugBounds.magazineBody.copy(this.measureVisibleBounds(this.magazineModel.body)),this.debugBounds.magazineFull.copy(this.measureVisibleBounds(this.magazineModel.root)),this.debugBounds.magazineBase.copy(this.measureVisibleBounds(this.magazineModel.basePlate)),this.debugBounds.magazineFeed.copy(this.measureVisibleBounds(this.magazineModel.feedEnd));const e=this.pistolModel.magazineSeatAnchor.getWorldPosition(new P),t=this.magazineModel.magazineInsertAnchor.getWorldPosition(new P),i=this.pistolModel.magazineSeatAnchor.getWorldQuaternion(new rt),s=this.magazineModel.magazineInsertAnchor.getWorldQuaternion(new rt);let r=0,a;this.muzzleSmokePool.forEach((o,c)=>{const l=this.debugSmokeMarkers[c];l&&(l.visible=o.active,o.active&&l.position.copy(o.root.position)),o.active&&(r+=1,a??=o)}),a&&a.age<.08&&this.captureSmokeDiagnostic(a),this.debugOverlay.dataset.enemyDepth=this.zombieModel.root.position.z.toFixed(3),this.debugOverlay.textContent=["프레젠테이션 진단 모드","초록 고리=착좌 · 빨강 팔면체=삽입 · 청록=총구 · 노랑=배출구 · 자홍=연기",`상태 ${this.presentationState}`,`앵커 거리 ${e.distanceTo(t).toFixed(5)} · 회전차 ${ot.radToDeg(i.angleTo(s)).toFixed(3)}°`,`탄창 부모 ${this.magazineModel.root.parent?.name||"(이름 없음)"} · 활성 연기 ${r}`,"","[최근 착좌 측정]",this.lastMagazineDiagnostic,"","[최근 연기 측정]",this.lastSmokeDiagnostic].join(`
`)}spawnMuzzleSmoke(){const e=this.muzzleSmokePool.find(c=>!c.active)??this.muzzleSmokePool[0];if(!e)return;const t=new P,i=new rt,s=new P;this.pistolModel.muzzle.getWorldPosition(t),this.pistolModel.muzzle.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.07),a=new P(1,0,0).applyQuaternion(i).normalize(),o=new P(0,0,1).applyQuaternion(i).normalize();e.root.position.copy(t).addScaledVector(a,Zt.smokeMuzzleOffset*s.x),e.root.quaternion.copy(i),e.velocity.copy(a).multiplyScalar(Zt.smokeForwardSpeed).addScaledVector(new P(0,1,0),Zt.smokeUpSpeed).addScaledVector(o,Zt.smokeOutwardSpeed+r),e.baseScale=Math.max(s.x,.72)*Zt.smokeInitialScale,e.root.scale.setScalar(e.baseScale),e.material.opacity=Zt.smokeInitialOpacity,e.age=0,e.active=!0,e.root.visible=!0}ejectShellCasing(){const e=this.casingPool.find(o=>!o.active)??this.casingPool[0];if(!e)return;const t=new P,i=new rt,s=new P;this.pistolModel.ejectionPort.getWorldPosition(t),this.pistolModel.ejectionPort.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.12),a=new P(-.28+r*.35,Zt.casingUpSpeed+r,Zt.casingOutwardSpeed+r*.45);e.root.position.copy(t),e.root.quaternion.copy(i).multiply(new rt().setFromEuler(new At(r,0,r*.6))),e.root.scale.setScalar(Math.max(s.x,.72)*Zt.casingScale),e.velocity.copy(a.applyQuaternion(i)),e.angularVelocity.set(10.5+r*8,15.5-r*7,8.5+r*5),e.materials.forEach(o=>{o.opacity=1}),e.age=0,e.active=!0,e.root.visible=!0,this.shotEffectSequence+=1}effectVariation(e,t){return Math.sin((e+1)*12.9898)*t}updateShotEffects(e){const t=e*this.playbackSpeed*this.firingSpeed;for(const i of this.muzzleSmokePool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Zt.smokeLifetime/1e3),1);i.root.position.addScaledVector(i.velocity,t),i.root.scale.setScalar(i.baseScale*(1+Zt.smokeExpansion*this.easeInOut(s)));const r=ot.clamp((s-Zt.smokeFadeDelay)/(1-Zt.smokeFadeDelay),0,1);i.material.opacity=Zt.smokeInitialOpacity*Math.pow(1-r,1.25),s>=1&&(i.active=!1,i.root.visible=!1)}for(const i of this.casingPool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Zt.casingLifetime/1e3),1);i.velocity.y-=Zt.casingGravity*t,i.root.position.addScaledVector(i.velocity,t),i.root.rotateX(i.angularVelocity.x*t),i.root.rotateY(i.angularVelocity.y*t),i.root.rotateZ(i.angularVelocity.z*t);const r=ot.clamp((1-s)*5,0,1);i.materials.forEach(a=>{a.opacity=r}),s>=1&&(i.active=!1,i.root.visible=!1)}}createProjectile(e){const t=new lt,i=Tt[e].color,s=Tt[e].recoil>=3?.065:.042,r=new nt(new vi(s,7,7),new zt({color:i}));if(t.add(r),Tt[e].actionShock>0||Tt[e].wound>0){const a=new nt(new sn(s*.35,s,Tt[e].actionShock>0?.85:.42,6),new zt({color:i,transparent:!0,opacity:.68}));a.rotation.x=Math.PI/2,a.position.z=.3,t.add(a)}return t}async animateExplosion(e,t){const i=new lt;i.position.copy(e);const s=new zt({color:16755778,transparent:!0,opacity:.8,depthWrite:!1}),r=new nt(new vi(.2,16,12),s),a=new zt({color:16766603,transparent:!0,opacity:1,side:kn,depthWrite:!1}),o=new nt(new zo(.26,.32,32),a);o.quaternion.copy(this.camera.quaternion),i.add(r,o),this.scene.add(i);const c=1+Math.min(2,t/8);await this.gunTween(360,l=>{r.scale.setScalar(1+l*c*3),o.scale.setScalar(1+l*c*5),s.opacity=.8*(1-l)**2,a.opacity=1-l}),this.disposeObject(i)}async animateImpact(e,t){const i=new lt;i.position.copy(t);const s=Tt[e].color,r=Tt[e].recoil>=3?7:Tt[e].wound>0?5:3,a=[];for(let o=0;o<r;o+=1){const c=Tt[e].wound>0?new vi(.045,5,4):new ud(.04),l=new zt({color:s,transparent:!0,opacity:.9}),d=new nt(c,l);d.userData.direction=new P(Math.cos(o*2.4),Math.sin(o*1.8),Math.sin(o)*.4).normalize(),a.push(d),i.add(d)}this.scene.add(i),await this.gunTween(vt.impact,o=>{for(const c of a){const l=c.userData.direction;c.position.copy(l).multiplyScalar(o*(Tt[e].recoil>=3?.42:.25)),c.material.opacity=1-o}}),this.disposeObject(i)}async animateHitReaction(e){const t=fi.hitLean*(Tt[e].recoil>=3?1.5:1);await this.gunTween(vt.hitReaction,i=>{const s=Math.sin(i*Math.PI);this.zombieModel.root.rotation.z=s*t,this.zombieModel.root.position.x=this.actor.x-s*t,this.zombieModel.head.rotation.x=s*.12}),this.zombieModel.root.rotation.z=0,this.zombieModel.root.position.x=this.actor.x,this.zombieModel.head.rotation.x=0}clearCartridges(){for(const e of this.cartridges)this.disposeObject(e);this.cartridges.length=0}setMagazineRounds(e){for(let t=0;t<this.magazineModel.witnessRounds.length;t+=1){const i=this.magazineModel.witnessRounds[t],s=e[t];if(!i||(i.visible=!!s,!s))continue;const r=i.material;r.color.setHex(Tt[s].color),r.emissive.setHex(Tt[s].color),r.emissiveIntensity=Tt[s].wound>0?.32:.12,i.userData.ammoType=s,i.userData.sequenceIndex=t}}getMagazineInsertionPose(e,t){this.pistolModel.root.updateMatrixWorld(!0),this.magazineModel.magazineInsertAnchor.updateMatrix();const i=new P,s=new rt;this.pistolModel.magazineSeatAnchor.getWorldPosition(i),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(s);const r=new P(0,-1,0).applyQuaternion(s);i.addScaledVector(r,e*t);const o=new yt().compose(i,s,new P(t,t,t)).multiply(this.magazineModel.magazineInsertAnchor.matrix.clone().invert()),c=new P,l=new P;return o.decompose(c,s,l),{position:c,quaternion:s}}attachMagazineAtSeat(){const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0);const t=e.getWorldPosition(new P),i=e.getWorldQuaternion(new rt);this.pistolModel.magazineSeatAnchor.attach(e),this.magazineModel.magazineInsertAnchor.updateMatrix(),this.magazineModel.magazineInsertAnchor.matrix.clone().invert().decompose(e.position,e.quaternion,e.scale),this.pistolModel.root.updateMatrixWorld(!0);const r=e.getWorldPosition(new P),a=e.getWorldQuaternion(new rt);this.magazineParentingDiagnostic=`부모 전환 위치 점프 ${t.distanceTo(r).toFixed(6)} · 회전 점프 ${ot.radToDeg(i.angleTo(a)).toFixed(6)}°`,this.seatedMagazineLocalMatrix=e.matrix.clone()}getSeatedMagazineLocalDrift(){if(!this.seatedMagazineLocalMatrix)return"측정 전";this.magazineModel.root.updateMatrix();const e=new P,t=new rt,i=new P,s=new P,r=new rt,a=new P;return this.magazineModel.root.matrix.decompose(e,t,i),this.seatedMagazineLocalMatrix.decompose(s,r,a),`${e.distanceTo(s).toFixed(6)} / ${ot.radToDeg(t.angleTo(r)).toFixed(6)}° / ${i.distanceTo(a).toFixed(6)}`}isMagazineSeated(){if(this.magazineModel.root.parent!==this.pistolModel.magazineSeatAnchor)return!1;const e=new P,t=new P,i=new rt,s=new rt;return this.pistolModel.magazineSeatAnchor.getWorldPosition(e),this.magazineModel.magazineInsertAnchor.getWorldPosition(t),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(i),this.magazineModel.magazineInsertAnchor.getWorldQuaternion(s),e.distanceToSquared(t)<1e-6&&i.angleTo(s)<1e-6&&this.magazineModel.root.scale.distanceToSquared(new P(1,1,1))<1e-6}getZombieTarget(){return this.labArena?this.labArena.target():this.zombieModel.root.position.clone().add(new P(0,1.05,.15))}aimPistolAtTarget(e){const t=this.pistolModel.root;if(this.holdingAim=!0,this.firingStance==="aimed"){const i=this.layout.cameraPosition,r=(this.layout.weaponAim.z-i.z)/(e.z-i.z);t.position.lerpVectors(i,e,r),t.position.y-=.85*this.layout.pistolScale}else t.position.copy(this.layout.weaponAim);t.quaternion.copy(Cc(t.position,e));for(let i=0;i<4;i+=1){t.updateMatrixWorld(!0);const s=new P;this.pistolModel.muzzle.getWorldPosition(s);const r=new P(1,0,0).applyQuaternion(t.quaternion).normalize(),a=e.clone().sub(s).normalize(),o=new rt().setFromUnitVectors(r,a);t.quaternion.premultiply(o).normalize()}t.updateMatrixWorld(!0),this.baseAimQuaternion.copy(t.quaternion),this.baseWeaponPosition.copy(t.position)}disposeObject(e){e.removeFromParent(),e.traverse(t=>{if(!(t instanceof nt))return;t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.dispose())})}resetWeaponPose(){this.holdingAim=!1,this.chamberCheckCleanup?.(),this.pistolModel.root.position.copy(this.layout.weaponRest),En(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.setFromEuler(new At(-.02,-.04,-.08)),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.pistolModel.slide.position.set(0,0,0)}async animateWeaponToReloadPose(){const e=this.pistolModel.root,t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=new rt().setFromEuler(new At(-.02,-.04,-.08));t.distanceToSquared(this.layout.weaponRest)<1e-6&&i.angleTo(r)<1e-4&&Math.abs(s-this.layout.pistolScale)<1e-4||(this.presentationState="재장전 자세 전환",await this.gunTween(vt.weaponReloadTransition,o=>{const c=this.easeInOut(o);e.position.lerpVectors(t,this.layout.weaponRest,c),En(e.position,this.layout),e.quaternion.slerpQuaternions(i,r,c),e.scale.setScalar(ot.lerp(s,this.layout.pistolScale,c))})),this.resetWeaponPose()}resize=()=>{if(this.destroyed)return;const e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;const i=b1(),s=Mf(i.width,i.height);this.layout=nh(e,t,s),this.labArena&&(this.layout.pistolScale*=.76,this.layout.cameraPosition.y=2.75,this.layout.cameraTarget.y=.64),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.camera.aspect=Math.max(e,1)/Math.max(t,1),this.camera.fov=this.layout.cameraFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.labArena?.resize(this.camera),w1(this.layout,this.camera,this.pistolModel.stageAnchor.position,this.magazineModel.stageAnchor.position,this.getZombieTarget(),this.labArena?{...bf,weaponAim:{x:.82,y:.95},weaponRest:{x:.82,y:.95}}:void 0),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.magazineModel.root.scale.setScalar(this.magazineModel.root.parent===this.pistolModel.magazineSeatAnchor?1:this.layout.magazineScale),this.animationInProgress||(this.holdingAim?this.aimPistolAtTarget(this.getZombieTarget()):this.pistolModel.root.position.copy(this.layout.weaponRest)),En(this.pistolModel.root.position,this.layout,this.holdingAim?this.baseWeaponPosition:this.layout.weaponAim),this.renderer.setSize(e,t,!1)};handleVisibilityChange=()=>{this.updateActivity()};handleBlur=()=>{this.windowBlurred=!0,this.updateActivity()};handleFocus=()=>{this.windowBlurred=!1,this.updateActivity()};updateActivity(){this.paused=document.hidden||this.windowBlurred,this.audio.setActive(!this.paused),this.clock.getDelta()}tick=()=>{if(this.destroyed)return;const e=Math.min(this.clock.getDelta(),.05);if(this.paused||!this.host.isConnected){this.animationFrame=requestAnimationFrame(this.tick);return}if(this.elapsed+=e,this.updateShotEffects(e),this.labArena?.tick(e),this.weaponHeatVisual.update(e),this.prototypeFlash>0){this.prototypeFlash=Math.max(0,this.prototypeFlash-e);const t=this.prototypeFlash/.14;this.muzzleFlash.intensity=8*t,this.pistolModel.slide.position.x=-.34*t*(this.prototypeHeavyKick?1.12:1)}this.updatePresentationDebug();for(const t of this.enemyActors){const i=t.model;if(!t.fallen){i.root.position.y=Math.sin(this.elapsed*2.35)*.032;const s=Math.sin(this.elapsed*3.1)*.16;if(i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,i.leftArm.rotation.z=-.08+s*.35,i.rightArm.rotation.z=.08-s*.35,t.posture&&(i.leftArm.rotation.x=t.posture==="guard"?1.55:t.posture==="recovery"?.35:1.1,i.rightArm.rotation.x=t.posture==="guard"?1.65:t.posture==="recovery"?.4:1.25),i.head.rotation.y=Math.sin(this.elapsed*1.45)*.045,i.threatHalo.visible){const r=1+Math.sin(this.elapsed*4.2)*.055;i.threatHalo.scale.setScalar(r),i.threatHalo.rotation.z=this.elapsed*.18}}i.root.position.z+=(t.targetZ-i.root.position.z)*Math.min(e*4,1)}this.renderer.render(this.scene,this.camera),this.animationFrame=requestAnimationFrame(this.tick)};tween(e,t,i=()=>this.firingSpeed){return new Promise(s=>{let r=0,a=performance.now();const o=c=>{if(this.destroyed){s();return}const l=Math.min(Math.max(c-a,0),50);a=c,this.paused||(r+=l*i());const d=Math.min(r/e,1);t(d),d<1?requestAnimationFrame(o):s()};requestAnimationFrame(o)})}gunTween(e,t){return this.tween(e,t,()=>this.playbackSpeed*this.firingSpeed)}gunWait(e){return this.gunTween(e,()=>{})}easeInOut(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}easeOutBack(e){return 1+(1.32+1)*Math.pow(e-1,3)+1.32*Math.pow(e-1,2)}}const z1={common:65,advanced:35,rare:0,epic:0},Ef={extendedBarrel:{summary:"단일 직접 타격 기본 피해 +3",directModifiers:[{kind:"baseDamage",condition:"single",value:3}]},matchBarrel:{summary:"다단 직접 타격의 2타부터 기본 피해 +2",directModifiers:[{kind:"baseDamage",condition:"afterFirst",value:2}]},heavyBarrel:{summary:"다단 직접 타격의 첫 타격 −2, 마지막 타격 +4",directModifiers:[{kind:"baseDamage",condition:"firstMulti",value:-2},{kind:"baseDamage",condition:"lastMulti",value:4}]},extendedMagazine:{summary:"탄창 용량 +1",directModifiers:[]},lightweightMagazine:{summary:"탄창 3칸 · 양 끝 탄의 첫 타격 +6"}},_d={compensator:{summary:"턴 종료 시 열 손실 1 감소",directModifiers:[{kind:"cooling",value:-1}]},muzzleBrake:{summary:"매 턴 두 번째와 네 번째 발사 시 열 +1",directModifiers:[{kind:"heatOnShot",positions:[2,4],value:1}]},linearCompensator:{summary:"전투 첫 발사 직전 열 +3",directModifiers:[{kind:"openingHeat",value:3}]},extraPowerSpringMagazine:{summary:"양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6",directModifiers:[{kind:"baseDamage",condition:"matchingEnds",value:6}]},lightweightMagazine:{summary:"탄창 용량 -1 · 첫 번째 및 마지막 탄약의 첫 직접 타격 기본 피해 각각 +6",directModifiers:[{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:6}]},laserLightModule:{summary:"취약한 적에게 발동한 충격 전이율 +20%p",directModifiers:[{kind:"vulnerableTransferBps",value:2e3}]},infraredAimingModule:{summary:"기폭 후 폭발치 소모율 −10%p",directModifiers:[{kind:"explosionConsumptionPercent",value:-10}]},ergonomicGrip:{summary:"후속탄의 직전 피해 계승률 +15%p",directModifiers:[{kind:"inheritancePercent",value:15}]},slimGrip:{summary:"상태만 부여한 탄 다음 탄의 첫 타격 +5",directModifiers:[{kind:"baseDamage",condition:"afterStatus",value:5}]}},O1={standard:{role:"attack",name:"표준탄",family:"HEALTH",base:8,heat:14},reinforced:{role:"attack",name:"강화탄",family:"HEALTH",base:16,heat:3},follow_up:{role:"attack",name:"후속탄",family:"HEALTH",base:8,previousRatio:.5,heat:5},finisher:{role:"attack",name:"종결탄",family:"HEALTH",base:8,lastBonus:1,heat:12},execution:{role:"attack",name:"처형탄",family:"HEALTH",base:6,threshold:30,bonus:2.5,heat:9},vulnerability:{role:"attack",name:"취약탄",family:"HEALTH",base:0,percent:25,turns:2,heat:5},pain:{role:"attack",name:"고통탄",family:"HEALTH",base:10,bonusFactor:2,heat:7},resonance:{role:"attack",name:"동조탄",family:"HEALTH",base:6,perRound:4,heat:4},mixed:{role:"attack",name:"혼합탄",family:"HEALTH",base:8,perType:2,heat:6},copy:{role:"attack",name:"복제탄",family:"HEALTH",base:0,heat:0},wounding_round:{role:"attack",name:"절개탄",family:"WOUND",base:9,wound:3,heat:5},serrated_round:{role:"attack",name:"톱니탄",family:"WOUND",base:3,wound:6,heat:5},split_round:{role:"attack",name:"분열탄",family:"HEALTH",base:3,hits:3,heat:5},pursuit_round:{role:"attack",name:"추격탄",family:"HEALTH",base:7,pursuitDamage:5,heat:5},echo_round:{role:"attack",name:"반향탄",family:"HEALTH",base:5,echoDamage:5,heat:5},conduit_round:{role:"attack",name:"매개탄",family:"IMPACT",base:4,transferBps:4e3,heat:5},pulse_round:{role:"attack",name:"맥동탄",family:"IMPACT",base:4,hits:2,transferBps:2e3,heat:5},wedge_round:{role:"attack",name:"쐐기탄",family:"HEALTH",base:2,secondHit:8,heat:5},convergence_round:{role:"attack",name:"집속탄",family:"HEALTH",base:4,perPriorHit:2,heat:5},explosive:{role:"attack",name:"폭발탄",family:"EXPLOSION",base:10,heat:9,stack:3},highExplosive:{role:"attack",name:"고폭탄",family:"EXPLOSION",base:6,heat:5,stack:6},stickyCharge:{role:"attack",name:"접착폭약탄",family:"EXPLOSION",base:1,heat:5,stack:8},dispersal:{role:"attack",name:"확산탄",family:"EXPLOSION",base:5,heat:5,stack:3,adjacentStack:5},residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumption:.25}};function qn(n,e,t,i){return{role:"support",family:"SUPPORT",base:0,heat:0,name:n,scope:e,summary:t,detail:i}}const k1={amplify_round:qn("증폭탄","다음 탄","중첩 ×2","고유 상처·폭발치 부여량을 두 배로 늘립니다. 인접 부여도 포함합니다."),lead_round:qn("선도탄","남은 탄","첫 타격 +6","첫 발로 장전하면 뒤따르는 공격탄마다 첫 타격의 기본 피해가 6 증가합니다."),repeat_round:qn("반복탄","다음 탄","첫 타격 1회 추가","첫 고유 타격의 기본값으로 주 표적을 한 번 더 타격합니다."),overheat_round:qn("과열탄","남은 탄","열 +12 · 발열 ×2","즉시 열을 12 얻고 이후 공격탄의 고유 발열을 두 배로 늘립니다."),terminal_round:qn("종착탄","다음 탄","뒤 칸당 +5","다음 공격 뒤에 장전된 탄 한 발당 첫 타격 +5. 종결탄과 그 복제는 마지막 탄 조건도 충족합니다."),insulate_round:qn("보온탄","턴 종료","냉각 0 · 열 +20","즉시 열을 20 얻고 이번 턴 종료 시 냉각을 건너뜁니다. 적은 평소처럼 행동합니다."),heat_charge_round:qn("열전환탄","다음 탄","소모 열 ×1.5","현재 열의 절반을 내림하여 최대 20 소모하고 그 1.5배를 내림해 첫 타격에 더합니다."),preserve_round:qn("보존탄","다음 탄","보존 · 첫 타격 +10","다음 특수 공격탄의 재고를 보존하고 첫 타격 +10. 표준탄이나 원본 없는 복제탄은 효과만 소모합니다."),bank_round:qn("축적탄","다음 턴","선행 공격당 +6","앞서 활성화한 공격탄마다 다음 턴 첫 공격의 첫 타격에 +6, 최대 +18."),conduct_round:qn("전도탄","다음 탄","모든 타격 전이 50%","다음 공격의 모든 직접 타격에 고유 충격 전이율 최소 50%를 적용합니다.")},ke={...O1,vent_round:{role:"attack",name:"방열탄",family:"HEALTH",base:8,heat:0,detail:"열을 최대 20 소모해 첫 타격에 더하고 남은 열로 피해를 계산합니다."},bequest_round:{role:"attack",name:"유산탄",family:"HEALTH",base:10,heat:3,detail:"가장 가까운 다른 적에게 상처와 기폭 후 폭발치의 절반을 내림해 복사합니다. 표적 처치 시 전부 넘깁니다."},relay_round:{role:"attack",name:"중계탄",family:"HEALTH",base:9,heat:5,detail:"주 표적 전환 시 직전 공격의 직접 피해 75%를 내림해 최대 24 더합니다."},transmute_round:{role:"attack",name:"전환탄",family:"HEALTH",base:6,heat:4,detail:"상처를 최대 4 소모합니다. 기폭 후 표적이 생존하면 소모량의 세 배를 폭발치로 부여합니다."},fork_round:{role:"attack",name:"분기탄",family:"HEALTH",base:8,heat:4,detail:"주 표적과 가장 가까운 인접 적에게 각각 기본 피해 8을 줍니다."},linked_round:{role:"attack",name:"연동탄",family:"HEALTH",base:6,heat:4,detail:"앞서 활성화한 지원탄 종류마다 기본 피해 6의 타격을 최대 두 번 추가합니다."},...k1},B1={...ke,wounding_round:{...ke.wounding_round,base:5},explosive:{...ke.explosive,base:5,heat:5,stack:4},dispersal:{...ke.dispersal,base:3,stack:2,adjacentStack:2},relay_round:{...ke.relay_round,base:6},fork_round:{...ke.fork_round,base:6}},H1=["stickyCharge","bequest_round","linked_round","conduit_round","pulse_round","convergence_round","conduct_round"],xd={standard:ke.standard,reinforced:ke.reinforced,split_round:ke.split_round,follow_up:ke.follow_up,finisher:ke.finisher,execution:ke.execution,resonance:ke.resonance,mixed:ke.mixed,vulnerability:ke.vulnerability,pain:{...ke.pain,name:"약점탄"},wounding_round:ke.wounding_round,serrated_round:ke.serrated_round,conduit_round:{...ke.conduit_round,name:"충격 매개탄"},pulse_round:ke.pulse_round,convergence_round:{...ke.convergence_round,name:"연타 증폭탄"},explosive:ke.explosive,highExplosive:ke.highExplosive,stickyCharge:ke.stickyCharge,dispersal:ke.dispersal,residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumptionMultiplier:.75},copy:ke.copy,vent_round:ke.vent_round,bequest_round:{...ke.bequest_round,name:"상태 전파탄",detail:"3 m 이내의 가장 가까운 생존 감염체에게 상처와 기폭 후 폭발치의 절반을 각각 내림해 복사합니다. 중심 처치 시 전부 전달합니다."},transmute_round:{...ke.transmute_round,name:"상처 전환탄"},linked_round:{...ke.linked_round,detail:"효과 발동에 성공한 서로 다른 지원탄마다 기본 피해 6의 타격을 최대 두 번 추가합니다."},amplify_round:{...ke.amplify_round,name:"중첩 증폭탄"},lead_round:ke.lead_round,overheat_round:ke.overheat_round,insulate_round:{...ke.insulate_round,name:"축열탄"},preserve_round:ke.preserve_round,conduct_round:ke.conduct_round},Mi=Object.fromEntries(Object.entries(xd).filter(([n])=>!H1.some(e=>e===n))),Ye={...ke,...xd};function Cn(n,e){return e==="current"||e==="v13"?Rt(n):yd(n)&&(e!=="v12"||Object.hasOwn(xd,n))}function Rt(n){return typeof n=="string"&&Object.hasOwn(Mi,n)}function yd(n){return typeof n=="string"&&Object.hasOwn(ke,n)}function Jt(n){return ke[n].role==="support"}const Md={consecutive:"직전과 같은 탄종",second:"두 번째 탄약",last:"마지막 탄약",odd:"홀수 번째",even:"짝수 번째",afterSupport:"지원탄 직후",distinct:"모두 다름"};function V1(n,e,t="current"){const i=n&&Vi(n,e,t),s=i?.modifiers[0];if(!(i?.slot!=="grip"||s?.kind!=="baseDamage"||!Object.hasOwn(Md,s.condition)))return{id:n,name:ko(i.id,e,t),condition:s.condition,value:s.value}}function Tf(n,e,t,i,s){switch(n){case"second":return e===1;case"last":return e===t-1;case"odd":return e%2===0;case"even":return e%2===1;case"afterSupport":return!!i&&Jt(i);case"consecutive":return!!i&&s?.[e]===i;case"distinct":return!!s&&new Set(s).size===t}}function rh(n,e,t){const i=new Map;if(!t)return i;for(const s of n){if(s.kind!=="shot"||!s.shot.hits.length)continue;const{index:r,activations:a}=s.shot,o=a.find(l=>l.id===t&&l.kind==="baseDamage"&&l.hit===0),c=e[r];o&&c!==void 0&&i.set(c,o.after-o.before)}return i}function G1(n){return n.flatMap((e,t)=>e&&n.indexOf(e)!==n.lastIndexOf(e)?[t]:[])}function Af(n){return n.reduce((e,t,i)=>t>n[e]?i:e,0)}const gn=n=>n.hit===0,ah=n=>n.slot===n.magazine.length-1,oh=n=>n.magazine[n.slot]===n.magazine[n.slot-1],$1={first:gn,every:()=>!0,multi:n=>n.hits>1,single:n=>n.hits===1,afterFirst:n=>n.hit>0,firstMulti:n=>n.hits>1&&gn(n),lastMulti:n=>n.hits>1&&n.hit===n.hits-1},W1={matchingEnds:n=>gn(n)&&ah(n)&&n.magazine[0]===n.magazine[n.slot],edge:n=>gn(n)&&(n.slot===0||ah(n)),firstAgainst:n=>n.target.directHitsThisTurn===0,repeatedTarget:(n,e)=>gn(n)&&n.target.shotsThisTurn+1>=e,lowHealth:(n,e)=>gn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,highHealth:(n,e)=>gn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100>=n.target.maxHp*e,consecutive:n=>gn(n)&&oh(n),alternating:n=>gn(n)&&!oh(n)&&n.magazine.indexOf(n.magazine[n.slot])<n.slot,copy:n=>gn(n)&&n.magazine[n.slot]==="copy",firstInEncounter:n=>!n.target.hasDirectHit,firstInTurn:n=>!n.firedDirectHitThisTurn,threatening:n=>!!n.threatens?.(n.target),lowHealthEachHit:(n,e)=>Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,afterStatus:n=>gn(n)&&n.setupBefore};function Rf(n,e=0,t=0){if(!n.length)return null;const i=n.reduce((s,r)=>r.percent>s.percent?r:s);return{percent:i.percent+t,remaining:i.remaining,...n.length>1||t?{grants:n}:{},...t?{streak:e,bonus:t}:{}}}function X1(n){if(!n)return null;const e=(n.grants??[n]).filter(t=>t.remaining>1).map(t=>({percent:t.percent,remaining:t.remaining-1}));return Rf(e,n.streak,n.bonus)}class Ln{constructor(e={},t="current"){this.era=t,this.modifiers=vd(e,void 0,"p220",t).flatMap(i=>((t==="original"?Ef[i]?.directModifiers:void 0)??(t==="original"||t==="expanded"?_d[i]?.directModifiers:void 0)??Vi(i,e.levels,t).modifiers).map(r=>({mod:r,id:i})))}era;modifiers;direct(e,t,i=[]){let s=e;for(const{id:r,mod:a}of this.modifiers){let o;if(a.kind==="highestBaseDamagePercent"&&t.hit===t.highestHit)o=Math.ceil(t.originalBase*a.value/100);else if(a.kind==="soloAttackPercent"){if(!gn(t)||!("magazine"in t)||t.magazine.filter(l=>!Jt(l)).length!==1)continue;o=t.originalBase*a.value/100}else if(a.kind==="baseDamage"){if(a.condition==="matchingEnds"&&this.era==="v11"&&"magazine"in t&&t.magazine.length<2||!(a.condition==="minimumBase"?t.originalBase>=a.threshold:(this.era==="current"||this.era==="v13"||this.era==="v12")&&Object.hasOwn(Md,a.condition)&&"magazine"in t?gn(t)&&Tf(a.condition,t.slot,t.magazine.length,t.previousRound,t.magazine):$1[a.condition]?.(t)??("target"in t&&W1[a.condition]?.(t,a.threshold??0))))continue;o=a.value}else continue;const c=Math.max(0,s+o);i.push({id:r,kind:"baseDamage",before:s,after:c,hit:t.hit}),s=c}return s}vulnerability(e,t,i=[],s){const r=s??this.adjust("vulnerabilityPercent",Mi.vulnerability.percent,i),a=this.adjust("vulnerabilityTurns",t,i);if(!e)return{percent:r,remaining:a};if(this.era==="v13")return{percent:Math.max(e.percent,r),remaining:Math.max(e.remaining,a)};if(this.era!=="current")return{percent:r,remaining:a};const o=this.adjust("reapplyPercent",0,i),c=o?(e.streak??0)+1:0,l=e.grants??[e],d=l.find(u=>u.percent===r)?.remaining??0;return Rf([...l.filter(u=>u.percent!==r),{percent:r,remaining:Math.max(a,d)}],c,o*c)}applyDeathFlash(e,t){if(!e.length)return;const i=this.adjust("deathFlashPercent",0,t);if(i)for(const s of e)s.vulnerable=this.vulnerability(s.vulnerable,1,t,i)}applyPlanningVulnerability(e,t,i){const s=[],r=this.era==="v13",a=t===0?this.adjust(r?"openingVulnerability":"openingFlashPercent",0,s):0,o=this.adjust(r?"turnVulnerability":"turnFlashPercent",0,s);if(!a&&!o)return[];const c=e.filter(d=>d.hp>0);if(!c.length)return[];const l=o?[c.reduce((d,u)=>i(d)<=i(u)?d:u)]:c;for(const d of l)d.vulnerable=r?this.vulnerability(d.vulnerable,a||o,s):this.vulnerability(d.vulnerable,1,s,a||o);return s}stackGrant(e,t,i,s){return e.hp<=0||t<=0?0:e.vulnerable?this.adjust("vulnerableStacks",t,s,{lane:i}):t}transferRate(e,t,i,s){if(!e&&(this.era==="original"||this.era==="expanded"))return 0;const r=e?this.adjust("transferBps",e,i,{hit:s}):0;return t?this.adjust("vulnerableTransferBps",r,i,{hit:s}):r}adjust(e,t,i,s={}){let r=t;for(const{id:a,mod:o}of this.modifiers){if(o.kind!==e||o.kind==="heatOnShot"&&!o.positions.includes(s.shot??0)||o.kind==="heatOnAttack"&&(s.shot??0)<o.from)continue;const c=Math.max(0,Math.min(s.max??1/0,r+o.value));c!==r&&i.push({id:a,kind:e,before:r,after:c,hit:s.hit,lane:s.lane}),r=c}return r}}function q1(n,e="current"){return new Ln(n,e).adjust("movementPercent",100,[])}const jr={damageMultiplierPerPoint:.01,turnCoolingBps:5e3,woundLossBps:5e3},pa={diagnosticLaneRadius:1,radiusMeters:3,consumption:.5};function Pc(n){return 100+n*(jr.damageMultiplierPerPoint*100)}function bd(n){return Pc(n)/100}function Cf(n){return(n?.consumption??pa.consumption)*(n?.consumptionMultiplier??1)*100}const Sd=Object.freeze({halfWidth:8,depth:16,neighborRadius:3}),Oi=4,Pf=.15;function So(n){const e=n.reduce((t,i)=>Math.max(t,i.order),0);return Number.isSafeInteger(e+1)?e+1:([...n].sort((t,i)=>t.order-i.order).forEach((t,i)=>{t.order=i+1}),n.length+1)}const j1={approach:1,advance:1,preparation:1,summonHp:35,burstDamage:32,burstRadius:3.2};function ss(n,e,t,i={}){return Object.freeze({name:n,hp:e,footprint:t,contact:0,stats:Object.freeze({...j1,...i})})}const Gt=Object.freeze({remnant:ss("잔존자",90,.4),pouncer:ss("도약수",60,.52,{advance:3}),rambeast:ss("충각수",325,.72,{approach:.8,advance:3.3}),burstSac:ss("파열낭",45,.46,{approach:.7}),artillery:ss("포격체",100,.66,{approach:0,preparation:3}),broodmother:ss("무덤어미",350,1,{approach:.6}),colossus:ss("성채수",2e3,1.4,{approach:.5,advance:2.5,preparation:2})}),ti=n=>({...Gt[n.archetype].stats,...n.overrides});function Y1(n){const e=n.halfWidth*2,t=Math.hypot(e,n.depth),i=2*Gt.remnant.footprint;return e>=i&&n.depth>=i&&Number.isSafeInteger(Math.ceil(t*100))&&Number.isFinite(n.neighborRadius)&&n.neighborRadius>=0}const Z1=n=>Gt[n.archetype].contact,wo=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function aa(n,e,t){return n.filter(i=>i.id!==e.id&&wo(i.position,e.position)<=t+Number.EPSILON*t*4)}function ma(n,e,t){const i=Gt[t.archetype].footprint,{x:s,z:r}=t.position;return Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s)<=n.halfWidth-i&&r>=i&&r<=n.depth-i&&e.every(a=>a.id===t.id||wo(t.position,a.position)+1e-12>=i+Gt[a.archetype].footprint+Pf)}function wd(n,e,t,i=0){const s=Gt[t.archetype].footprint,r={x:Math.max(s-n.halfWidth,Math.min(n.halfWidth-s,t.position.x)),z:Math.max(s,Math.min(n.depth-s,t.position.z))},a=o=>Math.hypot(o.x,o.z)>=i&&ma(n,e,{...t,position:o});if(a(r))return r;for(let o=1;o<=12;o++){const c=o*8;for(let l=0;l<c;l++){const d=l*Math.PI*2/c,u={x:r.x+Math.cos(d)*o*.5,z:r.z+Math.sin(d)*o*.5};if(a(u))return u}}}function K1(n,e,t,i){if(e.length>=Oi)return;const s=e.find(a=>a.id===t.ownerId);if(!s)return;const r=Gt[s.archetype].footprint+Gt[t.archetype].footprint+Pf;for(const a of[1.25,.625,0]){const o=r+a;for(let c=0;c<12;c++){const l=c*Math.PI/6,d={x:i.x+o*Math.cos(l),z:i.z+o*Math.sin(l)};if(ma(n,e,{...t,position:d}))return d}}}const J1=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function Q1(n){const e=Math.hypot(n.x,n.z);return e>0&&e<.05?"0.05 m 미만":J1.format(e)+" m"}const eM=20;function Eo(n,e=1){return Math.max(1,Math.round(n*(100+eM*(e-1))/100))}const To={growth:25,shield:8,regeneration:5,hive:10,absorption:20,share:25,childHp:12,childStep:.65,frenzy:8,coldCooling:25,coldHp:10,acceleration:15},Ft=To,Bo={overgrowth:{name:"과잉 성장",detail:`등장 시 최대 체력 +${Ft.growth}%. 남은 체력 비율 유지`},carapace:{name:"경화",detail:`보호막 ${Ft.shield}. 감염체 행동 단계 종료 시 보호막을 완전히 회복합니다.`},regeneration:{name:"재생",detail:`적 행동 종료 시 생존자마다 최대 체력의 ${Ft.regeneration}% 회복`},undying:{name:"불사",detail:"첫 사망 후 다음 사격 준비 때 체력 1로 한 번 부활"},hiveMind:{name:"군체 의식",detail:`다른 적이 죽을 때마다 이동과 원거리 피해 +${Ft.hive}% 누적`},absorption:{name:"영양 흡수",detail:`사망 지점에 가장 가까운 생존자가 자기 최대 체력의 ${Ft.absorption}% 회복`},symbiosis:{name:"공생",detail:`직접 타격 피해의 ${Ft.share}%를 가장 가까운 다른 적이 분담 (내림)`},division:{name:"분열",detail:`초기 적의 첫 사망 시 소형 잔존자 1마리 등장. 기본 체력 ${Ft.childHp}, 이동 ${Ft.childStep} m`},frenzy:{name:"광란",detail:`잃은 체력 비율의 제곱에 따라 이동 최대 +${Ft.frenzy}%`},lowTemperature:{name:"저온 지대",detail:`턴 종료 시 총기 냉각량 +${Ft.coldCooling}%, 감염체 최대 체력 +${Ft.coldHp}%.`},acceleration:{name:"가속 변이",detail:`접근·도약·돌진·강습 이동 거리 +${Ft.acceleration}%`}},tM=Object.keys(Bo);function nM(n,e){const t=e.includes("division"),i=n.length>1||n.some(r=>r.archetype==="broodmother")||t&&e.includes("undying"),s=t||n.some(r=>{const a=ti(r);return r.archetype==="broodmother"||r.archetype!=="artillery"&&(r.archetype==="pouncer"?a.advance>0:a.approach>0)});return new Set(e).size===e.length&&e.every(r=>{switch(r){case"symbiosis":case"hiveMind":case"absorption":return i;case"acceleration":case"frenzy":return s;default:return Object.hasOwn(Bo,r)}})}function iM(n,e){const t=(e.includes("overgrowth")?Ft.growth:0)+(e.includes("lowTemperature")?Ft.coldHp:0),i=t?Math.max(1,Math.round(n.hp*(100+t)/100)):n.hp,s=n.initialHp===void 0?i:Math.max(1,Math.round(i*n.initialHp/n.hp)),r=e.includes("carapace")?Ft.shield:0;return{maxHp:i,hp:s,maxShield:r,shield:r}}function ao(n,e){return n.filter(t=>t.hp>0&&t.id!==e.id).sort((t,i)=>wo(t.position,e.position)-wo(i.position,e.position)||t.order-i.order||t.id.localeCompare(i.id))[0]}function Lf(n,e){n.hp>0&&(n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*e/100)))}function sM(n,e){if(n.mutations.includes("hiveMind"))for(const t of e)t.hiveStacks++;if(n.mutations.includes("absorption")){const t=ao(e,n);t&&Lf(t,Ft.absorption)}return n.mutations.includes("undying")&&!n.revivalSpent&&(n.revivalSpent=!0,n.revivalPending=!0),n.mutations.includes("division")&&n.origin==="initial"&&!n.splitSpent?(n.splitSpent=!0,!0):!1}function If(n){n.mutations.includes("regeneration")&&Lf(n,Ft.regeneration)}function lh(n,e){const t=n.mutations.includes("acceleration")?Ft.acceleration:0,i=n.mutations.includes("frenzy")?Ft.frenzy*(1-n.hp/n.maxHp)**2:0,s=t+Ft.hive*n.hiveStacks+i;return s===0?e:e*(100+s)/100}const rM=(n,e)=>Math.round(e*(100+Ft.hive*n.hiveStacks)/100);function aM(n){if(n.hp<=0||n.revivalPending||n.shield>=n.maxShield)return 0;const e=n.maxShield-n.shield;return n.shield=n.maxShield,e}const oM=(n,e,t)=>t.includes("lowTemperature")?Math.min(e,Math.max(0,n*(1+Ft.coldCooling/100))):n;function Df(n,e){const t=n.hp,i=Math.min(n.shield??0,e),s=Math.max(0,t-(e-i)),r=t===1/0?0:t-s,a={...n,hp:s};return i&&(a.shield=n.shield-i),s||(a.wound=0,a.explosionStack=0,a.previousQualifyingHit=null,a.qualifyingHitCount=0),{next:a,allocation:{assigned:e,absorbed:i,before:t,after:s,removed:r}}}function Ao(n,e,t,i=0,s,r=[],a,o){const c=typeof t=="number"?n.vulnerable?.percent??0:t.vulnerabilityPercent,l=w=>c?Math.round(w*(100+c)/100):w,d=typeof t=="number"?l(t):Math.round(t.base*(100+c)*t.heatPercent/1e4);if(n.hp<=0||n.phase==="victory"||n.phase==="defeat"||!(d>0))return;if(!Number.isInteger(d))throw new RangeError("보정 피해는 반올림이 끝난 정수여야 합니다.");if(!Number.isSafeInteger(i)||i<0)throw new RangeError("전이율은 0 이상의 정수 베이시스 포인트여야 합니다.");const u=e!=="environment"&&e!=="explosion"&&e!=="burst",f=n.previousQualifyingHit;let h=u&&f?Math.max(f.ownTransferBps,i):0;u&&f&&s&&(h||n.vulnerable)&&(h=s.transferRate(h,!!n.vulnerable,r,a));const g=u&&f?Number(BigInt(f.finalDamage)*BigInt(h)/10000n):0,v=l(g),m=l(n.wound),p=d+m+v,_=o===void 0?0:Math.floor(p*To.share/100),{next:y,allocation:x}=Df(n,p-_),M={source:e,modifiedDamage:d,ownTransferBps:i,appliedTransferBps:h,impactBonus:v,woundDamage:m,damage:p,...x};return y.hp>0&&u&&(y.previousQualifyingHit={finalDamage:p,ownTransferBps:i},y.qualifyingHitCount++),{hit:M,state:y,forwarded:_}}function lM(n,e,t,i,s=0,r,a,o=[],c,l=[],d=s,u,f="current"){const h=[...n],g=h[e],v=[],m=[];let p=0,_=null;if(!t||!g||g.hp<=0||g.phase==="victory"||g.phase==="defeat")return{formation:h,hits:v,attemptedHits:p,explosion:_,stackGrants:m,remainingAtOrigin:0};const y=c??h.flatMap((w,R)=>w.hp>0&&Math.abs(R-e)<=pa.diagnosticLaneRadius?[R]:[]),x=g.explosionStack;for(const[w,R]of i.entries()){const T=l[w]??e,b=h[T];if(b.hp<=0)continue;p++;const S=u?.(h,b),A=S&&h.indexOf(S),D=Ao(b,t,typeof R=="number"?R:R(b),w===0?d:s,a,o,w,A);if(D){if(D.forwarded&&S&&A!==void 0){const{next:U,allocation:F}=Df(S,D.forwarded);h[A]=U,D.hit.shared={lane:A,...F}}v.push({...D.hit,directIndex:w,lane:T}),h[T]={...D.state,directHitsThisTurn:b.directHitsThisTurn+1,...f==="current"&&{hasDirectHit:!0}}}}let M=x;if(x>0&&(f!=="v11"||v.some(w=>w.lane===e))){_={origin:e,power:x,hits:[]};for(const T of y){const b=h[T],S=Ao(b,"explosion",r?.vulnerabilityFactor?{base:x,heatPercent:100,vulnerabilityPercent:(b.vulnerable?.percent??0)*r.vulnerabilityFactor}:x);S&&(_.hits.push({lane:T,hit:S.hit}),h[T]=S.state)}const w=Cf(r),R=a?.adjust("explosionConsumptionPercent",w,o,{max:100})??w;M=f==="current"?Number(BigInt(x)*BigInt(1e4-Math.round(R*100))/10000n):Math.floor(x*(100-R)/100)}for(const w of y){const R=h[w];if(!R.hp)continue;const T=w===e?M:R.explosionStack,b=w===e?r?.stack:r?.adjacentStack,S=a?.stackGrant(R,b??0,w,o)??b??0;S&&m.push({lane:w,amount:S});const A=T+S;A!==R.explosionStack&&(h[w]={...R,explosionStack:A})}return{formation:h,hits:v,attemptedHits:p,explosion:_,stackGrants:m,remainingAtOrigin:M}}class cM{constructor(e,t=!1){this.bank=e,this.retainFailedTypes=t}bank;retainFailedTypes;activated=new Set;pending=new Map;attacks=0;prepared=0;activate(e,t,i){const s=e==="heat_charge_round"?Math.min(20,Math.floor(i/2)):0,r=e==="heat_charge_round"?Math.floor(s*1.5):e==="bank_round"?Math.min(18,this.attacks*6):1,a=this.pending.get(e),o=e==="lead_round"&&t!==0?"첫 탄 조건 불충족":r?a&&a.value>=r?"중복 · 추가 효과 없음":"":e==="bank_round"?"앞선 공격 없음":"사용할 열 없음",c={index:t,round:e,value:r,heatBefore:i,heatAfter:i-(o?0:s),applied:!o,note:o||(e==="bank_round"||e==="heat_charge_round"?"+"+r:Ye[e].summary)};return(this.retainFailedTypes||!o)&&this.activated.add(e),o||(this.pending.set(e,c),e==="bank_round"&&(this.prepared=r)),c}consumeAttack(){this.attacks++,this.bank=0;for(const e of this.pending.keys())Ye[e].scope==="다음 탄"&&this.pending.delete(e)}}function Ro(n,e,t="current"){const i=Array.from(n);return e>0&&i.length===e&&i.every(s=>Cn(s,t))?Object.freeze(i):null}function dM(n,e,t=0,i="current",s=!1){if(n.some(U=>!Cn(U,i)))throw new RangeError("해당 판본에서 사용할 수 없는 탄약입니다.");const r=i==="current"||i==="v13"||i==="v12",a=i==="original"||i==="expanded",o=r?Ye:a?B1:ke,c=new Map;for(const U of n)c.set(U,(c.get(U)??0)+1);const l=Math.max(0,...c.values());let d={source:null,bonus:0};const u=new cM(t,!r);let f,h=0,g,v=!1,m,p=!1;const _=new Ln(e,i);function y(U,F,z){const O=[],X=z.hasFired?z.weaponHeat:_.adjust("openingHeat",z.weaponHeat,O),G=u.activate(U,F,X);return!a&&G.applied&&(U==="overheat_round"&&(G.heatAfter+=12),U==="insulate_round"&&(G.heatAfter+=20)),G.heatAfter+=_.adjust("heatOnShot",0,O,{shot:F+1}),m=U,g=void 0,v=!a&&G.applied,{...G,activations:O}}function x(U,F,z,O,X,G,ie,ce){const Z=n[z];if(Jt(Z))throw new Error("지원탄에는 공격 표적을 지정할 수 없습니다.");let te=U[F];const Q=u.pending,oe=[];if(Z!=="copy"){const st=o[Z].base;let mt=0;if(Z==="follow_up"){const Xn=_.adjust("inheritancePercent",o.follow_up.previousRatio*100,oe);mt=h*Xn/100}if(Z==="finisher"&&z===n.length-1&&(mt=st*o.finisher.lastBonus),Z==="execution"&&Number.isFinite(te.maxHp)&&te.hp*100<=te.maxHp*o.execution.threshold&&(mt=st*o.execution.bonus),Z==="resonance"&&(mt=l*o.resonance.perRound),Z==="mixed"&&(mt=c.size*o.mixed.perType),Z==="convergence_round"&&(mt=te.qualifyingHitCount*o[Z].perPriorHit),Z==="relay_round"&&f!==void 0&&F!==f){const Xn=a?75:_.adjust("inheritancePercent",75,oe);mt=Math.min(24,Math.floor(h*Xn/100))}d={source:Z,bonus:mt},Z==="linked_round"&&(d.linkedHits=Math.min(2,u.activated.size)),Z==="pursuit_round"&&g!==void 0&&g!==o[Z].family&&(d.pursuitDamage=o[Z].pursuitDamage)}const{source:B,bonus:N}=d;let W=O.hasFired?O.weaponHeat:_.adjust("openingHeat",O.weaponHeat,oe);const le=B==="vent_round"?Math.min(W,20):0;W-=le;const se=B==="transmute_round"?Math.min(4,te.wound):0;se&&(te={...te,wound:te.wound-se},U=U.map((st,mt)=>mt===F?te:st));let ge=B?te.vulnerable?.percent??0:0;B==="pain"&&(ge*=o.pain.bonusFactor);const Se=B?o[B]:void 0,Ae=Se?.base??0,I=Se&&"hits"in Se?Se.hits:1,q=Ae>0?Array(I).fill(Ae):[];Se&&"secondHit"in Se&&q.push(Se.secondHit),d.pursuitDamage&&q.push(d.pursuitDamage);const K=[];B==="fork_round"&&G!==void 0&&(K[q.length]=G,q.push(Ae));for(let st=0;st<(d.linkedHits??0);st++)q.push(a?4:6);Q.has("repeat_round")&&Ae&&q.push(Ae);const re=Q.has("terminal_round")&&Ae?(B==="finisher"&&!N?Ae:0)+(a?0:(n.length-z-1)*5):0,ne=Q.has("preserve_round")&&Z!=="standard"&&(a||!!B),ve=le+re+(ne&&!a?10:0)+u.bank+(Q.get("heat_charge_round")?.value??0)+(Q.has("lead_round")?6:0),de=Q.has("amplify_round")?2:1,_e=Se&&"transferBps"in Se?Se.transferBps:0,He=Q.has("conduct_round"),ze=He&&!a?Math.max(5e3,_e):_e,L=te.hp;let E=0;const $=[],J=q.map((st,mt)=>st+(mt===0?N+ve:0)),ue=r?J:q,ee=Af(ue),De=q.map((st,mt)=>Xn=>{const Es=_.direct(J[mt],{magazine:n,slot:z,hit:mt,hits:q.length,originalBase:ue[mt],highestHit:ee,setupBefore:v,target:Xn,previousRound:m,firedDirectHitThisTurn:p||mt>0,threatens:ce&&(()=>ce(Xn))},oe);$.push({original:st,adjusted:Es});const ba=K[mt]===void 0?ge:Xn.vulnerable?.percent??0;return E+=Es*(100+ba)/100,{base:Es,vulnerabilityPercent:ba,heatPercent:Pc(W)}}),xe=Se&&"stack"in Se?{...Se,stack:Se.stack*de,adjacentStack:("adjacentStack"in Se?Se.adjacentStack:0)*de}:(i==="current"||i==="v13")&&B==="pain"?{stack:0,vulnerabilityFactor:o.pain.bonusFactor}:void 0,Re=lM(U,F,B?Z:null,De,ze,xe,_,oe,X,K,He&&a?Math.max(3e3,ze):ze,ie,r?"current":s?"pre-detonation-fix":"v11");te=Re.formation[F];const{hits:Ce,explosion:he,attemptedHits:Ee}=Re,Ve=q.slice(0,Ee).reduce((st,mt)=>st+mt,0),Ue=Ce.reduce((st,mt)=>st+mt.damage,0)+(he?.hits.find(st=>st.lane===F)?.hit.damage??0);h=Ce.reduce((st,mt)=>st+mt.modifiedDamage,0);const ye=te.hp,$e=B==="vulnerability"&&ye>0,k=ye>0&&Se&&"wound"in Se?Se.wound*de:0,pe=$e?_.vulnerability(te.vulnerable,o.vulnerability.turns,oe):te.vulnerable,Me=$e?pe.percent:0,Pe=$e?pe.remaining:0,fe=Re.stackGrants.length>0;v=a?$e&&!Ce.length&&!he?.hits.length:$e||k>0||ye>0&&se>0||fe;const ae=o[Z].heat*(Q.has("overheat_round")?2:1),Ie=W+(r?_.adjust("heatOnAttack",ae,oe,{shot:u.attacks+1}):_.adjust("heatOnShot",ae,oe,{shot:z+1}));m=Z,p||=Ce.length>0,f=F,g=o[Z].family;const je=ye>0&&Se&&"echoDamage"in Se?Se.echoDamage:void 0,ct=_.stackGrant(te,se*(a?2:3)*(r?de:1),F,oe);ct&&Re.stackGrants.push({lane:F,amount:ct}),Re.formation[F]={...te,shotsThisTurn:te.shotsThisTurn+1,wound:te.wound+k,explosionStack:te.explosionStack+ct,vulnerable:pe};const dt=L===1/0?0:L-ye,Dn={amplify_round:!!k||fe||r&&ct>0,conduct_round:Ce.some(st=>st.ownTransferBps>_e),repeat_round:!!Ae&&Ce.some(st=>st.directIndex===q.length-1),preserve_round:ne,terminal_round:!!re,overheat_round:o[Z].heat>0,lead_round:!!Ae,heat_charge_round:!!Ae,bank_round:!1,insulate_round:!1},Mn=[...Q.values()].filter(st=>["다음 탄","남은 탄"].includes(o[st.round].scope)).map(st=>({index:st.index,useful:Dn[st.round]})),Ma=u.bank;u.consumeAttack();const oi={index:z,round:Z,stackGrants:Re.stackGrants,supportUses:Mn,preserved:ne,bankUsed:Ma,spentHeat:le,convertedWound:se,convertedStack:ct,before:L,after:ye,removed:dt,baseDamage:Ve,preHeatDamage:E,damage:Ue,percent:ge,applied:$e,heatBefore:W,heatAfter:Ie,hits:Ce,woundApplied:k,source:B,bonus:N,explosion:he,appliedVulnerability:Me,...r&&{vulnerabilityTurns:Pe},activations:oe,directBases:$},Ss=a||ye>0?2:1,yr=Math.floor(U[F].wound/Ss),Mr=Math.floor(Re.remainingAtOrigin/Ss),ws=B==="bequest_round"&&(yr||Mr)&&(!a||Ce.some(st=>st.lane===F&&st.after===0))?{wound:yr,explosionStack:Mr}:void 0;return{formation:Re.formation,shot:oi,echoPower:je,inheritance:ws}}function M(U,F,z){const O=[],X=Ao(U,"echo",{base:F,vulnerabilityPercent:U.vulnerable?.percent??0,heatPercent:Pc(z)},0,_,O);return X&&{...X,activations:O}}function w(U){const F=[],z=u.pending.has("insulate_round")?jr.turnCoolingBps:_.adjust("coolingRateBps",jr.turnCoolingBps,F);return{cooling:u.pending.has("insulate_round")?0:_.adjust("cooling",U*(z/1e4),F,{max:U}),activations:F}}function R(U,F,z,O){U.inheritance={...O,lane:F},z.wound+=O.wound,z.explosionStack+=O.explosionStack,a||(v=!0)}const T=_.adjust("woundLossRateBps",jr.woundLossBps,[]),b=_.adjust("movementPercent",100,[]),S=_.adjust("preventWoundDecay",0,[])>0;function A(U){return uM(U,U.vulnerable&&S?0:T)}return{fire:x,echo:M,cool:w,flash:(U,F)=>_.applyDeathFlash(U,F),activate:y,support:u,inherit:R,endTurn:A,woundLossBps:T,movementPercent:b}}function uM(n,e=jr.woundLossBps){const t=Number(BigInt(n.wound)*BigInt(1e4-e)/10000n);return{...n,shotsThisTurn:0,directHitsThisTurn:0,wound:t,previousQualifyingHit:null,qualifyingHitCount:0}}function hM(n){return{...n,vulnerable:X1(n.vulnerable)}}const fM={artillery:12,shockwave:18},pM=2,Nf=.5;function Ed(n,e=!1,t=[],i="initial"){return{...structuredClone(n),...iM(n,t),mutations:t,origin:i,aiStep:0,life:1,settledLife:0,revivalSpent:!1,revivalPending:!1,splitSpent:!1,hiveStacks:0,awaitingPlanning:i==="division",shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0,wound:0,explosionStack:n.initialExplosion??0,...e&&n.archetype==="broodmother"?{summonsRemaining:pM}:{},bossPhase:e&&n.archetype==="colossus"?(n.initialHp??n.hp)<=n.hp*Nf?2:1:void 0,vulnerable:n.initialVulnerability?{percent:n.initialVulnerability,remaining:Mi.vulnerability.turns}:null}}function mM(n,e,t){return n.map(i=>Ed(i,e,t)).sort((i,s)=>i.order-s.order)}const ga=n=>n.hp>0||n.revivalPending,Uf=n=>Math.hypot(n.position.x,n.position.z);function Ff(n){return n.enemies.some(ga)||n.divisionQueue.length>0}function zf({arena:n,enemies:e,divisionQueue:t},i){const s=e.filter(ga);for(const r of[...t]){if(s.length>=Oi)break;const a={id:"split-"+r.id,order:0,archetype:"remnant",hp:Eo(To.childHp,r.floor),floor:r.floor,position:r.position,overrides:{approach:To.childStep}};for(;e.some(l=>l.id===a.id);)a.id+="-";const o=wd(n,s,a,Uf(r));if(!o)continue;const c=Ed({...a,position:o,order:So(e)},!0,r.mutations,"division");e.push(c),s.push(c),t.splice(t.indexOf(r),1),i.push({type:"spawn",enemyId:c.id})}}function Of(n){return n.bossPhase===1&&n.hp>0&&n.hp<=n.maxHp*Nf}function kf(n){Of(n)&&(n.bossPhase=2,n.aiStep=0)}function Bf(n,e){const{enemies:t,divisionQueue:i}=n,s=[],r=[];for(;;){const o=t.find(u=>!u.hp&&u.settledLife<u.life);if(!o)break;if(o.settledLife=o.life,r.push(o),s.push({type:"death",enemyId:o.id}),o.archetype!=="burstSac")continue;const{burstDamage:c,burstRadius:l}=ti(o),d=[];for(const u of aa(t,o,l)){const f=Ao(u,"burst",c);f&&(Object.assign(u,f.state),d.push({targetId:u.id,hit:f.hit}))}s.push({type:"burst",enemyId:o.id,hits:d})}const a=t.filter(o=>o.hp>0);a.forEach(kf);for(const o of r)e?.(a),sM(o,a)&&i.push({id:o.id,floor:o.floor,position:{...o.position},mutations:o.mutations});return zf(n,s),s}function gM(n){const{enemies:e,arena:t}=n,i=[];e.forEach(If);for(const s of e){const r=aM(s);r&&i.push({type:"shieldRestore",enemyId:s.id,amount:r,max:s.maxShield})}for(const s of e){if(!s.revivalPending)continue;const r=wd(t,e.filter(ga),s,Uf(s));if(!r)throw new RangeError("부활 위치를 확보할 수 없습니다.");s.position=r,s.life++,s.revivalPending=!1,s.hp=1,s.shield=0,kf(s),i.push({type:"revive",enemyId:s.id})}zf(n,i);for(const s of e)s.awaitingPlanning=!1;return i}function va(n,e=n.aiStep){if(n.bossPhase===2)return e%2===0?"windup":"ranged";if(n.summonsRemaining===0)return"move";const{preparation:t}=ti(n);switch(n.archetype){case"pouncer":return e%(t+1)<t?"prepare":"leap";case"artillery":return e<t?"aim":"ranged";case"broodmother":return e%(t+1)===0?"summon":"move";case"rambeast":case"colossus":{const i=e%(t+2);return i===0?"move":i<=t?n.archetype==="colossus"?"windup":"brace":n.archetype==="colossus"?"heavyAdvance":"charge"}default:return"move"}}const vM=new Set(["prepare","brace","aim","windup"]);function _M(n){return n.hp>0&&n.aiStep>0&&vM.has(va(n,n.aiStep-1))}function xM(n){const e=va(n);if(n.bossPhase===2)return e==="windup"?"2단계 · 충격파 준비":"2단계 · 충격파";const{preparation:t}=ti(n),s=e==="aim"?`포격 준비 ${n.aiStep+1}/${t}`:{move:"접근",prepare:"도약 준비",leap:"도약",brace:"돌진 준비",charge:"돌진",aim:"포격 준비",ranged:"포격",summon:"소환",skipSummon:"소환 대기",windup:"강습 준비",heavyAdvance:"강습"}[e];return n.bossPhase===1?`1단계 · ${s}`:s}function Td(n,e=va(n),t=100){const i=s=>lh(n,t===100?s:s*t/100);return e==="move"?i(ti(n).approach):e==="leap"||e==="charge"?i(ti(n).advance):e==="heavyAdvance"?lh(n,ti(n).advance):0}function Ad(n,e=va(n),t=100){if(n.hp<=0)return;if(e==="ranged"){const a=n.bossPhase===2?"shockwave":"artillery";return{kind:"ranged",cause:a,damage:rM(n,fM[a])}}const i=Math.hypot(n.position.x,n.position.z),s=Td(n,e,t);if(s>0&&Math.max(0,i-s)<=Z1(n))return{kind:"contact"}}function Hf(n,e,t,i=!1,s=100){let r=va(t);const a=[],o=ti(t),c=Ad(t,r,s);switch(t.aiStep++,r){case"ranged":i&&t.archetype==="artillery"&&(t.aiStep=0);break;case"summon":{let l=e.length+1;const d=t.floor?"spawn-"+t.id+"-":"spawn-";for(;e.some(h=>h.id===d+l);)l++;const u={id:d+l,order:0,archetype:"remnant",hp:Eo(o.summonHp,t.floor),floor:t.floor,position:t.position,ownerId:t.id},f=K1(n,e.filter(ga),u,t.position);if(!f){r="skipSummon";break}e.push(Ed({...u,position:f,order:So(e)},i,t.mutations,"summon")),t.summonsRemaining!==void 0&&t.summonsRemaining--,a.push({type:"spawn",enemyId:u.id,ownerId:t.id});break}case"move":case"leap":case"charge":case"heavyAdvance":{const l=Math.hypot(t.position.x,t.position.z),d=Td(t,r,s),u=Math.max(0,l-d),f=l>0?u/l:0;t.position={x:t.position.x*f,z:t.position.z*f};break}}return{action:r,threat:c,events:a}}function yM(n,e,t=100){const i=new Map,s=structuredClone(e.filter(ga)),r=s.filter(a=>a.hp>0&&!a.awaitingPlanning);for(const a of r){const{threat:o}=Hf(n,s,a,!0,t);o&&i.set(a.id,{inTurns:1,threat:o})}s.forEach(If);for(const a of r){if(i.has(a.id))continue;const o=Ad(a,void 0,t);o&&i.set(a.id,{inTurns:2,threat:o})}return i}function Vf(n,e="current"){if(!Object.entries(n).every(([t,i])=>Cn(t,e)&&t!=="standard"&&Number.isSafeInteger(i)&&i>=0))throw new RangeError("특수탄 보유량은 0 이상의 정수여야 합니다.");return{...n}}function oa(n,e,t=[]){if(e==="standard")return 1/0;const i=n[e]??0;return!Number.isSafeInteger(i)||i<0?0:i-t.filter(s=>s===e).length}function Or(n,e,t,i="current"){const s=[];for(let r=0;r<t;r++){const a=e[r];s.push(Cn(a,i)&&oa(n,a,s)>0?a:null)}return s}function dr(n,e,t="current"){const i=Or(n,e,e.length,t);return e.every((s,r)=>i[r]===s)}function ch(n,e){if(e==="standard")return n;const t=oa(n,e);if(t<1)throw new RangeError("남은 탄약이 부족합니다.");return{...n,[e]:t-1}}function Gf(n,e,t){if(t!=="current"&&t!=="v13"||!e.rail)return;const i=new Ln(e,t);kr(n.stats,i.applyPlanningVulnerability(n.enemies,n.turns,s=>Math.hypot(s.position.x,s.position.z)))}function oo(n,e,t,i,s=[],r="current",a={}){if(n.enemies.length>Oi)throw new RangeError("최대 네 마리까지 배치할 수 있습니다.");if(i!==void 0&&(!Number.isSafeInteger(i)||i<=0))throw new RangeError("진입 체력이 올바르지 않습니다.");const o=mM(n.enemies,i!==void 0,s),c={arena:{...n.arena},enemies:o,playerHp:i,mutations:s,divisionQueue:[],targetId:o.find(l=>l.id===t)?.id??o[0]?.id??"",weaponHeat:n.initialHeat??0,hasFired:!1,turns:0,phase:"planning",ownedAmmo:{...e},remainingAmmo:Vf(e,r),stats:{cartridges:0,hits:0,damageTaken:0,usedAmmo:{},hpRemoved:0,absorbed:0,overkill:0,kills:0,summons:0,damage:{direct:0,echo:0,wound:0,impact:0,explosion:0,burst:0},activations:{}}};return Gf(c,a,r),c}function $f(n,e){return n.phase!=="planning"||!n.enemies.some(t=>t.id===e&&t.hp>0)?n:{...n,targetId:e}}function Lr(n){const e=n.enemies.find(i=>i.id===n.targetId);if(e&&e.hp>0)return;const t=n.enemies.filter(i=>i.hp>0);n.targetId=(t.find(i=>i.order>(e?.order??-1/0))??t[0])?.id??""}function MM(n,e,t,i){const s=n.enemies.find(h=>h.id===n.targetId),r=n.enemies.indexOf(s),a=i==="current"||i==="v13"||i==="v12",o=a?pa.radiusMeters:n.arena.neighborRadius,c=aa(n.enemies.filter(h=>h.hp>0),s,o),l=n.enemies.flatMap((h,g)=>h===s||c.includes(h)?[g]:[]),d=ao(c,s),u=e.fire(n.enemies,r,t,n,l,d&&n.enemies.indexOf(d),n.mutations.includes("symbiosis")?ao:void 0,h=>!h.awaitingPlanning&&!(i==="current"&&Of(h))&&!!Ad(h,void 0,e.movementPercent));n.enemies=u.formation;const f=Bf(n,h=>e.flash(h,u.shot.activations));if(u.inheritance){const h=a?n.enemies.filter(v=>c.some(m=>m.id===v.id)):i==="v11"?n.enemies:aa(n.enemies,s,o),g=ao(h,s);g&&e.inherit(u.shot,n.enemies.indexOf(g),g,u.inheritance)}return{...u,events:f}}function lo(n,e){n.hits++;const t=e.removed+(e.shared?.removed??0),i=e.absorbed+(e.shared?.absorbed??0);n.hpRemoved+=t,n.absorbed+=i,n.overkill+=e.damage-t-i,n.damage.wound+=e.woundDamage,n.damage.impact+=e.impactBonus;const s=e.source==="echo"||e.source==="explosion"||e.source==="burst"?e.source:"direct";n.damage[s]+=e.modifiedDamage}function kr(n,e){for(const{id:t}of e)n.activations[t]=(n.activations[t]??0)+1}function Za(n,e){for(const t of e)if(t.type==="death"&&n.kills++,t.type==="spawn"&&n.summons++,t.type==="burst")for(const{hit:i}of t.hits)lo(n,i)}function*co(n,e,t={},i="current",s=!1){if(n.phase!=="planning"||e.length>ys(t,void 0,"p220",i,n.turns))return;const r=Ro(e,e.length,i);if(!r||!dr(n.remainingAmmo,r,i)||!n.enemies.some(m=>m.hp>0))return;const a=structuredClone(n);a.phase="firing",Lr(a);const o=dM(r,t,n.bank,i,s),c=[],l=(m,p=[])=>({...m,state:structuredClone(a),events:p});function d(m){return Lr(a),a.phase=m,delete a.bank,delete a.effects,a.finalStock={...a.remainingAmmo},a.remainingAmmo=Vf(a.ownedAmmo,i),a.weaponHeat=0,l({kind:m})}for(const[m,p]of r.entries()){if(!a.enemies.some(w=>w.hp>0))break;if(a.stats.cartridges++,a.stats.usedAmmo[p]=(a.stats.usedAmmo[p]??0)+1,Jt(p)){const w=o.activate(p,m,a);kr(a.stats,w.activations),a.hasFired=!0,a.weaponHeat=w.heatAfter,a.remainingAmmo=ch(a.remainingAmmo,p),a.effects=[...o.support.pending.values()],yield l({kind:"support",support:w});continue}const _=a.targetId,{shot:y,echoPower:x,events:M}=MM(a,o,m,i);y.preserved||(a.remainingAmmo=ch(a.remainingAmmo,p)),a.effects=[...o.support.pending.values()],a.bank=o.support.bank;for(const w of y.hits)lo(a.stats,w);for(const{hit:w}of y.explosion?.hits??[])lo(a.stats,w);kr(a.stats,y.activations),a.weaponHeat=y.heatAfter,a.hasFired=!0,x&&c.push({shotIndex:m,targetId:_,power:x,heat:y.heatBefore}),Za(a.stats,M),Lr(a),yield l({kind:"shot",shot:y,targetId:_},M)}for(const m of c){const p=a.enemies.find(M=>M.id===m.targetId&&M.hp>0);if(!p)continue;const _=o.echo(p,m.power,m.heat);if(!_)continue;Object.assign(p,_.state);const y={shotIndex:m.shotIndex,hit:_.hit,activations:_.activations};lo(a.stats,_.hit);const x=Bf(a,M=>o.flash(M,_.activations));kr(a.stats,_.activations),Za(a.stats,x),Lr(a),yield l({kind:"echo",echo:y,targetId:m.targetId},x)}const{cooling:u,activations:f}=o.cool(a.weaponHeat),h=oM(u,a.weaponHeat,a.mutations);if(a.bank=o.support.prepared,delete a.effects,a.turns++,a.weaponHeat-=h,a.enemies=a.enemies.map(o.endTurn),kr(a.stats,f),yield l({kind:"turn",cooling:h,activations:f}),!Ff(a)){yield d("victory");return}const g=a.enemies.filter(m=>m.hp>0&&!m.awaitingPlanning);a.phase="approach";for(const m of g){if(m.hp<=0)continue;const{action:p,events:_,threat:y}=Hf(a.arena,a.enemies,m,a.playerHp!==void 0,o.movementPercent);let x=0,M=!1;if(y&&(a.playerHp===void 0?M=!0:(x=y.kind==="contact"?a.playerHp:Math.min(a.playerHp,y.damage),a.playerHp-=x,a.stats.damageTaken+=x,M=a.playerHp===0,M&&(a.deathCause=y.kind==="contact"?"contact":y.cause))),Za(a.stats,_),yield l({kind:"approach",actorId:m.id,action:p,damage:x,lethal:M},_),M){yield d("defeat");return}}a.enemies=a.enemies.map(hM);const v=gM(a);Za(a.stats,v),Lr(a),Gf(a,t,i),a.phase="planning",yield l({kind:"cleanup"},v)}function bM(n){return n.state.enemies.some(e=>e.hp>0)?n.kind==="approach"?n.lethal?0:500:n.kind==="support"||n.kind==="shot"||n.kind==="echo"?300:0:Ff(n.state)&&(n.kind==="shot"||n.kind==="echo")?650:0}function Ot(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Wf(n,e){const t=URL.createObjectURL(new Blob([e],{type:"application/json"})),i=document.createElement("a");i.href=t,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}const SM={explosive:1,highExplosive:3,stickyCharge:1,dispersal:1,residual:1},wM=n=>SM[n]??0,EM=n=>wM(n)>=3,Il=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),TM=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),AM={planning:"사격 준비",firing:"자동 사격 중",approach:"감염체 행동",victory:"승리",defeat:"패배"},Xf=`<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${pt("heat")} 무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;function qf(n,e,t,i,s=[]){const r=h=>n.querySelector(h),{state:a}=t,o=t.frames.at(-1);r("[data-phase-label]").textContent=s.length?"사격 후 행동 예상":AM[a.phase];const c=a.phase==="planning"?0:t.frames.filter(h=>h.kind==="shot"||h.kind==="support").length;if(e.setAttachments(t.loadout,t.slots.length),e.setLabRounds(t.slots.filter(Boolean).length-c),i==="shot"&&o?.kind==="shot"&&e.showLabShot(o.targetId,Ye[o.shot.round].name,EM(o.shot.round),o.shot.explosion?.power),i==="approach"&&o?.kind==="approach"&&e.showLabAction(o.actorId,o.action),i&&o?.kind===i)for(const h of o.events)h.type==="burst"&&e.showLabBurst(h.enemyId);e.setLabEnemies(a.enemies.map(h=>({...h,...h.position,small:h.origin==="division",prepared:_M(h)})),a.targetId,a.arena),e.setWeaponHeat(a.weaponHeat,i==="reset"||i==="victory"||i==="defeat"),r("[data-weapon-heat]").textContent=Il.format(a.weaponHeat),r("[data-heat-multiplier]").textContent="×"+bd(a.weaponHeat).toFixed(2),r("[data-turns]").textContent=String(a.turns);const l=new Map(o?.events.flatMap(h=>h.type==="shieldRestore"?[[h.enemyId,h.amount]]:[])),d=s.find(h=>h.kind==="turn")?.state,u=q1(t.loadout,t.era),f=a.playerHp!==void 0&&a.phase==="planning"?yM(a.arena,d?.enemies??a.enemies,u):void 0;r(".lab-targets").innerHTML=a.enemies.filter(h=>h.hp>0||h.revivalPending).map(h=>{const g=h.origin==="division"?"소형 잔존자":Gt[h.archetype].name;if(h.revivalPending)return`<button class="target-card" disabled><strong>${h.order} · ${g}</strong><span>↻ 부활 대기 · 체력 1${h.maxShield?" · 보호막 0":""}</span></button>`;const v=d?.enemies.find(T=>T.id===h.id)??h,m=Td(v,void 0,u),p=v.hp<=0?v.revivalPending?"↻ 부활 예정":"처치 예상":h.awaitingPlanning?"분열 직후 · 대기":xM(v)+(m&&a.playerHp!==void 0?" "+TM.format(m)+" m":""),_=a.playerHp===void 0?[]:aa(a.enemies.filter(T=>T.hp>0),h,pa.radiusMeters),y=f?.get(h.id);let x="";if(y){const{inTurns:T,threat:b}=y,S=b.kind==="contact"||a.playerHp<=b.damage,A=b.kind==="contact"?"접촉 즉사":`피해 ${b.damage}${S?" · 치명":""}`;x=`<span class="threat-forecast" data-threat-turn="${T}"><span>${T===1?"이번 턴":"다음 턴"} 예상</span> <strong${S&&T===1?' class="fatal-intent"':""}>${A}</strong></span>`}const M=[_.length?`<span>인접 ${_.map(T=>T.order+"번").join("·")}</span>`:"",h.hiveStacks?`<span>군체 ×${h.hiveStacks}</span>`:"",h.ownerId?"<span>새끼</span>":"",h.wound?`<span>${pt("wound")} 상처 ${h.wound}</span>`:"",h.vulnerable?`<span>${pt("vulnerability")} 취약 +${h.vulnerable.percent}% · ${h.vulnerable.remaining}턴</span>`:"",h.explosionStack?`<span>${pt("explosive")} 폭발치 ${h.explosionStack}</span>`:""].filter(Boolean),w=l.get(h.id),R=h.maxShield?`<span class="enemy-shield">${pt("shield")} 보호막 ${h.shield} / ${h.maxShield}</span>
        <i class="shield-bar" aria-hidden="true"><i style="width:${100*h.shield/h.maxShield}%"></i></i>
        ${w?`<span class="enemy-shield">↻ 보호막 +${w} 회복</span>`:""}`:"";return`<button class="target-card" data-target="${Ot(h.id)}" aria-pressed="${a.targetId===h.id}" ${a.phase==="planning"?"":"disabled"}>
        <strong>${h.order} · ${g}</strong><b>${Il.format(h.hp)} / ${Il.format(h.maxHp)} 체력</b>
        <i><i style="width:${100*h.hp/h.maxHp}%"></i></i>
        ${R}<span>${Q1(h.position)} · ${p}</span>${x}
        ${M.length?`<em class="lab-target-statuses">${M.join("")}</em>`:""}</button>`}).join("")+(a.divisionQueue.length?`<span class="spawn-queue">분열 대기 ${a.divisionQueue.length}마리</span>`:"")}const Co="zombie-shot.combat-lab.v1.setup.",Qn=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),ur=(n,e)=>Object.keys(n).every(t=>e.includes(t)),nr=n=>typeof n=="string"&&n.trim().length>0,Ms=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=0,Yr=n=>Ms(n)&&n>0,Po=n=>typeof n=="number"&&Number.isFinite(n),uo=n=>Po(n)&&n>=0,dh=n=>Po(n)&&n>0,Lc=n=>n===void 0||Ms(n),jf=n=>n.version===1&&nr(n.id)&&nr(n.name)&&typeof n.purpose=="string",uh={approach:uo,advance:uo,preparation:Yr,summonHp:Yr,burstDamage:Ms,burstRadius:uo};function RM(n){return Qn(n)&&ur(n,["id","floor","order","position","hp","archetype","overrides","ownerId","initialHp","initialVulnerability","initialExplosion"])&&nr(n.id)&&(n.floor===void 0||Yr(n.floor))&&Ms(n.order)&&nr(n.archetype)&&Object.hasOwn(Gt,n.archetype)&&Qn(n.position)&&ur(n.position,["x","z"])&&Po(n.position.x)&&Po(n.position.z)&&Yr(n.hp)&&(n.initialHp===void 0||Yr(n.initialHp)&&n.initialHp<=n.hp)&&Lc(n.initialVulnerability)&&Lc(n.initialExplosion)&&(n.ownerId===void 0||nr(n.ownerId))&&(n.overrides===void 0||Qn(n.overrides)&&Object.entries(n.overrides).every(([e,t])=>Object.hasOwn(uh,e)&&uh[e](t)))}function Yf(n){if(!Qn(n)||!ur(n,["version","id","name","purpose","seed","arena","enemies","initialHeat"])||!jf(n)||!Ms(n.seed)||!Lc(n.initialHeat)||!Qn(n.arena)||!ur(n.arena,["halfWidth","depth","neighborRadius"])||!dh(n.arena.halfWidth)||!dh(n.arena.depth)||!uo(n.arena.neighborRadius)||!Array.isArray(n.enemies)||n.enemies.length>Oi||!n.enemies.every(RM))return!1;const e=n,{enemies:t}=e;return Y1(e.arena)&&new Set(t.map(i=>i.id)).size===t.length&&new Set(t.map(i=>i.order)).size===t.length&&t.every(i=>ma(e.arena,t,i)&&(i.ownerId===void 0||i.archetype==="remnant"&&t.some(s=>s.id===i.ownerId&&s.archetype==="broodmother")))}function CM(n,e,t="current"){if(!Qn(n)||!ur(n,["version","id","name","purpose","weapon","ownedAmmo","attachments","magazine","recipes"])||!jf(n)||n.weapon!=="p220"||!Qn(n.ownedAmmo)||!Qn(n.attachments)||!Object.entries(n.ownedAmmo).every(([r,a])=>Rt(r)&&r!=="standard"&&Ms(a))||!Object.entries(n.attachments).every(([r,a])=>r==="levels"?t==="current"&&Qn(a)&&Object.entries(a).every(([o,c])=>ai(o)&&Ms(c)):ri.includes(r)&&typeof a=="string"&&Zi(a,"p220",r,t)))return!1;const i=ys(n.attachments,void 0,"p220",t),s=r=>Array.isArray(r)&&!!Ro(r,i);return Array.isArray(n.magazine)&&(e?n.magazine.length===0:s(n.magazine))&&dr(n.ownedAmmo,n.magazine)&&(n.recipes===void 0||Array.isArray(n.recipes)&&n.recipes.every(s))}function la(n,e=!1,t="current"){return Qn(n)&&n.version===1&&ur(n,["version","stage","build","targetId"])&&Yf(n.stage)&&CM(n.build,e,t)&&(n.targetId===void 0||n.stage.enemies.some(i=>i.id===n.targetId))}function Zf(n){let e;try{e=JSON.parse(n)}catch{throw new Error("설정 JSON을 읽을 수 없습니다.")}if(!la(e))throw new Error("설정 버전, 배치, 장비 또는 탄약을 확인하세요.");return e}function Kf(n){if(!la(n))throw new Error("배치와 탄창을 확인하세요.");return JSON.stringify(n,null,2)}function PM(n,e,t=localStorage){if(!nr(n))throw new Error("저장할 이름을 입력하세요.");t.setItem(Co+n.trim(),Kf(e))}function LM(n,e=localStorage){const t=e.getItem(Co+n.trim());if(!t)throw new Error("저장된 설정이 없습니다.");return Zf(t)}function IM(n=localStorage){const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);i?.startsWith(Co)&&e.push(i.slice(Co.length))}return e.sort((t,i)=>t.localeCompare(i,"ko"))}class Ic{constructor(e,t,i,s="current"){this.era=s,this.loadout=Object.freeze({...e}),this.slots=Object.freeze(Or(i,t,this.capacity(e)))}era;slots;loadout;turns=0;hidden=[];capacity(e){return ys(e,void 0,"p220",this.era,this.turns)}get openingCapacity(){return ys(this.loadout,void 0,"p220",this.era)}setLevel(e,t){if(this.era!=="current"||!ai(e)||!Number.isSafeInteger(t)||t<0)return!1;const i={...this.loadout.levels,[e]:t};return this.loadout=Object.freeze({...this.loadout,levels:i}),!0}get locked(){return Ro(this.slots,this.capacity(this.loadout))}fit(e,t=this.turns){this.turns=t,this.capacity(this.loadout)!==this.slots.length&&this.setLoadout(this.loadout,e);const i=Or(e,this.slots,this.slots.length);i.some((s,r)=>s!==this.slots[r])&&(this.slots=Object.freeze(i))}setLoadout(e,t){const i=this.capacity(e);if(i!==this.slots.length){const s=[...this.slots,...this.hidden];this.hidden=s.slice(i),this.slots=Object.freeze(Or(t,s,i))}this.loadout=Object.freeze({...e})}equip(e,t,i){if(t&&!Zi(t,"p220",e,this.era))return!1;const s={...this.loadout};return t?s[e]=t:delete s[e],this.setLoadout(s,i),!0}candidate(e,t,i){if(!Number.isInteger(e)||e<0||e>=this.slots.length||t!==null&&!Rt(t))return;const s=this.slots.map((r,a)=>a===e?t:r);return dr(i,s)?s:void 0}edit(e,t,i){const s=this.candidate(e,t,i);return s?(this.slots=Object.freeze(s),!0):!1}swap(e,t){if(this.slots[e]===void 0||this.slots[t]===void 0)return!1;const i=[...this.slots];return[i[e],i[t]]=[i[t],i[e]],this.slots=Object.freeze(i),!0}load(e,t){if(e.length>this.slots.length)return!1;const i=Ro(e,e.length);return!i||!dr(t,i)?!1:(this.slots=Object.freeze(Or(t,i,this.slots.length)),this.hidden=[],!0)}clear(){this.slots=Object.freeze(this.slots.map(()=>null)),this.hidden=[]}}class Jf{constructor(e,t,i,s=[],r="current"){if(this.onChange=t,this.entryHp=i,this.mutations=s,this.era=r,!la(e,i!==void 0,this.era)||!e.stage.enemies.length)throw new Error("시작 배치를 확인하세요.");this.starting=structuredClone(e),this.state=oo(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations,this.era,e.build.attachments),this.plan=new Ic(e.build.attachments,e.build.magazine,this.state.remainingAmmo,this.era)}onChange;entryHp;mutations;era;starting;state;plan;get slots(){return this.plan.slots}get loadout(){return this.plan.loadout}get snapshot(){return structuredClone(this.starting)}committedCells=[];lastMagazine;intended;modified=!1;history=[];frames=[];generation=0;timer;get shots(){return this.frames.flatMap(e=>e.kind==="shot"?[e.shot]:[])}get echoes(){return this.frames.flatMap(e=>e.kind==="echo"?[e.echo]:[])}get canFire(){return this.state.phase==="planning"&&this.slots.some(Rt)&&dr(this.state.remainingAmmo,this.slots)}currentBuild(){const e=this.plan.openingCapacity,t=e===this.slots.length?this.plan.locked??this.intended:this.history[0]?.magazine;if(!t||t.length!==e)return;const i=structuredClone(this.starting.build);return i.attachments={...this.loadout},i.magazine=[...t],this.modified&&(i.id="custom-build",i.name="사용자 빌드",i.recipes=[]),i}edited(e=!0,t=!1){if(e){this.modified=!0;const i=t&&this.intended?.length===this.slots.length?this.intended:void 0;this.intended=this.plan.locked??i,this.onChange()}return e}changedEquipment(){return this.state.hasFired||(this.state=oo(this.starting.stage,this.starting.build.ownedAmmo,this.state.targetId,this.entryHp,this.mutations,this.era,this.loadout)),this.edited(!0,!0)}equip(e,t){return this.state.phase==="planning"&&this.plan.equip(e,t,this.state.remainingAmmo)&&this.changedEquipment()}setLevel(e,t){return this.entryHp===void 0&&this.state.phase==="planning"&&this.plan.setLevel(e,t)&&this.changedEquipment()}clearAttachments(){return this.state.phase!=="planning"?!1:(this.plan.setLoadout({},this.state.remainingAmmo),this.changedEquipment())}edit(e,t){return this.state.phase==="planning"&&this.edited(this.plan.edit(e,t,this.state.remainingAmmo))}swap(e,t){return this.state.phase==="planning"&&this.edited(this.plan.swap(e,t))}clearMagazine(){return this.state.phase!=="planning"?!1:(this.plan.clear(),this.edited())}loadRecipe(e){return this.state.phase!=="planning"||!this.plan.load(e,this.state.remainingAmmo)?!1:(this.intended=this.plan.locked??void 0,this.starting.build.magazine.every((t,i)=>t===e[i])||(this.modified=!0),this.onChange(),!0)}selectTarget(e){const t=$f(this.state,e);return t===this.state?!1:(this.state=t,this.onChange(),!0)}previewEdit(e,t){if(this.state.phase!=="planning")return;const i=this.plan.candidate(e,t,this.state.remainingAmmo);if(i)return{slots:i,frames:[...co(this.state,i.filter(Rt),this.loadout,this.era)]}}preview(){const e=this.slots.filter(Rt);return this.canFire?[...co(this.state,e,this.loadout,this.era)]:[]}fire(){const e=this.slots.filter(Rt);if(!this.canFire)return!1;const t=co(this.state,e,{...this.loadout},this.era),i={targetId:this.state.targetId,magazine:[...e],attachments:{...this.loadout},fired:[]};this.committedCells=this.slots.flatMap((a,o)=>a?[o]:[]),this.history.push(i),this.intended=this.lastMagazine=e,this.frames=[];const s=++this.generation,r=()=>{for(;s===this.generation;){const a=t.next();if(a.done)return;const o=a.value;if(this.frames.push(o),o.kind==="shot"&&i.fired.push({targetId:o.targetId,round:o.shot.round,damage:o.shot.damage}),this.state=o.state,o.kind==="cleanup"&&this.plan.fit(this.state.remainingAmmo,this.state.turns),this.onChange(o.kind),s!==this.generation)return;const c=bM(o);if(c>0){this.timer=setTimeout(r,c);return}}};return r(),!0}reset(e=this.starting){return!la(e,this.entryHp!==void 0,this.era)||!e.stage.enemies.length?!1:(this.cancel(),this.starting=structuredClone(e),this.state=oo(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations,this.era,e.build.attachments),this.plan=new Ic(e.build.attachments,e.build.magazine,this.state.remainingAmmo,this.era),this.frames=[],this.history=[],this.committedCells=[],this.lastMagazine=this.intended=void 0,this.modified=!1,this.onChange("reset"),!0)}cancel(){++this.generation,clearTimeout(this.timer)}}function Qe(n,e,t){const i=Sh(n);return`<span class="ammo-stat" data-ammo-stat="${n}"${t?` data-ammo-description="${Ot(t)}"`:""}>${pt(n)}<span class="sr-only">${i}${e===""?"":" "}</span>${e===""?"":`<b>${Ot(e)}</b>`}</span>`}function hr(n,{live:e=!1,unit:t=""}={}){const i=n===1/0;return`<span class="ammo-stat" data-ammo-stat="stock"${i?' data-ammo-description="현재 탄약 무제한"':""}>${pt("stock")}<span class="sr-only">${Sh("stock")} </span><b${e?" data-stock":""}${i?' aria-hidden="true"':""}>${i?"∞":n+t}</b>${i?'<span class="sr-only">무제한</span>':""}</span>`}const Qf=()=>Qe("copy","","같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음"),Vt=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3}).format;function hh(n,e,t){const i=n.length>1&&n.every(s=>s===n[0])?`${Vt(n[0])}×${n.length}`:n.map(Vt).join("→");return Qe("damage",i,[e,...n.map((s,r)=>`${r+1}타 ${Vt(s)}`),t].filter(Boolean).join(" · "))}function Rd(n,e=new Ln,t){const i=Ye[t?.source??n],s=i===Ye.relay_round?i.detail.replace("75%",e.adjust("inheritancePercent",75,[])+"%"):"detail"in i?i.detail:void 0;if(t?.directBases.length){const a=t.directBases.map(o=>o.adjusted);return hh(a,"보너스 반영 기본 피해",s)}if(n==="copy")return Qf();if(i.role==="support")return Qe("support",i.scope,i.detail);const r="secondHit"in i?[i.base,i.secondHit]:Array("hits"in i?i.hits:1).fill(i.base);if(i.base){const a=Af(r),o=r.map((c,l)=>e.direct(c,{hit:l,hits:r.length,originalBase:c,highestHit:a}));if(o.some((c,l)=>c!==r[l]))return hh(o,"장착 효과 반영 기본 피해",s)}return"secondHit"in i?Qe("damage",`${i.base}→${i.secondHit}`,`기본 피해 · 첫 타격 ${i.base}, 두 번째 타격 ${i.secondHit}`):"hits"in i?Qe("damage",`${i.base}×${i.hits}`,`기본 피해 ${i.base}씩 ${i.hits}회 타격`):Qe("damage",i.base,s)}function bi(n,e=!1,t=new Ln,i){const s=i?.shot,r=Ye[s?.source??n],a=[];if(r.role==="support")a.push(Qe("support",r.scope+" · "+r.summary,i?.supportDetail?`${i.supportDetail} · ${r.detail}`:r.detail));else{(n!=="copy"||s?.directBases.length)&&a.push(Rd(n,t,s));const c=s?s.heatAfter-s.heatBefore:Ye[n].heat;a.push(Qe("heat","+"+Vt(c),s?`발열 +${Vt(c)} · 타격 시 열 ${Vt(s.heatBefore)} (피해 ×${Vt(bd(s.heatBefore))})`:void 0))}if(n==="copy"&&a.push(s?.source?Qe("copy","",`${Ye[s.source].name} 복제`):Qf()),s){for(const{lane:l,amount:d}of s.stackGrants){const u=s.activations.find(h=>h.kind==="vulnerableStacks"&&h.lane===l),f=u?" · 적외선 손전등 +"+(u.after-u.before)+" 포함":"";a.push(Qe("explosive","+"+d,(i?.labels?.[l]??"표적")+" 폭발치 +"+d+f))}s.stackGrants.length===0&&"stack"in r&&r.stack&&a.push(Qe("explosive","","폭발치 부여 대상 없음"));const c=s.activations.find(l=>l.kind==="heatOnAttack");c&&a.push(Qe("heat","","연속 가열기 · 추가 열 +"+(c.after-c.before)+" 포함"))}else"stack"in r&&r.stack&&a.push(Qe("explosive","+"+r.stack,"생존한 표적에 폭발치 +"+r.stack)),"adjacentStack"in r&&a.push(Qe("spread","+"+r.adjacentStack,"인접한 적에게 폭발치 +"+r.adjacentStack));if(r.role==="attack"&&(n!=="copy"||s?.source)){const c=Cf("consumptionMultiplier"in r?r:void 0),l=t.adjust("explosionConsumptionPercent",c,[],{max:100});("consumptionMultiplier"in r||l!==c)&&a.push(Qe("consumption",Vt(l)+"%",`기폭할 때 표적의 폭발치 ${Vt(l)}% 소모`))}if("wound"in r){const c=s?.woundApplied??r.wound;a.push(Qe("wound","+"+c,s?`표적에 적용된 상처 +${c}`:`생존한 표적에 상처 +${c}`))}if("transferBps"in r){const c=s?.hits[0]?.ownTransferBps??r.transferBps,l=t.transferRate(c,!1,[])/100,d=t.transferRate(c,!0,[])/100;a.push(Qe("transfer",Vt(l)+"%",`같은 표적의 이번 턴 직전 유효 타격 피해 중 ${Vt(l)}% 전이 · 두 타격 중 높은 고유 전이율 적용`+(l!==d?` · 취약한 표적에게는 ${Vt(d)}%`:"")))}if(!("transferBps"in r)&&s?.hits[0]?.ownTransferBps){const c=s.hits[0].ownTransferBps/100;a.push(Qe("transfer",Vt(c)+"%","지원 반영 고유 충격 전이율 "+Vt(c)+"%"))}const o=s?.hits.filter(c=>c.appliedTransferBps);if(o?.length&&a.push(Qe("transfer","",o.map(c=>`${c.directIndex+1}타 전이율 ${Vt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`).join(" · "))),"turns"in r){const c=s?s.appliedVulnerability:t.adjust("vulnerabilityPercent",r.percent,[]),l=s?.vulnerabilityTurns??t.adjust("vulnerabilityTurns",r.turns,[]);a.push(Qe("vulnerability",`+${c}%`,`취약 상태인 표적이 받는 피해 +${c}%`),Qe("turns",`${l}턴`,`취약 상태가 ${l}턴 동안 지속 · 기존 폭발치 기폭 가능`))}if("previousRatio"in r){const c=t.adjust("inheritancePercent",r.previousRatio*100,[]);a.push(Qe("followUp",Vt(c)+"%",`직전 공격탄의 보정 직접 피해 중 ${Vt(c)}% 추가`+(s?` · ${n==="copy"?"복제한":"이번"} 추가 피해 +${Vt(s.bonus)}`:"")))}"lastBonus"in r&&a.push(Qe("finisher",`×${1+r.lastBonus}`,`탄창의 마지막 탄일 때 기본 피해 ${1+r.lastBonus}배`)),"threshold"in r&&a.push(Qe("execution",`×${1+r.bonus}`,`표적의 남은 체력이 ${r.threshold}% 이하일 때 기본 피해 ${1+r.bonus}배`)),"bonusFactor"in r&&a.push(Qe("vulnerability",`×${r.bonusFactor}`,`표적이 취약 상태일 때 이 탄에 적용되는 취약 추가 피해율 ${r.bonusFactor}배`)),"perRound"in r&&a.push(Qe("resonance","+"+r.perRound,`탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${r.perRound}`)),"perType"in r&&a.push(Qe("mixed","+"+r.perType,`탄창에 장전된 서로 다른 탄종 하나당 피해 +${r.perType}`)),"perPriorHit"in r&&a.push(Qe("convergence","+"+r.perPriorHit,`이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${r.perPriorHit}`)),"pursuitDamage"in r&&a.push(Qe("pursuit","+"+r.pursuitDamage,`직전 탄의 계열이 다를 때 추가 타격 +${r.pursuitDamage}`)),"echoDamage"in r&&a.push(Qe("echo","+"+r.echoDamage,`표적이 살아 있으면 턴 종료 시 추가 타격 +${r.echoDamage}`)),s?.bonus&&!("previousRatio"in r)&&a.push(Qe("damage","",`탄 고유 조건으로 기본 피해 +${Vt(s.bonus)}`));for(const c of i?.modifiers??[])a.push(Qe("damage","",c));if(i?.resourceDetail&&a.push(Qe("support","",i.resourceDetail)),s?.hits.length&&a.push(Qe("damage","",`직접 타격 피해 · ${s.hits.map(c=>`${c.directIndex+1}타 ${c.damage}`).join(" · ")}`)),s?.explosion?.hits.length&&a.push(Qe("explosive","",`기폭 피해 · ${s.explosion.hits.map(({hit:c})=>c.damage).join(" / ")}`)),i?.echo){const c=i.echo,l=c.appliedTransferBps?` · 전이율 ${Vt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`:"";a.push(Qe("echo","",`턴 종료 반향 피해 ${c.damage}${l}`))}return`<span class="ammo-stats-row"${e?"":` data-ammo-info tabindex="0" role="group" aria-label="${Ye[n].name} 능력치"`}>${a.join("")}</span>`}const DM=n=>["첫","두 번째","세 번째","네 번째","다섯 번째","여섯 번째"][n]+" 발",Br=n=>n+1+"번 칸",fh=(n,e)=>Br(n)+" · "+DM(e);function NM(n,e,t,i,s,r){const a=V1(e.loadout.grip,e.loadout.levels,e.era),o=rh(i,s,a?.id),c=e.state.phase==="planning",l=n.querySelector("[data-grip-name]"),d=e.slots.filter(Rt),u=i.filter(m=>m.kind==="shot"||m.kind==="support").length,f=a&&Md[a.condition];l.hidden=!a,l.innerHTML=a?pt("grip")+a.name:"";function h(m){if(!a||!c||e.slots[m])return!1;const p=s.filter(_=>_<m).length;return p>=u&&(u<s.length||i.some(_=>_.kind==="shot"&&!_.state.enemies.some(y=>y.hp)))?!1:Tf(a.condition,p,s.length+1,d[p-1])}function g(m){const p=o.get(m);return!p||!a?"":`<em class="grip-badge">${pt("grip")}<span class="sr-only">${a.name} · ${f} · 첫 타격 </span>+${p}</em>`}function v(m){const p=[...n.querySelectorAll("[data-slot]")],_=[...p,...m,l],y=n.querySelector("[data-selected]"),x=(w,R)=>{const T=p[w];T&&(T.dataset.link=R)};function M(w){if(!a)return;const R=w.dataset.round,T=Rt(R)&&c&&!w.matches(":disabled")?e.previewEdit(t,R):void 0;if(R&&!T)return;const b=T?t:Number(w.dataset.slot),S=T?.slots??e.slots,A=T?S.flatMap((Z,te)=>Z?[te]:[]):s,D=A.indexOf(b),U=T?rh(T.frames,A,a.id):o,F=a.condition==="distinct"?G1(S):[],z=a.condition==="afterSupport"||a.condition==="consecutive",O=[],X=[],G=T?Ye[T.slots[b]].name+" 배치 시 · ":"",ie=T?!T.frames.some(Z=>Z.kind==="shot"&&Z.shot.index===D||Z.kind==="support"&&Z.support.index===D):w.hasAttribute("data-unfired");if(D>=0&&O.push(G+fh(b,D)+(ie?" · 미발사 예상":"")),F.length){const Z=[...new Set(F.map(te=>Ye[S[te]].name))];O.push(a.name+" · "+Z.join("·")+" 중복"),F.forEach(te=>x(te,"duplicate"))}else if(w===l)O.push(a.name+" · "+f+" · 첫 타격 +"+a.value),U.forEach((Z,te)=>x(te,"receiver"));else if(D<0){if(!h(b))return;const Z=s.filter(te=>te<b).length;O.push(fh(b,Z)+" · "+a.name+" · 타격 시 적용 가능"),x(b,"possible"),z&&x(s[Z-1],"source")}else if(U.has(b))O.push(a.name+" · "+f+" · 첫 타격 +"+U.get(b)),x(b,"receiver"),z&&x(A[D-1],"source"),a.condition==="distinct"&&U.forEach((Z,te)=>x(te,"receiver"));else if(!ie&&!Jt(S[b])){const Z=(T?.frames??i).find(te=>te.kind==="shot"&&te.shot.index===D);O.push(a.name+" · "+(Z?.kind==="shot"&&!Z.shot.hits.length?"직접 타격 없음":f+" 조건 불충족"))}const ce=A[D+1];if(z&&D>=0&&ce!==void 0&&U.has(ce)&&(O.push(a.name+" · "+Br(ce)+" 첫 타격 +"+U.get(ce)),x(ce,"receiver"),U.has(b)||x(b,"source")),T){y.textContent=Br(b)+" 미리보기";const Z=[];p.forEach((te,Q)=>{const oe=S[Q];if(!oe)return;const B=A.indexOf(Q),N=T.frames.find(Se=>Se.kind==="shot"&&Se.shot.index===B||Se.kind==="support"&&Se.support.index===B),W=te.querySelector(".slot-value"),le=te.querySelector(":scope > b"),se={value:W.innerHTML,title:le.textContent,family:te.dataset.family,unfired:te.hasAttribute("data-unfired"),recipient:te.hasAttribute("data-recipient")};if(X.push(()=>{W.innerHTML=se.value,le.textContent=se.title,te.dataset.family=se.family,te.toggleAttribute("data-unfired",se.unfired),te.toggleAttribute("data-recipient",se.recipient),delete te.dataset.trial}),te.dataset.trial=oe,te.dataset.family=Ye[oe].family,le.textContent=Ye[oe].name,te.toggleAttribute("data-recipient",!1),te.toggleAttribute("data-unfired",!N),W.innerHTML=N?Rd(oe,r,N.kind==="shot"?N.shot:void 0):"미발사 예상",o.has(Q)===U.has(Q))return;const ge=U.has(Q);te.dataset.change=ge?"gain":"loss",Z.push(Br(Q)+(ge?" 획득":" 해제"))}),Z.length&&O.push((U.has(b)?"":a.name+" · 첫 타격 +"+a.value+" · ")+Z.join(" · "))}if(O.length)return l.classList.add("inspecting"),{lines:O,clear(){l.classList.remove("inspecting"),T&&(y.textContent=Br(t)+" 편집");for(const Z of X)Z();for(const Z of p)delete Z.dataset.link,delete Z.dataset.change}}}for(const w of _)a&&c?mo.set(w,M):mo.delete(w)}return{badge:g,possible:h,bind:v}}function UM(n,e){n.innerHTML=`<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;const t=n.querySelector(".lab-loadout-grid"),i=ri.map(r=>{const a=document.createElement("div");a.className="lab-gear",a.innerHTML=`<b>${ei[r]}</b><select aria-label="${ei[r]}" data-equipment="${r}"><option value="">미장착</option>
      ${md.filter(d=>wi[d].slot===r).map(d=>`<option value="${d}">${wi[d].name}</option>`).join("")}</select>
      <div class="lab-level" hidden><span>강화 +</span><input aria-label="${ei[r]} 강화 단계" min="0" step="1" type="number" inputmode="numeric">
      <button type="button" data-reset-level>초기화</button></div>
      <small hidden><span class="attachment-rarity"></span> · <span data-effect></span></small>`,t.append(a);const o=a.querySelector("select");o.onchange=()=>e.equip(r,o.value||void 0);const c=a.querySelector("input"),l=a.querySelector("button");return c.onchange=()=>{const d=e.loadout[r];d&&!e.setLevel(d,c.valueAsNumber)&&(c.value=String(e.loadout.levels?.[d]??0))},l.onclick=()=>{const d=e.loadout[r];d&&e.setLevel(d,0)},{slot:r,select:o,input:c,reset:l,detail:a.querySelector("small"),rarity:a.querySelector(".attachment-rarity"),effect:a.querySelector("[data-effect]")}}),s=n.querySelector("[data-clear-equipment]");return s.onclick=()=>e.clearAttachments(),()=>{const r=i.filter(({slot:o})=>e.loadout[o]).length;n.querySelector("[data-equipped-count]").textContent=`${r} / ${i.length}`;const a=e.state.phase!=="planning";for(const{slot:o,select:c,input:l,reset:d,detail:u,rarity:f,effect:h}of i){const g=e.loadout[o];if(c.value=g??"",c.disabled=a,l.parentElement.hidden=!ai(g),l.disabled=d.disabled=a,l.value=String(g&&e.loadout.levels?.[g]||0),u.hidden=!g,!g)continue;const v=Vi(g,e.loadout.levels);f.dataset.rarity=v.rarity,f.textContent=pd[v.rarity],h.textContent=v.summary}s.disabled=a||!r}}const Ir={standard:"일반 피해",reinforced:"일반 피해",split_round:"다회 피해",follow_up:"추가 피해",finisher:"추가 피해",execution:"추가 피해",resonance:"추가 피해",mixed:"추가 피해",vulnerability:"취약",pain:"취약",wounding_round:"상처 피해",serrated_round:"상처 피해",explosive:"폭발 피해",highExplosive:"폭발 피해",dispersal:"폭발 피해",residual:"폭발 피해",copy:"복제",vent_round:"열 소모",transmute_round:"상처 전환",amplify_round:"지원",lead_round:"지원",overheat_round:"지원",insulate_round:"지원",preserve_round:"지원"},Dl={category:"탄종별",base:"피해량",heat:"발열"},Dr=["category","base","heat"];function FM(n,e,t){const i=new Map;for(const u of e.querySelectorAll("[data-round]"))Rt(u.dataset.round)&&i.set(u.dataset.round,u);const s=Object.keys(Ir).filter(Rt),r=[...new Set(s.map(u=>Ir[u]))];let a="category";const o={base:!1,heat:!0},c=document.createElement("select");c.setAttribute("aria-label","탄약 분류"),c.innerHTML='<option value="">전체</option><option value="attack">공격</option><option value="support">지원</option>',n.before(c),c.addEventListener("change",l);function l(){for(const[h,g]of Dr.entries()){const v=d[h],m=g===a,p=m&&g!=="category";v.tabIndex=m?0:-1,v.setAttribute("aria-selected",String(m)),v.textContent=Dl[g]+(p?o[g]?" ↑":" ↓":""),v.setAttribute("aria-label",Dl[g]+(p?o[g]?" 오름차순":" 내림차순":"")),v.title=p?(g==="base"?"기본 피해":"발열")+(o[g]?" 높은 순으로 전환":" 낮은 순으로 전환"):Dl[g],m&&e.setAttribute("aria-labelledby",v.id)}const u=document.createDocumentFragment(),f=s.filter(h=>t(h)&&(!c.value||Mi[h].role===c.value));if(a==="category"){let h="";f.sort((g,v)=>r.indexOf(Ir[g])-r.indexOf(Ir[v]));for(const g of f){const v=Ir[g];if(v!==h){const m=document.createElement("h4");m.textContent=v,u.append(m),h=v}u.append(i.get(g))}}else{const h=a,g=f.sort((v,m)=>{if(h==="base"&&(v==="copy"||m==="copy"))return+(v==="copy")-+(m==="copy");const p=Mi[v][h]-Mi[m][h];return o[h]?p:-p});for(const v of g)u.append(i.get(v))}e.replaceChildren(u),e.scrollTop=0}const d=Dr.map((u,f)=>{const h=document.createElement("button");return h.type="button",h.id=`ammo-sort-${u}`,h.setAttribute("role","tab"),h.setAttribute("aria-controls",e.id),h.addEventListener("click",()=>{u===a&&u!=="category"&&(o[u]=!o[u]),a=u,l()}),h.addEventListener("keydown",g=>{const v={ArrowLeft:-1,ArrowRight:1,Home:-f,End:Dr.length-1-f};if(g.key===" "&&g.stopPropagation(),!Object.hasOwn(v,g.key))return;g.preventDefault();const m=(f+v[g.key]+Dr.length)%Dr.length;m!==f&&(d[m].focus(),d[m].click())}),n.append(h),h});return l(),l}const Zs=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),zM=new Intl.NumberFormat("ko-KR",{minimumFractionDigits:2,maximumFractionDigits:2}),OM={SUPPORT:"지원",HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"},fs=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3});function kM(n){if(!n.source)return"복제 대상 없음";const e={follow_up:"후속",relay_round:"표적 전환",finisher:"종결",execution:"처형",resonance:"동조",mixed:"혼합",convergence_round:"연타 증폭"},t=[];return n.round==="copy"&&t.push(`${Ye[n.source].name} 복제`),n.bonus&&t.push(`${e[n.source]} +${n.bonus}`),n.applied?t.push(`취약 ${n.appliedVulnerability}% · ${n.vulnerabilityTurns??Ye.vulnerability.turns}턴`):n.percent&&t.push(`취약 +${n.percent}%`),n.woundApplied&&t.push(`상처 +${n.woundApplied}`),t.join(" · ")}function Cd(n,e,t=!0){const i=[];if(n.source==="vent_round"&&!n.spentHeat&&i.push("사용할 열 없음"),n.spentHeat&&i.push("열 "+(n.heatBefore+n.spentHeat)+" → "+n.heatBefore),n.convertedWound&&i.push("상처 −"+n.convertedWound+(t?" · 폭발치 +"+n.convertedStack:"")),n.bankUsed&&i.push("축적 +"+n.bankUsed+(n.hits.length?" 사용":" · 타격 없이 소모")),n.inheritance){const{lane:s,wound:r,explosionStack:a}=n.inheritance;i.push(e[s]+" 상태 전파 · 상처 +"+r+" · 폭발치 +"+a)}return n.preserved&&i.push("재고 보존"),i.join(" · ")}function fr(n){const{absorbed:e,removed:t}=n;return[e&&`보호막 −${e}`,t&&`체력 −${t}`].filter(Boolean).join(" · ")}function ep(n,e,t=!1){if(!t&&!n.shared&&!n.absorbed)return"";const i=n.shared;return`${e[n.lane??0]} ${fr(n)}`+(i?` · ${e[i.lane]} 분담 ${i.assigned} (${fr(i)})`:"")}function tp(n,e){const t=n.woundDamage?` <small>${pt("wound")} 상처 +${n.woundDamage}</small>`:"",i=n.impactBonus?` <small>${pt("transfer")} 전이 +${n.impactBonus}</small>`:"";return`<span class="lab-hit"><span>${e}</span> <b data-hit-damage>${n.damage}</b>${t}${i}</span>`}const BM={baseDamage:"기본 피해",capacity:"탄창 용량",openingCapacity:"첫 턴 용량",soloAttackPercent:"단일 공격탄",openingFlashPercent:"교전 시작 취약",turnFlashPercent:"턴 시작 취약",deathFlashPercent:"사망 시 취약",reapplyPercent:"취약 재부여",cooling:"냉각량",openingHeat:"시작 열",heatOnShot:"발사 열",heatOnAttack:"공격탄 추가 열",coolingRateBps:"냉각률",woundLossRateBps:"상처 감소율",movementPercent:"이동 거리",openingVulnerability:"시작 취약",turnVulnerability:"매 턴 취약",preventWoundDecay:"상처 유지",vulnerableStacks:"폭발치",vulnerabilityTurns:"취약 지속시간",vulnerabilityPercent:"취약 증폭률",transferBps:"전이율",vulnerableTransferBps:"전이율",explosionConsumptionPercent:"폭발치 소모율",inheritancePercent:"직전 피해 계승률"};function Lo(n){const e=n.kind.endsWith("Bps")?100:1,t=e===100||n.kind.endsWith("Percent")?"%":"",i=n.hit===void 0?"":`${n.hit+1}타 · `,s=(n.after-n.before)/e;return`${i}${wi[n.id].name} · ${BM[n.kind]} ${fs.format(n.before/e)}${t} → ${fs.format(n.after/e)}${t} (${s>0?"+":""}${fs.format(s)}${t?"%p":""})`}function HM(n,e,t){const i=Number.isFinite(n.before)?`체력 ${n.before} → ${n.after}${n.damage!==n.removed?` · 실제 감소 ${n.removed}`:""}`:"",s=[kM(n),Cd(n,t),i,...n.hits.map(c=>ep(c,t))].filter(Boolean).join(" · "),r=n.explosion?.hits.map(({lane:c,hit:l})=>`<span class="lab-hit lab-blast-hit">${pt("explosive")} ${t[c]} 폭발 <b data-blast-damage>${l.modifiedDamage}</b>${l.woundDamage?` <small>${pt("wound")} 상처 +${l.woundDamage}</small>`:""}</span>`).join("")??"",a=n.hits.reduce((c,l)=>c+l.damage,0),o=r||n.hits.length>1||n.hits.some(c=>c.woundDamage||c.impactBonus)?`<div class="lab-hits">${n.hits.map(c=>tp(c,`${t[c.lane??0]} · ${c.directIndex+1}타`)).join("")}${r}</div>`:"";return`<li><strong class="lab-shot-name">${n.index+1} · ${Ye[n.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${fs.format(n.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${fs.format(n.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${zM.format(bd(n.heatBefore))}</em></span><b data-final-damage>${fs.format(a)}</b></div>
    </div>
    ${s?`<small>${s}</small>`:""}${o}
    <details class="lab-shot-detail"><summary>판정 상세 · ${e} · 열 ${Zs.format(n.heatBefore)} → ${Zs.format(n.heatAfter)}</summary>
    <div>${n.directBases.map(({original:c,adjusted:l},d)=>`<span>${d+1}타 · 기본 ${c} → ${fs.format(l)} · 최종 ${n.hits.find(u=>u.directIndex===d)?.damage??0}</span>`).join("")}
    ${n.activations.map(c=>`<span>${Lo(c)}</span>`).join("")}</div></details></li>`}function VM(n,e){const{shot:t,state:i}=n,s=i.enemies.map(c=>e(c.id)),r=[Ye[t.round].name+" → "+e(n.targetId),pt("damage")+" 피해 "+t.damage],a=t.hits.map(c=>ep(c,s,!!i.enemies[c.lane??0]?.maxShield)).filter(Boolean);t.source==="fork_round"&&!t.hits.some(c=>c.shared)&&r.push(...t.hits.map(c=>s[c.lane]+" 직접 "+c.damage));for(const{lane:c,hit:l}of t.explosion?.hits??[])i.enemies[c]?.maxShield?r.push(s[c]+" 폭발 "+fr(l)):c!==t.explosion?.origin&&r.push(pt("explosive")+" "+s[c]+" 폭발 "+l.damage);t.woundApplied&&r.push("상처 +"+t.woundApplied);const o=t.activations.find(c=>c.kind==="heatOnAttack");return o&&r.push(pt("heat")+" 연속 가열기 +"+(o.after-o.before)),r.push(Cd(t,s)),`<li>${r.filter(Boolean).join(" · ")}${a.map(c=>`<span class="allocation">${c}</span>`).join("")}</li>`}function GM({shotIndex:n,hit:e,activations:t},i){return`<li data-echo><strong class="lab-shot-name">${n+1} · 반향 · ${i}</strong>
    <div class="lab-hits">${tp(e,"턴 종료 타격")}${t.map(Lo).join(" · ")}</div>
    ${e.absorbed?`<small>${fr(e)}</small>`:Number.isFinite(e.before)?`<small>체력 ${e.before} → ${e.after}</small>`:""}</li>`}function np(n,e,t,i="laboratory"){const s=i==="laboratory",r=Object.keys(Mi).filter(Rt);n.innerHTML=`<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-grip-name data-ammo-info tabindex="0" role="group" hidden></span><span data-selected></span></div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    <output class="volley-effects" aria-live="polite"></output>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${s?'<details class="lab-equipment"></details>':""}
    <details class="ammo-drawer" open><summary>탄약 선택</summary>
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel">${r.map(p=>`<button data-round="${p}" data-family="${Ye[p].family}" data-ammo-info>
        <i class="round-mark" aria-hidden="true"></i><b class="lab-ammo-name">${Ye[p].name} <small>${Jt(p)?"지원":"공격"}</small></b>
        <span class="sr-only">${OM[Ye[p].family]} 계열 </span>${hr(p==="standard"?1/0:0,{live:!0})}${bi(p,!0)}</button>`).join("")}</div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;const a=p=>n.querySelector(p),o=[...n.querySelectorAll("[data-round]")],c=FM(a(".lab-sort-tabs"),a(".lab-choices"),p=>oa(e.state.ownedAmmo,p)>0),l=s?UM(a(".lab-equipment"),e):void 0;let d=0,u,f=new Ln,h=[];const g=a(".recipe-error");n.addEventListener("click",p=>{const _=p.target.closest("button");if(!_||_.disabled||!t()||e.state.phase!=="planning")return;const{slot:y,round:x,shift:M,recipe:w}=_.dataset;if(g.textContent="",_.hasAttribute("data-fire")){e.fire();return}if(w!==void 0){const R=h[Number(w)];R&&!e.loadRecipe(R)&&(g.textContent=R.length>e.slots.length?"탄창 용량이 다릅니다.":"이 배열에 필요한 탄약이 부족합니다.");return}if(y!==void 0)d=Number(y);else if(Rt(x))e.edit(d,x)&&(d=(d+1)%e.slots.length);else if(M){const R=d+Number(M);e.swap(d,R)&&(d=R)}else if(_.hasAttribute("data-clear"))e.edit(d,null);else return;m()});function v(p){if(!t()||p.defaultPrevented||p.isComposing||p.repeat||p.ctrlKey||p.altKey||p.metaKey||p.target instanceof Element&&p.target.closest("input, textarea, select, summary, [contenteditable]")||e.state.phase!=="planning")return;const _=/^[1-6]$/.test(p.key)&&n.querySelector(`[data-slot="${Number(p.key)-1}"]`);_?(p.preventDefault(),d=Number(_.dataset.slot),e.edit(d,null),a(`[data-slot="${Number(p.key)-1}"]`).focus()):p.code==="KeyR"?(p.preventDefault(),e.fire()):p.code==="Space"&&!(p.target instanceof Element&&p.target.closest("button:not([data-slot])"))&&(p.preventDefault(),d=0,e.clearMagazine(),a("[data-slot]").focus())}window.addEventListener("keydown",v);function m(p=e.preview()){n.dispatchEvent(new Event("ammo-redraw",{bubbles:!0})),d=Math.min(d,e.slots.length-1),u!==e.loadout&&(u=e.loadout,f=new Ln(u,e.era),o.forEach(N=>{N.querySelector(".ammo-stats-row").outerHTML=bi(N.dataset.round,!0,f)}));const _=e.state,y=_.phase==="planning",x=e.snapshot,M=p.filter(N=>N.kind==="shot"||N.kind==="support"),w=e.frames.filter(N=>N.kind==="shot"||N.kind==="support"),R=new Set(w.map(N=>N.kind==="support"?N.support.index:N.shot.index)),T=y?M:w,b=y?p:e.frames,S=e.frames.at(-1),A=e.slots.flatMap((N,W)=>N?[W]:[]),D=A.indexOf(d);function U(N,W,le){const se=new Map;for(const ge of N){if(ge.kind!=="support")continue;const Se=ge.support,Ae=Ye[Se.round],I=N.flatMap(re=>{if(re.kind!=="shot")return[];const ne=re.shot.supportUses.find(ve=>ve.index===Se.index);return ne?[{slot:W[re.shot.index]+1,useful:ne.useful}]:[]}),q=(Ae.scope==="다음 탄"||Ae.scope==="남은 탄")&&!I.length&&Se.applied&&le,K=[Ae.name,Ae.scope,Se.note,...I.map(re=>re.slot+"번 칸"+(re.useful?"":" · 적용 효과 없음")),q?"남은 대상 없음":"",Se.heatBefore!==Se.heatAfter?"열 "+Se.heatBefore+" → "+Se.heatAfter:""];se.set(Se.index,{text:K.filter(Boolean).join(" · "),warning:!Se.applied||q||I.length>0&&I.every(re=>!re.useful)})}return se}const F=U(M,A,!0),z=U(w,e.committedCells,_.phase!=="firing"),O=(_.effects??[]).map(N=>Ye[N.round].scope+" · "+N.note);!y&&S?.kind==="support"&&!S.support.applied&&O.push(Ye[S.support.round].name+" · "+S.support.note),_.bank&&O.push("이번 턴 첫 공격 +"+_.bank),y&&A.length&&e.slots.every(N=>!N||Jt(N))&&O.push("지원탄만 장전 · 적 행동 진행");const X=p.at(-1)?.state;y&&M.length<A.length&&O.push("표적 소진 · 남은 탄 미사용"),!s&&X?.phase==="defeat"&&O.push("사망 예상");const G=p.find(N=>N.kind==="turn");if(G?.state.divisionQueue.length&&O.push("분열 대기 "+G.state.divisionQueue.length),X&&G&&X.phase==="planning"){const N=G.state.enemies.filter(le=>le.revivalPending).length;N&&O.push("다음 턴 부활 "+N);const W=X.enemies.filter(le=>le.origin==="division"&&le.hp>0&&!_.enemies.some(se=>se.id===le.id));W.length&&O.push("분열체 등장 "+W.length)}y&&D>=0&&O.push(F.get(D)?.text??""),a(".volley-effects").textContent=O.filter(Boolean).join(" / ");const ie=document.activeElement,ce=ie?.dataset.slot,Z=ie?.dataset.recipe,te=N=>{const W=_.enemies.find(le=>le.id===N)??X?.enemies.find(le=>le.id===N)??x.stage.enemies.find(le=>le.id===N);return W?`${"origin"in W&&W.origin==="division"?"소형 잔존자":Gt[W.archetype].name} ${W.order}`:"표적"};l?.();const Q=y?A:e.committedCells,oe=NM(n,e,d,T,Q,f);if(a("[data-selected]").textContent=y?`${d+1}번 칸 편집`:"",a(".lab-slots").innerHTML=e.slots.map((N,W)=>{const le=Q.indexOf(W),se=T.find(E=>(E.kind==="shot"?E.shot.index:E.support.index)===le),ge=se?.kind==="shot"&&se.shot.round===N?se.shot:void 0,Se=b.find(E=>E.kind==="echo"&&E.echo.shotIndex===le),Ae=(y?F:z).get(le)?.text,I=N?bi(N,!0,f,{shot:ge,labels:se?.state.enemies.map(E=>te(E.id)),supportDetail:Ae,modifiers:ge?.activations.filter(E=>E.kind==="baseDamage"&&E.id!==e.loadout.grip).map(Lo),echo:Se?.kind==="echo"?Se.echo.hit:void 0,resourceDetail:ge&&se?Cd(ge,se.state.enemies.map(E=>te(E.id)),!1):void 0}):"",q=N!==null&&(!y&&(_.phase!=="firing"||!_.enemies.some(E=>E.hp>0))&&!R.has(le)||y&&M.length>0&&le>=M.length),K=y&&F.get(le)?.warning,re=e.slots[d],ne=re&&Jt(re)&&Ye[re].scope==="남은 탄",ve=M.some(E=>E.kind==="shot"&&E.shot.index===le&&E.shot.supportUses.some($=>$.index===D&&(!ne||$.useful))),de=S?.kind==="support"&&S.support.index===le&&!y,_e=!q&&oe.badge(W),He=oe.possible(W),ze=q?y?"미발사 예상":"미발사":"",L=ve&&N?'<span class="slot-recipient">'+pt("support")+'<span class="sr-only">지원 대상</span></span>':K?'<span aria-hidden="true">⚠</span><span class="sr-only">효과 없음</span>':"";return`<button ${ve&&N?"data-recipient":""} ${de&&N?"data-activating":""}
          data-slot="${W}" data-round-id="${N??""}" data-family="${N?Ye[N].family:""}" aria-pressed="${W===d}"
          ${y?"":"disabled"} ${N||He?"data-ammo-info":""} ${_e?"data-grip-bonus":""}
          ${q?"data-unfired":""} ${He?"data-grip-possible":""}>
          <small>${W+1}<span class="sr-only">번 칸</span>${L}</small>
          <i class="round-mark"></i><b>${N?Ye[N].name:"빈 칸"}</b>
          <span class="slot-value">${ze||(N?Rd(N,f,ge):"—")}</span>
          ${_e||""}${He?'<em class="grip-cue">'+pt("grip")+"</em>":""}
          ${N?`<template data-ammo-details>${ze?Qe("stock","",ze):I}</template>`:""}</button>`}).join(""),oe.bind(o),ce!==void 0&&y){const N=Math.min(Number(ce),e.slots.length-1);a(`[data-slot="${N}"]`).focus({preventScroll:!0})}o.forEach(N=>{const W=N.dataset.round,le=e.slots.filter((se,ge)=>ge!==d);N.disabled=!y||oa(_.remainingAmmo,W,le)<=0,N.querySelector("[data-stock]").textContent=W==="standard"?"∞":String(_.remainingAmmo[W]??0)}),n.querySelectorAll("[data-shift],[data-clear]").forEach(N=>{const W=d+Number(N.dataset.shift??0);N.disabled=!y||W<0||W>=e.slots.length}),a("[data-fire]").disabled=!e.canFire;const B=[...s?[{label:"추천 탄창",rounds:x.build.magazine},...(x.build.recipes??[]).map((N,W)=>({label:`배열 ${W+2}`,rounds:N}))]:[],...e.lastMagazine?[{label:"직전 탄창",rounds:e.lastMagazine}]:[],{label:"표준탄 채우기",rounds:Array(e.slots.length).fill("standard")}];h=B.map(N=>N.rounds),a(".lab-recipes").innerHTML=B.map(({label:N,rounds:W},le)=>`<button data-recipe="${le}" ${y&&W.length<=e.slots.length?"":"disabled"}>${N}${W.length>e.slots.length?" · 용량 불일치":dr(_.remainingAmmo,W)?"":" · 부족"}</button>`).join(""),Z!==void 0&&y&&n.querySelector(`[data-recipe="${Z}"]`)?.focus({preventScroll:!0}),a("[data-preview]").innerHTML=M.length?`<ol>${p.map(N=>{const W=N.events.flatMap(se=>se.type==="burst"?se.hits.map(({targetId:ge,hit:Se})=>`<li>파열 → ${te(ge)} · ${fr(Se)}</li>`):[]).join("");return(N.kind==="shot"?VM(N,te):N.kind==="support"?`<li>${F.get(N.support.index)?.text}</li>`:N.kind==="echo"?`<li>${pt("echo")} 반향 → ${te(N.targetId)} · 피해 ${N.echo.hit.damage}${N.state.enemies.some(se=>se.id===N.targetId&&se.maxShield)?" · "+fr(N.echo.hit):""}</li>`:N.kind==="turn"?`<li>냉각 −${Zs.format(N.cooling)} · 열 ${Zs.format(N.state.weaponHeat)}</li>`:N.kind==="cleanup"?N.events.map(se=>{if(se.type==="shieldRestore")return`<li>${pt("shield")} ${te(se.enemyId)} · 보호막 +${se.amount} → ${se.max} / ${se.max}</li>`;if(se.type==="revive"){const ge=N.state.enemies.find(Se=>Se.id===se.enemyId);return`<li>${te(se.enemyId)} 부활 · 체력 1${ge?.maxShield?" · 보호막 0":""}</li>`}return""}).join(""):N.kind==="approach"&&N.damage?`<li>${te(N.actorId)} → 체력 −${N.damage}${N.lethal?" · 사망":""}</li>`:"")+W}).join("")}</ol>`:y?"탄약을 한 발 이상 장전하세요.":"사격 준비 중 확인할 수 있습니다.",a("[data-log]").innerHTML=e.frames.length?`<ol>${e.frames.map(N=>N.kind==="shot"?HM(N.shot,te(N.targetId),N.state.enemies.map(W=>te(W.id))):N.kind==="support"?`<li>${z.get(N.support.index)?.text}</li>`:N.kind==="echo"?GM(N.echo,te(N.targetId)):N.kind==="turn"?`<li>냉각 −${Zs.format(N.cooling)} · 열 ${Zs.format(N.state.weaponHeat)} ${N.activations.map(Lo).join(" · ")}</li>`:"").join("")}</ol>`:"<p>아직 발사한 탄이 없습니다.</p>"}return{render:m,reset(){d=0,g.textContent="",c()},destroy(){window.removeEventListener("keydown",v)}}}const ph={approach:"접근 거리",advance:"특수 접근 거리",preparation:"준비 행동 수",summonHp:"새끼 체력",burstDamage:"파열 피해",burstRadius:"파열 반경"},$M={remnant:["approach"],pouncer:["preparation","advance"],rambeast:["approach","preparation","advance"],burstSac:["approach","burstDamage","burstRadius"],artillery:["preparation"],broodmother:["approach","preparation","summonHp"],colossus:["approach","preparation","advance"]},WM={remnant:"●",pouncer:"◆",rambeast:"⬟",burstSac:"✹",artillery:"▲",broodmother:"✦",colossus:"⬢"},ho=n=>Math.round(n*100)/100;function pi(n,e,t,i=!1){return`<label>${e}<input type="number" data-field="${n}" step="${i?"1":"any"}" value="${ho(t)}"></label>`}function XM(n,e,t,i){let s=t??e.enemies[0]?.id,r=s?null:"remnant",a=!1,o="";const c=()=>e.enemies.find(m=>m.id===s),l=()=>{e.id="custom-stage",e.name="사용자 배치",e.purpose="",i(s)};function d(){const m=c(),{arena:p,enemies:_}=e,y=m?ti(m):null,x=m?.archetype==="burstSac"&&y!==null,M=x?y.burstRadius:pa.radiusMeters,w=m?aa(_,m,M):[],R=[..._].sort((T,b)=>T.order-b.order);n.innerHTML=`<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${_.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries(Gt).map(([T,b])=>`<button data-place="${T}" aria-pressed="${r===T}" ${_.length>=Oi?"disabled":""}>${b.name}</button>`).join("")}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${p.halfWidth*2}/${p.depth}">${R.map(T=>{const b=Gt[T.archetype].footprint;return`<button data-marker="${Ot(T.id)}" class="floor-marker" data-near="${w.includes(T)}" data-type="${T.archetype}" aria-label="${Gt[T.archetype].name} ${T.order} 선택" aria-pressed="${T.id===s}" style="left:${(T.position.x/p.halfWidth+1)*50}%;bottom:${T.position.z/p.depth*100}%;width:${b/p.halfWidth*100}%;height:${2*b/p.depth*100}%"><b>${WM[T.archetype]}</b><small>${T.order}</small></button>`}).join("")}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${o||(r?`${Gt[r].name} · 놓을 위치를 누르세요.`:m?"바닥을 누르거나 표식을 끌어 위치를 바꿉니다.":"감염체를 고른 뒤 바닥을 누르세요.")}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${_.length?"":"disabled"}>모두 비우기</button></div>
    <div class="edit-roster">${R.map(T=>`<button data-enemy="${Ot(T.id)}" aria-pressed="${T.id===s}"><b>${T.order} · ${Gt[T.archetype].name}</b><span>HP ${T.hp.toLocaleString("ko-KR")}</span></button>`).join("")||"<p>배치된 감염체가 없습니다.</p>"}</div>
    ${m&&y?`<div class="section-title"><h3>${Gt[m.archetype].name}</h3><div><button data-duplicate ${_.length>=Oi?"disabled":""}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${pi("x","좌우 X",m.position.x)}${pi("z","앞뒤 Z",m.position.z)}${pi("hp","최대 체력",m.hp,!0)}</div>
    <p class="neighbor-readout">${x?"사망 파열":"인접 폭발"} · 반경 ${ho(M)} m · ${w.length?w.map(T=>`${T.order}번 ${Gt[T.archetype].name}`).join(", "):"인접 표적 없음"}</p>
    <details data-advanced ${a?"open":""}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${pi("distance","시작 거리 (m)",Math.hypot(m.position.x,m.position.z))}
    ${$M[m.archetype].map(T=>pi(T,T==="preparation"&&m.archetype==="broodmother"?"소환 사이 이동 횟수":ph[T],y[T],["preparation","summonHp","burstDamage"].includes(T))).join("")}
    ${pi("initialHp","시작 체력",m.initialHp??m.hp,!0)}${pi("initialVulnerability","시작 취약 %",m.initialVulnerability??0,!0)}${pi("initialExplosion","시작 폭발치",m.initialExplosion??0,!0)}${pi("initialHeat","시작 열",e.initialHeat??0,!0)}
    ${m.archetype==="remnant"?`<label>소환 주인<select data-owner><option value="">독립</option>${_.filter(T=>T.archetype==="broodmother").map(T=>`<option value="${Ot(T.id)}" ${m.ownerId===T.id?"selected":""}>무덤어미 ${T.order}</option>`).join("")}</select></label>`:""}</div></details>`:""}
    </section>`,n.querySelector("details")?.addEventListener("toggle",T=>{a=T.target.open})}function u(){const m=e.enemies.length+1;let p="e"+m;for(;e.enemies.some(_=>_.id===p);)p+="-new";return{id:p,order:m}}function f(m){s=m,r=null,o="",i(m),d()}function h(m,p){const _=e.enemies.find(x=>x.id===p),y=_?{..._,position:m}:r&&e.enemies.length<Oi?{...u(),archetype:r,hp:Gt[r].hp,position:m}:void 0;y&&(ma(e.arena,e.enemies,y)?(_?_.position=m:(y.order=So(e.enemies),e.enemies.push(y)),s=y.id,r=null,o="",l()):o="경계 안의 겹치지 않는 위치를 선택하세요.",d())}function g(m,p,_){const y=m.getBoundingClientRect();return{x:ho(((p-y.left)/y.width*2-1)*e.arena.halfWidth),z:ho((1-(_-y.top)/y.height)*e.arena.depth)}}let v;n.onpointerdown=m=>{const p=m.target.closest("[data-marker]");!p||m.button!==0||(p.setPointerCapture(m.pointerId),v={id:p.dataset.marker,startX:m.clientX,startY:m.clientY,pointer:m.pointerId,marker:p})},n.onpointermove=m=>{if(!v||v.pointer!==m.pointerId)return;const p=v.marker.parentElement,_=g(p,m.clientX,m.clientY);v.marker.style.left=`${(_.x/e.arena.halfWidth+1)*50}%`,v.marker.style.bottom=`${_.z/e.arena.depth*100}%`},n.onpointercancel=()=>{v=void 0,d()},n.onpointerup=m=>{if(!v||v.pointer!==m.pointerId)return;const{id:p,startX:_,startY:y,marker:x}=v;v=void 0,Math.hypot(m.clientX-_,m.clientY-y)>4?h(g(x.parentElement,m.clientX,m.clientY),p):f(p)},n.onclick=m=>{const p=m.target,_=p.closest(".arena-floor");if(_&&!p.closest("[data-marker]")){h(g(_,m.clientX,m.clientY),r?void 0:s);return}const y=p.closest("button");if(!y||y.disabled)return;const x=c();if(o="",y.dataset.place)r=y.dataset.place,s=void 0;else if(y.dataset.enemy||y.dataset.marker){f(y.dataset.enemy??y.dataset.marker);return}else if(y.hasAttribute("data-empty"))e.enemies=[],s=void 0,r="remnant",l();else if(x&&y.hasAttribute("data-remove"))e.enemies=e.enemies.filter(M=>M.id!==x.id&&M.ownerId!==x.id),s=e.enemies[0]?.id,s||(r="remnant"),l();else if(x&&y.hasAttribute("data-duplicate")&&e.enemies.length<Oi){const M={...structuredClone(x),...u()},w=wd(e.arena,e.enemies,M);w?(M.position=w,M.order=So(e.enemies),e.enemies.push(M),s=M.id,l()):o="복제할 공간이 없습니다."}else return;d()},n.onchange=m=>{const p=m.target,_=p.dataset.field,y=c();if(!y)return;const x=structuredClone(y),M={...e,enemies:e.enemies.map(w=>w.id===y.id?x:w)};if(p.hasAttribute("data-owner"))p.value?x.ownerId=p.value:delete x.ownerId;else{const w=p.valueAsNumber;if(_==="x"||_==="z")x.position[_]=w;else if(_==="distance"){const R=w/Math.hypot(x.position.x,x.position.z);x.position={x:x.position.x*R,z:x.position.z*R}}else if(_==="hp"||_==="initialHp"||_==="initialExplosion"||_==="initialVulnerability")x[_]=w;else if(_==="initialHeat")M.initialHeat=w;else if(_&&Object.hasOwn(ph,_))x.overrides={...x.overrides,[_]:w};else return}Yf(M)?(Object.assign(e,M),o="",l()):o="좌표, 체력 또는 행동 수치를 확인하세요.",d()},d()}function Ho(n){if(n!==null&&typeof n=="object"&&!Object.isFrozen(n)){for(const e of Object.values(n))Ho(e);Object.freeze(n)}return n}function Kt(n,e,t,i,s,r,a){const o={};return ri.forEach((c,l)=>{const d=r[l];d&&(o[c]=d)}),{version:1,id:n,name:e,purpose:t,weapon:"p220",magazine:i,ownedAmmo:s,attachments:o,...a&&{recipes:a}}}const xn=Ho([Kt("B0","표준 대조군","표준탄 네 발의 기준 피해",["standard","standard","standard","standard"],{},[]),Kt("B1","취약·후속 연쇄","취약한 적에 대한 약점탄과 후속 피해 비교",["vulnerability","reinforced","pain","follow_up","finisher"],{vulnerability:4,reinforced:4,pain:4,follow_up:4,finisher:4},["extendedBarrel","muzzleBrake","extendedMagazine","pistolScope","highPowerLaserSight"]),Kt("B2","상처·다단 집중","상처와 다단 타격의 연계",["serrated_round","split_round","wounding_round","split_round","follow_up"],{serrated_round:4,split_round:8,wounding_round:4,follow_up:4},["matchBarrel","compensator","extendedMagazine","reflexSight","tacticalFlashlight"]),Kt("B3","연속 사격","탄종이 이어지는 구간과 표적 전환 비교",["reinforced","split_round","split_round","follow_up","copy"],{reinforced:6,split_round:12,follow_up:6,copy:6},["heavyBarrel","muzzleBrake","extendedMagazine","pistolScope","tacticalFlashlight","texturedGrip"]),Kt("B4","반복 기폭","폭발탄과 분열탄을 교차해 인접 적에게 피해",["explosive","split_round","explosive","split_round","explosive"],{explosive:12,split_round:8},["matchBarrel","compensator","extendedMagazine","reflexSight","highIntensityFlashlight"]),Kt("B5","공간 확산","이웃에 폭발 중첩을 퍼뜨리고 잔류탄으로 기폭",["dispersal","highExplosive","dispersal","split_round","residual"],{dispersal:6,highExplosive:3,split_round:3,residual:3},["matchBarrel","compensator","extendedMagazine","reflexSight","highIntensityFlashlight"]),Kt("B6","압축 삼연발","첫 탄과 끝 탄의 화력을 후속탄과 조합",["reinforced","follow_up","finisher"],{reinforced:4,follow_up:4,finisher:4},["extendedBarrel","linearCompensator","lightweightMagazine","openingSight",void 0]),Kt("B7","홀수와 짝수","다단 타격과 장전 위치 비교",["wounding_round","split_round","lead_round","split_round","copy"],{wounding_round:4,split_round:8,lead_round:4,copy:4},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalFlashlight","heavyGrip"]),Kt("B8","취약·처형","약점탄과 후속타로 체력을 낮추고 처형",["vulnerability","pain","follow_up","execution"],{vulnerability:4,pain:4,follow_up:4,execution:4},["extendedBarrel","linearCompensator",void 0,"microRedDot","laserSight"]),Kt("B9","대형 표적 지속전","장기전의 상처와 열 관찰",["serrated_round","serrated_round","split_round","split_round","follow_up"],{serrated_round:20,split_round:20,follow_up:10},["matchBarrel","compensator","extendedMagazine","pistolScope","focusedFlashlight","texturedGrip"]),Kt("B10","중첩 증폭과 상처 전환","상처 6을 12로 늘린 뒤 일부를 폭발치로 바꾼다.",["amplify_round","serrated_round","transmute_round","split_round"],{amplify_round:2,serrated_round:2,transmute_round:2,split_round:2},[]),Kt("B11","지원과 타격","지원탄과 다단 타격의 순서 비교",["lead_round","split_round","standard","finisher"],{lead_round:2,split_round:2,finisher:2},[void 0,void 0,void 0,void 0,void 0,"tacticalGrip"]),Kt("B12","열 소모와 축열","발열을 두 배로 늘리고 열을 소비한 뒤 냉각을 막는다.",["overheat_round","standard","vent_round","insulate_round"],{overheat_round:2,vent_round:2,insulate_round:2},[],[["overheat_round","vent_round","standard","insulate_round"]]),Kt("B13","과열과 방열","발열을 쌓고 방열탄으로 열을 직접 피해로 바꾼다.",["overheat_round","split_round","standard","vent_round"],{overheat_round:2,split_round:2,vent_round:2},["lightweightBarrel","muzzleBrake"]),Kt("B14","종결과 보존","마지막에 장전한 종결탄을 보존해 다음 탄창에서도 사용한다.",["standard","standard","preserve_round","finisher"],{preserve_round:1,finisher:1},[],[["standard","standard","standard","finisher"]]),Kt("B15","상처와 취약","상처 감소와 취약 지속시간 비교",["serrated_round","reinforced","vulnerability","follow_up"],{serrated_round:2,reinforced:2,vulnerability:2,follow_up:2},[void 0,void 0,void 0,void 0,"tacticalFlashlight"]),Kt("B16","확산과 취약","같은 배열을 밀집 전장과 산개 전장에서 비교한다.",["vulnerability","dispersal","split_round","standard"],{dispersal:2,vulnerability:2,split_round:2},[void 0,void 0,void 0,void 0,"highIntensityFlashlight"]),Kt("B17","공격 전용 비교","지원 슬롯을 모두 공격에 사용한다.",["standard","reinforced","split_round","vent_round"],{reinforced:2,split_round:2,vent_round:2},[])]);function St(n,e,t,i,s,r){return{id:"e"+n,order:n,archetype:e,hp:t,position:{x:i,z:s},...r?{ownerId:r}:{}}}function Tn(n,e,t,i,s=Number(n.slice(1))){return{version:1,id:n,name:e,purpose:t,seed:s,arena:{...Sd},enemies:i}}const ip=[St(1,"burstSac",45,0,9),St(2,"remnant",60,-1.2,9.5),St(3,"remnant",90,1.25,9.6)],qM=ip.map(n=>{const e=Math.sign(n.position.x)*5,t=Math.sqrt(n.position.x**2+n.position.z**2-e**2);return{...n,position:{x:e,z:t}}}),Io=Ho([Tn("T01","단일 표적","표준탄의 한 탄창 피해를 비교한다.",[St(1,"remnant",120,0,8)]),Tn("T02","자동 표적 전환","처치 직후 다음 탄이 어느 적에게 가는지 확인한다.",[St(1,"remnant",50,-2.8,7),St(2,"remnant",50,0,9),St(3,"remnant",50,2.8,11)]),Tn("T03","도약 준비","잔존자를 공격하는 동안 도약수가 몸을 낮춘다.",[St(1,"remnant",90,-2,8),St(2,"pouncer",60,2,9)]),Tn("T04","무거운 충각","버티는 충각수에게 취약·후속 연쇄를 반복한다.",[St(1,"rambeast",325,0,10)]),Tn("T05","밀집한 무리","폭발과 파열낭이 이웃에게 닿는다.",ip),Tn("T06","흩어진 무리","밀집 시험과 같은 적을 폭발 반경 밖에 둔다.",qM,5),Tn("T07","포격 예고","충전 중인 포격체가 발사하기 전에 처치한다.",[St(1,"remnant",70,-2.3,8),St(2,"artillery",100,2,10)]),Tn("T08","무덤어미 집중","새끼를 거느리는 무덤어미 본체를 겨눈다.",[St(1,"broodmother",350,0,9)]),Tn("T09","파열과 소환","파열낭을 먼저 터뜨리고 어미를 집중 공격한다.",[St(1,"burstSac",40,-1.8,9),St(2,"broodmother",300,0,9),St(3,"remnant",35,.25,10.8,"e2")]),Tn("T10","네 마리 혼성전","접근 속도가 다른 네 적을 상대한다.",[St(1,"pouncer",60,-3.6,10),St(2,"rambeast",250,-1,12),St(3,"remnant",50,1.8,10),St(4,"remnant",50,4.2,11)]),Tn("T11","성채수 2,000 HP","지속 피해와 유한 탄약을 측정하는 대형 표적 시험.",[St(1,"colossus",2e3,0,13)]),Tn("T12","가득 찬 소환 자리","네 자리가 찼을 때의 소환 시도와 어미 처치 후 남는 새끼를 확인한다.",[St(1,"broodmother",350,0,10),St(2,"remnant",35,-2,10,"e1"),St(3,"remnant",35,2,10,"e1"),St(4,"remnant",35,.5,12,"e1")])]);function An(n,e,t,i=[]){return{version:1,id:n,stageId:n,buildId:e,alternatives:i,difficulty:t}}const Hr=Ho([An("T01","B0","입문",["B10","B11","B13","B14","B17"]),An("T02","B6","입문",["B15"]),An("T03","B6","표준",["B8"]),An("T04","B1","표준"),An("T05","B5","표준",["B16","B12","B15"]),An("T06","B5","배치 비교"),An("T07","B6","표준"),An("T08","B1","압박",["B2"]),An("T09","B4","압박"),An("T10","B3","압박"),An("T11","B9","지속전 시험"),An("T12","B2","소환 시험",["B7"])]);function sp(n,e){const t=n.arena,i=[...n.enemies].sort((r,a)=>r.order-a.order).map(r=>{const a=ti(r);return[r.id,r.order,r.archetype,r.ownerId??null,r.position.x,r.position.z,r.hp,r.initialHp??r.hp,r.initialVulnerability??0,r.initialExplosion??0,a.approach,a.advance,a.preparation,a.summonHp,a.burstDamage,a.burstRadius]}),s=Object.keys(Mi).filter(Rt).map(r=>e.ownedAmmo[r]??0);return JSON.stringify([n.id,n.seed,n.initialHeat??0,t.halfWidth,t.depth,t.neighborRadius,i,e.id,e.weapon,s,ri.map(r=>e.attachments[r]??null),e.magazine,e.recipes??[],e.attachments.levels??{}])}const jM=new Map(Hr.map(n=>{const e=Io.find(i=>i.id===n.stageId),t=xn.find(i=>i.id===n.buildId);return[n.id,sp(e,t)]}));function YM(n,e){return jM.get(e.id)===sp(n.stage,n.build)}const Dc=Object.keys(Mi).filter(Rt);function ZM(){return{version:1,stage:{version:1,id:"custom-stage",name:"사용자 배치",purpose:"",seed:1,arena:{...Sd},enemies:[]},build:{...structuredClone(xn[0]),id:"custom-build",name:"사용자 빌드",ownedAmmo:Object.fromEntries(Dc.filter(n=>n!=="standard").map(n=>[n,5]))}}}function KM(n,e,t){let i=structuredClone(e);const s=()=>new Ic(i.build.attachments,i.build.magazine,i.build.ownedAmmo);let r=s(),a=!0,o=0;n.innerHTML=`<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small>표준탄 ${hr(1/0)}</small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;const c=p=>n.querySelector(p),l=p=>{c(".editor-message").textContent=p},d=()=>{const p=r.locked;if(!p)return;const _={...i,build:{...i.build,attachments:{...r.loadout},magazine:[...p]}};return la(_)?structuredClone(_):void 0};function u(){const p=new Ln(r.loadout),_=!!d();c("[data-start-custom]").disabled=!i.stage.enemies.length||!_,c("[data-draft-title]").textContent=i.stage.name,c("[data-export]").disabled=c("[data-save]").disabled=!_;const y=xn.map(x=>`<option value="${x.id}" ${i.build.id===x.id?"selected":""}>${x.id} · ${x.name}</option>`).join("");c("[data-editor-build]").innerHTML=(xn.some(x=>x.id===i.build.id)?"":'<option selected value="">사용자 빌드</option>')+y,c(".editor-magazine").innerHTML=r.slots.map((x,M)=>`<label>${M+1}번 칸<select data-editor-slot="${M}"><option value="">빈 칸</option>${Dc.map(w=>`<option value="${w}" ${x===w?"selected":""} ${oa(i.build.ownedAmmo,w,r.slots.filter((R,T)=>T!==M))>0?"":"disabled"}>${Ye[w].name} · ${Ye[w].role==="support"?"지원":"공격"}</option>`).join("")}</select></label>`).join(""),c(".editor-equipment").innerHTML=ri.map(x=>{const M=r.loadout[x],w=ai(M)?`<div class="lab-level"><span>강화 +</span><input type="number"
          min="0" step="1" inputmode="numeric" data-editor-level="${M}" aria-label="${ei[x]} 강화 단계"
          value="${r.loadout.levels?.[M]??0}"><button data-clear-level="${M}">초기화</button></div>`:"";return`<div><label>${ei[x]}<select data-gear="${x}"><option value="">미장착</option>${md.filter(R=>qi[R].slot===x).map(R=>`<option value="${R}" ${r.loadout[x]===R?"selected":""}>${qi[R].name}</option>`).join("")}</select></label>${w}</div>`}).join(""),c(".editor-stock").innerHTML=Dc.filter(x=>x!=="standard").map(x=>`<label>${Ye[x].name}${bi(x,!1,p)}<input data-owned="${x}" type="number" min="0" step="1" value="${i.build.ownedAmmo[x]??0}"></label>`).join("")}function f(){XM(c(".arena-editor"),i.stage,i.targetId,p=>{p?i.targetId=p:delete i.targetId,u()})}function h(){try{c("[data-saved]").innerHTML=IM().map(p=>`<option value="${Ot(p)}">${Ot(p)}</option>`).join("")}catch{l("이 브라우저에서 로컬 저장소를 읽을 수 없습니다.")}c("[data-load]").disabled=!c("[data-saved]").options.length}function g(p){++o,i=structuredClone(p),r=s(),f(),u()}function v(p){i.build=structuredClone(p),r=s(),u()}function m(){Object.assign(i.build,{id:"custom-build",name:"사용자 빌드",purpose:"",recipes:[]}),u()}return n.onchange=async p=>{const _=p.target,y=_.dataset;if(!_.closest(".arena-editor")){if(y.import!==void 0&&_.files?.[0]){const x=++o;try{const M=Zf(await _.files[0].text());a&&o===x&&(g(M),l("설정을 가져왔습니다."))}catch(M){a&&o===x&&l(M.message)}_.value="";return}if(y.editorBuild!==void 0){const x=xn.find(M=>M.id===_.value);x&&v(x)}else if(y.editorSlot!==void 0)r.edit(Number(y.editorSlot),_.value||null,i.build.ownedAmmo)&&m();else if(y.editorLevel)r.setLevel(y.editorLevel,_.valueAsNumber)?m():u();else if(y.gear)r.equip(y.gear,_.value||void 0,i.build.ownedAmmo)&&m();else if(Rt(y.owned)&&y.owned!=="standard"){const x=_.valueAsNumber;if(!Number.isSafeInteger(x)||x<0){l("보유량은 0 이상의 정수입니다."),u();return}i.build.ownedAmmo[y.owned]=x,r.fit(i.build.ownedAmmo),m()}}},n.onclick=p=>{const _=p.target.closest("button");if(!_||_.disabled||_.closest(".arena-editor"))return;if(_.dataset.clearLevel&&r.setLevel(_.dataset.clearLevel,0)){m();return}const y=d();try{if(_.hasAttribute("data-start-custom")&&y&&y.stage.enemies.length)t(y);else if(_.hasAttribute("data-save")&&y){const x=c("[data-save-name]").value;PM(x,y),h(),c("[data-saved]").value=x.trim(),l("설정을 저장했습니다.")}else _.hasAttribute("data-load")?(g(LM(c("[data-saved]").value)),l("설정을 불러왔습니다.")):_.hasAttribute("data-export")&&y&&Wf("zombie-shot-setup.json",Kf(y))}catch(x){l(x.message)}},f(),u(),h(),{current:d,destroy(){a=!1,n.onclick=n.onchange=null}}}const JM=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function rs(n,e){return structuredClone({version:1,stage:Io.find(t=>t.id===n.stageId),build:e??xn.find(t=>t.id===n.buildId)})}const QM=()=>xn.map(n=>`<option value="${n.id}">${n.id} · ${n.name}</option>`).join("");function eb(n){n.innerHTML=`<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${Ol}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${Hr.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${Xf}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${QM()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;const e=wh(n),t=M=>n.querySelector(M),i=t("main");let s=Hr[0],r="scenarios",a=structuredClone(xn[0]),o=!1,c,l;const d=document.createElement("div");d.className="lab-scene",t(".scene-dock").append(d);const u=new wf(d),f=new Jf(rs(s),y),h=np(t(".lab-planner"),f,()=>r==="run");u.onSelectTarget=M=>{r==="run"&&f.selectTarget(M)};function g(M){r==="run"&&(a=f.currentBuild(),f.cancel()),r==="editor"&&(l=c?.current(),a=l?.build,o=!0,c?.destroy(),c=void 0),r=M,i.dataset.screen=M,i.dataset.phase=M==="run"?f.state.phase:M,t(".scenario-hub").hidden=M!=="scenarios",t(".setup-screen").hidden=M!=="editor",t(".run-screen").hidden=M!=="run",n.querySelectorAll("[data-nav]").forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.nav===M))),u.resetLabScene(),i.scrollTop=0}function v(){g("scenarios"),t(".scene-dock").append(d),_()}function m(M){g("editor"),c=KM(t(".setup-screen"),M,p)}function p(M){g("run"),t(".run-scene-dock").append(d),o=!0,f.reset(M)}function _(){const{stage:M,build:w}=rs(s);t(".stage-list").innerHTML=Hr.map(T=>`<button data-stage="${T.id}" aria-pressed="${T.id===s.id}"><small>${T.id}</small><b>${Io.find(b=>b.id===T.stageId).name}</b></button>`).join(""),t(".scenario-caption").innerHTML=`<div class="section-title"><span class="stage-tag">${M.id} · ${s.difficulty}</span><small>감염체 ${M.enemies.length}마리</small></div><h2>${M.name}</h2><p>${M.purpose}</p>`,u.resetLabScene(),u.setAttachments(w.attachments),u.setLabEnemies(M.enemies.map(T=>({...T,...T.position,maxHp:T.hp})),M.enemies[0].id,M.arena);const R=s.alternatives.map(T=>xn.find(b=>b.id===T));t(".scenario-build").innerHTML=`<div class="section-title"><h3>추천 빌드 · ${w.name}</h3><small>${w.id} / P220</small></div>
      <div class="recipe-strip">${w.magazine.map((T,b)=>`<span data-family="${Ye[T].family}"><small>${b+1}</small>${Ye[T].name}</span>`).join("")}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${o?`<button data-current-build ${a?"":"disabled"}>현재 빌드로 시작${a?"":" · 빈 칸"}</button>`:""}
      ${R.map(T=>`<button data-alt="${T.id}">${T.id} 비교 · ${T.name}</button>`).join("")}</div>`}function y(M){if(r!=="run")return;const{state:w}=f,R=f.snapshot;M==="reset"&&(u.resetLabScene(),h.reset(),t("[data-run-build]").value=xn.find(D=>D.id===R.build.id)?.id??xn[0].id),qf(n,u,f,M);const T=!f.modified&&YM(R,s);i.dataset.phase=w.phase,t("[data-stage-title]").textContent=R.stage.name;const b=Io.some(D=>D.id===R.stage.id)?R.stage.id:"사용자 전장";t("[data-run-id]").textContent=`${b} / ${R.build.name} · ${T?s.difficulty:"사용자 비교"}`;const S=w.phase==="victory"||w.phase==="defeat",A=t(".combat-result");if(A.hidden=!S,S){const{stats:D}=w,U=f.frames.find(z=>z.kind==="approach"&&z.lethal),F=w.phase==="victory"?"승리":U?.kind==="approach"&&U.action==="ranged"?"포격 · 패배":"접촉 · 패배";A.innerHTML=`<div class="section-title"><h2>${F}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${w.turns}회</b></span><span>활성화 <b>${D.cartridges}발</b></span><span>체력 감소 <b>${JM.format(D.hpRemoved)}</b></span><span>처치 <b>${D.kills}</b></span><span>소환 <b>${D.summons}</b></span></div>
        <details><summary>탄종별 활성화</summary><p>${Object.entries(D.usedAmmo).flatMap(([z,O])=>Rt(z)?[`${Ye[z].name} ${O}발`]:[]).join(" · ")}</p></details>`}h.render()}n.addEventListener("click",x);function x(M){const w=M.target.closest("button");if(!w||w.disabled)return;const R=w.dataset;if(R.nav==="scenarios")r!=="scenarios"&&v();else if(R.nav==="editor")r!=="editor"&&m(r==="run"?f.snapshot:l??ZM());else if(R.stage)s=Hr.find(T=>T.id===R.stage),_();else if(R.startRecommended!==void 0)p(rs(s));else if(R.currentBuild!==void 0&&a)p(rs(s,a));else if(R.alt)p(rs(s,xn.find(T=>T.id===R.alt)));else if(R.editStage!==void 0)m(rs(s));else if(R.target)f.selectTarget(R.target);else if(R.retry!==void 0)f.reset();else if(R.restore!==void 0)p(rs(s));else if(R.editCopy!==void 0)m(f.snapshot);else if(R.applyBuild!==void 0)p({...f.snapshot,build:xn.find(T=>T.id===t("[data-run-build]").value)});else if(R.resultJson!==void 0&&f.state.finalStock){const{state:T}=f;Wf("zombie-shot-result.json",JSON.stringify({version:1,revision:Ol,setup:f.snapshot,outcome:T.phase,turns:T.turns,...T.stats,remainingBeforeRestore:T.finalStock,restoredStock:T.remainingAmmo,actions:f.history},null,2))}}return v(),()=>{f.cancel(),c?.destroy(),h.destroy(),u.destroy(),n.removeEventListener("click",x),e(),n.replaceChildren()}}function Wn(n){let e=2166136261;for(const t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function $t(n,e,t,...i){const s=i.map(([r,a,o,c,l],d)=>({id:"e"+(d+1),order:d+1,archetype:r,hp:a,position:{x:o,z:c},...l?{overrides:l}:{}}));return{version:1,id:n,name:e,purpose:t,arena:{...Sd},seed:0,enemies:s}}const rp=[$t("service-door","정비 통로","잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.",["remnant",82,0,5]),$t("springwell","승강기 구덩이","도약 준비를 보고 다음 탄창의 화력을 정하세요.",["pouncer",83,0,6])],ap=[$t("tank","배수조","파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.",["burstSac",52,-1,5],["remnant",68,1,5]),$t("platform","검문 승강장","포격체가 조준하는 동안 화력을 모으세요.",["artillery",115,0,8,{preparation:1}]),$t("ramp","차량 경사로","충각수가 준비하는 동안 연속 탄창을 시험하세요.",["rambeast",145,0,6])],Pd=[$t("wires","끊어진 전선로","두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.",["pouncer",78,-1,5],["remnant",98,1,6]),$t("drums","연료 집적소","파열낭을 중심으로 모인 적에게 폭발을 연결하세요.",["burstSac",55,0,5],["remnant",90,-1.5,5.6],["remnant",84,1.5,5.5]),$t("canal","유출 수로","도약과 포격 중 먼저 끊을 행동을 고르세요.",["pouncer",80,-2,5],["artillery",112,2.3,8,{preparation:2}]),$t("nursery","부화실","무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.",["broodmother",202,0,7]),$t("axle","폐차 차고","충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.",["rambeast",137,0,4.5],["remnant",70,2.2,5.5])],op=[$t("vault","격납고 입구","밀집한 파열낭을 이용해 충각수를 노리세요.",["burstSac",61,0,4.4],["rambeast",180,-1.8,5],["pouncer",92,1.5,5]),$t("silo","분리 저장고","멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.",["artillery",141,-3,8],["pouncer",102,2,5.3],["remnant",60,0,5]),$t("brood","수문 배양실","무덤어미와 파열낭이 함께 있는 전장입니다.",["burstSac",56,-1.8,5.5],["broodmother",239,0,5.3]),$t("junction","방폭 격벽","양쪽의 충각수가 번갈아 압박합니다.",["rambeast",166,-1.2,4.4],["rambeast",152,1.2,7])],pr=[$t("nest","위험 구역 · 산란장","포격을 차단하거나 무덤어미부터 제거할 수 있습니다.",["artillery",139,-1.7,7],["broodmother",249,.7,6.5]),$t("furnace","위험 구역 · 소각로","세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.",["burstSac",63,0,4],["rambeast",168,-1.8,4.6],["pouncer",109,1.6,4.5],["remnant",66,0,6]),$t("bunker","위험 구역 · 참호","도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.",["rambeast",169,-1,6.4],["artillery",145,3.3,6],["pouncer",111,.8,5.6])],lp=$t("relay-crossfire","중계기 통로","가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.",["remnant",74,0,2.1],["artillery",62,3,7.2,{preparation:1}],["pouncer",108,-2,7]),cp=$t("valve-cluster","밸브 제어실","도약수와 포격체가 파열낭 주변에 모여 있습니다.",["burstSac",53,0,5.8],["artillery",125,-1.5,6.8,{preparation:1}],["remnant",94,1.3,6.2],["pouncer",100,.3,8.1]),ds=$t("extraction-gate","탈출 수문 · 성채수","성채수 체력 50%부터 원거리 충격파를 준비합니다.",["colossus",460,0,8],["burstSac",68,-2.2,8],["artillery",112,2.4,8.5]);[...rp,...ap,...Pd,...op,...pr];function ji(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const _a=14,$n="endless-v1",dp="linear-ammo-v5",Ct={hp:100,capacity:12,bossRecovery:.4,upgradesPerShop:1,startingAmmo:{reinforced:2},rewardStrength:{normal:1,danger:3},victoryCredits:{normal:2,danger:3,boss:4},duplicationsPerShop:1,firstReroll:0,prices:{upgrade:3,ammo:2,duplication:3,catalyst:3,attachment:{common:3,advanced:4,rare:5}},salePrice:1,rerollBase:1,rerollStep:1},Gi=[...Pd,lp],Si=[...op,cp],Ld=[{pool:rp,kind:"normal"},{pool:ap,kind:"normal"},{pool:Pd,kind:"normal"},{pool:Gi,kind:"normal"},{pool:Si,kind:"normal"},{pool:pr,kind:"danger"}],Id={pool:[ds],kind:"boss"},tb=[...Ld,Id],nb=[...Ld,{pool:Gi,kind:"normal"},{pool:Si,kind:"normal"},{pool:Si,kind:"normal"},{pool:pr,kind:"danger"},{pool:Si,kind:"normal"},Id];function up(n,e){const t=ji(tM,Wn(n+":mutations:"+e.id+":"+e.stage.id)),i=[];for(;;){const s=t.find(r=>!i.includes(r)&&nM(e.stage.enemies,[...i,r]));if(!s)return i;i.push(s)}}const hp=[{pool:Gi,kind:"normal"},{pool:Gi,kind:"normal"},{pool:Si,kind:"normal"},{pool:pr,kind:"danger"},{pool:Gi,kind:"normal"},{pool:pr,kind:"danger"},{pool:Si,kind:"normal"},Id],xa=hp.length,_r=n=>Math.floor((n-1)/xa)+1,xr=n=>(n-1)%xa+1,Dd=n=>_r(n)+"-"+xr(n);function ib(n,e){if(e===1)return ds;const t=ji([...Gi,...Si].flatMap(s=>s.enemies).filter(s=>s.archetype!=="broodmother"),Wn(n+":escort")),i=ds.enemies.map((s,r)=>{if(!r)return s;const{archetype:a,hp:o,overrides:c}=t[r-1];return{...s,archetype:a,hp:o,...c&&{overrides:c}}});return i.every(s=>ma(ds.arena,i,s))?{...ds,enemies:i}:ds}function sb(n,e,t,i){const s=ji(n,Wn(t));return s.find(r=>!e.has(r.id))??ji(i,Wn(t+":fallback")).find(r=>!e.has(r.id))??s[0]??i[0]}function fp(n,e){if(!Number.isSafeInteger(e)||e<1)throw new RangeError("층 번호를 확인하세요.");const t=new Set;return hp.map((i,s)=>{const a="encounter-"+((e-1)*xa+s+1),o=`${n}:${$n}:${e}:${s+1}`,{pool:c,kind:l}=e===1&&s<3?Ld[s]:i,d=l==="boss"?ib(o,e):sb(c,t,o,l==="danger"?pr:[...Gi,...Si]);t.add(d.id);const u=structuredClone(d);for(const f of u.enemies)f.floor=e,f.id=a+"-"+f.id,f.ownerId&&(f.ownerId=a+"-"+f.ownerId),f.hp=Eo(f.hp,e),f.initialHp!==void 0&&(f.initialHp=Eo(f.initialHp,e));return{id:a,kind:l,stage:u}})}function rb(n,e=$n){if(e===$n)return fp(n,1);const t=e==="linear-7"?tb:nb,i=new Set;return t.map(({pool:s,kind:r},a)=>{const o="encounter-"+(a+1);let l=ji(s,Wn(n+":stage:"+o)).find(d=>!i.has(d.id));if(!l&&r==="normal"&&(l=ji([...Gi,...Si],Wn(n+":fallback:"+o)).find(d=>!i.has(d.id))),!l)throw new Error(o+"에 배정할 미사용 전장이 없습니다.");return i.add(l.id),{id:o,kind:r,stage:l}})}const ab=Object.freeze(["reinforced","follow_up","finisher","execution","vulnerability","pain","resonance","mixed","copy","wounding_round","serrated_round","split_round","pursuit_round","echo_round","conduit_round","pulse_round","wedge_round","convergence_round","explosive","highExplosive","stickyCharge","dispersal","residual"]),In=Object.freeze([...ab,"vent_round","bequest_round","relay_round","transmute_round","fork_round","linked_round","amplify_round","lead_round","repeat_round","overheat_round","terminal_round","insulate_round","heat_charge_round","preserve_round","bank_round","conduct_round"]),ob=Object.freeze(In.filter(Rt)),lb=In.filter(n=>Cn(n,"v12")),Ei=n=>n==="current"||n==="v13"?ob:n==="v12"?lb:In;function Nc(n,e,t=!1,i="current"){switch(n){case"amplify_round":return Ei(i).some(s=>{const r=ke[s];return!!e[s]&&("wound"in r||"stack"in r&&r.stack>0)});case"terminal_round":return!t||!!e.finisher;case"preserve_round":return Ei(i).some(s=>!Jt(s)&&!!e[s]);default:return!0}}function cb(n,e,t){const i=ji(e,Wn(n)),s=i.find(r=>Jt(r)&&!0);return i.filter(r=>!Jt(r)||r===s).slice(0,3)}const zi=In.filter(n=>"wound"in ke[n]),jn=In.filter(n=>{const e=ke[n];return"stack"in e&&e.stack>0}),Uc=In.filter(Jt),Zr=[...In.filter(n=>"hits"in ke[n]||"secondHit"in ke[n]),"repeat_round"],Xs=In.filter(n=>ke[n].base>=10),qs=["conduit_round","pulse_round","conduct_round"],Vr=["follow_up","relay_round"],Ks=["vent_round","heat_charge_round"],db=["overheat_round","insulate_round"],Nl=["lead_round","terminal_round","resonance","mixed","bank_round","convergence_round"],ub=[...zi,...jn,"vulnerability"],hb=In.filter(n=>!Jt(n)),fb=hb.filter(n=>ke[n].family!==ke.pursuit_round.family),pb=[[zi,[...Zr,"transmute_round","echo_round"],1],[[...zi,...jn],["amplify_round"],1],[[...zi,...jn],["bequest_round"],.7],[jn,["residual"],1],[jn,jn,.65],[["vulnerability"],["pain"],1],[["vulnerability"],[...qs,...Xs,"execution","finisher"],.75],[qs,[...Zr,...Xs],.8],[qs,qs,.65],[Zr,["convergence_round"],1],[fb,["pursuit_round"],.8],[db,Ks,1],[["overheat_round"],["insulate_round"],.8],[In.filter(n=>ke[n].heat>=9),[...Ks,"overheat_round"],.5],[["reinforced"],[...Vr,"repeat_round","copy"],1],[[...Xs,"execution","resonance","mixed","split_round","wedge_round"],Vr,.65],[["copy"],[...zi,...jn,...Vr,"resonance","mixed","execution","split_round"],.7],[Uc,["linked_round"],1],[["lead_round"],[...Xs,...Vr,...qs],.55],[["terminal_round"],["finisher"],1],[["preserve_round"],[...Xs,...zi,...jn,"split_round"],.6],[["resonance"],["resonance"],.8]],mb={matchBarrel:[[...Zr,"fork_round","linked_round","pursuit_round"],1],heavyBarrel:[Xs,.9],extendedMagazine:[Nl,.85],enhancedExtendedMagazine:[Nl,.85],openingExtendedMagazine:[Nl,.85],muzzleBrake:[Ks,.7],linearCompensator:[Ks,.8],compensator:[Ks,.65],lightweightMagazine:[Ks,.5],highPowerLaserSight:[["vulnerability"],1],tacticalFlashlight:[["pain"],1],highIntensityFlashlight:[["pain"],1],focusedFlashlight:[["pain"],1],uvFlashlight:[[...zi,"vulnerability"],1],irFlashlight:[[...jn,"transmute_round","vulnerability"],1],tacticalGrip:[Uc,.85],customGrip:[["mixed"],.8],laserSight:[["vulnerability"],1],tacticalLight:[qs,1],laserLightModule:[["vulnerability"],1],infraredAimingModule:[[...jn,"residual"],1],ergonomicGrip:[[...Vr,"copy"],1],slimGrip:[[...ub,...Uc],.85],reflexSight:[["fork_round"],.8],microRedDot:[["execution"],.5]},Fc=new Map;for(const[n,e,t]of pb)for(const[i,s]of[[n,e],[e,n]])for(const r of i){const a=Fc.get(r)??new Map;for(const o of s)a.set(o,Math.max(a.get(o)??0,t));Fc.set(r,a)}function gb({ownedAmmo:n,attachments:e},t="current"){const i=new Map;function s(a,o){Cn(a,t)&&i.set(a,Math.max(i.get(a)??0,Math.min(1,o)))}const r=Ei(t).filter(a=>(n[a]??0)>0);for(const a of r)Fc.get(a)?.forEach((o,c)=>s(c,o)),n[a]>=2&&s("resonance",.5);r.length>=2&&s("mixed",.5);for(const a of vd(e,void 0,"p220",t)){const o=mb[a];if(o)for(const c of o[0])s(c,o[1]);if(a==="texturedGrip"||a==="rubberGrip"||a==="extraPowerSpringMagazine")for(const c of r)ke[c].base>0&&n[c]===1&&s(c,.8);if((t==="v13"||t==="v12")&&a==="lightweightMagazine"&&s("vulnerability",.5),a==="laserLightModule"&&n.vulnerability)for(const c of Zr)s(c,.8)}return zi.some(a=>n[a])&&(e.rail==="infraredAimingModule"||n.residual)&&s("transmute_round",1),i}function vb(n,e="current"){const t=gb(n,e);return Ei(e).filter(i=>!Jt(i)||Nc(i,n.ownedAmmo,!1,e)).map(i=>({round:i,score:t.get(i)??0}))}function _b(n,e,t){const i=[...n],s=()=>i.splice(Math.floor(t()*i.length),1)[0].round,r=s(),a=s(),o=i.map(({score:d})=>1+Ct.rewardStrength[e]*d);let c=t()*o.reduce((d,u)=>d+u,0);const l=o.findIndex(d=>(c-=d)<0);return[r,a,i.at(l).round]}function xb(n,e,t,i="current"){if(e.kind==="boss")return[];const s=n+":ammo-reward:"+e.id,r=_b(vb(t,i),e.kind,Wn(s));return ji(r,Wn(s+":display"))}function yb(n,e="p220",t=Math.random,i=o1,s=!1,r=s?"original":"current"){const o=_f(r).filter(v=>!n.includes(v)&&Zi(v,e,void 0,r)&&(!s||v!=="enhancedExtendedMagazine"));if(!o.length)return;const c=s?eh:eh.filter(v=>o.some(m=>un(m,r).rarity===v)),l=s?z1:i,d=c.reduce((v,m)=>v+l[m],0);let u=t()*d;const f=c.find(v=>(u-=l[v],u<0)),h=o.filter(v=>un(v,r).rarity===f),g=h.length?h:o;return g[Math.min(g.length-1,Math.floor(t()*g.length))]}const Mb={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduct_round||n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduct_round||n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.transmute_round&&(n.wounding_round||n.serrated_round)||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),rubberGrip:n=>Ti(n)>0};function bb(n){return!!(n.fork_round||n.repeat_round||n.linked_round&&In.some(e=>Jt(e)&&n[e])||n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&yd(e)&&!Jt(e)&&ke[e].family!=="HEALTH"))}function pp(n,e,t="current"){if(t==="current"&&e==="matchBarrel")return!!n.split_round;if(t==="current"||t==="v13"){const i=!!(n.wounding_round||n.serrated_round);if(e==="highPowerLaserSight")return!!n.vulnerability;if(t==="v13"&&e==="uvFlashlight")return!!n.vulnerability&&i;if(t==="v13"&&e==="irFlashlight")return!!n.vulnerability&&!!(n.explosive||n.highExplosive||n.dispersal||n.transmute_round&&i);if(e==="tacticalGrip")return Ei(t).some(s=>Jt(s)&&n[s])}if(t==="v12"&&e==="laserLightModule")return!!n.vulnerability;if(t==="v11"){if(e==="slimGrip")return!!(n.vulnerability||n.wounding_round||n.serrated_round||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal||In.some(i=>Jt(i)&&n[i]));if(e==="ergonomicGrip")return!!(n.follow_up||n.relay_round||n.copy);if(e==="laserLightModule")return!!n.vulnerability}return t==="original"&&(e==="matchBarrel"||e==="heavyBarrel")?bb(n):Mb[e]?.(n)!==!1}function Sb(n,e,t="current"){return Zi(e,"p220",void 0,t)&&!Object.values(n.attachments).includes(e)&&!n.ownedAttachments.includes(e)&&pp(n.ownedAmmo,e,t)}function wb(n,e,t=[],i="current"){const r=_f(i).filter(a=>t.includes(a)||!Sb(n,a,i));return yb(r,"p220",e,void 0,i==="original",i)}function Ti(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function Eb(n,e){const t={...n};for(const i of e){if(!yd(i)||i==="standard"||!t[i])return;t[i]===1?delete t[i]:t[i]=t[i]-1}return t}function Tb(n,e,t,i,s="v11"){const r=Math.max(0,Ti(n)+i-e),a=r?Ei(s).filter(c=>c!==t&&(n[c]??0)>0):[],o=a.reduce((c,l)=>c+n[l],0)>=r;return{overflow:r,discardOptions:a,canExchange:o}}const mp=(n,e,t,i)=>({id:n,name:(i==="current"||i==="v13"||i==="v12"?Ye:ke)[e].name,detail:"조우당 보유량 +1발",effect:{kind:"ammo",round:e,amount:1},price:t});function Vo(n,e="current"){if(!n.progression||!Go(n.phase))return[];const t=n.phase==="reward",i=t?n.progression.reward:Ei(e).filter(r=>(n.ownedAmmo[r]??0)>0),s=t?"reward":"duplicate";return i.filter(r=>Cn(r,e)).map(r=>({...mp(n.depth+"/"+s+"/"+r,r,t?0:Ct.prices.duplication,e),source:s}))}const Ab=(n,e,t)=>({id:n,name:un(e,t).name,detail:(t==="original"?Ef[e]?.summary:void 0)??(t==="original"||t==="expanded"?_d[e]?.summary:void 0)??un(e,t).summary,effect:{kind:"attachment",item:e},price:Ct.prices.attachment[un(e,t).rarity]});function Rb(n,e){const t=e?Ct.victoryCredits[n.kind]:0,i=e?n.appliedMutationIds.length:0;return{baseVictoryCredits:t,mutationBonus:i,totalCredits:t+i}}function gp(n,e,t,i,s="current"){const r=e+"/shop/"+t,a=n+":"+r,o=cb(a+":ammo",Ei(s)).slice(0,2);if((s==="current"||s==="v13"||s==="v12"||s==="v11")&&o.includes("amplify_round")&&!Nc("amplify_round",i.ownedAmmo,!1,s)){const l=o[0]==="amplify_round"?1:0,d=Ei(s).filter(u=>Nc("amplify_round",{[u]:1},!1,s));d.includes(o[l])||(o[l]=d[Math.floor(Wn(a+":pair")()*d.length)])}const c=wb(i,Wn(a+":gear"),[],s);return[...o.map(l=>mp(r+"/"+l,l,Ct.prices.ammo,s)),c?Ab(r+"/"+c,c,s):{id:r+"/empty",name:"부착물",detail:"제공 가능한 부착물 없음",effect:{kind:"unavailable"},price:0},{id:e+"/shop/catalyst",name:"변이 촉진제",detail:"이번 작전 동안 변이 한도 +1 · 소모되지 않음",effect:{kind:"catalyst",visit:e},price:Ct.prices.catalyst}]}const vp=n=>Ct.rerollBase+Ct.rerollStep*n,_p=n=>n===0?Ct.firstReroll:vp(n),Go=n=>n==="reward"||n==="shop";function ca(n,e,t,i,s="current"){const r=Cn(t,s)&&t!=="standard"?n.ownedAmmo[t]??0:0,a=e==="sell"?Ct.salePrice:0,c=(e==="sell"?n.phase==="shop":e==="discard"&&Go(n.phase))&&!n.pending&&Number.isSafeInteger(i)&&i>0&&i<=r,l=c?i:0;return{valid:c,owned:r,remaining:r-l,usedAfter:Ti(n.ownedAmmo)-l,unitPrice:a,creditsGain:a*l}}const Nd=(n,e="current")=>(n.effect.kind!=="ammo"||Cn(n.effect.round,e))&&(n.effect.kind!=="attachment"||!!un(n.effect.item,e));function xp(n,e,t="current"){if(!Nd(e,t))return{reason:"이전 판본의 진열",disabled:!0,detail:"",overflow:0,discardOptions:[]};let i="",s=e.detail,r=0,a=[];e.source==="duplicate"&&(!n.progression||n.progression.duplications>=Ct.duplicationsPerShop)?i="복제 완료":(e.effect.kind==="catalyst"?n.catalystVisit===e.effect.visit:n.purchased.includes(e.id))?i="구매 완료":n.credits<e.price&&(i="보급권 부족");const o=e.effect;if(o.kind==="unavailable"&&(i=e.detail),o.kind==="ammo"){const c=Tb(n.ownedAmmo,n.capacity,o.round,o.amount,t);({overflow:r,discardOptions:a}=c),c.canExchange||(i||="교환할 보유 특수탄 부족")}if(o.kind==="attachment"){const c=un(o.item,t);(!Zi(o.item,"p220",void 0,t)||n.ownedAttachments.includes(o.item))&&(i||="장착 또는 보유 중"),s+=n.attachments[c.slot]?" · 보관":" · 빈 슬롯에 장착",o.item==="openingExtendedMagazine"?s+=" · 첫 턴 6칸 → 이후 4칸":c.slot==="magazine"&&(s+=" · 장착 시 "+ys({...n.attachments,magazine:o.item},void 0,"p220",t)+"칸"),pp(n.ownedAmmo,o.item,t)||(s+=" · 현재 보유탄으로 발동 불가")}return{reason:i,disabled:!!i,detail:s,overflow:r,discardOptions:a}}const Do=n=>n!=="combat",Qt=n=>n.scheduleGeneration===$n,Wt=n=>Qt(n)?"current":"v13",Bt=n=>n.schedule[(Qt(n)?xr(n.depth):n.depth)-1];function ya(n){if(!Qt(n))return{...n.attachments};const e={};for(const t of ri){const i=n.attachments[t];ai(i)&&(e[i]=n.attachmentLevels?.[i]??0)}return{...n.attachments,levels:e}}function yp(n,e="LOCAL",t=n,i=$n){const s=i===$n;return{version:s?_a:13,generation:s?$n:dp,...s&&{attachmentLevels:{},upgradesUsed:0},scheduleGeneration:i,resultsSince:0,detonationSince:0,ammoRevisionSince:0,placementSince:0,seed:n,instanceId:t,buildId:e,attachmentBalanceRevision:0,contentBalanceRevision:0,progression:{since:0,reward:[],duplications:0},revision:0,phase:"entry",depth:1,schedule:rb(n,i),hp:Ct.hp,maxHp:Ct.hp,credits:0,catalysts:0,catalystVisit:null,capacity:Ct.capacity,ownedAmmo:{...Ct.startingAmmo},ownedAttachments:[],attachments:{},offers:[],purchased:[],rerolls:0,pending:null,encounters:0,activeMs:0,log:[]}}function Pn(n,e,t){return{...n,...t,revision:n.revision+1,log:[...n.log,{...e,atRevision:n.revision}]}}function Cb(n){return Math.min(n.catalysts,up(n.seed,Bt(n)).length)}function Mp(n,e,t,i){const s=Bt(n);if(n.phase!=="entry"||i!==n.revision||e!==s.id||!Number.isSafeInteger(t)||t<0||t>n.catalysts)return n;const r=up(n.seed,s).slice(0,t);return r.length!==t?n:Pn(n,{type:"enter",encounterId:e,count:t,appliedMutationIds:r},{phase:"combat",schedule:n.schedule.map(a=>a===s?{...a,appliedMutationIds:r}:a)})}function bp(n,e,t,i,s=Wt(n)){const r=Bt(n);if(i!==n.revision||n.phase!=="combat"||e!==r.id||!r.appliedMutationIds||!Array.isArray(t))return n;const a=ya(n);let o=oo(r.stage,n.ownedAmmo,void 0,n.hp,r.appliedMutationIds,s,a);const c=i<n.detonationSince,l=[];for(const{targetId:w,magazine:R}of t){const T=$f(o,w);if(T===o||!Array.isArray(R))return n;const b=[...co(T,R,a,s,c)].at(-1);if(!b)return n;o=b.state,l.push({targetId:w,magazine:[...R]})}if(o.phase!=="victory"&&o.phase!=="defeat")return n;const d=n.revision>=n.resultsSince,{damage:u,hpRemoved:f,absorbed:h,overkill:g,kills:v,usedAmmo:m}=o.stats,p={hp:o.playerHp,damageTaken:o.stats.damageTaken,turns:o.turns,shots:o.stats.cartridges,hits:o.stats.hits,...o.deathCause&&{deathCause:o.deathCause},...d&&{details:{damage:u,hpRemoved:f,absorbed:h,overkill:g,kills:v,usedAmmo:m,consumedSpecial:Ti(o.ownedAmmo)-Ti(o.finalStock)}}},_=o.phase==="victory";_&&Qt(n)&&r.kind==="boss"&&(p.healing=Math.min(n.maxHp-p.hp,Math.round(n.maxHp*Ct.bossRecovery)),p.hp+=p.healing);const y=_?r.kind==="boss"&&!Qt(n)?"victory":d?"results":"reward":"death",x=Rb(r,_),M=_&&r.kind!=="boss"&&n.progression?xb(n.seed,r,n,s):void 0;return Pn(n,{type:"fight",encounterId:e,kind:r.kind,volleys:l,result:p,settlement:x,...M&&{reward:M}},{...M&&n.progression&&{progression:{...n.progression,reward:[...M]}},phase:y,hp:p.hp,credits:n.credits+x.totalCredits,encounters:n.encounters+Number(_)})}function Sp(n,e){if(e!==n.revision||n.phase!=="results")return n;const t=Pn(n,{type:"acknowledgeResults",encounterId:Bt(n).id},{phase:"reward"});return Qt(n)&&Bt(n).kind==="boss"?Ud(t,Wt(n)):t}function Ud(n,e){return{...n,phase:"shop",rerolls:0,...Qt(n)&&{upgradesUsed:0},...n.progression&&{progression:{...n.progression,reward:[],duplications:0}},offers:gp(n.seed,Bt(n).id,0,n,e),purchased:[]}}function wp(n,e,t=Wt(n)){if(e!==n.revision||!Go(n.phase)||n.pending)return n;const i=Pn(n,{type:n.phase==="reward"&&n.progression?.reward.length?"skipReward":"advance"},{});if(n.phase==="reward")return Ud(i,t);const s=n.depth+1,r=Qt(n)&&xr(s)===1?fp(n.seed,_r(s)):n.schedule;return{...i,phase:"entry",depth:s,schedule:r,rerolls:0,offers:[],purchased:[]}}function Ep(n,e){const t=n.attachmentLevels?.[e]??0,i=Ct.prices.upgrade,s=Ct.upgradesPerShop-(n.upgradesUsed??0),r=!Qt(n)||n.phase!=="shop"||!n.ownedAttachments.includes(e)||!ai(e)||!Number.isSafeInteger(t+1)||t<0?"강화 불가":n.pending?"교환 진행 중":s<=0?"이번 상점 강화 완료":n.credits<i?"보급권 부족":"";return{cost:i,level:t,remaining:s,reason:r}}function Tp(n,e,t){if(n.revision!==t)return n;const{cost:i,level:s,reason:r}=Ep(n,e);return r?n:Pn(n,{type:"upgrade",visit:Bt(n).id,item:e,level:s+1,cost:i},{attachmentLevels:{...n.attachmentLevels,[e]:s+1},credits:n.credits-i,upgradesUsed:(n.upgradesUsed??0)+1})}function Ap(n,e,t=Wt(n)){const i=n.progression?_p(n.rerolls):vp(n.rerolls);if(e!==n.revision||n.phase!=="shop"||n.pending||n.credits<i)return n;const s=n.rerolls+1;return Pn(n,{type:"reroll",...n.progression&&{cost:i}},{credits:n.credits-i,rerolls:s,purchased:[],offers:gp(n.seed,Bt(n).id,s,n,t)})}function Rp(n,e,t){return t!==n.revision||n.pending?.offerId!==e?n:Pn(n,{type:"cancelExchange",offerId:e},{pending:null})}function zc(n,e,t,i=[],s=Wt(n)){if(t!==n.revision||!Go(n.phase)||!Array.isArray(i)||n.pending&&n.pending.offerId!==e)return n;const r=(n.phase==="shop"?n.offers.find(u=>u.id===e):void 0)??Vo(n,s).find(u=>u.id===e);if(!r||r.effect.kind==="unavailable")return n;const a=xp(n,r,s);if(a.disabled)return n;if(r.effect.kind==="catalyst"){const u=Bt(n).id;return i.length||n.pending||r.effect.visit!==u||n.catalystVisit===u?n:Pn(n,{type:"take",offerId:e,discarded:[]},{credits:n.credits-Ct.prices.catalyst,catalysts:n.catalysts+1,catalystVisit:u})}if(a.overflow&&!n.pending)return i.length?n:Pn(n,{type:"exchange",offerId:e},{pending:{offerId:e}});if(i.length!==a.overflow||i.some(u=>!a.discardOptions.includes(u)))return n;const o=Eb(n.ownedAmmo,i);if(!o)return n;const c=r.source==="reward"?"claimReward":r.source==="duplicate"?"duplicate":"take",l=Pn(n,{type:c,offerId:e,discarded:[...i]},{ownedAmmo:o,pending:null,purchased:r.source?n.purchased:[...n.purchased,e],credits:n.credits-r.price}),d=r.effect;if(d.kind==="ammo")o[d.round]=(o[d.round]??0)+d.amount;else{l.ownedAttachments=[...l.ownedAttachments,d.item],Qt(n)&&ai(d.item)&&(l.attachmentLevels={...n.attachmentLevels,[d.item]:0});const u=un(d.item,s).slot;l.attachments[u]||(l.attachments={...l.attachments,[u]:d.item})}return c==="claimReward"?Ud(l,s==="current"||s==="v13"||s==="v12"?s:"v11"):(c==="duplicate"&&n.progression&&(l.progression={...n.progression,duplications:n.progression.duplications+1}),l)}function Cp(n,e,t,i,s,r=Wt(n)){if(e!==n.revision)return n;const a=ca(n,t,i,s,r);if(!a.valid)return n;const o={...n.ownedAmmo};return a.remaining>0?o[i]=a.remaining:delete o[i],Pn(n,{type:t,round:i,quantity:s},{ownedAmmo:o,credits:n.credits+a.creditsGain})}function Pp(n,e,t,i,s=Wt(n)){if(n.revision!==e||!Do(n.phase)||!ri.includes(t)||(n.attachments[t]??null)===i)return n;const r={...n.attachments};if(i===null)delete r[t];else{if(!n.ownedAttachments.includes(i)||!Zi(i,"p220",t,s))return n;r[t]=i}return Pn(n,{type:"equipment",slot:t,item:i},{attachments:r})}function Pb(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction run-equipment",i.setAttribute("aria-labelledby","equipment-title"),n.append(i);let s="barrel";function r(a){if(!Do(a.phase))return;const o=a.attachments[s],c=a.ownedAttachments.filter(h=>h!==o&&Zi(h,"p220",s,Wt(a))),l=o?[o,...c]:c,d=h=>ko(h,a.attachmentLevels,Wt(a)),u=h=>h==="openingExtendedMagazine"?"첫 턴 6칸":ys({...a.attachments,magazine:h},void 0,"p220",Wt(a))+"칸",f=h=>s==="magazine"?` · 탄창 ${u(a.attachments.magazine)} → ${u(h)}`:"";i.innerHTML=`<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${ri.map(h=>{const g=a.attachments[h];return`<button data-equipment-slot="${h}" aria-pressed="${s===h}"><small>${ei[h]}</small>${g?d(g):"빈 슬롯"}</button>`}).join("")}</div>
      <h3>${ei[s]}</h3><ul>${l.map(h=>`<li><strong>${d(h)}</strong>
        <small><span class="attachment-rarity" data-rarity="${wi[h].rarity}">${pd[wi[h].rarity]}</span> · ${o===h?"장착 중":"보관"}</small>
        <p>${Vi(h,a.attachmentLevels,Wt(a)).summary}</p><button data-item="${h}">${o===h?"해제"+f():"장착"+f(h)}</button>
        ${Qt(a)&&ai(h)&&a.phase==="shop"&&!a.pending?`<button data-preview-upgrade="${h}">강화 보기</button>`:""}</li>`).join("")}</ul>
      ${l.length?"":"<p>보유 부착물 없음</p>"}`,i.querySelector("[data-close]").onclick=()=>i.close();for(const h of i.querySelectorAll("[data-equipment-slot]"))h.onclick=()=>{s=h.dataset.equipmentSlot,r(a)};for(const h of i.querySelectorAll("[data-item]"))h.onclick=()=>{const g=h.dataset.item;e(a.revision,s,o===g?null:g)};for(const h of i.querySelectorAll("[data-preview-upgrade]"))h.onclick=()=>{i.close(),t(h.dataset.previewUpgrade)};i.open||i.showModal(),i.querySelector("[aria-pressed=true]").focus({preventScroll:!0})}return{show:r,refresh(a){i.open&&(a&&Do(a.phase)?r(a):i.close())}}}function Lb(n){return{version:1,stage:Bt(n).stage,build:{version:1,weapon:"p220",id:"run",name:"탈출 장비",purpose:"",ownedAmmo:n.ownedAmmo,magazine:[],attachments:ya(n)}}}function Ib(n,e,t,i,s,r){const a=Lb(i),o=Bt(i).appliedMutationIds,c=o.map(v=>Bo[v]),l=c.length?`<details class="mutation-strip">
    <summary>${pt("mutation")} 변이 ${c.length} · ${c.map(v=>v.name).join(" · ")}</summary>
    ${c.map(v=>`<p><b>${v.name}</b> ${v.detail}</p>`).join("")}</details>`:"";n.innerHTML=`<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${Ot(a.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    ${l}${Xf}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`,n.querySelector(".run-scene-dock").append(e);let d=!0;const u=new Jf(a,h,i.hp,o,Wt(i)),f=np(n.querySelector(".lab-planner"),u,()=>d,"extraction");function h(v){if(!d)return;const m=u.state;v==="reset"&&(t.resetLabScene(),f.reset()),n.dataset.phase=m.phase;const p=u.preview();if(qf(n,t,u,v,p),s(m.playerHp??i.hp,u.slots.length),m.phase==="defeat"||m.phase==="victory"){r(u.history);return}f.render(p)}function g(v){const p=v.target.closest("button[data-target]");p&&!p.disabled&&u.selectTarget(p.dataset.target)}return n.addEventListener("click",g),t.onSelectTarget=v=>{d&&u.selectTarget(v)},h("reset"),()=>{d=!1,u.cancel(),f.destroy(),t.onSelectTarget=void 0,n.removeEventListener("click",g)}}function Db(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction",i.setAttribute("aria-labelledby","ammo-transaction-title"),i.innerHTML=`<form data-ammo-info><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2><div data-transaction-stats></div>
    <p data-terms hidden></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`,n.append(i);const s=h=>i.querySelector(h),r=s("input"),a=s("[data-confirm-ammo]"),o=s("[data-less]"),c=s("[data-more]");let l;const d=(h,g)=>`<div><dt>${h}</dt><dd>${g}</dd></div>`;function u(){if(!l)return;const{run:h,mode:g,round:v}=l,m=r.valueAsNumber,p=ca(h,g,v,m);o.disabled=!Number.isInteger(m)||m<=1,c.disabled=!Number.isInteger(m)||m>=p.owned,a.disabled=!p.valid,s("dl").innerHTML=p.valid?d("거래 후 남는 탄약",`${pt("stock")}${p.remaining}발`)+(g==="sell"?d("받을 보급권",`+${p.creditsGain}장`):""):d("선택 가능 수량",`1~${p.owned}발`),a.textContent=(p.valid?m+"발 ":"")+(g==="sell"?"판매 확정":"영구 폐기")}function f(){l=void 0,i.open&&i.close()}return o.onclick=()=>{r.stepDown(),u()},c.onclick=()=>{r.stepUp(),u()},r.oninput=u,s("[data-cancel]").onclick=f,i.addEventListener("cancel",f),s("form").onsubmit=h=>{if(h.preventDefault(),!l||!i.open||a.disabled)return;const{run:g,mode:v,round:m}=l,p=r.valueAsNumber;f(),t(g.revision,v,m,p)},{open(h,g){const v=e();if(!v||i.open)return;const m=ca(v,h,g,1);if(!m.valid)return;l={run:v,mode:h,round:g},s("[data-operation]").textContent=h==="sell"?"상점 판매":"휴대 탄약 폐기",s("h2").textContent=Ye[g].name,s("[data-transaction-stats]").innerHTML=bi(g,!1,new Ln(v.attachments));const p=s("[data-terms]");p.hidden=h!=="sell",p.textContent=`1발당 보급권 ${m.unitPrice}장`,r.max=String(m.owned),r.value="1",u(),i.showModal(),s("[data-cancel]").focus({preventScroll:!0})},close:f,destroy(){f(),i.remove()}}}function Nb(n,e){const t=n.ownedAttachments.filter(ai),i=_=>Object.values(n.attachments).includes(_),s=t.find(_=>_===e)??t.find(i)??t[0],r=_=>{const y=t.filter(x=>i(x)===_);return y.length?`<optgroup label="${_?"장착 중":"보관"}">${y.map(x=>{const M=Vi(x);return`<option value="${x}" ${x===s?"selected":""}>${M.name} +${n.attachmentLevels?.[x]??0}</option>`}).join("")}</optgroup>`:""},a=Ct.prices.upgrade,o=`보급권 ${a}장 · 보유 ${n.credits}장`;if(!s)return`<section class="upgrade-panel"><div><span class="sector-label">${o}</span>
    <h2>강화할 부착물 없음</h2>${n.ownedAttachments.length?"<p>탄창은 강화할 수 없습니다.</p>":""}</div></section>`;const{level:c,reason:l,remaining:d}=Ep(n,s),u=Vi(s,n.attachmentLevels),f=Vi(s,{[s]:c+1}),h=i(s)?"장착 중":"보관",{kind:g,value:v}=f.modifiers[0],m=g==="cooling"?-v+" 감소":g.endsWith("FlashPercent")?v+"% 1턴":"+"+v+(g==="soloAttackPercent"?"%":g.endsWith("Percent")?"%p":""),p=d?u.summary+" → "+m:u.summary;return`<section class="upgrade-panel">
    <div><span class="sector-label">이번 상점 · ${d}회 남음</span>
      <label>부착물 선택<select data-upgrade-choice>${r(!0)}${r(!1)}</select></label>
      <p>${o}</p></div>
    <article class="offer-card" data-rarity="${u.rarity}">
      <span class="sector-label">${ei[u.slot]} · ${h}</span>
      <h2>${u.name} <strong>+${c}${d?" → +"+(c+1):""}</strong></h2>
      <p>${p}</p>
      <button class="primary" data-upgrade="${s}" ${l?"disabled":""}>${l||"강화 확정 · 보급권 "+a+"장"}</button>
    </article>
  </section>`}const Ub=[["direct","직접","damage"],["echo","반향","echo"],["wound","상처","wound"],["impact","충격","transfer"],["explosion","폭발","explosive"],["burst","파열","spread"]];function Fb(n){return n>0&&n<.1?"&lt;0.1%":n>99.9&&n<100?"&gt;99.9%":Number(n.toFixed(1))+"%"}const Oc=new Intl.NumberFormat("ko-KR"),_i=(n,e,t)=>`<div><dt>${e}</dt><dd data-stat="${n}">${Oc.format(t)}</dd></div>`;function zb(n){const{turns:e,shots:t,hits:i,damageTaken:s,hp:r,details:a}=n;return`<dl class="fight-stats">
    ${_i("turns","전투 턴",e)}${_i("shots","사용 탄약",t)}${_i("hits","타격 횟수",i)}
    ${_i("damageTaken","받은 피해",s)}${_i("hp","남은 체력",r)}
    ${a?_i("kills","처치 수",a.kills):""}
  </dl>${a?`<div class="special-usage">${pt("stock")} 특수탄 사용 ${t-(a.usedAmmo.standard??0)}발 · 소모 ${a.consumedSpecial}발</div>`:""}`}function Ob({details:n}){if(!n)return"<p>이전 교전의 세부 피해 기록이 없습니다.</p>";const{damage:e,hpRemoved:t,absorbed:i,overkill:s}=n,r=Object.values(e).reduce((a,o)=>a+o,0);return`<section class="damage-report${r>=1e4?" wide-values":""}" aria-label="피해 유형별 비중">
    <div class="damage-heading"><h2>총 피해량</h2><strong data-stat="total">${Oc.format(r)}</strong></div>
    <div class="damage-basis">보호막 흡수·초과 피해 포함</div>
    <ul>${Ub.filter(([a])=>e[a]||a!=="impact"&&a!=="echo").map(([a,o,c])=>{const l=e[a],d=r?l/r*100:0;return`<li data-channel="${a}">
        <span>${pt(c)} ${o} 피해</span>
        <i aria-hidden="true"><i style="width:${d}%"></i></i>
        <b>${Oc.format(l)}</b><span class="damage-share">${Fb(d)}</span></li>`}).join("")}</ul>
    <dl class="damage-allocation">
      ${_i("hpRemoved","실제 체력 감소량",t)}
      ${_i("absorbed","보호막 흡수량",i)}
      ${_i("overkill","초과 피해량",s)}
    </dl></section>`}const Lp=n=>`${Math.floor(n/6e4)}분 ${Math.floor(n/1e3)%60}초`,Fd=n=>Qt(n)?`${_r(n.depth)}층 · ${xr(n.depth)}/${xa}`:`${n.depth} / ${n.schedule.length}`,No=n=>Qt(n)?Dd(n.depth):n.depth+"번째 조우",Js=n=>Qt(n)&&Bt(n).kind==="boss"&&n.hp>0;function kb(n,e=0){return`<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">무한 작전 · P220</span>
      <h1>동굴<br><em>돌파</em></h1>
      <p>층마다 성채수를 쓰러뜨리고 더 깊이 내려가세요.</p>
      ${e?`<p class="sector-label">최고 도달 ${Dd(e)}</p>`:""}
      <div class="cover-actions">${n?`<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${Fd(n)} · 체력 ${n.hp}${n.phase==="combat"?" · 조우 진입부터 재개":""}</small>`:""}
        <button class="${n?"":"primary"}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`}function Bb(n){return`<div class="operation-status"><span>체력 <b><strong data-hp>${n.hp}</strong> / ${n.maxHp}</b></span>
    <span>보급권 <b data-credits>${n.credits}장</b></span><span class="floor-hud"><b>${Fd(n)}</b> ${Qt(n)?da[Bt(n).kind].split(" ")[0]:"조우"}</span></div>`}const da={normal:"일반 교전",danger:"위험 교전",boss:"보스 교전"};function Hb(n){const{stage:e,kind:t,id:i}=Bt(n),s=Cb(n),r=Array.from({length:s+1},(a,o)=>`<option value="${o}">${o}개</option>`).join("");return`<div class="lab-columns entry-screen" data-inventory-revision="${n.revision}">
    <section class="lab-field"><div class="field-head"><h2>${Ot(e.name)}</h2><strong>${da[t]}</strong></div>
      <div class="run-scene-dock"></div>
      <div class="entry-roster">${e.enemies.map(a=>Gt[a.archetype].name).join(" · ")}</div>
    </section>
    <section class="run-panel entry-controls">
      ${Qt(n)?`<div class="floor-route" aria-label="${_r(n.depth)}층 경로">${n.schedule.map((a,o)=>`<span data-kind="${a.kind}" aria-current="${o+1===xr(n.depth)?"step":"false"}" title="${da[a.kind]}">${o+1}</span>`).join("")}</div>`:""}
      <span class="sector-label">${pt("mutation")} 변이 촉진제 ${n.catalysts}개</span>
      <label>변이 수 <select data-count ${s?"":"disabled"}>${r}</select> / 최대 ${s}개</label>
      <p>${s?"진입하면 변이가 공개되고 고정됩니다.":"상점에서 촉진제를 사면 변이를 선택할 수 있습니다."}</p>
      <div class="entry-credits">${pt("credits")} 승리 보급권 <b>기본 ${Ct.victoryCredits[t]} + 변이 <output data-bonus>0</output>장</b></div>
      <button class="primary" data-enter="${i}">전투 진입 →</button>
    </section></div>`}const zd=n=>Object.keys(n.ownedAmmo).filter(Rt).filter(e=>e!=="standard"&&(n.ownedAmmo[e]??0)>0);function Vb(n){const e=new Ln(ya(n),Wt(n)),t=zd(n),i=Ti(n.ownedAmmo);return`<details class="run-kit" data-inventory-revision="${n.revision}"><summary>휴대 장비 <span>P220 · <span data-mag-capacity>${n.phase!=="combat"&&n.attachments.magazine==="openingExtendedMagazine"?"6→4":ys(n.attachments,void 0,"p220",Wt(n))}</span>칸</span><span>탄약 ${i}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${Ye.standard.name}${bi("standard",!1,e)}</span>${hr(1/0)}</li>
    ${t.map(s=>`<li data-ammo-info><span class="kit-ammo">${Ye[s].name}${bi(s,!1,e)}</span><span class="kit-quantity">${hr(n.ownedAmmo[s]??0,{unit:"발"})}
      ${ca(n,"discard",s,1).valid?`<button data-open-discard="${s}" aria-label="${Ye[s].name} 폐기">폐기</button>`:""}</span></li>`).join("")}</ul></section>
    <section><h3>변이 촉진제 ${n.catalysts}개</h3><h3>부착물</h3><ul>${ri.map(s=>{const r=n.attachments[s];return`<li>${ei[s]}<b title="${r?Ot(Vi(r,n.attachmentLevels,Wt(n)).summary):""}">${r?ko(r,n.attachmentLevels,Wt(n)):"빈 슬롯"}</b></li>`}).join("")}</ul></section></div></details>
    <button data-manage ${Do(n.phase)?"":"disabled"}>부착물 관리</button>`}function Gb(n){const e=new Ln(ya(n),Wt(n)),t=zd(n);return t.length?`<ul class="sale-list">${t.map(i=>{const s=ca(n,"sell",i,1);return`<li data-ammo-info><div><strong>${Ye[i].name}</strong>${bi(i,!1,e)}<span class="sale-terms">${hr(s.owned,{unit:"발"})} · 보급권 ${s.unitPrice}장/발</span></div>
      <button data-open-sell="${i}" aria-label="${Ye[i].name} 판매">판매</button></li>`}).join("")}</ul>`:'<p class="sale-empty">판매할 특수탄이 없습니다.</p>'}function Od(n,e){const t=xp(n,e,Wt(n)),i=e.effect,s=i.kind==="attachment"?wi[i.item]:void 0,r=n.pending?.offerId===e.id,a=t.disabled||!!n.pending&&!r,o=i.kind==="ammo"&&i.round,c=e.source==="reward",l=e.source==="duplicate",d=l&&kd(n),u=r?"교환 확정":t.overflow?"교환할 탄 선택":c?"선택":l?"복제 확정":"구매",f=o?n.ownedAmmo[o]??0:0,h=Ot(t.reason||u);return`<article class="offer-card" data-offer-kind="${i.kind}"${s?` data-rarity="${s.rarity}"`:""}${o?" data-ammo-info":""}>
    ${o&&i.kind==="ammo"?`<span class="sector-label ammo-category">${Ye[o].role==="support"?"지원":"공격"} · 특수탄</span>
      <div class="ammo-offer-head"><h2><i class="round-mark" aria-hidden="true"></i>${Ot(e.name)}</h2>${hr(f)}</div>
      ${bi(o,!1,new Ln(ya(n),Wt(n)))}<small>${l?`조우당 보유량 ${f}발${d?"":` → ${f+1}발`}`:c?"":`조우당 보유량 +${i.amount}발`}</small>`:`${s?`<span class="sector-label">${ei[s.slot]} · ${pd[s.rarity]}</span>`:i.kind==="catalyst"?`<span class="sector-label">${pt("mutation")} 방문당 1개 · 보유 ${n.catalysts}개</span>`:""}
        <h2>${Ot(e.name)}</h2><p>${Ot(t.detail)}</p>`}
    ${i.kind==="unavailable"?"":`<div class="offer-control">
      ${r?`<label>보유 한도 초과 · 폐기할 탄약 1발<select data-exchange><option value="">탄종 선택</option>
        ${t.discardOptions.map(g=>`<option value="${g}">${Ye[g].name} (${n.ownedAmmo[g]}발) −1발</option>`).join("")}</select></label>
        <button data-cancel-exchange>취소</button>`:""}
      <small>${c?"무료 · 1발":`보급권 ${e.price}장`}</small>
      <button class="primary" data-offer="${Ot(e.id)}" aria-label="${Ot(e.name)} ${h}" ${a||r?"disabled":""}>${h}</button></div>`}</article>`}function kc(n){const e=Bt(n),t=n.log.find(i=>i.type==="fight"&&i.encounterId===e.id);return t?.type==="fight"?t:void 0}function Bc(n){const e=kc(n);if(!e)return"";const{baseVictoryCredits:t,mutationBonus:i,totalCredits:s}=e.settlement,r=(a,o)=>`<div><dt>${a}</dt><dd>+${o}</dd></div>`;return`<dl class="settlement-credits">
    ${r(da[e.kind]+" 승리",t)}
    ${r("변이 "+i+"개",i)}
    <div class="settlement-total"><dt>합계</dt><dd>${pt("credits")}+${s}</dd></div>
  </dl>`}function $b(n){const e=Vo(n);return e.length?`<section class="run-panel reward-panel" data-inventory-revision="${n.revision}">
    <div class="reward-heading"><div><span class="sector-label">${No(n)} · ${Ot(Bt(n).stage.name)}</span>
      <h1>교전 보상</h1></div>${Bc(n)}</div>
    <div class="panel-heading"><strong>탄약 선택 · 1종</strong><span>휴대 탄약 ${Ti(n.ownedAmmo)} / ${n.capacity}발</span></div>
    <div class="offer-grid">${e.map(t=>Od(n,t)).join("")}</div>
    <div class="trade-navigation"><button data-advance ${n.pending?"disabled":""}>건너뛰기 →</button></div>
  </section>`:`<section class="run-panel settlement-panel" data-inventory-revision="${n.revision}">
    <span class="sector-label">${No(n)} · ${Ot(Bt(n).stage.name)}</span>
    <h1>보급권 정산</h1>${Bc(n)}
    <button data-advance class="primary">상점으로 →</button>
  </section>`}function kd(n){return(n.progression?.duplications??0)>=Ct.duplicationsPerShop}function Wb(n,e){const t=Vo(n),i=kd(n),s=i?t.find(r=>n.log.some(a=>a.type==="duplicate"&&a.offerId===r.id)):t.find(r=>r.id===(n.pending?.offerId??e))??t[0];return`<div class="duplication-panel">
    <div><span class="sector-label">탄약 복제 · 방문당 ${Ct.duplicationsPerShop}회</span>
      <p>복제 비용 ${pt("credits")} 보급권 ${Ct.prices.duplication}장 · 남은 공간 ${n.capacity-Ti(n.ownedAmmo)}발</p>
      ${i?'<strong role="status">이번 상점에서 복제 완료</strong>':""}
      ${s?`<label>${i?"복제한 탄약":"복제할 탄약 선택"}<select data-duplicate-choice ${n.pending||i?"disabled":""}>
        ${t.map(r=>r.effect.kind==="ammo"?`<option value="${r.id}" ${r===s?"selected":""}>${r.name} · ${n.ownedAmmo[r.effect.round]}발</option>`:"").join("")}
      </select></label>`:i?"":"<p>복제할 특수탄이 없습니다.</p>"}</div>
    ${s?Od(n,s):""}
  </div>`}function Xb(n,e="buy",t){const i=_p(n.rerolls);return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div>
    <span class="sector-label">${No(n)} · ${Ot(Bt(n).stage.name)}</span>
    <h1>${Js(n)?_r(n.depth)+"층 클리어 · ":""}상점</h1></div></div>
    <div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      ${Object.entries({buy:"구매",sell:"판매",duplicate:"탄약 복제",...Qt(n)&&{upgrade:"부착물 강화"}}).map(([s,r])=>`<button data-shop-tab="${s}" aria-pressed="${e===s}" ${n.pending&&e!==s?"disabled":""}>${r}</button>`).join("")}</div>
      <span>휴대 탄약 <b>${Ti(n.ownedAmmo)} / ${n.capacity}발</b></span></div>
    ${e==="upgrade"?Nb(n,t):e==="duplicate"?Wb(n,t):e==="sell"?Gb(n):`<div class="offer-grid shop-offers">${n.offers.filter(s=>Nd(s,Wt(n))).map(s=>Od(n,s)).join("")}</div>`}
    <div class="trade-navigation">
      ${e==="buy"?`<button data-reroll ${n.credits<i||n.pending?"disabled":""}>진열 교체 · ${i?`보급권 ${i}장`:"무료"}</button>`:""}
      ${e==="duplicate"&&!n.pending?`<button data-close-duplicate>${kd(n)?"구매로 돌아가기":"취소"}</button>`:""}
      ${e==="upgrade"?`<button data-close-upgrade>${n.upgradesUsed?"구매로 돌아가기":"취소"}</button>`:""}
      <button data-advance class="primary" ${n.pending?"disabled":""}>${Js(n)?"다음 층으로":"다음 조우"} →</button>
    </div></section>`}function qb(n,e){const t=n.log.filter(o=>o.type==="fight"),i=t.slice(-xr(n.depth)),s=Math.floor(n.encounters/xa),r=o=>{const c=o.reduce((d,u)=>d+(u.result.details?.hpRemoved??0),0),l=o.reduce((d,u)=>d+u.result.damageTaken,0);return`체력 피해 ${c.toLocaleString("ko-KR")} · 받은 피해 ${l}`},a=new Set(n.log.flatMap(o=>o.type==="enter"?o.appliedMutationIds:[]));return`<p>도달 ${No(n)} · 최고 ${Dd(Math.max(n.depth,e))} · 성채수 처치 ${s}회</p>
    <details class="mission-summary"><summary>작전 기록 · ${Lp(n.activeMs)}</summary>
    <p>완료한 층 ${s}개</p><p>이번 층 · ${r(i)}</p><p>누적 · ${r(t)}</p>
    <p>체력 ${n.hp}/${n.maxHp} · 보급권 ${n.credits}장 · 변이 촉진제 ${n.catalysts}개</p>
    <p>선택 변이 · ${[...a].map(o=>Bo[o].name).join(" · ")||"없음"}</p>
    <p>${zd(n).map(o=>Ye[o].name+" "+n.ownedAmmo[o]+"발").join(" · ")||"표준탄"}</p>
    <p>${n.ownedAttachments.map(o=>ko(o,n.attachmentLevels)+(Object.values(n.attachments).includes(o)?"":" (보관)")).join(" · ")||"기본 장비"}</p></details>`}function jb(n,e=!1,t=0){const i=n.phase==="victory",{stage:s,kind:r}=Bt(n),a=kc(n).result,o=i||n.phase==="death",c=a.deathCause,l=c&&{contact:"근접 접촉 · 즉사",artillery:"포격체의 포격 · 체력 소진",shockwave:"성채수의 충격파 · 체력 소진"}[c],d=Object.values(n.attachments).map(h=>wi[h].name),u=Object.keys(n.ownedAmmo).filter(Rt).sort((h,g)=>(n.ownedAmmo[g]??0)-(n.ownedAmmo[h]??0)).slice(0,3),f=n.phase==="death"?"교전 패배":"교전 승리";return`<section class="run-panel outcome ${n.phase==="death"?"fallen":"extracted"}" data-inventory-revision="${n.revision}" aria-label="교전 결과">
    <div class="outcome-grid"><div class="fight-summary">
      <span class="sector-label">${Fd(n)} · ${da[r]}${o?" · "+f:""}</span>
      <h1>${o?i?"탈출 성공":"작전 중 사망":Js(n)?_r(n.depth)+"층 클리어":f}</h1>
      <h2>${Ot(s.name)}</h2>
      ${l?`<p class="death-cause">${l}</p>`:""}
      ${Js(n)?`<div class="floor-payout">체력 +${a.healing} · 보급권 +${kc(n).settlement.totalCredits}장</div>`:""}
      ${zb(a)}
      ${Qt(n)&&(o||Js(n))?qb(n,t):o?`<details class="mission-summary" ${e?"":"open"}>
        <summary><strong>작전 기록</strong> · ${Lp(n.activeMs)} · 조우 승리 ${n.encounters}회</summary>
        ${i?Bc(n):""}
        <p>P220 · ${u.map(h=>Ye[h].name+" "+n.ownedAmmo[h]+"발").join(" · ")||"표준탄"}</p>
        ${d.length?`<p>${d.join(" · ")}</p>`:""}</details>`:""}
    </div>${Ob(a)}</div>
    <div class="trade-navigation">${o?'<button class="primary" data-new>새 작전 →</button>':`<button class="primary" data-results>${Js(n)?"상점으로":"보상 확인"} →</button>`}</div>
  </section>`}var Xt=Uint8Array,yn=Uint16Array,Bd=Int32Array,$o=new Xt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wo=new Xt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Hc=new Xt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ip=function(n,e){for(var t=new yn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Bd(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},Dp=Ip($o,2),Np=Dp.b,Vc=Dp.r;Np[28]=258,Vc[258]=28;var Up=Ip(Wo,0),Yb=Up.b,mh=Up.r,Gc=new yn(32768);for(var Et=0;Et<32768;++Et){var Ni=(Et&43690)>>1|(Et&21845)<<1;Ni=(Ni&52428)>>2|(Ni&13107)<<2,Ni=(Ni&61680)>>4|(Ni&3855)<<4,Gc[Et]=((Ni&65280)>>8|(Ni&255)<<8)>>1}var ni=(function(n,e,t){for(var i=n.length,s=0,r=new yn(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new yn(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new yn(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],d=e-n[s],u=a[n[s]-1]++<<d,f=u|(1<<d)-1;u<=f;++u)o[Gc[u]>>c]=l}else for(o=new yn(i),s=0;s<i;++s)n[s]&&(o[s]=Gc[a[n[s]-1]++]>>15-n[s]);return o}),Yi=new Xt(288);for(var Et=0;Et<144;++Et)Yi[Et]=8;for(var Et=144;Et<256;++Et)Yi[Et]=9;for(var Et=256;Et<280;++Et)Yi[Et]=7;for(var Et=280;Et<288;++Et)Yi[Et]=8;var ua=new Xt(32);for(var Et=0;Et<32;++Et)ua[Et]=5;var Zb=ni(Yi,9,0),Kb=ni(Yi,9,1),Jb=ni(ua,5,0),Qb=ni(ua,5,1),Ul=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},zn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Fl=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Hd=function(n){return(n+7)/8|0},Xo=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Xt(n.subarray(e,t))},eS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Rn=function(n,e,t){var i=new Error(e||eS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Rn),!t)throw i;return i},tS=function(n,e,t,i){var s=n.length,r=0;if(!s||e.f&&!e.l)return t||new Xt(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Xt(s*3));var l=function(Se){var Ae=t.length;if(Se>Ae){var I=new Xt(Math.max(Ae*2,Se));I.set(t),t=I}},d=e.f||0,u=e.p||0,f=e.b||0,h=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!h){d=zn(n,u,1);var _=zn(n,u+1,3);if(u+=3,_)if(_==1)h=Kb,g=Qb,v=9,m=5;else if(_==2){var w=zn(n,u,31)+257,R=zn(n,u+10,15)+4,T=w+zn(n,u+5,31)+1;u+=14;for(var b=new Xt(T),S=new Xt(19),A=0;A<R;++A)S[Hc[A]]=zn(n,u+A*3,7);u+=R*3;for(var D=Ul(S),U=(1<<D)-1,F=ni(S,D,1),A=0;A<T;){var z=F[zn(n,u,U)];u+=z&15;var y=z>>4;if(y<16)b[A++]=y;else{var O=0,X=0;for(y==16?(X=3+zn(n,u,3),u+=2,O=b[A-1]):y==17?(X=3+zn(n,u,7),u+=3):y==18&&(X=11+zn(n,u,127),u+=7);X--;)b[A++]=O}}var G=b.subarray(0,w),ie=b.subarray(w);v=Ul(G),m=Ul(ie),h=ni(G,v,1),g=ni(ie,m,1)}else Rn(1);else{var y=Hd(u)+4,x=n[y-4]|n[y-3]<<8,M=y+x;if(M>s){c&&Rn(0);break}o&&l(f+x),t.set(n.subarray(y,M),f),e.b=f+=x,e.p=u=M*8,e.f=d;continue}if(u>p){c&&Rn(0);break}}o&&l(f+131072);for(var ce=(1<<v)-1,Z=(1<<m)-1,te=u;;te=u){var O=h[Fl(n,u)&ce],Q=O>>4;if(u+=O&15,u>p){c&&Rn(0);break}if(O||Rn(2),Q<256)t[f++]=Q;else if(Q==256){te=u,h=null;break}else{var oe=Q-254;if(Q>264){var A=Q-257,B=$o[A];oe=zn(n,u,(1<<B)-1)+Np[A],u+=B}var N=g[Fl(n,u)&Z],W=N>>4;N||Rn(3),u+=N&15;var ie=Yb[W];if(W>3){var B=Wo[W];ie+=Fl(n,u)&(1<<B)-1,u+=B}if(u>p){c&&Rn(0);break}o&&l(f+131072);var le=f+oe;if(f<ie){var se=r-ie,ge=Math.min(ie,le);for(se+f<0&&Rn(3);f<ge;++f)t[f]=i[se+f]}for(;f<le;++f)t[f]=t[f-ie]}}e.l=h,e.p=te,e.b=f,e.f=d,h&&(d=1,e.m=v,e.d=g,e.n=m)}while(!d);return f!=t.length&&a?Xo(t,0,f):t.subarray(0,f)},mi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Nr=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},zl=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:zp,l:0};if(s==1){var a=new Xt(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(M,w){return M.f-w.f}),t.push({s:-1,f:25001});var o=t[0],c=t[1],l=0,d=1,u=2;for(t[0]={s:-1,f:o.f+c.f,l:o,r:c};d!=s-1;)o=t[t[l].f<t[u].f?l++:u++],c=t[l!=d&&t[l].f<t[u].f?l++:u++],t[d++]={s:-1,f:o.f+c.f,l:o,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var h=new yn(f+1),g=$c(t[d-1],h,0);if(g>e){var i=0,v=0,m=g-e,p=1<<m;for(r.sort(function(w,R){return h[R.s]-h[w.s]||w.f-R.f});i<s;++i){var _=r[i].s;if(h[_]>e)v+=p-(1<<g-h[_]),h[_]=e;else break}for(v>>=m;v>0;){var y=r[i].s;h[y]<e?v-=1<<e-h[y]++-1:++i}for(;i>=0&&v;--i){var x=r[i].s;h[x]==e&&(--h[x],++v)}g=e}return{t:new Xt(h),l:g}},$c=function(n,e,t){return n.s==-1?Math.max($c(n.l,e,t+1),$c(n.r,e,t+1)):e[n.s]=t},gh=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new yn(++e),i=0,s=n[0],r=1,a=function(c){t[i++]=c},o=1;o<=e;++o)if(n[o]==s&&o!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=n[o]}return{c:t.subarray(0,i),n:e}},Ur=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Fp=function(n,e,t){var i=t.length,s=Hd(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},vh=function(n,e,t,i,s,r,a,o,c,l,d){mi(e,d++,t),++s[256];for(var u=zl(s,15),f=u.t,h=u.l,g=zl(r,15),v=g.t,m=g.l,p=gh(f),_=p.c,y=p.n,x=gh(v),M=x.c,w=x.n,R=new yn(19),T=0;T<_.length;++T)++R[_[T]&31];for(var T=0;T<M.length;++T)++R[M[T]&31];for(var b=zl(R,7),S=b.t,A=b.l,D=19;D>4&&!S[Hc[D-1]];--D);var U=l+5<<3,F=Ur(s,Yi)+Ur(r,ua)+a,z=Ur(s,f)+Ur(r,v)+a+14+3*D+Ur(R,S)+2*R[16]+3*R[17]+7*R[18];if(c>=0&&U<=F&&U<=z)return Fp(e,d,n.subarray(c,c+l));var O,X,G,ie;if(mi(e,d,1+(z<F)),d+=2,z<F){O=ni(f,h,0),X=f,G=ni(v,m,0),ie=v;var ce=ni(S,A,0);mi(e,d,y-257),mi(e,d+5,w-1),mi(e,d+10,D-4),d+=14;for(var T=0;T<D;++T)mi(e,d+3*T,S[Hc[T]]);d+=3*D;for(var Z=[_,M],te=0;te<2;++te)for(var Q=Z[te],T=0;T<Q.length;++T){var oe=Q[T]&31;mi(e,d,ce[oe]),d+=S[oe],oe>15&&(mi(e,d,Q[T]>>5&127),d+=Q[T]>>12)}}else O=Zb,X=Yi,G=Jb,ie=ua;for(var T=0;T<o;++T){var B=i[T];if(B>255){var oe=B>>18&31;Nr(e,d,O[oe+257]),d+=X[oe+257],oe>7&&(mi(e,d,B>>23&31),d+=$o[oe]);var N=B&31;Nr(e,d,G[N]),d+=ie[N],N>3&&(Nr(e,d,B>>5&8191),d+=Wo[N])}else Nr(e,d,O[B]),d+=X[B]}return Nr(e,d,O[256]),d+X[256]},nS=new Bd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),zp=new Xt(0),iS=function(n,e,t,i,s,r){var a=r.z||n.length,o=new Xt(i+a+5*(1+Math.ceil(a/7e3))+s),c=o.subarray(i,o.length-s),l=r.l,d=(r.r||0)&7;if(e){d&&(c[0]=r.r>>3);for(var u=nS[e-1],f=u>>13,h=u&8191,g=(1<<t)-1,v=r.p||new yn(32768),m=r.h||new yn(g+1),p=Math.ceil(t/3),_=2*p,y=function(q){return(n[q]^n[q+1]<<p^n[q+2]<<_)&g},x=new Bd(25e3),M=new yn(288),w=new yn(32),R=0,T=0,b=r.i||0,S=0,A=r.w||0,D=0;b+2<a;++b){var U=y(b),F=b&32767,z=m[U];if(v[F]=z,m[U]=F,A<=b){var O=a-b;if((R>7e3||S>24576)&&(O>423||!l)){d=vh(n,c,0,x,M,w,T,S,D,b-D,d),S=R=T=0,D=b;for(var X=0;X<286;++X)M[X]=0;for(var X=0;X<30;++X)w[X]=0}var G=2,ie=0,ce=h,Z=F-z&32767;if(O>2&&U==y(b-Z))for(var te=Math.min(f,O)-1,Q=Math.min(32767,b),oe=Math.min(258,O);Z<=Q&&--ce&&F!=z;){if(n[b+G]==n[b+G-Z]){for(var B=0;B<oe&&n[b+B]==n[b+B-Z];++B);if(B>G){if(G=B,ie=Z,B>te)break;for(var N=Math.min(Z,B-2),W=0,X=0;X<N;++X){var le=b-Z+X&32767,se=v[le],ge=le-se&32767;ge>W&&(W=ge,z=le)}}}F=z,z=v[F],Z+=F-z&32767}if(ie){x[S++]=268435456|Vc[G]<<18|mh[ie];var Se=Vc[G]&31,Ae=mh[ie]&31;T+=$o[Se]+Wo[Ae],++M[257+Se],++w[Ae],A=b+G,++R}else x[S++]=n[b],++M[n[b]]}}for(b=Math.max(b,A);b<a;++b)x[S++]=n[b],++M[n[b]];d=vh(n,c,l,x,M,w,T,S,D,b-D,d),l||(r.r=d&7|c[d/8|0]<<3,d-=7,r.h=m,r.p=v,r.i=b,r.w=A)}else{for(var b=r.w||0;b<a+l;b+=65535){var I=b+65535;I>=a&&(c[d/8|0]=l,I=a),d=Fp(c,d+1,n.subarray(b,I))}r.i=a}return Xo(o,0,i+Hd(d)+s)},Op=function(){var n=1,e=0;return{p:function(t){for(var i=n,s=e,r=t.length|0,a=0;a!=r;){for(var o=Math.min(a+2655,r);a<o;++a)s+=i+=t[a];i=(i&65535)+15*(i>>16),s=(s&65535)+15*(s>>16)}n=i,e=s},d:function(){return n%=65521,e%=65521,(n&255)<<24|(n&65280)<<8|(e&255)<<8|e>>8}}},sS=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),a=new Xt(r.length+n.length);a.set(r),a.set(n,r.length),n=a,s.w=r.length}return iS(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},kp=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},rS=function(n,e){var t=e.level,i=t==0?0:t<6?1:t==9?3:2;if(n[0]=120,n[1]=i<<6|(e.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,e.dictionary){var s=Op();s.p(e.dictionary),kp(n,2,s.d())}},aS=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Rn(6,"invalid zlib data"),(n[1]>>5&1)==1&&Rn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function oS(n,e){e||(e={});var t=Op();t.p(n);var i=sS(n,e,e.dictionary?6:2,4);return rS(i,e),kp(i,i.length-4,t.d()),i}function lS(n,e){return tS(n.subarray(aS(n),-4),{i:2},e,e)}var _h=typeof TextEncoder<"u"&&new TextEncoder,Wc=typeof TextDecoder<"u"&&new TextDecoder,cS=0;try{Wc.decode(zp,{stream:!0}),cS=1}catch{}var dS=function(n){for(var e="",t=0;;){var i=n[t++],s=(i>127)+(i>223)+(i>239);if(t+s>n.length)return{s:e,r:Xo(n,t-1)};s?s==3?(i=((i&15)<<18|(n[t++]&63)<<12|(n[t++]&63)<<6|n[t++]&63)-65536,e+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?e+=String.fromCharCode((i&31)<<6|n[t++]&63):e+=String.fromCharCode((i&15)<<12|(n[t++]&63)<<6|n[t++]&63):e+=String.fromCharCode(i)}};function Bp(n,e){if(e){for(var t=new Xt(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(_h)return _h.encode(n);for(var s=n.length,r=new Xt(n.length+(n.length>>1)),a=0,o=function(d){r[a++]=d},i=0;i<s;++i){if(a+5>r.length){var c=new Xt(a+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return Xo(r,0,a)}function Hp(n,e){if(e){for(var t="",i=0;i<n.length;i+=16384)t+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return t}else{if(Wc)return Wc.decode(n);var s=dS(n),r=s.s,t=s.r;return t.length&&Rn(8),r}}const ir=256,xh=new WeakMap;function Vp(n){if(!(!n||typeof n!="object")){for(const e of Object.values(n))Vp(e);Object.freeze(n)}}function uS(n){if(n.version!==_a||n.log.length<ir)return JSON.stringify(n);const e=[];let t=0;for(;t+ir<=n.log.length;){const i=t+ir,s=n.log[i-1];let r=xh.get(s);if(!r||!r.actions.every((a,o)=>a===n.log[t+o])){const a=n.log.slice(t,i);a.forEach(Vp);const o=oS(Bp(JSON.stringify(a)),{level:3});r={actions:a,value:btoa(Hp(o,!0))},xh.set(s,r)}e.push(r.value),t=i}return JSON.stringify({...n,log:n.log.slice(t),blocksV1:e})}function hS(n){const e=JSON.parse(n);if(e?.blocksV1===void 0)return e;if(e.version!==_a||!Array.isArray(e.blocksV1)||!Array.isArray(e.log)||e.log.length>=ir||e.blocksV1.length*ir+e.log.length!==e.revision)return null;const t=[];for(const i of e.blocksV1){if(typeof i!="string")return null;const s=Bp(atob(i),!0),r=JSON.parse(Hp(lS(s)));if(!Array.isArray(r)||r.length!==ir)return null;t.push(...r)}return e.log=t.concat(e.log),e}const Zn=`zombie-shot.extraction.linear.v${_a}`,Gp="zombie-shot.extraction.linear.v13",$p="zombie-shot.endless.best",Wp="zombie-shot.extraction.linear.v12",Xp="zombie-shot.extraction.linear.v11",fS="zombie-shot.extraction.linear.v10",pS="zombie-shot.extraction.linear.v9",mS="zombie-shot.extraction.linear.v8",gS="zombie-shot.extraction.linear.v7",vS="zombie-shot.extraction.v1";function Ui(n,e=vS){const t=n.getItem(e);if(!t)return!1;try{return!["victory","death"].includes(JSON.parse(t)?.phase)}catch{return!0}}function _S(n,e,t){const i=e.atRevision;switch(e.type){case"enter":return Mp(n,e.encounterId,e.count,i);case"fight":return bp(n,e.encounterId,e.volleys,i,t);case"acknowledgeResults":return Sp(n,i);case"skipReward":case"advance":return wp(n,i,t);case"reroll":return Ap(n,i,t);case"exchange":return zc(n,e.offerId,i,[],t);case"cancelExchange":return Rp(n,e.offerId,i);case"claimReward":case"duplicate":case"take":return zc(n,e.offerId,i,e.discarded,t);case"discard":case"sell":return Cp(n,i,e.type,e.round,e.quantity,t);case"upgrade":return Tp(n,e.item,i);case"equipment":return Pp(n,i,e.slot,e.item,t);default:return n}}function Ka(n,e){const t=e==="expanded"?{attachmentBalanceRevision:n.revision}:{contentBalanceRevision:n.revision};return{...n,...t,offers:n.offers.map(i=>{if(i.effect.kind!=="attachment")return i;const s=i.effect.item,r=(e==="expanded"?_d[s]?.summary:void 0)??l1(s).summary;return{...i,detail:r}})}}function yh(n){return{...n,progression:{since:n.revision,reward:[],duplications:0}}}function Ja(n,e){if(n.phase==="death"||n.phase==="victory")return n;if(Object.entries(n.ownedAmmo).some(([s,r])=>r>0&&!Cn(s,e))||[...Object.values(n.attachments),...n.ownedAttachments].some(s=>!un(s,e))||n.pending&&![...n.offers,...Vo(n,e)].some(s=>s.id===n.pending?.offerId&&Nd(s,e)))return null;const t=n.offers.map(s=>{const r=s.effect;if(r.kind==="ammo"&&Cn(r.round,e))return{...s,name:Ye[r.round].name};if(r.kind==="attachment"){const a=un(r.item,e);if(a)return{...s,name:a.name,detail:a.summary}}return s}),i=Object.fromEntries(Object.entries(n.ownedAmmo).filter(([s])=>Cn(s,e)));return{...n,offers:t,ownedAmmo:i}}function fo(n=localStorage,e=!1){try{return xS(n.getItem(Zn)??n.getItem(Gp)??n.getItem(Wp)??n.getItem(Xp),e,!0)}catch{return null}}function xS(n,e,t){try{let i=function(_){if(c===_.revision&&c>0&&(_=Ka(_,"expanded")),l===_.revision&&l>0&&(_=Ka(_,"v11")),d===_.revision&&d>0&&(_=yh(_)),!r&&v>0&&v===_.revision){const y=Ja(_,"v12");if(!y)return null;_=y}return!r&&!a&&m>0&&m===_.revision?Ja(_,"v13"):_};if(!n)return null;const s=hS(n),r=s?.version===11,a=s?.version===12;t!==!0&&s?.version;const o=s?.version===_a;if(!r&&!a&&!o&&s?.version!==13||s.generation!==(o?$n:dp)||typeof s.seed!="string"||typeof s.buildId!="string"||typeof s.instanceId!="string"||!Number.isFinite(s.activeMs)||s.activeMs<0||!Array.isArray(s.log)||s.log.length!==s.revision||!e&&["death","victory"].includes(s.phase))return null;const c=s.attachmentBalanceRevision;if(c!==void 0&&(!Number.isSafeInteger(c)||c<0||c>s.revision))return null;const l=s.contentBalanceRevision;if(l!==void 0&&(c===void 0||!Number.isSafeInteger(l)||l<c||l>s.revision))return null;const d=s.progression?.since;if(s.progression!==void 0&&(l===void 0||!Number.isSafeInteger(d)||d<l||d>s.revision))return null;const u=s.scheduleGeneration===void 0;if(o&&(s.scheduleGeneration!==$n||c!==0||l!==0||d!==0||s.resultsSince!==0||s.detonationSince!==0||s.ammoRevisionSince!==0||s.placementSince!==0)||!o&&!u&&(d===void 0||s.scheduleGeneration!=="linear-7"&&s.scheduleGeneration!=="linear-12"))return null;let f=yp(s.seed,s.buildId,s.instanceId,u?"linear-7":s.scheduleGeneration);if(u&&s.resultsSince!==void 0)return null;const h=u?s.revision:s.resultsSince;if(!Number.isSafeInteger(h)||h<(d??0)||h>s.revision||f.scheduleGeneration==="linear-12"&&h!==0)return null;f.resultsSince=h;const g=s.detonationSince===void 0?s.revision:s.detonationSince;if(!Number.isSafeInteger(g)||g<h||g>s.revision)return null;f.detonationSince=g;const v=r?s.revision:s.ammoRevisionSince;if(!Number.isSafeInteger(v)||v<g||v>s.revision)return null;f.ammoRevisionSince=v;const m=r||a?s.revision:s.placementSince;if(!Number.isSafeInteger(m)||m<v||m>s.revision)return null;f.placementSince=m,d!==0&&delete f.progression,l!==0&&delete f.contentBalanceRevision,c!==0&&delete f.attachmentBalanceRevision;const p=[];for(let _=0;_<=s.log.length;_++){const y=i(f);if(!y)return null;if(f=y,_===s.log.length)break;const x=f.attachmentBalanceRevision===void 0?"original":f.contentBalanceRevision===void 0?"expanded":_<v?"v11":_<m?"v12":o?"current":"v13",M=_S(f,s.log[_],x);if(M===f)return null;p.push(M.log[0]),f={...M,log:[]}}f.log=p,f.activeMs=s.activeMs;for(const _ of Object.keys(f))if(!((r||a)&&(_==="version"||_==="placementSince"))&&!(r&&_==="ammoRevisionSince")&&!(u&&(_==="scheduleGeneration"||_==="resultsSince"))&&!(_==="detonationSince"&&s.detonationSince===void 0)&&JSON.stringify(f[_])!==JSON.stringify(s[_]))return null;if(c===void 0&&(f=Ka(f,"expanded")),l===void 0&&(f=Ka(f,"v11")),d===void 0&&(f=yh(f)),r){const _=Ja(f,"v12");if(!_)return null;f=_}return r||a?Ja(f,"v13"):f}catch{return null}}function po(n=localStorage){const e=Number(n.getItem($p));return Number.isSafeInteger(e)&&e>0?e:0}function Mh(n,e=localStorage){let t=n.generation===$n?n.depth:0;try{if(n.revision===0){const i=e.getItem(Zn);if(i){const s=fo(e,!0);s?s.generation===$n&&(t=Math.max(t,s.depth)):e.setItem(Zn+".recovery",i)}}e.setItem(Zn,uS(n))}catch{return!1}try{t&&t>po(e)&&e.setItem($p,String(t))}catch{}return!0}const $s=n=>!!n&&n.phase!=="death"&&n.phase!=="victory";function yS(n){n.innerHTML=`<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${Ot(Ol)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div></main>`;const e=wh(n),t=Q=>n.querySelector(Q),i=t("main"),s=t(".run-content"),r=t(".save-alert"),a=document.createElement("div");a.className="lab-scene";let o;const c=()=>o??=new wf(a);let l=null,d=0,u=null,f=0;function h(){const Q=localStorage.getItem(Zn);return l&&Q!==null&&Q===u?{...l,activeMs:f}:fo(localStorage,!0)}let g=!0,v=!0,m=null,p,_=!1,y="buy",x,M;const w=Db(i,()=>v?null:l,(Q,oe,B,N)=>{l&&!v&&z(Cp(l,Q,oe,B,N))}),R=Pb(i,(Q,oe,B)=>{l&&!v&&z(Pp(l,Q,oe,B))},Q=>{M=Q,y="upgrade",F(),t("[data-upgrade-choice]").focus()});let T;function b(){g=!1,p?.(),w.close(),R.refresh(null),i.scrollTop=0;for(const Q of i.children)Q instanceof HTMLElement&&Q!==r&&(Q.inert=!0);r.innerHTML="저장 실패로 작전을 중단했습니다. 저장 공간과 권한을 확인한 뒤 마지막 저장에서 재개하세요. <button data-reload>다시 불러오기</button>"}try{l=fo(localStorage,!0),(l?.phase==="death"||l?.phase==="victory")&&(v=!1),d=po(),f=l?.activeMs??0;const Q=u=localStorage.getItem(Zn);!l&&Q?r.textContent="저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.":!l&&(Ui(localStorage,Gp)||Ui(localStorage,Wp)||Ui(localStorage,Xp))?r.textContent="이전 작전은 탄약·부착물 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&Ui(localStorage,fS)?r.textContent="탄약 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&Ui(localStorage,pS)?r.textContent="변이 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&(Ui(localStorage,mS)||Ui(localStorage,gS))?r.textContent="이전 작전은 보급 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&Ui(localStorage)&&(r.textContent="이전 갈래길 작전 기록은 보관되어 있습니다. 새 작전으로 동굴 탈출을 시작하세요.")}catch{b()}function S(Q){try{if(Mh(Q,localStorage))return l=Q,f=Q.activeMs,u=localStorage.getItem(Zn),d=po(),!0}catch{}return b(),!1}function A(Q){g&&(navigator.locks?navigator.locks.request(Zn,()=>{g&&Q()}).catch(b):Q())}function D(){if(!g||!$s(l))return;const Q=l;A(()=>{try{const oe=h();if(oe?.instanceId!==Q.instanceId||oe.revision!==Q.revision||oe.activeMs>=Q.activeMs)return;Mh({...oe,activeMs:Q.activeMs},localStorage)?(u=localStorage.getItem(Zn),f=Q.activeMs):b()}catch{b()}})}function U(){const Q=performance.now();l&&m!==null&&(l={...l,activeMs:l.activeMs+Math.max(0,Math.round(Q-m))}),m=!v&&$s(l)&&!document.hidden?Q:null}function F(Q=!1){const oe=Q?i.scrollTop:0,B=Q&&s.querySelector("[data-count],[data-exchange]")?.value;w.close(),p?.(),p=void 0,_=t(".run-kit")?.open??_;const N=v||!l;R.refresh(N?null:l);const W=N?"title":l.phase;i.dataset.runPhase=W,W!=="shop"?(y="buy",x=M=void 0):l?.pending&&!l.offers.some(I=>I.id===l?.pending?.offerId)&&(y="duplicate",x=l.pending.offerId),i.scrollTop=0,t(".run-hud").innerHTML=N?"":Bb(l);const le=t("[data-home]");le.hidden=N||!$s(l),le.disabled=!1,le.textContent=W==="combat"?"중단 · 조우 입구 저장":"작전 중단",t(".kit-dock").innerHTML=N?"":Vb(l);const se=t(".run-kit");if(se&&(se.open=_),delete s.dataset.phase,N){s.innerHTML=kb($s(l)?l:null,d),t(".cover-art").append(a);const I=c();I.resetLabScene(),I.setAttachments({}),I.setLabEnemies([{id:"sentry",archetype:"rambeast",x:1.2,z:6.7,hp:1,maxHp:1},{id:"guard",archetype:"remnant",x:-2,z:8,hp:1,maxHp:1}],null);return}const ge=l;switch(ge.phase){case"entry":{const{stage:I}=Bt(ge);s.innerHTML=Hb(ge),t(".run-scene-dock").append(a);const q=c();q.resetLabScene(),q.setAttachments(ge.attachments),q.setLabEnemies(I.enemies.map(K=>({...K,...K.position,maxHp:K.hp})),null,I.arena);break}case"combat":{const I=Bt(ge).id;p=Ib(s,a,c(),ge,(q,K)=>{t("[data-mag-capacity]").textContent=String(K),t("[data-hp]").textContent=String(q),le.disabled=s.dataset.phase!=="planning"},q=>{!v&&l&&z(bp(l,I,q,ge.revision))});break}case"reward":s.innerHTML=$b(ge);break;case"shop":s.innerHTML=Xb(ge,y,y==="upgrade"?M:x);break;case"death":case"victory":case"results":s.innerHTML=jb(ge,window.matchMedia("(max-width: 900px)").matches,d);break}if(B){const I=s.querySelector("[data-count],[data-exchange]");I&&[...I.options].some(q=>q.value===B)&&(I.value=B,I.dispatchEvent(new Event("change",{bubbles:!0})))}const Se=ge.log.at(-1),Ae=Se?.type==="take"&&ge.ownedAttachments.find(I=>Se.offerId.endsWith("/"+I));if(Ae){const I=wi[Ae],q=document.createElement("div");q.className="gear-receipt",q.setAttribute("role","status"),q.textContent=I.name+(ge.attachments[I.slot]===Ae?" 장착":" 보관");const K=document.createElement("button");K.dataset.manage="",K.textContent="부착물 관리",q.append(K),s.querySelector(".panel-heading")?.after(q)}i.scrollTop=oe}function z(Q){if(Q===l||!l)return;const oe=l;A(()=>{if(v||l?.instanceId!==oe.instanceId||l.revision!==oe.revision)return;let B=l.activeMs;if(g)try{const W=h();if(!W||W.instanceId!==l.instanceId||W.revision!==l.revision){l=W,v=!0,m=null,F();return}B=W.activeMs}catch{return b()}const N=oe.phase===Q.phase&&oe.depth===Q.depth;U(),S({...Q,activeMs:Math.max(B,l?.activeMs??oe.activeMs)})&&(U(),F(N))})}function O(){const Q=l,oe=v;A(()=>{if(!(l!==Q||v!==oe)){if(g){const B=h();if(B?.instanceId!==Q?.instanceId||B?.revision!==Q?.revision){l=B,v=!0,m=null,F();return}}X()}})}function X(){const Q=crypto.getRandomValues(new Uint32Array(3)).join("-"),oe=new URLSearchParams(location.search).get("seed")?.slice(0,96)||Q;S(yp(oe,Eh,Q))&&(v=!1,_=!1,m=null,r.textContent=g?"":r.textContent,U(),F())}function G(Q){const oe=Q.target.closest("button");if(!oe||oe.disabled)return;if(!g){oe.matches("[data-reload]")&&location.reload();return}if(oe.closest("dialog"))return;const B=v?"title":l?.phase+"/"+l?.depth+"/"+l?.revision;if(Q.detail>0&&T&&B!==T.screen&&(Q.detail>1||Q.timeStamp-T.time<360)&&Math.hypot(Q.clientX-T.x,Q.clientY-T.y)<10){Q.stopPropagation();return}T={screen:B,x:Q.clientX,y:Q.clientY,time:Q.timeStamp};const N=oe.dataset;if("new"in N)!v||!$s(l)?O():(t(".replace-save").hidden=!1,t(".cover-actions").hidden=!0,t("[data-cancel-new]").focus());else if("confirmNew"in N&&v)O();else if("cancelNew"in N)t(".replace-save").hidden=!0,t(".cover-actions").hidden=!1,t("[data-new]").focus();else if("continue"in N&&v&&$s(l))v=!1,U(),F();else if("home"in N&&!v)U(),v=!0,m=null,D(),F();else if(l&&!v){const W=oe.closest("[data-inventory-revision]")?.dataset.inventoryRevision;if(W!==void 0&&Number(W)!==l.revision)return;const le="closeDuplicate"in N||"closeUpgrade"in N?"buy":N.shopTab;if(N.enter){const se=Number(t("[data-count]").value);z(Mp(l,N.enter,se,Number(W)))}else if(le==="buy"||le==="sell"||le==="duplicate"||le==="upgrade")l.phase==="shop"&&!l.pending&&y!==le&&(y=le,F(!0),t(`[data-shop-tab="${y}"]`).focus({preventScroll:!0}));else if(N.upgrade&&y==="upgrade")z(Tp(l,N.upgrade,Number(W)));else if(Rt(N.openDiscard))w.open("discard",N.openDiscard);else if(Rt(N.openSell))w.open("sell",N.openSell);else if("manage"in N)R.show(l);else if(N.offer){const se=s.querySelector("[data-exchange]")?.value;z(zc(l,N.offer,Number(W),Rt(se)?[se]:[]))}else"cancelExchange"in N&&l.pending?z(Rp(l,l.pending.offerId,Number(W))):"results"in N?z(Sp(l,Number(W))):"advance"in N?z(wp(l,Number(W))):"reroll"in N&&z(Ap(l,Number(W)))}}function ie(Q){const oe=Q.target;if(!(oe instanceof HTMLSelectElement))return;if(oe.matches("[data-count]")&&l?.phase==="entry"){t("[data-bonus]").textContent=oe.value;return}if(oe.matches("[data-upgrade-choice]")&&l?.phase==="shop"&&!l.pending&&!v){M=oe.value,F(!0),t("[data-upgrade-choice]").focus({preventScroll:!0});return}if(oe.matches("[data-duplicate-choice]")&&l?.phase==="shop"&&!l.pending&&!v){x=oe.value,F(!0),t("[data-duplicate-choice]").focus({preventScroll:!0});return}if(!oe.matches("[data-exchange]")||!l?.pending)return;const N=oe.closest(".offer-card")?.querySelector("[data-offer]");N&&N.dataset.offer===l.pending.offerId&&(N.disabled=!Rt(oe.value))}function ce(){U(),document.hidden&&!v&&D()}function Z(){U(),v||D(),m=null}function te(Q){if(!g||Q.storageArea!==localStorage||Q.key!==null&&Q.key!==Zn)return;const oe=fo(localStorage,!0);d=po(),u=null,!(oe?.instanceId===l?.instanceId&&oe?.revision===l?.revision)&&(l=oe,v=!0,m=null,F())}return n.addEventListener("click",G,!0),n.addEventListener("change",ie),document.addEventListener("visibilitychange",ce),window.addEventListener("pagehide",Z),window.addEventListener("pageshow",ce),window.addEventListener("storage",te),F(),()=>{Z(),w.destroy(),p?.(),o?.destroy(),n.removeEventListener("click",G,!0),n.removeEventListener("change",ie),document.removeEventListener("visibilitychange",ce),window.removeEventListener("pagehide",Z),window.removeEventListener("pageshow",ce),window.removeEventListener("storage",te),e(),n.replaceChildren()}}const Xc=document.querySelector("#app");if(!Xc)throw new Error("게임 루트 요소를 찾을 수 없습니다.");const MS=new URLSearchParams(location.search).get("lab")==="1";MS?eb(Xc):yS(Xc);
//# sourceMappingURL=index-BzLXxaBc.js.map
