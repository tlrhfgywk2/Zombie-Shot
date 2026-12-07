(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const yu={p220:{id:"p220",name:"P220",role:"기본 탄약으로도 안정적인 범용 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:6,firepowerAdjustment:0,ratings:{magazine:"●●○",firepower:"●●●",difficulty:"●"}},m1911:{id:"m1911",name:"M1911 9mm",role:"4발 탄창과 같은 계열의 연속 사격",trait:"familyChain",traitLabel:"같은 계열 연속 탄 · 주효과 +1",traitDetail:"직전 탄과 주계열이 같으면 이번 탄의 주효과만 +1. 계속 이어져도 +1이며 계열 변경·새 탄창에서 초기화됩니다.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:-1,ratings:{magazine:"●●●",firepower:"●●",difficulty:"●●"}},desertEagle:{id:"desertEagle",name:"데저트 이글",role:"고화력 권총",trait:"neutral",traitLabel:"기본형",traitDetail:"기본 탄창 4발.",baseMagazineCapacity:4,maximumMagazineCapacity:5,firepowerAdjustment:1,ratings:{magazine:"●●○",firepower:"●●●●",difficulty:"●●●"}},m500:{id:"m500",name:"S&W M500",role:"4발 고정 · 강한 한 발과 실린더 도박",trait:"cylinder",traitLabel:"실린더 회전 · 첫 탄 주효과 +50%",traitDetail:"장전 뒤 수정할 수 없으며 순서 유지 또는 회전을 한 번만 선택합니다. 회전은 다른 시작 칸을 고르고 원형 순서를 보존합니다. 결과를 확인한 뒤 발사하며 첫 탄 주효과만 1.5배 반올림합니다.",baseMagazineCapacity:4,maximumMagazineCapacity:4,firepowerAdjustment:2,ratings:{magazine:"●●",firepower:"●●●●●",difficulty:"●●●●"}}},Bc=Object.keys(yu),kc=["common","advanced","rare","epic"],yh={common:65,advanced:35,rare:0,epic:0},Gn=["barrel","muzzle","magazine","optic","rail","grip"],ss={barrel:"총열",muzzle:"총구",magazine:"탄창",optic:"조준 장치",rail:"전술 레일",grip:"손잡이"};function Ct(n,e,t,i,s,r,...a){return{id:n,englishName:e,name:t,slot:i,rarity:s,summary:r,modifiers:a,compatibleWeapons:i==="magazine"?Bc.filter(o=>o!=="m500"):Bc}}const gt={extendedBarrel:Ct("extendedBarrel","Extended Barrel","연장 총열","barrel","advanced","단일 직접 타격 기본 피해 +3",{kind:"baseDamage",condition:"single",value:3}),matchBarrel:Ct("matchBarrel","Match Barrel","정밀 총열","barrel","advanced","다단 직접 타격의 2타부터 기본 피해 +2",{kind:"baseDamage",condition:"afterFirst",value:2}),heavyBarrel:Ct("heavyBarrel","Heavy Barrel","중량 총열","barrel","advanced","다단 직접 타격의 첫 타격 −2, 마지막 타격 +4",{kind:"baseDamage",condition:"firstMulti",value:-2},{kind:"baseDamage",condition:"lastMulti",value:4}),compensator:Ct("compensator","Compensator","보정기","muzzle","common","턴 종료 시 열 손실 1 감소",{kind:"cooling",value:-1}),muzzleBrake:Ct("muzzleBrake","Muzzle Brake","제동기","muzzle","advanced","매 턴 두 번째와 네 번째 발사 시 열 +1",{kind:"heatOnShot",positions:[2,4],value:1}),linearCompensator:Ct("linearCompensator","Linear Compensator","선형 보정기","muzzle","advanced","전투 첫 발사 직전 열 +3",{kind:"openingHeat",value:3}),extendedMagazine:Ct("extendedMagazine","Extended Magazine","확장 탄창","magazine","common","탄창 용량 +1",{kind:"capacity",value:1}),extraPowerSpringMagazine:Ct("extraPowerSpringMagazine","Extra-Power Spring Magazine","강화 스프링 탄창","magazine","advanced","양 끝 탄종이 같으면 마지막 탄의 첫 타격 +6",{kind:"baseDamage",condition:"matchingEnds",value:6}),lightweightMagazine:Ct("lightweightMagazine","Lightweight Magazine","경량 탄창","magazine","advanced","탄창 3칸 · 양 끝 탄의 첫 타격 +6",{kind:"setCapacity",value:3},{kind:"baseDamage",condition:"edge",value:6}),reflexSight:Ct("reflexSight","Reflex Sight","리플렉스 사이트","optic","common","매 턴 각 적에게 가하는 첫 직접 타격 +4",{kind:"baseDamage",condition:"firstAgainst",value:4}),pistolScope:Ct("pistolScope","Low-Power Pistol Scope","저배율 권총 조준경","optic","advanced","매 턴 같은 적을 향한 세 번째 발사부터 첫 타격 +3",{kind:"baseDamage",condition:"repeatedTarget",threshold:3,value:3}),microRedDot:Ct("microRedDot","Micro Red Dot","마이크로 레드닷","optic","common","남은 체력 50% 이하 표적에 첫 타격 +3",{kind:"baseDamage",condition:"lowHealth",threshold:50,value:3}),adjustableIronSight:Ct("adjustableIronSight","Adjustable Iron Sight","조절식 가늠자","optic","common","남은 체력 80% 이상 표적에 첫 타격 +4",{kind:"baseDamage",condition:"highHealth",threshold:80,value:4}),laserSight:Ct("laserSight","Laser Sight","레이저 사이트","rail","common","부여하는 취약 증폭률 +10%p",{kind:"vulnerabilityPercent",value:10}),tacticalLight:Ct("tacticalLight","Tactical Light","전술 조명","rail","common","충격 전이 발동 시 전이율 +10%p",{kind:"transferBps",value:1e3}),laserLightModule:Ct("laserLightModule","Laser-Light Module","레이저·조명 모듈","rail","advanced","취약한 적에게 발동한 충격 전이율 +20%p",{kind:"vulnerableTransferBps",value:2e3}),infraredAimingModule:Ct("infraredAimingModule","Infrared Aiming Module","적외선 조준 모듈","rail","advanced","기폭 후 폭발치 소모율 −10%p",{kind:"explosionConsumptionPercent",value:-10}),texturedGrip:Ct("texturedGrip","Textured Grip","텍스처 그립","grip","common","직전과 같은 탄종이면 첫 타격 +3",{kind:"baseDamage",condition:"consecutive",value:3}),ergonomicGrip:Ct("ergonomicGrip","Ergonomic Grip","인체공학 그립","grip","advanced","후속탄의 직전 피해 계승률 +15%p",{kind:"inheritancePercent",value:15}),rubberGrip:Ct("rubberGrip","Rubber Grip","고무 그립","grip","common","앞서 발사한 탄종을 다른 탄종 직후에 발사하면 첫 타격 +4",{kind:"baseDamage",condition:"alternating",value:4}),slimGrip:Ct("slimGrip","Slim Grip","슬림 그립","grip","common","상태만 부여한 탄 다음 탄의 첫 타격 +5",{kind:"baseDamage",condition:"afterStatus",value:5})},Ks=Object.keys(gt),An=(n,e,t)=>{if(!Object.hasOwn(gt,n))return!1;const i=gt[n];return i.compatibleWeapons.includes(e)&&(!t||i.slot===t)},Mu=()=>({disabledSlots:{}}),bu=(n,e=Mu(),t="p220")=>Gn.flatMap(i=>{const s=n[i];return s&&An(s,t,i)&&!e.disabledSlots[i]?[s]:[]}),En=(n,e=Mu(),t="p220")=>{const i=yu[t],r=bu(n,e,t).flatMap(a=>gt[a].modifiers).reduce((a,o)=>o.kind==="setCapacity"?o.value:o.kind==="capacity"?a+o.value:a,i.baseMagazineCapacity);return Math.max(1,Math.min(i.maximumMagazineCapacity,r))},Pn=n=>n.hit===0,Hc=n=>n.slot===n.magazine.length-1,Vc=n=>n.magazine[n.slot]===n.magazine[n.slot-1],Mh={single:n=>n.hits===1,afterFirst:n=>n.hit>0,firstMulti:n=>n.hits>1&&Pn(n),lastMulti:n=>n.hits>1&&n.hit===n.hits-1,matchingEnds:n=>Pn(n)&&Hc(n)&&n.magazine[0]===n.magazine[n.slot],edge:n=>Pn(n)&&(n.slot===0||Hc(n)),firstAgainst:n=>n.target.directHitsThisTurn===0,repeatedTarget:(n,e)=>Pn(n)&&n.target.shotsThisTurn+1>=e,lowHealth:(n,e)=>Pn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100<=n.target.maxHp*e,highHealth:(n,e)=>Pn(n)&&Number.isFinite(n.target.maxHp)&&n.target.hp*100>=n.target.maxHp*e,consecutive:n=>Pn(n)&&Vc(n),alternating:n=>Pn(n)&&!Vc(n)&&n.magazine.indexOf(n.magazine[n.slot])<n.slot,afterStatus:n=>Pn(n)&&n.statusOnlyBefore};class bh{modifiers;constructor(e={}){this.modifiers=bu(e).flatMap(t=>gt[t].modifiers.map(i=>({mod:i,id:t})))}direct(e,t,i){let s=e;for(const{id:r,mod:a}of this.modifiers){if(a.kind!=="baseDamage"||!Mh[a.condition](t,a.threshold??0))continue;const o=Math.max(0,s+a.value);i.push({id:r,kind:a.kind,before:s,after:o,hit:t.hit}),s=o}return s}adjust(e,t,i,s={}){let r=t;for(const{id:a,mod:o}of this.modifiers){if(o.kind!==e||o.kind==="heatOnShot"&&!o.positions.includes(s.shot??0))continue;const c=Math.max(0,Math.min(s.max??1/0,r+o.value));c!==r&&i.push({id:a,kind:e,before:r,after:c,hit:s.hit}),r=c}return r}}const $r={damageMultiplierPerPoint:.01,turnCoolingRate:.5},ao={radius:1,consumption:.5};function oo(n){return 100+n*($r.damageMultiplierPerPoint*100)}function Su(n){return oo(n)/100}function Xr(n,e,t,i=0,s,r=[],a){const o=typeof t=="number"?n.vulnerable?.percent??0:t.vulnerabilityPercent,c=R=>o?Math.round(R*(100+o)/100):R,l=typeof t=="number"?c(t):Math.round(t.base*(100+o)*t.heatPercent/1e4);if(n.hp<=0||n.phase==="victory"||n.phase==="defeat"||!(l>0))return;if(!Number.isInteger(l))throw new RangeError("보정 피해는 반올림이 끝난 정수여야 합니다.");if(!Number.isSafeInteger(i)||i<0)throw new RangeError("전이율은 0 이상의 정수 베이시스 포인트여야 합니다.");const u=n.hp,d=e!=="environment"&&e!=="explosion"&&e!=="burst",p=n.previousQualifyingHit;let f=d&&p?Math.max(p.ownTransferBps,i):0;f&&s&&(f=s.adjust("transferBps",f,r,{hit:a}),n.vulnerable&&(f=s.adjust("vulnerableTransferBps",f,r,{hit:a})));const g=d&&p?Number(BigInt(p.finalDamage)*BigInt(f)/10000n):0,v=c(g),m=c(n.wound),h=l+m+v,y=Math.max(0,u-h),x=u===1/0?0:u-y,_={source:e,modifiedDamage:l,ownTransferBps:i,appliedTransferBps:f,impactBonus:v,woundDamage:m,damage:h,before:u,after:y,removed:x},T={...n,hp:y};return y===0?(T.wound=0,T.explosionStack=0,T.previousQualifyingHit=null,T.qualifyingHitCount=0):d&&(T.previousQualifyingHit={finalDamage:h,ownTransferBps:i},T.qualifyingHitCount++),{hit:_,state:T}}function Sh(n,e,t,i,s=0,r,a,o=[],c){const l=[...n],u=l[e],d=[];let p=0,f=null;if(!t||!u||u.hp<=0||u.phase==="victory"||u.phase==="defeat")return{formation:l,hits:d,attemptedHits:p,explosion:f};const g=c??l.flatMap((x,_)=>x.hp>0&&Math.abs(_-e)<=ao.radius?[_]:[]),v=u.explosionStack;for(const x of i){p++;const _=l[e],T=Xr(_,t,typeof x=="number"?x:x(_),s,a,o,p-1);if(T&&(d.push({...T.hit,directIndex:p-1}),l[e]={...T.state,directHitsThisTurn:_.directHitsThisTurn+1},!T.state.hp))break}if(v>0){f={origin:e,power:v,hits:[]};for(const x of g){const _=Xr(l[x],"explosion",v);_&&(f.hits.push({lane:x,hit:_.hit}),l[x]=_.state)}}const m=(r?.consumption??ao.consumption)*100,h=v&&a?a.adjust("explosionConsumptionPercent",m,o,{max:100}):m,y=Math.floor(v*(100-h)/100);for(const x of g){const _=l[x];if(!_.hp)continue;const T=x===e?y:_.explosionStack,R=x===e?r?.stack:r?.adjacentStack,A=T+(R??0);A!==_.explosionStack&&(l[x]={..._,explosionStack:A})}return{formation:l,hits:d,attemptedHits:p,explosion:f}}const me={standard:{name:"표준탄",family:"HEALTH",base:9,heat:14},reinforced:{name:"강화탄",family:"HEALTH",base:20,heat:3},follow_up:{name:"후속탄",family:"HEALTH",base:8,previousRatio:.5,heat:5},finisher:{name:"종결탄",family:"HEALTH",base:8,lastBonus:1,heat:12},execution:{name:"처형탄",family:"HEALTH",base:6,threshold:30,bonus:2.5,heat:9},vulnerability:{name:"취약탄",family:"HEALTH",base:0,percent:25,turns:2,heat:5},pain:{name:"고통탄",family:"HEALTH",base:10,bonusFactor:2,heat:7},resonance:{name:"동조탄",family:"HEALTH",base:6,perRound:4,heat:4},mixed:{name:"혼합탄",family:"HEALTH",base:8,perType:2,heat:6},copy:{name:"복제탄",family:"HEALTH",base:0,heat:0},wounding_round:{name:"절개탄",family:"WOUND",base:5,wound:3,heat:5},serrated_round:{name:"톱니탄",family:"WOUND",base:3,wound:6,heat:5},split_round:{name:"분열탄",family:"HEALTH",base:3,hits:3,heat:5},pursuit_round:{name:"추격탄",family:"HEALTH",base:7,pursuitDamage:5,heat:5},echo_round:{name:"반향탄",family:"HEALTH",base:5,echoDamage:5,heat:5},conduit_round:{name:"매개탄",family:"IMPACT",base:4,transferBps:4e3,heat:5},pulse_round:{name:"맥동탄",family:"IMPACT",base:4,hits:2,transferBps:2e3,heat:5},wedge_round:{name:"쐐기탄",family:"HEALTH",base:2,secondHit:8,heat:5},convergence_round:{name:"집속탄",family:"HEALTH",base:4,perPriorHit:2,heat:5},explosive:{name:"폭발탄",family:"EXPLOSION",base:5,heat:5,stack:4},highExplosive:{name:"고폭탄",family:"EXPLOSION",base:6,heat:5,stack:6},stickyCharge:{name:"접착폭약탄",family:"EXPLOSION",base:1,heat:5,stack:8},dispersal:{name:"확산탄",family:"EXPLOSION",base:3,heat:5,stack:2,adjacentStack:2},residual:{name:"잔류탄",family:"EXPLOSION",base:8,heat:5,stack:0,consumption:.25}};function ct(n){return typeof n=="string"&&Object.hasOwn(me,n)}function qr(n,e){const t=Array.from(n);return e>0&&t.length===e&&t.every(ct)?Object.freeze(t):null}function wh(n,e){const t=new Map;for(const p of n)t.set(p,(t.get(p)??0)+1);const i=Math.max(0,...t.values());let s={source:null,bonus:0},r=0,a,o=!1;const c=new bh(e);function l(p,f,g,v,m){const h=n[g];let y=p[f];const x=[];if(h!=="copy"){const I=me[h].base;let Z=0;if(h==="follow_up"){const J=c.adjust("inheritancePercent",me.follow_up.previousRatio*100,x);Z=r*J/100}h==="finisher"&&g===n.length-1&&(Z=I*me.finisher.lastBonus),h==="execution"&&Number.isFinite(y.maxHp)&&y.hp*100<=y.maxHp*me.execution.threshold&&(Z=I*me.execution.bonus),h==="resonance"&&(Z=i*me.resonance.perRound),h==="mixed"&&(Z=t.size*me.mixed.perType),h==="convergence_round"&&(Z=y.qualifyingHitCount*me[h].perPriorHit),s={source:h,bonus:Z},h==="pursuit_round"&&a!==void 0&&a!==me[h].family&&(s.pursuitDamage=me[h].pursuitDamage)}const{source:_,bonus:T}=s,R=v.hasFired?v.weaponHeat:c.adjust("openingHeat",v.weaponHeat,x);let A=_?y.vulnerable?.percent??0:0;_==="pain"&&(A*=me.pain.bonusFactor);const P=_?me[_]:void 0,M=P?.base??0,b=P&&"hits"in P?P.hits:1,w=M>0?Array(b).fill(M):[];P&&"secondHit"in P&&w.push(P.secondHit),s.pursuitDamage&&w.push(s.pursuitDamage);const D=P&&"transferBps"in P?P.transferBps:0,O=y.hp,F=[],V=w.map((I,Z)=>J=>{const te=c.direct(I+(Z===0?T:0),{magazine:n,slot:g,hit:Z,hits:w.length,statusOnlyBefore:o,target:J},x);return F.push({original:I,adjusted:te}),{base:te,vulnerabilityPercent:A,heatPercent:oo(R)}}),N=P&&"stack"in P?P:void 0,G=Sh(p,f,_?h:null,V,D,N,c,x,m);y=G.formation[f];const{hits:H,explosion:Y,attemptedHits:ee}=G,ve=w.slice(0,ee).reduce((I,Z)=>I+Z,0),Re=F.reduce((I,{adjusted:Z})=>I+Z*(100+A)/100,0),qe=H.reduce((I,Z)=>I+Z.damage,0)+(Y?.hits.find(I=>I.lane===f)?.hit.damage??0);r=H.reduce((I,Z)=>I+Z.modifiedDamage,0);const We=y.hp,X=_==="vulnerability"&&We>0,le=We>0&&P&&"wound"in P?P.wound:0,se=X?c.adjust("vulnerabilityPercent",me.vulnerability.percent,x):0;o=X&&!H.length&&!Y?.hits.length;const Le=X?{percent:se,remaining:me.vulnerability.turns}:y.vulnerable,Se=R+c.adjust("heatOnShot",me[h].heat,x,{shot:g+1});a=me[h].family;const Ue=We>0&&P&&"echoDamage"in P?P.echoDamage:void 0;G.formation[f]={...y,shotsThisTurn:y.shotsThisTurn+1,wound:y.wound+le,vulnerable:Le};const _t=O===1/0?0:O-We,ke={index:g,round:h,before:O,after:We,removed:_t,baseDamage:ve,preHeatDamage:Re,damage:qe,percent:A,applied:X,heatBefore:R,heatAfter:Se,hits:H,woundApplied:le,source:_,bonus:T,explosion:Y,appliedVulnerability:se,activations:x,directBases:F};return{formation:G.formation,shot:ke,echoPower:Ue}}function u(p,f,g){const v=[],m=Xr(p,"echo",{base:f,vulnerabilityPercent:p.vulnerable?.percent??0,heatPercent:oo(g)},0,c,v);return m&&{...m,activations:v}}function d(p){const f=[];return{cooling:c.adjust("cooling",p*$r.turnCoolingRate,f),activations:f}}return{fire:l,echo:u,cool:d}}function Eh(n){return{...n,shotsThisTurn:0,directHitsThisTurn:0,wound:Math.floor(n.wound/2),previousQualifyingHit:null,qualifyingHitCount:0}}function Th(n){const e=n.vulnerable;return{...n,vulnerable:e&&e.remaining>1?{...e,remaining:e.remaining-1}:null}}const Qs=Object.freeze({halfWidth:8,depth:16,neighborRadius:3}),xi=4,wu=.15;function co(n){const e=n.reduce((t,i)=>Math.max(t,i.order),0);return Number.isSafeInteger(e+1)?e+1:([...n].sort((t,i)=>t.order-i.order).forEach((t,i)=>{t.order=i+1}),n.length+1)}const Ah={approach:1,advance:1,preparation:1,summonHp:35,burstDamage:32,burstRadius:3.2};function ai(n,e,t,i={}){return Object.freeze({name:n,hp:e,footprint:t,contact:0,stats:Object.freeze({...Ah,...i})})}const Lt=Object.freeze({remnant:ai("잔존자",90,.4),pouncer:ai("도약수",60,.52,{advance:3}),rambeast:ai("충각수",325,.72,{approach:.8,advance:3.3}),burstSac:ai("파열낭",45,.46,{approach:.7}),artillery:ai("포격체",100,.66,{approach:0,preparation:3}),broodmother:ai("무덤어미",350,1,{approach:.6}),colossus:ai("성채수",2e3,1.4,{approach:.5,advance:2.5,preparation:2})}),ti=n=>({...Lt[n.archetype].stats,...n.overrides});function Rh(n){const e=n.halfWidth*2,t=Math.hypot(e,n.depth),i=2*Lt.remnant.footprint;return e>=i&&n.depth>=i&&Number.isSafeInteger(Math.ceil(t*100))&&Number.isFinite(n.neighborRadius)&&n.neighborRadius>=0}const Ch=n=>Lt[n.archetype].contact,Eu=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function er(n,e,t){return n.filter(i=>i.id!==e.id&&Eu(i.position,e.position)<=t+Number.EPSILON*t*4)}function Bs(n,e,t){const i=Lt[t.archetype].footprint,{x:s,z:r}=t.position;return Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s)<=n.halfWidth-i&&r>=i&&r<=n.depth-i&&e.every(a=>a.id===t.id||Eu(t.position,a.position)+1e-12>=i+Lt[a.archetype].footprint+wu)}function Ph(n,e,t){const i=Lt[t.archetype].footprint,s={x:Math.max(i-n.halfWidth,Math.min(n.halfWidth-i,t.position.x)),z:Math.max(i,Math.min(n.depth-i,t.position.z))};if(Bs(n,e,{...t,position:s}))return s;for(let r=1;r<=12;r++){const a=r*8;for(let o=0;o<a;o++){const c=o*Math.PI*2/a,l={x:s.x+Math.cos(c)*r*.5,z:s.z+Math.sin(c)*r*.5};if(Bs(n,e,{...t,position:l}))return l}}}function Lh(n,e,t,i){if(e.length>=xi)return;const s=e.find(a=>a.id===t.ownerId);if(!s)return;const r=Lt[s.archetype].footprint+Lt[t.archetype].footprint+wu;for(const a of[1.25,.625,0]){const o=r+a;for(let c=0;c<12;c++){const l=c*Math.PI/6,u={x:i.x+o*Math.cos(l),z:i.z+o*Math.sin(l)};if(Bs(n,e,{...t,position:u}))return u}}}const Ih=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),Tu=n=>Ih.format(Math.hypot(n.x,n.z))+" m",Dh={HEALTH:"체력",WOUND:"상처",IMPACT:"충격",EXPLOSION:"폭발"},ks=n=>n*100,Au=ks(ao.consumption),Uh={"기본 피해":"탄약 자체의 직접 타격 피해입니다. 부착물과 탄약 효과를 적용한 뒤 발사 직전의 열과 표적의 취약을 반영합니다.",발열:`한 발의 판정을 마친 뒤 무기에 더해지는 열입니다. 열 1마다 직접 타격 피해가 ${ks($r.damageMultiplierPerPoint)}% 증가하고, 턴이 끝나면 기본적으로 열의 ${ks($r.turnCoolingRate)}%가 식습니다.`,"직접 타격":"한 발에 여러 번 타격해도 모두 선택한 표적을 맞힙니다. 표적이 죽으면 그 탄의 남은 타격은 끝나고 다음 탄부터 다른 적을 겨눕니다.","추가 피해":"조건을 만족하면 해당 타격에 더하는 피해입니다. 별도 타격이라고 명시한 경우에만 타격 횟수가 늘어납니다.",탄종:"이름이 같은 탄약을 한 종류로 셉니다. 같은 계열이라도 이름이 다르면 서로 다른 탄종입니다.","탄약 계열":"체력·상처·충격·폭발 중 탄약이 속한 분류입니다. 추격탄은 직전에 실제로 발사한 탄약의 계열을 확인합니다. 복제탄 자체는 체력 계열입니다.","탄창 내 위치":"빈 칸을 건너뛰고 장전한 순서대로 발사합니다. 마지막 탄은 실제 장전한 탄 중 맨 뒤의 탄입니다.","직전 탄약":"이번 탄창에서 바로 앞서 발사한 한 발입니다. 표적이 바뀌어도 이어지며 새 탄창의 첫 발에는 직전 탄약이 없습니다.",취약:"표적이 받는 타격, 폭발, 상처 및 충격 전이 피해를 증가시킵니다. 다시 부여하면 증폭률과 지속 시간이 갱신되며, 적 행동이 끝날 때 남은 턴이 하나 줄어듭니다.",상처:"표적이 피해를 받을 때마다 쌓인 상처만큼 추가 피해를 받습니다. 상처는 타격으로 소모되지 않으며 턴 끝에 절반만 남습니다(소수점 버림).","충격 전이":"이번 턴 같은 적을 맞힌 직전 타격의 최종 피해에 전이율을 곱해 내림한 뒤 이번 타격에 더합니다. 두 타격 중 높은 전이율을 쓰며, 반향도 타격으로 셉니다. 폭발·자폭·환경 피해는 이 기록에 포함되지 않습니다.",폭발치:"감염체마다 따로 쌓이는 수치입니다. 턴이 지나도 남아 있다가 다음 탄이 그 적을 맞히면 한 번 기폭합니다. 직접 피해가 없는 취약탄도 기폭할 수 있습니다. 복제할 원본이 없는 복제탄은 기폭하지 않습니다. 주변 적에게 폭발치가 쌓이거나 폭발 피해가 닿아도 연쇄 기폭하지 않습니다.",기폭:`직접 타격이 끝나면 발사 전 표적의 폭발치만큼 표적과 범위 안의 다른 생존 감염체에게 폭발 피해를 줍니다. 폭발에는 각 적의 취약과 상처가 적용됩니다. 표적이 직접 타격으로 죽어도 폭발합니다. 살아남은 표적은 기본적으로 기존 폭발치의 ${Au}%를 소모하고 남은 값을 내림합니다. 주변 적의 기존 폭발치는 소모하지 않습니다. 마지막으로 생존자에게 이번 탄의 폭발치를 더합니다.`},Dt=(n,...e)=>({text:n,terms:e});function Gc(n){return Dt(`사격 후 살아남은 표적에게 상처를 ${n}만큼 쌓습니다.`,"상처")}function _a(n){return Dt(`사격 후 살아남은 표적의 폭발치를 ${n}만큼 높입니다.`,"폭발치","기폭")}function Wc(n){const e=me[n],t="hits"in e?Array.from({length:e.hits},(i,s)=>`${s+1}타`).join(" → "):e.name;return Dt(`직전 타격 → ${t} → 다음 타격
같은 턴에 같은 적을 맞히면 피해의 ${e.transferBps/100}%씩 넘깁니다.`,"충격 전이")}const Nh={standard:()=>Dt("표적을 한 번 타격합니다.","직접 타격"),reinforced:()=>Dt("표적을 한 번 타격합니다.","직접 타격"),follow_up:()=>Dt(`직전 탄약의 직접 타격 피해 합계 중 ${ks(me.follow_up.previousRatio)}%를 이번 탄의 기본 피해에 더합니다.`,"직전 탄약","추가 피해"),finisher:()=>Dt(`탄창에서 마지막으로 발사하면 기본 피해가 ${1+me.finisher.lastBonus}배가 됩니다.`,"탄창 내 위치"),execution:()=>Dt(`표적의 남은 체력이 최대 체력의 ${me.execution.threshold}% 이하면 기본 피해가 ${1+me.execution.bonus}배가 됩니다.`,"기본 피해"),vulnerability:()=>Dt(`사격 후 생존한 표적에게 ${me.vulnerability.turns}턴 동안 받는 피해가 ${me.vulnerability.percent}% 증가하는 취약을 부여합니다.`,"취약"),pain:()=>Dt(`취약한 표적을 맞히면 이번 타격에 적용하는 취약 증폭률이 ${me.pain.bonusFactor}배가 됩니다.`,"취약"),resonance:()=>Dt(`가장 많이 장전한 탄종을 기준으로 한 발당 기본 피해가 ${me.resonance.perRound} 증가합니다.`,"탄종"),mixed:()=>Dt(`탄창에 든 서로 다른 탄종 하나당 기본 피해가 ${me.mixed.perType} 증가합니다.`,"탄종"),copy:()=>Dt("직전 탄약의 타격과 특수 효과를 현재 표적에게 반복합니다. 첫 발이면 효과가 없습니다.","직전 탄약","탄약 계열"),wounding_round:()=>Gc(me.wounding_round.wound),serrated_round:()=>Gc(me.serrated_round.wound),split_round:()=>Dt(`같은 표적을 연속으로 ${me.split_round.hits}회 타격합니다.`,"직접 타격"),pursuit_round:()=>Dt(`직전 탄약의 계열이 이 탄과 다르면 같은 표적을 기본 피해 ${me.pursuit_round.pursuitDamage}로 한 번 더 타격합니다.`,"탄약 계열","직전 탄약"),echo_round:()=>Dt(`탄창 사격이 끝날 때 처음 맞힌 표적이 살아 있으면 기본 피해 ${me.echo_round.echoDamage}로 한 번 더 타격합니다.`,"직접 타격"),conduit_round:()=>Wc("conduit_round"),pulse_round:()=>Wc("pulse_round"),wedge_round:()=>Dt(`같은 표적을 기본 피해 ${me.wedge_round.base}, ${me.wedge_round.secondHit} 순서로 타격합니다.`,"직접 타격"),convergence_round:()=>Dt(`이번 턴 이 표적이 받은 직접 타격과 반향 한 번당 기본 피해가 ${me.convergence_round.perPriorHit} 증가합니다.`,"직접 타격"),explosive:()=>_a(me.explosive.stack),highExplosive:()=>_a(me.highExplosive.stack),stickyCharge:()=>_a(me.stickyCharge.stack),dispersal:n=>{const{stack:e,adjacentStack:t}=me.dispersal,i=e===t?`사격 후 살아남은 표적과 표적 반경 ${n}m 이내의 다른 생존 감염체 각각에 폭발치를 ${e}만큼 쌓습니다.`:`사격 후 생존한 표적의 폭발치는 ${e}만큼, 표적 반경 ${n}m 이내의 다른 생존 감염체의 폭발치는 각각 ${t}만큼 늘어납니다.`;return Dt(`표적만 직접 타격합니다. ${i}`,"폭발치","기폭")},residual:()=>Dt(`이 탄으로 표적의 기존 폭발치를 기폭하면 소모율이 ${Au}%에서 ${ks(me.residual.consumption)}%로 줄어듭니다.`,"기폭","폭발치")};function Ru(n){const e=me[n];return n==="copy"?"복제":"hits"in e?`${e.base} × ${e.hits}`:"secondHit"in e?`${e.base} + ${e.secondHit}`:String(e.base)}function $c(n){const e=me[n];return e.base*("hits"in e?e.hits:1)+("secondHit"in e?e.secondHit:0)}function oa(n,e=Qs.neighborRadius){const t=me[n];return{...Nh[n](e),name:t.name,family:Dh[t.family]+" 계열",damage:Ru(n),heat:t.heat}}function tr(n,e){const t=oa(n,e);return`<span class="ammo-family">${t.family}</span><span class="ammo-values"><span>기본 피해 <strong>${t.damage}</strong></span><span class="lab-ammo-heat">발열 <b>+${t.heat}</b></span></span><span class="ammo-effect">${t.text}</span>`}function vn(n,e=Qs.neighborRadius,t){const i=oa(n,e);return`<button type="button" class="ammo-inspect" data-ammo-info="${n}" data-radius="${e}" aria-label="${i.name} 상세 설명" aria-expanded="false">${t??i.terms.join(" · ")} <i aria-hidden="true">ⓘ</i></button>`}const Fh={inheritancePercent:n=>`직전 피해 계승률이 ${n}%포인트 증가합니다.`,vulnerabilityPercent:n=>`부여하는 취약의 증폭률이 ${n}%포인트 증가합니다.`,transferBps:n=>`충격 전이율이 ${n/100}%포인트 증가합니다.`,vulnerableTransferBps:n=>`취약한 표적에게 충격이 전이될 때 전이율이 ${n/100}%포인트 증가합니다.`,explosionConsumptionPercent:n=>`기폭 후 폭발치 소모율이 ${Math.abs(n)}%포인트 감소합니다.`},Oh={follow_up:["inheritancePercent"],vulnerability:["vulnerabilityPercent"],conduit_round:["transferBps","vulnerableTransferBps"],pulse_round:["transferBps","vulnerableTransferBps"]};function zh(n){const e=Oh[n]??(me[n].family==="EXPLOSION"?["explosionConsumptionPercent"]:[]),t=Object.values(gt).flatMap(i=>i.modifiers.flatMap(s=>e.includes(s.kind)?[`<dt>${i.name}</dt><dd>${Fh[s.kind](s.value)}</dd>`]:[]));return t.length?`<section class="ammo-equipment"><b>관련 부착물</b><dl>${t.join("")}</dl></section>`:""}const Bh={copy:"원본에서 성립한 조건부 추가 피해도 이어받습니다. 현재 열과 표적의 취약, 부착물로 피해를 다시 계산하며 발열은 복제탄 자체의 값을 씁니다. 연속 복제하면 같은 원본을 반복합니다.",echo_round:"반향에는 발사 직전의 열과 반향 시점 표적의 취약이 적용됩니다.",follow_up:"직전 탄의 각 직접 타격에 열과 취약을 적용한 값을 합산합니다. 상처·충격 전이·폭발로 준 피해는 계승량에서 제외합니다.",convergence_round:"표적마다 타격 횟수를 따로 셉니다. 폭발과 자폭은 횟수에 포함되지 않으며, 다음 턴에는 처음부터 셉니다."};function kh(n){const e=["standard","standard","resonance","mixed"],t=n==="resonance"?`가장 많은 탄종은 ${me.standard.name}입니다. 두 발 모두 셉니다.`:"이름이 다른 탄약 세 종류를 셉니다. 같은 이름은 한 번만 셉니다.";return`<section class="ammo-example"><b>탄창 예시</b><ol class="ammo-example-slots">${e.map(i=>`<li>${me[i].name}</li>`).join("")}</ol><p>${t}</p></section>`}function Hh(n,e){const t=oa(n,e),i=new Set([...t.terms,"기본 피해","발열","탄약 계열"]),s=Bh[n],r=n==="dispersal"?`<section class="ammo-example"><b>축적 예시</b><p>모두 폭발치가 0이고 사격 후 생존한 경우</p><dl>
    <dt>표적</dt><dd>직접 타격 · 폭발치 0 → ${me.dispersal.stack}</dd>
    <dt>${e}m 이내의 다른 적</dt><dd>직접 타격 없음 · 폭발치 0 → ${me.dispersal.adjacentStack}</dd>
    <dt>범위 밖의 적</dt><dd>변화 없음</dd></dl></section>`:n==="mixed"||n==="resonance"?kh(n):"";return`<h3>${t.name}</h3>${tr(n,e)}${s?`<p>${s}</p>`:""}${r}<dl class="ammo-glossary">${[...i].map(a=>`<dt>${a}</dt><dd>${Uh[a]}${a==="기폭"?` 이 전장의 범위는 표적 중심 ${e}m 이내입니다.`:""}</dd>`).join("")}</dl>${zh(n)}`}function Vh(n){const e=new AbortController,t={signal:e.signal},i=document.createElement("aside");i.className="ammo-inspector",i.id="ammo-inspector",i.hidden=!0,i.setAttribute("aria-label","탄약 상세 설명"),document.body.append(i);let s,r=!1,a;const o=v=>v instanceof Element?v.closest("[data-ammo-info]"):null,c=new IntersectionObserver(v=>{v.some(m=>m.target===s&&!m.isIntersecting)&&l()});function l(){c.disconnect(),clearTimeout(a),s?.setAttribute("aria-expanded","false"),s?.removeAttribute("aria-controls"),s=void 0,r=!1,i.hidden=!0}function u(){if(!s)return;if(!s.isConnected||!s.getClientRects().length)return l();const v=s.getBoundingClientRect(),m=8,h=v.top-m,y=innerHeight-v.bottom-m,x=y<Math.min(i.scrollHeight+2,innerHeight*.7)&&h>y;i.style.maxHeight=`min(70dvh, 34rem, ${Math.max(1,(x?h:y)-4)}px)`,i.style.left=Math.max(m,Math.min(v.left,innerWidth-i.offsetWidth-m))+"px",i.style.top=Math.max(m,Math.min(x?v.top-i.offsetHeight-4:v.bottom+4,innerHeight-i.offsetHeight-m))+"px"}function d(v,m){const h=v.dataset.ammoInfo;ct(h)&&(l(),s=v,r=m,c.observe(v),(v.closest("dialog")??document.body).append(i),i.innerHTML=`<button type="button" class="ammo-dismiss" aria-label="상세 설명 닫기">닫기</button>${Hh(h,Number(v.dataset.radius))}`,i.hidden=!1,i.scrollTop=0,v.setAttribute("aria-expanded","true"),v.setAttribute("aria-controls",i.id),u())}function p(){const v=s;l(),v?.focus({preventScroll:!0})}i.addEventListener("click",v=>{v.target.closest(".ammo-dismiss")&&p()},t),n.addEventListener("click",v=>{const m=o(v.target);m&&(r&&s===m?l():(d(m,!0),i.querySelector("button")?.focus({preventScroll:!0})))},t),document.addEventListener("pointerdown",v=>{!i.contains(v.target)&&!o(v.target)&&l()},t);const f=()=>{r||(a=setTimeout(l,180))};n.addEventListener("pointerover",v=>{const m=o(v.target);m&&v.pointerType==="mouse"&&!r&&(clearTimeout(a),m!==s&&d(m,!1))},t),n.addEventListener("pointerout",v=>{o(v.target)&&o(v.target)!==o(v.relatedTarget)&&f()},t),i.addEventListener("pointerenter",()=>clearTimeout(a),t),i.addEventListener("pointerleave",f,t),document.addEventListener("focusin",v=>{s&&v.target!==s&&!i.contains(v.target)&&l()},t),document.addEventListener("keydown",v=>{s&&v.key==="Escape"&&(v.preventDefault(),p())},t),document.addEventListener("scroll",v=>{s&&!i.contains(v.target)&&u()},{...t,capture:!0}),window.addEventListener("resize",u,t);const g=new MutationObserver(()=>{s&&(!s.isConnected||!s.getClientRects().length)&&l()});return g.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","open"]}),()=>{l(),e.abort(),g.disconnect(),i.remove()}}const Xc="d14c30f5df84d575f293c4e78cee1cc791b55731".trim(),Cu=Xc?Xc.slice(0,7):"LOCAL",lo=`BUILD ${Cu}`;const lc="179",Gh=0,qc=1,Wh=2,Pu=1,Lu=2,zn=3,ni=0,Yt=1,pn=2,Kn=0,Qi=1,Yc=2,jc=3,Zc=4,$h=5,vi=100,Xh=101,qh=102,Yh=103,jh=104,Zh=200,Jh=201,Kh=202,Qh=203,uo=204,ho=205,ef=206,tf=207,nf=208,sf=209,rf=210,af=211,of=212,cf=213,lf=214,fo=0,po=1,mo=2,rs=3,go=4,vo=5,_o=6,xo=7,Iu=0,uf=1,df=2,Qn=0,hf=1,ff=2,pf=3,mf=4,gf=5,vf=6,_f=7,Du=300,as=301,os=302,yo=303,Mo=304,ca=306,bo=1e3,yi=1001,So=1002,_n=1003,xf=1004,or=1005,Sn=1006,xa=1007,Mi=1008,Tn=1009,Uu=1010,Nu=1011,Hs=1012,uc=1013,Ei=1014,kn=1015,nr=1016,dc=1017,hc=1018,Vs=1020,Fu=35902,Ou=1021,zu=1022,gn=1023,Gs=1026,Ws=1027,Bu=1028,fc=1029,ku=1030,pc=1031,mc=1033,Dr=33776,Ur=33777,Nr=33778,Fr=33779,wo=35840,Eo=35841,To=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Lo=37808,Io=37809,Do=37810,Uo=37811,No=37812,Fo=37813,Oo=37814,zo=37815,Bo=37816,ko=37817,Ho=37818,Vo=37819,Go=37820,Wo=37821,Or=36492,$o=36494,Xo=36495,Hu=36283,qo=36284,Yo=36285,jo=36286,yf=3200,Mf=3201,Vu=0,bf=1,Jn="",en="srgb",cs="srgb-linear",Yr="linear",dt="srgb",Ii=7680,Jc=519,Sf=512,wf=513,Ef=514,Gu=515,Tf=516,Af=517,Rf=518,Cf=519,Kc=35044,Qc="300 es",wn=2e3,jr=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let el=1234567;const Is=Math.PI/180,$s=180/Math.PI;function Ci(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function gc(n,e){return(n%e+e)%e}function Pf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ds(n,e,t){return(1-t)*n+t*e}function If(n,e,t,i){return Ds(n,e,1-Math.exp(-t*i))}function Df(n,e=1){return e-Math.abs(gc(n,e*2)-e)}function Uf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Nf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ff(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Of(n,e){return n+Math.random()*(e-n)}function zf(n){return n*(.5-Math.random())}function Bf(n){n!==void 0&&(el=n);let e=el+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kf(n){return n*Is}function Hf(n){return n*$s}function Vf(n){return(n&n-1)===0&&n!==0}function Gf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $f(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),p=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*d,c*p,o*l);break;case"YZY":n.set(c*p,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*p,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const nt={DEG2RAD:Is,RAD2DEG:$s,generateUUID:Ci,clamp:je,euclideanModulo:gc,mapLinear:Pf,inverseLerp:Lf,lerp:Ds,damp:If,pingpong:Df,smoothstep:Uf,smootherstep:Nf,randInt:Ff,randFloat:Of,randFloatSpread:zf,seededRandom:Bf,degToRad:kf,radToDeg:Hf,isPowerOfTwo:Vf,ceilPowerOfTwo:Gf,floorPowerOfTwo:Wf,setQuaternionFromProperEuler:$f,normalize:$t,denormalize:Zi};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3];const p=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==p||l!==f||u!==g){let m=1-o;const h=c*p+l*f+u*g+d*v,y=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const T=Math.sqrt(x),R=Math.atan2(T,h*y);m=Math.sin(m*R)/T,o=Math.sin(o*R)/T}const _=o*y;if(c=c*m+p*_,l=l*m+f*_,u=u*m+g*_,d=d*m+v*_,m===1-o){const T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*p,e[t+1]=c*g+u*p+l*d-o*f,e[t+2]=l*g+u*f+o*p-c*d,e[t+3]=u*g-o*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),p=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"YZX":this._x=p*u*d+l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d-p*f*g;break;case"XZY":this._x=p*u*d-l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],p=i+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,i=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new C,tl=new et;class Xe{constructor(e,t,i,s,r,a,o,c,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],p=i[2],f=i[5],g=i[8],v=s[0],m=s[3],h=s[6],y=s[1],x=s[4],_=s[7],T=s[2],R=s[5],A=s[8];return r[0]=a*v+o*y+c*T,r[3]=a*m+o*x+c*R,r[6]=a*h+o*_+c*A,r[1]=l*v+u*y+d*T,r[4]=l*m+u*x+d*R,r[7]=l*h+u*_+d*A,r[2]=p*v+f*y+g*T,r[5]=p*m+f*x+g*R,r[8]=p*h+f*_+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,p=o*c-u*r,f=l*r-a*c,g=t*d+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=p*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Xe;function Wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xf(){const n=Zr("canvas");return n.style.display="block",n}const nl={};function es(n){n in nl||(nl[n]=!0,console.warn(n))}function qf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const il=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){const n={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Yr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cs]:{primaries:e,whitePoint:i,transfer:Yr,toXYZ:il,fromXYZ:sl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:il,fromXYZ:sl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const at=Yf();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Di;class jf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Di===void 0&&(Di=Zr("canvas")),Di.width=e.width,Di.height=e.height;const s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Di}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hn(t[i]/255)*255):t[i]=Hn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zf=0;class vc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ba(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jf=0;const Sa=new C;class jt extends fs{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=yi,s=yi,r=Sn,a=Mi,o=gn,c=Tn,l=jt.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ci(),this.name="",this.source=new vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bo:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bo:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Du;jt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(f+1)/2,T=(h+1)/2,R=(u+p)/4,A=(d+v)/4,P=(g+m)/4;return x>_&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=R/i,r=A/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=R/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(p-u)/y,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kf extends fs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new jt(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new vc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends Kf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class $u extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),lr.subVectors(this.max,_s),Ui.subVectors(e.a,_s),Ni.subVectors(e.b,_s),Fi.subVectors(e.c,_s),Wn.subVectors(Ni,Ui),$n.subVectors(Fi,Ni),oi.subVectors(Ui,Fi);let t=[0,-Wn.z,Wn.y,0,-$n.z,$n.y,0,-oi.z,oi.y,Wn.z,0,-Wn.x,$n.z,0,-$n.x,oi.z,0,-oi.x,-Wn.y,Wn.x,0,-$n.y,$n.x,0,-oi.y,oi.x,0];return!wa(t,Ui,Ni,Fi,lr)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,Ui,Ni,Fi,lr))?!1:(ur.crossVectors(Wn,$n),t=[ur.x,ur.y,ur.z],wa(t,Ui,Ni,Fi,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ln=[new C,new C,new C,new C,new C,new C,new C,new C],un=new C,cr=new fn,Ui=new C,Ni=new C,Fi=new C,Wn=new C,$n=new C,oi=new C,_s=new C,lr=new C,ur=new C,ci=new C;function wa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ci.fromArray(n,r);const o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),c=e.dot(ci),l=t.dot(ci),u=i.dot(ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const ep=new fn,xs=new C,Ea=new C;class la{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ep.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Ea)),this.expandByPoint(xs.copy(e.center).sub(Ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const In=new C,Ta=new C,dr=new C,Xn=new C,Aa=new C,hr=new C,Ra=new C;class _c{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ta.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Ta);const r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=Xn.dot(this.direction),c=-Xn.dot(dr),l=Xn.lengthSq(),u=Math.abs(1-a*a);let d,p,f,g;if(u>0)if(d=a*c-o,p=a*o-c,g=r*u,d>=0)if(p>=-g)if(p<=g){const v=1/u;d*=v,p*=v,f=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ta).addScaledVector(dr,p),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);const i=In.dot(this.direction),s=In.dot(In)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,s,r){Aa.subVectors(t,e),hr.subVectors(i,e),Ra.crossVectors(Aa,hr);let a=this.direction.dot(Ra),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,e);const c=o*this.direction.dot(hr.crossVectors(Xn,hr));if(c<0)return null;const l=o*this.direction.dot(Aa.cross(Xn));if(l<0||c+l>a)return null;const u=-o*Xn.dot(Ra);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,s,r,a,o,c,l,u,d,p,f,g,v,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,p,f,g,v,m)}set(e,t,i,s,r,a,o,c,l,u,d,p,f,g,v,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=p,h[3]=f,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const p=a*u,f=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=p-v*l,t[9]=-o*c,t[2]=v-p*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const p=c*u,f=c*d,g=l*u,v=l*d;t[0]=p+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+p*o,t[10]=a*c}else if(e.order==="ZXY"){const p=c*u,f=c*d,g=l*u,v=l*d;t[0]=p-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const p=a*u,f=a*d,g=o*u,v=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=p*l+v,t[1]=c*d,t[5]=v*l+p,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const p=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-p*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=p-v*d}else if(e.order==="XZY"){const p=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=p*d+v,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=v*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,np)}lookAt(e,t,i){const s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),qn.crossVectors(i,Kt),qn.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),qn.crossVectors(i,Kt)),qn.normalize(),fr.crossVectors(Kt,qn),s[0]=qn.x,s[4]=fr.x,s[8]=Kt.x,s[1]=qn.y,s[5]=fr.y,s[9]=Kt.y,s[2]=qn.z,s[6]=fr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],h=i[14],y=i[3],x=i[7],_=i[11],T=i[15],R=s[0],A=s[4],P=s[8],M=s[12],b=s[1],w=s[5],D=s[9],O=s[13],F=s[2],V=s[6],N=s[10],G=s[14],H=s[3],Y=s[7],ee=s[11],ve=s[15];return r[0]=a*R+o*b+c*F+l*H,r[4]=a*A+o*w+c*V+l*Y,r[8]=a*P+o*D+c*N+l*ee,r[12]=a*M+o*O+c*G+l*ve,r[1]=u*R+d*b+p*F+f*H,r[5]=u*A+d*w+p*V+f*Y,r[9]=u*P+d*D+p*N+f*ee,r[13]=u*M+d*O+p*G+f*ve,r[2]=g*R+v*b+m*F+h*H,r[6]=g*A+v*w+m*V+h*Y,r[10]=g*P+v*D+m*N+h*ee,r[14]=g*M+v*O+m*G+h*ve,r[3]=y*R+x*b+_*F+T*H,r[7]=y*A+x*w+_*V+T*Y,r[11]=y*P+x*D+_*N+T*ee,r[15]=y*M+x*O+_*G+T*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],p=e[10],f=e[14],g=e[3],v=e[7],m=e[11],h=e[15];return g*(+r*c*d-s*l*d-r*o*p+i*l*p+s*o*f-i*c*f)+v*(+t*c*f-t*l*p+r*a*p-s*a*f+s*l*u-r*c*u)+m*(+t*l*d-t*o*f-r*a*d+i*a*f+r*o*u-i*l*u)+h*(-s*o*u-t*c*d+t*o*p+s*a*d-i*a*p+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],p=e[10],f=e[11],g=e[12],v=e[13],m=e[14],h=e[15],y=d*m*l-v*p*l+v*c*f-o*m*f-d*c*h+o*p*h,x=g*p*l-u*m*l-g*c*f+a*m*f+u*c*h-a*p*h,_=u*v*l-g*d*l+g*o*f-a*v*f-u*o*h+a*d*h,T=g*d*c-u*v*c-g*o*p+a*v*p+u*o*m-a*d*m,R=t*y+i*x+s*_+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return e[0]=y*A,e[1]=(v*p*r-d*m*r-v*s*f+i*m*f+d*s*h-i*p*h)*A,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*h+i*c*h)*A,e[3]=(d*c*r-o*p*r-d*s*l+i*p*l+o*s*f-i*c*f)*A,e[4]=x*A,e[5]=(u*m*r-g*p*r+g*s*f-t*m*f-u*s*h+t*p*h)*A,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*h-t*c*h)*A,e[7]=(a*p*r-u*c*r+u*s*l-t*p*l-a*s*f+t*c*f)*A,e[8]=_*A,e[9]=(g*d*r-u*v*r-g*i*f+t*v*f+u*i*h-t*d*h)*A,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*h+t*o*h)*A,e[11]=(u*o*r-a*d*r-u*i*l+t*d*l+a*i*f-t*o*f)*A,e[12]=T*A,e[13]=(u*v*s-g*d*s+g*i*p-t*v*p-u*i*m+t*d*m)*A,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*A,e[15]=(a*d*s-u*o*s+u*i*c-t*d*c-a*i*p+t*o*p)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,p=r*l,f=r*u,g=r*d,v=a*u,m=a*d,h=o*d,y=c*l,x=c*u,_=c*d,T=i.x,R=i.y,A=i.z;return s[0]=(1-(v+h))*T,s[1]=(f+_)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(p+h))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(g+x)*A,s[9]=(m-y)*A,s[10]=(1-(p+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Oi.set(s[0],s[1],s[2]).length();const a=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);const l=1/r,u=1/a,d=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,t.setFromRotationMatrix(dn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=wn,c=!1){const l=this.elements,u=2*r/(t-e),d=2*r/(i-s),p=(t+e)/(t-e),f=(i+s)/(i-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===jr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=wn,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-s),p=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===wn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===jr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Oi=new C,dn=new pt,tp=new C(0,0,0),np=new C(1,1,1),qn=new C,fr=new C,Kt=new C,rl=new pt,al=new et;class St{constructor(e=0,t=0,i=0,s=St.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return al.setFromEuler(this),this.setFromQuaternion(al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}St.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ip=0;const ol=new C,zi=new et,Dn=new pt,pr=new C,ys=new C,sp=new C,rp=new et,cl=new C(1,0,0),ll=new C(0,1,0),ul=new C(0,0,1),dl={type:"added"},ap={type:"removed"},Bi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Mt extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new C,t=new St,i=new et,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Xe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(cl,e)}rotateY(e){return this.rotateOnAxis(ll,e)}rotateZ(e){return this.rotateOnAxis(ul,e)}translateOnAxis(e,t){return ol.copy(e).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cl,e)}translateY(e){return this.translateOnAxis(ll,e)}translateZ(e){return this.translateOnAxis(ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pr.copy(e):pr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ys,pr,this.up):Dn.lookAt(pr,ys,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Dn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dl),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ap),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dl),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),p=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Mt.DEFAULT_UP=new C(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new C,Un=new C,Pa=new C,Nn=new C,ki=new C,Hi=new C,hl=new C,La=new C,Ia=new C,Da=new C,Ua=new ft,Na=new ft,Fa=new ft;class mn{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hn.subVectors(e,t),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hn.subVectors(s,t),Un.subVectors(i,t),Pa.subVectors(e,t);const a=hn.dot(hn),o=hn.dot(Un),c=hn.dot(Pa),l=Un.dot(Un),u=Un.dot(Pa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,f=(l*c-o*u)*p,g=(a*u-o*c)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ua.setScalar(0),Na.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,i),Fa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(e,t,i,s){return hn.subVectors(i,t),Un.subVectors(e,t),hn.cross(Un).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),hn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;ki.subVectors(s,i),Hi.subVectors(r,i),La.subVectors(e,i);const c=ki.dot(La),l=Hi.dot(La);if(c<=0&&l<=0)return t.copy(i);Ia.subVectors(e,s);const u=ki.dot(Ia),d=Hi.dot(Ia);if(u>=0&&d<=u)return t.copy(s);const p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(ki,a);Da.subVectors(e,r);const f=ki.dot(Da),g=Hi.dot(Da);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Hi,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return hl.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(hl,o);const h=1/(m+v+p);return a=v*h,o=p*h,t.copy(i).addScaledVector(ki,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Oa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=gc(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Oa(a,r,e+1/3),this.g=Oa(a,r,e),this.b=Oa(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const i=Xu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return at.workingToColorSpace(Vt.copy(this),e),Math.round(je(Vt.r*255,0,255))*65536+Math.round(je(Vt.g*255,0,255))*256+Math.round(je(Vt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Vt.copy(this),t);const i=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=en){at.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,i=Vt.g,s=Vt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(mr);const i=Ds(Yn.h,mr.h,t),s=Ds(Yn.s,mr.s,t),r=Ds(Yn.l,mr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Ze;Ze.NAMES=Xu;let op=0;class ps extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Qi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=ho,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uo&&(i.blendSrc=this.blendSrc),this.blendDst!==ho&&(i.blendDst=this.blendDst),this.blendEquation!==vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Rt extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new St,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new C,gr=new he;let cp=0;class xn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kc&&(e.usage=this.usage),e}}class qu extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yu extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let lp=0;const an=new pt,za=new Mt,Vi=new C,Qt=new fn,Ms=new fn,zt=new C;class kt extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?Yu:qu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,i){return an.makeTranslation(e,t,i),this.applyMatrix4(an),this}scale(e,t,i){return an.makeScale(e,t,i),this.applyMatrix4(an),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new la);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(Qt.min,Ms.min),Qt.expandByPoint(zt),zt.addVectors(Qt.max,Ms.max),Qt.expandByPoint(zt)):(Qt.expandByPoint(Ms.min),Qt.expandByPoint(Ms.max))}Qt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)zt.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(e,l),zt.add(Vi)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new C,c[P]=new C;const l=new C,u=new C,d=new C,p=new he,f=new he,g=new he,v=new C,m=new C;function h(P,M,b){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,b),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(l),d.sub(l),f.sub(p),g.sub(p);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(w),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(w),o[P].add(v),o[M].add(v),o[b].add(v),c[P].add(m),c[M].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,M=y.length;P<M;++P){const b=y[P],w=b.start,D=b.count;for(let O=w,F=w+D;O<F;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const x=new C,_=new C,T=new C,R=new C;function A(P){T.fromBufferAttribute(s,P),R.copy(T);const M=o[P];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(R,M);const w=_.dot(c[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,w)}for(let P=0,M=y.length;P<M;++P){const b=y[P],w=b.start,D=b.count;for(let O=w,F=w+D;O<F;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,u=new C,d=new C;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,p=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let h=0;h<u;h++)p[g++]=l[f++]}return new xn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){const p=l[u],f=e(p,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new pt,li=new _c,vr=new la,pl=new C,_r=new C,xr=new C,yr=new C,Ba=new C,Mr=new C,ml=new C,br=new C;class Ke extends Mt{constructor(e=new kt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],d=r[c];u!==0&&(Ba.fromBufferAttribute(d,e),a?Mr.addScaledVector(Ba,u):Mr.addScaledVector(Ba.sub(t),u))}t.add(Mr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(vr.containsPoint(li.origin)===!1&&(li.intersectSphere(vr,pl)===null||li.origin.distanceToSquared(pl)>(e.far-e.near)**2))&&(fl.copy(r).invert(),li.copy(e.ray).applyMatrix4(fl),!(i.boundingBox!==null&&li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=x;_<T;_+=3){const R=o.getX(_),A=o.getX(_+1),P=o.getX(_+2);s=Sr(this,h,e,i,l,u,d,R,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){const y=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=Sr(this,a,e,i,l,u,d,y,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=x;_<T;_+=3){const R=_,A=_+1,P=_+2;s=Sr(this,h,e,i,l,u,d,R,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){const y=m,x=m+1,_=m+2;s=Sr(this,a,e,i,l,u,d,y,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function up(n,e,t,i,s,r,a,o){let c;if(e.side===Yt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ni,o),c===null)return null;br.copy(o),br.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(br);return l<t.near||l>t.far?null:{distance:l,point:br.clone(),object:n}}function Sr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,_r),n.getVertexPosition(c,xr),n.getVertexPosition(l,yr);const u=up(n,e,t,i,_r,xr,yr,ml);if(u){const d=new C;mn.getBarycoord(ml,_r,xr,yr,d),s&&(u.uv=mn.getInterpolatedAttribute(s,o,c,l,d,new he)),r&&(u.uv1=mn.getInterpolatedAttribute(r,o,c,l,d,new he)),a&&(u.normal=mn.getInterpolatedAttribute(a,o,c,l,d,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new C,materialIndex:0};mn.getNormal(_r,xr,yr,p.normal),u.face=p,u.barycoord=d}return u}class rt extends kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],d=[];let p=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function g(v,m,h,y,x,_,T,R,A,P,M){const b=_/A,w=T/P,D=_/2,O=T/2,F=R/2,V=A+1,N=P+1;let G=0,H=0;const Y=new C;for(let ee=0;ee<N;ee++){const ve=ee*w-O;for(let Re=0;Re<V;Re++){const qe=Re*b-D;Y[v]=qe*y,Y[m]=ve*x,Y[h]=F,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[h]=R>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Re/A),d.push(1-ee/P),G+=1}}for(let ee=0;ee<P;ee++)for(let ve=0;ve<A;ve++){const Re=p+ve+V*ee,qe=p+ve+V*(ee+1),We=p+(ve+1)+V*(ee+1),X=p+(ve+1)+V*ee;c.push(Re,qe,X),c.push(qe,We,X),H+=6}o.addGroup(f,H,M),f+=H,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ls(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=ls(n[t]);for(const s in i)e[s]=i[s]}return e}function dp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ju(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const hp={clone:ls,merge:Xt};var fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Zu extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new C,gl=new he,vl=new he;class tn extends Zu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,gl,vl),t.subVectors(vl,gl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gi=-90,Wi=1;class mp extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Gi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new tn(Gi,Wi,e,t);r.layers=this.layers,this.add(r);const a=new tn(Gi,Wi,e,t);a.layers=this.layers,this.add(a);const o=new tn(Gi,Wi,e,t);o.layers=this.layers,this.add(o);const c=new tn(Gi,Wi,e,t);c.layers=this.layers,this.add(c);const l=new tn(Gi,Wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ju extends jt{constructor(e=[],t=as,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gp extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ju(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Kn});r.uniforms.tEquirect.value=t;const a=new Ke(s,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Sn),new mp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class it extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vp={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Jr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new Jr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _p extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new St,this.environmentIntensity=1,this.environmentRotation=new St,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ha=new C,xp=new C,yp=new Xe;class mi{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ha.subVectors(i,t).cross(xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ha),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||yp.getNormalMatrix(e),s=this.coplanarPoint(Ha).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new la,Mp=new he(.5,.5),wr=new C;class yc{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],p=r[6],f=r[7],g=r[8],v=r[9],m=r[10],h=r[11],y=r[12],x=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,h-g,T-y).normalize(),s[1].setComponents(l+a,f+u,h+g,T+y).normalize(),s[2].setComponents(l+o,f+d,h+v,T+x).normalize(),s[3].setComponents(l-o,f-d,h-v,T-x).normalize(),i)s[4].setComponents(c,p,m,_).normalize(),s[5].setComponents(l-c,f-p,h-m,T-_).normalize();else if(s[4].setComponents(l-c,f-p,h-m,T-_).normalize(),t===wn)s[5].setComponents(l+c,f+p,h+m,T+_).normalize();else if(t===jr)s[5].setComponents(c,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);const t=Mp.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mc extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kr=new C,Qr=new C,_l=new pt,bs=new _c,Er=new la,Va=new C,xl=new C;class bp extends Mt{constructor(e=new kt,t=new Mc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Kr.fromBufferAttribute(t,s-1),Qr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Kr.distanceTo(Qr);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,e.ray.intersectsSphere(Er)===!1)return;_l.copy(s).invert(),bs.copy(e.ray).applyMatrix4(_l);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const h=u.getX(v),y=u.getX(v+1),x=Tr(this,e,bs,c,h,y,v);x&&t.push(x)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),h=Tr(this,e,bs,c,v,m,g-1);h&&t.push(h)}}else{const f=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const h=Tr(this,e,bs,c,v,v+1,v);h&&t.push(h)}if(this.isLineLoop){const v=Tr(this,e,bs,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tr(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(Kr.fromBufferAttribute(o,s),Qr.fromBufferAttribute(o,r),t.distanceSqToSegment(Kr,Qr,Va,xl)>i)return;Va.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Va);if(!(l<e.near||l>e.far))return{distance:l,point:xl.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const yl=new C,Ml=new C;class Ku extends bp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)yl.fromBufferAttribute(t,s),Ml.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yl.distanceTo(Ml);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qu extends jt{constructor(e,t,i=Ei,s,r,a,o=_n,c=_n,l,u=Gs,d=1){if(u!==Gs&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Si extends kt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,d=Math.PI/2*e,p=t,f=2*d+p,g=i*2+r,v=s+1,m=new C,h=new C;for(let y=0;y<=g;y++){let x=0,_=0,T=0,R=0;if(y<=i){const M=y/i,b=M*Math.PI/2;_=-u-e*Math.cos(b),T=e*Math.sin(b),R=-e*Math.cos(b),x=M*d}else if(y<=i+r){const M=(y-i)/r;_=-u+M*t,T=e,R=0,x=d+M*p}else{const M=(y-i-r)/i,b=M*Math.PI/2;_=u+e*Math.sin(b),T=e*Math.cos(b),R=e*Math.sin(b),x=d+p+M*d}const A=Math.max(0,Math.min(1,x/f));let P=0;y===0?P=.5/s:y===g&&(P=-.5/s);for(let M=0;M<=s;M++){const b=M/s,w=b*Math.PI*2,D=Math.sin(w),O=Math.cos(w);h.x=-T*O,h.y=_,h.z=T*D,o.push(h.x,h.y,h.z),m.set(-T*O,R,T*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+P,A)}if(y>0){const M=(y-1)*v;for(let b=0;b<s;b++){const w=M+b,D=M+b+1,O=y*v+b,F=y*v+b+1;a.push(w,D,O),a.push(D,F,O)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Us extends kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new C,u=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){const f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gt extends kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],p=[],f=[];let g=0;const v=[],m=i/2;let h=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(p,3)),this.setAttribute("uv",new Qe(f,2));function y(){const _=new C,T=new C;let R=0;const A=(t-e)/i;for(let P=0;P<=r;P++){const M=[],b=P/r,w=b*(t-e)+e;for(let D=0;D<=s;D++){const O=D/s,F=O*c+o,V=Math.sin(F),N=Math.cos(F);T.x=w*V,T.y=-b*i+m,T.z=w*N,d.push(T.x,T.y,T.z),_.set(V,A,N).normalize(),p.push(_.x,_.y,_.z),f.push(O,1-b),M.push(g++)}v.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){const b=v[M][P],w=v[M+1][P],D=v[M+1][P+1],O=v[M][P+1];(e>0||M!==0)&&(u.push(b,w,O),R+=3),(t>0||M!==r-1)&&(u.push(w,D,O),R+=3)}l.addGroup(h,R,0),h+=R}function x(_){const T=g,R=new he,A=new C;let P=0;const M=_===!0?e:t,b=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*b,0),p.push(0,b,0),f.push(.5,.5),g++;const w=g;for(let D=0;D<=s;D++){const F=D/s*c+o,V=Math.cos(F),N=Math.sin(F);A.x=M*N,A.y=m*b,A.z=M*V,d.push(A.x,A.y,A.z),p.push(0,b,0),R.x=V*.5+.5,R.y=N*.5*b+.5,f.push(R.x,R.y),g++}for(let D=0;D<s;D++){const O=T+D,F=w+D;_===!0?u.push(F,F+1,O):u.push(F+1,F,O),P+=3}l.addGroup(h,P,_===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bc extends Gt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ir extends kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new C,_=new C,T=new C;for(let R=0;R<t.length;R+=3)f(t[R+0],x),f(t[R+1],_),f(t[R+2],T),c(x,_,T,y)}function c(y,x,_,T){const R=T+1,A=[];for(let P=0;P<=R;P++){A[P]=[];const M=y.clone().lerp(_,P/R),b=x.clone().lerp(_,P/R),w=R-P;for(let D=0;D<=w;D++)D===0&&P===R?A[P][D]=M:A[P][D]=M.clone().lerp(b,D/w)}for(let P=0;P<R;P++)for(let M=0;M<2*(R-P)-1;M++){const b=Math.floor(M/2);M%2===0?(p(A[P][b+1]),p(A[P+1][b]),p(A[P][b])):(p(A[P][b+1]),p(A[P+1][b+1]),p(A[P+1][b]))}}function l(y){const x=new C;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function u(){const y=new C;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=m(y)/2/Math.PI+.5,T=h(y)/Math.PI+.5;a.push(_,1-T)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const x=a[y+0],_=a[y+2],T=a[y+4],R=Math.max(x,_,T),A=Math.min(x,_,T);R>.9&&A<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const y=new C,x=new C,_=new C,T=new C,R=new he,A=new he,P=new he;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),R.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),T.copy(y).add(x).add(_).divideScalar(3);const w=m(T);v(R,b+0,y,w),v(A,b+2,x,w),v(P,b+4,_,w)}}function v(y,x,_,T){T<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.vertices,e.indices,e.radius,e.details)}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const u=i[s],p=i[s+1]-u,f=(a-u)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new he:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new C,s=[],r=[],a=[],o=new C,c=new pt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Sc extends Rn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*d+this.aX,l=p*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sp extends Sc{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wc(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let p=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;p*=u,f*=u,s(a,o,p,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ar=new C,Ga=new wc,Wa=new wc,$a=new wc;class wp extends Rn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Ar.subVectors(s[0],s[1]).add(s[0]),l=Ar);const d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ga.initNonuniformCatmullRom(l.x,d.x,p.x,u.x,g,v,m),Wa.initNonuniformCatmullRom(l.y,d.y,p.y,u.y,g,v,m),$a.initNonuniformCatmullRom(l.z,d.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Ga.initCatmullRom(l.x,d.x,p.x,u.x,this.tension),Wa.initCatmullRom(l.y,d.y,p.y,u.y,this.tension),$a.initCatmullRom(l.z,d.z,p.z,u.z,this.tension));return i.set(Ga.calc(c),Wa.calc(c),$a.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bl(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Ep(n,e){const t=1-n;return t*t*e}function Tp(n,e){return 2*(1-n)*n*e}function Ap(n,e){return n*n*e}function Ns(n,e,t,i){return Ep(n,e)+Tp(n,t)+Ap(n,i)}function Rp(n,e){const t=1-n;return t*t*t*e}function Cp(n,e){const t=1-n;return 3*t*t*n*e}function Pp(n,e){return 3*(1-n)*n*n*e}function Lp(n,e){return n*n*n*e}function Fs(n,e,t,i,s){return Rp(n,e)+Cp(n,t)+Pp(n,i)+Lp(n,s)}class ed extends Rn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fs(e,s.x,r.x,a.x,o.x),Fs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ip extends Rn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fs(e,s.x,r.x,a.x,o.x),Fs(e,s.y,r.y,a.y,o.y),Fs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class td extends Rn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dp extends Rn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nd extends Rn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ns(e,s.x,r.x,a.x),Ns(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Up extends Rn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ns(e,s.x,r.x,a.x),Ns(e,s.y,r.y,a.y),Ns(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class id extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(bl(o,c.x,l.x,u.x,d.x),bl(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var Zo=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:wp,CubicBezierCurve:ed,CubicBezierCurve3:Ip,EllipseCurve:Sc,LineCurve:td,LineCurve3:Dp,QuadraticBezierCurve:nd,QuadraticBezierCurve3:Up,SplineCurve:id});class Np extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}}class Sl extends Np{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new td(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new nd(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new ed(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new id(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new Sc(e,t,i,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sd extends Sl{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Sl().fromJSON(s))}return this}}function Fp(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=rd(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Hp(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let u=-1/0,d=-1/0;for(let p=t;p<s;p+=t){const f=n[p],g=n[p+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Xs(r,a,t,o,c,l,0),a}function rd(n,e,t,i,s){let r;if(s===Kp(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=wl(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=wl(a/i|0,n[a],n[a+1],r);return r&&us(r,r.next)&&(Ys(r),r=r.next),r}function Ai(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(us(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Xp(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?zp(n,i,s,r):Op(n)){e.push(c.i,n.i,l.i),Ys(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Bp(Ai(n),e),Xs(n,e,t,i,s,r,2)):a===2&&kp(n,e,t,i,s,r):Xs(Ai(n),e,t,i,s,r,1);break}}}function Op(n){const e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),p=Math.max(s,r,a),f=Math.max(o,c,l);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=f&&As(s,o,r,c,a,l,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zp(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Tt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,p=a.y,f=Math.min(o,c,l),g=Math.min(u,d,p),v=Math.max(o,c,l),m=Math.max(u,d,p),h=Jo(f,g,e,t,i),y=Jo(v,m,e,t,i);let x=n.prevZ,_=n.nextZ;for(;x&&x.z>=h&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&As(o,u,c,d,l,p,x.x,x.y)&&Tt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&As(o,u,c,d,l,p,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=h;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&As(o,u,c,d,l,p,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&As(o,u,c,d,l,p,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Bp(n,e){let t=n;do{const i=t.prev,s=t.next.next;!us(i,s)&&od(i,t,t.next,s)&&qs(i,s)&&qs(s,i)&&(e.push(i.i,t.i,s.i),Ys(t),Ys(t.next),t=n=s),t=t.next}while(t!==n);return Ai(t)}function kp(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jp(a,o)){let c=cd(a,o);a=Ai(a,a.next),c=Ai(c,c.next),Xs(a,e,t,i,s,r,0),Xs(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Hp(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=rd(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Yp(l))}s.sort(Vp);for(let r=0;r<s.length;r++)t=Gp(s[r],t);return t}function Vp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Gp(n,e){const t=Wp(n,e);if(!t)return e;const i=cd(t,n);return Ai(i,i.next),Ai(t,t.next)}function Wp(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(us(n,t))return t;do{if(us(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&ad(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);qs(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&$p(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function $p(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function Xp(n,e,t,i){let s=n;do s.z===0&&(s.z=Jo(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qp(s)}function qp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Jo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Yp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ad(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function As(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ad(n,e,t,i,s,r,a,o)}function jp(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Zp(n,e)&&(qs(n,e)&&qs(e,n)&&Jp(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||us(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function us(n,e){return n.x===e.x&&n.y===e.y}function od(n,e,t,i){const s=Cr(Tt(n,e,t)),r=Cr(Tt(n,e,i)),a=Cr(Tt(t,i,n)),o=Cr(Tt(t,i,e));return!!(s!==r&&a!==o||s===0&&Rr(n,t,e)||r===0&&Rr(n,i,e)||a===0&&Rr(t,n,i)||o===0&&Rr(t,e,i))}function Rr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Cr(n){return n>0?1:n<0?-1:0}function Zp(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&od(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qs(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function Jp(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function cd(n,e){const t=Ko(n.i,n.x,n.y),i=Ko(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function wl(n,e,t,i){const s=Ko(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ys(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ko(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Qp{static triangulate(e,t,i=2){return Fp(e,t,i)}}class Ji{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Ji.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];El(e),Tl(i,e);let a=e.length;t.forEach(El);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Tl(i,t[c]);const o=Qp.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function El(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ec extends kt{constructor(e=new sd([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:em;let x,_=!1,T,R,A,P;h&&(x=h.getSpacedPoints(u),_=!0,p=!1,T=h.computeFrenetFrames(u,!1),R=new C,A=new C,P=new C),p||(m=0,f=0,g=0,v=0);const M=o.extractPoints(l);let b=M.shape;const w=M.holes;if(!Ji.isClockWise(b)){b=b.reverse();for(let Z=0,J=w.length;Z<J;Z++){const te=w[Z];Ji.isClockWise(te)&&(w[Z]=te.reverse())}}function O(Z){const te=10000000000000001e-36;let K=Z[0];for(let de=1;de<=Z.length;de++){const ie=de%Z.length,fe=Z[ie],Ve=fe.x-K.x,He=fe.y-K.y,L=Ve*Ve+He*He,S=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(K.x),Math.abs(K.y)),k=te*S*S;if(L<=k){Z.splice(ie,1),de--;continue}K=fe}}O(b),w.forEach(O);const F=w.length,V=b;for(let Z=0;Z<F;Z++){const J=w[Z];b=b.concat(J)}function N(Z,J,te){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(J,te)}const G=b.length;function H(Z,J,te){let K,de,ie;const fe=Z.x-J.x,Ve=Z.y-J.y,He=te.x-Z.x,L=te.y-Z.y,S=fe*fe+Ve*Ve,k=fe*L-Ve*He;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(S),ne=Math.sqrt(He*He+L*L),j=J.x-Ve/q,Ce=J.y+fe/q,ue=te.x-L/ne,Ee=te.y+He/ne,Te=((ue-j)*L-(Ee-Ce)*He)/(fe*L-Ve*He);K=j+fe*Te-Z.x,de=Ce+Ve*Te-Z.y;const re=K*K+de*de;if(re<=2)return new he(K,de);ie=Math.sqrt(re/2)}else{let q=!1;fe>Number.EPSILON?He>Number.EPSILON&&(q=!0):fe<-Number.EPSILON?He<-Number.EPSILON&&(q=!0):Math.sign(Ve)===Math.sign(L)&&(q=!0),q?(K=-Ve,de=fe,ie=Math.sqrt(S)):(K=fe,de=Ve,ie=Math.sqrt(S/2))}return new he(K/ie,de/ie)}const Y=[];for(let Z=0,J=V.length,te=J-1,K=Z+1;Z<J;Z++,te++,K++)te===J&&(te=0),K===J&&(K=0),Y[Z]=H(V[Z],V[te],V[K]);const ee=[];let ve,Re=Y.concat();for(let Z=0,J=F;Z<J;Z++){const te=w[Z];ve=[];for(let K=0,de=te.length,ie=de-1,fe=K+1;K<de;K++,ie++,fe++)ie===de&&(ie=0),fe===de&&(fe=0),ve[K]=H(te[K],te[ie],te[fe]);ee.push(ve),Re=Re.concat(ve)}let qe;if(m===0)qe=Ji.triangulateShape(V,w);else{const Z=[],J=[];for(let te=0;te<m;te++){const K=te/m,de=f*Math.cos(K*Math.PI/2),ie=g*Math.sin(K*Math.PI/2)+v;for(let fe=0,Ve=V.length;fe<Ve;fe++){const He=N(V[fe],Y[fe],ie);Se(He.x,He.y,-de),K===0&&Z.push(He)}for(let fe=0,Ve=F;fe<Ve;fe++){const He=w[fe];ve=ee[fe];const L=[];for(let S=0,k=He.length;S<k;S++){const q=N(He[S],ve[S],ie);Se(q.x,q.y,-de),K===0&&L.push(q)}K===0&&J.push(L)}}qe=Ji.triangulateShape(Z,J)}const We=qe.length,X=g+v;for(let Z=0;Z<G;Z++){const J=p?N(b[Z],Re[Z],X):b[Z];_?(A.copy(T.normals[0]).multiplyScalar(J.x),R.copy(T.binormals[0]).multiplyScalar(J.y),P.copy(x[0]).add(A).add(R),Se(P.x,P.y,P.z)):Se(J.x,J.y,0)}for(let Z=1;Z<=u;Z++)for(let J=0;J<G;J++){const te=p?N(b[J],Re[J],X):b[J];_?(A.copy(T.normals[Z]).multiplyScalar(te.x),R.copy(T.binormals[Z]).multiplyScalar(te.y),P.copy(x[Z]).add(A).add(R),Se(P.x,P.y,P.z)):Se(te.x,te.y,d/u*Z)}for(let Z=m-1;Z>=0;Z--){const J=Z/m,te=f*Math.cos(J*Math.PI/2),K=g*Math.sin(J*Math.PI/2)+v;for(let de=0,ie=V.length;de<ie;de++){const fe=N(V[de],Y[de],K);Se(fe.x,fe.y,d+te)}for(let de=0,ie=w.length;de<ie;de++){const fe=w[de];ve=ee[de];for(let Ve=0,He=fe.length;Ve<He;Ve++){const L=N(fe[Ve],ve[Ve],K);_?Se(L.x,L.y+x[u-1].y,x[u-1].x+te):Se(L.x,L.y,d+te)}}}le(),se();function le(){const Z=s.length/3;if(p){let J=0,te=G*J;for(let K=0;K<We;K++){const de=qe[K];Ue(de[2]+te,de[1]+te,de[0]+te)}J=u+m*2,te=G*J;for(let K=0;K<We;K++){const de=qe[K];Ue(de[0]+te,de[1]+te,de[2]+te)}}else{for(let J=0;J<We;J++){const te=qe[J];Ue(te[2],te[1],te[0])}for(let J=0;J<We;J++){const te=qe[J];Ue(te[0]+G*u,te[1]+G*u,te[2]+G*u)}}i.addGroup(Z,s.length/3-Z,0)}function se(){const Z=s.length/3;let J=0;Le(V,J),J+=V.length;for(let te=0,K=w.length;te<K;te++){const de=w[te];Le(de,J),J+=de.length}i.addGroup(Z,s.length/3-Z,1)}function Le(Z,J){let te=Z.length;for(;--te>=0;){const K=te;let de=te-1;de<0&&(de=Z.length-1);for(let ie=0,fe=u+m*2;ie<fe;ie++){const Ve=G*ie,He=G*(ie+1),L=J+K+Ve,S=J+de+Ve,k=J+de+He,q=J+K+He;_t(L,S,k,q)}}}function Se(Z,J,te){c.push(Z),c.push(J),c.push(te)}function Ue(Z,J,te){ke(Z),ke(J),ke(te);const K=s.length/3,de=y.generateTopUV(i,s,K-3,K-2,K-1);I(de[0]),I(de[1]),I(de[2])}function _t(Z,J,te,K){ke(Z),ke(J),ke(K),ke(J),ke(te),ke(K);const de=s.length/3,ie=y.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);I(ie[0]),I(ie[1]),I(ie[3]),I(ie[1]),I(ie[2]),I(ie[3])}function ke(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function I(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return tm(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zo[s.type]().fromJSON(s)),new Ec(i,e.options)}}const em={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new he(r,a),new he(o,c),new he(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],p=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(p,1-g),new he(v,1-h)]:[new he(o,1-c),new he(u,1-d),new he(f,1-g),new he(m,1-h)]}};function tm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ri extends ir{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ri(e.radius,e.detail)}}class Tc extends ir{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tc(e.radius,e.detail)}}class wi extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,p=t/c,f=[],g=[],v=[],m=[];for(let h=0;h<u;h++){const y=h*p-a;for(let x=0;x<l;x++){const _=x*d-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){const x=y+l*h,_=y+l*(h+1),T=y+1+l*(h+1),R=y+1+l*h;f.push(x,_,R),f.push(_,T,R)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ua extends kt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let d=e;const p=(t-e)/s,f=new C,g=new he;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const h=r+m/i*a;f.x=d*Math.cos(h),f.y=d*Math.sin(h),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=p}for(let v=0;v<s;v++){const m=v*(i+1);for(let h=0;h<i;h++){const y=h+m,x=y,_=y+i+1,T=y+i+2,R=y+1;o.push(x,_,R),o.push(_,T,R)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Bn extends kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new C,p=new C,f=[],g=[],v=[],m=[];for(let h=0;h<=i;h++){const y=[],x=h/i;let _=0;h===0&&a===0?_=.5/t:h===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){const R=T/t;d.x=-e*Math.cos(s+R*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(s+R*r)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),m.push(R+_,1-x),y.push(l++)}u.push(y)}for(let h=0;h<i;h++)for(let y=0;y<t;y++){const x=u[h][y+1],_=u[h][y],T=u[h+1][y],R=u[h+1][y+1];(h!==0||a>0)&&f.push(x,_,R),(h!==i-1||c<Math.PI)&&f.push(_,T,R)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ac extends ir{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ac(e.radius,e.detail)}}class ei extends kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],u=new C,d=new C,p=new C;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,h=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(v,m,y),a.push(m,h,y)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class tt extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new St,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nm extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class im extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Rc extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ld extends Rc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Xa=new pt,Al=new C,Rl=new C;class ud{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Al.setFromMatrixPosition(e.matrixWorld),t.position.copy(Al),Rl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rl),t.updateMatrixWorld(),Xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cl=new pt,Ss=new C,qa=new C;class sm extends ud{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ss.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ss),qa.copy(i.position),qa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(qa),i.updateMatrixWorld(),s.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Cl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,i.coordinateSystem,i.reversedDepth)}}class Ya extends Rc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new sm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class dd extends Zu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class rm extends ud{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hd extends Rc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new rm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class am extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class om{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Pl=new pt;class cm{constructor(e,t,i=0,s=1/0){this.ray=new _c(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pl),this}intersectObject(e,t=!0,i=[]){return Qo(e,this,i,t),i.sort(Ll),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Qo(e[s],this,i,t);return i.sort(Ll),i}}function Ll(n,e){return n.distance-e.distance}function Qo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Qo(r[a],e,t,!0)}}class lm extends Ku{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new kt;r.setIndex(new xn(i,1)),r.setAttribute("position",new Qe(s,3)),super(r,new Mc({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class um extends Ku{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new kt;s.setAttribute("position",new Qe(t,3)),s.setAttribute("color",new Qe(i,3));const r=new Mc({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new Ze,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function Il(n,e,t,i){const s=dm(i);switch(t){case Ou:return n*e;case Bu:return n*e/s.components*s.byteLength;case fc:return n*e/s.components*s.byteLength;case ku:return n*e*2/s.components*s.byteLength;case pc:return n*e*2/s.components*s.byteLength;case zu:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case mc:return n*e*4/s.components*s.byteLength;case Dr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Fr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ao:return Math.max(n,16)*Math.max(e,8)/4;case wo:case To:return Math.max(n,8)*Math.max(e,8)/2;case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Or:case $o:case Xo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hu:case qo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yo:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dm(n){switch(n){case Tn:case Uu:return{byteLength:1,components:1};case Hs:case Nu:case nr:return{byteLength:2,components:1};case dc:case hc:return{byteLength:2,components:4};case Ei:case uc:case kn:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);function fd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hm(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){const g=d[p],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,d[p]=v)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:vm,alphatest_pars_fragment:_m,aomap_fragment:xm,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Im,color_pars_fragment:Dm,color_pars_vertex:Um,color_vertex:Nm,common:Fm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:zm,displacementmap_pars_vertex:Bm,displacementmap_vertex:km,emissivemap_fragment:Hm,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Wm,envmap_fragment:$m,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:r0,envmap_vertex:jm,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:c0,lights_phong_pars_fragment:l0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:h0,lights_fragment_maps:f0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:_0,map_fragment:x0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:L0,normal_pars_fragment:I0,normal_pars_vertex:D0,normal_vertex:U0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:B0,opaque_fragment:k0,packing:H0,premultiplied_alpha_fragment:V0,project_vertex:G0,dithering_fragment:W0,dithering_pars_fragment:$0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:j0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:K0,skinning_pars_vertex:Q0,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:ug,worldpos_vertex:dg,background_vert:hg,background_frag:fg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:vg,depth_vert:_g,depth_frag:xg,distanceRGBA_vert:yg,distanceRGBA_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Eg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Ig,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:zg,meshtoon_frag:Bg,points_vert:kg,points_frag:Hg,shadow_vert:Vg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:$g},ge={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},bn={basic:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Xt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Xt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Xt([ge.points,ge.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Xt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Xt([ge.common,ge.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Xt([ge.sprite,ge.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Xt([ge.common,ge.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Xt([ge.lights,ge.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};bn.physical={uniforms:Xt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Pr={r:0,b:0,g:0},di=new St,Xg=new pt;function qg(n,e,t,i,s,r,a){const o=new Ze(0);let c=r===!0?0:1,l,u,d=null,p=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const T=g(x);T===null?h(o,c):T&&T.isColor&&(h(T,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===ca)?(u===void 0&&(u=new Ke(new rt(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:ls(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),di.copy(_.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(di)),u.material.toneMapped=at.getTransfer(T.colorSpace)!==dt,(d!==T||p!==T.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,p=T.version,f=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ke(new wi(2,2),new ii({name:"BackgroundMaterial",uniforms:ls(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=at.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||p!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,p=T.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function h(x,_){x.getRGB(Pr,ju(n)),i.buffers.color.setClear(Pr.r,Pr.g,Pr.b,_,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,h(o,c)},render:v,addToRenderList:m,dispose:y}}function Yg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(b,w,D,O,F){let V=!1;const N=d(O,D,w);r!==N&&(r=N,l(r.object)),V=f(b,O,D,F),V&&g(b,O,D,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(b,w,D,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,w,D){const O=D.wireframe===!0;let F=i[b.id];F===void 0&&(F={},i[b.id]=F);let V=F[w.id];V===void 0&&(V={},F[w.id]=V);let N=V[O];return N===void 0&&(N=p(c()),V[O]=N),N}function p(b){const w=[],D=[],O=[];for(let F=0;F<t;F++)w[F]=0,D[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,w,D,O){const F=r.attributes,V=w.attributes;let N=0;const G=D.getAttributes();for(const H in G)if(G[H].location>=0){const ee=F[H];let ve=V[H];if(ve===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),ee===void 0||ee.attribute!==ve||ve&&ee.data!==ve.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(b,w,D,O){const F={},V=w.attributes;let N=0;const G=D.getAttributes();for(const H in G)if(G[H].location>=0){let ee=V[H];ee===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor));const ve={};ve.attribute=ee,ee&&ee.data&&(ve.data=ee.data),F[H]=ve,N++}r.attributes=F,r.attributesNum=N,r.index=O}function v(){const b=r.newAttributes;for(let w=0,D=b.length;w<D;w++)b[w]=0}function m(b){h(b,0)}function h(b,w){const D=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;D[b]=1,O[b]===0&&(n.enableVertexAttribArray(b),O[b]=1),F[b]!==w&&(n.vertexAttribDivisor(b,w),F[b]=w)}function y(){const b=r.newAttributes,w=r.enabledAttributes;for(let D=0,O=w.length;D<O;D++)w[D]!==b[D]&&(n.disableVertexAttribArray(D),w[D]=0)}function x(b,w,D,O,F,V,N){N===!0?n.vertexAttribIPointer(b,w,D,F,V):n.vertexAttribPointer(b,w,D,O,F,V)}function _(b,w,D,O){v();const F=O.attributes,V=D.getAttributes(),N=w.defaultAttributeValues;for(const G in V){const H=V[G];if(H.location>=0){let Y=F[G];if(Y===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){const ee=Y.normalized,ve=Y.itemSize,Re=e.get(Y);if(Re===void 0)continue;const qe=Re.buffer,We=Re.type,X=Re.bytesPerElement,le=We===n.INT||We===n.UNSIGNED_INT||Y.gpuType===uc;if(Y.isInterleavedBufferAttribute){const se=Y.data,Le=se.stride,Se=Y.offset;if(se.isInstancedInterleavedBuffer){for(let Ue=0;Ue<H.locationSize;Ue++)h(H.location+Ue,se.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)m(H.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let Ue=0;Ue<H.locationSize;Ue++)x(H.location+Ue,ve/H.locationSize,We,ee,Le*X,(Se+ve/H.locationSize*Ue)*X,le)}else{if(Y.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)h(H.location+se,Y.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let se=0;se<H.locationSize;se++)x(H.location+se,ve/H.locationSize,We,ee,ve*X,ve/H.locationSize*se*X,le)}}else if(N!==void 0){const ee=N[G];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(H.location,ee);break;case 3:n.vertexAttrib3fv(H.location,ee);break;case 4:n.vertexAttrib4fv(H.location,ee);break;default:n.vertexAttrib1fv(H.location,ee)}}}}y()}function T(){P();for(const b in i){const w=i[b];for(const D in w){const O=w[D];for(const F in O)u(O[F].object),delete O[F];delete w[D]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;const w=i[b.id];for(const D in w){const O=w[D];for(const F in O)u(O[F].object),delete O[F];delete w[D]}delete i[b.id]}function A(b){for(const w in i){const D=i[w];if(D[b.id]===void 0)continue;const O=D[b.id];for(const F in O)u(O[F].object),delete O[F];delete D[b.id]}}function P(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function jg(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,p){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*p[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Zg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==gn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Tn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!P)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:R}}function Jg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new mi,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||i!==0||s;return s=p,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:i,x=y*4;let _=h.clippingState||null;c.value=_,_=u(g,p,x,f);for(let T=0;T!==x;++T)_[T]=t[T];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const h=f+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(d[x]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Kg(n){let e=new WeakMap;function t(a,o){return o===yo?a.mapping=as:o===Mo&&(a.mapping=os),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===yo||o===Mo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new gp(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Ki=4,Dl=[.125,.215,.35,.446,.526,.582],_i=20,ja=new dd,Ul=new Ze;let Za=null,Ja=0,Ka=0,Qa=!1;const gi=(1+Math.sqrt(5))/2,$i=1/gi,Nl=[new C(-gi,$i,0),new C(gi,$i,0),new C(-$i,0,gi),new C($i,0,gi),new C(0,gi,-$i),new C(0,gi,$i),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Qg=new C;class Fl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Qg}=r;Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Ja,Ka),this._renderer.xr.enabled=Qa,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:nr,format:gn,colorSpace:cs,depthBuffer:!1},s=Ol(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(r)),this._blurMaterial=tv(r,e,t)}return s}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,i,s,r){const c=new tn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Ul),d.toneMapping=Qn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const v=new Rt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new Ke(new rt,v);let h=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,h=!0):(v.color.copy(Ul),h=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const T=this._cubeSize;Lr(s,_*T,x>2?T:0,T,T),d.setRenderTarget(s),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===as||e.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Lr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ja)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nl[(s-r-1)%Nl.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ke(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_i-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):_i;m>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);const h=[];let y=0;for(let A=0;A<_i;++A){const P=A/v,M=Math.exp(-P*P/2);h.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<h.length;A++)h[A]=h[A]/y;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-i;const _=this._sizeLods[s],T=3*_*(s>x-Ki?s-x+Ki:0),R=4*(this._cubeSize-_);Lr(t,T,R,3*_,2*_),c.setRenderTarget(t),c.render(d,ja)}}function ev(n){const e=[],t=[],i=[];let s=n;const r=n-Ki+1+Dl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Ki?c=Dl[a-n+Ki-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,m=2,h=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(h*g*f);for(let R=0;R<f;R++){const A=R%3*2/3-1,P=R>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(M,v*g*R),x.set(p,m*g*R);const b=[R,R,R,R,R,R];_.set(b,h*g*R)}const T=new kt;T.setAttribute("position",new xn(y,v)),T.setAttribute("uv",new xn(x,m)),T.setAttribute("faceIndex",new xn(_,h)),e.push(T),s>Ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ol(n,e,t){const i=new Ti(n,e,t);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tv(n,e,t){const i=new Float32Array(_i),s=new C(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function zl(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Bl(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function nv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===yo||c===Mo,u=c===as||c===os;if(l||u){let d=e.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Fl(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Fl(n)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function iv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&es("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sv(n,e,t,i){const s={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];const f=r.get(p);f&&(e.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(d){const p=d.attributes;for(const f in p)e.update(p[f],n.ARRAY_BUFFER)}function l(d){const p=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const T=y[x+0],R=y[x+1],A=y[x+2];p.push(T,R,R,A,A,T)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const T=x+0,R=x+1,A=x+2;p.push(T,R,R,A,A,T)}}else return;const m=new(Wu(p)?Yu:qu)(p,1);m.version=v;const h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){const p=r.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function rv(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,p*a,g),t.update(f,i,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];t.update(m,i,1)}function d(p,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)l(p[h]/a,f[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,v,0,g);let h=0;for(let y=0;y<g;y++)h+=f[y]*v[y];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function av(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ov(n,e,t){const i=new WeakMap,s=new ft;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==d){let b=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var f=b;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let T=o.attributes.position.count*_,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*R*4*d),P=new $u(A,T,R,d);P.type=kn,P.needsUpdate=!0;const M=_*4;for(let w=0;w<d;w++){const D=h[w],O=y[w],F=x[w],V=T*R*4*w;for(let N=0;N<D.count;N++){const G=N*M;g===!0&&(s.fromBufferAttribute(D,N),A[V+G+0]=s.x,A[V+G+1]=s.y,A[V+G+2]=s.z,A[V+G+3]=0),v===!0&&(s.fromBufferAttribute(O,N),A[V+G+4]=s.x,A[V+G+5]=s.y,A[V+G+6]=s.z,A[V+G+7]=0),m===!0&&(s.fromBufferAttribute(F,N),A[V+G+8]=s.x,A[V+G+9]=s.y,A[V+G+10]=s.z,A[V+G+11]=F.itemSize===4?s.w:1)}}p={count:d,texture:P,size:new he(T,R)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function cv(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const pd=new jt,kl=new Qu(1,1),md=new $u,gd=new Qf,vd=new Ju,Hl=[],Vl=[],Gl=new Float32Array(16),Wl=new Float32Array(9),$l=new Float32Array(4);function ms(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Hl[s];if(r===void 0&&(r=new Float32Array(s),Hl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function da(n,e){let t=Vl[e];t===void 0&&(t=new Int32Array(e),Vl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function fv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;$l.set(i),n.uniformMatrix2fv(this.addr,!1,$l),Ot(t,i)}}function pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Wl.set(i),n.uniformMatrix3fv(this.addr,!1,Wl),Ot(t,i)}}function mv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Gl.set(i),n.uniformMatrix4fv(this.addr,!1,Gl),Ot(t,i)}}function gv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function _v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function yv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function wv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kl.compareFunction=Gu,r=kl):r=pd,t.setTexture2D(e||r,s)}function Ev(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gd,s)}function Tv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||vd,s)}function Av(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||md,s)}function Rv(n){switch(n){case 5126:return lv;case 35664:return uv;case 35665:return dv;case 35666:return hv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return xv;case 5125:return yv;case 36294:return Mv;case 36295:return bv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}function Cv(n,e){n.uniform1fv(this.addr,e)}function Pv(n,e){const t=ms(e,this.size,2);n.uniform2fv(this.addr,t)}function Lv(n,e){const t=ms(e,this.size,3);n.uniform3fv(this.addr,t)}function Iv(n,e){const t=ms(e,this.size,4);n.uniform4fv(this.addr,t)}function Dv(n,e){const t=ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Uv(n,e){const t=ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nv(n,e){const t=ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fv(n,e){n.uniform1iv(this.addr,e)}function Ov(n,e){n.uniform2iv(this.addr,e)}function zv(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function kv(n,e){n.uniform1uiv(this.addr,e)}function Hv(n,e){n.uniform2uiv(this.addr,e)}function Vv(n,e){n.uniform3uiv(this.addr,e)}function Gv(n,e){n.uniform4uiv(this.addr,e)}function Wv(n,e,t){const i=this.cache,s=e.length,r=da(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||pd,r[a])}function $v(n,e,t){const i=this.cache,s=e.length,r=da(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gd,r[a])}function Xv(n,e,t){const i=this.cache,s=e.length,r=da(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||vd,r[a])}function qv(n,e,t){const i=this.cache,s=e.length,r=da(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||md,r[a])}function Yv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Lv;case 35666:return Iv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return zv;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return Hv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}class jv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}}class Zv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}}class Jv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const eo=/(\w+)(\])?(\[|\.)?/g;function Xl(n,e){n.seq.push(e),n.map[e.id]=e}function Kv(n,e,t){const i=n.name,s=i.length;for(eo.lastIndex=0;;){const r=eo.exec(i),a=eo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xl(t,l===void 0?new jv(o,n,e):new Zv(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Jv(o),Xl(t,d)),t=d}}}class zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Kv(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function ql(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Qv=37297;let e_=0;function t_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Yl=new Xe;function n_(n){at._getMatrix(Yl,at.workingColorSpace,n);const e=`mat3( ${Yl.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Yr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+t_(n.getShaderSource(e),o)}else return r}function i_(n,e){const t=n_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s_(n,e){let t;switch(e){case hf:t="Linear";break;case ff:t="Reinhard";break;case pf:t="Cineon";break;case mf:t="ACESFilmic";break;case vf:t="AgX";break;case _f:t="Neutral";break;case gf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new C;function r_(){at.getLuminanceCoefficients(Ir);const n=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function o_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function c_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rs(n){return n!==""}function Zl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(n){return n.replace(l_,d_)}const u_=new Map;function d_(n,e){let t=Ye[e];if(t===void 0){const i=u_.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ec(t)}const h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(n){return n.replace(h_,f_)}function f_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function p_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function m_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===os&&(e="ENVMAP_MODE_REFRACTION"),e}function v_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Iu:e="ENVMAP_BLENDING_MULTIPLY";break;case uf:e="ENVMAP_BLENDING_MIX";break;case df:e="ENVMAP_BLENDING_ADD";break}return e}function __(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function x_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=p_(t),l=m_(t),u=g_(t),d=v_(t),p=__(t),f=a_(t),g=o_(r),v=s.createProgram();let m,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),h.length>0&&(h+=`
`)):(m=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),h=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Qn?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),a=ec(a),a=Zl(a,t),a=Jl(a,t),o=ec(o),o=Zl(o,t),o=Jl(o,t),a=Kl(a),o=Kl(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=y+m+a,_=y+h+o,T=ql(s,s.VERTEX_SHADER,x),R=ql(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(w){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(R)||"",V=D.trim(),N=O.trim(),G=F.trim();let H=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,R);else{const ee=jl(s,T,"vertex"),ve=jl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+V+`
`+ee+`
`+ve)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(N===""||G==="")&&(Y=!1);Y&&(w.diagnostics={runnable:H,programLog:V,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:h}})}s.deleteShader(T),s.deleteShader(R),P=new zr(s,v),M=c_(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Qv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=R,this}let y_=0;class M_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new b_(e),t.set(e,i)),i}}class b_{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}}function S_(n,e,t,i,s,r,a){const o=new xc,c=new M_,l=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,w,D,O){const F=D.fog,V=O.geometry,N=M.isMeshStandardMaterial?D.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),H=G&&G.mapping===ca?G.image.height:null,Y=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ve=ee!==void 0?ee.length:0;let Re=0;V.morphAttributes.position!==void 0&&(Re=1),V.morphAttributes.normal!==void 0&&(Re=2),V.morphAttributes.color!==void 0&&(Re=3);let qe,We,X,le;if(Y){const ot=bn[Y];qe=ot.vertexShader,We=ot.fragmentShader}else qe=M.vertexShader,We=M.fragmentShader,c.update(M),X=c.getVertexShaderID(M),le=c.getFragmentShaderID(M);const se=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),Se=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,_t=!!M.map,ke=!!M.matcap,I=!!G,Z=!!M.aoMap,J=!!M.lightMap,te=!!M.bumpMap,K=!!M.normalMap,de=!!M.displacementMap,ie=!!M.emissiveMap,fe=!!M.metalnessMap,Ve=!!M.roughnessMap,He=M.anisotropy>0,L=M.clearcoat>0,S=M.dispersion>0,k=M.iridescence>0,q=M.sheen>0,ne=M.transmission>0,j=He&&!!M.anisotropyMap,Ce=L&&!!M.clearcoatMap,ue=L&&!!M.clearcoatNormalMap,Ee=L&&!!M.clearcoatRoughnessMap,Te=k&&!!M.iridescenceMap,re=k&&!!M.iridescenceThicknessMap,ye=q&&!!M.sheenColorMap,Fe=q&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,_e=!!M.specularColorMap,$e=!!M.specularIntensityMap,U=ne&&!!M.transmissionMap,ce=ne&&!!M.thicknessMap,pe=!!M.gradientMap,be=!!M.alphaMap,ae=M.alphaTest>0,Q=!!M.alphaHash,Ae=!!M.extensions;let Ge=Qn;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ge=n.toneMapping);const vt={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:qe,fragmentShader:We,defines:M.defines,customVertexShaderID:X,customFragmentShaderID:le,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:Se,instancingColor:Se&&O.instanceColor!==null,instancingMorph:Se&&O.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:cs,alphaToCoverage:!!M.alphaToCoverage,map:_t,matcap:ke,envMap:I,envMapMode:I&&G.mapping,envMapCubeUVHeight:H,aoMap:Z,lightMap:J,bumpMap:te,normalMap:K,displacementMap:p&&de,emissiveMap:ie,normalMapObjectSpace:K&&M.normalMapType===bf,normalMapTangentSpace:K&&M.normalMapType===Vu,metalnessMap:fe,roughnessMap:Ve,anisotropy:He,anisotropyMap:j,clearcoat:L,clearcoatMap:Ce,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ee,dispersion:S,iridescence:k,iridescenceMap:Te,iridescenceThicknessMap:re,sheen:q,sheenColorMap:ye,sheenRoughnessMap:Fe,specularMap:Pe,specularColorMap:_e,specularIntensityMap:$e,transmission:ne,transmissionMap:U,thicknessMap:ce,gradientMap:pe,opaque:M.transparent===!1&&M.blending===Qi&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:ae,alphaHash:Q,combine:M.combine,mapUv:_t&&v(M.map.channel),aoMapUv:Z&&v(M.aoMap.channel),lightMapUv:J&&v(M.lightMap.channel),bumpMapUv:te&&v(M.bumpMap.channel),normalMapUv:K&&v(M.normalMap.channel),displacementMapUv:de&&v(M.displacementMap.channel),emissiveMapUv:ie&&v(M.emissiveMap.channel),metalnessMapUv:fe&&v(M.metalnessMap.channel),roughnessMapUv:Ve&&v(M.roughnessMap.channel),anisotropyMapUv:j&&v(M.anisotropyMap.channel),clearcoatMapUv:Ce&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(M.sheenRoughnessMap.channel),specularMapUv:Pe&&v(M.specularMap.channel),specularColorMapUv:_e&&v(M.specularColorMap.channel),specularIntensityMapUv:$e&&v(M.specularIntensityMap.channel),transmissionMapUv:U&&v(M.transmissionMap.channel),thicknessMapUv:ce&&v(M.thicknessMap.channel),alphaMapUv:be&&v(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(K||He),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(_t||be),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:_t&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pn,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function h(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const w in M.defines)b.push(w),b.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(y(b,M),x(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const b=g[M.type];let w;if(b){const D=bn[b];w=hp.clone(D.uniforms)}else w=M.uniforms;return w}function T(M,b){let w;for(let D=0,O=u.length;D<O;D++){const F=u[D];if(F.cacheKey===b){w=F,++w.usedTimes;break}}return w===void 0&&(w=new x_(n,b,M,r),u.push(w)),w}function R(M){if(--M.usedTimes===0){const b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:T,releaseProgram:R,releaseShaderCache:A,programs:u,dispose:P}}function w_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function E_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function eu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,p,f,g,v,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=m),e++,h}function o(d,p,f,g,v,m){const h=a(d,p,f,g,v,m);f.transmission>0?i.push(h):f.transparent===!0?s.push(h):t.push(h)}function c(d,p,f,g,v,m){const h=a(d,p,f,g,v,m);f.transmission>0?i.unshift(h):f.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,p){t.length>1&&t.sort(d||E_),i.length>1&&i.sort(p||eu),s.length>1&&s.sort(p||eu)}function u(){for(let d=e,p=n.length;d<p;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function T_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new tu,n.set(i,[a])):s>=r.length?(a=new tu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function A_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ze};break;case"SpotLight":t={position:new C,direction:new C,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function R_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let C_=0;function P_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L_(n){const e=new A_,t=R_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);const s=new C,r=new pt,a=new pt;function o(l){let u=0,d=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,h=0,y=0,x=0,_=0,T=0,R=0,A=0;l.sort(P_);for(let M=0,b=l.length;M<b;M++){const w=l[M],D=w.color,O=w.intensity,F=w.distance,V=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=D.r*O,d+=D.g*O,p+=D.b*O;else if(w.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(w.sh.coefficients[N],O);A++}else if(w.isDirectionalLight){const N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const G=w.shadow,H=t.get(w);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=w.shadow.matrix,y++}i.directional[f]=N,f++}else if(w.isSpotLight){const N=e.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(D).multiplyScalar(O),N.distance=F,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,i.spot[v]=N;const G=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,G.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[v]=G.matrix,w.castShadow){const H=t.get(w);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=V,_++}v++}else if(w.isRectAreaLight){const N=e.get(w);N.color.copy(D).multiplyScalar(O),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=N,m++}else if(w.isPointLight){const N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){const G=w.shadow,H=t.get(w);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=w.shadow.matrix,x++}i.point[g]=N,g++}else if(w.isHemisphereLight){const N=e.get(w);N.skyColor.copy(w.color).multiplyScalar(O),N.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[h]=N,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==h||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=h,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=A,i.version=C_++)}function c(l,u){let d=0,p=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let h=0,y=l.length;h<y;h++){const x=l[h];if(x.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=i.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function nu(n){const e=new L_(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function I_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new nu(n),e.set(s,[o])):r>=a.length?(o=new nu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`;function N_(n,e,t){let i=new yc;const s=new he,r=new he,a=new ft,o=new nm({depthPacking:Mf}),c=new im,l={},u=t.maxTextureSize,d={[ni]:Yt,[Yt]:ni,[pn]:pn},p=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:D_,fragmentShader:U_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new kt;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ke(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let h=this.type;this.render=function(R,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const M=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Kn),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=h!==zn&&this.type===zn,F=h===zn&&this.type!==zn;for(let V=0,N=R.length;V<N;V++){const G=R[V],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const Y=H.getFrameExtents();if(s.multiply(Y),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,H.mapSize.y=r.y)),H.map===null||O===!0||F===!0){const ve=this.type!==zn?{minFilter:_n,magFilter:_n}:{};H.map!==null&&H.map.dispose(),H.map=new Ti(s.x,s.y,ve),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ee=H.getViewportCount();for(let ve=0;ve<ee;ve++){const Re=H.getViewport(ve);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),D.viewport(a),H.updateMatrices(G,ve),i=H.getFrustum(),_(A,P,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===zn&&y(H,P),H.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,w)};function y(R,A){const P=e.update(v);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ti(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,P,p,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,P,f,v,null)}function x(R,A,P,M){let b=null;const w=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)b=w;else if(b=P.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const D=b.uuid,O=A.uuid;let F=l[D];F===void 0&&(F={},l[D]=F);let V=F[O];V===void 0&&(V=b.clone(),F[O]=V,A.addEventListener("dispose",T)),b=V}if(b.visible=A.visible,b.wireframe=A.wireframe,M===zn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=n.properties.get(b);D.light=P}return b}function _(R,A,P,M,b){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===zn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const O=e.update(R),F=R.material;if(Array.isArray(F)){const V=O.groups;for(let N=0,G=V.length;N<G;N++){const H=V[N],Y=F[H.materialIndex];if(Y&&Y.visible){const ee=x(R,Y,M,b);R.onBeforeShadow(n,R,A,P,O,ee,H),n.renderBufferDirect(P,null,O,ee,R,H),R.onAfterShadow(n,R,A,P,O,ee,H)}}}else if(F.visible){const V=x(R,F,M,b);R.onBeforeShadow(n,R,A,P,O,V,null),n.renderBufferDirect(P,null,O,V,R,null),R.onAfterShadow(n,R,A,P,O,V,null)}}const D=R.children;for(let O=0,F=D.length;O<F;O++)_(D[O],A,P,M,b)}function T(R){R.target.removeEventListener("dispose",T);for(const P in l){const M=l[P],b=R.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const F_={[fo]:po,[mo]:_o,[go]:xo,[rs]:vo,[po]:fo,[_o]:mo,[xo]:go,[vo]:rs};function O_(n,e){function t(){let U=!1;const ce=new ft;let pe=null;const be=new ft(0,0,0,0);return{setMask:function(ae){pe!==ae&&!U&&(n.colorMask(ae,ae,ae,ae),pe=ae)},setLocked:function(ae){U=ae},setClear:function(ae,Q,Ae,Ge,vt){vt===!0&&(ae*=Ge,Q*=Ge,Ae*=Ge),ce.set(ae,Q,Ae,Ge),be.equals(ce)===!1&&(n.clearColor(ae,Q,Ae,Ge),be.copy(ce))},reset:function(){U=!1,pe=null,be.set(-1,0,0,0)}}}function i(){let U=!1,ce=!1,pe=null,be=null,ae=null;return{setReversed:function(Q){if(ce!==Q){const Ae=e.get("EXT_clip_control");Q?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ce=Q;const Ge=ae;ae=null,this.setClear(Ge)}},getReversed:function(){return ce},setTest:function(Q){Q?se(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(Q){pe!==Q&&!U&&(n.depthMask(Q),pe=Q)},setFunc:function(Q){if(ce&&(Q=F_[Q]),be!==Q){switch(Q){case fo:n.depthFunc(n.NEVER);break;case po:n.depthFunc(n.ALWAYS);break;case mo:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case go:n.depthFunc(n.EQUAL);break;case vo:n.depthFunc(n.GEQUAL);break;case _o:n.depthFunc(n.GREATER);break;case xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ae!==Q&&(ce&&(Q=1-Q),n.clearDepth(Q),ae=Q)},reset:function(){U=!1,pe=null,be=null,ae=null,ce=!1}}}function s(){let U=!1,ce=null,pe=null,be=null,ae=null,Q=null,Ae=null,Ge=null,vt=null;return{setTest:function(ot){U||(ot?se(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(ot){ce!==ot&&!U&&(n.stencilMask(ot),ce=ot)},setFunc:function(ot,Cn,yn){(pe!==ot||be!==Cn||ae!==yn)&&(n.stencilFunc(ot,Cn,yn),pe=ot,be=Cn,ae=yn)},setOp:function(ot,Cn,yn){(Q!==ot||Ae!==Cn||Ge!==yn)&&(n.stencilOp(ot,Cn,yn),Q=ot,Ae=Cn,Ge=yn)},setLocked:function(ot){U=ot},setClear:function(ot){vt!==ot&&(n.clearStencil(ot),vt=ot)},reset:function(){U=!1,ce=null,pe=null,be=null,ae=null,Q=null,Ae=null,Ge=null,vt=null}}}const r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let u={},d={},p=new WeakMap,f=[],g=null,v=!1,m=null,h=null,y=null,x=null,_=null,T=null,R=null,A=new Ze(0,0,0),P=0,M=!1,b=null,w=null,D=null,O=null,F=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,G=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=G>=2);let Y=null,ee={};const ve=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),qe=new ft().fromArray(ve),We=new ft().fromArray(Re);function X(U,ce,pe,be){const ae=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<pe;Ae++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(ce+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return Q}const le={};le[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(rs),te(!1),K(qc),se(n.CULL_FACE),Z(Kn);function se(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Le(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Se(U,ce){return d[U]!==ce?(n.bindFramebuffer(U,ce),d[U]=ce,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ce),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ue(U,ce){let pe=f,be=!1;if(U){pe=p.get(ce),pe===void 0&&(pe=[],p.set(ce,pe));const ae=U.textures;if(pe.length!==ae.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ae=ae.length;Q<Ae;Q++)pe[Q]=n.COLOR_ATTACHMENT0+Q;pe.length=ae.length,be=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,be=!0);be&&n.drawBuffers(pe)}function _t(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const ke={[vi]:n.FUNC_ADD,[Xh]:n.FUNC_SUBTRACT,[qh]:n.FUNC_REVERSE_SUBTRACT};ke[Yh]=n.MIN,ke[jh]=n.MAX;const I={[Zh]:n.ZERO,[Jh]:n.ONE,[Kh]:n.SRC_COLOR,[uo]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[nf]:n.DST_COLOR,[ef]:n.DST_ALPHA,[Qh]:n.ONE_MINUS_SRC_COLOR,[ho]:n.ONE_MINUS_SRC_ALPHA,[sf]:n.ONE_MINUS_DST_COLOR,[tf]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[cf]:n.CONSTANT_ALPHA,[lf]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(U,ce,pe,be,ae,Q,Ae,Ge,vt,ot){if(U===Kn){v===!0&&(Le(n.BLEND),v=!1);return}if(v===!1&&(se(n.BLEND),v=!0),U!==$h){if(U!==m||ot!==M){if((h!==vi||_!==vi)&&(n.blendEquation(n.FUNC_ADD),h=vi,_=vi),ot)switch(U){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yc:n.blendFunc(n.ONE,n.ONE);break;case jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,T=null,R=null,A.set(0,0,0),P=0,m=U,M=ot}return}ae=ae||ce,Q=Q||pe,Ae=Ae||be,(ce!==h||ae!==_)&&(n.blendEquationSeparate(ke[ce],ke[ae]),h=ce,_=ae),(pe!==y||be!==x||Q!==T||Ae!==R)&&(n.blendFuncSeparate(I[pe],I[be],I[Q],I[Ae]),y=pe,x=be,T=Q,R=Ae),(Ge.equals(A)===!1||vt!==P)&&(n.blendColor(Ge.r,Ge.g,Ge.b,vt),A.copy(Ge),P=vt),m=U,M=!1}function J(U,ce){U.side===pn?Le(n.CULL_FACE):se(n.CULL_FACE);let pe=U.side===Yt;ce&&(pe=!pe),te(pe),U.blending===Qi&&U.transparent===!1?Z(Kn):Z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const be=U.stencilWrite;o.setTest(be),be&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function K(U){U!==Gh?(se(n.CULL_FACE),U!==w&&(U===qc?n.cullFace(n.BACK):U===Wh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),w=U}function de(U){U!==D&&(N&&n.lineWidth(U),D=U)}function ie(U,ce,pe){U?(se(n.POLYGON_OFFSET_FILL),(O!==ce||F!==pe)&&(n.polygonOffset(ce,pe),O=ce,F=pe)):Le(n.POLYGON_OFFSET_FILL)}function fe(U){U?se(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=n.TEXTURE0+V-1),Y!==U&&(n.activeTexture(U),Y=U)}function He(U,ce,pe){pe===void 0&&(Y===null?pe=n.TEXTURE0+V-1:pe=Y);let be=ee[pe];be===void 0&&(be={type:void 0,texture:void 0},ee[pe]=be),(be.type!==U||be.texture!==ce)&&(Y!==pe&&(n.activeTexture(pe),Y=pe),n.bindTexture(U,ce||le[U]),be.type=U,be.texture=ce)}function L(){const U=ee[Y];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(U){qe.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),qe.copy(U))}function Fe(U){We.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),We.copy(U))}function Pe(U,ce){let pe=l.get(ce);pe===void 0&&(pe=new WeakMap,l.set(ce,pe));let be=pe.get(U);be===void 0&&(be=n.getUniformBlockIndex(ce,U.name),pe.set(U,be))}function _e(U,ce){const be=l.get(ce).get(U);c.get(ce)!==be&&(n.uniformBlockBinding(ce,be,U.__bindingPointIndex),c.set(ce,be))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,ee={},d={},p=new WeakMap,f=[],g=null,v=!1,m=null,h=null,y=null,x=null,_=null,T=null,R=null,A=new Ze(0,0,0),P=0,M=!1,b=null,w=null,D=null,O=null,F=null,qe.set(0,0,n.canvas.width,n.canvas.height),We.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Le,bindFramebuffer:Se,drawBuffers:Ue,useProgram:_t,setBlending:Z,setMaterial:J,setFlipSided:te,setCullFace:K,setLineWidth:de,setPolygonOffset:ie,setScissorTest:fe,activeTexture:Ve,bindTexture:He,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:Te,texImage3D:re,updateUBOMapping:Pe,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:Ee,texSubImage2D:q,texSubImage3D:ne,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:ye,viewport:Fe,reset:$e}}function z_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return f?new OffscreenCanvas(L,S):Zr("canvas")}function v(L,S,k){let q=1;const ne=He(L);if((ne.width>k||ne.height>k)&&(q=k/Math.max(ne.width,ne.height)),q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor(q*ne.width),Ce=Math.floor(q*ne.height);d===void 0&&(d=g(j,Ce));const ue=S?g(j,Ce):d;return ue.width=j,ue.height=Ce,ue.getContext("2d").drawImage(L,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Ce+")."),ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function m(L){return L.generateMipmaps}function h(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,S,k,q,ne=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=S;if(S===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),S===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),S===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),S===n.RGBA){const Ce=ne?Yr:at.getTransfer(q);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=Ce===dt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(L,S){let k;return L?S===null||S===Ei||S===Vs?k=n.DEPTH24_STENCIL8:S===kn?k=n.DEPTH32F_STENCIL8:S===Hs&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ei||S===Vs?k=n.DEPTH_COMPONENT24:S===kn?k=n.DEPTH_COMPONENT32F:S===Hs&&(k=n.DEPTH_COMPONENT16),k}function T(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function R(L){const S=L.target;S.removeEventListener("dispose",R),P(S),S.isVideoTexture&&u.delete(S)}function A(L){const S=L.target;S.removeEventListener("dispose",A),b(S)}function P(L){const S=i.get(L);if(S.__webglInit===void 0)return;const k=L.source,q=p.get(k);if(q){const ne=q[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(L),Object.keys(q).length===0&&p.delete(k)}i.remove(L)}function M(L){const S=i.get(L);n.deleteTexture(S.__webglTexture);const k=L.source,q=p.get(k);delete q[S.__cacheKey],a.memory.textures--}function b(L){const S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let ne=0;ne<S.__webglFramebuffer[q].length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[q][ne]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=L.textures;for(let q=0,ne=k.length;q<ne;q++){const j=i.get(k[q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(k[q])}i.remove(L)}let w=0;function D(){w=0}function O(){const L=w;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),w+=1,L}function F(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function V(L,S){const k=i.get(L);if(L.isVideoTexture&&fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&k.__version!==L.version){const q=L.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(k,L,S);return}}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function N(L,S){const k=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){le(k,L,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function G(L,S){const k=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){le(k,L,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function H(L,S){const k=i.get(L);if(L.version>0&&k.__version!==L.version){se(k,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}const Y={[bo]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[So]:n.MIRRORED_REPEAT},ee={[_n]:n.NEAREST,[xf]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[xa]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},ve={[Sf]:n.NEVER,[Cf]:n.ALWAYS,[wf]:n.LESS,[Gu]:n.LEQUAL,[Ef]:n.EQUAL,[Rf]:n.GEQUAL,[Tf]:n.GREATER,[Af]:n.NOTEQUAL};function Re(L,S){if(S.type===kn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===xa||S.magFilter===or||S.magFilter===Mi||S.minFilter===Sn||S.minFilter===xa||S.minFilter===or||S.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Y[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Y[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Y[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ee[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ee[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==or&&S.minFilter!==Mi||S.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function qe(L,S){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",R));const q=S.source;let ne=p.get(q);ne===void 0&&(ne={},p.set(q,ne));const j=F(S);if(j!==L.__cacheKey){ne[j]===void 0&&(ne[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ne[j].usedTimes++;const Ce=ne[L.__cacheKey];Ce!==void 0&&(ne[L.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(S)),L.__cacheKey=j,L.__webglTexture=ne[j].texture}return k}function We(L,S,k){return Math.floor(Math.floor(L/k)/S)}function X(L,S,k,q){const j=L.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,q,S.data);else{j.sort((re,ye)=>re.start-ye.start);let Ce=0;for(let re=1;re<j.length;re++){const ye=j[Ce],Fe=j[re],Pe=ye.start+ye.count,_e=We(Fe.start,S.width,4),$e=We(ye.start,S.width,4);Fe.start<=Pe+1&&_e===$e&&We(Fe.start+Fe.count-1,S.width,4)===_e?ye.count=Math.max(ye.count,Fe.start+Fe.count-ye.start):(++Ce,j[Ce]=Fe)}j.length=Ce+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Te=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let re=0,ye=j.length;re<ye;re++){const Fe=j[re],Pe=Math.floor(Fe.start/4),_e=Math.ceil(Fe.count/4),$e=Pe%S.width,U=Math.floor(Pe/S.width),ce=_e,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,$e,U,ce,pe,k,q,S.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function le(L,S,k){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);const ne=qe(L,S),j=S.source;t.bindTexture(q,L.__webglTexture,n.TEXTURE0+k);const Ce=i.get(j);if(j.version!==Ce.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);const ue=at.getPrimaries(at.workingColorSpace),Ee=S.colorSpace===Jn?null:at.getPrimaries(S.colorSpace),Te=S.colorSpace===Jn||ue===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let re=v(S.image,!1,s.maxTextureSize);re=Ve(S,re);const ye=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type);let Pe=x(S.internalFormat,ye,Fe,S.colorSpace,S.isVideoTexture);Re(q,S);let _e;const $e=S.mipmaps,U=S.isVideoTexture!==!0,ce=Ce.__version===void 0||ne===!0,pe=j.dataReady,be=T(S,re);if(S.isDepthTexture)Pe=_(S.format===Ws,S.type),ce&&(U?t.texStorage2D(n.TEXTURE_2D,1,Pe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Pe,re.width,re.height,0,ye,Fe,null));else if(S.isDataTexture)if($e.length>0){U&&ce&&t.texStorage2D(n.TEXTURE_2D,be,Pe,$e[0].width,$e[0].height);for(let ae=0,Q=$e.length;ae<Q;ae++)_e=$e[ae],U?pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ye,Fe,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Pe,_e.width,_e.height,0,ye,Fe,_e.data);S.generateMipmaps=!1}else U?(ce&&t.texStorage2D(n.TEXTURE_2D,be,Pe,re.width,re.height),pe&&X(S,re,ye,Fe)):t.texImage2D(n.TEXTURE_2D,0,Pe,re.width,re.height,0,ye,Fe,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Pe,$e[0].width,$e[0].height,re.depth);for(let ae=0,Q=$e.length;ae<Q;ae++)if(_e=$e[ae],S.format!==gn)if(ye!==null)if(U){if(pe)if(S.layerUpdates.size>0){const Ae=Il(_e.width,_e.height,S.format,S.type);for(const Ge of S.layerUpdates){const vt=_e.data.subarray(Ge*Ae/_e.data.BYTES_PER_ELEMENT,(Ge+1)*Ae/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ge,_e.width,_e.height,1,ye,vt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,re.depth,ye,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Pe,_e.width,_e.height,re.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,re.depth,ye,Fe,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Pe,_e.width,_e.height,re.depth,0,ye,Fe,_e.data)}else{U&&ce&&t.texStorage2D(n.TEXTURE_2D,be,Pe,$e[0].width,$e[0].height);for(let ae=0,Q=$e.length;ae<Q;ae++)_e=$e[ae],S.format!==gn?ye!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ye,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Pe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ye,Fe,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Pe,_e.width,_e.height,0,ye,Fe,_e.data)}else if(S.isDataArrayTexture)if(U){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Pe,re.width,re.height,re.depth),pe)if(S.layerUpdates.size>0){const ae=Il(re.width,re.height,S.format,S.type);for(const Q of S.layerUpdates){const Ae=re.data.subarray(Q*ae/re.data.BYTES_PER_ELEMENT,(Q+1)*ae/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,ye,Fe,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(S.isData3DTexture)U?(ce&&t.texStorage3D(n.TEXTURE_3D,be,Pe,re.width,re.height,re.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Fe,re.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,re.width,re.height,re.depth,0,ye,Fe,re.data);else if(S.isFramebufferTexture){if(ce)if(U)t.texStorage2D(n.TEXTURE_2D,be,Pe,re.width,re.height);else{let ae=re.width,Q=re.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Pe,ae,Q,0,ye,Fe,null),ae>>=1,Q>>=1}}else if($e.length>0){if(U&&ce){const ae=He($e[0]);t.texStorage2D(n.TEXTURE_2D,be,Pe,ae.width,ae.height)}for(let ae=0,Q=$e.length;ae<Q;ae++)_e=$e[ae],U?pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ye,Fe,_e):t.texImage2D(n.TEXTURE_2D,ae,Pe,ye,Fe,_e);S.generateMipmaps=!1}else if(U){if(ce){const ae=He(re);t.texStorage2D(n.TEXTURE_2D,be,Pe,ae.width,ae.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Fe,re)}else t.texImage2D(n.TEXTURE_2D,0,Pe,ye,Fe,re);m(S)&&h(q),Ce.__version=j.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function se(L,S,k){if(S.image.length!==6)return;const q=qe(L,S),ne=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+k);const j=i.get(ne);if(ne.version!==j.__version||q===!0){t.activeTexture(n.TEXTURE0+k);const Ce=at.getPrimaries(at.workingColorSpace),ue=S.colorSpace===Jn?null:at.getPrimaries(S.colorSpace),Ee=S.colorSpace===Jn||Ce===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Te=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let Q=0;Q<6;Q++)!Te&&!re?ye[Q]=v(S.image[Q],!0,s.maxCubemapSize):ye[Q]=re?S.image[Q].image:S.image[Q],ye[Q]=Ve(S,ye[Q]);const Fe=ye[0],Pe=r.convert(S.format,S.colorSpace),_e=r.convert(S.type),$e=x(S.internalFormat,Pe,_e,S.colorSpace),U=S.isVideoTexture!==!0,ce=j.__version===void 0||q===!0,pe=ne.dataReady;let be=T(S,Fe);Re(n.TEXTURE_CUBE_MAP,S);let ae;if(Te){U&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,$e,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){ae=ye[Q].mipmaps;for(let Ae=0;Ae<ae.length;Ae++){const Ge=ae[Ae];S.format!==gn?Pe!==null?U?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Ge.width,Ge.height,Pe,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,$e,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Ge.width,Ge.height,Pe,_e,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,$e,Ge.width,Ge.height,0,Pe,_e,Ge.data)}}}else{if(ae=S.mipmaps,U&&ce){ae.length>0&&be++;const Q=He(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ye[Q].width,ye[Q].height,Pe,_e,ye[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,ye[Q].width,ye[Q].height,0,Pe,_e,ye[Q].data);for(let Ae=0;Ae<ae.length;Ae++){const vt=ae[Ae].image[Q].image;U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,vt.width,vt.height,Pe,_e,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,$e,vt.width,vt.height,0,Pe,_e,vt.data)}}else{U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe,_e,ye[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Pe,_e,ye[Q]);for(let Ae=0;Ae<ae.length;Ae++){const Ge=ae[Ae];U?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,Pe,_e,Ge.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,$e,Pe,_e,Ge.image[Q])}}}m(S)&&h(n.TEXTURE_CUBE_MAP),j.__version=ne.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Le(L,S,k,q,ne,j){const Ce=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),Ee=x(k.internalFormat,Ce,ue,k.colorSpace),Te=i.get(S),re=i.get(k);if(re.__renderTarget=S,!Te.__hasExternalTextures){const ye=Math.max(1,S.width>>j),Fe=Math.max(1,S.height>>j);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,Ee,ye,Fe,S.depth,0,Ce,ue,null):t.texImage2D(ne,j,Ee,ye,Fe,0,Ce,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ie(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ne,re.__webglTexture,0,de(S)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ne,re.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(L,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){const q=S.depthTexture,ne=q&&q.isDepthTexture?q.type:null,j=_(S.stencilBuffer,ne),Ce=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=de(S);ie(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,j,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,L)}else{const q=S.textures;for(let ne=0;ne<q.length;ne++){const j=q[ne],Ce=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),Ee=x(j.internalFormat,Ce,ue,j.colorSpace),Te=de(S);k&&ie(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,Ee,S.width,S.height):ie(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,Ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const ne=q.__webglTexture,j=de(S);if(S.depthTexture.format===Gs)ie(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Ws)ie(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function _t(L){const S=i.get(L),k=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const q=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",ne)};q.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=q}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=L.texture.mipmaps;q&&q.length>0?Ue(S.__webglFramebuffer[0],L):Ue(S.__webglFramebuffer,L)}else if(k){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),Se(S.__webglDepthbuffer[q],L,!1);else{const ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}else{const q=L.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Se(S.__webglDepthbuffer,L,!1);else{const ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(L,S,k){const q=i.get(L);S!==void 0&&Le(q.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&_t(L)}function I(L){const S=L.texture,k=i.get(L),q=i.get(S);L.addEventListener("dispose",A);const ne=L.textures,j=L.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)k.__webglFramebuffer[ue][Ee]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ue=0,Ee=ne.length;ue<Ee;ue++){const Te=i.get(ne[ue]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ie(L)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){const Ee=ne[ue];k.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);const Te=r.convert(Ee.format,Ee.colorSpace),re=r.convert(Ee.type),ye=x(Ee.internalFormat,Te,re,Ee.colorSpace,L.isXRRenderTarget===!0),Fe=de(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ye,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(k.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Re(n.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Le(k.__webglFramebuffer[ue][Ee],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ee);else Le(k.__webglFramebuffer[ue],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(S)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ue=0,Ee=ne.length;ue<Ee;ue++){const Te=ne[ue],re=i.get(Te);let ye=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,re.__webglTexture),Re(ye,Te),Le(k.__webglFramebuffer,L,Te,n.COLOR_ATTACHMENT0+ue,ye,0),m(Te)&&h(ye)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,q.__webglTexture),Re(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Le(k.__webglFramebuffer[Ee],L,S,n.COLOR_ATTACHMENT0,ue,Ee);else Le(k.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,ue,0);m(S)&&h(ue),t.unbindTexture()}L.depthBuffer&&_t(L)}function Z(L){const S=L.textures;for(let k=0,q=S.length;k<q;k++){const ne=S[k];if(m(ne)){const j=y(L),Ce=i.get(ne).__webglTexture;t.bindTexture(j,Ce),h(j),t.unbindTexture()}}}const J=[],te=[];function K(L){if(L.samples>0){if(ie(L)===!1){const S=L.textures,k=L.width,q=L.height;let ne=n.COLOR_BUFFER_BIT;const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(L),ue=S.length>1;if(ue)for(let Te=0;Te<S.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Ee=L.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Te=0;Te<S.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);const re=i.get(S[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,ne,n.NEAREST),c===!0&&(J.length=0,te.length=0,J.push(n.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.resolveDepthBuffer===!1&&(J.push(j),te.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Te=0;Te<S.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);const re=i.get(S[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function de(L){return Math.min(s.maxSamples,L.samples)}function ie(L){const S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function fe(L){const S=a.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function Ve(L,S){const k=L.colorSpace,q=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==cs&&k!==Jn&&(at.getTransfer(k)===dt?(q!==gn||ne!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=ke,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ie}function B_(n,e){function t(i,s=Jn){let r;const a=at.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return n.BYTE;if(i===Nu)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===nr)return n.HALF_FLOAT;if(i===Ou)return n.ALPHA;if(i===zu)return n.RGB;if(i===gn)return n.RGBA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===Bu)return n.RED;if(i===fc)return n.RED_INTEGER;if(i===ku)return n.RG;if(i===pc)return n.RG_INTEGER;if(i===mc)return n.RGBA_INTEGER;if(i===Dr||i===Ur||i===Nr||i===Fr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wo||i===Eo||i===To||i===Ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Co)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lo||i===Io||i===Do||i===Uo||i===No||i===Fo||i===Oo||i===zo||i===Bo||i===ko||i===Ho||i===Vo||i===Go||i===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Do)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Or||i===$o||i===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Or)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hu||i===qo||i===Yo||i===jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class _d extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`;class V_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new _d(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ii({vertexShader:k_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G_ extends fs{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,p=null,f=null,g=null;const v=new V_,m={},h=t.getContextAttributes();let y=null,x=null;const _=[],T=[],R=new he;let A=null;const P=new tn;P.viewport=new ft;const M=new tn;M.viewport=new ft;const b=[P,M],w=new am;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let le=_[X];return le===void 0&&(le=new ka,_[X]=le),le.getTargetRaySpace()},this.getControllerGrip=function(X){let le=_[X];return le===void 0&&(le=new ka,_[X]=le),le.getGripSpace()},this.getHand=function(X){let le=_[X];return le===void 0&&(le=new ka,_[X]=le),le.getHandSpace()};function F(X){const le=T.indexOf(X.inputSource);if(le===-1)return;const se=_[le];se!==void 0&&(se.update(X.inputSource,X.frame,l||a),se.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",N);for(let X=0;X<_.length;X++){const le=T[X];le!==null&&(T[X]=null,_[X].disconnect(le))}D=null,O=null,v.reset();for(const X in m)delete m[X];e.setRenderTarget(y),f=null,p=null,d=null,s=null,x=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",N),h.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,t)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Le=null,Se=null;h.depth&&(Se=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=h.stencil?Ws:Gs,Le=h.stencil?Vs:Ei);const Ue={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};p=d.createProjectionLayer(Ue),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Ti(p.textureWidth,p.textureHeight,{format:gn,type:Tn,depthTexture:new Qu(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const se={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ti(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(X){for(let le=0;le<X.removed.length;le++){const se=X.removed[le],Le=T.indexOf(se);Le>=0&&(T[Le]=null,_[Le].disconnect(se))}for(let le=0;le<X.added.length;le++){const se=X.added[le];let Le=T.indexOf(se);if(Le===-1){for(let Ue=0;Ue<_.length;Ue++)if(Ue>=T.length){T.push(se),Le=Ue;break}else if(T[Ue]===null){T[Ue]=se,Le=Ue;break}if(Le===-1)break}const Se=_[Le];Se&&Se.connect(se)}}const G=new C,H=new C;function Y(X,le,se){G.setFromMatrixPosition(le.matrixWorld),H.setFromMatrixPosition(se.matrixWorld);const Le=G.distanceTo(H),Se=le.projectionMatrix.elements,Ue=se.projectionMatrix.elements,_t=Se[14]/(Se[10]-1),ke=Se[14]/(Se[10]+1),I=(Se[9]+1)/Se[5],Z=(Se[9]-1)/Se[5],J=(Se[8]-1)/Se[0],te=(Ue[8]+1)/Ue[0],K=_t*J,de=_t*te,ie=Le/(-J+te),fe=ie*-J;if(le.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(fe),X.translateZ(ie),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Se[10]===-1)X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Ve=_t+ie,He=ke+ie,L=K-fe,S=de+(Le-fe),k=I*ke/He*Ve,q=Z*ke/He*Ve;X.projectionMatrix.makePerspective(L,S,k,q,Ve,He),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ee(X,le){le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let le=X.near,se=X.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(se=v.depthFar)),w.near=M.near=P.near=le,w.far=M.far=P.far=se,(D!==w.near||O!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,O=w.far),w.layers.mask=X.layers.mask|6,P.layers.mask=w.layers.mask&3,M.layers.mask=w.layers.mask&5;const Le=X.parent,Se=w.cameras;ee(w,Le);for(let Ue=0;Ue<Se.length;Ue++)ee(Se[Ue],Le);Se.length===2?Y(w,P,M):w.projectionMatrix.copy(P.projectionMatrix),ve(X,w,Le)};function ve(X,le,se){se===null?X.matrix.copy(le.matrixWorld):(X.matrix.copy(se.matrixWorld),X.matrix.invert(),X.matrix.multiply(le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=$s*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(X){c=X,p!==null&&(p.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)},this.getCameraTexture=function(X){return m[X]};let Re=null;function qe(X,le){if(u=le.getViewerPose(l||a),g=le,u!==null){const se=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Le=!1;se.length!==w.cameras.length&&(w.cameras.length=0,Le=!0);for(let ke=0;ke<se.length;ke++){const I=se[ke];let Z=null;if(f!==null)Z=f.getViewport(I);else{const te=d.getViewSubImage(p,I);Z=te.viewport,ke===0&&(e.setRenderTargetTextures(x,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(x))}let J=b[ke];J===void 0&&(J=new tn,J.layers.enable(ke),J.viewport=new ft,b[ke]=J),J.matrix.fromArray(I.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(I.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),ke===0&&(w.matrix.copy(J.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Le===!0&&w.cameras.push(J)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const ke=d.getDepthInformation(se[0]);ke&&ke.isValid&&ke.texture&&v.init(ke,s.renderState)}if(Se&&Se.includes("camera-access")&&(e.state.unbindTexture(),d))for(let ke=0;ke<se.length;ke++){const I=se[ke].camera;if(I){let Z=m[I];Z||(Z=new _d,m[I]=Z);const J=d.getCameraImage(I);Z.sourceTexture=J}}}for(let se=0;se<_.length;se++){const Le=T[se],Se=_[se];Le!==null&&Se!==void 0&&Se.update(Le,le,l||a)}Re&&Re(X,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}const We=new fd;We.setAnimationLoop(qe),this.setAnimationLoop=function(X){Re=X},this.dispose=function(){}}}const hi=new St,W_=new pt;function $_(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,ju(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,x,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,_)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),v(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,y,x):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Yt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Yt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=e.get(h),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,hi.copy(_),hi.x*=-1,hi.y*=-1,hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(hi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,y,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=x*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Yt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const y=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;i.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));const T=x.program;i.updateUBOMapping(y,T);const R=e.render.frame;r[y.id]!==R&&(p(y),r[y.id]=R)}function u(y){const x=d();y.__bindingPointIndex=x;const _=n.createBuffer(),T=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const x=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let R=0,A=_.length;R<A;R++){const P=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,b=P.length;M<b;M++){const w=P[M];if(f(w,R,M,T)===!0){const D=w.__offset,O=Array.isArray(w.value)?w.value:[w.value];let F=0;for(let V=0;V<O.length;V++){const N=O[V],G=v(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,D+F,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,_,T){const R=y.value,A=x+"_"+_;if(T[A]===void 0)return typeof R=="number"||typeof R=="boolean"?T[A]=R:T[A]=R.clone(),!0;{const P=T[A];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return T[A]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(y){const x=y.uniforms;let _=0;const T=16;for(let A=0,P=x.length;A<P;A++){const M=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,w=M.length;b<w;b++){const D=M[b],O=Array.isArray(D.value)?D.value:[D.value];for(let F=0,V=O.length;F<V;F++){const N=O[F],G=v(N),H=_%T,Y=H%G.boundary,ee=H+Y;_+=Y,ee!==0&&T-ee<G.storage&&(_+=T-ee),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=G.storage}}}const R=_%T;return R>0&&(_+=T-R),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function h(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}class q_{constructor(e={}){const{canvas:t=Xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,h=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=en;let R=0,A=0,P=null,M=-1,b=null;const w=new ft,D=new ft;let O=null;const F=new Ze(0);let V=0,N=t.width,G=t.height,H=1,Y=null,ee=null;const ve=new ft(0,0,N,G),Re=new ft(0,0,N,G);let qe=!1;const We=new yc;let X=!1,le=!1;const se=new pt,Le=new C,Se=new ft,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function ke(){return P===null?H:1}let I=i;function Z(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lc}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ae,!1),I===null){const z="webgl2";if(I=Z(z,E),I===null)throw Z(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,te,K,de,ie,fe,Ve,He,L,S,k,q,ne,j,Ce,ue,Ee,Te,re,ye,Fe,Pe,_e,$e;function U(){J=new iv(I),J.init(),Pe=new B_(I,J),te=new Zg(I,J,e,Pe),K=new O_(I,J),te.reversedDepthBuffer&&p&&K.buffers.depth.setReversed(!0),de=new av(I),ie=new w_,fe=new z_(I,J,K,ie,te,Pe,de),Ve=new Kg(_),He=new nv(_),L=new hm(I),_e=new Yg(I,L),S=new sv(I,L,de,_e),k=new cv(I,S,L,de),re=new ov(I,te,fe),ue=new Jg(ie),q=new S_(_,Ve,He,J,te,_e,ue),ne=new $_(_,ie),j=new T_,Ce=new I_(J),Te=new qg(_,Ve,He,K,k,f,c),Ee=new N_(_,k,te),$e=new X_(I,de,te,K),ye=new jg(I,J,de),Fe=new rv(I,J,de),de.programs=q.programs,_.capabilities=te,_.extensions=J,_.properties=ie,_.renderLists=j,_.shadowMap=Ee,_.state=K,_.info=de}U();const ce=new G_(_,I);this.xr=ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(N,G,!1))},this.getSize=function(E){return E.set(N,G)},this.setSize=function(E,z,W=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,G=z,t.width=Math.floor(E*H),t.height=Math.floor(z*H),W===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(N*H,G*H).floor()},this.setDrawingBufferSize=function(E,z,W){N=E,G=z,H=W,t.width=Math.floor(E*W),t.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(ve)},this.setViewport=function(E,z,W,$){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,z,W,$),K.viewport(w.copy(ve).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Re)},this.setScissor=function(E,z,W,$){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,z,W,$),K.scissor(D.copy(Re).multiplyScalar(H).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(E){K.setScissorTest(qe=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,W=!0){let $=0;if(E){let B=!1;if(P!==null){const oe=P.texture.format;B=oe===mc||oe===pc||oe===fc}if(B){const oe=P.texture.type,xe=oe===Tn||oe===Ei||oe===Hs||oe===Vs||oe===dc||oe===hc,we=Te.getClearColor(),Me=Te.getClearAlpha(),Ne=we.r,Oe=we.g,Ie=we.b;xe?(g[0]=Ne,g[1]=Oe,g[2]=Ie,g[3]=Me,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ne,v[1]=Oe,v[2]=Ie,v[3]=Me,I.clearBufferiv(I.COLOR,0,v))}else $|=I.COLOR_BUFFER_BIT}z&&($|=I.DEPTH_BUFFER_BIT),W&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Te.dispose(),j.dispose(),Ce.dispose(),ie.dispose(),Ve.dispose(),He.dispose(),k.dispose(),_e.dispose(),$e.dispose(),q.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",yn),ce.removeEventListener("sessionend",Dc),si.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=de.autoReset,z=Ee.enabled,W=Ee.autoUpdate,$=Ee.needsUpdate,B=Ee.type;U(),de.autoReset=E,Ee.enabled=z,Ee.autoUpdate=W,Ee.needsUpdate=$,Ee.type=B}function ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const z=E.target;z.removeEventListener("dispose",Q),Ae(z)}function Ae(E){Ge(E),ie.remove(E)}function Ge(E){const z=ie.get(E).programs;z!==void 0&&(z.forEach(function(W){q.releaseProgram(W)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,$,B,oe){z===null&&(z=Ue);const xe=B.isMesh&&B.matrixWorld.determinant()<0,we=ph(E,z,W,$,B);K.setMaterial($,xe);let Me=W.index,Ne=1;if($.wireframe===!0){if(Me=S.getWireframeAttribute(W),Me===void 0)return;Ne=2}const Oe=W.drawRange,Ie=W.attributes.position;let Je=Oe.start*Ne,lt=(Oe.start+Oe.count)*Ne;oe!==null&&(Je=Math.max(Je,oe.start*Ne),lt=Math.min(lt,(oe.start+oe.count)*Ne)),Me!==null?(Je=Math.max(Je,0),lt=Math.min(lt,Me.count)):Ie!=null&&(Je=Math.max(Je,0),lt=Math.min(lt,Ie.count));const At=lt-Je;if(At<0||At===1/0)return;_e.setup(B,$,we,W,Me);let xt,mt=ye;if(Me!==null&&(xt=L.get(Me),mt=Fe,mt.setIndex(xt)),B.isMesh)$.wireframe===!0?(K.setLineWidth($.wireframeLinewidth*ke()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(B.isLine){let De=$.linewidth;De===void 0&&(De=1),K.setLineWidth(De*ke()),B.isLineSegments?mt.setMode(I.LINES):B.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else B.isPoints?mt.setMode(I.POINTS):B.isSprite&&mt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))mt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const De=B._multiDrawStarts,wt=B._multiDrawCounts,st=B._multiDrawCount,Zt=Me?L.get(Me).bytesPerElement:1,Li=ie.get($).currentProgram.getUniforms();for(let Jt=0;Jt<st;Jt++)Li.setValue(I,"_gl_DrawID",Jt),mt.render(De[Jt]/Zt,wt[Jt])}else if(B.isInstancedMesh)mt.renderInstances(Je,At,B.count);else if(W.isInstancedBufferGeometry){const De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,De);mt.renderInstances(Je,At,wt)}else mt.render(Je,At)};function vt(E,z,W){E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=Yt,E.needsUpdate=!0,ar(E,z,W),E.side=ni,E.needsUpdate=!0,ar(E,z,W),E.side=pn):ar(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),h=Ce.get(W),h.init(z),x.push(h),W.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),h.setupLights();const $=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const oe=B.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){const we=oe[xe];vt(we,W,B),$.add(we)}else vt(oe,W,B),$.add(oe)}),h=x.pop(),$},this.compileAsync=function(E,z,W=null){const $=this.compile(E,z,W);return new Promise(B=>{function oe(){if($.forEach(function(xe){ie.get(xe).currentProgram.isReady()&&$.delete(xe)}),$.size===0){B(E);return}setTimeout(oe,10)}J.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ot=null;function Cn(E){ot&&ot(E)}function yn(){si.stop()}function Dc(){si.start()}const si=new fd;si.setAnimationLoop(Cn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){ot=E,ce.setAnimationLoop(E),E===null?si.stop():si.start()},ce.addEventListener("sessionstart",yn),ce.addEventListener("sessionend",Dc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,P),h=Ce.get(E,x.length),h.init(z),x.push(h),se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),We.setFromProjectionMatrix(se,wn,z.reversedDepth),le=this.localClippingEnabled,X=ue.init(this.clippingPlanes,le),m=j.get(E,y.length),m.init(),y.push(m),ce.enabled===!0&&ce.isPresenting===!0){const oe=_.xr.getDepthSensingMesh();oe!==null&&ga(oe,z,-1/0,_.sortObjects)}ga(E,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Y,ee),_t=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,_t&&Te.addToRenderList(m,E),this.info.render.frame++,X===!0&&ue.beginShadows();const W=h.state.shadowsArray;Ee.render(W,E,z),X===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,B=m.transmissive;if(h.setupLights(),z.isArrayCamera){const oe=z.cameras;if(B.length>0)for(let xe=0,we=oe.length;xe<we;xe++){const Me=oe[xe];Nc($,B,E,Me)}_t&&Te.render(E);for(let xe=0,we=oe.length;xe<we;xe++){const Me=oe[xe];Uc(m,E,Me,Me.viewport)}}else B.length>0&&Nc($,B,E,z),_t&&Te.render(E),Uc(m,E,z);P!==null&&A===0&&(fe.updateMultisampleRenderTarget(P),fe.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,z),_e.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(h=x[x.length-1],X===!0&&ue.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ga(E,z,W,$){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||We.intersectsSprite(E)){$&&Se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(se);const xe=k.update(E),we=E.material;we.visible&&m.push(E,xe,we,W,Se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||We.intersectsObject(E))){const xe=k.update(E),we=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Se.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Se.copy(xe.boundingSphere.center)),Se.applyMatrix4(E.matrixWorld).applyMatrix4(se)),Array.isArray(we)){const Me=xe.groups;for(let Ne=0,Oe=Me.length;Ne<Oe;Ne++){const Ie=Me[Ne],Je=we[Ie.materialIndex];Je&&Je.visible&&m.push(E,xe,Je,W,Se.z,Ie)}}else we.visible&&m.push(E,xe,we,W,Se.z,null)}}const oe=E.children;for(let xe=0,we=oe.length;xe<we;xe++)ga(oe[xe],z,W,$)}function Uc(E,z,W,$){const B=E.opaque,oe=E.transmissive,xe=E.transparent;h.setupLightsView(W),X===!0&&ue.setGlobalState(_.clippingPlanes,W),$&&K.viewport(w.copy($)),B.length>0&&rr(B,z,W),oe.length>0&&rr(oe,z,W),xe.length>0&&rr(xe,z,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Nc(E,z,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[$.id]===void 0&&(h.state.transmissionRenderTarget[$.id]=new Ti(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?nr:Tn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const oe=h.state.transmissionRenderTarget[$.id],xe=$.viewport||w;oe.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);const we=_.getRenderTarget(),Me=_.getActiveCubeFace(),Ne=_.getActiveMipmapLevel();_.setRenderTarget(oe),_.getClearColor(F),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),_t&&Te.render(W);const Oe=_.toneMapping;_.toneMapping=Qn;const Ie=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),h.setupLightsView($),X===!0&&ue.setGlobalState(_.clippingPlanes,$),rr(E,W,$),fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe),J.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let lt=0,At=z.length;lt<At;lt++){const xt=z[lt],mt=xt.object,De=xt.geometry,wt=xt.material,st=xt.group;if(wt.side===pn&&mt.layers.test($.layers)){const Zt=wt.side;wt.side=Yt,wt.needsUpdate=!0,Fc(mt,W,$,De,wt,st),wt.side=Zt,wt.needsUpdate=!0,Je=!0}}Je===!0&&(fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe))}_.setRenderTarget(we,Me,Ne),_.setClearColor(F,V),Ie!==void 0&&($.viewport=Ie),_.toneMapping=Oe}function rr(E,z,W){const $=z.isScene===!0?z.overrideMaterial:null;for(let B=0,oe=E.length;B<oe;B++){const xe=E[B],we=xe.object,Me=xe.geometry,Ne=xe.group;let Oe=xe.material;Oe.allowOverride===!0&&$!==null&&(Oe=$),we.layers.test(W.layers)&&Fc(we,z,W,Me,Oe,Ne)}}function Fc(E,z,W,$,B,oe){E.onBeforeRender(_,z,W,$,B,oe),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(_,z,W,$,E,oe),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=Yt,B.needsUpdate=!0,_.renderBufferDirect(W,z,$,B,E,oe),B.side=ni,B.needsUpdate=!0,_.renderBufferDirect(W,z,$,B,E,oe),B.side=pn):_.renderBufferDirect(W,z,$,B,E,oe),E.onAfterRender(_,z,W,$,B,oe)}function ar(E,z,W){z.isScene!==!0&&(z=Ue);const $=ie.get(E),B=h.state.lights,oe=h.state.shadowsArray,xe=B.state.version,we=q.getParameters(E,B.state,oe,z,W),Me=q.getProgramCacheKey(we);let Ne=$.programs;$.environment=E.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(E.isMeshStandardMaterial?He:Ve).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",Q),Ne=new Map,$.programs=Ne);let Oe=Ne.get(Me);if(Oe!==void 0){if($.currentProgram===Oe&&$.lightsStateVersion===xe)return zc(E,we),Oe}else we.uniforms=q.getUniforms(E),E.onBeforeCompile(we,_),Oe=q.acquireProgram(we,Me),Ne.set(Me,Oe),$.uniforms=we.uniforms;const Ie=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=ue.uniform),zc(E,we),$.needsLights=gh(E),$.lightsStateVersion=xe,$.needsLights&&(Ie.ambientLightColor.value=B.state.ambient,Ie.lightProbe.value=B.state.probe,Ie.directionalLights.value=B.state.directional,Ie.directionalLightShadows.value=B.state.directionalShadow,Ie.spotLights.value=B.state.spot,Ie.spotLightShadows.value=B.state.spotShadow,Ie.rectAreaLights.value=B.state.rectArea,Ie.ltc_1.value=B.state.rectAreaLTC1,Ie.ltc_2.value=B.state.rectAreaLTC2,Ie.pointLights.value=B.state.point,Ie.pointLightShadows.value=B.state.pointShadow,Ie.hemisphereLights.value=B.state.hemi,Ie.directionalShadowMap.value=B.state.directionalShadowMap,Ie.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ie.spotShadowMap.value=B.state.spotShadowMap,Ie.spotLightMatrix.value=B.state.spotLightMatrix,Ie.spotLightMap.value=B.state.spotLightMap,Ie.pointShadowMap.value=B.state.pointShadowMap,Ie.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=Oe,$.uniformsList=null,Oe}function Oc(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=zr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function zc(E,z){const W=ie.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function ph(E,z,W,$,B){z.isScene!==!0&&(z=Ue),fe.resetTextureUnits();const oe=z.fog,xe=$.isMeshStandardMaterial?z.environment:null,we=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cs,Me=($.isMeshStandardMaterial?He:Ve).get($.envMap||xe),Ne=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ie=!!W.morphAttributes.position,Je=!!W.morphAttributes.normal,lt=!!W.morphAttributes.color;let At=Qn;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=_.toneMapping);const xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=xt!==void 0?xt.length:0,De=ie.get($),wt=h.state.lights;if(X===!0&&(le===!0||E!==b)){const Wt=E===b&&$.id===M;ue.setState($,E,Wt)}let st=!1;$.version===De.__version?(De.needsLights&&De.lightsStateVersion!==wt.state.version||De.outputColorSpace!==we||B.isBatchedMesh&&De.batching===!1||!B.isBatchedMesh&&De.batching===!0||B.isBatchedMesh&&De.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&De.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&De.instancing===!1||!B.isInstancedMesh&&De.instancing===!0||B.isSkinnedMesh&&De.skinning===!1||!B.isSkinnedMesh&&De.skinning===!0||B.isInstancedMesh&&De.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&De.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&De.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&De.instancingMorph===!1&&B.morphTexture!==null||De.envMap!==Me||$.fog===!0&&De.fog!==oe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ue.numPlanes||De.numIntersection!==ue.numIntersection)||De.vertexAlphas!==Ne||De.vertexTangents!==Oe||De.morphTargets!==Ie||De.morphNormals!==Je||De.morphColors!==lt||De.toneMapping!==At||De.morphTargetsCount!==mt)&&(st=!0):(st=!0,De.__version=$.version);let Zt=De.currentProgram;st===!0&&(Zt=ar($,z,B));let Li=!1,Jt=!1,vs=!1;const Et=Zt.getUniforms(),sn=De.uniforms;if(K.useProgram(Zt.program)&&(Li=!0,Jt=!0,vs=!0),$.id!==M&&(M=$.id,Jt=!0),Li||b!==E){K.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(I,"projectionMatrix",E.projectionMatrix),Et.setValue(I,"viewMatrix",E.matrixWorldInverse);const qt=Et.map.cameraPosition;qt!==void 0&&qt.setValue(I,Le.setFromMatrixPosition(E.matrixWorld)),te.logarithmicDepthBuffer&&Et.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Et.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Jt=!0,vs=!0)}if(B.isSkinnedMesh){Et.setOptional(I,B,"bindMatrix"),Et.setOptional(I,B,"bindMatrixInverse");const Wt=B.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Et.setValue(I,"boneTexture",Wt.boneTexture,fe))}B.isBatchedMesh&&(Et.setOptional(I,B,"batchingTexture"),Et.setValue(I,"batchingTexture",B._matricesTexture,fe),Et.setOptional(I,B,"batchingIdTexture"),Et.setValue(I,"batchingIdTexture",B._indirectTexture,fe),Et.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Et.setValue(I,"batchingColorTexture",B._colorsTexture,fe));const rn=W.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&re.update(B,W,Zt),(Jt||De.receiveShadow!==B.receiveShadow)&&(De.receiveShadow=B.receiveShadow,Et.setValue(I,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(sn.envMap.value=Me,sn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),Jt&&(Et.setValue(I,"toneMappingExposure",_.toneMappingExposure),De.needsLights&&mh(sn,vs),oe&&$.fog===!0&&ne.refreshFogUniforms(sn,oe),ne.refreshMaterialUniforms(sn,$,H,G,h.state.transmissionRenderTarget[E.id]),zr.upload(I,Oc(De),sn,fe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(zr.upload(I,Oc(De),sn,fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Et.setValue(I,"center",B.center),Et.setValue(I,"modelViewMatrix",B.modelViewMatrix),Et.setValue(I,"normalMatrix",B.normalMatrix),Et.setValue(I,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Wt=$.uniformsGroups;for(let qt=0,va=Wt.length;qt<va;qt++){const ri=Wt[qt];$e.update(ri,Zt),$e.bind(ri,Zt)}}return Zt}function mh(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function gh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,z,W){const $=ie.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ie.get(E.texture).__webglTexture=z,ie.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const W=ie.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};const vh=I.createFramebuffer();this.setRenderTarget=function(E,z=0,W=0){P=E,R=z,A=W;let $=!0,B=null,oe=!1,xe=!1;if(E){const Me=ie.get(E);if(Me.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Me.__webglFramebuffer===void 0)fe.setupRenderTarget(E);else if(Me.__hasExternalTextures)fe.rebindTextures(E,ie.get(E.texture).__webglTexture,ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ie=E.depthTexture;if(Me.__boundDepthTexture!==Ie){if(Ie!==null&&ie.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(E)}}const Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(xe=!0);const Oe=ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[z])?B=Oe[z][W]:B=Oe[z],oe=!0):E.samples>0&&fe.useMultisampledRTT(E)===!1?B=ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[W]:B=Oe,w.copy(E.viewport),D.copy(E.scissor),O=E.scissorTest}else w.copy(ve).multiplyScalar(H).floor(),D.copy(Re).multiplyScalar(H).floor(),O=qe;if(W!==0&&(B=vh),K.bindFramebuffer(I.FRAMEBUFFER,B)&&$&&K.drawBuffers(E,B),K.viewport(w),K.scissor(D),K.setScissorTest(O),oe){const Me=ie.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Me.__webglTexture,W)}else if(xe){const Me=z;for(let Ne=0;Ne<E.textures.length;Ne++){const Oe=ie.get(E.textures[Ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ne,Oe.__webglTexture,W,Me)}}else if(E!==null&&W!==0){const Me=ie.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Me.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(E,z,W,$,B,oe,xe,we=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){K.bindFramebuffer(I.FRAMEBUFFER,Me);try{const Ne=E.textures[we],Oe=Ne.format,Ie=Ne.type;if(!te.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-$&&W>=0&&W<=E.height-B&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),I.readPixels(z,W,$,B,Pe.convert(Oe),Pe.convert(Ie),oe))}finally{const Ne=P!==null?ie.get(P).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,$,B,oe,xe,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(z>=0&&z<=E.width-$&&W>=0&&W<=E.height-B){K.bindFramebuffer(I.FRAMEBUFFER,Me);const Ne=E.textures[we],Oe=Ne.format,Ie=Ne.type;if(!te.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),I.readPixels(z,W,$,B,Pe.convert(Oe),Pe.convert(Ie),0);const lt=P!==null?ie.get(P).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,lt);const At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await qf(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(Je),I.deleteSync(At),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,W=0){const $=Math.pow(2,-W),B=Math.floor(E.image.width*$),oe=Math.floor(E.image.height*$),xe=z!==null?z.x:0,we=z!==null?z.y:0;fe.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,xe,we,B,oe),K.unbindTexture()};const _h=I.createFramebuffer(),xh=I.createFramebuffer();this.copyTextureToTexture=function(E,z,W=null,$=null,B=0,oe=null){oe===null&&(B!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=B,B=0):oe=0);let xe,we,Me,Ne,Oe,Ie,Je,lt,At;const xt=E.isCompressedTexture?E.mipmaps[oe]:E.image;if(W!==null)xe=W.max.x-W.min.x,we=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Ne=W.min.x,Oe=W.min.y,Ie=W.isBox3?W.min.z:0;else{const rn=Math.pow(2,-B);xe=Math.floor(xt.width*rn),we=Math.floor(xt.height*rn),E.isDataArrayTexture?Me=xt.depth:E.isData3DTexture?Me=Math.floor(xt.depth*rn):Me=1,Ne=0,Oe=0,Ie=0}$!==null?(Je=$.x,lt=$.y,At=$.z):(Je=0,lt=0,At=0);const mt=Pe.convert(z.format),De=Pe.convert(z.type);let wt;z.isData3DTexture?(fe.setTexture3D(z,0),wt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(fe.setTexture2DArray(z,0),wt=I.TEXTURE_2D_ARRAY):(fe.setTexture2D(z,0),wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const st=I.getParameter(I.UNPACK_ROW_LENGTH),Zt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Li=I.getParameter(I.UNPACK_SKIP_PIXELS),Jt=I.getParameter(I.UNPACK_SKIP_ROWS),vs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ne),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie);const Et=E.isDataArrayTexture||E.isData3DTexture,sn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const rn=ie.get(E),Wt=ie.get(z),qt=ie.get(rn.__renderTarget),va=ie.get(Wt.__renderTarget);K.bindFramebuffer(I.READ_FRAMEBUFFER,qt.__webglFramebuffer),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,va.__webglFramebuffer);for(let ri=0;ri<Me;ri++)Et&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ie.get(E).__webglTexture,B,Ie+ri),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ie.get(z).__webglTexture,oe,At+ri)),I.blitFramebuffer(Ne,Oe,xe,we,Je,lt,xe,we,I.DEPTH_BUFFER_BIT,I.NEAREST);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||ie.has(E)){const rn=ie.get(E),Wt=ie.get(z);K.bindFramebuffer(I.READ_FRAMEBUFFER,_h),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,xh);for(let qt=0;qt<Me;qt++)Et?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,B,Ie+qt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,B),sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,oe,At+qt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,oe),B!==0?I.blitFramebuffer(Ne,Oe,xe,we,Je,lt,xe,we,I.COLOR_BUFFER_BIT,I.NEAREST):sn?I.copyTexSubImage3D(wt,oe,Je,lt,At+qt,Ne,Oe,xe,we):I.copyTexSubImage2D(wt,oe,Je,lt,Ne,Oe,xe,we);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else sn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(wt,oe,Je,lt,At,xe,we,Me,mt,De,xt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,oe,Je,lt,At,xe,we,Me,mt,xt.data):I.texSubImage3D(wt,oe,Je,lt,At,xe,we,Me,mt,De,xt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,Je,lt,xe,we,mt,De,xt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,Je,lt,xt.width,xt.height,mt,xt.data):I.texSubImage2D(I.TEXTURE_2D,oe,Je,lt,xe,we,mt,De,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,st),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Zt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Li),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,vs),oe===0&&z.generateMipmaps&&I.generateMipmap(wt),K.unbindTexture()},this.copyTextureToTexture3D=function(E,z,W=null,$=null,B=0){return es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,W,$,B)},this.initRenderTarget=function(E){ie.get(E).__webglFramebuffer===void 0&&fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?fe.setTextureCube(E,0):E.isData3DTexture?fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?fe.setTexture2DArray(E,0):fe.setTexture2D(E,0),K.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,K.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Zn=(n,e,t,i,s,r)=>({name:n,action:e,next:t,opportunities:1,directDamagePercent:i,movement:s,color:r}),Y_={shieldCharger:{initial:"guard",guardBreak:{pressure:18,hits:3},phases:{guard:Zn("방어","guard","windup",60,1.5,7714798),windup:Zn("돌진 준비","charge","recovery",140,5,16753487),recovery:Zn("회복","recover","guard",130,0,8119486)}},frenzied:{initial:"windup",phases:{windup:Zn("광란 준비","frenzy","recovery",150,3.5,16744543),recovery:Zn("회복","recover","windup",125,0,8119486)}},disruptor:{initial:"prepare",phases:{prepare:Zn("교란 준비","prepareDisruption","disruption",100,1.7,13870591),disruption:Zn("교란 직전","disrupt","recovery",120,0,16753487),recovery:Zn("회복","recover","prepare",120,0,8119486)}}},j_=n=>n.behavior?Y_[n.behavior.archetype].phases[n.behavior.phase]:void 0,Z_={ball:"Ball Round",hollowPoint:"Hollow Point",lowRecoil:"Low-Recoil Round",plusP:"+P Round",relay:"Relay Round",frangible:"Frangible Round",suppression:"Suppression Round",execution:"Execution Round",kickback:"Kickback Round",laceration:"Laceration Round",retreat:"Retreat Round",advance:"Advance Round",mimic:"Mimic Round",explosive:"Explosive Round",highExplosive:"High-Explosive Round",stickyCharge:"Sticky Charge Round",incendiary:"Incendiary Round",highHeat:"High-Heat Round",lowHeat:"Low-Heat Round",accelerant:"Accelerant Round",ignition:"Ignition Round",kindling:"Kindling Round",wounding:"Wounding Round",serrated:"Serrated Round",retreatCutter:"Retreat Cutter",rupture:"Rupture Round",deepCut:"Deep-Cut Round",reopening:"Reopening Round",scar:"Scar Round",flatNose:"Flat Nose",heavy:"Heavy Round",reducedImpact:"Reduced-Impact Round",hammer:"Hammer Round",impactRelay:"Impact Relay Round",resonance:"Resonance Round",alternator:"Alternator Round",bridge:"Bridge Round",afterimage:"Afterimage Round",opening:"Opening Round",finisher:"Finisher Round",core:"Core Round",crosslink:"Crosslink Round",mosaic:"Mosaic Round",focus:"Focus Round",lightLoad:"Light-Load Round",mirror:"Mirror Round"},iu={ball:{family:"HEALTH",primaryPayload:"firepower"},hollowPoint:{family:"HEALTH",primaryPayload:"firepower"},lowRecoil:{family:"HEALTH",primaryPayload:"firepower"},plusP:{family:"HEALTH",primaryPayload:"firepower"},relay:{family:"HEALTH",primaryPayload:"firepower"},frangible:{family:"HEALTH",primaryPayload:"firepower"},suppression:{family:"HEALTH",primaryPayload:"firepower"},execution:{family:"HEALTH",primaryPayload:"firepower"},kickback:{family:"HEALTH",primaryPayload:"firepower"},laceration:{family:"HEALTH",primaryPayload:"firepower"},retreat:{family:"HEALTH",primaryPayload:"firepower"},advance:{family:"HEALTH",primaryPayload:"firepower"},wounding:{family:"WOUND",primaryPayload:"wound"},serrated:{family:"WOUND",primaryPayload:"wound"},retreatCutter:{family:"WOUND",primaryPayload:"wound"},rupture:{family:"WOUND",primaryPayload:"wound"},deepCut:{family:"WOUND",primaryPayload:"wound"},reopening:{family:"WOUND",primaryPayload:"wound"},scar:{family:"WOUND",primaryPayload:"wound"},explosive:{family:"EXPLOSION",primaryPayload:"explosive"},highExplosive:{family:"EXPLOSION",primaryPayload:"explosive"},stickyCharge:{family:"EXPLOSION",primaryPayload:"explosive"},flatNose:{family:"IMPACT",primaryPayload:"actionShock"},reducedImpact:{family:"IMPACT",primaryPayload:"actionShock"},hammer:{family:"IMPACT",primaryPayload:"actionShock"},impactRelay:{family:"IMPACT",primaryPayload:"actionShock"},resonance:{family:"IMPACT",primaryPayload:"actionShock"},heavy:{family:"IMPACT",primaryPayload:"actionShock"},incendiary:{family:"BURN",primaryPayload:"burn"},highHeat:{family:"BURN",primaryPayload:"burn"},lowHeat:{family:"BURN",primaryPayload:"burn"},accelerant:{family:"BURN",primaryPayload:"burn"},ignition:{family:"BURN",primaryPayload:"burn"},kindling:{family:"BURN",primaryPayload:"firepower"},mimic:{family:"HEALTH",primaryPayload:"firepower"},alternator:{family:"HEALTH",primaryPayload:"firepower"},bridge:{family:"HEALTH",primaryPayload:"firepower"},afterimage:{family:"HEALTH",primaryPayload:"firepower"},opening:{family:"HEALTH",primaryPayload:"firepower"},finisher:{family:"HEALTH",primaryPayload:"firepower"},core:{family:"HEALTH",primaryPayload:"firepower"},crosslink:{family:"HEALTH",primaryPayload:"firepower"},mosaic:{family:"HEALTH",primaryPayload:"firepower"},focus:{family:"HEALTH",primaryPayload:"firepower"},lightLoad:{family:"HEALTH",primaryPayload:"firepower"},mirror:{family:"HEALTH",primaryPayload:"firepower"}},ze=(n,e,t,i,s,r,a,o=0,c=0,l=1,u={})=>({...iu[n],primaryEffects:[iu[n].primaryPayload],category:u.rules?.some(d=>d.layer==="magazine")?"layout":u.rules?.length?"sequence":"direct",layers:["enemy",...new Set(u.rules?.map(d=>d.layer)??[])],rules:[],id:n,name:e,englishName:Z_[n],shortName:t,role:i,rarity:"common",tags:s,color:r,cssColor:`#${r.toString(16).padStart(6,"0")}`,firepower:a,wound:o,explosive:0,burn:0,burnDamage:0,actionShock:c,recoil:l,...u}),bt={ball:ze("ball","표준탄","표준탄","기준 체력 피해",["health"],14206626,5,0,0,1,{supply:"infinite"}),hollowPoint:ze("hollowPoint","중공탄","중공탄","현재 체력 10당 피해 +1, 최대 +3",["health"],16747681,3,0,0,1,{healthScale:{divisor:10,cap:3}}),lowRecoil:ze("lowRecoil","저반동탄","저반동","기본 화력 3",["health"],10733262,3,0,0,0),plusP:ze("plusP","고압탄","고압탄","높은 피해 · 반동 3",["health"],15310949,8,0,0,3),relay:ze("relay","연계탄","연계탄","바로 다음 탄 화력 +4",["health"],13613550,2,0,0,0,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"firepower",mode:"add",amount:4}}]}),frangible:ze("frangible","파쇄탄","파쇄","취약한 적에게 피해 +2",["health"],15833773,4,0,0,1,{vulnerableBonus:2}),suppression:ze("suppression","제압탄","제압","충격으로 다음 행동이 중단될 적에게 피해 +3",["health"],9221324,3,0,0,1,{suppressedBonus:3}),execution:ze("execution","처형탄","처형","체력 30% 이하 적에게 피해 +4",["health"],15104119,3,0,0,1,{execution:{percent:30,bonus:4}}),kickback:ze("kickback","반동탄","반동탄","기본 화력 2",["health"],16168813,2,0,0,0),laceration:ze("laceration","열상탄","열상","기본 화력 5 · 취약 대상 체력 피해 +100%",["health"],15038874,5,0,0,1,{vulnerableDamagePercentBonus:50}),retreat:ze("retreat","후퇴탄","후퇴","현재 거리에서 사격 후 2m 후퇴",["health"],10274978,3,0,0,1,{moveAfter:2}),advance:ze("advance","돌진탄","돌진탄","2m 전진한 거리에서 강한 사격",["health"],14982003,6,0,0,2,{moveBefore:-2}),wounding:ze("wounding","절개탄","절개탄","피해 2 · 상처 +3 · 임계치 도달 시 취약",["wound"],14977961,2,3),serrated:ze("serrated","톱니탄","톱니","피해 2 · 상처 +5 · 반동 3",["wound"],13593229,2,5,0,3),retreatCutter:ze("retreatCutter","후퇴 절개탄","후퇴 절개","피해 1 · 상처 +2 · 사격 후 2m 후퇴",["wound"],10714012,1,2,0,1,{moveAfter:2}),rupture:ze("rupture","파열탄","파열탄","이 탄으로 취약 발동 시 추가 피해 4",["wound"],13920653,2,3,0,1,{vulnerableTriggerDamage:4}),deepCut:ze("deepCut","심부 절개탄","심부 절개","이 탄으로 취약 발동 시 지속시간 +1턴",["wound"],11823772,2,3,0,1,{vulnerableExtraTurns:1}),reopening:ze("reopening","재개방탄","재개방탄","사격 시작 시 취약 상태인 표적에게 상처 +3",["wound"],15833275,2,3,0,1,{vulnerableWoundBonus:3}),scar:ze("scar","흉터탄","흉터탄","이 탄으로 취약 발동 시 초과분에 더해 상처 최대 2 보존 · 임계치 미만 유지",["wound"],12226206,2,3,0,1,{woundRetention:2}),explosive:ze("explosive","폭발탄","폭발탄","폭발 +2 · 충격 탄약 명중 시 전량 기폭",["explosive"],16753485,3,0,0,1,{explosive:2}),highExplosive:ze("highExplosive","고폭탄","고폭탄","폭발 +3 · 높은 화력과 반동 · 충격 탄약으로 기폭",["explosive"],16740669,4,0,0,3,{explosive:3}),stickyCharge:ze("stickyCharge","접착폭약탄","접착폭약탄","폭발 +4 · 낮은 화력 · 충격 탄약으로 기폭",["explosive"],16764259,1,0,0,2,{explosive:4}),flatNose:ze("flatNose","평두탄","평두","충격 +4",["impact"],7399122,1,0,4),reducedImpact:ze("reducedImpact","저충격탄","저충격탄","충격 +2 · 반동 없음",["impact"],11000015,1,0,2,0),hammer:ze("hammer","강타탄","강타탄","충격 +6 · 반동 3",["impact"],4834483,1,0,6,3),impactRelay:ze("impactRelay","연쇄충격탄","연쇄충격","바로 다음 탄 충격 +3 · 충격 없는 탄도 적용",["impact"],8635903,1,0,1,1,{rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"actionShock",mode:"add",amount:3}}]}),resonance:ze("resonance","충격증폭탄","충격증폭탄","충격 +2 · 현재 충격 2당 추가 +1, 추가 최대 +4",["impact"],11319295,1,0,2,1,{shockScale:{divisor:2,cap:4}}),heavy:ze("heavy","중량탄","중량","피해 3 · 충격 +2 · 반동 2",["impact","health"],13145599,3,0,2,2,{primaryEffects:["firepower","actionShock"]}),incendiary:ze("incendiary","소이탄","소이탄","일반 화상 피해",["burn"],16750927,3,0,0,1,{burn:8,burnDamage:2}),highHeat:ze("highHeat","고열탄","고열탄","고반동 강한 화상 피해",["burn"],16737086,2,0,0,3,{rarity:"uncommon",burn:12,burnDamage:3}),lowHeat:ze("lowHeat","저열탄","저열탄","저반동 약한 화상 피해",["burn"],16761981,2,0,0,0,{burn:4,burnDamage:1}),accelerant:ze("accelerant","연소촉진탄","연소촉진","바로 다음 탄 화상 축적 +50% · 소수점 버림",["burn"],15382622,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,rules:[{layer:"ammo",condition:{type:"always"},action:{type:"next",target:"burn",mode:"percent",amount:50}}]}),ignition:ze("ignition","점화탄","점화탄","낮은 피해, 누적 화상이 높을수록 강한 화상 피해",["burn"],16091223,1,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,burnScalePercent:50}),kindling:ze("kindling","발화탄","발화탄","점화 상태 추가 피해",["burn"],16765048,3,0,0,1,{rarity:"uncommon",burn:2,burnDamage:1,ignitedBonus:3}),mimic:ze("mimic","복사탄","복사탄","직전 탄의 계산된 주효과를 100% 복사 · 첫 발은 효과 없음",["health"],13087214,0,0,0,1,{rarity:"uncommon",rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"copyPrevious",percent:100}}]}),alternator:ze("alternator","교차탄","교차탄","직전 탄과 다른 계열이면 화력 +4",["health"],9551836,2,0,0,1,{rules:[{layer:"ammo",condition:{type:"previousFamily",relation:"different"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),bridge:ze("bridge","매개탄","매개탄","직전·다음 탄의 계열이 다르면 다음 탄 주효과 +50% · 소수점 버림",["health"],11385817,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"bridgeDifferent"},action:{type:"next",target:"primary",mode:"percent",amount:50}}]}),afterimage:ze("afterimage","잔향탄","잔향탄","화력 1 + 직전 탄 주효과 50% 재발동 · 소수점 버림",["health"],11904713,1,0,0,0,{rules:[{layer:"ammo",condition:{type:"previousExists"},action:{type:"replayPrevious",percent:50}}]}),opening:ze("opening","초탄","초탄","첫 장전 칸이면 화력 +3",["health"],15454101,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"first"},action:{type:"self",target:"primary",mode:"add",amount:3}}]}),finisher:ze("finisher","종결탄","종결탄","마지막 장전 칸이면 화력 +4",["health"],15314574,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"last"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),core:ze("core","중심탄","중심탄","첫·마지막 장전 칸이 아니면 화력 +2",["health"],13551781,4,0,0,1,{rules:[{layer:"magazine",condition:{type:"interior"},action:{type:"self",target:"primary",mode:"add",amount:2}}]}),crosslink:ze("crosslink","교차배열탄","교차배열","양옆 장전 탄의 계열이 다르면 화력 +4",["health"],9360063,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"adjacentDifferent"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),mosaic:ze("mosaic","혼합탄","혼합탄","장전 계열 수 −1만큼 화력 증가 · 최대 +4",["health"],13673683,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"familyDiversity"},scaleBy:"extraFamilies",action:{type:"self",target:"primary",mode:"add",amount:1}}]}),focus:ze("focus","집중탄","집중탄","모든 장전 탄이 같은 계열이면 화력 +4",["health"],11452129,2,0,0,1,{rules:[{layer:"magazine",condition:{type:"monoFamily"},action:{type:"self",target:"primary",mode:"add",amount:4}}]}),lightLoad:ze("lightLoad","경량장전탄","경량장전","빈 칸마다 화력 +2 · 장탄수를 줄일수록 강화",["health"],12112828,4,0,0,0,{rules:[{layer:"magazine",condition:{type:"emptySlots"},scaleBy:"emptySlots",action:{type:"self",target:"primary",mode:"add",amount:2}}]}),mirror:ze("mirror","대칭탄","대칭탄","장전 순서 반대편 탄이 같은 계열이면 화력 +3 · 자기 자신 제외",["health"],11194074,3,0,0,1,{rules:[{layer:"magazine",condition:{type:"symmetricSame"},action:{type:"self",target:"primary",mode:"add",amount:3}}]})},xd={muted:!1,volume:.65},J_=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:xd.volume));class K_{context;masterGain;preferences={...xd};active=!0;activityRevision=0;unavailable=!1;prepare(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();e&&this.resumeContext(e)}setPreferences(e){this.preferences={muted:e.muted,volume:J_(e.volume)},this.applyMasterGain()}setActive(e){this.active=e;const t=++this.activityRevision,i=this.context;i&&(e?!this.preferences.muted&&this.preferences.volume>0&&this.resumeContext(i):(this.applyMasterGain(!0),i.state==="running"&&i.suspend().then(()=>{this.active&&t!==this.activityRevision&&this.resumeContext(i)}).catch(()=>{})))}insertRound(e,t){this.tone(430+bt[e].wound*16+t*18,.045,.045,"square"),this.tone(180,.028,.025,"triangle",.022)}magazineSeat(){this.noise(.055,.05,760),this.tone(145,.07,.08,"square"),this.tone(520,.035,.035,"triangle",.045)}magazineRelease(){this.tone(185,.04,.05,"square"),this.noise(.075,.035,620,.025)}slidePull(){this.noise(.13,.035,980),this.tone(165,.1,.04,"sawtooth")}slideRelease(){this.noise(.045,.06,1250),this.tone(245,.055,.075,"square"),this.tone(720,.025,.028,"triangle",.025)}shot(e){const t=bt[e];this.noise(t.recoil>=3?.16:.12,t.recoil>=3?.16:.135,t.actionShock>0?1800:1250),this.tone(108-t.recoil*10,.11,.09,"sawtooth"),t.actionShock>0&&this.tone(880,.055,.025,"sine",.015)}explosion(){this.noise(.3,.18,550),this.tone(70,.24,.12,"sine")}impact(e){bt[e].recoil>=3?(this.noise(.09,.065,2100),this.tone(285,.06,.035,"square")):this.tone(bt[e].actionShock>0?390:310,.045,.035,"triangle")}growl(){this.tone(72,.18,.024,"sawtooth")}death(){this.noise(.24,.04,480),this.tone(105,.35,.045,"sawtooth"),this.tone(62,.42,.035,"square",.13)}getContext(){if(!(this.unavailable||typeof AudioContext>"u"))try{return this.context??=new AudioContext,this.masterGain||(this.masterGain=this.context.createGain(),this.masterGain.connect(this.context.destination)),this.applyMasterGain(!0),this.context}catch{this.unavailable=!0;return}}tone(e,t,i,s,r=0){const a=this.getPlayableContext();if(!a)return;const o=a.currentTime+r,c=a.createOscillator(),l=a.createGain();c.type=s,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(40,e*.72),o+t),l.gain.setValueAtTime(Math.max(i,.001),o),l.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(l).connect(this.masterGain),c.start(o),c.stop(o+t)}noise(e,t,i,s=0){const r=this.getPlayableContext();if(!r)return;const a=Math.max(1,Math.floor(r.sampleRate*e)),o=r.createBuffer(1,a,r.sampleRate),c=o.getChannelData(0);for(let p=0;p<a;p+=1)c[p]=(Math.random()*2-1)*Math.pow(1-p/a,2.4);const l=r.createBufferSource(),u=r.createBiquadFilter(),d=r.createGain();u.type="lowpass",u.frequency.value=i,d.gain.value=t,l.buffer=o,l.connect(u).connect(d).connect(this.masterGain),l.start(r.currentTime+s)}getPlayableContext(){if(!this.active||this.preferences.muted||this.preferences.volume===0)return;const e=this.getContext();if(!(!e||e.state!=="running"))return e}applyMasterGain(e=!1){if(!this.masterGain||!this.context)return;const t=this.active&&!this.preferences.muted?this.preferences.volume:0,i=this.context.currentTime;this.masterGain.gain.cancelScheduledValues(i),e?this.masterGain.gain.setValueAtTime(t,i):this.masterGain.gain.setTargetAtTime(t,i,.025)}resumeContext(e){!this.active||this.preferences.muted||this.preferences.volume===0||e.state!=="suspended"||e.resume().then(()=>this.applyMasterGain()).catch(()=>{})}}const Q_=.5,ex=2,tx={speed:1},nx=n=>Math.min(ex,Math.max(Q_,Number.isFinite(n)?n:tx.speed)),ut={weaponReloadTransition:280,magazinePresent:210,roundInsert:210,roundSettle:55,magazineInspectMove:240,magazineInspectHold:560,magazineApproach:360,magazineSeat:210,magazineSeatingPause:90,slidePull:180,slideHold:65,slideRelease:135,chamberCheckMove:150,chamberCheckHold:105,chamberCheckReturn:170,roughAim:280,preciseAim:220,shotTravel:185,shotSettle:120,reacquireBase:170,reacquirePerRecoil:45,hitReaction:145,impact:170,magazineRelease:95,magazineDiscard:360,advance:600,death:650,spawn:480},Fn={magazineApproachDistance:.72,slideTravel:.34,chamberCheckSlideTravel:.04,weaponRecoil:.19,cameraShake:.032,hitLean:.11},Bt={smokePoolSize:6,smokeLifetime:900,smokeInitialScale:.15,smokeExpansion:1.05,smokeInitialOpacity:.5,smokeFadeDelay:.2,smokeMuzzleOffset:.16,smokeForwardSpeed:.42,smokeUpSpeed:.38,smokeOutwardSpeed:.16,casingPoolSize:6,casingLifetime:950,casingScale:.78,casingGravity:2.8,casingUpSpeed:1.05,casingOutwardSpeed:1.2},ix={interpolationSpeed:9,tintColor:16738120,emissiveColor:16730140,maxEmissiveIntensity:1.1,stops:[[0,0,0],[25,.22,.08],[50,.4,.23],[100,.64,.56],[150,.8,1]]},sx=n=>{if(!Number.isFinite(n)||n<0)throw new Error("재조준 시간에는 0 이상의 연출 강도이 필요합니다.");return Math.round(ut.reacquireBase+n*ut.reacquirePerRecoil)},Xi={portraitMaxWidth:600,portraitMinAspectRatio:1.2,tabletPortraitMaxWidth:900,tabletLandscapeMaxWidth:1220,tabletLandscapeMinHeight:650,compactLandscapeMaxHeight:500},yd=(n,e)=>{const t=Math.max(n,1),i=Math.max(e,1),s=t>i;return t<=Xi.portraitMaxWidth&&i/t>=Xi.portraitMinAspectRatio?"portrait":i<=Xi.compactLandscapeMaxHeight&&s?"compact-landscape":!s&&t<=Xi.tabletPortraitMaxWidth?"tablet-portrait":s&&t<=Xi.tabletLandscapeMaxWidth&&i>=Xi.tabletLandscapeMinHeight?"tablet-landscape":"desktop"},rx=()=>({width:window.visualViewport?.width??window.innerWidth,height:window.visualViewport?.height??window.innerHeight}),Md={weaponRest:{x:.66,y:.92},weaponInsertion:{x:.65,y:.92},weaponAim:{x:.66,y:.92},magazineLoad:{x:.32,y:.92},magazineInspect:{x:.35,y:.92}},ax=(n,e,t)=>{const i=t.x*2-1,s=1-t.y*2,r=new pt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,a=r[0]-i*r[3],o=r[4]-i*r[7],c=(r[8]-i*r[11])*n.z+r[12]-i*r[15],l=r[1]-s*r[3],u=r[5]-s*r[7],d=(r[9]-s*r[11])*n.z+r[13]-s*r[15],p=a*u-l*o;return Math.abs(p)<Number.EPSILON||(n.x=(-c*u+o*d)/p,n.y=(-a*d+c*l)/p),n},ox=(n,e,t,i,s,r=Md)=>{const a=(f,g,v,m,h)=>{const y=m.clone().multiplyScalar(v).applyQuaternion(g).add(f),x=ax(y.clone(),e,h);f.add(x.sub(y))},o=new et().setFromEuler(new St(-.02,-.04,-.08)),c=new et().setFromEuler(new St(-.02,-.04,-.08)),l=new et().setFromEuler(new St(-.04,.02,-.12)),u=new et().setFromEuler(new St(.015,-.08,.035)),d=n.pistolScale*n.insertionScaleFactor;a(n.weaponRest,o,n.pistolScale,t,r.weaponRest),a(n.weaponInsertion,c,d,t,r.weaponInsertion);let p=tc(n.weaponAim,s);return a(n.weaponAim,p,n.pistolScale,t,r.weaponAim),p=tc(n.weaponAim,s),a(n.weaponAim,p,n.pistolScale,t,r.weaponAim),a(n.magazineLoad,l,n.magazineScale,i,r.magazineLoad),a(n.magazineInspect,u,n.magazineScale,i,r.magazineInspect),n},su=(n,e,t)=>{const i=n>=900&&n<=1220&&e>=420&&e<=620,s=t??(n<=600?"portrait":i?"tablet-landscape":yd(n,e));return s==="portrait"?{mode:s,weaponRest:new C(.5,1.65,3.72),weaponInsertion:new C(.58,1.82,3.48),weaponAim:new C(.82,1.55,3.62),magazineLoad:new C(-.56,2.08,4.04),magazineInspect:new C(-.48,2.3,3.98),pistolScale:.5,magazineScale:.72,cartridgeScale:.88,insertionScaleFactor:.85,cameraFov:48,cameraPosition:new C(0,2.15,7.6),cameraTarget:new C(0,1.55,-4.4)}:s==="tablet-portrait"?{mode:s,weaponRest:new C(.78,1.38,3.65),weaponInsertion:new C(.82,1.58,3.42),weaponAim:new C(.98,1.16,3.52),magazineLoad:new C(-.88,1.72,4.04),magazineInspect:new C(-.72,1.86,3.98),pistolScale:.68,magazineScale:.86,cartridgeScale:.96,insertionScaleFactor:.82,cameraFov:47,cameraPosition:new C(0,2.15,7.6),cameraTarget:new C(0,1.48,-4.4)}:s==="compact-landscape"?{mode:s,weaponRest:new C(1,1.12,3.65),weaponInsertion:new C(.92,1.4,3.38),weaponAim:new C(1,1.12,3.58),magazineLoad:new C(-.72,2.18,4.04),magazineInspect:new C(-.58,2.32,3.98),pistolScale:.82,magazineScale:.82,cartridgeScale:1.04,insertionScaleFactor:.78,cameraFov:46,cameraPosition:new C(0,2.15,7.6),cameraTarget:new C(0,1.4,-4.4)}:s==="tablet-landscape"?{mode:s,weaponRest:new C(1.05,.78,3.45),weaponInsertion:new C(1.18,1.12,3.22),weaponAim:new C(1.12,.84,3.4),magazineLoad:new C(-1.28,1.12,4.04),magazineInspect:new C(-1.05,1.27,3.98),pistolScale:.84,magazineScale:.92,cartridgeScale:1.04,insertionScaleFactor:.84,cameraFov:47,cameraPosition:new C(0,2.15,7.6),cameraTarget:new C(0,1.36,-4.4)}:{mode:s,weaponRest:new C(1.05,1.55,3.62),weaponInsertion:new C(.95,1.45,3.35),weaponAim:new C(1.15,.95,3.56),magazineLoad:new C(-1.08,1.5,4.04),magazineInspect:new C(-.88,1.62,3.98),pistolScale:.78,magazineScale:1,cartridgeScale:1.12,insertionScaleFactor:.85,cameraFov:43,cameraPosition:new C(0,2.15,7.6),cameraTarget:new C(0,1.4,-4.4)}},on=(n,e,t=e.weaponAim)=>n.set(nt.clamp(n.x,Math.min(e.weaponRest.x,t.x)-.18,Math.max(e.weaponRest.x,t.x)+.18),nt.clamp(n.y,Math.min(e.weaponRest.y,t.y)-.3,Math.max(e.weaponRest.y,t.y)+.3),nt.clamp(n.z,Math.min(e.weaponRest.z,t.z)-.35,Math.max(e.weaponRest.z,t.z)+.35)),tc=(n,e)=>{const t=e.clone().sub(n).normalize(),i=Math.abs(t.y)>.98?new C(0,0,1):new C(0,1,0),s=t.clone().cross(i).normalize(),r=s.clone().cross(t).normalize(),a=new pt().makeBasis(t,r,s);return new et().setFromRotationMatrix(a)},Be=(n,e,t=!0)=>{const i=new Ke(n,e);return i.castShadow=t,i},cx=()=>{const n=new it;n.name="pistolRoot",n.userData.weapon="P220";const e=new Mt;e.name="pistolStageAnchor",e.position.set(-.46,-.92,0),n.add(e);const t=new it,i=new tt({color:3159607,roughness:.45,metalness:.66}),s=new tt({color:8687758,roughness:.27,metalness:.82}),r=new tt({color:1054228,roughness:.34,metalness:.72}),a=new tt({color:1185814,roughness:.87,metalness:.05}),o=Be(new rt(1.28,.24,.42),i);o.position.set(.18,.22,0),n.add(o);const c=Be(new rt(.58,.2,.38),i);c.position.set(.7,.06,0),n.add(c);for(let F=0;F<3;F+=1){const V=Be(new rt(.065,.06,.42),r);V.position.set(.54+F*.16,-.065,0),n.add(V)}const l=Be(new rt(.12,.19,.12),r);l.position.set(-.66,.53,0),l.rotation.z=-.35,n.add(l);for(const F of[-.24,.24]){const V=Be(new rt(.22,.045,.04),r);V.position.set(-.24,.25,F),n.add(V)}const u=new it;u.name="pistolGrip",u.position.set(-.28,.08,0),u.rotation.z=-.18;const d=.98,p=Be(new rt(.48,d,.4),a);p.name="pistolGripBody",p.position.y=-.48,u.add(p);for(const F of[-.211,.211]){const V=Be(new rt(.34,.72,.025),i,!1);V.position.set(-.015,-.48,F),u.add(V);for(let N=0;N<5;N+=1){const G=Be(new rt(.26,.016,.018),r,!1);G.position.set(-.015,-.73+N*.12,F+Math.sign(F)*.018),u.add(G)}}const f=new Mt;f.name="magazineSeatAnchor",f.position.set(0,.32,0),u.add(f),n.add(u);const g=Be(new ei(.24,.035,7,18,Math.PI*1.16),i);g.position.set(.28,-.04,0),g.rotation.set(0,0,Math.PI*.95),n.add(g);const v=Be(new ei(.095,.024,6,12,Math.PI*.72),r);v.position.set(.22,-.04,0),v.rotation.set(0,0,-.2),n.add(v);const m=new sd;m.moveTo(-.79,-.185),m.lineTo(.79,-.185),m.lineTo(.79,.09),m.lineTo(.65,.185),m.lineTo(-.69,.185),m.lineTo(-.79,.08),m.closePath();const h=new Ec(m,{depth:.4,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1});h.translate(0,0,-.2);const y=Be(h,s);y.position.set(.2,.48,0),t.add(y);const x=Be(new rt(1.28,.08,.32),s);x.position.set(.07,.69,0),t.add(x);const _=Be(new rt(.46,.012,.31),r,!1);_.name="chamberWindow",_.position.set(.23,.742,.04),t.add(_);for(const F of[-.126,.206]){const V=Be(new rt(.47,.018,.018),s,!1);V.position.set(.23,.749,F),t.add(V)}const T=new Mt;T.name="chamberRoundSeat",T.position.set(.23,.752,.05),n.add(T);const R=new Mt;R.name="ejectionPort",R.position.set(.23,.67,.25),t.add(R);for(let F=0;F<5;F+=1){const V=Be(new rt(.025,.24,.475),r,!1);V.position.set(-.42+F*.07,.48,0),V.rotation.z=-.15,t.add(V)}const A=Be(new rt(.08,.1,.08),r);A.position.set(.88,.77,0);const P=Be(new rt(.12,.1,.26),r);P.position.set(-.53,.77,0),t.add(A,P),n.add(t);const M=Be(new Gt(.095,.095,1.4,16),r);M.rotation.z=Math.PI/2,M.position.set(.36,.48,0),n.add(M);const b=Be(new ei(.098,.026,8,16),s);b.position.set(1.01,.48,0),b.rotation.y=Math.PI/2,n.add(b);const w=new Mt;w.name="muzzle",w.position.set(1.13,.48,0),n.add(w);const D={barrel:new it,muzzle:new it,magazine:new it,optic:new it,rail:new it,grip:new it};return D.barrel.name="attachmentSocketBarrel",D.barrel.position.set(.83,.48,0),D.muzzle.name="attachmentSocketMuzzle",D.muzzle.position.set(1.08,.48,0),D.magazine.name="attachmentSocketMagazine",D.magazine.position.set(0,-.99,0),D.optic.name="attachmentSocketOptic",D.optic.position.set(-.29,.74,0),D.rail.name="attachmentSocketRail",D.rail.position.set(.68,-.18,0),D.grip.name="attachmentSocketGrip",D.grip.position.set(0,-.48,0),n.add(D.barrel,D.muzzle,D.rail),t.add(D.optic),u.add(D.magazine,D.grip),{root:n,materials:[i,s,r,a],stageAnchor:e,grip:u,gripBody:p,slide:t,muzzle:w,magazineSeatAnchor:f,ejectionPort:R,chamberRoundSeat:T,attachmentSockets:D}},lx=n=>{const e=new it;e.name=`attachment-${n}`;const t=gt[n],i=t.rarity==="advanced",s=new tt({color:1581088,roughness:.45,metalness:.65}),r=new tt({color:8227207,roughness:.3,metalness:.8}),a=new tt({color:198149,roughness:1}),o=new tt({color:12446034,emissive:7646229,emissiveIntensity:.6}),c=(l,u,d,p,f,g,v=s)=>{const m=Be(new rt(l,u,d),v);return m.position.set(p,f,g),e.add(m),m};if(t.slot==="barrel"){const l=Be(new Gt(.105,.105,.45,16),r);l.rotation.z=Math.PI/2,l.position.x=.15,e.add(l)}else if(t.slot==="muzzle"){const l=i?.38:.23;c(l,.26,.33,l/2,0,0,r);const u=Be(new Us(.092,16),a);u.rotation.y=Math.PI/2,u.position.x=l+.001,e.add(u);for(let d=0;d<(i?2:1);d+=1){const p=.1+d*.16;c(.075,.015,.23,p,.133,0,a);for(const f of[-1,1])c(.075,.09,.012,p,.035,f*.17,a)}}else if(t.slot==="magazine"){const l=i?.32:.12;if(c(.48,l,.38,0,-l/2,0,i?r:s),c(.54,.055,.42,0,-l,0),i)for(const u of[-1,1])c(.06,.17,.009,0,-.15,u*.196,a)}else if(t.slot==="optic"&&n!=="pistolScope")c(.12,.04,.17,1.17,.02,0),c(.075,.12,.09,1.17,.08,0,o);else if(n==="pistolScope"){c(.36,.055,.32,0,.025,0);for(const l of[-1,1])c(.09,.27,.038,.025,.18,l*.15,r);c(.09,.04,.34,.025,.32,0,r),c(.016,.23,.26,.025,.18,0,new tt({color:7789256,transparent:!0,opacity:.36,metalness:.1,roughness:.1})),c(.08,.007,.018,.025,.19,0,o),c(.1,.09,.07,-.05,.085,.18)}else if(t.slot==="rail"){if(c(i?.44:.32,i?.23:.14,i?.31:.22,0,-.02,0),n!=="tacticalLight"){const l=Be(new Us(.035,12),new Rt({color:15880266}));l.rotation.y=Math.PI/2,l.position.set(i?.225:.165,-.04,i?.09:0),e.add(l)}if(n!=="laserSight"){const l=Be(new Gt(.075,.075,.09,12),r);l.rotation.z=Math.PI/2,l.position.set(.23,-.02,-.055),e.add(l);const u=Be(new Us(.059,12),new Rt({color:15330507}));u.rotation.y=Math.PI/2,u.position.set(.28,-.02,-.055),e.add(u)}}else if(t.slot==="grip"){const l=new tt({color:i?8485217:3160885,roughness:.95,metalness:0});for(const u of[-1,1]){c(.38,.77,.035,-.015,0,u*.236,l);for(let d=0;d<7;d+=1){const p=c(.29,.014,.01,-.015,-.3+d*.1,u*.26);i&&(p.rotation.z=.35,c(.29,.014,.01,-.015,-.3+d*.1,u*.263).rotation.z=-.35)}for(const d of[-.3,.3]){const p=Be(new Gt(.025,.025,.015,8),r);p.rotation.x=Math.PI/2,p.position.set(-.015,d,u*.275),e.add(p)}}}return e},ux=()=>{const n=new it;n.name="magazineRoot";const e=new Mt;e.name="magazineStageAnchor",e.position.set(0,-.7,0),n.add(e);const t=new Mt,i=new it,s=[],r=new tt({color:3160374,roughness:.42,metalness:.7}),a=new tt({color:1120021,roughness:.5,metalness:.62}),o=new tt({color:593164,roughness:.7,metalness:.45}),c=1.08,l=Be(new rt(.46,c,.34),r);l.name="magazineBody",l.position.y=-.02,n.add(l),t.name="magazineInsertAnchor",t.position.set(0,.655,0),n.add(t);const u=Be(new rt(.3,.89,.018),a,!1);u.position.set(0,-.02,.18),n.add(u);for(let m=0;m<6;m+=1){const h=.35-m*.14,y=Be(new Si(.045,.09,4,8),o,!1);y.scale.set(1,1,.22),y.position.set(0,h,.205);const x=Be(new Si(.027,.058,4,8),new tt({color:16777215,roughness:.32,metalness:.2,emissive:1118481}),!1);x.scale.set(1,1,.2),x.position.set(0,h,.224),x.visible=!1,s.push(x),i.add(y,x)}const d=Be(new rt(.18,.12,.36),a);d.position.set(-.14,.58,0),d.rotation.z=-.18;const p=d.clone();p.position.x=.14,p.rotation.z=.18;const f=Be(new rt(.56,.13,.42),a);f.name="magazineBasePlate",f.position.y=-.61;const g=Be(new rt(.4,.025,.32),r,!1);g.position.y=-.69;const v=new it;return v.name="magazineFeedEnd",v.add(d,p),n.add(i,v,f,g),{root:n,stageAnchor:e,body:l,feedEnd:v,basePlate:f,magazineInsertAnchor:t,roundDisplay:i,witnessRounds:s}},bd=()=>{const n=new it,e=new tt({color:7374179,roughness:.94,emissive:528650}),t=new tt({color:4545347,roughness:1}),i=new tt({color:3163196,roughness:1}),s=new tt({color:1383449,roughness:1}),r=new tt({color:9612107,roughness:.8,emissive:1384454,emissiveIntensity:.2}),a=Be(new rt(.68,.38,.43),s);a.position.y=.12,n.add(a);const o=Be(new Si(.48,.78,6,10),i);o.name="body",o.position.y=.85,o.scale.set(1,1,.7),n.add(o);const c=Be(new rt(.52,.18,.025),r,!1);c.position.set(.08,.88,.36),c.rotation.z=-.15,n.add(c);const l=new it;l.position.set(.08,1.69,.03),l.rotation.z=-.08;const u=Be(new Ri(.4,1),e);u.scale.set(.86,1.08,.9),l.add(u);const d=Be(new rt(.31,.19,.31),t);d.position.set(.02,-.28,.06),l.add(d);const p=new Rt({color:13303642});for(const x of[-.13,.13]){const _=Be(new Bn(.035,6,5),p,!1);_.position.set(x,.06,.35),l.add(_)}n.add(l);const f=(x,_)=>{const T=new it;T.position.set(x*(_?.5:.24),_?1.18:.04,0);const R=Be(new Si(_?.12:.16,_?.58:.68,5,7),_?e:s);R.position.y=_?-.38:-.46,R.rotation.z=_?x*.1:0,T.add(R);const A=Be(new Si(_?.105:.14,_?.52:.62,5,7),_?t:s);return A.position.set(_?x*.08:0,_?-.84:-.97,_?.12:0),A.rotation.z=_?x*-.18:0,T.add(A),T},g=f(-1,!0),v=f(1,!0);g.rotation.x=.9,v.rotation.x=1.05;const m=f(-1,!1),h=f(1,!1);n.add(g,v,m,h);const y=Be(new ei(.58,.035,7,28),new Rt({color:16738632,transparent:!0,opacity:.82}),!1);return y.name="specialThreatHalo",y.position.set(.08,1.72,-.18),y.visible=!1,n.add(y),{root:n,torso:o,head:l,leftArm:g,rightArm:v,leftLeg:m,rightLeg:h,threatHalo:y}},ru=(n,e=1)=>{const t=new it;t.scale.setScalar(e);const i=new tt({color:13215062,roughness:.32,metalness:.78}),s=bt[n],r=new tt({color:s.color,roughness:.4,metalness:.26,emissive:s.color,emissiveIntensity:s.wound>0?.15:.05}),a=Be(new Gt(.055,.058,.27,10),i),o=Be(new Gt(.064,.064,.025,10),i);o.position.y=-.145;const c=Be(new bc(.055,.14,10),r);c.position.y=.205,t.add(a,o,c);const l=Object.fromEntries(Object.keys(bt).map((u,d)=>[u,d%4]));for(let u=0;u<l[n];u+=1){const d=Be(new ei(.059,.008,5,10),r,!1);d.rotation.x=Math.PI/2,d.position.y=.09-u*.045,t.add(d)}return t.userData.ammoType=n,t},{stops:Br,interpolationSpeed:dx,tintColor:hx,emissiveColor:fx,maxEmissiveIntensity:px}=ix,mx=Br.at(-1)[0];class gx{surfaces;glow=new Ze(fx);target=0;displayed=0;constructor(e){this.surfaces=e.map(t=>{const{color:i,emissive:s,emissiveIntensity:r}=t,a=Math.max(i.r,i.g,i.b);return{material:t,color:i.clone(),emissive:s.clone(),emissiveIntensity:r,tint:new Ze(hx).multiplyScalar(.12+a),glowStrength:.32+a}})}setHeat(e,t=!1){this.target=Math.min(e,mx),t&&this.apply(this.target)}update(e){if(this.displayed===this.target)return;const t=nt.damp(this.displayed,this.target,dx,e);this.apply(Math.abs(t-this.target)<.001?this.target:t)}apply(e){if(this.displayed=e,e===0){for(const{material:p,color:f,emissive:g,emissiveIntensity:v}of this.surfaces)p.color.copy(f),p.emissive.copy(g),p.emissiveIntensity=v;return}const t=Br.findIndex(p=>e<=p[0]),[i,s,r]=Br[t-1],[a,o,c]=Br[t],l=(e-i)/(a-i),u=nt.lerp(s,o,l),d=nt.lerp(r,c,l)*px;for(const{material:p,color:f,emissive:g,emissiveIntensity:v,tint:m,glowStrength:h}of this.surfaces){p.color.copy(f).lerp(m,u);const y=d*h;p.emissive.setRGB(g.r*v+this.glow.r*y,g.g*v+this.glow.g*y,g.b*v+this.glow.b*y),p.emissiveIntensity=1}}}const vx={remnant:[5268814,12297339,12445787],pouncer:[7690060,13868402,16755801],rambeast:[5333355,12238001,7463146],burstSac:[7487812,14975586,16759366],artillery:[3624784,10136442,11990137],broodmother:[4800344,12031128,16755350],colossus:[4147788,13157283,14917202]};function _x(n,e){const t=new it,i=[],s=[],[r,a,o]=vx[n],c=new tt({color:r,roughness:.81,flatShading:!0}),l=new tt({color:3355705,roughness:.9,flatShading:!0}),u=new tt({color:a,roughness:.6,flatShading:!0}),d=new tt({color:o,emissive:o,emissiveIntensity:.32,roughness:.53}),p=new Rt({color:o}),f=new Ri(1,1),g=new rt,v=[c,l,u,d,p],m=new Set([f,g]);function h(w,D,O,F,V=t){m.add(w);const N=new Ke(w,D);return N.position.set(...O),N.scale.set(...F),N.castShadow=!0,V.add(N),N}function y(w,D,O=c,F=t){return h(f,O,w,D,F)}function x(w,D,O,F,V,N=t){const G=new C(...w),H=new C(...D),Y=H.clone().sub(G),ee=h(new Gt(F,O,Y.length(),6),V,w,[1,1,1],N);return ee.position.lerp(H,.5),ee.quaternion.setFromUnitVectors(new C(0,1,0),Y.normalize()),ee}function _(w,D,O,F,V,N=0){for(const[G,H]of w.entries())for(const Y of[-1,1]){const ee=new it;t.add(ee),i.push(ee),ee.position.set(Y*D,F,H);const ve=G%2===0?.19:-.18,Re=[Y*O*.7,N-F*.32,ve],qe=[Y*O,.04-F,ve+.12];x([0,0,0],Re,V,V*.7,c,ee),y(Re,[V,V,V],u,ee),x(Re,qe,V*.7,V*.28,l,ee),y(qe,[V*.8,.07,V*1.3],u,ee)}}function T(w,D,O){y([0,w,D],[O,O*.7,O*.88],c);for(const F of[-1,1])y([F*O*.59,w+O*.13,D+O*.7],[O*.17,.045,.05],p)}function R(w,D,O){const F=h(g,u,w,D);return F.rotation.z=O,s.push(F),F}let A=1,P=.68;if(n==="remnant"){const w=bd();e&&w.torso.material.color.setHex(8885110),w.root.scale.setScalar(.7),w.root.position.y=.94,t.add(w.root),i.push(w.leftLeg,w.rightLeg),A=1.49,P=.51}else if(n==="pouncer"){y([0,.64,-.17],[.35,.29,.88]),y([0,.67,-.71],[.39,.37,.46]),_([-.6,.47],.19,.46,.63,.14),T(.61,.72,.3),x([0,.74,-.8],[0,.97,-1.44],.14,.025,c);for(const w of[-.48,-.18,.12])x([0,.88,w],[0,1.08,w-.16],.1,.015,u);A=.7}else if(n==="rambeast"){y([0,.92,-.33],[.57,.53,.9]),y([0,1.13,.4],[.73,.7,.65]),_([-.57,.48],.32,.39,.9,.22),T(.92,.94,.52),R([0,1.1,1.25],[.85,.56,.22],0).rotation.x=-.33;for(const w of[-1,1])R([w*.46,1.55,.45],[.42,.19,.78],-w*.38);P=.89}else if(n==="burstSac"){y([0,.91,0],[.65,.79,.61],d);for(const w of[-1,1])y([w*.44,.78,.03],[.29,.61,.44],c),y([w*.29,1.36,.19],[.18,.29,.19],u);_([-.27,.3],.26,.33,.48,.13),T(.5,.5,.25),A=.96}else if(n==="artillery"){y([0,.49,-.05],[.65,.47,.77]),_([-.42,.39],.37,.45,.49,.18);const w=new it;w.position.set(0,.7,.13),w.rotation.x=.58,t.add(w),x([0,-.17,0],[0,.94,0],.21,.54,u,w),h(new Gt(.465,.465,.024,12),l,[0,.956,0],[1,1,1],w),y([0,.974,0],[.24,.02,.24],d,w);for(const D of[-1,1])y([D*.52,.63,-.08],[.22,.26,.39],d);A=1.08,P=.9}else if(n==="broodmother"){y([0,1.29,-.3],[.63,.72,.91]),y([0,1.25,.46],[.46,.41,.59]),_([-.67,-.11,.47],.36,.79,1.3,.14,.56);for(const[w,D]of[[-.4,-.46],[.39,-.46],[0,-.83]])y([w,.91,D],[.26,.43,.27],u),y([w,.8,D+.17],[.16,.19,.12],d);T(1.08,.89,.3),A=1.37,P=1.28}else{y([0,1.53,-.16],[1.19,.79,1.42]),y([0,1.67,.62],[1.04,.82,.81]),_([-.9,-.04,.78],.69,.63,1.47,.32,.15);for(const w of[-.88,-.16,.56])for(const D of[-1,1])R([D*.78,2.01,w],[.78,.35,.58],-D*.42);R([0,2.41,-.03],[.7,.35,1.48],.02),T(1.48,1.31,.6),R([0,1.82,1.52],[.88,.35,.48],0),A=1.74,P=1.51}const M=e?.69:n==="colossus"?1.24:1;t.scale.setScalar(M);const b=new it;return b.add(t),{root:b,rig:t,limbs:i,plates:s,organ:d,aimHeight:A*M,radius:P*M,bodyScale:M,dispose(){const w=new Set(v);b.traverse(D=>{if(D instanceof Ke){m.add(D.geometry);for(const O of Array.isArray(D.material)?D.material:[D.material])w.add(O)}}),m.forEach(D=>D.dispose()),w.forEach(D=>D.dispose()),b.removeFromParent()}}}const Pt=-.68,qi=5,ws=9.8,Yi=1.35;function au(n){n.removeFromParent(),n.geometry.dispose(),n.material.dispose()}class xx{root=new it;arena=new it;actors=new Map;effects=[];bounds={halfWidth:8,depth:16};selected=null;fresh=!0;time=0;constructor(){this.root.add(this.arena),this.buildRange()}buildRange(){const e=new tt({color:5596011,roughness:.96}),t=new tt({color:4543578,roughness:.86}),i=new tt({color:2700600,metalness:.38,roughness:.7}),s=new tt({color:1515811,metalness:.24,roughness:.82}),r=new tt({color:12295506,roughness:.9}),a=new Rt({color:12442576}),o=new Rt({color:16759130}),c=new rt,l=(f,g,v)=>{const m=new Ke(c,v);return m.position.set(...g),m.scale.set(...f),m.receiveShadow=!0,this.arena.add(m),m},u=Yi-ws,d=(Yi+u)/2;l([35,.15,34],[0,Pt-.13,d],s),l([qi*2+.26,.09,ws+.25],[0,Pt-.045,d],t);for(const f of[-1,1]){const g=f*(qi+.18);l([.22,.3,ws+.55],[g,Pt+.09,d],e),l([.068,.015,ws],[f*(qi-.05),Pt+.008,d],r),l([.4,4.4,15],[g+f*.58,Pt+2,d-.3],e);for(let v=0;v<4;v++){const m=u+1+v*2.7;l([.23,4.5,.23],[g+f*.33,Pt+2.1,m],i),l([.09,.08,1.5],[g+f*.37,Pt+.62,m+.85],a)}}l([18,6.1,.36],[0,Pt+2.85,u-.85],e);for(const f of[-1,1]){l([1.7,3.4,.18],[f*.88,Pt+1.7,u-.6],i),l([.11,3.55,.25],[f*1.82,Pt+1.75,u-.47],s);for(let g=0;g<4;g++)l([1.58,.038,.1],[f*.88,Pt+.45+g*.82,u-.45],s);l([.15,.29,.13],[f*2.1,Pt+2.67,u-.54],o);for(const g of[u,Yi])l([.9,.014,.12],[f*(qi-.48),Pt+.015,g],r)}l([4,.24,.34],[0,Pt+3.52,u-.5],s),l([2.7,.075,.08],[0,Pt+3.54,u-.28],a),l([18,.22,16],[0,Pt+4.66,d-1.5],s);for(const f of[u-.24,d,Yi]){l([11.5,.21,.2],[0,Pt+4.43,f],i);for(const g of[-1,1])l([1.35,.05,.1],[g*3.65,Pt+4.3,f],a)}for(const f of[-1,1])l([3,.15,.09],[f*3.9,Pt+1.03,u-.63],r),l([3.2,.54,.12],[f*3.8,Pt+.59,u-.64],i);this.arena.add(new ld(13163498,7836039,1.08));const p=new hd(12901866,1.45);p.position.set(3.4,6,-8),this.arena.add(p)}resize(e){const t=nt.degToRad(e.fov/2),i=e.position.z-Yi,s=(qi+.6)/(Math.tan(t)*e.aspect*.96);this.arena.position.z=-Math.max(0,s-i),this.arena.updateMatrixWorld(!0)}place(e){return new C(e.x*qi/this.bounds.halfWidth,Pt+.016,Yi-e.z*ws/this.bounds.depth)}sync(e,t,i){i&&(this.bounds=i),this.selected=t;const s=new Set;for(const r of e){if(r.hp<=0)continue;s.add(r.id);let a=this.actors.get(r.id);a&&(a.enemy.archetype!==r.archetype||a.death!==null)&&(this.removeActor(r.id),a=void 0);const o=this.place(r);if(a)r.hp<a.enemy.hp&&(a.hurt=1),o.equals(a.destination)||(a.origin.copy(a.model.root.position),a.destination.copy(o),a.move=0);else{const l=_x(r.archetype,!!r.ownerId),u=new Ke(new ua(l.radius+.04,l.radius+.16,40),new Rt({color:13041509,toneMapped:!1,side:pn}));u.rotation.x=-Math.PI/2,u.position.y=.014,l.root.add(u),l.root.position.copy(o),this.arena.add(l.root),a={enemy:r,model:l,ring:u,destination:o,origin:o.clone(),move:1,action:"",actionTime:0,hurt:0,death:null,birth:this.fresh?1:0,prepared:!1},this.actors.set(r.id,a)}r.prepared!==void 0&&(a.prepared=r.prepared),a.enemy={...r},a.ring.visible=r.id===t,a.model.rig.rotation.y=Math.atan2(-r.x,Math.max(.1,r.z))+(r.archetype==="remnant"?.06:.3);const c=Math.max(0,r.hp/r.maxHp);a.model.plates.forEach((l,u,d)=>{l.visible=u===0||c>.77*u/d.length})}for(const[r,a]of this.actors)s.has(r)||a.death!==null||(a.ring.visible=!1,a.death=0);this.fresh=!1,this.arena.updateMatrixWorld(!0)}target(e=this.selected){const t=e&&this.actors.get(e);return t?t.model.root.localToWorld(new C(0,t.model.aimHeight,.07)):new C(0,.65,-4)}pick(e){let t=1/0,i;for(const[s,r]of this.actors){if(r.death!==null)continue;const a=e.intersectObject(r.model.rig,!0).find(({object:o})=>o.visible);a&&a.distance<t&&(t=a.distance,i=s)}return i}addEffect(e,t,i){this.root.add(e),this.effects.push({mesh:e,age:0,duration:t,update:i}),i(0)}shot(e,t,i){const s=this.target(e),r=new Ke(new Gt(.014,.024,1,5),new Rt({color:16764791,transparent:!0,depthWrite:!1})),a=s.clone().sub(t);r.quaternion.setFromUnitVectors(new C(0,1,0),a.clone().normalize()),r.scale.y=a.length()*.27,this.addEffect(r,.1,c=>{r.position.lerpVectors(t,s,.14+.72*c),r.material.opacity=1-c});const o=this.actors.get(e);o&&(o.hurt=1),i>0&&this.flash(s,Math.min(1.1,.32+Math.sqrt(i)*.12),16753734)}burst(e){this.flash(this.target(e),1.35,16749397)}flash(e,t,i){const s=new Ke(new Ri(1,1),new Rt({color:i,transparent:!0,wireframe:!0,depthWrite:!1}));s.position.copy(e),this.addEffect(s,.32,r=>{s.scale.setScalar(.08+t*(1-(1-r)**2)),s.material.opacity=.92*(1-r)})}action(e,t,i){const s=this.actors.get(e);if(s&&(s.action=t,s.actionTime=0,s.prepared=["prepare","brace","aim","windup"].includes(t),t==="ranged")){const r=this.target(e),a=i.clone();a.y-=.32;const o=new Ke(new Ri(.19,1),new Rt({color:13363303}));this.addEffect(o,.28,c=>{o.position.lerpVectors(r,a,c)})}}tick(e){this.time+=e;for(const[t,i]of this.actors){const{model:s,enemy:r}=i;if(i.death!==null){i.death+=e;const v=Math.min(1,i.death/.28);s.rig.rotation.z=v*.95,s.rig.scale.setScalar(s.bodyScale*(1-v**2)),v>=1&&this.removeActor(t);continue}i.move=Math.min(1,i.move+e*3.6),i.actionTime=Math.min(1,i.actionTime+e*3.1),i.hurt=Math.max(0,i.hurt-e*5.5),i.birth=Math.min(1,i.birth+e*4),s.root.position.lerpVectors(i.origin,i.destination,nt.smoothstep(i.move,0,1));const a=Math.sin(this.time*3+r.z)*.018,o=Math.sin(i.move*Math.PI),c=Math.sin(i.actionTime*Math.PI),l=i.action==="leap"?o*.62:0,u=Math.sin(i.hurt*Math.PI),d=i.prepared&&["pouncer","rambeast","colossus"].includes(r.archetype),p=r.archetype==="colossus"?(1-r.hp/r.maxHp)*.065:0;s.rig.position.y=Math.abs(a)+l,s.rig.rotation.x=u*-.13+(d?.13:0)+p,(i.action==="charge"||i.action==="heavyAdvance")&&(s.rig.rotation.x+=o*.17),r.archetype==="artillery"&&i.prepared&&(s.rig.rotation.x-=.23),s.rig.rotation.z=u*.055;const f=s.bodyScale*(.56+.44*i.birth);s.rig.scale.set(f,f*(1+a-(d?.22:0)+(i.action==="summon"?.17*c:0)),f);const g=o*.18+.016;s.limbs.forEach((v,m)=>{v.rotation.x=Math.sin(this.time*6.8+m*2.32)*g}),s.organ.emissiveIntensity=i.prepared?.8+Math.sin(this.time*6)*.35:.34+u}for(let t=this.effects.length-1;t>=0;t--){const i=this.effects[t];i.age+=e,i.age>=i.duration?(au(i.mesh),this.effects.splice(t,1)):i.update(i.age/i.duration)}}removeActor(e){this.actors.get(e)?.model.dispose(),this.actors.delete(e)}reset(){this.actors.forEach((e,t)=>this.removeActor(t)),this.effects.forEach(e=>au(e.mesh)),this.effects.length=0,this.fresh=!0,this.selected=null,this.bounds={halfWidth:8,depth:16}}}class Sd{constructor(e){this.host=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setClearColor(527370,1),this.renderer.outputColorSpace=en,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Lu,this.renderer.domElement.setAttribute("aria-label","다가오는 감염체와 장전 동작을 보여 주는 3D 전투 화면"),this.host.append(this.renderer.domElement),this.renderer.domElement.addEventListener("pointerup",this.pickEnemy),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.scene.fog=new Jr(725262,.044),this.buildEnvironment(),this.buildActors(),this.buildShotEffectPools(),this.presentationDebug&&this.buildPresentationDebug(),this.resize(),window.addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",this.handleVisibilityChange),window.addEventListener("blur",this.handleBlur),window.addEventListener("focus",this.handleFocus),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(this.host)),this.audio.setActive(!this.paused),this.tick()}host;scene=new _p;legacyFloor=new it;labArena;camera=new tn(43,1,.1,100);renderer=new q_({antialias:!0,alpha:!1,powerPreference:"high-performance"});clock=new om;audio=new K_;enemyActors=[0,1].map(()=>({id:"",model:bd(),targetZ:-6.1,fallen:!1,special:!1,x:0,posture:""}));firingStance="hip";holdingAim=!1;actorIndex=0;get actor(){return this.enemyActors[this.actorIndex]}get zombieModel(){return this.actor.model}get zombieTargetZ(){return this.actor.targetZ}set zombieTargetZ(e){this.actor.targetZ=e}get zombieFallen(){return this.actor.fallen}set zombieFallen(e){this.actor.fallen=e}get specialThreat(){return this.actor.special}set specialThreat(e){this.actor.special=e}onSelectTarget;pistolModel=cx();weaponHeatVisual=new gx(this.pistolModel.materials);magazineModel=ux();muzzleFlash=new Ya(16757578,0,7);cartridges=[];muzzleSmokePool=[];casingPool=[];attachmentVisuals={};attachmentVisualIds={};presentationDebug=new URLSearchParams(window.location.search).get("presentationDebug")==="1";debugBounds={grip:new fn,magazineBody:new fn,magazineFull:new fn,magazineBase:new fn,magazineFeed:new fn};debugSmokeMarkers=[];debugOverlay;presentationState="대기";lastMagazineDiagnostic="아직 착좌하지 않음";lastSmokeDiagnostic="아직 발사하지 않음";magazineParentingDiagnostic="부모 전환 전";seatedMagazineLocalMatrix;layout=su(1280,720);baseAimQuaternion=new et;baseWeaponPosition=new C;elapsed=0;paused=document.hidden;windowBlurred=!1;animationInProgress=!1;resizeObserver;animationFrame=0;prototypeFlash=0;prototypeHeavyKick=!1;shotEffectSequence=0;playbackSpeed=1;firingSpeed=1;destroyed=!1;chamberCheckCleanup;destroy(){this.destroyed=!0,this.labArena?.reset(),this.chamberCheckCleanup?.(),cancelAnimationFrame(this.animationFrame),window.removeEventListener("resize",this.resize),window.visualViewport?.removeEventListener("resize",this.resize),document.removeEventListener("visibilitychange",this.handleVisibilityChange),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("focus",this.handleFocus),this.resizeObserver?.disconnect(),this.renderer.domElement.removeEventListener("pointerup",this.pickEnemy),this.debugOverlay?.remove(),this.audio.setActive(!1),this.scene.traverse(e=>{if(!(e instanceof Ke))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),this.renderer.dispose()}setAudioPreferences(e){this.audio.setPreferences(e)}setPlaybackSpeed(e){this.playbackSpeed=nx(e)}setExploring(e){for(const t of this.enemyActors)t.model.root.visible=!e&&!!t.id;this.pistolModel.root.visible=!e,this.magazineModel.root.visible=!e}isDestroyed(){return this.destroyed}setAttachments(e){for(const i of Object.keys(this.pistolModel.attachmentSockets)){const s=e[i],r=this.attachmentVisuals[i];if(this.attachmentVisualIds[i]!==s&&(r&&this.disposeObject(r),delete this.attachmentVisuals[i],delete this.attachmentVisualIds[i],s)){const a=lx(s);i==="magazine"?(a.position.y=-.675,this.magazineModel.root.add(a)):this.pistolModel.attachmentSockets[i].add(a),this.attachmentVisuals[i]=a,this.attachmentVisualIds[i]=s}}const t=e.muzzle;this.pistolModel.muzzle.position.x=1.13+(t==="compensator"?.23:t?.38:0)}wait(e){return this.tween(e,()=>{})}setTestDistance(e,t){const i=2+5*Math.log2(1+e);t&&this.resetZombie(i),this.setZombie(i,1,1),this.aimPistolAtTarget(this.getZombieTarget())}setWeaponHeat(e,t=!1){this.weaponHeatVisual.setHeat(e,t)}resetTestScene(e){this.resetTestEffects(),this.setTestDistance(e,!0)}resetTestEffects(){this.prototypeFlash=0,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0;for(const e of[...this.muzzleSmokePool,...this.casingPool])e.active=!1,e.root.visible=!1;this.presentationState="탄창 편집"}showTestShot(e,t=!1,i=0){this.showGunFlash(e,this.getZombieTarget(),t),i>0&&this.animateExplosion(this.getZombieTarget(),i)}showGunFlash(e,t,i){this.presentationState=e,this.aimPistolAtTarget(t),this.prototypeFlash=.14,this.prototypeHeavyKick=i,this.muzzleFlash.intensity=8,this.spawnMuzzleSmoke(),this.ejectShellCasing()}getLabArena(){if(!this.labArena){this.labArena=new xx,this.legacyFloor.visible=!1;for(const e of this.enemyActors)e.model.root.visible=!1;this.scene.add(this.labArena.root),this.scene.fog=new Jr(1450017,.027),this.renderer.setClearColor(1450017,1),this.resize()}return this.labArena}resetLabScene(){this.getLabArena().reset(),this.resetTestEffects(),this.resetWeaponPose(),this.setWeaponHeat(0,!0)}setLabEnemies(e,t,i){const s=this.getLabArena();s.sync(e,t,i),t&&this.prototypeFlash<=0&&this.aimPistolAtTarget(s.target(t))}showLabShot(e,t,i=!1,s=0){const r=this.getLabArena();this.showGunFlash(t,r.target(e),i),r.shot(e,this.pistolModel.muzzle.getWorldPosition(new C),s)}showLabAction(e,t){this.labArena?.action(e,t,this.camera.position)}showLabBurst(e){this.labArena?.burst(e)}showTestVictory(){this.zombieFallen=!0,this.zombieModel.root.rotation.z=1.38,this.zombieModel.root.position.y=-.78}setZombie(e,t,i,s="normal",r=!1){this.zombieTargetZ=1.1-e*.72;const a=1+Math.min(i-1,10)*.025;this.zombieModel.root.scale.setScalar(a);const o=this.zombieModel.torso.material,c={contaminator:6771775,groundshaker:5983042,screecher:4018785,shieldCharger:4348268,frenzied:7356985,disruptor:5849966};o.color.setHex(c[s]??3163196),o.emissive.setHex(r?16734986:t<.35?3346701:528650),o.emissiveIntensity=r?.75:.32,this.specialThreat=!!c[s],this.zombieModel.threatHalo.visible=this.specialThreat,this.zombieModel.threatHalo.material.color.setHex(s==="contaminator"?10211914:s==="groundshaker"?16747084:6932479)}setEnemies(e,t,i){for(const[s,r]of this.enemyActors.entries()){const a=e.find(c=>c.lane===s);if(r.model.root.visible=!!a,!a)continue;this.actorIndex=s,r.id!==a.id&&this.resetZombie(a.state.distance),r.id=a.id,this.setZombie(a.state.distance,a.state.hp/a.state.maxHp,1,a.state.type,a.state.ignitedActions>0);const o=j_(a.state);r.posture=a.state.behavior?.phase??"",o&&r.model.threatHalo.material.color.setHex(o.color),r.model.torso.rotation.x=r.posture==="guard"?-.1:r.posture==="windup"?.14:r.posture==="recovery"?.08:0,r.x=i?(s===0?-1:1)*(.78+a.state.distance*.075):0,r.model.root.position.x=r.x,r.model.threatHalo.visible=i&&a.id===t||r.special,i&&a.id===t&&!o&&r.model.threatHalo.material.color.setHex(13172557)}this.actorIndex=Math.max(0,this.enemyActors.findIndex(s=>s.id===t)),this.holdingAim&&!this.animationInProgress&&this.aimPistolAtTarget(this.getZombieTarget())}pickEnemy=e=>{const t=this.renderer.domElement.getBoundingClientRect(),i=new he((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),s=new cm;if(s.setFromCamera(i,this.camera),this.labArena){const a=this.labArena.pick(s);a&&this.onSelectTarget?.(a);return}const r=this.enemyActors.filter(a=>a.model.root.visible).map(a=>({actor:a,hit:s.intersectObject(a.model.root,!0)[0]})).filter(a=>a.hit).sort((a,o)=>a.hit.distance-o.hit.distance);r[0]&&this.onSelectTarget?.(r[0].actor.id)};async animateEnemyAdvance(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateAdvance(t)}finally{this.actorIndex=i}}}async animateEnemySpawn(e,t){const i=this.actorIndex,s=this.enemyActors.findIndex(r=>r.id===e);if(!(s<0)){this.actorIndex=s;try{await this.animateSpawn(t)}finally{this.actorIndex=i}}}setQuickFiring(e){this.firingSpeed=e?2:1}async animateLoading(e,t=!1){if(this.holdingAim=!1,t){this.audio.prepare(),this.clearCartridges(),this.resetWeaponPose(),this.resetCameraPose(),this.setMagazineRounds(e),this.magazineModel.root.visible=!0,this.magazineModel.roundDisplay.visible=!1,this.attachMagazineAtSeat(),this.aimPistolAtTarget(this.getZombieTarget()),this.animationInProgress=!1,this.presentationState="사격 준비";return}this.presentationState="탄약 삽입",this.animationInProgress=!0,this.audio.prepare(),await this.animateWeaponToReloadPose(),this.clearCartridges();const i=this.magazineModel.root;i.parent!==this.scene&&this.scene.attach(i),this.magazineModel.roundDisplay.visible=!0,this.setMagazineRounds([]),i.visible=!0,await this.animateMagazinePresentation();for(let f=0;f<e.length;f+=1){const g=e[f];if(!g)continue;const v=ru(g,this.layout.cartridgeScale);v.position.copy(this.layout.magazineLoad).add(new C(.16,.98,.02)),v.rotation.z=-.04,this.scene.add(v),this.cartridges.push(v),await this.gunTween(ut.roundInsert,m=>{const h=this.easeOutBack(m);v.position.y=nt.lerp(this.layout.magazineLoad.y+.98,this.layout.magazineLoad.y+.49,h),v.position.x=nt.lerp(this.layout.magazineLoad.x+.16,this.layout.magazineLoad.x+.02,h),v.rotation.z=nt.lerp(-.04,-.12,h),this.camera.position.y=this.layout.cameraPosition.y-Math.sin(m*Math.PI)*.018}),this.audio.insertRound(g,f),await this.gunWait(ut.roundSettle),v.visible=!1,this.setMagazineRounds(e.slice(0,f+1))}this.camera.position.y=this.layout.cameraPosition.y;const s=i.position.clone();await this.gunTween(ut.magazineInspectMove,f=>{const g=this.easeInOut(f);i.position.lerpVectors(s,this.layout.magazineInspect,g),i.rotation.set(nt.lerp(-.04,.015,g),nt.lerp(.02,-.08,g),nt.lerp(-.12,.035,g))}),await this.gunTween(ut.magazineInspectHold,f=>{this.presentationState="탄창 확인",i.rotation.y=-.08+Math.sin(f*Math.PI)*.11,i.position.y=this.layout.magazineInspect.y+Math.sin(f*Math.PI)*.025});const r=i.position.clone(),a=i.quaternion.clone(),o=this.pistolModel.root.position.clone(),c=this.pistolModel.root.quaternion.clone(),l=new et().setFromEuler(new St(-.02,-.04,-.08)),u=i.scale.x,d=this.layout.pistolScale*this.layout.insertionScaleFactor;if(await this.gunTween(ut.magazineApproach,f=>{this.presentationState="탄창 접근";const g=this.easeInOut(f);this.pistolModel.root.position.lerpVectors(o,this.layout.weaponInsertion,g),on(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.slerpQuaternions(c,l,g),this.pistolModel.root.scale.setScalar(nt.lerp(this.layout.pistolScale,d,g)),this.pistolModel.root.updateMatrixWorld(!0);const v=this.getMagazineInsertionPose(Fn.magazineApproachDistance,d);i.position.lerpVectors(r,v.position,g),i.quaternion.slerpQuaternions(a,v.quaternion,g),i.scale.setScalar(nt.lerp(u,d,g))}),this.magazineModel.roundDisplay.visible=!1,await this.gunTween(ut.magazineSeat,f=>{this.presentationState="탄창 착좌",this.pistolModel.root.position.y=this.layout.weaponInsertion.y+Math.sin(f*Math.PI)*.035,on(this.pistolModel.root.position,this.layout),this.pistolModel.root.updateMatrixWorld(!0);const g=this.getMagazineInsertionPose(nt.lerp(Fn.magazineApproachDistance,0,this.easeOutBack(f)),d);i.position.copy(g.position),i.quaternion.copy(g.quaternion)}),this.attachMagazineAtSeat(),this.magazineModel.roundDisplay.visible=!1,!this.isMagazineSeated())throw new Error("탄창이 실제 착좌 기준점에 도달하지 못했습니다.");this.presentationState="탄창 착좌 완료",this.captureMagazineDiagnostic(),this.audio.magazineSeat(),this.presentationDebug&&await this.wait(800),await this.gunWait(ut.magazineSeatingPause),await this.animateChamber();const p=e[0];if(!p)throw new Error("약실 확인에 사용할 탄약이 없습니다.");await this.animateChamberCheck(p),!this.destroyed&&(this.captureMagazineDiagnostic(),await this.animateAimSequence(d),this.clearCartridges(),this.animationInProgress=!1,this.presentationState="사격 준비")}async animateShot(e,t=0){this.presentationState=`발사 · ${bt[e].name}`,this.animationInProgress=!0;const i=bt[e],s=this.getZombieTarget();this.aimPistolAtTarget(s),this.pistolModel.root.updateMatrixWorld(!0);const r=this.createProjectile(e),a=new C;this.pistolModel.muzzle.getWorldPosition(a),r.position.copy(a),this.scene.add(r),this.muzzleFlash.color.setHex(i.color),this.muzzleFlash.intensity=bt[e].recoil>=3?10:7.5,this.spawnMuzzleSmoke(),this.ejectShellCasing(),this.audio.shot(e);const o=Fn.slideTravel*(bt[e].recoil>=3?1.12:1);await this.gunTween(ut.shotTravel,u=>{const d=Math.min(u*1.55,1);r.position.lerpVectors(a,s,d*d),this.pistolModel.slide.position.x=-o*Math.sin(Math.min(u*2.2,1)*Math.PI);const p=Math.sin(Math.min(u*1.7,1)*Math.PI),f=new et().setFromAxisAngle(new C(0,0,1),Fn.weaponRecoil*p),g=new C(1,0,0).applyQuaternion(this.baseAimQuaternion);this.pistolModel.root.quaternion.copy(this.baseAimQuaternion).multiply(f),this.pistolModel.root.position.copy(this.baseWeaponPosition).addScaledVector(g,-.075*p),on(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.camera.position.x=Math.sin(u*Math.PI*7)*Fn.cameraShake*(1-u),this.muzzleFlash.intensity=8*Math.max(0,1-u*4)}),this.disposeObject(r),this.audio.impact(e),t>0&&this.audio.explosion(),await Promise.all([this.animateImpact(e,s),this.animateHitReaction(e),...t>0?[this.animateExplosion(s,t)]:[]]);const c=this.pistolModel.root.position.clone(),l=this.pistolModel.root.quaternion.clone();await this.gunTween(ut.shotSettle,u=>{const d=this.easeInOut(u);this.pistolModel.root.position.lerpVectors(c,this.baseWeaponPosition,d),on(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(l,this.baseAimQuaternion,d)}),this.camera.position.x=this.layout.cameraPosition.x,this.pistolModel.slide.position.x=0,this.muzzleFlash.intensity=0,this.animationInProgress=!1,this.presentationState="발사 후 연기 잔류"}async animateMagazineDiscard(){this.holdingAim=!1,this.presentationState="탄창 배출",this.animationInProgress=!0;const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0),e.parent!==this.scene&&this.scene.attach(e),this.magazineModel.roundDisplay.visible=!1;const t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=t.clone().add(new C(-.04,-.18,.12)),a=i.clone().multiply(new et().setFromEuler(new St(.06,.02,-.08)));this.audio.magazineRelease(),await this.gunTween(ut.magazineRelease,l=>{const u=this.easeInOut(l);e.position.lerpVectors(t,r,u),e.quaternion.slerpQuaternions(i,a,u)}),this.presentationState="탄창 폐기";const o=r.clone().add(new C(-.72,-.82,.62)),c=a.clone().multiply(new et().setFromEuler(new St(1.35,-.28,-.72)));await this.gunTween(ut.magazineDiscard,l=>{const u=l*l;e.position.lerpVectors(r,o,u),e.quaternion.slerpQuaternions(a,c,l),e.scale.setScalar(nt.lerp(s,s*.9,l))}),e.visible=!1,e.position.copy(this.layout.magazineLoad),e.rotation.set(-.04,.02,-.12),e.scale.setScalar(this.layout.magazineScale),this.setMagazineRounds([]),await this.animateWeaponToReloadPose(),this.animationInProgress=!1,this.presentationState="탄창 폐기 완료"}async animateAdvance(e){this.audio.growl(),await this.animateDistanceChange(e)}async animateDistanceChange(e){const t=this.zombieModel.root.position.z,i=1.1-e*.72;await this.tween(ut.advance,s=>{this.zombieModel.root.position.z=nt.lerp(t,i,this.easeInOut(s)),this.zombieModel.root.position.x=this.actor.x+Math.sin(s*Math.PI*4)*.07}),this.zombieModel.root.position.x=this.actor.x,this.zombieTargetZ=i}async animateReacquisition(e,t=1){this.presentationState="재조준",this.animationInProgress=!0;const i=(e?1:.25)*t,s=this.baseWeaponPosition.clone(),r=s.clone().add(new C(-.025-i*.025,.015,0)),a=this.baseAimQuaternion.clone().multiply(new et().setFromAxisAngle(new C(0,0,1),Fn.weaponRecoil*(.18+i*.22))),o=sx(e?2:0);this.pistolModel.root.position.copy(r),this.pistolModel.root.quaternion.copy(a),await this.gunTween(o,c=>{const l=this.easeInOut(c);this.pistolModel.root.position.lerpVectors(r,s,l),on(this.pistolModel.root.position,this.layout,this.baseWeaponPosition),this.pistolModel.root.quaternion.slerpQuaternions(a,this.baseAimQuaternion,l)}),this.animationInProgress=!1,this.presentationState="재조준 완료"}async animateDeath(){this.zombieFallen=!0,this.audio.death(),await this.tween(ut.death,e=>{const t=this.easeInOut(e);this.zombieModel.root.rotation.z=t*1.38,this.zombieModel.root.rotation.x=t*-.25,this.zombieModel.root.position.y=-t*.78,this.zombieModel.leftArm.rotation.x=.9-t*.8,this.zombieModel.rightArm.rotation.x=1.05-t*1.05})}async animateSpawn(e){this.zombieFallen=!0;const t=this.zombieModel.root;t.visible=!0,t.rotation.set(0,0,0),t.position.set(this.actor.x,-.9,1.1-e*.72),await this.tween(ut.spawn,i=>{t.position.y=nt.lerp(-.9,0,this.easeOutBack(i))}),this.zombieTargetZ=t.position.z,this.zombieFallen=!1}resetZombie(e){this.zombieTargetZ=1.1-e*.72,this.zombieFallen=!1,this.zombieModel.root.visible=!0,this.zombieModel.root.rotation.set(0,0,0),this.zombieModel.root.position.set(0,0,this.zombieTargetZ),this.zombieModel.leftArm.rotation.x=.9,this.zombieModel.rightArm.rotation.x=1.05}buildActors(){for(const t of this.enemyActors)t.model.root.position.z=t.targetZ,t.model.root.visible=!1,this.scene.add(t.model.root);this.pistolModel.root.position.copy(this.layout.weaponRest),this.pistolModel.root.rotation.set(-.02,-.04,-.08);const e=new Ya(14741223,2.2,4.5);e.position.set(.2,1.25,1.2),this.pistolModel.root.add(e),this.muzzleFlash.position.set(0,0,0),this.pistolModel.muzzle.add(this.muzzleFlash),this.scene.add(this.pistolModel.root),this.scene.add(this.magazineModel.root),this.attachMagazineAtSeat()}buildEnvironment(){this.scene.add(this.legacyFloor),this.scene.add(new ld(10401701,526856,1.3));const e=new hd(14155745,2.35);e.position.set(-3,7,4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const t=new Ya(9240402,1.5,16);t.position.set(2.5,1.8,-5),this.scene.add(t);const i=new tt({color:1054483,roughness:.95,metalness:.05}),s=new Ke(new wi(28,35),i);s.rotation.x=-Math.PI/2,s.position.set(0,-.9,-5),s.receiveShadow=!0,this.legacyFloor.add(s);const r=new Rt({color:2372907,transparent:!0,opacity:.68});for(let l=0;l<8;l+=1){const u=new Ke(new wi(.025,18),r);u.rotation.x=-Math.PI/2,u.position.set((l-3.5)*1.4,-.892,-6),this.legacyFloor.add(u)}for(let l=0;l<12;l+=1){const u=new Ke(new wi(12,.018),r);u.rotation.x=-Math.PI/2,u.position.set(0,-.89,2-l*1.5),this.legacyFloor.add(u)}const a=new tt({color:1054740,roughness:1}),o=new Ke(new rt(.3,5,24),a);o.position.set(-5.6,1.4,-5);const c=o.clone();c.position.x=5.6,this.legacyFloor.add(o,c)}async animateChamber(){const e=this.pistolModel.slide;this.presentationState="슬라이드 후퇴",this.audio.slidePull(),await this.gunTween(ut.slidePull,t=>{e.position.x=nt.lerp(0,-.34,this.easeInOut(t))}),await this.gunWait(ut.slideHold),this.presentationState="슬라이드 후방 정지",this.audio.slideRelease(),this.presentationState="슬라이드 전진",await this.gunTween(ut.slideRelease,t=>{e.position.x=nt.lerp(-.34,0,this.easeOutBack(t))}),e.position.x=0}async animateChamberCheck(e){const t=this.pistolModel.root,i=this.pistolModel.slide,s=t.position.clone(),r=t.quaternion.clone(),a=t.scale.clone(),o=i.position.clone(),c=this.camera.position.clone(),l=this.camera.quaternion.clone(),u=s.clone().add(new C(this.layout.mode==="portrait"?-.16:-.18,this.layout.mode==="portrait"?.18:.16,this.layout.mode==="portrait"?.72:.34));on(u,this.layout);const d=r.clone().multiply(new et().setFromEuler(new St(.32,-.065,.045))),p=ru(e,.62);p.name="chamberedRoundInspection",p.rotation.z=-Math.PI/2,this.pistolModel.chamberRoundSeat.add(p);let f=!1;const g=()=>{f||(f=!0,t.position.copy(s),t.quaternion.copy(r),t.scale.copy(a),i.position.copy(o),this.camera.position.copy(c),this.camera.quaternion.copy(l),this.disposeObject(p),this.chamberCheckCleanup===g&&(this.chamberCheckCleanup=void 0))};this.chamberCheckCleanup=g;try{if(this.presentationState="약실 확인",await this.gunTween(ut.chamberCheckMove,v=>{if(f)return;const m=this.easeInOut(v);t.position.lerpVectors(s,u,m),t.quaternion.slerpQuaternions(r,d,m),i.position.x=nt.lerp(o.x,-Fn.chamberCheckSlideTravel,m)}),f||(await this.gunWait(ut.chamberCheckHold),f))return;await this.gunTween(ut.chamberCheckReturn,v=>{if(f)return;const m=this.easeInOut(v);t.position.lerpVectors(u,s,m),t.quaternion.slerpQuaternions(d,r,m),i.position.x=nt.lerp(-Fn.chamberCheckSlideTravel,o.x,m)})}finally{g()}}resetCameraPose(){this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget)}async animateMagazinePresentation(){const e=this.magazineModel.root,t=this.layout.magazineLoad.clone(),i=t.clone().add(new C(-.32,-.78,.16)),s=new et().setFromEuler(new St(-.04,.02,-.12)),r=s.clone().multiply(new et().setFromEuler(new St(-.08,.08,-.24)));e.position.copy(i),e.quaternion.copy(r),e.scale.setScalar(this.layout.magazineScale*.9),this.presentationState="탄창 꺼내기",await this.gunTween(ut.magazinePresent,a=>{const o=this.easeOutBack(a);e.position.lerpVectors(i,t,o),e.quaternion.slerpQuaternions(r,s,o),e.scale.setScalar(nt.lerp(this.layout.magazineScale*.9,this.layout.magazineScale,o))}),e.position.copy(t),e.quaternion.copy(s),e.scale.setScalar(this.layout.magazineScale)}async animateAimSequence(e){const t=this.pistolModel.root,i=t.position.clone(),s=t.quaternion.clone(),r=t.scale.x,a=this.getZombieTarget();t.scale.setScalar(this.layout.pistolScale),this.aimPistolAtTarget(a);const o=this.baseWeaponPosition.clone(),c=this.baseAimQuaternion.clone();t.position.copy(i),t.quaternion.copy(s),t.scale.setScalar(r);const l=o.clone().add(new C(-.09,.075,.035));on(l,this.layout,this.baseWeaponPosition);const u=c.clone().multiply(new et().setFromEuler(new St(0,-.025,.055)));this.presentationState="대략 조준",await this.gunTween(ut.roughAim,d=>{const p=this.easeInOut(d);t.position.lerpVectors(i,l,p),on(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(s,u,p),t.scale.setScalar(nt.lerp(e,this.layout.pistolScale,p)),this.camera.position.copy(this.layout.cameraPosition).add(new C(-.025*Math.sin(p*Math.PI),.014*Math.sin(p*Math.PI),-.035*Math.sin(p*Math.PI))),this.camera.lookAt(this.layout.cameraTarget)}),this.presentationState="정밀 조준",await this.gunTween(ut.preciseAim,d=>{const p=this.easeInOut(d);t.position.lerpVectors(l,o,p),on(t.position,this.layout,this.baseWeaponPosition),t.quaternion.slerpQuaternions(u,c,p);const f=1-p;this.camera.position.copy(this.layout.cameraPosition).add(new C(-.018*f,.008*f,-.025*f)),this.camera.lookAt(this.layout.cameraTarget)}),this.aimPistolAtTarget(a),this.resetCameraPose()}buildShotEffectPools(){for(let e=0;e<Bt.smokePoolSize;e+=1){const t=new it;t.name=`muzzleSmoke${e}`;const i=new Bn(1,6,5),s=new Rt({color:14870756,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),r=[new C(0,0,0),new C(.62,.35,.28),new C(1.05,.8,-.24)];for(let a=0;a<r.length;a+=1){const o=new Ke(i,s);o.renderOrder=20,o.position.copy(r[a]??new C),o.scale.setScalar(1-a*.18),t.add(o)}t.visible=!1,this.scene.add(t),this.muzzleSmokePool.push({root:t,material:s,velocity:new C,age:0,baseScale:1,active:!1})}for(let e=0;e<Bt.casingPoolSize;e+=1){const t=new it,i=new tt({color:13082699,roughness:.3,metalness:.82,transparent:!0}),s=new tt({color:3747096,roughness:.48,metalness:.45,transparent:!0}),r=new Ke(new Gt(.043,.048,.18,8),i),a=new Ke(new Gt(.054,.054,.018,8),i),o=new Ke(new Gt(.034,.034,.006,8),s);a.position.y=-.096,o.position.y=.093,r.castShadow=!0,a.castShadow=!0,t.add(r,a,o),t.visible=!1,this.scene.add(t),this.casingPool.push({root:t,materials:[i,s],velocity:new C,angularVelocity:new C,age:0,active:!1})}}buildPresentationDebug(){const e=document.createElement("pre");e.className="presentation-debug",e.dataset.testid="presentation-debug",e.setAttribute("aria-label","프레젠테이션 진단 정보"),this.host.append(e),this.debugOverlay=e;const t=(s,r,a)=>{const o=new Rt({color:a,depthTest:!1,toneMapped:!1}),c=new Ke(r,o);c.userData.presentationDebug=!0,c.renderOrder=1e3,s.add(c)};t(this.pistolModel.magazineSeatAnchor,new ei(.085,.018,8,20),65365),t(this.magazineModel.magazineInsertAnchor,new Tc(.055),16719925),t(this.pistolModel.muzzle,new Bn(.052,10,8),65535),t(this.pistolModel.ejectionPort,new rt(.085,.085,.085),16776960),t(this.pistolModel.root,new um(.25).geometry,16777215),t(this.magazineModel.root,new Ri(.048,0),16743167);const i=[65365,16719925,16743167,5609983,16750848];Object.values(this.debugBounds).forEach((s,r)=>{const a=new lm(s,i[r]??16777215);a.userData.presentationDebug=!0,a.renderOrder=999;const o=a.material;o.depthTest=!1,o.transparent=!0,o.opacity=.82,this.scene.add(a)});for(let s=0;s<this.muzzleSmokePool.length;s+=1){const r=new Ke(new Bn(.07,8,6),new Rt({color:16711935,depthTest:!1,toneMapped:!1}));r.name=`smokeDebugMarker${s}`,r.userData.presentationDebug=!0,r.visible=!1,r.renderOrder=1001,this.scene.add(r),this.debugSmokeMarkers.push(r)}}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}isDescendantOf(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parent}return!1}measureVisibleBounds(e,t){this.scene.updateMatrixWorld(!0);const i=new fn().makeEmpty(),s=t?t.matrixWorld.clone().invert():void 0;return e.traverse(r=>{if(!(r instanceof Ke)||r.userData.presentationDebug||!this.isEffectivelyVisible(r))return;r.geometry.computeBoundingBox();const a=r.geometry.boundingBox;if(a)for(const o of[a.min.x,a.max.x])for(const c of[a.min.y,a.max.y])for(const l of[a.min.z,a.max.z]){const u=new C(o,c,l).applyMatrix4(r.matrixWorld);s&&u.applyMatrix4(s),i.expandByPoint(u)}}),i}formatVector(e){return`${e.x.toFixed(3)}, ${e.y.toFixed(3)}, ${e.z.toFixed(3)}`}formatBounds(e){return e.isEmpty()?"표시 안 됨":`X[${e.min.x.toFixed(3)}, ${e.max.x.toFixed(3)}] Y[${e.min.y.toFixed(3)}, ${e.max.y.toFixed(3)}] Z[${e.min.z.toFixed(3)}, ${e.max.z.toFixed(3)}]`}captureMagazineDiagnostic(){const e=this.measureVisibleBounds(this.pistolModel.gripBody,this.pistolModel.grip),t=this.measureVisibleBounds(this.magazineModel.body,this.pistolModel.grip),i=this.measureVisibleBounds(this.magazineModel.root,this.pistolModel.grip),s=this.measureVisibleBounds(this.magazineModel.basePlate,this.pistolModel.grip),r=this.measureVisibleBounds(this.magazineModel.feedEnd,this.pistolModel.grip),a=Math.max(0,e.min.y-t.min.y),o=t.getCenter(new C).x-e.getCenter(new C).x,c=t.getCenter(new C).z-e.getCenter(new C).z,l=[];this.scene.traverse(u=>{u.name==="magazineRoot"&&l.push(u)}),this.lastMagazineDiagnostic=[`손잡이 축 손잡이 ${this.formatBounds(e)}`,`손잡이 축 탄창 몸체 ${this.formatBounds(t)}`,`손잡이 축 탄창 전체 ${this.formatBounds(i)}`,`손잡이 축 바닥판 ${this.formatBounds(s)}`,`손잡이 축 급탄부 ${this.formatBounds(r)}`,`몸체 하단 돌출 ${a.toFixed(4)} · 중심 X/Z 오차 ${o.toFixed(4)}/${c.toFixed(4)}`,`${this.magazineParentingDiagnostic} · 슬라이드 중 상대 변형 ${this.getSeatedMagazineLocalDrift()}`,`월드 손잡이 ${this.formatBounds(this.measureVisibleBounds(this.pistolModel.gripBody))}`,`월드 탄창 몸체 ${this.formatBounds(this.measureVisibleBounds(this.magazineModel.body))}`,`탄창 UUID ${this.magazineModel.root.uuid} · 장면 내 magazineRoot ${l.length}개`].join(`
`)}captureSmokeDiagnostic(e){this.scene.updateMatrixWorld(!0);const t=e.root.getWorldPosition(new C),i=t.clone().project(this.camera),s=this.renderer.domElement.clientWidth,r=this.renderer.domElement.clientHeight,a=(i.x*.5+.5)*s,o=(-i.y*.5+.5)*r,c=this.camera.position.distanceTo(t),l=r/(2*Math.tan(nt.degToRad(this.camera.fov)/2)*Math.max(c,.001)),u=e.root.scale.x*2*l;this.lastSmokeDiagnostic=[`월드 ${this.formatVector(t)}`,`NDC ${this.formatVector(i)} · 화면 ${a.toFixed(1)}, ${o.toFixed(1)} px`,`추정 지름 ${u.toFixed(1)} px · 불투명도 ${e.material.opacity.toFixed(3)} · 나이 ${(e.age*1e3).toFixed(0)} ms`,`활성 장면 하위 ${this.isDescendantOf(e.root,this.scene)} · 유효 표시 ${this.isEffectivelyVisible(e.root)} · 카메라 레이어 ${!!(e.root.layers.mask&this.camera.layers.mask)}`].join(`
`)}updatePresentationDebug(){if(!this.presentationDebug||!this.debugOverlay)return;this.debugBounds.grip.copy(this.measureVisibleBounds(this.pistolModel.gripBody)),this.debugBounds.magazineBody.copy(this.measureVisibleBounds(this.magazineModel.body)),this.debugBounds.magazineFull.copy(this.measureVisibleBounds(this.magazineModel.root)),this.debugBounds.magazineBase.copy(this.measureVisibleBounds(this.magazineModel.basePlate)),this.debugBounds.magazineFeed.copy(this.measureVisibleBounds(this.magazineModel.feedEnd));const e=this.pistolModel.magazineSeatAnchor.getWorldPosition(new C),t=this.magazineModel.magazineInsertAnchor.getWorldPosition(new C),i=this.pistolModel.magazineSeatAnchor.getWorldQuaternion(new et),s=this.magazineModel.magazineInsertAnchor.getWorldQuaternion(new et);let r=0,a;this.muzzleSmokePool.forEach((o,c)=>{const l=this.debugSmokeMarkers[c];l&&(l.visible=o.active,o.active&&l.position.copy(o.root.position)),o.active&&(r+=1,a??=o)}),a&&a.age<.08&&this.captureSmokeDiagnostic(a),this.debugOverlay.dataset.enemyDepth=this.zombieModel.root.position.z.toFixed(3),this.debugOverlay.textContent=["프레젠테이션 진단 모드","초록 고리=착좌 · 빨강 팔면체=삽입 · 청록=총구 · 노랑=배출구 · 자홍=연기",`상태 ${this.presentationState}`,`앵커 거리 ${e.distanceTo(t).toFixed(5)} · 회전차 ${nt.radToDeg(i.angleTo(s)).toFixed(3)}°`,`탄창 부모 ${this.magazineModel.root.parent?.name||"(이름 없음)"} · 활성 연기 ${r}`,"","[최근 착좌 측정]",this.lastMagazineDiagnostic,"","[최근 연기 측정]",this.lastSmokeDiagnostic].join(`
`)}spawnMuzzleSmoke(){const e=this.muzzleSmokePool.find(c=>!c.active)??this.muzzleSmokePool[0];if(!e)return;const t=new C,i=new et,s=new C;this.pistolModel.muzzle.getWorldPosition(t),this.pistolModel.muzzle.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.07),a=new C(1,0,0).applyQuaternion(i).normalize(),o=new C(0,0,1).applyQuaternion(i).normalize();e.root.position.copy(t).addScaledVector(a,Bt.smokeMuzzleOffset*s.x),e.root.quaternion.copy(i),e.velocity.copy(a).multiplyScalar(Bt.smokeForwardSpeed).addScaledVector(new C(0,1,0),Bt.smokeUpSpeed).addScaledVector(o,Bt.smokeOutwardSpeed+r),e.baseScale=Math.max(s.x,.72)*Bt.smokeInitialScale,e.root.scale.setScalar(e.baseScale),e.material.opacity=Bt.smokeInitialOpacity,e.age=0,e.active=!0,e.root.visible=!0}ejectShellCasing(){const e=this.casingPool.find(o=>!o.active)??this.casingPool[0];if(!e)return;const t=new C,i=new et,s=new C;this.pistolModel.ejectionPort.getWorldPosition(t),this.pistolModel.ejectionPort.getWorldQuaternion(i),this.pistolModel.root.getWorldScale(s);const r=this.effectVariation(this.shotEffectSequence,.12),a=new C(-.28+r*.35,Bt.casingUpSpeed+r,Bt.casingOutwardSpeed+r*.45);e.root.position.copy(t),e.root.quaternion.copy(i).multiply(new et().setFromEuler(new St(r,0,r*.6))),e.root.scale.setScalar(Math.max(s.x,.72)*Bt.casingScale),e.velocity.copy(a.applyQuaternion(i)),e.angularVelocity.set(10.5+r*8,15.5-r*7,8.5+r*5),e.materials.forEach(o=>{o.opacity=1}),e.age=0,e.active=!0,e.root.visible=!0,this.shotEffectSequence+=1}effectVariation(e,t){return Math.sin((e+1)*12.9898)*t}updateShotEffects(e){const t=e*this.playbackSpeed*this.firingSpeed;for(const i of this.muzzleSmokePool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Bt.smokeLifetime/1e3),1);i.root.position.addScaledVector(i.velocity,t),i.root.scale.setScalar(i.baseScale*(1+Bt.smokeExpansion*this.easeInOut(s)));const r=nt.clamp((s-Bt.smokeFadeDelay)/(1-Bt.smokeFadeDelay),0,1);i.material.opacity=Bt.smokeInitialOpacity*Math.pow(1-r,1.25),s>=1&&(i.active=!1,i.root.visible=!1)}for(const i of this.casingPool){if(!i.active)continue;i.age+=t;const s=Math.min(i.age/(Bt.casingLifetime/1e3),1);i.velocity.y-=Bt.casingGravity*t,i.root.position.addScaledVector(i.velocity,t),i.root.rotateX(i.angularVelocity.x*t),i.root.rotateY(i.angularVelocity.y*t),i.root.rotateZ(i.angularVelocity.z*t);const r=nt.clamp((1-s)*5,0,1);i.materials.forEach(a=>{a.opacity=r}),s>=1&&(i.active=!1,i.root.visible=!1)}}createProjectile(e){const t=new it,i=bt[e].color,s=bt[e].recoil>=3?.065:.042,r=new Ke(new Bn(s,7,7),new Rt({color:i}));if(t.add(r),bt[e].actionShock>0||bt[e].wound>0){const a=new Ke(new Gt(s*.35,s,bt[e].actionShock>0?.85:.42,6),new Rt({color:i,transparent:!0,opacity:.68}));a.rotation.x=Math.PI/2,a.position.z=.3,t.add(a)}return t}async animateExplosion(e,t){const i=new it;i.position.copy(e);const s=new Rt({color:16755778,transparent:!0,opacity:.8,depthWrite:!1}),r=new Ke(new Bn(.2,16,12),s),a=new Rt({color:16766603,transparent:!0,opacity:1,side:pn,depthWrite:!1}),o=new Ke(new ua(.26,.32,32),a);o.quaternion.copy(this.camera.quaternion),i.add(r,o),this.scene.add(i);const c=1+Math.min(2,t/8);await this.gunTween(360,l=>{r.scale.setScalar(1+l*c*3),o.scale.setScalar(1+l*c*5),s.opacity=.8*(1-l)**2,a.opacity=1-l}),this.disposeObject(i)}async animateImpact(e,t){const i=new it;i.position.copy(t);const s=bt[e].color,r=bt[e].recoil>=3?7:bt[e].wound>0?5:3,a=[];for(let o=0;o<r;o+=1){const c=bt[e].wound>0?new Bn(.045,5,4):new Ac(.04),l=new Rt({color:s,transparent:!0,opacity:.9}),u=new Ke(c,l);u.userData.direction=new C(Math.cos(o*2.4),Math.sin(o*1.8),Math.sin(o)*.4).normalize(),a.push(u),i.add(u)}this.scene.add(i),await this.gunTween(ut.impact,o=>{for(const c of a){const l=c.userData.direction;c.position.copy(l).multiplyScalar(o*(bt[e].recoil>=3?.42:.25)),c.material.opacity=1-o}}),this.disposeObject(i)}async animateHitReaction(e){const t=Fn.hitLean*(bt[e].recoil>=3?1.5:1);await this.gunTween(ut.hitReaction,i=>{const s=Math.sin(i*Math.PI);this.zombieModel.root.rotation.z=s*t,this.zombieModel.root.position.x=this.actor.x-s*t,this.zombieModel.head.rotation.x=s*.12}),this.zombieModel.root.rotation.z=0,this.zombieModel.root.position.x=this.actor.x,this.zombieModel.head.rotation.x=0}clearCartridges(){for(const e of this.cartridges)this.disposeObject(e);this.cartridges.length=0}setMagazineRounds(e){for(let t=0;t<this.magazineModel.witnessRounds.length;t+=1){const i=this.magazineModel.witnessRounds[t],s=e[t];if(!i||(i.visible=!!s,!s))continue;const r=i.material;r.color.setHex(bt[s].color),r.emissive.setHex(bt[s].color),r.emissiveIntensity=bt[s].wound>0?.32:.12,i.userData.ammoType=s,i.userData.sequenceIndex=t}}getMagazineInsertionPose(e,t){this.pistolModel.root.updateMatrixWorld(!0),this.magazineModel.magazineInsertAnchor.updateMatrix();const i=new C,s=new et;this.pistolModel.magazineSeatAnchor.getWorldPosition(i),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(s);const r=new C(0,-1,0).applyQuaternion(s);i.addScaledVector(r,e*t);const o=new pt().compose(i,s,new C(t,t,t)).multiply(this.magazineModel.magazineInsertAnchor.matrix.clone().invert()),c=new C,l=new C;return o.decompose(c,s,l),{position:c,quaternion:s}}attachMagazineAtSeat(){const e=this.magazineModel.root;this.pistolModel.root.updateMatrixWorld(!0);const t=e.getWorldPosition(new C),i=e.getWorldQuaternion(new et);this.pistolModel.magazineSeatAnchor.attach(e),this.magazineModel.magazineInsertAnchor.updateMatrix(),this.magazineModel.magazineInsertAnchor.matrix.clone().invert().decompose(e.position,e.quaternion,e.scale),this.pistolModel.root.updateMatrixWorld(!0);const r=e.getWorldPosition(new C),a=e.getWorldQuaternion(new et);this.magazineParentingDiagnostic=`부모 전환 위치 점프 ${t.distanceTo(r).toFixed(6)} · 회전 점프 ${nt.radToDeg(i.angleTo(a)).toFixed(6)}°`,this.seatedMagazineLocalMatrix=e.matrix.clone()}getSeatedMagazineLocalDrift(){if(!this.seatedMagazineLocalMatrix)return"측정 전";this.magazineModel.root.updateMatrix();const e=new C,t=new et,i=new C,s=new C,r=new et,a=new C;return this.magazineModel.root.matrix.decompose(e,t,i),this.seatedMagazineLocalMatrix.decompose(s,r,a),`${e.distanceTo(s).toFixed(6)} / ${nt.radToDeg(t.angleTo(r)).toFixed(6)}° / ${i.distanceTo(a).toFixed(6)}`}isMagazineSeated(){if(this.magazineModel.root.parent!==this.pistolModel.magazineSeatAnchor)return!1;const e=new C,t=new C,i=new et,s=new et;return this.pistolModel.magazineSeatAnchor.getWorldPosition(e),this.magazineModel.magazineInsertAnchor.getWorldPosition(t),this.pistolModel.magazineSeatAnchor.getWorldQuaternion(i),this.magazineModel.magazineInsertAnchor.getWorldQuaternion(s),e.distanceToSquared(t)<1e-6&&i.angleTo(s)<1e-6&&this.magazineModel.root.scale.distanceToSquared(new C(1,1,1))<1e-6}getZombieTarget(){return this.labArena?this.labArena.target():this.zombieModel.root.position.clone().add(new C(0,1.05,.15))}aimPistolAtTarget(e){const t=this.pistolModel.root;if(this.holdingAim=!0,this.firingStance==="aimed"){const i=this.layout.cameraPosition,r=(this.layout.weaponAim.z-i.z)/(e.z-i.z);t.position.lerpVectors(i,e,r),t.position.y-=.85*this.layout.pistolScale}else t.position.copy(this.layout.weaponAim);t.quaternion.copy(tc(t.position,e));for(let i=0;i<4;i+=1){t.updateMatrixWorld(!0);const s=new C;this.pistolModel.muzzle.getWorldPosition(s);const r=new C(1,0,0).applyQuaternion(t.quaternion).normalize(),a=e.clone().sub(s).normalize(),o=new et().setFromUnitVectors(r,a);t.quaternion.premultiply(o).normalize()}t.updateMatrixWorld(!0),this.baseAimQuaternion.copy(t.quaternion),this.baseWeaponPosition.copy(t.position)}disposeObject(e){e.removeFromParent(),e.traverse(t=>{if(!(t instanceof Ke))return;t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>s.dispose())})}resetWeaponPose(){this.holdingAim=!1,this.chamberCheckCleanup?.(),this.pistolModel.root.position.copy(this.layout.weaponRest),on(this.pistolModel.root.position,this.layout),this.pistolModel.root.quaternion.setFromEuler(new St(-.02,-.04,-.08)),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.pistolModel.slide.position.set(0,0,0)}async animateWeaponToReloadPose(){const e=this.pistolModel.root,t=e.position.clone(),i=e.quaternion.clone(),s=e.scale.x,r=new et().setFromEuler(new St(-.02,-.04,-.08));t.distanceToSquared(this.layout.weaponRest)<1e-6&&i.angleTo(r)<1e-4&&Math.abs(s-this.layout.pistolScale)<1e-4||(this.presentationState="재장전 자세 전환",await this.gunTween(ut.weaponReloadTransition,o=>{const c=this.easeInOut(o);e.position.lerpVectors(t,this.layout.weaponRest,c),on(e.position,this.layout),e.quaternion.slerpQuaternions(i,r,c),e.scale.setScalar(nt.lerp(s,this.layout.pistolScale,c))})),this.resetWeaponPose()}resize=()=>{if(this.destroyed)return;const e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t)return;const i=rx(),s=yd(i.width,i.height);this.layout=su(e,t,s),this.labArena&&(this.layout.pistolScale*=.76,this.layout.cameraPosition.y=2.75,this.layout.cameraTarget.y=.64),this.camera.position.copy(this.layout.cameraPosition),this.camera.lookAt(this.layout.cameraTarget),this.camera.aspect=Math.max(e,1)/Math.max(t,1),this.camera.fov=this.layout.cameraFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.labArena?.resize(this.camera),ox(this.layout,this.camera,this.pistolModel.stageAnchor.position,this.magazineModel.stageAnchor.position,this.getZombieTarget(),this.labArena?{...Md,weaponAim:{x:.82,y:.95},weaponRest:{x:.82,y:.95}}:void 0),this.pistolModel.root.scale.setScalar(this.layout.pistolScale),this.magazineModel.root.scale.setScalar(this.magazineModel.root.parent===this.pistolModel.magazineSeatAnchor?1:this.layout.magazineScale),this.animationInProgress||(this.holdingAim?this.aimPistolAtTarget(this.getZombieTarget()):this.pistolModel.root.position.copy(this.layout.weaponRest)),on(this.pistolModel.root.position,this.layout,this.holdingAim?this.baseWeaponPosition:this.layout.weaponAim),this.renderer.setSize(e,t,!1)};handleVisibilityChange=()=>{this.updateActivity()};handleBlur=()=>{this.windowBlurred=!0,this.updateActivity()};handleFocus=()=>{this.windowBlurred=!1,this.updateActivity()};updateActivity(){this.paused=document.hidden||this.windowBlurred,this.audio.setActive(!this.paused),this.clock.getDelta()}tick=()=>{if(this.destroyed)return;const e=Math.min(this.clock.getDelta(),.05);if(this.paused||!this.host.isConnected){this.animationFrame=requestAnimationFrame(this.tick);return}if(this.elapsed+=e,this.updateShotEffects(e),this.labArena?.tick(e),this.weaponHeatVisual.update(e),this.prototypeFlash>0){this.prototypeFlash=Math.max(0,this.prototypeFlash-e);const t=this.prototypeFlash/.14;this.muzzleFlash.intensity=8*t,this.pistolModel.slide.position.x=-.34*t*(this.prototypeHeavyKick?1.12:1)}this.updatePresentationDebug();for(const t of this.enemyActors){const i=t.model;if(!t.fallen){i.root.position.y=Math.sin(this.elapsed*2.35)*.032;const s=Math.sin(this.elapsed*3.1)*.16;if(i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,i.leftArm.rotation.z=-.08+s*.35,i.rightArm.rotation.z=.08-s*.35,t.posture&&(i.leftArm.rotation.x=t.posture==="guard"?1.55:t.posture==="recovery"?.35:1.1,i.rightArm.rotation.x=t.posture==="guard"?1.65:t.posture==="recovery"?.4:1.25),i.head.rotation.y=Math.sin(this.elapsed*1.45)*.045,i.threatHalo.visible){const r=1+Math.sin(this.elapsed*4.2)*.055;i.threatHalo.scale.setScalar(r),i.threatHalo.rotation.z=this.elapsed*.18}}i.root.position.z+=(t.targetZ-i.root.position.z)*Math.min(e*4,1)}this.renderer.render(this.scene,this.camera),this.animationFrame=requestAnimationFrame(this.tick)};tween(e,t,i=()=>this.firingSpeed){return new Promise(s=>{let r=0,a=performance.now();const o=c=>{if(this.destroyed){s();return}const l=Math.min(Math.max(c-a,0),50);a=c,this.paused||(r+=l*i());const u=Math.min(r/e,1);t(u),u<1?requestAnimationFrame(o):s()};requestAnimationFrame(o)})}gunTween(e,t){return this.tween(e,t,()=>this.playbackSpeed*this.firingSpeed)}gunWait(e){return this.gunTween(e,()=>{})}easeInOut(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}easeOutBack(e){return 1+(1.32+1)*Math.pow(e-1,3)+1.32*Math.pow(e-1,2)}}const yx={artillery:12,shockwave:18},Mx=2,wd=.5;function Ed(n,e=!1){return{...structuredClone(n),maxHp:n.hp,hp:n.initialHp??n.hp,aiStep:0,deathProcessed:!1,shotsThisTurn:0,directHitsThisTurn:0,previousQualifyingHit:null,qualifyingHitCount:0,wound:0,explosionStack:n.initialExplosion??0,...e&&n.archetype==="broodmother"?{summonsRemaining:Mx}:{},bossPhase:e&&n.archetype==="colossus"?(n.initialHp??n.hp)<=n.hp*wd?2:1:void 0,vulnerable:n.initialVulnerability?{percent:n.initialVulnerability,remaining:me.vulnerability.turns}:null}}function Td(n,e){return n.map(t=>Ed(t,e)).sort((t,i)=>t.order-i.order)}function ou(n){const e=[];for(;;){const t=n.find(a=>a.hp===0&&!a.deathProcessed);if(!t)break;if(t.deathProcessed=!0,e.push({type:"death",enemyId:t.id}),t.archetype==="broodmother")for(const a of n.filter(o=>o.hp>0&&o.ownerId===t.id))a.hp=0,a.deathProcessed=!0,e.push({type:"collapse",enemyId:a.id,ownerId:t.id});if(t.archetype!=="burstSac")continue;const{burstDamage:i,burstRadius:s}=ti(t),r=[];for(const a of er(n,t,s)){const o=Xr(a,"burst",i);o&&(Object.assign(a,o.state),r.push({targetId:a.id,hit:o.hit}))}e.push({type:"burst",enemyId:t.id,hits:r})}for(const t of n)t.bossPhase===1&&t.hp>0&&t.hp<=t.maxHp*wd&&(t.bossPhase=2,t.aiStep=0);return e}function ha(n,e=n.aiStep){if(n.bossPhase===2)return e%2===0?"windup":"ranged";if(n.summonsRemaining===0)return"move";const{preparation:t}=ti(n);switch(n.archetype){case"pouncer":return e%(t+1)<t?"prepare":"leap";case"artillery":return e<t?"aim":"ranged";case"broodmother":return e%(t+1)===0?"summon":"move";case"rambeast":case"colossus":{const i=e%(t+2);return i===0?"move":i<=t?n.archetype==="colossus"?"windup":"brace":n.archetype==="colossus"?"heavyAdvance":"charge"}default:return"move"}}const bx=new Set(["prepare","brace","aim","windup"]);function Sx(n){return n.hp>0&&n.aiStep>0&&bx.has(ha(n,n.aiStep-1))}function Ad(n){const e=ha(n);if(n.bossPhase===2)return e==="windup"?"2단계 · 충격파 준비":"2단계 · 충격파";const{preparation:t}=ti(n),s=e==="aim"?`포격 준비 ${n.aiStep+1}/${t}`:{move:"접근",prepare:"도약 준비",leap:"도약",brace:"돌진 준비",charge:"돌진",aim:"포격 준비",ranged:"포격",summon:"소환",skipSummon:"소환 대기",windup:"강습 준비",heavyAdvance:"강습"}[e];return n.bossPhase===1?`1단계 · ${s}`:s}function Rd(n,e){return n==="move"?ti(e).approach:n==="leap"||n==="charge"||n==="heavyAdvance"?ti(e).advance:0}function Cd(n,e=ha(n)){if(n.hp<=0)return;if(e==="ranged"){const r=n.bossPhase===2?"shockwave":"artillery";return{kind:"ranged",cause:r,damage:yx[r]}}const t=Math.hypot(n.position.x,n.position.z),i=Rd(e,n);if(i>0&&Math.max(0,t-i)<=Ch(n))return{kind:"contact"}}function Pd(n,e,t,i=!1){let s=ha(t);const r=[],a=ti(t),o=Cd(t,s);switch(t.aiStep++,s){case"ranged":i&&t.archetype==="artillery"&&(t.aiStep=0);break;case"summon":{let c=e.length+1;for(;e.some(d=>d.id===`spawn-${c}`);)c++;const l={id:`spawn-${c}`,order:0,archetype:"remnant",hp:a.summonHp,position:t.position,ownerId:t.id},u=Lh(n,e.filter(d=>d.hp>0),l,t.position);if(!u){s="skipSummon";break}e.push(Ed({...l,position:u,order:co(e)})),t.summonsRemaining!==void 0&&t.summonsRemaining--,r.push({type:"spawn",enemyId:l.id,ownerId:t.id});break}case"move":case"leap":case"charge":case"heavyAdvance":{const c=Math.hypot(t.position.x,t.position.z),l=Rd(s,t),u=Math.max(0,c-l),d=c>0?u/c:0;t.position={x:t.position.x*d,z:t.position.z*d};break}}return{action:s,threat:o,events:r}}function wx(n,e){const t=new Map,i=structuredClone(e.filter(r=>r.hp>0)),s=[...i];for(const r of s){const{threat:a}=Pd(n,i,r,!0);a&&t.set(r.id,{inTurns:1,threat:a})}for(const r of s){if(t.has(r.id))continue;const a=Cd(r);a&&t.set(r.id,{inTurns:2,threat:a})}return t}function Ld(n){return{...n}}function js(n,e,t=[]){return e==="standard"?1/0:(n[e]??0)-t.filter(i=>i===e).length}function Cs(n,e,t){const i=[];for(let s=0;s<t;s++){const r=e[s];i.push(ct(r)&&js(n,r,i)>0?r:null)}return i}function ds(n,e){const t=Cs(n,e,e.length);return e.every((i,s)=>t[s]===i)}function Ex(n,e){if(e==="standard")return n;const t=js(n,e);if(t<1)throw new RangeError("남은 탄약이 부족합니다.");return{...n,[e]:t-1}}function cu(n,e,t,i){if(n.enemies.length>xi)throw new RangeError("최대 네 마리까지 배치할 수 있습니다.");if(i!==void 0&&(!Number.isSafeInteger(i)||i<=0))throw new RangeError("진입 체력이 올바르지 않습니다.");const s=Td(n.enemies,i!==void 0);return{arena:{...n.arena},enemies:s,playerHp:i,targetId:s.find(r=>r.id===t)?.id??s[0]?.id??"",weaponHeat:n.initialHeat??0,hasFired:!1,turns:0,phase:"planning",ownedAmmo:{...e},remainingAmmo:Ld(e),stats:{cartridges:0,hits:0,damageTaken:0,usedAmmo:{},hpRemoved:0,overkill:0,kills:0,summons:0,collapses:0,damage:{direct:0,echo:0,wound:0,impact:0,explosion:0,burst:0},activations:{}}}}function Tx(n,e){return n.phase!=="planning"||!n.enemies.some(t=>t.id===e&&t.hp>0)?n:{...n,targetId:e}}function lu(n,e){if(n.enemies.some(i=>i.hp>0&&i.id===e.id))return;const t=n.enemies.filter(i=>i.hp>0);n.targetId=(t.find(i=>i.order>e.order)??t[0])?.id??""}function kr(n,e){n.hits++,n.hpRemoved+=e.removed,n.overkill+=e.damage-e.removed,n.damage.wound+=e.woundDamage,n.damage.impact+=e.impactBonus;const t=e.source==="echo"||e.source==="explosion"||e.source==="burst"?e.source:"direct";n.damage[t]+=e.modifiedDamage}function to(n,e){for(const{id:t}of e)n.activations[t]=(n.activations[t]??0)+1}function no(n,e){for(const t of e)if(t.type==="death"&&n.kills++,t.type==="collapse"&&n.collapses++,t.type==="spawn"&&n.summons++,t.type==="burst")for(const{hit:i}of t.hits)kr(n,i)}function*uu(n,e,t={}){if(n.phase!=="planning"||e.length>En(t))return;const i=qr(e,e.length);if(!i||!ds(n.remainingAmmo,i)||!n.enemies.some(f=>f.hp>0))return;const s=structuredClone(n),r=s.enemies.find(f=>f.id===s.targetId&&f.hp>0)??s.enemies.find(f=>f.hp>0);s.targetId=r.id,s.phase="firing";const a=wh(i,t),o=[],c=(f,g=[])=>({...f,state:structuredClone(s),events:g});function l(f){return s.phase=f,s.finalStock={...s.remainingAmmo},s.remainingAmmo=Ld(s.ownedAmmo),s.weaponHeat=0,c({kind:f})}for(const[f,g]of i.entries()){const v=s.enemies.findIndex(A=>A.id===s.targetId&&A.hp>0);if(v<0)break;const m=s.enemies[v],h=er(s.enemies.filter(A=>A.hp>0),m,s.arena.neighborRadius),y=s.enemies.flatMap((A,P)=>A===m||h.includes(A)?[P]:[]),{formation:x,shot:_,echoPower:T}=a.fire(s.enemies,v,f,s,y);s.enemies=x,s.remainingAmmo=Ex(s.remainingAmmo,g),s.stats.cartridges++,s.stats.usedAmmo[g]=(s.stats.usedAmmo[g]??0)+1;for(const A of _.hits)kr(s.stats,A);for(const{hit:A}of _.explosion?.hits??[])kr(s.stats,A);to(s.stats,_.activations),s.weaponHeat=_.heatAfter,s.hasFired=!0,T&&o.push({shotIndex:f,targetId:m.id,power:T,heat:_.heatBefore});const R=ou(s.enemies);no(s.stats,R),lu(s,m),yield c({kind:"shot",shot:_,targetId:m.id},R)}for(const f of o){const g=s.enemies.findIndex(x=>x.id===f.targetId&&x.hp>0);if(g<0)continue;const v=a.echo(s.enemies[g],f.power,f.heat);if(!v)continue;const m=s.enemies.find(x=>x.id===s.targetId);s.enemies[g]=v.state;const h={shotIndex:f.shotIndex,hit:v.hit,activations:v.activations};kr(s.stats,v.hit),to(s.stats,v.activations);const y=ou(s.enemies);no(s.stats,y),lu(s,m),yield c({kind:"echo",echo:h,targetId:f.targetId},y)}const{cooling:u,activations:d}=a.cool(s.weaponHeat);s.turns++,s.weaponHeat-=u,s.enemies=s.enemies.map(Eh),to(s.stats,d),yield c({kind:"turn",cooling:u,activations:d});const p=s.enemies.filter(f=>f.hp>0);if(!p.length){yield l("victory");return}s.phase="approach";for(const f of p){if(f.hp<=0)continue;const{action:g,events:v,threat:m}=Pd(s.arena,s.enemies,f,s.playerHp!==void 0);let h=0,y=!1;if(m&&(s.playerHp===void 0?y=!0:(h=m.kind==="contact"?s.playerHp:Math.min(s.playerHp,m.damage),s.playerHp-=h,s.stats.damageTaken+=h,y=s.playerHp===0,y&&(s.deathCause=m.kind==="contact"?"contact":m.cause))),no(s.stats,v),yield c({kind:"approach",actorId:f.id,action:g,damage:h,lethal:y},v),y){yield l("defeat");return}}s.enemies=s.enemies.map(Th),s.phase="planning",yield c({kind:"cleanup"})}function Ax(n){return n.state.enemies.some(e=>e.hp>0)?n.kind==="approach"?n.lethal?0:500:n.kind==="shot"||n.kind==="echo"?300:0:0}function Ut(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Id(n,e){const t=URL.createObjectURL(new Blob([e],{type:"application/json"})),i=document.createElement("a");i.href=t,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}const Rx={explosive:1,highExplosive:3,stickyCharge:1,dispersal:1,residual:1},Cx=n=>Rx[n]??0,Px=n=>Cx(n)>=3,io=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1}),Lx={planning:"사격 준비",firing:"자동 사격 중",approach:"감염체 행동",victory:"승리",defeat:"패배"},Dd='<div class="run-scene-dock"></div><div class="lab-targets" aria-label="표적 순서"></div><div class="lab-heat"><div>무기 열 <b data-weapon-heat></b></div><div>피해 배율 <b data-heat-multiplier></b></div><div>완료 턴 <b data-turns></b></div></div>';function Ud(n,e,t,i){const s=c=>n.querySelector(c),{state:r}=t,a=t.frames.at(-1);if(s("[data-phase-label]").textContent=Lx[r.phase],e.setAttachments(t.loadout),i==="shot"&&a?.kind==="shot"&&e.showLabShot(a.targetId,me[a.shot.round].name,Px(a.shot.round),a.shot.explosion?.power),i==="approach"&&a?.kind==="approach"&&e.showLabAction(a.actorId,a.action),i&&a?.kind===i)for(const c of a.events)c.type==="burst"&&e.showLabBurst(c.enemyId);e.setLabEnemies(r.enemies.map(c=>({...c,...c.position,prepared:Sx(c)})),r.targetId,r.arena),e.setWeaponHeat(r.weaponHeat,i==="reset"||i==="victory"||i==="defeat"),s("[data-weapon-heat]").textContent=io.format(r.weaponHeat),s("[data-heat-multiplier]").textContent="×"+Su(r.weaponHeat).toFixed(2),s("[data-turns]").textContent=String(r.turns);const o=r.playerHp!==void 0&&r.phase==="planning"?wx(r.arena,r.enemies):void 0;s(".lab-targets").innerHTML=r.enemies.filter(c=>c.hp>0).map(c=>{const l=r.playerHp===void 0?[]:er(r.enemies.filter(f=>f.hp>0),c,r.arena.neighborRadius),u=o?.get(c.id);let d="";if(u){const{inTurns:f,threat:g}=u,v=g.kind==="contact"||r.playerHp<=g.damage,m=g.kind==="contact"?"접촉 즉사":`피해 ${g.damage}${v?" · 치명":""}`;d=`<span class="threat-forecast" data-threat-turn="${f}"><span>${f===1?"이번 턴":"다음 턴"} 예상</span> <strong${v&&f===1?' class="fatal-intent"':""}>${m}</strong></span>`}const p=[l.length?"인접 "+l.map(f=>f.order+"번").join("·"):"",c.ownerId?"새끼":"",c.wound?`상처 ${c.wound}`:"",c.vulnerable?`취약 ${c.vulnerable.percent}% · ${c.vulnerable.remaining}턴`:"",c.explosionStack?`폭발치 ${c.explosionStack}`:""].filter(Boolean);return`<button class="target-card" data-target="${Ut(c.id)}" aria-pressed="${r.targetId===c.id}" ${r.phase==="planning"?"":"disabled"}><strong>${c.order} · ${Lt[c.archetype].name}</strong><b>${io.format(c.hp)} / ${io.format(c.maxHp)} 체력</b><i><i style="width:${100*c.hp/c.maxHp}%"></i></i><span>${Tu(c.position)} · ${Ad(c)}</span>${d}${p.length?`<em>${p.join(" · ")}</em>`:""}</button>`}).join("")}const ea="zombie-shot.combat-lab.v1.setup.",Vn=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),hs=(n,e)=>Object.keys(n).every(t=>e.includes(t)),ns=n=>typeof n=="string"&&n.trim().length>0,gs=n=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=0,ta=n=>gs(n)&&n>0,na=n=>typeof n=="number"&&Number.isFinite(n),Hr=n=>na(n)&&n>=0,du=n=>na(n)&&n>0,nc=n=>n===void 0||gs(n),Nd=n=>n.version===1&&ns(n.id)&&ns(n.name)&&typeof n.purpose=="string",hu={approach:Hr,advance:Hr,preparation:ta,summonHp:ta,burstDamage:gs,burstRadius:Hr};function Ix(n){return Vn(n)&&hs(n,["id","order","position","hp","archetype","overrides","ownerId","initialHp","initialVulnerability","initialExplosion"])&&ns(n.id)&&gs(n.order)&&ns(n.archetype)&&Object.hasOwn(Lt,n.archetype)&&Vn(n.position)&&hs(n.position,["x","z"])&&na(n.position.x)&&na(n.position.z)&&ta(n.hp)&&(n.initialHp===void 0||ta(n.initialHp)&&n.initialHp<=n.hp)&&nc(n.initialVulnerability)&&nc(n.initialExplosion)&&(n.ownerId===void 0||ns(n.ownerId))&&(n.overrides===void 0||Vn(n.overrides)&&Object.entries(n.overrides).every(([e,t])=>Object.hasOwn(hu,e)&&hu[e](t)))}function Pc(n){if(!Vn(n)||!hs(n,["version","id","name","purpose","seed","arena","enemies","initialHeat"])||!Nd(n)||!gs(n.seed)||!nc(n.initialHeat)||!Vn(n.arena)||!hs(n.arena,["halfWidth","depth","neighborRadius"])||!du(n.arena.halfWidth)||!du(n.arena.depth)||!Hr(n.arena.neighborRadius)||!Array.isArray(n.enemies)||n.enemies.length>xi||!n.enemies.every(Ix))return!1;const e=n,{enemies:t}=e;return Rh(e.arena)&&new Set(t.map(i=>i.id)).size===t.length&&new Set(t.map(i=>i.order)).size===t.length&&t.every(i=>Bs(e.arena,t,i)&&(i.ownerId===void 0||i.archetype==="remnant"&&t.some(s=>s.id===i.ownerId&&s.archetype==="broodmother")))}function Dx(n,e){if(!Vn(n)||!hs(n,["version","id","name","purpose","weapon","ownedAmmo","attachments","magazine","recipes"])||!Nd(n)||n.weapon!=="p220"||!Vn(n.ownedAmmo)||!Vn(n.attachments)||!Object.entries(n.ownedAmmo).every(([s,r])=>ct(s)&&s!=="standard"&&gs(r))||!Object.entries(n.attachments).every(([s,r])=>Gn.includes(s)&&typeof r=="string"&&An(r,"p220",s)))return!1;const t=En(n.attachments),i=s=>Array.isArray(s)&&!!qr(s,t);return Array.isArray(n.magazine)&&(e?n.magazine.length===0:i(n.magazine))&&ds(n.ownedAmmo,n.magazine)&&(n.recipes===void 0||Array.isArray(n.recipes)&&n.recipes.every(i))}function Zs(n,e=!1){return Vn(n)&&n.version===1&&hs(n,["version","stage","build","targetId"])&&Pc(n.stage)&&Dx(n.build,e)&&(n.targetId===void 0||n.stage.enemies.some(t=>t.id===n.targetId))}function Fd(n){let e;try{e=JSON.parse(n)}catch{throw new Error("설정 JSON을 읽을 수 없습니다.")}if(!Zs(e))throw new Error("설정 버전, 배치, 장비 또는 탄약을 확인하세요.");return e}function Od(n){if(!Zs(n))throw new Error("배치와 탄창을 확인하세요.");return JSON.stringify(n,null,2)}function Ux(n,e,t=localStorage){if(!ns(n))throw new Error("저장할 이름을 입력하세요.");t.setItem(ea+n.trim(),Od(e))}function Nx(n,e=localStorage){const t=e.getItem(ea+n.trim());if(!t)throw new Error("저장된 설정이 없습니다.");return Fd(t)}function Fx(n=localStorage){const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);i?.startsWith(ea)&&e.push(i.slice(ea.length))}return e.sort((t,i)=>t.localeCompare(i,"ko"))}class ic{slots;loadout;hidden=[];constructor(e,t,i){this.loadout=Object.freeze({...e}),this.slots=Object.freeze(Cs(i,t,En(e)))}get locked(){return qr(this.slots,En(this.loadout))}fit(e){const t=Cs(e,this.slots,this.slots.length);t.some((i,s)=>i!==this.slots[s])&&(this.slots=Object.freeze(t))}setLoadout(e,t){const i=En(e);if(i!==this.slots.length){const s=[...this.slots,...this.hidden];this.hidden=s.slice(i),this.slots=Object.freeze(Cs(t,s,i))}this.loadout=Object.freeze({...e})}equip(e,t,i){if(t&&!An(t,"p220",e))return!1;const s={...this.loadout};return t?s[e]=t:delete s[e],this.setLoadout(s,i),!0}edit(e,t,i){if(!Number.isInteger(e)||e<0||e>=this.slots.length||t!==null&&!ct(t))return!1;const s=this.slots.map((r,a)=>a===e?t:r);return ds(i,s)?(this.slots=Object.freeze(s),!0):!1}swap(e,t){if(this.slots[e]===void 0||this.slots[t]===void 0)return!1;const i=[...this.slots];return[i[e],i[t]]=[i[t],i[e]],this.slots=Object.freeze(i),!0}load(e,t){if(e.length>this.slots.length)return!1;const i=qr(e,e.length);return!i||!ds(t,i)?!1:(this.slots=Object.freeze(Cs(t,i,this.slots.length)),this.hidden=[],!0)}clear(){this.slots=Object.freeze(this.slots.map(()=>null)),this.hidden=[]}}class zd{constructor(e,t,i){if(this.onChange=t,this.entryHp=i,!Zs(e,i!==void 0)||!e.stage.enemies.length)throw new Error("시작 배치를 확인하세요.");this.starting=structuredClone(e),this.state=cu(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp),this.plan=new ic(e.build.attachments,e.build.magazine,this.state.remainingAmmo)}onChange;entryHp;starting;state;plan;get slots(){return this.plan.slots}get loadout(){return this.plan.loadout}get snapshot(){return structuredClone(this.starting)}lastMagazine;intended;modified=!1;history=[];frames=[];generation=0;timer;get shots(){return this.frames.flatMap(e=>e.kind==="shot"?[e.shot]:[])}get echoes(){return this.frames.flatMap(e=>e.kind==="echo"?[e.echo]:[])}get canFire(){return this.state.phase==="planning"&&this.slots.some(ct)&&ds(this.state.remainingAmmo,this.slots)}currentBuild(){const e=this.plan.locked??this.intended;if(!e||e.length!==this.slots.length)return;const t=structuredClone(this.starting.build);return t.attachments={...this.loadout},t.magazine=[...e],this.modified&&(t.id="custom-build",t.name="사용자 빌드",t.recipes=[]),t}edited(e=!0,t=!1){if(e){this.modified=!0;const i=t&&this.intended?.length===this.slots.length?this.intended:void 0;this.intended=this.plan.locked??i,this.onChange()}return e}equip(e,t){return this.state.phase==="planning"&&this.edited(this.plan.equip(e,t,this.state.remainingAmmo),!0)}clearAttachments(){return this.state.phase!=="planning"?!1:(this.plan.setLoadout({},this.state.remainingAmmo),this.edited(!0,!0))}edit(e,t){return this.state.phase==="planning"&&this.edited(this.plan.edit(e,t,this.state.remainingAmmo))}swap(e,t){return this.state.phase==="planning"&&this.edited(this.plan.swap(e,t))}clearMagazine(){return this.state.phase!=="planning"?!1:(this.plan.clear(),this.edited())}loadRecipe(e){return this.state.phase!=="planning"||!this.plan.load(e,this.state.remainingAmmo)?!1:(this.intended=this.plan.locked??void 0,this.starting.build.magazine.every((t,i)=>t===e[i])||(this.modified=!0),this.onChange(),!0)}selectTarget(e){return this.state.phase!=="planning"||!this.state.enemies.some(t=>t.id===e&&t.hp>0)?!1:(this.state=Tx(this.state,e),this.onChange(),!0)}preview(){const e=this.slots.filter(ct);return this.canFire?[...uu(this.state,e,this.loadout)]:[]}fire(){const e=this.slots.filter(ct);if(!this.canFire)return!1;const t=uu(this.state,e,{...this.loadout}),i={targetId:this.state.targetId,magazine:[...e],attachments:{...this.loadout},fired:[]};this.history.push(i),this.intended=this.lastMagazine=e,this.frames=[];const s=++this.generation,r=()=>{for(;s===this.generation;){const a=t.next();if(a.done)return;const o=a.value;if(this.frames.push(o),o.kind==="shot"&&i.fired.push({targetId:o.targetId,round:o.shot.round,damage:o.shot.damage}),this.state=o.state,o.kind==="cleanup"&&this.plan.fit(this.state.remainingAmmo),this.onChange(o.kind),s!==this.generation)return;const c=Ax(o);if(c>0){this.timer=setTimeout(r,c);return}}};return r(),!0}reset(e=this.starting){return!Zs(e,this.entryHp!==void 0)||!e.stage.enemies.length?!1:(this.cancel(),this.starting=structuredClone(e),this.state=cu(e.stage,e.build.ownedAmmo,e.targetId,this.entryHp),this.plan=new ic(e.build.attachments,e.build.magazine,this.state.remainingAmmo),this.frames=[],this.history=[],this.lastMagazine=this.intended=void 0,this.modified=!1,this.onChange("reset"),!0)}cancel(){++this.generation,clearTimeout(this.timer)}}function Ox(n,e){n.innerHTML=`<summary>부착물 <span data-equipped-count></span></summary><div class="lab-loadout-grid"></div>
    <button type="button" data-clear-equipment>모두 해제</button>`;const t=n.querySelector(".lab-loadout-grid"),i=Gn.map(r=>{const a=document.createElement("label");a.innerHTML=`<b>${ss[r]}</b><select data-equipment="${r}"><option value="">미장착</option>
      ${Ks.filter(c=>gt[c].slot===r).map(c=>`<option value="${c}">${gt[c].name}</option>`).join("")}</select><small></small>`,t.append(a);const o=a.querySelector("select");return o.onchange=()=>e.equip(r,o.value||void 0),{slot:r,select:o,detail:a.querySelector("small")}}),s=n.querySelector("[data-clear-equipment]");return s.onclick=()=>e.clearAttachments(),()=>{const r=Object.keys(e.loadout).length;n.querySelector("[data-equipped-count]").textContent=`${r} / ${i.length}`;const a=e.state.phase!=="planning";for(const{slot:o,select:c,detail:l}of i){const u=e.loadout[o];c.value=u??"",c.disabled=a,l.textContent=u?gt[u].summary:""}s.disabled=a||!r}}const fu={standard:"일반 피해",reinforced:"일반 피해",split_round:"다회 피해",pursuit_round:"다회 피해",echo_round:"다회 피해",wedge_round:"다회 피해",follow_up:"추가 피해",finisher:"추가 피해",execution:"추가 피해",resonance:"추가 피해",mixed:"추가 피해",vulnerability:"취약",pain:"취약",wounding_round:"상처 피해",serrated_round:"상처 피해",conduit_round:"충격 피해",pulse_round:"충격 피해",convergence_round:"충격 피해",explosive:"폭발 피해",highExplosive:"폭발 피해",stickyCharge:"폭발 피해",dispersal:"폭발 피해",residual:"폭발 피해",copy:"미분류"},so={category:"효과별",base:"기본 피해 합계",heat:"발열"},Es=["category","base","heat"];function zx(n,e,t){const i=new Map;for(const l of e.querySelectorAll("[data-round]"))ct(l.dataset.round)&&i.set(l.dataset.round,l.parentElement);const s=Object.keys(fu).filter(ct);let r="category";const a={base:!1,heat:!0};function o(){for(const[d,p]of Es.entries()){const f=c[d],g=p===r,v=g&&p!=="category";f.tabIndex=g?0:-1,f.setAttribute("aria-selected",String(g)),f.textContent=so[p]+(v?a[p]?" ↑":" ↓":""),f.setAttribute("aria-label",so[p]+(v?a[p]?" 오름차순":" 내림차순":"")),f.title=v?(p==="base"?"기본 피해":"발열")+(a[p]?" 높은 순으로 전환":" 낮은 순으로 전환"):so[p],g&&e.setAttribute("aria-labelledby",f.id)}const l=document.createDocumentFragment(),u=s.filter(t);if(r==="category"){let d="";for(const p of u){const f=fu[p];if(f!==d){const g=document.createElement("h4");g.textContent=f,l.append(g),d=f}l.append(i.get(p))}}else{const d=r,p=u.sort((f,g)=>{if(d==="base"&&(f==="copy"||g==="copy"))return+(f==="copy")-+(g==="copy");const v=d==="base"?$c(f)-$c(g):me[f].heat-me[g].heat;return a[d]?v:-v});for(const f of p)l.append(i.get(f))}e.replaceChildren(l),e.scrollTop=0}const c=Es.map((l,u)=>{const d=document.createElement("button");return d.type="button",d.id=`ammo-sort-${l}`,d.setAttribute("role","tab"),d.setAttribute("aria-controls",e.id),d.addEventListener("click",()=>{l===r&&l!=="category"&&(a[l]=!a[l]),r=l,o()}),d.addEventListener("keydown",p=>{const f={ArrowLeft:-1,ArrowRight:1,Home:-u,End:Es.length-1-u};if(p.key===" "&&p.stopPropagation(),!Object.hasOwn(f,p.key))return;p.preventDefault();const g=(u+f[p.key]+Es.length)%Es.length;g!==u&&(c[g].focus(),c[g].click())}),n.append(d),d});return o(),o}const ia=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:2}),Bx=new Intl.NumberFormat("ko-KR",{minimumFractionDigits:2,maximumFractionDigits:2}),bi=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:3});function kx(n){if(!n.source)return"복제 대상 없음";const e=[];return n.round==="copy"&&e.push(`${me[n.source].name} 복제`),n.bonus&&e.push(`조건 충족 · 기본 피해 +${n.bonus}`),n.applied?e.push(`취약 ${n.appliedVulnerability}% · ${me.vulnerability.turns}턴`):n.percent&&e.push(`취약 피해 증폭 ${n.percent}%`),n.woundApplied&&e.push(`표적에 상처 ${n.woundApplied} 부여`),e.join(" · ")}function Bd(n,e){const t=n.woundDamage?` <small>상처 +${n.woundDamage}</small>`:"",i=n.impactBonus?` <small>전이 +${n.impactBonus}</small>`:"";return`<span class="lab-hit"><span>${e}</span> <b data-hit-damage>${n.damage}</b>${t}${i}</span>`}const Hx={baseDamage:"기본 피해",capacity:"탄창 용량",setCapacity:"탄창 용량",cooling:"냉각량",openingHeat:"시작 열",heatOnShot:"발사 열",vulnerabilityPercent:"취약 증폭률",transferBps:"전이율",vulnerableTransferBps:"전이율",explosionConsumptionPercent:"폭발치 소모율",inheritancePercent:"직전 피해 계승률"};function Lc(n){const e=n.kind.endsWith("Bps")?100:1,t=e===100||n.kind.endsWith("Percent")?"%":"",i=n.hit===void 0?"":`${n.hit+1}타 · `,s=(n.after-n.before)/e;return`${i}${gt[n.id].name} · ${Hx[n.kind]} ${bi.format(n.before/e)}${t} → ${bi.format(n.after/e)}${t} (${s>0?"+":""}${bi.format(s)}${t?"%p":""})`}function Vx(n,e,t,i){const s=Number.isFinite(n.before)?`체력 ${n.before} → ${n.after}${n.damage!==n.removed?` · 실제 감소 ${n.removed}`:""}`:"",r=[kx(n),s].filter(Boolean).join(" · "),a=n.explosion?.hits.map(({lane:l,hit:u})=>`<span class="lab-hit lab-blast-hit">${t[l]} 폭발 <b data-blast-damage>${u.modifiedDamage}</b>${u.woundDamage?` <small>상처 +${u.woundDamage}</small>`:""}</span>`).join("")??"",o=n.hits.reduce((l,u)=>l+u.damage,0),c=a||n.hits.length>1||n.hits.some(l=>l.woundDamage||l.impactBonus)?`<div class="lab-hits">${n.hits.map(l=>Bd(l,`${l.directIndex+1}타`)).join("")}${a}</div>`:"";return`<li><strong class="lab-shot-name">${n.index+1} · ${vn(n.round,i,me[n.round].name)}</strong>
    <div class="lab-shot-damage">
      <div><span>기본 피해</span><b data-base-damage>${bi.format(n.baseDamage)}</b></div>
      <div><span>열 적용 전</span><b data-pre-heat-damage>${bi.format(n.preHeatDamage)}</b></div>
      <div><span>직접 타격 <em>×${Bx.format(Su(n.heatBefore))}</em></span><b data-final-damage>${bi.format(o)}</b></div>
    </div>
    ${r?`<small>${r}</small>`:""}${c}
    <details class="lab-shot-detail"><summary>판정 상세 · ${e} · 열 ${ia.format(n.heatBefore)} → ${ia.format(n.heatAfter)}</summary>
    <div>${n.directBases.map(({original:l,adjusted:u},d)=>`<span>${d+1}타 · 기본 ${l} → ${bi.format(u)} · 최종 ${n.hits.find(p=>p.directIndex===d)?.damage??0}</span>`).join("")}
    ${n.activations.map(l=>`<span>${Lc(l)}</span>`).join("")}</div></details></li>`}function Gx({shotIndex:n,hit:e,activations:t},i){return`<li data-echo><strong class="lab-shot-name">${n+1} · 반향 · ${i}</strong>
    <div class="lab-hits">${Bd(e,"턴 종료 타격")}${t.map(Lc).join(" · ")}</div>
    ${Number.isFinite(e.before)?`<small>체력 ${e.before} → ${e.after}</small>`:""}</li>`}function kd(n,e,t,i="laboratory"){const s=i==="laboratory",r=Object.keys(me).filter(ct);n.innerHTML=`<div class="planner-head"><h2>P220 <small>탄창</small></h2><span data-selected></span></div>
    <div class="lab-slots" aria-label="발사 순서"></div>
    <div data-loaded-info></div>
    <div class="lab-edit"><button data-shift="-1" aria-label="앞 칸으로 이동">←</button><button data-shift="1" aria-label="뒤 칸으로 이동">→</button><button data-clear>칸 비우기</button></div>
    <button class="lab-fire" data-fire aria-keyshortcuts="R">발사</button>
    <div class="lab-recipes"></div><output class="recipe-error" role="status"></output>
    ${s?'<details class="lab-equipment"></details>':""}
    <details class="ammo-drawer" open><summary>탄약 선택</summary>
      ${s?"":'<p class="ammo-refill">특수탄은 발사할 때 잔량이 줄고, 다음 조우에서 보유량까지 보충됩니다.</p>'}
      <div class="lab-sort-tabs" role="tablist" aria-label="탄약 정렬"></div>
      <div class="lab-choices" id="ammo-choices" role="tabpanel"></div>
    </details>
    <details class="lab-preview"><summary>사격 미리보기</summary><div data-preview></div></details>
    <details class="lab-record"><summary>마지막 사격 기록</summary><div data-log></div></details>`;const a=h=>n.querySelector(h),o=a(".lab-choices"),c=r.map(h=>{const y=document.createElement("article");return y.className="ammo-choice",y.dataset.family=me[h].family,{id:h,card:y}});function l(){const h=e.state.arena.neighborRadius;for(const{id:y,card:x}of c)x.innerHTML=`<button type="button" data-round="${y}" data-family="${me[y].family}">
        <b class="lab-ammo-name">${me[y].name}</b>${tr(y,h)}
        <small>${s||y==="standard"?"잔량":"잔량/보유"} <b data-stock></b>${!s&&y!=="standard"?"<span data-loaded></span>":""}</small>
        </button>${vn(y,h)}`}l(),o.append(...c.map(({card:h})=>h));const u=zx(a(".lab-sort-tabs"),a(".lab-choices"),h=>js(e.state.ownedAmmo,h)>0),d=s?Ox(a(".lab-equipment"),e):void 0;let p=0,f=[];const g=a(".recipe-error");n.addEventListener("click",h=>{const y=h.target.closest("button");if(!y||y.disabled||!t()||e.state.phase!=="planning"||y.hasAttribute("data-ammo-info"))return;const{slot:x,round:_,shift:T,recipe:R}=y.dataset;if(g.textContent="",y.hasAttribute("data-fire")){e.fire();return}if(R!==void 0){const A=f[Number(R)];A&&!e.loadRecipe(A)&&(g.textContent=A.length>e.slots.length?"탄창 용량이 다릅니다.":"이 배열에 필요한 탄약이 부족합니다.");return}if(x!==void 0)p=Number(x);else if(ct(_))e.edit(p,_)&&(p=(p+1)%e.slots.length);else if(T){const A=p+Number(T);e.swap(p,A)&&(p=A)}else if(y.hasAttribute("data-clear"))e.edit(p,null);else return;m()});function v(h){if(!t()||h.defaultPrevented||h.isComposing||h.repeat||h.ctrlKey||h.altKey||h.metaKey||h.target instanceof Element&&h.target.closest("input, textarea, select, summary, .ammo-inspector, [data-ammo-info], [contenteditable]")||e.state.phase!=="planning")return;const y=/^[1-5]$/.test(h.key)&&n.querySelector(`[data-slot="${Number(h.key)-1}"]`);y?(h.preventDefault(),p=Number(y.dataset.slot),e.edit(p,null),a(`[data-slot="${Number(h.key)-1}"]`).focus()):h.code==="KeyR"?(h.preventDefault(),e.fire()):h.code==="Space"&&!(h.target instanceof Element&&h.target.closest("button:not([data-slot])"))&&(h.preventDefault(),p=0,e.clearMagazine(),a("[data-slot]").focus())}window.addEventListener("keydown",v);function m(){const h=e.state,y=h.phase==="planning",x=e.snapshot,_=e.preview(),T=_.filter(M=>M.kind==="shot"),R=M=>{const b=h.enemies.find(w=>w.id===M)??x.stage.enemies.find(w=>w.id===M);return b?`${Lt[b.archetype].name} ${b.order}`:"표적"};d?.(),p=Math.min(p,e.slots.length-1),a("[data-selected]").textContent=y?`${p+1}번 칸 편집`:"";const A=e.slots[p];a("[data-loaded-info]").innerHTML=A?vn(A,h.arena.neighborRadius,`${p+1}번 칸 · ${me[A].name}`)+`<span class="ammo-effect">${oa(A,h.arena.neighborRadius).text}</span>`:"",a(".lab-slots").innerHTML=e.slots.map((M,b)=>{const w=e.slots.slice(0,b).filter(ct).length,D=M!==null&&(h.phase==="victory"&&w>=e.shots.length||y&&T.length>0&&w>=T.length);return`<button data-slot="${b}" data-round-id="${M??""}" data-family="${M?me[M].family:""}" aria-pressed="${b===p}" ${y?"":"disabled"} title="${M&&y?"편집할 칸 선택":"빈 칸 선택"}"><small>${b+1}</small><i class="round-mark"></i><b>${M?me[M].name:"빈 칸"}</b><span>${D?y?"미발사 예상":"미발사":M?`기본 피해 ${Ru(M)}`:"—"}</span></button>`}).join(""),n.querySelectorAll("[data-round]").forEach(M=>{const b=M.dataset.round,w=e.slots.filter((O,F)=>F!==p);M.disabled=!y||js(h.remainingAmmo,b,w)<=0,M.querySelector("[data-stock]").textContent=b==="standard"?"∞":`${h.remainingAmmo[b]??0}/${h.ownedAmmo[b]??0}`;const D=M.querySelector("[data-loaded]");if(D){const O=y?e.slots.filter(F=>F===b).length:0;D.textContent=O?` (장전 ${O})`:""}}),n.querySelectorAll("[data-shift],[data-clear]").forEach(M=>{const b=p+Number(M.dataset.shift??0);M.disabled=!y||b<0||b>=e.slots.length}),a("[data-fire]").disabled=!e.canFire;const P=[...s?[{label:"추천 탄창",rounds:x.build.magazine},...(x.build.recipes??[]).map((M,b)=>({label:`배열 ${b+2}`,rounds:M}))]:[],...e.lastMagazine?[{label:"직전 탄창",rounds:e.lastMagazine}]:[],{label:"표준탄 채우기",rounds:Array(e.slots.length).fill("standard")}];f=P.map(M=>M.rounds),a(".lab-recipes").innerHTML=P.map(({label:M,rounds:b},w)=>`<button data-recipe="${w}" ${y?"":"disabled"}>${M}${b.length>e.slots.length?" · 용량 불일치":ds(h.remainingAmmo,b)?"":" · 부족"}</button>`).join(""),a("[data-preview]").innerHTML=T.length?`<ol>${_.map(M=>M.kind==="shot"?`<li>${vn(M.shot.round,h.arena.neighborRadius,me[M.shot.round].name)} → ${R(M.targetId)} · 피해 ${M.shot.damage}${M.shot.explosion?.hits.filter(b=>b.lane!==M.shot.explosion?.origin).map(b=>` · ${R(M.state.enemies[b.lane].id)} 폭발 ${b.hit.damage}`).join("")??""}</li>`:M.kind==="echo"?`<li>반향 → ${R(M.targetId)} · 피해 ${M.echo.hit.damage}</li>`:"").join("")}</ol>`:y?"탄약을 한 발 이상 장전하세요.":"사격 준비 중 확인할 수 있습니다.",a("[data-log]").innerHTML=e.frames.length?`<ol>${e.frames.map(M=>M.kind==="shot"?Vx(M.shot,R(M.targetId),M.state.enemies.map(b=>R(b.id)),h.arena.neighborRadius):M.kind==="echo"?Gx(M.echo,R(M.targetId)):M.kind==="turn"?`<li>냉각 −${ia.format(M.cooling)} · 열 ${ia.format(M.state.weaponHeat)} ${M.activations.map(Lc).join(" · ")}</li>`:"").join("")}</ol>`:"<p>아직 발사한 탄이 없습니다.</p>"}return{render:m,reset(){p=0,g.textContent="",l(),u()},destroy(){window.removeEventListener("keydown",v)}}}const pu={approach:"접근 거리",advance:"특수 접근 거리",preparation:"준비 행동 수",summonHp:"새끼 체력",burstDamage:"파열 피해",burstRadius:"파열 반경"},Wx={remnant:["approach"],pouncer:["preparation","advance"],rambeast:["approach","preparation","advance"],burstSac:["approach","burstDamage","burstRadius"],artillery:["preparation"],broodmother:["approach","preparation","summonHp"],colossus:["approach","preparation","advance"]},$x={remnant:"●",pouncer:"◆",rambeast:"⬟",burstSac:"✹",artillery:"▲",broodmother:"✦",colossus:"⬢"},Vr=n=>Math.round(n*100)/100;function On(n,e,t,i=!1){return`<label>${e}<input type="number" data-field="${n}" step="${i?"1":"any"}" value="${Vr(t)}"></label>`}function Xx(n,e,t,i){let s=t??e.enemies[0]?.id,r=s?null:"remnant",a=!1,o="";const c=()=>e.enemies.find(m=>m.id===s),l=()=>{e.id="custom-stage",e.name="사용자 배치",e.purpose="",i(s)};function u(){const m=c(),{arena:h,enemies:y}=e,x=m?ti(m):null,_=m?.archetype==="burstSac"&&x!==null,T=_?x.burstRadius:h.neighborRadius,R=m?er(y,m,T):[],A=[...y].sort((P,M)=>P.order-M.order);n.innerHTML=`<section class="arena-map-panel">
      <div class="section-title"><h2>전장 배치</h2><strong>${y.length} / 4</strong></div>
      <div class="arena-palette" aria-label="배치할 감염체">${Object.entries(Lt).map(([P,M])=>`<button data-place="${P}" aria-pressed="${r===P}" ${y.length>=xi?"disabled":""}>${M.name}</button>`).join("")}</div>
      <div class="arena-floor" role="group" aria-label="감염체를 배치할 전장" style="aspect-ratio:${h.halfWidth*2}/${h.depth}">${A.map(P=>{const M=Lt[P.archetype].footprint;return`<button data-marker="${Ut(P.id)}" class="floor-marker" data-near="${R.includes(P)}" data-type="${P.archetype}" aria-label="${Lt[P.archetype].name} ${P.order} 선택" aria-pressed="${P.id===s}" style="left:${(P.position.x/h.halfWidth+1)*50}%;bottom:${P.position.z/h.depth*100}%;width:${M/h.halfWidth*100}%;height:${2*M/h.depth*100}%"><b>${$x[P.archetype]}</b><small>${P.order}</small></button>`}).join("")}<span class="player-reference">▲ 플레이어</span></div>
      <p class="map-hint" role="status">${o||(r?`${Lt[r].name} · 놓을 위치를 누르세요.`:m?"바닥을 누르거나 표식을 끌어 위치를 바꿉니다.":"감염체를 고른 뒤 바닥을 누르세요.")}</p>
    </section><section class="arena-inspector"><div class="section-title"><h2>표적 순서</h2><button data-empty ${y.length?"":"disabled"}>모두 비우기</button></div>
    <div class="edit-roster">${A.map(P=>`<button data-enemy="${Ut(P.id)}" aria-pressed="${P.id===s}"><b>${P.order} · ${Lt[P.archetype].name}</b><span>HP ${P.hp.toLocaleString("ko-KR")}</span></button>`).join("")||"<p>배치된 감염체가 없습니다.</p>"}</div>
    ${m&&x?`<div class="section-title"><h3>${Lt[m.archetype].name}</h3><div><button data-duplicate ${y.length>=xi?"disabled":""}>복제</button> <button data-remove>제거</button></div></div>
    <div class="editor-fields">${On("x","좌우 X",m.position.x)}${On("z","앞뒤 Z",m.position.z)}${On("hp","최대 체력",m.hp,!0)}</div>
    <p class="neighbor-readout">${_?"사망 파열":"인접 폭발"} · 반경 ${Vr(T)} m · ${R.length?R.map(P=>`${P.order}번 ${Lt[P.archetype].name}`).join(", "):"인접 표적 없음"}</p>
    <details data-advanced ${a?"open":""}><summary>행동 · 시작 상태</summary><div class="editor-fields">
    ${On("distance","시작 거리 (m)",Math.hypot(m.position.x,m.position.z))}
    ${Wx[m.archetype].map(P=>On(P,P==="preparation"&&m.archetype==="broodmother"?"소환 사이 이동 횟수":pu[P],x[P],["preparation","summonHp","burstDamage"].includes(P))).join("")}
    ${On("initialHp","시작 체력",m.initialHp??m.hp,!0)}${On("initialVulnerability","시작 취약 %",m.initialVulnerability??0,!0)}${On("initialExplosion","시작 폭발치",m.initialExplosion??0,!0)}${On("initialHeat","시작 열",e.initialHeat??0,!0)}
    ${m.archetype==="remnant"?`<label>소환 주인<select data-owner><option value="">독립</option>${y.filter(P=>P.archetype==="broodmother").map(P=>`<option value="${Ut(P.id)}" ${m.ownerId===P.id?"selected":""}>무덤어미 ${P.order}</option>`).join("")}</select></label>`:""}</div></details>`:""}
    </section>`,n.querySelector("details")?.addEventListener("toggle",P=>{a=P.target.open})}function d(){const m=e.enemies.length+1;let h="e"+m;for(;e.enemies.some(y=>y.id===h);)h+="-new";return{id:h,order:m}}function p(m){s=m,r=null,o="",i(m),u()}function f(m,h){const y=e.enemies.find(_=>_.id===h),x=y?{...y,position:m}:r&&e.enemies.length<xi?{...d(),archetype:r,hp:Lt[r].hp,position:m}:void 0;x&&(Bs(e.arena,e.enemies,x)?(y?y.position=m:(x.order=co(e.enemies),e.enemies.push(x)),s=x.id,r=null,o="",l()):o="경계 안의 겹치지 않는 위치를 선택하세요.",u())}function g(m,h,y){const x=m.getBoundingClientRect();return{x:Vr(((h-x.left)/x.width*2-1)*e.arena.halfWidth),z:Vr((1-(y-x.top)/x.height)*e.arena.depth)}}let v;n.onpointerdown=m=>{const h=m.target.closest("[data-marker]");!h||m.button!==0||(h.setPointerCapture(m.pointerId),v={id:h.dataset.marker,startX:m.clientX,startY:m.clientY,pointer:m.pointerId,marker:h})},n.onpointermove=m=>{if(!v||v.pointer!==m.pointerId)return;const h=v.marker.parentElement,y=g(h,m.clientX,m.clientY);v.marker.style.left=`${(y.x/e.arena.halfWidth+1)*50}%`,v.marker.style.bottom=`${y.z/e.arena.depth*100}%`},n.onpointercancel=()=>{v=void 0,u()},n.onpointerup=m=>{if(!v||v.pointer!==m.pointerId)return;const{id:h,startX:y,startY:x,marker:_}=v;v=void 0,Math.hypot(m.clientX-y,m.clientY-x)>4?f(g(_.parentElement,m.clientX,m.clientY),h):p(h)},n.onclick=m=>{const h=m.target,y=h.closest(".arena-floor");if(y&&!h.closest("[data-marker]")){f(g(y,m.clientX,m.clientY),r?void 0:s);return}const x=h.closest("button");if(!x||x.disabled)return;const _=c();if(o="",x.dataset.place)r=x.dataset.place,s=void 0;else if(x.dataset.enemy||x.dataset.marker){p(x.dataset.enemy??x.dataset.marker);return}else if(x.hasAttribute("data-empty"))e.enemies=[],s=void 0,r="remnant",l();else if(_&&x.hasAttribute("data-remove"))e.enemies=e.enemies.filter(T=>T.id!==_.id&&T.ownerId!==_.id),s=e.enemies[0]?.id,s||(r="remnant"),l();else if(_&&x.hasAttribute("data-duplicate")&&e.enemies.length<xi){const T={...structuredClone(_),...d()},R=Ph(e.arena,e.enemies,T);R?(T.position=R,T.order=co(e.enemies),e.enemies.push(T),s=T.id,l()):o="복제할 공간이 없습니다."}else return;u()},n.onchange=m=>{const h=m.target,y=h.dataset.field,x=c();if(!x)return;const _=structuredClone(x),T={...e,enemies:e.enemies.map(R=>R.id===x.id?_:R)};if(h.hasAttribute("data-owner"))h.value?_.ownerId=h.value:delete _.ownerId;else{const R=h.valueAsNumber;if(y==="x"||y==="z")_.position[y]=R;else if(y==="distance"){const A=R/Math.hypot(_.position.x,_.position.z);_.position={x:_.position.x*A,z:_.position.z*A}}else if(y==="hp"||y==="initialHp"||y==="initialExplosion"||y==="initialVulnerability")_[y]=R;else if(y==="initialHeat")T.initialHeat=R;else if(y&&Object.hasOwn(pu,y))_.overrides={..._.overrides,[y]:R};else return}Pc(T)?(Object.assign(e,T),o="",l()):o="좌표, 체력 또는 행동 수치를 확인하세요.",u()},u()}function fa(n){if(n!==null&&typeof n=="object"&&!Object.isFrozen(n)){for(const e of Object.values(n))fa(e);Object.freeze(n)}return n}function Mn(n,e,t,i,s,r){const a={};return Gn.forEach((o,c)=>{const l=r[c];l&&(a[o]=l)}),{version:1,id:n,name:e,purpose:t,weapon:"p220",magazine:i,ownedAmmo:s,attachments:a}}const nn=fa([Mn("B0","표준 대조군","표준탄 네 발의 기준 피해",["standard","standard","standard","standard"],{},[]),Mn("B1","취약·후속 연쇄","취약을 걸고 매개 피해와 후속 피해를 연결",["vulnerability","reinforced","conduit_round","follow_up","finisher"],{vulnerability:4,reinforced:4,conduit_round:4,follow_up:4,finisher:4},["extendedBarrel","muzzleBrake","extendedMagazine","pistolScope","laserLightModule","ergonomicGrip"]),Mn("B2","상처·다단 집중","상처를 입힌 뒤 반복 타격과 집속",["serrated_round","split_round","conduit_round","split_round","convergence_round"],{serrated_round:4,split_round:8,conduit_round:4,convergence_round:4},["matchBarrel","compensator","extendedMagazine","reflexSight","tacticalLight","rubberGrip"]),Mn("B3","충격 전달","연속 맥동 타격 뒤 집속 효과를 복제",["conduit_round","pulse_round","pulse_round","convergence_round","copy"],{conduit_round:6,pulse_round:12,convergence_round:6,copy:6},["heavyBarrel","muzzleBrake","extendedMagazine","pistolScope","tacticalLight","texturedGrip"]),Mn("B4","반복 기폭","폭발탄과 분열탄을 교차해 인접 적에게 피해",["explosive","split_round","explosive","split_round","explosive"],{explosive:12,split_round:8},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),Mn("B5","공간 확산","이웃에 폭발 중첩을 퍼뜨리고 잔류탄으로 기폭",["dispersal","highExplosive","dispersal","split_round","residual"],{dispersal:6,highExplosive:3,split_round:3,residual:3},["matchBarrel","compensator","extendedMagazine","reflexSight","infraredAimingModule","rubberGrip"]),Mn("B6","압축 삼연발","첫 탄과 끝 탄의 화력을 후속탄과 조합",["reinforced","follow_up","finisher"],{reinforced:4,follow_up:4,finisher:4},["extendedBarrel","linearCompensator","lightweightMagazine","adjustableIronSight",void 0,"ergonomicGrip"]),Mn("B7","지연 반향","반향의 턴 종료 타격과 상처·매개·집속 결합",["wounding_round","echo_round","conduit_round","echo_round","convergence_round"],{wounding_round:4,echo_round:8,conduit_round:4,convergence_round:4},["extendedBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","rubberGrip"]),Mn("B8","취약·처형","고통탄과 후속타로 체력을 낮추고 처형",["vulnerability","pain","follow_up","execution"],{vulnerability:4,pain:4,follow_up:4,execution:4},["extendedBarrel","linearCompensator",void 0,"microRedDot","laserSight","slimGrip"]),Mn("B9","대형 표적 지속전","톱니탄 두 발의 상처를 다단 타격으로 누적",["serrated_round","serrated_round","conduit_round","pulse_round","convergence_round"],{serrated_round:20,conduit_round:10,pulse_round:10,convergence_round:10},["matchBarrel","compensator","extendedMagazine","pistolScope","tacticalLight","texturedGrip"])]);function yt(n,e,t,i,s,r){return{id:"e"+n,order:n,archetype:e,hp:t,position:{x:i,z:s},...r?{ownerId:r}:{}}}function cn(n,e,t,i,s=Number(n.slice(1))){return{version:1,id:n,name:e,purpose:t,seed:s,arena:{...Qs},enemies:i}}const Hd=[yt(1,"burstSac",45,0,9),yt(2,"remnant",60,-1.2,9.5),yt(3,"remnant",90,1.25,9.6)],qx=Hd.map(n=>{const e=Math.sign(n.position.x)*5,t=Math.sqrt(n.position.x**2+n.position.z**2-e**2);return{...n,position:{x:e,z:t}}}),sa=fa([cn("T01","단일 표적","표준탄의 한 탄창 피해를 비교한다.",[yt(1,"remnant",120,0,8)]),cn("T02","자동 표적 전환","처치 직후 다음 탄이 어느 적에게 가는지 확인한다.",[yt(1,"remnant",50,-2.8,7),yt(2,"remnant",50,0,9),yt(3,"remnant",50,2.8,11)]),cn("T03","도약 준비","잔존자를 공격하는 동안 도약수가 몸을 낮춘다.",[yt(1,"remnant",90,-2,8),yt(2,"pouncer",60,2,9)]),cn("T04","무거운 충각","버티는 충각수에게 취약·후속 연쇄를 반복한다.",[yt(1,"rambeast",325,0,10)]),cn("T05","밀집한 무리","폭발과 파열낭이 이웃에게 닿는다.",Hd),cn("T06","흩어진 무리","밀집 시험과 같은 적을 폭발 반경 밖에 둔다.",qx,5),cn("T07","포격 예고","충전 중인 포격체가 발사하기 전에 처치한다.",[yt(1,"remnant",70,-2.3,8),yt(2,"artillery",100,2,10)]),cn("T08","무덤어미 집중","새끼를 거느리는 무덤어미 본체를 겨눈다.",[yt(1,"broodmother",350,0,9)]),cn("T09","파열과 붕괴","파열낭을 먼저 터뜨리고 어미를 집중 공격한다.",[yt(1,"burstSac",40,-1.8,9),yt(2,"broodmother",300,0,9),yt(3,"remnant",35,.25,10.8,"e2")]),cn("T10","네 마리 혼성전","충격을 이어가며 접근 속도가 다른 네 적을 상대한다.",[yt(1,"pouncer",60,-3.6,10),yt(2,"rambeast",250,-1,12),yt(3,"remnant",50,1.8,10),yt(4,"remnant",50,4.2,11)]),cn("T11","성채수 2,000 HP","지속 피해와 유한 탄약을 측정하는 대형 표적 시험.",[yt(1,"colossus",2e3,0,13)]),cn("T12","가득 찬 소환 자리","네 자리가 차 있을 때의 소환과 어미 처치 후 붕괴를 본다.",[yt(1,"broodmother",350,0,10),yt(2,"remnant",35,-2,10,"e1"),yt(3,"remnant",35,2,10,"e1"),yt(4,"remnant",35,.5,12,"e1")])]);function ln(n,e,t,i,s,r=[]){return{version:1,id:n,stageId:n,buildId:e,alternatives:r,difficulty:t,calibration:"기준 정책 승리",notes:i+"탄창 · "+s+"발"}}const Ps=fa([ln("T01","B0","입문",3,10),ln("T02","B6","입문",2,6),ln("T03","B6","표준",2,5,["B8"]),ln("T04","B1","표준",2,10),ln("T05","B5","표준",2,8),ln("T06","B5","배치 비교",4,16),ln("T07","B6","표준",2,6),ln("T08","B1","압박",3,12,["B2"]),ln("T09","B4","압박",4,18),ln("T10","B3","압박",6,28),ln("T11","B9","지속전 시험",9,45),ln("T12","B2","소환 시험",3,12,["B7"])]);function Vd(n,e){const t=n.arena,i=[...n.enemies].sort((r,a)=>r.order-a.order).map(r=>{const a=ti(r);return[r.id,r.order,r.archetype,r.ownerId??null,r.position.x,r.position.z,r.hp,r.initialHp??r.hp,r.initialVulnerability??0,r.initialExplosion??0,a.approach,a.advance,a.preparation,a.summonHp,a.burstDamage,a.burstRadius]}),s=Object.keys(me).filter(ct).map(r=>e.ownedAmmo[r]??0);return JSON.stringify([n.id,n.seed,n.initialHeat??0,t.halfWidth,t.depth,t.neighborRadius,i,e.id,e.weapon,s,Gn.map(r=>e.attachments[r]??null),e.magazine,e.recipes??[]])}const Yx=new Map(Ps.map(n=>{const e=sa.find(i=>i.id===n.stageId),t=nn.find(i=>i.id===n.buildId);return[n.id,Vd(e,t)]}));function jx(n,e){return Yx.get(e.id)===Vd(n.stage,n.build)}const sc=Object.keys(me).filter(ct);function Zx(){return{version:1,stage:{version:1,id:"custom-stage",name:"사용자 배치",purpose:"",seed:1,arena:{...Qs},enemies:[]},build:{...structuredClone(nn[0]),id:"custom-build",name:"사용자 빌드",ownedAmmo:Object.fromEntries(sc.filter(n=>n!=="standard").map(n=>[n,5]))}}}function Jx(n,e,t){let i=structuredClone(e);const s=()=>new ic(i.build.attachments,i.build.magazine,i.build.ownedAmmo);let r=s(),a=!0,o=0;n.innerHTML=`<div class="section-title editor-title"><div><h2>사용자 전투</h2><span data-draft-title></span></div><button class="primary" data-start-custom>전투 시작</button></div>
    <div class="arena-editor"></div><section class="editor-build"><div class="section-title"><h2>시작 빌드</h2><select data-editor-build aria-label="시작 빌드"></select></div>
    <div class="editor-magazine"></div><details><summary>장비 · 보유 탄약</summary><div class="editor-equipment editor-fields"></div><h3>보유 탄약 <small>표준탄 ∞</small></h3><div class="editor-stock editor-fields"></div></details></section>
    <details class="editor-saves"><summary>설정 저장 · 불러오기</summary><div class="save-controls">
    <label>설정 이름<input data-save-name placeholder="내 전투 실험"></label><button data-save>저장</button><label>저장된 설정<select data-saved></select></label><button data-load>불러오기</button>
    <button data-export>JSON 내보내기</button><label class="file-button">JSON 가져오기<input data-import type="file" accept=".json,application/json"></label></div></details><output class="editor-message" role="status"></output>`;const c=h=>n.querySelector(h),l=h=>{c(".editor-message").textContent=h},u=()=>{const h=r.locked;if(!h)return;const y={...i,build:{...i.build,attachments:{...r.loadout},magazine:[...h]}};return Zs(y)?structuredClone(y):void 0};function d(){const h=!!u();c("[data-start-custom]").disabled=!i.stage.enemies.length||!h,c("[data-draft-title]").textContent=i.stage.name,c("[data-export]").disabled=c("[data-save]").disabled=!h;const y=nn.map(x=>`<option value="${x.id}" ${i.build.id===x.id?"selected":""}>${x.id} · ${x.name}</option>`).join("");c("[data-editor-build]").innerHTML=(nn.some(x=>x.id===i.build.id)?"":'<option selected value="">사용자 빌드</option>')+y,c(".editor-magazine").innerHTML=r.slots.map((x,_)=>`<div><label>${_+1}번 칸<select data-editor-slot="${_}"><option value="">빈 칸</option>${sc.map(T=>`<option value="${T}" ${x===T?"selected":""} ${js(i.build.ownedAmmo,T,r.slots.filter((R,A)=>A!==_))>0?"":"disabled"}>${me[T].name}</option>`).join("")}</select></label>${x?vn(x,i.stage.arena.neighborRadius):""}</div>`).join(""),c(".editor-equipment").innerHTML=Gn.map(x=>`<label>${ss[x]}<select data-gear="${x}"><option value="">미장착</option>${Ks.filter(_=>gt[_].slot===x).map(_=>`<option value="${_}" ${r.loadout[x]===_?"selected":""}>${gt[_].name}</option>`).join("")}</select></label>`).join(""),c(".editor-stock").innerHTML=sc.filter(x=>x!=="standard").map(x=>`<div><label>${me[x].name}<input data-owned="${x}" type="number" min="0" step="1" value="${i.build.ownedAmmo[x]??0}"></label>${vn(x,i.stage.arena.neighborRadius)}</div>`).join("")}function p(){Xx(c(".arena-editor"),i.stage,i.targetId,h=>{h?i.targetId=h:delete i.targetId,d()})}function f(){try{c("[data-saved]").innerHTML=Fx().map(h=>`<option value="${Ut(h)}">${Ut(h)}</option>`).join("")}catch{l("이 브라우저에서 로컬 저장소를 읽을 수 없습니다.")}c("[data-load]").disabled=!c("[data-saved]").options.length}function g(h){++o,i=structuredClone(h),r=s(),p(),d()}function v(h){i.build=structuredClone(h),r=s(),d()}function m(){Object.assign(i.build,{id:"custom-build",name:"사용자 빌드",purpose:"",recipes:[]}),d()}return n.onchange=async h=>{const y=h.target,x=y.dataset;if(!y.closest(".arena-editor")){if(x.import!==void 0&&y.files?.[0]){const _=++o;try{const T=Fd(await y.files[0].text());a&&o===_&&(g(T),l("설정을 가져왔습니다."))}catch(T){a&&o===_&&l(T.message)}y.value="";return}if(x.editorBuild!==void 0){const _=nn.find(T=>T.id===y.value);_&&v(_)}else if(x.editorSlot!==void 0)r.edit(Number(x.editorSlot),y.value||null,i.build.ownedAmmo)&&m();else if(x.gear)r.equip(x.gear,y.value||void 0,i.build.ownedAmmo)&&m();else if(ct(x.owned)&&x.owned!=="standard"){const _=y.valueAsNumber;if(!Number.isSafeInteger(_)||_<0){l("보유량은 0 이상의 정수입니다."),d();return}i.build.ownedAmmo[x.owned]=_,r.fit(i.build.ownedAmmo),m()}}},n.onclick=h=>{const y=h.target.closest("button");if(!y||y.disabled||y.closest(".arena-editor"))return;const x=u();try{if(y.hasAttribute("data-start-custom")&&x&&x.stage.enemies.length)t(x);else if(y.hasAttribute("data-save")&&x){const _=c("[data-save-name]").value;Ux(_,x),f(),c("[data-saved]").value=_.trim(),l("설정을 저장했습니다.")}else y.hasAttribute("data-load")?(g(Nx(c("[data-saved]").value)),l("설정을 불러왔습니다.")):y.hasAttribute("data-export")&&x&&Id("zombie-shot-setup.json",Od(x))}catch(_){l(_.message)}},p(),d(),f(),{current:u,destroy(){a=!1,n.onclick=n.onchange=null}}}const Kx=new Intl.NumberFormat("ko-KR",{maximumFractionDigits:1});function fi(n,e){return structuredClone({version:1,stage:sa.find(t=>t.id===n.stageId),build:e??nn.find(t=>t.id===n.buildId)})}const Qx=()=>nn.map(n=>`<option value="${n.id}">${n.id} · ${n.name}</option>`).join("");function ey(n){n.innerHTML=`<main class="combat-lab" data-screen="scenarios">
    <header class="lab-head"><h1><i class="round-mark"></i>좀비 샷 <small>전투 시험장</small></h1><small class="build-id">${lo}</small></header>
    <nav class="lab-nav" aria-label="시험장"><button data-nav="scenarios">추천 시나리오</button><button data-nav="editor">사용자 전투</button></nav>
    <section class="scenario-hub"><div class="scenario-index"><div class="section-title"><h2>시험 시나리오</h2><small>${Ps.length}개</small></div>
      <div class="stage-list"></div></div><article class="scenario-preview"><div class="scenario-caption"></div><div class="scene-dock"></div><div class="scenario-build"></div></article></section>
    <section class="setup-screen" hidden></section>
    <section class="run-screen" hidden><div class="run-head"><div><small data-run-id></small><h2 data-stage-title></h2></div>
      <div class="run-tools"><button data-retry>같은 설정 재시도</button><button data-edit-copy>배치 편집</button></div></div>
      <div class="lab-columns"><section class="lab-field" aria-label="전투 상황"><div class="field-head"><h2>전장</h2><strong data-phase-label role="status"></strong></div>
      ${Dd}
      <section class="combat-result" hidden></section>
      <details class="compare-build"><summary>다른 빌드로 시험</summary><div><select data-run-build aria-label="비교 빌드">${Qx()}</select><button data-apply-build>이 전장으로 새 시험</button><button data-restore>추천 설정으로 복원</button></div></details></section>
      <section class="lab-planner" aria-label="탄창 편집"></section></div></section>
    </main>`;const e=_=>n.querySelector(_),t=e("main");let i=Ps[0],s="scenarios",r=structuredClone(nn[0]),a=!1,o,c;const l=document.createElement("div");l.className="lab-scene",e(".scene-dock").append(l);const u=new Sd(l),d=new zd(fi(i),y),p=kd(e(".lab-planner"),d,()=>s==="run");u.onSelectTarget=_=>{s==="run"&&d.selectTarget(_)};function f(_){s==="run"&&(r=d.currentBuild(),d.cancel()),s==="editor"&&(c=o?.current(),r=c?.build,a=!0,o?.destroy(),o=void 0),s=_,t.dataset.screen=_,t.dataset.phase=_==="run"?d.state.phase:_,e(".scenario-hub").hidden=_!=="scenarios",e(".setup-screen").hidden=_!=="editor",e(".run-screen").hidden=_!=="run",n.querySelectorAll("[data-nav]").forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.nav===_))),u.resetLabScene(),t.scrollTop=0}function g(){f("scenarios"),e(".scene-dock").append(l),h()}function v(_){f("editor"),o=Jx(e(".setup-screen"),_,m)}function m(_){f("run"),e(".run-scene-dock").append(l),a=!0,d.reset(_)}function h(){const{stage:_,build:T}=fi(i);e(".stage-list").innerHTML=Ps.map(A=>`<button data-stage="${A.id}" aria-pressed="${A.id===i.id}"><small>${A.id}</small><b>${sa.find(P=>P.id===A.stageId).name}</b></button>`).join(""),e(".scenario-caption").innerHTML=`<div class="section-title"><span class="stage-tag">${_.id} · ${i.difficulty}</span><small>감염체 ${_.enemies.length}마리</small></div><h2>${_.name}</h2><p>${_.purpose}</p>`,u.resetLabScene(),u.setAttachments(T.attachments),u.setLabEnemies(_.enemies.map(A=>({...A,...A.position,maxHp:A.hp})),_.enemies[0].id,_.arena);const R=i.alternatives.map(A=>nn.find(P=>P.id===A));e(".scenario-build").innerHTML=`<div class="section-title"><h3>추천 빌드 · ${T.name}</h3><small>${T.id} / P220</small></div>
      <div class="recipe-strip">${T.magazine.map((A,P)=>`<span data-family="${me[A].family}"><small>${P+1}</small>${vn(A,_.arena.neighborRadius,me[A].name)}</span>`).join("")}</div>
      <button class="primary start-recommended" data-start-recommended>추천 설정으로 시작 <b>→</b></button>
      <small class="calibration-note">${i.calibration} · ${i.notes}</small><div class="scenario-secondary"><button data-edit-stage>사본 편집</button>${a?`<button data-current-build ${r?"":"disabled"}>현재 빌드로 시작${r?"":" · 빈 칸"}</button>`:""}
      ${R.map(A=>`<button data-alt="${A.id}">${A.id} 비교 · ${A.name}</button>`).join("")}</div>`}function y(_){if(s!=="run")return;const{state:T}=d,R=d.snapshot;_==="reset"&&(u.resetLabScene(),p.reset(),e("[data-run-build]").value=nn.find(w=>w.id===R.build.id)?.id??nn[0].id),Ud(n,u,d,_);const A=!d.modified&&jx(R,i);t.dataset.phase=T.phase,e("[data-stage-title]").textContent=R.stage.name;const P=sa.some(w=>w.id===R.stage.id)?R.stage.id:"사용자 전장";e("[data-run-id]").textContent=`${P} / ${R.build.name} · ${A?i.difficulty:"사용자 비교"}`;const M=T.phase==="victory"||T.phase==="defeat",b=e(".combat-result");if(b.hidden=!M,M){const{stats:w}=T,D=d.frames.find(F=>F.kind==="approach"&&F.lethal),O=T.phase==="victory"?"승리":D?.kind==="approach"&&D.action==="ranged"?"포격 · 패배":"접촉 · 패배";b.innerHTML=`<div class="section-title"><h2>${O}</h2><button data-result-json>결과 JSON</button></div>
        <div class="result-values"><span>사격 <b>${T.turns}회</b></span><span>발사 <b>${w.cartridges}발</b></span><span>체력 감소 <b>${Kx.format(w.hpRemoved)}</b></span><span>처치 <b>${w.kills}</b></span><span>소환 <b>${w.summons}</b></span><span>종속 붕괴 <b>${w.collapses}</b></span></div>
        <details><summary>탄약 사용량</summary><p>${Object.entries(w.usedAmmo).flatMap(([F,V])=>ct(F)?[`${me[F].name} ${V}발`]:[]).join(" · ")}</p></details>`}p.render()}n.addEventListener("click",x);function x(_){const T=_.target.closest("button");if(!T||T.disabled)return;const R=T.dataset;if(R.nav==="scenarios")s!=="scenarios"&&g();else if(R.nav==="editor")s!=="editor"&&v(s==="run"?d.snapshot:c??Zx());else if(R.stage)i=Ps.find(A=>A.id===R.stage),h();else if(R.startRecommended!==void 0)m(fi(i));else if(R.currentBuild!==void 0&&r)m(fi(i,r));else if(R.alt)m(fi(i,nn.find(A=>A.id===R.alt)));else if(R.editStage!==void 0)v(fi(i));else if(R.target)d.selectTarget(R.target);else if(R.retry!==void 0)d.reset();else if(R.restore!==void 0)m(fi(i));else if(R.editCopy!==void 0)v(d.snapshot);else if(R.applyBuild!==void 0)m({...d.snapshot,build:nn.find(A=>A.id===e("[data-run-build]").value)});else if(R.resultJson!==void 0&&d.state.finalStock){const{state:A}=d;Id("zombie-shot-result.json",JSON.stringify({version:1,revision:lo,setup:d.snapshot,outcome:A.phase,turns:A.turns,...A.stats,remainingBeforeRestore:A.finalStock,restoredStock:A.remainingAmmo,actions:d.history},null,2))}}return g(),()=>{d.cancel(),o?.destroy(),p.destroy(),u.destroy(),n.removeEventListener("click",x),n.replaceChildren()}}function Gr(n){let e=2166136261;for(const t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ht={length:18,hp:100,capacity:12,capacityUpgrade:3,startingMap:1,startingScout:2,normalCredits:2,dangerCredits:4,heal:24,eventHeal:16,riskHp:9,salePrice:1,prices:{ammo:2,attachment:4,heal:2,map:2,scout:2,capacity:3},startingAmmo:{reinforced:2,split_round:1,follow_up:1}},mu={clinic:"임시 의무실",relay:"야간 관측소",cache:"무너진 보급고",workbench:"폐쇄된 정비소"},Os={normal:"일반 조우",danger:"위험 조우",boss:"최종 조우",shop:"상점",event:"사건"};function Nt(n,e,t,...i){const s=i.map(([r,a,o,c,l],u)=>({id:"e"+(u+1),order:u+1,archetype:r,hp:a,position:{x:o,z:c},...l?{overrides:l}:{}}));return{version:1,id:n,name:e,purpose:t,arena:{...Qs},seed:0,enemies:s}}const Gd=[Nt("service-door","정비 통로","잔존자가 닿기 전에 탄창의 끝 탄을 써 보세요.",["remnant",82,0,5]),Nt("springwell","승강기 구덩이","도약 준비를 보고 다음 탄창의 화력을 정하세요.",["pouncer",83,0,6])],Wd=[Nt("tank","배수조","파열낭 옆에 있는 잔존자를 함께 타격할 수 있습니다.",["burstSac",52,-1,5],["remnant",68,1,5]),Nt("platform","검문 승강장","포격체가 조준하는 동안 화력을 모으세요.",["artillery",115,0,8,{preparation:1}]),Nt("ramp","차량 경사로","충각수가 준비하는 동안 연속 탄창을 시험하세요.",["rambeast",145,0,6])],$d=[Nt("wires","끊어진 전선로","두 표적 사이의 거리에 맞춰 발사 순서를 정하세요.",["pouncer",78,-1,5],["remnant",98,1,6]),Nt("drums","연료 집적소","파열낭을 중심으로 모인 적에게 폭발을 연결하세요.",["burstSac",55,0,5],["remnant",90,-1.5,5.6],["remnant",84,1.5,5.5]),Nt("canal","유출 수로","도약과 포격 중 먼저 끊을 행동을 고르세요.",["pouncer",80,-2,5],["artillery",112,2.3,8,{preparation:2}]),Nt("nursery","부화실","무덤어미를 처치하면 소환된 새끼가 함께 쓰러집니다.",["broodmother",202,0,7]),Nt("axle","폐차 차고","충각수 뒤의 잔존자는 다음 표적으로 자동 전환됩니다.",["rambeast",137,0,4.5],["remnant",70,2.2,5.5])],Xd=[Nt("vault","격납고 입구","밀집한 파열낭을 이용해 충각수를 노리세요.",["burstSac",61,0,4.4],["rambeast",180,-1.8,5],["pouncer",92,1.5,5]),Nt("silo","분리 저장고","멀리 떨어진 포격체와 가까운 도약수의 예고를 비교하세요.",["artillery",141,-3,8],["pouncer",102,2,5.3],["remnant",60,0,5]),Nt("brood","수문 배양실","무덤어미와 파열낭이 함께 있는 전장입니다.",["burstSac",56,-1.8,5.5],["broodmother",239,0,5.3]),Nt("junction","방폭 격벽","양쪽의 충각수가 번갈아 압박합니다.",["rambeast",166,-1.2,4.4],["rambeast",152,1.2,7])],qd=[Nt("nest","위험 구역 · 산란장","포격을 차단하거나 무덤어미부터 제거할 수 있습니다.",["artillery",139,-1.7,7],["broodmother",249,.7,6.5]),Nt("furnace","위험 구역 · 소각로","세 방향의 접근 중 파열 연쇄를 시작할 위치를 고르세요.",["burstSac",63,0,4],["rambeast",168,-1.8,4.6],["pouncer",109,1.6,4.5],["remnant",66,0,6]),Nt("bunker","위험 구역 · 참호","도약과 돌진의 도달 시점 사이에 포격체가 조준합니다.",["rambeast",169,-1,6.4],["artillery",145,3.3,6],["pouncer",111,.8,5.6])],Yd=Nt("relay-crossfire","중계기 통로","가까운 잔존자가 접근하는 동안 먼 포격체가 조준합니다.",["remnant",74,0,2.1],["artillery",62,3,7.2,{preparation:1}],["pouncer",108,-2,7]),jd=Nt("valve-cluster","밸브 제어실","도약수와 포격체가 파열낭 주변에 모여 있습니다.",["burstSac",53,0,5.8],["artillery",125,-1.5,6.8,{preparation:1}],["remnant",94,1.3,6.2],["pouncer",100,.3,8.1]),Zd=Nt("extraction-gate","탈출 수문 · 성채수","성채수 체력 50%부터 원거리 충격파를 준비합니다.",["colossus",460,0,8],["burstSac",68,-2.2,8],["artillery",112,2.4,8.5]);[...Gd,...Wd,...$d,...Xd,...qd];const ty=[["wounding_round","serrated_round","split_round","wedge_round","echo_round","convergence_round"],["conduit_round","pulse_round","follow_up","pursuit_round","vulnerability","pain"],["explosive","highExplosive","dispersal","residual","stickyCharge","copy"],["reinforced","finisher","execution","mixed","resonance","copy"]];function pi(n,e){const t=[...n];for(let i=t.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}function ny(n){return n===ht.length?["boss"]:[5,13].includes(n)?["shop","shop"]:[2,11,16].includes(n)?["event","event"]:[6,12].includes(n)?["danger","normal"]:[7,15].includes(n)?["event","normal"]:["normal","normal"]}function iy(n){const e=Gr(n+":route"),t=Math.floor(Gr(n+":crossfire")()*2),i=[],s=new Map;for(let r=1;r<=ht.length;r++){const a=pi(ny(r),e),o=r===1?Gd:r<=4?Wd:r<12?$d:Xd,c=(d,p)=>(s.get(d.id)??0)-(s.get(p.id)??0),l=pi(o,e).sort(c),u=pi(Object.keys(mu),e);i.push(a.map((d,p)=>{const f=r+"-"+(p+1),g=Gr(n+":node:"+f),v=d==="normal"?l.shift():d==="danger"?pi(qd,g).sort(c)[0]:d==="boss"?Zd:void 0;v&&s.set(v.id,r);let m=v;r===9&&p===t&&(m=Yd),r===15&&d==="normal"&&(m=jd);const h=d==="event"?u[p]:void 0,y=m?.name??(h?mu[h]:["지하 보급소","피난 상회"][p]),x=r===1?pi(["wounding_round","conduit_round","explosive"],g):pi(ty,g).map(_=>pi(_,g)[0]);return{id:f,kind:d,name:y,stage:m,event:h,ammo:[...new Set(x)],offerSeed:n+":goods:"+f}}))}return i}function sy(n,e="p220",t=Math.random,i=yh){const s=Ks.filter(u=>!n.includes(u)&&An(u,e));if(!s.length)return;const r=kc.reduce((u,d)=>u+i[d],0);let a=t()*r;const o=kc.find(u=>(a-=i[u],a<0)),c=s.filter(u=>gt[u].rarity===o),l=c.length?c:s;return l[Math.min(l.length-1,Math.floor(t()*l.length))]}const Jd={laserSight:n=>!!n.vulnerability,slimGrip:n=>!!n.vulnerability,ergonomicGrip:n=>!!n.follow_up,tacticalLight:n=>!!(n.conduit_round||n.pulse_round),laserLightModule:n=>!!n.vulnerability&&!!(n.conduit_round||n.pulse_round),infraredAimingModule:n=>!!(n.explosive||n.highExplosive||n.stickyCharge||n.dispersal),matchBarrel:gu,heavyBarrel:gu,rubberGrip:n=>sr(n)>0};function gu(n){return!!(n.split_round||n.pulse_round||n.wedge_round||n.pursuit_round&&Object.entries(n).some(([e,t])=>t&&ct(e)&&me[e].family!=="HEALTH"))}function Kd(n,e,t=!1){return An(e,"p220")&&!Object.values(n.attachments).includes(e)&&(t||!n.ownedAttachments.includes(e))&&Jd[e]?.(n.ownedAmmo)!==!1}function ry(n,e,t=[],i=!1){const s=Ks.filter(r=>t.includes(r)||!Kd(n,r,i));return sy(s,"p220",e)}function sr(n){return Object.entries(n).reduce((e,[t,i])=>t==="standard"?e:e+i,0)}function Js(n,e,t,i){const s=ct(t)&&t!=="standard"?n.ownedAmmo[t]??0:0,r=e==="sell"?ht.salePrice:0,o=(e==="sell"?n.phase==="shop":e==="discard"&&(n.phase==="route"||n.phase==="reward"||n.phase==="shop"||n.phase==="event"))&&Number.isSafeInteger(i)&&i>0&&i<=s,c=o?i:0;return{valid:o,owned:s,remaining:s-c,usedAfter:sr(n.ownedAmmo)-c,unitPrice:r,creditsGain:r*c}}function Pi(n,e,t,i=0,s=0){return{id:n.kind==="ammo"?n.round:n.kind==="attachment"?n.item:n.kind,effect:n,name:e,detail:t,price:i,hpCost:s}}const ro=(n,e=0,t=0)=>Pi({kind:"ammo",round:n},me[n].name,"조우당 보유량 +1발",e,t),vu=(n,e=0)=>Pi({kind:"attachment",item:n},gt[n].name,gt[n].summary,e),Ts=(n,e=0)=>Pi({kind:"heal",amount:n},"응급 처치","체력 +"+n,e),rc=(n,e)=>Pi({kind:"map",amount:1},"찢어진 지도",e?"길 한 곳의 목적지 확인 1회":"현재부터 세 지점의 유형 확인",n),ac=(n,e)=>Pi({kind:"scout",amount:1},"야시경 전지",e?"현재 갈림길 전체 유형 확인 1회":"현재 목적지 한 곳 상세 정찰",n),_u=(n=0)=>Pi({kind:"capacity",amount:ht.capacityUpgrade},"탄약 주머니","특수탄 휴대 한도 +"+ht.capacityUpgrade+"발",n);function Qd(n,e=!1){const t=n.ammo.map(i=>ro(i));switch(n.kind){case"shop":return[...n.ammo.slice(0,2).map(i=>ro(i,ht.prices.ammo)),Ts(ht.heal,ht.prices.heal),rc(e?1:ht.prices.map,e),ac(ht.prices.scout,e),_u(ht.prices.capacity)];case"event":{switch(n.event){case"clinic":return[Ts(ht.eventHeal),t[0]];case"relay":return[ac(0,e),rc(0,e),Ts(ht.eventHeal)];case"cache":return[ro(n.ammo[0],0,ht.riskHp),Pi({kind:"credits",amount:2},"보급권 회수","보급권 +2장"),Ts(ht.eventHeal)];case"workbench":return[_u(1),t[0],Ts(ht.eventHeal)]}return[]}default:return t.slice(0,3)}}function eh(n,e,t=!1){if(n.kind==="boss")return[];const i=Qd(n,t);if(n.kind!=="shop"&&n.kind!=="danger")return i;const s=Gr(n.offerSeed),r=[];for(let a=0;a<(n.kind==="danger"?3:1);a++){const o=ry(e,s,r,t);o&&r.push(o)}return n.kind==="danger"?[...r.map(a=>vu(a)),...i].slice(0,3):(i.splice(2,0,...r.map(a=>vu(a,ht.prices.attachment))),i)}function pa(n,e,t=!1){const{effect:i}=e,s=e.price?"보급권 "+e.price+"장":e.hpCost?"체력 "+e.hpCost:"무료";let r=n.credits<e.price||n.hp<=e.hpCost||n.purchased.includes(e.id),a=e.detail;!t&&i.kind==="map"&&(a=rc(0,!1).detail),!t&&i.kind==="scout"&&(a=ac(0,!1).detail);let o=[];if(i.kind==="ammo"){const c=n.ownedAmmo[i.round]??0;a+=" · "+c+" → "+(c+1)+"발",sr(n.ownedAmmo)>=n.capacity&&(o=Object.keys(n.ownedAmmo).filter(ct).filter(l=>l!==i.round&&(n.ownedAmmo[l]??0)>0),r||=!o.length,a+=" · 보유 탄약 1발 교환")}else if(i.kind==="attachment"){const{slot:c}=gt[i.item],l=n.attachments[c];r||=l===i.item||!t&&n.ownedAttachments.includes(i.item);const u=En(n.attachments),d=En({...n.attachments,[c]:i.item});a+=" · "+(l?gt[l].name+" 유지 · 새 부착물 보관":"빈 슬롯에 장착")+(c==="magazine"?" · 장착 시 탄창 "+u+" → "+d+"칸":""),Jd[i.item]?.(n.ownedAmmo)===!1&&(a+=" · 현재 보유탄으로 발동 불가")}else i.kind==="heal"&&(r||=n.hp>=n.maxHp,a="체력 "+n.hp+" → "+Math.min(n.maxHp,n.hp+i.amount));return{detail:a,cost:s,disabled:r,discardOptions:o}}const is="zombie-shot.extraction.v1",Wr=n=>Number.isSafeInteger(n)&&n>=0,oc=n=>typeof n=="string"&&n.length>0;function ay(n){return!Array.isArray(n)||n.length!==18?!1:n.every((e,t)=>Array.isArray(e)&&e.length===(t===17?1:2)&&e.every((i,s)=>!i||i.id!==t+1+"-"+(s+1)||!oc(i.name)||!oc(i.offerSeed)||!Array.isArray(i.ammo)||i.ammo.length<3||!i.ammo.every(r=>ct(r)&&r!=="standard")||i.kind==="boss"!=(t===17)?!1:i.kind==="event"?["clinic","relay","cache","workbench"].includes(i.event??""):i.kind==="shop"?!0:["normal","danger","boss"].includes(i.kind)&&Pc(i.stage)&&i.stage.enemies.length>0))}function oy(n){if(!n||!n.effect||!oc(n.name)||typeof n.detail!="string"||!Wr(n.price)||!Wr(n.hpCost))return!1;const e=n.effect;return e.kind==="ammo"?ct(e.round)&&e.round!=="standard"&&n.id===e.round:e.kind==="attachment"?An(e.item,"p220")&&n.id===e.item:["heal","credits","capacity","map","scout"].includes(e.kind)&&n.id===e.kind&&Wr(e.amount)&&e.amount>0}function xu(n,e=localStorage){try{if(n.revision===0){const t=e.getItem(is);if(t){let i;try{i=JSON.parse(t)}catch{}(!i||i.version===1||i.version===2)&&i?.phase!=="victory"&&i?.phase!=="death"&&!Ls(e)&&e.setItem(is+".recovery",t)}}return e.setItem(is,JSON.stringify(n)),!0}catch{return!1}}function Ls(n=localStorage){try{const e=n.getItem(is);if(!e)return null;const t=JSON.parse(e);if(!t||t.version!==1&&t.version!==2&&t.version!==3||typeof t.seed!="string"||typeof t.buildId!="string"||!Array.isArray(t.log)||!Number.isFinite(t.activeMs)||t.activeMs<0||!ay(t.route)||t.phase==="victory"||t.phase==="death")return null;let i={...th(t.seed,t.buildId),route:t.route};const s=t.version<3?t.log.length:t.legacyRecords;if(!Wr(s)||s>t.log.length)return null;i.legacyRecords=s;for(const[r,a]of t.log.entries()){const o=r<s;if(r===s&&r>0&&i.log.length!==r)return null;const c=a.nodeId??"";switch(a.type){case"route":i=sh(i,c,o);break;case"scout":case"map":i=o?cy(i,a.type,c):ih(i,a.type,c,a.atRevision);break;case"equipment":if(o||a.item===void 0||!a.slot||a.atRevision===void 0)return null;i=hh(i,a.atRevision,a.slot,a.item);break;case"fight":if(!a.result)return null;i=rh(i,c,a.result,o);break;case"offers":{const l=i.log.at(-1);if(l?.type!=="offers"||l.nodeId!==c||l.depth!==a.depth)return null;const u=a.offers??i.offers;if(!Array.isArray(u)||!u.every(oy)||new Set(u.map(d=>d.id)).size!==u.length||JSON.stringify(u.map(d=>d.id))!==JSON.stringify(a.offerIds))return null;i={...i,offers:u,log:[...i.log.slice(0,-1),a]};break}case"take":i=(o?ly:lh)(i,c,a.offerId??"",a.discarded);break;case"leave":i=ch(i,c);break;case"discard":case"sell":if(t.version===1||!ct(a.round)||a.quantity===void 0||a.atRevision===void 0)return null;i=dh(i,a.atRevision,a.type,a.round,a.quantity);break}}i.activeMs=t.activeMs;for(const r of Object.keys(i))if(!(t.version<3&&["version","legacyRecords","inspected","ownedAttachments"].includes(r))&&JSON.stringify(i[r])!==JSON.stringify(t[r]))return null;return i}catch{return null}}function th(n,e="LOCAL"){return{version:3,legacyRecords:0,inspected:[],ownedAttachments:[],seed:n,buildId:e,revision:0,phase:"route",depth:0,route:iy(n),currentId:null,hp:ht.hp,maxHp:ht.hp,credits:0,capacity:ht.capacity,ownedAmmo:{...ht.startingAmmo},attachments:{},mapCharges:ht.startingMap,scoutCharges:ht.startingScout,offers:[],purchased:[],mapped:[],scouted:[],activeMs:0,encounters:0,log:[{type:"start",depth:0}]}}const ma=n=>n.route[n.depth-1]?.find(e=>e.id===n.currentId);function zs(n,e){return e.kind==="boss"||n.mapped.includes(e.id)||n.scouted.includes(e.id)||n.inspected.includes(e.id)}function nh(n){return n.route.slice(n.depth,n.depth+3)}function Ic(n){return n.phase!=="route"?[]:(n.route[n.depth]??[]).map(e=>{const t=n.mapped.includes(e.id)||n.legacyRecords>0&&e.kind==="boss",i=n.inspected.includes(e.id),s=zs(n,e);return{id:e.id,name:i||t?e.name:s?Os[e.kind]:"목적지 미확인",known:s,mapped:t,inspected:i,kind:s?e.kind:void 0}})}function ih(n,e,t,i=n.revision){if(n.revision!==i||!Ic(n).some(a=>a.id===t))return n;const s={type:e,depth:n.depth,nodeId:t,atRevision:i},r={revision:n.revision+1,log:[...n.log,s]};if(e==="map"){const a=nh(n).flat().filter(o=>!zs(n,o));return!n.mapCharges||!a.length?n:{...n,...r,mapCharges:n.mapCharges-1,scouted:[...n.scouted,...a.map(o=>o.id)]}}return e!=="scout"||!n.scoutCharges||n.inspected.includes(t)?n:{...n,...r,scoutCharges:n.scoutCharges-1,inspected:[...n.inspected,t]}}function cy(n,e,t){const i=Ic(n),s=i.find(o=>o.id===t);if(!s)return n;const r=o=>({revision:n.revision+1,log:[...n.log,o]});if(e==="map")return s.mapped||s.kind==="boss"||n.mapCharges<=0?n:{...n,...r({type:"map",depth:n.depth,nodeId:t}),mapped:[...n.mapped,t],mapCharges:n.mapCharges-1};const a=i.filter(o=>!o.known);return!a.length||n.scoutCharges<=0?n:{...n,...r({type:"scout",depth:n.depth,nodeId:t}),scouted:[...n.scouted,...a.map(o=>o.id)],scoutCharges:n.scoutCharges-1}}function sh(n,e,t=!1){if(n.phase!=="route")return n;const i=n.route[n.depth]?.find(c=>c.id===e);if(!i)return n;const s=n.depth+1,r=i.kind==="event"||i.kind==="shop"?i.kind:"combat",a=r==="combat"?[]:eh(i,n,t),o=[...n.log,{type:"route",depth:s,nodeId:e,stageId:i.stage?.id}];return a.length&&o.push({type:"offers",depth:s,nodeId:e,offerIds:a.map(c=>c.id),offers:a}),{...n,revision:n.revision+1,depth:s,phase:r,currentId:e,offers:a,purchased:[],log:o}}function rh(n,e,t,i=!1){const s=ma(n);if(!s||s.id!==e||n.phase!=="combat"||t.hp>n.hp||t.deathCause!==void 0&&(t.hp!==0||!["contact","artillery","shockwave"].includes(t.deathCause))||![t.hp,t.turns,t.shots,t.hits].every(u=>Number.isSafeInteger(u)&&u>=0))return n;const r=t.hp,a=r?s.kind==="boss"?"victory":"reward":"death",o=a==="reward"?s.kind==="danger"?ht.dangerCredits:ht.normalCredits:0,c=a==="reward"?eh(s,n,i):[],l=[...n.log,{type:"fight",depth:n.depth,nodeId:e,stageId:s.stage?.id,result:{...t},hpChange:r-n.hp,creditsChange:o}];return a==="reward"?l.push({type:"offers",depth:n.depth,nodeId:e,offerIds:c.map(u=>u.id),offers:c}):l.push({type:a,depth:n.depth,nodeId:e}),{...n,phase:a,revision:n.revision+1,hp:r,offers:c,purchased:[],log:l,credits:n.credits+o,encounters:n.encounters+ +(r>0)}}const ah=(n,e)=>n.currentId===e&&(n.phase==="shop"||n.phase==="event"||n.phase==="reward"),oh=n=>({...n,phase:"route",currentId:null,offers:[],purchased:[]});function ch(n,e,t=n.revision){return n.revision!==t||!ah(n,e)?n:oh({...n,revision:n.revision+1,log:[...n.log,{type:"leave",depth:n.depth,nodeId:e}]})}function lh(n,e,t,i,s=n.revision){return uh(n,e,t,i,s,!1)}function ly(n,e,t,i){return uh(n,e,t,i,n.revision,!0)}function uh(n,e,t,i,s,r){if(n.revision!==s||!ah(n,e))return n;const a=n.offers.find(d=>d.id===t);if(!a)return n;const o=pa(n,a,r);if(o.disabled||(o.discardOptions.length?!i||!o.discardOptions.includes(i):i!==void 0))return n;const c={...n,revision:n.revision+1,hp:n.hp-a.hpCost,credits:n.credits-a.price,purchased:[...n.purchased,t]},l={type:"take",depth:n.depth,nodeId:e,offerId:t},u=a.effect;switch(u.kind){case"ammo":{if(c.ownedAmmo={...n.ownedAmmo},i){const d=c.ownedAmmo[i]-1;d?c.ownedAmmo[i]=d:delete c.ownedAmmo[i],l.discarded=i}c.ownedAmmo[u.round]=(c.ownedAmmo[u.round]??0)+1;break}case"attachment":{const d=gt[u.item].slot;if(!An(u.item,"p220",d))return n;n.ownedAttachments.includes(u.item)||(c.ownedAttachments=[...n.ownedAttachments,u.item]),r&&(l.replaced=n.attachments[d]),(r||!n.attachments[d])&&(c.attachments={...n.attachments,[d]:u.item});break}case"heal":c.hp=Math.min(n.maxHp,c.hp+u.amount);break;case"credits":c.credits+=u.amount;break;case"capacity":c.capacity+=u.amount;break;case"map":c.mapCharges+=u.amount;break;case"scout":c.scoutCharges+=u.amount;break}return l.creditsChange=c.credits-n.credits,l.hpChange=c.hp-n.hp,c.log=[...n.log,l],n.phase==="shop"?c:oh(c)}function dh(n,e,t,i,s){if(n.revision!==e)return n;const r=Js(n,t,i,s);if(!r.valid)return n;const a={...n.ownedAmmo};r.remaining>0?a[i]=r.remaining:delete a[i];const o={type:t,depth:n.depth,nodeId:n.currentId??void 0,atRevision:e,round:i,quantity:s,creditsChange:r.creditsGain};return{...n,revision:n.revision+1,ownedAmmo:a,credits:n.credits+r.creditsGain,log:[...n.log,o]}}const ra=n=>["route","reward","shop","event"].includes(n);function hh(n,e,t,i){if(n.revision!==e||!ra(n.phase)||!Gn.includes(t)||(n.attachments[t]??null)===i)return n;const s={...n.attachments};if(i===null)delete s[t];else{if(!n.ownedAttachments.includes(i)||!An(i,"p220",t))return n;s[t]=i}const r={type:"equipment",depth:n.depth,slot:t,item:i,atRevision:e};return{...n,attachments:s,revision:n.revision+1,log:[...n.log,r]}}function uy(n,e){const t=document.createElement("dialog");t.className="ammo-transaction run-equipment",t.setAttribute("aria-labelledby","equipment-title"),n.append(t);let i="barrel";function s(r){if(!ra(r.phase))return;const a=r.attachments[i],o=r.ownedAttachments.filter(u=>u!==a&&An(u,"p220",i)),c=a?[a,...o]:o,l=u=>i==="magazine"?` · 탄창 ${En(r.attachments)} → ${En({...r.attachments,magazine:u})}칸`:"";t.innerHTML=`<div class="panel-heading"><h2 id="equipment-title">부착물 관리</h2><button data-close>닫기</button></div>
      <div class="equipment-slots">${Gn.map(u=>{const d=r.attachments[u];return`<button data-equipment-slot="${u}" aria-pressed="${i===u}"><small>${ss[u]}</small>${d?gt[d].name:"빈 슬롯"}</button>`}).join("")}</div>
      <h3>${ss[i]}</h3><ul>${c.map(u=>`<li><strong>${gt[u].name} · ${a===u?"장착 중":"보관"}</strong>
        <p>${gt[u].summary}</p><button data-item="${u}">${a===u?"해제"+l():"장착"+l(u)}</button></li>`).join("")}</ul>
      ${c.length?"":"<p>보유 부착물 없음</p>"}`,t.querySelector("[data-close]").onclick=()=>t.close();for(const u of t.querySelectorAll("[data-equipment-slot]"))u.onclick=()=>{i=u.dataset.equipmentSlot,s(r)};for(const u of t.querySelectorAll("[data-item]"))u.onclick=()=>{const d=u.dataset.item;e(r.revision,i,a===d?null:d)};t.open||t.showModal(),t.querySelector("[aria-pressed=true]").focus({preventScroll:!0})}return{show:s,refresh(r){t.open&&(r&&ra(r.phase)?s(r):t.close())}}}function dy(n){const e=ma(n)?.stage;if(!e)throw new Error("조우 배치를 찾을 수 없습니다.");return{version:1,stage:e,build:{version:1,weapon:"p220",id:"run",name:"탈출 장비",purpose:"",ownedAmmo:n.ownedAmmo,magazine:[],attachments:n.attachments}}}function hy(n,e,t,i,s,r){const a=dy(i);n.innerHTML=`<div class="lab-columns"><section class="lab-field" aria-label="전투 상황">
    <div class="field-head"><h2>${Ut(a.stage.name)}</h2><strong data-phase-label role="status"></strong></div>
    ${Dd}</section><section class="lab-planner" aria-label="탄창 편집"></section></div>`,n.querySelector(".run-scene-dock").append(e);let o=!0;const c=new zd(a,u,i.hp),l=kd(n.querySelector(".lab-planner"),c,()=>o,"extraction");function u(p){if(!o)return;const f=c.state;if(p==="reset"&&(t.resetLabScene(),l.reset()),n.dataset.phase=f.phase,Ud(n,t,c,p),s(f.playerHp??i.hp),f.phase==="defeat"||f.phase==="victory"){r({hp:f.playerHp??0,turns:f.turns,shots:f.stats.cartridges,hits:f.stats.hits,...f.deathCause?{deathCause:f.deathCause}:{}});return}l.render()}function d(p){const f=p.target.closest("button[data-target]");f&&!f.disabled&&c.selectTarget(f.dataset.target)}return n.addEventListener("click",d),t.onSelectTarget=p=>{o&&c.selectTarget(p)},u("reset"),()=>{o=!1,c.cancel(),l.destroy(),t.onSelectTarget=void 0,n.removeEventListener("click",d)}}function fy(n,e,t){const i=document.createElement("dialog");i.className="ammo-transaction",i.setAttribute("aria-labelledby","ammo-transaction-title"),i.innerHTML=`<form><small class="sector-label" data-operation></small><h2 id="ammo-transaction-title"></h2>
    <div data-ammo-description></div><p data-terms></p><div class="quantity-row"><label for="ammo-transaction-quantity">수량</label>
    <div class="quantity-stepper"><button type="button" data-less aria-label="한 발 줄이기">−</button>
    <input id="ammo-transaction-quantity" type="number" min="1" step="1" inputmode="numeric" required>
    <button type="button" data-more aria-label="한 발 늘리기">+</button></div></div>
    <dl class="trade-preview" aria-live="polite"></dl><div class="trade-actions"><button type="button" data-cancel>취소</button>
    <button type="submit" class="primary" data-confirm-ammo></button></div></form>`,n.append(i);const s=f=>i.querySelector(f),r=s("input"),a=s("[data-confirm-ammo]"),o=s("[data-less]"),c=s("[data-more]");let l;const u=(f,g)=>`<div><dt>${f}</dt><dd>${g}</dd></div>`;function d(){if(!l)return;const{run:f,mode:g,round:v}=l,m=r.valueAsNumber,h=Js(f,g,v,m);o.disabled=!Number.isInteger(m)||m<=1,c.disabled=!Number.isInteger(m)||m>=h.owned,a.disabled=!h.valid,s("dl").innerHTML=h.valid?u("보유량",`${h.owned} → ${h.remaining}발`)+u("휴대 탄약",`${h.usedAfter} / ${f.capacity}발`)+(g==="sell"?u("받을 보급권",`+${h.creditsGain}장`):""):u("선택 가능 수량",`1~${h.owned}발`),a.textContent=(h.valid?m+"발 ":"")+(g==="sell"?"판매 확정":"영구 폐기")}function p(){l=void 0,i.open&&i.close()}return o.onclick=()=>{r.stepDown(),d()},c.onclick=()=>{r.stepUp(),d()},r.oninput=d,s("[data-cancel]").onclick=p,i.addEventListener("cancel",p),s("form").onsubmit=f=>{if(f.preventDefault(),!l||!i.open||a.disabled)return;const{run:g,mode:v,round:m}=l,h=r.valueAsNumber;p(),t(g.revision,v,m,h)},{open(f,g){const v=e();if(!v||i.open)return;const m=Js(v,f,g,1);m.valid&&(l={run:v,mode:f,round:g},s("[data-operation]").textContent=f==="sell"?"상점 판매":"휴대 탄약 폐기",s("[data-ammo-description]").innerHTML=tr(g)+vn(g),s("h2").textContent=me[g].name,s("[data-terms]").textContent=f==="sell"?`1발당 보급권 ${m.unitPrice}장`:"폐기한 탄약은 다음 조우에서도 보충되지 않습니다.",r.max=String(m.owned),r.value="1",d(),i.showModal(),s("[data-cancel]").focus({preventScroll:!0}))},close:p,destroy(){p(),i.remove()}}}const py=n=>`${Math.floor(n/6e4)}분 ${Math.floor(n/1e3)%60}초`;function my(n){return`<section class="operation-cover">
    <div class="cover-art"></div>
    <div class="cover-brief"><span class="sector-label">단일 무기 작전 · P220</span>
      <h1>격리구역<br><em>탈출</em></h1>
      <p>탄창을 편성하고 갈림길을 골라 마지막 검문선을 돌파하세요.</p>
      <div class="cover-actions">${n?`<button class="primary" data-continue>이어하기 <span>→</span></button>
        <small>${n.depth} / ${n.route.length} 지점 · 체력 ${n.hp}${n.phase==="combat"?" · 조우 진입부터 재개":""}</small>`:""}
        <button class="${n?"":"primary"}" data-new>새 작전 <span>↗</span></button>
      </div><div class="replace-save" hidden><p>현재 작전 기록을 지우고 처음부터 시작합니다.</p>
        <button data-confirm-new>새 작전 시작</button> <button data-cancel-new>취소</button></div>
    </div></section>`}function gy(n){return`<div class="operation-status"><span>체력 <b><strong data-hp>${n.hp}</strong> / ${n.maxHp}</b></span>
    <span>보급권 <b data-credits>${n.credits}장</b></span><span>진행 <b>${n.depth} / ${n.route.length}</b></span></div>`}const fh=n=>Object.keys(n.ownedAmmo).filter(ct).filter(e=>e!=="standard"&&(n.ownedAmmo[e]??0)>0);function cc(n){return`<div class="stock-description">${vn(n,void 0,me[n].name)}${tr(n)}</div>`}function vy(n){const e=fh(n),t=sr(n.ownedAmmo);return`<details class="run-kit" data-inventory-revision="${n.revision}"><summary>휴대 장비 <span>P220 · ${En(n.attachments)}칸</span><span>탄약 ${t}/${n.capacity}</span></summary>
    <div class="kit-grid"><section><h3>휴대 탄약 <small>${t} / ${n.capacity}발</small></h3>
    <p>특수탄은 조우마다 보유량까지 보충됩니다.</p><ul><li>${cc("standard")} <b>∞</b></li>
    ${e.map(i=>`<li>${cc(i)}<span class="kit-quantity"><b>${n.ownedAmmo[i]}발</b>
      ${Js(n,"discard",i,1).valid?`<button data-open-discard="${i}" aria-label="${me[i].name} 폐기">폐기</button>`:""}</span></li>`).join("")}</ul></section>
    <section><h3>부착물</h3><ul>${Gn.map(i=>{const s=n.attachments[i];return`<li>${ss[i]}<b title="${s?Ut(gt[s].summary):""}">${s?gt[s].name:"빈 슬롯"}</b></li>`}).join("")}</ul></section></div></details>
    <button data-manage ${ra(n.phase)?"":"disabled"}>부착물 관리</button>`}function _y(n,e){if(n.stage){const i=n.stage.arena.neighborRadius,s=Td(n.stage.enemies,!0).filter(r=>r.hp>0);return s.map(r=>{const a=er(s,r,i).map(o=>o.order+"번");return`<li><b>${r.order} · ${Lt[r.archetype].name}</b><span>체력 ${r.hp}/${r.maxHp} · ${Tu(r.position)}</span>
        <span>${Ad(r)}${a.length?" · 인접 "+a.join("·"):""}</span></li>`}).join("")}const t=Qd(n).map(i=>`<li><b>${Ut(i.name)} · ${pa(e,i).cost}</b><span>${Ut(i.detail)}</span>${i.effect.kind==="ammo"?vn(i.effect.round):""}</li>`);return n.kind==="shop"&&Ks.some(i=>Kd(e,i))&&t.push(`<li>호환 부착물 · 보급권 ${ht.prices.attachment}장</li>`),t.join("")}function xy(n){const e=Ic(n),t=n.log.slice(0,n.legacyRecords).some(r=>r.type==="scout"&&r.depth===n.depth),i=nh(n),s=i.flat().filter(r=>!zs(n,r)).length;return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div><span class="sector-label">이동 · ${n.depth+1}번째 지점</span>
    <h1>${e.length===1?"마지막 검문선":"갈림길"}</h1></div>
    <button data-map="${Ut(e[0].id)}" ${s&&n.mapCharges?"":"disabled"}>찢어진 지도 ×${n.mapCharges}<small>${n.depth+1}–${n.depth+i.length}지점 · 미확인 ${s}곳</small></button></div>
    ${i.some(r=>r.some(a=>zs(n,a)))?`<ol class="map-window">${i.map((r,a)=>`<li><b>${n.depth+a+1}지점 · ${["현재","다음","그다음"][a]}</b> ${r.map(o=>zs(n,o)?Os[o.kind]:"미확인").join(" / ")}</li>`).join("")}</ol>`:""}
    <div class="fork-grid">${e.map((r,a)=>{const o=r.mapped?n.route[n.depth]?.find(d=>d.id===r.id):void 0,c=o?.stage?.enemies.map(d=>Lt[d.archetype].name),l=r.kind==="danger"?`부착물 선택 · 보급권 +${ht.dangerCredits}`:r.kind==="normal"?`특수탄 선택 · 보급권 +${ht.normalCredits}`:"",u=[...o?[Os[o.kind],...new Set(c)]:[],o||t?l:""].filter(Boolean).join(" · ");return`<article class="fork-card" data-kind="${r.kind??"unknown"}">
      <div class="fork-glyph" aria-hidden="true">${e.length===1?"↑":a===0?"↖":"↗"}</div>
      <span class="sector-label">${e.length===1?"탈출로":a===0?"왼쪽 통로":"오른쪽 통로"}</span>
      <h2>${Ut(r.name)}</h2>${u?`<p class="map-clue">${u}</p>`:""}<div class="fork-actions"><button class="primary" data-enter="${Ut(r.id)}">진입 <span>→</span></button>
      ${r.inspected?"":`<button data-scan="${Ut(r.id)}" ${n.scoutCharges?"":"disabled"}>야시경 정찰 ×${n.scoutCharges}</button>`}
      </div>${r.inspected?`<details class="recon" ${n.log.at(-1)?.type==="scout"&&n.log.at(-1)?.nodeId===r.id?"open":""}><summary>정찰 정보 · ${Os[r.kind]}</summary><ul>${_y(n.route[n.depth][a],n)}</ul></details>`:""}</article>`}).join("")}</div>
  </section>`}function yy(n){const e=fh(n);return e.length?`<ul class="sale-list">${e.map(t=>{const i=Js(n,"sell",t,1);return`<li><div>${cc(t)}<span>보유 ${i.owned}발 · 1발당 보급권 ${i.unitPrice}장</span></div>
      <button data-open-sell="${t}" aria-label="${me[t].name} 판매">판매</button></li>`}).join("")}</ul>`:'<p class="sale-empty">판매할 특수탄이 없습니다.</p>'}function My(n,e="buy"){const t=n.phase==="shop",i=n.phase==="reward",s=ma(n);return`<section class="run-panel" data-inventory-revision="${n.revision}"><div class="panel-heading"><div><span class="sector-label">${Os[s.kind]} · ${n.depth}번째 지점</span>
    <h1>${i?"전투 보급":Ut(s.name)}</h1></div></div>
    ${t?`<div class="shop-toolbar"><div class="shop-tabs" role="group" aria-label="상점 거래">
      <button data-shop-tab="buy" aria-pressed="${e==="buy"}">구매</button>
      <button data-shop-tab="sell" aria-pressed="${e==="sell"}">판매</button></div>
      <span>휴대 탄약 <b>${sr(n.ownedAmmo)} / ${n.capacity}발</b></span></div>`:""}
    ${i?'<p class="context-line">보급품 하나를 선택하세요. 획득한 특수탄은 이후 조우마다 보충됩니다.</p>':""}
    ${t&&e==="sell"?yy(n):`
    <div class="offer-grid">${n.offers.map((r,a)=>{const o=pa(n,r),c=n.purchased.includes(r.id),l={ammo:"탄약",attachment:"부착물",heal:"치료",credits:"보급권",capacity:"휴대 용량",map:"지도",scout:"전지"}[r.effect.kind],u=r.effect.kind==="ammo"?r.effect.round:void 0,d=r.effect.kind==="attachment"?gt[r.effect.item]:void 0,p=d?[ss[d.slot],d.rarity==="common"?"일반":"고급"].join(" · "):l;return`<article class="offer-card" data-offer-kind="${r.effect.kind}"><span class="sector-label">${p}</span>
      <h2>${Ut(r.name)}</h2>${u?tr(u)+vn(u):""}<p>${Ut(o.detail)}</p>
      <div class="offer-control">${o.discardOptions.length?`<label>교환할 보유 탄약 1발<select data-discard="${a}">
        <option value="">탄종 선택</option>${o.discardOptions.map(f=>`<option value="${f}">${me[f].name} −1발</option>`).join("")}</select></label>`:""}
      <small>${Ut(o.cost)}</small><button class="primary" data-offer="${Ut(r.id)}" data-index="${a}" ${o.disabled||o.discardOptions.length?"disabled":""}>
      ${c?"구매 완료":t?"구매":"선택"} <span>→</span></button></div></article>`}).join("")}</div>`}<button class="leave-node" data-leave>${t?"보급소 떠나기":"건너뛰기"} →</button></section>`}function by(n){const e=n.phase==="victory",t=n.log.find(a=>a.type==="fight"&&a.result?.hp===0)?.result?.deathCause,i=t&&{contact:"근접 접촉 · 즉사",artillery:"포격체의 포격 · 체력 소진",shockwave:"성채수의 충격파 · 체력 소진"}[t],s=Object.values(n.attachments).map(a=>gt[a].name),r=Object.keys(n.ownedAmmo).filter(ct).sort((a,o)=>(n.ownedAmmo[o]??0)-(n.ownedAmmo[a]??0)).slice(0,3);return`<section class="run-panel outcome ${e?"extracted":"fallen"}"><span class="sector-label">작전 종료</span>
    <h1>${e?"탈출 성공":"작전 중 사망"}</h1>
    ${!e&&i?`<p class="death-cause">${i}</p>`:""}
    <div class="summary-stats"><div>활동 시간<b>${py(n.activeMs)}</b></div>
      <div>조우 승리<b>${n.encounters}회</b></div><div>도달 지점<b>${n.depth} / ${n.route.length}</b></div></div>
    <p>P220 · ${r.map(a=>me[a].name+" "+n.ownedAmmo[a]+"발").join(" · ")||"표준탄"}</p>
    ${s.length?`<p>${s.join(" · ")}</p>`:""}<button class="primary" data-new>새 작전 →</button></section>`}const ji=n=>!!n&&n.phase!=="death"&&n.phase!=="victory";function Sy(n){n.innerHTML=`<main class="combat-lab campaign"><header class="mission-mast"><div class="mission-brand"><i class="round-mark"></i>좀비 샷</div>
    <div><button data-home hidden>작전 중단</button><small class="build-id">${Ut(lo)}</small></div></header>
    <div class="save-alert" role="status"></div><div class="run-hud"></div><div class="run-content"></div>
    <div class="kit-dock"></div></main>`;const e=N=>n.querySelector(N),t=e("main"),i=e(".run-content"),s=e(".save-alert"),r=document.createElement("div");r.className="lab-scene";let a;const o=()=>a??=new Sd(r);let c=null,l=!0,u=!0,d=null,p,f=!1,g="buy";const v=fy(t,()=>u?null:c,(N,G,H,Y)=>{c&&!u&&P(dh(c,N,G,H,Y))}),m=uy(t,(N,G,H)=>{c&&!u&&P(hh(c,N,G,H))});let h;function y(){l=!1,s.textContent="이 브라우저에 작전을 저장할 수 없습니다. 창을 닫으면 진행 상황이 사라집니다."}try{c=Ls(localStorage)}catch{y()}function x(){if(c&&l)try{xu(c,localStorage)||y()}catch{y()}}function _(N){l&&navigator.locks?navigator.locks.request(is,N):N()}function T(){if(!l||!ji(c))return;const N=c;_(()=>{try{const G=Ls(localStorage);if(G?.seed!==N.seed||G.revision!==N.revision||G.activeMs>=N.activeMs)return;xu({...G,activeMs:N.activeMs},localStorage)||y()}catch{y()}})}function R(){const N=performance.now();c&&d!==null&&(c={...c,activeMs:c.activeMs+Math.max(0,Math.round(N-d))}),d=!u&&ji(c)&&!document.hidden?N:null}function A(N=!1){const G=N?t.scrollTop:0;v.close(),p?.(),p=void 0,f=e(".run-kit")?.open??f;const H=u||!c;m.refresh(H?null:c);const Y=H?"title":c.phase;t.dataset.runPhase=Y,Y!=="shop"&&(g="buy"),t.scrollTop=0,e(".run-hud").innerHTML=H?"":gy(c);const ee=e("[data-home]");ee.hidden=H||!ji(c),ee.disabled=!1,ee.textContent=Y==="combat"?"중단 · 조우 입구 저장":"작전 중단",e(".kit-dock").innerHTML=H?"":vy(c);const ve=e(".run-kit");if(ve&&(ve.open=f),delete i.dataset.phase,H){i.innerHTML=my(ji(c)?c:null),e(".cover-art").append(r);const X=o();X.resetLabScene(),X.setAttachments({}),X.setLabEnemies([{id:"sentry",archetype:"rambeast",x:1.2,z:6.7,hp:1,maxHp:1},{id:"guard",archetype:"remnant",x:-2,z:8,hp:1,maxHp:1}],null);return}const Re=c;switch(Re.phase){case"route":i.innerHTML=xy(Re);break;case"combat":{const le=ma(Re).id;p=hy(i,r,o(),Re,se=>{e("[data-hp]").textContent=String(se),ee.disabled=i.dataset.phase!=="planning"},se=>{!u&&c&&P(rh(c,le,se))});break}case"reward":case"shop":case"event":i.innerHTML=My(Re,g);break;default:i.innerHTML=by(Re)}const qe=Re.log.at(-1),We=qe?.offerId;if(qe?.type==="take"&&An(We,"p220")){const X=gt[We],le=document.createElement("div");le.className="gear-receipt",le.setAttribute("role","status"),le.textContent=X.name+(Re.attachments[X.slot]===We?" 장착":" 보관");const se=document.createElement("button");se.dataset.manage="",se.textContent="부착물 관리",le.append(se),i.querySelector(".panel-heading")?.after(le)}t.scrollTop=G}function P(N){if(N===c||!c)return;const G=c;_(()=>{if(u||c?.seed!==G.seed||c.revision!==G.revision)return;let H=c.activeMs;if(l)try{const ee=Ls(localStorage);if(!ee||ee.seed!==c.seed||ee.revision!==c.revision){c=ee,u=!0,d=null,A();return}H=ee.activeMs}catch{y()}const Y=G.phase===N.phase&&G.depth===N.depth;R(),c={...N,activeMs:Math.max(H,c?.activeMs??G.activeMs)},R(),x(),A(Y)})}function M(){const N=c,G=u;_(()=>{c!==N||u!==G||b()})}function b(){const N=new URLSearchParams(location.search).get("seed")?.slice(0,96)||crypto.getRandomValues(new Uint32Array(2)).join("-");c=th(N,Cu),u=!1,f=!1,d=null,s.textContent=l?"":s.textContent,R(),x(),A()}function w(N){const G=N.target.closest("button");if(!G||G.disabled||G.closest("dialog"))return;const H=u?"title":c?.phase+"/"+c?.depth+"/"+c?.revision;if(N.detail>1&&h&&H!==h.screen&&Math.hypot(N.clientX-h.x,N.clientY-h.y)<10){N.stopPropagation();return}h={screen:H,x:N.clientX,y:N.clientY};const Y=G.dataset;if("new"in Y)!u||!ji(c)?M():(e(".replace-save").hidden=!1,e(".cover-actions").hidden=!0,e("[data-cancel-new]").focus());else if("confirmNew"in Y&&u)M();else if("cancelNew"in Y)e(".replace-save").hidden=!0,e(".cover-actions").hidden=!1,e("[data-new]").focus();else if("continue"in Y&&u&&ji(c))u=!1,R(),A();else if("home"in Y&&!u)R(),u=!0,d=null,T(),A();else if(c&&!u){const ee=G.closest("[data-inventory-revision]")?.dataset.inventoryRevision;if(ee!==void 0&&Number(ee)!==c.revision)return;if(Y.shopTab==="buy"||Y.shopTab==="sell")c.phase==="shop"&&g!==Y.shopTab&&(g=Y.shopTab,A(!0),e(`[data-shop-tab="${g}"]`).focus({preventScroll:!0}));else if(ct(Y.openDiscard))v.open("discard",Y.openDiscard);else if(ct(Y.openSell))v.open("sell",Y.openSell);else if("manage"in Y)m.show(c);else if(Y.enter)P(sh(c,Y.enter));else if(Y.map||Y.scan)P(ih(c,Y.map?"map":"scout",Y.map??Y.scan,Number(ee)));else if(Y.offer&&c.currentId){const ve=e(`[data-discard="${Number(Y.index)}"]`)?.value;P(lh(c,c.currentId,Y.offer,ct(ve)?ve:void 0,Number(ee)))}else"leave"in Y&&c.currentId&&P(ch(c,c.currentId,Number(ee)))}}function D(N){if(!(N.target instanceof HTMLSelectElement)||!c||!("discard"in N.target.dataset))return;const G=Number(N.target.dataset.discard),H=c.offers[G];if(!H)return;const Y=pa(c,H),ee=N.target.value;e(`[data-index="${G}"]`).disabled=Y.disabled||!ct(ee)||!Y.discardOptions.includes(ee)}function O(){R(),document.hidden&&!u&&T()}function F(){R(),u||T(),d=null}function V(N){if(!l||N.storageArea!==localStorage||N.key!==null&&N.key!==is)return;const G=Ls(localStorage);G?.seed===c?.seed&&G?.revision===c?.revision||(c=G,u=!0,d=null,A())}return n.addEventListener("click",w,!0),n.addEventListener("change",D),document.addEventListener("visibilitychange",O),window.addEventListener("pagehide",F),window.addEventListener("pageshow",O),window.addEventListener("storage",V),A(),()=>{F(),v.destroy(),p?.(),a?.destroy(),n.removeEventListener("click",w,!0),n.removeEventListener("change",D),document.removeEventListener("visibilitychange",O),window.removeEventListener("pagehide",F),window.removeEventListener("pageshow",O),window.removeEventListener("storage",V),n.replaceChildren()}}const aa=document.querySelector("#app");if(!aa)throw new Error("게임 루트 요소를 찾을 수 없습니다.");const wy=new URLSearchParams(location.search).get("lab")==="1";wy?ey(aa):Sy(aa);Vh(aa);
//# sourceMappingURL=index-BFxEQDZH.js.map
