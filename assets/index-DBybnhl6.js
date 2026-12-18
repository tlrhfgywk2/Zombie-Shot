(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const il="m13 2-2 6-6-2 3 6-6 3 7 1 2 6 3-6 7-2-6-3 2-6-4 3Z",vm="m12 2 2.2 6.1L20 5.4l-2.7 5.4 4.7 1.3-5.2 2.2 2 5.7-5.1-3.2L12 22l-1.8-5.2L5.1 20l2-5.7L2 12.1l4.7-1.3L4 5.4l5.8 2.7L12 2Z",_m='<path d="M3 20V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Zm7 0V9l2-5 2 5v11Z"/>',sl="explosion",kh={grip:["손잡이",'<path d="M5 3h14v4h-3l-3 13H5L8 7H5zM8 7h8m-8 4 6-2m-7 6 6-2m-7 6 6-2"/>'],shield:["보호막",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/>'],mutation:["변이",'<path d="M5 2c0 11 14 9 14 20M19 2C19 13 5 11 5 22M6 5h12M9 9h6M9 15h6M6 19h12"/>'],support:["지원",'<path d="M3 12h14m-5-5 5 5-5 5M20 4v16"/>'],damage:["기본 피해",'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'],heat:["발열",'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 9v8m6-11h2m-2 4h2"/><circle cx="12" cy="18" r="1.1"/>',"heat"],wound:["상처",'<path d="M5 4l14 16M19 4L5 20"/>',"wound"],explosive:["표적 폭발치",`<path d="${il}"/>`,sl],spread:["주변 폭발치",`<path d="${il}" transform="translate(0 3.6) scale(.66)"/><path d="M15 12h2l4-6m-4 0h4v4m-4 2 4 6m-4 0h4v-4"/>`,sl],consumption:["기폭 소모",`<path d="${il}" transform="translate(4 0) scale(.68)"/><path d="M12 16v6m-4-4 4 4 4-4"/>`,sl],transfer:["충격 전이율",`<path d="${vm}" transform="translate(0 5.1) scale(.56)"/><path d="M14 12h8m-4-4 4 4-4 4"/>`,"impact"],vulnerability:["취약",'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5Z"/><path d="m12 2-2 7 5 2-5 4 2 7"/>',"vulnerability"],turns:["지속 시간",'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],copy:["복제",'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'],echo:["반향 타격",'<path d="M20 8a9 9 0 1 0 .5 7M20 3v5h-5M12 8v4l3 2"/>'],credits:["보급권",'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Zm11 0v3m0 2v2m0 2v3"/>'],stock:["현재 탄약",'<path d="m4 8 3-4 3 4v12H4Zm10 0 3-4 3 4v12h-6ZM4 16h6m4 0h6"/>',"stock"],followUp:["직전 직접 피해 계승",'<circle cx="6" cy="12" r="3"/><path d="M3 5h5M2 19h6m4-7h10m-5-5 5 5-5 5"/>'],finisher:["마지막 탄 피해 배율",'<path d="M2 9h4v7H2zm7 0h4v7H9z"/><path d="M17 7h5v11h-5z" fill="currentColor"/>'],execution:["처형 피해 배율",'<path d="M6 16a9 9 0 1 1 12 0v3h-3v2H9v-2H6Z"/><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>'],resonance:["최다 탄종당 추가 피해",_m],mixed:["서로 다른 탄종당 추가 피해",'<path d="M2 20v-7q2-4 4 0v7Zm8 0v-9l2-5 2 5v9Zm8 0V5h4v15Zm0-4h4"/>'],convergence:["이전 타격당 추가 피해",'<circle cx="15" cy="12" r="6"/><path d="M2 5l5 2m-6 5h8m-7 7 5-2m6-5h4m-2-2v4"/>'],pursuit:["계열 전환 추가 타격",'<path d="M2 19V9l2.5-4L7 9v10Zm16 0V8h4v11Zm-8-7h6m-3-3 3 3-3 3"/>']};function Bh(n){return kh[n][0]}function ft(n){const[,e,t]=kh[n];return`<svg class="combat-icon" data-combat-icon="${n}"${t?` data-icon-color="${t}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const Pa="[data-ammo-stat]",Cr="[data-ammo-info]",xm=520,ym=8,bo=new WeakMap;function Hh(n){const e=document.createElement("div");e.id="ammo-stat-tooltip",e.className="ammo-stat-tooltip",e.setAttribute("role","tooltip"),e.hidden=!0;let t,i,s=null,r,a,o=-1/0,c,l=-1/0;const d=new AbortController;function u(){window.clearTimeout(a),a=void 0}function f(){u(),i?.clear(),i=void 0,t&&(s===null?t.removeAttribute("aria-describedby"):t.setAttribute("aria-describedby",s)),t=void 0,r=void 0,e.hidden=!0,g.disconnect()}function h(){if(!t?.isConnected||!t.getClientRects().length){f();return}const M=t.getBoundingClientRect(),w=t.closest(".lab-choices")?.getBoundingClientRect();if(M.bottom<=Math.max(w?.top??0,0)||M.top>=Math.min(w?.bottom??1/0,window.innerHeight)){f();return}const{offsetWidth:E,offsetHeight:R}=e,b=8,S=t.closest(".lab-slots"),A=S?.getBoundingClientRect()??M,z=(S?.parentElement?.querySelector(".lab-recipes")?.getBoundingClientRect()?.bottom??A.bottom)+b,U=z+R<=window.innerHeight?z:A.bottom+b,F=A.top-R-b,O=U+R<=window.innerHeight||F<b?U:F;e.style.top=`${Math.max(b,Math.min(O,window.innerHeight-R-b))}px`,e.style.left=`${Math.max(b,Math.min(M.left,window.innerWidth-E-b))}px`}const g=new MutationObserver(M=>{t&&M.some(w=>w.target===t&&Array.from(w.removedNodes).some(E=>E instanceof Element&&E.matches(".ammo-stats-row")))?f():h()});function v(M,w){if(M===t&&w===r||(f(),!M.isConnected))return;const E=M.closest(Cr);E&&(i=bo.get(E)?.(E));const R=M.querySelector("[data-ammo-details]")?.content??M,S=(M.matches(Pa)?[M]:Array.from(R.querySelectorAll(Pa))).map(A=>{const D=document.createElement("span");D.innerHTML=ft(A.dataset.ammoStat);const z=A.dataset.ammoDescription??A.textContent??"";return D.append(z.trim()),D});if(i){const A=i.lines.map(D=>{const z=document.createElement("span");return z.className="grip-detail",z.innerHTML=ft("grip"),z.append(D),z});S.unshift(...A)}if(!S.length){f();return}(M.closest("dialog[open]")??n).append(e),e.replaceChildren(...S),e.hidden=!1,t=M,r=w,s=t.getAttribute("aria-describedby"),w==="keyboard"&&t.setAttribute("aria-describedby",[s,e.id].filter(Boolean).join(" ")),h(),t&&g.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","open"]})}function m(M,w=!1){if(!(M instanceof Element)||e.contains(M)||M.closest("input, textarea, select"))return null;const E=M.closest(Cr);return E&&(bo.has(E)||E.querySelector("[data-ammo-details]"))?E:M.closest(w?`${Pa}, ${Cr}`:Cr)??M.closest(Pa)}function p(){c&&window.clearTimeout(c.timer)}const{signal:_}=d;function y(M){return M.pointerType==="mouse"&&performance.now()-o>700&&r!=="touch"}n.addEventListener("ammo-redraw",M=>{M.target instanceof HTMLElement&&t&&M.target.contains(t)&&f(),u()},{signal:_}),window.addEventListener("blur",f,{signal:_}),e.addEventListener("click",f,{signal:_}),n.addEventListener("pointermove",M=>{if(!y(M)||r!=="keyboard"||!M.movementX&&!M.movementY)return;const w=m(M.target,!0);e.contains(M.target)||(f(),w&&(a=window.setTimeout(()=>v(w,"mouse"),180)))},{signal:_}),n.addEventListener("pointerover",M=>{if(!y(M)||r==="keyboard")return;if(e.contains(M.target)){u();return}const w=m(M.target,!0);w&&m(M.relatedTarget,!0)!==w&&(u(),a=window.setTimeout(()=>v(w,"mouse"),180))},{signal:_}),n.addEventListener("pointerout",M=>{!y(M)||e.contains(M.relatedTarget)||m(M.target,!0)===m(M.relatedTarget,!0)&&!e.contains(M.target)||(u(),r==="mouse"&&(a=window.setTimeout(f,180)))},{signal:_}),n.addEventListener("focusin",M=>{const w=M.target;w instanceof HTMLElement&&w.matches(`${Cr}:focus-visible`)&&v(w,"keyboard")},{signal:_}),n.addEventListener("focusout",M=>{r==="keyboard"&&M.target===t&&f()},{signal:_}),document.addEventListener("pointerdown",M=>{if(!M.isPrimary||M.button!==0||(M.pointerType!=="mouse"&&(o=performance.now()),e.contains(M.target)))return;l=-1/0,p(),c=void 0,f();const w=n.contains(M.target)?m(M.target):null;M.pointerType==="mouse"||!w||(c={pointer:M.pointerId,x:M.clientX,y:M.clientY,fired:!1,timer:window.setTimeout(()=>{c&&(c.fired=!0,v(w,"touch"))},xm)})},{signal:_,capture:!0}),document.addEventListener("pointermove",M=>{c?.pointer!==M.pointerId||Math.hypot(M.clientX-c.x,M.clientY-c.y)<ym||(p(),c.fired&&f())},{signal:_,capture:!0});function x(M){M.pointerType!=="mouse"&&(o=performance.now()),c?.pointer===M.pointerId&&(p(),c.fired&&(l=performance.now()),c=void 0,M.type==="pointercancel"&&f())}return document.addEventListener("pointerup",x,{signal:_,capture:!0}),document.addEventListener("pointercancel",x,{signal:_,capture:!0}),document.addEventListener("click",M=>{M.detail===0||performance.now()-l>750||(l=-1/0,M.preventDefault(),M.stopImmediatePropagation())},{signal:_,capture:!0}),n.addEventListener("click",M=>{if(performance.now()-o>700||!(M.target instanceof Element))return;const w=M.target.closest("[data-slot], [data-grip-name]"),E=w?.closest(".planner-head, .lab-slots");if(!w||!E)return;const R=w.hasAttribute("data-slot")?`[data-slot="${w.dataset.slot}"]`:"[data-grip-name]";requestAnimationFrame(()=>{const b=E.querySelector(R);b&&!_.aborted&&!b.matches(":disabled")&&v(b,"touch")})},{signal:_,capture:!0}),n.addEventListener("contextmenu",M=>{c&&M.preventDefault()},{signal:_}),document.addEventListener("scroll",M=>{e.contains(M.target)||(p(),r==="keyboard"?h():f())},{signal:_,capture:!0}),window.addEventListener("resize",f,{signal:_}),document.addEventListener("visibilitychange",()=>{document.hidden&&(p(),f())},{signal:_}),document.addEventListener("keydown",M=>{M.key!=="Escape"||!t&&!c||(M.preventDefault(),p(),f())},{signal:_,capture:!0}),()=>{d.abort(),p(),f(),e.remove()}}const iu="e8ca5d703b0ae993e75be67e156fd2f73e4e7653".trim(),Vh=iu?iu.slice(0,7):"LOCAL",ql=`BUILD ${Vh}`;const sd="179",Mm=0,su=1,bm=2,Gh=1,$h=2,_i=3,$i=0,un=1,kn=2,Bi=0,tr=1,ru=2,au=3,ou=4,Sm=5,ls=100,wm=101,Em=102,Tm=103,Am=104,Rm=200,Cm=201,Pm=202,Lm=203,jl=204,Yl=205,Im=206,Dm=207,Nm=208,Um=209,Fm=210,zm=211,Om=212,km=213,Bm=214,Zl=0,Kl=1,Jl=2,ar=3,Ql=4,ec=5,tc=6,nc=7,Wh=0,Hm=1,Vm=2,Hi=0,Gm=1,$m=2,Wm=3,Xm=4,qm=5,jm=6,Ym=7,Xh=300,or=301,lr=302,ic=303,sc=304,Go=306,rc=1e3,us=1001,ac=1002,Vn=1003,Zm=1004,La=1005,Kn=1006,rl=1007,hs=1008,ii=1009,qh=1010,jh=1011,ia=1012,rd=1013,gs=1014,Mi=1015,Ma=1016,ad=1017,od=1018,sa=1020,Yh=35902,Zh=1021,Kh=1022,Hn=1023,ra=1026,aa=1027,Jh=1028,ld=1029,Qh=1030,cd=1031,dd=1033,ao=33776,oo=33777,lo=33778,co=33779,oc=35840,lc=35841,cc=35842,dc=35843,uc=36196,hc=37492,fc=37496,pc=37808,mc=37809,gc=37810,vc=37811,_c=37812,xc=37813,yc=37814,Mc=37815,bc=37816,Sc=37817,wc=37818,Ec=37819,Tc=37820,Ac=37821,uo=36492,Rc=36494,Cc=36495,ef=36283,Pc=36284,Lc=36285,Ic=36286,Km=3200,Jm=3201,tf=0,Qm=1,zi="",_n="srgb",cr="srgb-linear",So="linear",vt="srgb",Cs=7680,lu=519,e0=512,t0=513,n0=514,nf=515,i0=516,s0=517,r0=518,a0=519,cu=35044,du="300 es",Jn=2e3,wo=2001;class vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uu=1234567;const Yr=Math.PI/180,oa=180/Math.PI;function ws(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function ud(n,e){return(n%e+e)%e}function o0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function l0(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function c0(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function d0(n,e=1){return e-Math.abs(ud(n,e*2)-e)}function u0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function h0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function f0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function p0(n,e){return n+Math.random()*(e-n)}function m0(n){return n*(.5-Math.random())}function g0(n){n!==void 0&&(uu=n);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function v0(n){return n*Yr}function _0(n){return n*oa}function x0(n){return(n&n-1)===0&&n!==0}function y0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function M0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function b0(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),h=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*d,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*d,o*l);break;case"XZX":n.set(o*d,c*g,c*h,o*l);break;case"YXY":n.set(c*h,o*d,c*g,o*l);break;case"ZYZ":n.set(c*g,c*h,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ot={DEG2RAD:Yr,RAD2DEG:oa,generateUUID:ws,clamp:Qe,euclideanModulo:ud,mapLinear:o0,inverseLerp:l0,lerp:Zr,damp:c0,pingpong:d0,smoothstep:u0,smootherstep:h0,randInt:f0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:v0,radToDeg:_0,isPowerOfTwo:x0,ceilPowerOfTwo:y0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:b0,normalize:on,denormalize:qs};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],u=i[s+3];const f=r[a+0],h=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==h||d!==g){let m=1-o;const p=c*f+l*h+d*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const M=Math.sqrt(y),w=Math.atan2(M,p*_);m=Math.sin(m*w)/M,o=Math.sin(o*w)/M}const x=o*_;if(c=c*m+f*x,l=l*m+h*x,d=d*m+g*x,u=u*m+v*x,m===1-o){const M=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=M,l*=M,d*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],u=r[a],f=r[a+1],h=r[a+2],g=r[a+3];return e[t]=o*g+d*u+c*h-l*f,e[t+1]=c*g+d*f+l*u-o*h,e[t+2]=l*g+d*h+o*f-c*u,e[t+3]=d*g-o*u-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),u=o(r/2),f=c(i/2),h=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*d*u+l*h*g,this._y=l*h*u-f*d*g,this._z=l*d*g+f*h*u,this._w=l*d*u-f*h*g;break;case"YXZ":this._x=f*d*u+l*h*g,this._y=l*h*u-f*d*g,this._z=l*d*g-f*h*u,this._w=l*d*u+f*h*g;break;case"ZXY":this._x=f*d*u-l*h*g,this._y=l*h*u+f*d*g,this._z=l*d*g+f*h*u,this._w=l*d*u-f*h*g;break;case"ZYX":this._x=f*d*u-l*h*g,this._y=l*h*u+f*d*g,this._z=l*d*g-f*h*u,this._w=l*d*u+f*h*g;break;case"YZX":this._x=f*d*u+l*h*g,this._y=l*h*u+f*d*g,this._z=l*d*g-f*h*u,this._w=l*d*u-f*h*g;break;case"XZY":this._x=f*d*u-l*h*g,this._y=l*h*u-f*d*g,this._z=l*d*g+f*h*u,this._w=l*d*u+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],f=i+o+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(i>o&&i>u){const h=2*Math.sqrt(1+i-o-u);this._w=(d-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>u){const h=2*Math.sqrt(1+o-i-u);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+u-i-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const h=1-t;return this._w=h*a+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),u=Math.sin((1-t)*d)/l,f=Math.sin(t*d)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*d,this.y=i+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const al=new P,hu=new rt;class Ze{constructor(e,t,i,s,r,a,o,c,l){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],f=i[2],h=i[5],g=i[8],v=s[0],m=s[3],p=s[6],_=s[1],y=s[4],x=s[7],M=s[2],w=s[5],E=s[8];return r[0]=a*v+o*_+c*M,r[3]=a*m+o*y+c*w,r[6]=a*p+o*x+c*E,r[1]=l*v+d*_+u*M,r[4]=l*m+d*y+u*w,r[7]=l*p+d*x+u*E,r[2]=f*v+h*_+g*M,r[5]=f*m+h*y+g*w,r[8]=f*p+h*x+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,f=o*c-d*r,h=l*r-a*c,g=t*u+i*f+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*l-d*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ol=new Ze;function sf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S0(){const n=Eo("canvas");return n.style.display="block",n}const fu={};function nr(n){n in fu||(fu[n]=!0,console.warn(n))}function w0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const pu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){const n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?So:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:e,whitePoint:i,transfer:So,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const ht=E0();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class T0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=Eo("canvas")),Ps.width=e.width,Ps.height=e.height;const s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Eo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let A0=0;class hd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?T0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let R0=0;const cl=new P;class hn extends vr{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=us,s=us,r=Kn,a=hs,o=Hn,c=ii,l=hn.DEFAULT_ANISOTROPY,d=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ws(),this.name="",this.source=new hd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rc:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rc:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Xh;hn.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,i=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],d=c[4],u=c[8],f=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(h+1)/2,M=(p+1)/2,w=(d+f)/4,E=(u+v)/4,R=(g+m)/4;return y>x&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=E/i):x>M?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=R/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=R/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-d)*(f-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-d)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class C0 extends vr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new hn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hd(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vs extends C0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class rf extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class P0 extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class On{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Da.subVectors(this.max,Pr),Ls.subVectors(e.a,Pr),Is.subVectors(e.b,Pr),Ds.subVectors(e.c,Pr),Ci.subVectors(Is,Ls),Pi.subVectors(Ds,Is),Ji.subVectors(Ls,Ds);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Ji.z,Ji.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Ji.z,0,-Ji.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Ji.y,Ji.x,0];return!dl(t,Ls,Is,Ds,Da)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Ls,Is,Ds,Da))?!1:(Na.crossVectors(Ci,Pi),t=[Na.x,Na.y,Na.z],dl(t,Ls,Is,Ds,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const di=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,Ia=new On,Ls=new P,Is=new P,Ds=new P,Ci=new P,Pi=new P,Ji=new P,Pr=new P,Da=new P,Na=new P,Qi=new P;function dl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qi.fromArray(n,r);const o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),d=i.dot(Qi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const L0=new On,Lr=new P,ul=new P;class $o{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):L0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);const t=Lr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(ul)),this.expandByPoint(Lr.copy(e.center).sub(ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ui=new P,hl=new P,Ua=new P,Li=new P,fl=new P,Fa=new P,pl=new P;class fd{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hl.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(hl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=Li.dot(this.direction),c=-Li.dot(Ua),l=Li.lengthSq(),d=Math.abs(1-a*a);let u,f,h,g;if(d>0)if(u=a*c-o,f=a*o-c,g=r*d,u>=0)if(f>=-g)if(f<=g){const v=1/d;u*=v,f*=v,h=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hl).addScaledVector(Ua,f),h}intersectSphere(e,t){ui.subVectors(e.center,this.origin);const i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,i,s,r){fl.subVectors(t,e),Fa.subVectors(i,e),pl.crossVectors(fl,Fa);let a=this.direction.dot(pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,e);const c=o*this.direction.dot(Fa.crossVectors(Li,Fa));if(c<0)return null;const l=o*this.direction.dot(fl.cross(Li));if(l<0||c+l>a)return null;const d=-o*Li.dot(pl);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,t,i,s,r,a,o,c,l,d,u,f,h,g,v,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,u,f,h,g,v,m)}set(e,t,i,s,r,a,o,c,l,d,u,f,h,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=u,p[14]=f,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*d,h=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=h+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+h*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,h=c*u,g=l*d,v=l*u;t[0]=f+v*o,t[4]=g*o-h,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=h*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,h=c*u,g=l*d,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,h=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=g*l-h,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=h*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,h=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-f*u,t[8]=g*u+h,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=h*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*c,h=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=f*u+v,t[5]=a*d,t[9]=h*u-g,t[2]=g*u-h,t[6]=o*d,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,D0)}lookAt(e,t,i){const s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ii.crossVectors(i,gn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ii.crossVectors(i,gn)),Ii.normalize(),za.crossVectors(gn,Ii),s[0]=Ii.x,s[4]=za.x,s[8]=gn.x,s[1]=Ii.y,s[5]=za.y,s[9]=gn.y,s[2]=Ii.z,s[6]=za.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],f=i[9],h=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],y=i[7],x=i[11],M=i[15],w=s[0],E=s[4],R=s[8],b=s[12],S=s[1],A=s[5],D=s[9],z=s[13],U=s[2],F=s[6],O=s[10],X=s[14],$=s[3],ne=s[7],ce=s[11],ae=s[15];return r[0]=a*w+o*S+c*U+l*$,r[4]=a*E+o*A+c*F+l*ne,r[8]=a*R+o*D+c*O+l*ce,r[12]=a*b+o*z+c*X+l*ae,r[1]=d*w+u*S+f*U+h*$,r[5]=d*E+u*A+f*F+h*ne,r[9]=d*R+u*D+f*O+h*ce,r[13]=d*b+u*z+f*X+h*ae,r[2]=g*w+v*S+m*U+p*$,r[6]=g*E+v*A+m*F+p*ne,r[10]=g*R+v*D+m*O+p*ce,r[14]=g*b+v*z+m*X+p*ae,r[3]=_*w+y*S+x*U+M*$,r[7]=_*E+y*A+x*F+M*ne,r[11]=_*R+y*D+x*O+M*ce,r[15]=_*b+y*z+x*X+M*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],f=e[10],h=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*h-i*c*h)+v*(+t*c*h-t*l*f+r*a*f-s*a*h+s*l*d-r*c*d)+m*(+t*l*u-t*o*h-r*a*u+i*a*h+r*o*d-i*l*d)+p*(-s*o*d-t*c*u+t*o*f+s*a*u-i*a*f+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],f=e[10],h=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*l-v*f*l+v*c*h-o*m*h-u*c*p+o*f*p,y=g*f*l-d*m*l-g*c*h+a*m*h+d*c*p-a*f*p,x=d*v*l-g*u*l+g*o*h-a*v*h-d*o*p+a*u*p,M=g*u*c-d*v*c-g*o*f+a*v*f+d*o*m-a*u*m,w=t*_+i*y+s*x+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=_*E,e[1]=(v*f*r-u*m*r-v*s*h+i*m*h+u*s*p-i*f*p)*E,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*p+i*c*p)*E,e[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*h-i*c*h)*E,e[4]=y*E,e[5]=(d*m*r-g*f*r+g*s*h-t*m*h-d*s*p+t*f*p)*E,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*E,e[7]=(a*f*r-d*c*r+d*s*l-t*f*l-a*s*h+t*c*h)*E,e[8]=x*E,e[9]=(g*u*r-d*v*r-g*i*h+t*v*h+d*i*p-t*u*p)*E,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*p+t*o*p)*E,e[11]=(d*o*r-a*u*r-d*i*l+t*u*l+a*i*h-t*o*h)*E,e[12]=M*E,e[13]=(d*v*s-g*u*s+g*i*f-t*v*f-d*i*m+t*u*m)*E,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*E,e[15]=(a*u*s-d*o*s+d*i*c-t*u*c-a*i*f+t*o*f)*E,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,f=r*l,h=r*d,g=r*u,v=a*d,m=a*u,p=o*u,_=c*l,y=c*d,x=c*u,M=i.x,w=i.y,E=i.z;return s[0]=(1-(v+p))*M,s[1]=(h+x)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(h-x)*w,s[5]=(1-(f+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+y)*E,s[9]=(m-_)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ns.set(s[0],s[1],s[2]).length();const a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);const l=1/r,d=1/a,u=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Jn,c=!1){const l=this.elements,d=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wo)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Jn,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),h=-(i+s)/(i-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Jn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===wo)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ns=new P,Un=new xt,I0=new P(0,0,0),D0=new P(1,1,1),Ii=new P,za=new P,gn=new P,gu=new xt,vu=new rt;class Pt{constructor(e=0,t=0,i=0,s=Pt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pt.DEFAULT_ORDER="XYZ";class pd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let N0=0;const _u=new P,Us=new rt,hi=new xt,Oa=new P,Ir=new P,U0=new P,F0=new rt,xu=new P(1,0,0),yu=new P(0,1,0),Mu=new P(0,0,1),bu={type:"added"},z0={type:"removed"},Fs={type:"childadded",child:null},ml={type:"childremoved",child:null};class Et extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new P,t=new Pt,i=new rt,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ze}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ir,Oa,this.up):hi.lookAt(Oa,Ir,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(hi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Et.DEFAULT_UP=new P(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new P,fi=new P,gl=new P,pi=new P,zs=new P,Os=new P,Su=new P,vl=new P,_l=new P,xl=new P,yl=new _t,Ml=new _t,bl=new _t;class Bn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),fi.subVectors(i,t),gl.subVectors(e,t);const a=Fn.dot(Fn),o=Fn.dot(fi),c=Fn.dot(gl),l=fi.dot(fi),d=fi.dot(gl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,h=(l*c-o*d)*f,g=(a*d-o*c)*f;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(a,pi.y),c.addScaledVector(o,pi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return yl.setScalar(0),Ml.setScalar(0),bl.setScalar(0),yl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,i),bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),fi.subVectors(e,t),Fn.cross(fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Fn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Bn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;zs.subVectors(s,i),Os.subVectors(r,i),vl.subVectors(e,i);const c=zs.dot(vl),l=Os.dot(vl);if(c<=0&&l<=0)return t.copy(i);_l.subVectors(e,s);const d=zs.dot(_l),u=Os.dot(_l);if(d>=0&&u<=d)return t.copy(s);const f=c*u-d*l;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(zs,a);xl.subVectors(e,r);const h=zs.dot(xl),g=Os.dot(xl);if(g>=0&&h<=g)return t.copy(r);const v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Os,o);const m=d*g-h*u;if(m<=0&&u-d>=0&&h-g>=0)return Su.subVectors(r,s),o=(u-d)/(u-d+(h-g)),t.copy(s).addScaledVector(Su,o);const p=1/(m+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(zs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=ud(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sl(a,r,e+1/3),this.g=Sl(a,r,e),this.b=Sl(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=af[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return ht.workingToColorSpace(nn.copy(this),e),Math.round(Qe(nn.r*255,0,255))*65536+Math.round(Qe(nn.g*255,0,255))*256+Math.round(Qe(nn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(nn.copy(this),t);const i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=_n){ht.workingToColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,s=nn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(ka);const i=Zr(Di.h,ka.h,t),s=Zr(Di.s,ka.s,t),r=Zr(Di.l,ka.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new et;et.NAMES=af;let O0=0;class _r extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=tr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Yl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Yl&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zt extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vt=new P,Ba=new be;let k0=0;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cu&&(e.usage=this.usage),e}}class of extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class lf extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let B0=0;const En=new xt,wl=new Et,ks=new P,vn=new On,Dr=new On,Yt=new P;class en extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?lf:of)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(vn.min,Dr.min),vn.expandByPoint(Yt),Yt.addVectors(vn.max,Dr.max),vn.expandByPoint(Yt)):(vn.expandByPoint(Dr.min),vn.expandByPoint(Dr.max))}vn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Yt.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(e,l),Yt.add(ks)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new P,c[R]=new P;const l=new P,d=new P,u=new P,f=new be,h=new be,g=new be,v=new P,m=new P;function p(R,b,S){l.fromBufferAttribute(i,R),d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,R),h.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),d.sub(l),u.sub(l),h.sub(f),g.sub(f);const A=1/(h.x*g.y-g.x*h.y);isFinite(A)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(A),m.copy(u).multiplyScalar(h.x).addScaledVector(d,-g.x).multiplyScalar(A),o[R].add(v),o[b].add(v),o[S].add(v),c[R].add(m),c[b].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,b=_.length;R<b;++R){const S=_[R],A=S.start,D=S.count;for(let z=A,U=A+D;z<U;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const y=new P,x=new P,M=new P,w=new P;function E(R){M.fromBufferAttribute(s,R),w.copy(M);const b=o[R];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(w,b);const A=x.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,A)}for(let R=0,b=_.length;R<b;++R){const S=_[R],A=S.start,D=S.count;for(let z=A,U=A+D;z<U;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,d=new P,u=new P;if(e)for(let f=0,h=e.count;f<h;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,f=new l.constructor(c.length*d);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?h=c[v]*o.data.stride+o.offset:h=c[v]*d;for(let p=0;p<d;p++)f[g++]=l[h++]}return new Gn(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){const f=l[d],h=e(f,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,f=l.length;u<f;u++){const h=l[u];d.push(h.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],u=r[l];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wu=new xt,es=new fd,Ha=new $o,Eu=new P,Va=new P,Ga=new P,$a=new P,El=new P,Wa=new P,Tu=new P,Xa=new P;class it extends Et{constructor(e=new en,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],u=r[c];d!==0&&(El.fromBufferAttribute(u,e),a?Wa.addScaledVector(El,d):Wa.addScaledVector(El.sub(t),d))}t.add(Wa)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Ha.containsPoint(es.origin)===!1&&(es.intersectSphere(Ha,Eu)===null||es.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(wu.copy(r).invert(),es.copy(e.ray).applyMatrix4(wu),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,M=y;x<M;x+=3){const w=o.getX(x),E=o.getX(x+1),R=o.getX(x+2);s=qa(this,p,e,i,l,d,u,w,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=qa(this,a,e,i,l,d,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,M=y;x<M;x+=3){const w=x,E=x+1,R=x+2;s=qa(this,p,e,i,l,d,u,w,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;s=qa(this,a,e,i,l,d,u,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function H0(n,e,t,i,s,r,a,o){let c;if(e.side===un?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===$i,o),c===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:n}}function qa(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Va),n.getVertexPosition(c,Ga),n.getVertexPosition(l,$a);const d=H0(n,e,t,i,Va,Ga,$a,Tu);if(d){const u=new P;Bn.getBarycoord(Tu,Va,Ga,$a,u),s&&(d.uv=Bn.getInterpolatedAttribute(s,o,c,l,u,new be)),r&&(d.uv1=Bn.getInterpolatedAttribute(r,o,c,l,u,new be)),a&&(d.normal=Bn.getInterpolatedAttribute(a,o,c,l,u,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};Bn.getNormal(Va,Ga,$a,f.normal),d.face=f,d.barycoord=u}return d}class ut extends en{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],u=[];let f=0,h=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function g(v,m,p,_,y,x,M,w,E,R,b){const S=x/E,A=M/R,D=x/2,z=M/2,U=w/2,F=E+1,O=R+1;let X=0,$=0;const ne=new P;for(let ce=0;ce<O;ce++){const ae=ce*A-z;for(let J=0;J<F;J++){const ee=J*S-D;ne[v]=ee*_,ne[m]=ae*y,ne[p]=U,l.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[p]=w>0?1:-1,d.push(ne.x,ne.y,ne.z),u.push(J/E),u.push(1-ce/R),X+=1}}for(let ce=0;ce<R;ce++)for(let ae=0;ae<E;ae++){const J=f+ae+F*ce,ee=f+ae+F*(ce+1),se=f+(ae+1)+F*(ce+1),B=f+(ae+1)+F*ce;c.push(J,ee,B),c.push(ee,se,B),$+=6}o.addGroup(h,$,b),h+=$,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){const e={};for(let t=0;t<n.length;t++){const i=dr(n[t]);for(const s in i)e[s]=i[s]}return e}function V0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const G0={clone:dr,merge:ln};var $0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=V0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class df extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new P,Au=new be,Ru=new be;class xn extends df{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bs=-90,Hs=1;class X0 extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Bs,Hs,e,t);s.layers=this.layers,this.add(s);const r=new xn(Bs,Hs,e,t);r.layers=this.layers,this.add(r);const a=new xn(Bs,Hs,e,t);a.layers=this.layers,this.add(a);const o=new xn(Bs,Hs,e,t);o.layers=this.layers,this.add(o);const c=new xn(Bs,Hs,e,t);c.layers=this.layers,this.add(c);const l=new xn(Bs,Hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class uf extends hn{constructor(e=[],t=or,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class q0 extends vs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new Wi({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Bi});r.uniforms.tEquirect.value=t;const a=new it(s,r),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=Kn),new X0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class lt extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j0={type:"move"};class Tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&f>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class To{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new To(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Y0 extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Al=new P,Z0=new P,K0=new Ze;class as{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Al.subVectors(i,t).cross(Z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Al),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||K0.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new $o,J0=new be(.5,.5),ja=new P;class md{constructor(e=new as,t=new as,i=new as,s=new as,r=new as,a=new as){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],f=r[6],h=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],y=r[13],x=r[14],M=r[15];if(s[0].setComponents(l-a,h-d,p-g,M-_).normalize(),s[1].setComponents(l+a,h+d,p+g,M+_).normalize(),s[2].setComponents(l+o,h+u,p+v,M+y).normalize(),s[3].setComponents(l-o,h-u,p-v,M-y).normalize(),i)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,h-f,p-m,M-x).normalize();else if(s[4].setComponents(l-c,h-f,p-m,M-x).normalize(),t===Jn)s[5].setComponents(l+c,h+f,p+m,M+x).normalize();else if(t===wo)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=J0.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gd extends _r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ao=new P,Ro=new P,Cu=new xt,Nr=new fd,Ya=new $o,Rl=new P,Pu=new P;class Q0 extends Et{constructor(e=new en,t=new gd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ao.fromBufferAttribute(t,s-1),Ro.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ao.distanceTo(Ro);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Cu.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(Cu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const h=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=h,m=g-1;v<m;v+=l){const p=d.getX(v),_=d.getX(v+1),y=Za(this,e,Nr,c,p,_,v);y&&t.push(y)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(h),p=Za(this,e,Nr,c,v,m,g-1);p&&t.push(p)}}else{const h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=h,m=g-1;v<m;v+=l){const p=Za(this,e,Nr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Za(this,e,Nr,c,g-1,h,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Za(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),Ro.fromBufferAttribute(o,r),t.distanceSqToSegment(Ao,Ro,Rl,Pu)>i)return;Rl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Rl);if(!(l<e.near||l>e.far))return{distance:l,point:Pu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Lu=new P,Iu=new P;class hf extends Q0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Lu.fromBufferAttribute(t,s),Iu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lu.distanceTo(Iu);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ff extends hn{constructor(e,t,i=gs,s,r,a,o=Vn,c=Vn,l,d=ra,u=1){if(d!==ra&&d!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ps extends en{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],d=t/2,u=Math.PI/2*e,f=t,h=2*u+f,g=i*2+r,v=s+1,m=new P,p=new P;for(let _=0;_<=g;_++){let y=0,x=0,M=0,w=0;if(_<=i){const b=_/i,S=b*Math.PI/2;x=-d-e*Math.cos(S),M=e*Math.sin(S),w=-e*Math.cos(S),y=b*u}else if(_<=i+r){const b=(_-i)/r;x=-d+b*t,M=e,w=0,y=u+b*f}else{const b=(_-i-r)/i,S=b*Math.PI/2;x=d+e*Math.sin(S),M=e*Math.cos(S),w=e*Math.sin(S),y=u+f+b*u}const E=Math.max(0,Math.min(1,y/h));let R=0;_===0?R=.5/s:_===g&&(R=-.5/s);for(let b=0;b<=s;b++){const S=b/s,A=S*Math.PI*2,D=Math.sin(A),z=Math.cos(A);p.x=-M*z,p.y=x,p.z=M*D,o.push(p.x,p.y,p.z),m.set(-M*z,w,M*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+R,E)}if(_>0){const b=(_-1)*v;for(let S=0;S<s;S++){const A=b+S,D=b+S+1,z=_*v+S,U=_*v+S+1;a.push(A,D,z),a.push(D,U,z)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Kr extends en{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new P,d=new be;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const h=i+u/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sn extends en{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],h=[];let g=0;const v=[],m=i/2;let p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(h,2));function _(){const x=new P,M=new P;let w=0;const E=(t-e)/i;for(let R=0;R<=r;R++){const b=[],S=R/r,A=S*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,U=z*c+o,F=Math.sin(U),O=Math.cos(U);M.x=A*F,M.y=-S*i+m,M.z=A*O,u.push(M.x,M.y,M.z),x.set(F,E,O).normalize(),f.push(x.x,x.y,x.z),h.push(z,1-S),b.push(g++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){const S=v[b][R],A=v[b+1][R],D=v[b+1][R+1],z=v[b][R+1];(e>0||b!==0)&&(d.push(S,A,z),w+=3),(t>0||b!==r-1)&&(d.push(A,D,z),w+=3)}l.addGroup(p,w,0),p+=w}function y(x){const M=g,w=new be,E=new P;let R=0;const b=x===!0?e:t,S=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),f.push(0,S,0),h.push(.5,.5),g++;const A=g;for(let D=0;D<=s;D++){const U=D/s*c+o,F=Math.cos(U),O=Math.sin(U);E.x=b*O,E.y=m*S,E.z=b*F,u.push(E.x,E.y,E.z),f.push(0,S,0),w.x=F*.5+.5,w.y=O*.5*S+.5,h.push(w.x,w.y),g++}for(let D=0;D<s;D++){const z=M+D,U=A+D;x===!0?d.push(U,U+1,z):d.push(U+1,U,z),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vd extends sn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new vd(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ba extends en{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),d(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new P,x=new P,M=new P;for(let w=0;w<t.length;w+=3)h(t[w+0],y),h(t[w+1],x),h(t[w+2],M),c(y,x,M,_)}function c(_,y,x,M){const w=M+1,E=[];for(let R=0;R<=w;R++){E[R]=[];const b=_.clone().lerp(x,R/w),S=y.clone().lerp(x,R/w),A=w-R;for(let D=0;D<=A;D++)D===0&&R===w?E[R][D]=b:E[R][D]=b.clone().lerp(S,D/A)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const S=Math.floor(b/2);b%2===0?(f(E[R][S+1]),f(E[R+1][S]),f(E[R][S])):(f(E[R][S+1]),f(E[R+1][S+1]),f(E[R+1][S]))}}function l(_){const y=new P;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function d(){const _=new P;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;a.push(x,1-M)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],M=a[_+4],w=Math.max(y,x,M),E=Math.min(y,x,M);w>.9&&E<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function h(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const _=new P,y=new P,x=new P,M=new P,w=new be,E=new be,R=new be;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),w.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),M.copy(_).add(y).add(x).divideScalar(3);const A=m(M);v(w,S+0,_,A),v(E,S+2,y,A),v(R,S+4,x,A)}}function v(_,y,x,M){M<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.vertices,e.indices,e.radius,e.details)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const d=i[s],f=i[s+1]-d,h=(a-d)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new be:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],r=[],a=[],o=new P,c=new xt;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qe(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,g))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Qe(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class _d extends si{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new be){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*d-h*u+this.aX,l=f*u+h*d+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class eg extends _d{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,u){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,h=(o-a)/d-(c-a)/(d+u)+(c-o)/u;f*=d,h*=d,s(a,o,f,h)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ka=new P,Cl=new xd,Pl=new xd,Ll=new xd;class tg extends si{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Ka.subVectors(s[0],s[1]).add(s[0]),l=Ka);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(d),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Cl.initNonuniformCatmullRom(l.x,u.x,f.x,d.x,g,v,m),Pl.initNonuniformCatmullRom(l.y,u.y,f.y,d.y,g,v,m),Ll.initNonuniformCatmullRom(l.z,u.z,f.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(l.x,u.x,f.x,d.x,this.tension),Pl.initCatmullRom(l.y,u.y,f.y,d.y,this.tension),Ll.initCatmullRom(l.z,u.z,f.z,d.z,this.tension));return i.set(Cl.calc(c),Pl.calc(c),Ll.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Du(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function ng(n,e){const t=1-n;return t*t*e}function ig(n,e){return 2*(1-n)*n*e}function sg(n,e){return n*n*e}function Jr(n,e,t,i){return ng(n,e)+ig(n,t)+sg(n,i)}function rg(n,e){const t=1-n;return t*t*t*e}function ag(n,e){const t=1-n;return 3*t*t*n*e}function og(n,e){return 3*(1-n)*n*n*e}function lg(n,e){return n*n*n*e}function Qr(n,e,t,i,s){return rg(n,e)+ag(n,t)+og(n,i)+lg(n,s)}class pf extends si{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cg extends si{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y),Qr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mf extends si{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dg extends si{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gf extends si{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ug extends si{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y),Jr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vf extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Du(o,c.x,l.x,d.x,u.x),Du(o,c.y,l.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new be().fromArray(s))}return this}}var Dc=Object.freeze({__proto__:null,ArcCurve:eg,CatmullRomCurve3:tg,CubicBezierCurve:pf,CubicBezierCurve3:cg,EllipseCurve:_d,LineCurve:mf,LineCurve3:dg,QuadraticBezierCurve:gf,QuadraticBezierCurve3:ug,SplineCurve:vf});class hg extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const d=c[l];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Dc[s.type]().fromJSON(s))}return this}}class Nu extends hg{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new mf(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new gf(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new pf(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new vf(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new _d(e,t,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _f extends Nu{constructor(e){super(e),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Nu().fromJSON(s))}return this}}function fg(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=xf(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=_g(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let d=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const h=n[f],g=n[f+1];h<o&&(o=h),g<c&&(c=g),h>d&&(d=h),g>u&&(u=g)}l=Math.max(d-o,u-c),l=l!==0?32767/l:0}return la(r,a,t,o,c,l,0),a}function xf(n,e,t,i,s){let r;if(s===Cg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Uu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Uu(a/i|0,n[a],n[a+1],r);return r&&ur(r,r.next)&&(da(r),r=r.next),r}function _s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ur(t,t.next)||Ut(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function la(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Sg(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?mg(n,i,s,r):pg(n)){e.push(c.i,n.i,l.i),da(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=gg(_s(n),e),la(n,e,t,i,s,r,2)):a===2&&vg(n,e,t,i,s,r):la(_s(n),e,t,i,s,r,1);break}}}function pg(n){const e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,d=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),h=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=u&&g.y<=h&&Vr(s,o,r,c,a,l,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mg(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Ut(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,d=s.y,u=r.y,f=a.y,h=Math.min(o,c,l),g=Math.min(d,u,f),v=Math.max(o,c,l),m=Math.max(d,u,f),p=Nc(h,g,e,t,i),_=Nc(v,m,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Vr(o,d,c,u,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Vr(o,d,c,u,l,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Vr(o,d,c,u,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Vr(o,d,c,u,l,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gg(n,e){let t=n;do{const i=t.prev,s=t.next.next;!ur(i,s)&&Mf(i,t,t.next,s)&&ca(i,s)&&ca(s,i)&&(e.push(i.i,t.i,s.i),da(t),da(t.next),t=n=s),t=t.next}while(t!==n);return _s(t)}function vg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tg(a,o)){let c=bf(a,o);a=_s(a,a.next),c=_s(c,c.next),la(a,e,t,i,s,r,0),la(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function _g(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=xf(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Eg(l))}s.sort(xg);for(let r=0;r<s.length;r++)t=yg(s[r],t);return t}function xg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function yg(n,e){const t=Mg(n,e);if(!t)return e;const i=bf(t,n);return _s(i,i.next),_s(t,t.next)}function Mg(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(ur(n,t))return t;do{if(ur(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let d=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&yf(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);ca(t,n)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&bg(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function bg(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function Sg(n,e,t,i){let s=n;do s.z===0&&(s.z=Nc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Nc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Eg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function yf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Vr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&yf(n,e,t,i,s,r,a,o)}function Tg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ag(n,e)&&(ca(n,e)&&ca(e,n)&&Rg(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||ur(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ur(n,e){return n.x===e.x&&n.y===e.y}function Mf(n,e,t,i){const s=Qa(Ut(n,e,t)),r=Qa(Ut(n,e,i)),a=Qa(Ut(t,i,n)),o=Qa(Ut(t,i,e));return!!(s!==r&&a!==o||s===0&&Ja(n,t,e)||r===0&&Ja(n,i,e)||a===0&&Ja(t,n,i)||o===0&&Ja(t,e,i))}function Ja(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qa(n){return n>0?1:n<0?-1:0}function Ag(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ca(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function Rg(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function bf(n,e){const t=Uc(n.i,n.x,n.y),i=Uc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Uu(n,e,t,i){const s=Uc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Pg{static triangulate(e,t,i=2){return fg(e,t,i)}}class Zs{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Zs.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Fu(e),zu(i,e);let a=e.length;t.forEach(Fu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,zu(i,t[c]);const o=Pg.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Fu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class yd extends en{constructor(e=new _f([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Lg;let y,x=!1,M,w,E,R;p&&(y=p.getSpacedPoints(d),x=!0,f=!1,M=p.computeFrenetFrames(d,!1),w=new P,E=new P,R=new P),f||(m=0,h=0,g=0,v=0);const b=o.extractPoints(l);let S=b.shape;const A=b.holes;if(!Zs.isClockWise(S)){S=S.reverse();for(let j=0,K=A.length;j<K;j++){const ie=A[j];Zs.isClockWise(ie)&&(A[j]=ie.reverse())}}function z(j){const ie=10000000000000001e-36;let re=j[0];for(let ve=1;ve<=j.length;ve++){const ue=ve%j.length,xe=j[ue],Be=xe.x-re.x,ze=xe.y-re.y,L=Be*Be+ze*ze,T=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(re.x),Math.abs(re.y)),G=ie*T*T;if(L<=G){j.splice(ue,1),ve--;continue}re=xe}}z(S),A.forEach(z);const U=A.length,F=S;for(let j=0;j<U;j++){const K=A[j];S=S.concat(K)}function O(j,K,ie){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(K,ie)}const X=S.length;function $(j,K,ie){let re,ve,ue;const xe=j.x-K.x,Be=j.y-K.y,ze=ie.x-j.x,L=ie.y-j.y,T=xe*xe+Be*Be,G=xe*L-Be*ze;if(Math.abs(G)>Number.EPSILON){const Z=Math.sqrt(T),de=Math.sqrt(ze*ze+L*L),Q=K.x-Be/Z,Pe=K.y+xe/Z,_e=ie.x-L/de,Le=ie.y+ze/de,Ie=((_e-Q)*L-(Le-Pe)*ze)/(xe*L-Be*ze);re=Q+xe*Ie-j.x,ve=Pe+Be*Ie-j.y;const he=re*re+ve*ve;if(he<=2)return new be(re,ve);ue=Math.sqrt(he/2)}else{let Z=!1;xe>Number.EPSILON?ze>Number.EPSILON&&(Z=!0):xe<-Number.EPSILON?ze<-Number.EPSILON&&(Z=!0):Math.sign(Be)===Math.sign(L)&&(Z=!0),Z?(re=-Be,ve=xe,ue=Math.sqrt(T)):(re=xe,ve=Be,ue=Math.sqrt(T/2))}return new be(re/ue,ve/ue)}const ne=[];for(let j=0,K=F.length,ie=K-1,re=j+1;j<K;j++,ie++,re++)ie===K&&(ie=0),re===K&&(re=0),ne[j]=$(F[j],F[ie],F[re]);const ce=[];let ae,J=ne.concat();for(let j=0,K=U;j<K;j++){const ie=A[j];ae=[];for(let re=0,ve=ie.length,ue=ve-1,xe=re+1;re<ve;re++,ue++,xe++)ue===ve&&(ue=0),xe===ve&&(xe=0),ae[re]=$(ie[re],ie[ue],ie[xe]);ce.push(ae),J=J.concat(ae)}let ee;if(m===0)ee=Zs.triangulateShape(F,A);else{const j=[],K=[];for(let ie=0;ie<m;ie++){const re=ie/m,ve=h*Math.cos(re*Math.PI/2),ue=g*Math.sin(re*Math.PI/2)+v;for(let xe=0,Be=F.length;xe<Be;xe++){const ze=O(F[xe],ne[xe],ue);te(ze.x,ze.y,-ve),re===0&&j.push(ze)}for(let xe=0,Be=U;xe<Be;xe++){const ze=A[xe];ae=ce[xe];const L=[];for(let T=0,G=ze.length;T<G;T++){const Z=O(ze[T],ae[T],ue);te(Z.x,Z.y,-ve),re===0&&L.push(Z)}re===0&&K.push(L)}}ee=Zs.triangulateShape(j,K)}const se=ee.length,B=g+v;for(let j=0;j<X;j++){const K=f?O(S[j],J[j],B):S[j];x?(E.copy(M.normals[0]).multiplyScalar(K.x),w.copy(M.binormals[0]).multiplyScalar(K.y),R.copy(y[0]).add(E).add(w),te(R.x,R.y,R.z)):te(K.x,K.y,0)}for(let j=1;j<=d;j++)for(let K=0;K<X;K++){const ie=f?O(S[K],J[K],B):S[K];x?(E.copy(M.normals[j]).multiplyScalar(ie.x),w.copy(M.binormals[j]).multiplyScalar(ie.y),R.copy(y[j]).add(E).add(w),te(R.x,R.y,R.z)):te(ie.x,ie.y,u/d*j)}for(let j=m-1;j>=0;j--){const K=j/m,ie=h*Math.cos(K*Math.PI/2),re=g*Math.sin(K*Math.PI/2)+v;for(let ve=0,ue=F.length;ve<ue;ve++){const xe=O(F[ve],ne[ve],re);te(xe.x,xe.y,u+ie)}for(let ve=0,ue=A.length;ve<ue;ve++){const xe=A[ve];ae=ce[ve];for(let Be=0,ze=xe.length;Be<ze;Be++){const L=O(xe[Be],ae[Be],re);x?te(L.x,L.y+y[d-1].y,y[d-1].x+ie):te(L.x,L.y,u+ie)}}}N(),W();function N(){const j=s.length/3;if(f){let K=0,ie=X*K;for(let re=0;re<se;re++){const ve=ee[re];me(ve[2]+ie,ve[1]+ie,ve[0]+ie)}K=d+m*2,ie=X*K;for(let re=0;re<se;re++){const ve=ee[re];me(ve[0]+ie,ve[1]+ie,ve[2]+ie)}}else{for(let K=0;K<se;K++){const ie=ee[K];me(ie[2],ie[1],ie[0])}for(let K=0;K<se;K++){const ie=ee[K];me(ie[0]+X*d,ie[1]+X*d,ie[2]+X*d)}}i.addGroup(j,s.length/3-j,0)}function W(){const j=s.length/3;let K=0;le(F,K),K+=F.length;for(let ie=0,re=A.length;ie<re;ie++){const ve=A[ie];le(ve,K),K+=ve.length}i.addGroup(j,s.length/3-j,1)}function le(j,K){let ie=j.length;for(;--ie>=0;){const re=ie;let ve=ie-1;ve<0&&(ve=j.length-1);for(let ue=0,xe=d+m*2;ue<xe;ue++){const Be=X*ue,ze=X*(ue+1),L=K+re+Be,T=K+ve+Be,G=K+ve+ze,Z=K+re+ze;Ne(L,T,G,Z)}}}function te(j,K,ie){c.push(j),c.push(K),c.push(ie)}function me(j,K,ie){Te(j),Te(K),Te(ie);const re=s.length/3,ve=_.generateTopUV(i,s,re-3,re-2,re-1);I(ve[0]),I(ve[1]),I(ve[2])}function Ne(j,K,ie,re){Te(j),Te(K),Te(re),Te(K),Te(ie),Te(re);const ve=s.length/3,ue=_.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);I(ue[0]),I(ue[1]),I(ue[3]),I(ue[1]),I(ue[2]),I(ue[3])}function Te(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function I(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ig(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dc[s.type]().fromJSON(s)),new yd(i,e.options)}}const Lg={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],d=e[s*3+1];return[new be(r,a),new be(o,c),new be(l,d)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],d=e[i*3+1],u=e[i*3+2],f=e[s*3],h=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new be(a,1-c),new be(l,1-u),new be(f,1-g),new be(v,1-p)]:[new be(o,1-c),new be(d,1-u),new be(h,1-g),new be(m,1-p)]}};function Ig(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class xs extends ba{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xs(e.radius,e.detail)}}class Md extends ba{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Md(e.radius,e.detail)}}class ms extends en{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,u=e/o,f=t/c,h=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const _=p*f-a;for(let y=0;y<l;y++){const x=y*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const y=_+l*p,x=_+l*(p+1),M=_+1+l*(p+1),w=_+1+l*p;h.push(y,x,w),h.push(x,M,w)}this.setIndex(h),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wo extends en{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],d=[];let u=e;const f=(t-e)/s,h=new P,g=new be;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*a;h.x=u*Math.cos(p),h.y=u*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,d.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,y=_,x=_+i+1,M=_+i+2,w=_+1;o.push(y,x,w),o.push(x,M,w)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xi extends en{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],u=new P,f=new P,h=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],y=p/i;let x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const w=M/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-y),_.push(l++)}d.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const y=d[p][_+1],x=d[p][_],M=d[p+1][_],w=d[p+1][_+1];(p!==0||a>0)&&h.push(y,x,w),(p!==i-1||c<Math.PI)&&h.push(x,M,w)}this.setIndex(h),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bd extends ba{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bd(e.radius,e.detail)}}class Vi extends en{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],d=new P,u=new P,f=new P;for(let h=0;h<=i;h++)for(let g=0;g<=s;g++){const v=g/s*r,m=h/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=s;g++){const v=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,_=(s+1)*h+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class at extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tf,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dg extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ng extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Sd extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Sf extends Sd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Il=new xt,Ou=new P,ku=new P;class wf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new md,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Bu=new xt,Ur=new P,Dl=new P;class Ug extends wf{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ur.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ur),Dl.copy(i.position),Dl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Dl),i.updateMatrixWorld(),s.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Bu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu,i.coordinateSystem,i.reversedDepth)}}class Nl extends Sd{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ug}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ef extends df{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fg extends wf{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tf extends Sd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Fg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class zg extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Og{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Hu=new xt;class kg{constructor(e,t,i=0,s=1/0){this.ray=new fd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new pd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(e,t=!0,i=[]){return Fc(e,this,i,t),i.sort(Vu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Fc(e[s],this,i,t);return i.sort(Vu),i}}function Vu(n,e){return n.distance-e.distance}function Fc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Fc(r[a],e,t,!0)}}class Bg extends hf{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new en;r.setIndex(new Gn(i,1)),r.setAttribute("position",new st(s,3)),super(r,new gd({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class Hg extends hf{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new en;s.setAttribute("position",new st(t,3)),s.setAttribute("color",new st(i,3));const r=new gd({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new et,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function Gu(n,e,t,i){const s=Vg(i);switch(t){case Zh:return n*e;case Jh:return n*e/s.components*s.byteLength;case ld:return n*e/s.components*s.byteLength;case Qh:return n*e*2/s.components*s.byteLength;case cd:return n*e*2/s.components*s.byteLength;case Kh:return n*e*3/s.components*s.byteLength;case Hn:return n*e*4/s.components*s.byteLength;case dd:return n*e*4/s.components*s.byteLength;case ao:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:case dc:return Math.max(n,16)*Math.max(e,8)/4;case oc:case cc:return Math.max(n,8)*Math.max(e,8)/2;case uc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uo:case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ef:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vg(n){switch(n){case ii:case qh:return{byteLength:1,components:1};case ia:case jh:case Ma:return{byteLength:2,components:1};case ad:case od:return{byteLength:2,components:4};case gs:case rd:case Mi:return{byteLength:4,components:1};case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sd);function Af(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Gg(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,d),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,d);else{u.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<u.length;h++){const g=u[f],v=u[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let h=0,g=u.length;h<g;h++){const v=u[h];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ev=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iv=`#ifdef USE_IRIDESCENCE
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
#endif`,sv=`#ifdef USE_BUMPMAP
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fv=`#define PI 3.141592653589793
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
} // validated`,pv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mv=`vec3 transformedNormal = objectNormal;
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
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uv=`uniform bool receiveShadow;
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
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hv=`PhysicalMaterial material;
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
#endif`,Vv=`struct PhysicalMaterial {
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
}`,Gv=`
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qv=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,ux=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,Mx=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:$g,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:jg,alphatest_pars_fragment:Yg,aomap_fragment:Zg,aomap_pars_fragment:Kg,batching_pars_vertex:Jg,batching_vertex:Qg,begin_vertex:ev,beginnormal_vertex:tv,bsdfs:nv,iridescence_fragment:iv,bumpmap_pars_fragment:sv,clipping_planes_fragment:rv,clipping_planes_pars_fragment:av,clipping_planes_pars_vertex:ov,clipping_planes_vertex:lv,color_fragment:cv,color_pars_fragment:dv,color_pars_vertex:uv,color_vertex:hv,common:fv,cube_uv_reflection_fragment:pv,defaultnormal_vertex:mv,displacementmap_pars_vertex:gv,displacementmap_vertex:vv,emissivemap_fragment:_v,emissivemap_pars_fragment:xv,colorspace_fragment:yv,colorspace_pars_fragment:Mv,envmap_fragment:bv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:wv,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:Fv,envmap_vertex:Tv,fog_vertex:Av,fog_pars_vertex:Rv,fog_fragment:Cv,fog_pars_fragment:Pv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Uv,lights_toon_fragment:zv,lights_toon_pars_fragment:Ov,lights_phong_fragment:kv,lights_phong_pars_fragment:Bv,lights_physical_fragment:Hv,lights_physical_pars_fragment:Vv,lights_fragment_begin:Gv,lights_fragment_maps:$v,lights_fragment_end:Wv,logdepthbuf_fragment:Xv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:jv,logdepthbuf_vertex:Yv,map_fragment:Zv,map_pars_fragment:Kv,map_particle_fragment:Jv,map_particle_pars_fragment:Qv,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:a_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:d_,normal_vertex:u_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:v_,packing:__,premultiplied_alpha_fragment:x_,project_vertex:y_,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:L_,skinnormal_vertex:I_,specularmap_fragment:D_,specularmap_pars_fragment:N_,tonemapping_fragment:U_,tonemapping_pars_fragment:F_,transmission_fragment:z_,transmission_pars_fragment:O_,uv_pars_fragment:k_,uv_pars_vertex:B_,uv_vertex:H_,worldpos_vertex:V_,background_vert:G_,background_frag:$_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:j_,depth_vert:Y_,depth_frag:Z_,distanceRGBA_vert:K_,distanceRGBA_frag:J_,equirect_vert:Q_,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:rx,meshlambert_frag:ax,meshmatcap_vert:ox,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:dx,meshphong_vert:ux,meshphong_frag:hx,meshphysical_vert:fx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:vx,points_frag:_x,shadow_vert:xx,shadow_frag:yx,sprite_vert:Mx,sprite_frag:bx},we={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Yn={basic:{uniforms:ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ln([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ln([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ln([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ln([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ln([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ln([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:ln([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:ln([we.lights,we.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Yn.physical={uniforms:ln([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const eo={r:0,b:0,g:0},ns=new Pt,Sx=new xt;function wx(n,e,t,i,s,r,a){const o=new et(0);let c=r===!0?0:1,l,d,u=null,f=0,h=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const M=g(y);M===null?p(o,c):M&&M.isColor&&(p(M,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Go)?(d===void 0&&(d=new it(new ut(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:dr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ns.copy(x.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(ns)),d.material.toneMapped=ht.getTransfer(M.colorSpace)!==vt,(u!==M||f!==M.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new it(new ms(2,2),new Wi({name:"BackgroundMaterial",uniforms:dr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(M.colorSpace)!==vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(eo,cf(n)),i.buffers.color.setClear(eo.r,eo.g,eo.b,x,a)}function _(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:m,dispose:_}}function Ex(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(S,A,D,z,U){let F=!1;const O=u(z,D,A);r!==O&&(r=O,l(r.object)),F=h(S,z,D,U),F&&g(S,z,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(S,A,D,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function d(S){return n.deleteVertexArray(S)}function u(S,A,D){const z=D.wireframe===!0;let U=i[S.id];U===void 0&&(U={},i[S.id]=U);let F=U[A.id];F===void 0&&(F={},U[A.id]=F);let O=F[z];return O===void 0&&(O=f(c()),F[z]=O),O}function f(S){const A=[],D=[],z=[];for(let U=0;U<t;U++)A[U]=0,D[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:z,object:S,attributes:{},index:null}}function h(S,A,D,z){const U=r.attributes,F=A.attributes;let O=0;const X=D.getAttributes();for(const $ in X)if(X[$].location>=0){const ce=U[$];let ae=F[$];if(ae===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ce===void 0||ce.attribute!==ae||ae&&ce.data!==ae.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function g(S,A,D,z){const U={},F=A.attributes;let O=0;const X=D.getAttributes();for(const $ in X)if(X[$].location>=0){let ce=F[$];ce===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));const ae={};ae.attribute=ce,ce&&ce.data&&(ae.data=ce.data),U[$]=ae,O++}r.attributes=U,r.attributesNum=O,r.index=z}function v(){const S=r.newAttributes;for(let A=0,D=S.length;A<D;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){const D=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;D[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),U[S]!==A&&(n.vertexAttribDivisor(S,A),U[S]=A)}function _(){const S=r.newAttributes,A=r.enabledAttributes;for(let D=0,z=A.length;D<z;D++)A[D]!==S[D]&&(n.disableVertexAttribArray(D),A[D]=0)}function y(S,A,D,z,U,F,O){O===!0?n.vertexAttribIPointer(S,A,D,U,F):n.vertexAttribPointer(S,A,D,z,U,F)}function x(S,A,D,z){v();const U=z.attributes,F=D.getAttributes(),O=A.defaultAttributeValues;for(const X in F){const $=F[X];if($.location>=0){let ne=U[X];if(ne===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),ne!==void 0){const ce=ne.normalized,ae=ne.itemSize,J=e.get(ne);if(J===void 0)continue;const ee=J.buffer,se=J.type,B=J.bytesPerElement,N=se===n.INT||se===n.UNSIGNED_INT||ne.gpuType===rd;if(ne.isInterleavedBufferAttribute){const W=ne.data,le=W.stride,te=ne.offset;if(W.isInstancedInterleavedBuffer){for(let me=0;me<$.locationSize;me++)p($.location+me,W.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let me=0;me<$.locationSize;me++)m($.location+me);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let me=0;me<$.locationSize;me++)y($.location+me,ae/$.locationSize,se,ce,le*B,(te+ae/$.locationSize*me)*B,N)}else{if(ne.isInstancedBufferAttribute){for(let W=0;W<$.locationSize;W++)p($.location+W,ne.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let W=0;W<$.locationSize;W++)m($.location+W);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let W=0;W<$.locationSize;W++)y($.location+W,ae/$.locationSize,se,ce,ae*B,ae/$.locationSize*W*B,N)}}else if(O!==void 0){const ce=O[X];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv($.location,ce);break;case 3:n.vertexAttrib3fv($.location,ce);break;case 4:n.vertexAttrib4fv($.location,ce);break;default:n.vertexAttrib1fv($.location,ce)}}}}_()}function M(){R();for(const S in i){const A=i[S];for(const D in A){const z=A[D];for(const U in z)d(z[U].object),delete z[U];delete A[D]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const D in A){const z=A[D];for(const U in z)d(z[U].object),delete z[U];delete A[D]}delete i[S.id]}function E(S){for(const A in i){const D=i[A];if(D[S.id]===void 0)continue;const z=D[S.id];for(const U in z)d(z[U].object),delete z[U];delete D[S.id]}}function R(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Tx(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let h=0;for(let g=0;g<u;g++)h+=d[g];t.update(h,i,1)}function c(l,d,u,f){if(u===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)a(l[g],d[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,d,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ax(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Hn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===Ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Mi&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:M,maxSamples:w}}function Rx(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new as,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||i!==0||s;return s=f,i=u.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,h){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{const _=r?0:i,y=_*4;let x=p.clippingState||null;c.value=x,x=d(g,f,y,h);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,h,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=h+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=h;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Cx(n){let e=new WeakMap;function t(a,o){return o===ic?a.mapping=or:o===sc&&(a.mapping=lr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ic||o===sc)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new q0(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Ks=4,$u=[.125,.215,.35,.446,.526,.582],cs=20,Ul=new Ef,Wu=new et;let Fl=null,zl=0,Ol=0,kl=!1;const os=(1+Math.sqrt(5))/2,Vs=1/os,Xu=[new P(-os,Vs,0),new P(os,Vs,0),new P(-Vs,0,os),new P(Vs,0,os),new P(0,os,-Vs),new P(0,os,Vs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Px=new P;class qu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Px}=r;Fl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,zl,Ol),this._renderer.xr.enabled=kl,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Ma,format:Hn,colorSpace:cr,depthBuffer:!1},s=ju(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(r)),this._blurMaterial=Ix(r,e,t)}return s}_compileMaterial(e){const t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Ul)}_sceneToCubeUV(e,t,i,s,r){const c=new xn(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Wu),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new zt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new it(new ut,v);let p=!1;const _=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(Wu),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));const M=this._cubeSize;to(s,x*M,y>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===or||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;to(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ul)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xu[(s-r-1)%Xu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new it(this._lodPlanes[s],l),f=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*cs-1),v=r/g,m=isFinite(r)?1+Math.floor(d*v):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);const p=[];let _=0;for(let E=0;E<cs;++E){const R=E/v,b=Math.exp(-R*R/2);p.push(b),E===0?_+=b:E<m&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const x=this._sizeLods[s],M=3*x*(s>y-Ks?s-y+Ks:0),w=4*(this._cubeSize-x);to(t,M,w,3*x,2*x),c.setRenderTarget(t),c.render(u,Ul)}}function Lx(n){const e=[],t=[],i=[];let s=n;const r=n-Ks+1+$u.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Ks?c=$u[a-n+Ks-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,u=1+l,f=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*h),y=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let w=0;w<h;w++){const E=w%3*2/3-1,R=w>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(b,v*g*w),y.set(f,m*g*w);const S=[w,w,w,w,w,w];x.set(S,p*g*w)}const M=new en;M.setAttribute("position",new Gn(_,v)),M.setAttribute("uv",new Gn(y,m)),M.setAttribute("faceIndex",new Gn(x,p)),e.push(M),s>Ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ju(n,e,t){const i=new vs(n,e,t);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ix(n,e,t){const i=new Float32Array(cs),s=new P(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wd(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Yu(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wd(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Zu(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function wd(){return`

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
	`}function Dx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===ic||c===sc,d=c===or||c===lr;if(l||d){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new qu(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const h=o.image;return l&&h&&h.height>0||d&&h&&s(h)?(t===null&&(t=new qu(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Nx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ux(n,e,t,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const h=r.get(f);h&&(e.remove(h),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const h in f)e.update(f[h],n.ARRAY_BUFFER)}function l(u){const f=[],h=u.index,g=u.attributes.position;let v=0;if(h!==null){const _=h.array;v=h.version;for(let y=0,x=_.length;y<x;y+=3){const M=_[y+0],w=_[y+1],E=_[y+2];f.push(M,w,w,E,E,M)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const M=y+0,w=y+1,E=y+2;f.push(M,w,w,E,E,M)}}else return;const m=new(sf(f)?lf:of)(f,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function d(u){const f=r.get(u);if(f){const h=u.index;h!==null&&f.version<h.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Fx(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,f*a,g),t.update(h,i,g))}function d(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function u(f,h,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*v[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function zx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ox(n,e,t){const i=new WeakMap,s=new _t;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var h=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let M=o.attributes.position.count*x,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*w*4*u),R=new rf(E,M,w,u);R.type=Mi,R.needsUpdate=!0;const b=x*4;for(let A=0;A<u;A++){const D=p[A],z=_[A],U=y[A],F=M*w*4*A;for(let O=0;O<D.count;O++){const X=O*b;g===!0&&(s.fromBufferAttribute(D,O),E[F+X+0]=s.x,E[F+X+1]=s.y,E[F+X+2]=s.z,E[F+X+3]=0),v===!0&&(s.fromBufferAttribute(z,O),E[F+X+4]=s.x,E[F+X+5]=s.y,E[F+X+6]=s.z,E[F+X+7]=0),m===!0&&(s.fromBufferAttribute(U,O),E[F+X+8]=s.x,E[F+X+9]=s.y,E[F+X+10]=s.z,E[F+X+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new be(M,w)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function kx(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Rf=new hn,Ku=new ff(1,1),Cf=new rf,Pf=new P0,Lf=new uf,Ju=[],Qu=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function xr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=Qu[e];t===void 0&&(t=new Int32Array(e),Qu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Bx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function $x(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;nh.set(i),n.uniformMatrix2fv(this.addr,!1,nh),jt(t,i)}}function Wx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;th.set(i),n.uniformMatrix3fv(this.addr,!1,th),jt(t,i)}}function Xx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;eh.set(i),n.uniformMatrix4fv(this.addr,!1,eh),jt(t,i)}}function qx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Zx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Kx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Qx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function ey(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function ty(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ku.compareFunction=nf,r=Ku):r=Rf,t.setTexture2D(e||r,s)}function ny(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pf,s)}function iy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lf,s)}function sy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cf,s)}function ry(n){switch(n){case 5126:return Bx;case 35664:return Hx;case 35665:return Vx;case 35666:return Gx;case 35674:return $x;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return jx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Kx;case 36294:return Jx;case 36295:return Qx;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(n,e){n.uniform1fv(this.addr,e)}function oy(n,e){const t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function ly(n,e){const t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function cy(n,e){const t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function dy(n,e){const t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function uy(n,e){const t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hy(n,e){const t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fy(n,e){n.uniform1iv(this.addr,e)}function py(n,e){n.uniform2iv(this.addr,e)}function my(n,e){n.uniform3iv(this.addr,e)}function gy(n,e){n.uniform4iv(this.addr,e)}function vy(n,e){n.uniform1uiv(this.addr,e)}function _y(n,e){n.uniform2uiv(this.addr,e)}function xy(n,e){n.uniform3uiv(this.addr,e)}function yy(n,e){n.uniform4uiv(this.addr,e)}function My(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rf,r[a])}function by(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pf,r[a])}function Sy(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Lf,r[a])}function wy(n,e,t){const i=this.cache,s=e.length,r=Xo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cf,r[a])}function Ey(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return dy;case 35675:return uy;case 35676:return hy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return _y;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}class Ty{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}}class Ay{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}}class Ry{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function ih(n,e){n.seq.push(e),n.map[e.id]=e}function Cy(n,e,t){const i=n.name,s=i.length;for(Bl.lastIndex=0;;){const r=Bl.exec(i),a=Bl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ih(t,l===void 0?new Ty(o,n,e):new Ay(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Ry(o),ih(t,u)),t=u}}}class ho{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Cy(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function sh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Py=37297;let Ly=0;function Iy(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const rh=new Ze;function Dy(n){ht._getMatrix(rh,ht.workingColorSpace,n);const e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case So:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ah(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Iy(n.getShaderSource(e),o)}else return r}function Ny(n,e){const t=Dy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uy(n,e){let t;switch(e){case Gm:t="Linear";break;case $m:t="Reinhard";break;case Wm:t="Cineon";break;case Xm:t="ACESFilmic";break;case jm:t="AgX";break;case Ym:t="Neutral";break;case qm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const no=new P;function Fy(){ht.getLuminanceCoefficients(no);const n=no.x.toFixed(4),e=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Oy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ky(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Gr(n){return n!==""}function oh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const By=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(n){return n.replace(By,Vy)}const Hy=new Map;function Vy(n,e){let t=Ke[e];if(t===void 0){const i=Hy.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}const Gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(n){return n.replace(Gy,$y)}function $y(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Wy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$h?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function Xy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case lr:e="ENVMAP_TYPE_CUBE";break;case Go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function jy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wh:e="ENVMAP_BLENDING_MULTIPLY";break;case Hm:e="ENVMAP_BLENDING_MIX";break;case Vm:e="ENVMAP_BLENDING_ADD";break}return e}function Yy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Zy(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Wy(t),l=Xy(t),d=qy(t),u=jy(t),f=Yy(t),h=zy(t),g=Oy(r),v=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Uy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Ny("linearToOutputTexel",t.outputColorSpace),Fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),a=zc(a),a=oh(a,t),a=lh(a,t),o=zc(o),o=oh(o,t),o=lh(o,t),a=ch(a),o=ch(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+a,x=_+p+o,M=sh(s,s.VERTEX_SHADER,y),w=sh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,M),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(A){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",F=D.trim(),O=z.trim(),X=U.trim();let $=!0,ne=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,w);else{const ce=ah(s,M,"vertex"),ae=ah(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+ce+`
`+ae)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||X==="")&&(ne=!1);ne&&(A.diagnostics={runnable:$,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(M),s.deleteShader(w),R=new ho(s,v),b=ky(s,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Py)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ly++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}let Ky=0;class Jy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Qy(e),t.set(e,i)),i}}class Qy{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}}function e1(n,e,t,i,s,r,a){const o=new pd,c=new Jy,l=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,D,z){const U=D.fog,F=z.geometry,O=b.isMeshStandardMaterial?D.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||O),$=X&&X.mapping===Go?X.image.height:null,ne=g[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const ce=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ae=ce!==void 0?ce.length:0;let J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let ee,se,B,N;if(ne){const ct=Yn[ne];ee=ct.vertexShader,se=ct.fragmentShader}else ee=b.vertexShader,se=b.fragmentShader,c.update(b),B=c.getVertexShaderID(b),N=c.getFragmentShaderID(b);const W=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),te=z.isInstancedMesh===!0,me=z.isBatchedMesh===!0,Ne=!!b.map,Te=!!b.matcap,I=!!X,j=!!b.aoMap,K=!!b.lightMap,ie=!!b.bumpMap,re=!!b.normalMap,ve=!!b.displacementMap,ue=!!b.emissiveMap,xe=!!b.metalnessMap,Be=!!b.roughnessMap,ze=b.anisotropy>0,L=b.clearcoat>0,T=b.dispersion>0,G=b.iridescence>0,Z=b.sheen>0,de=b.transmission>0,Q=ze&&!!b.anisotropyMap,Pe=L&&!!b.clearcoatMap,_e=L&&!!b.clearcoatNormalMap,Le=L&&!!b.clearcoatRoughnessMap,Ie=G&&!!b.iridescenceMap,he=G&&!!b.iridescenceThicknessMap,Me=Z&&!!b.sheenColorMap,Oe=Z&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,Se=!!b.specularColorMap,je=!!b.specularIntensityMap,k=de&&!!b.transmissionMap,fe=de&&!!b.thicknessMap,ye=!!b.gradientMap,Ae=!!b.alphaMap,pe=b.alphaTest>0,oe=!!b.alphaHash,Ce=!!b.extensions;let We=Hi;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(We=n.toneMapping);const pt={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:se,defines:b.defines,customVertexShaderID:B,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:me,batchingColor:me&&z._colorsTexture!==null,instancing:te,instancingColor:te&&z.instanceColor!==null,instancingMorph:te&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:cr,alphaToCoverage:!!b.alphaToCoverage,map:Ne,matcap:Te,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:$,aoMap:j,lightMap:K,bumpMap:ie,normalMap:re,displacementMap:f&&ve,emissiveMap:ue,normalMapObjectSpace:re&&b.normalMapType===Qm,normalMapTangentSpace:re&&b.normalMapType===tf,metalnessMap:xe,roughnessMap:Be,anisotropy:ze,anisotropyMap:Q,clearcoat:L,clearcoatMap:Pe,clearcoatNormalMap:_e,clearcoatRoughnessMap:Le,dispersion:T,iridescence:G,iridescenceMap:Ie,iridescenceThicknessMap:he,sheen:Z,sheenColorMap:Me,sheenRoughnessMap:Oe,specularMap:Ue,specularColorMap:Se,specularIntensityMap:je,transmission:de,transmissionMap:k,thicknessMap:fe,gradientMap:ye,opaque:b.transparent===!1&&b.blending===tr&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:pe,alphaHash:oe,combine:b.combine,mapUv:Ne&&v(b.map.channel),aoMapUv:j&&v(b.aoMap.channel),lightMapUv:K&&v(b.lightMap.channel),bumpMapUv:ie&&v(b.bumpMap.channel),normalMapUv:re&&v(b.normalMap.channel),displacementMapUv:ve&&v(b.displacementMap.channel),emissiveMapUv:ue&&v(b.emissiveMap.channel),metalnessMapUv:xe&&v(b.metalnessMap.channel),roughnessMapUv:Be&&v(b.roughnessMap.channel),anisotropyMapUv:Q&&v(b.anisotropyMap.channel),clearcoatMapUv:Pe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(b.sheenRoughnessMap.channel),specularMapUv:Ue&&v(b.specularMap.channel),specularColorMapUv:Se&&v(b.specularColorMap.channel),specularIntensityMapUv:je&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:fe&&v(b.thicknessMap.channel),alphaMapUv:Ae&&v(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(re||ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(Ne||Ae),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Ne&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===vt,decodeVideoTextureEmissive:ue&&b.emissiveMap.isVideoTexture===!0&&ht.getTransfer(b.emissiveMap.colorSpace)===vt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kn,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ce&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&b.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=g[b.type];let A;if(S){const D=Yn[S];A=G0.clone(D.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let D=0,z=d.length;D<z;D++){const U=d[D];if(U.cacheKey===S){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Zy(n,S,b,r),d.push(A)),A}function w(b){if(--b.usedTimes===0){const S=d.indexOf(b);d[S]=d[d.length-1],d.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:d,dispose:R}}function t1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function n1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,h,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:h,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,h,g,v,m){const p=a(u,f,h,g,v,m);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(u,f,h,g,v,m){const p=a(u,f,h,g,v,m);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||n1),i.length>1&&i.sort(f||uh),s.length>1&&s.sort(f||uh)}function d(){for(let u=e,f=n.length;u<f;u++){const h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function i1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new hh,n.set(i,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function s1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new et};break;case"SpotLight":t={position:new P,direction:new P,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function r1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let a1=0;function o1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function l1(n){const e=new s1,t=r1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const s=new P,r=new xt,a=new xt;function o(l){let d=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,M=0,w=0,E=0;l.sort(o1);for(let b=0,S=l.length;b<S;b++){const A=l[b],D=A.color,z=A.intensity,U=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=D.r*z,u+=D.g*z,f+=D.b*z;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],z);E++}else if(A.isDirectionalLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const X=A.shadow,$=t.get(A);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[h]=$,i.directionalShadowMap[h]=F,i.directionalShadowMatrix[h]=A.shadow.matrix,_++}i.directional[h]=O,h++}else if(A.isSpotLight){const O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(D).multiplyScalar(z),O.distance=U,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[v]=O;const X=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,X.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[v]=X.matrix,A.castShadow){const $=t.get(A);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=F,x++}v++}else if(A.isRectAreaLight){const O=e.get(A);O.color.copy(D).multiplyScalar(z),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=O,m++}else if(A.isPointLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const X=A.shadow,$=t.get(A);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=O,g++}else if(A.isHemisphereLight){const O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(z),O.groundColor.copy(A.groundColor).multiplyScalar(z),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==E)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,R.directionalLength=h,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=E,i.version=a1++)}function c(l,d){let u=0,f=0,h=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const y=l[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function fh(n){const e=new l1(n),t=[],i=[];function s(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function c1(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new fh(n),e.set(s,[o])):r>=a.length?(o=new fh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`;function h1(n,e,t){let i=new md;const s=new be,r=new be,a=new _t,o=new Dg({depthPacking:Jm}),c=new Ng,l={},d=t.maxTextureSize,u={[$i]:un,[un]:$i,[kn]:kn},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:d1,fragmentShader:u1}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new it(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(w,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Bi),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==_i&&this.type===_i,U=p===_i&&this.type!==_i;for(let F=0,O=w.length;F<O;F++){const X=w[F],$=X.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ne=$.getFrameExtents();if(s.multiply(ne),r.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ne.x),s.x=r.x*ne.x,$.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ne.y),s.y=r.y*ne.y,$.mapSize.y=r.y)),$.map===null||z===!0||U===!0){const ae=this.type!==_i?{minFilter:Vn,magFilter:Vn}:{};$.map!==null&&$.map.dispose(),$.map=new vs(s.x,s.y,ae),$.map.texture.name=X.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const ce=$.getViewportCount();for(let ae=0;ae<ce;ae++){const J=$.getViewport(ae);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a),$.updateMatrices(X,ae),i=$.getFrustum(),x(E,R,$.camera,X,this.type)}$.isPointLightShadow!==!0&&this.type===_i&&_($,R),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,A)};function _(w,E){const R=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vs(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,R,f,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,R,h,v,null)}function y(w,E,R,b){let S=null;const A=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=R.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const D=S.uuid,z=E.uuid;let U=l[D];U===void 0&&(U={},l[D]=U);let F=U[z];F===void 0&&(F=S.clone(),U[z]=F,E.addEventListener("dispose",M)),S=F}if(S.visible=E.visible,S.wireframe=E.wireframe,b===_i?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=R}return S}function x(w,E,R,b,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===_i)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const z=e.update(w),U=w.material;if(Array.isArray(U)){const F=z.groups;for(let O=0,X=F.length;O<X;O++){const $=F[O],ne=U[$.materialIndex];if(ne&&ne.visible){const ce=y(w,ne,b,S);w.onBeforeShadow(n,w,E,R,z,ce,$),n.renderBufferDirect(R,null,z,ce,w,$),w.onAfterShadow(n,w,E,R,z,ce,$)}}}else if(U.visible){const F=y(w,U,b,S);w.onBeforeShadow(n,w,E,R,z,F,null),n.renderBufferDirect(R,null,z,F,w,null),w.onAfterShadow(n,w,E,R,z,F,null)}}const D=w.children;for(let z=0,U=D.length;z<U;z++)x(D[z],E,R,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(const R in l){const b=l[R],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const f1={[Zl]:Kl,[Jl]:tc,[Ql]:nc,[ar]:ec,[Kl]:Zl,[tc]:Jl,[nc]:Ql,[ec]:ar};function p1(n,e){function t(){let k=!1;const fe=new _t;let ye=null;const Ae=new _t(0,0,0,0);return{setMask:function(pe){ye!==pe&&!k&&(n.colorMask(pe,pe,pe,pe),ye=pe)},setLocked:function(pe){k=pe},setClear:function(pe,oe,Ce,We,pt){pt===!0&&(pe*=We,oe*=We,Ce*=We),fe.set(pe,oe,Ce,We),Ae.equals(fe)===!1&&(n.clearColor(pe,oe,Ce,We),Ae.copy(fe))},reset:function(){k=!1,ye=null,Ae.set(-1,0,0,0)}}}function i(){let k=!1,fe=!1,ye=null,Ae=null,pe=null;return{setReversed:function(oe){if(fe!==oe){const Ce=e.get("EXT_clip_control");oe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),fe=oe;const We=pe;pe=null,this.setClear(We)}},getReversed:function(){return fe},setTest:function(oe){oe?W(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(oe){ye!==oe&&!k&&(n.depthMask(oe),ye=oe)},setFunc:function(oe){if(fe&&(oe=f1[oe]),Ae!==oe){switch(oe){case Zl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Jl:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case ec:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=oe}},setLocked:function(oe){k=oe},setClear:function(oe){pe!==oe&&(fe&&(oe=1-oe),n.clearDepth(oe),pe=oe)},reset:function(){k=!1,ye=null,Ae=null,pe=null,fe=!1}}}function s(){let k=!1,fe=null,ye=null,Ae=null,pe=null,oe=null,Ce=null,We=null,pt=null;return{setTest:function(ct){k||(ct?W(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(ct){fe!==ct&&!k&&(n.stencilMask(ct),fe=ct)},setFunc:function(ct,rn,bn){(ye!==ct||Ae!==rn||pe!==bn)&&(n.stencilFunc(ct,rn,bn),ye=ct,Ae=rn,pe=bn)},setOp:function(ct,rn,bn){(oe!==ct||Ce!==rn||We!==bn)&&(n.stencilOp(ct,rn,bn),oe=ct,Ce=rn,We=bn)},setLocked:function(ct){k=ct},setClear:function(ct){pt!==ct&&(n.clearStencil(ct),pt=ct)},reset:function(){k=!1,fe=null,ye=null,Ae=null,pe=null,oe=null,Ce=null,We=null,pt=null}}}const r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let d={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,M=null,w=null,E=new et(0,0,0),R=0,b=!1,S=null,A=null,D=null,z=null,U=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),O=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),O=X>=2);let ne=null,ce={};const ae=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),ee=new _t().fromArray(ae),se=new _t().fromArray(J);function B(k,fe,ye,Ae){const pe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(k,oe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<ye;Ce++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(fe+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return oe}const N={};N[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(n.DEPTH_TEST),a.setFunc(ar),ie(!1),re(su),W(n.CULL_FACE),j(Bi);function W(k){d[k]!==!0&&(n.enable(k),d[k]=!0)}function le(k){d[k]!==!1&&(n.disable(k),d[k]=!1)}function te(k,fe){return u[k]!==fe?(n.bindFramebuffer(k,fe),u[k]=fe,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function me(k,fe){let ye=h,Ae=!1;if(k){ye=f.get(fe),ye===void 0&&(ye=[],f.set(fe,ye));const pe=k.textures;if(ye.length!==pe.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ce=pe.length;oe<Ce;oe++)ye[oe]=n.COLOR_ATTACHMENT0+oe;ye.length=pe.length,Ae=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ye)}function Ne(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const Te={[ls]:n.FUNC_ADD,[wm]:n.FUNC_SUBTRACT,[Em]:n.FUNC_REVERSE_SUBTRACT};Te[Tm]=n.MIN,Te[Am]=n.MAX;const I={[Rm]:n.ZERO,[Cm]:n.ONE,[Pm]:n.SRC_COLOR,[jl]:n.SRC_ALPHA,[Fm]:n.SRC_ALPHA_SATURATE,[Nm]:n.DST_COLOR,[Im]:n.DST_ALPHA,[Lm]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[Um]:n.ONE_MINUS_DST_COLOR,[Dm]:n.ONE_MINUS_DST_ALPHA,[zm]:n.CONSTANT_COLOR,[Om]:n.ONE_MINUS_CONSTANT_COLOR,[km]:n.CONSTANT_ALPHA,[Bm]:n.ONE_MINUS_CONSTANT_ALPHA};function j(k,fe,ye,Ae,pe,oe,Ce,We,pt,ct){if(k===Bi){v===!0&&(le(n.BLEND),v=!1);return}if(v===!1&&(W(n.BLEND),v=!0),k!==Sm){if(k!==m||ct!==b){if((p!==ls||x!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,x=ls),ct)switch(k){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,M=null,w=null,E.set(0,0,0),R=0,m=k,b=ct}return}pe=pe||fe,oe=oe||ye,Ce=Ce||Ae,(fe!==p||pe!==x)&&(n.blendEquationSeparate(Te[fe],Te[pe]),p=fe,x=pe),(ye!==_||Ae!==y||oe!==M||Ce!==w)&&(n.blendFuncSeparate(I[ye],I[Ae],I[oe],I[Ce]),_=ye,y=Ae,M=oe,w=Ce),(We.equals(E)===!1||pt!==R)&&(n.blendColor(We.r,We.g,We.b,pt),E.copy(We),R=pt),m=k,b=!1}function K(k,fe){k.side===kn?le(n.CULL_FACE):W(n.CULL_FACE);let ye=k.side===un;fe&&(ye=!ye),ie(ye),k.blending===tr&&k.transparent===!1?j(Bi):j(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Ae=k.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function re(k){k!==Mm?(W(n.CULL_FACE),k!==A&&(k===su?n.cullFace(n.BACK):k===bm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),A=k}function ve(k){k!==D&&(O&&n.lineWidth(k),D=k)}function ue(k,fe,ye){k?(W(n.POLYGON_OFFSET_FILL),(z!==fe||U!==ye)&&(n.polygonOffset(fe,ye),z=fe,U=ye)):le(n.POLYGON_OFFSET_FILL)}function xe(k){k?W(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function Be(k){k===void 0&&(k=n.TEXTURE0+F-1),ne!==k&&(n.activeTexture(k),ne=k)}function ze(k,fe,ye){ye===void 0&&(ne===null?ye=n.TEXTURE0+F-1:ye=ne);let Ae=ce[ye];Ae===void 0&&(Ae={type:void 0,texture:void 0},ce[ye]=Ae),(Ae.type!==k||Ae.texture!==fe)&&(ne!==ye&&(n.activeTexture(ye),ne=ye),n.bindTexture(k,fe||N[k]),Ae.type=k,Ae.texture=fe)}function L(){const k=ce[ne];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(k){ee.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function Oe(k){se.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),se.copy(k))}function Ue(k,fe){let ye=l.get(fe);ye===void 0&&(ye=new WeakMap,l.set(fe,ye));let Ae=ye.get(k);Ae===void 0&&(Ae=n.getUniformBlockIndex(fe,k.name),ye.set(k,Ae))}function Se(k,fe){const Ae=l.get(fe).get(k);c.get(fe)!==Ae&&(n.uniformBlockBinding(fe,Ae,k.__bindingPointIndex),c.set(fe,Ae))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ne=null,ce={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,M=null,w=null,E=new et(0,0,0),R=0,b=!1,S=null,A=null,D=null,z=null,U=null,ee.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:le,bindFramebuffer:te,drawBuffers:me,useProgram:Ne,setBlending:j,setMaterial:K,setFlipSided:ie,setCullFace:re,setLineWidth:ve,setPolygonOffset:ue,setScissorTest:xe,activeTexture:Be,bindTexture:ze,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Ie,texImage3D:he,updateUBOMapping:Ue,uniformBlockBinding:Se,texStorage2D:_e,texStorage3D:Le,texSubImage2D:Z,texSubImage3D:de,compressedTexSubImage2D:Q,compressedTexSubImage3D:Pe,scissor:Me,viewport:Oe,reset:je}}function m1(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,d=new WeakMap;let u;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return h?new OffscreenCanvas(L,T):Eo("canvas")}function v(L,T,G){let Z=1;const de=ze(L);if((de.width>G||de.height>G)&&(Z=G/Math.max(de.width,de.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(Z*de.width),Pe=Math.floor(Z*de.height);u===void 0&&(u=g(Q,Pe));const _e=T?g(Q,Pe):u;return _e.width=Q,_e.height=Pe,_e.getContext("2d").drawImage(L,0,0,Q,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Q+"x"+Pe+")."),_e}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,T,G,Z,de=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=T;if(T===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),T===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),T===n.RGBA){const Pe=de?So:ht.getTransfer(Z);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=Pe===vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(L,T){let G;return L?T===null||T===gs||T===sa?G=n.DEPTH24_STENCIL8:T===Mi?G=n.DEPTH32F_STENCIL8:T===ia&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gs||T===sa?G=n.DEPTH_COMPONENT24:T===Mi?G=n.DEPTH_COMPONENT32F:T===ia&&(G=n.DEPTH_COMPONENT16),G}function M(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){const T=L.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&d.delete(T)}function E(L){const T=L.target;T.removeEventListener("dispose",E),S(T)}function R(L){const T=i.get(L);if(T.__webglInit===void 0)return;const G=L.source,Z=f.get(G);if(Z){const de=Z[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(L),Object.keys(Z).length===0&&f.delete(G)}i.remove(L)}function b(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const G=L.source,Z=f.get(G);delete Z[T.__cacheKey],a.memory.textures--}function S(L){const T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let de=0;de<T.__webglFramebuffer[Z].length;de++)n.deleteFramebuffer(T.__webglFramebuffer[Z][de]);else n.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)n.deleteFramebuffer(T.__webglFramebuffer[Z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=L.textures;for(let Z=0,de=G.length;Z<de;Z++){const Q=i.get(G[Z]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(G[Z])}i.remove(L)}let A=0;function D(){A=0}function z(){const L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function U(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function F(L,T){const G=i.get(L);if(L.isVideoTexture&&xe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(G,L,T);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function O(L,T){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){N(G,L,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function X(L,T){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){N(G,L,T);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function $(L,T){const G=i.get(L);if(L.version>0&&G.__version!==L.version){W(G,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}const ne={[rc]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},ce={[Vn]:n.NEAREST,[Zm]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},ae={[e0]:n.NEVER,[a0]:n.ALWAYS,[t0]:n.LESS,[nf]:n.LEQUAL,[n0]:n.EQUAL,[r0]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function J(L,T){if(T.type===Mi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Kn||T.magFilter===rl||T.magFilter===La||T.magFilter===hs||T.minFilter===Kn||T.minFilter===rl||T.minFilter===La||T.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ne[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ne[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ne[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ce[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ce[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vn||T.minFilter!==La&&T.minFilter!==hs||T.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ee(L,T){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));const Z=T.source;let de=f.get(Z);de===void 0&&(de={},f.set(Z,de));const Q=U(T);if(Q!==L.__cacheKey){de[Q]===void 0&&(de[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),de[Q].usedTimes++;const Pe=de[L.__cacheKey];Pe!==void 0&&(de[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(T)),L.__cacheKey=Q,L.__webglTexture=de[Q].texture}return G}function se(L,T,G){return Math.floor(Math.floor(L/G)/T)}function B(L,T,G,Z){const Q=L.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,Z,T.data);else{Q.sort((he,Me)=>he.start-Me.start);let Pe=0;for(let he=1;he<Q.length;he++){const Me=Q[Pe],Oe=Q[he],Ue=Me.start+Me.count,Se=se(Oe.start,T.width,4),je=se(Me.start,T.width,4);Oe.start<=Ue+1&&Se===je&&se(Oe.start+Oe.count-1,T.width,4)===Se?Me.count=Math.max(Me.count,Oe.start+Oe.count-Me.start):(++Pe,Q[Pe]=Oe)}Q.length=Pe+1;const _e=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let he=0,Me=Q.length;he<Me;he++){const Oe=Q[he],Ue=Math.floor(Oe.start/4),Se=Math.ceil(Oe.count/4),je=Ue%T.width,k=Math.floor(Ue/T.width),fe=Se,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,je,k,fe,ye,G,Z,T.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function N(L,T,G){let Z=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=n.TEXTURE_3D);const de=ee(L,T),Q=T.source;t.bindTexture(Z,L.__webglTexture,n.TEXTURE0+G);const Pe=i.get(Q);if(Q.version!==Pe.__version||de===!0){t.activeTexture(n.TEXTURE0+G);const _e=ht.getPrimaries(ht.workingColorSpace),Le=T.colorSpace===zi?null:ht.getPrimaries(T.colorSpace),Ie=T.colorSpace===zi||_e===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let he=v(T.image,!1,s.maxTextureSize);he=Be(T,he);const Me=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type);let Ue=y(T.internalFormat,Me,Oe,T.colorSpace,T.isVideoTexture);J(Z,T);let Se;const je=T.mipmaps,k=T.isVideoTexture!==!0,fe=Pe.__version===void 0||de===!0,ye=Q.dataReady,Ae=M(T,he);if(T.isDepthTexture)Ue=x(T.format===aa,T.type),fe&&(k?t.texStorage2D(n.TEXTURE_2D,1,Ue,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ue,he.width,he.height,0,Me,Oe,null));else if(T.isDataTexture)if(je.length>0){k&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,je[0].width,je[0].height);for(let pe=0,oe=je.length;pe<oe;pe++)Se=je[pe],k?ye&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Se.width,Se.height,Me,Oe,Se.data):t.texImage2D(n.TEXTURE_2D,pe,Ue,Se.width,Se.height,0,Me,Oe,Se.data);T.generateMipmaps=!1}else k?(fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,he.width,he.height),ye&&B(T,he,Me,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ue,he.width,he.height,0,Me,Oe,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,je[0].width,je[0].height,he.depth);for(let pe=0,oe=je.length;pe<oe;pe++)if(Se=je[pe],T.format!==Hn)if(Me!==null)if(k){if(ye)if(T.layerUpdates.size>0){const Ce=Gu(Se.width,Se.height,T.format,T.type);for(const We of T.layerUpdates){const pt=Se.data.subarray(We*Ce/Se.data.BYTES_PER_ELEMENT,(We+1)*Ce/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,We,Se.width,Se.height,1,Me,pt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Se.width,Se.height,he.depth,Me,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Ue,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Se.width,Se.height,he.depth,Me,Oe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Ue,Se.width,Se.height,he.depth,0,Me,Oe,Se.data)}else{k&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,je[0].width,je[0].height);for(let pe=0,oe=je.length;pe<oe;pe++)Se=je[pe],T.format!==Hn?Me!==null?k?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Ue,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ye&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Se.width,Se.height,Me,Oe,Se.data):t.texImage2D(n.TEXTURE_2D,pe,Ue,Se.width,Se.height,0,Me,Oe,Se.data)}else if(T.isDataArrayTexture)if(k){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,he.width,he.height,he.depth),ye)if(T.layerUpdates.size>0){const pe=Gu(he.width,he.height,T.format,T.type);for(const oe of T.layerUpdates){const Ce=he.data.subarray(oe*pe/he.data.BYTES_PER_ELEMENT,(oe+1)*pe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,he.width,he.height,1,Me,Oe,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Me,Oe,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,he.width,he.height,he.depth,0,Me,Oe,he.data);else if(T.isData3DTexture)k?(fe&&t.texStorage3D(n.TEXTURE_3D,Ae,Ue,he.width,he.height,he.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Me,Oe,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,he.width,he.height,he.depth,0,Me,Oe,he.data);else if(T.isFramebufferTexture){if(fe)if(k)t.texStorage2D(n.TEXTURE_2D,Ae,Ue,he.width,he.height);else{let pe=he.width,oe=he.height;for(let Ce=0;Ce<Ae;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Ue,pe,oe,0,Me,Oe,null),pe>>=1,oe>>=1}}else if(je.length>0){if(k&&fe){const pe=ze(je[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,pe.width,pe.height)}for(let pe=0,oe=je.length;pe<oe;pe++)Se=je[pe],k?ye&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Me,Oe,Se):t.texImage2D(n.TEXTURE_2D,pe,Ue,Me,Oe,Se);T.generateMipmaps=!1}else if(k){if(fe){const pe=ze(he);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,pe.width,pe.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Oe,he)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Me,Oe,he);m(T)&&p(Z),Pe.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function W(L,T,G){if(T.image.length!==6)return;const Z=ee(L,T),de=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);const Q=i.get(de);if(de.version!==Q.__version||Z===!0){t.activeTexture(n.TEXTURE0+G);const Pe=ht.getPrimaries(ht.workingColorSpace),_e=T.colorSpace===zi?null:ht.getPrimaries(T.colorSpace),Le=T.colorSpace===zi||Pe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let oe=0;oe<6;oe++)!Ie&&!he?Me[oe]=v(T.image[oe],!0,s.maxCubemapSize):Me[oe]=he?T.image[oe].image:T.image[oe],Me[oe]=Be(T,Me[oe]);const Oe=Me[0],Ue=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),je=y(T.internalFormat,Ue,Se,T.colorSpace),k=T.isVideoTexture!==!0,fe=Q.__version===void 0||Z===!0,ye=de.dataReady;let Ae=M(T,Oe);J(n.TEXTURE_CUBE_MAP,T);let pe;if(Ie){k&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,je,Oe.width,Oe.height);for(let oe=0;oe<6;oe++){pe=Me[oe].mipmaps;for(let Ce=0;Ce<pe.length;Ce++){const We=pe[Ce];T.format!==Hn?Ue!==null?k?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,We.width,We.height,Ue,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,je,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,We.width,We.height,Ue,Se,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,je,We.width,We.height,0,Ue,Se,We.data)}}}else{if(pe=T.mipmaps,k&&fe){pe.length>0&&Ae++;const oe=ze(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,je,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(he){k?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Me[oe].width,Me[oe].height,Ue,Se,Me[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,Me[oe].width,Me[oe].height,0,Ue,Se,Me[oe].data);for(let Ce=0;Ce<pe.length;Ce++){const pt=pe[Ce].image[oe].image;k?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,pt.width,pt.height,Ue,Se,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,je,pt.width,pt.height,0,Ue,Se,pt.data)}}else{k?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ue,Se,Me[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,Ue,Se,Me[oe]);for(let Ce=0;Ce<pe.length;Ce++){const We=pe[Ce];k?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,Ue,Se,We.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,je,Ue,Se,We.image[oe])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),Q.__version=de.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function le(L,T,G,Z,de,Q){const Pe=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),Le=y(G.internalFormat,Pe,_e,G.colorSpace),Ie=i.get(T),he=i.get(G);if(he.__renderTarget=T,!Ie.__hasExternalTextures){const Me=Math.max(1,T.width>>Q),Oe=Math.max(1,T.height>>Q);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Q,Le,Me,Oe,T.depth,0,Pe,_e,null):t.texImage2D(de,Q,Le,Me,Oe,0,Pe,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,de,he.__webglTexture,0,ve(T)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,de,he.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(L,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const Z=T.depthTexture,de=Z&&Z.isDepthTexture?Z.type:null,Q=x(T.stencilBuffer,de),Pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=ve(T);ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,Q,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,L)}else{const Z=T.textures;for(let de=0;de<Z.length;de++){const Q=Z[de],Pe=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),Le=y(Q.internalFormat,Pe,_e,Q.colorSpace),Ie=ve(T);G&&ue(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Le,T.width,T.height):ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Le,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const de=Z.__webglTexture,Q=ve(T);if(T.depthTexture.format===ra)ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(T.depthTexture.format===aa)ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ne(L){const T=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",de)};Z.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=Z}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?me(T.__webglFramebuffer[0],L):me(T.__webglFramebuffer,L)}else if(G){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=n.createRenderbuffer(),te(T.__webglDepthbuffer[Z],L,!1);else{const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Q)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),te(T.__webglDepthbuffer,L,!1);else{const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(L,T,G){const Z=i.get(L);T!==void 0&&le(Z.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ne(L)}function I(L){const T=L.texture,G=i.get(L),Z=i.get(T);L.addEventListener("dispose",E);const de=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Pe=de.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=T.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let Le=0;Le<T.mipmaps.length;Le++)G.__webglFramebuffer[_e][Le]=n.createFramebuffer()}else G.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<T.mipmaps.length;_e++)G.__webglFramebuffer[_e]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let _e=0,Le=de.length;_e<Le;_e++){const Ie=i.get(de[_e]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ue(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<de.length;_e++){const Le=de[_e];G.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);const Ie=r.convert(Le.format,Le.colorSpace),he=r.convert(Le.type),Me=y(Le.internalFormat,Ie,he,Le.colorSpace,L.isXRRenderTarget===!0),Oe=ve(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Me,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),te(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),J(n.TEXTURE_CUBE_MAP,T);for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)le(G.__webglFramebuffer[_e][Le],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le);else le(G.__webglFramebuffer[_e],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let _e=0,Le=de.length;_e<Le;_e++){const Ie=de[_e],he=i.get(Ie);let Me=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,he.__webglTexture),J(Me,Ie),le(G.__webglFramebuffer,L,Ie,n.COLOR_ATTACHMENT0+_e,Me,0),m(Ie)&&p(Me)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,Z.__webglTexture),J(_e,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)le(G.__webglFramebuffer[Le],L,T,n.COLOR_ATTACHMENT0,_e,Le);else le(G.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,_e,0);m(T)&&p(_e),t.unbindTexture()}L.depthBuffer&&Ne(L)}function j(L){const T=L.textures;for(let G=0,Z=T.length;G<Z;G++){const de=T[G];if(m(de)){const Q=_(L),Pe=i.get(de).__webglTexture;t.bindTexture(Q,Pe),p(Q),t.unbindTexture()}}}const K=[],ie=[];function re(L){if(L.samples>0){if(ue(L)===!1){const T=L.textures,G=L.width,Z=L.height;let de=n.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(L),_e=T.length>1;if(_e)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Le=L.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const he=i.get(T[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,de,n.NEAREST),c===!0&&(K.length=0,ie.length=0,K.push(n.COLOR_ATTACHMENT0+Ie),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(Q),ie.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const he=i.get(T[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ve(L){return Math.min(s.maxSamples,L.samples)}function ue(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(L){const T=a.render.frame;d.get(L)!==T&&(d.set(L,T),L.update())}function Be(L,T){const G=L.colorSpace,Z=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==cr&&G!==zi&&(ht.getTransfer(G)===vt?(Z!==Hn||de!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=$,this.rebindTextures=Te,this.setupRenderTarget=I,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ue}function g1(n,e){function t(i,s=zi){let r;const a=ht.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===ad)return n.UNSIGNED_SHORT_4_4_4_4;if(i===od)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.BYTE;if(i===jh)return n.SHORT;if(i===ia)return n.UNSIGNED_SHORT;if(i===rd)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Ma)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===Kh)return n.RGB;if(i===Hn)return n.RGBA;if(i===ra)return n.DEPTH_COMPONENT;if(i===aa)return n.DEPTH_STENCIL;if(i===Jh)return n.RED;if(i===ld)return n.RED_INTEGER;if(i===Qh)return n.RG;if(i===cd)return n.RG_INTEGER;if(i===dd)return n.RGBA_INTEGER;if(i===ao||i===oo||i===lo||i===co)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===lc||i===cc||i===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===hc||i===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===hc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uo||i===Rc||i===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uo)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ef||i===Pc||i===Lc||i===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class If extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class x1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new If(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wi({vertexShader:v1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new ms(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y1 extends vr{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,h=null,g=null;const v=new x1,m={},p=t.getContextAttributes();let _=null,y=null;const x=[],M=[],w=new be;let E=null;const R=new xn;R.viewport=new _t;const b=new xn;b.viewport=new _t;const S=[R,b],A=new zg;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let N=x[B];return N===void 0&&(N=new Tl,x[B]=N),N.getTargetRaySpace()},this.getControllerGrip=function(B){let N=x[B];return N===void 0&&(N=new Tl,x[B]=N),N.getGripSpace()},this.getHand=function(B){let N=x[B];return N===void 0&&(N=new Tl,x[B]=N),N.getHandSpace()};function U(B){const N=M.indexOf(B.inputSource);if(N===-1)return;const W=x[N];W!==void 0&&(W.update(B.inputSource,B.frame,l||a),W.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let B=0;B<x.length;B++){const N=M[B];N!==null&&(M[B]=null,x[B].disconnect(N))}D=null,z=null,v.reset();for(const B in m)delete m[B];e.setRenderTarget(_),h=null,f=null,u=null,s=null,y=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,le=null,te=null;p.depth&&(te=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=p.stencil?aa:ra,le=p.stencil?sa:gs);const me={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new vs(f.textureWidth,f.textureHeight,{format:Hn,type:ii,depthTexture:new ff(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const W={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new vs(h.framebufferWidth,h.framebufferHeight,{format:Hn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(B){for(let N=0;N<B.removed.length;N++){const W=B.removed[N],le=M.indexOf(W);le>=0&&(M[le]=null,x[le].disconnect(W))}for(let N=0;N<B.added.length;N++){const W=B.added[N];let le=M.indexOf(W);if(le===-1){for(let me=0;me<x.length;me++)if(me>=M.length){M.push(W),le=me;break}else if(M[me]===null){M[me]=W,le=me;break}if(le===-1)break}const te=x[le];te&&te.connect(W)}}const X=new P,$=new P;function ne(B,N,W){X.setFromMatrixPosition(N.matrixWorld),$.setFromMatrixPosition(W.matrixWorld);const le=X.distanceTo($),te=N.projectionMatrix.elements,me=W.projectionMatrix.elements,Ne=te[14]/(te[10]-1),Te=te[14]/(te[10]+1),I=(te[9]+1)/te[5],j=(te[9]-1)/te[5],K=(te[8]-1)/te[0],ie=(me[8]+1)/me[0],re=Ne*K,ve=Ne*ie,ue=le/(-K+ie),xe=ue*-K;if(N.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(xe),B.translateZ(ue),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),te[10]===-1)B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const Be=Ne+ue,ze=Te+ue,L=re-xe,T=ve+(le-xe),G=I*Te/ze*Be,Z=j*Te/ze*Be;B.projectionMatrix.makePerspective(L,T,G,Z,Be,ze),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ce(B,N){N===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(N.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let N=B.near,W=B.far;v.texture!==null&&(v.depthNear>0&&(N=v.depthNear),v.depthFar>0&&(W=v.depthFar)),A.near=b.near=R.near=N,A.far=b.far=R.far=W,(D!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,z=A.far),A.layers.mask=B.layers.mask|6,R.layers.mask=A.layers.mask&3,b.layers.mask=A.layers.mask&5;const le=B.parent,te=A.cameras;ce(A,le);for(let me=0;me<te.length;me++)ce(te[me],le);te.length===2?ne(A,R,b):A.projectionMatrix.copy(R.projectionMatrix),ae(B,A,le)};function ae(B,N,W){W===null?B.matrix.copy(N.matrixWorld):(B.matrix.copy(W.matrixWorld),B.matrix.invert(),B.matrix.multiply(N.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=oa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(A)},this.getCameraTexture=function(B){return m[B]};let J=null;function ee(B,N){if(d=N.getViewerPose(l||a),g=N,d!==null){const W=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let le=!1;W.length!==A.cameras.length&&(A.cameras.length=0,le=!0);for(let Te=0;Te<W.length;Te++){const I=W[Te];let j=null;if(h!==null)j=h.getViewport(I);else{const ie=u.getViewSubImage(f,I);j=ie.viewport,Te===0&&(e.setRenderTargetTextures(y,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(y))}let K=S[Te];K===void 0&&(K=new xn,K.layers.enable(Te),K.viewport=new _t,S[Te]=K),K.matrix.fromArray(I.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(I.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(j.x,j.y,j.width,j.height),Te===0&&(A.matrix.copy(K.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),le===!0&&A.cameras.push(K)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Te=u.getDepthInformation(W[0]);Te&&Te.isValid&&Te.texture&&v.init(Te,s.renderState)}if(te&&te.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Te=0;Te<W.length;Te++){const I=W[Te].camera;if(I){let j=m[I];j||(j=new If,m[I]=j);const K=u.getCameraImage(I);j.sourceTexture=K}}}for(let W=0;W<x.length;W++){const le=M[W],te=x[W];le!==null&&te!==void 0&&te.update(le,N,l||a)}J&&J(B,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),g=null}const se=new Af;se.setAnimationLoop(ee),this.setAnimationLoop=function(B){J=B},this.dispose=function(){}}}const is=new Pt,M1=new xt;function b1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,cf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,is.copy(x),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler(is)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S1(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=d(_),s[_.id]=x,_.addEventListener("dispose",m));const M=y.program;i.updateUBOMapping(_,M);const w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function d(_){const y=u();_.__bindingPointIndex=y;const x=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,E=x.length;w<E;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,S=R.length;b<S;b++){const A=R[b];if(h(A,w,b,M)===!0){const D=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let F=0;F<z.length;F++){const O=z[F],X=v(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,D+U,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,x,M){const w=_.value,E=y+"_"+x;if(M[E]===void 0)return typeof w=="number"||typeof w=="boolean"?M[E]=w:M[E]=w.clone(),!0;{const R=M[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return M[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(_){const y=_.uniforms;let x=0;const M=16;for(let E=0,R=y.length;E<R;E++){const b=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,A=b.length;S<A;S++){const D=b[S],z=Array.isArray(D.value)?D.value:[D.value];for(let U=0,F=z.length;U<F;U++){const O=z[U],X=v(O),$=x%M,ne=$%X.boundary,ce=$+ne;x+=ne,ce!==0&&M-ce<X.storage&&(x+=M-ce),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=X.storage}}}const w=x%M;return w>0&&(x+=M-w),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class w1{constructor(e={}){const{canvas:t=S0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let M=!1;this._outputColorSpace=_n;let w=0,E=0,R=null,b=-1,S=null;const A=new _t,D=new _t;let z=null;const U=new et(0);let F=0,O=t.width,X=t.height,$=1,ne=null,ce=null;const ae=new _t(0,0,O,X),J=new _t(0,0,O,X);let ee=!1;const se=new md;let B=!1,N=!1;const W=new xt,le=new P,te=new _t,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function Te(){return R===null?$:1}let I=i;function j(C,H){return t.getContext(C,H)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sd}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",pe,!1),I===null){const H="webgl2";if(I=j(H,C),I===null)throw j(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let K,ie,re,ve,ue,xe,Be,ze,L,T,G,Z,de,Q,Pe,_e,Le,Ie,he,Me,Oe,Ue,Se,je;function k(){K=new Nx(I),K.init(),Ue=new g1(I,K),ie=new Ax(I,K,e,Ue),re=new p1(I,K),ie.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),ve=new zx(I),ue=new t1,xe=new m1(I,K,re,ue,ie,Ue,ve),Be=new Cx(x),ze=new Dx(x),L=new Gg(I),Se=new Ex(I,L),T=new Ux(I,L,ve,Se),G=new kx(I,T,L,ve),he=new Ox(I,ie,xe),_e=new Rx(ue),Z=new e1(x,Be,ze,K,ie,Se,_e),de=new b1(x,ue),Q=new i1,Pe=new c1(K),Ie=new wx(x,Be,ze,re,G,h,c),Le=new h1(x,G,ie),je=new S1(I,ve,ie,re),Me=new Tx(I,K,ve),Oe=new Fx(I,K,ve),ve.programs=Z.programs,x.capabilities=ie,x.extensions=K,x.properties=ue,x.renderLists=Q,x.shadowMap=Le,x.state=re,x.info=ve}k();const fe=new y1(x,I);this.xr=fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(O,X,!1))},this.getSize=function(C){return C.set(O,X)},this.setSize=function(C,H,q=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,X=H,t.width=Math.floor(C*$),t.height=Math.floor(H*$),q===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(O*$,X*$).floor()},this.setDrawingBufferSize=function(C,H,q){O=C,X=H,$=q,t.width=Math.floor(C*q),t.height=Math.floor(H*q),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ae)},this.setViewport=function(C,H,q,Y){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,H,q,Y),re.viewport(A.copy(ae).multiplyScalar($).round())},this.getScissor=function(C){return C.copy(J)},this.setScissor=function(C,H,q,Y){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,H,q,Y),re.scissor(D.copy(J).multiplyScalar($).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(C){re.setScissorTest(ee=C)},this.setOpaqueSort=function(C){ne=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,q=!0){let Y=0;if(C){let V=!1;if(R!==null){const ge=R.texture.format;V=ge===dd||ge===cd||ge===ld}if(V){const ge=R.texture.type,Ee=ge===ii||ge===gs||ge===ia||ge===sa||ge===ad||ge===od,De=Ie.getClearColor(),Re=Ie.getClearAlpha(),Ge=De.r,$e=De.g,ke=De.b;Ee?(g[0]=Ge,g[1]=$e,g[2]=ke,g[3]=Re,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ge,v[1]=$e,v[2]=ke,v[3]=Re,I.clearBufferiv(I.COLOR,0,v))}else Y|=I.COLOR_BUFFER_BIT}H&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ie.dispose(),Q.dispose(),Pe.dispose(),ue.dispose(),Be.dispose(),ze.dispose(),G.dispose(),Se.dispose(),je.dispose(),Z.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",bn),fe.removeEventListener("sessionend",Aa),li.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=ve.autoReset,H=Le.enabled,q=Le.autoUpdate,Y=Le.needsUpdate,V=Le.type;k(),ve.autoReset=C,Le.enabled=H,Le.autoUpdate=q,Le.needsUpdate=Y,Le.type=V}function pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){const H=C.target;H.removeEventListener("dispose",oe),Ce(H)}function Ce(C){We(C),ue.remove(C)}function We(C){const H=ue.get(C).programs;H!==void 0&&(H.forEach(function(q){Z.releaseProgram(q)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,q,Y,V,ge){H===null&&(H=me);const Ee=V.isMesh&&V.matrixWorld.determinant()<0,De=ci(C,H,q,Y,V);re.setMaterial(Y,Ee);let Re=q.index,Ge=1;if(Y.wireframe===!0){if(Re=T.getWireframeAttribute(q),Re===void 0)return;Ge=2}const $e=q.drawRange,ke=q.attributes.position;let nt=$e.start*Ge,mt=($e.start+$e.count)*Ge;ge!==null&&(nt=Math.max(nt,ge.start*Ge),mt=Math.min(mt,(ge.start+ge.count)*Ge)),Re!==null?(nt=Math.max(nt,0),mt=Math.min(mt,Re.count)):ke!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,ke.count));const Ft=mt-nt;if(Ft<0||Ft===1/0)return;Se.setup(V,Y,De,q,Re);let St,Mt=Me;if(Re!==null&&(St=L.get(Re),Mt=Oe,Mt.setIndex(St)),V.isMesh)Y.wireframe===!0?(re.setLineWidth(Y.wireframeLinewidth*Te()),Mt.setMode(I.LINES)):Mt.setMode(I.TRIANGLES);else if(V.isLine){let Ve=Y.linewidth;Ve===void 0&&(Ve=1),re.setLineWidth(Ve*Te()),V.isLineSegments?Mt.setMode(I.LINES):V.isLineLoop?Mt.setMode(I.LINE_LOOP):Mt.setMode(I.LINE_STRIP)}else V.isPoints?Mt.setMode(I.POINTS):V.isSprite&&Mt.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ve=V._multiDrawStarts,It=V._multiDrawCounts,dt=V._multiDrawCount,pn=Re?L.get(Re).bytesPerElement:1,Rs=ue.get(Y).currentProgram.getUniforms();for(let mn=0;mn<dt;mn++)Rs.setValue(I,"_gl_DrawID",mn),Mt.render(Ve[mn]/pn,It[mn])}else if(V.isInstancedMesh)Mt.renderInstances(nt,Ft,V.count);else if(q.isInstancedBufferGeometry){const Ve=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,Ve);Mt.renderInstances(nt,Ft,It)}else Mt.render(nt,Ft)};function pt(C,H,q){C.transparent===!0&&C.side===kn&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,As(C,H,q),C.side=$i,C.needsUpdate=!0,As(C,H,q),C.side=kn):As(C,H,q)}this.compile=function(C,H,q=null){q===null&&(q=C),p=Pe.get(q),p.init(H),y.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==q&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const Y=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){const De=ge[Ee];pt(De,q,V),Y.add(De)}else pt(ge,q,V),Y.add(ge)}),p=y.pop(),Y},this.compileAsync=function(C,H,q=null){const Y=this.compile(C,H,q);return new Promise(V=>{function ge(){if(Y.forEach(function(Ee){ue.get(Ee).currentProgram.isReady()&&Y.delete(Ee)}),Y.size===0){V(C);return}setTimeout(ge,10)}K.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ct=null;function rn(C){ct&&ct(C)}function bn(){li.stop()}function Aa(){li.start()}const li=new Af;li.setAnimationLoop(rn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(C){ct=C,fe.setAnimationLoop(C),C===null?li.stop():li.start()},fe.addEventListener("sessionstart",bn),fe.addEventListener("sessionend",Aa),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(H),H=fe.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,H,R),p=Pe.get(C,y.length),p.init(H),y.push(p),W.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),se.setFromProjectionMatrix(W,Jn,H.reversedDepth),N=this.localClippingEnabled,B=_e.init(this.clippingPlanes,N),m=Q.get(C,_.length),m.init(),_.push(m),fe.enabled===!0&&fe.isPresenting===!0){const ge=x.xr.getDepthSensingMesh();ge!==null&&wr(ge,H,-1/0,x.sortObjects)}wr(C,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,ce),Ne=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ne&&Ie.addToRenderList(m,C),this.info.render.frame++,B===!0&&_e.beginShadows();const q=p.state.shadowsArray;Le.render(q,C,H),B===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){const ge=H.cameras;if(V.length>0)for(let Ee=0,De=ge.length;Ee<De;Ee++){const Re=ge[Ee];Er(Y,V,C,Re)}Ne&&Ie.render(C);for(let Ee=0,De=ge.length;Ee<De;Ee++){const Re=ge[Ee];Ra(m,C,Re,Re.viewport)}}else V.length>0&&Er(Y,V,C,H),Ne&&Ie.render(C),Ra(m,C,H);R!==null&&E===0&&(xe.updateMultisampleRenderTarget(R),xe.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,H),Se.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],B===!0&&_e.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function wr(C,H,q,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||se.intersectsSprite(C)){Y&&te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(W);const Ee=G.update(C),De=C.material;De.visible&&m.push(C,Ee,De,q,te.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||se.intersectsObject(C))){const Ee=G.update(C),De=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),te.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),te.copy(Ee.boundingSphere.center)),te.applyMatrix4(C.matrixWorld).applyMatrix4(W)),Array.isArray(De)){const Re=Ee.groups;for(let Ge=0,$e=Re.length;Ge<$e;Ge++){const ke=Re[Ge],nt=De[ke.materialIndex];nt&&nt.visible&&m.push(C,Ee,nt,q,te.z,ke)}}else De.visible&&m.push(C,Ee,De,q,te.z,null)}}const ge=C.children;for(let Ee=0,De=ge.length;Ee<De;Ee++)wr(ge[Ee],H,q,Y)}function Ra(C,H,q,Y){const V=C.opaque,ge=C.transmissive,Ee=C.transparent;p.setupLightsView(q),B===!0&&_e.setGlobalState(x.clippingPlanes,q),Y&&re.viewport(A.copy(Y)),V.length>0&&Zi(V,H,q),ge.length>0&&Zi(ge,H,q),Ee.length>0&&Zi(Ee,H,q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Er(C,H,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new vs(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Ma:ii,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const ge=p.state.transmissionRenderTarget[Y.id],Ee=Y.viewport||A;ge.setSize(Ee.z*x.transmissionResolutionScale,Ee.w*x.transmissionResolutionScale);const De=x.getRenderTarget(),Re=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(ge),x.getClearColor(U),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Ne&&Ie.render(q);const $e=x.toneMapping;x.toneMapping=Hi;const ke=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),B===!0&&_e.setGlobalState(x.clippingPlanes,Y),Zi(C,q,Y),xe.updateMultisampleRenderTarget(ge),xe.updateRenderTargetMipmap(ge),K.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let mt=0,Ft=H.length;mt<Ft;mt++){const St=H[mt],Mt=St.object,Ve=St.geometry,It=St.material,dt=St.group;if(It.side===kn&&Mt.layers.test(Y.layers)){const pn=It.side;It.side=un,It.needsUpdate=!0,Tr(Mt,q,Y,Ve,It,dt),It.side=pn,It.needsUpdate=!0,nt=!0}}nt===!0&&(xe.updateMultisampleRenderTarget(ge),xe.updateRenderTargetMipmap(ge))}x.setRenderTarget(De,Re,Ge),x.setClearColor(U,F),ke!==void 0&&(Y.viewport=ke),x.toneMapping=$e}function Zi(C,H,q){const Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ge=C.length;V<ge;V++){const Ee=C[V],De=Ee.object,Re=Ee.geometry,Ge=Ee.group;let $e=Ee.material;$e.allowOverride===!0&&Y!==null&&($e=Y),De.layers.test(q.layers)&&Tr(De,H,q,Re,$e,Ge)}}function Tr(C,H,q,Y,V,ge){C.onBeforeRender(x,H,q,Y,V,ge),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,H,q,Y,C,ge),V.transparent===!0&&V.side===kn&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,x.renderBufferDirect(q,H,Y,V,C,ge),V.side=$i,V.needsUpdate=!0,x.renderBufferDirect(q,H,Y,V,C,ge),V.side=kn):x.renderBufferDirect(q,H,Y,V,C,ge),C.onAfterRender(x,H,q,Y,V,ge)}function As(C,H,q){H.isScene!==!0&&(H=me);const Y=ue.get(C),V=p.state.lights,ge=p.state.shadowsArray,Ee=V.state.version,De=Z.getParameters(C,V.state,ge,H,q),Re=Z.getProgramCacheKey(De);let Ge=Y.programs;Y.environment=C.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(C.isMeshStandardMaterial?ze:Be).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",oe),Ge=new Map,Y.programs=Ge);let $e=Ge.get(Re);if($e!==void 0){if(Y.currentProgram===$e&&Y.lightsStateVersion===Ee)return yt(C,De),$e}else De.uniforms=Z.getUniforms(C),C.onBeforeCompile(De,x),$e=Z.acquireProgram(De,Re),Ge.set(Re,$e),Y.uniforms=De.uniforms;const ke=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=_e.uniform),yt(C,De),Y.needsLights=Ca(C),Y.lightsStateVersion=Ee,Y.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=$e,Y.uniformsList=null,$e}function tt(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=ho.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function yt(C,H){const q=ue.get(C);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function ci(C,H,q,Y,V){H.isScene!==!0&&(H=me),xe.resetTextureUnits();const ge=H.fog,Ee=Y.isMeshStandardMaterial?H.environment:null,De=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:cr,Re=(Y.isMeshStandardMaterial?ze:Be).get(Y.envMap||Ee),Ge=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$e=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,mt=!!q.morphAttributes.color;let Ft=Hi;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=x.toneMapping);const St=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=St!==void 0?St.length:0,Ve=ue.get(Y),It=p.state.lights;if(B===!0&&(N===!0||C!==S)){const an=C===S&&Y.id===b;_e.setState(Y,C,an)}let dt=!1;Y.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==It.state.version||Ve.outputColorSpace!==De||V.isBatchedMesh&&Ve.batching===!1||!V.isBatchedMesh&&Ve.batching===!0||V.isBatchedMesh&&Ve.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ve.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ve.instancing===!1||!V.isInstancedMesh&&Ve.instancing===!0||V.isSkinnedMesh&&Ve.skinning===!1||!V.isSkinnedMesh&&Ve.skinning===!0||V.isInstancedMesh&&Ve.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ve.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ve.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ve.instancingMorph===!1&&V.morphTexture!==null||Ve.envMap!==Re||Y.fog===!0&&Ve.fog!==ge||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==_e.numPlanes||Ve.numIntersection!==_e.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==$e||Ve.morphTargets!==ke||Ve.morphNormals!==nt||Ve.morphColors!==mt||Ve.toneMapping!==Ft||Ve.morphTargetsCount!==Mt)&&(dt=!0):(dt=!0,Ve.__version=Y.version);let pn=Ve.currentProgram;dt===!0&&(pn=As(Y,H,V));let Rs=!1,mn=!1,Rr=!1;const Dt=pn.getUniforms(),Sn=Ve.uniforms;if(re.useProgram(pn.program)&&(Rs=!0,mn=!0,Rr=!0),Y.id!==b&&(b=Y.id,mn=!0),Rs||S!==C){re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Dt.setValue(I,"projectionMatrix",C.projectionMatrix),Dt.setValue(I,"viewMatrix",C.matrixWorldInverse);const cn=Dt.map.cameraPosition;cn!==void 0&&cn.setValue(I,le.setFromMatrixPosition(C.matrixWorld)),ie.logarithmicDepthBuffer&&Dt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Dt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,mn=!0,Rr=!0)}if(V.isSkinnedMesh){Dt.setOptional(I,V,"bindMatrix"),Dt.setOptional(I,V,"bindMatrixInverse");const an=V.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Dt.setValue(I,"boneTexture",an.boneTexture,xe))}V.isBatchedMesh&&(Dt.setOptional(I,V,"batchingTexture"),Dt.setValue(I,"batchingTexture",V._matricesTexture,xe),Dt.setOptional(I,V,"batchingIdTexture"),Dt.setValue(I,"batchingIdTexture",V._indirectTexture,xe),Dt.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&Dt.setValue(I,"batchingColorTexture",V._colorsTexture,xe));const wn=q.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&he.update(V,q,pn),(mn||Ve.receiveShadow!==V.receiveShadow)&&(Ve.receiveShadow=V.receiveShadow,Dt.setValue(I,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Sn.envMap.value=Re,Sn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(Sn.envMapIntensity.value=H.environmentIntensity),mn&&(Dt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&Ar(Sn,Rr),ge&&Y.fog===!0&&de.refreshFogUniforms(Sn,ge),de.refreshMaterialUniforms(Sn,Y,$,X,p.state.transmissionRenderTarget[C.id]),ho.upload(I,tt(Ve),Sn,xe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ho.upload(I,tt(Ve),Sn,xe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Dt.setValue(I,"center",V.center),Dt.setValue(I,"modelViewMatrix",V.modelViewMatrix),Dt.setValue(I,"normalMatrix",V.normalMatrix),Dt.setValue(I,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const an=Y.uniformsGroups;for(let cn=0,nl=an.length;cn<nl;cn++){const Ki=an[cn];je.update(Ki,pn),je.bind(Ki,pn)}}return pn}function Ar(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Ca(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,H,q){const Y=ue.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ue.get(C.texture).__webglTexture=H,ue.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){const q=ue.get(C);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0};const pm=I.createFramebuffer();this.setRenderTarget=function(C,H=0,q=0){R=C,w=H,E=q;let Y=!0,V=null,ge=!1,Ee=!1;if(C){const Re=ue.get(C);if(Re.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Re.__webglFramebuffer===void 0)xe.setupRenderTarget(C);else if(Re.__hasExternalTextures)xe.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ke=C.depthTexture;if(Re.__boundDepthTexture!==ke){if(ke!==null&&ue.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(C)}}const Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);const $e=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[H])?V=$e[H][q]:V=$e[H],ge=!0):C.samples>0&&xe.useMultisampledRTT(C)===!1?V=ue.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[q]:V=$e,A.copy(C.viewport),D.copy(C.scissor),z=C.scissorTest}else A.copy(ae).multiplyScalar($).floor(),D.copy(J).multiplyScalar($).floor(),z=ee;if(q!==0&&(V=pm),re.bindFramebuffer(I.FRAMEBUFFER,V)&&Y&&re.drawBuffers(C,V),re.viewport(A),re.scissor(D),re.setScissorTest(z),ge){const Re=ue.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Re.__webglTexture,q)}else if(Ee){const Re=H;for(let Ge=0;Ge<C.textures.length;Ge++){const $e=ue.get(C.textures[Ge]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ge,$e.__webglTexture,q,Re)}}else if(C!==null&&q!==0){const Re=ue.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(C,H,q,Y,V,ge,Ee,De=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){re.bindFramebuffer(I.FRAMEBUFFER,Re);try{const Ge=C.textures[De],$e=Ge.format,ke=Ge.type;if(!ie.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&q>=0&&q<=C.height-V&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(H,q,Y,V,Ue.convert($e),Ue.convert(ke),ge))}finally{const Ge=R!==null?ue.get(R).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,H,q,Y,V,ge,Ee,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re)if(H>=0&&H<=C.width-Y&&q>=0&&q<=C.height-V){re.bindFramebuffer(I.FRAMEBUFFER,Re);const Ge=C.textures[De],$e=Ge.format,ke=Ge.type;if(!ie.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ge.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(H,q,Y,V,Ue.convert($e),Ue.convert(ke),0);const mt=R!==null?ue.get(R).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,mt);const Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await w0(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ge),I.deleteBuffer(nt),I.deleteSync(Ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,q=0){const Y=Math.pow(2,-q),V=Math.floor(C.image.width*Y),ge=Math.floor(C.image.height*Y),Ee=H!==null?H.x:0,De=H!==null?H.y:0;xe.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Ee,De,V,ge),re.unbindTexture()};const mm=I.createFramebuffer(),gm=I.createFramebuffer();this.copyTextureToTexture=function(C,H,q=null,Y=null,V=0,ge=null){ge===null&&(V!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=V,V=0):ge=0);let Ee,De,Re,Ge,$e,ke,nt,mt,Ft;const St=C.isCompressedTexture?C.mipmaps[ge]:C.image;if(q!==null)Ee=q.max.x-q.min.x,De=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,$e=q.min.y,ke=q.isBox3?q.min.z:0;else{const wn=Math.pow(2,-V);Ee=Math.floor(St.width*wn),De=Math.floor(St.height*wn),C.isDataArrayTexture?Re=St.depth:C.isData3DTexture?Re=Math.floor(St.depth*wn):Re=1,Ge=0,$e=0,ke=0}Y!==null?(nt=Y.x,mt=Y.y,Ft=Y.z):(nt=0,mt=0,Ft=0);const Mt=Ue.convert(H.format),Ve=Ue.convert(H.type);let It;H.isData3DTexture?(xe.setTexture3D(H,0),It=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(xe.setTexture2DArray(H,0),It=I.TEXTURE_2D_ARRAY):(xe.setTexture2D(H,0),It=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const dt=I.getParameter(I.UNPACK_ROW_LENGTH),pn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Rs=I.getParameter(I.UNPACK_SKIP_PIXELS),mn=I.getParameter(I.UNPACK_SKIP_ROWS),Rr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,St.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ke);const Dt=C.isDataArrayTexture||C.isData3DTexture,Sn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const wn=ue.get(C),an=ue.get(H),cn=ue.get(wn.__renderTarget),nl=ue.get(an.__renderTarget);re.bindFramebuffer(I.READ_FRAMEBUFFER,cn.__webglFramebuffer),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let Ki=0;Ki<Re;Ki++)Dt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,V,ke+Ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.get(H).__webglTexture,ge,Ft+Ki)),I.blitFramebuffer(Ge,$e,Ee,De,nt,mt,Ee,De,I.DEPTH_BUFFER_BIT,I.NEAREST);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||ue.has(C)){const wn=ue.get(C),an=ue.get(H);re.bindFramebuffer(I.READ_FRAMEBUFFER,mm),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,gm);for(let cn=0;cn<Re;cn++)Dt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,V,ke+cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,V),Sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,ge,Ft+cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,ge),V!==0?I.blitFramebuffer(Ge,$e,Ee,De,nt,mt,Ee,De,I.COLOR_BUFFER_BIT,I.NEAREST):Sn?I.copyTexSubImage3D(It,ge,nt,mt,Ft+cn,Ge,$e,Ee,De):I.copyTexSubImage2D(It,ge,nt,mt,Ge,$e,Ee,De);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Sn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(It,ge,nt,mt,Ft,Ee,De,Re,Mt,Ve,St.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(It,ge,nt,mt,Ft,Ee,De,Re,Mt,St.data):I.texSubImage3D(It,ge,nt,mt,Ft,Ee,De,Re,Mt,Ve,St):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ge,nt,mt,Ee,De,Mt,Ve,St.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ge,nt,mt,St.width,St.height,Mt,St.data):I.texSubImage2D(I.TEXTURE_2D,ge,nt,mt,Ee,De,Mt,Ve,St);I.pixelStorei(I.UNPACK_ROW_LENGTH,dt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rs),I.pixelStorei(I.UNPACK_SKIP_ROWS,mn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Rr),ge===0&&H.generateMipmaps&&I.generateMipmap(It),re.unbindTexture()},this.copyTextureToTexture3D=function(C,H,q=null,Y=null,V=0){return nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,q,Y,V)},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?xe.setTextureCube(C,0):C.isData3DTexture?xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?xe.setTexture2DArray(C,0):xe.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,re.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const Ui=(n,e,t,i,s,r)=>({name:n,action:e,next:t,opportunities:1,directDamagePercent:i,movement:s,color:r}),E1={shieldCharger:{initial:"guard",guardBreak:{pressure:18,hits:3},phases:{guard:Ui("방어","guard","windup",60,1.5,7714798),windup:Ui("돌진 준비","charge","recovery",140,5,16753487),recovery:Ui("회복","recover","guard",130,0,8119486)}},frenzied:{initial:"windup",phases:{windup:Ui("광란 준비","frenzy","recovery",150,3.5,16744543),recovery:Ui("회복","recover","windup",125,0,8119486)}},disruptor:{initial:"prepare",phases:{prepare:Ui("교란 준비","prepareDisruption","disruption",100,1.7,13870591),disruption:Ui("교란 직전","disrupt","recovery",120,0,16753487),recovery:Ui("회복","recover","prepare",120,0,8119486)}}},Df=n=>n==="current"||n==="v15",ri=n=>Df(n)||n==="v14",yr=n=>ri(n)||n==="v13",Es=n=>yr(n)||n==="v12",T1={common:65,advanced:35,rare:0,epic:0},Nf={extendedBarrel:{summary:"단일 직접 타격 기본 피해 +3",directModifiers:[{kind:"baseDamage",condition:"single",value:3}]},matchBarrel:{summary:"다단 직접 타격의 2타부터 기본 피해 +2",directModifiers:[{kind:"baseDamage",condition:"afterFirst",value:2}]},heavyBarrel:{summary:"다단 직접 타격의 첫 타격 −2, 마지막 타격 +4",directModifiers:[{kind:"baseDamage",condition:"firstMulti",value:-2},{kind:"baseDamage",condition:"lastMulti",value:4}]},extendedMagazine:{summary:"탄창 용량 +1",directModifiers:[]},lightweightMagazine:{summary:"탄창 3칸 · 양 끝 탄의 첫 타격 +6"}},Ed={compensator:{summary:"턴 종료 시 열 손실 1 감소",directModifiers:[{kind:"cooling",value:-1}]},muzzleBrake:{summary:"매 턴 두 번째와 네 번째 발사 시 열 +1",directModifiers:[{kind:"heatOnShot",positions:[2,4],value:1}]},linearCompensator:{summary:"전투 첫 발사 직전 열 +3",directModifiers:[{kind:"openingHeat",value:3}]},extraPowerSpringMagazine:{summary:"양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6",directModifiers:[{kind:"baseDamage",condition:"matchingEnds",value:6}]},lightweightMagazine:{summary:"탄창 용량 -1 · 첫 번째 및 마지막 탄약의 첫 직접 타격 기본 피해 각각 +6",directModifiers:[{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:6}]},laserLightModule:{summary:"취약한 적에게 발동한 충격 전이율 +20%p",directModifiers:[{kind:"vulnerableTransferBps",value:2e3}]},infraredAimingModule:{summary:"기폭 후 폭발치 소모율 −10%p",directModifiers:[{kind:"explosionConsumptionPercent",value:-10}]},ergonomicGrip:{summary:"후속탄의 직전 피해 계승률 +15%p",directModifiers:[{kind:"inheritancePercent",value:15}]},slimGrip:{summary:"상태만 부여한 탄 다음 탄의 첫 타격 +5",directModifiers:[{kind:"baseDamage",condition:"afterStatus",value:5}]}},Uf={p220:{id:"p220",name:"P220",role:"기본 탄약으로도 안정적인 범용 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:6,firepowerAdjustment:0,ratings:{magazine:"●●○",firepower:"●●●",difficulty:"●"}},m1911:{id:"m1911",name:"M1911 9mm",role:"4발 탄창과 같은 계열의 연속 사격",trait:"familyChain",traitLabel:"같은 계열 연속 탄 · 주효과 +1",traitDetail:"직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:-1,ratings:{magazine:"●●●",firepower:"●●",difficulty:"●●"}},desertEagle:{id:"desertEagle",name:"데저트 이글",role:"고화력 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:1,ratings:{magazine:"●●○",firepower:"●●●●",difficulty:"●●●"}},m500:{id:"m500",name:"S&W M500",role:"4발 고정 · 강한 한 발과 실린더 도박",trait:"cylinder",traitLabel:"실린더 회전 · 첫 탄 주효과 +50%",traitDetail:"장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.",baseMagazineCapacity:4,maximumMagazineCapacity:4,firepowerAdjustment:2,ratings:{magazine:"●●",firepower:"●●●●●",difficulty:"●●●●"}}},ph=Object.keys(Uf),mh=["common","advanced","rare","epic"],Td={common:"일반",advanced:"고급",rare:"희귀",epic:"영웅"},A1={common:65,advanced:35,rare:5,epic:0},ai=["barrel","muzzle","magazine","optic","rail","grip"],ei={barrel:"총열",muzzle:"총구",magazine:"탄창",optic:"조준 장치",rail:"전술 레일",grip:"손잡이"};function Fe(n,e,t,i,s,r,...a){return{id:n,englishName:e,name:t,slot:i,rarity:s,summary:r,modifiers:a,compatibleWeapons:i==="magazine"?ph.filter(o=>o!=="m500"):ph}}const Xi={extendedBarrel:Fe("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","첫 직접 타격의 기본 피해 +2",{kind:"baseDamage",condition:"first",value:2}),matchBarrel:Fe("matchBarrel","Match Barrel","정밀 총열","barrel","advanced","모든 직접 타격의 기본 피해 +1",{kind:"baseDamage",condition:"every",value:1}),heavyBarrel:Fe("heavyBarrel","Heavy Barrel","중량 총열","barrel","advanced","기본 피해가 가장 높은 직접 타격의 기본 피해 +25% (소수점 올림)",{kind:"highestBaseDamagePercent",value:25}),compensator:Fe("compensator","Compensator","보정기","muzzle","common","턴 종료 시 열 손실 7 감소",{kind:"cooling",value:-7}),muzzleBrake:Fe("muzzleBrake","Muzzle Brake","제동기","muzzle","advanced","매 턴 두 번째와 네 번째 발사 시 열 +5",{kind:"heatOnShot",positions:[2,4],value:5}),linearCompensator:Fe("linearCompensator","Linear Compensator","선형 보정기","muzzle","advanced","전투 첫 발사 직전 열 +18",{kind:"openingHeat",value:18}),extendedMagazine:Fe("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","탄창 용량 +1 · 모든 탄약의 첫 직접 타격 기본 피해 -1",{kind:"capacity",value:1},{kind:"baseDamage",condition:"first",value:-1}),extraPowerSpringMagazine:Fe("extraPowerSpringMagazine","Extra-Power Spring Magazine","강화 스프링 탄창","magazine","advanced","두 발 이상 장전하고 양 끝 탄종이 같으면 마지막 탄의 첫 타격 +11",{kind:"baseDamage",condition:"matchingEnds",value:11}),lightweightMagazine:Fe("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","탄창 용량 -1 · 양 끝 탄의 첫 타격 +10 · 전투 시작 열 +10",{kind:"capacity",value:-1},{kind:"baseDamage",condition:"edge",value:10},{kind:"openingHeat",value:10}),enhancedExtendedMagazine:Fe("enhancedExtendedMagazine","Enhanced Extended Magazine","개량형 확장 탄창","magazine","rare","탄창 용량 +1",{kind:"capacity",value:1}),reflexSight:Fe("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","매 턴 각 적에게 가하는 첫 직접 타격 +4",{kind:"baseDamage",condition:"firstAgainst",value:4}),pistolScope:Fe("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3",{kind:"baseDamage",condition:"repeatedTarget",threshold:3,value:3}),microRedDot:Fe("microRedDot","Micro Red Dot","마이크로 레드닷","optic","common","남은 체력 50% 이하 표적에 첫 타격 +3",{kind:"baseDamage",condition:"lowHealth",threshold:50,value:3}),adjustableIronSight:Fe("adjustableIronSight","Adjustable Iron Sight","조절식 가늠자","optic","common","남은 체력 80% 이상 표적에 첫 타격 +4",{kind:"baseDamage",condition:"highHealth",threshold:80,value:4}),laserSight:Fe("laserSight","Laser Sight","레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalLight:Fe("tacticalLight","Tactical Light","전술 조명","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Fe("laserLightModule","Laser-Light Module","레이저·조명 모듈","rail","advanced","취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Fe("infraredAimingModule","Infrared Aiming Module","적외선 조준 모듈","rail","advanced","기폭 후 폭발치 소모율 −20%p",{kind:"explosionConsumptionPercent",value:-20}),texturedGrip:Fe("texturedGrip","Textured Grip","텍스처 그립","grip","common","직전과 같은 탄종이면 첫 타격 +3",{kind:"baseDamage",condition:"consecutive",value:3}),ergonomicGrip:Fe("ergonomicGrip","Ergonomic Grip","인체공학 그립","grip","advanced","후속·중계탄 계승률 +15%p · 복제탄 첫 타격 +3",{kind:"inheritancePercent",value:15},{kind:"baseDamage",condition:"copy",value:3}),rubberGrip:Fe("rubberGrip","Rubber Grip","고무 그립","grip","common","앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4",{kind:"baseDamage",condition:"alternating",value:4}),slimGrip:Fe("slimGrip","Slim Grip","슬림 그립","grip","common","상처·취약·폭발치 부여 또는 지원 발동 직후 첫 타격 +4",{kind:"baseDamage",condition:"afterStatus",value:4})},Ff={lightweightBarrel:Fe("lightweightBarrel","Lightweight Barrel","경량 총열","barrel","common","단일 타격 피해 +1",{kind:"baseDamage",condition:"single",value:1}),extendedBarrel:Fe("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","단일 타격 피해 +3",{kind:"baseDamage",condition:"single",value:3}),matchBarrel:Xi.matchBarrel,heavyBarrel:Fe("heavyBarrel","Heavy Barrel","중량 총열","barrel","rare","기본 피해가 가장 높은 직접 타격의 기본 피해 +50% (올림)",{kind:"highestBaseDamagePercent",value:50}),compensator:Fe("compensator","Heat-Retaining Compensator","보열 보정기","muzzle","common","턴 종료 시 열 손실 5 감소",{kind:"cooling",value:-5}),muzzleBrake:Fe("muzzleBrake","Sustained-Fire Heater","연속 가열기","muzzle","advanced","매 턴 세 번째 공격탄부터 실제 사격 후 열 +5",{kind:"heatOnAttack",from:3,value:5}),linearCompensator:Fe("linearCompensator","Preheating Compensator","예열 보정기","muzzle","advanced","교전 첫 발사 직전 열 +18",{kind:"openingHeat",value:18}),tacticalMagazine:Fe("tacticalMagazine","Tactical Magazine","전술 탄창","magazine","common","열·상처 감소율 47.5% · 접근·돌진·도약 거리 −5%",{kind:"coolingRateBps",value:-250},{kind:"woundLossRateBps",value:-250},{kind:"movementPercent",value:-5}),extendedMagazine:Fe("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","용량 +1 · 열·상처 감소율 60% · 접근·돌진·도약 거리 +10%",{kind:"capacity",value:1},{kind:"coolingRateBps",value:1e3},{kind:"woundLossRateBps",value:1e3},{kind:"movementPercent",value:10}),lightweightMagazine:Fe("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","용량 −1 · 열·상처 감소율 40% · 접근·돌진·도약 거리 −10% · 취약 +1턴",{kind:"capacity",value:-1},{kind:"coolingRateBps",value:-1e3},{kind:"woundLossRateBps",value:-1e3},{kind:"movementPercent",value:-10},{kind:"vulnerabilityTurns",value:1}),enhancedExtendedMagazine:Fe("enhancedExtendedMagazine","Enhanced Extended Magazine","개량형 확장 탄창","magazine","rare","용량 +1 · 열·상처 감소율 55%",{kind:"capacity",value:1},{kind:"coolingRateBps",value:500},{kind:"woundLossRateBps",value:500}),reflexSight:Fe("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","교전 중 감염체별 최초 직접 타격 피해 +4",{kind:"baseDamage",condition:"firstInEncounter",value:4}),openingSight:Fe("openingSight","Opening Sight","선제 조준기","optic","common","이번 턴 공격 행동을 할 표적에 타격마다 피해 +1",{kind:"baseDamage",condition:"threatening",value:1}),microRedDot:Fe("microRedDot","Red Dot","레드닷","optic","advanced","남은 체력이 50% 이하인 표적에 타격마다 피해 +1",{kind:"baseDamage",condition:"lowHealthEachHit",threshold:50,value:1}),pistolScope:Fe("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 최초 직접 타격 피해 +3",{kind:"baseDamage",condition:"firstInTurn",value:3})},Co={...Ff,laserSight:Xi.laserSight,tacticalLight:Fe("tacticalLight","Transfer Amplification Module","전이 증폭 모듈","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Fe("laserLightModule","Weakness Conduction Module","약점 전도 모듈","rail","advanced","취약한 적에게 충격 전이율 +20%p · 일반 타격도 전이",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Fe("infraredAimingModule","Detonation Control Module","기폭 제어 모듈","rail","advanced","기폭 후 폭발치 소모율 −20%p",{kind:"explosionConsumptionPercent",value:-20}),texturedGrip:Fe("texturedGrip","Consecutive-Fire Grip","연사 그립","grip","common","직전에 실제 발사한 탄과 탄종이 같으면 첫 타격 피해 +1",{kind:"baseDamage",condition:"consecutive",value:1})},ua={...Ff,laserSight:Fe("laserSight","1mW Laser Sight","1mW 레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalFlashlight:Fe("tacticalFlashlight","Tactical Flashlight","전술 손전등","rail","common","교전 시작 시 모든 감염체에게 취약 1턴",{kind:"openingVulnerability",value:1}),highPowerLaserSight:Fe("highPowerLaserSight","5mW Laser Sight","5mW 레이저 사이트","rail","advanced","부여하는 취약 증폭률 +20%p",{kind:"vulnerabilityPercent",value:20}),highIntensityFlashlight:Fe("highIntensityFlashlight","High-Intensity Flashlight","고광량 손전등","rail","advanced","교전 시작 시 모든 감염체에게 취약 2턴",{kind:"openingVulnerability",value:2}),uvFlashlight:Fe("uvFlashlight","UV Flashlight","자외선 손전등","rail","advanced","취약한 감염체의 상처 감소 방지",{kind:"preventWoundDecay",value:1}),irFlashlight:Fe("irFlashlight","IR Flashlight","적외선 손전등","rail","advanced","취약한 감염체에 고유 폭발치 부여 시 +2 · 인접 대상별 판정",{kind:"vulnerableStacks",value:2}),focusedFlashlight:Fe("focusedFlashlight","Focused Flashlight","집광 손전등","rail","rare","매 턴 시작 시 가장 가까운 감염체에게 취약 1턴",{kind:"turnVulnerability",value:1}),texturedGrip:Fe("texturedGrip","Consecutive-Fire Grip","연사 그립","grip","common","직전에 발사한 탄과 같은 탄종이면 첫 타격 +2",{kind:"baseDamage",condition:"consecutive",value:2}),secondRoundGrip:Fe("secondRoundGrip","Rubber Grip","고무 그립","grip","common","두 번째 탄약의 첫 타격 +4",{kind:"baseDamage",condition:"second",value:4}),lastRoundGrip:Fe("lastRoundGrip","Ergonomic Grip","인체공학 그립","grip","common","마지막으로 장전한 탄약의 첫 타격 +4",{kind:"baseDamage",condition:"last",value:4}),lightweightGrip:Fe("lightweightGrip","Lightweight Grip","경량 그립","grip","advanced","홀수 번째 탄약의 첫 타격 +3",{kind:"baseDamage",condition:"odd",value:3}),heavyGrip:Fe("heavyGrip","Heavy Grip","중량 그립","grip","advanced","짝수 번째 탄약의 첫 타격 +3",{kind:"baseDamage",condition:"even",value:3}),tacticalGrip:Fe("tacticalGrip","Tactical Grip","전술 그립","grip","advanced","지원탄 바로 다음 탄약의 첫 타격 +5",{kind:"baseDamage",condition:"afterSupport",value:5}),customGrip:Fe("customGrip","Custom Grip","맞춤형 그립","grip","rare","장전한 탄종이 모두 다르면 각 공격탄의 첫 타격 +4",{kind:"baseDamage",condition:"distinct",value:4})};function At(n,e,t,i){const{id:s,englishName:r,name:a,slot:o,rarity:c}=n;return{...Fe(s,r,a,o,c,i(e.value),e),step:t,describe:i}}const Rt=ua,R1=At(Rt.lightweightBarrel,{kind:"baseDamage",condition:"single",value:2},1,n=>`단일 타격 피해 +${n}`),ys={lightweightBarrel:At(Rt.lightweightBarrel,{kind:"baseDamage",condition:"afterKill",value:6},3,n=>`공격탄으로 감염체 처치 시(한 발당 1회) 같은 턴의 다음 공격탄 첫 타격 피해 +${n}`),extendedBarrel:At(Rt.extendedBarrel,{kind:"baseDamage",condition:"minimumBase",threshold:10,value:4},2,n=>`기본 피해 10 이상인 타격마다 피해 +${n}`),matchBarrel:At(Rt.matchBarrel,{kind:"baseDamage",condition:"multi",value:2},1,n=>`다단 타격마다 피해 +${n}`),heavyBarrel:At(Rt.heavyBarrel,{kind:"soloAttackPercent",value:100},10,n=>`공격탄이 1발뿐이면 첫 타격 기본 피해 +${n}%`),compensator:At(Rt.compensator,{kind:"cooling",value:-5},-3,n=>`턴 종료 시 열 손실 ${-n} 감소`),muzzleBrake:At(Rt.muzzleBrake,{kind:"heatOnAttack",from:3,value:5},2,n=>`매 턴 세 번째 공격탄부터 사격 후 열 +${n}`),linearCompensator:At(Rt.linearCompensator,{kind:"openingHeat",value:18},6,n=>`교전 첫 발사 직전 열 +${n}`),tacticalMagazine:Fe("tacticalMagazine","Tactical Magazine","전술 탄창","magazine","common","냉각률 35% · 적 이동 −10% · 강화 불가",{kind:"coolingRateBps",value:-1500},{kind:"movementPercent",value:-10}),extendedMagazine:Fe("extendedMagazine","Extended Magazine","확장 탄창","magazine","advanced","용량 +1 · 냉각률 80% · 적 이동 +15% · 강화 불가",{kind:"capacity",value:1},{kind:"coolingRateBps",value:3e3},{kind:"movementPercent",value:15}),lightweightMagazine:Fe("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","용량 −1 · 냉각률 15% · 적 이동 −20% · 강화 불가",{kind:"capacity",value:-1},{kind:"coolingRateBps",value:-3500},{kind:"movementPercent",value:-20}),openingExtendedMagazine:Fe("openingExtendedMagazine","Opening Extended Magazine","초동 확장 탄창","magazine","rare","교전 첫 턴만 용량 +2 · 냉각률 50% · 적 이동 기본 · 강화 불가",{kind:"openingCapacity",value:2}),reflexSight:At(Rt.reflexSight,{kind:"baseDamage",condition:"firstInEncounter",value:4},3,n=>`교전 중 감염체별 최초 직접 타격 피해 +${n}`),openingSight:At(Rt.openingSight,{kind:"baseDamage",condition:"threatening",value:1},1,n=>`이번 턴 공격할 감염체에 타격마다 피해 +${n}`),microRedDot:At(Rt.microRedDot,{kind:"baseDamage",condition:"lowHealthEachHit",threshold:50,value:1},1,n=>`체력 50% 이하 감염체에 타격마다 피해 +${n}`),pistolScope:At(Rt.pistolScope,{kind:"baseDamage",condition:"firstInTurn",value:3},2,n=>`매 턴 최초 직접 타격 피해 +${n}`),laserSight:At(Rt.laserSight,{kind:"vulnerabilityPercent",value:10},5,n=>`취약 증폭률 +${n}%p`),tacticalFlashlight:At(Rt.tacticalFlashlight,{kind:"openingFlashPercent",value:25},8,n=>`교전 시작 시 모든 감염체에게 취약 ${n}% 1턴`),highPowerLaserSight:At(Rt.highPowerLaserSight,{kind:"reapplyPercent",value:10},3,n=>`취약이 끝날 때까지 재부여마다 증폭률 +${n}%p`),highIntensityFlashlight:At(Rt.highIntensityFlashlight,{kind:"deathFlashPercent",value:25},6,n=>`감염체 사망 시 다른 생존 감염체에게 취약 ${n}% 1턴`),focusedFlashlight:At(Rt.focusedFlashlight,{kind:"turnFlashPercent",value:25},4,n=>`매 턴 가장 가까운 감염체에게 취약 ${n}% 1턴`),texturedGrip:At(Rt.texturedGrip,{kind:"baseDamage",condition:"consecutive",value:2},1,n=>`같은 탄종 연속 발사 시 첫 타격 +${n}`),secondRoundGrip:At(Rt.secondRoundGrip,{kind:"baseDamage",condition:"second",value:5},3,n=>`두 번째 탄약 첫 타격 +${n}`),lastRoundGrip:At(Rt.lastRoundGrip,{kind:"baseDamage",condition:"last",value:4},3,n=>`마지막 탄약 첫 타격 +${n}`),lightweightGrip:At(Rt.lightweightGrip,{kind:"baseDamage",condition:"odd",value:3},1,n=>`홀수 번째 탄약 첫 타격 +${n}`),heavyGrip:At(Rt.heavyGrip,{kind:"baseDamage",condition:"even",value:3},1,n=>`짝수 번째 탄약 첫 타격 +${n}`),tacticalGrip:At(Rt.tacticalGrip,{kind:"baseDamage",condition:"afterSupport",value:5},3,n=>`지원탄 바로 다음 탄약 첫 타격 +${n}`),customGrip:At(Rt.customGrip,{kind:"baseDamage",condition:"distinct",value:4},1,n=>`모두 다른 탄종이면 각 공격탄 첫 타격 +${n}`)};function oi(n){return Rd(n)&&"step"in ys[n]}function zf(n,e){return e==="v14"&&n==="lightweightBarrel"?R1:ys[n]}function Si(n,e,t="current"){if(!ri(t)||!Rd(n))return fn(n,t);const i=zf(n,t),s=e?.[n]??0;if(!("step"in i)||!Number.isSafeInteger(s)||s<=0)return i;const r=i.modifiers[0],a=r.value+i.step*s;return{...i,modifiers:[{...r,value:a}],summary:i.describe(a)}}function qo(n,e,t="current"){const i=fn(n,t).name;return ri(t)&&oi(n)?i+" +"+(e?.[n]??0):i}function C1(n){if(!Object.hasOwn(Xi,n))throw new RangeError("이전 장비 ID를 확인하세요.");return Xi[n]}const Ad=Object.keys(ys),P1=Object.keys(Xi),L1=Object.keys(ua),I1=Object.keys(Co),Of=n=>ri(n)?Ad:n==="v13"?L1:n==="v12"?I1:P1,Ti={...Xi,...Co,...ua,...ys},Rd=n=>typeof n=="string"&&Object.hasOwn(ys,n);function fn(n,e="current"){return ri(e)?Rd(n)?zf(n,e):void 0:e==="v13"?Object.hasOwn(ua,n)?ua[n]:void 0:e==="v12"?Object.hasOwn(Co,n)?Co[n]:void 0:Object.hasOwn(Xi,n)?Xi[n]:void 0}const Yi=(n,e,t,i="current")=>{const s=fn(n,i);return!!s&&s.compatibleWeapons.includes(e)&&(!t||s.slot===t)},kf=()=>({disabledSlots:{}}),Cd=(n,e=kf(),t="p220",i="current")=>ai.flatMap(s=>{const r=n[s];return r&&Yi(r,t,s,i)&&!e.disabledSlots[s]?[r]:[]}),Ms=(n,e=kf(),t="p220",i="current",s=0)=>{const r=Uf[t],o=Cd(n,e,t,i).flatMap(c=>fn(c,i).modifiers).reduce((c,l)=>l.kind==="capacity"||l.kind==="openingCapacity"&&s===0?c+l.value:c,r.baseMagazineCapacity);return Math.max(1,Math.min(r.maximumMagazineCapacity,o))},D1=n=>n.behavior?E1[n.behavior.archetype].phases[n.behavior.phase]:void 0,N1={ball:"Ball Round",hollowPoint:"Hollow Point",lowRecoil:"Low-Recoil Round",plusP:"+P Round",relay:"Relay Round",frangible:"Frangible Round",suppression:"Suppression Round",execution:"Execution Round",kickback:"Kickback Round",laceration:"Laceration Round",retreat:"Retreat Round",advance:"Advance Round",mimic:"Mimic Round",explosive:"Explosive Round",highExplosive:"High-Explosive Round",stickyCharge:"Sticky Charge Round",incendiary:"Incendiary Round",highHeat:"High-Heat Round",lowHeat:"Low-Heat Round",accelerant:"Accelerant Round",ignition:"Ignition Round",kindling:"Kindling Round",wounding:"Wounding Round",serrated:"Serrated Round",retreatCutter:"Retreat Cutter",rupture:"Rupture Round",deepCut:"Deep-Cut Round",reopening:"Reopening Round",scar:"Scar Round",flatNose:"Flat Nose",heavy:"Heavy Round",reducedImpact:"Reduced-Impact Round",hammer:"Hammer Round",impactRelay:"Impact Relay Round",resonance:"Resonance Round",alternator:"Alternator Round",bridge:"Bridge Round",afterimage:"Afterimage Round",opening:"Opening Round",finisher:"Finisher Round",core:"Core Round",crosslink:"Crosslink Round",mosaic:"Mosaic Round",focus:"Focus Round",lightLoad:"Light-Load Round",mirror:"Mirror Round"},gh={ball:{family:"HEALTH",primaryPayload:"firepower"},hollowPoint:{family:"HEALTH",primaryPayload:"firepower"},lowRecoil:{family:"HEALTH",primaryPayload:"firepower"},plusP:{family:"HEALTH",primaryPayload:"firepower"},relay:{family:"HEALTH",primaryPayload:"firepower"},frangible:{family:"HEALTH",primaryPayload:"firepower"},suppression:{family:"HEALTH",primaryPayload:"firepower"},execution:{family:"HEALTH",primaryPayload:"firepower"},kickback:{family:"HEALTH",primaryPayload:"firepower"},laceration:{family:"HEALTH",primaryPayload:"firepower"},retreat:{family:"HEALTH",primaryPayload:"firepower"},advance:{family:"HEALTH",primaryPayload:"firepower"},wounding:{family:"WOUND",primaryPayload:"wound"},serrated:{family:"WOUND",primaryPayload:"wound"},retreatCutter:{family:"WOUND",primaryPayload:"wound"},rupture:{family:"WOUND",primaryPayload:"wound"},deepCut:{family:"WOUND",primaryPayload:"wound"},reopening:{family:"WOUND",primaryPayload:"wound"},scar:{family:"WOUND",primaryPayload:"wound"},explosive:{family:"EXPLOSION",primaryPayload:"explosive"},highExplosive:{family:"EXPLOSION",primaryPayload:"explosive"},stickyCharge:{family:"EXPLOSION",primaryPayload:"explosive"},flatNose:{family:"IMPACT",primaryPayload:"actionShock"},reducedImpact:{family:"IMPACT",primaryPayload:"actionShock"},hammer:{family:"IMPACT",primaryPayload:"actionShock"},impactRelay:{family:"IMPACT",primaryPayload:"actionShock"},resonance:{family:"IMPACT",primaryPayload:"actionShock"},heavy:{family:"IMPACT",primaryPayload:"actionShock"},incendiary:{family:"BURN",primaryPayload:"burn"},highHeat:{family:"BURN",primaryPayload:"burn"},lowHeat:{family:"BURN",primaryPayload:"burn"},accelerant:{family:"BURN",primaryPayload:"burn"},ignition:{family:"BURN",primaryPayload:"burn"},kindling:{family:"BURN",primaryPayload:"firepower"},mimic:{family:"HEALTH",primaryPayload:"firepower"},alternator:{family:"HEALTH",primaryPayload:"firepower"},bridge:{family:"HEALTH",primaryPayload:"firepower"},afterimage:{family:"HEALTH",primaryPayload:"firepower"},opening:{family:"HEALTH",primaryPayload:"firepower"},finisher:{family:"HEALTH",primaryPayload:"firepower"},core:{family:"HEALTH",primaryPayload:"firepower"},crosslink:{family:"HEALTH",primaryPayload:"firepower"},mosaic:{family:"HEALTH",primaryPayload:"firepower"},focus:{family:"HEALTH",primaryPayload:"firepower"},lightLoad:{family:"HEALTH",primaryPayload:"firepower"},mirror:{family:"HEALTH",primaryPayload:"firepower"}},Xe=(n,e,t,i,s,r,a,o=0,c=0,l=1,d={})=>({...gh[n],primaryEffects:[gh[n].primaryPayload],category:d.rules?.some(u=>u.layer==="magazine")?"layout":d.rules?.length?"sequence":"direct",layers:["enemy",...new Set(d.rules?.map(u=>u.layer)??[])],rules:[],id:n,name:e,englishName:N1[n],shortName:t,role:i,rarity:"common",tags:s,color:r,cssColor:`#${r.toString(16).padStart(6,"0")}`,firepower:a,wound:o,explosive:0,burn:0,burnDamage:0,actionShock:c,recoil:l,...d}),Ct={ball:Xe("ball","표준탄","표준탄","기준 체력 피해",["health"],14206626,5,0,0,1,{supply:"infinite"}),hollowPoint:Xe("hollowPoint","중공탄","중공탄","현재 체력 10당 피해 +1, 최대 +3",["health"],16747681,3,0,0,1,{healthScale:{divisor:10,cap:3}}),lowRecoil:Xe("lowRecoil","저반동탄","저반동","기본 화력 3",["health"],10733262,3,0,0,0),plusP:Xe("plusP","고압탄","고압탄","높은 피해 · 반동 3",["health"],15310949,8,0,0,3),relay:Xe("relay","연계탄","연계탄","바로 다음 탄 화력 +4",["health"],13613550,2,0,0,0,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"firepower",mode:"add",amount:4}}]}),frangible:Xe("frangible","파쇄탄","파쇄","취약한 적에게 피해 +2",["health"],15833773,4,0,0,1,{vulnerableBonus:2}),suppression:Xe("suppression","제압탄","제압","충격으로 다음 행동이 중단될 적에게 피해 +3",["health"],9221324,3,0,0,1,{suppressedBonus:3}),execution:Xe("execution","처형탄","처형","체력 30% 이하 적에게 피해 +4",["health"],15104119,3,0,0,1,{execution:{percent:30,bonus:4}}),kickback:Xe("kickback","반동탄","반동탄","기본 화력 2",["health"],16168813,2,0,0,0),laceration:Xe("laceration","열상탄","열상","기본 화력 5 · 취약 대상 체력 피해 +100%",["health"],15038874,5,0,0,1,{vulnerableDamagePercentBonus:50}),retreat:Xe("retreat","후퇴탄","후퇴","현재 거리에서 사격 후 2m 후퇴",["health"],10274978,3,0,0,1,{moveAfter:2}),advance:Xe("advance","돌진탄","돌진탄","2m 전진한 거리에서 강한 사격",["health"],14982003,6,0,0,2,{moveBefore:-2}),wounding:Xe("wounding","절개탄","절개탄","피해 2 · 상처 +3 · 임계치 도달 시 취약",["wound"],14977961,2,3),serrated:Xe("serrated","톱니탄","톱니","피해 2 · 상처 +5 · 반동 3",["wound"],13593229,2,5,0,3),retreatCutter:Xe("retreatCutter","후퇴 절개탄","후퇴 절개","피해 1 · 상처 +2 · 사격 후 2m 후퇴",["wound"],10714012,1,2,0,1,{moveAfter:2}),rupture:Xe("rupture","파열탄","파열탄","이 탄으로 취약 발동 시 추가 피해 4",["wound"],13920653,2,3,0,1,{vulnerableTriggerDamage:4}),deepCut:Xe("deepCut","심부 절개탄","심부 절개","이 탄으로 취약 발동 시 지속시간 +1턴",["wound"],11823772,2,3,0,1,{vulnerableExtraTurns:1}),reopening:Xe("reopening","재개방탄","재개방탄","사격 시작 시 취약 상태인 표적에게 상처 +3",["wound"],15833275,2,3,0,1,{vulnerableWoundBonus:3}),scar:Xe("scar","흉터탄","흉터탄","이 탄으로 취약 발동 시 초과분에 더해 상처 최대 2 보존 · 임계치 미만 유지",["wound"],12226206,2,3,0,1,{woundRetention:2}),explosive:Xe("explosive","폭발탄","폭발탄","폭발 +2 · 충격 탄약 명중 시 전량 기폭",["explosive"],16753485,3,0,0,1,{explosive:2}),highExplosive:Xe("highExplosive","고폭탄","고폭탄","폭발 +3 · 높은 화력과 반동 · 충격 탄약으로 기폭",["explosive"],16740669,4,0,0,3,{explosive:3}),stickyCharge:Xe("stickyCharge","접착폭약탄","접착폭약탄","폭발 +4 · 낮은 화력 · 충격 탄약으로 기폭",["explosive"],16764259,1,0,0,2,{explosive:4}),flatNose:Xe("flatNose","평두탄","평두","충격 +4",["impact"],7399122,1,0,4),reducedImpact:Xe("reducedImpact","저충격탄","저충격탄","충격 +2 · 반동 없음",["impact"],11000015,1,0,2,0),hammer:Xe("hammer","강타탄","강타탄","충격 +6 · 반동 3",["impact"],4834483,1,0,6,3),impactRelay:Xe("impactRelay","연쇄충격탄","연쇄충격","바로 다음 탄 충격 +3 · 충격 없는 탄도 적용",["impact"],8635903,1,0,1,1,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"actionShock",mode:"add",amount:3}}]}),resonance:Xe("resonance","충격증폭탄","충격증폭탄","충격 +2 · 현재 충격 2당 추가 +1, 추가 최대 +4",["impact"],11319295,1,0,2,1,{shockScale:{divisor:2,cap:4}}),heavy:Xe("heavy","중량탄","중량","피해 3 · 충격 +2 · 반동 2",["impact","health"],13145599,3,0,2,2,{primaryEffects:["firepower","actionShock"]}),incendiary:Xe("incendiary","소이탄","소이탄","일반 화상 피해",["burn"],16750927,3,0,0,1,{burn:8,burnDamage:2}),highHeat:Xe("highHeat","고열탄","고열탄","고반동 강한 화상 피해",["burn"],16737086,2,0,0,3,{rarity:"uncommon",burn:12,burnDamage:3}),lowHeat:Xe("lowHeat","저열탄","저열탄","저반동 약한 화상 피해",["burn"],16761981,2,0,0,0,{burn:4,burnDamage:1}),accelerant:Xe("accelerant","연소촉진탄","연소촉진","바로 다음 탄 화상 축적 +50% · 소수점 버림",["burn"],15382622,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"burn",mode:"percent",amount:50}}]}),ignition:Xe("ignition","점화탄","점화탄","낮은 피해, 누적 화상이 높을수록 강한 화상 피해",["burn"],16091223,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,burnScalePercent:50}),kindling:Xe("kindling","발화탄","발화탄","점화 상태 추가 피해",["burn"],16765048,3,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,ignitedBonus:3}),mimic:Xe("mimic","복사탄","복사탄","직전 탄의 계산된 주효과를 100% 복사 · 첫 발은 효과 없음",["health"],13087214,0,0,0,1,{rarity:"uncommon",rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"copyPrevious",percent:100}}]}),alternator:Xe("alternator","교차탄","교차탄","직전 탄과 다른 계열이면 화력 +4",["health"],9551836,2,0,0,1,{rules:[{layer:"ammo",condition:{type:"previousFamily",relation:"different"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),bridge:Xe("bridge","매개탄","매개탄","직전·다음 탄의 계열이 다르면 다음 탄 주효과 +50% · 소수점 버림",["health"],11385817,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"bridgeDifferent"},action:{type:"next",target:"primary",mode:"percent",amount:50}}]}),afterimage:Xe("afterimage","잔향탄","잔향탄","화력 1 + 직전 탄 주효과 50% 재발동 · 소수점 버림",["health"],11904713,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"replayPrevious",percent:50}}]}),opening:Xe("opening","초탄","초탄","첫 장전 칸이면 화력 +3",["health"],15454101,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"first"},action:{type:"self",target:"primary",mode:"add",amount:3}}]}),finisher:Xe("finisher","종결탄","종결탄","마지막 장전 칸이면 화력 +4",["health"],15314574,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"last"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),core:Xe("core","중심탄","중심탄","첫·마지막 장전 칸이 아니면 화력 +2",["health"],13551781,4,0,0,1,{rules:[{layer:"magazine",condition:{type:"interior"},action:{type:"self",target:"primary",mode:"add",amount:2}}]}),crosslink:Xe("crosslink","교차배열탄","교차배열","양옆 장전 탄의 계열이 다르면 화력 +4",["health"],9360063,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"adjacentDifferent"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),mosaic:Xe("mosaic","혼합탄","혼합탄","장전 계열 수 −1만큼 화력 증가 · 최대 +4",["health"],13673683,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"familyDiversity"},scaleBy:"extraFamilies",action:{type:"self",target:"primary",mode:"add",amount:1}}]}),focus:Xe("focus","집중탄","집중탄","모든 장전 탄이 같은 계열이면 화력 +4",["health"],11452129,2,0,0,1,{rules:[{layer:"magazine",condition:{type:"monoFamily"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),lightLoad:Xe("lightLoad","경량장전탄","경량장전","빈 칸마다 화력 +2 · 장탄수를 줄일수록 강화",["health"],12112828,4,0,0,0,{rules:[{layer:"magazine",condition:{type:"emptySlots"},scaleBy:"emptySlots",action:{type:"self",target:"primary",mode:"add",amount:2}}]}),mirror:Xe("mirror","대칭탄","대칭탄","장전 순서 반대편 탄이 같은 계열이면 화력 +3 · 자기 자신 제외",["health"],11194074,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"symmetricSame"},action:{type:"self",target:"primary",mode:"add",amount:3}}]})},Bf={muted:!1,volume:.65},U1=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:Bf.volume));class F1{context;masterGain;preferences={...Bf};active=!0;activityRevision=0;unavailable=!1;prepare(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();e&&this.resumeContext(e)}setPreferences(e){this.preferences={muted:e.muted,volume:U1(e.volume)},this.applyMasterGain()}setActive(e){this.active=e;const t=++this.activityRevision,i=this.context;i&&(e?!this.preferences.muted&&this.preferences.volume>0&&this.resumeContext(i):(this.applyMasterGain(!0),i.state==="running"&&i.suspend().then(()=>{this.active&&t!==this.activityRevision&&this.resumeContext(i)}).catch(()=>{})))}insertRound(e,t){this.tone(430+Ct[e].wound*16+t*18,.045,.045,"square"),this.tone(180,.028,.025,"triangle",.022)}magazineSeat(){this.noise(.055,.05,760),this.tone(145,.07,.08,"square"),this.tone(520,.035,.035,"triangle",.045)}magazineRelease(){this.tone(185,.04,.05,"square"),this.noise(.075,.035,620,.025)}slidePull(){this.noise(.13,.035,980),this.tone(165,.1,.04,"sawtooth")}slideRelease(){this.noise(.045,.06,1250),this.tone(245,.055,.075,"square"),this.tone(720,.025,.028,"triangle",.025)}shot(e){const t=Ct[e];this.noise(t.recoil>=3?.16:.12,t.recoil>=3?.16:.135,t.actionShock>0?1800:1250),this.tone(108-t.recoil*10,.11,.09,"sawtooth"),t.actionShock>0&&this.tone(880,.055,.025,"sine",.015)}explosion(){this.noise(.3,.18,550),this.tone(70,.24,.12,"sine")}impact(e){Ct[e].recoil>=3?(this.noise(.09,.065,2100),this.tone(285,.06,.035,"square")):this.tone(Ct[e].actionShock>0?390:310,.045,.035,"triangle")}growl(){this.tone(72,.18,.024,"sawtooth")}death(){this.noise(.24,.04,480),this.tone(105,.35,.045,"sawtooth"),this.tone(62,.42,.035,"square",.13)}getContext(){if(!(this.unavailable||typeof AudioContext>"u"))try{return this.context??=new AudioContext,this.masterGain||(this.masterGain=this.context.createGain(),this.masterGain.connect(this.context.destination)),this.applyMasterGain(!0),this.context}catch{this.unavailable=!0;return}}tone(e,t,i,s,r=0){const a=this.getPlayableContext();if(!a)return;const o=a.currentTime+r,c=a.createOscillator(),l=a.createGain();c.type=s,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(40,e*.72),o+t),l.gain.setValueAtTime(Math.max(i,.001),o),l.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(l).connect(this.masterGain),c.start(o),c.stop(o+t)}noise(e,t,i,s=0){const r=this.getPlayableContext();if(!r)return;const a=Math.max(1,Math.floor(r.sampleRate*e)),o=r.createBuffer(1,a,r.sampleRate),c=o.getChannelData(0);for(let f=0;f<a;f+=1)c[f]=(Math.random()*2-1)*Math.pow(1-f/a,2.4);const l=r.createBufferSource(),d=r.createBiquadFilter(),u=r.createGain();d.type="lowpass",d.frequency.value=i,u.gain.value=t,l.buffer=o,l.connect(d).connect(u).connect(this.masterGain),l.start(r.currentTime+s)}getPlayableContext(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();if(!(!e||e.state!=="running"))return e}applyMasterGain(e=!1){if(!this.masterGain||!this.context)return;const t=this.active&&!this.preferences.muted?this.preferences.volume:0,i=this.context.currentTime;this.masterGain.gain.cancelScheduledValues(i),e?this.masterGain.gain.setValueAtTime(t,i):this.masterGain.gain.setTargetAtTime(t,i,.025)}resumeContext(e){!this.active||this.preferences.muted||this.preferences.volume===0||e.state!=="suspended"||e.resume().then(()=>this.applyMasterGain()).catch(()=>{})}}const z1=.5,O1=2,k1={speed:1},B1=n=>Math.min(O1,Math.max(z1,Number.isFinite(n)?n:k1.speed)),gt={weaponReloadTransition:280,magazinePresent:210,roundInsert:210,roundSettle:55,magazineInspectMove:240,magazineInspectHold:560,magazineApproach:360,magazineSeat:210,magazineSeatingPause:90,slidePull:180,slideHold:65,slideRelease:135,chamberCheckMove:150,chamberCheckHold:105,chamberCheckReturn:170,roughAim:280,preciseAim:220,shotTravel:185,shotSettle:120,reacquireBase:170,reacquirePerRecoil:45,hitReaction:145,impact:170,magazineRelease:95,magazineDiscard:360,advance:600,death:650,spawn:480},mi={magazineApproachDistance:.72,slideTravel:.34,chamberCheckSlideTravel:.04,weaponRecoil:.19,cameraShake:.032,hitLean:.11},Zt={smokePoolSize:6,smokeLifetime:900,smokeInitialScale:.15,smokeExpansion:1.05,smokeInitialOpacity:.5,smokeFadeDelay:.2,smokeMuzzleOffset:.16,smokeForwardSpeed:.42,smokeUpSpeed:.38,smokeOutwardSpeed:.16,casingPoolSize:6,casingLifetime:950,casingScale:.78,casingGravity:2.8,casingUpSpeed:1.05,casingOutwardSpeed:1.2},H1={interpolationSpeed:9,tintColor:16738120,emissiveColor:16730140,maxEmissiveIntensity:1.1,stops:[[0,0,0],[25,.22,.08],[50,.4,.23],[100,.64,.56],[150,.8,1]]},V1=n=>{if(!Number.isFinite(n)||n<0)throw new Error("재조준 시간에는 0 이상의 연출 강도이 필요합니다.");return Math.round(gt.reacquireBase+n*gt.reacquirePerRecoil)},Gs={portraitMaxWidth:600,portraitMinAspectRatio:1.2,tabletPortraitMaxWidth:900,tabletLandscapeMaxWidth:1220,tabletLandscapeMinHeight:650,compactLandscapeMaxHeight:500},Hf=(n,e)=>{const t=Math.max(n,1),i=Math.max(e,1),s=t>i;return t<=Gs.portraitMaxWidth&&i/t>=Gs.portraitMinAspectRatio?"portrait":i<=Gs.compactLandscapeMaxHeight&&s?"compact-landscape":!s&&t<=Gs.tabletPortraitMaxWidth?"tablet-portrait":s&&t<=Gs.tabletLandscapeMaxWidth&&i>=Gs.tabletLandscapeMinHeight?"tablet-landscape":"desktop"},G1=()=>({width:window.visualViewport?.width??window.innerWidth,height:window.visualViewport?.height??window.innerHeight}),Vf={weaponRest:{x:.66,y:.92},weaponInsertion:{x:.65,y:.92},weaponAim:{x:.66,y:.92},magazineLoad:{x:.32,y:.92},magazineInspect:{x:.35,y:.92}},$1=(n,e,t)=>{const i=t.x*2-1,s=1-t.y*2,r=new xt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,a=r[0]-i*r[3],o=r[4]-i*r[7],c=(r[8]-i*r[11])*n.z+r[12]-i*r[15],l=r[1]-s*r[3],d=r[5]-s*r[7],u=(r[9]-s*r[11])*n.z+r[13]-s*r[15],f=a*d-l*o;return Math.abs(f)<Number.EPSILON||(n.x=(-c*d+o*u)/f,n.y=(-a*u+c*l)/f),n},W1=(n,e,t,i,s,r=Vf)=>{const a=(h,g,v,m,p)=>{const _=m.clone().multiplyScalar(v).applyQuaternion(g).add(h),y=$1(_.clone(),e,p);h.add(y.sub(_))},o=new rt().setFromEuler(new Pt(-.02,-.04,-.08)),c=new rt().setFromEuler(new Pt(-.02,-.04,-.08)),l=new rt().setFromEuler(new Pt(-.04,.02,-.12)),d=new rt().setFromEuler(new Pt(.015,-.08,.035)),u=n.pistolScale*n.insertionScaleFactor;a(n.weaponRest,o,n.pistolScale,t,r.weaponRest),a(n.weaponInsertion,c,u,t,r.weaponInsertion);let f=Oc(n.weaponAim,s);return a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),f=Oc(n.weaponAim,s),a(n.weaponAim,f,n.pistolScale,t,r.weaponAim),a(n.magazineLoad,l,n.magazineScale,i,r.magazineLoad),a(n.magazineInspect,d,n.magazineScale,i,r.magazineInspect),n},vh=(n,e,t)=>{const i=n>=900&&n<=1220&&e>=420&&e<=620,s=t??(n<=600?"portrait":i?"tablet-landscape":Hf(n,e));return s==="portrait"?{mode:s,weaponRest:new P(.5,1.65,3.72),weaponInsertion:new P(.58,1.82,3.48),weaponAim:new P(.82,1.55,3.62),magazineLoad:new P(-.56,2.08,4.04),magazineInspect:new P(-.48,2.3,3.98),pistolScale:.5,magazineScale:.72,cartridgeScale:.88,insertionScaleFactor:.85,cameraFov:48,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.55,-4.4)}:s==="tablet-portrait"?{mode:s,weaponRest:new P(.78,1.38,3.65),weaponInsertion:new P(.82,1.58,3.42),weaponAim:new P(.98,1.16,3.52),magazineLoad:new P(-.88,1.72,4.04),magazineInspect:new P(-.72,1.86,3.98),pistolScale:.68,magazineScale:.86,cartridgeScale:.96,insertionScaleFactor:.82,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.48,-4.4)}:s==="compact-landscape"?{mode:s,weaponRest:new P(1,1.12,3.65),weaponInsertion:new P(.92,1.4,3.38),weaponAim:new P(1,1.12,3.58),magazineLoad:new P(-.72,2.18,4.04),magazineInspect:new P(-.58,2.32,3.98),pistolScale:.82,magazineScale:.82,cartridgeScale:1.04,insertionScaleFactor:.78,cameraFov:46,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}:s==="tablet-landscape"?{mode:s,weaponRest:new P(1.05,.78,3.45),weaponInsertion:new P(1.18,1.12,3.22),weaponAim:new P(1.12,.84,3.4),magazineLoad:new P(-1.28,1.12,4.04),magazineInspect:new P(-1.05,1.27,3.98),pistolScale:.84,magazineScale:.92,cartridgeScale:1.04,insertionScaleFactor:.84,cameraFov:47,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.36,-4.4)}:{mode:s,weaponRest:new P(1.05,1.55,3.62),weaponInsertion:new P(.95,1.45,3.35),weaponAim:new P(1.15,.95,3.56),magazineLoad:new P(-1.08,1.5,4.04),magazineInspect:new P(-.88,1.62,3.98),pistolScale:.78,magazineScale:1,cartridgeScale:1.12,insertionScaleFactor:.85,cameraFov:43,cameraPosition:new P(0,2.15,7.6),cameraTarget:new P(0,1.4,-4.4)}},Tn=(n,e,t=e.weaponAim)=>n.set(ot.clamp(n.x,Math.min(e.weaponRest.x,t.x)-.18,Math.max(e.weaponRest.x,t.x)+.18),ot.clamp(n.y,Math.min(e.weaponRest.y,t.y)-.3,Math.max(e.weaponRest.y,t.y)+.3),ot.clamp(n.z,Math.min(e.weaponRest.z,t.z)-.35,Math.max(e.weaponRest.z,t.z)+.35)),Oc=(n,e)=>{const t=e.clone().sub(n).normalize(),i=Math.abs(t.y)>.98?new P(0,0,1):new P(0,1,0),s=t.clone().cross(i).normalize(),r=s.clone().cross(t).normalize(),a=new xt().makeBasis(t,r,s);return new rt().setFromRotationMatrix(a)},qe=(n,e,t=!0)=>{const i=new it(n,e);return i.castShadow=t,i},X1=()=>{const n=new lt;n.name="pistolRoot",n.userData.weapon="P220";const e=new Et;e.name="pistolStageAnchor",e.position.set(-.46,-.92,0),n.add(e);const t=new lt,i=new at({color:3159607,roughness:.45,metalness:.66}),s=new at({color:8687758,roughness:.27,metalness:.82}),r=new at({color:1054228,roughness:.34,metalness:.72}),a=new at({color:1185814,roughness:.87,metalness:.05}),o=qe(new ut(1.28,.24,.42),i);o.position.set(.18,.22,0),n.add(o);const c=qe(new ut(.58,.2,.38),i);c.position.set(.7,.06,0),n.add(c);for(let U=0;U<3;U+=1){const F=qe(new ut(.065,.06,.42),r);F.position.set(.54+U*.16,-.065,0),n.add(F)}const l=qe(new ut(.12,.19,.12),r);l.position.set(-.66,.53,0),l.rotation.z=-.35,n.add(l);for(const U of[-.24,.24]){const F=qe(new ut(.22,.045,.04),r);F.position.set(-.24,.25,U),n.add(F)}const d=new lt;d.name="pistolGrip",d.position.set(-.28,.08,0),d.rotation.z=-.18;const u=.98,f=qe(new ut(.48,u,.4),a);f.name="pistolGripBody",f.position.y=-.48,d.add(f);for(const U of[-.211,.211]){const F=qe(new ut(.34,.72,.025),i,!1);F.position.set(-.015,-.48,U),d.add(F);for(let O=0;O<5;O+=1){const X=qe(new ut(.26,.016,.018),r,!1);X.position.set(-.015,-.73+O*.12,U+Math.sign(U)*.018),d.add(X)}}const h=new Et;h.name="magazineSeatAnchor",h.position.set(0,.32,0),d.add(h),n.add(d);const g=qe(new Vi(.24,.035,7,18,Math.PI*1.16),i);g.position.set(.28,-.04,0),g.rotation.set(0,0,Math.PI*.95),n.add(g);const v=qe(new Vi(.095,.024,6,12,Math.PI*.72),r);v.position.set(.22,-.04,0),v.rotation.set(0,0,-.2),n.add(v);const m=new _f;m.moveTo(-.79,-.185),m.lineTo(.79,-.185),m.lineTo(.79,.09),m.lineTo(.65,.185),m.lineTo(-.69,.185),m.lineTo(-.79,.08),m.closePath();const p=new yd(m,{depth:.4,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1});p.translate(0,0,-.2);const _=qe(p,s);_.position.set(.2,.48,0),t.add(_);const y=qe(new ut(1.28,.08,.32),s);y.position.set(.07,.69,0),t.add(y);const x=qe(new ut(.46,.012,.31),r,!1);x.name="chamberWindow",x.position.set(.23,.742,.04),t.add(x);for(const U of[-.126,.206]){const F=qe(new ut(.47,.018,.018),s,!1);F.position.set(.23,.749,U),t.add(F)}const M=new Et;M.name="chamberRoundSeat",M.position.set(.23,.752,.05),n.add(M);const w=new Et;w.name="ejectionPort",w.position.set(.23,.67,.25),t.add(w);for(let U=0;U<5;U+=1){const F=qe(new ut(.025,.24,.475),r,!1);F.position.set(-.42+U*.07,.48,0),F.rotation.z=-.15,t.add(F)}const E=qe(new ut(.08,.1,.08),r);E.position.set(.88,.77,0);const R=qe(new ut(.12,.1,.26),r);R.position.set(-.53,.77,0),t.add(E,R),n.add(t);const b=qe(new sn(.095,.095,1.4,16),r);b.rotation.z=Math.PI/2,b.position.set(.36,.48,0),n.add(b);const S=qe(new Vi(.098,.026,8,16),s);S.position.set(1.01,.48,0),S.rotation.y=Math.PI/2,n.add(S);const A=new Et;A.name="muzzle",A.position.set(1.13,.48,0),n.add(A);const D={barrel:new lt,muzzle:new lt,magazine:new lt,optic:new lt,rail:new lt,grip:new lt};return D.barrel.name="attachmentSocketBarrel",D.barrel.position.set(.83,.48,0),D.muzzle.name="attachmentSocketMuzzle",D.muzzle.position.set(1.08,.48,0),D.magazine.name="attachmentSocketMagazine",D.magazine.position.set(0,-.99,0),D.optic.name="attachmentSocketOptic",D.optic.position.set(-.29,.74,0),D.rail.name="attachmentSocketRail",D.rail.position.set(.68,-.18,0),D.grip.name="attachmentSocketGrip",D.grip.position.set(0,-.48,0),n.add(D.barrel,D.muzzle,D.rail),t.add(D.optic),d.add(D.magazine,D.grip),{root:n,materials:[i,s,r,a],stageAnchor:e,grip:d,gripBody:f,slide:t,muzzle:A,magazineSeatAnchor:h,ejectionPort:w,chamberRoundSeat:M,attachmentSockets:D}},q1=n=>{const e=new lt;e.name=`attachment-${n}`;const t=Ti[n],i=t.rarity==="advanced",s=new at({color:1581088,roughness:.45,metalness:.65}),r=new at({color:8227207,roughness:.3,metalness:.8}),a=new at({color:198149,roughness:1}),o=new at({color:12446034,emissive:7646229,emissiveIntensity:.6}),c=(l,d,u,f,h,g,v=s)=>{const m=qe(new ut(l,d,u),v);return m.position.set(f,h,g),e.add(m),m};if(t.slot==="barrel"){const l=qe(new sn(.105,.105,.45,16),r);l.rotation.z=Math.PI/2,l.position.x=.15,e.add(l)}else if(t.slot==="muzzle"){const l=i?.38:.23;c(l,.26,.33,l/2,0,0,r);const d=qe(new Kr(.092,16),a);d.rotation.y=Math.PI/2,d.position.x=l+.001,e.add(d);for(let u=0;u<(i?2:1);u+=1){const f=.1+u*.16;c(.075,.015,.23,f,.133,0,a);for(const h of[-1,1])c(.075,.09,.012,f,.035,h*.17,a)}}else if(t.slot==="magazine"){const l=t.modifiers.find(f=>f.kind==="capacity"||f.kind==="openingCapacity")?.value??0,d=l>0,u=d?.32:l<0?.12:.19;if(c(.48,u,.38,0,-u/2,0,d?r:s),c(.54,.055,.42,0,-u,0),d)for(const f of[-1,1])c(.06,.17,.009,0,-.15,f*.196,a)}else if(t.slot==="optic"&&n!=="pistolScope")c(.12,.04,.17,1.17,.02,0),c(.075,.12,.09,1.17,.08,0,o);else if(n==="pistolScope"){c(.36,.055,.32,0,.025,0);for(const l of[-1,1])c(.09,.27,.038,.025,.18,l*.15,r);c(.09,.04,.34,.025,.32,0,r),c(.016,.23,.26,.025,.18,0,new at({color:7789256,transparent:!0,opacity:.36,metalness:.1,roughness:.1})),c(.08,.007,.018,.025,.19,0,o),c(.1,.09,.07,-.05,.085,.18)}else if(t.slot==="rail"){if(c(i?.44:.32,i?.23:.14,i?.31:.22,0,-.02,0),n!=="tacticalLight"&&!n.endsWith("Flashlight")){const l=qe(new Kr(.035,12),new zt({color:15880266}));l.rotation.y=Math.PI/2,l.position.set(i?.225:.165,-.04,i?.09:0),e.add(l)}if(n!=="laserSight"&&n!=="highPowerLaserSight"){const l=qe(new sn(.075,.075,.09,12),r);l.rotation.z=Math.PI/2,l.position.set(.23,-.02,-.055),e.add(l);const d=qe(new Kr(.059,12),new zt({color:15330507}));d.rotation.y=Math.PI/2,d.position.set(.28,-.02,-.055),e.add(d)}}else if(t.slot==="grip"){const l=new at({color:i?8485217:3160885,roughness:.95,metalness:0});for(const d of[-1,1]){c(.38,.77,.035,-.015,0,d*.236,l);for(let u=0;u<7;u+=1){const f=c(.29,.014,.01,-.015,-.3+u*.1,d*.26);i&&(f.rotation.z=.35,c(.29,.014,.01,-.015,-.3+u*.1,d*.263).rotation.z=-.35)}for(const u of[-.3,.3]){const f=qe(new sn(.025,.025,.015,8),r);f.rotation.x=Math.PI/2,f.position.set(-.015,u,d*.275),e.add(f)}}}return e},j1=()=>{const n=new lt;n.name="magazineRoot";const e=new Et;e.name="magazineStageAnchor",e.position.set(0,-.7,0),n.add(e);const t=new Et,i=new lt,s=[],r=new at({color:3160374,roughness:.42,metalness:.7}),a=new at({color:1120021,roughness:.5,metalness:.62}),o=new at({color:593164,roughness:.7,metalness:.45}),c=1.08,l=qe(new ut(.46,c,.34),r);l.name="magazineBody",l.position.y=-.02,n.add(l),t.name="magazineInsertAnchor",t.position.set(0,.655,0),n.add(t);const d=qe(new ut(.3,.89,.018),a,!1);d.position.set(0,-.02,.18),n.add(d);for(let m=0;m<6;m+=1){const p=.35-m*.14,_=qe(new ps(.045,.09,4,8),o,!1);_.scale.set(1,1,.22),_.position.set(0,p,.205);const y=qe(new ps(.027,.058,4,8),new at({color:16777215,roughness:.32,metalness:.2,emissive:1118481}),!1);y.scale.set(1,1,.2),y.position.set(0,p,.224),y.visible=!1,s.push(y),i.add(_,y)}const u=qe(new ut(.18,.12,.36),a);u.position.set(-.14,.58,0),u.rotation.z=-.18;const f=u.clone();f.position.x=.14,f.rotation.z=.18;const h=qe(new ut(.56,.13,.42),a);h.name="magazineBasePlate",h.position.y=-.61;const g=qe(new ut(.4,.025,.32),r,!1);g.position.y=-.69;const v=new lt;return v.name="magazineFeedEnd",v.add(u,f),n.add(i,v,h,g),{root:n,stageAnchor:e,body:l,feedEnd:v,basePlate:h,magazineInsertAnchor:t,roundDisplay:i,witnessRounds:s}},Gf=()=>{const n=new lt,e=new at({color:7374179,roughness:.94,emissive:528650}),t=new at({color:4545347,roughness:1}),i=new at({color:3163196,roughness:1}),s=new at({color:1383449,roughness:1}),r=new at({color:9612107,roughness:.8,emissive:1384454,emissiveIntensity:.2}),a=qe(new ut(.68,.38,.43),s);a.position.y=.12,n.add(a);const o=qe(new ps(.48,.78,6,10),i);o.name="body",o.position.y=.85,o.scale.set(1,1,.7),n.add(o);const c=qe(new ut(.52,.18,.025),r,!1);c.position.set(.08,.88,.36),c.rotation.z=-.15,n.add(c);const l=new lt;l.position.set(.08,1.69,.03),l.rotation.z=-.08;const d=qe(new xs(.4,1),e);d.scale.set(.86,1.08,.9),l.add(d);const u=qe(new ut(.31,.19,.31),t);u.position.set(.02,-.28,.06),l.add(u);const f=new zt({color:13303642});for(const y of[-.13,.13]){const x=qe(new xi(.035,6,5),f,!1);x.position.set(y,.06,.35),l.add(x)}n.add(l);const h=(y,x)=>{const M=new lt;M.position.set(y*(x?.5:.24),x?1.18:.04,0);const w=qe(new ps(x?.12:.16,x?.58:.68,5,7),x?e:s);w.position.y=x?-.38:-.46,w.rotation.z=x?y*.1:0,M.add(w);const E=qe(new ps(x?.105:.14,x?.52:.62,5,7),x?t:s);return E.position.set(x?y*.08:0,x?-.84:-.97,x?.12:0),E.rotation.z=x?y*-.18:0,M.add(E),M},g=h(-1,!0),v=h(1,!0);g.rotation.x=.9,v.rotation.x=1.05;const m=h(-1,!1),p=h(1,!1);n.add(g,v,m,p);const _=qe(new Vi(.58,.035,7,28),new zt({color:16738632,transparent:!0,opacity:.82}),!1);return _.name="specialThreatHalo",_.position.set(.08,1.72,-.18),_.visible=!1,n.add(_),{root:n,torso:o,head:l,leftArm:g,rightArm:v,leftLeg:m,rightLeg:p,threatHalo:_}},_h=(n,e=1)=>{const t=new lt;t.scale.setScalar(e);const i=new at({color:13215062,roughness:.32,metalness:.78}),s=Ct[n],r=new at({color:s.color,roughness:.4,metalness:.26,emissive:s.color,emissiveIntensity:s.wound>0?.15:.05}),a=qe(new sn(.055,.058,.27,10),i),o=qe(new sn(.064,.064,.025,10),i);o.position.y=-.145;const c=qe(new vd(.055,.14,10),r);c.position.y=.205,t.add(a,o,c);const l=Object.fromEntries(Object.keys(Ct).map((d,u)=>[d,u%4]));for(let d=0;d<l[n];d+=1){const u=qe(new Vi(.059,.008,5,10),r,!1);u.rotation.x=Math.PI/2,u.position.y=.09-d*.045,t.add(u)}return t.userData.ammoType=n,t},{stops:fo,interpolationSpeed:Y1,tintColor:Z1,emissiveColor:K1,maxEmissiveIntensity:J1}=H1,Q1=fo.at(-1)[0];class eM{surfaces;glow=new et(K1);target=0;displayed=0;constructor(e){this.surfaces=e.map(t=>{const{color:i,emissive:s,emissiveIntensity:r}=t,a=Math.max(i.r,i.g,i.b);return{material:t,color:i.clone(),emissive:s.clone(),emissiveIntensity:r,tint:new et(Z1).multiplyScalar(.12+a),glowStrength:.32+a}})}setHeat(e,t=!1){this.target=Math.min(e,Q1),t&&this.apply(this.target)}update(e){if(this.displayed===this.target)return;const t=ot.damp(this.displayed,this.target,Y1,e);this.apply(Math.abs(t-this.target)<.001?this.target:t)}apply(e){if(this.displayed=e,e===0){for(const{material:f,color:h,emissive:g,emissiveIntensity:v}of this.surfaces)f.color.copy(h),f.emissive.copy(g),f.emissiveIntensity=v;return}const t=fo.findIndex(f=>e<=f[0]),[i,s,r]=fo[t-1],[a,o,c]=fo[t],l=(e-i)/(a-i),d=ot.lerp(s,o,l),u=ot.lerp(r,c,l)*J1;for(const{material:f,color:h,emissive:g,emissiveIntensity:v,tint:m,glowStrength:p}of this.surfaces){f.color.copy(h).lerp(m,d);const _=u*p;f.emissive.setRGB(g.r*v+this.glow.r*_,g.g*v+this.glow.g*_,g.b*v+this.glow.b*_),f.emissiveIntensity=1}}}const tM={remnant:[5268814,12297339,12445787],pouncer:[7690060,13868402,16755801],rambeast:[5333355,12238001,7463146],burstSac:[7487812,14975586,16759366],artillery:[3624784,10136442,11990137],broodmother:[4800344,12031128,16755350],colossus:[4147788,13157283,14917202]};function nM(n,e){const t=new lt,i=[],s=[],[r,a,o]=tM[n],c=new at({color:r,roughness:.81,flatShading:!0}),l=new at({color:3355705,roughness:.9,flatShading:!0}),d=new at({color:a,roughness:.6,flatShading:!0}),u=new at({color:o,emissive:o,emissiveIntensity:.32,roughness:.53}),f=new zt({color:o}),h=new xs(1,1),g=new ut,v=[c,l,d,u,f],m=new Set([h,g]);function p(A,D,z,U,F=t){m.add(A);const O=new it(A,D);return O.position.set(...z),O.scale.set(...U),O.castShadow=!0,F.add(O),O}function _(A,D,z=c,U=t){return p(h,z,A,D,U)}function y(A,D,z,U,F,O=t){const X=new P(...A),$=new P(...D),ne=$.clone().sub(X),ce=p(new sn(U,z,ne.length(),6),F,A,[1,1,1],O);return ce.position.lerp($,.5),ce.quaternion.setFromUnitVectors(new P(0,1,0),ne.normalize()),ce}function x(A,D,z,U,F,O=0){for(const[X,$]of A.entries())for(const ne of[-1,1]){const ce=new lt;t.add(ce),i.push(ce),ce.position.set(ne*D,U,$);const ae=X%2===0?.19:-.18,J=[ne*z*.7,O-U*.32,ae],ee=[ne*z,.04-U,ae+.12];y([0,0,0],J,F,F*.7,c,ce),_(J,[F,F,F],d,ce),y(J,ee,F*.7,F*.28,l,ce),_(ee,[F*.8,.07,F*1.3],d,ce)}}function M(A,D,z){_([0,A,D],[z,z*.7,z*.88],c);for(const U of[-1,1])_([U*z*.59,A+z*.13,D+z*.7],[z*.17,.045,.05],f)}function w(A,D,z){const U=p(g,d,A,D);return U.rotation.z=z,s.push(U),U}let E=1,R=.68;if(n==="remnant"){const A=Gf();e&&A.torso.material.color.setHex(8885110),A.root.scale.setScalar(.7),A.root.position.y=.94,t.add(A.root),i.push(A.leftLeg,A.rightLeg),E=1.49,R=.51}else if(n==="pouncer"){_([0,.64,-.17],[.35,.29,.88]),_([0,.67,-.71],[.39,.37,.46]),x([-.6,.47],.19,.46,.63,.14),M(.61,.72,.3),y([0,.74,-.8],[0,.97,-1.44],.14,.025,c);for(const A of[-.48,-.18,.12])y([0,.88,A],[0,1.08,A-.16],.1,.015,d);E=.7}else if(n==="rambeast"){_([0,.92,-.33],[.57,.53,.9]),_([0,1.13,.4],[.73,.7,.65]),x([-.57,.48],.32,.39,.9,.22),M(.92,.94,.52),w([0,1.1,1.25],[.85,.56,.22],0).rotation.x=-.33;for(const A of[-1,1])w([A*.46,1.55,.45],[.42,.19,.78],-A*.38);R=.89}else if(n==="burstSac"){_([0,.91,0],[.65,.79,.61],u);for(const A of[-1,1])_([A*.44,.78,.03],[.29,.61,.44],c),_([A*.29,1.36,.19],[.18,.29,.19],d);x([-.27,.3],.26,.33,.48,.13),M(.5,.5,.25),E=.96}else if(n==="artillery"){_([0,.49,-.05],[.65,.47,.77]),x([-.42,.39],.37,.45,.49,.18);const A=new lt;A.position.set(0,.7,.13),A.rotation.x=.58,t.add(A),y([0,-.17,0],[0,.94,0],.21,.54,d,A),p(new sn(.465,.465,.024,12),l,[0,.956,0],[1,1,1],A),_([0,.974,0],[.24,.02,.24],u,A);for(const D of[-1,1])_([D*.52,.63,-.08],[.22,.26,.39],u);E=1.08,R=.9}else if(n==="broodmother"){_([0,1.29,-.3],[.63,.72,.91]),_([0,1.25,.46],[.46,.41,.59]),x([-.67,-.11,.47],.36,.79,1.3,.14,.56);for(const[A,D]of[[-.4,-.46],[.39,-.46],[0,-.83]])_([A,.91,D],[.26,.43,.27],d),_([A,.8,D+.17],[.16,.19,.12],u);M(1.08,.89,.3),E=1.37,R=1.28}else{_([0,1.53,-.16],[1.19,.79,1.42]),_([0,1.67,.62],[1.04,.82,.81]),x([-.9,-.04,.78],.69,.63,1.47,.32,.15);for(const A of[-.88,-.16,.56])for(const D of[-1,1])w([D*.78,2.01,A],[.78,.35,.58],-D*.42);w([0,2.41,-.03],[.7,.35,1.48],.02),M(1.48,1.31,.6),w([0,1.82,1.52],[.88,.35,.48],0),E=1.74,R=1.51}const b=e?.69:n==="colossus"?1.24:1;t.scale.setScalar(b);const S=new lt;return S.add(t),{root:S,rig:t,limbs:i,plates:s,organ:u,aimHeight:E*b,radius:R*b,bodyScale:b,dispose(){const A=new Set(v);S.traverse(D=>{if(D instanceof it){m.add(D.geometry);for(const z of Array.isArray(D.material)?D.material:[D.material])A.add(z)}}),m.forEach(D=>D.dispose()),A.forEach(D=>D.dispose()),S.removeFromParent()}}}const kt=-.68,$s=5,Fr=9.8,Ws=1.35;function xh(n){n.removeFromParent(),n.geometry.dispose(),n.material.dispose()}class iM{root=new lt;arena=new lt;actors=new Map;effects=[];bounds={halfWidth:8,depth:16};selected=null;fresh=!0;time=0;constructor(){this.root.add(this.arena),this.buildRange()}buildRange(){const e=new at({color:5596011,roughness:.96}),t=new at({color:4543578,roughness:.86}),i=new at({color:2700600,metalness:.38,roughness:.7}),s=new at({color:1515811,metalness:.24,roughness:.82}),r=new at({color:12295506,roughness:.9}),a=new zt({color:12442576}),o=new zt({color:16759130}),c=new ut,l=(h,g,v)=>{const m=new it(c,v);return m.position.set(...g),m.scale.set(...h),m.receiveShadow=!0,this.arena.add(m),m},d=Ws-Fr,u=(Ws+d)/2;l([35,.15,34],[0,kt-.13,u],s),l([$s*2+.26,.09,Fr+.25],[0,kt-.045,u],t);for(const h of[-1,1]){const g=h*($s+.18);l([.22,.3,Fr+.55],[g,kt+.09,u],e),l([.068,.015,Fr],[h*($s-.05),kt+.008,u],r),l([.4,4.4,15],[g+h*.58,kt+2,u-.3],e);for(let v=0;v<4;v++){const m=d+1+v*2.7;l([.23,4.5,.23],[g+h*.33,kt+2.1,m],i),l([.09,.08,1.5],[g+h*.37,kt+.62,m+.85],a)}}l([18,6.1,.36],[0,kt+2.85,d-.85],e);for(const h of[-1,1]){l([1.7,3.4,.18],[h*.88,kt+1.7,d-.6],i),l([.11,3.55,.25],[h*1.82,kt+1.75,d-.47],s);for(let g=0;g<4;g++)l([1.58,.038,.1],[h*.88,kt+.45+g*.82,d-.45],s);l([.15,.29,.13],[h*2.1,kt+2.67,d-.54],o);for(const g of[d,Ws])l([.9,.014,.12],[h*($s-.48),kt+.015,g],r)}l([4,.24,.34],[0,kt+3.52,d-.5],s),l([2.7,.075,.08],[0,kt+3.54,d-.28],a),l([18,.22,16],[0,kt+4.66,u-1.5],s);for(const h of[d-.24,u,Ws]){l([11.5,.21,.2],[0,kt+4.43,h],i);for(const g of[-1,1])l([1.35,.05,.1],[g*3.65,kt+4.3,h],a)}for(const h of[-1,1])l([3,.15,.09],[h*3.9,kt+1.03,d-.63],r),l([3.2,.54,.12],[h*3.8,kt+.59,d-.64],i);this.arena.add(new Sf(13163498,7836039,1.08));const f=new Tf(12901866,1.45);f.position.set(3.4,6,-8),this.arena.add(f)}resize(e){const t=ot.degToRad(e.fov/2),i=e.position.z-Ws,s=($s+.6)/(Math.tan(t)*e.aspect*.96);this.arena.position.z=-Math.max(0,s-i),this.arena.updateMatrixWorld(!0)}place(e){return new P(e.x*$s/this.bounds.halfWidth,kt+.016,Ws-e.z*Fr/this.bounds.depth)}sync(e,t,i){i&&(this.bounds=i),this.selected=t;const s=new Set;for(const r of e){if(r.hp<=0)continue;s.add(r.id);let a=this.actors.get(r.id);a&&(a.enemy.archetype!==r.archetype||a.death!==null)&&(this.removeActor(r.id),a=void 0);const o=this.place(r);if(a)r.hp<a.enemy.hp&&(a.hurt=1),o.equals(a.destination)||(a.origin.copy(a.model.root.position),a.destination.copy(o),a.move=0);else{const l=nM(r.archetype,!!r.ownerId||!!r.small),d=new it(new Wo(l.radius+.04,l.radius+.16,40),new zt({color:13041509,toneMapped:!1,side:kn}));d.rotation.x=-Math.PI/2,d.position.y=.014,l.root.add(d),l.root.position.copy(o),this.arena.add(l.root),a={enemy:r,model:l,ring:d,destination:o,origin:o.clone(),move:1,action:"",actionTime:0,hurt:0,death:null,birth:this.fresh?1:0,prepared:!1},this.actors.set(r.id,a)}r.prepared!==void 0&&(a.prepared=r.prepared),a.enemy={...r},a.ring.visible=r.id===t,a.model.rig.rotation.y=Math.atan2(-r.x,Math.max(.1,r.z))+(r.archetype==="remnant"?.06:.3);const c=Math.max(0,r.hp/r.maxHp);a.model.plates.forEach((l,d,u)=>{l.visible=d===0||c>.77*d/u.length})}for(const[r,a]of this.actors)s.has(r)||a.death!==null||(a.ring.visible=!1,a.death=0);this.fresh=!1,this.arena.updateMatrixWorld(!0)}target(e=this.selected){const t=e&&this.actors.get(e);return t?t.model.root.localToWorld(new P(0,t.model.aimHeight,.07)):new P(0,.65,-4)}pick(e){let t=1/0,i;for(const[s,r]of this.actors){if(r.death!==null)continue;const a=e.intersectObject(r.model.rig,!0).find(({object:o})=>o.visible);a&&a.distance<t&&(t=a.distance,i=s)}return i}addEffect(e,t,i){this.root.add(e),this.effects.push({mesh:e,age:0,duration:t,update:i}),i(0)}shot(e,t,i){const s=this.target(e),r=new it(new sn(.014,.024,1,5),new zt({color:16764791,transparent:!0,depthWrite:!1})),a=s.clone().sub(t);r.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().normalize()),r.scale.y=a.length()*.27,this.addEffect(r,.1,c=>{r.position.lerpVectors(t,s,.14+.72*c),r.material.opacity=1-c});const o=this.actors.get(e);o&&(o.hurt=1),i>0&&this.flash(s,Math.min(1.1,.32+Math.sqrt(i)*.12),16753734)}burst(e){this.flash(this.target(e),1.35,16749397)}flash(e,t,i){const s=new it(new xs(1,1),new zt({color:i,transparent:!0,wireframe:!0,depthWrite:!1}));s.position.copy(e),this.addEffect(s,.32,r=>{s.scale.setScalar(.08+t*(1-(1-r)**2)),s.material.opacity=.92*(1-r)})}action(e,t,i){const s=this.actors.get(e);if(s&&(s.action=t,s.actionTime=0,s.prepared=["prepare","brace","aim","windup"].includes(t),t==="ranged")){const r=this.target(e),a=i.clone();a.y-=.32;const o=new it(new xs(.19,1),new zt({color:13363303}));this.addEffect(o,.28,c=>{o.position.lerpVectors(r,a,c)})}}tick(e){this.time+=e;for(const[t,i]of this.actors){const{model:s,enemy:r}=i;if(i.death!==null){i.death+=e;const v=Math.min(1,i.death/.28);s.rig.rotation.z=v*.95,s.rig.scale.setScalar(s.bodyScale*(1-v**2)),v>=1&&this.removeActor(t);continue}i.move=Math.min(1,i.move+e*3.6),i.actionTime=Math.min(1,i.actionTime+e*3.1),i.hurt=Math.max(0,i.hurt-e*5.5),i.birth=Math.min(1,i.birth+e*4),s.root.position.lerpVectors(i.origin,i.destination,ot.smoothstep(i.move,0,1));const a=Math.sin(this.time*3+r.z)*.018,o=Math.sin(i.move*Math.PI),c=Math.sin(i.actionTime*Math.PI),l=i.action==="leap"?o*.62:0,d=Math.sin(i.hurt*Math.PI),u=i.prepared&&["pouncer","rambeast","colossus"].includes(r.archetype),f=r.archetype==="colossus"?(1-r.hp/r.maxHp)*.065:0;s.rig.position.y=Math.abs(a)+l,s.rig.rotation.x=d*-.13+(u?.13:0)+f,(i.action==="charge"||i.action==="heavyAdvance")&&(s.rig.rotation.x+=o*.17),r.archetype==="artillery"&&i.prepared&&(s.rig.rotation.x-=.23),s.rig.rotation.z=d*.055;const h=s.bodyScale*(.56+.44*i.birth);s.rig.scale.set(h,h*(1+a-(u?.22:0)+(i.action==="summon"?.17*c:0)),h);const g=o*.18+.016;s.limbs.forEach((v,m)=>{v.rotation.x=Math.sin(this.time*6.8+m*2.32)*g}),s.organ.emissiveIntensity=i.prepared?.8+Math.sin(this.time*6)*.35:.34+d}for(let t=this.effects.length-1;t>=0;t--){const i=this.effects[t];i.age+=e,i.age>=i.duration?(xh(i.mesh),this.effects.splice(t,1)):i.update(i.age/i.duration)}}removeActor(e){this.actors.get(e)?.model.dispose(),this.actors.delete(e)}reset(){this.actors.forEach((e,t)=>this.removeActor(t)),this.effects.forEach(e=>xh(e.mesh)),this.effects.length=0,this.fresh=!0,this.selected=null,this.bounds={halfWidth:8,depth:16}}}class $f{constructor(e){this.host=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setClearColor(527370,1),this.renderer.outputColorSpace=_n,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=$h,this.renderer.domElement.setAttribute("aria-label","다가오는 감염체와 장전 동작을 보여 주는 3D 전투 화면"),this.host.append(this.renderer.domElement),this.renderer.domElement.addEventListener("pointerup",this.pickEnemy),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.scene.fog=new To(725262,.044),this.buildEnvironment(),this.buildActors(),this.buildShotEffectPools(),this.presentationDebug&&this.buildPresentationDebug(),this.resize(),window.addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",this.handleVisibilityChange),window.addEventListener("blur",this.handleBlur),window.addEventListener("focus",this.handleFocus),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(this.host)),this.audio.setActive(!this.paused),this.tick()}host;scene=new Y0;legacyFloor=new lt;labArena;camera=new xn(43,1,.1,100);renderer=new w1({antialias:!0,alpha:!1,powerPreference:"high-performance"});clock=new Og;audio=new F1;enemyActors=[0,1].map(()=>({id:"",model:Gf(),targetZ:-6.1,fallen:!1,special:!1,x:0,posture:""}));firingStance="hip";holdingAim=!1;actorIndex=0;get actor(){return this.enemyActors[this.actorIndex]}get zombieModel(){return this.actor.model}get zombieTargetZ(){return this.actor.targetZ}set zombieTargetZ(e){this.actor.targetZ=e}get zombieFallen(){return this.actor.fallen}set zombieFallen(e){this.actor.fallen=e}get specialThreat(){return this.actor.special}set specialThreat(e){this.actor.special=e}onSelectTarget;pistolModel=X1();weaponHeatVisual=new eM(this.pistolModel.materials);magazineModel=j1();muzzleFlash=new Nl(16757578,0,7);cartridges=[];muzzleSmokePool=[];casingPool=[];attachmentVisuals={};attachmentVisualIds={};presentationDebug=new URLSearchParams(window.location.search).get("presentationDebug")==="1";debugBounds={grip:new On,magazineBody:new On,magazineFull:new On,magazineBase:new On,magazineFeed:new On};debugSmokeMarkers=[];debugOverlay;presentationState="대기";lastMagazineDiagnostic="아직 착좌하지 않음";lastSmokeDiagnostic="아직 발사하지 않음";magazineParentingDiagnostic="부모 전환 전";seatedMagazineLocalMatrix;layout=vh(1280,720);baseAimQuaternion=new rt;baseWeaponPosition=new P;elapsed=0;paused=document.hidden;windowBlurred=!1;animationInProgress=!1;resizeObserver;animationFrame=0;prototypeFlash=0;prototypeHeavyKick=!1;shotEffectSequence=0;playbackSpeed=1;firingSpeed=1;destroyed=!1;chamberCheckCleanup;destroy(){this.destroyed=!0,this.labArena?.reset(),this.chamberCheckCleanup?.(),cancelAnimationFrame(this.animationFrame),window.removeEventListener("resize",this.resize),window.visualViewport?.removeEventListener("resize",this.resize),document.removeEventListener("visibilitychange",this.handleVisibilityChange),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("focus",this.handleFocus),this.resizeObserver?.disconnect(),this.renderer.domElement.removeEventListener("pointerup",this.pickEnemy),this.debugOverlay?.remove(),this.audio.setActive(!1),this.scene.traverse(e=>{if(!(e instanceof it))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),this.renderer.dispose()}setAudioPreferences(e){this.audio.setPreferences(e)}setPlaybackSpeed(e){this.playbackSpeed=B1(e)}setExploring(e){for(const t of this.enemyActors)t.model.root.visible=!e&&!!t.id;this.pistolModel.root.visible=!e,this.magazineModel.root.visible=!e}isDestroyed(){return this.destroyed}setLabRounds(e){this.magazineModel.witnessRounds.forEach((t,i)=>{t.visible=i<e})}setAttachments(e,t){for(const s of Object.keys(this.pistolModel.attachmentSockets)){const r=s==="magazine"&&e.magazine==="openingExtendedMagazine"&&t===4?void 0:e[s],a=this.attachmentVisuals[s];if(this.attachmentVisualIds[s]!==r&&(a&&this.disposeObject(a),delete this.attachmentVisuals[s],delete this.attachmentVisualIds[s],r)){const o=q1(r);s==="magazine"?(o.position.y=-.675,this.magazineModel.root.add(o)):this.pistolModel.attachmentSockets[s].add(o),this.attachmentVisuals[s]=o,this.attachmentVisualIds[s]=r}}const i=e.muzzle;this.pistolModel.muzzle.position.x=1.13+(i==="compensator"?.23:i?.38:0)}wait(e){return this.tween(e,()=>{})}setTestDistance(e,t){const i=2+5*Math.log2(1+e);t&&this.resetZombie(i),this.setZombie(i,1,1),this.aimPistolAtTarget(this.getZombieTarget())}setWeaponHeat(e,t=!1){this.weaponHeatVisual.setHeat(e,t)}resetTestScene(e){this.resetTestEffects(),this.setTestDistance(e,!0)}resetTestEffects(){this.prototypeFlash=0,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0;for(const e of[...this.muzzleSmokePool,...this.casingPool])e.active=!1,e.root.visible=!1;this.presentationState="탄창 편집"}showTestShot(e,t=!1,i=0){this.showGunFlash(e,this.getZombieTarget(),t),i>0&&this.animateExplosion(this.getZombieTarget(),i)}showGunFlash(e,t,i){this.presentationState=e,this.aimPistolAtTarget(t),this.prototypeFlash=.14,this.prototypeHeavyKick=i,this.muzzleFlash.intensity=8,this.spawnMuzzleSmoke(),this.ejectShellCasing()}getLabArena(){if(!this.labArena){this.labArena=new iM,this.legacyFloor.visible=!1;for(const e of this.enemyActors)e.model.root.visible=!1;this.scene.add(this.labArena.root),this.scene.fog=new To(1450017,.027),this.renderer.setClearColor(1450017,1),this.resize()}return this.labArena}resetLabScene(){this.setLabRounds(0),this.getLabArena().reset(),this.resetTestEffects(),this.resetWeaponPose(),this.setWeaponHeat(0,!0)}setLabEnemies(e,t,i){const s=this.getLabArena();s.sync(e,t,i),t&&this.prototypeFlash<=0&&this.aimPistolAtTarget(s.target(t))}showLabShot(e,t,i=!1,s=0){const r=this.getLabArena();this.showGunFlash(t,r.target(e),i),r.shot(e,this.pistolModel.muzzle.getWorldPosition(new P),s)}showLabAction(e,t){this.labArena?.action(e,t,this.camera.position)}showLabBurst(e){this.labArena?.burst(e)}showTestVictory(){this.zombieFallen=!0,this.zombieModel.root.rotation.z=1.38,this.zombieModel.root.position.y=-.78}setZombie(e,t,i,s="normal",r=!1){this.zombieTargetZ=1.1-e*.72;const a=1+Math.min(i-1,10)*.025;this.zombieModel.root.scale.setScalar(a);const o=this.zombieModel.torso.material,c={contaminator:6771775,groundshaker:5983042,screecher:4018785,shieldCharger:4348268,frenzied:7356985,disruptor:5849966};o.color.setHex(c[s]??3163196),o.emissive.setHex(r?16734986:t<.35?3346701:528650),o.emissiveIntensity=r?.75:.32,this.specialThreat=!!c[s],this.zombieModel.threatHalo.visible=this.specialThreat,this.zombieModel.threatHalo.material.color.setHex(s==="contaminator"?10211914:s==="groundshaker"?16747084:6932479)}setEnemies(e,t,i){for(const[s,r]of this.enemyActors.entries()){const a=e.find(c=>c.lane===s);if(r.model.root.visible=!!a,!a)continue;this.actorIndex=s,r.id!==a.id&&this.resetZombie(a.state.distance),r.id=a.id,this.setZombie(a.state.distance,a.state.hp/a.state.maxHp,1,a.state.type,a.state.ignitedActions>0);const o=D1(a.state);r.posture=a.state.behavior?.phase??"",o&&r.model.threatHalo.material.color.setHex(o.color),r.model.torso.rotation.x=r.posture==="guard"?-.1:r.posture==="windup"?.14:r.posture==="recovery"?.08:0,r.x=i?(s===0?-1:1)*(.78+a.state.distance*.075):0,r.model.root.position.x=r.x,r.model.threatHalo.visible=i&&a.id===t||r.special,i&&a.id===t&&!o&&r.model.threatHalo.material.color.setHex(13172557)}this.actorIndex=Math.max(0,this.enemyActors.findIndex(s=>s.id===t)),this.holdingAim&&!this.animationInProgress&&this.aimPistolAtTarget(this.getZombieTarget())}pickEnemy=e=>{const t=this.renderer.domElement.getBoundingClientRect(),i=new be((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),s=new kg;if(s.setFromCamera(i,this.camera),this.labArena){const a=this.labArena.pick(s);a&&this.onSelectTarget?.(a);return}const r=this.enemyActors.filter(a=>a.model.root.visible).map(a=>({actor:a,hit:s.intersectObject(a.model.root,!0)[0]})).filter(a=>a.hit).sort((a,o)=>a.hit.distance-o.hit.distance);r[0]&&this.onSelectTarget?.(r[0].actor.id)};async animateEnemyAdvance(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateAdvance(t)}finally{this.actorIndex=i}}}async animateEnemySpawn(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateSpawn(t)}finally{this.actorIndex=i}}}setQuickFiring(e){this.firingSpeed=e?2:1}async animateLoading(e,t=!1){if(this.holdingAim=!1,t){this.audio.prepare(),this.clearCartridges(),this.resetWeaponPose(),this.resetCameraPose(),this.setMagazineRounds(e),this.magazineModel.root.visible=!0,this.magazineModel.roundDisplay.visible=!1,this.attachMagazineAtSeat(),this.aimPistolAtTarget(this.getZombieTarget()),this.animationInProgress=!1,this.presentationState="사격 준비";return}this.presentationState="탄약 삽입",this.animationInProgress=!0,this.audio.prepare(),await this.animateWeaponToReloadPose(),this.clearCartridges();const i=this.magazineModel.root;i.parent!==this.scene&&this.scene.attach(i),this.magazineModel.roundDisplay.visible=!0,this.setMagazineRounds([]),i.visible=!0,await this.animateMagazinePresentation();for(let h=0;h<e.length;h+=1){const g=e[h];if(!g)continue;const v=_h(g,this.layout.cartridgeScale);v.position.copy(this.layout.magazineLoad).add(new P(.16,.98,.02)),v.rotation.z=-.04,this.scene.add(v),this.cartridges.push(v),await this.gunTween(gt.roundInsert,m=>{const p=this.easeOutBack(m);v.position.y=ot.lerp(this.layout.magazineLoad.y+.98,this.layout.magazineLoad.y+.49,p),v.position.x=ot.lerp(this.layout.magazineLoad.x+.16,this.layout.magazineLoad.x+.02,p),v.rotation.z=ot.lerp(-.04,-.12,p),this.camera.position.y=this.layout.cameraPosition.y-Math.sin(m*Math.PI)*.018}),this.audio.insertRound(g,h),await this.gunWait(gt.roundSettle),v.visible=!1,this.setMagazineRounds(e.slice(0,h+1))}this.camera.position.y=this.layout.cameraPosition.y;const s=i.position.clone();await this.gunTween(gt.magazineInspectMove,h=>{const g=this.easeInOut(h);i.position.lerpVectors(s,this.layout.magazineInspect,g),i.rotation.set(ot.lerp(-.04,.015,g),ot.lerp(.02,-.08,g),ot.lerp(-.12,.035,g))}),await this.gunTween(gt.magazineInspectHold,h=>{this.presentationState="탄창 확인",i.rotation.y=-.08+Math.sin(h*Math.PI)*.11,i.position.y=this.layout.magazineInspect.y+Math.sin(h*Math.PI)*.025});const r=i.position.clone(),a=i.quaternion.clone(),o=this.pistolModel.root.position.clone(),c=this.pistolModel.root.quaternion.clone(),l=new rt().setFromEuler(new Pt(-.02,-.04,-.08)),d=i.scale.x,u=this.layout.pistolScale*this.layout.insertionScaleFactor;if(await this.gunTween(gt.magazineApproach,h=>{this.presentationState="탄창 접근";const g=this.easeInOut(h);this.pistolModel.root.position.lerpVectors(o,this.layout.weaponInsertion,g),Tn(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.slerpQuaternions(c,l,g),this.pistolModel.root.scale.setScalar(ot.lerp(this.layout.pistolScale,u,g)),this.pistolModel.root.updateMatrixWorld(!0);const v=this.getMagazineInsertionPose(mi.magazineApproachDistance,u);i.position.lerpVectors(r,v.position,g),i.quaternion.slerpQuaternions(a,v.quaternion,g),i.scale.setScalar(ot.lerp(d,u,g))}),this.magazineModel.roundDisplay.visible=!1,await this.gunTween(gt.magazineSeat,h=>{this.presentationState="탄창 착좌",this.pistolModel.root.position.y=this.layout.weaponInsertion.y+Math.sin(h*Math.PI)*.035,Tn(this.pistolModel.root.position,this.layout),this.pistolModel.root.updateMatrixWorld(!0);const g=this.getMagazineInsertionPose(ot.lerp(mi.magazineApproachDistance,0,this.easeOutBack(h)),u);i.position.copy(g.position),i.quaternion.copy(g.quaternion)}),this.attachMagazineAtSeat(),this.magazineModel.roundDisplay.visible=!1,!this.isMagazineSeated())throw new Error("탄창이 실제 착좌 기준점에 도달하지 못했습니다.");this.presentationState="탄창 착좌 완료",this.captureMagazineDiagnostic(),this.audio.magazineSeat(),this.presentationDebug&&await this.wait(800),await this.gunWait(gt.magazineSeatingPause),await this.animateChamber();const f=e[0];if(!f)throw new Error("약실 확인에 사용할 탄약이 없습니다.");await this.animateChamberCheck(f),!this.destroyed&&(this.captureMagazineDiagnostic(),await this.animateAimSequence(u),this.clearCartridges(),this.animationInProgress=!1,this.presentationState="사격 준비")}async animateShot(e,t=0){this.presentationState=`발사 · ${Ct[e].name}`,this.animationInProgress=!0;const i=Ct[e],s=this.getZombieTarget();this.aimPistolAtTarget(s),this.pistolModel.root.updateMatrixWorld(!0);const r=this.createProjectile(e),a=new P;this.pistolModel.muzzle.getWorldPosition(a),r.position.copy(a),this.scene.add(r),this.muzzleFlash.color.setHex(i.color),this.muzzleFlash.intensity=Ct[e].recoil>=3?10:7.5,this.spawnMuzzleSmoke(),this.ejectShellCasing(),this.audio.shot(e);const o=mi.slideTravel*(Ct[e].recoil>=3?1.12:1);await this.gunTween(gt.shotTravel,d=>{const u=Math.min(d*1.55,1);r.position.lerpVectors(a,s,u*u),this.pistolModel.slide.position.x=-o*Math.sin(Math.min(d*2.2,1)*Math.PI);const f=Math.sin(Math.min(d*1.7,1)*Math.PI),h=new rt().setFromAxisAngle(new P(0,0,1),mi.weaponRecoil*f),g=new P(1,0,0).applyQuaternion(this.baseAimQuaternion);this.pistolModel.root.quaternion.copy(this.baseAimQuaternion).multiply(h),this.pistolModel.root.position.copy(this.baseWeaponPosition).addScaledVector(g,-.075*f),Tn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.camera.position.x=Math.sin(d*Math.PI*7)*mi.cameraShake*(1-d),this.muzzleFlash.intensity=8*Math.max(0,1-d*4)}),this.disposeObject(r),this.audio.impact(e),t>0&&this.audio.explosion(),await Promise.all([this.animateImpact(e,s),this.animateHitReaction(e),...t>0?[this.animateExplosion(s,t)]:[]]);const c=this.pistolModel.root.position.clone(),l=this.pistolModel.root.quaternion.clone();await this.gunTween(gt.shotSettle,d=>{const u=this.easeInOut(d);this.pistolModel.root.position.lerpVectors(c,this.baseWeaponPosition,u),Tn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(l,this.baseAimQuaternion,u)}),this.camera.position.x=this.layout.cameraPosition.x,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0,this.animationInProgress=!1,this.presentationState="발사 후 연기 잔류"}async animateMagazineDiscard(){this.holdingAim=!1,this.presentationState="탄창 배출",this.animationInProgress=!0;const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0),e.parent!==this.scene&&this.scene.attach(e),this.magazineModel.roundDisplay.visible=!1;const t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=t.clone().add(new P(-.04,-.18,.12)),a=i.clone().multiply(new rt().setFromEuler(new Pt(.06,.02,-.08)));this.audio.magazineRelease(),await this.gunTween(gt.magazineRelease,l=>{const d=this.easeInOut(l);e.position.lerpVectors(t,r,d),e.quaternion.slerpQuaternions(i,a,d)}),this.presentationState="탄창 폐기";const o=r.clone().add(new P(-.72,-.82,.62)),c=a.clone().multiply(new rt().setFromEuler(new Pt(1.35,-.28,-.72)));await this.gunTween(gt.magazineDiscard,l=>{const d=l*l;e.position.lerpVectors(r,o,d),e.quaternion.slerpQuaternions(a,c,l),e.scale.setScalar(ot.lerp(s,s*.9,l))}),e.visible=!1,e.position.copy(this.layout.magazineLoad),e.rotation.set(-.04,.02,-.12),e.scale.setScalar(this.layout.magazineScale),this.setMagazineRounds([]),await this.animateWeaponToReloadPose(),this.animationInProgress=!1,this.presentationState="탄창 폐기 완료"}async animateAdvance(e){this.audio.growl(),await this.animateDistanceChange(e)}async animateDistanceChange(e){const t=this.zombieModel.root.position.z,i=1.1-e*.72;await this.tween(gt.advance,s=>{this.zombieModel.root.position.z=ot.lerp(t,i,this.easeInOut(s)),this.zombieModel.root.position.x=this.actor.x+Math.sin(s*Math.PI*4)*.07}),this.zombieModel.root.position.x=this.actor.x,this.zombieTargetZ=i}async animateReacquisition(e,t=1){this.presentationState="재조준",this.animationInProgress=!0;const i=(e?1:.25)*t,s=this.baseWeaponPosition.clone(),r=s.clone().add(new P(-.025-i*.025,.015,0)),a=this.baseAimQuaternion.clone().multiply(new rt().setFromAxisAngle(new P(0,0,1),mi.weaponRecoil*(.18+i*.22))),o=V1(e?2:0);this.pistolModel.root.position.copy(r),this.pistolModel.root.quaternion.copy(a),await this.gunTween(o,c=>{const l=this.easeInOut(c);this.pistolModel.root.position.lerpVectors(r,s,l),Tn(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(a,this.baseAimQuaternion,l)}),this.animationInProgress=!1,this.presentationState="재조준 완료"}async animateDeath(){this.zombieFallen=!0,this.audio.death(),await this.tween(gt.death,e=>{const t=this.easeInOut(e);this.zombieModel.root.rotation.z=t*1.38,this.zombieModel.root.rotation.x=t*-.25,this.zombieModel.root.position.y=-t*.78,this.zombieModel.leftArm.rotation.x=.9-t*.8,this.zombieModel.rightArm.rotation.x=1.05-t*1.05})}async animateSpawn(e){this.zombieFallen=!0;const t=this.zombieModel.root;t.visible=!0,t.rotation.set(0,0,0),t.position.set(this.actor.x,-.9,1.1-e*.72),await this.tween(gt.spawn,i=>{t.position.y=ot.lerp(-.9,0,this.easeOutBack(i))}),this.zombieTargetZ=t.position.z,this.zombieFallen=!1}resetZombie(e){this.zombieTargetZ=1.1-e*.72,this.zombieFallen=!1,this.zombieModel.root.visible=!0,this.zombieModel.root.rotation.set(0,0,0),this.zombieModel.root.position.set(0,0,this.zombieTargetZ),this.zombieModel.leftArm.rotation.x=.9,this.zombieModel.rightArm.rotation.x=1.05}buildActors(){for(const t of this.enemyActors)t.model.root.position.z=t.targetZ,t.model.root.visible=!1,this.scene.add(t.model.root);this.pistolModel.root.position.copy(this.layout.weaponRest),this.pistolModel.root.rotation.set(-.02,-.04,-.08);const e=new Nl(14741223,2.2,4.5);e.position.set(.2,1.25,1.2),this.pistolModel.root.add(e),this.muzzleFlash.position.set(0,0,0),this.pistolModel.muzzle.add(this.muzzleFlash),this.scene.add(this.pistolModel.root),this.scene.add(this.magazineModel.root),this.attachMagazineAtSeat()}buildEnvironment(){this.scene.add(this.legacyFloor),this.scene.add(new Sf(10401701,526856,1.3));const e=new Tf(14155745,2.35);e.position.set(-3,7,4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const t=new Nl(9240402,1.5,16);t.position.set(2.5,1.8,-5),this.scene.add(t);const i=new at({color:1054483,roughness:.95,metalness:.05}),s=new it(new ms(28,35),i);s.rotation.x=-Math.PI/2,s.position.set(0,-.9,-5),s.receiveShadow=!0,this.legacyFloor.add(s);const r=new zt({color:2372907,transparent:!0,opacity:.68});for(let l=0;l<8;l+=1){const d=new it(new ms(.025,18),r);d.rotation.x=-Math.PI/2,d.position.set((l-3.5)*1.4,-.892,-6),this.legacyFloor.add(d)}for(let l=0;l<12;l+=1){const d=new it(new ms(12,.018),r);d.rotation.x=-Math.PI/2,d.position.set(0,-.89,2-l*1.5),this.legacyFloor.add(d)}const a=new at({color:1054740,roughness:1}),o=new it(new ut(.3,5,24),a);o.position.set(-5.6,1.4,-5);const c=o.clone();c.position.x=5.6,this.legacyFloor.add(o,c)}async animateChamber(){const e=this.pistolModel.slide;this.presentationState="슬라이드 후퇴",this.audio.slidePull(),await this.gunTween(gt.slidePull,t=>{e.position.x=ot.lerp(0,-.34,this.easeInOut(t))}),await this.gunWait(gt.slideHold),this.presentationState="슬라이드 후방 정지",this.audio.slideRelease(),this.presentationState="슬라이드 전진",await this.gunTween(gt.slideRelease,t=>{e.position.x=ot.lerp(-.34,0,this.easeOutBack(t))}),e.position.x=0}async animateChamberCheck(e){const t=this.pistolModel.root,i=this.pistolModel.slide,s=t.position.clone(),r=t.quaternion.clone(),a=t.scale.clone(),o=i.position.clone(),c=this.camera.position.clone(),l=this.camera.quaternion.clone(),d=s.clone().add(new P(this.layout.mode==="portrait"?-.16:-.18,this.layout.mode==="portrait"?.18:.16,this.layout.mode==="portrait"?.72:.34));Tn(d,this.layout);const u=r.clone().multiply(new rt().setFromEuler(new Pt(.32,-.065,.045))),f=_h(e,.62);f.name="chamberedRoundInspection",f.rotation.z=-Math.PI/2,this.pistolModel.chamberRoundSeat.add(f);let h=!1;const g=()=>{h||(h=!0,t.position.copy(s),t.quaternion.copy(r),t.scale.copy(a),i.position.copy(o),this.camera.position.copy(c),this.camera.quaternion.copy(l),this.disposeObject(f),this.chamberCheckCleanup===g&&(this.chamberCheckCleanup=void 0))};this.chamberCheckCleanup=g;try{if(this.presentationState="약실 확인",await this.gunTween(gt.chamberCheckMove,v=>{if(h)return;const m=this.easeInOut(v);t.position.lerpVectors(s,d,m),t.quaternion.slerpQuaternions(r,u,m),i.position.x=ot.lerp(o.x,-mi.chamberCheckSlideTravel,m)}),h||(await this.gunWait(gt.chamberCheckHold),h))return;await this.gunTween(gt.chamberCheckReturn,v=>{if(h)return;const m=this.easeInOut(v);t.position.lerpVectors(d,s,m),t.quaternion.slerpQuaternions(u,r,m),i.position.x=ot.lerp(-mi.chamberCheckSlideTravel,o.x,m)})}finally{g()}}resetCameraPose(){this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget)}async animateMagazinePresentation(){const e=this.magazineModel.root,t=this.layout.magazineLoad.clone(),i=t.clone().add(new P(-.32,-.78,.16)),s=new rt().setFromEuler(new Pt(-.04,.02,-.12)),r=s.clone().multiply(new rt().setFromEuler(new Pt(-.08,.08,-.24)));e.position.copy(i),e.quaternion.copy(r),e.scale.setScalar(this.layout.magazineScale*.9),this.presentationState="탄창 꺼내기",await this.gunTween(gt.magazinePresent,a=>{const o=this.easeOutBack(a);e.position.lerpVectors(i,t,o),e.quaternion.slerpQuaternions(r,s,o),e.scale.setScalar(ot.lerp(this.layout.magazineScale*.9,this.layout.magazineScale,o))}),e.position.copy(t),e.quaternion.copy(s),e.scale.setScalar(this.layout.magazineScale)}async animateAimSequence(e){const t=this.pistolModel.root,i=t.position.clone(),s=t.quaternion.clone(),r=t.scale.x,a=this.getZombieTarget();t.scale.setScalar(this.layout.pistolScale),this.aimPistolAtTarget(a);const o=this.baseWeaponPosition.clone(),c=this.baseAimQuaternion.clone();t.position.copy(i),t.quaternion.copy(s),t.scale.setScalar(r);const l=o.clone().add(new P(-.09,.075,.035));Tn(l,this.layout,this.baseWeaponPosition);const d=c.clone().multiply(new rt().setFromEuler(new Pt(0,-.025,.055)));this.presentationState="대략 조준",await this.gunTween(gt.roughAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(i,l,f),Tn(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(s,d,f),t.scale.setScalar(ot.lerp(e,this.layout.pistolScale,f)),this.camera.position.copy(this.layout.cameraPosition).add(new P(-.025*Math.sin(f*Math.PI),.014*Math.sin(f*Math.PI),-.035*Math.sin(f*Math.PI))),this.camera.lookAt(this.layout.cameraTarget)}),this.presentationState="정밀 조준",await this.gunTween(gt.preciseAim,u=>{const f=this.easeInOut(u);t.position.lerpVectors(l,o,f),Tn(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(d,c,f);const h=1-f;this.camera.position.copy(this.layout.cameraPosition).add(new P(-.018*h,.008*h,-.025*h)),this.camera.lookAt(this.layout.cameraTarget)}),this.aimPistolAtTarget(a),this.resetCameraPose()}buildShotEffectPools(){for(let e=0;e<Zt.smokePoolSize;e+=1){const t=new lt;t.name=`muzzleSmoke${e}`;const i=new xi(1,6,5),s=new zt({color:14870756,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),r=[new P(0,0,0),new P(.62,.35,.28),new P(1.05,.8,-.24)];for(let a=0;a<r.length;a+=1){const o=new it(i,s);o.renderOrder=20,o.position.copy(r[a]??new P),o.scale.setScalar(1-a*.18),t.add(o)}t.visible=!1,this.scene.add(t),this.muzzleSmokePool.push({root:t,material:s,velocity:new P,age:0,baseScale:1,active:!1})}for(let e=0;e<Zt.casingPoolSize;e+=1){const t=new lt,i=new at({color:13082699,roughness:.3,metalness:.82,transparent:!0}),s=new at({color:3747096,roughness:.48,metalness:.45,transparent:!0}),r=new it(new sn(.043,.048,.18,8),i),a=new it(new sn(.054,.054,.018,8),i),o=new it(new sn(.034,.034,.006,8),s);a.position.y=-.096,o.position.y=.093,r.castShadow=!0,a.castShadow=!0,t.add(r,a,o),t.visible=!1,this.scene.add(t),this.casingPool.push({root:t,materials:[i,s],velocity:new P,angularVelocity:new P,age:0,active:!1})}}buildPresentationDebug(){const e=document.createElement("pre");e.className="presentation-debug",e.dataset.testid="presentation-debug",e.setAttribute("aria-label","프레젠테이션 진단 정보"),this.host.append(e),this.debugOverlay=e;const t=(s,r,a)=>{const o=new zt({color:a,depthTest:!1,toneMapped:!1}),c=new it(r,o);c.userData.presentationDebug=!0,c.renderOrder=1e3,s.add(c)};t(this.pistolModel.magazineSeatAnchor,new Vi(.085,.018,8,20),65365),t(this.magazineModel.magazineInsertAnchor,new Md(.055),16719925),t(this.pistolModel.muzzle,new xi(.052,10,8),65535),t(this.pistolModel.ejectionPort,new ut(.085,.085,.085),16776960),t(this.pistolModel.root,new Hg(.25).geometry,16777215),t(this.magazineModel.root,new xs(.048,0),16743167);const i=[65365,16719925,16743167,5609983,16750848];Object.values(this.debugBounds).forEach((s,r)=>{const a=new Bg(s,i[r]??16777215);a.userData.presentationDebug=!0,a.renderOrder=999;const o=a.material;o.depthTest=!1,o.transparent=!0,o.opacity=.82,this.scene.add(a)});for(let s=0;s<this.muzzleSmokePool.length;s+=1){const r=new it(new xi(.07,8,6),new zt({color:16711935,depthTest:!1,toneMapped:!1}));r.name=`smokeDebugMarker${s}`,r.userData.presentationDebug=!0,r.visible=!1,r.renderOrder=1001,this.scene.add(r),this.debugSmokeMarkers.push(r)}}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}isDescendantOf(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parent}return!1}measureVisibleBounds(e,t){this.scene.updateMatrixWorld(!0);const i=new On().makeEmpty(),s=t?t.matrixWorld.clone().invert():void 0;return e.traverse(r=>{if(!(r instanceof it)||r.userData.presentationDebug||!this.isEffectivelyVisible(r))return;r.geometry.computeBoundingBox();const a=r.geometry.boundingBox;if(a)for(const o of[a.min.x,a.max.x])for(const c of[a.min.y,a.max.y])for(const l of[a.min.z,a.max.z]){const d=new P(o,c,l).applyMatrix4(r.matrixWorld);s&&d.applyMatrix4(s),i.expandByPoint(d)}}),i}formatVector(e){return`${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)}`}formatBounds(e){return e.isEmpty()?"표시 안 됨":`X[${e.min.x.toFixed(3)}, ${e.max.x.toFixed(3)}] Y[${e.min.y.toFixed(3)}, ${e.max.y.toFixed(3)}] Z[${e.min.z.toFixed(3)}, ${e.max.z.toFixed(3)}]`}captureMagazineDiagnostic(){const e=this.measureVisibleBounds(this.pistolModel.gripBody,this.pistolModel.grip),t=this.measureVisibleBounds(this.magazineModel.body,this.pistolModel.grip),i=this.measureVisibleBounds(this.magazineModel.root,this.pistolModel.grip),s=this.measureVisibleBounds(this.magazineModel.basePlate,this.pistolModel.grip),r=this.measureVisibleBounds(this.magazineModel.feedEnd,this.pistolModel.grip),a=Math.max(0,e.min.y-t.min.y),o=t.getCenter(new P).x-e.getCenter(new P).x,c=t.getCenter(new P).z-e.getCenter(new P).z,l=[];this.scene.traverse(d=>{d.name==="magazineRoot"&&l.push(d)}),this.lastMagazineDiagnostic=[`손잡이 축 손잡이 ${this.formatBounds(e)}`,`손잡이 축 탄창 몸체 ${this.formatBounds(t)}`,`손잡이 축 탄창 전체 ${this.formatBounds(i)}`,`손잡이 축 바닥판 ${this.formatBounds(s)}`,`손잡이 축 급탄부 ${this.formatBounds(r)}`,`몸체 하단 돌출 ${a.toFixed(4)} · 중심 X/Z 오차 ${o.toFixed(4)}/${c.toFixed(4)}`,`${this.magazineParentingDiagnostic} · 슬라이드 중 상대 변형 ${this.getSeatedMagazineLocalDrift()}`,`월드 손잡이 ${this.formatBounds(this.measureVisibleBounds(this.pistolModel.gripBody))}`,`월드 탄창 몸체 ${this.formatBounds(this.measureVisibleBounds(this.magazineModel.body))}`,`탄창 UUID ${this.magazineModel.root.uuid} · 장면 내 magazineRoot ${l.length}개`].join(`
`)}captureSmokeDiagnostic(e){this.scene.updateMatrixWorld(!0);const t=e.root.getWorldPosition(new P),i=t.clone().project(this.camera),s=this.renderer.domElement.clientWidth,r=this.renderer.domElement.clientHeight,a=(i.x*.5+.5)*s,o=(-i.y*.5+.5)*r,c=this.camera.position.distanceTo(t),l=r/(2*Math.tan(ot.degToRad(this.camera.fov)/2)*Math.max(c,.001)),d=e.root.scale.x*2*l;this.lastSmokeDiagnostic=[`월드 ${this.formatVector(t)}`,`NDC ${this.formatVector(i)} · 화면 ${a.toFixed(1)}, ${o.toFixed(1)} px`,`추정 지름 ${d.toFixed(1)} px · 불투명도 ${e.material.opacity.toFixed(3)} · 나이 ${(e.age*1e3).toFixed(0)} ms`,`활성 장면 하위 ${this.isDescendantOf(e.root,this.scene)} · 유효 표시 ${this.isEffectivelyVisible(e.root)} · 카메라 레이어 ${!!(e.root.layers.mask&this.camera.layers.mask)}`].join(`
`)}updatePresentationDebug(){if(!this.presentationDebug||!this.debugOverlay)return;this.debugBounds.grip.copy(this.measureVisibleBounds(this.pistolModel.gripBody)),this.debugBounds.magazineBody.copy(this.measureVisibleBounds(this.magazineModel.body)),this.debugBounds.magazineFull.copy(this.measureVisibleBounds(this.magazineModel.root)),this.debugBounds.magazineBase.copy(this.measureVisibleBounds(this.magazineModel.basePlate)),this.debugBounds.magazineFeed.copy(this.measureVisibleBounds(this.magazineModel.feedEnd));const e=this.pistolModel.magazineSeatAnchor.getWorldPosition(new P),t=this.magazineModel.magazineInsertAnchor.getWorldPosition(new P),i=this.pistolModel.magazineSeatAnchor.getWorldQuaternion(new rt),s=this.magazineModel.magazineInsertAnchor.getWorldQuaternion(new rt);let r=0,a;this.muzzleSmokePool.forEach((o,c)=>{const l=this.debugSmokeMarkers[c];l&&(l.visible=o.active,o.active&&l.position.copy(o.root.position)),o.active&&(r+=1,a??=o)}),a&&a.age<.08&&this.captureSmokeDiagnostic(a),this.debugOverlay.dataset.enemyDepth=this.zombieModel.root.position.z.toFixed(3),this.debugOverlay.textContent=["프레젠테이션 진단 모드","초록 고리=착좌 · 빨강 팔면체=삽입 · 청록=총구 · 노랑=배출구 · 자홍=연기",`상태 ${this.presentationState}`,`앵커 거리 ${e.distanceTo(t).toFixed(5)} · 회전차 ${ot.radToDeg(i.angleTo(s)).toFixed(3)}°`,`탄창 부모 ${this.magazineModel.root.parent?.name||"(이름 없음)"} · 활성 연기 ${r}`,"","[최근 착좌 측정]",this.lastMagazineDiagnostic,"","[최근 연기 측정]",this.lastSmokeDiagnostic].join(`
`)}spawnMuzzleSmoke(){const e=this.muzzleSmokePool.find(c=>!c.active)??this.muzzleSmokePool[0];if(!e)return;const t=new P,i=new rt,s=new P;this.pistolModel.muzzle.getWorldPosition(t),this.pistolModel.muzzle.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.07),a=new P(1,0,0).applyQuaternion(i).normalize(),o=new P(0,0,1).applyQuaternion(i).normalize();e.root.position.copy(t).addScaledVector(a,Zt.smokeMuzzleOffset*s.x),e.root.quaternion.copy(i),e.velocity.copy(a).multiplyScalar(Zt.smokeForwardSpeed).addScaledVector(new P(0,1,0),Zt.smokeUpSpeed).addScaledVector(o,Zt.smokeOutwardSpeed+r),e.baseScale=Math.max(s.x,.72)*Zt.smokeInitialScale,e.root.scale.setScalar(e.baseScale),e.material.opacity=Zt.smokeInitialOpacity,e.age=0,e.active=!0,e.root.visible=!0}ejectShellCasing(){const e=this.casingPool.find(o=>!o.active)??this.casingPool[0];if(!e)return;const t=new P,i=new rt,s=new P;this.pistolModel.ejectionPort.getWorldPosition(t),this.pistolModel.ejectionPort.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.12),a=new P(-.28+r*.35,Zt.casingUpSpeed+r,Zt.casingOutwardSpeed+r*.45);e.root.position.copy(t),e.root.quaternion.copy(i).multiply(new rt().setFromEuler(new Pt(r,0,r*.6))),e.root.scale.setScalar(Math.max(s.x,.72)*Zt.casingScale),e.velocity.copy(a.applyQuaternion(i)),e.angularVelocity.set(10.5+r*8,15.5-r*7,8.5+r*5),e.materials.forEach(o=>{o.opacity=1}),e.age=0,e.active=!0,e.root.visible=!0,this.shotEffectSequence+=1}effectVariation(e,t){return Math.sin((e+1)*12.9898)*t}updateShotEffects(e){const t=e*this.playbackSpeed*this.firingSpeed;for(const i of this.muzzleSmokePool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Zt.smokeLifetime/1e3),1);i.root.position.addScaledVector(i.velocity,t),i.root.scale.setScalar(i.baseScale*(1+Zt.smokeExpansion*this.easeInOut(s)));const r=ot.clamp((s-Zt.smokeFadeDelay)/(1-Zt.smokeFadeDelay),0,1);i.material.opacity=Zt.smokeInitialOpacity*Math.pow(1-r,1.25),s>=1&&(i.active=!1,i.root.visible=!1)}for(const i of this.casingPool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Zt.casingLifetime/1e3),1);i.velocity.y-=Zt.casingGravity*t,i.root.position.addScaledVector(i.velocity,t),i.root.rotateX(i.angularVelocity.x*t),i.root.rotateY(i.angularVelocity.y*t),i.root.rotateZ(i.angularVelocity.z*t);const r=ot.clamp((1-s)*5,0,1);i.materials.forEach(a=>{a.opacity=r}),s>=1&&(i.active=!1,i.root.visible=!1)}}createProjectile(e){const t=new lt,i=Ct[e].color,s=Ct[e].recoil>=3?.065:.042,r=new it(new xi(s,7,7),new zt({color:i}));if(t.add(r),Ct[e].actionShock>0||Ct[e].wound>0){const a=new it(new sn(s*.35,s,Ct[e].actionShock>0?.85:.42,6),new zt({color:i,transparent:!0,opacity:.68}));a.rotation.x=Math.PI/2,a.position.z=.3,t.add(a)}return t}async animateExplosion(e,t){const i=new lt;i.position.copy(e);const s=new zt({color:16755778,transparent:!0,opacity:.8,depthWrite:!1}),r=new it(new xi(.2,16,12),s),a=new zt({color:16766603,transparent:!0,opacity:1,side:kn,depthWrite:!1}),o=new it(new Wo(.26,.32,32),a);o.quaternion.copy(this.camera.quaternion),i.add(r,o),this.scene.add(i);const c=1+Math.min(2,t/8);await this.gunTween(360,l=>{r.scale.setScalar(1+l*c*3),o.scale.setScalar(1+l*c*5),s.opacity=.8*(1-l)**2,a.opacity=1-l}),this.disposeObject(i)}async animateImpact(e,t){const i=new lt;i.position.copy(t);const s=Ct[e].color,r=Ct[e].recoil>=3?7:Ct[e].wound>0?5:3,a=[];for(let o=0;o<r;o+=1){const c=Ct[e].wound>0?new xi(.045,5,4):new bd(.04),l=new zt({color:s,transparent:!0,opacity:.9}),d=new it(c,l);d.userData.direction=new P(Math.cos(o*2.4),Math.sin(o*1.8),Math.sin(o)*.4).normalize(),a.push(d),i.add(d)}this.scene.add(i),await this.gunTween(gt.impact,o=>{for(const c of a){const l=c.userData.direction;c.position.copy(l).multiplyScalar(o*(Ct[e].recoil>=3?.42:.25)),c.material.opacity=1-o}}),this.disposeObject(i)}async animateHitReaction(e){const t=mi.hitLean*(Ct[e].recoil>=3?1.5:1);await this.gunTween(gt.hitReaction,i=>{const s=Math.sin(i*Math.PI);this.zombieModel.root.rotation.z=s*t,this.zombieModel.root.position.x=this.actor.x-s*t,this.zombieModel.head.rotation.x=s*.12}),this.zombieModel.root.rotation.z=0,this.zombieModel.root.position.x=this.actor.x,this.zombieModel.head.rotation.x=0}clearCartridges(){for(const e of this.cartridges)this.disposeObject(e);this.cartridges.length=0}setMagazineRounds(e){for(let t=0;t<this.magazineModel.witnessRounds.length;t+=1){const i=this.magazineModel.witnessRounds[t],s=e[t];if(!i||(i.visible=!!s,!s))continue;const r=i.material;r.color.setHex(Ct[s].color),r.emissive.setHex(Ct[s].color),r.emissiveIntensity=Ct[s].wound>0?.32:.12,i.userData.ammoType=s,i.userData.sequenceIndex=t}}getMagazineInsertionPose(e,t){this.pistolModel.root.updateMatrixWorld(!0),this.magazineModel.magazineInsertAnchor.updateMatrix();const i=new P,s=new rt;this.pistolModel.magazineSeatAnchor.getWorldPosition(i),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(s);const r=new P(0,-1,0).applyQuaternion(s);i.addScaledVector(r,e*t);const o=new xt().compose(i,s,new P(t,t,t)).multiply(this.magazineModel.magazineInsertAnchor.matrix.clone().invert()),c=new P,l=new P;return o.decompose(c,s,l),{position:c,quaternion:s}}attachMagazineAtSeat(){const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0);const t=e.getWorldPosition(new P),i=e.getWorldQuaternion(new rt);this.pistolModel.magazineSeatAnchor.attach(e),this.magazineModel.magazineInsertAnchor.updateMatrix(),this.magazineModel.magazineInsertAnchor.matrix.clone().invert().decompose(e.position,e.quaternion,e.scale),this.pistolModel.root.updateMatrixWorld(!0);const r=e.getWorldPosition(new P),a=e.getWorldQuaternion(new rt);this.magazineParentingDiagnostic=`부모 전환 위치 점프 ${t.distanceTo(r).toFixed(6)} · 회전 점프 ${ot.radToDeg(i.angleTo(a)).toFixed(6)}°`,this.seatedMagazineLocalMatrix=e.matrix.clone()}getSeatedMagazineLocalDrift(){if(!this.seatedMagazineLocalMatrix)return"측정 전";this.magazineModel.root.updateMatrix();const e=new P,t=new rt,i=new P,s=new P,r=new rt,a=new P;return this.magazineModel.root.matrix.decompose(e,t,i),this.seatedMagazineLocalMatrix.decompose(s,r,a),`${e.distanceTo(s).toFixed(6)} / ${ot.radToDeg(t.angleTo(r)).toFixed(6)}° / ${i.distanceTo(a).toFixed(6)}`}isMagazineSeated(){if(this.magazineModel.root.parent!==this.pistolModel.magazineSeatAnchor)return!1;const e=new P,t=new P,i=new rt,s=new rt;return this.pistolModel.magazineSeatAnchor.getWorldPosition(e),this.magazineModel.magazineInsertAnchor.getWorldPosition(t),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(i),this.magazineModel.magazineInsertAnchor.getWorldQuaternion(s),e.distanceToSquared(t)<1e-6&&i.angleTo(s)<1e-6&&this.magazineModel.root.scale.distanceToSquared(new P(1,1,1))<1e-6}getZombieTarget(){return this.labArena?this.labArena.target():this.zombieModel.root.position.clone().add(new P(0,1.05,.15))}aimPistolAtTarget(e){const t=this.pistolModel.root;if(this.holdingAim=!0,this.firingStance==="aimed"){const i=this.layout.cameraPosition,r=(this.layout.weaponAim.z-i.z)/(e.z-i.z);t.position.lerpVectors(i,e,r),t.position.y-=.85*this.layout.pistolScale}else t.position.copy(this.layout.weaponAim);t.quaternion.copy(Oc(t.position,e));for(let i=0;i<4;i+=1){t.updateMatrixWorld(!0);const s=new P;this.pistolModel.muzzle.getWorldPosition(s);const r=new P(1,0,0).applyQuaternion(t.quaternion).normalize(),a=e.clone().sub(s).normalize(),o=new rt().setFromUnitVectors(r,a);t.quaternion.premultiply(o).normalize()}t.updateMatrixWorld(!0),this.baseAimQuaternion.copy(t.quaternion),this.baseWeaponPosition.copy(t.position)}disposeObject(e){e.removeFromParent(),e.traverse(t=>{if(!(t instanceof it))return;t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.dispose())})}resetWeaponPose(){this.holdingAim=!1,this.chamberCheckCleanup?.(),this.pistolModel.root.position.copy(this.layout.weaponRest),Tn(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.setFromEuler(new Pt(-.02,-.04,-.08)),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.pistolModel.slide.position.set(0,0,0)}async animateWeaponToReloadPose(){const e=this.pistolModel.root,t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=new rt().setFromEuler(new Pt(-.02,-.04,-.08));t.distanceToSquared(this.layout.weaponRest)<1e-6&&i.angleTo(r)<1e-4&&Math.abs(s-this.layout.pistolScale)<1e-4||(this.presentationState="재장전 자세 전환",await this.gunTween(gt.weaponReloadTransition,o=>{const c=this.easeInOut(o);e.position.lerpVectors(t,this.layout.weaponRest,c),Tn(e.position,this.layout),e.quaternion.slerpQuaternions(i,r,c),e.scale.setScalar(ot.lerp(s,this.layout.pistolScale,c))})),this.resetWeaponPose()}resize=()=>{if(this.destroyed)return;const e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;const i=G1(),s=Hf(i.width,i.height);this.layout=vh(e,t,s),this.labArena&&(this.layout.pistolScale*=.76,this.layout.cameraPosition.y=2.75,this.layout.cameraTarget.y=.64),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.camera.aspect=Math.max(e,1)/Math.max(t,1),this.camera.fov=this.layout.cameraFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.labArena?.resize(this.camera),W1(this.layout,this.camera,this.pistolModel.stageAnchor.position,this.magazineModel.stageAnchor.position,this.getZombieTarget(),this.labArena?{...Vf,weaponAim:{x:.82,y:.95},weaponRest:{x:.82,y:.95}}:void 0),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.magazineModel.root.scale.setScalar(this.magazineModel.root.parent===this.pistolModel.magazineSeatAnchor?1:this.layout.magazineScale),this.animationInProgress||(this.holdingAim?this.aimPistolAtTarget(this.getZombieTarget()):this.pistolModel.root.position.copy(this.layout.weaponRest)),Tn(this.pistolModel.root.position,this.layout,this.holdingAim?this.baseWeaponPosition:this.layout.weaponAim),this.renderer.setSize(e,t,!1)};handleVisibilityChange=()=>{this.updateActivity()};handleBlur=()=>{this.windowBlurred=!0,this.updateActivity()};handleFocus=()=>{this.windowBlurred=!1,this.updateActivity()};updateActivity(){this.paused=document.hidden||this.windowBlurred,this.audio.setActive(!this.paused),this.clock.getDelta()}tick=()=>{if(this.destroyed)return;const e=Math.min(this.clock.getDelta(),.05);if(this.paused||!this.host.isConnected){this.animationFrame=requestAnimationFrame(this.tick);return}if(this.elapsed+=e,this.updateShotEffects(e),this.labArena?.tick(e),this.weaponHeatVisual.update(e),this.prototypeFlash>0){this.prototypeFlash=Math.max(0,this.prototypeFlash-e);const t=this.prototypeFlash/.14;this.muzzleFlash.intensity=8*t,this.pistolModel.slide.position.x=-.34*t*(this.prototypeHeavyKick?1.12:1)}this.updatePresentationDebug();for(const t of this.enemyActors){const i=t.model;if(!t.fallen){i.root.position.y=Math.sin(this.elapsed*2.35)*.032;const s=Math.sin(this.elapsed*3.1)*.16;if(i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,i.leftArm.rotation.z=-.08+s*.35,i.rightArm.rotation.z=.08-s*.35,t.posture&&(i.leftArm.rotation.x=t.posture==="guard"?1.55:t.posture==="recovery"?.35:1.1,i.rightArm.rotation.x=t.posture==="guard"?1.65:t.posture==="recovery"?.4:1.25),i.head.rotation.y=Math.sin(this.elapsed*1.45)*.045,i.threatHalo.visible){const r=1+Math.sin(this.elapsed*4.2)*.055;i.threatHalo.scale.setScalar(r),i.threatHalo.rotation.z=this.elapsed*.18}}i.root.position.z+=(t.targetZ-i.root.position.z)*Math.min(e*4,1)}this.renderer.render(this.scene,this.camera),this.animationFrame=requestAnimationFrame(this.tick)};tween(e,t,i=()=>this.firingSpeed){return new Promise(s=>{let r=0,a=performance.now();const o=c=>{if(this.destroyed){s();return}const l=Math.min(Math.max(c-a,0),50);a=c,this.paused||(r+=l*i());const d=Math.min(r/e,1);t(d),d<1?requestAnimationFrame(o):s()};requestAnimationFrame(o)})}gunTween(e,t){return this.tween(e,t,()=>this.playbackSpeed*this.firingSpeed)}gunWait(e){return this.gunTween(e,()=>{})}easeInOut(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}easeOutBack(e){return 1+(1.32+1)*Math.pow(e-1,3)+1.32*Math.pow(e-1,2)}}const sM={standard:{role:"attack",name:"표준탄",family:"HEALTH",base:8,heat:14},reinforced:{role:"attack",name:"강화탄",family:"HEALTH",base:16,heat:3},follow_up:{role:"attack",name:"후속탄",family:"HEALTH",base:8,previousRatio:.5,heat:5},finisher:{role:"attack",name:"종결탄",family:"HEALTH",base:8,lastBonus:1,heat:12},execution:{role:"attack",name:"처형탄",family:"HEALTH",base:6,threshold:30,bonus:2.5,heat:9},vulnerability:{role:"attack",name:"취약탄",family:"HEALTH",base:0,percent:25,turns:2,heat:5},pain:{role:"attack",name:"고통탄",family:"HEALTH",base:10,bonusFactor:2,heat:7},resonance:{role:"attack",name:"동조탄",family:"HEALTH",base:6,perRound:4,heat:4},mixed:{role:"attack",name:"혼합탄",family:"HEALTH",base:8,perType:2,heat:6},copy:{role:"attack",name:"복제탄",family:"HEALTH",base:0,heat:0},wounding_round:{role:"attack",name:"절개탄",family:"WOUND",base:9,wound:3,heat:5},serrated_round:{role:"attack",name:"톱니탄",family:"WOUND",base:3,wound:6,heat:5},split_round:{role:"attack",name:"분열탄",family:"HEALTH",base:3,hits:3,heat:5},pursuit_round:{role:"attack",name:"추격탄",family:"HEALTH",base:7,pursuitDamage:5,heat:5},echo_round:{role:"attack",name:"반향탄",family:"HEALTH",base:5,echoDamage:5,heat:5},conduit_round:{role:"attack",name:"매개탄",family:"IMPACT",base:4,transferBps:4e3,heat:5},pulse_round:{role:"attack",name:"맥동탄",family:"IMPACT",base:4,hits:2,transferBps:2e3,heat:5},wedge_round:{role:"attack",name:"쐐기탄",family:"HEALTH",base:2,secondHit:8,heat:5},convergence_round:{role:"attack",name:"집속탄",family:"HEALTH",base:4,perPriorHit:2,heat:5},explosive:{role:"attack",name:"폭발탄",family:"EXPLOSION",base:10,heat:9,stack:3},highExplosive:{role:"attack",name:"고폭탄",family:"EXPLOSION",base:6,heat:5,stack:6},stickyCharge:{role:"attack",name:"접착폭약탄",family:"EXPLOSION",base:1,heat:5,stack:8},dispersal:{role:"attack",name:"확산탄",family:"EXPLOSION",base:5,heat:5,stack:3,adjacentStack:5},residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumption:.25}};function Xn(n,e,t,i){return{role:"support",family:"SUPPORT",base:0,heat:0,name:n,scope:e,summary:t,detail:i}}const rM={amplify_round:Xn("증폭탄","다음 탄","중첩 ×2","고유 상처·폭발치 부여량을 두 배로 늘립니다. 인접 부여도 포함합니다."),lead_round:Xn("선도탄","남은 탄","첫 타격 +6","첫 발로 장전하면 뒤따르는 공격탄마다 첫 타격의 기본 피해가 6 증가합니다."),repeat_round:Xn("반복탄","다음 탄","첫 타격 1회 추가","첫 고유 타격의 기본값으로 주 표적을 한 번 더 타격합니다."),overheat_round:Xn("과열탄","남은 탄","열 +12 · 발열 ×2","즉시 열을 12 얻고 이후 공격탄의 고유 발열을 두 배로 늘립니다."),terminal_round:Xn("종착탄","다음 탄","뒤 칸당 +5","다음 공격 뒤에 장전된 탄 한 발당 첫 타격 +5. 종결탄과 그 복제는 마지막 탄 조건도 충족합니다."),insulate_round:Xn("보온탄","턴 종료","냉각 0 · 열 +20","즉시 열을 20 얻고 이번 턴 종료 시 냉각을 건너뜁니다. 적은 평소처럼 행동합니다."),heat_charge_round:Xn("열전환탄","다음 탄","소모 열 ×1.5","현재 열의 절반을 내림하여 최대 20 소모하고 그 1.5배를 내림해 첫 타격에 더합니다."),preserve_round:Xn("보존탄","다음 탄","보존 · 첫 타격 +10","다음 특수 공격탄의 재고를 보존하고 첫 타격 +10. 표준탄이나 원본 없는 복제탄은 효과만 소모합니다."),bank_round:Xn("축적탄","다음 턴","선행 공격당 +6","앞서 활성화한 공격탄마다 다음 턴 첫 공격의 첫 타격에 +6, 최대 +18."),conduct_round:Xn("전도탄","다음 탄","모든 타격 전이 50%","다음 공격의 모든 직접 타격에 고유 충격 전이율 최소 50%를 적용합니다.")},He={...sM,vent_round:{role:"attack",name:"방열탄",family:"HEALTH",base:8,heat:0,detail:"열을 최대 20 소모해 첫 타격에 더하고 남은 열로 피해를 계산합니다."},bequest_round:{role:"attack",name:"유산탄",family:"HEALTH",base:10,heat:3,detail:"가장 가까운 다른 적에게 상처와 기폭 후 폭발치의 절반을 내림해 복사합니다. 표적 처치 시 전부 넘깁니다."},relay_round:{role:"attack",name:"중계탄",family:"HEALTH",base:9,heat:5,detail:"주 표적 전환 시 직전 공격의 직접 피해 75%를 내림해 최대 24 더합니다."},transmute_round:{role:"attack",name:"전환탄",family:"HEALTH",base:6,heat:4,detail:"상처를 최대 4 소모합니다. 기폭 후 표적이 생존하면 소모량의 세 배를 폭발치로 부여합니다."},fork_round:{role:"attack",name:"분기탄",family:"HEALTH",base:8,heat:4,detail:"주 표적과 가장 가까운 인접 적에게 각각 기본 피해 8을 줍니다."},linked_round:{role:"attack",name:"연동탄",family:"HEALTH",base:6,heat:4,detail:"앞서 활성화한 지원탄 종류마다 기본 피해 6의 타격을 최대 두 번 추가합니다."},...rM},aM={...He,wounding_round:{...He.wounding_round,base:5},explosive:{...He.explosive,base:5,heat:5,stack:4},dispersal:{...He.dispersal,base:3,stack:2,adjacentStack:2},relay_round:{...He.relay_round,base:6},fork_round:{...He.fork_round,base:6}},oM=["stickyCharge","bequest_round","linked_round","conduit_round","pulse_round","convergence_round","conduct_round"],Po={standard:He.standard,reinforced:He.reinforced,split_round:He.split_round,follow_up:He.follow_up,finisher:He.finisher,execution:He.execution,resonance:He.resonance,mixed:He.mixed,vulnerability:He.vulnerability,pain:{...He.pain,name:"약점탄"},wounding_round:He.wounding_round,serrated_round:He.serrated_round,conduit_round:{...He.conduit_round,name:"충격 매개탄"},pulse_round:He.pulse_round,convergence_round:{...He.convergence_round,name:"연타 증폭탄"},explosive:He.explosive,highExplosive:He.highExplosive,stickyCharge:He.stickyCharge,dispersal:He.dispersal,residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumptionMultiplier:.75},copy:He.copy,vent_round:He.vent_round,bequest_round:{...He.bequest_round,name:"상태 전파탄",detail:"3 m 이내의 가장 가까운 생존 감염체에게 상처와 기폭 후 폭발치의 절반을 각각 내림해 복사합니다. 중심 처치 시 전부 전달합니다."},transmute_round:{...He.transmute_round,name:"상처 전환탄"},linked_round:{...He.linked_round,detail:"효과 발동에 성공한 서로 다른 지원탄마다 기본 피해 6의 타격을 최대 두 번 추가합니다."},amplify_round:{...He.amplify_round,name:"중첩 증폭탄"},lead_round:He.lead_round,overheat_round:He.overheat_round,insulate_round:{...He.insulate_round,name:"축열탄"},preserve_round:He.preserve_round,conduct_round:He.conduct_round},Wf={...Po,standard:{...Po.standard,base:6}},lM={...Wf,residual:{role:"attack",name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,stackCost:0}},Ts=Object.fromEntries(Object.entries(lM).filter(([n])=>!oM.some(e=>e===n))),Pd={...He,...Po},cM={...Pd,...Wf},Ye={...Pd,...Ts},jo=n=>n==="current"?Ye:Df(n)?cM:Es(n)?Pd:n==="v11"?He:aM;function Pn(n,e){return yr(e)?Lt(n):Ld(n)&&(e!=="v12"||Object.hasOwn(Po,n))}function Lt(n){return typeof n=="string"&&Object.hasOwn(Ts,n)}function Ld(n){return typeof n=="string"&&Object.hasOwn(He,n)}function Jt(n){return He[n].role==="support"}const Id={consecutive:"직전과 같은 탄종",second:"두 번째 탄약",last:"마지막 탄약",odd:"홀수 번째",even:"짝수 번째",afterSupport:"지원탄 직후",distinct:"모두 다름"};function dM(n,e,t="current"){const i=n&&Si(n,e,t),s=i?.modifiers[0];if(!(i?.slot!=="grip"||s?.kind!=="baseDamage"||!Object.hasOwn(Id,s.condition)))return{id:n,name:qo(i.id,e,t),condition:s.condition,value:s.value}}function Xf(n,e,t,i,s){switch(n){case"second":return e===1;case"last":return e===t-1;case"odd":return e%2===0;case"even":return e%2===1;case"afterSupport":return!!i&&Jt(i);case"consecutive":return!!i&&s?.[e]===i;case"distinct":return!!s&&new Set(s).size===t}}function yh(n,e,t){const i=new Map;if(!t)return i;for(const s of n){if(s.kind!=="shot"||!s.shot.hits.length)continue;const{index:r,activations:a}=s.shot,o=a.find(l=>l.id===t&&l.kind==="baseDamage"&&l.hit===0),c=e[r];o&&c!==void 0&&i.set(c,o.after-o.before)}return i}function uM(n){return n.flatMap((e,t)=>e&&n.indexOf(e)!==n.lastIndexOf(e)?[t]:[])}function qf(n){return n.reduce((e,t,i)=>t>n[e]?i:e,0)}const dn=n=>n.hit===0,Mh=n=>n.slot===n.magazine.length-1,bh=n=>n.magazine[n.slot]===n.magazine[n.slot-1],hM={first:dn,every:()=>!0,multi:n=>n.hits>1,single:n=>n.hits===1,afterFirst:n=>n.hit>0,firstMulti:n=>n.hits>1&&dn(n),lastMulti:n=>n.hits>1&&n.hit===n.hits-1},fM={afterKill:n=>dn(n)&&n.afterKill,matchingEnds:n=>dn(n)&&Mh(n)&&n.magazine[0]===n.magazine[n.slot],edge:n=>dn(n)&&(n.slot===0||Mh(n)),firstAgainst:n=>n.target.directHitsThisTurn===0,repeatedTarget:(n,e)=>dn(n)&&n.target.shotsThisTurn+1>=e,lowHealth:(n,e)=>dn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,highHealth:(n,e)=>dn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100>=n.target.maxHp*e,consecutive:n=>dn(n)&&bh(n),alternating:n=>dn(n)&&!bh(n)&&n.magazine.indexOf(n.magazine[n.slot])<n.slot,copy:n=>dn(n)&&n.magazine[n.slot]==="copy",firstInEncounter:n=>!n.target.hasDirectHit,firstInTurn:n=>!n.firedDirectHitThisTurn,threatening:n=>!!n.threatens?.(n.target),lowHealthEachHit:(n,e)=>Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,afterStatus:n=>dn(n)&&n.setupBefore};function jf(n,e=0,t=0){if(!n.length)return null;const i=n.reduce((s,r)=>r.percent>s.percent?r:s);return{percent:i.percent+t,remaining:i.remaining,...n.length>1||t?{grants:n}:{},...t?{streak:e,bonus:t}:{}}}function pM(n){if(!n)return null;const e=(n.grants??[n]).filter(t=>t.remaining>1).map(t=>({percent:t.percent,remaining:t.remaining-1}));return jf(e,n.streak,n.bonus)}class In{constructor(e={},t="current"){this.era=t,this.modifiers=Cd(e,void 0,"p220",t).flatMap(s=>((t==="original"?Nf[s]?.directModifiers:void 0)??(t==="original"||t==="expanded"?Ed[s]?.directModifiers:void 0)??Si(s,e.levels,t).modifiers).map(a=>({mod:a,id:s})));const i=this.modifiers.find(({mod:s})=>s.kind==="baseDamage"&&s.condition==="afterKill");i&&(this.killChain=Si(i.id,e.levels,t))}era;modifiers;killChain;direct(e,t,i=[]){let s=e;for(const{id:r,mod:a}of this.modifiers){let o;if(a.kind==="highestBaseDamagePercent"&&t.hit===t.highestHit)o=Math.ceil(t.originalBase*a.value/100);else if(a.kind==="soloAttackPercent"){if(!dn(t)||!("magazine"in t)||t.magazine.filter(l=>!Jt(l)).length!==1)continue;o=t.originalBase*a.value/100}else if(a.kind==="baseDamage"){if(a.condition==="matchingEnds"&&this.era==="v11"&&"magazine"in t&&t.magazine.length<2||!(a.condition==="minimumBase"?t.originalBase>=a.threshold:Es(this.era)&&Object.hasOwn(Id,a.condition)&&"magazine"in t?dn(t)&&Xf(a.condition,t.slot,t.magazine.length,t.previousRound,t.magazine):hM[a.condition]?.(t)??("target"in t&&fM[a.condition]?.(t,a.threshold??0))))continue;o=a.value}else continue;const c=Math.max(0,s+o);i.push({id:r,kind:"baseDamage",before:s,after:c,hit:t.hit,...a.kind==="baseDamage"&&a.condition==="afterKill"&&{afterKill:!0}}),s=c}return s}vulnerability(e,t,i=[],s){const r=s??this.adjust("vulnerabilityPercent",Ts.vulnerability.percent,i),a=this.adjust("vulnerabilityTurns",t,i);if(!e)return{percent:r,remaining:a};if(this.era==="v13")return{percent:Math.max(e.percent,r),remaining:Math.max(e.remaining,a)};if(!ri(this.era))return{percent:r,remaining:a};const o=this.adjust("reapplyPercent",0,i),c=o?(e.streak??0)+1:0,l=e.grants??[e],d=l.find(u=>u.percent===r)?.remaining??0;return jf([...l.filter(u=>u.percent!==r),{percent:r,remaining:Math.max(a,d)}],c,o*c)}applyDeathFlash(e,t){if(!e.length)return;const i=this.adjust("deathFlashPercent",0,t);if(i)for(const s of e)s.vulnerable=this.vulnerability(s.vulnerable,1,t,i)}applyPlanningVulnerability(e,t,i){const s=[],r=this.era==="v13",a=t===0?this.adjust(r?"openingVulnerability":"openingFlashPercent",0,s):0,o=this.adjust(r?"turnVulnerability":"turnFlashPercent",0,s);if(!a&&!o)return[];const c=e.filter(d=>d.hp>0);if(!c.length)return[];const l=o?[c.reduce((d,u)=>i(d)<=i(u)?d:u)]:c;for(const d of l)d.vulnerable=r?this.vulnerability(d.vulnerable,a||o,s):this.vulnerability(d.vulnerable,1,s,a||o);return s}stackGrant(e,t,i,s){return e.hp<=0||t<=0?0:e.vulnerable?this.adjust("vulnerableStacks",t,s,{lane:i}):t}transferRate(e,t,i,s){if(!e&&(this.era==="original"||this.era==="expanded"))return 0;const r=e?this.adjust("transferBps",e,i,{hit:s}):0;return t?this.adjust("vulnerableTransferBps",r,i,{hit:s}):r}adjust(e,t,i,s={}){let r=t;for(const{id:a,mod:o}of this.modifiers){if(o.kind!==e||o.kind==="heatOnShot"&&!o.positions.includes(s.shot??0)||o.kind==="heatOnAttack"&&(s.shot??0)<o.from)continue;const c=Math.max(0,Math.min(s.max??1/0,r+o.value));c!==r&&i.push({id:a,kind:e,before:r,after:c,hit:s.hit,lane:s.lane}),r=c}return r}}function mM(n,e="current"){return new In(n,e).adjust("movementPercent",100,[])}const ea={damageMultiplierPerPoint:.01,turnCoolingBps:5e3,woundLossBps:5e3},ha={diagnosticLaneRadius:1,radiusMeters:3,stackCost:1};function kc(n){return 100+n*(ea.damageMultiplierPerPoint*100)}function Dd(n){return kc(n)/100}function Yf(n){return(n?.consumption??.5)*(n?.consumptionMultiplier??1)*100}const Nd=Object.freeze({halfWidth:8,depth:16,neighborRadius:3}),ki=4,Zf=.15;function Lo(n){const e=n.reduce((t,i)=>Math.max(t,i.order),0);return Number.isSafeInteger(e+1)?e+1:([...n].sort((t,i)=>t.order-i.order).forEach((t,i)=>{t.order=i+1}),n.length+1)}const gM={approach:1,advance:1,preparation:1,summonHp:35,burstDamage:32,burstRadius:3.2};function ss(n,e,t,i={}){return Object.freeze({name:n,hp:e,footprint:t,contact:0,stats:Object.freeze({...gM,...i})})}const $t=Object.freeze({remnant:ss("잔존자",90,.4),pouncer:ss("도약수",60,.52,{advance:3}),rambeast:ss("충각수",325,.72,{approach:.8,advance:3.3}),burstSac:ss("파열낭",45,.46,{approach:.7}),artillery:ss("포격체",100,.66,{approach:0,preparation:3}),broodmother:ss("무덤어미",350,1,{approach:.6}),colossus:ss("성채수",2e3,1.4,{approach:.5,advance:2.5,preparation:2})}),ti=n=>({...$t[n.archetype].stats,...n.overrides});function vM(n){const e=n.halfWidth*2,t=Math.hypot(e,n.depth),i=2*$t.remnant.footprint;return e>=i&&n.depth>=i&&Number.isSafeInteger(Math.ceil(t*100))&&Number.isFinite(n.neighborRadius)&&n.neighborRadius>=0}const _M=n=>$t[n.archetype].contact,Io=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function fa(n,e,t){return n.filter(i=>i.id!==e.id&&Io(i.position,e.position)<=t+Number.EPSILON*t*4)}function Sa(n,e,t){const i=$t[t.archetype].footprint,{x:s,z:r}=t.position;return Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s)<=n.halfWidth-i&&r>=i&&r<=n.depth-i&&e.every(a=>a.id===t.id||Io(t.position,a.position)+1e-12>=i+$t[a.archetype].footprint+Zf)}function Ud(n,e,t,i=0){const s=$t[t.archetype].footprint,r={x:Math.max(s-n.halfWidth,Math.min(n.halfWidth-s,t.position.x)),z:Math.max(s,Math.min(n.depth-s,t.position.z))},a=o=>Math.hypot(o.x,o.z)>=i&&Sa(n,e,{...t,position:o});if(a(r))return r;for(let o=1;o<=12;o++){const c=o*8;for(let l=0;l<c;l++){const d=l*Math.PI*2/c,u={x:r.x+Math.cos(d)*o*.5,z:r.z+Math.sin(d)*o*.5};if(a(u))return u}}}function xM(n,e,t,i){if(e.length>=ki)return;const s=e.find(a=>a.id===t.ownerId);if(!s)return;const r=$t[s.archetype].footprint+$t[t.archetype].footprint+Zf;for(const a of[1.25,.625,0]){const o=r+a;for(let c=0;c<12;c++){const l=c*Math.PI/6,d={x:i.x+o*Math.cos(l),z:i.z+o*Math.sin(l)};if(Sa(n,e,{...t,position:d}))return d}}}const yM=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function MM(n){const e=Math.hypot(n.x,n.z);return e>0&&e<.05?"0.05 m 미만":yM.format(e)+" m"}const bM=20;function Do(n,e=1){return Math.max(1,Math.round(n*(100+bM*(e-1))/100))}const No={growth:25,shield:8,regeneration:5,hive:15,absorption:20,share:25,childHp:12,childStep:.65,frenzy:8,coldCooling:25,coldHp:10,acceleration:15},Bt=No,pa={overgrowth:{name:"과잉 성장",detail:`등장 시 최대 체력 +${Bt.growth}%. 남은 체력 비율 유지`},carapace:{name:"경화",detail:`보호막 ${Bt.shield}. 감염체 행동 단계 종료 시 보호막을 완전히 회복합니다.`},regeneration:{name:"재생",detail:`적 행동 종료 시 생존자마다 최대 체력의 ${Bt.regeneration}% 회복`},undying:{name:"불사",detail:"첫 사망 후 다음 사격 준비 때 체력 1로 한 번 부활"},hiveMind:{name:"군체 의식",detail:`다른 적이 실제로 죽을 때마다 기본 이동 거리 +${Bt.hive}% 누적`},absorption:{name:"영양 흡수",detail:`사망 지점에 가장 가까운 생존자가 자기 최대 체력의 ${Bt.absorption}% 회복`},symbiosis:{name:"공생",detail:`직접 타격 피해의 ${Bt.share}%를 가장 가까운 다른 적이 분담 (내림)`},division:{name:"분열",detail:`초기 적의 첫 사망 시 소형 잔존자 1마리 등장. 기본 체력 ${Bt.childHp}, 이동 ${Bt.childStep} m`},frenzy:{name:"광란",detail:`잃은 체력 비율의 제곱에 따라 이동 최대 +${Bt.frenzy}%`},lowTemperature:{name:"저온 지대",detail:`턴 종료 시 총기 냉각량 +${Bt.coldCooling}%, 감염체 최대 체력 +${Bt.coldHp}%.`},acceleration:{name:"가속 변이",detail:`접근·도약·돌진·강습 이동 거리 +${Bt.acceleration}%`}},SM=(n,e)=>n==="hiveMind"&&e!=="current"?{...pa.hiveMind,detail:"다른 적이 죽을 때마다 이동과 원거리 피해 +10% 누적"}:pa[n],wM=Object.keys(pa);function EM(n,e){const t=e.includes("division"),i=n.length>1||n.some(r=>r.archetype==="broodmother")||t&&e.includes("undying"),s=t||n.some(r=>{const a=ti(r);return r.archetype==="broodmother"||r.archetype!=="artillery"&&(r.archetype==="pouncer"?a.advance>0:a.approach>0)});return new Set(e).size===e.length&&e.every(r=>{switch(r){case"symbiosis":case"hiveMind":case"absorption":return i;case"acceleration":case"frenzy":return s;default:return Object.hasOwn(pa,r)}})}function TM(n,e){const t=(e.includes("overgrowth")?Bt.growth:0)+(e.includes("lowTemperature")?Bt.coldHp:0),i=t?Math.max(1,Math.round(n.hp*(100+t)/100)):n.hp,s=n.initialHp===void 0?i:Math.max(1,Math.round(i*n.initialHp/n.hp)),r=e.includes("carapace")?Bt.shield:0;return{maxHp:i,hp:s,maxShield:r,shield:r}}function po(n,e){return n.filter(t=>t.hp>0&&t.id!==e.id).sort((t,i)=>Io(t.position,e.position)-Io(i.position,e.position)||t.order-i.order||t.id.localeCompare(i.id))[0]}function Kf(n,e){n.hp>0&&(n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*e/100)))}function AM(n,e){if(n.mutations.includes("hiveMind"))for(const t of e)t.hiveStacks++;if(n.mutations.includes("absorption")){const t=po(e,n);t&&Kf(t,Bt.absorption)}return n.mutations.includes("undying")&&!n.revivalSpent&&(n.revivalSpent=!0,n.revivalPending=!0),n.mutations.includes("division")&&n.origin==="initial"&&!n.splitSpent?(n.splitSpent=!0,!0):!1}function Jf(n){n.mutations.includes("regeneration")&&Kf(n,Bt.regeneration)}function Sh(n,e){const t=n.mutations.includes("acceleration")?Bt.acceleration:0,i=n.mutations.includes("frenzy")?Bt.frenzy*(1-n.hp/n.maxHp)**2:0,s=t+(n.era==="current"?Bt.hive:10)*n.hiveStacks+i;return s===0?e:e*(100+s)/100}const RM=(n,e)=>n.era==="current"?e:Math.round(e*(100+10*n.hiveStacks)/100);function CM(n){if(n.hp<=0||n.revivalPending||n.shield>=n.maxShield)return 0;const e=n.maxShield-n.shield;return n.shield=n.maxShield,e}const PM=(n,e,t)=>t.includes("lowTemperature")?Math.min(e,Math.max(0,n*(1+Bt.coldCooling/100))):n;function Qf(n,e){const t=n.hp,i=Math.min(n.shield??0,e),s=Math.max(0,t-(e-i)),r=t===1/0?0:t-s,a={...n,hp:s};return i&&(a.shield=n.shield-i),s||(a.wound=0,a.explosionStack=0,a.previousQualifyingHit=null,a.qualifyingHitCount=0),{next:a,allocation:{assigned:e,absorbed:i,before:t,after:s,removed:r}}}function Uo(n,e,t,i=0,s,r=[],a,o,c=!1){const l=typeof t=="number"?n.vulnerable?.percent??0:t.vulnerabilityPercent,d=E=>l?Math.round(E*(100+l)/100):E,u=typeof t=="number"?d(t):Math.round(t.base*(100+l)*t.heatPercent/1e4);if(n.hp<=0||n.phase==="victory"||n.phase==="defeat"||!(u>0))return;if(!Number.isInteger(u))throw new RangeError("보정 피해는 반올림이 끝난 정수여야 합니다.");if(!Number.isSafeInteger(i)||i<0)throw new RangeError("전이율은 0 이상의 정수 베이시스 포인트여야 합니다.");const f=e!=="environment"&&e!=="explosion"&&e!=="burst",h=n.previousQualifyingHit;let g=f&&h?Math.max(h.ownTransferBps,i):0;f&&h&&s&&(g||n.vulnerable)&&(g=s.transferRate(g,!!n.vulnerable,r,a));const v=f&&h?Number(BigInt(h.finalDamage)*BigInt(g)/10000n):0,m=d(v),p=e==="explosion"&&!c?0:d(n.wound),_=u+p+m,y=o===void 0?0:Math.floor(_*No.share/100),{next:x,allocation:M}=Qf(n,_-y),w={source:e,modifiedDamage:u,ownTransferBps:i,appliedTransferBps:g,impactBonus:m,woundDamage:p,damage:_,...M};return x.hp>0&&f&&(x.previousQualifyingHit={finalDamage:_,ownTransferBps:i},x.qualifyingHitCount++),{hit:w,state:x,forwarded:y}}function LM(n,e,t,i,s=0,r,a,o=[],c,l=[],d=s,u,f="current"){const h=[...n],g=h[e],v=[],m=[];let p=0,_=null;if(!t||!g||g.hp<=0||g.phase==="victory"||g.phase==="defeat")return{formation:h,hits:v,attemptedHits:p,explosion:_,stackGrants:m,remainingAtOrigin:0};const y=c??h.flatMap((w,E)=>w.hp>0&&Math.abs(E-e)<=ha.diagnosticLaneRadius?[E]:[]),x=g.explosionStack;for(const[w,E]of i.entries()){const R=l[w]??e,b=h[R];if(b.hp<=0)continue;p++;const S=u?.(h,b),A=S&&h.indexOf(S),D=Uo(b,t,typeof E=="number"?E:E(b),w===0?d:s,a,o,w,A);if(D){if(D.forwarded&&S&&A!==void 0){const{next:z,allocation:U}=Qf(S,D.forwarded);h[A]=z,D.hit.shared={lane:A,...U}}v.push({...D.hit,directIndex:w,lane:R}),h[R]={...D.state,directHitsThisTurn:b.directHitsThisTurn+1,...(f==="current"||f==="v15")&&{hasDirectHit:!0}}}}let M=x;if(x>0&&(f!=="v11"||v.some(w=>w.lane===e))){_={origin:e,power:x,hits:[]};for(const w of y){const E=h[w],R=Uo(E,"explosion",r?.vulnerabilityFactor?{base:x,heatPercent:100,vulnerabilityPercent:(E.vulnerable?.percent??0)*r.vulnerabilityFactor}:x,0,void 0,[],void 0,void 0,f!=="current");R&&(_.hits.push({lane:w,hit:R.hit}),h[w]=R.state)}if(f==="current")M=Math.max(0,x-(r?.stackCost??ha.stackCost));else{const w=Yf(r),E=a?.adjust("explosionConsumptionPercent",w,o,{max:100})??w;M=f==="v15"?Number(BigInt(x)*BigInt(1e4-Math.round(E*100))/10000n):Math.floor(x*(100-E)/100)}}for(const w of y){const E=h[w];if(!E.hp)continue;const R=w===e?M:E.explosionStack,b=w===e?r?.stack:r?.adjacentStack,S=a?.stackGrant(E,b??0,w,o)??b??0;S&&m.push({lane:w,amount:S});const A=R+S;A!==E.explosionStack&&(h[w]={...E,explosionStack:A})}return{formation:h,hits:v,attemptedHits:p,explosion:_,stackGrants:m,remainingAtOrigin:M}}class IM{constructor(e,t=!1){this.bank=e,this.retainFailedTypes=t}bank;retainFailedTypes;activated=new Set;pending=new Map;attacks=0;prepared=0;activate(e,t,i){const s=e==="heat_charge_round"?Math.min(20,Math.floor(i/2)):0,r=e==="heat_charge_round"?Math.floor(s*1.5):e==="bank_round"?Math.min(18,this.attacks*6):1,a=this.pending.get(e),o=e==="lead_round"&&t!==0?"첫 탄 조건 불충족":r?a&&a.value>=r?"중복 · 추가 효과 없음":"":e==="bank_round"?"앞선 공격 없음":"사용할 열 없음",c={index:t,round:e,value:r,heatBefore:i,heatAfter:i-(o?0:s),applied:!o,note:o||(e==="bank_round"||e==="heat_charge_round"?"+"+r:Ye[e].summary)};return(this.retainFailedTypes||!o)&&this.activated.add(e),o||(this.pending.set(e,c),e==="bank_round"&&(this.prepared=r)),c}consumeAttack(){this.attacks++,this.bank=0;for(const e of this.pending.keys())Ye[e].scope==="다음 탄"&&this.pending.delete(e)}}function Fo(n,e,t="current"){const i=Array.from(n);return e>0&&i.length===e&&i.every(s=>Pn(s,t))?Object.freeze(i):null}function wh(n){return n.before>0&&n.after===0||n.shared&&n.shared.before>0&&n.shared.after===0}function DM(n,e,t=0,i="current",s=!1){if(n.some(U=>!Pn(U,i)))throw new RangeError("해당 판본에서 사용할 수 없는 탄약입니다.");const r=Es(i),a=i==="original"||i==="expanded",o=jo(i),c=new Map;for(const U of n)c.set(U,(c.get(U)??0)+1);const l=Math.max(0,...c.values());let d={source:null,bonus:0};const u=new IM(t,!r);let f,h=0,g,v=!1,m,p=!1,_=!1;const y=new In(e,i);function x(U,F,O){const X=[],$=O.hasFired?O.weaponHeat:y.adjust("openingHeat",O.weaponHeat,X),ne=u.activate(U,F,$);return!a&&ne.applied&&(U==="overheat_round"&&(ne.heatAfter+=12),U==="insulate_round"&&(ne.heatAfter+=20)),ne.heatAfter+=y.adjust("heatOnShot",0,X,{shot:F+1}),m=U,g=void 0,v=!a&&ne.applied,{...ne,activations:X}}function M(U,F,O,X,$,ne,ce,ae){const J=n[O];if(Jt(J))throw new Error("지원탄에는 공격 표적을 지정할 수 없습니다.");const ee=_;_=!1;let se=U[F];const B=u.pending,N=[];if(J!=="copy"){const tt=o[J].base;let yt=0;if(J==="follow_up"){const ci=y.adjust("inheritancePercent",o.follow_up.previousRatio*100,N);yt=h*ci/100}if(J==="finisher"&&O===n.length-1&&(yt=tt*o.finisher.lastBonus),J==="execution"&&Number.isFinite(se.maxHp)&&se.hp*100<=se.maxHp*o.execution.threshold&&(yt=tt*o.execution.bonus),J==="resonance"&&(yt=l*o.resonance.perRound),J==="mixed"&&(yt=c.size*o.mixed.perType),J==="convergence_round"&&(yt=se.qualifyingHitCount*o[J].perPriorHit),J==="relay_round"&&f!==void 0&&F!==f){const ci=a?75:y.adjust("inheritancePercent",75,N);yt=Math.min(24,Math.floor(h*ci/100))}d={source:J,bonus:yt},J==="linked_round"&&(d.linkedHits=Math.min(2,u.activated.size)),J==="pursuit_round"&&g!==void 0&&g!==o[J].family&&(d.pursuitDamage=o[J].pursuitDamage)}const{source:W,bonus:le}=d;let te=X.hasFired?X.weaponHeat:y.adjust("openingHeat",X.weaponHeat,N);const me=W==="vent_round"?Math.min(te,20):0;te-=me;const Ne=W==="transmute_round"?Math.min(4,se.wound):0;Ne&&(se={...se,wound:se.wound-Ne},U=U.map((tt,yt)=>yt===F?se:tt));let Te=W?se.vulnerable?.percent??0:0;W==="pain"&&(Te*=o.pain.bonusFactor);const I=W?o[W]:void 0,j=I?.base??0,K=I&&"hits"in I?I.hits:1,ie=j>0?Array(K).fill(j):[];I&&"secondHit"in I&&ie.push(I.secondHit),d.pursuitDamage&&ie.push(d.pursuitDamage);const re=[];W==="fork_round"&&ne!==void 0&&(re[ie.length]=ne,ie.push(j));for(let tt=0;tt<(d.linkedHits??0);tt++)ie.push(a?4:6);B.has("repeat_round")&&j&&ie.push(j);const ve=B.has("terminal_round")&&j?(W==="finisher"&&!le?j:0)+(a?0:(n.length-O-1)*5):0,ue=B.has("preserve_round")&&J!=="standard"&&(a||!!W),xe=me+ve+(ue&&!a?10:0)+u.bank+(B.get("heat_charge_round")?.value??0)+(B.has("lead_round")?6:0),Be=B.has("amplify_round")?2:1,ze=I&&"transferBps"in I?I.transferBps:0,L=B.has("conduct_round"),T=L&&!a?Math.max(5e3,ze):ze,G=se.hp;let Z=0;const de=[],Q=ie.map((tt,yt)=>tt+(yt===0?le+xe:0)),Pe=r?Q:ie,_e=qf(Pe),Le=ie.map((tt,yt)=>ci=>{const Ar=y.direct(Q[yt],{magazine:n,slot:O,hit:yt,hits:ie.length,originalBase:Pe[yt],highestHit:_e,setupBefore:v,target:ci,afterKill:ee,previousRound:m,firedDirectHitThisTurn:p||yt>0,threatens:ae&&(()=>ae(ci))},N);de.push({original:tt,adjusted:Ar});const Ca=re[yt]===void 0?Te:ci.vulnerable?.percent??0;return Z+=Ar*(100+Ca)/100,{base:Ar,vulnerabilityPercent:Ca,heatPercent:kc(te)}}),Ie=I&&"stack"in I?{...I,stack:I.stack*Be,adjacentStack:("adjacentStack"in I?I.adjacentStack:0)*Be}:yr(i)&&W==="pain"?{stack:0,vulnerabilityFactor:o.pain.bonusFactor}:void 0,he=LM(U,F,W?J:null,Le,T,Ie,y,N,$,re,L&&a?Math.max(3e3,T):T,ce,i==="current"?"current":r?"v15":s?"pre-detonation-fix":"v11");se=he.formation[F];const{hits:Me,explosion:Oe,attemptedHits:Ue}=he,Se=ie.slice(0,Ue).reduce((tt,yt)=>tt+yt,0),je=Me.reduce((tt,yt)=>tt+yt.damage,0)+(Oe?.hits.find(tt=>tt.lane===F)?.hit.damage??0);h=Me.reduce((tt,yt)=>tt+yt.modifiedDamage,0);const k=se.hp,fe=W==="vulnerability"&&k>0,ye=k>0&&I&&"wound"in I?I.wound*Be:0,Ae=fe?y.vulnerability(se.vulnerable,o.vulnerability.turns,N):se.vulnerable,pe=fe?Ae.percent:0,oe=fe?Ae.remaining:0,Ce=he.stackGrants.length>0;v=a?fe&&!Me.length&&!Oe?.hits.length:fe||ye>0||k>0&&Ne>0||Ce;const We=o[J].heat*(B.has("overheat_round")?2:1),pt=te+(r?y.adjust("heatOnAttack",We,N,{shot:u.attacks+1}):y.adjust("heatOnShot",We,N,{shot:O+1}));m=J,p||=Me.length>0,f=F,g=o[J].family;const ct=k>0&&I&&"echoDamage"in I?I.echoDamage:void 0,rn=i==="current"&&!se.hp?0:y.stackGrant(se,Ne*(a?2:3)*(r?Be:1),F,N);rn&&he.stackGrants.push({lane:F,amount:rn}),he.formation[F]={...se,shotsThisTurn:se.shotsThisTurn+1,wound:se.wound+ye,explosionStack:se.explosionStack+rn,vulnerable:Ae};const bn=G===1/0?0:G-k,Aa={amplify_round:!!ye||Ce||r&&rn>0,conduct_round:Me.some(tt=>tt.ownTransferBps>ze),repeat_round:!!j&&Me.some(tt=>tt.directIndex===ie.length-1),preserve_round:ue,terminal_round:!!ve,overheat_round:o[J].heat>0,lead_round:!!j,heat_charge_round:!!j,bank_round:!1,insulate_round:!1},li=[...B.values()].filter(tt=>["다음 탄","남은 탄"].includes(o[tt.round].scope)).map(tt=>({index:tt.index,useful:Aa[tt.round]})),wr=u.bank;u.consumeAttack();const Ra={index:O,round:J,stackGrants:he.stackGrants,supportUses:li,preserved:ue,bankUsed:wr,spentHeat:me,convertedWound:Ne,convertedStack:rn,before:G,after:k,removed:bn,baseDamage:Se,preHeatDamage:Z,damage:je,percent:Te,applied:fe,heatBefore:te,heatAfter:pt,hits:Me,woundApplied:ye,source:W,bonus:le,explosion:Oe,appliedVulnerability:pe,...r&&{vulnerabilityTurns:oe},activations:N,directBases:de},Er=a||k>0?2:1,Zi=Math.floor(U[F].wound/Er),Tr=Math.floor(he.remainingAtOrigin/Er),As=W==="bequest_round"&&(Zi||Tr)&&(!a||Me.some(tt=>tt.lane===F&&tt.after===0))?{wound:Zi,explosionStack:Tr}:void 0;return y.killChain&&(_=Me.some(wh)||!!Oe?.hits.some(({hit:tt})=>wh(tt))),{formation:he.formation,shot:Ra,echoPower:ct,inheritance:As}}function w(U,F,O){const X=[],$=Uo(U,"echo",{base:F,vulnerabilityPercent:U.vulnerable?.percent??0,heatPercent:kc(O)},0,y,X);return $&&{...$,activations:X}}function E(U){const F=[],O=u.pending.has("insulate_round")?ea.turnCoolingBps:y.adjust("coolingRateBps",ea.turnCoolingBps,F);return{cooling:u.pending.has("insulate_round")?0:y.adjust("cooling",U*(O/1e4),F,{max:U}),activations:F}}function R(U,F,O,X){U.inheritance={...X,lane:F},O.wound+=X.wound,O.explosionStack+=X.explosionStack,a||(v=!0)}const b=y.adjust("woundLossRateBps",ea.woundLossBps,[]),S=y.adjust("movementPercent",100,[]),A=y.adjust("preventWoundDecay",0,[])>0;function D(U){return NM(U,U.vulnerable&&A?0:b)}return{fire:M,echo:w,cool:E,flash:(U,F)=>y.applyDeathFlash(U,F),activate:x,support:u,inherit:R,endTurn:D,woundLossBps:b,movementPercent:S}}function NM(n,e=ea.woundLossBps){const t=Number(BigInt(n.wound)*BigInt(1e4-e)/10000n);return{...n,shotsThisTurn:0,directHitsThisTurn:0,wound:t,previousQualifyingHit:null,qualifyingHitCount:0}}function UM(n){return{...n,vulnerable:pM(n.vulnerable)}}const FM=5,ep=n=>n==="current"?FM:100,zM={artillery:1,shockwave:2},OM={artillery:12,shockwave:18},bs={damage:1,radiusMeters:2.5},kM=2,tp=.5;function Fd(n,e=!1,t=[],i="initial",s="current"){return{...structuredClone(n),...TM(n,t),mutations:t,origin:i,era:s,aiStep:0,life:1,settledLife:0,revivalSpent:!1,revivalPending:!1,splitSpent:!1,hiveStacks:0,awaitingPlanning:i==="division",shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0,wound:0,explosionStack:n.initialExplosion??0,...e&&n.archetype==="broodmother"?{summonsRemaining:kM}:{},bossPhase:e&&n.archetype==="colossus"?(n.initialHp??n.hp)<=n.hp*tp?2:1:void 0,vulnerable:n.initialVulnerability?{percent:n.initialVulnerability,remaining:Ts.vulnerability.turns}:null}}function BM(n,e,t,i){return n.map(s=>Fd(s,e,t,"initial",i)).sort((s,r)=>s.order-r.order)}const wa=n=>n.hp>0||n.revivalPending,zd=n=>Math.hypot(n.position.x,n.position.z),Bc=n=>n.era==="current"&&n.archetype==="burstSac"&&zd(n)<=bs.radiusMeters;function np(n){return n.enemies.some(wa)||n.divisionQueue.length>0}function ip({arena:n,enemies:e,divisionQueue:t},i){const s=e.filter(wa);for(const r of[...t]){if(s.length>=ki)break;const a={id:"split-"+r.id,order:0,archetype:"remnant",hp:Do(No.childHp,r.floor),floor:r.floor,position:r.position,overrides:{approach:No.childStep}};for(;e.some(l=>l.id===a.id);)a.id+="-";const o=Ud(n,s,a,zd(r));if(!o)continue;const c=Fd({...a,position:o,order:Lo(e)},!0,r.mutations,"division",r.era);e.push(c),s.push(c),t.splice(t.indexOf(r),1),i.push({type:"spawn",enemyId:c.id})}}function sp(n){return n.bossPhase===1&&n.hp>0&&n.hp<=n.maxHp*tp}function rp(n){sp(n)&&(n.bossPhase=2,n.aiStep=0)}function ap(n,e,t){const{enemies:i,divisionQueue:s}=n,r=[],a=[];for(;;){const c=i.find(f=>!f.hp&&f.settledLife<f.life);if(!c)break;if(c.settledLife=c.life,a.push(c),r.push({type:"death",enemyId:c.id}),c.archetype!=="burstSac")continue;if(c.era==="current"){r.push({type:"rupture",enemyId:c.id,damage:Bc(c)?t?.()??0:0});continue}const{burstDamage:l,burstRadius:d}=ti(c),u=[];for(const f of fa(i,c,d)){const h=Uo(f,"burst",l);h&&(Object.assign(f,h.state),u.push({targetId:f.id,hit:h.hit}))}r.push({type:"burst",enemyId:c.id,hits:u})}const o=i.filter(c=>c.hp>0);o.forEach(rp);for(const c of a)e?.(o),AM(c,o)&&s.push({id:c.id,floor:c.floor,position:{...c.position},mutations:c.mutations,era:c.era});return ip(n,r),r}function HM(n){const{enemies:e,arena:t}=n,i=[];e.forEach(Jf);for(const s of e){const r=CM(s);r&&i.push({type:"shieldRestore",enemyId:s.id,amount:r,max:s.maxShield})}for(const s of e){if(!s.revivalPending)continue;const r=Ud(t,e.filter(wa),s,zd(s));if(!r)throw new RangeError("부활 위치를 확보할 수 없습니다.");s.position=r,s.life++,s.revivalPending=!1,s.hp=1,s.shield=0,rp(s),i.push({type:"revive",enemyId:s.id})}ip(n,i);for(const s of e)s.awaitingPlanning=!1;return i}function Ea(n,e=n.aiStep){if(n.bossPhase===2)return e%2===0?"windup":"ranged";if(n.summonsRemaining===0)return"move";const{preparation:t}=ti(n);switch(n.archetype){case"pouncer":return e%(t+1)<t?"prepare":"leap";case"artillery":return e<t?"aim":"ranged";case"broodmother":return e%(t+1)===0?"summon":"move";case"rambeast":case"colossus":{const i=e%(t+2);return i===0?"move":i<=t?n.archetype==="colossus"?"windup":"brace":n.archetype==="colossus"?"heavyAdvance":"charge"}default:return"move"}}const VM=new Set(["prepare","brace","aim","windup"]);function GM(n){return n.hp>0&&n.aiStep>0&&VM.has(Ea(n,n.aiStep-1))}function $M(n){const e=Ea(n);if(n.bossPhase===2)return e==="windup"?"2단계 · 충격파 준비":"2단계 · 충격파";const{preparation:t}=ti(n),s=e==="aim"?`포격 준비 ${n.aiStep+1}/${t}`:{move:"접근",prepare:"도약 준비",leap:"도약",brace:"돌진 준비",charge:"돌진",aim:"포격 준비",ranged:"포격",summon:"소환",skipSummon:"소환 대기",windup:"강습 준비",heavyAdvance:"강습"}[e];return n.bossPhase===1?`1단계 · ${s}`:s}function Od(n,e=Ea(n),t=100){const i=s=>Sh(n,t===100?s:s*t/100);return e==="move"?i(ti(n).approach):e==="leap"||e==="charge"?i(ti(n).advance):e==="heavyAdvance"?Sh(n,ti(n).advance):0}function kd(n,e=Ea(n),t=100){if(n.hp<=0)return;if(e==="ranged"){const a=n.bossPhase===2?"shockwave":"artillery";return{kind:"ranged",cause:a,damage:RM(n,(n.era==="current"?zM:OM)[a])}}const i=Math.hypot(n.position.x,n.position.z),s=Od(n,e,t);if(s>0&&Math.max(0,i-s)<=_M(n))return{kind:"contact"}}function op(n,e,t,i=!1,s=100){let r=Ea(t);const a=[],o=ti(t),c=kd(t,r,s);switch(t.aiStep++,r){case"ranged":i&&t.archetype==="artillery"&&(t.aiStep=0);break;case"summon":{let l=e.length+1;const d=t.floor?"spawn-"+t.id+"-":"spawn-";for(;e.some(h=>h.id===d+l);)l++;const u={id:d+l,order:0,archetype:"remnant",hp:Do(o.summonHp,t.floor),floor:t.floor,position:t.position,ownerId:t.id},f=xM(n,e.filter(wa),u,t.position);if(!f){r="skipSummon";break}e.push(Fd({...u,position:f,order:Lo(e)},i,t.mutations,"summon",t.era)),t.summonsRemaining!==void 0&&t.summonsRemaining--,a.push({type:"spawn",enemyId:u.id,ownerId:t.id});break}case"move":case"leap":case"charge":case"heavyAdvance":{const l=Math.hypot(t.position.x,t.position.z),d=Od(t,r,s),u=Math.max(0,l-d),f=l>0?u/l:0;t.position={x:t.position.x*f,z:t.position.z*f};break}}return{action:r,threat:c,events:a}}function WM(n,e,t=100){const i=new Map,s=structuredClone(e.filter(wa)),r=s.filter(a=>a.hp>0&&!a.awaitingPlanning);for(const a of r){const{threat:o}=op(n,s,a,!0,t);o&&i.set(a.id,{inTurns:1,threat:o})}s.forEach(Jf);for(const a of r){if(i.has(a.id))continue;const o=kd(a,void 0,t);o&&i.set(a.id,{inTurns:2,threat:o})}return i}function lp(n,e="current"){if(!Object.entries(n).every(([t,i])=>Pn(t,e)&&t!=="standard"&&Number.isSafeInteger(i)&&i>=0))throw new RangeError("특수탄 보유량은 0 이상의 정수여야 합니다.");return{...n}}function ma(n,e,t=[]){if(e==="standard")return 1/0;const i=n[e]??0;return!Number.isSafeInteger(i)||i<0?0:i-t.filter(s=>s===e).length}function $r(n,e,t,i="current"){const s=[];for(let r=0;r<t;r++){const a=e[r];s.push(Pn(a,i)&&ma(n,a,s)>0?a:null)}return s}function hr(n,e,t="current"){const i=$r(n,e,e.length,t);return e.every((s,r)=>i[r]===s)}function Eh(n,e){if(e==="standard")return n;const t=ma(n,e);if(t<1)throw new RangeError("남은 탄약이 부족합니다.");return{...n,[e]:t-1}}function cp(n,e,t){if(!yr(t)||!e.rail)return;const i=new In(e,t);Wr(n.stats,i.applyPlanningVulnerability(n.enemies,n.turns,s=>Math.hypot(s.position.x,s.position.z)))}function mo(n,e,t,i,s=[],r="current",a={}){if(n.enemies.length>ki)throw new RangeError("최대 네 마리까지 배치할 수 있습니다.");if(i!==void 0&&(!Number.isSafeInteger(i)||i<=0||i>ep(r)))throw new RangeError("진입 체력이 올바르지 않습니다.");const o=BM(n.enemies,i!==void 0,s,r),c={arena:{...n.arena},enemies:o,playerHp:i,mutations:s,divisionQueue:[],targetId:o.find(l=>l.id===t)?.id??o[0]?.id??"",weaponHeat:n.initialHeat??0,hasFired:!1,turns:0,phase:"planning",ownedAmmo:{...e},remainingAmmo:lp(e,r),stats:{cartridges:0,hits:0,damageTaken:0,usedAmmo:{},hpRemoved:0,absorbed:0,overkill:0,kills:0,summons:0,damage:{direct:0,echo:0,wound:0,impact:0,explosion:0,burst:0},activations:{}}};return cp(c,a,r),c}function dp(n,e){return n.phase!=="planning"||!n.enemies.some(t=>t.id===e&&t.hp>0)?n:{...n,targetId:e}}function zr(n){const e=n.enemies.find(i=>i.id===n.targetId);if(e&&e.hp>0)return;const t=n.enemies.filter(i=>i.hp>0);n.targetId=(t.find(i=>i.order>(e?.order??-1/0))??t[0])?.id??""}function Hc(n,e,t){if(n.playerHp===void 0)return 0;const i=Math.min(n.playerHp,t);return n.playerHp-=i,n.stats.damageTaken+=i,i&&n.playerHp===0&&(n.deathCause=e),i}function XM(n,e,t,i){const s=n.enemies.find(h=>h.id===n.targetId),r=n.enemies.indexOf(s),a=Es(i),o=a?ha.radiusMeters:n.arena.neighborRadius,c=fa(n.enemies.filter(h=>h.hp>0),s,o),l=n.enemies.flatMap((h,g)=>h===s||c.includes(h)?[g]:[]),d=po(c,s),u=e.fire(n.enemies,r,t,n,l,d&&n.enemies.indexOf(d),n.mutations.includes("symbiosis")?po:void 0,h=>!h.awaitingPlanning&&!(ri(i)&&sp(h))&&!!kd(h,void 0,e.movementPercent));n.enemies=u.formation;const f=ap(n,h=>e.flash(h,u.shot.activations),()=>Hc(n,"rupture",bs.damage));if(u.inheritance){const h=a?n.enemies.filter(v=>c.some(m=>m.id===v.id)):i==="v11"?n.enemies:fa(n.enemies,s,o),g=po(h,s);g&&e.inherit(u.shot,n.enemies.indexOf(g),g,u.inheritance)}return{...u,events:f}}function go(n,e){n.hits++;const t=e.removed+(e.shared?.removed??0),i=e.absorbed+(e.shared?.absorbed??0);n.hpRemoved+=t,n.absorbed+=i,n.overkill+=e.damage-t-i,n.damage.wound+=e.woundDamage,n.damage.impact+=e.impactBonus;const s=e.source==="echo"||e.source==="explosion"||e.source==="burst"?e.source:"direct";n.damage[s]+=e.modifiedDamage}function Wr(n,e){for(const{id:t}of e)n.activations[t]=(n.activations[t]??0)+1}function io(n,e){for(const t of e)if(t.type==="death"&&n.kills++,t.type==="spawn"&&n.summons++,t.type==="burst")for(const{hit:i}of t.hits)go(n,i)}function*vo(n,e,t={},i=n.enemies[0]?.era??"current",s=!1){if(n.phase!=="planning"||e.length>Ms(t,void 0,"p220",i,n.turns))return;const r=Fo(e,e.length,i);if(!r||!hr(n.remainingAmmo,r,i)||!n.enemies.some(m=>m.hp>0))return;const a=structuredClone(n);a.phase="firing",zr(a);const o=DM(r,t,n.bank,i,s),c=[],l=(m,p=[])=>({...m,state:structuredClone(a),events:p});function d(m){return zr(a),a.phase=m,delete a.bank,delete a.effects,a.finalStock={...a.remainingAmmo},a.remainingAmmo=lp(a.ownedAmmo,i),a.weaponHeat=0,l({kind:m})}for(const[m,p]of r.entries()){if(a.playerHp===0||!a.enemies.some(w=>w.hp>0))break;if(a.stats.cartridges++,a.stats.usedAmmo[p]=(a.stats.usedAmmo[p]??0)+1,Jt(p)){const w=o.activate(p,m,a);Wr(a.stats,w.activations),a.hasFired=!0,a.weaponHeat=w.heatAfter,a.remainingAmmo=Eh(a.remainingAmmo,p),a.effects=[...o.support.pending.values()],yield l({kind:"support",support:w});continue}const _=a.targetId,{shot:y,echoPower:x,events:M}=XM(a,o,m,i);y.preserved||(a.remainingAmmo=Eh(a.remainingAmmo,p)),a.effects=[...o.support.pending.values()],a.bank=o.support.bank;for(const w of y.hits)go(a.stats,w);for(const{hit:w}of y.explosion?.hits??[])go(a.stats,w);Wr(a.stats,y.activations),a.weaponHeat=y.heatAfter,a.hasFired=!0,x&&c.push({shotIndex:m,targetId:_,power:x,heat:y.heatBefore}),io(a.stats,M),zr(a),yield l({kind:"shot",shot:y,targetId:_},M)}for(const m of c){if(a.playerHp===0)break;const p=a.enemies.find(M=>M.id===m.targetId&&M.hp>0);if(!p)continue;const _=o.echo(p,m.power,m.heat);if(!_)continue;Object.assign(p,_.state);const y={shotIndex:m.shotIndex,hit:_.hit,activations:_.activations};go(a.stats,_.hit);const x=ap(a,M=>o.flash(M,_.activations),()=>Hc(a,"rupture",bs.damage));Wr(a.stats,_.activations),io(a.stats,x),zr(a),yield l({kind:"echo",echo:y,targetId:m.targetId},x)}const{cooling:u,activations:f}=o.cool(a.weaponHeat),h=PM(u,a.weaponHeat,a.mutations);if(a.bank=o.support.prepared,delete a.effects,a.turns++,a.weaponHeat-=h,a.enemies=a.enemies.map(o.endTurn),Wr(a.stats,f),yield l({kind:"turn",cooling:h,activations:f}),a.playerHp===0){yield d("defeat");return}if(!np(a)){yield d("victory");return}const g=a.enemies.filter(m=>m.hp>0&&!m.awaitingPlanning);a.phase="approach";for(const m of g){if(m.hp<=0)continue;const{action:p,events:_,threat:y}=op(a.arena,a.enemies,m,a.playerHp!==void 0,o.movementPercent);let x=0,M=!1;if(y&&(a.playerHp===void 0?M=!0:(x=Hc(a,y.kind==="contact"?"contact":y.cause,y.kind==="contact"?a.playerHp:y.damage),M=a.playerHp===0)),io(a.stats,_),yield l({kind:"approach",actorId:m.id,action:p,damage:x,lethal:M},_),M){yield d("defeat");return}}a.enemies=a.enemies.map(UM);const v=HM(a);io(a.stats,v),zr(a),cp(a,t,i),a.phase="planning",yield l({kind:"cleanup"},v)}function qM(n){return n.state.enemies.some(e=>e.hp>0)?n.kind==="approach"?n.lethal?0:500:n.kind==="support"||n.kind==="shot"||n.kind==="echo"?300:0:np(n.state)&&(n.kind==="shot"||n.kind==="echo")?650:0}function Nt(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function up(n,e){const t=URL.createObjectURL(new Blob([e],{type:"application/json"})),i=document.createElement("a");i.href=t,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}const jM={explosive:1,highExplosive:3,stickyCharge:1,dispersal:1,residual:1},YM=n=>jM[n]??0,ZM=n=>YM(n)>=3,Hl=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),Th=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),KM={planning:"사격 준비",firing:"자동 사격 중",approach:"감염체 행동",victory:"승리",defeat:"패배"},hp=`<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>${ft("heat")} 무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>`;function fp(n,e,t,i,s=[]){const r=h=>n.querySelector(h),{state:a}=t,o=t.frames.at(-1);r("[data-phase-label]").textContent=s.length?"사격 후 행동 예상":KM[a.phase];const c=a.phase==="planning"?0:t.frames.filter(h=>h.kind==="shot"||h.kind==="support").length;if(e.setAttachments(t.loadout,t.slots.length),e.setLabRounds(t.slots.filter(Boolean).length-c),i==="shot"&&o?.kind==="shot"&&e.showLabShot(o.targetId,Ye[o.shot.round].name,ZM(o.shot.round),o.shot.explosion?.power),i==="approach"&&o?.kind==="approach"&&e.showLabAction(o.actorId,o.action),i&&o?.kind===i)for(const h of o.events)(h.type==="burst"||h.type==="rupture")&&e.showLabBurst(h.enemyId);e.setLabEnemies(a.enemies.map(h=>({...h,...h.position,small:h.origin==="division",prepared:GM(h)})),a.targetId,a.arena),e.setWeaponHeat(a.weaponHeat,i==="reset"||i==="victory"||i==="defeat"),r("[data-weapon-heat]").textContent=Hl.format(a.weaponHeat),r("[data-heat-multiplier]").textContent="×"+Dd(a.weaponHeat).toFixed(2),r("[data-turns]").textContent=String(a.turns);const l=new Map(o?.events.flatMap(h=>h.type==="shieldRestore"?[[h.enemyId,h.amount]]:[])),d=s.find(h=>h.kind==="turn")?.state,u=mM(t.loadout,t.era),f=a.playerHp!==void 0&&a.phase==="planning"&&d?.playerHp!==0?WM(a.arena,d?.enemies??a.enemies,u):void 0;r(".lab-targets").innerHTML=a.enemies.filter(h=>h.hp>0||h.revivalPending).map(h=>{const g=h.origin==="division"?"소형 잔존자":$t[h.archetype].name;if(h.revivalPending)return`<button class="target-card" disabled><strong>${h.order} · ${g}</strong><span>↻ 부활 대기 · 체력 1${h.maxShield?" · 보호막 0":""}</span></button>`;const v=d?.enemies.find(S=>S.id===h.id)??h,m=Od(v,void 0,u),p=v.hp<=0?v.revivalPending?"↻ 부활 예정":"처치 예상":h.awaitingPlanning?"분열 직후 · 대기":$M(v)+(m&&a.playerHp!==void 0?" "+Th.format(m)+" m":""),_=a.playerHp===void 0?[]:fa(a.enemies.filter(S=>S.hp>0),h,ha.radiusMeters),y=f?.get(h.id);let x="";if(y){const{inTurns:S,threat:A}=y,D=A.kind==="contact"||(d?.playerHp??a.playerHp)<=A.damage,z=A.kind==="contact"?"접촉 즉사":`피해 ${A.damage}${D?" · 치명":""}`;x=`<span class="threat-forecast" data-threat-turn="${S}"><span>${S===1?"이번 턴":"다음 턴"} 예상</span> <strong${D&&S===1?' class="fatal-intent"':""}>${z}</strong></span>`}const M=h.archetype==="burstSac"&&t.era==="current",w=M?Th.format(Math.hypot(h.position.x,h.position.z))+" m":MM(h.position).replace(" m"," m");Bc(h)&&(x+=`<span class="threat-forecast" data-rupture-warning><strong class="fatal-intent">사망 파열 · ${a.playerHp===void 0?"작전 ":""}${bs.damage} 피해${a.playerHp===1?" · 치명":""}</strong></span>`);const E=[_.length?`<span>인접 ${_.map(S=>S.order+"번").join("·")}</span>`:"",h.hiveStacks?`<span>군체 ×${h.hiveStacks}</span>`:"",M&&!Bc(h)?`<span>사망 파열 ${bs.radiusMeters} m 이내</span>`:"",h.ownerId?"<span>새끼</span>":"",h.wound?`<span>${ft("wound")} 상처 ${h.wound}</span>`:"",h.vulnerable?`<span>${ft("vulnerability")} 취약 +${h.vulnerable.percent}% · ${h.vulnerable.remaining}턴</span>`:"",h.explosionStack?`<span title="${t.era==="current"?"기폭 시 현재 폭발치만큼 피해 · 중심 폭발치 1 소모 · 턴 종료 시 유지":"기존 폭발치만큼 기폭"}">${ft("explosive")} 폭발치 ${h.explosionStack}</span>`:""].filter(Boolean),R=l.get(h.id),b=h.maxShield?`<span class="enemy-shield">${ft("shield")} 보호막 ${h.shield} / ${h.maxShield}</span>
        <i class="shield-bar" aria-hidden="true"><i style="width:${100*h.shield/h.maxShield}%"></i></i>
        ${R?`<span class="enemy-shield">↻ 보호막 +${R} 회복</span>`:""}`:"";return`<button class="target-card" data-target="${Nt(h.id)}" aria-pressed="${a.targetId===h.id}" ${a.phase==="planning"?"":"disabled"}>
        <strong>${h.order} · ${g}</strong><b>${Hl.format(h.hp)} / ${Hl.format(h.maxHp)} 체력</b>
        <i><i style="width:${100*h.hp/h.maxHp}%"></i></i>
        ${b}<span>${w} · ${p}</span>${x}
        ${E.length?`<em class="lab-target-statuses">${E.join("")}</em>`:""}</button>`}).join("")+(a.divisionQueue.length?`<span class="spawn-queue">분열 대기 ${a.divisionQueue.length}마리</span>`:"")}const zo="zombie-shot.combat-lab.v1.setup.",Qn=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),fr=(n,e)=>Object.keys(n).every(t=>e.includes(t)),sr=n=>typeof n=="string"&&n.trim().length>0,Ss=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=0,ta=n=>Ss(n)&&n>0,Oo=n=>typeof n=="number"&&Number.isFinite(n),_o=n=>Oo(n)&&n>=0,Ah=n=>Oo(n)&&n>0,Vc=n=>n===void 0||Ss(n),pp=n=>n.version===1&&sr(n.id)&&sr(n.name)&&typeof n.purpose=="string",Rh={approach:_o,advance:_o,preparation:ta,summonHp:ta,burstDamage:Ss,burstRadius:_o};function JM(n){return Qn(n)&&fr(n,["id","floor","order","position","hp","archetype","overrides","ownerId","initialHp","initialVulnerability","initialExplosion"])&&sr(n.id)&&(n.floor===void 0||ta(n.floor))&&Ss(n.order)&&sr(n.archetype)&&Object.hasOwn($t,n.archetype)&&Qn(n.position)&&fr(n.position,["x","z"])&&Oo(n.position.x)&&Oo(n.position.z)&&ta(n.hp)&&(n.initialHp===void 0||ta(n.initialHp)&&n.initialHp<=n.hp)&&Vc(n.initialVulnerability)&&Vc(n.initialExplosion)&&(n.ownerId===void 0||sr(n.ownerId))&&(n.overrides===void 0||Qn(n.overrides)&&Object.entries(n.overrides).every(([e,t])=>Object.hasOwn(Rh,e)&&Rh[e](t)))}function mp(n){if(!Qn(n)||!fr(n,["version","id","name","purpose","seed","arena","enemies","initialHeat"])||!pp(n)||!Ss(n.seed)||!Vc(n.initialHeat)||!Qn(n.arena)||!fr(n.arena,["halfWidth","depth","neighborRadius"])||!Ah(n.arena.halfWidth)||!Ah(n.arena.depth)||!_o(n.arena.neighborRadius)||!Array.isArray(n.enemies)||n.enemies.length>ki||!n.enemies.every(JM))return!1;const e=n,{enemies:t}=e;return vM(e.arena)&&new Set(t.map(i=>i.id)).size===t.length&&new Set(t.map(i=>i.order)).size===t.length&&t.every(i=>Sa(e.arena,t,i)&&(i.ownerId===void 0||i.archetype==="remnant"&&t.some(s=>s.id===i.ownerId&&s.archetype==="broodmother")))}function QM(n,e,t="current"){if(!Qn(n)||!fr(n,["version","id","name","purpose","weapon","ownedAmmo","attachments","magazine","recipes"])||!pp(n)||n.weapon!=="p220"||!Qn(n.ownedAmmo)||!Qn(n.attachments)||!Object.entries(n.ownedAmmo).every(([r,a])=>Lt(r)&&r!=="standard"&&Ss(a))||!Object.entries(n.attachments).every(([r,a])=>r==="levels"?ri(t)&&Qn(a)&&Object.entries(a).every(([o,c])=>oi(o)&&Ss(c)):ai.includes(r)&&typeof a=="string"&&Yi(a,"p220",r,t)))return!1;const i=Ms(n.attachments,void 0,"p220",t),s=r=>Array.isArray(r)&&!!Fo(r,i);return Array.isArray(n.magazine)&&(e?n.magazine.length===0:s(n.magazine))&&hr(n.ownedAmmo,n.magazine)&&(n.recipes===void 0||Array.isArray(n.recipes)&&n.recipes.every(s))}function ga(n,e=!1,t="current"){return Qn(n)&&n.version===1&&fr(n,["version","stage","build","targetId"])&&mp(n.stage)&&QM(n.build,e,t)&&(n.targetId===void 0||n.stage.enemies.some(i=>i.id===n.targetId))}function gp(n){let e;try{e=JSON.parse(n)}catch{throw new Error("설정 JSON을 읽을 수 없습니다.")}if(!ga(e))throw new Error("설정 버전, 배치, 장비 또는 탄약을 확인하세요.");return e}function vp(n){if(!ga(n))throw new Error("배치와 탄창을 확인하세요.");return JSON.stringify(n,null,2)}function eb(n,e,t=localStorage){if(!sr(n))throw new Error("저장할 이름을 입력하세요.");t.setItem(zo+n.trim(),vp(e))}function tb(n,e=localStorage){const t=e.getItem(zo+n.trim());if(!t)throw new Error("저장된 설정이 없습니다.");return gp(t)}function nb(n=localStorage){const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);i?.startsWith(zo)&&e.push(i.slice(zo.length))}return e.sort((t,i)=>t.localeCompare(i,"ko"))}class Gc{constructor(e,t,i,s="current"){this.era=s,this.loadout=Object.freeze({...e}),this.slots=Object.freeze($r(i,t,this.capacity(e)))}era;slots;loadout;turns=0;hidden=[];capacity(e){return Ms(e,void 0,"p220",this.era,this.turns)}get openingCapacity(){return Ms(this.loadout,void 0,"p220",this.era)}setLevel(e,t){if(!ri(this.era)||!oi(e)||!Number.isSafeInteger(t)||t<0)return!1;const i={...this.loadout.levels,[e]:t};return this.loadout=Object.freeze({...this.loadout,levels:i}),!0}get locked(){return Fo(this.slots,this.capacity(this.loadout))}fit(e,t=this.turns){this.turns=t,this.capacity(this.loadout)!==this.slots.length&&this.setLoadout(this.loadout,e);const i=$r(e,this.slots,this.slots.length);i.some((s,r)=>s!==this.slots[r])&&(this.slots=Object.freeze(i))}setLoadout(e,t){const i=this.capacity(e);if(i!==this.slots.length){const s=[...this.slots,...this.hidden];this.hidden=s.slice(i),this.slots=Object.freeze($r(t,s,i))}this.loadout=Object.freeze({...e})}equip(e,t,i){if(t&&!Yi(t,"p220",e,this.era))return!1;const s={...this.loadout};return t?s[e]=t:delete s[e],this.setLoadout(s,i),!0}candidate(e,t,i){if(!Number.isInteger(e)||e<0||e>=this.slots.length||t!==null&&!Lt(t))return;const s=this.slots.map((r,a)=>a===e?t:r);return hr(i,s)?s:void 0}edit(e,t,i){const s=this.candidate(e,t,i);return s?(this.slots=Object.freeze(s),!0):!1}swap(e,t){if(this.slots[e]===void 0||this.slots[t]===void 0)return!1;const i=[...this.slots];return[i[e],i[t]]=[i[t],i[e]],this.slots=Object.freeze(i),!0}load(e,t){if(e.length>this.slots.length)return!1;const i=Fo(e,e.length);return!i||!hr(t,i)?!1:(this.slots=Object.freeze($r(t,i,this.slots.length)),this.hidden=[],!0)}clear(){this.slots=Object.freeze(this.slots.map(()=>null)),this.hidden=[]}}class _p{constructor(e,t,i,s=[],r="current"){if(this.onChange=t,this.entryHp=i,this.mutations=s,this.era=r,!ga(e,i!==void 0,this.era)||!e.stage.enemies.length)throw new Error("시작 배치를 확인하세요.");this.starting=structuredClone(e),this.state=mo(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations,this.era,e.build.attachments),this.plan=new Gc(e.build.attachments,e.build.magazine,this.state.remainingAmmo,this.era)}onChange;entryHp;mutations;era;starting;state;plan;get slots(){return this.plan.slots}get loadout(){return this.plan.loadout}get snapshot(){return structuredClone(this.starting)}committedCells=[];lastMagazine;intended;modified=!1;history=[];frames=[];generation=0;timer;get shots(){return this.frames.flatMap(e=>e.kind==="shot"?[e.shot]:[])}get echoes(){return this.frames.flatMap(e=>e.kind==="echo"?[e.echo]:[])}get canFire(){return this.state.phase==="planning"&&this.slots.some(Lt)&&hr(this.state.remainingAmmo,this.slots)}currentBuild(){const e=this.plan.openingCapacity,t=e===this.slots.length?this.plan.locked??this.intended:this.history[0]?.magazine;if(!t||t.length!==e)return;const i=structuredClone(this.starting.build);return i.attachments={...this.loadout},i.magazine=[...t],this.modified&&(i.id="custom-build",i.name="사용자 빌드",i.recipes=[]),i}edited(e=!0,t=!1){if(e){this.modified=!0;const i=t&&this.intended?.length===this.slots.length?this.intended:void 0;this.intended=this.plan.locked??i,this.onChange()}return e}changedEquipment(){return this.state.hasFired||(this.state=mo(this.starting.stage,this.starting.build.ownedAmmo,this.state.targetId,this.entryHp,this.mutations,this.era,this.loadout)),this.edited(!0,!0)}equip(e,t){return this.state.phase==="planning"&&this.plan.equip(e,t,this.state.remainingAmmo)&&this.changedEquipment()}setLevel(e,t){return this.entryHp===void 0&&this.state.phase==="planning"&&this.plan.setLevel(e,t)&&this.changedEquipment()}clearAttachments(){return this.state.phase!=="planning"?!1:(this.plan.setLoadout({},this.state.remainingAmmo),this.changedEquipment())}edit(e,t){return this.state.phase==="planning"&&this.edited(this.plan.edit(e,t,this.state.remainingAmmo))}swap(e,t){return this.state.phase==="planning"&&this.edited(this.plan.swap(e,t))}clearMagazine(){return this.state.phase!=="planning"?!1:(this.plan.clear(),this.edited())}loadRecipe(e){return this.state.phase!=="planning"||!this.plan.load(e,this.state.remainingAmmo)?!1:(this.intended=this.plan.locked??void 0,this.starting.build.magazine.every((t,i)=>t===e[i])||(this.modified=!0),this.onChange(),!0)}selectTarget(e){const t=dp(this.state,e);return t===this.state?!1:(this.state=t,this.onChange(),!0)}previewEdit(e,t){if(this.state.phase!=="planning")return;const i=this.plan.candidate(e,t,this.state.remainingAmmo);if(i)return{slots:i,frames:[...vo(this.state,i.filter(Lt),this.loadout,this.era)]}}preview(){const e=this.slots.filter(Lt);return this.canFire?[...vo(this.state,e,this.loadout,this.era)]:[]}fire(){const e=this.slots.filter(Lt);if(!this.canFire)return!1;const t=vo(this.state,e,{...this.loadout},this.era),i={targetId:this.state.targetId,magazine:[...e],attachments:{...this.loadout},fired:[]};this.committedCells=this.slots.flatMap((a,o)=>a?[o]:[]),this.history.push(i),this.intended=this.lastMagazine=e,this.frames=[];const s=++this.generation,r=()=>{for(;s===this.generation;){const a=t.next();if(a.done)return;const o=a.value;if(this.frames.push(o),o.kind==="shot"&&i.fired.push({targetId:o.targetId,round:o.shot.round,damage:o.shot.damage}),this.state=o.state,o.kind==="cleanup"&&this.plan.fit(this.state.remainingAmmo,this.state.turns),this.onChange(o.kind),s!==this.generation)return;const c=qM(o);if(c>0){this.timer=setTimeout(r,c);return}}};return r(),!0}reset(e=this.starting){return!ga(e,this.entryHp!==void 0,this.era)||!e.stage.enemies.length?!1:(this.cancel(),this.starting=structuredClone(e),this.state=mo(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp,this.mutations,this.era,e.build.attachments),this.plan=new Gc(e.build.attachments,e.build.magazine,this.state.remainingAmmo,this.era),this.frames=[],this.history=[],this.committedCells=[],this.lastMagazine=this.intended=void 0,this.modified=!1,this.onChange("reset"),!0)}cancel(){++this.generation,clearTimeout(this.timer)}}function Je(n,e,t){const i=Bh(n);return`<span class="ammo-stat" data-ammo-stat="${n}"${t?` data-ammo-description="${Nt(t)}"`:""}>${ft(n)}<span class="sr-only">${i}${e===""?"":" "}</span>${e===""?"":`<b>${Nt(e)}</b>`}</span>`}function pr(n,{live:e=!1,unit:t=""}={}){const i=n===1/0;return`<span class="ammo-stat" data-ammo-stat="stock"${i?' data-ammo-description="현재 탄약 무제한"':""}>${ft("stock")}<span class="sr-only">${Bh("stock")} </span><b${e?" data-stock":""}${i?' aria-hidden="true"':""}>${i?"∞":n+t}</b>${i?'<span class="sr-only">무제한</span>':""}</span>`}const xp=()=>Je("copy","","같은 탄창에서 직전 원본 탄의 효과 복제 · 원본 없이 발사하면 효과 없음"),Gt=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3}).format;function Ch(n,e,t){const i=n.length>1&&n.every(s=>s===n[0])?`${Gt(n[0])}×${n.length}`:n.map(Gt).join("→");return Je("damage",i,[e,...n.map((s,r)=>`${r+1}타 ${Gt(s)}`),t].filter(Boolean).join(" · "))}function Bd(n,e=new In,t){const i=jo(e.era)[t?.source??n],s=i===Ye.relay_round?i.detail.replace("75%",e.adjust("inheritancePercent",75,[])+"%"):"detail"in i?i.detail:void 0;if(t?.directBases.length){const a=t.directBases.map(o=>o.adjusted);return Ch(a,"보너스 반영 기본 피해",s)}if(n==="copy")return xp();if(i.role==="support")return Je("support",i.scope,i.detail);const r="secondHit"in i?[i.base,i.secondHit]:Array("hits"in i?i.hits:1).fill(i.base);if(i.base){const a=qf(r),o=r.map((c,l)=>e.direct(c,{hit:l,hits:r.length,originalBase:c,highestHit:a}));if(o.some((c,l)=>c!==r[l]))return Ch(o,"장착 효과 반영 기본 피해",s)}return"secondHit"in i?Je("damage",`${i.base}→${i.secondHit}`,`기본 피해 · 첫 타격 ${i.base}, 두 번째 타격 ${i.secondHit}`):"hits"in i?Je("damage",`${i.base}×${i.hits}`,`기본 피해 ${i.base}씩 ${i.hits}회 타격`):Je("damage",i.base,s)}function wi(n,e=!1,t=new In,i){const s=i?.shot,r=jo(t.era)[s?.source??n],a=[];if(r.role==="support")a.push(Je("support",r.scope+" · "+r.summary,i?.supportDetail?`${i.supportDetail} · ${r.detail}`:r.detail));else{(n!=="copy"||s?.directBases.length)&&a.push(Bd(n,t,s));const c=s?s.heatAfter-s.heatBefore:Ye[n].heat;a.push(Je("heat","+"+Gt(c),s?`발열 +${Gt(c)} · 타격 시 열 ${Gt(s.heatBefore)} (피해 ×${Gt(Dd(s.heatBefore))})`:void 0))}if(!s&&t.killChain&&(r.base||n==="copy")){const c=t.killChain.name+" · "+t.killChain.summary;a.push(`<span hidden data-ammo-stat="damage" data-ammo-description="${Nt(c)}"></span>`)}if(n==="copy"&&a.push(s?.source?Je("copy","",`${Ye[s.source].name} 복제`):xp()),s){for(const{lane:l,amount:d}of s.stackGrants){const u=s.activations.find(h=>h.kind==="vulnerableStacks"&&h.lane===l),f=u?" · 적외선 손전등 +"+(u.after-u.before)+" 포함":"";a.push(Je("explosive","+"+d,(i?.labels?.[l]??"표적")+" 폭발치 +"+d+f))}s.stackGrants.length===0&&"stack"in r&&r.stack&&a.push(Je("explosive","","폭발치 부여 대상 없음"));const c=s.activations.find(l=>l.kind==="heatOnAttack");c&&a.push(Je("heat","","연속 가열기 · 추가 열 +"+(c.after-c.before)+" 포함"))}else"stack"in r&&r.stack&&a.push(Je("explosive","+"+r.stack,"생존한 표적에 폭발치 +"+r.stack)),"adjacentStack"in r&&a.push(Je("spread","+"+r.adjacentStack,"인접한 적에게 폭발치 +"+r.adjacentStack));if(r.role==="attack"&&(n!=="copy"||s?.source))if(t.era==="current"){const c="stackCost"in r&&r.stackCost===0;(c||s?.explosion)&&a.push(Je("consumption",c?"0":"1",`기폭 시 중심 폭발치 ${c?"유지":"1 소모"} · 기존 폭발치만큼 3 m 이내 피해 · 상처 피해 없음`))}else{const c=Yf("consumptionMultiplier"in r||"consumption"in r?r:void 0),l=t.adjust("explosionConsumptionPercent",c,[],{max:100});("consumptionMultiplier"in r||l!==c)&&a.push(Je("consumption",Gt(l)+"%",`기폭할 때 표적의 폭발치 ${Gt(l)}% 소모`))}if("wound"in r){const c=s?.woundApplied??r.wound;a.push(Je("wound","+"+c,(s?`표적에 적용된 상처 +${c}`:`생존한 표적에 상처 +${c}`)+(t.era==="current"?" · 직접 타격마다 상처만큼 추가 피해":"")))}if("transferBps"in r){const c=s?.hits[0]?.ownTransferBps??r.transferBps,l=t.transferRate(c,!1,[])/100,d=t.transferRate(c,!0,[])/100;a.push(Je("transfer",Gt(l)+"%",`같은 표적의 이번 턴 직전 유효 타격 피해 중 ${Gt(l)}% 전이 · 두 타격 중 높은 고유 전이율 적용`+(l!==d?` · 취약한 표적에게는 ${Gt(d)}%`:"")))}if(!("transferBps"in r)&&s?.hits[0]?.ownTransferBps){const c=s.hits[0].ownTransferBps/100;a.push(Je("transfer",Gt(c)+"%","지원 반영 고유 충격 전이율 "+Gt(c)+"%"))}const o=s?.hits.filter(c=>c.appliedTransferBps);if(o?.length&&a.push(Je("transfer","",o.map(c=>`${c.directIndex+1}타 전이율 ${Gt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`).join(" · "))),"turns"in r){const c=s?s.appliedVulnerability:t.adjust("vulnerabilityPercent",r.percent,[]),l=s?.vulnerabilityTurns??t.adjust("vulnerabilityTurns",r.turns,[]);a.push(Je("vulnerability",`+${c}%`,`취약 상태인 표적이 받는 피해 +${c}%`),Je("turns",`${l}턴`,`취약 상태가 ${l}턴 동안 지속 · 기존 폭발치 기폭 가능`))}if("previousRatio"in r){const c=t.adjust("inheritancePercent",r.previousRatio*100,[]);a.push(Je("followUp",Gt(c)+"%",`직전 공격탄의 보정 직접 피해 중 ${Gt(c)}% 추가`+(s?` · ${n==="copy"?"복제한":"이번"} 추가 피해 +${Gt(s.bonus)}`:"")))}"lastBonus"in r&&a.push(Je("finisher",`×${1+r.lastBonus}`,`탄창의 마지막 탄일 때 기본 피해 ${1+r.lastBonus}배`)),"threshold"in r&&a.push(Je("execution",`×${1+r.bonus}`,`표적의 남은 체력이 ${r.threshold}% 이하일 때 기본 피해 ${1+r.bonus}배`)),"bonusFactor"in r&&a.push(Je("vulnerability",`×${r.bonusFactor}`,`표적이 취약 상태일 때 이 탄에 적용되는 취약 추가 피해율 ${r.bonusFactor}배`)),"perRound"in r&&a.push(Je("resonance","+"+r.perRound,`탄창에서 가장 많이 장전된 탄종 한 발당 피해 +${r.perRound}`)),"perType"in r&&a.push(Je("mixed","+"+r.perType,`탄창에 장전된 서로 다른 탄종 하나당 피해 +${r.perType}`)),"perPriorHit"in r&&a.push(Je("convergence","+"+r.perPriorHit,`이번 턴 같은 표적에 먼저 적중한 직접 타격당 피해 +${r.perPriorHit}`)),"pursuitDamage"in r&&a.push(Je("pursuit","+"+r.pursuitDamage,`직전 탄의 계열이 다를 때 추가 타격 +${r.pursuitDamage}`)),"echoDamage"in r&&a.push(Je("echo","+"+r.echoDamage,`표적이 살아 있으면 턴 종료 시 추가 타격 +${r.echoDamage}`)),s?.bonus&&!("previousRatio"in r)&&a.push(Je("damage","",`탄 고유 조건으로 기본 피해 +${Gt(s.bonus)}`));for(const c of i?.modifiers??[])a.push(Je("damage","",c));if(i?.resourceDetail&&a.push(Je("support","",i.resourceDetail)),s?.hits.length&&a.push(Je("damage","",`직접 타격 피해 · ${s.hits.map(c=>`${c.directIndex+1}타 ${c.damage}`).join(" · ")}`)),s?.explosion?.hits.length&&a.push(Je("explosive","",`기폭 피해 · ${s.explosion.hits.map(({hit:c})=>c.damage).join(" / ")}`)),i?.echo){const c=i.echo,l=c.appliedTransferBps?` · 전이율 ${Gt(c.appliedTransferBps/100)}% · 전이 피해 +${c.impactBonus}`:"";a.push(Je("echo","",`턴 종료 반향 피해 ${c.damage}${l}`))}return`<span class="ammo-stats-row"${e?"":` data-ammo-info tabindex="0" role="group" aria-label="${Ye[n].name} 능력치"`}>${a.join("")}</span>`}const ib=n=>["첫","두 번째","세 번째","네 번째","다섯 번째","여섯 번째"][n]+" 발",Xr=n=>n+1+"번 칸",Ph=(n,e)=>Xr(n)+" · "+ib(e);function Yo(n){const e=n?.activations.find(t=>t.afterKill);return e&&e.after-e.before}function yp(n,e){const t=Yo(n);return t?`<em class="chain-badge" data-chain="${e?"preview":"applied"}"><span class="sr-only">경량 총열 </span>${e?"예상":"적용"} +${t}</em>`:""}function sb(n,e,t,i,s,r){const a=dM(e.loadout.grip,e.loadout.levels,e.era),o=yh(i,s,a?.id),c=e.state.phase==="planning",l=n.querySelector("[data-grip-name]"),d=e.slots.filter(Lt),u=i.filter(m=>m.kind==="shot"||m.kind==="support").length,f=a&&Id[a.condition];l.hidden=!a,l.innerHTML=a?ft("grip")+a.name:"";function h(m){if(!a||!c||e.slots[m])return!1;const p=s.filter(_=>_<m).length;return p>=u&&(u<s.length||i.some(_=>_.kind==="shot"&&!_.state.enemies.some(y=>y.hp)))?!1:Xf(a.condition,p,s.length+1,d[p-1])}function g(m){const p=o.get(m);return!p||!a?"":`<em class="grip-badge">${ft("grip")}<span class="sr-only">${a.name} · ${f} · 첫 타격 </span>+${p}</em>`}function v(m){const p=[...n.querySelectorAll("[data-slot]")],_=[...p,...m,l],y=n.querySelector("[data-selected]"),x=(w,E)=>{const R=p[w];R&&(R.dataset.link=E)};function M(w){if(!a)return;const E=w.dataset.round,R=Lt(E)&&c&&!w.matches(":disabled")?e.previewEdit(t,E):void 0;if(E&&!R)return;const b=R?t:Number(w.dataset.slot),S=R?.slots??e.slots,A=R?S.flatMap((ae,J)=>ae?[J]:[]):s,D=A.indexOf(b),z=R?yh(R.frames,A,a.id):o,U=a.condition==="distinct"?uM(S):[],F=a.condition==="afterSupport"||a.condition==="consecutive",O=[],X=[],$=R?Ye[R.slots[b]].name+" 배치 시 · ":"",ne=R?!R.frames.some(ae=>ae.kind==="shot"&&ae.shot.index===D||ae.kind==="support"&&ae.support.index===D):w.hasAttribute("data-unfired");if(D>=0&&O.push($+Ph(b,D)+(ne?" · 미발사 예상":"")),U.length){const ae=[...new Set(U.map(J=>Ye[S[J]].name))];O.push(a.name+" · "+ae.join("·")+" 중복"),U.forEach(J=>x(J,"duplicate"))}else if(w===l)O.push(a.name+" · "+f+" · 첫 타격 +"+a.value),z.forEach((ae,J)=>x(J,"receiver"));else if(D<0){if(!h(b))return;const ae=s.filter(J=>J<b).length;O.push(Ph(b,ae)+" · "+a.name+" · 타격 시 적용 가능"),x(b,"possible"),F&&x(s[ae-1],"source")}else if(z.has(b))O.push(a.name+" · "+f+" · 첫 타격 +"+z.get(b)),x(b,"receiver"),F&&x(A[D-1],"source"),a.condition==="distinct"&&z.forEach((ae,J)=>x(J,"receiver"));else if(!ne&&!Jt(S[b])){const ae=(R?.frames??i).find(J=>J.kind==="shot"&&J.shot.index===D);O.push(a.name+" · "+(ae?.kind==="shot"&&!ae.shot.hits.length?"직접 타격 없음":f+" 조건 불충족"))}const ce=A[D+1];if(F&&D>=0&&ce!==void 0&&z.has(ce)&&(O.push(a.name+" · "+Xr(ce)+" 첫 타격 +"+z.get(ce)),x(ce,"receiver"),z.has(b)||x(b,"source")),R){y.textContent=Xr(b)+" 미리보기";const ae=[];p.forEach((J,ee)=>{const se=S[ee];if(!se)return;const B=A.indexOf(ee),N=R.frames.find(Te=>Te.kind==="shot"&&Te.shot.index===B||Te.kind==="support"&&Te.support.index===B),W=J.querySelector(".slot-value"),le=J.querySelector(":scope > b"),te={value:W.innerHTML,title:le.textContent,family:J.dataset.family,unfired:J.hasAttribute("data-unfired"),recipient:J.hasAttribute("data-recipient")};X.push(()=>{W.innerHTML=te.value,le.textContent=te.title,J.dataset.family=te.family,J.toggleAttribute("data-unfired",te.unfired),J.toggleAttribute("data-recipient",te.recipient),delete J.dataset.trial}),J.dataset.trial=se,J.dataset.family=Ye[se].family,le.textContent=Ye[se].name,J.toggleAttribute("data-recipient",!1),J.toggleAttribute("data-unfired",!N);const me=N?.kind==="shot"?N.shot:void 0;if(W.innerHTML=N?Bd(se,r,me)+yp(me,!0):"미발사 예상",o.has(ee)===z.has(ee))return;const Ne=z.has(ee);J.dataset.change=Ne?"gain":"loss",ae.push(Xr(ee)+(Ne?" 획득":" 해제"))}),ae.length&&O.push((z.has(b)?"":a.name+" · 첫 타격 +"+a.value+" · ")+ae.join(" · "))}if(O.length)return l.classList.add("inspecting"),{lines:O,clear(){l.classList.remove("inspecting"),R&&(y.textContent=Xr(t)+" 편집");for(const ae of X)ae();for(const ae of p)delete ae.dataset.link,delete ae.dataset.change}}}for(const w of _)a&&c?bo.set(w,M):bo.delete(w)}return{badge:g,possible:h,bind:v}}function rb(n,e){n.innerHTML=`<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;const t=n.querySelector(".lab-loadout-grid"),i=ai.map(r=>{const a=document.createElement("div");a.className="lab-gear",a.innerHTML=`<b>${ei[r]}</b><select aria-label="${ei[r]}" data-equipment="${r}"><option value="">미장착</option>
      ${Ad.filter(d=>Ti[d].slot===r).map(d=>`<option value="${d}">${Ti[d].name}</option>`).join("")}</select>
      <div class="lab-level" hidden><span>강화 +</span><input aria-label="${ei[r]} 강화 단계" min="0" step="1" type="number" inputmode="numeric">
      <button type="button" data-reset-level>초기화</button></div>
      <small hidden><span class="attachment-rarity"></span> · <span data-effect></span></small>`,t.append(a);const o=a.querySelector("select");o.onchange=()=>e.equip(r,o.value||void 0);const c=a.querySelector("input"),l=a.querySelector("button");return c.onchange=()=>{const d=e.loadout[r];d&&!e.setLevel(d,c.valueAsNumber)&&(c.value=String(e.loadout.levels?.[d]??0))},l.onclick=()=>{const d=e.loadout[r];d&&e.setLevel(d,0)},{slot:r,select:o,input:c,reset:l,detail:a.querySelector("small"),rarity:a.querySelector(".attachment-rarity"),effect:a.querySelector("[data-effect]")}}),s=n.querySelector("[data-clear-equipment]");return s.onclick=()=>e.clearAttachments(),()=>{const r=i.filter(({slot:o})=>e.loadout[o]).length;n.querySelector("[data-equipped-count]").textContent=`${r} / ${i.length}`;const a=e.state.phase!=="planning";for(const{slot:o,select:c,input:l,reset:d,detail:u,rarity:f,effect:h}of i){const g=e.loadout[o];if(c.value=g??"",c.disabled=a,l.parentElement.hidden=!oi(g),l.disabled=d.disabled=a,l.value=String(g&&e.loadout.levels?.[g]||0),u.hidden=!g,!g)continue;const v=Si(g,e.loadout.levels,e.era);f.dataset.rarity=v.rarity,f.textContent=Td[v.rarity],h.textContent=v.summary}s.disabled=a||!r}}const Or={standard:"일반 피해",reinforced:"일반 피해",split_round:"다회 피해",follow_up:"추가 피해",finisher:"추가 피해",execution:"추가 피해",resonance:"추가 피해",mixed:"추가 피해",vulnerability:"취약",pain:"취약",wounding_round:"상처 피해",serrated_round:"상처 피해",explosive:"폭발 피해",highExplosive:"폭발 피해",dispersal:"폭발 피해",residual:"폭발 피해",copy:"복제",vent_round:"열 소모",transmute_round:"상처 전환",amplify_round:"지원",lead_round:"지원",overheat_round:"지원",insulate_round:"지원",preserve_round:"지원"},Vl={category:"탄종별",base:"피해량",heat:"발열"},kr=["category","base","heat"];function ab(n,e,t,i){const s=jo(i),r=new Map;for(const h of e.querySelectorAll("[data-round]"))Lt(h.dataset.round)&&r.set(h.dataset.round,h);const a=Object.keys(Or).filter(Lt),o=[...new Set(a.map(h=>Or[h]))];let c="category";const l={base:!1,heat:!0},d=document.createElement("select");d.setAttribute("aria-label","탄약 분류"),d.innerHTML='<option value="">전체</option><option value="attack">공격</option><option value="support">지원</option>',n.before(d),d.addEventListener("change",u);function u(){for(const[v,m]of kr.entries()){const p=f[v],_=m===c,y=_&&m!=="category";p.tabIndex=_?0:-1,p.setAttribute("aria-selected",String(_)),p.textContent=Vl[m]+(y?l[m]?" ↑":" ↓":""),p.setAttribute("aria-label",Vl[m]+(y?l[m]?" 오름차순":" 내림차순":"")),p.title=y?(m==="base"?"기본 피해":"발열")+(l[m]?" 높은 순으로 전환":" 낮은 순으로 전환"):Vl[m],_&&e.setAttribute("aria-labelledby",p.id)}const h=document.createDocumentFragment(),g=a.filter(v=>t(v)&&(!d.value||s[v].role===d.value));if(c==="category"){let v="";g.sort((m,p)=>o.indexOf(Or[m])-o.indexOf(Or[p]));for(const m of g){const p=Or[m];if(p!==v){const _=document.createElement("h4");_.textContent=p,h.append(_),v=p}h.append(r.get(m))}}else{const v=c,m=g.sort((p,_)=>{if(v==="base"&&(p==="copy"||_==="copy"))return+(p==="copy")-+(_==="copy");const y=s[p][v]-s[_][v];return l[v]?y:-y});for(const p of m)h.append(r.get(p))}e.replaceChildren(h),e.scrollTop=0}const f=kr.map((h,g)=>{const v=document.createElement("button");return v.type="button",v.id=`ammo-sort-${h}`,v.setAttribute("role","tab"),v.setAttribute("aria-controls",e.id),v.addEventListener("click",()=>{h===c&&h!=="category"&&(l[h]=!l[h]),c=h,u()}),v.addEventListener("keydown",m=>{const p={ArrowLeft:-1,ArrowRight:1,Home:-g,End:kr.length-1-g};if(m.key===" "&&m.stopPropagation(),!Object.hasOwn(p,m.key))return;m.preventDefault();const _=(g+p[m.key]+kr.length)%kr.length;_!==g&&(f[_].focus(),f[_].click())}),n.append(v),v});return u(),u}const Js=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),ob=new Intl.NumberFormat("ko-KR",{minimumFractionDigits:2,maximumFractionDigits:2}),lb={SUPPORT:"지원",HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"},fs=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3});function cb(n){if(!n.source)return"복제 대상 없음";const e={follow_up:"후속",relay_round:"표적 전환",finisher:"종결",execution:"처형",resonance:"동조",mixed:"혼합",convergence_round:"연타 증폭"},t=[];return n.round==="copy"&&t.push(`${Ye[n.source].name} 복제`),n.bonus&&t.push(`${e[n.source]} +${n.bonus}`),n.applied?t.push(`취약 ${n.appliedVulnerability}% · ${n.vulnerabilityTurns??Ye.vulnerability.turns}턴`):n.percent&&t.push(`취약 +${n.percent}%`),n.woundApplied&&t.push(`상처 +${n.woundApplied}`),t.join(" · ")}function Hd(n,e,t=!0){const i=[];if(n.source==="vent_round"&&!n.spentHeat&&i.push("사용할 열 없음"),n.spentHeat&&i.push("열 "+(n.heatBefore+n.spentHeat)+" → "+n.heatBefore),n.convertedWound&&i.push("상처 −"+n.convertedWound+(t?" · 폭발치 +"+n.convertedStack:"")),n.bankUsed&&i.push("축적 +"+n.bankUsed+(n.hits.length?" 사용":" · 타격 없이 소모")),n.inheritance){const{lane:s,wound:r,explosionStack:a}=n.inheritance;i.push(e[s]+" 상태 전파 · 상처 +"+r+" · 폭발치 +"+a)}return n.preserved&&i.push("재고 보존"),i.join(" · ")}function mr(n){const{absorbed:e,removed:t}=n;return[e&&`보호막 −${e}`,t&&`체력 −${t}`].filter(Boolean).join(" · ")}function Mp(n,e,t=!1){if(!t&&!n.shared&&!n.absorbed)return"";const i=n.shared;return`${e[n.lane??0]} ${mr(n)}`+(i?` · ${e[i.lane]} 분담 ${i.assigned} (${mr(i)})`:"")}function bp(n,e){const t=n.woundDamage?` <small>${ft("wound")} 상처 +${n.woundDamage}</small>`:"",i=n.impactBonus?` <small>${ft("transfer")} 전이 +${n.impactBonus}</small>`:"";return`<span class="lab-hit"><span>${e}</span> <b data-hit-damage>${n.damage}</b>${t}${i}</span>`}const db={baseDamage:"기본 피해",capacity:"탄창 용량",openingCapacity:"첫 턴 용량",soloAttackPercent:"단일 공격탄",openingFlashPercent:"교전 시작 취약",turnFlashPercent:"턴 시작 취약",deathFlashPercent:"사망 시 취약",reapplyPercent:"취약 재부여",cooling:"냉각량",openingHeat:"시작 열",heatOnShot:"발사 열",heatOnAttack:"공격탄 추가 열",coolingRateBps:"냉각률",woundLossRateBps:"상처 감소율",movementPercent:"이동 거리",openingVulnerability:"시작 취약",turnVulnerability:"매 턴 취약",preventWoundDecay:"상처 유지",vulnerableStacks:"폭발치",vulnerabilityTurns:"취약 지속시간",vulnerabilityPercent:"취약 증폭률",transferBps:"전이율",vulnerableTransferBps:"전이율",explosionConsumptionPercent:"폭발치 소모율",inheritancePercent:"직전 피해 계승률"};function ko(n){const e=n.kind.endsWith("Bps")?100:1,t=e===100||n.kind.endsWith("Percent")?"%":"",i=n.hit===void 0?"":`${n.hit+1}타 · `,s=(n.after-n.before)/e;return`${i}${Ti[n.id].name} · ${db[n.kind]} ${fs.format(n.before/e)}${t} → ${fs.format(n.after/e)}${t} (${s>0?"+":""}${fs.format(s)}${t?"%p":""})`}function ub(n,e,t){const i=Number.isFinite(n.before)?`체력 ${n.before} → ${n.after}${n.damage!==n.removed?` · 실제 감소 ${n.removed}`:""}`:"",s=Yo(n),r=[s&&`경량 총열 +${s} 적용`,cb(n),Hd(n,t),i,...n.hits.map(l=>Mp(l,t))].filter(Boolean).join(" · "),a=n.explosion?.hits.map(({lane:l,hit:d})=>`<span class="lab-hit lab-blast-hit">${ft("explosive")} ${t[l]} 폭발 <b data-blast-damage>${d.modifiedDamage}</b>${d.woundDamage?` <small>${ft("wound")} 상처 +${d.woundDamage}</small>`:""}</span>`).join("")??"",o=n.hits.reduce((l,d)=>l+d.damage,0),c=a||n.hits.length>1||n.hits.some(l=>l.woundDamage||l.impactBonus)?`<div class="lab-hits">${n.hits.map(l=>bp(l,`${t[l.lane??0]} · ${l.directIndex+1}타`)).join("")}${a}</div>`:"";return`<li><strong class="lab-shot-name">${n.index+1} · ${Ye[n.round].name}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${fs.format(n.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${fs.format(n.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${ob.format(Dd(n.heatBefore))}</em></span><b data-final-damage>${fs.format(o)}</b></div>
    </div>
    ${r?`<small>${r}</small>`:""}${c}
    <details class="lab-shot-detail"><summary>판정 상세 · ${e} · 열 ${Js.format(n.heatBefore)} → ${Js.format(n.heatAfter)}</summary>
    <div>${n.directBases.map(({original:l,adjusted:d},u)=>`<span>${u+1}타 · 기본 ${l} → ${fs.format(d)} · 최종 ${n.hits.find(f=>f.directIndex===u)?.damage??0}</span>`).join("")}
    ${n.activations.map(l=>`<span>${ko(l)}</span>`).join("")}</div></details></li>`}function hb(n,e){const{shot:t,state:i}=n,s=i.enemies.map(l=>e(l.id)),r=[Ye[t.round].name+" → "+e(n.targetId),ft("damage")+" 피해 "+t.damage],a=Yo(t);a&&r.push(`경량 총열 +${a} 예상`);const o=t.hits.map(l=>Mp(l,s,!!i.enemies[l.lane??0]?.maxShield)).filter(Boolean);t.source==="fork_round"&&!t.hits.some(l=>l.shared)&&r.push(...t.hits.map(l=>s[l.lane]+" 직접 "+l.damage));for(const{lane:l,hit:d}of t.explosion?.hits??[])i.enemies[l]?.maxShield?r.push(s[l]+" 폭발 "+mr(d)):l!==t.explosion?.origin&&r.push(ft("explosive")+" "+s[l]+" 폭발 "+d.damage);t.woundApplied&&r.push("상처 +"+t.woundApplied);const c=t.activations.find(l=>l.kind==="heatOnAttack");return c&&r.push(ft("heat")+" 연속 가열기 +"+(c.after-c.before)),r.push(Hd(t,s)),`<li>${r.filter(Boolean).join(" · ")}${o.map(l=>`<span class="allocation">${l}</span>`).join("")}</li>`}function fb({shotIndex:n,hit:e,activations:t},i){return`<li data-echo><strong class="lab-shot-name">${n+1} · 반향 · ${i}</strong>
    <div class="lab-hits">${bp(e,"턴 종료 타격")}${t.map(ko).join(" · ")}</div>
    ${e.absorbed?`<small>${mr(e)}</small>`:Number.isFinite(e.before)?`<small>체력 ${e.before} → ${e.after}</small>`:""}</li>`}function Sp(n,e,t,i="laboratory"){const s=i==="laboratory",r=Object.keys(Ts).filter(Lt);n.innerHTML=`<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-grip-name data-ammo-info tabindex="0" role="group" hidden></span><span data-selected></span></div>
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
        <span class="sr-only">${lb[Ye[p].family]} 계열 </span>${pr(p==="standard"?1/0:0,{live:!0})}${wi(p,!0)}</button>`).join("")}</div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;const a=p=>n.querySelector(p),o=[...n.querySelectorAll("[data-round]")],c=ab(a(".lab-sort-tabs"),a(".lab-choices"),p=>ma(e.state.ownedAmmo,p)>0,e.era),l=s?rb(a(".lab-equipment"),e):void 0;let d=0,u,f=new In,h=[];const g=a(".recipe-error");n.addEventListener("click",p=>{const _=p.target.closest("button");if(!_||_.disabled||!t()||e.state.phase!=="planning")return;const{slot:y,round:x,shift:M,recipe:w}=_.dataset;if(g.textContent="",_.hasAttribute("data-fire")){e.fire();return}if(w!==void 0){const E=h[Number(w)];E&&!e.loadRecipe(E)&&(g.textContent=E.length>e.slots.length?"탄창 용량이 다릅니다.":"이 배열에 필요한 탄약이 부족합니다.");return}if(y!==void 0)d=Number(y);else if(Lt(x))e.edit(d,x)&&(d=(d+1)%e.slots.length);else if(M){const E=d+Number(M);e.swap(d,E)&&(d=E)}else if(_.hasAttribute("data-clear"))e.edit(d,null);else return;m()});function v(p){if(!t()||p.defaultPrevented||p.isComposing||p.repeat||p.ctrlKey||p.altKey||p.metaKey||p.target instanceof Element&&p.target.closest("input, textarea, select, summary, [contenteditable]")||e.state.phase!=="planning")return;const _=/^[1-6]$/.test(p.key)&&n.querySelector(`[data-slot="${Number(p.key)-1}"]`);_?(p.preventDefault(),d=Number(_.dataset.slot),e.edit(d,null),a(`[data-slot="${Number(p.key)-1}"]`).focus()):p.code==="KeyR"?(p.preventDefault(),e.fire()):p.code==="Space"&&!(p.target instanceof Element&&p.target.closest("button:not([data-slot])"))&&(p.preventDefault(),d=0,e.clearMagazine(),a("[data-slot]").focus())}window.addEventListener("keydown",v);function m(p=e.preview()){n.dispatchEvent(new Event("ammo-redraw",{bubbles:!0})),d=Math.min(d,e.slots.length-1),u!==e.loadout&&(u=e.loadout,f=new In(u,e.era),o.forEach(N=>{N.querySelector(".ammo-stats-row").outerHTML=wi(N.dataset.round,!0,f)}));const _=e.state,y=_.phase==="planning",x=e.snapshot,M=p.filter(N=>N.kind==="shot"||N.kind==="support"),w=e.frames.filter(N=>N.kind==="shot"||N.kind==="support"),E=new Set(w.map(N=>N.kind==="support"?N.support.index:N.shot.index)),R=y?M:w,b=y?p:e.frames,S=e.frames.at(-1),A=e.slots.flatMap((N,W)=>N?[W]:[]),D=A.indexOf(d);function z(N,W,le){const te=new Map;for(const me of N){if(me.kind!=="support")continue;const Ne=me.support,Te=Ye[Ne.round],I=N.flatMap(ie=>{if(ie.kind!=="shot")return[];const re=ie.shot.supportUses.find(ve=>ve.index===Ne.index);return re?[{slot:W[ie.shot.index]+1,useful:re.useful}]:[]}),j=(Te.scope==="다음 탄"||Te.scope==="남은 탄")&&!I.length&&Ne.applied&&le,K=[Te.name,Te.scope,Ne.note,...I.map(ie=>ie.slot+"번 칸"+(ie.useful?"":" · 적용 효과 없음")),j?"남은 대상 없음":"",Ne.heatBefore!==Ne.heatAfter?"열 "+Ne.heatBefore+" → "+Ne.heatAfter:""];te.set(Ne.index,{text:K.filter(Boolean).join(" · "),warning:!Ne.applied||j||I.length>0&&I.every(ie=>!ie.useful)})}return te}const U=z(M,A,!0),F=z(w,e.committedCells,_.phase!=="firing"),O=(_.effects??[]).map(N=>Ye[N.round].scope+" · "+N.note);!y&&S?.kind==="support"&&!S.support.applied&&O.push(Ye[S.support.round].name+" · "+S.support.note),_.bank&&O.push("이번 턴 첫 공격 +"+_.bank),y&&A.length&&e.slots.every(N=>!N||Jt(N))&&O.push("지원탄만 장전 · 적 행동 진행");const X=p.at(-1)?.state;y&&M.length<A.length&&O.push("표적 소진 · 남은 탄 미사용"),!s&&X?.phase==="defeat"&&O.push("사망 예상");const $=p.find(N=>N.kind==="turn");if($?.state.divisionQueue.length&&O.push("분열 대기 "+$.state.divisionQueue.length),X&&$&&X.phase==="planning"){const N=$.state.enemies.filter(le=>le.revivalPending).length;N&&O.push("다음 턴 부활 "+N);const W=X.enemies.filter(le=>le.origin==="division"&&le.hp>0&&!_.enemies.some(te=>te.id===le.id));W.length&&O.push("분열체 등장 "+W.length)}y&&D>=0&&O.push(U.get(D)?.text??""),a(".volley-effects").textContent=O.filter(Boolean).join(" / ");const ne=document.activeElement,ce=ne?.dataset.slot,ae=ne?.dataset.recipe,J=N=>{const W=_.enemies.find(le=>le.id===N)??X?.enemies.find(le=>le.id===N)??x.stage.enemies.find(le=>le.id===N);return W?`${"origin"in W&&W.origin==="division"?"소형 잔존자":$t[W.archetype].name} ${W.order}`:"표적"};l?.();const ee=y?A:e.committedCells,se=sb(n,e,d,R,ee,f);if(a("[data-selected]").textContent=y?`${d+1}번 칸 편집`:"",a(".lab-slots").innerHTML=e.slots.map((N,W)=>{const le=ee.indexOf(W),te=R.find(T=>(T.kind==="shot"?T.shot.index:T.support.index)===le),me=te?.kind==="shot"&&te.shot.round===N?te.shot:void 0,Ne=b.find(T=>T.kind==="echo"&&T.echo.shotIndex===le),Te=(y?U:F).get(le)?.text,I=N?wi(N,!0,f,{shot:me,labels:te?.state.enemies.map(T=>J(T.id)),supportDetail:Te,modifiers:me?.activations.filter(T=>T.kind==="baseDamage"&&T.id!==e.loadout.grip).map(T=>T.afterKill?`경량 총열 · 처치 후 첫 타격 +${Yo(me)} ${y?"예상":"적용"}`:ko(T)),echo:Ne?.kind==="echo"?Ne.echo.hit:void 0,resourceDetail:me&&te?Hd(me,te.state.enemies.map(T=>J(T.id)),!1):void 0}):"",j=N!==null&&(!y&&(_.phase!=="firing"||!_.enemies.some(T=>T.hp>0))&&!E.has(le)||y&&M.length>0&&le>=M.length),K=y&&U.get(le)?.warning,ie=e.slots[d],re=ie&&Jt(ie)&&Ye[ie].scope==="남은 탄",ve=M.some(T=>T.kind==="shot"&&T.shot.index===le&&T.shot.supportUses.some(G=>G.index===D&&(!re||G.useful))),ue=S?.kind==="support"&&S.support.index===le&&!y,xe=!j&&se.badge(W),Be=se.possible(W),ze=j?y?"미발사 예상":"미발사":"",L=ve&&N?'<span class="slot-recipient">'+ft("support")+'<span class="sr-only">지원 대상</span></span>':K?'<span aria-hidden="true">⚠</span><span class="sr-only">효과 없음</span>':"";return`<button ${ve&&N?"data-recipient":""} ${ue&&N?"data-activating":""}
          data-slot="${W}" data-round-id="${N??""}" data-family="${N?Ye[N].family:""}" aria-pressed="${W===d}"
          ${y?"":"disabled"} ${N||Be?"data-ammo-info":""} ${xe?"data-grip-bonus":""}
          ${j?"data-unfired":""} ${Be?"data-grip-possible":""}>
          <small>${W+1}<span class="sr-only">번 칸</span>${L}</small>
          <i class="round-mark"></i><b>${N?Ye[N].name:"빈 칸"}</b>
          <span class="slot-value">${ze||(N?Bd(N,f,me)+yp(me,y):"—")}</span>
          ${xe||""}${Be?'<em class="grip-cue">'+ft("grip")+"</em>":""}
          ${N?`<template data-ammo-details>${ze?Je("stock","",ze):I}</template>`:""}</button>`}).join(""),se.bind(o),ce!==void 0&&y){const N=Math.min(Number(ce),e.slots.length-1);a(`[data-slot="${N}"]`).focus({preventScroll:!0})}o.forEach(N=>{const W=N.dataset.round,le=e.slots.filter((te,me)=>me!==d);N.disabled=!y||ma(_.remainingAmmo,W,le)<=0,N.querySelector("[data-stock]").textContent=W==="standard"?"∞":String(_.remainingAmmo[W]??0)}),n.querySelectorAll("[data-shift],[data-clear]").forEach(N=>{const W=d+Number(N.dataset.shift??0);N.disabled=!y||W<0||W>=e.slots.length}),a("[data-fire]").disabled=!e.canFire;const B=[...s?[{label:"추천 탄창",rounds:x.build.magazine},...(x.build.recipes??[]).map((N,W)=>({label:`배열 ${W+2}`,rounds:N}))]:[],...e.lastMagazine?[{label:"직전 탄창",rounds:e.lastMagazine}]:[],{label:"표준탄 채우기",rounds:Array(e.slots.length).fill("standard")}];h=B.map(N=>N.rounds),a(".lab-recipes").innerHTML=B.map(({label:N,rounds:W},le)=>`<button data-recipe="${le}" ${y&&W.length<=e.slots.length?"":"disabled"}>${N}${W.length>e.slots.length?" · 용량 불일치":hr(_.remainingAmmo,W)?"":" · 부족"}</button>`).join(""),ae!==void 0&&y&&n.querySelector(`[data-recipe="${ae}"]`)?.focus({preventScroll:!0}),a("[data-preview]").innerHTML=M.length?`<ol>${p.map(N=>{const W=N.events.flatMap(te=>te.type==="burst"?te.hits.map(({targetId:me,hit:Ne})=>`<li>파열 → ${J(me)} · ${mr(Ne)}</li>`):te.type==="rupture"&&te.damage?[`<li>${J(te.enemyId)} 사망 파열 · 체력 −${te.damage}</li>`]:[]).join("");return(N.kind==="shot"?hb(N,J):N.kind==="support"?`<li>${U.get(N.support.index)?.text}</li>`:N.kind==="echo"?`<li>${ft("echo")} 반향 → ${J(N.targetId)} · 피해 ${N.echo.hit.damage}${N.state.enemies.some(te=>te.id===N.targetId&&te.maxShield)?" · "+mr(N.echo.hit):""}</li>`:N.kind==="turn"?`<li>냉각 −${Js.format(N.cooling)} · 열 ${Js.format(N.state.weaponHeat)}</li>`:N.kind==="cleanup"?N.events.map(te=>{if(te.type==="shieldRestore")return`<li>${ft("shield")} ${J(te.enemyId)} · 보호막 +${te.amount} → ${te.max} / ${te.max}</li>`;if(te.type==="revive"){const me=N.state.enemies.find(Ne=>Ne.id===te.enemyId);return`<li>${J(te.enemyId)} 부활 · 체력 1${me?.maxShield?" · 보호막 0":""}</li>`}return""}).join(""):N.kind==="approach"&&N.damage?`<li>${J(N.actorId)} → 체력 −${N.damage}${N.lethal?" · 사망":""}</li>`:"")+W}).join("")}</ol>`:y?"탄약을 한 발 이상 장전하세요.":"사격 준비 중 확인할 수 있습니다.",a("[data-log]").innerHTML=e.frames.length?`<ol>${e.frames.map(N=>{const W=N.kind==="shot"?ub(N.shot,J(N.targetId),N.state.enemies.map(te=>J(te.id))):N.kind==="support"?`<li>${F.get(N.support.index)?.text}</li>`:N.kind==="echo"?fb(N.echo,J(N.targetId)):N.kind==="turn"?`<li>냉각 −${Js.format(N.cooling)} · 열 ${Js.format(N.state.weaponHeat)} ${N.activations.map(ko).join(" · ")}</li>`:"",le=N.events.flatMap(te=>te.type==="rupture"&&te.damage?[`<li>${J(te.enemyId)} 사망 파열 · 체력 −${te.damage}</li>`]:[]);return W+le.join("")}).join("")}</ol>`:"<p>아직 발사한 탄이 없습니다.</p>"}return{render:m,reset(){d=0,g.textContent="",c()},destroy(){window.removeEventListener("keydown",v)}}}const Lh={approach:"접근 거리",advance:"특수 접근 거리",preparation:"준비 행동 수",summonHp:"새끼 체력",burstDamage:"파열 피해",burstRadius:"파열 반경"},pb={remnant:["approach"],pouncer:["preparation","advance"],rambeast:["approach","preparation","advance"],burstSac:["approach"],artillery:["preparation"],broodmother:["approach","preparation","summonHp"],colossus:["approach","preparation","advance"]},mb={remnant:"●",pouncer:"◆",rambeast:"⬟",burstSac:"✹",artillery:"▲",broodmother:"✦",colossus:"⬢"},xo=n=>Math.round(n*100)/100;function gi(n,e,t,i=!1){return`<label>${e}<input type="number" data-field="${n}" step="${i?"1":"any"}" value="${xo(t)}"></label>`}function gb(n,e,t,i){let s=t??e.enemies[0]?.id,r=s?null:"remnant",a=!1,o="";const c=()=>e.enemies.find(m=>m.id===s),l=()=>{e.id="custom-stage",e.name="사용자 배치",e.purpose="",i(s)};function d(){const m=c(),{arena:p,enemies:_}=e,y=m?ti(m):null,x=ha.radiusMeters,M=m?fa(_,m,x):[],w=[..._].sort((E,R)=>E.order-R.order);n.innerHTML=`<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${_.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries($t).map(([E,R])=>`<button data-place="${E}" aria-pressed="${r===E}" ${_.length>=ki?"disabled":""}>${R.name}</button>`).join("")}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${p.halfWidth*2}/${p.depth}">${w.map(E=>{const R=$t[E.archetype].footprint;return`<button data-marker="${Nt(E.id)}" class="floor-marker" data-near="${M.includes(E)}" data-type="${E.archetype}" aria-label="${$t[E.archetype].name} ${E.order} 선택" aria-pressed="${E.id===s}" style="left:${(E.position.x/p.halfWidth+1)*50}%;bottom:${E.position.z/p.depth*100}%;width:${R/p.halfWidth*100}%;height:${2*R/p.depth*100}%"><b>${mb[E.archetype]}</b><small>${E.order}</small></button>`}).join("")}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${o||(r?`${$t[r].name} · 놓을 위치를 누르세요.`:m?"바닥을 누르거나 표식을 끌어 위치를 바꿉니다.":"감염체를 고른 뒤 바닥을 누르세요.")}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${_.length?"":"disabled"}>모두 비우기</button></div>
    <div class="edit-roster">${w.map(E=>`<button data-enemy="${Nt(E.id)}" aria-pressed="${E.id===s}"><b>${E.order} · ${$t[E.archetype].name}</b><span>HP ${E.hp.toLocaleString("ko-KR")}</span></button>`).join("")||"<p>배치된 감염체가 없습니다.</p>"}</div>
    ${m&&y?`<div class="section-title"><h3>${$t[m.archetype].name}</h3><div><button data-duplicate ${_.length>=ki?"disabled":""}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${gi("x","좌우 X",m.position.x)}${gi("z","앞뒤 Z",m.position.z)}${gi("hp","최대 체력",m.hp,!0)}</div>
    <p class="neighbor-readout">인접 폭발 · 반경 ${xo(x)} m · ${M.length?M.map(E=>`${E.order}번 ${$t[E.archetype].name}`).join(", "):"인접 표적 없음"}</p>
    ${m.archetype==="burstSac"?`<p class="neighbor-readout">사망 파열 · 플레이어 거리 ${bs.radiusMeters} m 이내 · 체력 −${bs.damage}</p>`:""}
    <details data-advanced ${a?"open":""}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${gi("distance","시작 거리 (m)",Math.hypot(m.position.x,m.position.z))}
    ${pb[m.archetype].map(E=>gi(E,E==="preparation"&&m.archetype==="broodmother"?"소환 사이 이동 횟수":Lh[E],y[E],["preparation","summonHp","burstDamage"].includes(E))).join("")}
    ${gi("initialHp","시작 체력",m.initialHp??m.hp,!0)}${gi("initialVulnerability","시작 취약 %",m.initialVulnerability??0,!0)}${gi("initialExplosion","시작 폭발치",m.initialExplosion??0,!0)}${gi("initialHeat","시작 열",e.initialHeat??0,!0)}
    ${m.archetype==="remnant"?`<label>소환 주인<select data-owner><option value="">독립</option>${_.filter(E=>E.archetype==="broodmother").map(E=>`<option value="${Nt(E.id)}" ${m.ownerId===E.id?"selected":""}>무덤어미 ${E.order}</option>`).join("")}</select></label>`:""}</div></details>`:""}
    </section>`,n.querySelector("details")?.addEventListener("toggle",E=>{a=E.target.open})}function u(){const m=e.enemies.length+1;let p="e"+m;for(;e.enemies.some(_=>_.id===p);)p+="-new";return{id:p,order:m}}function f(m){s=m,r=null,o="",i(m),d()}function h(m,p){const _=e.enemies.find(x=>x.id===p),y=_?{..._,position:m}:r&&e.enemies.length<ki?{...u(),archetype:r,hp:$t[r].hp,position:m}:void 0;y&&(Sa(e.arena,e.enemies,y)?(_?_.position=m:(y.order=Lo(e.enemies),e.enemies.push(y)),s=y.id,r=null,o="",l()):o="경계 안의 겹치지 않는 위치를 선택하세요.",d())}function g(m,p,_){const y=m.getBoundingClientRect();return{x:xo(((p-y.left)/y.width*2-1)*e.arena.halfWidth),z:xo((1-(_-y.top)/y.height)*e.arena.depth)}}let v;n.onpointerdown=m=>{const p=m.target.closest("[data-marker]");!p||m.button!==0||(p.setPointerCapture(m.pointerId),v={id:p.dataset.marker,startX:m.clientX,startY:m.clientY,pointer:m.pointerId,marker:p})},n.onpointermove=m=>{if(!v||v.pointer!==m.pointerId)return;const p=v.marker.parentElement,_=g(p,m.clientX,m.clientY);v.marker.style.left=`${(_.x/e.arena.halfWidth+1)*50}%`,v.marker.style.bottom=`${_.z/e.arena.depth*100}%`},n.onpointercancel=()=>{v=void 0,d()},n.onpointerup=m=>{if(!v||v.pointer!==m.pointerId)return;const{id:p,startX:_,startY:y,marker:x}=v;v=void 0,Math.hypot(m.clientX-_,m.clientY-y)>4?h(g(x.parentElement,m.clientX,m.clientY),p):f(p)},n.onclick=m=>{const p=m.target,_=p.closest(".arena-floor");if(_&&!p.closest("[data-marker]")){h(g(_,m.clientX,m.clientY),r?void 0:s);return}const y=p.closest("button");if(!y||y.disabled)return;const x=c();if(o="",y.dataset.place)r=y.dataset.place,s=void 0;else if(y.dataset.enemy||y.dataset.marker){f(y.dataset.enemy??y.dataset.marker);return}else if(y.hasAttribute("data-empty"))e.enemies=[],s=void 0,r="remnant",l();else if(x&&y.hasAttribute("data-remove"))e.enemies=e.enemies.filter(M=>M.id!==x.id&&M.ownerId!==x.id),s=e.enemies[0]?.id,s||(r="remnant"),l();else if(x&&y.hasAttribute("data-duplicate")&&e.enemies.length<ki){const M={...structuredClone(x),...u()},w=Ud(e.arena,e.enemies,M);w?(M.position=w,M.order=Lo(e.enemies),e.enemies.push(M),s=M.id,l()):o="복제할 공간이 없습니다."}else return;d()},n.onchange=m=>{const p=m.target,_=p.dataset.field,y=c();if(!y)return;const x=structuredClone(y),M={...e,enemies:e.enemies.map(w=>w.id===y.id?x:w)};if(p.hasAttribute("data-owner"))p.value?x.ownerId=p.value:delete x.ownerId;else{const w=p.valueAsNumber;if(_==="x"||_==="z")x.position[_]=w;else if(_==="distance"){const E=w/Math.hypot(x.position.x,x.position.z);x.position={x:x.position.x*E,z:x.position.z*E}}else if(_==="hp"||_==="initialHp"||_==="initialExplosion"||_==="initialVulnerability")x[_]=w;else if(_==="initialHeat")M.initialHeat=w;else if(_&&Object.hasOwn(Lh,_))x.overrides={...x.overrides,[_]:w};else return}mp(M)?(Object.assign(e,M),o="",l()):o="좌표, 체력 또는 행동 수치를 확인하세요.",d()},d()}function Zo(n){if(n!==null&&typeof n=="object"&&!Object.isFrozen(n)){for(const e of Object.values(n))Zo(e);Object.freeze(n)}return n}function Kt(n,e,t,i,s,r,a){const o={};return ai.forEach((c,l)=>{const d=r[l];d&&(o[c]=d)}),{version:1,id:n,name:e,purpose:t,weapon:"p220",magazine:i,ownedAmmo:s,attachments:o,...a&&{recipes:a}}}const yn=Zo([Kt("B0","표준 대조군","표준탄 네 발의 기준 피해",["standard","standard","standard","standard"],{},[]),Kt("B1","취약·후속 연쇄","취약한 적에 대한 약점탄과 후속 피해 비교",["vulnerability","reinforced","pain","follow_up","finisher"],{vulnerability:4,reinforced:4,pain:4,follow_up:4,finisher:4},["extendedBarrel","muzzleBrake","extendedMagazine","pistolScope","highPowerLaserSight"]),Kt("B2","상처·다단 집중","상처와 다단 타격의 연계",["serrated_round","split_round","wounding_round","split_round","follow_up"],{serrated_round:4,split_round:8,wounding_round:4,follow_up:4},["matchBarrel","compensator","extendedMagazine","reflexSight","tacticalFlashlight"]),Kt("B3","연속 사격","탄종이 이어지는 구간과 표적 전환 비교",["reinforced","split_round","split_round","follow_up","copy"],{reinforced:6,split_round:12,follow_up:6,copy:6},["heavyBarrel","muzzleBrake","extendedMagazine","pistolScope","tacticalFlashlight","texturedGrip"]),Kt("B4","반복 기폭","폭발탄과 분열탄을 교차해 인접 적에게 피해",["explosive","split_round","explosive","split_round","explosive"],{explosive:12,split_round:8},["matchBarrel","compensator","extendedMagazine","reflexSight","highIntensityFlashlight"]),Kt("B5","공간 확산","이웃에 폭발 중첩을 퍼뜨리고 잔류탄으로 기폭",["dispersal","highExplosive","dispersal","split_round","residual"],{dispersal:6,highExplosive:3,split_round:3,residual:3},["matchBarrel","compensator","extendedMagazine","reflexSight","highIntensityFlashlight"]),Kt("B6","압축 삼연발","첫 탄과 끝 탄의 화력을 후속탄과 조합",["reinforced","follow_up","finisher"],{reinforced:4,follow_up:4,finisher:4},["extendedBarrel","linearCompensator","lightweightMagazine","openingSight",void 0]),Kt("B7","홀수와 짝수","다단 타격과 장전 위치 비교",["wounding_round","split_round","lead_round","split_round","copy"],{wounding_round:4,split_round:8,lead_round:4,copy:4},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalFlashlight","heavyGrip"]),Kt("B8","취약·처형","약점탄과 후속타로 체력을 낮추고 처형",["vulnerability","pain","follow_up","execution"],{vulnerability:4,pain:4,follow_up:4,execution:4},["extendedBarrel","linearCompensator",void 0,"microRedDot","laserSight"]),Kt("B9","대형 표적 지속전","장기전의 상처와 열 관찰",["serrated_round","serrated_round","split_round","split_round","follow_up"],{serrated_round:20,split_round:20,follow_up:10},["matchBarrel","compensator","extendedMagazine","pistolScope","focusedFlashlight","texturedGrip"]),Kt("B10","중첩 증폭과 상처 전환","상처 6을 12로 늘린 뒤 일부를 폭발치로 바꾼다.",["amplify_round","serrated_round","transmute_round","split_round"],{amplify_round:2,serrated_round:2,transmute_round:2,split_round:2},[]),Kt("B11","지원과 타격","지원탄과 다단 타격의 순서 비교",["lead_round","split_round","standard","finisher"],{lead_round:2,split_round:2,finisher:2},[void 0,void 0,void 0,void 0,void 0,"tacticalGrip"]),Kt("B12","열 소모와 축열","발열을 두 배로 늘리고 열을 소비한 뒤 냉각을 막는다.",["overheat_round","standard","vent_round","insulate_round"],{overheat_round:2,vent_round:2,insulate_round:2},[],[["overheat_round","vent_round","standard","insulate_round"]]),Kt("B13","과열과 방열","발열을 쌓고 방열탄으로 열을 직접 피해로 바꾼다.",["overheat_round","split_round","standard","vent_round"],{overheat_round:2,split_round:2,vent_round:2},["lightweightBarrel","muzzleBrake"]),Kt("B14","종결과 보존","마지막에 장전한 종결탄을 보존해 다음 탄창에서도 사용한다.",["standard","standard","preserve_round","finisher"],{preserve_round:1,finisher:1},[],[["standard","standard","standard","finisher"]]),Kt("B15","상처와 취약","상처 감소와 취약 지속시간 비교",["serrated_round","reinforced","vulnerability","follow_up"],{serrated_round:2,reinforced:2,vulnerability:2,follow_up:2},[void 0,void 0,void 0,void 0,"tacticalFlashlight"]),Kt("B16","확산과 취약","같은 배열을 밀집 전장과 산개 전장에서 비교한다.",["vulnerability","dispersal","split_round","standard"],{dispersal:2,vulnerability:2,split_round:2},[void 0,void 0,void 0,void 0,"highIntensityFlashlight"]),Kt("B17","공격 전용 비교","지원 슬롯을 모두 공격에 사용한다.",["standard","reinforced","split_round","vent_round"],{reinforced:2,split_round:2,vent_round:2},[])]);function wt(n,e,t,i,s,r){return{id:"e"+n,order:n,archetype:e,hp:t,position:{x:i,z:s},...r?{ownerId:r}:{}}}function An(n,e,t,i,s=Number(n.slice(1))){return{version:1,id:n,name:e,purpose:t,seed:s,arena:{...Nd},enemies:i}}const wp=[wt(1,"burstSac",45,0,9),wt(2,"remnant",60,-1.2,9.5),wt(3,"remnant",90,1.25,9.6)],vb=wp.map(n=>{const e=Math.sign(n.position.x)*5,t=Math.sqrt(n.position.x**2+n.position.z**2-e**2);return{...n,position:{x:e,z:t}}}),Bo=Zo([An("T01","단일 표적","표준탄의 한 탄창 피해를 비교한다.",[wt(1,"remnant",120,0,8)]),An("T02","자동 표적 전환","처치 직후 다음 탄이 어느 적에게 가는지 확인한다.",[wt(1,"remnant",50,-2.8,7),wt(2,"remnant",50,0,9),wt(3,"remnant",50,2.8,11)]),An("T03","도약 준비","잔존자를 공격하는 동안 도약수가 몸을 낮춘다.",[wt(1,"remnant",90,-2,8),wt(2,"pouncer",60,2,9)]),An("T04","무거운 충각","버티는 충각수에게 취약·후속 연쇄를 반복한다.",[wt(1,"rambeast",325,0,10)]),An("T05","밀집한 무리","기폭으로 인접한 감염체를 함께 타격한다.",wp),An("T06","흩어진 무리","밀집 시험과 같은 적을 폭발 반경 밖에 둔다.",vb,5),An("T07","포격 예고","충전 중인 포격체가 발사하기 전에 처치한다.",[wt(1,"remnant",70,-2.3,8),wt(2,"artillery",100,2,10)]),An("T08","무덤어미 집중","새끼를 거느리는 무덤어미 본체를 겨눈다.",[wt(1,"broodmother",350,0,9)]),An("T09","파열과 소환","파열낭이 가까워지기 전에 처치하고 어미를 집중 공격한다.",[wt(1,"burstSac",40,-1.8,9),wt(2,"broodmother",300,0,9),wt(3,"remnant",35,.25,10.8,"e2")]),An("T10","네 마리 혼성전","접근 속도가 다른 네 적을 상대한다.",[wt(1,"pouncer",60,-3.6,10),wt(2,"rambeast",250,-1,12),wt(3,"remnant",50,1.8,10),wt(4,"remnant",50,4.2,11)]),An("T11","성채수 2,000 HP","지속 피해와 유한 탄약을 측정하는 대형 표적 시험.",[wt(1,"colossus",2e3,0,13)]),An("T12","가득 찬 소환 자리","네 자리가 찼을 때의 소환 시도와 어미 처치 후 남는 새끼를 확인한다.",[wt(1,"broodmother",350,0,10),wt(2,"remnant",35,-2,10,"e1"),wt(3,"remnant",35,2,10,"e1"),wt(4,"remnant",35,.5,12,"e1")])]);function Rn(n,e,t,i=[]){return{version:1,id:n,stageId:n,buildId:e,alternatives:i,difficulty:t}}const qr=Zo([Rn("T01","B0","입문",["B10","B11","B13","B14","B17"]),Rn("T02","B6","입문",["B15"]),Rn("T03","B6","표준",["B8"]),Rn("T04","B1","표준"),Rn("T05","B5","표준",["B16","B12","B15"]),Rn("T06","B5","배치 비교"),Rn("T07","B6","표준"),Rn("T08","B1","압박",["B2"]),Rn("T09","B4","압박"),Rn("T10","B3","압박"),Rn("T11","B9","지속전 시험"),Rn("T12","B2","소환 시험",["B7"])]);function Ep(n,e){const t=n.arena,i=[...n.enemies].sort((r,a)=>r.order-a.order).map(r=>{const a=ti(r);return[r.id,r.order,r.archetype,r.ownerId??null,r.position.x,r.position.z,r.hp,r.initialHp??r.hp,r.initialVulnerability??0,r.initialExplosion??0,a.approach,a.advance,a.preparation,a.summonHp,a.burstDamage,a.burstRadius]}),s=Object.keys(Ts).filter(Lt).map(r=>e.ownedAmmo[r]??0);return JSON.stringify([n.id,n.seed,n.initialHeat??0,t.halfWidth,t.depth,t.neighborRadius,i,e.id,e.weapon,s,ai.map(r=>e.attachments[r]??null),e.magazine,e.recipes??[],e.attachments.levels??{}])}const _b=new Map(qr.map(n=>{const e=Bo.find(i=>i.id===n.stageId),t=yn.find(i=>i.id===n.buildId);return[n.id,Ep(e,t)]}));function xb(n,e){return _b.get(e.id)===Ep(n.stage,n.build)}const $c=Object.keys(Ts).filter(Lt);function yb(){return{version:1,stage:{version:1,id:"custom-stage",name:"사용자 배치",purpose:"",seed:1,arena:{...Nd},enemies:[]},build:{...structuredClone(yn[0]),id:"custom-build",name:"사용자 빌드",ownedAmmo:Object.fromEntries($c.filter(n=>n!=="standard").map(n=>[n,5]))}}}function Mb(n,e,t){let i=structuredClone(e);const s=()=>new Gc(i.build.attachments,i.build.magazine,i.build.ownedAmmo);let r=s(),a=!0,o=0;n.innerHTML=`<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small>표준탄 ${pr(1/0)}</small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;const c=p=>n.querySelector(p),l=p=>{c(".editor-message").textContent=p},d=()=>{const p=r.locked;if(!p)return;const _={...i,build:{...i.build,attachments:{...r.loadout},magazine:[...p]}};return ga(_)?structuredClone(_):void 0};function u(){const p=new In(r.loadout),_=!!d();c("[data-start-custom]").disabled=!i.stage.enemies.length||!_,c("[data-draft-title]").textContent=i.stage.name,c("[data-export]").disabled=c("[data-save]").disabled=!_;const y=yn.map(x=>`<option value="${x.id}" ${i.build.id===x.id?"selected":""}>${x.id} · ${x.name}</option>`).join("");c("[data-editor-build]").innerHTML=(yn.some(x=>x.id===i.build.id)?"":'<option selected value="">사용자 빌드</option>')+y,c(".editor-magazine").innerHTML=r.slots.map((x,M)=>`<label>${M+1}번 칸<select data-editor-slot="${M}"><option value="">빈 칸</option>${$c.map(w=>`<option value="${w}" ${x===w?"selected":""} ${ma(i.build.ownedAmmo,w,r.slots.filter((E,R)=>R!==M))>0?"":"disabled"}>${Ye[w].name} · ${Ye[w].role==="support"?"지원":"공격"}</option>`).join("")}</select></label>`).join(""),c(".editor-equipment").innerHTML=ai.map(x=>{const M=r.loadout[x],w=oi(M)?`<div class="lab-level"><span>강화 +</span><input type="number"
          min="0" step="1" inputmode="numeric" data-editor-level="${M}" aria-label="${ei[x]} 강화 단계"
          value="${r.loadout.levels?.[M]??0}"><button data-clear-level="${M}">초기화</button></div>`:"";return`<div><label>${ei[x]}<select data-gear="${x}"><option value="">미장착</option>${Ad.filter(E=>ys[E].slot===x).map(E=>`<option value="${E}" ${r.loadout[x]===E?"selected":""}>${ys[E].name}</option>`).join("")}</select></label>${w}</div>`}).join(""),c(".editor-stock").innerHTML=$c.filter(x=>x!=="standard").map(x=>`<label>${Ye[x].name}${wi(x,!1,p)}<input data-owned="${x}" type="number" min="0" step="1" value="${i.build.ownedAmmo[x]??0}"></label>`).join("")}function f(){gb(c(".arena-editor"),i.stage,i.targetId,p=>{p?i.targetId=p:delete i.targetId,u()})}function h(){try{c("[data-saved]").innerHTML=nb().map(p=>`<option value="${Nt(p)}">${Nt(p)}</option>`).join("")}catch{l("이 브라우저에서 로컬 저장소를 읽을 수 없습니다.")}c("[data-load]").disabled=!c("[data-saved]").options.length}function g(p){++o,i=structuredClone(p),r=s(),f(),u()}function v(p){i.build=structuredClone(p),r=s(),u()}function m(){Object.assign(i.build,{id:"custom-build",name:"사용자 빌드",purpose:"",recipes:[]}),u()}return n.onchange=async p=>{const _=p.target,y=_.dataset;if(!_.closest(".arena-editor")){if(y.import!==void 0&&_.files?.[0]){const x=++o;try{const M=gp(await _.files[0].text());a&&o===x&&(g(M),l("설정을 가져왔습니다."))}catch(M){a&&o===x&&l(M.message)}_.value="";return}if(y.editorBuild!==void 0){const x=yn.find(M=>M.id===_.value);x&&v(x)}else if(y.editorSlot!==void 0)r.edit(Number(y.editorSlot),_.value||null,i.build.ownedAmmo)&&m();else if(y.editorLevel)r.setLevel(y.editorLevel,_.valueAsNumber)?m():u();else if(y.gear)r.equip(y.gear,_.value||void 0,i.build.ownedAmmo)&&m();else if(Lt(y.owned)&&y.owned!=="standard"){const x=_.valueAsNumber;if(!Number.isSafeInteger(x)||x<0){l("보유량은 0 이상의 정수입니다."),u();return}i.build.ownedAmmo[y.owned]=x,r.fit(i.build.ownedAmmo),m()}}},n.onclick=p=>{const _=p.target.closest("button");if(!_||_.disabled||_.closest(".arena-editor"))return;if(_.dataset.clearLevel&&r.setLevel(_.dataset.clearLevel,0)){m();return}const y=d();try{if(_.hasAttribute("data-start-custom")&&y&&y.stage.enemies.length)t(y);else if(_.hasAttribute("data-save")&&y){const x=c("[data-save-name]").value;eb(x,y),h(),c("[data-saved]").value=x.trim(),l("설정을 저장했습니다.")}else _.hasAttribute("data-load")?(g(tb(c("[data-saved]").value)),l("설정을 불러왔습니다.")):_.hasAttribute("data-export")&&y&&up("zombie-shot-setup.json",vp(y))}catch(x){l(x.message)}},f(),u(),h(),{current:d,destroy(){a=!1,n.onclick=n.onchange=null}}}const bb=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function rs(n,e){return structuredClone({version:1,stage:Bo.find(t=>t.id===n.stageId),build:e??yn.find(t=>t.id===n.buildId)})}const Sb=()=>yn.map(n=>`<option value="${n.id}">${n.id} · ${n.name}</option>`).join("");function wb(n){n.innerHTML=`<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${ql}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${qr.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${hp}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${Sb()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;const e=Hh(n),t=M=>n.querySelector(M),i=t("main");let s=qr[0],r="scenarios",a=structuredClone(yn[0]),o=!1,c,l;const d=document.createElement("div");d.className="lab-scene",t(".scene-dock").append(d);const u=new $f(d),f=new _p(rs(s),y),h=Sp(t(".lab-planner"),f,()=>r==="run");u.onSelectTarget=M=>{r==="run"&&f.selectTarget(M)};function g(M){r==="run"&&(a=f.currentBuild(),f.cancel()),r==="editor"&&(l=c?.current(),a=l?.build,o=!0,c?.destroy(),c=void 0),r=M,i.dataset.screen=M,i.dataset.phase=M==="run"?f.state.phase:M,t(".scenario-hub").hidden=M!=="scenarios",t(".setup-screen").hidden=M!=="editor",t(".run-screen").hidden=M!=="run",n.querySelectorAll("[data-nav]").forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.nav===M))),u.resetLabScene(),i.scrollTop=0}function v(){g("scenarios"),t(".scene-dock").append(d),_()}function m(M){g("editor"),c=Mb(t(".setup-screen"),M,p)}function p(M){g("run"),t(".run-scene-dock").append(d),o=!0,f.reset(M)}function _(){const{stage:M,build:w}=rs(s);t(".stage-list").innerHTML=qr.map(R=>`<button data-stage="${R.id}" aria-pressed="${R.id===s.id}"><small>${R.id}</small><b>${Bo.find(b=>b.id===R.stageId).name}</b></button>`).join(""),t(".scenario-caption").innerHTML=`<div class="section-title"><span class="stage-tag">${M.id} · ${s.difficulty}</span><small>감염체 ${M.enemies.length}마리</small></div><h2>${M.name}</h2><p>${M.purpose}</p>`,u.resetLabScene(),u.setAttachments(w.attachments),u.setLabEnemies(M.enemies.map(R=>({...R,...R.position,maxHp:R.hp})),M.enemies[0].id,M.arena);const E=s.alternatives.map(R=>yn.find(b=>b.id===R));t(".scenario-build").innerHTML=`<div class="section-title"><h3>추천 빌드 · ${w.name}</h3><small>${w.id} / P220</small></div>
      <div class="recipe-strip">${w.magazine.map((R,b)=>`<span data-family="${Ye[R].family}"><small>${b+1}</small>${Ye[R].name}</span>`).join("")}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${o?`<button data-current-build ${a?"":"disabled"}>현재 빌드로 시작${a?"":" · 빈 칸"}</button>`:""}
      ${E.map(R=>`<button data-alt="${R.id}">${R.id} 비교 · ${R.name}</button>`).join("")}</div>`}function y(M){if(r!=="run")return;const{state:w}=f,E=f.snapshot;M==="reset"&&(u.resetLabScene(),h.reset(),t("[data-run-build]").value=yn.find(D=>D.id===E.build.id)?.id??yn[0].id),fp(n,u,f,M);const R=!f.modified&&xb(E,s);i.dataset.phase=w.phase,t("[data-stage-title]").textContent=E.stage.name;const b=Bo.some(D=>D.id===E.stage.id)?E.stage.id:"사용자 전장";t("[data-run-id]").textContent=`${b} / ${E.build.name} · ${R?s.difficulty:"사용자 비교"}`;const S=w.phase==="victory"||w.phase==="defeat",A=t(".combat-result");if(A.hidden=!S,S){const{stats:D}=w,z=f.frames.find(F=>F.kind==="approach"&&F.lethal),U=w.phase==="victory"?"승리":z?.kind==="approach"&&z.action==="ranged"?"포격 · 패배":"접촉 · 패배";A.innerHTML=`<div class="section-title"><h2>${U}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${w.turns}회</b></span><span>활성화 <b>${D.cartridges}발</b></span><span>체력 감소 <b>${bb.format(D.hpRemoved)}</b></span><span>처치 <b>${D.kills}</b></span><span>소환 <b>${D.summons}</b></span></div>
        <details><summary>탄종별 활성화</summary><p>${Object.entries(D.usedAmmo).flatMap(([F,O])=>Lt(F)?[`${Ye[F].name} ${O}발`]:[]).join(" · ")}</p></details>`}h.render()}n.addEventListener("click",x);function x(M){const w=M.target.closest("button");if(!w||w.disabled)return;const E=w.dataset;if(E.nav==="scenarios")r!=="scenarios"&&v();else if(E.nav==="editor")r!=="editor"&&m(r==="run"?f.snapshot:l??yb());else if(E.stage)s=qr.find(R=>R.id===E.stage),_();else if(E.startRecommended!==void 0)p(rs(s));else if(E.currentBuild!==void 0&&a)p(rs(s,a));else if(E.alt)p(rs(s,yn.find(R=>R.id===E.alt)));else if(E.editStage!==void 0)m(rs(s));else if(E.target)f.selectTarget(E.target);else if(E.retry!==void 0)f.reset();else if(E.restore!==void 0)p(rs(s));else if(E.editCopy!==void 0)m(f.snapshot);else if(E.applyBuild!==void 0)p({...f.snapshot,build:yn.find(R=>R.id===t("[data-run-build]").value)});else if(E.resultJson!==void 0&&f.state.finalStock){const{state:R}=f;up("zombie-shot-result.json",JSON.stringify({version:1,revision:ql,setup:f.snapshot,outcome:R.phase,turns:R.turns,...R.stats,remainingBeforeRestore:R.finalStock,restoredStock:R.remainingAmmo,actions:f.history},null,2))}}return v(),()=>{f.cancel(),c?.destroy(),h.destroy(),u.destroy(),n.removeEventListener("click",x),e(),n.replaceChildren()}}function Wn(n){let e=2166136261;for(const t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Wt(n,e,t,...i){const s=i.map(([r,a,o,c,l],d)=>({id:"e"+(d+1),order:d+1,archetype:r,hp:a,position:{x:o,z:c},...l?{overrides:l}:{}}));return{version:1,id:n,name:e,purpose:t,arena:{...Nd},seed:0,enemies:s}}const Tp=[Wt("service-door","정비 통로","잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.",["remnant",82,0,5]),Wt("springwell","승강기 구덩이","도약 준비를 보고 다음 탄창의 화력을 정하세요.",["pouncer",83,0,6])],Ap=[Wt("tank","배수조","파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.",["burstSac",52,-1,5],["remnant",68,1,5]),Wt("platform","검문 승강장","포격체가 조준하는 동안 화력을 모으세요.",["artillery",115,0,8,{preparation:1}]),Wt("ramp","차량 경사로","충각수가 준비하는 동안 연속 탄창을 시험하세요.",["rambeast",145,0,6])],Vd=[Wt("wires","끊어진 전선로","두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.",["pouncer",78,-1,5],["remnant",98,1,6]),Wt("drums","연료 집적소","파열낭을 중심으로 모인 적에게 폭발을 연결하세요.",["burstSac",55,0,5],["remnant",90,-1.5,5.6],["remnant",84,1.5,5.5]),Wt("canal","유출 수로","도약과 포격 중 먼저 끊을 행동을 고르세요.",["pouncer",80,-2,5],["artillery",112,2.3,8,{preparation:2}]),Wt("nursery","부화실","무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.",["broodmother",202,0,7]),Wt("axle","폐차 차고","충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.",["rambeast",137,0,4.5],["remnant",70,2.2,5.5])],Rp=[Wt("vault","격납고 입구","밀집한 파열낭을 이용해 충각수를 노리세요.",["burstSac",61,0,4.4],["rambeast",180,-1.8,5],["pouncer",92,1.5,5]),Wt("silo","분리 저장고","멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.",["artillery",141,-3,8],["pouncer",102,2,5.3],["remnant",60,0,5]),Wt("brood","수문 배양실","무덤어미와 파열낭이 함께 있는 전장입니다.",["burstSac",56,-1.8,5.5],["broodmother",239,0,5.3]),Wt("junction","방폭 격벽","양쪽의 충각수가 번갈아 압박합니다.",["rambeast",166,-1.2,4.4],["rambeast",152,1.2,7])],gr=[Wt("nest","위험 구역 · 산란장","포격을 차단하거나 무덤어미부터 제거할 수 있습니다.",["artillery",139,-1.7,7],["broodmother",249,.7,6.5]),Wt("furnace","위험 구역 · 소각로","세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.",["burstSac",63,0,4],["rambeast",168,-1.8,4.6],["pouncer",109,1.6,4.5],["remnant",66,0,6]),Wt("bunker","위험 구역 · 참호","도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.",["rambeast",169,-1,6.4],["artillery",145,3.3,6],["pouncer",111,.8,5.6])],Cp=Wt("relay-crossfire","중계기 통로","가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.",["remnant",74,0,2.1],["artillery",62,3,7.2,{preparation:1}],["pouncer",108,-2,7]),Pp=Wt("valve-cluster","밸브 제어실","도약수와 포격체가 파열낭 주변에 모여 있습니다.",["burstSac",53,0,5.8],["artillery",125,-1.5,6.8,{preparation:1}],["remnant",94,1.3,6.2],["pouncer",100,.3,8.1]),ds=Wt("extraction-gate","탈출 수문 · 성채수","성채수 체력 50%부터 원거리 충격파를 준비합니다.",["colossus",460,0,8],["burstSac",68,-2.2,8],["artillery",112,2.4,8.5]);[...Tp,...Ap,...Vd,...Rp,...gr];function qi(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}const va=16,Gd=n=>n===14||n===15||n===va,$n="endless-v1",Lp="linear-ammo-v5",Ot={capacity:12,bossRecovery:.4,upgradesPerShop:1,startingAmmo:{reinforced:2},rewardStrength:{normal:1,danger:3},victoryCredits:{normal:2,danger:3,boss:4},duplicationsPerShop:1,firstReroll:0,prices:{upgrade:3,ammo:2,duplication:3,catalyst:3,attachment:{common:3,advanced:4,rare:5}},salePrice:1,rerollBase:1,rerollStep:1},Gi=[...Vd,Cp],Ei=[...Rp,Pp],$d=[{pool:Tp,kind:"normal"},{pool:Ap,kind:"normal"},{pool:Vd,kind:"normal"},{pool:Gi,kind:"normal"},{pool:Ei,kind:"normal"},{pool:gr,kind:"danger"}],Wd={pool:[ds],kind:"boss"},Eb=[...$d,Wd],Tb=[...$d,{pool:Gi,kind:"normal"},{pool:Ei,kind:"normal"},{pool:Ei,kind:"normal"},{pool:gr,kind:"danger"},{pool:Ei,kind:"normal"},Wd];function Ip(n,e){const t=qi(wM,Wn(n+":mutations:"+e.id+":"+e.stage.id)),i=[];for(;;){const s=t.find(r=>!i.includes(r)&&EM(e.stage.enemies,[...i,r]));if(!s)return i;i.push(s)}}const Dp=[{pool:Gi,kind:"normal"},{pool:Gi,kind:"normal"},{pool:Ei,kind:"normal"},{pool:gr,kind:"danger"},{pool:Gi,kind:"normal"},{pool:gr,kind:"danger"},{pool:Ei,kind:"normal"},Wd],Ta=Dp.length,Mr=n=>Math.floor((n-1)/Ta)+1,br=n=>(n-1)%Ta+1,Xd=n=>Mr(n)+"-"+br(n);function Ab(n,e){if(e===1)return ds;const t=qi([...Gi,...Ei].flatMap(s=>s.enemies).filter(s=>s.archetype!=="broodmother"),Wn(n+":escort")),i=ds.enemies.map((s,r)=>{if(!r)return s;const{archetype:a,hp:o,overrides:c}=t[r-1];return{...s,archetype:a,hp:o,...c&&{overrides:c}}});return i.every(s=>Sa(ds.arena,i,s))?{...ds,enemies:i}:ds}function Rb(n,e,t,i){const s=qi(n,Wn(t));return s.find(r=>!e.has(r.id))??qi(i,Wn(t+":fallback")).find(r=>!e.has(r.id))??s[0]??i[0]}function Np(n,e){if(!Number.isSafeInteger(e)||e<1)throw new RangeError("층 번호를 확인하세요.");const t=new Set;return Dp.map((i,s)=>{const a="encounter-"+((e-1)*Ta+s+1),o=`${n}:${$n}:${e}:${s+1}`,{pool:c,kind:l}=e===1&&s<3?$d[s]:i,d=l==="boss"?Ab(o,e):Rb(c,t,o,l==="danger"?gr:[...Gi,...Ei]);t.add(d.id);const u=structuredClone(d);for(const f of u.enemies)f.floor=e,f.id=a+"-"+f.id,f.ownerId&&(f.ownerId=a+"-"+f.ownerId),f.hp=Do(f.hp,e),f.initialHp!==void 0&&(f.initialHp=Do(f.initialHp,e));return{id:a,kind:l,stage:u}})}function Cb(n,e=$n){if(e===$n)return Np(n,1);const t=e==="linear-7"?Eb:Tb,i=new Set;return t.map(({pool:s,kind:r},a)=>{const o="encounter-"+(a+1);let l=qi(s,Wn(n+":stage:"+o)).find(d=>!i.has(d.id));if(!l&&r==="normal"&&(l=qi([...Gi,...Ei],Wn(n+":fallback:"+o)).find(d=>!i.has(d.id))),!l)throw new Error(o+"에 배정할 미사용 전장이 없습니다.");return i.add(l.id),{id:o,kind:r,stage:l}})}const Pb=Object.freeze(["reinforced","follow_up","finisher","execution","vulnerability","pain","resonance","mixed","copy","wounding_round","serrated_round","split_round","pursuit_round","echo_round","conduit_round","pulse_round","wedge_round","convergence_round","explosive","highExplosive","stickyCharge","dispersal","residual"]),Dn=Object.freeze([...Pb,"vent_round","bequest_round","relay_round","transmute_round","fork_round","linked_round","amplify_round","lead_round","repeat_round","overheat_round","terminal_round","insulate_round","heat_charge_round","preserve_round","bank_round","conduct_round"]),Lb=Object.freeze(Dn.filter(Lt)),Ib=Dn.filter(n=>Pn(n,"v12")),Ai=n=>yr(n)?Lb:n==="v12"?Ib:Dn;function Wc(n,e,t=!1,i="current"){switch(n){case"amplify_round":return Ai(i).some(s=>{const r=He[s];return!!e[s]&&("wound"in r||"stack"in r&&r.stack>0)});case"terminal_round":return!t||!!e.finisher;case"preserve_round":return Ai(i).some(s=>!Jt(s)&&!!e[s]);default:return!0}}function Db(n,e,t){const i=qi(e,Wn(n)),s=i.find(r=>Jt(r)&&!0);return i.filter(r=>!Jt(r)||r===s).slice(0,3)}const Oi=Dn.filter(n=>"wound"in He[n]),jn=Dn.filter(n=>{const e=He[n];return"stack"in e&&e.stack>0}),Xc=Dn.filter(Jt),na=[...Dn.filter(n=>"hits"in He[n]||"secondHit"in He[n]),"repeat_round"],js=Dn.filter(n=>He[n].base>=10),Ys=["conduit_round","pulse_round","conduct_round"],jr=["follow_up","relay_round"],Qs=["vent_round","heat_charge_round"],Nb=["overheat_round","insulate_round"],Gl=["lead_round","terminal_round","resonance","mixed","bank_round","convergence_round"],Ub=[...Oi,...jn,"vulnerability"],Fb=Dn.filter(n=>!Jt(n)),zb=Fb.filter(n=>He[n].family!==He.pursuit_round.family),Ob=[[Oi,[...na,"transmute_round","echo_round"],1],[[...Oi,...jn],["amplify_round"],1],[[...Oi,...jn],["bequest_round"],.7],[jn,["residual"],1],[jn,jn,.65],[["vulnerability"],["pain"],1],[["vulnerability"],[...Ys,...js,"execution","finisher"],.75],[Ys,[...na,...js],.8],[Ys,Ys,.65],[na,["convergence_round"],1],[zb,["pursuit_round"],.8],[Nb,Qs,1],[["overheat_round"],["insulate_round"],.8],[Dn.filter(n=>He[n].heat>=9),[...Qs,"overheat_round"],.5],[["reinforced"],[...jr,"repeat_round","copy"],1],[[...js,"execution","resonance","mixed","split_round","wedge_round"],jr,.65],[["copy"],[...Oi,...jn,...jr,"resonance","mixed","execution","split_round"],.7],[Xc,["linked_round"],1],[["lead_round"],[...js,...jr,...Ys],.55],[["terminal_round"],["finisher"],1],[["preserve_round"],[...js,...Oi,...jn,"split_round"],.6],[["resonance"],["resonance"],.8]],kb={matchBarrel:[[...na,"fork_round","linked_round","pursuit_round"],1],heavyBarrel:[js,.9],extendedMagazine:[Gl,.85],enhancedExtendedMagazine:[Gl,.85],openingExtendedMagazine:[Gl,.85],muzzleBrake:[Qs,.7],linearCompensator:[Qs,.8],compensator:[Qs,.65],lightweightMagazine:[Qs,.5],highPowerLaserSight:[["vulnerability"],1],tacticalFlashlight:[["pain"],1],highIntensityFlashlight:[["pain"],1],focusedFlashlight:[["pain"],1],uvFlashlight:[[...Oi,"vulnerability"],1],irFlashlight:[[...jn,"transmute_round","vulnerability"],1],tacticalGrip:[Xc,.85],customGrip:[["mixed"],.8],laserSight:[["vulnerability"],1],tacticalLight:[Ys,1],laserLightModule:[["vulnerability"],1],infraredAimingModule:[[...jn,"residual"],1],ergonomicGrip:[[...jr,"copy"],1],slimGrip:[[...Ub,...Xc],.85],reflexSight:[["fork_round"],.8],microRedDot:[["execution"],.5]},qc=new Map;for(const[n,e,t]of Ob)for(const[i,s]of[[n,e],[e,n]])for(const r of i){const a=qc.get(r)??new Map;for(const o of s)a.set(o,Math.max(a.get(o)??0,t));qc.set(r,a)}function Bb({ownedAmmo:n,attachments:e},t="current"){const i=new Map;function s(a,o){Pn(a,t)&&i.set(a,Math.max(i.get(a)??0,Math.min(1,o)))}const r=Ai(t).filter(a=>(n[a]??0)>0);for(const a of r)qc.get(a)?.forEach((o,c)=>s(c,o)),n[a]>=2&&s("resonance",.5);r.length>=2&&s("mixed",.5);for(const a of Cd(e,void 0,"p220",t)){const o=kb[a];if(o)for(const c of o[0])s(c,o[1]);if(a==="texturedGrip"||a==="rubberGrip"||a==="extraPowerSpringMagazine")for(const c of r)He[c].base>0&&n[c]===1&&s(c,.8);if((t==="v13"||t==="v12")&&a==="lightweightMagazine"&&s("vulnerability",.5),a==="laserLightModule"&&n.vulnerability)for(const c of na)s(c,.8)}return Oi.some(a=>n[a])&&(e.rail==="infraredAimingModule"||n.residual)&&s("transmute_round",1),i}function Hb(n,e="current"){const t=Bb(n,e);return Ai(e).filter(i=>!Jt(i)||Wc(i,n.ownedAmmo,!1,e)).map(i=>({round:i,score:t.get(i)??0}))}function Vb(n,e,t){const i=[...n],s=()=>i.splice(Math.floor(t()*i.length),1)[0].round,r=s(),a=s(),o=i.map(({score:d})=>1+Ot.rewardStrength[e]*d);let c=t()*o.reduce((d,u)=>d+u,0);const l=o.findIndex(d=>(c-=d)<0);return[r,a,i.at(l).round]}function Gb(n,e,t,i="current"){if(e.kind==="boss")return[];const s=n+":ammo-reward:"+e.id,r=Vb(Hb(t,i),e.kind,Wn(s));return qi(r,Wn(s+":display"))}function $b(n,e="p220",t=Math.random,i=A1,s=!1,r=s?"original":"current"){const o=Of(r).filter(v=>!n.includes(v)&&Yi(v,e,void 0,r)&&(!s||v!=="enhancedExtendedMagazine"));if(!o.length)return;const c=s?mh:mh.filter(v=>o.some(m=>fn(m,r).rarity===v)),l=s?T1:i,d=c.reduce((v,m)=>v+l[m],0);let u=t()*d;const f=c.find(v=>(u-=l[v],u<0)),h=o.filter(v=>fn(v,r).rarity===f),g=h.length?h:o;return g[Math.min(g.length-1,Math.floor(t()*g.length))]}const Wb={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduct_round||n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduct_round||n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.transmute_round&&(n.wounding_round||n.serrated_round)||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),rubberGrip:n=>Ri(n)>0};function Xb(n){return!!(n.fork_round||n.repeat_round||n.linked_round&&Dn.some(e=>Jt(e)&&n[e])||n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&Ld(e)&&!Jt(e)&&He[e].family!=="HEALTH"))}function Up(n,e,t="current"){if(ri(t)&&e==="matchBarrel")return!!n.split_round;if(yr(t)){const i=!!(n.wounding_round||n.serrated_round);if(e==="highPowerLaserSight")return!!n.vulnerability;if(t==="v13"&&e==="uvFlashlight")return!!n.vulnerability&&i;if(t==="v13"&&e==="irFlashlight")return!!n.vulnerability&&!!(n.explosive||n.highExplosive||n.dispersal||n.transmute_round&&i);if(e==="tacticalGrip")return Ai(t).some(s=>Jt(s)&&n[s])}if(t==="v12"&&e==="laserLightModule")return!!n.vulnerability;if(t==="v11"){if(e==="slimGrip")return!!(n.vulnerability||n.wounding_round||n.serrated_round||n.explosive||n.highExplosive||n.stickyCharge||n.dispersal||Dn.some(i=>Jt(i)&&n[i]));if(e==="ergonomicGrip")return!!(n.follow_up||n.relay_round||n.copy);if(e==="laserLightModule")return!!n.vulnerability}return t==="original"&&(e==="matchBarrel"||e==="heavyBarrel")?Xb(n):Wb[e]?.(n)!==!1}function qb(n,e,t="current"){return Yi(e,"p220",void 0,t)&&!Object.values(n.attachments).includes(e)&&!n.ownedAttachments.includes(e)&&Up(n.ownedAmmo,e,t)}function jb(n,e,t=[],i="current"){const r=Of(i).filter(a=>t.includes(a)||!qb(n,a,i));return $b(r,"p220",e,void 0,i==="original",i)}function Ri(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function Yb(n,e){const t={...n};for(const i of e){if(!Ld(i)||i==="standard"||!t[i])return;t[i]===1?delete t[i]:t[i]=t[i]-1}return t}function Zb(n,e,t,i,s="v11"){const r=Math.max(0,Ri(n)+i-e),a=r?Ai(s).filter(c=>c!==t&&(n[c]??0)>0):[],o=a.reduce((c,l)=>c+n[l],0)>=r;return{overflow:r,discardOptions:a,canExchange:o}}const Fp=(n,e,t,i)=>({id:n,name:(Es(i)?Ye:He)[e].name,detail:"조우당 보유량 +1발",effect:{kind:"ammo",round:e,amount:1},price:t});function Ko(n,e="current"){if(!n.progression||!Jo(n.phase))return[];const t=n.phase==="reward",i=t?n.progression.reward:Ai(e).filter(r=>(n.ownedAmmo[r]??0)>0),s=t?"reward":"duplicate";return i.filter(r=>Pn(r,e)).map(r=>({...Fp(n.depth+"/"+s+"/"+r,r,t?0:Ot.prices.duplication,e),source:s}))}const Kb=(n,e,t)=>({id:n,name:fn(e,t).name,detail:(t==="original"?Nf[e]?.summary:void 0)??(t==="original"||t==="expanded"?Ed[e]?.summary:void 0)??fn(e,t).summary,effect:{kind:"attachment",item:e},price:Ot.prices.attachment[fn(e,t).rarity]});function Jb(n,e){const t=e?Ot.victoryCredits[n.kind]:0,i=e?n.appliedMutationIds.length:0;return{baseVictoryCredits:t,mutationBonus:i,totalCredits:t+i}}function zp(n,e,t,i,s="current"){const r=e+"/shop/"+t,a=n+":"+r,o=Db(a+":ammo",Ai(s)).slice(0,2);if((Es(s)||s==="v11")&&o.includes("amplify_round")&&!Wc("amplify_round",i.ownedAmmo,!1,s)){const l=o[0]==="amplify_round"?1:0,d=Ai(s).filter(u=>Wc("amplify_round",{[u]:1},!1,s));d.includes(o[l])||(o[l]=d[Math.floor(Wn(a+":pair")()*d.length)])}const c=jb(i,Wn(a+":gear"),[],s);return[...o.map(l=>Fp(r+"/"+l,l,Ot.prices.ammo,s)),c?Kb(r+"/"+c,c,s):{id:r+"/empty",name:"부착물",detail:"제공 가능한 부착물 없음",effect:{kind:"unavailable"},price:0},{id:e+"/shop/catalyst",name:"변이 촉진제",detail:"이번 작전 동안 변이 한도 +1 · 소모되지 않음",effect:{kind:"catalyst",visit:e},price:Ot.prices.catalyst}]}const Op=n=>Ot.rerollBase+Ot.rerollStep*n,kp=n=>n===0?Ot.firstReroll:Op(n),Jo=n=>n==="reward"||n==="shop";function _a(n,e,t,i,s="current"){const r=Pn(t,s)&&t!=="standard"?n.ownedAmmo[t]??0:0,a=e==="sell"?Ot.salePrice:0,c=(e==="sell"?n.phase==="shop":e==="discard"&&Jo(n.phase))&&!n.pending&&Number.isSafeInteger(i)&&i>0&&i<=r,l=c?i:0;return{valid:c,owned:r,remaining:r-l,usedAfter:Ri(n.ownedAmmo)-l,unitPrice:a,creditsGain:a*l}}const qd=(n,e="current")=>(n.effect.kind!=="ammo"||Pn(n.effect.round,e))&&(n.effect.kind!=="attachment"||!!fn(n.effect.item,e));function Bp(n,e,t="current"){if(!qd(e,t))return{reason:"이전 판본의 진열",disabled:!0,detail:"",overflow:0,discardOptions:[]};let i="",s=e.detail,r=0,a=[];e.source==="duplicate"&&(!n.progression||n.progression.duplications>=Ot.duplicationsPerShop)?i="복제 완료":(e.effect.kind==="catalyst"?n.catalystVisit===e.effect.visit:n.purchased.includes(e.id))?i="구매 완료":n.credits<e.price&&(i="보급권 부족");const o=e.effect;if(o.kind==="unavailable"&&(i=e.detail),o.kind==="ammo"){const c=Zb(n.ownedAmmo,n.capacity,o.round,o.amount,t);({overflow:r,discardOptions:a}=c),c.canExchange||(i||="교환할 보유 특수탄 부족")}if(o.kind==="attachment"){const c=fn(o.item,t);(!Yi(o.item,"p220",void 0,t)||n.ownedAttachments.includes(o.item))&&(i||="장착 또는 보유 중"),s+=n.attachments[c.slot]?" · 보관":" · 빈 슬롯에 장착",o.item==="openingExtendedMagazine"?s+=" · 첫 턴 6칸 → 이후 4칸":c.slot==="magazine"&&(s+=" · 장착 시 "+Ms({...n.attachments,magazine:o.item},void 0,"p220",t)+"칸"),Up(n.ownedAmmo,o.item,t)||(s+=" · 현재 보유탄으로 발동 불가")}return{reason:i,disabled:!!i,detail:s,overflow:r,discardOptions:a}}const Ho=n=>n!=="combat",Qt=n=>n.scheduleGeneration===$n,bt=n=>Qt(n)?n.version===14?"v14":n.version===15?"v15":"current":"v13",Ht=n=>n.schedule[(Qt(n)?br(n.depth):n.depth)-1];function Sr(n){if(!Qt(n))return{...n.attachments};const e={};for(const t of ai){const i=n.attachments[t];oi(i)&&(e[i]=n.attachmentLevels?.[i]??0)}return{...n.attachments,levels:e}}function Hp(n,e="LOCAL",t=n,i=$n,s=va){const r=i===$n,a=ep(r&&s===va?"current":"v15");return{version:r?s:13,generation:r?$n:Lp,...r&&{attachmentLevels:{},upgradesUsed:0},scheduleGeneration:i,resultsSince:0,detonationSince:0,ammoRevisionSince:0,placementSince:0,seed:n,instanceId:t,buildId:e,attachmentBalanceRevision:0,contentBalanceRevision:0,progression:{since:0,reward:[],duplications:0},revision:0,phase:"entry",depth:1,schedule:Cb(n,i),hp:a,maxHp:a,credits:0,catalysts:0,catalystVisit:null,capacity:Ot.capacity,ownedAmmo:{...Ot.startingAmmo},ownedAttachments:[],attachments:{},offers:[],purchased:[],rerolls:0,pending:null,encounters:0,activeMs:0,log:[]}}function Ln(n,e,t){return{...n,...t,revision:n.revision+1,log:[...n.log,{...e,atRevision:n.revision}]}}function Qb(n){return Math.min(n.catalysts,Ip(n.seed,Ht(n)).length)}function Vp(n,e,t,i){const s=Ht(n);if(n.phase!=="entry"||i!==n.revision||e!==s.id||!Number.isSafeInteger(t)||t<0||t>n.catalysts)return n;const r=Ip(n.seed,s).slice(0,t);return r.length!==t?n:Ln(n,{type:"enter",encounterId:e,count:t,appliedMutationIds:r},{phase:"combat",schedule:n.schedule.map(a=>a===s?{...a,appliedMutationIds:r}:a)})}function Gp(n,e,t,i,s=bt(n)){const r=Ht(n);if(i!==n.revision||n.phase!=="combat"||e!==r.id||!r.appliedMutationIds||!Array.isArray(t))return n;const a=Sr(n);let o=mo(r.stage,n.ownedAmmo,void 0,n.hp,r.appliedMutationIds,s,a);const c=i<n.detonationSince,l=[];for(const{targetId:w,magazine:E}of t){const R=dp(o,w);if(R===o||!Array.isArray(E))return n;const b=[...vo(R,E,a,s,c)].at(-1);if(!b)return n;o=b.state,l.push({targetId:w,magazine:[...E]})}if(o.phase!=="victory"&&o.phase!=="defeat")return n;const d=n.revision>=n.resultsSince,{damage:u,hpRemoved:f,absorbed:h,overkill:g,kills:v,usedAmmo:m}=o.stats,p={hp:o.playerHp,damageTaken:o.stats.damageTaken,turns:o.turns,shots:o.stats.cartridges,hits:o.stats.hits,...o.deathCause&&{deathCause:o.deathCause},...d&&{details:{damage:u,hpRemoved:f,absorbed:h,overkill:g,kills:v,usedAmmo:m,consumedSpecial:Ri(o.ownedAmmo)-Ri(o.finalStock)}}},_=o.phase==="victory";_&&Qt(n)&&r.kind==="boss"&&(p.healing=Math.min(n.maxHp-p.hp,Math.round(n.maxHp*Ot.bossRecovery)),p.hp+=p.healing);const y=_?r.kind==="boss"&&!Qt(n)?"victory":d?"results":"reward":"death",x=Jb(r,_),M=_&&r.kind!=="boss"&&n.progression?Gb(n.seed,r,n,s):void 0;return Ln(n,{type:"fight",encounterId:e,kind:r.kind,volleys:l,result:p,settlement:x,...M&&{reward:M}},{...M&&n.progression&&{progression:{...n.progression,reward:[...M]}},phase:y,hp:p.hp,credits:n.credits+x.totalCredits,encounters:n.encounters+Number(_)})}function $p(n,e){if(e!==n.revision||n.phase!=="results")return n;const t=Ln(n,{type:"acknowledgeResults",encounterId:Ht(n).id},{phase:"reward"});return Qt(n)&&Ht(n).kind==="boss"?jd(t,bt(n)):t}function jd(n,e){return{...n,phase:"shop",rerolls:0,...Qt(n)&&{upgradesUsed:0},...n.progression&&{progression:{...n.progression,reward:[],duplications:0}},offers:zp(n.seed,Ht(n).id,0,n,e),purchased:[]}}function Wp(n,e,t=bt(n)){if(e!==n.revision||!Jo(n.phase)||n.pending)return n;const i=Ln(n,{type:n.phase==="reward"&&n.progression?.reward.length?"skipReward":"advance"},{});if(n.phase==="reward")return jd(i,t);const s=n.depth+1,r=Qt(n)&&br(s)===1?Np(n.seed,Mr(s)):n.schedule;return{...i,phase:"entry",depth:s,schedule:r,rerolls:0,offers:[],purchased:[]}}function Xp(n,e){const t=n.attachmentLevels?.[e]??0,i=Ot.prices.upgrade,s=Ot.upgradesPerShop-(n.upgradesUsed??0),r=!Qt(n)||n.phase!=="shop"||!n.ownedAttachments.includes(e)||!oi(e)||!Number.isSafeInteger(t+1)||t<0?"강화 불가":n.pending?"교환 진행 중":s<=0?"이번 상점 강화 완료":n.credits<i?"보급권 부족":"";return{cost:i,level:t,remaining:s,reason:r}}function qp(n,e,t){if(n.revision!==t)return n;const{cost:i,level:s,reason:r}=Xp(n,e);return r?n:Ln(n,{type:"upgrade",visit:Ht(n).id,item:e,level:s+1,cost:i},{attachmentLevels:{...n.attachmentLevels,[e]:s+1},credits:n.credits-i,upgradesUsed:(n.upgradesUsed??0)+1})}function jp(n,e,t=bt(n)){const i=n.progression?kp(n.rerolls):Op(n.rerolls);if(e!==n.revision||n.phase!=="shop"||n.pending||n.credits<i)return n;const s=n.rerolls+1;return Ln(n,{type:"reroll",...n.progression&&{cost:i}},{credits:n.credits-i,rerolls:s,purchased:[],offers:zp(n.seed,Ht(n).id,s,n,t)})}function Yp(n,e,t){return t!==n.revision||n.pending?.offerId!==e?n:Ln(n,{type:"cancelExchange",offerId:e},{pending:null})}function jc(n,e,t,i=[],s=bt(n)){if(t!==n.revision||!Jo(n.phase)||!Array.isArray(i)||n.pending&&n.pending.offerId!==e)return n;const r=(n.phase==="shop"?n.offers.find(u=>u.id===e):void 0)??Ko(n,s).find(u=>u.id===e);if(!r||r.effect.kind==="unavailable")return n;const a=Bp(n,r,s);if(a.disabled)return n;if(r.effect.kind==="catalyst"){const u=Ht(n).id;return i.length||n.pending||r.effect.visit!==u||n.catalystVisit===u?n:Ln(n,{type:"take",offerId:e,discarded:[]},{credits:n.credits-Ot.prices.catalyst,catalysts:n.catalysts+1,catalystVisit:u})}if(a.overflow&&!n.pending)return i.length?n:Ln(n,{type:"exchange",offerId:e},{pending:{offerId:e}});if(i.length!==a.overflow||i.some(u=>!a.discardOptions.includes(u)))return n;const o=Yb(n.ownedAmmo,i);if(!o)return n;const c=r.source==="reward"?"claimReward":r.source==="duplicate"?"duplicate":"take",l=Ln(n,{type:c,offerId:e,discarded:[...i]},{ownedAmmo:o,pending:null,purchased:r.source?n.purchased:[...n.purchased,e],credits:n.credits-r.price}),d=r.effect;if(d.kind==="ammo")o[d.round]=(o[d.round]??0)+d.amount;else{l.ownedAttachments=[...l.ownedAttachments,d.item],Qt(n)&&oi(d.item)&&(l.attachmentLevels={...n.attachmentLevels,[d.item]:0});const u=fn(d.item,s).slot;l.attachments[u]||(l.attachments={...l.attachments,[u]:d.item})}return c==="claimReward"?jd(l,Es(s)?s:"v11"):(c==="duplicate"&&n.progression&&(l.progression={...n.progression,duplications:n.progression.duplications+1}),l)}function Zp(n,e,t,i,s,r=bt(n)){if(e!==n.revision)return n;const a=_a(n,t,i,s,r);if(!a.valid)return n;const o={...n.ownedAmmo};return a.remaining>0?o[i]=a.remaining:delete o[i],Ln(n,{type:t,round:i,quantity:s},{ownedAmmo:o,credits:n.credits+a.creditsGain})}function Kp(n,e,t,i,s=bt(n)){if(n.revision!==e||!Ho(n.phase)||!ai.includes(t)||(n.attachments[t]??null)===i)return n;const r={...n.attachments};if(i===null)delete r[t];else{if(!n.ownedAttachments.includes(i)||!Yi(i,"p220",t,s))return n;r[t]=i}return Ln(n,{type:"equipment",slot:t,item:i},{attachments:r})}function eS(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction run-equipment",i.setAttribute("aria-labelledby","equipment-title"),n.append(i);let s="barrel";function r(a){if(!Ho(a.phase))return;const o=a.attachments[s],c=a.ownedAttachments.filter(h=>h!==o&&Yi(h,"p220",s,bt(a))),l=o?[o,...c]:c,d=h=>qo(h,a.attachmentLevels,bt(a)),u=h=>h==="openingExtendedMagazine"?"첫 턴 6칸":Ms({...a.attachments,magazine:h},void 0,"p220",bt(a))+"칸",f=h=>s==="magazine"?` · 탄창 ${u(a.attachments.magazine)} → ${u(h)}`:"";i.innerHTML=`<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${ai.map(h=>{const g=a.attachments[h];return`<button data-equipment-slot="${h}" aria-pressed="${s===h}"><small>${ei[h]}</small>${g?d(g):"빈 슬롯"}</button>`}).join("")}</div>
      <h3>${ei[s]}</h3><ul>${l.map(h=>`<li><strong>${d(h)}</strong>
        <small><span class="attachment-rarity" data-rarity="${Ti[h].rarity}">${Td[Ti[h].rarity]}</span> · ${o===h?"장착 중":"보관"}</small>
        <p>${Si(h,a.attachmentLevels,bt(a)).summary}</p><button data-item="${h}">${o===h?"해제"+f():"장착"+f(h)}</button>
        ${Qt(a)&&oi(h)&&a.phase==="shop"&&!a.pending?`<button data-preview-upgrade="${h}">강화 보기</button>`:""}</li>`).join("")}</ul>
      ${l.length?"":"<p>보유 부착물 없음</p>"}`,i.querySelector("[data-close]").onclick=()=>i.close();for(const h of i.querySelectorAll("[data-equipment-slot]"))h.onclick=()=>{s=h.dataset.equipmentSlot,r(a)};for(const h of i.querySelectorAll("[data-item]"))h.onclick=()=>{const g=h.dataset.item;e(a.revision,s,o===g?null:g)};for(const h of i.querySelectorAll("[data-preview-upgrade]"))h.onclick=()=>{i.close(),t(h.dataset.previewUpgrade)};i.open||i.showModal(),i.querySelector("[aria-pressed=true]").focus({preventScroll:!0})}return{show:r,refresh(a){i.open&&(a&&Ho(a.phase)?r(a):i.close())}}}function tS(n){return{version:1,stage:Ht(n).stage,build:{version:1,weapon:"p220",id:"run",name:"탈출 장비",purpose:"",ownedAmmo:n.ownedAmmo,magazine:[],attachments:Sr(n)}}}function nS(n,e,t,i,s,r){const a=tS(i),o=Ht(i).appliedMutationIds,c=o.map(v=>SM(v,bt(i))),l=c.length?`<details class="mutation-strip">
    <summary>${ft("mutation")} 변이 ${c.length} · ${c.map(v=>v.name).join(" · ")}</summary>
    ${c.map(v=>`<p><b>${v.name}</b> ${v.detail}</p>`).join("")}</details>`:"";n.innerHTML=`<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${Nt(a.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    ${l}${hp}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`,n.querySelector(".run-scene-dock").append(e);let d=!0;const u=new _p(a,h,i.hp,o,bt(i)),f=Sp(n.querySelector(".lab-planner"),u,()=>d,"extraction");function h(v){if(!d)return;const m=u.state;v==="reset"&&(t.resetLabScene(),f.reset()),n.dataset.phase=m.phase;const p=u.preview();if(fp(n,t,u,v,p),s(m.playerHp??i.hp,u.slots.length),m.phase==="defeat"||m.phase==="victory"){r(u.history);return}f.render(p)}function g(v){const p=v.target.closest("button[data-target]");p&&!p.disabled&&u.selectTarget(p.dataset.target)}return n.addEventListener("click",g),t.onSelectTarget=v=>{d&&u.selectTarget(v)},h("reset"),()=>{d=!1,u.cancel(),f.destroy(),t.onSelectTarget=void 0,n.removeEventListener("click",g)}}function iS(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction",i.setAttribute("aria-labelledby","ammo-transaction-title"),i.innerHTML=`<form data-ammo-info><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2><div data-transaction-stats></div>
    <p data-terms hidden></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`,n.append(i);const s=h=>i.querySelector(h),r=s("input"),a=s("[data-confirm-ammo]"),o=s("[data-less]"),c=s("[data-more]");let l;const d=(h,g)=>`<div><dt>${h}</dt><dd>${g}</dd></div>`;function u(){if(!l)return;const{run:h,mode:g,round:v}=l,m=r.valueAsNumber,p=_a(h,g,v,m);o.disabled=!Number.isInteger(m)||m<=1,c.disabled=!Number.isInteger(m)||m>=p.owned,a.disabled=!p.valid,s("dl").innerHTML=p.valid?d("거래 후 남는 탄약",`${ft("stock")}${p.remaining}발`)+(g==="sell"?d("받을 보급권",`+${p.creditsGain}장`):""):d("선택 가능 수량",`1~${p.owned}발`),a.textContent=(p.valid?m+"발 ":"")+(g==="sell"?"판매 확정":"영구 폐기")}function f(){l=void 0,i.open&&i.close()}return o.onclick=()=>{r.stepDown(),u()},c.onclick=()=>{r.stepUp(),u()},r.oninput=u,s("[data-cancel]").onclick=f,i.addEventListener("cancel",f),s("form").onsubmit=h=>{if(h.preventDefault(),!l||!i.open||a.disabled)return;const{run:g,mode:v,round:m}=l,p=r.valueAsNumber;f(),t(g.revision,v,m,p)},{open(h,g){const v=e();if(!v||i.open)return;const m=_a(v,h,g,1);if(!m.valid)return;l={run:v,mode:h,round:g},s("[data-operation]").textContent=h==="sell"?"상점 판매":"휴대 탄약 폐기",s("h2").textContent=Ye[g].name,s("[data-transaction-stats]").innerHTML=wi(g,!1,new In(Sr(v),bt(v)));const p=s("[data-terms]");p.hidden=h!=="sell",p.textContent=`1발당 보급권 ${m.unitPrice}장`,r.max=String(m.owned),r.value="1",u(),i.showModal(),s("[data-cancel]").focus({preventScroll:!0})},close:f,destroy(){f(),i.remove()}}}function sS(n,e){const t=n.ownedAttachments.filter(oi),i=x=>Object.values(n.attachments).includes(x),s=t.find(x=>x===e)??t.find(i)??t[0],r=x=>{const M=t.filter(w=>i(w)===x);return M.length?`<optgroup label="${x?"장착 중":"보관"}">${M.map(w=>{const E=Si(w);return`<option value="${w}" ${w===s?"selected":""}>${E.name} +${n.attachmentLevels?.[w]??0}</option>`}).join("")}</optgroup>`:""},a=Ot.prices.upgrade,o=`보급권 ${a}장 · 보유 ${n.credits}장`;if(!s)return`<section class="upgrade-panel"><div><span class="sector-label">${o}</span>
    <h2>강화할 부착물 없음</h2>${n.ownedAttachments.length?"<p>탄창은 강화할 수 없습니다.</p>":""}</div></section>`;const{level:c,reason:l,remaining:d}=Xp(n,s),u=Si(s,n.attachmentLevels,bt(n)),f=Si(s,{[s]:c+1},bt(n)),h=i(s)?"장착 중":"보관",{kind:g,value:v}=f.modifiers[0],m=g==="cooling"?-v+" 감소":g.endsWith("FlashPercent")?v+"% 1턴":"+"+v+(g==="soloAttackPercent"?"%":g.endsWith("Percent")?"%p":""),p=u.modifiers[0],_=p.kind==="baseDamage"&&p.condition==="afterKill"?`<small>강화할 때마다 추가 피해 +${v-p.value}</small>`:"",y=d?u.summary+" → "+m:u.summary;return`<section class="upgrade-panel">
    <div><span class="sector-label">이번 상점 · ${d}회 남음</span>
      <label>부착물 선택<select data-upgrade-choice>${r(!0)}${r(!1)}</select></label>
      <p>${o}</p></div>
    <article class="offer-card" data-rarity="${u.rarity}">
      <span class="sector-label">${ei[u.slot]} · ${h}</span>
      <h2>${u.name} <strong>+${c}${d?" → +"+(c+1):""}</strong></h2>
      <p>${y}</p>${_}
      <button class="primary" data-upgrade="${s}" ${l?"disabled":""}>${l||"강화 확정 · 보급권 "+a+"장"}</button>
    </article>
  </section>`}const rS=[["direct","직접","damage"],["echo","반향","echo"],["wound","상처","wound"],["impact","충격","transfer"],["explosion","폭발","explosive"],["burst","파열","spread"]];function aS(n){return n>0&&n<.1?"&lt;0.1%":n>99.9&&n<100?"&gt;99.9%":Number(n.toFixed(1))+"%"}const Yc=new Intl.NumberFormat("ko-KR"),yi=(n,e,t)=>`<div><dt>${e}</dt><dd data-stat="${n}">${Yc.format(t)}</dd></div>`;function oS(n){const{turns:e,shots:t,hits:i,damageTaken:s,hp:r,details:a}=n;return`<dl class="fight-stats">
    ${yi("turns","전투 턴",e)}${yi("shots","사용 탄약",t)}${yi("hits","타격 횟수",i)}
    ${yi("damageTaken","받은 피해",s)}${yi("hp","남은 체력",r)}
    ${a?yi("kills","처치 수",a.kills):""}
  </dl>${a?`<div class="special-usage">${ft("stock")} 특수탄 사용 ${t-(a.usedAmmo.standard??0)}발 · 소모 ${a.consumedSpecial}발</div>`:""}`}function lS({details:n},e="current"){if(!n)return"<p>이전 교전의 세부 피해 기록이 없습니다.</p>";const{damage:t,hpRemoved:i,absorbed:s,overkill:r}=n,a=Object.values(t).reduce((o,c)=>o+c,0);return`<section class="damage-report${a>=1e4?" wide-values":""}" aria-label="피해 유형별 비중">
    <div class="damage-heading"><h2>총 피해량</h2><strong data-stat="total">${Yc.format(a)}</strong></div>
    <div class="damage-basis">보호막 흡수·초과 피해 포함</div>
    <ul>${rS.filter(([o])=>t[o]||o!=="impact"&&o!=="echo"&&(o!=="burst"||e!=="current")).map(([o,c,l])=>{const d=t[o],u=a?d/a*100:0;return`<li data-channel="${o}">
        <span>${ft(l)} ${c} 피해</span>
        <i aria-hidden="true"><i style="width:${u}%"></i></i>
        <b>${Yc.format(d)}</b><span class="damage-share">${aS(u)}</span></li>`}).join("")}</ul>
    <dl class="damage-allocation">
      ${yi("hpRemoved","실제 체력 감소량",i)}
      ${yi("absorbed","보호막 흡수량",s)}
      ${yi("overkill","초과 피해량",r)}
    </dl></section>`}const Jp=n=>`${Math.floor(n/6e4)}분 ${Math.floor(n/1e3)%60}초`,Yd=n=>Qt(n)?`${Mr(n.depth)}층 · ${br(n.depth)}/${Ta}`:`${n.depth} / ${n.schedule.length}`,Vo=n=>Qt(n)?Xd(n.depth):n.depth+"번째 조우",er=n=>Qt(n)&&Ht(n).kind==="boss"&&n.hp>0;function cS(n,e=0){return`<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">무한 작전 · P220</span>
      <h1>동굴<br><em>돌파</em></h1>
      <p>층마다 성채수를 쓰러뜨리고 더 깊이 내려가세요.</p>
      ${e?`<p class="sector-label">최고 도달 ${Xd(e)}</p>`:""}
      <div class="cover-actions">${n?`<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${Yd(n)} · 체력 ${n.hp}/${n.maxHp}${n.phase==="combat"?" · 조우 진입부터 재개":""}</small>`:""}
        <button class="${n?"":"primary"}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`}function dS(n){return`<div class="operation-status"><span class="player-health">체력 <b><strong data-hp>${n.hp}</strong> / ${n.maxHp}</b><meter data-hp-bar min="0" max="${n.maxHp}" value="${n.hp}" aria-label="남은 체력"></meter></span>
    <span>보급권 <b data-credits>${n.credits}장</b></span><span class="floor-hud"><b>${Yd(n)}</b> ${Qt(n)?xa[Ht(n).kind].split(" ")[0]:"조우"}</span></div>`}const xa={normal:"일반 교전",danger:"위험 교전",boss:"보스 교전"};function uS(n){const{stage:e,kind:t,id:i}=Ht(n),s=Qb(n),r=Array.from({length:s+1},(a,o)=>`<option value="${o}">${o}개</option>`).join("");return`<div class="lab-columns entry-screen" data-inventory-revision="${n.revision}">
    <section class="lab-field"><div class="field-head"><h2>${Nt(e.name)}</h2><strong>${xa[t]}</strong></div>
      <div class="run-scene-dock"></div>
      <div class="entry-roster">${e.enemies.map(a=>$t[a.archetype].name).join(" · ")}</div>
    </section>
    <section class="run-panel entry-controls">
      ${Qt(n)?`<div class="floor-route" aria-label="${Mr(n.depth)}층 경로">${n.schedule.map((a,o)=>`<span data-kind="${a.kind}" aria-current="${o+1===br(n.depth)?"step":"false"}" title="${xa[a.kind]}">${o+1}</span>`).join("")}</div>`:""}
      <span class="sector-label">${ft("mutation")} 변이 촉진제 ${n.catalysts}개</span>
      <label>변이 수 <select data-count ${s?"":"disabled"}>${r}</select> / 최대 ${s}개</label>
      <p>${s?"진입하면 변이가 공개되고 고정됩니다.":"상점에서 촉진제를 사면 변이를 선택할 수 있습니다."}</p>
      <div class="entry-credits">${ft("credits")} 승리 보급권 <b>기본 ${Ot.victoryCredits[t]} + 변이 <output data-bonus>0</output>장</b></div>
      <button class="primary" data-enter="${i}">전투 진입 →</button>
    </section></div>`}const Zd=n=>Object.keys(n.ownedAmmo).filter(Lt).filter(e=>e!=="standard"&&(n.ownedAmmo[e]??0)>0);function hS(n){const e=new In(Sr(n),bt(n)),t=Zd(n),i=Ri(n.ownedAmmo);return`<details class="run-kit" data-inventory-revision="${n.revision}"><summary>휴대 장비 <span>P220 · <span data-mag-capacity>${n.phase!=="combat"&&n.attachments.magazine==="openingExtendedMagazine"?"6→4":Ms(n.attachments,void 0,"p220",bt(n))}</span>칸</span><span>탄약 ${i}발</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약</h3>
    <ul><li data-ammo-info><span class="kit-ammo">${Ye.standard.name}${wi("standard",!1,e)}</span>${pr(1/0)}</li>
    ${t.map(s=>`<li data-ammo-info><span class="kit-ammo">${Ye[s].name}${wi(s,!1,e)}</span><span class="kit-quantity">${pr(n.ownedAmmo[s]??0,{unit:"발"})}
      ${_a(n,"discard",s,1).valid?`<button data-open-discard="${s}" aria-label="${Ye[s].name} 폐기">폐기</button>`:""}</span></li>`).join("")}</ul></section>
    <section><h3>변이 촉진제 ${n.catalysts}개</h3><h3>부착물</h3><ul>${ai.map(s=>{const r=n.attachments[s];return`<li>${ei[s]}<b title="${r?Nt(Si(r,n.attachmentLevels,bt(n)).summary):""}">${r?qo(r,n.attachmentLevels,bt(n)):"빈 슬롯"}</b></li>`}).join("")}</ul></section></div></details>
    <button data-manage ${Ho(n.phase)?"":"disabled"}>부착물 관리</button>`}function fS(n){const e=new In(Sr(n),bt(n)),t=Zd(n);return t.length?`<ul class="sale-list">${t.map(i=>{const s=_a(n,"sell",i,1);return`<li data-ammo-info><div><strong>${Ye[i].name}</strong>${wi(i,!1,e)}<span class="sale-terms">${pr(s.owned,{unit:"발"})} · 보급권 ${s.unitPrice}장/발</span></div>
      <button data-open-sell="${i}" aria-label="${Ye[i].name} 판매">판매</button></li>`}).join("")}</ul>`:'<p class="sale-empty">판매할 특수탄이 없습니다.</p>'}function Kd(n,e){const t=Bp(n,e,bt(n)),i=e.effect,s=i.kind==="attachment"?Ti[i.item]:void 0,r=n.pending?.offerId===e.id,a=t.disabled||!!n.pending&&!r,o=i.kind==="ammo"&&i.round,c=e.source==="reward",l=e.source==="duplicate",d=l&&Jd(n),u=r?"교환 확정":t.overflow?"교환할 탄 선택":c?"선택":l?"복제 확정":"구매",f=o?n.ownedAmmo[o]??0:0,h=Nt(t.reason||u);return`<article class="offer-card" data-offer-kind="${i.kind}"${s?` data-rarity="${s.rarity}"`:""}${o?" data-ammo-info":""}>
    ${o&&i.kind==="ammo"?`<span class="sector-label ammo-category">${Ye[o].role==="support"?"지원":"공격"} · 특수탄</span>
      <div class="ammo-offer-head"><h2><i class="round-mark" aria-hidden="true"></i>${Nt(e.name)}</h2>${pr(f)}</div>
      ${wi(o,!1,new In(Sr(n),bt(n)))}<small>${l?`조우당 보유량 ${f}발${d?"":` → ${f+1}발`}`:c?"":`조우당 보유량 +${i.amount}발`}</small>`:`${s?`<span class="sector-label">${ei[s.slot]} · ${Td[s.rarity]}</span>`:i.kind==="catalyst"?`<span class="sector-label">${ft("mutation")} 방문당 1개 · 보유 ${n.catalysts}개</span>`:""}
        <h2>${Nt(e.name)}</h2><p>${Nt(t.detail)}</p>`}
    ${i.kind==="unavailable"?"":`<div class="offer-control">
      ${r?`<label>보유 한도 초과 · 폐기할 탄약 1발<select data-exchange><option value="">탄종 선택</option>
        ${t.discardOptions.map(g=>`<option value="${g}">${Ye[g].name} (${n.ownedAmmo[g]}발) −1발</option>`).join("")}</select></label>
        <button data-cancel-exchange>취소</button>`:""}
      <small>${c?"무료 · 1발":`보급권 ${e.price}장`}</small>
      <button class="primary" data-offer="${Nt(e.id)}" aria-label="${Nt(e.name)} ${h}" ${a||r?"disabled":""}>${h}</button></div>`}</article>`}function Zc(n){const e=Ht(n),t=n.log.find(i=>i.type==="fight"&&i.encounterId===e.id);return t?.type==="fight"?t:void 0}function Kc(n){const e=Zc(n);if(!e)return"";const{baseVictoryCredits:t,mutationBonus:i,totalCredits:s}=e.settlement,r=(a,o)=>`<div><dt>${a}</dt><dd>+${o}</dd></div>`;return`<dl class="settlement-credits">
    ${r(xa[e.kind]+" 승리",t)}
    ${r("변이 "+i+"개",i)}
    <div class="settlement-total"><dt>합계</dt><dd>${ft("credits")}+${s}</dd></div>
  </dl>`}function pS(n){const e=Ko(n);return e.length?`<section class="run-panel reward-panel" data-inventory-revision="${n.revision}">
    <div class="reward-heading"><div><span class="sector-label">${Vo(n)} · ${Nt(Ht(n).stage.name)}</span>
      <h1>교전 보상</h1></div>${Kc(n)}</div>
    <div class="panel-heading"><strong>탄약 선택 · 1종</strong><span>휴대 탄약 ${Ri(n.ownedAmmo)} / ${n.capacity}발</span></div>
    <div class="offer-grid">${e.map(t=>Kd(n,t)).join("")}</div>
    <div class="trade-navigation"><button data-advance ${n.pending?"disabled":""}>건너뛰기 →</button></div>
  </section>`:`<section class="run-panel settlement-panel" data-inventory-revision="${n.revision}">
    <span class="sector-label">${Vo(n)} · ${Nt(Ht(n).stage.name)}</span>
    <h1>보급권 정산</h1>${Kc(n)}
    <button data-advance class="primary">상점으로 →</button>
  </section>`}function Jd(n){return(n.progression?.duplications??0)>=Ot.duplicationsPerShop}function mS(n,e){const t=Ko(n),i=Jd(n),s=i?t.find(r=>n.log.some(a=>a.type==="duplicate"&&a.offerId===r.id)):t.find(r=>r.id===(n.pending?.offerId??e))??t[0];return`<div class="duplication-panel">
    <div><span class="sector-label">탄약 복제 · 방문당 ${Ot.duplicationsPerShop}회</span>
      <p>복제 비용 ${ft("credits")} 보급권 ${Ot.prices.duplication}장 · 남은 공간 ${n.capacity-Ri(n.ownedAmmo)}발</p>
      ${i?'<strong role="status">이번 상점에서 복제 완료</strong>':""}
      ${s?`<label>${i?"복제한 탄약":"복제할 탄약 선택"}<select data-duplicate-choice ${n.pending||i?"disabled":""}>
        ${t.map(r=>r.effect.kind==="ammo"?`<option value="${r.id}" ${r===s?"selected":""}>${r.name} · ${n.ownedAmmo[r.effect.round]}발</option>`:"").join("")}
      </select></label>`:i?"":"<p>복제할 특수탄이 없습니다.</p>"}</div>
    ${s?Kd(n,s):""}
  </div>`}function gS(n,e="buy",t){const i=kp(n.rerolls);return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div>
    <span class="sector-label">${Vo(n)} · ${Nt(Ht(n).stage.name)}</span>
    <h1>${er(n)?Mr(n.depth)+"층 클리어 · ":""}상점</h1></div></div>
    <div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      ${Object.entries({buy:"구매",sell:"판매",duplicate:"탄약 복제",...Qt(n)&&{upgrade:"부착물 강화"}}).map(([s,r])=>`<button data-shop-tab="${s}" aria-pressed="${e===s}" ${n.pending&&e!==s?"disabled":""}>${r}</button>`).join("")}</div>
      <span>휴대 탄약 <b>${Ri(n.ownedAmmo)} / ${n.capacity}발</b></span></div>
    ${e==="upgrade"?sS(n,t):e==="duplicate"?mS(n,t):e==="sell"?fS(n):`<div class="offer-grid shop-offers">${n.offers.filter(s=>qd(s,bt(n))).map(s=>Kd(n,s)).join("")}</div>`}
    <div class="trade-navigation">
      ${e==="buy"?`<button data-reroll ${n.credits<i||n.pending?"disabled":""}>진열 교체 · ${i?`보급권 ${i}장`:"무료"}</button>`:""}
      ${e==="duplicate"&&!n.pending?`<button data-close-duplicate>${Jd(n)?"구매로 돌아가기":"취소"}</button>`:""}
      ${e==="upgrade"?`<button data-close-upgrade>${n.upgradesUsed?"구매로 돌아가기":"취소"}</button>`:""}
      <button data-advance class="primary" ${n.pending?"disabled":""}>${er(n)?"다음 층으로":"다음 조우"} →</button>
    </div></section>`}function vS(n,e){const t=n.log.filter(o=>o.type==="fight"),i=t.slice(-br(n.depth)),s=Math.floor(n.encounters/Ta),r=o=>{const c=o.reduce((d,u)=>d+(u.result.details?.hpRemoved??0),0),l=o.reduce((d,u)=>d+u.result.damageTaken,0);return`체력 피해 ${c.toLocaleString("ko-KR")} · 받은 피해 ${l}`},a=new Set(n.log.flatMap(o=>o.type==="enter"?o.appliedMutationIds:[]));return`<p>도달 ${Vo(n)} · 최고 ${Xd(Math.max(n.depth,e))} · 성채수 처치 ${s}회</p>
    <details class="mission-summary"><summary>작전 기록 · ${Jp(n.activeMs)}</summary>
    <p>완료한 층 ${s}개</p><p>이번 층 · ${r(i)}</p><p>누적 · ${r(t)}</p>
    <p>체력 ${n.hp}/${n.maxHp} · 보급권 ${n.credits}장 · 변이 촉진제 ${n.catalysts}개</p>
    <p>선택 변이 · ${[...a].map(o=>pa[o].name).join(" · ")||"없음"}</p>
    <p>${Zd(n).map(o=>Ye[o].name+" "+n.ownedAmmo[o]+"발").join(" · ")||"표준탄"}</p>
    <p>${n.ownedAttachments.map(o=>qo(o,n.attachmentLevels)+(Object.values(n.attachments).includes(o)?"":" (보관)")).join(" · ")||"기본 장비"}</p></details>`}function _S(n,e=!1,t=0){const i=n.phase==="victory",{stage:s,kind:r}=Ht(n),a=Zc(n).result,o=i||n.phase==="death",c=a.deathCause,l=c&&{contact:"근접 접촉 · 즉사",artillery:"포격체의 포격 · 체력 소진",shockwave:"성채수의 충격파 · 체력 소진",rupture:"파열낭의 사망 파열 · 체력 소진"}[c],d=Object.values(n.attachments).map(h=>Ti[h].name),u=Object.keys(n.ownedAmmo).filter(Lt).sort((h,g)=>(n.ownedAmmo[g]??0)-(n.ownedAmmo[h]??0)).slice(0,3),f=n.phase==="death"?"교전 패배":"교전 승리";return`<section class="run-panel outcome ${n.phase==="death"?"fallen":"extracted"}" data-inventory-revision="${n.revision}" aria-label="교전 결과">
    <div class="outcome-grid"><div class="fight-summary">
      <span class="sector-label">${Yd(n)} · ${xa[r]}${o?" · "+f:""}</span>
      <h1>${o?i?"탈출 성공":"작전 중 사망":er(n)?Mr(n.depth)+"층 클리어":f}</h1>
      <h2>${Nt(s.name)}</h2>
      ${l?`<p class="death-cause">${l}</p>`:""}
      ${er(n)?`<div class="floor-payout">체력 +${a.healing} · 보급권 +${Zc(n).settlement.totalCredits}장</div>`:""}
      ${oS(a)}
      ${Qt(n)&&(o||er(n))?vS(n,t):o?`<details class="mission-summary" ${e?"":"open"}>
        <summary><strong>작전 기록</strong> · ${Jp(n.activeMs)} · 조우 승리 ${n.encounters}회</summary>
        ${i?Kc(n):""}
        <p>P220 · ${u.map(h=>Ye[h].name+" "+n.ownedAmmo[h]+"발").join(" · ")||"표준탄"}</p>
        ${d.length?`<p>${d.join(" · ")}</p>`:""}</details>`:""}
    </div>${lS(a,bt(n))}</div>
    <div class="trade-navigation">${o?'<button class="primary" data-new>새 작전 →</button>':`<button class="primary" data-results>${er(n)?"상점으로":"보상 확인"} →</button>`}</div>
  </section>`}var Xt=Uint8Array,Mn=Uint16Array,Qd=Int32Array,Qo=new Xt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),el=new Xt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Jc=new Xt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Qp=function(n,e){for(var t=new Mn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Qd(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},em=Qp(Qo,2),tm=em.b,Qc=em.r;tm[28]=258,Qc[258]=28;var nm=Qp(el,0),xS=nm.b,Ih=nm.r,ed=new Mn(32768);for(var Tt=0;Tt<32768;++Tt){var Fi=(Tt&43690)>>1|(Tt&21845)<<1;Fi=(Fi&52428)>>2|(Fi&13107)<<2,Fi=(Fi&61680)>>4|(Fi&3855)<<4,ed[Tt]=((Fi&65280)>>8|(Fi&255)<<8)>>1}var ni=(function(n,e,t){for(var i=n.length,s=0,r=new Mn(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Mn(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Mn(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],d=e-n[s],u=a[n[s]-1]++<<d,f=u|(1<<d)-1;u<=f;++u)o[ed[u]>>c]=l}else for(o=new Mn(i),s=0;s<i;++s)n[s]&&(o[s]=ed[a[n[s]-1]++]>>15-n[s]);return o}),ji=new Xt(288);for(var Tt=0;Tt<144;++Tt)ji[Tt]=8;for(var Tt=144;Tt<256;++Tt)ji[Tt]=9;for(var Tt=256;Tt<280;++Tt)ji[Tt]=7;for(var Tt=280;Tt<288;++Tt)ji[Tt]=8;var ya=new Xt(32);for(var Tt=0;Tt<32;++Tt)ya[Tt]=5;var yS=ni(ji,9,0),MS=ni(ji,9,1),bS=ni(ya,5,0),SS=ni(ya,5,1),$l=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},zn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Wl=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},eu=function(n){return(n+7)/8|0},tl=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Xt(n.subarray(e,t))},wS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Cn=function(n,e,t){var i=new Error(e||wS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Cn),!t)throw i;return i},ES=function(n,e,t,i){var s=n.length,r=0;if(!s||e.f&&!e.l)return t||new Xt(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Xt(s*3));var l=function(Ne){var Te=t.length;if(Ne>Te){var I=new Xt(Math.max(Te*2,Ne));I.set(t),t=I}},d=e.f||0,u=e.p||0,f=e.b||0,h=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!h){d=zn(n,u,1);var _=zn(n,u+1,3);if(u+=3,_)if(_==1)h=MS,g=SS,v=9,m=5;else if(_==2){var w=zn(n,u,31)+257,E=zn(n,u+10,15)+4,R=w+zn(n,u+5,31)+1;u+=14;for(var b=new Xt(R),S=new Xt(19),A=0;A<E;++A)S[Jc[A]]=zn(n,u+A*3,7);u+=E*3;for(var D=$l(S),z=(1<<D)-1,U=ni(S,D,1),A=0;A<R;){var F=U[zn(n,u,z)];u+=F&15;var y=F>>4;if(y<16)b[A++]=y;else{var O=0,X=0;for(y==16?(X=3+zn(n,u,3),u+=2,O=b[A-1]):y==17?(X=3+zn(n,u,7),u+=3):y==18&&(X=11+zn(n,u,127),u+=7);X--;)b[A++]=O}}var $=b.subarray(0,w),ne=b.subarray(w);v=$l($),m=$l(ne),h=ni($,v,1),g=ni(ne,m,1)}else Cn(1);else{var y=eu(u)+4,x=n[y-4]|n[y-3]<<8,M=y+x;if(M>s){c&&Cn(0);break}o&&l(f+x),t.set(n.subarray(y,M),f),e.b=f+=x,e.p=u=M*8,e.f=d;continue}if(u>p){c&&Cn(0);break}}o&&l(f+131072);for(var ce=(1<<v)-1,ae=(1<<m)-1,J=u;;J=u){var O=h[Wl(n,u)&ce],ee=O>>4;if(u+=O&15,u>p){c&&Cn(0);break}if(O||Cn(2),ee<256)t[f++]=ee;else if(ee==256){J=u,h=null;break}else{var se=ee-254;if(ee>264){var A=ee-257,B=Qo[A];se=zn(n,u,(1<<B)-1)+tm[A],u+=B}var N=g[Wl(n,u)&ae],W=N>>4;N||Cn(3),u+=N&15;var ne=xS[W];if(W>3){var B=el[W];ne+=Wl(n,u)&(1<<B)-1,u+=B}if(u>p){c&&Cn(0);break}o&&l(f+131072);var le=f+se;if(f<ne){var te=r-ne,me=Math.min(ne,le);for(te+f<0&&Cn(3);f<me;++f)t[f]=i[te+f]}for(;f<le;++f)t[f]=t[f-ne]}}e.l=h,e.p=J,e.b=f,e.f=d,h&&(d=1,e.m=v,e.d=g,e.n=m)}while(!d);return f!=t.length&&a?tl(t,0,f):t.subarray(0,f)},vi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Br=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Xl=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:sm,l:0};if(s==1){var a=new Xt(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(M,w){return M.f-w.f}),t.push({s:-1,f:25001});var o=t[0],c=t[1],l=0,d=1,u=2;for(t[0]={s:-1,f:o.f+c.f,l:o,r:c};d!=s-1;)o=t[t[l].f<t[u].f?l++:u++],c=t[l!=d&&t[l].f<t[u].f?l++:u++],t[d++]={s:-1,f:o.f+c.f,l:o,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var h=new Mn(f+1),g=td(t[d-1],h,0);if(g>e){var i=0,v=0,m=g-e,p=1<<m;for(r.sort(function(w,E){return h[E.s]-h[w.s]||w.f-E.f});i<s;++i){var _=r[i].s;if(h[_]>e)v+=p-(1<<g-h[_]),h[_]=e;else break}for(v>>=m;v>0;){var y=r[i].s;h[y]<e?v-=1<<e-h[y]++-1:++i}for(;i>=0&&v;--i){var x=r[i].s;h[x]==e&&(--h[x],++v)}g=e}return{t:new Xt(h),l:g}},td=function(n,e,t){return n.s==-1?Math.max(td(n.l,e,t+1),td(n.r,e,t+1)):e[n.s]=t},Dh=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Mn(++e),i=0,s=n[0],r=1,a=function(c){t[i++]=c},o=1;o<=e;++o)if(n[o]==s&&o!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=n[o]}return{c:t.subarray(0,i),n:e}},Hr=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},im=function(n,e,t){var i=t.length,s=eu(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},Nh=function(n,e,t,i,s,r,a,o,c,l,d){vi(e,d++,t),++s[256];for(var u=Xl(s,15),f=u.t,h=u.l,g=Xl(r,15),v=g.t,m=g.l,p=Dh(f),_=p.c,y=p.n,x=Dh(v),M=x.c,w=x.n,E=new Mn(19),R=0;R<_.length;++R)++E[_[R]&31];for(var R=0;R<M.length;++R)++E[M[R]&31];for(var b=Xl(E,7),S=b.t,A=b.l,D=19;D>4&&!S[Jc[D-1]];--D);var z=l+5<<3,U=Hr(s,ji)+Hr(r,ya)+a,F=Hr(s,f)+Hr(r,v)+a+14+3*D+Hr(E,S)+2*E[16]+3*E[17]+7*E[18];if(c>=0&&z<=U&&z<=F)return im(e,d,n.subarray(c,c+l));var O,X,$,ne;if(vi(e,d,1+(F<U)),d+=2,F<U){O=ni(f,h,0),X=f,$=ni(v,m,0),ne=v;var ce=ni(S,A,0);vi(e,d,y-257),vi(e,d+5,w-1),vi(e,d+10,D-4),d+=14;for(var R=0;R<D;++R)vi(e,d+3*R,S[Jc[R]]);d+=3*D;for(var ae=[_,M],J=0;J<2;++J)for(var ee=ae[J],R=0;R<ee.length;++R){var se=ee[R]&31;vi(e,d,ce[se]),d+=S[se],se>15&&(vi(e,d,ee[R]>>5&127),d+=ee[R]>>12)}}else O=yS,X=ji,$=bS,ne=ya;for(var R=0;R<o;++R){var B=i[R];if(B>255){var se=B>>18&31;Br(e,d,O[se+257]),d+=X[se+257],se>7&&(vi(e,d,B>>23&31),d+=Qo[se]);var N=B&31;Br(e,d,$[N]),d+=ne[N],N>3&&(Br(e,d,B>>5&8191),d+=el[N])}else Br(e,d,O[B]),d+=X[B]}return Br(e,d,O[256]),d+X[256]},TS=new Qd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),sm=new Xt(0),AS=function(n,e,t,i,s,r){var a=r.z||n.length,o=new Xt(i+a+5*(1+Math.ceil(a/7e3))+s),c=o.subarray(i,o.length-s),l=r.l,d=(r.r||0)&7;if(e){d&&(c[0]=r.r>>3);for(var u=TS[e-1],f=u>>13,h=u&8191,g=(1<<t)-1,v=r.p||new Mn(32768),m=r.h||new Mn(g+1),p=Math.ceil(t/3),_=2*p,y=function(j){return(n[j]^n[j+1]<<p^n[j+2]<<_)&g},x=new Qd(25e3),M=new Mn(288),w=new Mn(32),E=0,R=0,b=r.i||0,S=0,A=r.w||0,D=0;b+2<a;++b){var z=y(b),U=b&32767,F=m[z];if(v[U]=F,m[z]=U,A<=b){var O=a-b;if((E>7e3||S>24576)&&(O>423||!l)){d=Nh(n,c,0,x,M,w,R,S,D,b-D,d),S=E=R=0,D=b;for(var X=0;X<286;++X)M[X]=0;for(var X=0;X<30;++X)w[X]=0}var $=2,ne=0,ce=h,ae=U-F&32767;if(O>2&&z==y(b-ae))for(var J=Math.min(f,O)-1,ee=Math.min(32767,b),se=Math.min(258,O);ae<=ee&&--ce&&U!=F;){if(n[b+$]==n[b+$-ae]){for(var B=0;B<se&&n[b+B]==n[b+B-ae];++B);if(B>$){if($=B,ne=ae,B>J)break;for(var N=Math.min(ae,B-2),W=0,X=0;X<N;++X){var le=b-ae+X&32767,te=v[le],me=le-te&32767;me>W&&(W=me,F=le)}}}U=F,F=v[U],ae+=U-F&32767}if(ne){x[S++]=268435456|Qc[$]<<18|Ih[ne];var Ne=Qc[$]&31,Te=Ih[ne]&31;R+=Qo[Ne]+el[Te],++M[257+Ne],++w[Te],A=b+$,++E}else x[S++]=n[b],++M[n[b]]}}for(b=Math.max(b,A);b<a;++b)x[S++]=n[b],++M[n[b]];d=Nh(n,c,l,x,M,w,R,S,D,b-D,d),l||(r.r=d&7|c[d/8|0]<<3,d-=7,r.h=m,r.p=v,r.i=b,r.w=A)}else{for(var b=r.w||0;b<a+l;b+=65535){var I=b+65535;I>=a&&(c[d/8|0]=l,I=a),d=im(c,d+1,n.subarray(b,I))}r.i=a}return tl(o,0,i+eu(d)+s)},rm=function(){var n=1,e=0;return{p:function(t){for(var i=n,s=e,r=t.length|0,a=0;a!=r;){for(var o=Math.min(a+2655,r);a<o;++a)s+=i+=t[a];i=(i&65535)+15*(i>>16),s=(s&65535)+15*(s>>16)}n=i,e=s},d:function(){return n%=65521,e%=65521,(n&255)<<24|(n&65280)<<8|(e&255)<<8|e>>8}}},RS=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),a=new Xt(r.length+n.length);a.set(r),a.set(n,r.length),n=a,s.w=r.length}return AS(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},am=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},CS=function(n,e){var t=e.level,i=t==0?0:t<6?1:t==9?3:2;if(n[0]=120,n[1]=i<<6|(e.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,e.dictionary){var s=rm();s.p(e.dictionary),am(n,2,s.d())}},PS=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Cn(6,"invalid zlib data"),(n[1]>>5&1)==1&&Cn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function LS(n,e){e||(e={});var t=rm();t.p(n);var i=RS(n,e,e.dictionary?6:2,4);return CS(i,e),am(i,i.length-4,t.d()),i}function IS(n,e){return ES(n.subarray(PS(n),-4),{i:2},e,e)}var Uh=typeof TextEncoder<"u"&&new TextEncoder,nd=typeof TextDecoder<"u"&&new TextDecoder,DS=0;try{nd.decode(sm,{stream:!0}),DS=1}catch{}var NS=function(n){for(var e="",t=0;;){var i=n[t++],s=(i>127)+(i>223)+(i>239);if(t+s>n.length)return{s:e,r:tl(n,t-1)};s?s==3?(i=((i&15)<<18|(n[t++]&63)<<12|(n[t++]&63)<<6|n[t++]&63)-65536,e+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?e+=String.fromCharCode((i&31)<<6|n[t++]&63):e+=String.fromCharCode((i&15)<<12|(n[t++]&63)<<6|n[t++]&63):e+=String.fromCharCode(i)}};function om(n,e){if(e){for(var t=new Xt(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Uh)return Uh.encode(n);for(var s=n.length,r=new Xt(n.length+(n.length>>1)),a=0,o=function(d){r[a++]=d},i=0;i<s;++i){if(a+5>r.length){var c=new Xt(a+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return tl(r,0,a)}function lm(n,e){if(e){for(var t="",i=0;i<n.length;i+=16384)t+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return t}else{if(nd)return nd.decode(n);var s=NS(n),r=s.s,t=s.r;return t.length&&Cn(8),r}}const rr=256,Fh=new WeakMap;function cm(n){if(!(!n||typeof n!="object")){for(const e of Object.values(n))cm(e);Object.freeze(n)}}function US(n){if(!Gd(n.version)||n.log.length<rr)return JSON.stringify(n);const e=[];let t=0;for(;t+rr<=n.log.length;){const i=t+rr,s=n.log[i-1];let r=Fh.get(s);if(!r||!r.actions.every((a,o)=>a===n.log[t+o])){const a=n.log.slice(t,i);a.forEach(cm);const o=LS(om(JSON.stringify(a)),{level:3});r={actions:a,value:btoa(lm(o,!0))},Fh.set(s,r)}e.push(r.value),t=i}return JSON.stringify({...n,log:n.log.slice(t),blocksV1:e})}function FS(n){const e=JSON.parse(n);if(e?.blocksV1===void 0)return e;if(!Gd(e.version)||!Array.isArray(e.blocksV1)||!Array.isArray(e.log)||e.log.length>=rr||e.blocksV1.length*rr+e.log.length!==e.revision)return null;const t=[];for(const i of e.blocksV1){if(typeof i!="string")return null;const s=om(atob(i),!0),r=JSON.parse(lm(IS(s)));if(!Array.isArray(r)||r.length!==rr)return null;t.push(...r)}return e.log=t.concat(e.log),e}const Zn=`zombie-shot.extraction.linear.v${va}`,tu="zombie-shot.extraction.linear.v15",nu="zombie-shot.extraction.linear.v14",dm="zombie-shot.extraction.linear.v13",um="zombie-shot.endless.best",hm="zombie-shot.extraction.linear.v12",fm="zombie-shot.extraction.linear.v11",zS="zombie-shot.extraction.linear.v10",OS="zombie-shot.extraction.linear.v9",kS="zombie-shot.extraction.linear.v8",BS="zombie-shot.extraction.linear.v7",HS="zombie-shot.extraction.v1";function qn(n,e=HS){const t=n.getItem(e);if(!t)return!1;try{return!["victory","death"].includes(JSON.parse(t)?.phase)}catch{return!0}}function VS(n,e,t){const i=e.atRevision;switch(e.type){case"enter":return Vp(n,e.encounterId,e.count,i);case"fight":return Gp(n,e.encounterId,e.volleys,i,t);case"acknowledgeResults":return $p(n,i);case"skipReward":case"advance":return Wp(n,i,t);case"reroll":return jp(n,i,t);case"exchange":return jc(n,e.offerId,i,[],t);case"cancelExchange":return Yp(n,e.offerId,i);case"claimReward":case"duplicate":case"take":return jc(n,e.offerId,i,e.discarded,t);case"discard":case"sell":return Zp(n,i,e.type,e.round,e.quantity,t);case"upgrade":return qp(n,e.item,i);case"equipment":return Kp(n,i,e.slot,e.item,t);default:return n}}function so(n,e){const t=e==="expanded"?{attachmentBalanceRevision:n.revision}:{contentBalanceRevision:n.revision};return{...n,...t,offers:n.offers.map(i=>{if(i.effect.kind!=="attachment")return i;const s=i.effect.item,r=(e==="expanded"?Ed[s]?.summary:void 0)??C1(s).summary;return{...i,detail:r}})}}function zh(n){return{...n,progression:{since:n.revision,reward:[],duplications:0}}}function ro(n,e){if(n.phase==="death"||n.phase==="victory")return n;if(Object.entries(n.ownedAmmo).some(([s,r])=>r>0&&!Pn(s,e))||[...Object.values(n.attachments),...n.ownedAttachments].some(s=>!fn(s,e))||n.pending&&![...n.offers,...Ko(n,e)].some(s=>s.id===n.pending?.offerId&&qd(s,e)))return null;const t=n.offers.map(s=>{const r=s.effect;if(r.kind==="ammo"&&Pn(r.round,e))return{...s,name:Ye[r.round].name};if(r.kind==="attachment"){const a=fn(r.item,e);if(a)return{...s,name:a.name,detail:a.summary}}return s}),i=Object.fromEntries(Object.entries(n.ownedAmmo).filter(([s])=>Pn(s,e)));return{...n,offers:t,ownedAmmo:i}}function yo(n=localStorage,e=!1){try{return GS(n.getItem(Zn)??n.getItem(tu)??n.getItem(nu)??n.getItem(dm)??n.getItem(hm)??n.getItem(fm),e,!0)}catch{return null}}function GS(n,e,t){try{let i=function(_){if(c===_.revision&&c>0&&(_=so(_,"expanded")),l===_.revision&&l>0&&(_=so(_,"v11")),d===_.revision&&d>0&&(_=zh(_)),!r&&v>0&&v===_.revision){const y=ro(_,"v12");if(!y)return null;_=y}return!r&&!a&&m>0&&m===_.revision?ro(_,"v13"):_};if(!n)return null;const s=FS(n),r=s?.version===11,a=s?.version===12;t!==!0&&s?.version;const o=Gd(s?.version);if(!r&&!a&&!o&&s?.version!==13||s.generation!==(o?$n:Lp)||typeof s.seed!="string"||typeof s.buildId!="string"||typeof s.instanceId!="string"||!Number.isFinite(s.activeMs)||s.activeMs<0||!Array.isArray(s.log)||s.log.length!==s.revision||!e&&["death","victory"].includes(s.phase))return null;const c=s.attachmentBalanceRevision;if(c!==void 0&&(!Number.isSafeInteger(c)||c<0||c>s.revision))return null;const l=s.contentBalanceRevision;if(l!==void 0&&(c===void 0||!Number.isSafeInteger(l)||l<c||l>s.revision))return null;const d=s.progression?.since;if(s.progression!==void 0&&(l===void 0||!Number.isSafeInteger(d)||d<l||d>s.revision))return null;const u=s.scheduleGeneration===void 0;if(o&&(s.scheduleGeneration!==$n||c!==0||l!==0||d!==0||s.resultsSince!==0||s.detonationSince!==0||s.ammoRevisionSince!==0||s.placementSince!==0)||!o&&!u&&(d===void 0||s.scheduleGeneration!=="linear-7"&&s.scheduleGeneration!=="linear-12"))return null;let f=Hp(s.seed,s.buildId,s.instanceId,u?"linear-7":s.scheduleGeneration,o?s.version:va);if(u&&s.resultsSince!==void 0)return null;const h=u?s.revision:s.resultsSince;if(!Number.isSafeInteger(h)||h<(d??0)||h>s.revision||f.scheduleGeneration==="linear-12"&&h!==0)return null;f.resultsSince=h;const g=s.detonationSince===void 0?s.revision:s.detonationSince;if(!Number.isSafeInteger(g)||g<h||g>s.revision)return null;f.detonationSince=g;const v=r?s.revision:s.ammoRevisionSince;if(!Number.isSafeInteger(v)||v<g||v>s.revision)return null;f.ammoRevisionSince=v;const m=r||a?s.revision:s.placementSince;if(!Number.isSafeInteger(m)||m<v||m>s.revision)return null;f.placementSince=m,d!==0&&delete f.progression,l!==0&&delete f.contentBalanceRevision,c!==0&&delete f.attachmentBalanceRevision;const p=[];for(let _=0;_<=s.log.length;_++){const y=i(f);if(!y)return null;if(f=y,_===s.log.length)break;const x=f.attachmentBalanceRevision===void 0?"original":f.contentBalanceRevision===void 0?"expanded":_<v?"v11":_<m?"v12":bt(f),M=VS(f,s.log[_],x);if(M===f)return null;p.push(M.log[0]),f={...M,log:[]}}f.log=p,f.activeMs=s.activeMs;for(const _ of Object.keys(f))if(!((r||a)&&(_==="version"||_==="placementSince"))&&!(r&&_==="ammoRevisionSince")&&!(u&&(_==="scheduleGeneration"||_==="resultsSince"))&&!(_==="detonationSince"&&s.detonationSince===void 0)&&JSON.stringify(f[_])!==JSON.stringify(s[_]))return null;if(c===void 0&&(f=so(f,"expanded")),l===void 0&&(f=so(f,"v11")),d===void 0&&(f=zh(f)),r){const _=ro(f,"v12");if(!_)return null;f=_}return r||a?ro(f,"v13"):f}catch{return null}}function Mo(n=localStorage){const e=Number(n.getItem(um));return Number.isSafeInteger(e)&&e>0?e:0}function Oh(n,e=localStorage){let t=n.generation===$n?n.depth:0;try{if(n.revision===0){const i=e.getItem(Zn)??e.getItem(tu)??e.getItem(nu);if(i){const s=yo(e,!0);s?s.generation===$n&&(t=Math.max(t,s.depth)):e.setItem(Zn+".recovery",i)}}e.setItem(Zn,US(n))}catch{return!1}try{t&&t>Mo(e)&&e.setItem(um,String(t))}catch{}return!0}const Xs=n=>!!n&&n.phase!=="death"&&n.phase!=="victory";function $S(n){n.innerHTML=`<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${Nt(ql)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div></main>`;const e=Hh(n),t=ee=>n.querySelector(ee),i=t("main"),s=t(".run-content"),r=t(".save-alert"),a=document.createElement("div");a.className="lab-scene";let o;const c=()=>o??=new $f(a);let l=null,d=0,u=null,f=0;function h(){const ee=localStorage.getItem(Zn);return l&&ee!==null&&ee===u?{...l,activeMs:f}:yo(localStorage,!0)}let g=!0,v=!0,m=null,p,_=!1,y="buy",x,M;const w=iS(i,()=>v?null:l,(ee,se,B,N)=>{l&&!v&&F(Zp(l,ee,se,B,N))}),E=eS(i,(ee,se,B)=>{l&&!v&&F(Kp(l,ee,se,B))},ee=>{M=ee,y="upgrade",U(),t("[data-upgrade-choice]").focus()});let R;function b(){g=!1,p?.(),w.close(),E.refresh(null),i.scrollTop=0;for(const ee of i.children)ee instanceof HTMLElement&&ee!==r&&(ee.inert=!0);r.innerHTML="저장 실패로 작전을 중단했습니다. 저장 공간과 권한을 확인한 뒤 마지막 저장에서 재개하세요. <button data-reload>다시 불러오기</button>"}try{l=yo(localStorage,!0),(l?.phase==="death"||l?.phase==="victory")&&(v=!1),d=Mo(),f=l?.activeMs??0;const ee=u=localStorage.getItem(Zn);!l&&ee?r.textContent="저장된 작전을 읽을 수 없습니다. 새 작전을 시작하면 기존 기록을 복구용으로 보관합니다.":!l&&(qn(localStorage,tu)||qn(localStorage,nu)||qn(localStorage,dm)||qn(localStorage,hm)||qn(localStorage,fm))?r.textContent="이전 작전은 탄약·부착물 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&qn(localStorage,zS)?r.textContent="탄약 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&qn(localStorage,OS)?r.textContent="변이 규칙이 바뀌어 이전 작전을 이어갈 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&(qn(localStorage,kS)||qn(localStorage,BS))?r.textContent="이전 작전은 보급 규칙이 달라 이어할 수 없습니다. 기존 기록은 보관됩니다. 새 작전을 시작하세요.":!l&&qn(localStorage)&&(r.textContent="이전 갈래길 작전 기록은 보관되어 있습니다. 새 작전으로 동굴 탈출을 시작하세요.")}catch{b()}function S(ee){try{if(Oh(ee,localStorage))return l=ee,f=ee.activeMs,u=localStorage.getItem(Zn),d=Mo(),!0}catch{}return b(),!1}function A(ee){g&&(navigator.locks?navigator.locks.request(Zn,()=>{g&&ee()}).catch(b):ee())}function D(){if(!g||!Xs(l))return;const ee=l;A(()=>{try{const se=h();if(se?.instanceId!==ee.instanceId||se.revision!==ee.revision||se.activeMs>=ee.activeMs)return;Oh({...se,activeMs:ee.activeMs},localStorage)?(u=localStorage.getItem(Zn),f=ee.activeMs):b()}catch{b()}})}function z(){const ee=performance.now();l&&m!==null&&(l={...l,activeMs:l.activeMs+Math.max(0,Math.round(ee-m))}),m=!v&&Xs(l)&&!document.hidden?ee:null}function U(ee=!1){const se=ee?i.scrollTop:0,B=ee&&s.querySelector("[data-count],[data-exchange]")?.value;w.close(),p?.(),p=void 0,_=t(".run-kit")?.open??_;const N=v||!l;E.refresh(N?null:l);const W=N?"title":l.phase;i.dataset.runPhase=W,W!=="shop"?(y="buy",x=M=void 0):l?.pending&&!l.offers.some(I=>I.id===l?.pending?.offerId)&&(y="duplicate",x=l.pending.offerId),i.scrollTop=0,t(".run-hud").innerHTML=N?"":dS(l);const le=t("[data-home]");le.hidden=N||!Xs(l),le.disabled=!1,le.textContent=W==="combat"?"중단 · 조우 입구 저장":"작전 중단",t(".kit-dock").innerHTML=N?"":hS(l);const te=t(".run-kit");if(te&&(te.open=_),delete s.dataset.phase,N){s.innerHTML=cS(Xs(l)?l:null,d),t(".cover-art").append(a);const I=c();I.resetLabScene(),I.setAttachments({}),I.setLabEnemies([{id:"sentry",archetype:"rambeast",x:1.2,z:6.7,hp:1,maxHp:1},{id:"guard",archetype:"remnant",x:-2,z:8,hp:1,maxHp:1}],null);return}const me=l;switch(me.phase){case"entry":{const{stage:I}=Ht(me);s.innerHTML=uS(me),t(".run-scene-dock").append(a);const j=c();j.resetLabScene(),j.setAttachments(me.attachments),j.setLabEnemies(I.enemies.map(K=>({...K,...K.position,maxHp:K.hp})),null,I.arena);break}case"combat":{const I=Ht(me).id;p=nS(s,a,c(),me,(j,K)=>{t("[data-mag-capacity]").textContent=String(K),t("[data-hp]").textContent=String(j),t("[data-hp-bar]").value=j,le.disabled=s.dataset.phase!=="planning"},j=>{!v&&l&&F(Gp(l,I,j,me.revision))});break}case"reward":s.innerHTML=pS(me);break;case"shop":s.innerHTML=gS(me,y,y==="upgrade"?M:x);break;case"death":case"victory":case"results":s.innerHTML=_S(me,window.matchMedia("(max-width: 900px)").matches,d);break}if(B){const I=s.querySelector("[data-count],[data-exchange]");I&&[...I.options].some(j=>j.value===B)&&(I.value=B,I.dispatchEvent(new Event("change",{bubbles:!0})))}const Ne=me.log.at(-1),Te=Ne?.type==="take"&&me.ownedAttachments.find(I=>Ne.offerId.endsWith("/"+I));if(Te){const I=Ti[Te],j=document.createElement("div");j.className="gear-receipt",j.setAttribute("role","status"),j.textContent=I.name+(me.attachments[I.slot]===Te?" 장착":" 보관");const K=document.createElement("button");K.dataset.manage="",K.textContent="부착물 관리",j.append(K),s.querySelector(".panel-heading")?.after(j)}i.scrollTop=se}function F(ee){if(ee===l||!l)return;const se=l;A(()=>{if(v||l?.instanceId!==se.instanceId||l.revision!==se.revision)return;let B=l.activeMs;if(g)try{const W=h();if(!W||W.instanceId!==l.instanceId||W.revision!==l.revision){l=W,v=!0,m=null,U();return}B=W.activeMs}catch{return b()}const N=se.phase===ee.phase&&se.depth===ee.depth;z(),S({...ee,activeMs:Math.max(B,l?.activeMs??se.activeMs)})&&(z(),U(N))})}function O(){const ee=l,se=v;A(()=>{if(!(l!==ee||v!==se)){if(g){const B=h();if(B?.instanceId!==ee?.instanceId||B?.revision!==ee?.revision){l=B,v=!0,m=null,U();return}}X()}})}function X(){const ee=crypto.getRandomValues(new Uint32Array(3)).join("-"),se=new URLSearchParams(location.search).get("seed")?.slice(0,96)||ee;S(Hp(se,Vh,ee))&&(v=!1,_=!1,m=null,r.textContent=g?"":r.textContent,z(),U())}function $(ee){const se=ee.target.closest("button");if(!se||se.disabled)return;if(!g){se.matches("[data-reload]")&&location.reload();return}if(se.closest("dialog"))return;const B=v?"title":l?.phase+"/"+l?.depth+"/"+l?.revision;if(ee.detail>0&&R&&B!==R.screen&&(ee.detail>1||ee.timeStamp-R.time<360)&&Math.hypot(ee.clientX-R.x,ee.clientY-R.y)<10){ee.stopPropagation();return}R={screen:B,x:ee.clientX,y:ee.clientY,time:ee.timeStamp};const N=se.dataset;if("new"in N)!v||!Xs(l)?O():(t(".replace-save").hidden=!1,t(".cover-actions").hidden=!0,t("[data-cancel-new]").focus());else if("confirmNew"in N&&v)O();else if("cancelNew"in N)t(".replace-save").hidden=!0,t(".cover-actions").hidden=!1,t("[data-new]").focus();else if("continue"in N&&v&&Xs(l))v=!1,z(),U();else if("home"in N&&!v)z(),v=!0,m=null,D(),U();else if(l&&!v){const W=se.closest("[data-inventory-revision]")?.dataset.inventoryRevision;if(W!==void 0&&Number(W)!==l.revision)return;const le="closeDuplicate"in N||"closeUpgrade"in N?"buy":N.shopTab;if(N.enter){const te=Number(t("[data-count]").value);F(Vp(l,N.enter,te,Number(W)))}else if(le==="buy"||le==="sell"||le==="duplicate"||le==="upgrade")l.phase==="shop"&&!l.pending&&y!==le&&(y=le,U(!0),t(`[data-shop-tab="${y}"]`).focus({preventScroll:!0}));else if(N.upgrade&&y==="upgrade")F(qp(l,N.upgrade,Number(W)));else if(Lt(N.openDiscard))w.open("discard",N.openDiscard);else if(Lt(N.openSell))w.open("sell",N.openSell);else if("manage"in N)E.show(l);else if(N.offer){const te=s.querySelector("[data-exchange]")?.value;F(jc(l,N.offer,Number(W),Lt(te)?[te]:[]))}else"cancelExchange"in N&&l.pending?F(Yp(l,l.pending.offerId,Number(W))):"results"in N?F($p(l,Number(W))):"advance"in N?F(Wp(l,Number(W))):"reroll"in N&&F(jp(l,Number(W)))}}function ne(ee){const se=ee.target;if(!(se instanceof HTMLSelectElement))return;if(se.matches("[data-count]")&&l?.phase==="entry"){t("[data-bonus]").textContent=se.value;return}if(se.matches("[data-upgrade-choice]")&&l?.phase==="shop"&&!l.pending&&!v){M=se.value,U(!0),t("[data-upgrade-choice]").focus({preventScroll:!0});return}if(se.matches("[data-duplicate-choice]")&&l?.phase==="shop"&&!l.pending&&!v){x=se.value,U(!0),t("[data-duplicate-choice]").focus({preventScroll:!0});return}if(!se.matches("[data-exchange]")||!l?.pending)return;const N=se.closest(".offer-card")?.querySelector("[data-offer]");N&&N.dataset.offer===l.pending.offerId&&(N.disabled=!Lt(se.value))}function ce(){z(),document.hidden&&!v&&D()}function ae(){z(),v||D(),m=null}function J(ee){if(!g||ee.storageArea!==localStorage||ee.key!==null&&ee.key!==Zn)return;const se=yo(localStorage,!0);d=Mo(),u=null,!(se?.instanceId===l?.instanceId&&se?.revision===l?.revision)&&(l=se,v=!0,m=null,U())}return n.addEventListener("click",$,!0),n.addEventListener("change",ne),document.addEventListener("visibilitychange",ce),window.addEventListener("pagehide",ae),window.addEventListener("pageshow",ce),window.addEventListener("storage",J),U(),()=>{ae(),w.destroy(),p?.(),o?.destroy(),n.removeEventListener("click",$,!0),n.removeEventListener("change",ne),document.removeEventListener("visibilitychange",ce),window.removeEventListener("pagehide",ae),window.removeEventListener("pageshow",ce),window.removeEventListener("storage",J),e(),n.replaceChildren()}}const id=document.querySelector("#app");if(!id)throw new Error("게임 루트 요소를 찾을 수 없습니다.");const WS=new URLSearchParams(location.search).get("lab")==="1";WS?wb(id):$S(id);
//# sourceMappingURL=index-DBybnhl6.js.map
