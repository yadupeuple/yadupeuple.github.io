/*! © 2026 Y'a du peuple ? (yadupeuple.fr). Tous droits réservés : copie et réutilisation interdites sans accord écrit. */
import{api as $,DEMO as N}from"./api.js?v=335";import{MAP_STYLE_URL as ca,DEFAULT_CENTER as da,DEFAULT_ZOOM as ua,CONTACT_EMAIL as pa,GOOGLE_CLIENT_ID as Ss,ROUTE as Ts,REFRESH_MS as De}from"./config.js?v=335";import{LEVELS as At,LEVEL_INFO as W,WAIT_INFO as ot,NO_INFO as Mt,levelInfo as Ft,describeStatus as X,mainStatus as le,brandShort as Ls,theoryLevelAt as ma,parisNow as Es,distanceM as be,fmtDistance as ae,
ago as As,levelFromPercent as fa,gDay as Ms,dayHours as ba,openDuringHour as va,openState as xe,hoursLines as Fs,estimateRoute as Cs,fmtDuration as Ps}from"./levels.js?v=335";import{airbnbize as ga,addShieldImage as ha}from"./mapstyle.js?v=335";import{BRAND_PATHS as ya}from"./brands.js?v=335";import{suggestEmail as js}from"./email-check.js?v=335";import{animeAccueil as qs,fermeAccueil as $a}from"./accueil.js?v=335";
const c={user:null,profile:null,establishments:new Map,markers:new Map,favorites:new Set,selectedId:null,gps:null,sheetView:null,hours:{},driveHours:{}},o=(e,t=document)=>t.querySelector(e),wa=/WebGL context|ResizeObserver loop|^Script error\.?$|Load failed|Failed to fetch|NetworkError|AbortError|The user aborted/i,Ct=e=>e&&String(e).replace(/#[^\s:)]*/g,"");function Rs(e,t={}){const s=Ct(String(e||
"").trim());if(!s||wa.test(s))return;let n="?";try{n=bt}catch{}$.logError?.(s,{...t,source:Ct(t.source),stack:Ct(t.stack),screen:c.sheetView||(document.getElementById("welcome")?.hidden===!1?"accueil":"carte"),version:n})}window.addEventListener("error",e=>{e.message&&Rs(e.message,{source:(e.filename||"").replace(location.origin,""),line:e.lineno,stack:e.error?.stack})}),window.addEventListener("u\
nhandledrejection",e=>{const t=e.reason;t?.name!=="ApiError"&&(/dispatchToBridge|logLoginFormFocused/.test(t?.stack||"")||Rs(t?.message||String(t),{source:"promise",stack:t?.stack}))});const b=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),w={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{t==null?localStorage.removeItem(
e):localStorage.setItem(e,t)}catch{}}},ka=["a0c88505-a026-42cd-95e1-cad71c0c196c"],Pt=()=>N||ka.includes(c.user?.id);function ve(){if(!Pt())return null;const e=w.get("ydp_test_pos");if(!e)return null;const[t,s]=e.split(",").map(n=>Number(n.trim()));return Number.isFinite(t)&&Number.isFinite(s)?{lat:t,lng:s,accuracy:10,test:!0}:null}function B(){return ve()||c.gps}let Ds;function E(e,t=2600){const s=o(
"#toast");s.textContent=e,s.dataset.action=/localisation/i.test(e)?"gps":"",s.style.cursor=s.dataset.action?"pointer":"",s.hidden=!1,clearTimeout(Ds),Ds=setTimeout(()=>{s.hidden=!0},t)}const Is={version:8,sources:{},layers:[{id:"fond",type:"background",paint:{"background-color":"#EEF1F4"}}]};function _a(){try{const e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("w\
ebgl"))}catch{return!1}}if(!_a()){document.documentElement.classList.remove("booting");const e=document.createElement("div");e.className="no-webgl",e.innerHTML=`<img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><p><b>La carte ne peut pas s'afficher sur cet appareil.</b></p><p>L'accélération graphique du navigateur est désactivée. Essaie avec Chrome ou Safari à jour, ou active l'accélération ma\
térielle dans les réglages du navigateur.</p>`;const t=o("#welcome");throw!w.get("ydp_known_account")&&!/[?&](carte|r)\b/.test(location.search)?(t.hidden=!1,qs(t),e.insertAdjacentHTML("beforeend",'<button class="btn btn-dark">Retour</button>'),e.lastChild.onclick=()=>e.remove(),t.querySelectorAll(".btn, [data-go]").forEach(s=>{s.onclick=()=>document.body.appendChild(e)})):document.body.appendChild(
e),new Error("WebGL context indisponible")}const k=new maplibregl.Map({container:"map",style:Is,center:da,zoom:ua,attributionControl:!1,fadeDuration:0,maxTileCacheSize:400,cancelPendingTileRequestsWhileZooming:!1,dragRotate:!1,pitchWithRotate:!1});k.touchZoomRotate.disableRotation(),k.addControl(new maplibregl.AttributionControl({compact:!0}),"top-left");const jt=()=>document.querySelectorAll(".ma\
plibregl-ctrl-attrib").forEach(e=>e.classList.remove("maplibregl-compact-show")),Q={t:{},sw:!!navigator.serviceWorker?.controller,cached:!1,welcome:!1,saved:!1},ie=e=>{Q.t[e]==null&&(Q.t[e]=Math.round(performance.now()))};function zs(){if(!Q.saved){Q.saved=!0;try{const e=JSON.parse(localStorage.getItem("ydp_perf")||"[]");e.unshift({d:Date.now(),t:Q.t,sw:Q.sw,cached:Q.cached,welcome:Q.welcome,demo:N,
net:navigator.connection?.effectiveType||""}),localStorage.setItem("ydp_perf",JSON.stringify(e.slice(0,12)))}catch{}}}setTimeout(zs,12e3),k.on("load",()=>{ie("style"),jt()}),k.once("idle",()=>ie("idle")),k.on("styledata",jt),k.on("movestart",jt),k.on("styleimagemissing",e=>{e.id==="ydp-shield"&&ha(k)}),N&&new URLSearchParams(location.search).has("nomap")||k.setStyle(ca,{transformStyle:ga});let Bs=!1;
k.on("error",e=>{!Bs&&!k.isStyleLoaded()&&(Bs=!0,console.warn("Fond de carte indisponible",e?.error),k.setStyle(Is))});const qt=new Map,Ie=e=>qt.get(e)||null;async function Hs(){try{const e=await $.partners();qt.clear();for(const t of e||[])qt.set(t.id,t)}catch{}}function Ns(e){const t=new Date(e),s=new Date,n=t.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," h ");return t.
toDateString()===s.toDateString()?`jusqu'à ${n}`:`jusqu'au ${t.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`}function xa(e){const t=Ie(e.id);if(!t)return"";const s=t.offer;return`<div class="partner-box">
    <div class="pb-head"><span class="pb-badge">⭐ Partenaire${t.founder?" fondateur":""}</span>${t.tagline?`<span class="pb-tag">${b(t.tagline)}</span>`:""}</div>
    ${s?`<div class="offer"><div class="offer-t">🎁 ${b(s.title)}</div>${s.details?`<div class="offer-d">${b(s.details)}</div>`:""}<div class="offer-e">${s.only_when_calm?"Offre heures creuses · ":""}${Ns(s.ends_at)}</div></div>`:""}
    ${t.link_url||t.phone?`<div class="pb-actions">
      ${t.link_url?`<a class="btn btn-dark" data-ptrack href="${b(t.link_url)}" target="_blank" rel="noopener">${b(t.link_label||"Voir le site")}</a>`:""}
      ${t.phone?`<a class="btn btn-ghost" data-ptrack href="tel:${b(t.phone.replace(/\s/g,""))}">📞 Appeler</a>`:""}
    </div>`:""}
  </div>`}const Sa=["McDonald's","Burger King","KFC","Quick","Subway","O'Tacos","Starbucks","Five Guys","Popeyes","Chamas Tacos","Chicken Street","Bioburger"],Ta=[["calme",W.calme],["modere",W.modere],["frequente",W.frequente],["tres_frequente",W.tres_frequente]],L=(()=>{try{const e=JSON.parse(w.get("ydp_filters")||"{}");return{brands:new Set(e.brands||[]),levels:new Set((e.levels||[]).filter(t=>t!==
"aucune")),open:!!e.open,drive:!!e.drive,highway:!!e.highway}}catch{return{brands:new Set,levels:new Set,open:!1,drive:!1,highway:!1}}})(),Rt=()=>L.brands.size>0||L.levels.size>0||L.open||L.drive||L.highway,Os=()=>{L.brands.clear(),L.levels.clear(),L.open=L.drive=L.highway=!1};function Dt(){w.set("ydp_filters",JSON.stringify({brands:[...L.brands],levels:[...L.levels],open:L.open,drive:L.drive,highway:L.
highway}));const e=L.brands.size+L.levels.size+(L.open?1:0)+(L.drive?1:0)+(L.highway?1:0),t=o("#filter-badge");t&&(t.hidden=!e,t.textContent=e),o("#btn-filter")?.classList.toggle("on",e>0)}const Se=e=>!!(e.has_drive&&c.driveHours?.[e.id]),ze=(e,t)=>xe(t==="drive"&&Se(e)?c.driveHours[e.id]:c.hours?.[e.id]),Vs=e=>e.brand==="McDonald's"&&e.has_dine_in&&Se(e)&&JSON.stringify(c.hours?.[e.id])===JSON.stringify(
c.driveHours[e.id])&&c.driveHours[e.id].some(t=>t.some(([,s])=>s>1320)),Be=e=>{if(!Vs(e)||!xe(c.hours[e.id])?.open)return!1;const{h:t}=Es();return t>=22||t<7};function ce(e){const t=xe(c.hours?.[e.id]);if(!Se(e))return t;const s=ze(e,"drive");return e.has_dine_in?Be(e)&&s?.open?{...s,by:"drive"}:!t?.open&&s?.open?{...s,by:"drive"}:t:s}function La(e){const t=ce(e);return t&&!t.open?"aucune":X(le(e)).
level||"aucune"}const Ea=e=>!!(L.drive?ze(e,"drive"):ce(e))?.open;function He(e){return!(L.brands.size&&!L.brands.has(e.brand)||L.drive&&!e.has_drive||L.highway&&!e.on_highway||L.open&&!Ea(e)||L.levels.size&&!L.levels.has(La(e)))}const Aa=[[-5.2,41.3],[9.6,51.1]];function Te(){try{return JSON.parse(localStorage.getItem("ydp_view")||"null")}catch{return null}}function Ma(){if(k.getZoom()<9||!pe)return;
const e=k.getCenter();try{localStorage.setItem("ydp_view",JSON.stringify({lng:+e.lng.toFixed(4),lat:+e.lat.toFixed(4),zoom:+k.getZoom().toFixed(1)}))}catch{}}function It(){const e=o("#zone-pick");e.innerHTML='<span>Tous les fast-foods de France sont là.</span><button type="button" data-find="1">🔍 Ma ville</button><button type="button" class="zp-x" aria-label="Fermer">✕</button>',e.hidden=!1,
e.querySelector("[data-find]").onclick=()=>{e.hidden=!0,o("#btn-search").click()},e.querySelector(".zp-x").onclick=()=>{e.hidden=!0},setTimeout(()=>{e.hidden=!0},12e3)}function Fa(){const e=k.getBounds(),t=k.getCenter(),s=[...c.establishments.values()].filter(He);if(!s.length||s.some(i=>e.contains([i.lng,i.lat])))return;const n=new maplibregl.LngLatBounds(t,t);s.map(i=>({e:i,d:be(t.lat,t.lng,i.lat,
i.lng)})).sort((i,a)=>i.d-a.d).slice(0,3).forEach(({e:i})=>n.extend([i.lng,i.lat])),k.fitBounds(n,{padding:{top:90,bottom:200,left:40,right:40},duration:1200})}function Ca(){const e=[...new Set([...Sa,...[...c.establishments.values()].map(i=>i.brand).filter(Boolean)])],t=()=>{if(L.levels.size&&!Wt)return"Voir les restos";const i=[...c.establishments.values()].filter(He).length;return`Voir ${i} res\
to${i>1?"s":""}`},s=()=>{R("filters",`
      <div class="sheet-head">
        <div class="grow"><h2>Filtrer</h2><div class="sub">Choisis ce que tu veux voir sur la carte</div></div>
        <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
      </div>
      <div class="section-title">Affluence</div>
      <div class="fchips">${Ta.map(([a,l])=>`<button type="button" class="fchip ${L.levels.has(a)?"on":""}" data-level="${a}"><span class="dot" style="background:${l.color}"></span>${b(l.label)}</button>`).join("")}</div>
      <div class="section-title">Enseignes</div>
      <div class="fchips">${e.map(a=>`<button type="button" class="fchip ${L.brands.has(a)?"on":""}" data-brand="${b(a)}">${b(a)}</button>`).join("")}</div>
      <div class="section-title">Pratique</div>
      <div class="fchips"><button type="button" class="fchip ${L.open?"on":""}" data-toggle="open"><span class="emo">🕒</span>Ouvert maintenant</button><button type="button" class="fchip ${L.drive?"on":""}" data-toggle="drive"><span class="emo">🚗</span>Avec drive</button><button type="button" class="fchip ${L.highway?"on":""}" data-toggle="highway"><span class="emo">🛣️</span>Aires d'autorout\
e</button></div>
      <div class="filter-actions ${Rt()?"":"single"}">
        ${Rt()?'<button type="button" class="btn btn-ghost" id="btn-freset">Effacer</button>':""}
        <button type="button" class="btn btn-primary" id="btn-fok">${t()}</button>
      </div>`);const i=o("#sheet-body").scrollTop;return o("#btn-close").onclick=F,o("#btn-fok").onclick=()=>{F(),Fa()},o("#btn-freset")&&(o("#btn-freset").onclick=()=>{Os(),n()}),document.querySelectorAll("#sheet-body .fchip").forEach(a=>a.onclick=()=>{a.dataset.level?L.levels.has(a.dataset.level)?L.levels.delete(a.dataset.level):L.levels.add(a.dataset.level):a.dataset.brand?L.brands.has(a.dataset.
brand)?L.brands.delete(a.dataset.brand):L.brands.add(a.dataset.brand):L[a.dataset.toggle]=!L[a.dataset.toggle],n()}),i},n=()=>{const i=o("#sheet-body").scrollTop;Dt(),oe(),re(),s(),o("#sheet-body").scrollTop=i;const a=()=>{c.sheetView==="filters"&&(o("#btn-fok").textContent=t())};L.highway&&an().then(a),L.levels.size&&on().then(a)};s()}function Pa(e){const t=ce(e);if(t&&!t.open)return`<span class=\
"dot" style="background:#9CA3AF"></span>${b(Ls(e))}`;const s=X(le(e));return`<span class="dot${s.info.rank<0?"":" halo"}" data-rang="${s.info.rank}" style="background:${s.info.color};color:${s.info.color}"></span>${b(Ls(e))}${Ie(e.id)?.offer?'<span class="gift" title="Offre du jour">🎁</span>':""}${ja(e)}`}function ja(e){const t=Math.floor((Date.now()-(e.status_at||Date.now()))/6e4),s=Math.min(...[
e.status_salle,e.status_drive].filter(n=>n?.state==="recent").map(n=>(n.last_report_minutes??0)+t));return s<=30?`<span class="signale">Signalé ${As(s)}</span>`:""}function qa(e){const t=document.createElement("button");t.className="pill",t.type="button",t.setAttribute("aria-label",e.name),t.addEventListener("click",i=>{i.stopPropagation(),Z(e.id)});const n={marker:new maplibregl.Marker({element:t,
anchor:"center"}).setLngLat([e.lng,e.lat]),el:t,onMap:!1};return c.markers.set(e.id,n),n}function Ra(e,t){t.el.innerHTML=Pa(e);const s=ce(e);t.el.classList.toggle("closed",!!(s&&!s.open)),t.el.classList.toggle("selected",c.selectedId===e.id),t.el.classList.toggle("focus",ee===e.id),t.el.classList.toggle("a-signale",!!t.el.querySelector(".signale")),t.painted=!0}function oe(){for(const[e,t]of c.markers)
t.painted=!1;Bt()}const Us=46;let Ne=!1;const Gs=()=>Math.round(k.getZoom()*2)/2;let rt=null,Ws=0,lt=!1;k.on("zoom",()=>{if(!Ne||Gs()===rt||lt&&k.getZoom()<7.5)return;const e=Date.now();e-Ws<200||(Ws=e,Bt())});const Da=matchMedia("(prefers-reduced-motion: reduce)");let Le=new Map;function Zs(e,t){const s=t.get(e[0]);return s&&e.every(n=>t.get(n)===s)?s:null}function zt(e,t,s,n){const i=e.getElement(),
a=k.project(e.getLngLat()),l=t?k.project(t.at):a,r=u=>u.x>-60&&u.y>-60&&u.x<innerWidth+60&&u.y<innerHeight+60;if(Da.matches||document.hidden||!i.animate||!(r(a)||r(l)))return n?.(),null;const d={translate:`${l.x-a.x}px ${l.y-a.y}px`,opacity:0,offset:s?1:0},f=i.animate([d],{duration:s?220:320,easing:"ease-out",fill:s?"forwards":"none"});return n&&(f.onfinish=()=>{n(),f.cancel()}),f}const ct=[];let ee=null;
const dt=new Map;function Bt(){const e=new Map(dt);dt.clear(),rt=Gs();const t=Le,s=[];Le=new Map,ct.length=0;const n=k.getBounds(),i=(n.getEast()-n.getWest())*1.5,a=(n.getNorth()-n.getSouth())*1.5,l=n.getWest()-i,r=n.getEast()+i,d=n.getSouth()-a,f=n.getNorth()+a,u=rt<9?Us*1.6:Us,g=512*Math.pow(2,rt),m=p=>(p+180)/360*g,x=p=>{const _=Math.sin(p*Math.PI/180);return(.5-Math.log((1+_)/(1-_))/(4*Math.PI))*
g},h=new Map;if(!Ne){for(const p of e.values())p.remove();for(const[,p]of c.markers)p.onMap&&(p.marker.remove(),p.onMap=!1);return}for(const p of c.establishments.values()){if(p.lng<l||p.lng>r||p.lat<d||p.lat>f||!He(p))continue;const _=m(p.lng),S=x(p.lat),y=Math.floor(_/u),T=Math.floor(S/u),C=y+":"+T;let P=h.get(C);P||h.set(C,P={m:[],sx:0,sy:0,cx:y,cy:T,k:C}),P.m.push(p),P.sx+=_,P.sy+=S}const M=[...h.
values()];M.forEach(p=>{p.x=p.sx/p.m.length,p.y=p.sy/p.m.length}),M.sort((p,_)=>_.m.length-p.m.length||(p.k<_.k?-1:1));for(const p of M)if(!p.dead)for(let _=-1;_<=1;_++)for(let S=-1;S<=1;S++){if(!_&&!S)continue;const y=h.get(p.cx+_+":"+(p.cy+S));if(!y||y.dead||y===p||y.m.length>p.m.length||y.m.length===p.m.length&&y.k<p.k||Math.hypot(p.x-y.x,p.y-y.y)>=u)continue;const T=p.m.length+y.m.length;p.x=(p.
x*p.m.length+y.x*y.m.length)/T,p.y=(p.y*p.m.length+y.y*y.m.length)/T,p.m=p.m.concat(y.m),y.dead=!0}const v=new Set;for(const p of M.filter(_=>!_.dead).map(_=>_.m)){if(p.length===1){const A=p[0],I=c.markers.get(A.id)||qa(A);I.painted||Ra(A,I),I.onMap||(I.part?.cancel(),I.part=null,I.el.classList.remove("part"),I.marker.addTo(k),I.onMap=!0,s.push([I.marker,[A.id]])),Le.set(A.id,{k:A.id,at:[A.lng,A.lat]}),
I.el.style.display="",v.add(A.id);continue}const _=p.reduce((A,I)=>A+I.lng,0)/p.length,S=p.reduce((A,I)=>A+I.lat,0)/p.length;let y=X(le(p[0])).info;for(const A of p){const I=X(le(A)).info;I.rank>y.rank&&(y=I)}const T=p.map(A=>A.id).sort(),C={k:T.join(","),at:[_,S]};for(const A of T)Le.set(A,C);const P=C.k+"|"+y.color+"|"+(p.some(A=>A.id===ee)?"f":""),j=e.get(P);if(j){e.delete(P),j.setLngLat([_,S]),
dt.set(P,j),ct.push(j);continue}const z=document.createElement("button");z.type="button",z.className="pill cluster"+(p.some(A=>A.id===ee)?" focus":""),z.dataset.ids=p.map(A=>A.id).join(","),z.setAttribute("aria-label",`${p.length} restaurants`),z.innerHTML=`<span class="dot${y.rank<0?"":" halo"}" data-rang="${y.rank}" style="background:${y.color};color:${y.color}"></span>${p.length}`,z.addEventListener(
"click",A=>{A.stopPropagation(),Ia(p)});const U=new maplibregl.Marker({element:z,anchor:"center"}).setLngLat([_,S]).addTo(k);dt.set(P,U),ct.push(U),s.push([U,T])}for(const[p,_]of s){const S=Zs(_,t);S?.k!==_.join(",")&&zt(p,S,!1)}for(const p of e.values()){const _=p.getElement().dataset.ids.split(","),S=Zs(_,Le);if(S&&S.k===_.slice().sort().join(",")){p.remove();continue}p.getElement().classList.add(
"part"),zt(p,S,!0,()=>p.remove())}for(const[p,_]of c.markers)!v.has(p)&&_.onMap&&(_.onMap=!1,_.el.classList.add("part"),_.part=zt(_.marker,Le.get(p),!0,()=>{_.part=null,_.marker.remove()}));Ks(),!lt&&!Ee&&Js();for(const p of document.getAnimations())p.animationName==="onde"&&p.startTime!==0&&(p.startTime=0)}function Js(){const e=[0,0,0,0];for(const s of document.querySelectorAll(".pill:not(.part) \
.dot.halo")){const n=s.getBoundingClientRect();n.left>0&&n.right<innerWidth&&n.top>60&&n.bottom<innerHeight-160&&(e[s.dataset.rang]+=1)}const t=Math.max(...e);o(".brand-dot").style.color=t?Ft(At[e.lastIndexOf(t)]).color:""}let Ee=!1,Ht=null,Nt=!0,Ot=!1;k.on("movestart",()=>{Ee=!0,clearTimeout(Ht)}),k.on("moveend",()=>{Ee=!1,clearTimeout(Ht),Ht=setTimeout(()=>{Ee||(Bt(),Ma(),Nt&&re(),Nt=!0,Ot&&(Ot=
!1,oe()),Ge())},250)});function Ia(e){const t=new maplibregl.LngLatBounds;e.forEach(n=>t.extend([n.lng,n.lat]));const s=k.cameraForBounds(t,{padding:{top:140,bottom:220,left:110,right:110}});if(s&&s.zoom>k.getZoom()+.6&&k.getZoom()<16){const n=Math.min(s.zoom-.4,k.getZoom()+2,15.5);k.easeTo({center:s.center,zoom:Math.max(n,k.getZoom()+.7),duration:450});return}R("cluster",`
    <div class="sheet-head">
      <div class="grow"><h2>${e.length} restaurants ici</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <ul class="list" id="cluster-list">${e.map(n=>{const i=X(le(n));return`<li data-id="${n.id}" style="cursor:pointer">
        <span class="badge-ico" style="background:${i.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${i.info.color}"></span></span>
        <div class="grow"><div class="t">${b(n.name)}</div><div class="s">${b(n.city||"")} · ${b(i.info.label)}</div></div>
      </li>`}).join("")}</ul>`),o("#btn-close").onclick=F,o("#cluster-list").querySelectorAll("li[data-id]").forEach(n=>n.onclick=()=>Z(n.dataset.id))}let Ys=null;function Ks(){const e=k.getZoom()<11.5;e!==Ys&&(Ys=e,k.getContainer().classList.toggle("map-compact",e))}k.on("zoom",Ks);let ge=null;function Oe(){const e=B();if(!e){ge?.remove(),ge=null;return}if(ge)za(e);else{const t=document.createElement(
"div");t.className="me-dot",ge=new maplibregl.Marker({element:t}).setLngLat([e.lng,e.lat]).addTo(k)}}let Ve=null,Vt=0;function za(e){const t=performance.now(),s=Vt?t-Vt:1e3;Vt=t,Ve&&cancelAnimationFrame(Ve.raf);const n=ge.getLngLat();if(be(n.lat,n.lng,e.lat,e.lng)>2e3||ve()||document.hidden){Ve=null,ge.setLngLat([e.lng,e.lat]);return}const a=Math.max(300,Math.min(s,2500)),l={from:n,to:e,t0:t,dur:a,
raf:0},r=d=>{const f=Math.min(1,(d-l.t0)/l.dur);ge.setLngLat([l.from.lng+(l.to.lng-l.from.lng)*f,l.from.lat+(l.to.lat-l.from.lat)*f]),f<1?l.raf=requestAnimationFrame(r):Ve=null};l.raf=requestAnimationFrame(r),Ve=l}const Xs="ydp_est_cache_v4",Ba=6*36e5;let Qs=0;w.set("ydp_est_cache_v3",null);const en=["id","name","brand","city","address","lat","lng","has_dine_in","has_drive","on_highway"];function Ha(){
if(N)return!1;try{const e=JSON.parse(localStorage.getItem(Xs)||"null");if(!e||Date.now()-e.t>24*36e5||!Array.isArray(e.rows))return!1;for(const t of e.rows){const s={};en.forEach((n,i)=>{s[n]=t[i]}),c.establishments.set(s.id,s)}return e.hours&&(c.hours=e.hours),e.drive&&(c.driveHours=e.drive),Qs=e.drive?e.t:0,c.establishments.size>0}catch{return!1}}async function ut(){const[e,t]=await Promise.all(
[$.listEstablishments(),$.openingHours?$.openingHours().catch(()=>({})):{}]);c.hours=t?.hours||{},c.driveHours=t?.drive||{};const s=new Set(e.map(n=>n.id));for(const n of[...c.establishments.keys()])s.has(n)||(c.markers.get(n)?.marker.remove(),c.markers.delete(n),c.establishments.delete(n));for(const n of e)c.establishments.set(n.id,{...c.establishments.get(n.id),...n});if(!N)try{localStorage.setItem(
Xs,JSON.stringify({t:Date.now(),rows:e.map(n=>en.map(i=>n[i])),hours:c.hours,drive:c.driveHours}))}catch{}oe(),re()}const tn={lat:2,lng:3},Ue=[];function Na(){if(k.getZoom()<7)return null;const e=k.getBounds(),t=k.getCenter(),s=Math.min((e.getNorth()-e.getSouth())/2*1.4,tn.lat/2),n=Math.min((e.getEast()-e.getWest())/2*1.4,tn.lng/2);return{s:t.lat-s,n:t.lat+s,w:t.lng-n,e:t.lng+n}}function sn(e,t){return{
s:e-.6,n:e+.6,w:t-.9,e:t+.9}}function nn(e){const t=Date.now();return Ue.some(s=>t-s.t<De&&s.s<=e.s&&s.n>=e.n&&s.w<=e.w&&s.e>=e.e)}let ao;function Ut(e){for(const t of e){const s=c.establishments.get(t.id);s&&(s.status_salle=t.status_salle,s.status_drive=t.status_drive,s.status_at=Date.now())}Ee?Ot=!0:(oe(),re(!0)),c.sheetView==="detail"&&c.selectedId&&K(c.selectedId)}let Gt=0;async function an(e){
if(!e&&Date.now()-Gt<De)return;Gt=Date.now();const t=await $.highwayStatuses().catch(()=>null);t?Ut(t):Gt=0}let Wt=0,Zt=null;function on(){return!c.establishments.size||Date.now()-Wt<5*De?Promise.resolve():Zt||(Zt=$.allStatuses().then(e=>{const t=Ue.filter(n=>Date.now()-n.t<3*De),s=n=>t.some(i=>n.lat>=i.s&&n.lat<=i.n&&n.lng>=i.w&&n.lng<=i.e);Wt=Date.now(),Ut(e.flatMap(n=>n.ids.filter(i=>{const a=c.
establishments.get(i);return a&&!s(a)}).map(i=>({id:i,status_salle:n.s,status_drive:n.d}))))}).catch(()=>{}).finally(()=>{Zt=null}))}const Jt=new Set;async function Yt(e){const t=[e.s,e.w,e.n,e.e].map(s=>s.toFixed(2)).join(",");if(!Jt.has(t)){Jt.add(t);try{const s=await $.statusesInBox(e.s,e.w,e.n,e.e).catch(()=>null);if(!s)return;for(Ue.push({...e,t:Date.now()});Ue.length>12;)Ue.shift();Ut(s)}finally{
Jt.delete(t)}}}function pt(e,t){const s=sn(e,t);nn(s)||Yt(s)}async function Ge(e=!1){if(!c.establishments.size)return;const t=Na(),s=c.selectedId&&c.establishments.get(c.selectedId),n=[Hs()];L.highway&&n.push(an(e)),L.levels.size&&n.push(on()),t&&(e||!nn(t))?n.push(Yt(t)):!t&&s&&n.push(Yt(sn(s.lat,s.lng))),await Promise.all(n)}function Oa(){const e=B();if(e)return e;const t=k.getCenter();return{lat:t.
lat,lng:t.lng}}function rn(e,t){const s=X(t);return`<span class="chip"><span class="dot" style="background:${s.info.color}"></span>${e} · ${b(s.info.label)}</span>`}const Kt=()=>/-(12-24|12-25|12-31|01-01)$/.test(je());function Va(e){const t=ce(e);return t?t.open&&Kt()?' · <span class="os-soon">🕒 À vérifier</span>':` · <span class="${t.open?t.closesSoon?"os-soon":"os-open":"os-closed"}">${t.
open?t.by==="drive"?t.closesSoon?"Drive ferme bientôt":"Drive ouvert":t.closesSoon?"Ferme bientôt":"Ouvert":"Fermé"}</span>`:""}function re(e=!1){const t=o("#cards");if(!c.establishments.size){t.innerHTML="";return}const s=e?t.scrollLeft:0,n=e&&s>0?[...t.querySelectorAll(".card")].map(m=>m.dataset.id):[],i=Oa(),a=k.getBounds(),l=[...c.establishments.values()].filter(m=>a.contains([m.lng,m.lat])&&
He(m));if(!l.length){t.innerHTML=Rt()?'<div class="cards-empty">Aucun restaurant ne correspond à tes filtres ici. <button type="button" class="link-btn" id="btn-funset">Retirer les filtres</button></div>':'<div class="cards-empty">Aucun restaurant dans cette zone. Dézoome ou déplace la carte.</div>';const m=o("#btn-funset");m&&(m.onclick=()=>{Os(),Dt(),oe(),re()}),mt(null);return}const r=m=>({e:m,
d:be(i.lat,i.lng,m.lat,m.lng)}),d=m=>m.map(r).sort((x,h)=>x.d-h.d),f=n.map(m=>c.establishments.get(m)).filter(m=>m&&He(m)),u=(f.length?[...f.map(r),...L.levels.size?d(l.filter(m=>!n.includes(m.id))):[]]:d(l)).slice(0,60),g=!!B();t.innerHTML=`<div class="cards-count">${l.length}<small>resto${l.length>1?"s":""}<br>ici</small></div>`+u.map(({e:m,d:x})=>`
    <button class="card" data-id="${m.id}" type="button">
      <p class="card-title">${Ie(m.id)?'<span class="card-star" title="Partenaire">⭐</span> ':""}${Ie(m.id)?.offer?'<span class="card-star" title="Offre du jour">🎁</span> ':""}${b(m.name)}</p>
      <div class="card-sub">${b(m.city)}${g?` · <span class="card-dist">${ae(x>150?(hn(m,B())||Cs(x,Ts)).m:x)}</span>`:""}${Va(m)}</div>
      <div class="card-row">
        ${m.has_dine_in?rn("Salle",Be(m)&&!X(m.status_salle).isLive?null:m.status_salle):""}
        ${m.has_drive?rn("Drive",m.status_drive):""}
      </div>
    </button>`).join(""),t.scrollLeft=f.length?s:0,mt(f.some(m=>m.id===ee)?ee:u[0]?.e.id||null)}o("#cards").addEventListener("click",e=>{const t=e.target.closest(".card");t&&Z(t.dataset.id)});let io,Xt=!1;k.on("moveend",()=>{Xt&&(Xt=!1,Nt=!1)});function mt(e){ee&&ee!==e&&c.markers.get(ee)?.el.classList.remove("focus"),ee=e,e&&c.markers.get(e)?.el.classList.add("focus");for(const t of ct){const s=t.
getElement();s.classList.toggle("focus",!!e&&s.dataset.ids.split(",").includes(e))}document.querySelectorAll("#cards .card").forEach(t=>t.classList.toggle("focus",t.dataset.id===e))}function Ua(){const e=o("#cards"),t=e.getBoundingClientRect().left;let s=null,n=1/0;return e.querySelectorAll(".card").forEach(i=>{const a=Math.abs(i.getBoundingClientRect().left-t);a<n&&(n=a,s=i)}),s}{const e=o("#card\
s");e.addEventListener("wheel",s=>{Math.abs(s.deltaY)<=Math.abs(s.deltaX)||(s.preventDefault(),e.scrollBy({left:s.deltaY,behavior:"auto"}))},{passive:!1});let t=null;e.addEventListener("mousedown",s=>{s.button===0&&(t={x:s.clientX,left:e.scrollLeft,moved:!1})}),window.addEventListener("mousemove",s=>{if(!t)return;const n=s.clientX-t.x;Math.abs(n)>4&&(t.moved=!0,e.style.scrollSnapType="none",e.classList.
add("dragging")),t.moved&&(e.scrollLeft=t.left-n)}),window.addEventListener("mouseup",()=>{if(!t)return;const s=t.moved;t=null,e.style.scrollSnapType="",e.classList.remove("dragging"),s&&e.addEventListener("click",n=>{n.stopPropagation(),n.preventDefault()},{capture:!0,once:!0})})}let ln;o("#cards").addEventListener("scroll",()=>{clearTimeout(ln),ln=setTimeout(()=>{const e=Ua();if(!e||e.dataset.id===
ee)return;mt(e.dataset.id);const t=c.establishments.get(e.dataset.id);if(!t)return;Xt=!0;const s=!c.markers.get(t.id)?.onMap;k.easeTo({center:[t.lng,t.lat],zoom:s?Math.min(Math.max(k.getZoom()+1.5,14),16):k.getZoom(),offset:[0,-70],duration:600})},160)},{passive:!0});let ft=!1;function Ae(e){ft=e,o("#welcome").classList.toggle("with-form",e),o("#welcome-form").hidden=!e,e||(o("#welcome-form").innerHTML=
"")}function R(e,t){document.getElementById("my-rank")?.remove(),document.getElementById("nudge")?.remove();const s=document.getElementById("zone-pick");if(s&&(s.hidden=!0),ft&&e==="auth"&&!o("#welcome").hidden){c.sheetView=e,o("#sheet-body").innerHTML="",o("#welcome-form").innerHTML=t,o("#welcome").scrollTop=0;return}c.sheetView=e,o("#sheet-body").innerHTML=t;const n=["account","custom","public"].
includes(e);o("#sheet").classList.toggle("tall",e==="detail"),o("#sheet").classList.toggle("full",n),document.documentElement.classList.toggle("sheet-full",n),o("#sheet").hidden=!1,o("#backdrop").hidden=!1,o("#sheet-body").scrollTop=0,requestAnimationFrame(te),[250,700,1500].forEach(i=>setTimeout(te,i)),o("#cards").style.visibility="hidden"}function F(){if(document.querySelector(".visite")?.remove(),
document.getElementById("my-rank")?.remove(),Je=null,document.documentElement.classList.remove("sheet-full"),ft){Ae(!1),c.sheetView=null;return}c.sheetView=null,o("#sheet").hidden=!0,o("#backdrop").hidden=!0,o("#cards").style.visibility="",c.selectedId&&(c.markers.get(c.selectedId)?.el.classList.remove("selected"),c.selectedId=null),c.user&&Y&&!w.get("ydp_tuto")&&setTimeout(Jn,350)}o("#backdrop").
addEventListener("click",F);function cn(e){let t=document.getElementById("my-rank");if(!e){t?.remove();return}t||(t=document.createElement("div"),t.id="my-rank",t.className="lb-me lb-me-fixed",document.body.appendChild(t)),t.innerHTML=e,dn()}function dn(){const e=document.getElementById("my-rank"),t=document.getElementById("lb-list");if(!e)return;if(!t||c.sheetView!=="account"||o("#sheet").hidden){
e.remove();return}const s=t.getBoundingClientRect();s.width&&(e.style.left=`${s.left}px`,e.style.width=`${s.width}px`)}window.addEventListener("resize",dn);function te(){const e=o("#sheet-body"),t=e.scrollHeight-e.clientHeight-e.scrollTop>40;o("#hint-down").hidden=o("#sheet").hidden||!t||!!document.getElementById("my-rank"),o("#hint-up").hidden=o("#sheet").hidden||e.scrollTop<80}o("#sheet-body").addEventListener(
"scroll",te,{passive:!0}),new MutationObserver(()=>requestAnimationFrame(te)).observe(o("#sheet-body"),{childList:!0,subtree:!0}),window.addEventListener("resize",te),o("#sheet-body").addEventListener("load",()=>requestAnimationFrame(te),!0),["transitionend","animationend"].forEach(e=>o("#sheet").addEventListener(e,te)),window.ResizeObserver&&new ResizeObserver(()=>requestAnimationFrame(te)).observe(
o("#sheet-body")),o("#hint-down").addEventListener("click",()=>{const e=o("#sheet-body");e.scrollTo({top:e.scrollHeight,behavior:"smooth"})}),o("#hint-up").addEventListener("click",()=>o("#sheet-body").scrollTo({top:0,behavior:"smooth"})),o(".sheet-grip").addEventListener("click",F),document.addEventListener("keydown",e=>{e.key==="Escape"&&!o("#sheet").hidden&&F()});const q={close:'<svg viewBox="0\
 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l\
7.6 4.4"/></svg>',google:'<svg class="g-ico" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5\
.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'};function Ga(){R("feedback",`
    <div class="sheet-head">
      <div class="grow"><h2>Ton avis</h2><div class="sub">Un bug, une idée, une info fausse sur un resto ? Dis-nous tout.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <textarea id="fb-text" class="select" rows="6" maxlength="2000" placeholder="Ex. : le drive du McDo de … est fermé le dimanche" style="width:100%;font-size:16px;resize:vertical"></textarea>
    <button type="button" class="btn btn-primary" id="fb-send" style="margin-top:10px">Envoyer</button>
    <p class="muted" style="font-size:12.5px">Ou par e-mail : contact.yadupeuple@gmail.com</p>
    <div id="fb-mine"></div>`),o("#btn-close").onclick=F,Za(),setTimeout(()=>o("#fb-text")?.focus(),80),o("#fb-send").onclick=async()=>{const e=o("#fb-send");e.disabled=!0;try{const t=[`v${bt}`,c.selectedId?`resto ${c.selectedId}`:"",navigator.userAgent.slice(0,200)].filter(Boolean).join(" | "),s=await $.submitFeedback(o("#fb-text").value,t);E(s?.message||"Merci !"),s?.ok?F():e.disabled=!1}catch(t){
E(t.message||"Envoi impossible pour le moment."),e.disabled=!1}}}const Qt=e=>new Date(e).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long"}),Wa=e=>`<div class="adm-fb"><small>${Qt(e.created_at)}${e.about?` · ${b(e.about)}`:""}</small>${b(e.message)}${e.reply?`<div class="adm-reply"><small>Réponse d'Alexis · ${Qt(e.replied_at)}</small>${b(e.reply)}</div>`:""}</div>`;
async function Za(){if(!c.user)return;const e=await $.myFeedback().catch(()=>null),t=document.getElementById("fb-mine");if(!t||!e?.length)return;t.innerHTML=`<div class="section-title">Tes avis</div>${e.map(Wa).join("")}`,requestAnimationFrame(te);const s=e.filter(n=>n.unread).map(n=>n.id);s.length&&$.markFeedbackRead(s)}let es=0,We=null;async function un(){if(!c.user||N||We||Date.now()-es<5*6e4)return;
es=Date.now();const t=(await $.myFeedback().catch(()=>null)||[]).filter(n=>n.unread);if(!t.length||We)return;const s=()=>{clearInterval(We),We=null};We=setInterval(()=>{if(!c.user){s();return}!Y||c.sheetView||document.hidden||!w.get("ydp_tuto")&&!ys||document.body.classList.contains("intro")||document.querySelector(".badge-pop, .tuto-pop")||(s(),pn(t))},800)}function pn(e){const t=e[0],s=e.length-
1,n=t.message.length>180?`${t.message.slice(0,180).trim()}…`:t.message;document.getElementById("nudge")?.remove();const i=document.createElement("div");i.className="badge-pop reply-pop",i.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Réponse à ton avis">
      <div class="tuto-icon">💬</div>
      <div class="bp-name">Alexis t'a répondu</div>
      <div class="rep-mine"><small>Ton avis du ${Qt(t.created_at)}${t.about?` · ${b(t.about)}`:""}</small>${b(n)}</div>
      <div class="rep-text">${b(t.reply)}</div>
      <button type="button" class="btn btn-primary bp-btn">${s?`Suivante (encore ${s})`:"D'accord"}</button>
    </div>`,document.body.appendChild(i),requestAnimationFrame(()=>i.classList.add("show")),o(".bp-btn",i).onclick=()=>{$.markFeedbackRead([t.id]),i.classList.remove("show"),i.classList.add("hide"),setTimeout(()=>{i.remove(),s&&pn(e.slice(1))},260)}}const mn=["Merci, c'est corrigé !","Merci pour ton avis, on regarde ça.","Merci pour l'idée, c'est noté !"];function Ja(e){R("reply",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Répondre à ${b(e.pseudo)}</h2><div class="sub">Ta réponse s'affichera à sa prochaine ouverture de l'appli.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <div class="adm-fb">${e.context?`<small>${b(e.context.split(" | Mozilla")[0])}</small>`:""}${b(e.message)}</div>
    <div class="rep-quick">${mn.map(s=>`<button type="button" class="chip chip-btn">${b(s)}</button>`).join("")}</div>
    <textarea id="rep-text" class="select" rows="5" maxlength="1000" placeholder="Ta réponse" style="width:100%;font-size:16px;font-weight:500;resize:vertical">${b(e.reply||"")}</textarea>
    <button type="button" class="btn btn-primary" id="rep-send" style="margin-top:10px">Envoyer la réponse</button>`),o("#btn-close").onclick=F,o("#btn-back").onclick=()=>kt();const t=o("#rep-text");document.querySelectorAll(".rep-quick button").forEach((s,n)=>s.onclick=()=>{t.value=mn[n],t.focus()}),o("#rep-send").onclick=async()=>{const s=o("#rep-send");s.disabled=!0;try{const n=await $.replyFeedback(
e.id,t.value);E(n?.message||"Réponse envoyée."),n?.ok?kt():s.disabled=!1}catch(n){E(n.message||"Envoi impossible pour le moment."),s.disabled=!1}}}function ts(e,t=null){const s=c.establishments.get(e);if(!s)return;const n=[...s.has_drive&&s.has_dine_in?[["hours","🕒","Horaires de la salle faux"],["hours_drive","🕒","Horaires du drive faux"]]:[["hours","🕒","Les horaires sont faux"]],s.has_drive?
["nodrive","🚗","Il n'y a pas de drive"]:["drive","🚗","Il y a un drive"],["closed","🔒","Fermé définitivement"],["place","📍","Mal placé sur la carte"],["name","✏️","Nom ou adresse faux"],["other","💬","Autre chose"]];let i=null;R("wrong-info",`
    <div class="sheet-head">
      <div class="grow"><h2>Une info est fausse ?</h2><div class="sub">${b(s.name)}${s.city?` · ${b(s.city)}`:""}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <div class="wi-opts">${n.map(([a,l,r])=>`<button type="button" class="wi-opt" data-k="${a}"><span class="emo emo-flat">${l}</span>${b(r)}</button>`).join("")}</div>
    <textarea id="wi-text" class="select" rows="3" maxlength="500" placeholder="Précise si tu veux. Ex. : drive ouvert jusqu'à 1 h du matin, 2 h le samedi"></textarea>
    <button type="button" class="btn btn-primary" id="wi-send" disabled>Envoyer</button>
    <p class="muted wi-note">Merci ! On vérifie puis on corrige pour tout le monde.</p>`),o("#btn-close").onclick=()=>K(e),document.querySelectorAll("#sheet-body .wi-opt").forEach(a=>a.onclick=()=>{i=a.dataset.k,document.querySelectorAll("#sheet-body .wi-opt").forEach(l=>l.classList.toggle("on",l===a)),o("#wi-send").disabled=!1}),t&&document.querySelector(`#sheet-body .wi-opt[data-k="${t}"]`)?.click(),
o("#wi-send").onclick=async()=>{const a=o("#wi-send"),l=n.find(u=>u[0]===i);if(!l)return;a.disabled=!0;const r=o("#wi-text").value.trim(),d=`Info fausse : ${l[2]}${r?` — ${r}`:""}`,f=[`info fausse (${i})`,`${s.name}${s.city?` (${s.city})`:""}`,`resto ${e}`,`v${bt}`].join(" | ");try{const u=await $.submitFeedback(d,f);E(u?.ok?"Merci, c'est noté ! On vérifie 👍":u?.message||"Envoi impossible p\
our le moment.",3500),u?.ok?K(e):a.disabled=!1}catch(u){E(u.message||"Envoi impossible pour le moment."),a.disabled=!1}}}let Me=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Me=e}),window.addEventListener("appinstalled",()=>{Me=null,O("raccourci-ajoute"),E("Raccourci ajouté ✅ Retrouve-le sur ton écran d'accueil.")});const fn=()=>window.matchMedia?.("(display-mode: s\
tandalone)").matches||navigator.standalone===!0,se=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function ss(){return!fn()&&!$e()&&(!!Me||se()||/Android/.test(navigator.userAgent))}async function ns(){if(Me){const t=Me;Me=null,t.prompt();try{await t.userChoice}catch{}return}const e=se()?["Ouvre cette page dans <b>Safari</b>.","Touche \
le bouton <b>Partager</b> (le carré avec une flèche vers le haut).","Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>."]:["Touche les <b>3 points</b> en haut à droite du navigateur.","Choisis <b>Ajouter à l'écran d'accueil</b> (ou <b>Installer l'application</b>).","Valide. Ton téléphone peut parler d'installation, mais ça crée juste l'icône."];R("install",`
    <div class="sheet-head">
      <div class="grow"><h2>Ajouter un raccourci</h2><div class="sub">Juste une icône sur ton écran d'accueil, rien à télécharger dans un store.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <ol class="gps-steps">${e.map(t=>`<li>${t}</li>`).join("")}</ol>`),o("#btn-close").onclick=F}const bn="https://yadupeuple.fr/",bt=(import.meta.url.match(/v=(\d+)/)||[])[1]||"?";function Ze(e=null){const t=c.profile?.ref_code,s=[e?`r=${e.id}`:"",t?`p=${t}`:""].filter(Boolean).join("&"),n=s?`${bn}?${s}`:bn,i=e?`${e.name} : y'a du peuple en ce moment ? Regarde l'affluence en direct 👉`:"Y'a du \
peuple ? L'affluence des fast-foods en direct, salle et drive 🍔👉",a=`${i} ${n}`,l=encodeURIComponent(n),r=encodeURIComponent(a),d=[["WhatsApp","#25D366",`https://wa.me/?text=${r}`,"whatsapp"],["Instagram","linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)","instagram","instagram"],["Snapchat","#FFFC00",`https://www.snapchat.com/scan?attachmentUrl=${l}`,"snapchat"],["Facebook","#\
0866FF",`https://www.facebook.com/sharer/sharer.php?u=${l}`,"facebook"],["Messenger","#0084FF",`fb-messenger://share/?link=${l}`,"messenger"],["X","#000000",`https://twitter.com/intent/tweet?text=${r}`,"x"],["Telegram","#26A5E4",`https://t.me/share/url?url=${l}&text=${encodeURIComponent(i)}`,"telegram"],["SMS","#14B8A6",`sms:?&body=${r}`,null],["E-mail","#0B1F3A",`mailto:?subject=${encodeURIComponent(
"Y'a du peuple ?")}&body=${r}`,null]],f=(m,x,h)=>x?`<svg viewBox="0 0 24 24" class="brand-ico"><path fill="${h==="#FFFC00"?"#000":"#fff"}" d="${ya[x]}"/></svg>`:m==="SMS"?"💬":"✉️";R("share",`
    <div class="sheet-head">
      <div class="grow"><h2>${e?"Partager ce resto":"Inviter des amis"}</h2><div class="sub">Plus on est nombreux à signaler, plus l'info est fiable.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${navigator.share?`<button class="btn btn-primary" id="share-native">${q.share}Partager</button>`:""}
    <div class="share-grid">${d.map(([m,x,h,M])=>`
      <a class="share-item" href="${h==="instagram"?"https://www.instagram.com/direct/inbox/":h}" ${h==="instagram"?'data-insta="1"':""} target="_blank" rel="noopener"><span class="share-ico" style="background:${x}">${f(m,M,x)}</span>${m}</a>`).join("")}
      <button type="button" class="share-item" id="share-copy"><span class="share-ico" style="background:#E5E7EB;color:#0B1F3A">🔗</span>Copier le lien</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin-top:10px">Instagram : le lien est copié automatiquement, il suffit de le coller dans un message ou une story.</p>`);const u=document.querySelector("[data-insta]");u&&u.addEventListener("click",()=>{navigator.clipboard?.writeText(a).then(()=>E("Lien copié : colle-le dans Instagram"),()=>{})}),o("#btn-close").onclick=()=>e?K(e.id):F();const g=document.
querySelector("#share-native");g&&(g.onclick=()=>navigator.share({title:"Y'a du peuple ?",text:i,url:n}).catch(()=>{})),o("#share-copy").onclick=async()=>{try{await navigator.clipboard.writeText(a),E("Lien copié ✅")}catch{E(n,5e3)}}}const he=new Map;function vn(e,t){const s=t==="salle"?e.status_salle:e.status_drive;let n=X(s);t==="salle"&&!n.isLive&&!n.closed&&Be(e)&&(n={...n,level:null,info:{...Mt,
label:"Peut-être fermée"},line:"La salle ferme souvent à 22h ou 23h"});const i=he.get(e.id)?.history?.[t],a=t==="drive"&&s?.wait&&ot[s.wait]?`<div class="service-wait"><span class="emo">🚗</span>File au drive : ${ot[s.wait].label}</div>`:"",l=i&&i.length&&!c.user?`<button type="button" class="hist-lock" data-join>🔒 Derniers signalements (${i.length}) · crée ton compte pour les voir</button\
>`:i&&i.length?`
    <details class="history">
      <summary>Derniers signalements (${i.length})</summary>
      <ul>${i.map(r=>`<li><span class="dot" style="width:9px;height:9px;border-radius:50%;background:${Ft(r.level).color}"></span>${b(Ft(r.level).label)}<span class="muted" style="margin-left:auto">${As(r.minutes_ago)}</span></li>`).join("")}</ul>
    </details>`:"";return`
    <div class="service">
      <div class="service-top"><span class="service-name">${t==="salle"?"En salle":"Au drive"}</span></div>
      <div class="level-badge"><span class="dot" style="background:${n.info.color}"></span>${b(n.info.label)}</div>
      <div class="service-line">${b(n.line)}</div>
      ${a}
      ${l}
    </div>`}const Ya=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];let as=null;function Ka(e){const t=le(e);return t&&(t.state==="recent"||t.state==="a_confirmer")&&!t.uncertain&&t.level?t:null}function Xa(e,t,s=!1){const{h:n,dow:i}=Es();if(s)return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${[30,45,70,55,35,30,40,65,80,60,40,25].map(M=>`<div class="bar bar-wait" style="height:${M}%"></div>`).join("")}</div>
        <div class="bar-labels"><span></span></div>
      </div>`;if(!t){const h=[],M=c.hours?.[e.id],v=Ms(i);for(let y=11;y<=22;y++)va(M,v,y)!==!1&&h.push(y);if(!h.length)for(let y=11;y<=22;y++)h.push(y);const p={calme:25,modere:50,frequente:75,tres_frequente:100},_=h.map(y=>{const T=ma(y+.25,i),C=T?W[T]:Mt;return`<div class="bar${Math.floor(n)===y?" now":""}" style="height:${T?p[T]:6}%;background:${C.color}" title="${y}h : ${C.label}"></div>`}).join(
""),S=h.map(y=>`<span>${y%2===1?y+"h":""}</span>`).join("");return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${_}</div>
        <div class="bar-labels">${S}</div>
        <div class="curve-note">Courbe type des fast-foods : pas encore de données propres à ce resto.</div>
      </div>`}const a=Ms(n<5?i===1?7:i-1:i),l=as??a,r=l===a,d=Math.floor(n),f=r?Ka(e):null,u=ba(t,l,c.hours?.[e.id]),g=[1,2,3,4,5,6,0].map(h=>`<button type="button" class="day-tab${h===l?" on":""}" data-day="${h}">${h===a?"Auj.":Ya[h]}</button>`).join("");let m;if(!u.length)m='<div class="curve-note">Fermé ou pas assez de passage ce jour-là.</div>';else{const h=u.map(v=>{const p=r&&v.h===d;let _=fa(
v.v),S=Math.max(4,v.v||0),y=p?" now":"",T=`${v.h}h : ${_?W[_].label:"calme"} d'habitude`;p&&f&&(_=f.level,S={calme:25,modere:50,frequente:75,tres_frequente:100}[_],y+=" live",T=`Maintenant : ${W[_].label} (signalé)`);const C=_?W[_]:Mt;return`<div class="bar${y}" style="height:${S}%;background:${C.color}" title="${b(T)}"></div>`}).join(""),M=u.map((v,p)=>`<span>${v.h%3===0?v.h+"h":""}</span>`).join(
"");m=`<div class="bars">${h}</div><div class="bar-labels">${M}</div>`}return`
    <div class="curve">
      <h3>Affluence habituelle</h3>
      <div class="day-tabs">${g}</div>
      ${m}
      <div class="curve-note">${f?`<span class="live-dot"></span> Barre de l'heure actuelle : signalement en direct.`:"Notre estimation, selon le jour, l'heure, l'enseigne et le quartier. Vos signalements prennent le dessus."}</div>
    </div>`}const is=e=>e.open?e.closesSoon?"os-soon":"os-open":"os-closed";function Qa(e){const t=c.hours?.[e.id],s=xe(t);if(!s)return"";const n=Kt(),i=e.has_drive&&e.has_dine_in,a=new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",weekday:"long"}).format(new Date),l=Se(e)?c.driveHours[e.id]:t,r=Fs(i||!e.has_drive?t:l),d=i?Fs(l):[],f=i&&Be(e)?{open:!0,closesSoon:!0,label:"Peut-être fermée"}:
s,u=r.map((x,h)=>`<li class="${x.name.toLowerCase()===a?"today":""}"><span>${x.name}</span><span>${b(x.text)}</span>${i?`<span>${b(d[h].text)}</span>`:""}</li>`).join(""),g=i?null:ce(e),m=n?'<span class="os-soon">🕒 Jour de fête : horaires à vérifier</span>':i?`<span class="hours-two"><span><b>Salle</b> <span class="${is(f)}">${b(f.label.replace("ouvre demain à","ouvre à"))}</span></span><s\
pan><b>Drive</b> <span class="${is(ze(e,"drive"))}">${b(ze(e,"drive").label.replace("ouvre demain à","ouvre à"))}</span></span></span>`:`<span class="${is(g)}">${b(g.label)}</span>`;return`<details class="hours${i?" hours-both":""}">
    <summary>${m}</summary>
    <ul>${i?'<li class="hours-head"><span></span><span>Salle</span><span>Drive</span></li>':""}${u}</ul>
    ${i&&!Se(e)?'<button type="button" class="hours-ask" data-ask-drive>Le drive a un autre horaire ? Dis-le-nous</button>':""}
    ${i&&Vs(e)?`<p class="hours-note">La salle peut fermer plus tôt, vers 22h ou 23h.</p><button type="button" class="hours-ask" data-ask-salle>Tu connais l'heure ? Dis-le-nous</button>`:""}
  </details>`}const Fe=new Map,gn=(e,t)=>`${e.id}|${t.lat.toFixed(3)}|${t.lng.toFixed(3)}`;function hn(e,t){const s=Fe.get(gn(e,t));return s&&s.m?s:null}async function ei(e,t){const s=gn(e,t),n=Fe.get(s);if(!(n&&!(n.failed&&Date.now()-n.failed>6e4))){Fe.set(s,{});try{const i=new AbortController,a=setTimeout(()=>i.abort(),6e3),l=`https://router.project-osrm.org/route/v1/driving/${t.lng.toFixed(5)},${t.
lat.toFixed(5)};${e.lng.toFixed(5)},${e.lat.toFixed(5)}?overview=false&alternatives=false&steps=false`,r=await fetch(l,{signal:i.signal});clearTimeout(a);const d=await r.json(),f=d?.code==="Ok"&&d.routes?.[0];if(!f){Fe.set(s,{failed:Date.now()});return}const u={m:f.distance,min:Math.max(1,Math.round(f.duration/60))};Fe.set(s,u);const g=o("#route-dist"),m=o("#route-time");g&&m&&c.selectedId===e.id&&
(g.innerHTML=`<span class="emo emo-pin">📍</span>${ae(u.m)}`,m.innerHTML=`<span class="emo">🚗</span>${Ps(u.min)} de trajet`);const x=document.querySelector(`#cards .card[data-id="${e.id}"] .card-dist`);x&&(x.textContent=ae(u.m))}catch{Fe.set(s,{failed:Date.now()})}}}function ti(e){const t=B();if(!t)return`<div class="route"><button type="button" class="chip chip-btn" id="btn-route-gps"><span \
class="emo emo-pin">📍</span>Voir le temps de trajet</button>${yn(e)}</div>`;const s=be(t.lat,t.lng,e.lat,e.lng),n=s>150?hn(e,t):null,i=n||Cs(s,Ts),a=n?"":"≈ ",l=[`<span class="chip" id="route-dist"><span class="emo emo-pin">📍</span>${s>150?a+ae(i.m):ae(s)}</span>`];if(s>150&&(l.push(`<span class="chip" id="route-time"><span class="emo">🚗</span>${a}${Ps(i.min)} de trajet</span>`),n||setTimeout(
()=>ei(e,t),0)),e.has_drive){const r=e.status_drive?.wait&&ot[e.status_drive.wait];l.push(r?`<span class="chip">+ file au drive : ${r.short} voitures</span>`:`<span class="chip chip-muted">Voitures au drive : pas d'info récente</span>`)}return l.splice(s>150?2:1,0,yn(e)),`<div class="route">${l.join("")}</div>`}function yn(e){const t=`https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.
lng}&travelmode=driving`;if(!se())return`<a class="chip chip-go" href="${t}" target="_blank" rel="noopener" id="btn-go"><span class="emo emo-flat">🧭</span>S'y rendre</a>`;const s=`https://maps.apple.com/?daddr=${e.lat},${e.lng}&dirflg=d&q=${encodeURIComponent(e.name)}`;return`<button type="button" class="chip chip-go" id="btn-go" data-apple="${b(s)}" data-google="${b(t)}"><span class="emo emo-f\
lat">🧭</span>S'y rendre</button>`}document.addEventListener("click",e=>{const t=e.target.closest("button#btn-go");t&&(t.outerHTML=`<a class="chip chip-go" href="${t.dataset.apple}" target="_blank" rel="noopener">Plans</a><a class="chip chip-go" href="${t.dataset.google}" target="_blank" rel="noopener">Google Maps</a>`)});let Je=null;function si(){return c.user||N&&!new URLSearchParams(location.
search).has("join")||(+w.get("ydp_views_noacc")||0)<3||Date.now()-(+w.get("ydp_joincard_x")||0)<3*864e5?"":`<div class="join-card" id="join-card"><button type="button" class="join-x" id="join-card-x" aria-label="Fermer">✕</button>
    <b>Tu aimes l'appli ? 🙌</b><span>Crée ton compte en 10 secondes pour signaler et gagner des points.</span>
    <button type="button" class="btn btn-primary" data-join>Créer mon compte</button></div>`}function K(e){const t=c.establishments.get(e);if(!t)return;const s=c.sheetView==="detail"&&Je===e&&!o("#sheet").hidden?o("#sheet-body").scrollTop:null,n=p=>p.className+(p.closest(".service")?.querySelector(".service-name")?.textContent||""),i=s===null?[]:[...document.querySelectorAll("#sheet-body details[\
open]")].map(n),a=he.get(e)?.profile||null,l=!he.has(e),r=he.get(e)?.calmer,d=c.favorites.has(e),f=ye?.for===e?c.establishments.get(ye.from):null,u=`
    ${f?`<button type="button" class="back-link" id="btn-detail-back">‹ Retour à ${b(f.name)}</button>`:""}
    <div class="sheet-head">
      <div class="grow">
        <h2>${b(t.name)}</h2>
        <div class="sub">${b((t.address||"").replace(/\n/g,", "))}</div>
      </div>
      <button class="round-btn" id="btn-share" aria-label="Partager">${q.share}</button>
      <button class="round-btn ${d?"fav-on":""}" id="btn-fav" aria-label="${d?"Retirer des favoris":"Ajouter aux favoris"}">${q.star}</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${Qa(t)}
    ${ti(t)}
    ${si()}
    ${xa(t)}
    ${t.has_dine_in?vn(t,"salle"):""}
    ${t.has_drive?vn(t,"drive"):""}
    ${r?.label?r.id&&c.establishments.has(r.id)?`<button type="button" class="hint hint-go" id="btn-calmer"><span class="hint-grid"><span>💡</span><span>${b(r.label)}</span>${r.distance_m!=null?`<span>📍</span><small>à ${r.distance_m<1e3?r.distance_m+" m":(r.distance_m/1e3).toFixed(1).replace(".",",")+" km"}</small>`:""}</span><span class="hint-arrow">›</span></button>`:`<div class="hint">💡\
 ${b(r.label)}</div>`:""}
    ${Xa(t,a,l)}
    <div class="report-bar">${kn(t)?vt(t)?'<button class="btn btn-primary" id="btn-report">Drive encore ouvert ? Je le signale</button>':'<button class="btn btn-primary btn-closed" id="btn-report" disabled>Fermé : signalement impossible</button>':`<button class="btn btn-primary" id="btn-report">J'y suis : je signale ${t.has_dine_in&&t.has_drive&&gt(t).length===1?gt(t)[0]==="drive"?"le drive":"la \
salle":"l'affluence"}</button>`}</div>
    <button type="button" class="wrong-info-link" id="btn-wrong-info">Une info est fausse sur ce resto ?</button>
  `;R("detail",u),i.length&&document.querySelectorAll("#sheet-body details").forEach(p=>{i.includes(n(p))&&(p.open=!0)}),s!==null&&(o("#sheet-body").scrollTop=s,requestAnimationFrame(te)),Je=e,o("#btn-close").onclick=F,o("#btn-report").onclick=()=>Ye(e),o("#btn-wrong-info").onclick=()=>ts(e);const g=document.querySelector("#sheet-body [data-ask-drive]");g&&(g.onclick=()=>ts(e,"hours_drive"));const m=document.
querySelector("#sheet-body [data-ask-salle]");m&&(m.onclick=()=>ts(e,"hours")),document.querySelectorAll("#sheet-body [data-join]").forEach(p=>p.onclick=()=>ne("",null,"signup"));const x=o("#join-card-x");x&&(x.onclick=()=>{w.set("ydp_joincard_x",String(Date.now())),o("#join-card")?.remove()});const h=o("#btn-calmer");h&&(h.onclick=()=>Z(r.id,e));const M=o("#btn-detail-back");M&&(M.onclick=()=>{const p=ye.
from;ye=null,Z(p)});const v=document.querySelector("#btn-route-gps");v&&(v.onclick=()=>ue()),document.querySelectorAll("#sheet-body .day-tab").forEach(p=>p.onclick=()=>{as=Number(p.dataset.day),K(e)}),o("#btn-fav").onclick=()=>$n(e),o("#btn-share").onclick=()=>Ze(t),document.querySelectorAll("#sheet-body [data-ptrack]").forEach(p=>p.addEventListener("click",()=>$.partnerTrack(e,"click")))}function ni(e){
const t=Math.min(window.innerHeight*.62,640);k.flyTo({center:[e.lng,e.lat],zoom:Math.min(Math.max(k.getZoom(),13),14.5),offset:[0,-t/2],duration:900,essential:!0})}let ye=null;async function Z(e,t){const s=c.establishments.get(e);if(!s){await ut().catch(()=>{}),c.establishments.has(e)&&Z(e,t);return}!c.user&&Je!==e&&w.set("ydp_views_noacc",String((+w.get("ydp_views_noacc")||0)+1)),t?ye={for:e,from:t}:
ye?.for!==e&&(ye=null),c.selectedId&&c.selectedId!==e&&c.markers.get(c.selectedId)?.el.classList.remove("selected"),c.selectedId=e,c.markers.get(e)?.el.classList.add("selected"),as=null,Je=null,Ie(e)&&$.partnerTrack(e,"view"),mt(e),ni(s),K(e);try{const[n,i,a,l,r,d]=await Promise.all([s.has_dine_in?$.serviceStatus(e,"salle"):null,s.has_drive?$.serviceStatus(e,"drive"):null,s.has_dine_in?$.history(e,
"salle"):[],s.has_drive?$.history(e,"drive"):[],s.has_dine_in?$.calmerNearby(e).catch(()=>null):null,$.popularTimes?$.popularTimes(e).catch(()=>null):null]);s.has_dine_in&&(s.status_salle=n),s.has_drive&&(s.status_drive=i),s.status_at=Date.now(),he.set(e,{history:{salle:a||[],drive:l||[]},calmer:r,profile:d}),oe(),c.sheetView==="detail"&&c.selectedId===e&&K(e)}catch(n){he.has(e)||(he.set(e,{history:{
salle:[],drive:[]},calmer:null,profile:null}),c.sheetView==="detail"&&c.selectedId===e&&K(e)),E(n.message||"Impossible de charger la fiche.")}}async function $n(e){if(!c.user){ne("Connecte-toi pour garder tes restos favoris.");return}try{const t=await $.toggleFavorite(e);t==="Ajoute aux favoris"?c.favorites.add(e):t==="Retire des favoris"&&c.favorites.delete(e),E(t==="Ajoute aux favoris"?"Ajouté a\
ux favoris ⭐":t==="Retire des favoris"?"Retiré des favoris":t),t==="Ajoute aux favoris"&&(ws="favori"),c.sheetView==="detail"&&K(e)}catch(t){E(t.message)}}const wn=50,ai=80;function ii(){const e=ve();if(e)return Promise.resolve(e);const t=c.gps;return t?.t&&Date.now()-t.t<5e3&&t.accuracy<=wn?Promise.resolve({lat:t.lat,lng:t.lng,accuracy:t.accuracy}):new Promise((s,n)=>{if(!navigator.geolocation){
n(new Error("Ton navigateur ne donne pas accès au GPS."));return}let i=null,a=null,l=!1;const r=(u,g)=>{l||(l=!0,clearTimeout(d),clearTimeout(f),a!==null&&navigator.geolocation.clearWatch(a),u(g))},d=setTimeout(()=>{i&&i.accuracy<=ai&&r(s,i)},5e3),f=setTimeout(()=>i?r(s,i):r(n,new Error("Le GPS met trop de temps à répondre. Réessaie dehors ou près d'une fenêtre.")),13e3);a=navigator.geolocation.
watchPosition(u=>{const g={lat:u.coords.latitude,lng:u.coords.longitude,accuracy:u.coords.accuracy};(!i||g.accuracy<=i.accuracy)&&(i=g),g.accuracy<=wn&&r(s,i)},u=>{u.code===1?r(n,new Error("Autorise la localisation pour signaler (réglages du navigateur).")):u.code===2&&!i&&r(n,new Error("Position GPS indisponible. Active la localisation précise puis réessaie."))},{enableHighAccuracy:!0,timeout:13e3,
maximumAge:0})})}function kn(e){const t=[e.has_dine_in&&e.status_salle,e.has_drive&&e.status_drive].filter(Boolean);return t.length&&t.every(s=>s.state==="ferme")?!0:t.some(s=>s.state&&s.state!=="ferme")?!1:ce(e)?.open===!1}const oi=360,vt=e=>!!e.has_drive&&!Se(e)&&xe(c.hours?.[e.id])?.open===!1&&xe(c.hours?.[e.id],oi)?.open===!0;function gt(e){const t=[e.has_dine_in&&"salle",e.has_drive&&"drive"].
filter(Boolean),s=t.filter(n=>ze(e,n)?.open!==!1||n==="drive"&&vt(e));return s.length?s:t}function _n(e){const t=B();if(!t||t.accuracy&&t.accuracy>300||t.t&&Date.now()-t.t>6e4)return null;const s=be(t.lat,t.lng,e.lat,e.lng);return s-(t.accuracy||0)>130?s:null}function ri(e){const t=Number(e?.accuracy_m);return e?.error==="too_far"&&e.distance_m!=null?`Tu es à ${ae(e.distance_m)} du resto : il fau\
t être à moins de ${e.limit_m||80} m pour signaler.`:e?.error==="location_inaccurate"&&t>500?`Ton téléphone ne donne qu'une position approximative (à ${ae(t)} près). Active « Position exacte » : ${se()?"Réglages › Confidentialité et sécurité › Service de localisation › Safari.":"Paramètres › Localisation › Autorisations des applis › Chrome."}`:e?.error==="location_inaccura\
te"?`Le GPS est encore trop imprécis${t?` (à ${Math.round(t)} m près)`:""}. Approche-toi d'une fenêtre ou sors un instant, puis réessaie.`:e?.error==="location_unavailable"||e?.error==="location_invalid"?"Position introuvable. Active la localisation précise, puis réessaie.":e?.error==="implausible_travel"?"Signalement refusé : tu étais trop loin d'ici à ton dernier signalement.":e?.error===
"not_authenticated"||e?.error==="profile_missing"?"Reconnecte-toi pour envoyer ton signalement.":e?.message||"Signalement impossible pour le moment."}let ht=null;function Ye(e,t){const s=c.establishments.get(e);if(!s)return;const n=vt(s);if(kn(s)&&!n){E("Ce restaurant est fermé en ce moment : signalement impossible.");return}if(!c.user){ne("Crée un compte (gratuit) pour signaler et gagner des poi\
nts.",()=>Ye(e,t));return}const i=gt(s),a={service:i.includes(t)?t:Be(s)?"drive":i[0],level:null,wait:null,far:!1,busy:!1};ve()||Pe(),O("signaler-ouvert");const l=(d="")=>{const f=_n(s);a.far=f!==null,a.busy=!1;const u=`
      <div class="sheet-head">
        <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
        <div class="grow"><h2>Signaler</h2><div class="sub">${b(s.name)}</div></div>
      </div>
      ${d?`<div class="error-box">${b(d)}</div>`:""}
      ${a.far&&!d?`<div class="hint far-hint">📍 Tu es à <b>${ae(f)}</b> de ce resto. Tu peux signaler quand tu es sur place.</div>`:""}
      ${i.length>1?`
        <div class="seg" role="tablist">
          ${i.map(h=>`<button data-service="${h}" class="${a.service===h?"on":""}">${h==="salle"?'<span class="emo emo-flat">🍔</span>En salle':'<span class="emo">🚗</span>Au drive'}</button>`).join("")}
        </div>`:""}
      <div class="label">${a.service==="drive"?"Comment ça bouge au drive ?":"Combien de monde en salle ?"}</div>
      <div class="levels">
        ${At.map(h=>`<button class="level-btn ${a.level===h?"on":""}" data-level="${h}" style="background:${W[h].soft}"><span class="dot" style="background:${W[h].color}"></span>${b(W[h].label)}</button>`).join("")}
      </div>
      <details class="lexique ${a.level?"picked":""}" ${a.lexOpen?"open":""}>
        <summary class="lx-title">💡 Comment choisir ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
        ${At.map(h=>`<div class="lx-row ${a.level===h?"on":""}"><span class="dot" style="background:${W[h].color}"></span><div><b>${b(W[h].label)}</b> ${b(li[a.service==="drive"?"drive":"salle"][h])}</div></div>`).join("")}
      </details>
      ${a.service==="drive"?`
        <div class="label">Voitures dans la file <span class="muted">(facultatif)</span></div>
        <div class="cars">
          ${Object.entries(ot).map(([h,M])=>`<button data-wait="${h}" class="${a.wait===h?"on":""}">${M.short}<small>voitures</small></button>`).join("")}
        </div>`:""}
      ${a.far?`<button class="btn btn-primary" id="btn-send" disabled>À envoyer sur place</button>
           ${c.favorites.has(e)?"":'<button class="btn btn-ghost" id="btn-far-fav" style="margin-top:8px">⭐ Garder ce resto en favori</button>'}`:`<button class="btn btn-primary" id="btn-send" ${a.level?"":"disabled"}>Envoyer mon signalement</button>`}
      <p class="muted" style="text-align:center;margin-top:10px">Il faut être à moins de 80 m du restaurant.${ve()?" <b>Position de test active.</b>":""}</p>
      ${xn()}
    `,g=c.sheetView==="report"&&!d?o("#sheet-body").scrollTop:0;R("report",u),o("#sheet-body").scrollTop=g,o("#btn-back").onclick=()=>Z(e),o("#sheet-body").querySelectorAll("[data-service]").forEach(h=>h.onclick=()=>{a.service=h.dataset.service,a.wait=null,l()}),o("#sheet-body").querySelectorAll("[data-level]").forEach(h=>h.onclick=()=>{a.level=h.dataset.level,l()});const m=o("#sheet-body .lexique");
m&&(m.ontoggle=()=>{a.lexOpen=m.open}),o("#sheet-body").querySelectorAll("[data-wait]").forEach(h=>h.onclick=()=>{a.wait=a.wait===h.dataset.wait?null:h.dataset.wait,l()}),o("#btn-send").onclick=r;const x=o("#btn-far-fav");x&&(x.onclick=async()=>{x.disabled=!0,await $n(e),c.sheetView==="report"&&l()})};ht=()=>{if(c.sheetView!=="report"){ht=null;return}!a.busy&&_n(s)!==null!==a.far&&l()};const r=async()=>{
const d=o("#btn-send");a.busy=!0,d.disabled=!0,d.textContent="Localisation en cours…";let f;try{f=await ii()}catch(m){if(/Autorise la localisation/.test(m.message)){O("signalement-refuse-position"),ks("denied");return}O("signalement-refuse-gps"),l(m.message);return}d.textContent="Envoi…";const u=setTimeout(()=>{d.textContent="Réseau lent, ça arrive…"},5e3);let g;try{g=await $.submitReport(
{establishmentId:e,service:a.service,level:a.level,wait:a.wait,...f})}catch(m){clearTimeout(u),l(m.message);return}if(clearTimeout(u),!g?.ok){O(`signalement-refuse-${g?.error||"autre"}`),l(ri(g));return}O("signalement-envoye"),ws="signalement",di(e,g,a.service)};l()}const xn=()=>`<details class="lexique points-regle">
  <summary class="lx-title">⭐ Combien de points ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
  ${[["+10","ton 1er signalement du jour dans un resto"],["+5","le 2e, par exemple le drive après la salle"],["+1","les 4 suivants, ensuite 0 jusqu'au lendemain"],["+3","en bonus si un autre joueur confirme ton signalement"]].map(([e,t])=>`<div class="lx-row"><b class="pr-n">${e}</b><div>${t}</div></div>`).join("")}
  <p>Attends 30 min avant de signaler à nouveau la même salle ou le même drive. À partir du 4e resto de la journée, chaque signalement rapporte 1 point.</p>
</details>`,li={salle:{calme:": on entre et on commande tout de suite, la salle est presque vide.",modere:": quelques bornes encore libres pour commander sans attendre, on trouve une table sans problème.",frequente:": toutes les bornes sont prises, tu attends ton tour, il reste peu de tables.",tres_frequente:": salle pleine, longue attente aux bornes, pas mal de gens attendent leur commande au co\
mptoir."},drive:{calme:": pas de voiture devant toi, tu commandes direct.",modere:": 2 ou 3 voitures devant toi, mais ça avance bien.",frequente:": une bonne file de voitures, il faut patienter un moment.",tres_frequente:": la file déborde sur le parking ou la route, longue attente."}},ci={v1:"Premier signalement",v10:"5 signalements",v50:"10 signalements",v100:"25 signalements",v250:"50 signale\
ments",v500:"100 signalements",drive10:"Éclaireur du drive",explorer:"Explorateur",explorer10:"Gastronome",explorer15:"Cartographe",explorer20:"Habitué du drive",resto20:"Fin gourmet",explorer30:"Passeport gourmand",tour_zone:"Tour de la zone",tour_zone6:"Baroudeur",tour_zone10:"Voyageur international",testeur:"Pionnier",ref1:"Parrain",ref10:"Ambassadeur",ref30:"Légende du bouche-à-oreille",coup_de_feu:"\
Sentinelle",regulier:"Régulier",regulier8:"Fidèle",regulier12:"Inarrêtable",fiable:"Fiable",oeil_lynx:"Œil de lynx"};function di(e,t,s){const n=c.establishments.get(e),i=t.window_pos===1&&n&&gt(n).find(f=>f!==s)||null,a=$e(),l=`
    <div class="result">
      <div style="font-size:42px">🙌</div>
      <h2 style="margin:6px 0">Merci, c'est envoyé !</h2>
      <div class="big">${t.points>0?`+${t.points} point${t.points>1?"s":""}`:"Merci !"}</div>
      ${t.confirm_bonus>0?`<div class="res-bonus">✅ Confirmé par un autre joueur : +${t.confirm_bonus} pts bonus (pour vous deux)</div>`:""}
      <p>${t.reduced?"Déjà 3 restos aujourd'hui : les suivants rapportent 1 point. Reviens demain pour le plein de points !":t.capped?"Tu es là depuis un moment : ton info compte toujours, mais plus de points ici aujourd'hui.":t.window_pos>2?"Merci pour la mise à jour, ton info reste fraîche pour les prochains clients.":"Ton info aide les prochains clients à éviter la foule."}</p>
    </div>
    ${i?`<button class="btn btn-primary" id="btn-result-other" style="margin-bottom:8px">${i==="drive"?"🚗 Et au drive ?":"🍔 Et en salle ?"}${t.reduced?"":" +5 points"}</button>`:""}
    <button class="btn ${i?"btn-ghost":"btn-primary"}" id="btn-result-share">${q.share}Inviter un ami</button>
    ${a?`<a class="btn btn-ghost" data-outside href="${b(os("connexion"))}" style="margin-top:8px">Retrouver l'appli dans ${Tn()}</a><p class="outside-help" hidden>${rs()}</p>`:""}
    ${ss()?'<button class="btn btn-ghost" id="btn-result-install" style="margin-top:8px">📲 Ajouter un raccourci sur mon téléphone</button>':""}
    <button class="btn btn-dark" id="btn-done" style="margin-top:8px">Voir la fiche</button>
  `;R("result",l),o("#btn-done").onclick=()=>Z(e),o("#btn-result-share").onclick=()=>Ze();const r=o("#btn-result-other");r&&(r.onclick=()=>Ye(e,i)),ls();const d=o("#btn-result-install");d&&(d.onclick=ns),we(),ui(e)}async function ui(e){const t=c.establishments.get(e);try{t.has_dine_in&&(t.status_salle=await $.serviceStatus(e,"salle")),t.has_drive&&(t.status_drive=await $.serviceStatus(e,"drive")),
t.status_at=Date.now(),oe(),re()}catch{}}const Ce=e=>(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[-'’]/g," ").replace(/\s+/g," ").trim();function Sn(){R("search",`
    <div class="sheet-head">
      <div class="grow"><h2>Rechercher</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <label class="search-input">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-q" type="search" placeholder="Enseigne, ville, adresse…" autocomplete="off" enterkeyhint="search">
    </label>
    <ul class="list" id="search-results"></ul>
  `),o("#btn-close").onclick=F;const e=o("#search-q");setTimeout(()=>e.focus(),80);let t;e.addEventListener("input",()=>{clearTimeout(t),t=setTimeout(async()=>{const s=e.value.trim(),n=o("#search-results");if(s.length<2){n.innerHTML="";return}const i=B(),a=Ce(s),l=new Map;for(const u of c.establishments.values()){const g=Ce(u.city);if(!g.includes(a))continue;const m=g;l.has(m)||l.set(m,{name:u.city,
list:[]}),l.get(m).list.push(u)}const r=[...l.values()].sort((u,g)=>(Ce(u.name).startsWith(a)?0:1)-(Ce(g.name).startsWith(a)?0:1)||g.list.length-u.list.length).slice(0,4),d=r.map((u,g)=>`<li data-city="${g}" style="cursor:pointer">
            <span class="badge-ico" style="background:#E6F7F5">📍</span>
            <div class="grow"><div class="t">${b(u.name)}</div><div class="s">${u.list.length} resto${u.list.length>1?"s":""} · voir sur la carte</div></div>
          </li>`).join(""),f=()=>n.querySelectorAll("li[data-city]").forEach(u=>u.onclick=()=>{const g=r[+u.dataset.city],m=new maplibregl.LngLatBounds;g.list.forEach(x=>m.extend([x.lng,x.lat])),F(),k.fitBounds(m,{padding:{top:90,bottom:200,left:40,right:40},maxZoom:14.5,duration:1200})});n.innerHTML=d,f();try{const u=await $.search(s,i?.lat??null,i?.lng??null);if(e.value.trim()!==s)return;if(!u?.
length){n.innerHTML=d||'<li class="muted">Aucun restaurant trouvé.</li>',f();return}u.sort((g,m)=>(Ce(g.city).includes(a)?0:1)-(Ce(m.city).includes(a)?0:1)),n.innerHTML=d+u.map(g=>{const m=X(le(g));return`<li data-id="${g.id}" style="cursor:pointer">
            <span class="badge-ico" style="background:${m.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${m.info.color}"></span></span>
            <div class="grow"><div class="t">${b(g.name)}</div><div class="s">${b(g.city)}${g.distance_m!=null?" · "+ae(g.distance_m):""} · ${b(m.info.label)}</div></div>
          </li>`}).join(""),f(),n.querySelectorAll("li[data-id]").forEach(g=>g.onclick=()=>{Z(g.dataset.id)})}catch(u){n.innerHTML=`<li class="muted">${b(u.message)}</li>`}},250)})}o("#btn-search").addEventListener("click",Sn),o("#btn-filter").addEventListener("click",Ca),Dt();let yt=null;function ne(e="",t=null,s=null){if(t&&(yt=t),c.user){V();return}J(e,s||(w.get("ydp_known_account")?"login":"si\
gnup"))}const O=e=>{try{window.ydpEvent?.(e)}catch{}};o("#btn-account").addEventListener("click",()=>ne());function $e(){const e=navigator.userAgent;return/FBAN|FBAV|FB_IAB|FBIOS/.test(e)?"Facebook":/Instagram/.test(e)?"Instagram":/musical_ly|BytedanceWebview|TikTok/i.test(e)?"TikTok":/Snapchat/i.test(e)?"Snapchat":""}function Tn(){return se()?"Safari":"Chrome"}function os(e){const t=w.get(de),s=`${location.
host}${location.pathname.replace(/[^/]*$/,"")}?${e}${t?`&p=${t}`:""}`;return se()?/Instagram/.test(navigator.userAgent)?`instagram://extbrowser/?url=${encodeURIComponent(`https://${s}`)}`:`x-safari-https://${s}`:`intent://${s}#Intent;scheme=https;package=com.android.chrome;end`}function rs(){return`Rien ne s'ouvre ? Touche <b>⋯</b> ou <b>⋮</b> dans la barre de ${$e()}, puis <b>Ouvrir dans le n\
avigateur</b>.`}function ls(){document.querySelectorAll("[data-outside]").forEach(e=>{e.onclick=()=>{O("ouvrir-navigateur");const t=e.parentElement.querySelector(".outside-help");t&&setTimeout(()=>{document.hidden||(t.hidden=!1)},1500)}})}function Ln(e){const t=Tn(),s=$e(),n=e==="gps"&&c.selectedId?`r=${c.selectedId}`:"connexion";R("outside",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="gps"?`Ouvre l'appli dans ${t}`:`Bienvenue ${b(c.profile?.pseudo||"")} 🎉`}</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <p class="outside-txt">${e==="gps"?`${s} bloque souvent la position, et il la faut pour signaler. Dans ${t}, ça marche.`:`Ton compte est prêt. Pour retrouver l'appli quand tu seras au fast-food, ouvre-la dans <b>${t}</b> et connecte-toi avec le même e-mail et le même mot de passe.`}</p>
    <a class="btn btn-primary" data-outside href="${b(os(n))}">Ouvrir dans ${t}</a>
    <p class="outside-help" hidden>${rs()}</p>
    <button class="btn btn-ghost" id="outside-stay" style="margin-top:8px">${e==="gps"?"Réessayer ici":"Rester ici pour l'instant"}</button>`),ls(),o("#btn-close").onclick=F,o("#outside-stay").onclick=()=>{F(),e==="gps"&&ue()}}function J(e="",t="login",s=""){t==="signup"&&!s&&O("inscription-ouverte");const n=s?o("#auth-form"):null,i=n?{pseudo:n.pseudo?.value,email:n.email?.value,password:n.password?.
value,kept:n.dataset.kept}:null,a=$e(),l=a||new URLSearchParams(location.search).has("inscription");R("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>${t==="login"?"Connexion":"Créer un compte"}</h2>
      ${e?`<div class="sub">${b(e)}</div>`:""}</div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${t==="signup"&&!l?`<ul class="benefits">
      <li>📍 Signale l'affluence en 2 secondes</li>
      <li>🏅 Gagne des points et des badges</li>
      <li>⭐ Garde tes restos favoris</li>
      <li>🏆 Grimpe au classement</li>
    </ul>`:""}
    ${s?`<div class="error-box">${b(s)}</div>`:""}
    ${a?`<div class="social-auth">
      <a class="btn btn-social" data-outside href="${b(os(t==="login"?"connexion":"inscription"))}">${se()?"Ouvrir dans Safari":`${q.google}Continuer avec Google`}</a>
      <p class="outside-sub">${se()?`Conseillé : tu retrouveras l'appli plus facilement que dans ${a}.`:`S'ouvre dans Chrome : Google ne marche pas dans ${a}.`}</p>
      <p class="outside-help" hidden>${rs()}</p>
    </div>
    <div class="or-sep"><span>ou ici, avec ton e-mail</span></div>`:`<div class="social-auth">
      <div id="gis-btn" class="gis-btn"></div>
      <button type="button" class="btn btn-social" id="auth-google">${q.google}Continuer avec Google</button>
    </div>
    <div class="or-sep"><span>ou avec ton e-mail</span></div>`}
    <form id="auth-form" novalidate>
      ${t==="signup"?'<label class="field"><span>Pseudo (visible par les autres)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>':""}
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" required></label>
      <label class="field field-pw"><span>Mot de passe${t==="signup"?" (8 caractères, lettres et chiffres)":""}</span><button type="button" class="pw-eye" id="pw-eye" aria-label="Afficher le mot de passe">Voir</button><input name="password" type="password" autocomplete="${t==="login"?"current-password":"new-password"}" ${t==="signup"?'minlength="8" pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" title="\
8 caractères minimum, avec au moins une lettre et un chiffre"':""} required></label>
      <button class="btn btn-primary" type="submit" id="auth-submit">${t==="login"?"Se connecter":"Créer mon compte"}</button>
    </form>
    ${t==="login"?'<p style="text-align:center;margin:8px 0 0"><button type="button" class="link-btn" id="auth-forgot">Mot de passe oublié ?</button></p>':""}
    <p style="text-align:center;margin:${t==="login"?"0":"14px 0 0"}">
      <button class="link-btn" id="auth-switch">${t==="login"?"Pas encore de compte ? Créer un compte":"J'ai déjà un compte : me connecter"}</button>
    </p>
    ${t==="signup"?`<p class="outside-sub" style="font-size:12.5px;margin-top:10px">En créant un compte, tu acceptes les <a href="cgu.html" target="_blank" style="color:inherit">conditions d'utilisation</a>. Il faut avoir 15 ans, ou l'accord d'un parent.</p>`:""}
  `),o("#btn-close").onclick=()=>{yt=null,F()},ls(),o("#auth-switch").onclick=()=>{const u=o("#auth-form").email.value;J(e,t==="login"?"signup":"login"),o("#auth-form").email.value=u},o("#pw-eye").onclick=u=>{u.preventDefault();const g=o("#auth-form").password,m=g.type==="password";g.type=m?"text":"password",o("#pw-eye").textContent=m?"Cacher":"Voir",o("#pw-eye").setAttribute("aria-label",m?"Cache\
r le mot de passe":"Afficher le mot de passe")};const r=o("#auth-google");r&&(r.onclick=async()=>{try{await $.signInWithGoogle()}catch(u){J(e,t,u.message)}});const d=o("#auth-forgot");d&&(d.onclick=()=>ds(e,String(new FormData(o("#auth-form")).get("email")||"").trim())),fi(e,t);const f=o("#auth-form");if(i){for(const u of["pseudo","email","password"])f[u]&&i[u]&&(f[u].value=i[u]);i.kept&&(f.dataset.
kept=i.kept)}o("#auth-form").onsubmit=async u=>{u.preventDefault();const g=new FormData(u.target),m=String(g.get("email")||"").trim(),x=String(g.get("password")||""),h=String(g.get("pseudo")||"").trim();if(!m||!x){J(e,t,"Renseigne ton e-mail et ton mot de passe.");return}if(t==="signup"&&(h.length<3||h.length>20)){J(e,t,"Le pseudo doit faire de 3 à 20 caractères.");return}if(t==="signup"&&!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.
test(x)){J(e,t,"Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.");return}const M=t==="signup"&&m!==u.target.dataset.kept?js(m):"";if(o("#mail-hint")?.remove(),M){const p=u.target;p.email.closest(".field").insertAdjacentHTML("afterend",`<div class="mail-hint" id="mail-hint" role="alert">Tu voulais dire <b>${b(M)}</b> ?
        <div><button type="button" class="btn btn-primary" id="mail-yes">Oui, corriger</button><button type="button" class="btn btn-ghost" id="mail-no">Non, garder</button></div></div>`),o("#mail-yes").onclick=()=>{p.email.value=M,p.requestSubmit?p.requestSubmit():o("#auth-submit").click()},o("#mail-no").onclick=()=>{p.dataset.kept=m,p.requestSubmit?p.requestSubmit():o("#auth-submit").click()},o("\
#mail-hint").scrollIntoView({block:"center",behavior:"smooth"});return}const v=o("#auth-submit");v.disabled=!0,v.textContent="Un instant…";try{if(t==="login"){const p=js(m);await $.signIn(m,x).catch(async _=>{if(!p||!/incorrect/.test(_.message))throw _;await $.signIn(p,x).catch(()=>{throw _})})}else{if((await $.signUp(m,x,h)).needsConfirmation){R("auth",'<div class="result"><div style="font-size\
:40px">📬</div><h2>Vérifie tes e-mails</h2><p>Clique sur le lien reçu pour activer ton compte, puis reviens te connecter.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>'),o("#btn-ok").onclick=()=>J("","login");return}Ke=h}}catch(p){if(t==="signup"&&/existe déjà/.test(p.message)){try{await $.signIn(m,x);return}catch{}J(e,"login","Tu as déjà un compte avec cet e-mail : entre ton\
 mot de passe."),o("#auth-form").password.value="";return}J(e,t,p.message)}}}let cs=null;function pi(){return window.google?.accounts?.id?Promise.resolve():(cs||(cs=new Promise((e,t)=>{const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client",s.async=!0,s.onload=e,s.onerror=t,document.head.appendChild(s)})),cs)}async function mi(e){const t=await crypto.subtle.digest("\
SHA-256",new TextEncoder().encode(e));return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("")}async function fi(e,t){if(!(N||!Ss||!document.querySelector("#gis-btn")))try{await pi();const n=crypto.randomUUID()+crypto.randomUUID(),i=await mi(n);google.accounts.id.initialize({client_id:Ss,nonce:i,use_fedcm_for_button:!0,callback:async l=>{try{await $.signInWithGoogleToken(l.credential,
n)}catch(r){J(e,t,r.message)}}});const a=document.querySelector("#gis-btn");if(!a)return;google.accounts.id.renderButton(a,{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:"fr",width:Math.min(400,Math.max(220,a.clientWidth||320))}),document.querySelector("#auth-google")?.setAttribute("hidden",""),a.classList.add("ready")}catch{}}function ds(e="",t="",s=""){R("auth",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Mot de passe oublié</h2><div class="sub">Indique ton e-mail : tu reçois un lien pour choisir un nouveau mot de passe.</div></div>
    </div>
    ${s?`<div class="error-box">${b(s)}</div>`:""}
    <form id="forgot-form" novalidate>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${b(t)}" required></label>
      <button class="btn btn-primary" type="submit" id="forgot-submit">Recevoir le lien</button>
    </form>`),o("#btn-back").onclick=()=>J(e),o("#forgot-form").onsubmit=async n=>{n.preventDefault();const i=String(new FormData(n.target).get("email")||"").trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i)){ds(e,i,"Adresse e-mail invalide.");return}const a=o("#forgot-submit");a.disabled=!0,a.textContent="Envoi…";try{await $.sendPasswordReset(i),R("auth",`<div class="result"><div style="font-size\
:40px">📬</div><h2>Regarde tes e-mails</h2><p>Si un compte existe avec <strong>${b(i)}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de passe. Pense à regarder dans les spams.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),o("#btn-ok").onclick=()=>J(e)}catch(l){ds(e,i,l.message)}}}let En=!1;function us(e=""){En=!0,R("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>Nouveau mot de passe</h2><div class="sub">Choisis ton nouveau mot de passe.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${e?`<div class="error-box">${b(e)}</div>`:""}
    <form id="newpw-form" novalidate>
      <label class="field"><span>Nouveau mot de passe (8 caractères minimum, avec lettres et chiffres)</span><input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="btn btn-primary" type="submit" id="newpw-submit">Enregistrer</button>
    </form>`),o("#btn-close").onclick=F,o("#newpw-form").onsubmit=async t=>{t.preventDefault();const s=String(new FormData(t.target).get("password")||"");if(!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(s)){us("8 caractères minimum, avec au moins une lettre et un chiffre.");return}const n=o("#newpw-submit");n.disabled=!0,n.textContent="Un instant…";try{await $.updatePassword(s),R("auth",`<div class=\
"result"><div style="font-size:40px">✅</div><h2>Mot de passe changé</h2><p>C'est fait, tu es connecté.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),o("#btn-ok").onclick=F}catch(i){us(i.message)}}}const An=()=>{En||us()},bi=e=>/^Membre[0-9A-F]{6,}$/i.test(e||"");function vi(){R("pseudo",`
    <div class="sheet-head"><div class="grow"><h2>Choisis ton pseudo</h2><div class="sub">Il s'affiche dans le classement. Tu pourras le changer plus tard.</div></div></div>
    <form id="first-pseudo" novalidate>
      <label class="field"><span>Pseudo (3 à 20 caractères)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p style="text-align:center;margin:12px 0 0"><button class="link-btn" id="pseudo-later">Plus tard</button></p>`),o("#pseudo-later").onclick=F,o("#first-pseudo").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim(),s=await $.changePseudo(t).catch(n=>n.message);s==="ok"?(await we(),F(),E(`Bienvenue ${t} 👋`)):E(s==="Pseudo deja pris"?"Ce pseudo \
est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}const de="ydp_ref";{const e=new URLSearchParams(location.search).get("p");e&&/^[A-Za-z0-9]{4,12}$/.test(e)&&w.set(de,e.toUpperCase())}async function gi(){const e=w.get(de);if(!(!e||!c.user)){if(c.profile?.ref_code===e){w.set(de,null);return}if(c.profile&&!c.profile.can_set_referrer){w.
set(de,null);return}try{const t=await $.setReferrer(e);w.set(de,null),t?.ok&&(E(`Parrainé par ${t.parrain} 🎉 Ton 1er signalement vous rapporte des points à tous les deux.`,5e3),we())}catch{}}}let Ke=null;async function we(){if(!c.user){c.profile=null;return}try{c.profile=await $.myProfile()}catch{}hi()}const ke=[];function hi(){const e=c.user?.id,t=c.profile?.badges;if(!e||!Array.isArray(t))return;
const s=`ydp_seen_badges_${e}`,n=w.get(s);if(n==null){w.set(s,JSON.stringify(t));return}let i;try{i=JSON.parse(n)||[]}catch{i=[]}const a=t.filter(r=>!i.includes(r)&&!ke.includes(r));if(!a.length)return;w.set(s,JSON.stringify([...new Set([...i,...a])]));const l=!ke.length;ke.push(...a),l&&setTimeout(Mn,700)}function Mn(){const e=ke[0];if(!e)return;const t=ke.length-1,s=document.createElement("div");
s.className="badge-pop",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Nouveau badge">
      <div class="bp-rays"></div>
      <div class="bp-confetti">${Array.from({length:18},(i,a)=>`<i style="--i:${a}"></i>`).join("")}</div>
      <div class="bp-kicker">Nouveau badge débloqué !</div>
      <div class="bp-img">${wt(e)}</div>
      <div class="bp-name">${b(ci[e]||e)}</div>
      <div class="bp-sub">Retrouve-le dans Profil › Badges.</div>
      <button type="button" class="btn btn-primary bp-btn">${t?`Suivant (encore ${t})`:"Super !"}</button>
    </div>`,document.body.appendChild(s);try{navigator.vibrate?.([60,40,120])}catch{}requestAnimationFrame(()=>s.classList.add("show"));const n=()=>{s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>{s.remove(),ke.shift(),ke.length&&Mn()},260)};o(".bp-btn",s).onclick=n,s.onclick=i=>{i.target===s&&n()}}function yi(e){const t=e.is_active?e.earned?"✅ Tu as ce badge":e.current_value==
null?"Attribué le 1er du mois":`Pas encore gagné : ${e.current_value} / ${e.target_value}`:"Bientôt disponible",s=document.createElement("div");s.className="badge-pop voir-badge",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Badge ${b(e.name)}">
      <div class="bp-img">${wt(e.code)}</div>
      <div class="bp-name">${b(e.name)}</div>
      <div class="bp-sub">${b(e.description)}<br><b>${t}</b></div>
      <button type="button" class="btn btn-primary bp-btn">Fermer</button>
    </div>`,document.body.appendChild(s);const n=o(".badge-img",s);(n?n.decode().catch(()=>{}):Promise.resolve()).then(()=>requestAnimationFrame(()=>s.classList.add("show"))),s.onclick=i=>{i.target!==s&&!i.target.closest(".bp-btn")||(s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>s.remove(),260))}}async function $i(){if(c.favorites.clear(),!!c.user)try{(await $.myFavorites()||[]).
forEach(e=>c.favorites.add(e.id))}catch{}}const D={badges:null,rank:{},podium:null,fav:null};let $t=0;const wi=[];let Fn=!1;function ki(){if(Fn)return;Fn=!0;const e=new Set([...In].map(t=>`icons/badges/${t}.webp?v=335`));H.load().then(t=>{(t||[]).forEach(s=>{/\.(webp|png|svg)$/.test(s.value||"")&&e.add(`${s.value}?v=335`)})}).catch(()=>{}).finally(()=>{const t=()=>e.forEach(s=>{const n=new Image;n.
decoding="async",n.src=s,n.decode?.().catch(()=>{}),wi.push(n)});(window.requestIdleCallback||(s=>setTimeout(s,300)))(t)})}function Cn(){c.user&&(ki(),$.badgesProgress().then(e=>{D.badges=e||[]}).catch(()=>{}),$.ranking("month",null).then(e=>{D.rank.month=e||[]}).catch(()=>{}),$.lastMonthPodium().then(e=>{D.podium=e||[]}).catch(()=>{}),$.myFavorites().then(e=>{D.fav=e||[]}).catch(()=>{}))}async function V(e="\
profil",t={}){const s=++$t;if(H.list.length||await H.load(),!c.profile)await we();else if(!t.fresh){const d=JSON.stringify(c.profile);we().then(()=>{s===$t&&JSON.stringify(c.profile)!==d&&c.sheetView==="account"&&!o("#sheet").hidden&&e==="profil"&&V(e,{fresh:!0})})}!t.fresh&&e==="profil"&&Cn();const n=c.profile||{pseudo:"…",points:0,level_name:"",next_level_at:null},i=n.next_level_at?Math.min(100,
Math.round(n.points/n.next_level_at*100)):100;R("account",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="reglages"?"Réglages":"Mon compte"}</h2></div>
      ${Pt()?'<button class="round-btn" id="btn-test" aria-label="Outils du fondateur">🧪</button>':""}
      <button class="round-btn" id="btn-custom" aria-label="Personnaliser mon image et mon ruban">🎨</button>
      <button class="round-btn ${e==="reglages"?"on":""}" id="btn-settings" aria-label="Réglages">⚙️</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <div class="tabs" role="tablist">
      ${[["profil","Mon profil"],["badges","Badges"],["classement","Classement"],["favoris","Favoris"]].map(([d,f])=>`<button data-tab="${d}" class="${e===d?"on":""}">${f}</button>`).join("")}
    </div>
    ${e==="profil"?`
    <div class="profile-card">
      <div class="profile-head">
        <button class="avatar" id="btn-avatar" aria-label="Personnaliser mon profil">${H.avatar(n.avatar)||b((n.pseudo||"?").slice(0,1).toUpperCase())}</button>
        ${H.ribbon(n.banner,n.pseudo)}
        <div class="lvl">Niveau ${n.level??1} · ${b(n.level_name)}</div>
        ${n.member_since?`<div class="since">Membre depuis ${jn(n.member_since)}</div>`:""}
      </div>
      <div class="progress"><div style="width:${i}%"></div></div>
      <small>${n.points} points${n.next_level_at?` · encore ${n.next_level_at-n.points} pour le niveau suivant`:" · niveau maximum 🎉"}</small>
      <div class="stats">
        <div><strong>${n.reports_total??0}</strong><span>signalements</span></div>
        <div><strong>${n.restos_total??0}</strong><span>restos</span></div>
        <div><strong>${(n.badges||[]).length}</strong><span>badges</span></div>
      </div>
      ${n.top_resto?`<div class="top-resto"><span class="star">⭐</span><div>Ton resto le plus signalé :<br><strong>${b(n.top_resto)}</strong></div></div>`:""}
      ${n.is_admin?qn():""}${Rn(n.champions)}
    </div>
    ${xn()}
    <div class="referral">
      <div class="ref-head">
        <img class="ref-ico" src="icons/badges/ref1.webp?v=335" alt="">
        <div class="grow"><div class="t">Parrainage</div><div class="s">Invite tes amis : vous gagnez tous les deux.</div></div>
        <span class="ref-count"><b>${n.referrals??0}</b>${(n.referrals??0)>1?"amis":"ami"}</span>
      </div>
      <div class="ref-gifts"><div><button type="button" class="ref-i" id="ref-i" aria-label="Comment ça marche ?" aria-expanded="false">i</button><b>+20 pts</b><span>pour toi</span></div><div><b>+10 pts</b><span>pour ton ami</span></div></div>
      <div class="ref-bubble" id="ref-bubble" hidden><b>+5 pts</b> dès son 1er signalement, puis <b>+15 pts</b> s'il revient signaler au moins une semaine plus tard. Ton ami gagne <b>+10 pts</b> dès son 1er signalement.</div>
      ${n.referrals_pending||n.parrain?`<div class="ref-note">${n.referrals_pending?`${n.referrals_pending} en attente`:""}${n.referrals_pending&&n.parrain?"<br>":""}${n.parrain?`Ton parrain : <strong>${b(n.parrain)}</strong>`:""}</div>`:""}
      ${n.can_set_referrer&&!n.parrain?`<form id="ref-form" class="ref-form"><input name="code" placeholder="Code d'un parrain" maxlength="12" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false"><button class="btn btn-dark">OK</button></form>`:""}
      <button class="btn btn-primary ref-btn" id="btn-refer">Inviter des amis</button>
    </div>`:""}
    <div id="tab-body">${e==="profil"?"":'<div class="spinner"></div>'}</div>
  `),o("#btn-close").onclick=F,e==="profil"&&setTimeout(Yn,900),o("#btn-settings").onclick=()=>V(e==="reglages"?"profil":"reglages");const a=(d,f)=>{const u=document.querySelector(d);u&&(u.onclick=f)};a("#btn-custom",()=>Pn()),a("#btn-test",()=>On()),a("#btn-avatar",()=>Pn()),a("#btn-refer",()=>Ze()),a("#ref-i",()=>{const d=o("#ref-bubble"),f=o("#ref-i");d.hidden=!d.hidden,f.setAttribute("aria-exp\
anded",String(!d.hidden)),f.classList.toggle("on",!d.hidden)});const l=document.querySelector("#ref-form");l&&(l.onsubmit=async d=>{d.preventDefault();const f=String(new FormData(l).get("code")||"").trim();if(!f)return;const u=await $.setReferrer(f).catch(g=>({ok:!1,message:g.message}));u?.ok?(E(`Parrainé par ${u.parrain} 🎉`),V(e)):E(u?.message||"Code refusé.")}),o("#sheet-body").querySelectorAll(
"[data-tab]").forEach(d=>d.onclick=()=>V(d.dataset.tab));const r=o("#tab-body");try{if(e==="badges"){r.onclick=u=>{const g=u.target.closest("li")?.querySelector("[data-voir]")?.dataset.voir,m=g&&D.badges?.find(x=>x.code===g);m&&yi(m)},D.badges&&(r.innerHTML=zn(D.badges));const d=await $.badgesProgress()||[],f=JSON.stringify(d)!==JSON.stringify(D.badges);if(D.badges=d,s===$t&&(f||!r.innerHTML.trim()||
r.querySelector(".spinner"))){const u=o("#sheet-body")?.scrollTop;r.innerHTML=zn(d),u!=null&&(o("#sheet-body").scrollTop=u)}}if(e==="classement"){await Bn(r);return}if(e==="favoris"){D.fav&&(r.innerHTML=await Hn(!0),Nn(r));const d=JSON.stringify(D.fav),f=await Hn();s===$t&&JSON.stringify(D.fav)!==d&&(r.innerHTML=f,Nn(r))}if(e==="reglages"){const d=await $.myRestaurant().catch(()=>null);r.innerHTML=
Ei(d),Ai(r,d)}}catch(d){r.innerHTML=`<p class="muted">${b(d.message)}</p>`}}function _i(){try{const e=getComputedStyle(document.body).fontFamily,t=document.createElement("canvas").getContext("2d");t.font=`900 100px ${e}`;const s=t.measureText("HBFE"),n=s.fontBoundingBoxAscent,i=s.fontBoundingBoxDescent,a=s.actualBoundingBoxAscent;if(!(n>0&&i>=0&&a>0))return;const l=-((n-i)/2-a/2)/100;Math.abs(l)<.4&&
document.documentElement.style.setProperty("--ink-dy",l.toFixed(3)+"em")}catch{}}_i();const H={list:[],async load(){return this.list.length||(this.list=await $.customizations()||[]),this.list},find(e,t){return this.list.find(s=>s.kind===e&&s.code===t)},img(e,t=""){return/\.(webp|png|svg)$/.test(e||"")?`<img src="${e}?v=335" alt="" class="${t}">`:e||""},bg(e){return/\.(webp|png|svg)$/.test(e||"")?`\
url(${e}?v=335) center/cover`:e},avatar(e){return this.img(this.find("avatar",e)?.value,"avatar-img"+(String(e).startsWith("badge_")?" is-badge":""))},RIB:{ruban_ciel:["39.3%","#1c4e7f"],ruban_bonbon:["41.7%","#7a1f55"],ruban_rouge_simple:["39.8%","#6a0505"],ruban_orange:["39.8%","#7a3a00"],ruban_violet:["40.4%","#3d1466"],ruban_laurier:["40.4%","#1e5a4c"],ruban_nuit:["39.5%","#04203f"],ruban_vache:[
"39.3%","#5a3418"],ruban_damier:["40.0%","#111111"],ruban_flammes:["40.1%","#4a0a05"],ruban_vert:["48%","#1f5a0f",.86],ruban_engrenage:["50.5%","#064450",.86],ruban_coeur:["52%","#7d0f45",.86],ruban_fleurs:["50.5%","#245c0b",.86],ruban_flocon:["48%","#0b3a7a",.86],ruban_etoile_violet:["46.5%","#3a0b5c",.86],ruban_etoile_or:["49%","#6e3300",.86],ruban_diamant:["48%","#0a2f6e",.86],ruban_flamme_violet:[
"55%","#2e0a52",.86],ruban_couronne:["61.5%","#5a0606",.86],ruban_fondateur:["58%","#04203f",.9]},ribbon(e,t){const s=this.find("banner",e)||this.list.find(l=>l.kind==="banner"),[n,i,a=1]=this.RIB[s?.code]||["46%","#0B1F3A"];return`<div class="ribbon${a<1?" big":""}" style="--ty:${n};--tc:${i};--fs:${a};--n:${Math.max(8,[...String(t||"")].length)}">${s?`<img src="${s.value}?v=335" alt="">`:""}<spa\
n>${b(t||"")}</span></div>`}};async function Pn(){await H.load();const e=c.profile||{},t=e.level||1,s=new Set((e.badges||[]).map(r=>typeof r=="string"?r:r.code)),n=r=>{const d=!!e.is_admin,f=!d&&r.requires_badge&&!s.has(r.requires_badge),u=!d&&(t<r.min_level||f),g=(r.kind==="avatar"?e.avatar:e.banner)===r.code,m=r.kind==="avatar"?`<span class="cz-emoji">${H.img(r.value,"cz-img")}</span>`:`<span cl\
ass="cz-ribbon"><img src="${r.value}?v=335" alt=""></span>`,x=r.requires_badge?f?"🔒":"✅":`${u?"🔒 ":""}Niv. ${r.min_level}`;return`<button type="button" class="cz ${g?"on":""} ${u?"locked":""}" data-kind="${r.kind}" data-code="${r.code}" ${u?"disabled":""}>
      ${m}<span class="cz-lock">${b(x)}</span></button>`},i=r=>e.is_admin||r.requires_badge!=="fondateur"&&(r.requires_badge!=="testeur"||s.has("testeur")),a=H.list.filter(i).filter(r=>r.kind==="avatar"&&!r.requires_badge),l=H.list.filter(i).filter(r=>r.kind==="avatar"&&r.requires_badge).sort((r,d)=>s.has(d.requires_badge)-s.has(r.requires_badge));R("custom",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Personnaliser mon profil</h2><div class="sub">Niveau ${t} · rubans et images se débloquent en montant de niveau, et avec tes badges.</div></div>
    </div>
    <div class="section-title">Ruban (porte ton pseudo)</div>
    <div class="cz-grid banners">${H.list.filter(i).filter(r=>r.kind==="banner").map(n).join("")}</div>
    <div class="section-title">Image de profil</div>
    <div class="cz-grid avatars">${a.map(n).join("")}</div>
    ${l.length?`<div class="section-title">Mes badges en image de profil</div>
    <p class="muted" style="font-size:12.5px;margin:-4px 0 8px">Chaque badge gagné peut devenir ton image de profil.</p>
    <div class="cz-grid avatars">${l.map(n).join("")}</div>`:""}`),o("#btn-back").onclick=()=>V("profil"),o("#sheet-body").querySelectorAll(".cz:not(.locked)").forEach(r=>r.onclick=async()=>{const d=[...o("#sheet-body").querySelectorAll(`.cz[data-kind="${r.dataset.kind}"]`)],f=d.find(g=>g.classList.contains("on"));if(f===r)return;d.forEach(g=>g.classList.toggle("on",g===r));const u=await $.setCustomization(
r.dataset.kind,r.dataset.code).catch(g=>({ok:!1,message:g.message}));if(!u?.ok){d.forEach(g=>g.classList.toggle("on",g===f)),E(u?.message||"Impossible pour le moment.");return}await we()})}const ps=e=>/^[ao]/.test(e)?`d'${e}`:`de ${e}`,jn=e=>new Date(e).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});async function ms(e,t){await H.load(),R("public",'<div class="spinner"></div>');const s=await $.
publicProfile(e).catch(()=>null);if(!s){E("Profil introuvable."),t();return}R("public",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Profil</h2></div>
    </div>
    <div class="profile-card">
      <div class="profile-head">
        <span class="avatar">${H.avatar(s.avatar)}</span>
        ${H.ribbon(s.banner,s.pseudo)}
        <div class="lvl">Niveau ${s.level} · ${b(s.level_name)}</div>
        <div class="since">Membre depuis ${jn(s.member_since)}</div>
      </div>
      <div class="stats">
        <div><strong>${s.points}</strong><span>points</span></div>
        <div><strong>${s.reports_total}</strong><span>signalements</span></div>
        <div><strong>${s.restos_total}</strong><span>restos</span></div>
      </div>
      ${s.founder?qn():""}${Rn(s.champions)}
    </div>
    <div class="section-title">Badges (${s.badges.length})</div>
    ${s.badges.length?`<div class="pub-badges">${s.badges.map(n=>`<span class="pub-badge">${wt(n.code)} ${b(n.name)}</span>`).join("")}</div>`:'<p class="muted">Pas encore de badge.</p>'}`),o("#btn-back").onclick=t}function qn(){return`<div class="champs"><div class="champ"><span class="cup">👑</span><div><strong>Fondateur</strong> de Y'a du peuple ?<small>Hors classement</small></div></div></div>`}
function Rn(e){if(!e||!e.length)return"";const t=s=>new Date(`${s}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return`<div class="champs">${e.slice(0,6).map(s=>`<div class="champ"><span class="cup">🏙️</span><div>Champion de <strong>${b(s.city)}</strong><small>${t(s.month)}</small></div></div>`).join("")}${e.length>6?`<div class="champ-more">+ ${e.length-6} autre${e.length-
6>1?"s":""}</div>`:""}</div>`}const Dn=[["Fondateur","Fondateur"],["Spécial","Spécial"],["Classement","Classement du mois"],["Volume","Signalements"],["Variété","Exploration"],["Parrainage","Parrainage"],["Moments","Moments"],["Fiabilité","Fiabilité"]],xi={v1:"📍",v10:"🖐️",v50:"🔟",v100:"🥉",v250:"🥈",v500:"🥇",drive10:"🚗",explorer:"🧭",explorer10:"🍽️",explorer15:"🗺\
️",explorer20:"🛣️",resto20:"👨‍🍳",explorer30:"✈️",tour_zone:"🗺️",tour_zone6:"✈️",tour_zone10:"🌍",testeur:"🚀",ref1:"🤝",ref10:"📣",ref30:"👑",coup_de_feu:"🛡️",regulier:"📅",regulier8:"📅",regulier12:"📅",fiable:"⚡",oeil_lynx:"🦉",podium1:"🥇",podium2:"🥈",podium3:"🥉"},In=new Set(["fondateur","v1","v10","v50","v100","v250","v500","drive10",
"explorer","explorer10","explorer15","explorer20","resto20","explorer30","tour_zone","tour_zone6","tour_zone10","testeur","ref1","ref10","ref30","coup_de_feu","regulier","regulier8","regulier12","fiable","oeil_lynx","podium1","podium2","podium3"]),Si=new Set,wt=e=>In.has(e)?`<img src="icons/badges/${e}.${Si.has(e)?"svg":"webp"}?v=335" alt="" class="badge-img">`:`<span class="badge-emoji">${xi[e]||
"🏅"}</span>`;function zn(e=[]){if(!e.length)return'<p class="muted">Aucun badge pour le moment.</p>';const t=r=>{const d=r.current_value==null,f=r.is_active&&r.target_value&&!d?Math.round(r.current_value/r.target_value*100):0,u=r.is_active?r.earned?"✅":d?"Attribué le 1er du mois":`${r.current_value} / ${r.target_value}`:"Bientôt disponible";return`<li class="${r.is_active?"":"locked"}">
      <button type="button" class="badge-art ${r.earned?"on":""}" data-voir="${b(r.code)}" aria-label="Voir le badge ${b(r.name)}">${wt(r.code)}${r.is_active?"":'<span class="badge-lock">🔒</span>'}</button>
      <div class="grow"><div class="t">${b(r.name)}</div><div class="s">${b(r.description)} · ${u}</div>
      ${r.is_active&&!r.earned&&!d?`<div class="mini-progress"><div style="width:${f}%"></div></div>`:""}</div>
    </li>`},s=Dn.map(([r])=>r),n=[...Dn,...[...new Set(e.map(r=>r.family))].filter(r=>!s.includes(r)).map(r=>[r,r])],i=e.filter(r=>r.is_active),a=e.filter(r=>!r.is_active);let l='<div class="badge-rule rule-grid"><span>🏅</span><span>+1 point par badge</span><span>🎉</span><span>+10 points par catégorie complète</span><span>👆</span><span>Touche un badge pour le voir en couleur</span></div>';
for(const[r,d]of n){const f=i.filter(g=>g.family===r).sort((g,m)=>m.earned-g.earned);if(!f.length)continue;const u=f.filter(g=>g.earned).length;l+=`<div class="badge-fam"><span>${b(d)}</span><small>${u===f.length?r==="Spécial"?"✅ ":"✅ +10 pts · ":""}${u}/${f.length}</small></div><ul class="list">${f.map(t).join("")}</ul>`}return a.length&&(l+=`<div class="badge-fam muted-fam"><span>Bientôt d\
isponibles</span></div><ul class="list">${a.map(t).join("")}</ul>`),l}const Ti={parrain:"Ton parrain",filleul:"Ton filleul",ami:"Filleul de ton parrain"};async function Bn(e,t=null,s="month"){const n=new Intl.DateTimeFormat("fr-FR",{month:"long",timeZone:"Europe/Paris"}).format(new Date);e.innerHTML=`
    <div class="tabs lb-tabs">
      <button data-scope="month" class="${s==="month"?"on":""}">Ce mois-ci</button>
      <button data-scope="all" class="${s==="all"?"on":""}">Depuis le début</button>
      <button data-scope="friends" class="${s==="friends"?"on":""}">Amis</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin:2px 0 8px">${s==="month"?`Points gagnés en ${n}. Le classement repart de zéro le 1er de chaque mois.`:s==="friends"?`Toi, ton parrain, tes filleuls et les autres filleuls de ton parrain · points ${ps(n)}.`:"Tous les points gagnés depuis l'inscription."}</p>
    <div id="lb-prize"${s==="friends"?" hidden":""}><div class="prize prize-soon"><span class="prize-ico">🎁</span><div><div class="prize-t">Des récompenses arrivent bientôt</div>
      <div class="prize-s">Les meilleurs du classement gagneront des cadeaux offerts par nos restos partenaires. Tes points comptent déjà : continue à signaler !</div></div></div></div>
    <div id="lb-podium"></div>
    <div id="lb-list"><div class="spinner"></div></div>`;const i=d=>{const f=document.querySelector("#lb-podium");if(!f||!d?.length)return;const g=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][Number(String(d[0].mois||"").slice(5,7))-1]||"le mois dernier",m=[d[1],d[0],d[2]].filter(Boolean);f.innerHTML=`<div class="podium"><div cla\
ss="podium-t">🏆 Podium ${ps(g)}</div><div class="podium-row">${m.map(x=>`
      <button type="button" class="pod pod-${x.rang}" data-pseudo="${b(x.pseudo)}">
        <span class="pod-medal">${["🥇","🥈","🥉"][x.rang-1]}</span>
        <span class="lb-av pod-av">${H.avatar(x.avatar)}</span>
        <span class="pod-name">${b(x.pseudo)}</span><span class="pod-pts">${x.points} pts</span>
        <span class="pod-step">${x.rang}</span></button>`).join("")}</div></div>`,f.querySelectorAll(".pod").forEach(x=>x.onclick=()=>ms(x.dataset.pseudo,()=>V("classement")))};s==="month"&&(D.podium&&i(D.podium),$.lastMonthPodium().then(d=>{JSON.stringify(d)!==JSON.stringify(D.podium)&&(D.podium=d,i(d))}).catch(()=>{})),s==="month"&&$.monthlyPrize().then(d=>{const f=document.querySelector("#lb-pr\
ize");if(!d||!f)return;const u=d.establishment_id?c.establishments.get(d.establishment_id):null;f.innerHTML=`<div class="prize"><span class="prize-ico">🏆</span><div><div class="prize-t">Lot du mois : ${b(d.title)}</div>
      <div class="prize-s">Pour ${d.winners>1?`les ${d.winners} premiers`:"le n°1"} du classement ${ps(n)}${d.sponsor_name?`, offert par <strong>${b(d.sponsor_name)}</strong>`:""}${u?' · <button type="button" class="link-btn" id="prize-resto">voir le resto</button>':""}</div></div></div>`;const g=document.querySelector("#prize-resto");g&&(g.onclick=()=>{F(),Z(u.id)})}).catch(()=>{}),e.querySelectorAll(
"[data-scope]").forEach(d=>d.onclick=()=>Bn(e,null,d.dataset.scope));const a=d=>{if(!o("#lb-list"))return;const f=s==="friends"?"":`<div class="lb-row lb-fond" data-pseudo="Fondateur" role="button" tabindex="0">
    <span class="lb-av">${H.avatar("badge_fondateur")}</span>
    <div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement · voir son profil</div></div><span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></div>`;o("#lb-list").innerHTML=f+(d.length?`<ul class="list">${d.map(h=>`
    <li class="${h.is_me?"me-row":""} lb-row" data-pseudo="${b(h.pseudo)}" role="button" tabindex="0">
    <span class="rank">${h.rang<=3?["🥇","🥈","🥉"][h.rang-1]:h.rang}</span>
    <span class="lb-av">${H.avatar(h.avatar)}</span>
    <div class="grow"><div class="t">${b(h.pseudo)}${h.is_me?" (moi)":""}</div>${h.relation&&!h.is_me?`<div class="s">${Ti[h.relation]||""}</div>`:""}</div><strong>${h.points} pts</strong></li>`).join("")}</ul>`:`<p class="muted">Personne n'a encore gagné de points sur cette période. À toi de jouer !</p>`),s==="friends"&&d.length<=1&&o("#lb-list").insertAdjacentHTML("beforeend",`
    <div class="set-card lb-invite">
      <div class="set-block"><span class="set-big">🤝</span><div class="grow"><div class="t">Invite tes amis pour jouer ensemble</div><div class="s">Ils s'inscrivent avec ton lien : vous gagnez des points tous les deux et vous vous retrouvez ici.</div></div></div>
      <button type="button" class="btn btn-primary" id="lb-invite-btn">Inviter un ami</button>
    </div>`);const u=o("#lb-invite-btn");u&&(u.onclick=()=>Ze());const g=d.find(h=>h.is_me),m=h=>h===1?"1er":`${Number(h).toLocaleString("fr-FR")}e`,x=h=>{if(h.rang===1)return" · tu es en tête 🔥";const M=d.find(p=>p.rang===h.rang-1);if(!M)return"";const v=Number(M.points)-Number(h.points)+1;return` · encore ${v} pt${v>1?"s":""} pour passer ${m(h.rang-1)}`};c.user&&c.profile?.is_admin?cn('<sp\
an class="lb-av lb-crown">👑</span><div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement : tu organises les lots</div></div>'):c.user&&cn(g?`<span class="lb-av">${H.avatar(g.avatar)}</span><div class="grow"><div class="t">${b(g.pseudo)}</div><div class="s">${g.points} pts${x(g)}</div></div><span class="lb-me-rank">${m(g.rang)}</span>`:'<div class="grow"><div class="t">Pa\
s encore classé</div><div class="s">Fais un signalement pour entrer dans le classement !</div></div>'),o("#lb-list").querySelectorAll(".lb-row").forEach(h=>h.onclick=()=>ms(h.dataset.pseudo,()=>V("classement")))},l=s+"|"+(t||"");if(s==="friends"&&!c.user){o("#lb-list").innerHTML='<p class="muted">Connecte-toi pour voir le classement de tes amis.</p>';return}(D.rank[l]||!t&&D.rank[s])&&a(D.rank[l]||
D.rank[s]);const r=await(s==="friends"?$.friendsRanking("month"):$.ranking(s,t))||[];JSON.stringify(r)!==JSON.stringify(D.rank[l]||!t&&D.rank[s])&&a(r),D.rank[l]=r,t||(D.rank[s]=r)}async function Hn(e=!1){const t=e?D.fav:D.fav=await $.myFavorites()||[];return c.favorites=new Set(t.map(s=>s.id)),t.length?`<ul class="list">${t.map(s=>{const n=c.establishments.get(s.id)||s,i=X(le(n));return`<li data-\
id="${s.id}" style="cursor:pointer">
      <span class="badge-ico" style="background:${i.info.soft}"><span style="width:12px;height:12px;border-radius:50%;background:${i.info.color}"></span></span>
      <div class="grow"><div class="t">${b(s.name)}</div><div class="s">${b(s.city)} · ${b(i.info.label)}</div></div></li>`}).join("")}</ul>`:`<p class="muted">Aucun favori. Touche l'étoile ⭐ sur la fiche d'un restaurant pour l'ajouter.</p>`}function Nn(e){e.querySelectorAll("li[data-id]").forEach(t=>t.onclick=()=>{Z(t.dataset.id)})}function Li(e){const t=e.offer,s=(e.busiest||[]).map(n=>`${n}\
 h`).join(", ");return`
    <div class="partner-card mine">
      <div class="pc-head"><span class="pc-ico">🏪</span><div><div class="pc-title">${b(e.name)}</div><div class="pc-sub">⭐ Partenaire${e.founder?" fondateur":""}</div></div></div>
      <div class="pc-stats">
        <div><strong>${e.views_30d??0}</strong><span>vues de la fiche</span></div>
        <div><strong>${e.clicks_30d??0}</strong><span>clics lien / tél.</span></div>
        <div><strong>${e.reports_30d??0}</strong><span>signalements</span></div>
        <div><strong>${e.favorites??0}</strong><span>en favori</span></div>
      </div>
      <div class="pc-note" style="text-align:left">Sur 30 jours${s?` · heures les plus chargées : <strong>${s}</strong>`:""}</div>
      <a class="btn btn-ghost pc-poster" href="affiche.html?r=${encodeURIComponent(e.id)}" target="_blank" rel="noopener">🖨️ Mon affiche QR code à poser en caisse</a>
      <div class="pc-offer">
        <div class="pc-offer-t">🎁 Offre du jour</div>
        ${t?`<div class="pc-current"><strong>${b(t.title)}</strong>${t.details?`<br>${b(t.details)}`:""}<br><small>${t.visible?"🟢 Visible en ce moment":"⏸️ En pause : visible seulement quand c'est calme"} · ${Ns(t.ends_at)}</small></div>`:'<div class="pc-current"><small>Aucune offre en cours.</small></div>'}
        <form id="offer-form">
          <input class="select" name="title" placeholder="Ex. : -10 % sur le menu" maxlength="60" required minlength="3">
          <input class="select" name="details" placeholder="Détail (facultatif)" maxlength="140">
          <select class="select" name="hours">
            <option value="3">Pendant 3 heures</option>
            <option value="24" selected>Pendant 24 heures</option>
            <option value="72">Pendant 3 jours</option>
            <option value="168">Pendant 7 jours</option>
          </select>
          <label class="pc-check"><input type="checkbox" name="calm"> Afficher seulement quand c'est calme chez moi</label>
          <button class="btn btn-primary">Publier l'offre</button>
        </form>
        ${t?`<button type="button" class="link-btn" id="offer-clear" style="color:#fff">Retirer l'offre en cours</button>`:""}
      </div>
      <div class="pc-note">Les statuts d'affluence restent toujours neutres : un partenariat ne les modifie jamais.</div>
    </div>`}function Ei(e=null){return`
    <div class="set-pseudo">
      <span class="set-av">${H.avatar(c.profile?.avatar)||""}</span>
      <div class="grow"><div class="lbl">Ton pseudo</div><div class="val">${b(c.profile?.pseudo||"")}</div></div>
      <button type="button" class="set-edit" id="btn-pseudo">✏️ Modifier</button>
    </div>

    ${ss()?`<div class="set-card">
      <div class="set-block"><span class="set-big">📲</span><div class="grow"><div class="t">Raccourci sur ton téléphone</div><div class="s">Une icône sur ton écran d'accueil pour ouvrir la carte en un clic.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-install">Ajouter le raccourci</button>
    </div>`:""}
    ${Hi()}
    <div class="set-card">
      <div class="set-block"><span class="set-big">💬</span><div class="grow"><div class="t">Ton avis compte</div><div class="s">L'appli est en test : une idée, un bug ? Dis-le-nous.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-feedback">Donner mon avis</button>
    </div>

<div class="set-resto">
    ${e?Li(e):`<details class="partner-card pc-fold">
      <summary class="pc-head"><span class="pc-ico">🍔</span><div class="grow"><div class="pc-title">Vous êtes restaurateur ?</div><div class="pc-sub">Devenez partenaire de Y'a du peuple ?</div></div><span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
      <ul class="pc-list">
        <li>⭐ Fiche Pro : badge Partenaire, lien vers votre menu, téléphone</li>
        <li>🎁 Offre du jour sur la carte, même réservée à vos heures creuses</li>
        <li>📊 Vos chiffres : vues, clics, heures de pointe</li>
        <li>🖨️ Une affiche QR code pour votre caisse ou votre drive</li>
        <li>🏆 Un lot pour votre meilleur signaleur du mois (facultatif)</li>
      </ul>
      <div class="pc-launch">🚀 <strong>Offre de lancement</strong> : 3 mois offerts aux 10 premiers partenaires de chaque ville, avec le badge « Partenaire fondateur », tant qu'ils restent partenaires.</div>
      <a class="btn btn-ghost pc-poster" href="partenaires.html" target="_blank" rel="noopener">📄 Tout savoir sur le partenariat</a>
      <a class="btn btn-primary" href="mailto:${pa}?subject=Partenariat%20Y'a%20du%20peuple">✉️ Nous contacter</a>
      <div class="pc-note">Les statuts d'affluence restent toujours neutres : un partenariat ne les modifie jamais.</div>
    </details>`}
    </div>
    <button class="btn btn-ghost" id="btn-logout">Se déconnecter</button>
    <button class="btn btn-danger" id="btn-delete">Supprimer mon compte</button>
    <div id="delete-box"></div>
    <div class="legal-foot">
      <div class="legal-grid">
        <button type="button" class="link-btn" id="btn-export">Télécharger mes données</button><span>·</span><a class="link-btn" href="confidentialite.html">Règles de confidentialité</a>
        <a class="link-btn" href="cgu.html">Conditions d'utilisation</a><span>·</span><a class="link-btn" href="mentions-legales.html">Mentions légales</a>
      </div>
      <div class="legal-small" style="text-align:center"><button type="button" class="link-btn" id="btn-founder" style="font-size:inherit">Profil du fondateur</button></div>
      <div class="legal-small">Tes données (pseudo, signalements, badges, favoris) t'appartiennent : tu peux les récupérer ou supprimer ton compte à tout moment.</div>
    </div>
  `}function Ai(e,t=null){o("#btn-pseudo",e).onclick=()=>Mi();const s=o("#btn-install");s&&(s.onclick=ns);const n=o("#btn-feedback");n&&(n.onclick=()=>Ga()),Ui(e);const i=o("#offer-form",e);if(i){const l=async d=>{const f=await $.setPartnerOffer(d).catch(u=>({ok:!1,message:u.message}));E(f?.message||"Impossible pour le moment."),f?.ok&&(await Hs(),oe(),re(),V("reglages"))};i.onsubmit=d=>{d.preventDefault();
const f=new FormData(i);l({title:String(f.get("title")||""),details:String(f.get("details")||""),hours:Number(f.get("hours")),onlyWhenCalm:f.get("calm")==="on"})};const r=o("#offer-clear",e);r&&(r.onclick=()=>l({title:""}))}const a=o("#btn-founder",e);a&&(a.onclick=()=>ms("Fondateur",()=>V("reglages"))),o("#btn-export",e).onclick=async()=>{try{const l=await $.exportMyData(),r=new Blob([JSON.stringify(
l,null,2)],{type:"application/json"}),d=document.createElement("a");d.href=URL.createObjectURL(r),d.download="yadupeuple-mes-donnees.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(d.href),2e3),E("Fichier téléchargé")}catch(l){E(l.message||"Téléchargement impossible.")}},o("#btn-logout",e).onclick=async()=>{await $.signOut(),F(),E("Déconnecté"),Gn()},
o("#btn-delete",e).onclick=()=>{o("#delete-box").innerHTML=`<div class="error-box" style="margin-top:10px">Supprimer définitivement ton compte, tes points et tes badges ? Tes signalements restent, de façon anonyme.</div>
      <button class="btn btn-danger" id="btn-delete-yes">Oui, supprimer définitivement</button>`,o("#btn-delete-yes").onclick=async()=>{(await $.deleteMyAccount().catch(()=>null))?.ok?(await $.signOut(),F(),E("Compte supprimé")):E("Suppression impossible pour le moment.")}}}function Mi(){R("pseudo",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Mon pseudo</h2><div class="sub">C'est le nom affiché dans le classement.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <form id="pseudo-form">
      <input class="select" style="width:100%;font-size:17px" name="pseudo" value="${b(c.profile?.pseudo||"")}" minlength="3" maxlength="20" autocomplete="off">
      <p class="muted" style="font-size:12.5px;margin:6px 0 12px">De 3 à 20 caractères.</p>
      <button class="btn btn-primary">Enregistrer</button>
    </form>`),o("#btn-close").onclick=F,o("#btn-back").onclick=()=>V("reglages"),setTimeout(()=>o("#pseudo-form input")?.focus(),80),o("#pseudo-form").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim();if(t===c.profile?.pseudo){V("reglages");return}const s=await $.changePseudo(t).catch(n=>n.message);s==="ok"?(E("Pseudo modifié ✅"),V("reglages")):
E(s==="Pseudo deja pris"?"Ce pseudo est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}function Fi(){let e=[];try{e=JSON.parse(localStorage.getItem("ydp_perf")||"[]")}catch{}if(!e.length)return`<p class="muted" style="margin:0 0 8px">Rien encore : ouvre l'appli quelques fois puis reviens ici.</p>`;const t={user:"compte",style:"carte",est:"\
restos",gps:"GPS",fly:"plongée",cards:"liste",idle:"tuiles",statuts:"statuts"},s=n=>(n/1e3).toFixed(1).replace(".",",");return`<p class="muted" style="margin:0 0 8px">Secondes depuis l'ouverture. Tuiles = carte entièrement dessinée.</p>`+e.map(n=>{const i=new Date(n.d).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),a=Object.entries(n.t).sort((r,d)=>r[1]-
d[1]).map(([r,d])=>`${t[r]||r} ${s(d)}`).join(" · "),l=[n.sw?"cache carte":"sans cache carte",n.cached?"restos en cache":"restos réseau",n.welcome?"accueil":"",n.demo?"démo":"",n.net].filter(Boolean).join(", ");return`<div style="margin:0 0 10px;font-size:13px;line-height:1.4"><b>${i}</b> <span class="muted">(${l})</span><br>${a}</div>`}).join("")}function On(){const e=ve();R("testtools",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Outils du fondateur</h2><div class="sub">Visible seulement sur ton compte.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <button class="btn btn-primary" id="btn-dashboard" style="margin-top:4px">📊 Tableau de bord</button>
    <button class="btn btn-dark" id="btn-wheel" style="margin-top:8px">🎡 Roue du tirage au sort</button>
    <div class="section-title">Position fictive</div>
    <p class="muted" style="margin:0 0 8px">« latitude, longitude » pour tester sans être sur place. Vide = vrai GPS.</p>
    <form id="test-form" style="display:flex;gap:8px">
      <input class="select" style="flex:1;font-size:16px" name="pos" placeholder="49.3581, 6.1378" value="${e?`${e.lat}, ${e.lng}`:""}">
      <button class="btn btn-dark" style="width:auto;padding:10px 16px">OK</button>
    </form>
    <div class="section-title">⏱ Ouvertures récentes</div>
    ${Fi()}
    <div class="section-title">Affiches</div>
    <div class="set-list"><a class="set-row" href="affiche.html" target="_blank" rel="noopener"><span class="set-ico">🖨️</span><span class="grow">Affiches QR code des restaurants</span><span class="set-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></a></div>`),o("#btn-close").onclick=F,o("#btn-back").onclick=()=>V(),o("#btn-dashboard").onclick=()=>kt(),
o("#btn-wheel").onclick=()=>la(),o("#test-form").onsubmit=t=>{t.preventDefault();const s=String(new FormData(t.target).get("pos")||"").trim();if(!s)w.set("ydp_test_pos",null),E("Position de test désactivée");else{const[n,i]=s.split(",").map(a=>Number(a.trim()));if(!Number.isFinite(n)||!Number.isFinite(i)||Math.abs(n)>90||Math.abs(i)>180){E("Format attendu : 49.3581, 6.1378");return}w.set("ydp_te\
st_pos",`${n},${i}`),E("Position de test enregistrée")}Oe(),re()}}async function kt(){const e=v=>`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Tableau de bord</h2><div class="sub">${v}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>`,t=()=>{o("#btn-close").onclick=F,o("#btn-back").onclick=()=>On()};R("dashboard",`${e("Chargement…")}<div class="adm-loading">⏳</div>`),t();let s;try{s=await $.adminDashboard()}catch(v){if(c.sheetView!=="dashboard")return;R("dashboard",`${e("")}<div class="error-box">${b(v.message)}</div>`),t();return}if(c.sheetView!=="dashboard")return;if(!s?.ok){R("dashboard",`${e("")}<div class="\
error-box">${b(s?.message||"Indisponible.")}</div>`),t();return}const n=s.accounts,i=s.reports,a=v=>Number(v||0).toLocaleString("fr-FR"),l=(v,p)=>v?`<em>+${a(v)} ${p}</em>`:`<em class="zero">0 ${p}</em>`,r=v=>new Date(v).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),d=(v,p)=>{const _=Math.max(1,...s.days.map(y=>y[v])),S=s.days.length-
1;return`<div class="section-title">${p}</div>
      <div class="adm-chart" data-jours="${v}">${s.days.map((y,T)=>`<div class="adm-bar${T===S?" today":""}" style="height:${Math.round(100*y[v]/_)}%" title="${y.day} : ${y[v]}">${y[v]&&y[v]===_?`<b>${y[v]}</b>`:""}</div>`).join("")}</div>
      <div class="adm-axis"><span>il y a 3 semaines</span><span>aujourd'hui</span></div>
      <div class="adm-jour" id="adm-jour-${v}" aria-live="polite"></div>`},f=v=>v>1?"s":"",u={reports:{rows:s.days,texte:v=>`<b>${a(v.reports)} signalement${f(v.reports)}</b>${v.reports?`<span>🪑 Salle ${a(v.reports-v.drive)} · 🚗 Drive ${a(v.drive)} · 🙋 ${a(v.people)} contributeur${f(v.people)}</span>${(v.restos||[]).map(p=>`<div class="adm-row"><span>${b(p.name)}${p.city&&!p.name.includes(
p.city)?` <small class="muted">${b(p.city)}</small>`:""}</span><b>${a(p.n)}</b></div>`).join("")}`:""}`},signups:{rows:s.days,texte:v=>`<b>${a(v.signups)} nouveau${v.signups>1?"x":""} compte${f(v.signups)}</b>${v.signups?`<span>dont ${a(v.signups_active)} ${v.signups_active>1?"ont":"a"} déjà signalé</span>`:""}`},midi:{rows:s.goals?.lunch||[],texte:v=>`<b>Midi : ${a(v.midi)} resto${f(v.midi)}</\
b><span>Soir (19 h-21 h) : ${a(v.soir)} resto${f(v.soir)}</span>`}},g=()=>document.querySelectorAll("#sheet-body [data-jours]").forEach(v=>{const{rows:p,texte:_}=u[v.dataset.jours],S=[...v.querySelectorAll(".adm-bar")],y=o(`#adm-jour-${v.dataset.jours}`);let T=-1;const C=j=>{if(j===T||!p[j])return;T=j,S.forEach((U,A)=>U.classList.toggle("vu",A===j));const z=new Date(`${p[j].day}T12:00:00Z`).toLocaleDateString(
"fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});y.innerHTML=`<small>${z}${j===p.length-1?" (aujourd'hui)":""}</small>${_(p[j])}`},P=j=>{const z=S[0].getBoundingClientRect().left,U=S[S.length-1].getBoundingClientRect().right;C(Math.max(0,Math.min(S.length-1,Math.floor((j.clientX-z)/(U-z)*S.length))))};v.onclick=P,v.onpointermove=j=>{(j.buttons||j.pointerType==="touch")&&P(j)},p.
length&&C(p.length-1)}),m=(i.salle_21d||0)+(i.drive_21d||0),x=m?Math.round(100*i.salle_21d/m):50,h=(v,p)=>v.length?v.map(p).join(""):`<p class="muted">Rien pour l'instant.</p>`,M=(()=>{const v=s.goals;if(!v)return"";const p=v.retention||{},_=p.cohort||0,S=p.active_7d||0,y=v.target_pct||33,T=_?Math.round(100*S/_):null,C=_?S===0?`Aucun des ${a(_)} compte${_>1?"s":""} de 15 jours et plus n'a signalé \
ces 7 derniers jours.`:`${a(S)} compte${S>1?"s":""} sur ${a(_)} ${S>1?"ont":"a"} signalé ces 7 derniers jours (comptes de 15 jours et plus).`:"Aucun compte de 15 jours ou plus pour l'instant : revenez dans quelques jours.",P=v.lunch||[],j=v.lunch_target||15,z=P.length-1,U=P.length>1?P[z-1]:null,A=Math.max(j,...P.map(G=>G.midi)),I=P.slice(Math.max(0,z-7),z),at=I.length?Math.round(10*I.reduce((G,me)=>G+
me.soir,0)/I.length)/10:0,Re=(G,me)=>me?G?" ok":" ko":"";return`<div class="section-title">🎯 Objectifs</div>
      <div class="adm-goal${Re(T!==null&&T>=y,T!==null)}">
        <div class="adm-goal-top"><strong>${T===null?"—":`${T} %`}</strong><span>Fidélité</span></div>
        <p>${C}</p>
        <small>Objectif : au moins 1 sur 3 (${y} %)${_?` · ${a(p.reported_ever)} ${p.reported_ever>1?"ont":"a"} déjà signalé au moins une fois`:""} · ton compte n'est pas compté</small>
      </div>
      <div class="adm-goal${Re(U&&U.midi>=j,!!U)}">
        <div class="adm-goal-top"><strong>${U?a(U.midi):"—"}</strong><span>Direct à midi, hier</span></div>
        <p>Restos de la zone ${b(v.zone||"")} qui ont reçu un signalement entre 12 h et 14 h.</p>
        <div class="adm-chart adm-chart-goal" data-jours="midi"><div class="adm-target" style="bottom:${(78*j/A).toFixed(1)}px"><span>${j}</span></div>${P.map((G,me)=>`<div class="adm-bar${me===z?" today":""}" style="height:${Math.round(100*G.midi/A)}%" title="${G.day} : ${G.midi}">${G.midi&&G.midi===Math.max(...P.map(it=>it.midi))?`<b>${G.midi}</b>`:""}</div>`).join("")}</div>
        <div class="adm-axis"><span>il y a 2 semaines</span><span>aujourd'hui</span></div>
        <div class="adm-jour" id="adm-jour-midi" aria-live="polite"></div>
        <small>Objectif : ${j} restos chaque midi · le soir (19 h-21 h) : ${String(at).replace(".",",")} resto${at>1?"s":""} en moyenne sur 7 jours</small>
      </div>`})();R("dashboard",`${e(`Mis à jour à ${new Date(s.generated_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"})}`)}
    <div class="adm-kpis">
      <div class="adm-kpi"><strong>${a(n.total)}</strong><span>comptes</span>${l(n.today,"aujourd'hui")}</div>
      <div class="adm-kpi"><strong>${a(n.active_7d)}</strong><span>actifs sur 7 jours</span><em class="zero">${a(n.with_report)} ${n.with_report>1?"ont":"a"} déjà signalé</em></div>
      <div class="adm-kpi"><strong>${a(i.total)}</strong><span>signalements</span>${l(i.today,"aujourd'hui")}</div>
      <div class="adm-kpi" id="adm-goto-fb" role="button" tabindex="0" style="cursor:pointer"><strong>${a(s.feedback.total)}</strong><span>avis reçus ›</span>${s.feedback.to_answer?`<em>${a(s.feedback.to_answer)} sans réponse</em>`:l(s.feedback.week,"sur 7 jours")}</div>
    </div>
    ${M}
    <div class="section-title">📍 Restos signalés aujourd'hui${(s.today_restos||[]).length?` (${(s.today_restos||[]).length})`:""}</div>
    ${(s.today_restos||[]).length?s.today_restos.map(v=>`<div class="adm-row adm-resto"><span><i style="background:${{calme:"#22C55E",modere:"#EAB308",frequente:"#F97316",tres_frequente:"#EF4444"}[v.last_level]||"#9CA3AF"}"></i>${b(v.name)}<small>${b(v.city||"")} · dernier à ${new Date(v.last_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ")}</small></span><b>${a(v.n)} <em>(Drive ${a(v.drive)})</em></b></div>`).join(""):`<div class="adm-row"><span>Aucun signalement pour l'instant aujourd'hui.</span></div>`}
    ${d("reports","📍 Signalements par jour")}
    ${d("signups","🙋 Nouveaux comptes par jour")}
    <div class="section-title">Salle ou drive (3 semaines)</div>
    <div class="adm-split"><div style="width:${x}%;background:#14B8A6"></div><div style="width:${100-x}%;background:#0B1F3A"></div></div>
    <div class="adm-axis"><span>🪑 Salle ${a(i.salle_21d)}</span><span>🚗 Drive ${a(i.drive_21d)}</span></div>
    <div class="section-title">🏙️ Villes (3 semaines)</div>
    ${h(s.cities,v=>`<div class="adm-row"><span>${b(v.city)}</span><b>${a(v.n)}</b></div>`)}
    <div class="section-title">🏅 Les plus actifs (3 semaines)</div>
    ${h(s.top,(v,p)=>`<div class="adm-row"><span>${p+1}. ${b(v.pseudo)}</span><b>${a(v.n)}</b></div>`)}
    <div class="section-title" id="adm-fb-title">💬 Derniers avis${s.feedback.to_answer?` (${a(s.feedback.to_answer)} sans réponse)`:""}</div>
    ${h(s.feedback.last,v=>`<div class="adm-fb"><small>${b(v.pseudo)} · ${r(v.created_at)}${v.context?` · ${b(v.context)}`:""}</small>${b(v.message)}
      ${v.reply?`<div class="adm-reply"><small>Ta réponse · ${r(v.replied_at)} · ${v.reply_read_at?"lue ✓":"pas encore lue"}</small>${b(v.reply)}</div>`:""}
      ${v.can_reply?`<button type="button" class="adm-answer" data-fb="${v.id}">${v.reply?"Modifier ma réponse":"Répondre"}</button>`:v.can_reply===!1?'<small class="adm-noreply">Envoyé sans compte : pas de réponse possible.</small>':""}</div>`)}
    <div class="section-title">⚠️ Erreurs de l'appli (24 h)</div>
    <p class="muted" style="margin:0 0 6px">${s.errors.rows_24h?`${a(s.errors.rows_24h)} erreur${s.errors.rows_24h>1?"s différentes":""}, ${a(s.errors.hits_24h)} fois en tout.`:"Aucune erreur ces dernières 24 h ✅"}</p>
    ${s.errors.rows_24h?h(s.errors.last,v=>`<div class="adm-fb"><small>${r(v.created_at)} · ${b(v.screen||"?")} · v${b(v.app_version||"?")} · ×${a(v.hits)}</small>${b(v.message)}</div>`):""}
    <div class="section-title">En plus</div>
    <div class="adm-row"><span>🚀 Badges Pionnier donnés</span><b>${a(n.testeur_badges)} / 100</b></div>
    <div class="adm-row"><span>🤝 Comptes venus par parrainage</span><b>${a(n.referred)}</b></div>
    <div class="adm-row"><span>🔔 Comptes avec les alertes activées</span><b>${a(n.push_users)}</b></div>
    <div class="adm-row"><span>🔔 Alertes « c'est calme » envoyées (7 jours)</span><b>${a(s.push.sent_7d)}</b></div>
    <div class="adm-row"><span>⭐ Favoris enregistrés</span><b>${a(n.favorites)}</b></div>
    <button class="btn btn-ghost" id="btn-dash-refresh" style="margin-top:14px">🔄 Actualiser</button>`),t(),g(),o("#adm-goto-fb").onclick=()=>o("#adm-fb-title").scrollIntoView({block:"start",behavior:"smooth"}),document.querySelectorAll("#sheet-body .adm-answer").forEach(v=>v.onclick=()=>Ja(s.feedback.last.find(p=>String(p.id)===v.dataset.fb))),o("#btn-dash-refresh").onclick=()=>kt()}function Ci(){
let e=w.get("ydp_device");if(!e||!/^[A-Za-z0-9_-]{16,64}$/.test(e)){const t=new Uint8Array(16);crypto.getRandomValues(t),e=Array.from(t,s=>s.toString(16).padStart(2,"0")).join(""),w.set("ydp_device",e)}return e}async function Vn(e){const t=c.user?.id;if(c.user=e,(!e||e.id!==t)&&(D.badges=null,D.rank={},D.podium=null,D.fav=null),o("#btn-account").classList.toggle("logged",!!e),e&&e.id!==t){const s=!o(
"#welcome").hidden;if(o("#welcome").hidden=!0,ft&&Ae(!1),s&&vs(),w.set("ydp_seen_welcome","1"),w.get("ydp_known_account")||(w.set("ydp_known_account","1"),Date.now()-new Date(e.created_at||0).getTime()<10*6e4&&O("compte-cree")),$.registerDevice(Ci()),setTimeout(Ni,4e3),setTimeout(()=>{H.load().catch(()=>{}),Cn()},2500),es=0,setTimeout(un,3e3),await Promise.all([we(),$i()]),Ke&&c.profile&&c.profile.
pseudo!==Ke&&E(`Pseudo « ${Ke} » déjà pris : tu peux le changer dans Réglages.`,4500),Ke=null,gi(),bi(c.profile?.pseudo)){setTimeout(vi,600);return}if(c.sheetView==="auth"){const n=yt;yt=null,n?n():$e()?Ln("compte"):(E(`Bienvenue ${c.profile?.pseudo||""} 👋`),F())}}e||(c.profile=null,c.favorites.clear())}const Un=["Venu pour manger, pas pour poireauter.","Le parking, c'est pas un camping.",
"J'ai une pause déjeuner, pas un congé sabbatique.","Pas venu pour camper au drive.","Pas besoin de poser un RTT pour un burger."],Pi=()=>document.documentElement.classList.toggle("on-welcome",!o("#welcome").hidden);new MutationObserver(Pi).observe(o("#welcome"),{attributes:!0,attributeFilter:["hidden"]});function Gn(){const e=o("#welcome");e.hidden=!1,qs(e),w.get(de)&&!document.querySelector(".\
invite-note")&&o(".welcome-actions").insertAdjacentHTML("beforebegin",`<p class="invite-note">🎉 Un ami t'a invité : crée ton compte, ton 1er signalement vous rapporte des points à tous les deux.</p>`);let t=0;const s=o("#slogan"),n=setInterval(()=>{if(e.hidden){clearInterval(n);return}s.style.opacity=0,setTimeout(()=>{t=(t+1)%Un.length,s.textContent=Un[t],s.style.opacity=1},350)},3500),i=d=>{
$a(e,d?.currentTarget),w.set("ydp_seen_welcome","1"),O("sans-compte"),vs()},a=()=>{Ae(!0),ne()};o("#welcome-skip").onclick=i,e.querySelectorAll("[data-go]").forEach(d=>{d.onclick=d.dataset.go==="carte"?i:a}),w.get("ydp_known_account")&&e.querySelectorAll("#welcome-login, [data-go=compte]").forEach(d=>{d.textContent="Me connecter"}),(w.get("ydp_known_account")||w.get(de))&&(o("#welcome-login").className=
"btn btn-primary",o("#welcome-skip").className="btn btn-ghost-light",o("#welcome-skip").before(o("#welcome-login"))),o("#welcome-login").onclick=a;const l=o("#welcome-have");l&&(l.hidden=!!w.get("ydp_known_account"),l.onclick=()=>{Ae(!0),ne("",null,"login")});const r=new URLSearchParams(location.search);r.has("inscription")?(Ae(!0),ne("",null,"signup")):r.has("connexion")&&(Ae(!0),ne("",null,"logi\
n"))}function Xe(){ie("cards"),setTimeout(zs,2500),lt=!1,Js(),document.body.classList.remove("intro"),re(),setTimeout(Jn,900),setTimeout(Kt()?Di:Ri,900)}const Wn=[{icon:"🗺️",title:"Les couleurs",html:`
    <div class="tuto-levels">
      <span><i style="background:#22C55E"></i>Calme</span>
      <span><i style="background:#EAB308"></i>Un peu de monde</span>
      <span><i style="background:#F97316"></i>Animé</span>
      <span><i style="background:#EF4444"></i>Y'a du peuple !</span>
      <span><i style="background:#9CA3AF"></i>Pas d'info</span>
    </div>
    <p>Chaque fast-food affiche son affluence, salle et drive séparés. Appuie sur une pastille pour voir le détail.</p>`},{icon:"🙋",title:"Signale en quelques secondes",html:`
    <p>Tu es au fast-food ? Ouvre sa fiche et appuie sur <b>« J'y suis : je signale l'affluence »</b>.</p>
    <p>Tu aides ceux qui hésitent à venir, et tu gagnes des points, des badges et des places au classement.</p>
    <p class="tuto-small" data-nologin>La carte se consulte sans compte. Un compte gratuit sert à signaler.</p>`}],ji={icon:"📍",title:"Autorise ta position",html:`
    <p>Elle sert à te montrer les fast-foods autour de toi, et à vérifier que tu es sur place quand tu signales.</p>
    <p><b>On ne l'enregistre pas, on ne te suit pas, et les autres ne la voient jamais.</b></p>
    <p class="tuto-small">Sans elle, tu ne peux pas signaler.</p>`,gps:!0};async function Zn(){try{return(await navigator.permissions.query({name:"geolocation"})).state}catch{return"prompt"}}let fs=!1;async function Jn(){const e=()=>w.get("ydp_tuto")||c.sheetView||document.querySelector(".badge-pop, .tuto-pop");if(fs||e())return;fs=!0;const t=B()?"granted":navigator.geolocation?await Zn():"denied";
if(fs=!1,e())return;w.set("ydp_tuto","1");const s=o("#zone-pick");s&&(s.hidden=!0);const n=t==="prompt"?[...Wn,ji]:Wn;let i=0;const a=document.createElement("div");a.className="badge-pop tuto-pop";const l=()=>{const f=n[i];a.innerHTML=`
      <div class="bp-card tuto-card" role="dialog" aria-label="Comment ça marche">
        <button type="button" class="tuto-skip">${f.gps?"Plus tard":"Passer"}</button>
        <div class="tuto-icon">${f.icon}</div>
        <div class="bp-name">${f.title}</div>
        <div class="tuto-body">${f.html}</div>
        <div class="tuto-dots">${n.map((u,g)=>`<i class="${g===i?"on":""}"></i>`).join("")}</div>
        <button type="button" class="btn btn-primary bp-btn tuto-next">${f.gps?"Autoriser ma position":i<n.length-1?"Suivant":"C'est parti !"}</button>
      </div>`,c.user&&a.querySelector("[data-nologin]")?.remove(),o(".tuto-next",a).onclick=()=>{f.gps?(d(),ue(!0)):i<n.length-1?(i++,l()):(d(),r())},o(".tuto-skip",a).onclick=()=>{d(),f.gps||t!=="prompt"?r():ue(!0)}},r=()=>{t==="granted"?Pe():t==="denied"?ia():!B()&&!Te()&&It()},d=()=>{a.classList.remove("show"),a.classList.add("hide"),setTimeout(()=>a.remove(),260)};l(),document.body.appendChild(
a),requestAnimationFrame(()=>a.classList.add("show"))}const _t=[['[data-tab="profil"]',"Mon profil","Ton niveau, tes points et tes signalements. Plus bas : comment gagner des points et inviter des amis."],['[data-tab="badges"]',"Badges","Les badges gagnés, et ce qu'il faut faire pour avoir les autres. Touche un badge pour le voir en couleur."],['[data-tab="classement"]',"Classement","Ta place ce \
mois-ci, depuis le début et entre amis."],['[data-tab="favoris"]',"Favoris","Tes restos préférés. Touche l'étoile sur la fiche d'un resto pour l'ajouter ici."],["#btn-custom","Ton image et ta bannière","Change-les ici, ou en touchant ton image. D'autres se débloquent avec les niveaux et les badges."],["#btn-settings","Réglages","Ton pseudo, les alertes quand un favori est calme, et l'endro\
it pour donner ton avis."]];function Yn(){if(w.get("ydp_visite")||!c.user||c.sheetView!=="account"||o("#sheet").hidden||document.querySelector(".visite")||!o("#btn-avatar"))return;if(document.querySelector(".badge-pop")){setTimeout(Yn,900);return}w.set("ydp_visite","1");const e=document.createElement("div");e.className="visite tuto-pop",e.innerHTML='<div class="vi-trou"></div><div class="vi-bulle"\
 role="dialog" aria-live="polite"></div>',document.body.appendChild(e);let t=0;const s=()=>{const a=o(`#sheet-body ${_t[t][0]}`);if(!a){n();return}o("#sheet-body").scrollTop=0,a.scrollIntoView({block:"nearest",inline:"center"});const l=a.getBoundingClientRect(),r=o(".vi-trou",e),d=o(".vi-bulle",e);Object.assign(r.style,{left:`${l.left-5}px`,top:`${l.top-5}px`,width:`${l.width+10}px`,height:`${l.height+
10}px`}),d.style.top=`${l.bottom+20}px`,d.style.setProperty("--x",`${l.left+l.width/2-d.getBoundingClientRect().left}px`)},n=()=>{removeEventListener("resize",s),e.remove()},i=()=>{const[,a,l]=_t[t],r=t===_t.length-1;o(".vi-bulle",e).innerHTML=`<b>${a}</b><p>${l}</p>
      <div class="tuto-dots">${_t.map((d,f)=>`<i class="${f===t?"on":""}"></i>`).join("")}</div>
      <div class="vi-bas">${r?"":'<button type="button" class="btn btn-ghost">Passer</button>'}<button type="button" class="btn btn-primary">${r?"C'est compris":"Suivant"}</button></div>`,o(".btn-primary",e).onclick=()=>{r?n():(t++,i())},r||(o(".btn-ghost",e).onclick=n),s()};i(),addEventListener("resize",s)}const xt={center:[4.2,46.2],zoom:4.8};let Y=!1;function bs(e){const t=111320*Math.cos(e.lat*
Math.PI/180),s=[];for(const l of c.establishments.values()){const r=(l.lng-e.lng)*t,d=(l.lat-e.lat)*111320;s.push(r*r+d*d)}if(!s.length)return 13.5;s.sort((l,r)=>l-r);const n=Math.sqrt(s[Math.min(2,s.length-1)])*1.15,i=Math.max(120,Math.min(innerWidth,innerHeight-280)/2),a=Math.log2(78271.5*Math.cos(e.lat*Math.PI/180)*i/Math.max(n,1));return Math.max(10.5,Math.min(13.5,a))}let Kn=0;function Xn(e,t){
const s=++Kn,n=Date.now()+1500,i=e?B()?bs(e):e.zoom:0,a=e?[i-6,i-4,i-2,i].filter(u=>u>5.5).map(u=>({center:[e.lng,e.lat],zoom:u})):[];a.unshift(xt),a.push(xt);let l=null,r=!1;k.on("render",d);function d(){r=!0}const f=setInterval(()=>{if(s!==Kn){clearInterval(f),k.off("render",d);return}const u=Date.now()>n||pe;!u&&(!k.isStyleLoaded()||l&&!(r&&k.areTilesLoaded()))||(l=u?xt:a.shift(),l&&!pe&&(r=!1,
k.jumpTo(l)),!(l&&!u)&&(clearInterval(f),k.off("render",d),t()))},30)}function vs(){if(Y)return;Y=!0,w.get("ydp_tuto")&&Pe();const e=()=>{if(pe){s();return}const a=B(),l=()=>{qe(),setTimeout(s,380)};if(t&&(!a||be(a.lat,a.lng,t.lat,t.lng)<5e3)){t.pret?l():t.suite=l;return}Xn(a||Te(),l)},t=!pe&&!B()&&Te();t&&Xn(t,()=>{t.pret=!0,t.suite?.()});const s=()=>{let a=0;const l=Date.now(),r=setInterval(()=>{
a=!k.isMoving()&&k.getZoom()>=8&&Date.now()-l>800?a+1:0,(a>=2||Date.now()-l>7e3)&&(clearInterval(r),Xe())},200),d=B();if(ie("fly"),lt=!0,Ne=!0,d)Qe=!1,k.flyTo({center:[d.lng,d.lat],zoom:bs(d),duration:k.getZoom()>8?1300:1900,curve:1.42,essential:!0});else if(c.establishments.size){const f=Te();f?k.flyTo({center:[f.lng,f.lat],zoom:f.zoom,duration:1800,curve:1.42,essential:!0}):(k.fitBounds(Aa,{padding:{
top:80,bottom:190,left:20,right:20},duration:1600}),w.get("ydp_tuto")&&setTimeout(It,1800),setTimeout(Xe,1800))}else Xe()},n=()=>c.establishments.size>0;if(B()&&n()){e();return}!n()&&pe&&E("Chargement des fast-foods…",4e3);const i=a=>{const l=Date.now(),r=setInterval(()=>{const d=Date.now()-l;(B()||d>a)&&(n()||d>2e4)&&(clearInterval(r),e())},150)};navigator.permissions?.query?navigator.permissions.
query({name:"geolocation"}).then(a=>i(a.state==="granted"?3500:900)).catch(()=>i(900)):i(900)}let Qe=!0,gs=null;function hs(e){c.gps={lat:e.coords.latitude,lng:e.coords.longitude,accuracy:e.coords.accuracy,t:Date.now()}}function Pe(e=!1){if(navigator.geolocation){if(gs!==null){if(!e)return;navigator.geolocation.clearWatch(gs)}navigator.geolocation.getCurrentPosition(t=>{c.gps||(hs(t),ie("gps"),pt(
c.gps.lat,c.gps.lng),Oe())},()=>{},{enableHighAccuracy:!1,maximumAge:6e5,timeout:4e3}),gs=navigator.geolocation.watchPosition(t=>{const s=!c.gps;hs(t),ht&&ht(),s&&pt(c.gps.lat,c.gps.lng),Oe(),ea(),Qe&&c.sheetView==="detail"&&c.selectedId&&K(c.selectedId),Qe&&!ve()&&Y&&(Qe=!1,k.flyTo({center:[c.gps.lng,c.gps.lat],zoom:13}))},()=>{},{enableHighAccuracy:!0,maximumAge:1e3,timeout:2e4})}}const qi=80,je=()=>new Date().
toLocaleDateString("fr-CA",{timeZone:"Europe/Paris"});let Qn=0;function ea(){if(!Y||c.sheetView||document.querySelector("#nudge, .tuto-pop, .badge-pop"))return;const e=B();if(!e||e.accuracy&&e.accuracy>80||w.get("ydp_nudge_day")===je()||Ee||Date.now()-Qn<1e4)return;Qn=Date.now();let t=null;const s=.002,n=.003;if(c.establishments.forEach(l=>{if(Math.abs(l.lat-e.lat)>s||Math.abs(l.lng-e.lng)>n)return;
const r=be(e.lat,e.lng,l.lat,l.lng);r>qi||t&&r>=t.d||ce(l)?.open===!1&&!vt(l)||(t={e:l,d:r})}),!t)return;w.set("ydp_nudge_day",je());const i=document.createElement("div");i.id="nudge",i.className="nudge",i.innerHTML=`<div class="nudge-t"><b>📍 Tu es chez ${b(t.e.name)}</b><span>Y'a du peuple ?</span></div>
    <button class="btn btn-primary" id="nudge-go">Signaler</button>
    <button class="nudge-x" id="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(i);const a=()=>i.remove();o("#nudge-x").onclick=a,o("#nudge-go").onclick=()=>{a(),Ye(t.e.id)},setTimeout(a,2e4)}setInterval(ea,15e3);const et={id:"voir-badges",texte:"Dans ton profil, touche un badge pour le voir en couleur",fin:"2027-01-20"};w.get("ydp_tuto")||w.set("ydp_nouveau",et.id);function Ri(){
if(N||w.get("ydp_nouveau")===et.id||je()>et.fin||c.sheetView||tt())return;w.set("ydp_nouveau",et.id);const e=document.createElement("div");e.id="nudge",e.className="nudge nouveau",e.innerHTML=`<div class="nudge-t"><b>Nouveau</b><span>${b(et.texte)}</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),o(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),8e3)}function Di(){if(c.sheetView||document.getElementById("nudge"))return;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🕒 Jour de fête</b><span>Horaires à vérifier avant de partir<\
/span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),o(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),12e3)}let ys=!1;const tt=()=>!!document.querySelector("#nudge, .badge-pop, .tuto-pop")||!o("#zone-pick")?.hidden||!w.get("ydp_tuto")&&!ys;let ta=!1;function Ii(){if(ta||!c.user||N||!Y||c.sheetView||document.hidden||!ss()||tt())return;const e=+w.
get("ydp_short_n")||0;if(e>=3||Date.now()-(+w.get("ydp_short_t")||0)<10*864e5)return;ta=!0,w.set("ydp_short_n",String(e+1)),w.set("ydp_short_t",String(Date.now()));const t=document.createElement("div");t.id="nudge",t.className="nudge",t.innerHTML=`<div class="nudge-t"><b>📲 Ajoute un raccourci</b><span>Pour retrouver la carte au resto</span></div>
    <button class="btn btn-primary" id="short-go">Ajouter</button>
    <button class="nudge-x" id="short-x" aria-label="Fermer">✕</button>`,document.body.appendChild(t),o("#short-x").onclick=()=>t.remove(),o("#short-go").onclick=()=>{t.remove(),ns()}}let sa=!1;function zi(){if(sa||c.user||!Y||c.sheetView||N||tt()||Date.now()-(+w.get("ydp_join_x")||0)<3*864e5)return;sa=!0;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div cl\
ass="nudge-t"><b>Crée ton compte</b><span>Gratuit, en 10 secondes</span></div>
    <button class="btn btn-primary" id="join-go">C'est parti</button>
    <button class="nudge-x" id="join-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),o("#join-x").onclick=()=>{w.set("ydp_join_x",String(Date.now())),e.remove()},o("#join-go").onclick=()=>{e.remove(),ne("",null,"signup")},O("bandeau-compte")}setTimeout(()=>{const e=()=>{zi(),Oi(),Vi(),Ii()};e(),setInterval(e,8e3)},12e3);const St=()=>"serviceWorker"in navigator&&"PushManager"in window&&
"Notification"in window;function Bi(e){const t="=".repeat((4-e.length%4)%4),s=atob((e+t).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...s].map(n=>n.charCodeAt(0)))}async function Tt(){const e=await navigator.serviceWorker.getRegistration();return e?e.pushManager.getSubscription():null}function Hi(){return c.user?St()?`<div class="set-card" id="push-card">
    <div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Notifications</div><div class="s" id="push-sub">Une notif quand un de tes restos favoris est calme (3 par jour au maximum), et un rappel le samedi midi si tu n'as rien signalé dans la semaine.</div></div></div>
    <button type="button" class="btn btn-primary" id="btn-push" disabled>…</button>
    <button type="button" class="btn btn-ghost" id="btn-rappel" hidden style="margin-top:8px"></button>
    <button type="button" class="btn btn-ghost" id="btn-push-test" hidden style="margin-top:8px">📳 M'envoyer une notification test</button>
  </div>`:se()&&!fn()?`<div class="set-card"><div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Notifications</div><div class="s">Pour les recevoir sur iPhone, ajoute d'abord le raccourci sur ton écran d'accueil.</div></div></div></div>`:"":""}async function na(){const e=await $.pushPublicKey();if(!e)throw new Error("Alertes pas encore disponibles, réessaie p\
lus tard.");const t=await navigator.serviceWorker.ready,s={userVisibleOnly:!0,applicationServerKey:Bi(e)};let n=await t.pushManager.getSubscription();if(!n)try{n=await t.pushManager.subscribe(s)}catch(a){await new Promise(l=>setTimeout(l,1500)),n=await t.pushManager.subscribe(s).catch(()=>{throw a})}const i=await $.savePushSubscription(n.toJSON());if(i&&i.ok===!1)throw new Error("Impossible d'acti\
ver les alertes.");w.set("ydp_push_on","1")}async function $s(){try{if(await Notification.requestPermission()!=="granted"){E("Notifications refusées");return}await na(),E("Alertes activées 🔔")}catch(e){const t=String(e?.message||"");E(/push service|registration failed|AbortError/i.test(t)||e?.name==="AbortError"?`Ton téléphone n'arrive pas à joindre le service de notifications ${se()?"d'Ap\
ple":"de Google"}. Redémarre-le, puis réessaie.`:t||"Impossible d'activer les alertes.",6e3)}}async function Ni(){try{if(N||!c.user||!St()||Notification.permission!=="granted")return;(w.get("ydp_push_on")||await Tt())&&await na()}catch{}}let aa=!1;function Oi(){if(aa||N||!c.user||!Y||c.sheetView||tt()||!w.get("ydp_push_on")||!St()||Notification.permission!=="default"||Date.now()-(+w.get("ydp_pus\
h_lost_t")||0)<7*864e5)return;aa=!0,w.set("ydp_push_lost_t",String(Date.now()));const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🔕 Tes alertes se sont coupées</b><span>L'autorisation a sauté</span></div>
    <button class="btn btn-primary" id="push-go">Réactiver</button>
    <button class="nudge-x" id="push-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),o("#push-x").onclick=()=>e.remove(),o("#push-go").onclick=()=>{e.remove(),$s()}}let ws="compte";function Vi(){if(N||!c.user||!Y||c.sheetView||document.hidden||tt()||!St()||Notification.permission!=="default"||w.get("ydp_push_on"))return;const e=w.get("ydp_push_ask_compte")?ws:"compte";if(w.get(`y\
dp_push_ask_${e}`)||w.get("ydp_push_ask_day")===je())return;w.set(`ydp_push_ask_${e}`,"1"),w.set("ydp_push_ask_day",je());const t=document.createElement("div");t.className="badge-pop tuto-pop",t.innerHTML=`
    <div class="bp-card tuto-card" role="dialog" aria-label="Activer les notifications">
      <button type="button" class="tuto-skip">Plus tard</button>
      <div class="tuto-icon">🔔</div>
      <div class="bp-name">On te prévient ?</div>
      <div class="tuto-body">
        <p>${e==="favori"?"Une notif quand ton resto favori est calme (3 par jour au maximum).":"Une notif quand un de tes restos favoris est calme (3 par jour au maximum)."}</p>
        <p>Et un petit rappel le samedi midi, si tu n'as rien signalé dans la semaine.</p>
        <p class="tuto-small">Tu peux tout couper dans Profil › Réglages.</p>
      </div>
      <button type="button" class="btn btn-primary bp-btn">Activer les notifications</button>
    </div>`,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("show"));const s=()=>{t.classList.remove("show"),t.classList.add("hide"),setTimeout(()=>t.remove(),260)};o(".tuto-skip",t).onclick=()=>{s(),O("notifs-plus-tard")},o(".bp-btn",t).onclick=async()=>{s(),await $s(),O(Notification.permission==="granted"?"notifs-ok":"notifs-refusees")},O("notifs-proposees")}async function Ui(e){
const t=o("#btn-push",e);if(!t)return;const s=o("#push-sub",e),n=async()=>{const l=Notification.permission,r=l==="granted"?await Tt().catch(()=>null):null;if(l==="denied"){t.hidden=!0,s.textContent="Les notifications sont bloquées pour cette appli : autorise-les dans les réglages du téléphone.";return}t.hidden=!1,t.disabled=!1,t.textContent=r?"Désactiver les alertes":"Activer les alertes",t.className=
r?"btn btn-ghost":"btn btn-primary",t.dataset.on=r?"1":"",a&&(a.hidden=!r),i.hidden=!0,r&&$.mealReminder().then(d=>{i.hidden=!1,i.dataset.on=d?"1":"",i.textContent=d?"Arrêter le rappel du samedi midi":"Remettre le rappel du samedi midi"}).catch(()=>{})},i=o("#btn-rappel",e);i.onclick=async()=>{i.disabled=!0;try{const l=await $.mealReminder(!i.dataset.on);E(l?"Rappel du samedi remis":"Rappel du sa\
medi arrêté"),await n()}catch(l){E(l.message||"Réessaie dans un instant.")}i.disabled=!1};const a=o("#btn-push-test",e);a&&(a.onclick=async()=>{a.disabled=!0;const l=a.textContent;a.textContent="Envoi…";try{const r=await Tt().catch(()=>null);r&&await $.savePushSubscription(r.toJSON()).catch(()=>{});const d=await $.pushTest(r?.endpoint);E(d?.message||(d?.ok?"Notification envoyée":"Envoi impos\
sible"),4500)}catch(r){E(r.message||"Envoi impossible")}a.textContent=l,a.disabled=!1}),t.onclick=async()=>{if(t.disabled=!0,t.dataset.on){w.set("ydp_push_on",null);const l=await Tt().catch(()=>null);l&&(await $.deletePushSubscription(l.endpoint).catch(()=>{}),await l.unsubscribe().catch(()=>{})),E("Alertes désactivées")}else await $s();n()},n()}!N&&"serviceWorker"in navigator&&window.addEventListener(
"load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}));function ks(e){if($e()){Ln("gps");return}const t=navigator.userAgent,s=/iPhone|iPad|iPod/.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,n=window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone,i=e==="off",a=i?s?["Ouvre <b>Réglages</b> du téléphone › <b>Confide\
ntialité et sécurité</b> › <b>Service de localisation</b>.","Active-le, puis descends sur <b>Safari</b> (ou l'appli) › <b>Lorsque l'app est active</b>."]:["Fais glisser le haut de l'écran vers le bas.","Active <b>Localisation</b> (ou <b>Position</b>)."]:s?n?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Choisis <b>Saf\
ari</b> (ou « Sites web Safari ») › <b>Lorsque l'app est active</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Dans Safari, touche <b>aA</b> (ou l'icône à gauche de l'adresse) › <b>Réglages du site web</b>.","<b>Position</b> › <b>Autoriser</b> (ou « Demander »).","Si ça ne marche pas : Réglages du téléphone › Confidentialité › Service de localisation › Safari › <b>Lorsque l'app e\
st active</b>."]:n?["Appui long sur l'icône <b>Y'a du peuple ?</b> › <b>Infos sur l'appli</b>.","<b>Autorisations</b> › <b>Position</b> › <b>Autoriser</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Touche l'icône à gauche de l'adresse (🔒 ou ⚙️) en haut.","<b>Autorisations</b> (ou Paramètres du site) › <b>Position</b> › <b>Autoriser</b>.","Recharge la page."];R("gpshelp",`\

    <div class="sheet-head">
      <div class="grow"><h2>${i?"Active la localisation":"Autorise la localisation"}</h2>
        <div class="sub">${i?"La localisation du téléphone est coupée.":"Elle a été refusée : le navigateur ne peut plus la redemander tout seul."}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <ol class="gps-steps">${a.map(l=>`<li>${l}</li>`).join("")}</ol>
    <div class="hint">Ta position sert à trouver les restos proches et à signaler. On ne l'enregistre pas et les autres ne la voient jamais.</div>
    <button class="btn btn-primary" id="btn-gps-retry" style="width:100%">Réessayer</button>`),o("#btn-close").onclick=F,o("#btn-gps-retry").onclick=()=>{F(),ue()}}function ia(){E("Sans la localisation, tu ne peux pas signaler. Touche ici pour l'activer.",7e3),setTimeout(()=>{!Te()&&!c.sheetView&&!B()&&It()},7200)}function ue(e=!1){if(!navigator.geolocation){E("Ce navigateur ne donne pas la posit\
ion.");return}navigator.geolocation.getCurrentPosition(t=>{hs(t),Qe=!1,e&&(O("position-ok"),pt(c.gps.lat,c.gps.lng)),Oe(),k.flyTo({center:[c.gps.lng,c.gps.lat],zoom:e?bs(c.gps):14}),c.sheetView==="detail"&&c.selectedId&&K(c.selectedId),Pe(!0)},t=>{if(e){O(t.code===1?"position-refusee":"position-introuvable"),ia();return}t.code===1?ks("denied"):t.code===2?ks("off"):E("Position introuvable pour l'in\
stant, réessaie dehors ou dans un instant.")},{enableHighAccuracy:!0,maximumAge:3e4,timeout:15e3})}window.askLocation=ue,o("#toast").addEventListener("click",()=>{o("#toast").dataset.action==="gps"&&(o("#toast").hidden=!0,ue())}),o("#btn-locate").addEventListener("click",()=>{const e=B();e?k.flyTo({center:[e.lng,e.lat],zoom:14}):ue()});function oa(e){const t=o("#offline");t.innerHTML=`<span>📡 ${b(
e)}</span><button type="button">Réessayer</button>`,t.hidden=!1,t.querySelector("button").onclick=()=>location.reload()}window.addEventListener("offline",()=>oa("Pas de connexion internet.")),window.addEventListener("online",()=>{c.establishments.size?(o("#offline").hidden=!0,Ge()):location.reload()});let pe=!1;function qe(){if(pe)return;pe=!0,w.set("ydp_v",bt);const e=document.documentElement;e.
classList.add("boot-out"),setTimeout(()=>e.classList.remove("booting","boot-out"),450)}async function Gi(){N&&(o("#demo-banner").hidden=!1),$.onAuthChange(Vn,An);const e=await $.getUser().catch(()=>null);e&&$.cameFromRecoveryLink()&&setTimeout(An,2500),ie("user"),Vn(e).catch(()=>{}),document.body.classList.add("intro"),k.jumpTo(xt),!e&&!new URLSearchParams(location.search).has("carte")&&(Q.welcome=
!0,Gn(),qe()),setTimeout(qe,6e3);const t=new URLSearchParams(location.search).get("r");try{Ha()?(Q.cached=!0,ie("est"),oe(),t&&!c.establishments.has(t)?await ut().catch(()=>{}):(Date.now()-Qs>Ba||Pt())&&ut().catch(()=>{})):(await ut(),ie("est"))}catch(s){qe(),oa(navigator.onLine===!1?"Pas de connexion internet.":s.message||"Impossible de charger les restaurants.");return}o("#offline").hidden=!0,Oe(),
o("#welcome").hidden&&w.get("ydp_tuto")?Pe():navigator.geolocation&&Zn().then(s=>{s==="granted"&&Pe()});{const s=B()||Te();s&&pt(s.lat,s.lng)}if(t&&c.establishments.has(t))Y=ys=!0,qe(),o("#welcome").hidden=!0,Ne=!0,k.jumpTo({center:[c.establishments.get(t).lng,c.establishments.get(t).lat],zoom:15}),Xe(),Z(t);else if(N&&new URLSearchParams(location.search).has("resto")){Y=!0,qe(),o("#welcome").hidden=
!0,Ne=!0;const s=c.establishments.get("1410c6a8-46d9-4d6c-83f2-c98b8c7a4c42");s&&k.jumpTo({center:[s.lng,s.lat],zoom:13.5}),Xe(),V("reglages").then(()=>setTimeout(()=>o("#sheet-body .set-resto")?.scrollIntoView({block:"start",behavior:"smooth"}),350)).catch(()=>{})}else o("#welcome").hidden&&vs();await Ge(),ie("statuts"),setInterval(()=>{document.hidden||Ge(!0)},De),document.addEventListener("visi\
bilitychange",()=>{document.hidden||(Ge(),un())})}Gi(),window.__ydp={state:c,map:k,openDetail:Z,openReport:Ye,openAccount:ne,openSearch:Sn,openShare:Ze,renderAccount:V,renderAuth:J},(()=>{const e=o("#cards"),t=()=>{const s=e.offsetHeight||140;document.documentElement.style.setProperty("--cards-h",s+"px")};window.ResizeObserver&&new ResizeObserver(t).observe(e),window.addEventListener("resize",t),t()})(),
(()=>{const e=o("#sheet");let t=null,s=0,n=0;const i=l=>!e.classList.contains("full")&&(l.target.closest(".sheet-grip")||l.target.closest(".sheet-head")&&!l.target.closest("button, a, input"));e.addEventListener("touchstart",l=>{i(l)&&(t=l.touches[0].clientY,s=0,n=Date.now(),e.style.transition="none")},{passive:!0}),window.addEventListener("touchmove",l=>{t!==null&&(s=Math.max(0,l.touches[0].clientY-
t),e.style.setProperty("--drag",s+"px"),s>4&&l.preventDefault())},{passive:!1});const a=()=>{if(t===null)return;t=null;const l=s>40&&s/Math.max(1,Date.now()-n)>.5;e.style.transition="transform .2s ease",s>110||l?(e.style.setProperty("--drag",e.offsetHeight+"px"),setTimeout(()=>{F(),e.style.transition="",e.style.setProperty("--drag","0px")},200)):(e.style.setProperty("--drag","0px"),setTimeout(()=>{
e.style.transition=""},200))};window.addEventListener("touchend",a),window.addEventListener("touchcancel",a)})();const st=["#14B8A6","#0B1F3A","#F5A524","#22C55E","#0D9488","#1E3A5F","#F97316","#EAB308"];function nt(e=0){const t=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Paris"}).slice(0,7).split("-").map(Number);return new Date(Date.UTC(t[0],t[1]-1+e,1)).toISOString().slice(0,10)}const ra=e=>{
const t=new Date(`${e}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return t.charAt(0).toUpperCase()+t.slice(1)};function Lt(e){const t=Math.floor(4294967295/e)*e,s=new Uint32Array(1);do crypto.getRandomValues(s);while(s[0]>=t);return s[0]%e}function Wi(){const e=window.AudioContext||window.webkitAudioContext;if(!e)return{tick(){},win(){},muted:!0};const t=new e,s=t.createGain();
s.gain.value=.9,s.connect(t.destination);const n=(a,l,r,d="triangle",f=.3)=>{const u=t.createOscillator(),g=t.createGain();u.type=d,u.frequency.setValueAtTime(a,l),g.gain.setValueAtTime(1e-4,l),g.gain.exponentialRampToValueAtTime(f,l+.01),g.gain.exponentialRampToValueAtTime(1e-4,l+r),u.connect(g),g.connect(s),u.start(l),u.stop(l+r+.05)};let i=0;return{muted:!1,resume(){t.state==="suspended"&&t.resume()},
tick(){if(this.muted)return;const a=t.currentTime;a-i<.035||(i=a,n(1800,a,.035,"square",.12),n(900,a,.05,"triangle",.1))},win(){if(this.muted)return;const a=t.currentTime+.05;[[523,0],[659,.12],[784,.24],[1047,.36]].forEach(([l,r])=>n(l,a+r,.22,"triangle",.28)),[523,659,784,1047].forEach(l=>n(l,a+.52,1.1,"triangle",.18)),[1568,2093].forEach((l,r)=>n(l,a+.56+r*.1,.5,"sine",.08))}}}async function la(e=nt(
-1)){F(),document.getElementById("wheel")?.remove();const t=e<nt(0),s=document.createElement("div");s.id="wheel",s.innerHTML=`<button class="wh-x" aria-label="Fermer">✕</button><button class="wh-snd" aria-label="Son">🔊</button>
    <div class="wh-head"><img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><div class="wh-t">Tirage au sort</div><div class="wh-m">${ra(e)}${t?"":" · essai"}</div></div>
    <div class="wh-stage"><div class="wh-ptr"></div><canvas width="900" height="900"></canvas><div class="wh-hub"></div></div>
    <div class="wh-now">⏳</div>
    <div class="wh-info"></div>
    <div class="wh-actions"><button class="btn btn-dark wh-go" disabled>Lancer la roue 🎡</button>
      <div class="wh-tabs"><button data-m="${nt(-1)}" class="${t?"on":""}">${ra(nt(-1))}</button><button data-m="${nt(0)}" class="${t?"":"on"}">Essai (mois en cours)</button></div></div>
    <div class="wh-win" hidden></div>`,document.body.appendChild(s);const n=y=>s.querySelector(y),i=Wi();i.muted=w.get("ydp_wheel_mute")==="1",n(".wh-snd").textContent=i.muted?"🔇":"🔊",n(".wh-snd").onclick=()=>{i.muted=!i.muted,w.set("ydp_wheel_mute",i.muted?"1":null),n(".wh-snd").textContent=i.muted?"🔇":"🔊"},n(".wh-x").onclick=()=>s.remove(),s.querySelectorAll(".wh-tabs button").forEach(
y=>{y.onclick=()=>{s.classList.contains("spinning")||la(y.dataset.m)}});let a;try{a=await $.drawWheel(e)}catch(y){n(".wh-now").textContent=y.message;return}if(!a?.ok){n(".wh-now").textContent=a?.message||"Indisponible.";return}const l=(a.entries||[]).filter(y=>y.tickets>0),r=l.reduce((y,T)=>y+T.tickets,0),d=(y,T)=>`${y.toLocaleString("fr-FR")} ${T}${y>1?"s":""}`;if(n(".wh-info").textContent=`${d(l.
length,"participant")} · ${d(r,"ticket")}`,!l.length){n(".wh-now").textContent="Personne sur la roue pour ce mois-ci.";return}let f=0;const u=l.map((y,T)=>{const C=f;return f+=y.tickets/r*2*Math.PI,{...y,a0:C,a1:f,color:st[T%st.length]}});u.length>1&&u[u.length-1].color===u[0].color&&(u[u.length-1].color=st[u.length%st.length===0?1:u.length%st.length]);const g=n("canvas"),m=g.getContext("2d"),x=440,
h=450;let M=0;const v=()=>{m.clearRect(0,0,900,900),m.save(),m.translate(h,h),m.rotate(M),u.forEach(y=>{m.beginPath(),m.moveTo(0,0),m.arc(0,0,x,y.a0-Math.PI/2,y.a1-Math.PI/2),m.closePath(),m.fillStyle=y.color,m.fill(),u.length>1&&(m.strokeStyle="#fff",m.lineWidth=4,m.stroke());const T=y.a1-y.a0;if(T>.13){m.save(),m.rotate((y.a0+y.a1)/2-Math.PI/2);const C=Math.max(22,Math.min(44,T*150));m.font=`800\
 ${C}px Inter, system-ui, sans-serif`,m.fillStyle=["#F5A524","#22C55E","#EAB308"].includes(y.color)?"#0B1F3A":"#fff",m.textAlign="right",m.textBaseline="middle";let P=y.pseudo;for(;m.measureText(P).width>x-120&&P.length>3;)P=`${P.slice(0,-2)}…`;m.fillText(P,x-26,0),m.restore()}}),m.restore(),m.beginPath(),m.arc(h,h,x,0,2*Math.PI),m.lineWidth=10,m.strokeStyle="#fff",m.stroke()},p=()=>{const y=(-M%
(2*Math.PI)+2*Math.PI)%(2*Math.PI);return u.find(T=>y>=T.a0&&y<T.a1)||u[u.length-1]};v(),n(".wh-now").textContent=t&&a.done?"":"Prêt ?";const _=(y,T)=>{const C=Math.round(1e3*y.tickets/r)/10;n(".wh-win").innerHTML=`<div class="bp-confetti">${Array.from({length:18},(P,j)=>`<i style="--i:${j}"></i>`).join("")}</div>
      <div class="wh-win-t">🎉 Bravo</div><div class="wh-win-p">${b(y.pseudo)}</div>
      <div class="wh-win-s">${d(y.tickets,"ticket")} sur ${r.toLocaleString("fr-FR")} (${String(C).replace(".",",")} % de chances)</div>
      <div class="wh-win-n">${T||""}</div>`,n(".wh-win").hidden=!1};if(t&&a.done){const y=u.find(T=>T.pseudo===a.done.pseudo)||{pseudo:a.done.pseudo,tickets:a.done.tickets};_(y,`Tirage officiel enregistré le ${new Date(a.done.created_at).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}.`),n(".wh-go").textContent="Tirage déjà fait ✅";
return}const S=n(".wh-go");S.disabled=!1,S.onclick=()=>{S.disabled=!0,s.classList.add("spinning"),n(".wh-win").hidden=!0,i.resume();const y=Lt(r);let T=0,C=u[0];for(const fe of u){if(y<T+fe.tickets){C=fe;break}T+=fe.tickets}const P=C.a0+(C.a1-C.a0)*(.15+.7*(Lt(1e3)/1e3)),j=M,z=j-j%(2*Math.PI),U=Math.min(22,6+Math.round(u.length/5))+Lt(3),A=z-P-2*Math.PI*U,I=Math.min(1e4,7e3+u.length*30)+Lt(1200),at=performance.
now();let Re=null,G=Math.floor(M/(Math.PI/16));const me=fe=>1-Math.pow(1-fe,4),it=fe=>{const _s=Math.min(1,(fe-at)/I);M=j+(A-j)*me(_s),v();const Et=p(),xs=Math.floor(M/(Math.PI/16));if(xs!==G&&(G=xs,i.tick()),Et!==Re&&(Re=Et,n(".wh-now").textContent=Et.pseudo),_s<1){requestAnimationFrame(it);return}if(s.classList.remove("spinning"),n(".wh-now").textContent=C.pseudo,i.win(),!t){_(C,"Essai : rien n'\
est enregistré."),S.disabled=!1,S.textContent="Relancer (essai) 🎡";return}_(C,"Enregistrement…"),$.saveDraw(e,C.pseudo).then(_e=>{n(".wh-win-n").textContent=_e?.ok?"Tirage officiel enregistré ✅":_e?.message||"Pas enregistré.",S.textContent=_e?.ok?"Tirage déjà fait ✅":"Lancer la roue 🎡",_e?.ok||(S.disabled=!1)}).catch(_e=>{n(".wh-win-n").textContent=_e.message,S.disabled=!1})};requestAnimationFrame(
it)}}["gesturestart","gesturechange"].forEach(e=>document.addEventListener(e,t=>{t.target.closest?.("#map")||t.preventDefault()},{passive:!1}));
