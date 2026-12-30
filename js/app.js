/*! © 2026 Y'a du peuple ? (yadupeuple.fr). Tous droits réservés : copie et réutilisation interdites sans accord écrit. */
import{api as w,DEMO as B}from"./api.js?v=333";import{MAP_STYLE_URL as la,DEFAULT_CENTER as ca,DEFAULT_ZOOM as da,CONTACT_EMAIL as ua,GOOGLE_CLIENT_ID as ks,ROUTE as _s,REFRESH_MS as je}from"./config.js?v=333";import{LEVELS as Tt,LEVEL_INFO as V,WAIT_INFO as tt,NO_INFO as Lt,levelInfo as Et,describeStatus as Y,mainStatus as re,brandShort as xs,theoryLevelAt as pa,parisNow as Ss,distanceM as fe,fmtDistance as se,
ago as Ts,levelFromPercent as ma,gDay as Ls,dayHours as fa,openDuringHour as ba,openState as _e,hoursLines as Es,estimateRoute as As,fmtDuration as Ms}from"./levels.js?v=333";import{airbnbize as va,addShieldImage as ga}from"./mapstyle.js?v=333";import{BRAND_PATHS as ha}from"./brands.js?v=333";import{suggestEmail as Fs}from"./email-check.js?v=333";import{animeAccueil as Cs,fermeAccueil as ya}from"./accueil.js?v=333";
const c={user:null,profile:null,establishments:new Map,markers:new Map,favorites:new Set,selectedId:null,gps:null,sheetView:null,hours:{},driveHours:{}},i=(e,t=document)=>t.querySelector(e),wa=/WebGL context|ResizeObserver loop|^Script error\.?$|Load failed|Failed to fetch|NetworkError|AbortError|The user aborted/i,At=e=>e&&String(e).replace(/#[^\s:)]*/g,"");function Ps(e,t={}){const s=At(String(e||
"").trim());if(!s||wa.test(s))return;let n="?";try{n=dt}catch{}w.logError?.(s,{...t,source:At(t.source),stack:At(t.stack),screen:c.sheetView||(document.getElementById("welcome")?.hidden===!1?"accueil":"carte"),version:n})}window.addEventListener("error",e=>{e.message&&Ps(e.message,{source:(e.filename||"").replace(location.origin,""),line:e.lineno,stack:e.error?.stack})}),window.addEventListener("u\
nhandledrejection",e=>{const t=e.reason;t?.name!=="ApiError"&&(/dispatchToBridge|logLoginFormFocused/.test(t?.stack||"")||Ps(t?.message||String(t),{source:"promise",stack:t?.stack}))});const v=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),k={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{t==null?localStorage.removeItem(
e):localStorage.setItem(e,t)}catch{}}},$a=["a0c88505-a026-42cd-95e1-cad71c0c196c"],Mt=()=>B||$a.includes(c.user?.id);function be(){if(!Mt())return null;const e=k.get("ydp_test_pos");if(!e)return null;const[t,s]=e.split(",").map(n=>Number(n.trim()));return Number.isFinite(t)&&Number.isFinite(s)?{lat:t,lng:s,accuracy:10,test:!0}:null}function I(){return be()||c.gps}let js;function S(e,t=2600){const s=i(
"#toast");s.textContent=e,s.dataset.action=/localisation/i.test(e)?"gps":"",s.style.cursor=s.dataset.action?"pointer":"",s.hidden=!1,clearTimeout(js),js=setTimeout(()=>{s.hidden=!0},t)}const qs={version:8,sources:{},layers:[{id:"fond",type:"background",paint:{"background-color":"#EEF1F4"}}]};function ka(){try{const e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("w\
ebgl"))}catch{return!1}}if(!ka()){document.documentElement.classList.remove("booting");const e=document.createElement("div");e.className="no-webgl",e.innerHTML=`<img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><p><b>La carte ne peut pas s'afficher sur cet appareil.</b></p><p>L'accélération graphique du navigateur est désactivée. Essaie avec Chrome ou Safari à jour, ou active l'accélération ma\
térielle dans les réglages du navigateur.</p>`;const t=i("#welcome");throw!k.get("ydp_known_account")&&!/[?&](carte|r)\b/.test(location.search)?(t.hidden=!1,Cs(t),e.insertAdjacentHTML("beforeend",'<button class="btn btn-dark">Retour</button>'),e.lastChild.onclick=()=>e.remove(),t.querySelectorAll(".btn, [data-go]").forEach(s=>{s.onclick=()=>document.body.appendChild(e)})):document.body.appendChild(
e),new Error("WebGL context indisponible")}const $=new maplibregl.Map({container:"map",style:qs,center:ca,zoom:da,attributionControl:!1,fadeDuration:0,maxTileCacheSize:400,cancelPendingTileRequestsWhileZooming:!1,dragRotate:!1,pitchWithRotate:!1});$.touchZoomRotate.disableRotation(),$.addControl(new maplibregl.AttributionControl({compact:!0}),"top-left");const Ft=()=>document.querySelectorAll(".ma\
plibregl-ctrl-attrib").forEach(e=>e.classList.remove("maplibregl-compact-show")),K={t:{},sw:!!navigator.serviceWorker?.controller,cached:!1,welcome:!1,saved:!1},ne=e=>{K.t[e]==null&&(K.t[e]=Math.round(performance.now()))};function Rs(){if(!K.saved){K.saved=!0;try{const e=JSON.parse(localStorage.getItem("ydp_perf")||"[]");e.unshift({d:Date.now(),t:K.t,sw:K.sw,cached:K.cached,welcome:K.welcome,demo:B,
net:navigator.connection?.effectiveType||""}),localStorage.setItem("ydp_perf",JSON.stringify(e.slice(0,12)))}catch{}}}setTimeout(Rs,12e3),$.on("load",()=>{ne("style"),Ft()}),$.once("idle",()=>ne("idle")),$.on("styledata",Ft),$.on("movestart",Ft),$.on("styleimagemissing",e=>{e.id==="ydp-shield"&&ga($)}),B&&new URLSearchParams(location.search).has("nomap")||$.setStyle(la,{transformStyle:va});let Ds=!1;
$.on("error",e=>{!Ds&&!$.isStyleLoaded()&&(Ds=!0,console.warn("Fond de carte indisponible",e?.error),$.setStyle(qs))});const Ct=new Map,qe=e=>Ct.get(e)||null;async function Is(){try{const e=await w.partners();Ct.clear();for(const t of e||[])Ct.set(t.id,t)}catch{}}function zs(e){const t=new Date(e),s=new Date,n=t.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," h ");return t.
toDateString()===s.toDateString()?`jusqu'à ${n}`:`jusqu'au ${t.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`}function _a(e){const t=qe(e.id);if(!t)return"";const s=t.offer;return`<div class="partner-box">
    <div class="pb-head"><span class="pb-badge">⭐ Partenaire${t.founder?" fondateur":""}</span>${t.tagline?`<span class="pb-tag">${v(t.tagline)}</span>`:""}</div>
    ${s?`<div class="offer"><div class="offer-t">🎁 ${v(s.title)}</div>${s.details?`<div class="offer-d">${v(s.details)}</div>`:""}<div class="offer-e">${s.only_when_calm?"Offre heures creuses · ":""}${zs(s.ends_at)}</div></div>`:""}
    ${t.link_url||t.phone?`<div class="pb-actions">
      ${t.link_url?`<a class="btn btn-dark" data-ptrack href="${v(t.link_url)}" target="_blank" rel="noopener">${v(t.link_label||"Voir le site")}</a>`:""}
      ${t.phone?`<a class="btn btn-ghost" data-ptrack href="tel:${v(t.phone.replace(/\s/g,""))}">📞 Appeler</a>`:""}
    </div>`:""}
  </div>`}const xa=["McDonald's","Burger King","KFC","Quick","Subway","O'Tacos","Starbucks","Five Guys","Popeyes","Chamas Tacos","Chicken Street","Bioburger"],Sa=[["calme",V.calme],["modere",V.modere],["frequente",V.frequente],["tres_frequente",V.tres_frequente]],x=(()=>{try{const e=JSON.parse(k.get("ydp_filters")||"{}");return{brands:new Set(e.brands||[]),levels:new Set((e.levels||[]).filter(t=>t!==
"aucune")),open:!!e.open,drive:!!e.drive,highway:!!e.highway}}catch{return{brands:new Set,levels:new Set,open:!1,drive:!1,highway:!1}}})(),Pt=()=>x.brands.size>0||x.levels.size>0||x.open||x.drive||x.highway,Bs=()=>{x.brands.clear(),x.levels.clear(),x.open=x.drive=x.highway=!1};function jt(){k.set("ydp_filters",JSON.stringify({brands:[...x.brands],levels:[...x.levels],open:x.open,drive:x.drive,highway:x.
highway}));const e=x.brands.size+x.levels.size+(x.open?1:0)+(x.drive?1:0)+(x.highway?1:0),t=i("#filter-badge");t&&(t.hidden=!e,t.textContent=e),i("#btn-filter")?.classList.toggle("on",e>0)}const xe=e=>!!(e.has_drive&&c.driveHours?.[e.id]),Re=(e,t)=>_e(t==="drive"&&xe(e)?c.driveHours[e.id]:c.hours?.[e.id]),Hs=e=>e.brand==="McDonald's"&&e.has_dine_in&&xe(e)&&JSON.stringify(c.hours?.[e.id])===JSON.stringify(
c.driveHours[e.id])&&c.driveHours[e.id].some(t=>t.some(([,s])=>s>1320)),De=e=>{if(!Hs(e)||!_e(c.hours[e.id])?.open)return!1;const{h:t}=Ss();return t>=22||t<7};function le(e){const t=_e(c.hours?.[e.id]);if(!xe(e))return t;const s=Re(e,"drive");return e.has_dine_in?De(e)&&s?.open?{...s,by:"drive"}:!t?.open&&s?.open?{...s,by:"drive"}:t:s}function Ta(e){const t=le(e);return t&&!t.open?"aucune":Y(re(e)).
level||"aucune"}const La=e=>!!(x.drive?Re(e,"drive"):le(e))?.open;function Ie(e){return!(x.brands.size&&!x.brands.has(e.brand)||x.drive&&!e.has_drive||x.highway&&!e.on_highway||x.open&&!La(e)||x.levels.size&&!x.levels.has(Ta(e)))}const Ea=[[-5.2,41.3],[9.6,51.1]];function Se(){try{return JSON.parse(localStorage.getItem("ydp_view")||"null")}catch{return null}}function Aa(){if($.getZoom()<9||!ue)return;
const e=$.getCenter();try{localStorage.setItem("ydp_view",JSON.stringify({lng:+e.lng.toFixed(4),lat:+e.lat.toFixed(4),zoom:+$.getZoom().toFixed(1)}))}catch{}}function qt(){const e=i("#zone-pick");e.innerHTML='<span>Tous les fast-foods de France sont là.</span><button type="button" data-find="1">🔍 Ma ville</button><button type="button" class="zp-x" aria-label="Fermer">✕</button>',e.hidden=!1,
e.querySelector("[data-find]").onclick=()=>{e.hidden=!0,i("#btn-search").click()},e.querySelector(".zp-x").onclick=()=>{e.hidden=!0},setTimeout(()=>{e.hidden=!0},12e3)}function Ma(){const e=$.getBounds(),t=$.getCenter(),s=[...c.establishments.values()].filter(Ie);if(!s.length||s.some(o=>e.contains([o.lng,o.lat])))return;const n=new maplibregl.LngLatBounds(t,t);s.map(o=>({e:o,d:fe(t.lat,t.lng,o.lat,
o.lng)})).sort((o,a)=>o.d-a.d).slice(0,3).forEach(({e:o})=>n.extend([o.lng,o.lat])),$.fitBounds(n,{padding:{top:90,bottom:200,left:40,right:40},duration:1200})}function Fa(){const e=[...new Set([...xa,...[...c.establishments.values()].map(o=>o.brand).filter(Boolean)])],t=()=>{if(x.levels.size&&!Vt)return"Voir les restos";const o=[...c.establishments.values()].filter(Ie).length;return`Voir ${o} res\
to${o>1?"s":""}`},s=()=>{q("filters",`
      <div class="sheet-head">
        <div class="grow"><h2>Filtrer</h2><div class="sub">Choisis ce que tu veux voir sur la carte</div></div>
        <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
      </div>
      <div class="section-title">Affluence</div>
      <div class="fchips">${Sa.map(([a,l])=>`<button type="button" class="fchip ${x.levels.has(a)?"on":""}" data-level="${a}"><span class="dot" style="background:${l.color}"></span>${v(l.label)}</button>`).join("")}</div>
      <div class="section-title">Enseignes</div>
      <div class="fchips">${e.map(a=>`<button type="button" class="fchip ${x.brands.has(a)?"on":""}" data-brand="${v(a)}">${v(a)}</button>`).join("")}</div>
      <div class="section-title">Pratique</div>
      <div class="fchips"><button type="button" class="fchip ${x.open?"on":""}" data-toggle="open"><span class="emo">🕒</span>Ouvert maintenant</button><button type="button" class="fchip ${x.drive?"on":""}" data-toggle="drive"><span class="emo">🚗</span>Avec drive</button><button type="button" class="fchip ${x.highway?"on":""}" data-toggle="highway"><span class="emo">🛣️</span>Aires d'autorout\
e</button></div>
      <div class="filter-actions ${Pt()?"":"single"}">
        ${Pt()?'<button type="button" class="btn btn-ghost" id="btn-freset">Effacer</button>':""}
        <button type="button" class="btn btn-primary" id="btn-fok">${t()}</button>
      </div>`);const o=i("#sheet-body").scrollTop;return i("#btn-close").onclick=A,i("#btn-fok").onclick=()=>{A(),Ma()},i("#btn-freset")&&(i("#btn-freset").onclick=()=>{Bs(),n()}),document.querySelectorAll("#sheet-body .fchip").forEach(a=>a.onclick=()=>{a.dataset.level?x.levels.has(a.dataset.level)?x.levels.delete(a.dataset.level):x.levels.add(a.dataset.level):a.dataset.brand?x.brands.has(a.dataset.
brand)?x.brands.delete(a.dataset.brand):x.brands.add(a.dataset.brand):x[a.dataset.toggle]=!x[a.dataset.toggle],n()}),o},n=()=>{const o=i("#sheet-body").scrollTop;jt(),ae(),oe(),s(),i("#sheet-body").scrollTop=o;const a=()=>{c.sheetView==="filters"&&(i("#btn-fok").textContent=t())};x.highway&&tn().then(a),x.levels.size&&sn().then(a)};s()}function Ca(e){const t=le(e);if(t&&!t.open)return`<span class=\
"dot" style="background:#9CA3AF"></span>${v(xs(e))}`;const s=Y(re(e));return`<span class="dot${s.info.rank<0?"":" halo"}" data-rang="${s.info.rank}" style="background:${s.info.color};color:${s.info.color}"></span>${v(xs(e))}${qe(e.id)?.offer?'<span class="gift" title="Offre du jour">🎁</span>':""}${Pa(e)}`}function Pa(e){const t=Math.floor((Date.now()-(e.status_at||Date.now()))/6e4),s=Math.min(...[
e.status_salle,e.status_drive].filter(n=>n?.state==="recent").map(n=>(n.last_report_minutes??0)+t));return s<=30?`<span class="signale">Signalé ${Ts(s)}</span>`:""}function ja(e){const t=document.createElement("button");t.className="pill",t.type="button",t.setAttribute("aria-label",e.name),t.addEventListener("click",o=>{o.stopPropagation(),U(e.id)});const n={marker:new maplibregl.Marker({element:t,
anchor:"center"}).setLngLat([e.lng,e.lat]),el:t,onMap:!1};return c.markers.set(e.id,n),n}function qa(e,t){t.el.innerHTML=Ca(e);const s=le(e);t.el.classList.toggle("closed",!!(s&&!s.open)),t.el.classList.toggle("selected",c.selectedId===e.id),t.el.classList.toggle("focus",X===e.id),t.el.classList.toggle("a-signale",!!t.el.querySelector(".signale")),t.painted=!0}function ae(){for(const[e,t]of c.markers)
t.painted=!1;Dt()}const Ns=46;let ze=!1;const Os=()=>Math.round($.getZoom()*2)/2;let st=null,Vs=0,nt=!1;$.on("zoom",()=>{if(!ze||Os()===st||nt&&$.getZoom()<7.5)return;const e=Date.now();e-Vs<200||(Vs=e,Dt())});const Ra=matchMedia("(prefers-reduced-motion: reduce)");let Te=new Map;function Us(e,t){const s=t.get(e[0]);return s&&e.every(n=>t.get(n)===s)?s:null}function Rt(e,t,s,n){const o=e.getElement(),
a=$.project(e.getLngLat()),l=t?$.project(t.at):a,r=u=>u.x>-60&&u.y>-60&&u.x<innerWidth+60&&u.y<innerHeight+60;if(Ra.matches||document.hidden||!o.animate||!(r(a)||r(l)))return n?.(),null;const d={translate:`${l.x-a.x}px ${l.y-a.y}px`,opacity:0,offset:s?1:0},b=o.animate([d],{duration:s?220:320,easing:"ease-out",fill:s?"forwards":"none"});return n&&(b.onfinish=()=>{n(),b.cancel()}),b}const at=[];let X=null;
const ot=new Map;function Dt(){const e=new Map(ot);ot.clear(),st=Os();const t=Te,s=[];Te=new Map,at.length=0;const n=$.getBounds(),o=(n.getEast()-n.getWest())*1.5,a=(n.getNorth()-n.getSouth())*1.5,l=n.getWest()-o,r=n.getEast()+o,d=n.getSouth()-a,b=n.getNorth()+a,u=st<9?Ns*1.6:Ns,g=512*Math.pow(2,st),p=m=>(m+180)/360*g,f=m=>{const _=Math.sin(m*Math.PI/180);return(.5-Math.log((1+_)/(1-_))/(4*Math.PI))*
g},h=new Map;if(!ze){for(const m of e.values())m.remove();for(const[,m]of c.markers)m.onMap&&(m.marker.remove(),m.onMap=!1);return}for(const m of c.establishments.values()){if(m.lng<l||m.lng>r||m.lat<d||m.lat>b||!Ie(m))continue;const _=p(m.lng),E=f(m.lat),y=Math.floor(_/u),L=Math.floor(E/u),P=y+":"+L;let D=h.get(P);D||h.set(P,D={m:[],sx:0,sy:0,cx:y,cy:L,k:P}),D.m.push(m),D.sx+=_,D.sy+=E}const T=[...h.
values()];T.forEach(m=>{m.x=m.sx/m.m.length,m.y=m.sy/m.m.length}),T.sort((m,_)=>_.m.length-m.m.length||(m.k<_.k?-1:1));for(const m of T)if(!m.dead)for(let _=-1;_<=1;_++)for(let E=-1;E<=1;E++){if(!_&&!E)continue;const y=h.get(m.cx+_+":"+(m.cy+E));if(!y||y.dead||y===m||y.m.length>m.m.length||y.m.length===m.m.length&&y.k<m.k||Math.hypot(m.x-y.x,m.y-y.y)>=u)continue;const L=m.m.length+y.m.length;m.x=(m.
x*m.m.length+y.x*y.m.length)/L,m.y=(m.y*m.m.length+y.y*y.m.length)/L,m.m=m.m.concat(y.m),y.dead=!0}const M=new Set;for(const m of T.filter(_=>!_.dead).map(_=>_.m)){if(m.length===1){const F=m[0],C=c.markers.get(F.id)||ja(F);C.painted||qa(F,C),C.onMap||(C.part?.cancel(),C.part=null,C.el.classList.remove("part"),C.marker.addTo($),C.onMap=!0,s.push([C.marker,[F.id]])),Te.set(F.id,{k:F.id,at:[F.lng,F.lat]}),
C.el.style.display="",M.add(F.id);continue}const _=m.reduce((F,C)=>F+C.lng,0)/m.length,E=m.reduce((F,C)=>F+C.lat,0)/m.length;let y=Y(re(m[0])).info;for(const F of m){const C=Y(re(F)).info;C.rank>y.rank&&(y=C)}const L=m.map(F=>F.id).sort(),P={k:L.join(","),at:[_,E]};for(const F of L)Te.set(F,P);const D=P.k+"|"+y.color+"|"+(m.some(F=>F.id===X)?"f":""),N=e.get(D);if(N){e.delete(D),N.setLngLat([_,E]),
ot.set(D,N),at.push(N);continue}const O=document.createElement("button");O.type="button",O.className="pill cluster"+(m.some(F=>F.id===X)?" focus":""),O.dataset.ids=m.map(F=>F.id).join(","),O.setAttribute("aria-label",`${m.length} restaurants`),O.innerHTML=`<span class="dot${y.rank<0?"":" halo"}" data-rang="${y.rank}" style="background:${y.color};color:${y.color}"></span>${m.length}`,O.addEventListener(
"click",F=>{F.stopPropagation(),Da(m)});const ie=new maplibregl.Marker({element:O,anchor:"center"}).setLngLat([_,E]).addTo($);ot.set(D,ie),at.push(ie),s.push([ie,L])}for(const[m,_]of s){const E=Us(_,t);E?.k!==_.join(",")&&Rt(m,E,!1)}for(const m of e.values()){const _=m.getElement().dataset.ids.split(","),E=Us(_,Te);if(E&&E.k===_.slice().sort().join(",")){m.remove();continue}m.getElement().classList.
add("part"),Rt(m,E,!0,()=>m.remove())}for(const[m,_]of c.markers)!M.has(m)&&_.onMap&&(_.onMap=!1,_.el.classList.add("part"),_.part=Rt(_.marker,Te.get(m),!0,()=>{_.part=null,_.marker.remove()}));Js(),!nt&&!Le&&Gs();for(const m of document.getAnimations())m.animationName==="onde"&&m.startTime!==0&&(m.startTime=0)}function Gs(){const e=[0,0,0,0];for(const s of document.querySelectorAll(".pill:not(.pa\
rt) .dot.halo")){const n=s.getBoundingClientRect();n.left>0&&n.right<innerWidth&&n.top>60&&n.bottom<innerHeight-160&&(e[s.dataset.rang]+=1)}const t=Math.max(...e);i(".brand-dot").style.color=t?Et(Tt[e.lastIndexOf(t)]).color:""}let Le=!1,It=null,zt=!0,Bt=!1;$.on("movestart",()=>{Le=!0,clearTimeout(It)}),$.on("moveend",()=>{Le=!1,clearTimeout(It),It=setTimeout(()=>{Le||(Dt(),Aa(),zt&&oe(),zt=!0,Bt&&
(Bt=!1,ae()),Oe())},250)});function Da(e){const t=new maplibregl.LngLatBounds;e.forEach(n=>t.extend([n.lng,n.lat]));const s=$.cameraForBounds(t,{padding:{top:140,bottom:220,left:110,right:110}});if(s&&s.zoom>$.getZoom()+.6&&$.getZoom()<16){const n=Math.min(s.zoom-.4,$.getZoom()+2,15.5);$.easeTo({center:s.center,zoom:Math.max(n,$.getZoom()+.7),duration:450});return}q("cluster",`
    <div class="sheet-head">
      <div class="grow"><h2>${e.length} restaurants ici</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <ul class="list" id="cluster-list">${e.map(n=>{const o=Y(re(n));return`<li data-id="${n.id}" style="cursor:pointer">
        <span class="badge-ico" style="background:${o.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${o.info.color}"></span></span>
        <div class="grow"><div class="t">${v(n.name)}</div><div class="s">${v(n.city||"")} · ${v(o.info.label)}</div></div>
      </li>`}).join("")}</ul>`),i("#btn-close").onclick=A,i("#cluster-list").querySelectorAll("li[data-id]").forEach(n=>n.onclick=()=>U(n.dataset.id))}let Ws=null;function Js(){const e=$.getZoom()<11.5;e!==Ws&&(Ws=e,$.getContainer().classList.toggle("map-compact",e))}$.on("zoom",Js);let ve=null;function Be(){const e=I();if(!e){ve?.remove(),ve=null;return}if(ve)Ia(e);else{const t=document.createElement(
"div");t.className="me-dot",ve=new maplibregl.Marker({element:t}).setLngLat([e.lng,e.lat]).addTo($)}}let He=null,Ht=0;function Ia(e){const t=performance.now(),s=Ht?t-Ht:1e3;Ht=t,He&&cancelAnimationFrame(He.raf);const n=ve.getLngLat();if(fe(n.lat,n.lng,e.lat,e.lng)>2e3||be()||document.hidden){He=null,ve.setLngLat([e.lng,e.lat]);return}const a=Math.max(300,Math.min(s,2500)),l={from:n,to:e,t0:t,dur:a,
raf:0},r=d=>{const b=Math.min(1,(d-l.t0)/l.dur);ve.setLngLat([l.from.lng+(l.to.lng-l.from.lng)*b,l.from.lat+(l.to.lat-l.from.lat)*b]),b<1?l.raf=requestAnimationFrame(r):He=null};l.raf=requestAnimationFrame(r),He=l}const Zs="ydp_est_cache_v4",za=6*36e5;let Ys=0;k.set("ydp_est_cache_v3",null);const Ks=["id","name","brand","city","address","lat","lng","has_dine_in","has_drive","on_highway"];function Ba(){
if(B)return!1;try{const e=JSON.parse(localStorage.getItem(Zs)||"null");if(!e||Date.now()-e.t>24*36e5||!Array.isArray(e.rows))return!1;for(const t of e.rows){const s={};Ks.forEach((n,o)=>{s[n]=t[o]}),c.establishments.set(s.id,s)}return e.hours&&(c.hours=e.hours),e.drive&&(c.driveHours=e.drive),Ys=e.drive?e.t:0,c.establishments.size>0}catch{return!1}}async function it(){const[e,t]=await Promise.all(
[w.listEstablishments(),w.openingHours?w.openingHours().catch(()=>({})):{}]);c.hours=t?.hours||{},c.driveHours=t?.drive||{};const s=new Set(e.map(n=>n.id));for(const n of[...c.establishments.keys()])s.has(n)||(c.markers.get(n)?.marker.remove(),c.markers.delete(n),c.establishments.delete(n));for(const n of e)c.establishments.set(n.id,{...c.establishments.get(n.id),...n});if(!B)try{localStorage.setItem(
Zs,JSON.stringify({t:Date.now(),rows:e.map(n=>Ks.map(o=>n[o])),hours:c.hours,drive:c.driveHours}))}catch{}ae(),oe()}const Xs={lat:2,lng:3},Ne=[];function Ha(){if($.getZoom()<7)return null;const e=$.getBounds(),t=$.getCenter(),s=Math.min((e.getNorth()-e.getSouth())/2*1.4,Xs.lat/2),n=Math.min((e.getEast()-e.getWest())/2*1.4,Xs.lng/2);return{s:t.lat-s,n:t.lat+s,w:t.lng-n,e:t.lng+n}}function Qs(e,t){return{
s:e-.6,n:e+.6,w:t-.9,e:t+.9}}function en(e){const t=Date.now();return Ne.some(s=>t-s.t<je&&s.s<=e.s&&s.n>=e.n&&s.w<=e.w&&s.e>=e.e)}let ni;function Nt(e){for(const t of e){const s=c.establishments.get(t.id);s&&(s.status_salle=t.status_salle,s.status_drive=t.status_drive,s.status_at=Date.now())}Le?Bt=!0:(ae(),oe(!0)),c.sheetView==="detail"&&c.selectedId&&J(c.selectedId)}let Ot=0;async function tn(e){
if(!e&&Date.now()-Ot<je)return;Ot=Date.now();const t=await w.highwayStatuses().catch(()=>null);t?Nt(t):Ot=0}let Vt=0,Ut=null;function sn(){return!c.establishments.size||Date.now()-Vt<5*je?Promise.resolve():Ut||(Ut=w.allStatuses().then(e=>{const t=Ne.filter(n=>Date.now()-n.t<3*je),s=n=>t.some(o=>n.lat>=o.s&&n.lat<=o.n&&n.lng>=o.w&&n.lng<=o.e);Vt=Date.now(),Nt(e.flatMap(n=>n.ids.filter(o=>{const a=c.
establishments.get(o);return a&&!s(a)}).map(o=>({id:o,status_salle:n.s,status_drive:n.d}))))}).catch(()=>{}).finally(()=>{Ut=null}))}const Gt=new Set;async function Wt(e){const t=[e.s,e.w,e.n,e.e].map(s=>s.toFixed(2)).join(",");if(!Gt.has(t)){Gt.add(t);try{const s=await w.statusesInBox(e.s,e.w,e.n,e.e).catch(()=>null);if(!s)return;for(Ne.push({...e,t:Date.now()});Ne.length>12;)Ne.shift();Nt(s)}finally{
Gt.delete(t)}}}function rt(e,t){const s=Qs(e,t);en(s)||Wt(s)}async function Oe(e=!1){if(!c.establishments.size)return;const t=Ha(),s=c.selectedId&&c.establishments.get(c.selectedId),n=[Is()];x.highway&&n.push(tn(e)),x.levels.size&&n.push(sn()),t&&(e||!en(t))?n.push(Wt(t)):!t&&s&&n.push(Wt(Qs(s.lat,s.lng))),await Promise.all(n)}function Na(){const e=I();if(e)return e;const t=$.getCenter();return{lat:t.
lat,lng:t.lng}}function nn(e,t){const s=Y(t);return`<span class="chip"><span class="dot" style="background:${s.info.color}"></span>${e} · ${v(s.info.label)}</span>`}const Jt=()=>/-(12-24|12-25|12-31|01-01)$/.test(wt());function Oa(e){const t=le(e);return t?t.open&&Jt()?' · <span class="os-soon">🕒 À vérifier</span>':` · <span class="${t.open?t.closesSoon?"os-soon":"os-open":"os-closed"}">${t.
open?t.by==="drive"?t.closesSoon?"Drive ferme bientôt":"Drive ouvert":t.closesSoon?"Ferme bientôt":"Ouvert":"Fermé"}</span>`:""}function oe(e=!1){const t=i("#cards");if(!c.establishments.size){t.innerHTML="";return}const s=e?t.scrollLeft:0,n=e&&s>0?[...t.querySelectorAll(".card")].map(p=>p.dataset.id):[],o=Na(),a=$.getBounds(),l=[...c.establishments.values()].filter(p=>a.contains([p.lng,p.lat])&&
Ie(p));if(!l.length){t.innerHTML=Pt()?'<div class="cards-empty">Aucun restaurant ne correspond à tes filtres ici. <button type="button" class="link-btn" id="btn-funset">Retirer les filtres</button></div>':'<div class="cards-empty">Aucun restaurant dans cette zone. Dézoome ou déplace la carte.</div>';const p=i("#btn-funset");p&&(p.onclick=()=>{Bs(),jt(),ae(),oe()}),lt(null);return}const r=p=>({e:p,
d:fe(o.lat,o.lng,p.lat,p.lng)}),d=p=>p.map(r).sort((f,h)=>f.d-h.d),b=n.map(p=>c.establishments.get(p)).filter(p=>p&&Ie(p)),u=(b.length?[...b.map(r),...x.levels.size?d(l.filter(p=>!n.includes(p.id))):[]]:d(l)).slice(0,60),g=!!I();t.innerHTML=`<div class="cards-count">${l.length}<small>resto${l.length>1?"s":""}<br>ici</small></div>`+u.map(({e:p,d:f})=>`
    <button class="card" data-id="${p.id}" type="button">
      <p class="card-title">${qe(p.id)?'<span class="card-star" title="Partenaire">⭐</span> ':""}${qe(p.id)?.offer?'<span class="card-star" title="Offre du jour">🎁</span> ':""}${v(p.name)}</p>
      <div class="card-sub">${v(p.city)}${g?` · <span class="card-dist">${se(f>150?(bn(p,I())||As(f,_s)).m:f)}</span>`:""}${Oa(p)}</div>
      <div class="card-row">
        ${p.has_dine_in?nn("Salle",De(p)&&!Y(p.status_salle).isLive?null:p.status_salle):""}
        ${p.has_drive?nn("Drive",p.status_drive):""}
      </div>
    </button>`).join(""),t.scrollLeft=b.length?s:0,lt(b.some(p=>p.id===X)?X:u[0]?.e.id||null)}i("#cards").addEventListener("click",e=>{const t=e.target.closest(".card");t&&U(t.dataset.id)});let ai,Zt=!1;$.on("moveend",()=>{Zt&&(Zt=!1,zt=!1)});function lt(e){X&&X!==e&&c.markers.get(X)?.el.classList.remove("focus"),X=e,e&&c.markers.get(e)?.el.classList.add("focus");for(const t of at){const s=t.getElement();
s.classList.toggle("focus",!!e&&s.dataset.ids.split(",").includes(e))}document.querySelectorAll("#cards .card").forEach(t=>t.classList.toggle("focus",t.dataset.id===e))}function Va(){const e=i("#cards"),t=e.getBoundingClientRect().left;let s=null,n=1/0;return e.querySelectorAll(".card").forEach(o=>{const a=Math.abs(o.getBoundingClientRect().left-t);a<n&&(n=a,s=o)}),s}{const e=i("#cards");e.addEventListener(
"wheel",s=>{Math.abs(s.deltaY)<=Math.abs(s.deltaX)||(s.preventDefault(),e.scrollBy({left:s.deltaY,behavior:"auto"}))},{passive:!1});let t=null;e.addEventListener("mousedown",s=>{s.button===0&&(t={x:s.clientX,left:e.scrollLeft,moved:!1})}),window.addEventListener("mousemove",s=>{if(!t)return;const n=s.clientX-t.x;Math.abs(n)>4&&(t.moved=!0,e.style.scrollSnapType="none",e.classList.add("dragging")),
t.moved&&(e.scrollLeft=t.left-n)}),window.addEventListener("mouseup",()=>{if(!t)return;const s=t.moved;t=null,e.style.scrollSnapType="",e.classList.remove("dragging"),s&&e.addEventListener("click",n=>{n.stopPropagation(),n.preventDefault()},{capture:!0,once:!0})})}let an;i("#cards").addEventListener("scroll",()=>{clearTimeout(an),an=setTimeout(()=>{const e=Va();if(!e||e.dataset.id===X)return;lt(e.
dataset.id);const t=c.establishments.get(e.dataset.id);if(!t)return;Zt=!0;const s=!c.markers.get(t.id)?.onMap;$.easeTo({center:[t.lng,t.lat],zoom:s?Math.min(Math.max($.getZoom()+1.5,14),16):$.getZoom(),offset:[0,-70],duration:600})},160)},{passive:!0});let ct=!1;function Ee(e){ct=e,i("#welcome").classList.toggle("with-form",e),i("#welcome-form").hidden=!e,e||(i("#welcome-form").innerHTML="")}function q(e,t){
document.getElementById("my-rank")?.remove(),document.getElementById("nudge")?.remove();const s=document.getElementById("zone-pick");if(s&&(s.hidden=!0),ct&&e==="auth"&&!i("#welcome").hidden){c.sheetView=e,i("#sheet-body").innerHTML="",i("#welcome-form").innerHTML=t,i("#welcome").scrollTop=0;return}c.sheetView=e,i("#sheet-body").innerHTML=t;const n=["account","custom","public"].includes(e);i("#she\
et").classList.toggle("tall",e==="detail"),i("#sheet").classList.toggle("full",n),document.documentElement.classList.toggle("sheet-full",n),i("#sheet").hidden=!1,i("#backdrop").hidden=!1,i("#sheet-body").scrollTop=0,requestAnimationFrame(Q),[250,700,1500].forEach(o=>setTimeout(Q,o)),i("#cards").style.visibility="hidden"}function A(){if(document.querySelector(".visite")?.remove(),document.getElementById(
"my-rank")?.remove(),Ge=null,document.documentElement.classList.remove("sheet-full"),ct){Ee(!1),c.sheetView=null;return}c.sheetView=null,i("#sheet").hidden=!0,i("#backdrop").hidden=!0,i("#cards").style.visibility="",c.selectedId&&(c.markers.get(c.selectedId)?.el.classList.remove("selected"),c.selectedId=null),c.user&&Z&&!k.get("ydp_tuto")&&setTimeout(Gn,350)}i("#backdrop").addEventListener("click",
A);function on(e){let t=document.getElementById("my-rank");if(!e){t?.remove();return}t||(t=document.createElement("div"),t.id="my-rank",t.className="lb-me lb-me-fixed",document.body.appendChild(t)),t.innerHTML=e,rn()}function rn(){const e=document.getElementById("my-rank"),t=document.getElementById("lb-list");if(!e)return;if(!t||c.sheetView!=="account"||i("#sheet").hidden){e.remove();return}const s=t.
getBoundingClientRect();s.width&&(e.style.left=`${s.left}px`,e.style.width=`${s.width}px`)}window.addEventListener("resize",rn);function Q(){const e=i("#sheet-body"),t=e.scrollHeight-e.clientHeight-e.scrollTop>40;i("#hint-down").hidden=i("#sheet").hidden||!t||!!document.getElementById("my-rank"),i("#hint-up").hidden=i("#sheet").hidden||e.scrollTop<80}i("#sheet-body").addEventListener("scroll",Q,{passive:!0}),
new MutationObserver(()=>requestAnimationFrame(Q)).observe(i("#sheet-body"),{childList:!0,subtree:!0}),window.addEventListener("resize",Q),i("#sheet-body").addEventListener("load",()=>requestAnimationFrame(Q),!0),["transitionend","animationend"].forEach(e=>i("#sheet").addEventListener(e,Q)),window.ResizeObserver&&new ResizeObserver(()=>requestAnimationFrame(Q)).observe(i("#sheet-body")),i("#hint-d\
own").addEventListener("click",()=>{const e=i("#sheet-body");e.scrollTo({top:e.scrollHeight,behavior:"smooth"})}),i("#hint-up").addEventListener("click",()=>i("#sheet-body").scrollTo({top:0,behavior:"smooth"})),i(".sheet-grip").addEventListener("click",A),document.addEventListener("keydown",e=>{e.key==="Escape"&&!i("#sheet").hidden&&A()});const j={close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 1\
2M18 6 6 18"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',google:'<s\
vg class="g-ico" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4\
 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'};function Ua(){q("feedback",`
    <div class="sheet-head">
      <div class="grow"><h2>Ton avis</h2><div class="sub">Un bug, une idée, une info fausse sur un resto ? Dis-nous tout.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <textarea id="fb-text" class="select" rows="6" maxlength="2000" placeholder="Ex. : le drive du McDo de … est fermé le dimanche" style="width:100%;font-size:16px;resize:vertical"></textarea>
    <button type="button" class="btn btn-primary" id="fb-send" style="margin-top:10px">Envoyer</button>
    <p class="muted" style="font-size:12.5px">Ou par e-mail : contact.yadupeuple@gmail.com</p>
    <div id="fb-mine"></div>`),i("#btn-close").onclick=A,Wa(),setTimeout(()=>i("#fb-text")?.focus(),80),i("#fb-send").onclick=async()=>{const e=i("#fb-send");e.disabled=!0;try{const t=[`v${dt}`,c.selectedId?`resto ${c.selectedId}`:"",navigator.userAgent.slice(0,200)].filter(Boolean).join(" | "),s=await w.submitFeedback(i("#fb-text").value,t);S(s?.message||"Merci !"),s?.ok?A():e.disabled=!1}catch(t){
S(t.message||"Envoi impossible pour le moment."),e.disabled=!1}}}const Yt=e=>new Date(e).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long"}),Ga=e=>`<div class="adm-fb"><small>${Yt(e.created_at)}${e.about?` · ${v(e.about)}`:""}</small>${v(e.message)}${e.reply?`<div class="adm-reply"><small>Réponse d'Alexis · ${Yt(e.replied_at)}</small>${v(e.reply)}</div>`:""}</div>`;
async function Wa(){if(!c.user)return;const e=await w.myFeedback().catch(()=>null),t=document.getElementById("fb-mine");if(!t||!e?.length)return;t.innerHTML=`<div class="section-title">Tes avis</div>${e.map(Ga).join("")}`,requestAnimationFrame(Q);const s=e.filter(n=>n.unread).map(n=>n.id);s.length&&w.markFeedbackRead(s)}let Kt=0,Ve=null;async function ln(){if(!c.user||B||Ve||Date.now()-Kt<5*6e4)return;
Kt=Date.now();const t=(await w.myFeedback().catch(()=>null)||[]).filter(n=>n.unread);if(!t.length||Ve)return;const s=()=>{clearInterval(Ve),Ve=null};Ve=setInterval(()=>{if(!c.user){s();return}!Z||c.sheetView||document.hidden||!k.get("ydp_tuto")&&!vs||document.body.classList.contains("intro")||document.querySelector(".badge-pop, .tuto-pop")||(s(),cn(t))},800)}function cn(e){const t=e[0],s=e.length-
1,n=t.message.length>180?`${t.message.slice(0,180).trim()}…`:t.message;document.getElementById("nudge")?.remove();const o=document.createElement("div");o.className="badge-pop reply-pop",o.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Réponse à ton avis">
      <div class="tuto-icon">💬</div>
      <div class="bp-name">Alexis t'a répondu</div>
      <div class="rep-mine"><small>Ton avis du ${Yt(t.created_at)}${t.about?` · ${v(t.about)}`:""}</small>${v(n)}</div>
      <div class="rep-text">${v(t.reply)}</div>
      <button type="button" class="btn btn-primary bp-btn">${s?`Suivante (encore ${s})`:"D'accord"}</button>
    </div>`,document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("show")),i(".bp-btn",o).onclick=()=>{w.markFeedbackRead([t.id]),o.classList.remove("show"),o.classList.add("hide"),setTimeout(()=>{o.remove(),s&&cn(e.slice(1))},260)}}const dn=["Merci, c'est corrigé !","Merci pour ton avis, on regarde ça.","Merci pour l'idée, c'est noté !"];function Ja(e){q("reply",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Répondre à ${v(e.pseudo)}</h2><div class="sub">Ta réponse s'affichera à sa prochaine ouverture de l'appli.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <div class="adm-fb">${e.context?`<small>${v(e.context.split(" | Mozilla")[0])}</small>`:""}${v(e.message)}</div>
    <div class="rep-quick">${dn.map(s=>`<button type="button" class="chip chip-btn">${v(s)}</button>`).join("")}</div>
    <textarea id="rep-text" class="select" rows="5" maxlength="1000" placeholder="Ta réponse" style="width:100%;font-size:16px;font-weight:500;resize:vertical">${v(e.reply||"")}</textarea>
    <button type="button" class="btn btn-primary" id="rep-send" style="margin-top:10px">Envoyer la réponse</button>`),i("#btn-close").onclick=A,i("#btn-back").onclick=()=>gt();const t=i("#rep-text");document.querySelectorAll(".rep-quick button").forEach((s,n)=>s.onclick=()=>{t.value=dn[n],t.focus()}),i("#rep-send").onclick=async()=>{const s=i("#rep-send");s.disabled=!0;try{const n=await w.replyFeedback(
e.id,t.value);S(n?.message||"Réponse envoyée."),n?.ok?gt():s.disabled=!1}catch(n){S(n.message||"Envoi impossible pour le moment."),s.disabled=!1}}}function Xt(e,t=null){const s=c.establishments.get(e);if(!s)return;const n=[...s.has_drive&&s.has_dine_in?[["hours","🕒","Horaires de la salle faux"],["hours_drive","🕒","Horaires du drive faux"]]:[["hours","🕒","Les horaires sont faux"]],s.has_drive?
["nodrive","🚗","Il n'y a pas de drive"]:["drive","🚗","Il y a un drive"],["closed","🔒","Fermé définitivement"],["place","📍","Mal placé sur la carte"],["name","✏️","Nom ou adresse faux"],["other","💬","Autre chose"]];let o=null;q("wrong-info",`
    <div class="sheet-head">
      <div class="grow"><h2>Une info est fausse ?</h2><div class="sub">${v(s.name)}${s.city?` · ${v(s.city)}`:""}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <div class="wi-opts">${n.map(([a,l,r])=>`<button type="button" class="wi-opt" data-k="${a}"><span class="emo emo-flat">${l}</span>${v(r)}</button>`).join("")}</div>
    <textarea id="wi-text" class="select" rows="3" maxlength="500" placeholder="Précise si tu veux. Ex. : drive ouvert jusqu'à 1 h du matin, 2 h le samedi"></textarea>
    <button type="button" class="btn btn-primary" id="wi-send" disabled>Envoyer</button>
    <p class="muted wi-note">Merci ! On vérifie puis on corrige pour tout le monde.</p>`),i("#btn-close").onclick=()=>J(e),document.querySelectorAll("#sheet-body .wi-opt").forEach(a=>a.onclick=()=>{o=a.dataset.k,document.querySelectorAll("#sheet-body .wi-opt").forEach(l=>l.classList.toggle("on",l===a)),i("#wi-send").disabled=!1}),t&&document.querySelector(`#sheet-body .wi-opt[data-k="${t}"]`)?.click(),
i("#wi-send").onclick=async()=>{const a=i("#wi-send"),l=n.find(u=>u[0]===o);if(!l)return;a.disabled=!0;const r=i("#wi-text").value.trim(),d=`Info fausse : ${l[2]}${r?` — ${r}`:""}`,b=[`info fausse (${o})`,`${s.name}${s.city?` (${s.city})`:""}`,`resto ${e}`,`v${dt}`].join(" | ");try{const u=await w.submitFeedback(d,b);S(u?.ok?"Merci, c'est noté ! On vérifie 👍":u?.message||"Envoi impossible p\
our le moment.",3500),u?.ok?J(e):a.disabled=!1}catch(u){S(u.message||"Envoi impossible pour le moment."),a.disabled=!1}}}let Ae=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Ae=e}),window.addEventListener("appinstalled",()=>{Ae=null,G("raccourci-ajoute"),S("Raccourci ajouté ✅ Retrouve-le sur ton écran d'accueil.")});const un=()=>window.matchMedia?.("(display-mode: s\
tandalone)").matches||navigator.standalone===!0,ee=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Qt(){return!un()&&!ye()&&(!!Ae||ee()||/Android/.test(navigator.userAgent))}async function es(){if(Ae){const t=Ae;Ae=null,t.prompt();try{await t.userChoice}catch{}return}const e=ee()?["Ouvre cette page dans <b>Safari</b>.","Touche \
le bouton <b>Partager</b> (le carré avec une flèche vers le haut).","Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>."]:["Touche les <b>3 points</b> en haut à droite du navigateur.","Choisis <b>Ajouter à l'écran d'accueil</b> (ou <b>Installer l'application</b>).","Valide. Ton téléphone peut parler d'installation, mais ça crée juste l'icône."];q("install",`
    <div class="sheet-head">
      <div class="grow"><h2>Ajouter un raccourci</h2><div class="sub">Juste une icône sur ton écran d'accueil, rien à télécharger dans un store.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <ol class="gps-steps">${e.map(t=>`<li>${t}</li>`).join("")}</ol>`),i("#btn-close").onclick=A}const pn="https://yadupeuple.fr/",dt=(import.meta.url.match(/v=(\d+)/)||[])[1]||"?";function Ue(e=null){const t=c.profile?.ref_code,s=[e?`r=${e.id}`:"",t?`p=${t}`:""].filter(Boolean).join("&"),n=s?`${pn}?${s}`:pn,o=e?`${e.name} : y'a du peuple en ce moment ? Regarde l'affluence en direct 👉`:"Y'a du \
peuple ? L'affluence des fast-foods en direct, salle et drive 🍔👉",a=`${o} ${n}`,l=encodeURIComponent(n),r=encodeURIComponent(a),d=[["WhatsApp","#25D366",`https://wa.me/?text=${r}`,"whatsapp"],["Instagram","linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)","instagram","instagram"],["Snapchat","#FFFC00",`https://www.snapchat.com/scan?attachmentUrl=${l}`,"snapchat"],["Facebook","#\
0866FF",`https://www.facebook.com/sharer/sharer.php?u=${l}`,"facebook"],["Messenger","#0084FF",`fb-messenger://share/?link=${l}`,"messenger"],["X","#000000",`https://twitter.com/intent/tweet?text=${r}`,"x"],["Telegram","#26A5E4",`https://t.me/share/url?url=${l}&text=${encodeURIComponent(o)}`,"telegram"],["SMS","#14B8A6",`sms:?&body=${r}`,null],["E-mail","#0B1F3A",`mailto:?subject=${encodeURIComponent(
"Y'a du peuple ?")}&body=${r}`,null]],b=(p,f,h)=>f?`<svg viewBox="0 0 24 24" class="brand-ico"><path fill="${h==="#FFFC00"?"#000":"#fff"}" d="${ha[f]}"/></svg>`:p==="SMS"?"💬":"✉️";q("share",`
    <div class="sheet-head">
      <div class="grow"><h2>${e?"Partager ce resto":"Inviter des amis"}</h2><div class="sub">Plus on est nombreux à signaler, plus l'info est fiable.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${navigator.share?`<button class="btn btn-primary" id="share-native">${j.share}Partager</button>`:""}
    <div class="share-grid">${d.map(([p,f,h,T])=>`
      <a class="share-item" href="${h==="instagram"?"https://www.instagram.com/direct/inbox/":h}" ${h==="instagram"?'data-insta="1"':""} target="_blank" rel="noopener"><span class="share-ico" style="background:${f}">${b(p,T,f)}</span>${p}</a>`).join("")}
      <button type="button" class="share-item" id="share-copy"><span class="share-ico" style="background:#E5E7EB;color:#0B1F3A">🔗</span>Copier le lien</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin-top:10px">Instagram : le lien est copié automatiquement, il suffit de le coller dans un message ou une story.</p>`);const u=document.querySelector("[data-insta]");u&&u.addEventListener("click",()=>{navigator.clipboard?.writeText(a).then(()=>S("Lien copié : colle-le dans Instagram"),()=>{})}),i("#btn-close").onclick=()=>e?J(e.id):A();const g=document.
querySelector("#share-native");g&&(g.onclick=()=>navigator.share({title:"Y'a du peuple ?",text:o,url:n}).catch(()=>{})),i("#share-copy").onclick=async()=>{try{await navigator.clipboard.writeText(a),S("Lien copié ✅")}catch{S(n,5e3)}}}const ge=new Map;function mn(e,t){const s=t==="salle"?e.status_salle:e.status_drive;let n=Y(s);t==="salle"&&!n.isLive&&!n.closed&&De(e)&&(n={...n,level:null,info:{...Lt,
label:"Peut-être fermée"},line:"La salle ferme souvent à 22h ou 23h"});const o=ge.get(e.id)?.history?.[t],a=t==="drive"&&s?.wait&&tt[s.wait]?`<div class="service-wait"><span class="emo">🚗</span>File au drive : ${tt[s.wait].label}</div>`:"",l=o&&o.length&&!c.user?`<button type="button" class="hist-lock" data-join>🔒 Derniers signalements (${o.length}) · crée ton compte pour les voir</button\
>`:o&&o.length?`
    <details class="history">
      <summary>Derniers signalements (${o.length})</summary>
      <ul>${o.map(r=>`<li><span class="dot" style="width:9px;height:9px;border-radius:50%;background:${Et(r.level).color}"></span>${v(Et(r.level).label)}<span class="muted" style="margin-left:auto">${Ts(r.minutes_ago)}</span></li>`).join("")}</ul>
    </details>`:"";return`
    <div class="service">
      <div class="service-top"><span class="service-name">${t==="salle"?"En salle":"Au drive"}</span></div>
      <div class="level-badge"><span class="dot" style="background:${n.info.color}"></span>${v(n.info.label)}</div>
      <div class="service-line">${v(n.line)}</div>
      ${a}
      ${l}
    </div>`}const Za=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];let ts=null;function Ya(e){const t=re(e);return t&&(t.state==="recent"||t.state==="a_confirmer")&&!t.uncertain&&t.level?t:null}function Ka(e,t,s=!1){const{h:n,dow:o}=Ss();if(s)return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${[30,45,70,55,35,30,40,65,80,60,40,25].map(T=>`<div class="bar bar-wait" style="height:${T}%"></div>`).join("")}</div>
        <div class="bar-labels"><span></span></div>
      </div>`;if(!t){const h=[],T=c.hours?.[e.id],M=Ls(o);for(let y=11;y<=22;y++)ba(T,M,y)!==!1&&h.push(y);if(!h.length)for(let y=11;y<=22;y++)h.push(y);const m={calme:25,modere:50,frequente:75,tres_frequente:100},_=h.map(y=>{const L=pa(y+.25,o),P=L?V[L]:Lt;return`<div class="bar${Math.floor(n)===y?" now":""}" style="height:${L?m[L]:6}%;background:${P.color}" title="${y}h : ${P.label}"></div>`}).join(
""),E=h.map(y=>`<span>${y%2===1?y+"h":""}</span>`).join("");return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${_}</div>
        <div class="bar-labels">${E}</div>
        <div class="curve-note">Courbe type des fast-foods : pas encore de données propres à ce resto.</div>
      </div>`}const a=Ls(n<5?o===1?7:o-1:o),l=ts??a,r=l===a,d=Math.floor(n),b=r?Ya(e):null,u=fa(t,l,c.hours?.[e.id]),g=[1,2,3,4,5,6,0].map(h=>`<button type="button" class="day-tab${h===l?" on":""}" data-day="${h}">${h===a?"Auj.":Za[h]}</button>`).join("");let p;if(!u.length)p='<div class="curve-note">Fermé ou pas assez de passage ce jour-là.</div>';else{const h=u.map(M=>{const m=r&&M.h===d;let _=ma(
M.v),E=Math.max(4,M.v||0),y=m?" now":"",L=`${M.h}h : ${_?V[_].label:"calme"} d'habitude`;m&&b&&(_=b.level,E={calme:25,modere:50,frequente:75,tres_frequente:100}[_],y+=" live",L=`Maintenant : ${V[_].label} (signalé)`);const P=_?V[_]:Lt;return`<div class="bar${y}" style="height:${E}%;background:${P.color}" title="${v(L)}"></div>`}).join(""),T=u.map((M,m)=>`<span>${M.h%3===0?M.h+"h":""}</span>`).join(
"");p=`<div class="bars">${h}</div><div class="bar-labels">${T}</div>`}return`
    <div class="curve">
      <h3>Affluence habituelle</h3>
      <div class="day-tabs">${g}</div>
      ${p}
      <div class="curve-note">${b?`<span class="live-dot"></span> Barre de l'heure actuelle : signalement en direct.`:"Notre estimation, selon le jour, l'heure, l'enseigne et le quartier. Vos signalements prennent le dessus."}</div>
    </div>`}const ss=e=>e.open?e.closesSoon?"os-soon":"os-open":"os-closed";function Xa(e){const t=c.hours?.[e.id],s=_e(t);if(!s)return"";const n=Jt(),o=e.has_drive&&e.has_dine_in,a=new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",weekday:"long"}).format(new Date),l=xe(e)?c.driveHours[e.id]:t,r=Es(o||!e.has_drive?t:l),d=o?Es(l):[],b=o&&De(e)?{open:!0,closesSoon:!0,label:"Peut-être fermée"}:
s,u=r.map((f,h)=>`<li class="${f.name.toLowerCase()===a?"today":""}"><span>${f.name}</span><span>${v(f.text)}</span>${o?`<span>${v(d[h].text)}</span>`:""}</li>`).join(""),g=o?null:le(e),p=n?'<span class="os-soon">🕒 Jour de fête : horaires à vérifier</span>':o?`<span class="hours-two"><span><b>Salle</b> <span class="${ss(b)}">${v(b.label.replace("ouvre demain à","ouvre à"))}</span></span><s\
pan><b>Drive</b> <span class="${ss(Re(e,"drive"))}">${v(Re(e,"drive").label.replace("ouvre demain à","ouvre à"))}</span></span></span>`:`<span class="${ss(g)}">${v(g.label)}</span>`;return`<details class="hours${o?" hours-both":""}">
    <summary>${p}</summary>
    <ul>${o?'<li class="hours-head"><span></span><span>Salle</span><span>Drive</span></li>':""}${u}</ul>
    ${o&&!xe(e)?'<button type="button" class="hours-ask" data-ask-drive>Le drive a un autre horaire ? Dis-le-nous</button>':""}
    ${o&&Hs(e)?`<p class="hours-note">La salle peut fermer plus tôt, vers 22h ou 23h.</p><button type="button" class="hours-ask" data-ask-salle>Tu connais l'heure ? Dis-le-nous</button>`:""}
  </details>`}const Me=new Map,fn=(e,t)=>`${e.id}|${t.lat.toFixed(3)}|${t.lng.toFixed(3)}`;function bn(e,t){const s=Me.get(fn(e,t));return s&&s.m?s:null}async function Qa(e,t){const s=fn(e,t),n=Me.get(s);if(!(n&&!(n.failed&&Date.now()-n.failed>6e4))){Me.set(s,{});try{const o=new AbortController,a=setTimeout(()=>o.abort(),6e3),l=`https://router.project-osrm.org/route/v1/driving/${t.lng.toFixed(5)},${t.
lat.toFixed(5)};${e.lng.toFixed(5)},${e.lat.toFixed(5)}?overview=false&alternatives=false&steps=false`,r=await fetch(l,{signal:o.signal});clearTimeout(a);const d=await r.json(),b=d?.code==="Ok"&&d.routes?.[0];if(!b){Me.set(s,{failed:Date.now()});return}const u={m:b.distance,min:Math.max(1,Math.round(b.duration/60))};Me.set(s,u);const g=i("#route-dist"),p=i("#route-time");g&&p&&c.selectedId===e.id&&
(g.innerHTML=`<span class="emo emo-pin">📍</span>${se(u.m)}`,p.innerHTML=`<span class="emo">🚗</span>${Ms(u.min)} de trajet`);const f=document.querySelector(`#cards .card[data-id="${e.id}"] .card-dist`);f&&(f.textContent=se(u.m))}catch{Me.set(s,{failed:Date.now()})}}}function eo(e){const t=I();if(!t)return`<div class="route"><button type="button" class="chip chip-btn" id="btn-route-gps"><span \
class="emo emo-pin">📍</span>Voir le temps de trajet</button>${vn(e)}</div>`;const s=fe(t.lat,t.lng,e.lat,e.lng),n=s>150?bn(e,t):null,o=n||As(s,_s),a=n?"":"≈ ",l=[`<span class="chip" id="route-dist"><span class="emo emo-pin">📍</span>${s>150?a+se(o.m):se(s)}</span>`];if(s>150&&(l.push(`<span class="chip" id="route-time"><span class="emo">🚗</span>${a}${Ms(o.min)} de trajet</span>`),n||setTimeout(
()=>Qa(e,t),0)),e.has_drive){const r=e.status_drive?.wait&&tt[e.status_drive.wait];l.push(r?`<span class="chip">+ file au drive : ${r.short} voitures</span>`:`<span class="chip chip-muted">Voitures au drive : pas d'info récente</span>`)}return l.splice(s>150?2:1,0,vn(e)),`<div class="route">${l.join("")}</div>`}function vn(e){const t=`https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.
lng}&travelmode=driving`;if(!ee())return`<a class="chip chip-go" href="${t}" target="_blank" rel="noopener" id="btn-go"><span class="emo emo-flat">🧭</span>S'y rendre</a>`;const s=`https://maps.apple.com/?daddr=${e.lat},${e.lng}&dirflg=d&q=${encodeURIComponent(e.name)}`;return`<button type="button" class="chip chip-go" id="btn-go" data-apple="${v(s)}" data-google="${v(t)}"><span class="emo emo-f\
lat">🧭</span>S'y rendre</button>`}document.addEventListener("click",e=>{const t=e.target.closest("button#btn-go");t&&(t.outerHTML=`<a class="chip chip-go" href="${t.dataset.apple}" target="_blank" rel="noopener">Plans</a><a class="chip chip-go" href="${t.dataset.google}" target="_blank" rel="noopener">Google Maps</a>`)});let Ge=null;function to(){return c.user||B&&!new URLSearchParams(location.
search).has("join")||(+k.get("ydp_views_noacc")||0)<3||Date.now()-(+k.get("ydp_joincard_x")||0)<3*864e5?"":`<div class="join-card" id="join-card"><button type="button" class="join-x" id="join-card-x" aria-label="Fermer">✕</button>
    <b>Tu aimes l'appli ? 🙌</b><span>Crée ton compte en 10 secondes pour signaler et gagner des points.</span>
    <button type="button" class="btn btn-primary" data-join>Créer mon compte</button></div>`}function J(e){const t=c.establishments.get(e);if(!t)return;const s=c.sheetView==="detail"&&Ge===e&&!i("#sheet").hidden?i("#sheet-body").scrollTop:null,n=m=>m.className+(m.closest(".service")?.querySelector(".service-name")?.textContent||""),o=s===null?[]:[...document.querySelectorAll("#sheet-body details[\
open]")].map(n),a=ge.get(e)?.profile||null,l=!ge.has(e),r=ge.get(e)?.calmer,d=c.favorites.has(e),b=he?.for===e?c.establishments.get(he.from):null,u=`
    ${b?`<button type="button" class="back-link" id="btn-detail-back">‹ Retour à ${v(b.name)}</button>`:""}
    <div class="sheet-head">
      <div class="grow">
        <h2>${v(t.name)}</h2>
        <div class="sub">${v((t.address||"").replace(/\n/g,", "))}</div>
      </div>
      <button class="round-btn" id="btn-share" aria-label="Partager">${j.share}</button>
      <button class="round-btn ${d?"fav-on":""}" id="btn-fav" aria-label="${d?"Retirer des favoris":"Ajouter aux favoris"}">${j.star}</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${Xa(t)}
    ${eo(t)}
    ${to()}
    ${_a(t)}
    ${t.has_dine_in?mn(t,"salle"):""}
    ${t.has_drive?mn(t,"drive"):""}
    ${r?.label?r.id&&c.establishments.has(r.id)?`<button type="button" class="hint hint-go" id="btn-calmer"><span class="hint-grid"><span>💡</span><span>${v(r.label)}</span>${r.distance_m!=null?`<span>📍</span><small>à ${r.distance_m<1e3?r.distance_m+" m":(r.distance_m/1e3).toFixed(1).replace(".",",")+" km"}</small>`:""}</span><span class="hint-arrow">›</span></button>`:`<div class="hint">💡\
 ${v(r.label)}</div>`:""}
    ${Ka(t,a,l)}
    <div class="report-bar">${yn(t)?ut(t)?'<button class="btn btn-primary" id="btn-report">Drive encore ouvert ? Je le signale</button>':'<button class="btn btn-primary btn-closed" id="btn-report" disabled>Fermé : signalement impossible</button>':`<button class="btn btn-primary" id="btn-report">J'y suis : je signale ${t.has_dine_in&&t.has_drive&&pt(t).length===1?pt(t)[0]==="drive"?"le drive":"la \
salle":"l'affluence"}</button>`}</div>
    <button type="button" class="wrong-info-link" id="btn-wrong-info">Une info est fausse sur ce resto ?</button>
  `;q("detail",u),o.length&&document.querySelectorAll("#sheet-body details").forEach(m=>{o.includes(n(m))&&(m.open=!0)}),s!==null&&(i("#sheet-body").scrollTop=s,requestAnimationFrame(Q)),Ge=e,i("#btn-close").onclick=A,i("#btn-report").onclick=()=>We(e),i("#btn-wrong-info").onclick=()=>Xt(e);const g=document.querySelector("#sheet-body [data-ask-drive]");g&&(g.onclick=()=>Xt(e,"hours_drive"));const p=document.
querySelector("#sheet-body [data-ask-salle]");p&&(p.onclick=()=>Xt(e,"hours")),document.querySelectorAll("#sheet-body [data-join]").forEach(m=>m.onclick=()=>te("",null,"signup"));const f=i("#join-card-x");f&&(f.onclick=()=>{k.set("ydp_joincard_x",String(Date.now())),i("#join-card")?.remove()});const h=i("#btn-calmer");h&&(h.onclick=()=>U(r.id,e));const T=i("#btn-detail-back");T&&(T.onclick=()=>{const m=he.
from;he=null,U(m)});const M=document.querySelector("#btn-route-gps");M&&(M.onclick=()=>de()),document.querySelectorAll("#sheet-body .day-tab").forEach(m=>m.onclick=()=>{ts=Number(m.dataset.day),J(e)}),i("#btn-fav").onclick=()=>gn(e),i("#btn-share").onclick=()=>Ue(t),document.querySelectorAll("#sheet-body [data-ptrack]").forEach(m=>m.addEventListener("click",()=>w.partnerTrack(e,"click")))}function so(e){
const t=Math.min(window.innerHeight*.62,640);$.flyTo({center:[e.lng,e.lat],zoom:Math.min(Math.max($.getZoom(),13),14.5),offset:[0,-t/2],duration:900,essential:!0})}let he=null;async function U(e,t){const s=c.establishments.get(e);if(!s){await it().catch(()=>{}),c.establishments.has(e)&&U(e,t);return}!c.user&&Ge!==e&&k.set("ydp_views_noacc",String((+k.get("ydp_views_noacc")||0)+1)),t?he={for:e,from:t}:
he?.for!==e&&(he=null),c.selectedId&&c.selectedId!==e&&c.markers.get(c.selectedId)?.el.classList.remove("selected"),c.selectedId=e,c.markers.get(e)?.el.classList.add("selected"),ts=null,Ge=null,qe(e)&&w.partnerTrack(e,"view"),lt(e),so(s),J(e);try{const[n,o,a,l,r,d]=await Promise.all([s.has_dine_in?w.serviceStatus(e,"salle"):null,s.has_drive?w.serviceStatus(e,"drive"):null,s.has_dine_in?w.history(e,
"salle"):[],s.has_drive?w.history(e,"drive"):[],s.has_dine_in?w.calmerNearby(e).catch(()=>null):null,w.popularTimes?w.popularTimes(e).catch(()=>null):null]);s.has_dine_in&&(s.status_salle=n),s.has_drive&&(s.status_drive=o),s.status_at=Date.now(),ge.set(e,{history:{salle:a||[],drive:l||[]},calmer:r,profile:d}),ae(),c.sheetView==="detail"&&c.selectedId===e&&J(e)}catch(n){ge.has(e)||(ge.set(e,{history:{
salle:[],drive:[]},calmer:null,profile:null}),c.sheetView==="detail"&&c.selectedId===e&&J(e)),S(n.message||"Impossible de charger la fiche.")}}async function gn(e){if(!c.user){te("Connecte-toi pour garder tes restos favoris.");return}try{const t=await w.toggleFavorite(e);t==="Ajoute aux favoris"?c.favorites.add(e):t==="Retire des favoris"&&c.favorites.delete(e),S(t==="Ajoute aux favoris"?kt()&&Notification.
permission==="default"&&!k.get("ydp_push_hint")?(k.set("ydp_push_hint","1"),"Ajouté ⭐ Active les alertes dans Réglages 🔔"):"Ajouté aux favoris ⭐":t==="Retire des favoris"?"Retiré des favoris":t),c.sheetView==="detail"&&J(e)}catch(t){S(t.message)}}const hn=50,no=80;function ao(){const e=be();if(e)return Promise.resolve(e);const t=c.gps;return t?.t&&Date.now()-t.t<5e3&&t.accuracy<=hn?Promise.
resolve({lat:t.lat,lng:t.lng,accuracy:t.accuracy}):new Promise((s,n)=>{if(!navigator.geolocation){n(new Error("Ton navigateur ne donne pas accès au GPS."));return}let o=null,a=null,l=!1;const r=(u,g)=>{l||(l=!0,clearTimeout(d),clearTimeout(b),a!==null&&navigator.geolocation.clearWatch(a),u(g))},d=setTimeout(()=>{o&&o.accuracy<=no&&r(s,o)},5e3),b=setTimeout(()=>o?r(s,o):r(n,new Error("Le GPS met t\
rop de temps à répondre. Réessaie dehors ou près d'une fenêtre.")),13e3);a=navigator.geolocation.watchPosition(u=>{const g={lat:u.coords.latitude,lng:u.coords.longitude,accuracy:u.coords.accuracy};(!o||g.accuracy<=o.accuracy)&&(o=g),g.accuracy<=hn&&r(s,o)},u=>{u.code===1?r(n,new Error("Autorise la localisation pour signaler (réglages du navigateur).")):u.code===2&&!o&&r(n,new Error("Position\
 GPS indisponible. Active la localisation précise puis réessaie."))},{enableHighAccuracy:!0,timeout:13e3,maximumAge:0})})}function yn(e){const t=[e.has_dine_in&&e.status_salle,e.has_drive&&e.status_drive].filter(Boolean);return t.length&&t.every(s=>s.state==="ferme")?!0:t.some(s=>s.state&&s.state!=="ferme")?!1:le(e)?.open===!1}const oo=360,ut=e=>!!e.has_drive&&!xe(e)&&_e(c.hours?.[e.id])?.open===
!1&&_e(c.hours?.[e.id],oo)?.open===!0;function pt(e){const t=[e.has_dine_in&&"salle",e.has_drive&&"drive"].filter(Boolean),s=t.filter(n=>Re(e,n)?.open!==!1||n==="drive"&&ut(e));return s.length?s:t}function wn(e){const t=I();if(!t||t.accuracy&&t.accuracy>300||t.t&&Date.now()-t.t>6e4)return null;const s=fe(t.lat,t.lng,e.lat,e.lng);return s-(t.accuracy||0)>130?s:null}function io(e){const t=Number(e?.
accuracy_m);return e?.error==="too_far"&&e.distance_m!=null?`Tu es à ${se(e.distance_m)} du resto : il faut être à moins de ${e.limit_m||80} m pour signaler.`:e?.error==="location_inaccurate"&&t>500?`Ton téléphone ne donne qu'une position approximative (à ${se(t)} près). Active « Position exacte » : ${ee()?"Réglages › Confidentialité et sécurité › Service de localisation › Safari.":
"Paramètres › Localisation › Autorisations des applis › Chrome."}`:e?.error==="location_inaccurate"?`Le GPS est encore trop imprécis${t?` (à ${Math.round(t)} m près)`:""}. Approche-toi d'une fenêtre ou sors un instant, puis réessaie.`:e?.error==="location_unavailable"||e?.error==="location_invalid"?"Position introuvable. Active la localisation précise, puis réessaie.":e?.error==="imp\
lausible_travel"?"Signalement refusé : tu étais trop loin d'ici à ton dernier signalement.":e?.error==="not_authenticated"||e?.error==="profile_missing"?"Reconnecte-toi pour envoyer ton signalement.":e?.message||"Signalement impossible pour le moment."}let mt=null;function We(e,t){const s=c.establishments.get(e);if(!s)return;const n=ut(s);if(yn(s)&&!n){S("Ce restaurant est fermé en ce moment : \
signalement impossible.");return}if(!c.user){te("Crée un compte (gratuit) pour signaler et gagner des points.",()=>We(e,t));return}const o=pt(s),a={service:o.includes(t)?t:De(s)?"drive":o[0],level:null,wait:null,far:!1,busy:!1};be()||Ce(),G("signaler-ouvert");const l=(d="")=>{const b=wn(s);a.far=b!==null,a.busy=!1;const u=`
      <div class="sheet-head">
        <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
        <div class="grow"><h2>Signaler</h2><div class="sub">${v(s.name)}</div></div>
      </div>
      ${d?`<div class="error-box">${v(d)}</div>`:""}
      ${a.far&&!d?`<div class="hint far-hint">📍 Tu es à <b>${se(b)}</b> de ce resto. Tu peux signaler quand tu es sur place.</div>`:""}
      ${o.length>1?`
        <div class="seg" role="tablist">
          ${o.map(h=>`<button data-service="${h}" class="${a.service===h?"on":""}">${h==="salle"?'<span class="emo emo-flat">🍔</span>En salle':'<span class="emo">🚗</span>Au drive'}</button>`).join("")}
        </div>`:""}
      <div class="label">${a.service==="drive"?"Comment ça bouge au drive ?":"Combien de monde en salle ?"}</div>
      <div class="levels">
        ${Tt.map(h=>`<button class="level-btn ${a.level===h?"on":""}" data-level="${h}" style="background:${V[h].soft}"><span class="dot" style="background:${V[h].color}"></span>${v(V[h].label)}</button>`).join("")}
      </div>
      <details class="lexique ${a.level?"picked":""}" ${a.lexOpen?"open":""}>
        <summary class="lx-title">💡 Comment choisir ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
        ${Tt.map(h=>`<div class="lx-row ${a.level===h?"on":""}"><span class="dot" style="background:${V[h].color}"></span><div><b>${v(V[h].label)}</b> ${v(ro[a.service==="drive"?"drive":"salle"][h])}</div></div>`).join("")}
      </details>
      ${a.service==="drive"?`
        <div class="label">Voitures dans la file <span class="muted">(facultatif)</span></div>
        <div class="cars">
          ${Object.entries(tt).map(([h,T])=>`<button data-wait="${h}" class="${a.wait===h?"on":""}">${T.short}<small>voitures</small></button>`).join("")}
        </div>`:""}
      ${a.far?`<button class="btn btn-primary" id="btn-send" disabled>À envoyer sur place</button>
           ${c.favorites.has(e)?"":'<button class="btn btn-ghost" id="btn-far-fav" style="margin-top:8px">⭐ Garder ce resto en favori</button>'}`:`<button class="btn btn-primary" id="btn-send" ${a.level?"":"disabled"}>Envoyer mon signalement</button>`}
      <p class="muted" style="text-align:center;margin-top:10px">Il faut être à moins de 80 m du restaurant.${be()?" <b>Position de test active.</b>":""}</p>
      ${$n()}
    `,g=c.sheetView==="report"&&!d?i("#sheet-body").scrollTop:0;q("report",u),i("#sheet-body").scrollTop=g,i("#btn-back").onclick=()=>U(e),i("#sheet-body").querySelectorAll("[data-service]").forEach(h=>h.onclick=()=>{a.service=h.dataset.service,a.wait=null,l()}),i("#sheet-body").querySelectorAll("[data-level]").forEach(h=>h.onclick=()=>{a.level=h.dataset.level,l()});const p=i("#sheet-body .lexique");
p&&(p.ontoggle=()=>{a.lexOpen=p.open}),i("#sheet-body").querySelectorAll("[data-wait]").forEach(h=>h.onclick=()=>{a.wait=a.wait===h.dataset.wait?null:h.dataset.wait,l()}),i("#btn-send").onclick=r;const f=i("#btn-far-fav");f&&(f.onclick=async()=>{f.disabled=!0,await gn(e),c.sheetView==="report"&&l()})};mt=()=>{if(c.sheetView!=="report"){mt=null;return}!a.busy&&wn(s)!==null!==a.far&&l()};const r=async()=>{
const d=i("#btn-send");a.busy=!0,d.disabled=!0,d.textContent="Localisation en cours…";let b;try{b=await ao()}catch(p){if(/Autorise la localisation/.test(p.message)){G("signalement-refuse-position"),gs("denied");return}G("signalement-refuse-gps"),l(p.message);return}d.textContent="Envoi…";const u=setTimeout(()=>{d.textContent="Réseau lent, ça arrive…"},5e3);let g;try{g=await w.submitReport(
{establishmentId:e,service:a.service,level:a.level,wait:a.wait,...b})}catch(p){clearTimeout(u),l(p.message);return}if(clearTimeout(u),!g?.ok){G(`signalement-refuse-${g?.error||"autre"}`),l(io(g));return}G("signalement-envoye"),co(e,g,a.service)};l()}const $n=()=>`<details class="lexique points-regle">
  <summary class="lx-title">⭐ Combien de points ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
  ${[["+10","ton 1er signalement du jour dans un resto"],["+5","le 2e, par exemple le drive après la salle"],["+1","les 4 suivants, ensuite 0 jusqu'au lendemain"],["+3","en bonus si un autre joueur confirme ton signalement"]].map(([e,t])=>`<div class="lx-row"><b class="pr-n">${e}</b><div>${t}</div></div>`).join("")}
  <p>Attends 30 min avant de signaler à nouveau la même salle ou le même drive. À partir du 4e resto de la journée, chaque signalement rapporte 1 point.</p>
</details>`,ro={salle:{calme:": on entre et on commande tout de suite, la salle est presque vide.",modere:": quelques bornes encore libres pour commander sans attendre, on trouve une table sans problème.",frequente:": toutes les bornes sont prises, tu attends ton tour, il reste peu de tables.",tres_frequente:": salle pleine, longue attente aux bornes, pas mal de gens attendent leur commande au co\
mptoir."},drive:{calme:": pas de voiture devant toi, tu commandes direct.",modere:": 2 ou 3 voitures devant toi, mais ça avance bien.",frequente:": une bonne file de voitures, il faut patienter un moment.",tres_frequente:": la file déborde sur le parking ou la route, longue attente."}},lo={v1:"Premier signalement",v10:"5 signalements",v50:"10 signalements",v100:"25 signalements",v250:"50 signale\
ments",v500:"100 signalements",drive10:"Éclaireur du drive",explorer:"Explorateur",explorer10:"Gastronome",explorer15:"Cartographe",explorer20:"Habitué du drive",resto20:"Fin gourmet",explorer30:"Passeport gourmand",tour_zone:"Tour de la zone",tour_zone6:"Baroudeur",tour_zone10:"Voyageur international",testeur:"Pionnier",ref1:"Parrain",ref10:"Ambassadeur",ref30:"Légende du bouche-à-oreille",coup_de_feu:"\
Sentinelle",regulier:"Régulier",regulier8:"Fidèle",regulier12:"Inarrêtable",fiable:"Fiable",oeil_lynx:"Œil de lynx"};function co(e,t,s){const n=c.establishments.get(e),o=t.window_pos===1&&n&&pt(n).find(b=>b!==s)||null,a=ye(),l=`
    <div class="result">
      <div style="font-size:42px">🙌</div>
      <h2 style="margin:6px 0">Merci, c'est envoyé !</h2>
      <div class="big">${t.points>0?`+${t.points} point${t.points>1?"s":""}`:"Merci !"}</div>
      ${t.confirm_bonus>0?`<div class="res-bonus">✅ Confirmé par un autre joueur : +${t.confirm_bonus} pts bonus (pour vous deux)</div>`:""}
      <p>${t.reduced?"Déjà 3 restos aujourd'hui : les suivants rapportent 1 point. Reviens demain pour le plein de points !":t.capped?"Tu es là depuis un moment : ton info compte toujours, mais plus de points ici aujourd'hui.":t.window_pos>2?"Merci pour la mise à jour, ton info reste fraîche pour les prochains clients.":"Ton info aide les prochains clients à éviter la foule."}</p>
    </div>
    ${o?`<button class="btn btn-primary" id="btn-result-other" style="margin-bottom:8px">${o==="drive"?"🚗 Et au drive ?":"🍔 Et en salle ?"}${t.reduced?"":" +5 points"}</button>`:""}
    <button class="btn ${o?"btn-ghost":"btn-primary"}" id="btn-result-share">${j.share}Inviter un ami</button>
    ${a?`<a class="btn btn-ghost" data-outside href="${v(ns("connexion"))}" style="margin-top:8px">Retrouver l'appli dans ${_n()}</a><p class="outside-help" hidden>${as()}</p>`:""}
    ${Qt()?'<button class="btn btn-ghost" id="btn-result-install" style="margin-top:8px">📲 Ajouter un raccourci sur mon téléphone</button>':""}
    <button class="btn btn-dark" id="btn-done" style="margin-top:8px">Voir la fiche</button>
  `;q("result",l),i("#btn-done").onclick=()=>U(e),i("#btn-result-share").onclick=()=>Ue();const r=i("#btn-result-other");r&&(r.onclick=()=>We(e,o)),os();const d=i("#btn-result-install");d&&(d.onclick=es),we(),uo(e)}async function uo(e){const t=c.establishments.get(e);try{t.has_dine_in&&(t.status_salle=await w.serviceStatus(e,"salle")),t.has_drive&&(t.status_drive=await w.serviceStatus(e,"drive")),
t.status_at=Date.now(),ae(),oe()}catch{}}const Fe=e=>(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[-'’]/g," ").replace(/\s+/g," ").trim();function kn(){q("search",`
    <div class="sheet-head">
      <div class="grow"><h2>Rechercher</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <label class="search-input">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-q" type="search" placeholder="Enseigne, ville, adresse…" autocomplete="off" enterkeyhint="search">
    </label>
    <ul class="list" id="search-results"></ul>
  `),i("#btn-close").onclick=A;const e=i("#search-q");setTimeout(()=>e.focus(),80);let t;e.addEventListener("input",()=>{clearTimeout(t),t=setTimeout(async()=>{const s=e.value.trim(),n=i("#search-results");if(s.length<2){n.innerHTML="";return}const o=I(),a=Fe(s),l=new Map;for(const u of c.establishments.values()){const g=Fe(u.city);if(!g.includes(a))continue;const p=g;l.has(p)||l.set(p,{name:u.city,
list:[]}),l.get(p).list.push(u)}const r=[...l.values()].sort((u,g)=>(Fe(u.name).startsWith(a)?0:1)-(Fe(g.name).startsWith(a)?0:1)||g.list.length-u.list.length).slice(0,4),d=r.map((u,g)=>`<li data-city="${g}" style="cursor:pointer">
            <span class="badge-ico" style="background:#E6F7F5">📍</span>
            <div class="grow"><div class="t">${v(u.name)}</div><div class="s">${u.list.length} resto${u.list.length>1?"s":""} · voir sur la carte</div></div>
          </li>`).join(""),b=()=>n.querySelectorAll("li[data-city]").forEach(u=>u.onclick=()=>{const g=r[+u.dataset.city],p=new maplibregl.LngLatBounds;g.list.forEach(f=>p.extend([f.lng,f.lat])),A(),$.fitBounds(p,{padding:{top:90,bottom:200,left:40,right:40},maxZoom:14.5,duration:1200})});n.innerHTML=d,b();try{const u=await w.search(s,o?.lat??null,o?.lng??null);if(e.value.trim()!==s)return;if(!u?.
length){n.innerHTML=d||'<li class="muted">Aucun restaurant trouvé.</li>',b();return}u.sort((g,p)=>(Fe(g.city).includes(a)?0:1)-(Fe(p.city).includes(a)?0:1)),n.innerHTML=d+u.map(g=>{const p=Y(re(g));return`<li data-id="${g.id}" style="cursor:pointer">
            <span class="badge-ico" style="background:${p.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${p.info.color}"></span></span>
            <div class="grow"><div class="t">${v(g.name)}</div><div class="s">${v(g.city)}${g.distance_m!=null?" · "+se(g.distance_m):""} · ${v(p.info.label)}</div></div>
          </li>`}).join(""),b(),n.querySelectorAll("li[data-id]").forEach(g=>g.onclick=()=>{U(g.dataset.id)})}catch(u){n.innerHTML=`<li class="muted">${v(u.message)}</li>`}},250)})}i("#btn-search").addEventListener("click",kn),i("#btn-filter").addEventListener("click",Fa),jt();let ft=null;function te(e="",t=null,s=null){if(t&&(ft=t),c.user){H();return}W(e,s||(k.get("ydp_known_account")?"login":"si\
gnup"))}const G=e=>{try{window.ydpEvent?.(e)}catch{}};i("#btn-account").addEventListener("click",()=>te());function ye(){const e=navigator.userAgent;return/FBAN|FBAV|FB_IAB|FBIOS/.test(e)?"Facebook":/Instagram/.test(e)?"Instagram":/musical_ly|BytedanceWebview|TikTok/i.test(e)?"TikTok":/Snapchat/i.test(e)?"Snapchat":""}function _n(){return ee()?"Safari":"Chrome"}function ns(e){const t=k.get(ce),s=`${location.
host}${location.pathname.replace(/[^/]*$/,"")}?${e}${t?`&p=${t}`:""}`;return ee()?/Instagram/.test(navigator.userAgent)?`instagram://extbrowser/?url=${encodeURIComponent(`https://${s}`)}`:`x-safari-https://${s}`:`intent://${s}#Intent;scheme=https;package=com.android.chrome;end`}function as(){return`Rien ne s'ouvre ? Touche <b>⋯</b> ou <b>⋮</b> dans la barre de ${ye()}, puis <b>Ouvrir dans le n\
avigateur</b>.`}function os(){document.querySelectorAll("[data-outside]").forEach(e=>{e.onclick=()=>{G("ouvrir-navigateur");const t=e.parentElement.querySelector(".outside-help");t&&setTimeout(()=>{document.hidden||(t.hidden=!1)},1500)}})}function xn(e){const t=_n(),s=ye(),n=e==="gps"&&c.selectedId?`r=${c.selectedId}`:"connexion";q("outside",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="gps"?`Ouvre l'appli dans ${t}`:`Bienvenue ${v(c.profile?.pseudo||"")} 🎉`}</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <p class="outside-txt">${e==="gps"?`${s} bloque souvent la position, et il la faut pour signaler. Dans ${t}, ça marche.`:`Ton compte est prêt. Pour retrouver l'appli quand tu seras au fast-food, ouvre-la dans <b>${t}</b> et connecte-toi avec le même e-mail et le même mot de passe.`}</p>
    <a class="btn btn-primary" data-outside href="${v(ns(n))}">Ouvrir dans ${t}</a>
    <p class="outside-help" hidden>${as()}</p>
    <button class="btn btn-ghost" id="outside-stay" style="margin-top:8px">${e==="gps"?"Réessayer ici":"Rester ici pour l'instant"}</button>`),os(),i("#btn-close").onclick=A,i("#outside-stay").onclick=()=>{A(),e==="gps"&&de()}}function W(e="",t="login",s=""){t==="signup"&&!s&&G("inscription-ouverte");const n=s?i("#auth-form"):null,o=n?{pseudo:n.pseudo?.value,email:n.email?.value,password:n.password?.
value,kept:n.dataset.kept}:null,a=ye(),l=a||new URLSearchParams(location.search).has("inscription");q("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>${t==="login"?"Connexion":"Créer un compte"}</h2>
      ${e?`<div class="sub">${v(e)}</div>`:""}</div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${t==="signup"&&!l?`<ul class="benefits">
      <li>📍 Signale l'affluence en 2 secondes</li>
      <li>🏅 Gagne des points et des badges</li>
      <li>⭐ Garde tes restos favoris</li>
      <li>🏆 Grimpe au classement</li>
    </ul>`:""}
    ${s?`<div class="error-box">${v(s)}</div>`:""}
    ${a?`<div class="social-auth">
      <a class="btn btn-social" data-outside href="${v(ns(t==="login"?"connexion":"inscription"))}">${ee()?"Ouvrir dans Safari":`${j.google}Continuer avec Google`}</a>
      <p class="outside-sub">${ee()?`Conseillé : tu retrouveras l'appli plus facilement que dans ${a}.`:`S'ouvre dans Chrome : Google ne marche pas dans ${a}.`}</p>
      <p class="outside-help" hidden>${as()}</p>
    </div>
    <div class="or-sep"><span>ou ici, avec ton e-mail</span></div>`:`<div class="social-auth">
      <div id="gis-btn" class="gis-btn"></div>
      <button type="button" class="btn btn-social" id="auth-google">${j.google}Continuer avec Google</button>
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
  `),i("#btn-close").onclick=()=>{ft=null,A()},os(),i("#auth-switch").onclick=()=>{const u=i("#auth-form").email.value;W(e,t==="login"?"signup":"login"),i("#auth-form").email.value=u},i("#pw-eye").onclick=u=>{u.preventDefault();const g=i("#auth-form").password,p=g.type==="password";g.type=p?"text":"password",i("#pw-eye").textContent=p?"Cacher":"Voir",i("#pw-eye").setAttribute("aria-label",p?"Cache\
r le mot de passe":"Afficher le mot de passe")};const r=i("#auth-google");r&&(r.onclick=async()=>{try{await w.signInWithGoogle()}catch(u){W(e,t,u.message)}});const d=i("#auth-forgot");d&&(d.onclick=()=>rs(e,String(new FormData(i("#auth-form")).get("email")||"").trim())),fo(e,t);const b=i("#auth-form");if(o){for(const u of["pseudo","email","password"])b[u]&&o[u]&&(b[u].value=o[u]);o.kept&&(b.dataset.
kept=o.kept)}i("#auth-form").onsubmit=async u=>{u.preventDefault();const g=new FormData(u.target),p=String(g.get("email")||"").trim(),f=String(g.get("password")||""),h=String(g.get("pseudo")||"").trim();if(!p||!f){W(e,t,"Renseigne ton e-mail et ton mot de passe.");return}if(t==="signup"&&(h.length<3||h.length>20)){W(e,t,"Le pseudo doit faire de 3 à 20 caractères.");return}if(t==="signup"&&!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.
test(f)){W(e,t,"Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.");return}const T=t==="signup"&&p!==u.target.dataset.kept?Fs(p):"";if(i("#mail-hint")?.remove(),T){const m=u.target;m.email.closest(".field").insertAdjacentHTML("afterend",`<div class="mail-hint" id="mail-hint" role="alert">Tu voulais dire <b>${v(T)}</b> ?
        <div><button type="button" class="btn btn-primary" id="mail-yes">Oui, corriger</button><button type="button" class="btn btn-ghost" id="mail-no">Non, garder</button></div></div>`),i("#mail-yes").onclick=()=>{m.email.value=T,m.requestSubmit?m.requestSubmit():i("#auth-submit").click()},i("#mail-no").onclick=()=>{m.dataset.kept=p,m.requestSubmit?m.requestSubmit():i("#auth-submit").click()},i("\
#mail-hint").scrollIntoView({block:"center",behavior:"smooth"});return}const M=i("#auth-submit");M.disabled=!0,M.textContent="Un instant…";try{if(t==="login"){const m=Fs(p);await w.signIn(p,f).catch(async _=>{if(!m||!/incorrect/.test(_.message))throw _;await w.signIn(m,f).catch(()=>{throw _})})}else{if((await w.signUp(p,f,h)).needsConfirmation){q("auth",'<div class="result"><div style="font-size\
:40px">📬</div><h2>Vérifie tes e-mails</h2><p>Clique sur le lien reçu pour activer ton compte, puis reviens te connecter.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>'),i("#btn-ok").onclick=()=>W("","login");return}Je=h}}catch(m){if(t==="signup"&&/existe déjà/.test(m.message)){try{await w.signIn(p,f);return}catch{}W(e,"login","Tu as déjà un compte avec cet e-mail : entre ton\
 mot de passe."),i("#auth-form").password.value="";return}W(e,t,m.message)}}}let is=null;function po(){return window.google?.accounts?.id?Promise.resolve():(is||(is=new Promise((e,t)=>{const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client",s.async=!0,s.onload=e,s.onerror=t,document.head.appendChild(s)})),is)}async function mo(e){const t=await crypto.subtle.digest("\
SHA-256",new TextEncoder().encode(e));return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("")}async function fo(e,t){if(!(B||!ks||!document.querySelector("#gis-btn")))try{await po();const n=crypto.randomUUID()+crypto.randomUUID(),o=await mo(n);google.accounts.id.initialize({client_id:ks,nonce:o,use_fedcm_for_button:!0,callback:async l=>{try{await w.signInWithGoogleToken(l.credential,
n)}catch(r){W(e,t,r.message)}}});const a=document.querySelector("#gis-btn");if(!a)return;google.accounts.id.renderButton(a,{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:"fr",width:Math.min(400,Math.max(220,a.clientWidth||320))}),document.querySelector("#auth-google")?.setAttribute("hidden",""),a.classList.add("ready")}catch{}}function rs(e="",t="",s=""){q("auth",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Mot de passe oublié</h2><div class="sub">Indique ton e-mail : tu reçois un lien pour choisir un nouveau mot de passe.</div></div>
    </div>
    ${s?`<div class="error-box">${v(s)}</div>`:""}
    <form id="forgot-form" novalidate>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${v(t)}" required></label>
      <button class="btn btn-primary" type="submit" id="forgot-submit">Recevoir le lien</button>
    </form>`),i("#btn-back").onclick=()=>W(e),i("#forgot-form").onsubmit=async n=>{n.preventDefault();const o=String(new FormData(n.target).get("email")||"").trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o)){rs(e,o,"Adresse e-mail invalide.");return}const a=i("#forgot-submit");a.disabled=!0,a.textContent="Envoi…";try{await w.sendPasswordReset(o),q("auth",`<div class="result"><div style="font-size\
:40px">📬</div><h2>Regarde tes e-mails</h2><p>Si un compte existe avec <strong>${v(o)}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de passe. Pense à regarder dans les spams.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=()=>W(e)}catch(l){rs(e,o,l.message)}}}let Sn=!1;function ls(e=""){Sn=!0,q("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>Nouveau mot de passe</h2><div class="sub">Choisis ton nouveau mot de passe.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${e?`<div class="error-box">${v(e)}</div>`:""}
    <form id="newpw-form" novalidate>
      <label class="field"><span>Nouveau mot de passe (8 caractères minimum, avec lettres et chiffres)</span><input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="btn btn-primary" type="submit" id="newpw-submit">Enregistrer</button>
    </form>`),i("#btn-close").onclick=A,i("#newpw-form").onsubmit=async t=>{t.preventDefault();const s=String(new FormData(t.target).get("password")||"");if(!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(s)){ls("8 caractères minimum, avec au moins une lettre et un chiffre.");return}const n=i("#newpw-submit");n.disabled=!0,n.textContent="Un instant…";try{await w.updatePassword(s),q("auth",`<div class=\
"result"><div style="font-size:40px">✅</div><h2>Mot de passe changé</h2><p>C'est fait, tu es connecté.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=A}catch(o){ls(o.message)}}}const Tn=()=>{Sn||ls()},bo=e=>/^Membre[0-9A-F]{6,}$/i.test(e||"");function vo(){q("pseudo",`
    <div class="sheet-head"><div class="grow"><h2>Choisis ton pseudo</h2><div class="sub">Il s'affiche dans le classement. Tu pourras le changer plus tard.</div></div></div>
    <form id="first-pseudo" novalidate>
      <label class="field"><span>Pseudo (3 à 20 caractères)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p style="text-align:center;margin:12px 0 0"><button class="link-btn" id="pseudo-later">Plus tard</button></p>`),i("#pseudo-later").onclick=A,i("#first-pseudo").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim(),s=await w.changePseudo(t).catch(n=>n.message);s==="ok"?(await we(),A(),S(`Bienvenue ${t} 👋`)):S(s==="Pseudo deja pris"?"Ce pseudo \
est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}const ce="ydp_ref";{const e=new URLSearchParams(location.search).get("p");e&&/^[A-Za-z0-9]{4,12}$/.test(e)&&k.set(ce,e.toUpperCase())}async function go(){const e=k.get(ce);if(!(!e||!c.user)){if(c.profile?.ref_code===e){k.set(ce,null);return}if(c.profile&&!c.profile.can_set_referrer){k.
set(ce,null);return}try{const t=await w.setReferrer(e);k.set(ce,null),t?.ok&&(S(`Parrainé par ${t.parrain} 🎉 Ton 1er signalement vous rapporte des points à tous les deux.`,5e3),we())}catch{}}}let Je=null;async function we(){if(!c.user){c.profile=null;return}try{c.profile=await w.myProfile()}catch{}ho()}const $e=[];function ho(){const e=c.user?.id,t=c.profile?.badges;if(!e||!Array.isArray(t))return;
const s=`ydp_seen_badges_${e}`,n=k.get(s);if(n==null){k.set(s,JSON.stringify(t));return}let o;try{o=JSON.parse(n)||[]}catch{o=[]}const a=t.filter(r=>!o.includes(r)&&!$e.includes(r));if(!a.length)return;k.set(s,JSON.stringify([...new Set([...o,...a])]));const l=!$e.length;$e.push(...a),l&&setTimeout(Ln,700)}function Ln(){const e=$e[0];if(!e)return;const t=$e.length-1,s=document.createElement("div");
s.className="badge-pop",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Nouveau badge">
      <div class="bp-rays"></div>
      <div class="bp-confetti">${Array.from({length:18},(o,a)=>`<i style="--i:${a}"></i>`).join("")}</div>
      <div class="bp-kicker">Nouveau badge débloqué !</div>
      <div class="bp-img">${vt(e)}</div>
      <div class="bp-name">${v(lo[e]||e)}</div>
      <div class="bp-sub">Retrouve-le dans Profil › Badges.</div>
      <button type="button" class="btn btn-primary bp-btn">${t?`Suivant (encore ${t})`:"Super !"}</button>
    </div>`,document.body.appendChild(s);try{navigator.vibrate?.([60,40,120])}catch{}requestAnimationFrame(()=>s.classList.add("show"));const n=()=>{s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>{s.remove(),$e.shift(),$e.length&&Ln()},260)};i(".bp-btn",s).onclick=n,s.onclick=o=>{o.target===s&&n()}}function yo(e){const t=e.is_active?e.earned?"✅ Tu as ce badge":e.current_value==
null?"Attribué le 1er du mois":`Pas encore gagné : ${e.current_value} / ${e.target_value}`:"Bientôt disponible",s=document.createElement("div");s.className="badge-pop voir-badge",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Badge ${v(e.name)}">
      <div class="bp-img">${vt(e.code)}</div>
      <div class="bp-name">${v(e.name)}</div>
      <div class="bp-sub">${v(e.description)}<br><b>${t}</b></div>
      <button type="button" class="btn btn-primary bp-btn">Fermer</button>
    </div>`,document.body.appendChild(s);const n=i(".badge-img",s);(n?n.decode().catch(()=>{}):Promise.resolve()).then(()=>requestAnimationFrame(()=>s.classList.add("show"))),s.onclick=o=>{o.target!==s&&!o.target.closest(".bp-btn")||(s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>s.remove(),260))}}async function wo(){if(c.favorites.clear(),!!c.user)try{(await w.myFavorites()||[]).
forEach(e=>c.favorites.add(e.id))}catch{}}const R={badges:null,rank:{},podium:null,fav:null};let bt=0;const $o=[];let En=!1;function ko(){if(En)return;En=!0;const e=new Set([...qn].map(t=>`icons/badges/${t}.webp?v=333`));z.load().then(t=>{(t||[]).forEach(s=>{/\.(webp|png|svg)$/.test(s.value||"")&&e.add(`${s.value}?v=333`)})}).catch(()=>{}).finally(()=>{const t=()=>e.forEach(s=>{const n=new Image;n.
decoding="async",n.src=s,n.decode?.().catch(()=>{}),$o.push(n)});(window.requestIdleCallback||(s=>setTimeout(s,300)))(t)})}function An(){c.user&&(ko(),w.badgesProgress().then(e=>{R.badges=e||[]}).catch(()=>{}),w.ranking("month",null).then(e=>{R.rank.month=e||[]}).catch(()=>{}),w.lastMonthPodium().then(e=>{R.podium=e||[]}).catch(()=>{}),w.myFavorites().then(e=>{R.fav=e||[]}).catch(()=>{}))}async function H(e="\
profil",t={}){const s=++bt;if(z.list.length||await z.load(),!c.profile)await we();else if(!t.fresh){const d=JSON.stringify(c.profile);we().then(()=>{s===bt&&JSON.stringify(c.profile)!==d&&c.sheetView==="account"&&!i("#sheet").hidden&&e==="profil"&&H(e,{fresh:!0})})}!t.fresh&&e==="profil"&&An();const n=c.profile||{pseudo:"…",points:0,level_name:"",next_level_at:null},o=n.next_level_at?Math.min(100,
Math.round(n.points/n.next_level_at*100)):100;q("account",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="reglages"?"Réglages":"Mon compte"}</h2></div>
      ${Mt()?'<button class="round-btn" id="btn-test" aria-label="Outils du fondateur">🧪</button>':""}
      <button class="round-btn" id="btn-custom" aria-label="Personnaliser mon image et mon ruban">🎨</button>
      <button class="round-btn ${e==="reglages"?"on":""}" id="btn-settings" aria-label="Réglages">⚙️</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <div class="tabs" role="tablist">
      ${[["profil","Mon profil"],["badges","Badges"],["classement","Classement"],["favoris","Favoris"]].map(([d,b])=>`<button data-tab="${d}" class="${e===d?"on":""}">${b}</button>`).join("")}
    </div>
    ${e==="profil"?`
    <div class="profile-card">
      <div class="profile-head">
        <button class="avatar" id="btn-avatar" aria-label="Personnaliser mon profil">${z.avatar(n.avatar)||v((n.pseudo||"?").slice(0,1).toUpperCase())}</button>
        ${z.ribbon(n.banner,n.pseudo)}
        <div class="lvl">Niveau ${n.level??1} · ${v(n.level_name)}</div>
        ${n.member_since?`<div class="since">Membre depuis ${Fn(n.member_since)}</div>`:""}
      </div>
      <div class="progress"><div style="width:${o}%"></div></div>
      <small>${n.points} points${n.next_level_at?` · encore ${n.next_level_at-n.points} pour le niveau suivant`:" · niveau maximum 🎉"}</small>
      <div class="stats">
        <div><strong>${n.reports_total??0}</strong><span>signalements</span></div>
        <div><strong>${n.restos_total??0}</strong><span>restos</span></div>
        <div><strong>${(n.badges||[]).length}</strong><span>badges</span></div>
      </div>
      ${n.top_resto?`<div class="top-resto"><span class="star">⭐</span><div>Ton resto le plus signalé :<br><strong>${v(n.top_resto)}</strong></div></div>`:""}
      ${n.is_admin?Cn():""}${Pn(n.champions)}
    </div>
    ${$n()}
    <div class="referral">
      <div class="ref-head">
        <img class="ref-ico" src="icons/badges/ref1.webp?v=333" alt="">
        <div class="grow"><div class="t">Parrainage</div><div class="s">Invite tes amis : vous gagnez tous les deux.</div></div>
        <span class="ref-count"><b>${n.referrals??0}</b>${(n.referrals??0)>1?"amis":"ami"}</span>
      </div>
      <div class="ref-gifts"><div><button type="button" class="ref-i" id="ref-i" aria-label="Comment ça marche ?" aria-expanded="false">i</button><b>+20 pts</b><span>pour toi</span></div><div><b>+10 pts</b><span>pour ton ami</span></div></div>
      <div class="ref-bubble" id="ref-bubble" hidden><b>+5 pts</b> dès son 1er signalement, puis <b>+15 pts</b> s'il revient signaler au moins une semaine plus tard. Ton ami gagne <b>+10 pts</b> dès son 1er signalement.</div>
      ${n.referrals_pending||n.parrain?`<div class="ref-note">${n.referrals_pending?`${n.referrals_pending} en attente`:""}${n.referrals_pending&&n.parrain?"<br>":""}${n.parrain?`Ton parrain : <strong>${v(n.parrain)}</strong>`:""}</div>`:""}
      ${n.can_set_referrer&&!n.parrain?`<form id="ref-form" class="ref-form"><input name="code" placeholder="Code d'un parrain" maxlength="12" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false"><button class="btn btn-dark">OK</button></form>`:""}
      <button class="btn btn-primary ref-btn" id="btn-refer">Inviter des amis</button>
    </div>`:""}
    <div id="tab-body">${e==="profil"?"":'<div class="spinner"></div>'}</div>
  `),i("#btn-close").onclick=A,e==="profil"&&setTimeout(Wn,900),i("#btn-settings").onclick=()=>H(e==="reglages"?"profil":"reglages");const a=(d,b)=>{const u=document.querySelector(d);u&&(u.onclick=b)};a("#btn-custom",()=>Mn()),a("#btn-test",()=>Bn()),a("#btn-avatar",()=>Mn()),a("#btn-refer",()=>Ue()),a("#ref-i",()=>{const d=i("#ref-bubble"),b=i("#ref-i");d.hidden=!d.hidden,b.setAttribute("aria-exp\
anded",String(!d.hidden)),b.classList.toggle("on",!d.hidden)});const l=document.querySelector("#ref-form");l&&(l.onsubmit=async d=>{d.preventDefault();const b=String(new FormData(l).get("code")||"").trim();if(!b)return;const u=await w.setReferrer(b).catch(g=>({ok:!1,message:g.message}));u?.ok?(S(`Parrainé par ${u.parrain} 🎉`),H(e)):S(u?.message||"Code refusé.")}),i("#sheet-body").querySelectorAll(
"[data-tab]").forEach(d=>d.onclick=()=>H(d.dataset.tab));const r=i("#tab-body");try{if(e==="badges"){r.onclick=u=>{const g=u.target.closest("li")?.querySelector("[data-voir]")?.dataset.voir,p=g&&R.badges?.find(f=>f.code===g);p&&yo(p)},R.badges&&(r.innerHTML=Rn(R.badges));const d=await w.badgesProgress()||[],b=JSON.stringify(d)!==JSON.stringify(R.badges);if(R.badges=d,s===bt&&(b||!r.innerHTML.trim()||
r.querySelector(".spinner"))){const u=i("#sheet-body")?.scrollTop;r.innerHTML=Rn(d),u!=null&&(i("#sheet-body").scrollTop=u)}}if(e==="classement"){await Dn(r);return}if(e==="favoris"){R.fav&&(r.innerHTML=await In(!0),zn(r));const d=JSON.stringify(R.fav),b=await In();s===bt&&JSON.stringify(R.fav)!==d&&(r.innerHTML=b,zn(r))}if(e==="reglages"){const d=await w.myRestaurant().catch(()=>null);r.innerHTML=
Eo(d),Ao(r,d)}}catch(d){r.innerHTML=`<p class="muted">${v(d.message)}</p>`}}function _o(){try{const e=getComputedStyle(document.body).fontFamily,t=document.createElement("canvas").getContext("2d");t.font=`900 100px ${e}`;const s=t.measureText("HBFE"),n=s.fontBoundingBoxAscent,o=s.fontBoundingBoxDescent,a=s.actualBoundingBoxAscent;if(!(n>0&&o>=0&&a>0))return;const l=-((n-o)/2-a/2)/100;Math.abs(l)<.4&&
document.documentElement.style.setProperty("--ink-dy",l.toFixed(3)+"em")}catch{}}_o();const z={list:[],async load(){return this.list.length||(this.list=await w.customizations()||[]),this.list},find(e,t){return this.list.find(s=>s.kind===e&&s.code===t)},img(e,t=""){return/\.(webp|png|svg)$/.test(e||"")?`<img src="${e}?v=333" alt="" class="${t}">`:e||""},bg(e){return/\.(webp|png|svg)$/.test(e||"")?`\
url(${e}?v=333) center/cover`:e},avatar(e){return this.img(this.find("avatar",e)?.value,"avatar-img"+(String(e).startsWith("badge_")?" is-badge":""))},RIB:{ruban_ciel:["39.3%","#1c4e7f"],ruban_bonbon:["41.7%","#7a1f55"],ruban_rouge_simple:["39.8%","#6a0505"],ruban_orange:["39.8%","#7a3a00"],ruban_violet:["40.4%","#3d1466"],ruban_laurier:["40.4%","#1e5a4c"],ruban_nuit:["39.5%","#04203f"],ruban_vache:[
"39.3%","#5a3418"],ruban_damier:["40.0%","#111111"],ruban_flammes:["40.1%","#4a0a05"],ruban_vert:["48%","#1f5a0f",.86],ruban_engrenage:["50.5%","#064450",.86],ruban_coeur:["52%","#7d0f45",.86],ruban_fleurs:["50.5%","#245c0b",.86],ruban_flocon:["48%","#0b3a7a",.86],ruban_etoile_violet:["46.5%","#3a0b5c",.86],ruban_etoile_or:["49%","#6e3300",.86],ruban_diamant:["48%","#0a2f6e",.86],ruban_flamme_violet:[
"55%","#2e0a52",.86],ruban_couronne:["61.5%","#5a0606",.86],ruban_fondateur:["58%","#04203f",.9]},ribbon(e,t){const s=this.find("banner",e)||this.list.find(l=>l.kind==="banner"),[n,o,a=1]=this.RIB[s?.code]||["46%","#0B1F3A"];return`<div class="ribbon${a<1?" big":""}" style="--ty:${n};--tc:${o};--fs:${a};--n:${Math.max(8,[...String(t||"")].length)}">${s?`<img src="${s.value}?v=333" alt="">`:""}<spa\
n>${v(t||"")}</span></div>`}};async function Mn(){await z.load();const e=c.profile||{},t=e.level||1,s=new Set((e.badges||[]).map(r=>typeof r=="string"?r:r.code)),n=r=>{const d=!!e.is_admin,b=!d&&r.requires_badge&&!s.has(r.requires_badge),u=!d&&(t<r.min_level||b),g=(r.kind==="avatar"?e.avatar:e.banner)===r.code,p=r.kind==="avatar"?`<span class="cz-emoji">${z.img(r.value,"cz-img")}</span>`:`<span cl\
ass="cz-ribbon"><img src="${r.value}?v=333" alt=""></span>`,f=r.requires_badge?b?"🔒":"✅":`${u?"🔒 ":""}Niv. ${r.min_level}`;return`<button type="button" class="cz ${g?"on":""} ${u?"locked":""}" data-kind="${r.kind}" data-code="${r.code}" ${u?"disabled":""}>
      ${p}<span class="cz-lock">${v(f)}</span></button>`},o=r=>e.is_admin||r.requires_badge!=="fondateur"&&(r.requires_badge!=="testeur"||s.has("testeur")),a=z.list.filter(o).filter(r=>r.kind==="avatar"&&!r.requires_badge),l=z.list.filter(o).filter(r=>r.kind==="avatar"&&r.requires_badge).sort((r,d)=>s.has(d.requires_badge)-s.has(r.requires_badge));q("custom",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Personnaliser mon profil</h2><div class="sub">Niveau ${t} · rubans et images se débloquent en montant de niveau, et avec tes badges.</div></div>
    </div>
    <div class="section-title">Ruban (porte ton pseudo)</div>
    <div class="cz-grid banners">${z.list.filter(o).filter(r=>r.kind==="banner").map(n).join("")}</div>
    <div class="section-title">Image de profil</div>
    <div class="cz-grid avatars">${a.map(n).join("")}</div>
    ${l.length?`<div class="section-title">Mes badges en image de profil</div>
    <p class="muted" style="font-size:12.5px;margin:-4px 0 8px">Chaque badge gagné peut devenir ton image de profil.</p>
    <div class="cz-grid avatars">${l.map(n).join("")}</div>`:""}`),i("#btn-back").onclick=()=>H("profil"),i("#sheet-body").querySelectorAll(".cz:not(.locked)").forEach(r=>r.onclick=async()=>{const d=[...i("#sheet-body").querySelectorAll(`.cz[data-kind="${r.dataset.kind}"]`)],b=d.find(g=>g.classList.contains("on"));if(b===r)return;d.forEach(g=>g.classList.toggle("on",g===r));const u=await w.setCustomization(
r.dataset.kind,r.dataset.code).catch(g=>({ok:!1,message:g.message}));if(!u?.ok){d.forEach(g=>g.classList.toggle("on",g===b)),S(u?.message||"Impossible pour le moment.");return}await we()})}const cs=e=>/^[ao]/.test(e)?`d'${e}`:`de ${e}`,Fn=e=>new Date(e).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});async function ds(e,t){await z.load(),q("public",'<div class="spinner"></div>');const s=await w.
publicProfile(e).catch(()=>null);if(!s){S("Profil introuvable."),t();return}q("public",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Profil</h2></div>
    </div>
    <div class="profile-card">
      <div class="profile-head">
        <span class="avatar">${z.avatar(s.avatar)}</span>
        ${z.ribbon(s.banner,s.pseudo)}
        <div class="lvl">Niveau ${s.level} · ${v(s.level_name)}</div>
        <div class="since">Membre depuis ${Fn(s.member_since)}</div>
      </div>
      <div class="stats">
        <div><strong>${s.points}</strong><span>points</span></div>
        <div><strong>${s.reports_total}</strong><span>signalements</span></div>
        <div><strong>${s.restos_total}</strong><span>restos</span></div>
      </div>
      ${s.founder?Cn():""}${Pn(s.champions)}
    </div>
    <div class="section-title">Badges (${s.badges.length})</div>
    ${s.badges.length?`<div class="pub-badges">${s.badges.map(n=>`<span class="pub-badge">${vt(n.code)} ${v(n.name)}</span>`).join("")}</div>`:'<p class="muted">Pas encore de badge.</p>'}`),i("#btn-back").onclick=t}function Cn(){return`<div class="champs"><div class="champ"><span class="cup">👑</span><div><strong>Fondateur</strong> de Y'a du peuple ?<small>Hors classement</small></div></div></div>`}
function Pn(e){if(!e||!e.length)return"";const t=s=>new Date(`${s}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return`<div class="champs">${e.slice(0,6).map(s=>`<div class="champ"><span class="cup">🏙️</span><div>Champion de <strong>${v(s.city)}</strong><small>${t(s.month)}</small></div></div>`).join("")}${e.length>6?`<div class="champ-more">+ ${e.length-6} autre${e.length-
6>1?"s":""}</div>`:""}</div>`}const jn=[["Fondateur","Fondateur"],["Spécial","Spécial"],["Classement","Classement du mois"],["Volume","Signalements"],["Variété","Exploration"],["Parrainage","Parrainage"],["Moments","Moments"],["Fiabilité","Fiabilité"]],xo={v1:"📍",v10:"🖐️",v50:"🔟",v100:"🥉",v250:"🥈",v500:"🥇",drive10:"🚗",explorer:"🧭",explorer10:"🍽️",explorer15:"🗺\
️",explorer20:"🛣️",resto20:"👨‍🍳",explorer30:"✈️",tour_zone:"🗺️",tour_zone6:"✈️",tour_zone10:"🌍",testeur:"🚀",ref1:"🤝",ref10:"📣",ref30:"👑",coup_de_feu:"🛡️",regulier:"📅",regulier8:"📅",regulier12:"📅",fiable:"⚡",oeil_lynx:"🦉",podium1:"🥇",podium2:"🥈",podium3:"🥉"},qn=new Set(["fondateur","v1","v10","v50","v100","v250","v500","drive10",
"explorer","explorer10","explorer15","explorer20","resto20","explorer30","tour_zone","tour_zone6","tour_zone10","testeur","ref1","ref10","ref30","coup_de_feu","regulier","regulier8","regulier12","fiable","oeil_lynx","podium1","podium2","podium3"]),So=new Set,vt=e=>qn.has(e)?`<img src="icons/badges/${e}.${So.has(e)?"svg":"webp"}?v=333" alt="" class="badge-img">`:`<span class="badge-emoji">${xo[e]||
"🏅"}</span>`;function Rn(e=[]){if(!e.length)return'<p class="muted">Aucun badge pour le moment.</p>';const t=r=>{const d=r.current_value==null,b=r.is_active&&r.target_value&&!d?Math.round(r.current_value/r.target_value*100):0,u=r.is_active?r.earned?"✅":d?"Attribué le 1er du mois":`${r.current_value} / ${r.target_value}`:"Bientôt disponible";return`<li class="${r.is_active?"":"locked"}">
      <button type="button" class="badge-art ${r.earned?"on":""}" data-voir="${v(r.code)}" aria-label="Voir le badge ${v(r.name)}">${vt(r.code)}${r.is_active?"":'<span class="badge-lock">🔒</span>'}</button>
      <div class="grow"><div class="t">${v(r.name)}</div><div class="s">${v(r.description)} · ${u}</div>
      ${r.is_active&&!r.earned&&!d?`<div class="mini-progress"><div style="width:${b}%"></div></div>`:""}</div>
    </li>`},s=jn.map(([r])=>r),n=[...jn,...[...new Set(e.map(r=>r.family))].filter(r=>!s.includes(r)).map(r=>[r,r])],o=e.filter(r=>r.is_active),a=e.filter(r=>!r.is_active);let l='<div class="badge-rule rule-grid"><span>🏅</span><span>+1 point par badge</span><span>🎉</span><span>+10 points par catégorie complète</span><span>👆</span><span>Touche un badge pour le voir en couleur</span></div>';
for(const[r,d]of n){const b=o.filter(g=>g.family===r).sort((g,p)=>p.earned-g.earned);if(!b.length)continue;const u=b.filter(g=>g.earned).length;l+=`<div class="badge-fam"><span>${v(d)}</span><small>${u===b.length?r==="Spécial"?"✅ ":"✅ +10 pts · ":""}${u}/${b.length}</small></div><ul class="list">${b.map(t).join("")}</ul>`}return a.length&&(l+=`<div class="badge-fam muted-fam"><span>Bientôt d\
isponibles</span></div><ul class="list">${a.map(t).join("")}</ul>`),l}const To={parrain:"Ton parrain",filleul:"Ton filleul",ami:"Filleul de ton parrain"};async function Dn(e,t=null,s="month"){const n=new Intl.DateTimeFormat("fr-FR",{month:"long",timeZone:"Europe/Paris"}).format(new Date);e.innerHTML=`
    <div class="tabs lb-tabs">
      <button data-scope="month" class="${s==="month"?"on":""}">Ce mois-ci</button>
      <button data-scope="all" class="${s==="all"?"on":""}">Depuis le début</button>
      <button data-scope="friends" class="${s==="friends"?"on":""}">Amis</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin:2px 0 8px">${s==="month"?`Points gagnés en ${n}. Le classement repart de zéro le 1er de chaque mois.`:s==="friends"?`Toi, ton parrain, tes filleuls et les autres filleuls de ton parrain · points ${cs(n)}.`:"Tous les points gagnés depuis l'inscription."}</p>
    <div id="lb-prize"${s==="friends"?" hidden":""}><div class="prize prize-soon"><span class="prize-ico">🎁</span><div><div class="prize-t">Des récompenses arrivent bientôt</div>
      <div class="prize-s">Les meilleurs du classement gagneront des cadeaux offerts par nos restos partenaires. Tes points comptent déjà : continue à signaler !</div></div></div></div>
    <div id="lb-podium"></div>
    <div id="lb-list"><div class="spinner"></div></div>`;const o=d=>{const b=document.querySelector("#lb-podium");if(!b||!d?.length)return;const g=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][Number(String(d[0].mois||"").slice(5,7))-1]||"le mois dernier",p=[d[1],d[0],d[2]].filter(Boolean);b.innerHTML=`<div class="podium"><div cla\
ss="podium-t">🏆 Podium ${cs(g)}</div><div class="podium-row">${p.map(f=>`
      <button type="button" class="pod pod-${f.rang}" data-pseudo="${v(f.pseudo)}">
        <span class="pod-medal">${["🥇","🥈","🥉"][f.rang-1]}</span>
        <span class="lb-av pod-av">${z.avatar(f.avatar)}</span>
        <span class="pod-name">${v(f.pseudo)}</span><span class="pod-pts">${f.points} pts</span>
        <span class="pod-step">${f.rang}</span></button>`).join("")}</div></div>`,b.querySelectorAll(".pod").forEach(f=>f.onclick=()=>ds(f.dataset.pseudo,()=>H("classement")))};s==="month"&&(R.podium&&o(R.podium),w.lastMonthPodium().then(d=>{JSON.stringify(d)!==JSON.stringify(R.podium)&&(R.podium=d,o(d))}).catch(()=>{})),s==="month"&&w.monthlyPrize().then(d=>{const b=document.querySelector("#lb-pr\
ize");if(!d||!b)return;const u=d.establishment_id?c.establishments.get(d.establishment_id):null;b.innerHTML=`<div class="prize"><span class="prize-ico">🏆</span><div><div class="prize-t">Lot du mois : ${v(d.title)}</div>
      <div class="prize-s">Pour ${d.winners>1?`les ${d.winners} premiers`:"le n°1"} du classement ${cs(n)}${d.sponsor_name?`, offert par <strong>${v(d.sponsor_name)}</strong>`:""}${u?' · <button type="button" class="link-btn" id="prize-resto">voir le resto</button>':""}</div></div></div>`;const g=document.querySelector("#prize-resto");g&&(g.onclick=()=>{A(),U(u.id)})}).catch(()=>{}),e.querySelectorAll(
"[data-scope]").forEach(d=>d.onclick=()=>Dn(e,null,d.dataset.scope));const a=d=>{if(!i("#lb-list"))return;const b=s==="friends"?"":`<div class="lb-row lb-fond" data-pseudo="Fondateur" role="button" tabindex="0">
    <span class="lb-av">${z.avatar("badge_fondateur")}</span>
    <div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement · voir son profil</div></div><span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></div>`;i("#lb-list").innerHTML=b+(d.length?`<ul class="list">${d.map(h=>`
    <li class="${h.is_me?"me-row":""} lb-row" data-pseudo="${v(h.pseudo)}" role="button" tabindex="0">
    <span class="rank">${h.rang<=3?["🥇","🥈","🥉"][h.rang-1]:h.rang}</span>
    <span class="lb-av">${z.avatar(h.avatar)}</span>
    <div class="grow"><div class="t">${v(h.pseudo)}${h.is_me?" (moi)":""}</div>${h.relation&&!h.is_me?`<div class="s">${To[h.relation]||""}</div>`:""}</div><strong>${h.points} pts</strong></li>`).join("")}</ul>`:`<p class="muted">Personne n'a encore gagné de points sur cette période. À toi de jouer !</p>`),s==="friends"&&d.length<=1&&i("#lb-list").insertAdjacentHTML("beforeend",`
    <div class="set-card lb-invite">
      <div class="set-block"><span class="set-big">🤝</span><div class="grow"><div class="t">Invite tes amis pour jouer ensemble</div><div class="s">Ils s'inscrivent avec ton lien : vous gagnez des points tous les deux et vous vous retrouvez ici.</div></div></div>
      <button type="button" class="btn btn-primary" id="lb-invite-btn">Inviter un ami</button>
    </div>`);const u=i("#lb-invite-btn");u&&(u.onclick=()=>Ue());const g=d.find(h=>h.is_me),p=h=>h===1?"1er":`${Number(h).toLocaleString("fr-FR")}e`,f=h=>{if(h.rang===1)return" · tu es en tête 🔥";const T=d.find(m=>m.rang===h.rang-1);if(!T)return"";const M=Number(T.points)-Number(h.points)+1;return` · encore ${M} pt${M>1?"s":""} pour passer ${p(h.rang-1)}`};c.user&&c.profile?.is_admin?on('<sp\
an class="lb-av lb-crown">👑</span><div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement : tu organises les lots</div></div>'):c.user&&on(g?`<span class="lb-av">${z.avatar(g.avatar)}</span><div class="grow"><div class="t">${v(g.pseudo)}</div><div class="s">${g.points} pts${f(g)}</div></div><span class="lb-me-rank">${p(g.rang)}</span>`:'<div class="grow"><div class="t">Pa\
s encore classé</div><div class="s">Fais un signalement pour entrer dans le classement !</div></div>'),i("#lb-list").querySelectorAll(".lb-row").forEach(h=>h.onclick=()=>ds(h.dataset.pseudo,()=>H("classement")))},l=s+"|"+(t||"");if(s==="friends"&&!c.user){i("#lb-list").innerHTML='<p class="muted">Connecte-toi pour voir le classement de tes amis.</p>';return}(R.rank[l]||!t&&R.rank[s])&&a(R.rank[l]||
R.rank[s]);const r=await(s==="friends"?w.friendsRanking("month"):w.ranking(s,t))||[];JSON.stringify(r)!==JSON.stringify(R.rank[l]||!t&&R.rank[s])&&a(r),R.rank[l]=r,t||(R.rank[s]=r)}async function In(e=!1){const t=e?R.fav:R.fav=await w.myFavorites()||[];return c.favorites=new Set(t.map(s=>s.id)),t.length?`<ul class="list">${t.map(s=>{const n=c.establishments.get(s.id)||s,o=Y(re(n));return`<li data-\
id="${s.id}" style="cursor:pointer">
      <span class="badge-ico" style="background:${o.info.soft}"><span style="width:12px;height:12px;border-radius:50%;background:${o.info.color}"></span></span>
      <div class="grow"><div class="t">${v(s.name)}</div><div class="s">${v(s.city)} · ${v(o.info.label)}</div></div></li>`}).join("")}</ul>`:`<p class="muted">Aucun favori. Touche l'étoile ⭐ sur la fiche d'un restaurant pour l'ajouter.</p>`}function zn(e){e.querySelectorAll("li[data-id]").forEach(t=>t.onclick=()=>{U(t.dataset.id)})}function Lo(e){const t=e.offer,s=(e.busiest||[]).map(n=>`${n}\
 h`).join(", ");return`
    <div class="partner-card mine">
      <div class="pc-head"><span class="pc-ico">🏪</span><div><div class="pc-title">${v(e.name)}</div><div class="pc-sub">⭐ Partenaire${e.founder?" fondateur":""}</div></div></div>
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
        ${t?`<div class="pc-current"><strong>${v(t.title)}</strong>${t.details?`<br>${v(t.details)}`:""}<br><small>${t.visible?"🟢 Visible en ce moment":"⏸️ En pause : visible seulement quand c'est calme"} · ${zs(t.ends_at)}</small></div>`:'<div class="pc-current"><small>Aucune offre en cours.</small></div>'}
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
    </div>`}function Eo(e=null){return`
    <div class="set-pseudo">
      <span class="set-av">${z.avatar(c.profile?.avatar)||""}</span>
      <div class="grow"><div class="lbl">Ton pseudo</div><div class="val">${v(c.profile?.pseudo||"")}</div></div>
      <button type="button" class="set-edit" id="btn-pseudo">✏️ Modifier</button>
    </div>

    ${Qt()?`<div class="set-card">
      <div class="set-block"><span class="set-big">📲</span><div class="grow"><div class="t">Raccourci sur ton téléphone</div><div class="s">Une icône sur ton écran d'accueil pour ouvrir la carte en un clic.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-install">Ajouter le raccourci</button>
    </div>`:""}
    ${Ho()}
    <div class="set-card">
      <div class="set-block"><span class="set-big">💬</span><div class="grow"><div class="t">Ton avis compte</div><div class="s">L'appli est en test : une idée, un bug ? Dis-le-nous.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-feedback">Donner mon avis</button>
    </div>

<div class="set-resto">
    ${e?Lo(e):`<details class="partner-card pc-fold">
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
      <a class="btn btn-primary" href="mailto:${ua}?subject=Partenariat%20Y'a%20du%20peuple">✉️ Nous contacter</a>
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
  `}function Ao(e,t=null){i("#btn-pseudo",e).onclick=()=>Mo();const s=i("#btn-install");s&&(s.onclick=es);const n=i("#btn-feedback");n&&(n.onclick=()=>Ua()),Vo(e);const o=i("#offer-form",e);if(o){const l=async d=>{const b=await w.setPartnerOffer(d).catch(u=>({ok:!1,message:u.message}));S(b?.message||"Impossible pour le moment."),b?.ok&&(await Is(),ae(),oe(),H("reglages"))};o.onsubmit=d=>{d.preventDefault();
const b=new FormData(o);l({title:String(b.get("title")||""),details:String(b.get("details")||""),hours:Number(b.get("hours")),onlyWhenCalm:b.get("calm")==="on"})};const r=i("#offer-clear",e);r&&(r.onclick=()=>l({title:""}))}const a=i("#btn-founder",e);a&&(a.onclick=()=>ds("Fondateur",()=>H("reglages"))),i("#btn-export",e).onclick=async()=>{try{const l=await w.exportMyData(),r=new Blob([JSON.stringify(
l,null,2)],{type:"application/json"}),d=document.createElement("a");d.href=URL.createObjectURL(r),d.download="yadupeuple-mes-donnees.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(d.href),2e3),S("Fichier téléchargé")}catch(l){S(l.message||"Téléchargement impossible.")}},i("#btn-logout",e).onclick=async()=>{await w.signOut(),A(),S("Déconnecté"),On()},
i("#btn-delete",e).onclick=()=>{i("#delete-box").innerHTML=`<div class="error-box" style="margin-top:10px">Supprimer définitivement ton compte, tes points et tes badges ? Tes signalements restent, de façon anonyme.</div>
      <button class="btn btn-danger" id="btn-delete-yes">Oui, supprimer définitivement</button>`,i("#btn-delete-yes").onclick=async()=>{(await w.deleteMyAccount().catch(()=>null))?.ok?(await w.signOut(),A(),S("Compte supprimé")):S("Suppression impossible pour le moment.")}}}function Mo(){q("pseudo",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Mon pseudo</h2><div class="sub">C'est le nom affiché dans le classement.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <form id="pseudo-form">
      <input class="select" style="width:100%;font-size:17px" name="pseudo" value="${v(c.profile?.pseudo||"")}" minlength="3" maxlength="20" autocomplete="off">
      <p class="muted" style="font-size:12.5px;margin:6px 0 12px">De 3 à 20 caractères.</p>
      <button class="btn btn-primary">Enregistrer</button>
    </form>`),i("#btn-close").onclick=A,i("#btn-back").onclick=()=>H("reglages"),setTimeout(()=>i("#pseudo-form input")?.focus(),80),i("#pseudo-form").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim();if(t===c.profile?.pseudo){H("reglages");return}const s=await w.changePseudo(t).catch(n=>n.message);s==="ok"?(S("Pseudo modifié ✅"),H("reglages")):
S(s==="Pseudo deja pris"?"Ce pseudo est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}function Fo(){let e=[];try{e=JSON.parse(localStorage.getItem("ydp_perf")||"[]")}catch{}if(!e.length)return`<p class="muted" style="margin:0 0 8px">Rien encore : ouvre l'appli quelques fois puis reviens ici.</p>`;const t={user:"compte",style:"carte",est:"\
restos",gps:"GPS",fly:"plongée",cards:"liste",idle:"tuiles",statuts:"statuts"},s=n=>(n/1e3).toFixed(1).replace(".",",");return`<p class="muted" style="margin:0 0 8px">Secondes depuis l'ouverture. Tuiles = carte entièrement dessinée.</p>`+e.map(n=>{const o=new Date(n.d).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),a=Object.entries(n.t).sort((r,d)=>r[1]-
d[1]).map(([r,d])=>`${t[r]||r} ${s(d)}`).join(" · "),l=[n.sw?"cache carte":"sans cache carte",n.cached?"restos en cache":"restos réseau",n.welcome?"accueil":"",n.demo?"démo":"",n.net].filter(Boolean).join(", ");return`<div style="margin:0 0 10px;font-size:13px;line-height:1.4"><b>${o}</b> <span class="muted">(${l})</span><br>${a}</div>`}).join("")}function Bn(){const e=be();q("testtools",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Outils du fondateur</h2><div class="sub">Visible seulement sur ton compte.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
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
    ${Fo()}
    <div class="section-title">Affiches</div>
    <div class="set-list"><a class="set-row" href="affiche.html" target="_blank" rel="noopener"><span class="set-ico">🖨️</span><span class="grow">Affiches QR code des restaurants</span><span class="set-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></a></div>`),i("#btn-close").onclick=A,i("#btn-back").onclick=()=>H(),i("#btn-dashboard").onclick=()=>gt(),
i("#btn-wheel").onclick=()=>ia(),i("#test-form").onsubmit=t=>{t.preventDefault();const s=String(new FormData(t.target).get("pos")||"").trim();if(!s)k.set("ydp_test_pos",null),S("Position de test désactivée");else{const[n,o]=s.split(",").map(a=>Number(a.trim()));if(!Number.isFinite(n)||!Number.isFinite(o)||Math.abs(n)>90||Math.abs(o)>180){S("Format attendu : 49.3581, 6.1378");return}k.set("ydp_te\
st_pos",`${n},${o}`),S("Position de test enregistrée")}Be(),oe()}}async function gt(){const e=f=>`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Tableau de bord</h2><div class="sub">${f}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>`,t=()=>{i("#btn-close").onclick=A,i("#btn-back").onclick=()=>Bn()};q("dashboard",`${e("Chargement…")}<div class="adm-loading">⏳</div>`),t();let s;try{s=await w.adminDashboard()}catch(f){if(c.sheetView!=="dashboard")return;q("dashboard",`${e("")}<div class="error-box">${v(f.message)}</div>`),t();return}if(c.sheetView!=="dashboard")return;if(!s?.ok){q("dashboard",`${e("")}<div class="\
error-box">${v(s?.message||"Indisponible.")}</div>`),t();return}const n=s.accounts,o=s.reports,a=f=>Number(f||0).toLocaleString("fr-FR"),l=(f,h)=>f?`<em>+${a(f)} ${h}</em>`:`<em class="zero">0 ${h}</em>`,r=f=>new Date(f).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),d=(f,h)=>{const T=Math.max(1,...s.days.map(m=>m[f])),M=s.days.length-
1;return`<div class="section-title">${h}</div>
      <div class="adm-chart">${s.days.map((m,_)=>`<div class="adm-bar${_===M?" today":""}" style="height:${Math.round(100*m[f]/T)}%" title="${m.day} : ${m[f]}">${m[f]&&m[f]===T?`<b>${m[f]}</b>`:""}</div>`).join("")}</div>
      <div class="adm-axis"><span>il y a 3 semaines</span><span>aujourd'hui</span></div>`},b=(o.salle_21d||0)+(o.drive_21d||0),u=b?Math.round(100*o.salle_21d/b):50,g=(f,h)=>f.length?f.map(h).join(""):`<p class="muted">Rien pour l'instant.</p>`,p=(()=>{const f=s.goals;if(!f)return"";const h=f.retention||{},T=h.cohort||0,M=h.active_7d||0,m=f.target_pct||33,_=T?Math.round(100*M/T):null,E=T?M===0?`Auc\
un des ${a(T)} compte${T>1?"s":""} de 15 jours et plus n'a signalé ces 7 derniers jours.`:`${a(M)} compte${M>1?"s":""} sur ${a(T)} ${M>1?"ont":"a"} signalé ces 7 derniers jours (comptes de 15 jours et plus).`:"Aucun compte de 15 jours ou plus pour l'instant : revenez dans quelques jours.",y=f.lunch||[],L=f.lunch_target||15,P=y.length-1,D=y.length>1?y[P-1]:null,N=Math.max(L,...y.map(C=>C.midi)),O=y.
slice(Math.max(0,P-7),P),ie=O.length?Math.round(10*O.reduce((C,pe)=>C+pe.soir,0)/O.length)/10:0,F=(C,pe)=>pe?C?" ok":" ko":"";return`<div class="section-title">🎯 Objectifs</div>
      <div class="adm-goal${F(_!==null&&_>=m,_!==null)}">
        <div class="adm-goal-top"><strong>${_===null?"—":`${_} %`}</strong><span>Fidélité</span></div>
        <p>${E}</p>
        <small>Objectif : au moins 1 sur 3 (${m} %)${T?` · ${a(h.reported_ever)} ${h.reported_ever>1?"ont":"a"} déjà signalé au moins une fois`:""} · ton compte n'est pas compté</small>
      </div>
      <div class="adm-goal${F(D&&D.midi>=L,!!D)}">
        <div class="adm-goal-top"><strong>${D?a(D.midi):"—"}</strong><span>Direct à midi, hier</span></div>
        <p>Restos de la zone ${v(f.zone||"")} qui ont reçu un signalement entre 12 h et 14 h.</p>
        <div class="adm-chart adm-chart-goal"><div class="adm-target" style="bottom:${(78*L/N).toFixed(1)}px"><span>${L}</span></div>${y.map((C,pe)=>`<div class="adm-bar${pe===P?" today":""}" style="height:${Math.round(100*C.midi/N)}%" title="${C.day} : ${C.midi}">${C.midi&&C.midi===Math.max(...y.map(et=>et.midi))?`<b>${C.midi}</b>`:""}</div>`).join("")}</div>
        <div class="adm-axis"><span>il y a 2 semaines</span><span>aujourd'hui</span></div>
        <small>Objectif : ${L} restos chaque midi · le soir (19 h-21 h) : ${String(ie).replace(".",",")} resto${ie>1?"s":""} en moyenne sur 7 jours</small>
      </div>`})();q("dashboard",`${e(`Mis à jour à ${new Date(s.generated_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"})}`)}
    <div class="adm-kpis">
      <div class="adm-kpi"><strong>${a(n.total)}</strong><span>comptes</span>${l(n.today,"aujourd'hui")}</div>
      <div class="adm-kpi"><strong>${a(n.active_7d)}</strong><span>actifs sur 7 jours</span><em class="zero">${a(n.with_report)} ${n.with_report>1?"ont":"a"} déjà signalé</em></div>
      <div class="adm-kpi"><strong>${a(o.total)}</strong><span>signalements</span>${l(o.today,"aujourd'hui")}</div>
      <div class="adm-kpi" id="adm-goto-fb" role="button" tabindex="0" style="cursor:pointer"><strong>${a(s.feedback.total)}</strong><span>avis reçus ›</span>${s.feedback.to_answer?`<em>${a(s.feedback.to_answer)} sans réponse</em>`:l(s.feedback.week,"sur 7 jours")}</div>
    </div>
    ${p}
    <div class="section-title">📍 Restos signalés aujourd'hui${(s.today_restos||[]).length?` (${(s.today_restos||[]).length})`:""}</div>
    ${(s.today_restos||[]).length?s.today_restos.map(f=>`<div class="adm-row adm-resto"><span><i style="background:${{calme:"#22C55E",modere:"#EAB308",frequente:"#F97316",tres_frequente:"#EF4444"}[f.last_level]||"#9CA3AF"}"></i>${v(f.name)}<small>${v(f.city||"")} · dernier à ${new Date(f.last_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ")}</small></span><b>${a(f.n)} <em>(Drive ${a(f.drive)})</em></b></div>`).join(""):`<div class="adm-row"><span>Aucun signalement pour l'instant aujourd'hui.</span></div>`}
    ${d("reports","📍 Signalements par jour")}
    ${d("signups","🙋 Nouveaux comptes par jour")}
    <div class="section-title">Salle ou drive (3 semaines)</div>
    <div class="adm-split"><div style="width:${u}%;background:#14B8A6"></div><div style="width:${100-u}%;background:#0B1F3A"></div></div>
    <div class="adm-axis"><span>🪑 Salle ${a(o.salle_21d)}</span><span>🚗 Drive ${a(o.drive_21d)}</span></div>
    <div class="section-title">🏙️ Villes (3 semaines)</div>
    ${g(s.cities,f=>`<div class="adm-row"><span>${v(f.city)}</span><b>${a(f.n)}</b></div>`)}
    <div class="section-title">🏅 Les plus actifs (3 semaines)</div>
    ${g(s.top,(f,h)=>`<div class="adm-row"><span>${h+1}. ${v(f.pseudo)}</span><b>${a(f.n)}</b></div>`)}
    <div class="section-title" id="adm-fb-title">💬 Derniers avis${s.feedback.to_answer?` (${a(s.feedback.to_answer)} sans réponse)`:""}</div>
    ${g(s.feedback.last,f=>`<div class="adm-fb"><small>${v(f.pseudo)} · ${r(f.created_at)}${f.context?` · ${v(f.context)}`:""}</small>${v(f.message)}
      ${f.reply?`<div class="adm-reply"><small>Ta réponse · ${r(f.replied_at)} · ${f.reply_read_at?"lue ✓":"pas encore lue"}</small>${v(f.reply)}</div>`:""}
      ${f.can_reply?`<button type="button" class="adm-answer" data-fb="${f.id}">${f.reply?"Modifier ma réponse":"Répondre"}</button>`:f.can_reply===!1?'<small class="adm-noreply">Envoyé sans compte : pas de réponse possible.</small>':""}</div>`)}
    <div class="section-title">⚠️ Erreurs de l'appli (24 h)</div>
    <p class="muted" style="margin:0 0 6px">${s.errors.rows_24h?`${a(s.errors.rows_24h)} erreur${s.errors.rows_24h>1?"s différentes":""}, ${a(s.errors.hits_24h)} fois en tout.`:"Aucune erreur ces dernières 24 h ✅"}</p>
    ${s.errors.rows_24h?g(s.errors.last,f=>`<div class="adm-fb"><small>${r(f.created_at)} · ${v(f.screen||"?")} · v${v(f.app_version||"?")} · ×${a(f.hits)}</small>${v(f.message)}</div>`):""}
    <div class="section-title">En plus</div>
    <div class="adm-row"><span>🚀 Badges Pionnier donnés</span><b>${a(n.testeur_badges)} / 100</b></div>
    <div class="adm-row"><span>🤝 Comptes venus par parrainage</span><b>${a(n.referred)}</b></div>
    <div class="adm-row"><span>🔔 Comptes avec les alertes activées</span><b>${a(n.push_users)}</b></div>
    <div class="adm-row"><span>🔔 Alertes « c'est calme » envoyées (7 jours)</span><b>${a(s.push.sent_7d)}</b></div>
    <div class="adm-row"><span>⭐ Favoris enregistrés</span><b>${a(n.favorites)}</b></div>
    <button class="btn btn-ghost" id="btn-dash-refresh" style="margin-top:14px">🔄 Actualiser</button>`),t(),i("#adm-goto-fb").onclick=()=>i("#adm-fb-title").scrollIntoView({block:"start",behavior:"smooth"}),document.querySelectorAll("#sheet-body .adm-answer").forEach(f=>f.onclick=()=>Ja(s.feedback.last.find(h=>String(h.id)===f.dataset.fb))),i("#btn-dash-refresh").onclick=()=>gt()}function Co(){
let e=k.get("ydp_device");if(!e||!/^[A-Za-z0-9_-]{16,64}$/.test(e)){const t=new Uint8Array(16);crypto.getRandomValues(t),e=Array.from(t,s=>s.toString(16).padStart(2,"0")).join(""),k.set("ydp_device",e)}return e}async function Hn(e){const t=c.user?.id;if(c.user=e,(!e||e.id!==t)&&(R.badges=null,R.rank={},R.podium=null,R.fav=null),i("#btn-account").classList.toggle("logged",!!e),e&&e.id!==t){const s=!i(
"#welcome").hidden;if(i("#welcome").hidden=!0,ct&&Ee(!1),s&&ms(),k.set("ydp_seen_welcome","1"),k.get("ydp_known_account")||(k.set("ydp_known_account","1"),Date.now()-new Date(e.created_at||0).getTime()<10*6e4&&G("compte-cree")),w.registerDevice(Co()),setTimeout(No,4e3),setTimeout(()=>{z.load().catch(()=>{}),An()},2500),Kt=0,setTimeout(ln,3e3),await Promise.all([we(),wo()]),Je&&c.profile&&c.profile.
pseudo!==Je&&S(`Pseudo « ${Je} » déjà pris : tu peux le changer dans Réglages.`,4500),Je=null,go(),bo(c.profile?.pseudo)){setTimeout(vo,600);return}if(c.sheetView==="auth"){const n=ft;ft=null,n?n():ye()?xn("compte"):(S(`Bienvenue ${c.profile?.pseudo||""} 👋`),A())}}e||(c.profile=null,c.favorites.clear())}const Nn=["Venu pour manger, pas pour poireauter.","Le parking, c'est pas un camping.",
"J'ai une pause déjeuner, pas un congé sabbatique.","Pas venu pour camper au drive.","Pas besoin de poser un RTT pour un burger."],Po=()=>document.documentElement.classList.toggle("on-welcome",!i("#welcome").hidden);new MutationObserver(Po).observe(i("#welcome"),{attributes:!0,attributeFilter:["hidden"]});function On(){const e=i("#welcome");e.hidden=!1,Cs(e),k.get(ce)&&!document.querySelector(".\
invite-note")&&i(".welcome-actions").insertAdjacentHTML("beforebegin",`<p class="invite-note">🎉 Un ami t'a invité : crée ton compte, ton 1er signalement vous rapporte des points à tous les deux.</p>`);let t=0;const s=i("#slogan"),n=setInterval(()=>{if(e.hidden){clearInterval(n);return}s.style.opacity=0,setTimeout(()=>{t=(t+1)%Nn.length,s.textContent=Nn[t],s.style.opacity=1},350)},3500),o=d=>{
ya(e,d?.currentTarget),k.set("ydp_seen_welcome","1"),G("sans-compte"),ms()},a=()=>{Ee(!0),te()};i("#welcome-skip").onclick=o,e.querySelectorAll("[data-go]").forEach(d=>{d.onclick=d.dataset.go==="carte"?o:a}),k.get("ydp_known_account")&&e.querySelectorAll("#welcome-login, [data-go=compte]").forEach(d=>{d.textContent="Me connecter"}),(k.get("ydp_known_account")||k.get(ce))&&(i("#welcome-login").className=
"btn btn-primary",i("#welcome-skip").className="btn btn-ghost-light",i("#welcome-skip").before(i("#welcome-login"))),i("#welcome-login").onclick=a;const l=i("#welcome-have");l&&(l.hidden=!!k.get("ydp_known_account"),l.onclick=()=>{Ee(!0),te("",null,"login")});const r=new URLSearchParams(location.search);r.has("inscription")?(Ee(!0),te("",null,"signup")):r.has("connexion")&&(Ee(!0),te("",null,"logi\
n"))}function Ze(){ne("cards"),setTimeout(Rs,2500),nt=!1,Gs(),document.body.classList.remove("intro"),oe(),setTimeout(Gn,900),setTimeout(Jt()?Do:Ro,900)}const Vn=[{icon:"🗺️",title:"Les couleurs",html:`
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
    <p class="tuto-small" data-nologin>La carte se consulte sans compte. Un compte gratuit sert à signaler.</p>`}],jo={icon:"📍",title:"Autorise ta position",html:`
    <p>Elle sert à te montrer les fast-foods autour de toi, et à vérifier que tu es sur place quand tu signales.</p>
    <p><b>On ne l'enregistre pas, on ne te suit pas, et les autres ne la voient jamais.</b></p>
    <p class="tuto-small">Sans elle, tu ne peux pas signaler.</p>`,gps:!0};async function Un(){try{return(await navigator.permissions.query({name:"geolocation"})).state}catch{return"prompt"}}let us=!1;async function Gn(){const e=()=>k.get("ydp_tuto")||c.sheetView||document.querySelector(".badge-pop, .tuto-pop");if(us||e())return;us=!0;const t=I()?"granted":navigator.geolocation?await Un():"denied";
if(us=!1,e())return;k.set("ydp_tuto","1");const s=i("#zone-pick");s&&(s.hidden=!0);const n=t==="prompt"?[...Vn,jo]:Vn;let o=0;const a=document.createElement("div");a.className="badge-pop tuto-pop";const l=()=>{const b=n[o];a.innerHTML=`
      <div class="bp-card tuto-card" role="dialog" aria-label="Comment ça marche">
        <button type="button" class="tuto-skip">${b.gps?"Plus tard":"Passer"}</button>
        <div class="tuto-icon">${b.icon}</div>
        <div class="bp-name">${b.title}</div>
        <div class="tuto-body">${b.html}</div>
        <div class="tuto-dots">${n.map((u,g)=>`<i class="${g===o?"on":""}"></i>`).join("")}</div>
        <button type="button" class="btn btn-primary bp-btn tuto-next">${b.gps?"Autoriser ma position":o<n.length-1?"Suivant":"C'est parti !"}</button>
      </div>`,c.user&&a.querySelector("[data-nologin]")?.remove(),i(".tuto-next",a).onclick=()=>{b.gps?(d(),de(!0)):o<n.length-1?(o++,l()):(d(),r())},i(".tuto-skip",a).onclick=()=>{d(),b.gps||t!=="prompt"?r():de(!0)}},r=()=>{t==="granted"?Ce():t==="denied"?na():!I()&&!Se()&&qt()},d=()=>{a.classList.remove("show"),a.classList.add("hide"),setTimeout(()=>a.remove(),260)};l(),document.body.appendChild(
a),requestAnimationFrame(()=>a.classList.add("show"))}const ht=[['[data-tab="profil"]',"Mon profil","Ton niveau, tes points et tes signalements. Plus bas : comment gagner des points et inviter des amis."],['[data-tab="badges"]',"Badges","Les badges gagnés, et ce qu'il faut faire pour avoir les autres. Touche un badge pour le voir en couleur."],['[data-tab="classement"]',"Classement","Ta place ce \
mois-ci, depuis le début et entre amis."],['[data-tab="favoris"]',"Favoris","Tes restos préférés. Touche l'étoile sur la fiche d'un resto pour l'ajouter ici."],["#btn-custom","Ton image et ta bannière","Change-les ici, ou en touchant ton image. D'autres se débloquent avec les niveaux et les badges."],["#btn-settings","Réglages","Ton pseudo, les alertes quand un favori est calme, et l'endro\
it pour donner ton avis."]];function Wn(){if(k.get("ydp_visite")||!c.user||c.sheetView!=="account"||i("#sheet").hidden||document.querySelector(".visite")||!i("#btn-avatar"))return;if(document.querySelector(".badge-pop")){setTimeout(Wn,900);return}k.set("ydp_visite","1");const e=document.createElement("div");e.className="visite tuto-pop",e.innerHTML='<div class="vi-trou"></div><div class="vi-bulle"\
 role="dialog" aria-live="polite"></div>',document.body.appendChild(e);let t=0;const s=()=>{const a=i(`#sheet-body ${ht[t][0]}`);if(!a){n();return}i("#sheet-body").scrollTop=0,a.scrollIntoView({block:"nearest",inline:"center"});const l=a.getBoundingClientRect(),r=i(".vi-trou",e),d=i(".vi-bulle",e);Object.assign(r.style,{left:`${l.left-5}px`,top:`${l.top-5}px`,width:`${l.width+10}px`,height:`${l.height+
10}px`}),d.style.top=`${l.bottom+20}px`,d.style.setProperty("--x",`${l.left+l.width/2-d.getBoundingClientRect().left}px`)},n=()=>{removeEventListener("resize",s),e.remove()},o=()=>{const[,a,l]=ht[t],r=t===ht.length-1;i(".vi-bulle",e).innerHTML=`<b>${a}</b><p>${l}</p>
      <div class="tuto-dots">${ht.map((d,b)=>`<i class="${b===t?"on":""}"></i>`).join("")}</div>
      <div class="vi-bas">${r?"":'<button type="button" class="btn btn-ghost">Passer</button>'}<button type="button" class="btn btn-primary">${r?"C'est compris":"Suivant"}</button></div>`,i(".btn-primary",e).onclick=()=>{r?n():(t++,o())},r||(i(".btn-ghost",e).onclick=n),s()};o(),addEventListener("resize",s)}const yt={center:[4.2,46.2],zoom:4.8};let Z=!1;function ps(e){const t=111320*Math.cos(e.lat*
Math.PI/180),s=[];for(const l of c.establishments.values()){const r=(l.lng-e.lng)*t,d=(l.lat-e.lat)*111320;s.push(r*r+d*d)}if(!s.length)return 13.5;s.sort((l,r)=>l-r);const n=Math.sqrt(s[Math.min(2,s.length-1)])*1.15,o=Math.max(120,Math.min(innerWidth,innerHeight-280)/2),a=Math.log2(78271.5*Math.cos(e.lat*Math.PI/180)*o/Math.max(n,1));return Math.max(10.5,Math.min(13.5,a))}let Jn=0;function Zn(e,t){
const s=++Jn,n=Date.now()+1500,o=e?I()?ps(e):e.zoom:0,a=e?[o-6,o-4,o-2,o].filter(u=>u>5.5).map(u=>({center:[e.lng,e.lat],zoom:u})):[];a.unshift(yt),a.push(yt);let l=null,r=!1;$.on("render",d);function d(){r=!0}const b=setInterval(()=>{if(s!==Jn){clearInterval(b),$.off("render",d);return}const u=Date.now()>n||ue;!u&&(!$.isStyleLoaded()||l&&!(r&&$.areTilesLoaded()))||(l=u?yt:a.shift(),l&&!ue&&(r=!1,
$.jumpTo(l)),!(l&&!u)&&(clearInterval(b),$.off("render",d),t()))},30)}function ms(){if(Z)return;Z=!0,k.get("ydp_tuto")&&Ce();const e=()=>{if(ue){s();return}const a=I(),l=()=>{Pe(),setTimeout(s,380)};if(t&&(!a||fe(a.lat,a.lng,t.lat,t.lng)<5e3)){t.pret?l():t.suite=l;return}Zn(a||Se(),l)},t=!ue&&!I()&&Se();t&&Zn(t,()=>{t.pret=!0,t.suite?.()});const s=()=>{let a=0;const l=Date.now(),r=setInterval(()=>{
a=!$.isMoving()&&$.getZoom()>=8&&Date.now()-l>800?a+1:0,(a>=2||Date.now()-l>7e3)&&(clearInterval(r),Ze())},200),d=I();if(ne("fly"),nt=!0,ze=!0,d)Ye=!1,$.flyTo({center:[d.lng,d.lat],zoom:ps(d),duration:$.getZoom()>8?1300:1900,curve:1.42,essential:!0});else if(c.establishments.size){const b=Se();b?$.flyTo({center:[b.lng,b.lat],zoom:b.zoom,duration:1800,curve:1.42,essential:!0}):($.fitBounds(Ea,{padding:{
top:80,bottom:190,left:20,right:20},duration:1600}),k.get("ydp_tuto")&&setTimeout(qt,1800),setTimeout(Ze,1800))}else Ze()},n=()=>c.establishments.size>0;if(I()&&n()){e();return}!n()&&ue&&S("Chargement des fast-foods…",4e3);const o=a=>{const l=Date.now(),r=setInterval(()=>{const d=Date.now()-l;(I()||d>a)&&(n()||d>2e4)&&(clearInterval(r),e())},150)};navigator.permissions?.query?navigator.permissions.
query({name:"geolocation"}).then(a=>o(a.state==="granted"?3500:900)).catch(()=>o(900)):o(900)}let Ye=!0,fs=null;function bs(e){c.gps={lat:e.coords.latitude,lng:e.coords.longitude,accuracy:e.coords.accuracy,t:Date.now()}}function Ce(e=!1){if(navigator.geolocation){if(fs!==null){if(!e)return;navigator.geolocation.clearWatch(fs)}navigator.geolocation.getCurrentPosition(t=>{c.gps||(bs(t),ne("gps"),rt(
c.gps.lat,c.gps.lng),Be())},()=>{},{enableHighAccuracy:!1,maximumAge:6e5,timeout:4e3}),fs=navigator.geolocation.watchPosition(t=>{const s=!c.gps;bs(t),mt&&mt(),s&&rt(c.gps.lat,c.gps.lng),Be(),Kn(),Ye&&c.sheetView==="detail"&&c.selectedId&&J(c.selectedId),Ye&&!be()&&Z&&(Ye=!1,$.flyTo({center:[c.gps.lng,c.gps.lat],zoom:13}))},()=>{},{enableHighAccuracy:!0,maximumAge:1e3,timeout:2e4})}}const qo=80,wt=()=>new Date().
toLocaleDateString("fr-CA",{timeZone:"Europe/Paris"});let Yn=0;function Kn(){if(!Z||c.sheetView||document.querySelector("#nudge, .tuto-pop, .badge-pop"))return;const e=I();if(!e||e.accuracy&&e.accuracy>80||k.get("ydp_nudge_day")===wt()||Le||Date.now()-Yn<1e4)return;Yn=Date.now();let t=null;const s=.002,n=.003;if(c.establishments.forEach(l=>{if(Math.abs(l.lat-e.lat)>s||Math.abs(l.lng-e.lng)>n)return;
const r=fe(e.lat,e.lng,l.lat,l.lng);r>qo||t&&r>=t.d||le(l)?.open===!1&&!ut(l)||(t={e:l,d:r})}),!t)return;k.set("ydp_nudge_day",wt());const o=document.createElement("div");o.id="nudge",o.className="nudge",o.innerHTML=`<div class="nudge-t"><b>📍 Tu es chez ${v(t.e.name)}</b><span>Y'a du peuple ?</span></div>
    <button class="btn btn-primary" id="nudge-go">Signaler</button>
    <button class="nudge-x" id="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(o);const a=()=>o.remove();i("#nudge-x").onclick=a,i("#nudge-go").onclick=()=>{a(),We(t.e.id)},setTimeout(a,2e4)}setInterval(Kn,15e3);const Ke={id:"voir-badges",texte:"Dans ton profil, touche un badge pour le voir en couleur",fin:"2027-01-20"};k.get("ydp_tuto")||k.set("ydp_nouveau",Ke.id);function Ro(){
if(B||k.get("ydp_nouveau")===Ke.id||wt()>Ke.fin||c.sheetView||$t())return;k.set("ydp_nouveau",Ke.id);const e=document.createElement("div");e.id="nudge",e.className="nudge nouveau",e.innerHTML=`<div class="nudge-t"><b>Nouveau</b><span>${v(Ke.texte)}</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),8e3)}function Do(){if(c.sheetView||document.getElementById("nudge"))return;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🕒 Jour de fête</b><span>Horaires à vérifier avant de partir<\
/span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),12e3)}let vs=!1;const $t=()=>!!document.querySelector("#nudge, .badge-pop, .tuto-pop")||!i("#zone-pick")?.hidden||!k.get("ydp_tuto")&&!vs;let Xn=!1;function Io(){if(Xn||!c.user||B||!Z||c.sheetView||document.hidden||!Qt()||$t())return;const e=+k.
get("ydp_short_n")||0;if(e>=3||Date.now()-(+k.get("ydp_short_t")||0)<10*864e5)return;Xn=!0,k.set("ydp_short_n",String(e+1)),k.set("ydp_short_t",String(Date.now()));const t=document.createElement("div");t.id="nudge",t.className="nudge",t.innerHTML=`<div class="nudge-t"><b>📲 Ajoute un raccourci</b><span>Pour retrouver la carte au resto</span></div>
    <button class="btn btn-primary" id="short-go">Ajouter</button>
    <button class="nudge-x" id="short-x" aria-label="Fermer">✕</button>`,document.body.appendChild(t),i("#short-x").onclick=()=>t.remove(),i("#short-go").onclick=()=>{t.remove(),es()}}let Qn=!1;function zo(){if(Qn||c.user||!Z||c.sheetView||B||$t()||Date.now()-(+k.get("ydp_join_x")||0)<3*864e5)return;Qn=!0;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div cl\
ass="nudge-t"><b>Crée ton compte</b><span>Gratuit, en 10 secondes</span></div>
    <button class="btn btn-primary" id="join-go">C'est parti</button>
    <button class="nudge-x" id="join-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#join-x").onclick=()=>{k.set("ydp_join_x",String(Date.now())),e.remove()},i("#join-go").onclick=()=>{e.remove(),te("",null,"signup")},G("bandeau-compte")}setTimeout(()=>{const e=()=>{zo(),Oo(),Io()};e(),setInterval(e,8e3)},12e3);const kt=()=>"serviceWorker"in navigator&&"PushManager"in window&&
"Notification"in window;function Bo(e){const t="=".repeat((4-e.length%4)%4),s=atob((e+t).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...s].map(n=>n.charCodeAt(0)))}async function _t(){const e=await navigator.serviceWorker.getRegistration();return e?e.pushManager.getSubscription():null}function Ho(){return c.user?kt()?`<div class="set-card" id="push-card">
    <div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s" id="push-sub">Reçois une notif quand un de tes restos favoris est calme (pas plus de 3 par jour).</div></div></div>
    <button type="button" class="btn btn-primary" id="btn-push" disabled>…</button>
    <button type="button" class="btn btn-ghost" id="btn-push-test" hidden style="margin-top:8px">📳 M'envoyer une notification test</button>
  </div>`:ee()&&!un()?`<div class="set-card"><div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s">Pour les recevoir sur iPhone, ajoute d'abord le raccourci sur ton écran d'accueil.</div></div></div></div>`:"":""}async function ea(){const e=await w.pushPublicKey();if(!e)throw new Error("Alertes pas encore disponibles, \
réessaie plus tard.");const t=await navigator.serviceWorker.ready,s={userVisibleOnly:!0,applicationServerKey:Bo(e)};let n=await t.pushManager.getSubscription();if(!n)try{n=await t.pushManager.subscribe(s)}catch(a){await new Promise(l=>setTimeout(l,1500)),n=await t.pushManager.subscribe(s).catch(()=>{throw a})}const o=await w.savePushSubscription(n.toJSON());if(o&&o.ok===!1)throw new Error("Imposs\
ible d'activer les alertes.");k.set("ydp_push_on","1")}async function ta(){try{if(await Notification.requestPermission()!=="granted"){S("Notifications refusées");return}await ea(),S("Alertes activées 🔔")}catch(e){const t=String(e?.message||"");S(/push service|registration failed|AbortError/i.test(t)||e?.name==="AbortError"?`Ton téléphone n'arrive pas à joindre le service de notifications ${ee()?
"d'Apple":"de Google"}. Redémarre-le, puis réessaie.`:t||"Impossible d'activer les alertes.",6e3)}}async function No(){try{if(B||!c.user||!kt()||Notification.permission!=="granted")return;(k.get("ydp_push_on")||await _t())&&await ea()}catch{}}let sa=!1;function Oo(){if(sa||B||!c.user||!Z||c.sheetView||$t()||!k.get("ydp_push_on")||!kt()||Notification.permission!=="default"||Date.now()-(+k.get("yd\
p_push_lost_t")||0)<7*864e5)return;sa=!0,k.set("ydp_push_lost_t",String(Date.now()));const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🔕 Tes alertes se sont coupées</b><span>L'autorisation a sauté</span></div>
    <button class="btn btn-primary" id="push-go">Réactiver</button>
    <button class="nudge-x" id="push-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#push-x").onclick=()=>e.remove(),i("#push-go").onclick=()=>{e.remove(),ta()}}async function Vo(e){const t=i("#btn-push",e);if(!t)return;const s=i("#push-sub",e),n=async()=>{const a=Notification.permission,l=a==="granted"?await _t().catch(()=>null):null;if(a==="denied"){t.hidden=!0,s.textContent=
"Les notifications sont bloquées pour cette appli : autorise-les dans les réglages du téléphone.";return}t.hidden=!1,t.disabled=!1,t.textContent=l?"Désactiver les alertes":"Activer les alertes",t.className=l?"btn btn-ghost":"btn btn-primary",t.dataset.on=l?"1":"",o&&(o.hidden=!l)},o=i("#btn-push-test",e);o&&(o.onclick=async()=>{o.disabled=!0;const a=o.textContent;o.textContent="Envoi…";try{
const l=await _t().catch(()=>null);l&&await w.savePushSubscription(l.toJSON()).catch(()=>{});const r=await w.pushTest(l?.endpoint);S(r?.message||(r?.ok?"Notification envoyée":"Envoi impossible"),4500)}catch(l){S(l.message||"Envoi impossible")}o.textContent=a,o.disabled=!1}),t.onclick=async()=>{if(t.disabled=!0,t.dataset.on){k.set("ydp_push_on",null);const a=await _t().catch(()=>null);a&&(await w.
deletePushSubscription(a.endpoint).catch(()=>{}),await a.unsubscribe().catch(()=>{})),S("Alertes désactivées")}else await ta();n()},n()}!B&&"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}));function gs(e){if(ye()){xn("gps");return}const t=navigator.userAgent,s=/iPhone|iPad|iPod/.test(t)||navigator.platform===
"MacIntel"&&navigator.maxTouchPoints>1,n=window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone,o=e==="off",a=o?s?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Active-le, puis descends sur <b>Safari</b> (ou l'appli) › <b>Lorsque l'app est active</b>."]:["Fais glisser le haut de l'écran vers le bas.",
"Active <b>Localisation</b> (ou <b>Position</b>)."]:s?n?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Choisis <b>Safari</b> (ou « Sites web Safari ») › <b>Lorsque l'app est active</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Dans Safari, touche <b>aA</b> (ou l'icône à gauche de l'adresse) › <b>Réglages du site web\
</b>.","<b>Position</b> › <b>Autoriser</b> (ou « Demander »).","Si ça ne marche pas : Réglages du téléphone › Confidentialité › Service de localisation › Safari › <b>Lorsque l'app est active</b>."]:n?["Appui long sur l'icône <b>Y'a du peuple ?</b> › <b>Infos sur l'appli</b>.","<b>Autorisations</b> › <b>Position</b> › <b>Autoriser</b>.","Reviens ici et touche <b>Réessayer</b\
>."]:["Touche l'icône à gauche de l'adresse (🔒 ou ⚙️) en haut.","<b>Autorisations</b> (ou Paramètres du site) › <b>Position</b> › <b>Autoriser</b>.","Recharge la page."];q("gpshelp",`
    <div class="sheet-head">
      <div class="grow"><h2>${o?"Active la localisation":"Autorise la localisation"}</h2>
        <div class="sub">${o?"La localisation du téléphone est coupée.":"Elle a été refusée : le navigateur ne peut plus la redemander tout seul."}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <ol class="gps-steps">${a.map(l=>`<li>${l}</li>`).join("")}</ol>
    <div class="hint">Ta position sert à trouver les restos proches et à signaler. On ne l'enregistre pas et les autres ne la voient jamais.</div>
    <button class="btn btn-primary" id="btn-gps-retry" style="width:100%">Réessayer</button>`),i("#btn-close").onclick=A,i("#btn-gps-retry").onclick=()=>{A(),de()}}function na(){S("Sans la localisation, tu ne peux pas signaler. Touche ici pour l'activer.",7e3),setTimeout(()=>{!Se()&&!c.sheetView&&!I()&&qt()},7200)}function de(e=!1){if(!navigator.geolocation){S("Ce navigateur ne donne pas la posit\
ion.");return}navigator.geolocation.getCurrentPosition(t=>{bs(t),Ye=!1,e&&(G("position-ok"),rt(c.gps.lat,c.gps.lng)),Be(),$.flyTo({center:[c.gps.lng,c.gps.lat],zoom:e?ps(c.gps):14}),c.sheetView==="detail"&&c.selectedId&&J(c.selectedId),Ce(!0)},t=>{if(e){G(t.code===1?"position-refusee":"position-introuvable"),na();return}t.code===1?gs("denied"):t.code===2?gs("off"):S("Position introuvable pour l'in\
stant, réessaie dehors ou dans un instant.")},{enableHighAccuracy:!0,maximumAge:3e4,timeout:15e3})}window.askLocation=de,i("#toast").addEventListener("click",()=>{i("#toast").dataset.action==="gps"&&(i("#toast").hidden=!0,de())}),i("#btn-locate").addEventListener("click",()=>{const e=I();e?$.flyTo({center:[e.lng,e.lat],zoom:14}):de()});function aa(e){const t=i("#offline");t.innerHTML=`<span>📡 ${v(
e)}</span><button type="button">Réessayer</button>`,t.hidden=!1,t.querySelector("button").onclick=()=>location.reload()}window.addEventListener("offline",()=>aa("Pas de connexion internet.")),window.addEventListener("online",()=>{c.establishments.size?(i("#offline").hidden=!0,Oe()):location.reload()});let ue=!1;function Pe(){if(ue)return;ue=!0,k.set("ydp_v",dt);const e=document.documentElement;e.
classList.add("boot-out"),setTimeout(()=>e.classList.remove("booting","boot-out"),450)}async function Uo(){B&&(i("#demo-banner").hidden=!1),w.onAuthChange(Hn,Tn);const e=await w.getUser().catch(()=>null);e&&w.cameFromRecoveryLink()&&setTimeout(Tn,2500),ne("user"),Hn(e).catch(()=>{}),document.body.classList.add("intro"),$.jumpTo(yt),!e&&!new URLSearchParams(location.search).has("carte")&&(K.welcome=
!0,On(),Pe()),setTimeout(Pe,6e3);const t=new URLSearchParams(location.search).get("r");try{Ba()?(K.cached=!0,ne("est"),ae(),t&&!c.establishments.has(t)?await it().catch(()=>{}):(Date.now()-Ys>za||Mt())&&it().catch(()=>{})):(await it(),ne("est"))}catch(s){Pe(),aa(navigator.onLine===!1?"Pas de connexion internet.":s.message||"Impossible de charger les restaurants.");return}i("#offline").hidden=!0,Be(),
i("#welcome").hidden&&k.get("ydp_tuto")?Ce():navigator.geolocation&&Un().then(s=>{s==="granted"&&Ce()});{const s=I()||Se();s&&rt(s.lat,s.lng)}if(t&&c.establishments.has(t))Z=vs=!0,Pe(),i("#welcome").hidden=!0,ze=!0,$.jumpTo({center:[c.establishments.get(t).lng,c.establishments.get(t).lat],zoom:15}),Ze(),U(t);else if(B&&new URLSearchParams(location.search).has("resto")){Z=!0,Pe(),i("#welcome").hidden=
!0,ze=!0;const s=c.establishments.get("1410c6a8-46d9-4d6c-83f2-c98b8c7a4c42");s&&$.jumpTo({center:[s.lng,s.lat],zoom:13.5}),Ze(),H("reglages").then(()=>setTimeout(()=>i("#sheet-body .set-resto")?.scrollIntoView({block:"start",behavior:"smooth"}),350)).catch(()=>{})}else i("#welcome").hidden&&ms();await Oe(),ne("statuts"),setInterval(()=>{document.hidden||Oe(!0)},je),document.addEventListener("visi\
bilitychange",()=>{document.hidden||(Oe(),ln())})}Uo(),window.__ydp={state:c,map:$,openDetail:U,openReport:We,openAccount:te,openSearch:kn,openShare:Ue,renderAccount:H,renderAuth:W},(()=>{const e=i("#cards"),t=()=>{const s=e.offsetHeight||140;document.documentElement.style.setProperty("--cards-h",s+"px")};window.ResizeObserver&&new ResizeObserver(t).observe(e),window.addEventListener("resize",t),t()})(),
(()=>{const e=i("#sheet");let t=null,s=0,n=0;const o=l=>!e.classList.contains("full")&&(l.target.closest(".sheet-grip")||l.target.closest(".sheet-head")&&!l.target.closest("button, a, input"));e.addEventListener("touchstart",l=>{o(l)&&(t=l.touches[0].clientY,s=0,n=Date.now(),e.style.transition="none")},{passive:!0}),window.addEventListener("touchmove",l=>{t!==null&&(s=Math.max(0,l.touches[0].clientY-
t),e.style.setProperty("--drag",s+"px"),s>4&&l.preventDefault())},{passive:!1});const a=()=>{if(t===null)return;t=null;const l=s>40&&s/Math.max(1,Date.now()-n)>.5;e.style.transition="transform .2s ease",s>110||l?(e.style.setProperty("--drag",e.offsetHeight+"px"),setTimeout(()=>{A(),e.style.transition="",e.style.setProperty("--drag","0px")},200)):(e.style.setProperty("--drag","0px"),setTimeout(()=>{
e.style.transition=""},200))};window.addEventListener("touchend",a),window.addEventListener("touchcancel",a)})();const Xe=["#14B8A6","#0B1F3A","#F5A524","#22C55E","#0D9488","#1E3A5F","#F97316","#EAB308"];function Qe(e=0){const t=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Paris"}).slice(0,7).split("-").map(Number);return new Date(Date.UTC(t[0],t[1]-1+e,1)).toISOString().slice(0,10)}const oa=e=>{
const t=new Date(`${e}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return t.charAt(0).toUpperCase()+t.slice(1)};function xt(e){const t=Math.floor(4294967295/e)*e,s=new Uint32Array(1);do crypto.getRandomValues(s);while(s[0]>=t);return s[0]%e}function Go(){const e=window.AudioContext||window.webkitAudioContext;if(!e)return{tick(){},win(){},muted:!0};const t=new e,s=t.createGain();
s.gain.value=.9,s.connect(t.destination);const n=(a,l,r,d="triangle",b=.3)=>{const u=t.createOscillator(),g=t.createGain();u.type=d,u.frequency.setValueAtTime(a,l),g.gain.setValueAtTime(1e-4,l),g.gain.exponentialRampToValueAtTime(b,l+.01),g.gain.exponentialRampToValueAtTime(1e-4,l+r),u.connect(g),g.connect(s),u.start(l),u.stop(l+r+.05)};let o=0;return{muted:!1,resume(){t.state==="suspended"&&t.resume()},
tick(){if(this.muted)return;const a=t.currentTime;a-o<.035||(o=a,n(1800,a,.035,"square",.12),n(900,a,.05,"triangle",.1))},win(){if(this.muted)return;const a=t.currentTime+.05;[[523,0],[659,.12],[784,.24],[1047,.36]].forEach(([l,r])=>n(l,a+r,.22,"triangle",.28)),[523,659,784,1047].forEach(l=>n(l,a+.52,1.1,"triangle",.18)),[1568,2093].forEach((l,r)=>n(l,a+.56+r*.1,.5,"sine",.08))}}}async function ia(e=Qe(
-1)){A(),document.getElementById("wheel")?.remove();const t=e<Qe(0),s=document.createElement("div");s.id="wheel",s.innerHTML=`<button class="wh-x" aria-label="Fermer">✕</button><button class="wh-snd" aria-label="Son">🔊</button>
    <div class="wh-head"><img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><div class="wh-t">Tirage au sort</div><div class="wh-m">${oa(e)}${t?"":" · essai"}</div></div>
    <div class="wh-stage"><div class="wh-ptr"></div><canvas width="900" height="900"></canvas><div class="wh-hub"></div></div>
    <div class="wh-now">⏳</div>
    <div class="wh-info"></div>
    <div class="wh-actions"><button class="btn btn-dark wh-go" disabled>Lancer la roue 🎡</button>
      <div class="wh-tabs"><button data-m="${Qe(-1)}" class="${t?"on":""}">${oa(Qe(-1))}</button><button data-m="${Qe(0)}" class="${t?"":"on"}">Essai (mois en cours)</button></div></div>
    <div class="wh-win" hidden></div>`,document.body.appendChild(s);const n=y=>s.querySelector(y),o=Go();o.muted=k.get("ydp_wheel_mute")==="1",n(".wh-snd").textContent=o.muted?"🔇":"🔊",n(".wh-snd").onclick=()=>{o.muted=!o.muted,k.set("ydp_wheel_mute",o.muted?"1":null),n(".wh-snd").textContent=o.muted?"🔇":"🔊"},n(".wh-x").onclick=()=>s.remove(),s.querySelectorAll(".wh-tabs button").forEach(
y=>{y.onclick=()=>{s.classList.contains("spinning")||ia(y.dataset.m)}});let a;try{a=await w.drawWheel(e)}catch(y){n(".wh-now").textContent=y.message;return}if(!a?.ok){n(".wh-now").textContent=a?.message||"Indisponible.";return}const l=(a.entries||[]).filter(y=>y.tickets>0),r=l.reduce((y,L)=>y+L.tickets,0),d=(y,L)=>`${y.toLocaleString("fr-FR")} ${L}${y>1?"s":""}`;if(n(".wh-info").textContent=`${d(l.
length,"participant")} · ${d(r,"ticket")}`,!l.length){n(".wh-now").textContent="Personne sur la roue pour ce mois-ci.";return}let b=0;const u=l.map((y,L)=>{const P=b;return b+=y.tickets/r*2*Math.PI,{...y,a0:P,a1:b,color:Xe[L%Xe.length]}});u.length>1&&u[u.length-1].color===u[0].color&&(u[u.length-1].color=Xe[u.length%Xe.length===0?1:u.length%Xe.length]);const g=n("canvas"),p=g.getContext("2d"),f=440,
h=450;let T=0;const M=()=>{p.clearRect(0,0,900,900),p.save(),p.translate(h,h),p.rotate(T),u.forEach(y=>{p.beginPath(),p.moveTo(0,0),p.arc(0,0,f,y.a0-Math.PI/2,y.a1-Math.PI/2),p.closePath(),p.fillStyle=y.color,p.fill(),u.length>1&&(p.strokeStyle="#fff",p.lineWidth=4,p.stroke());const L=y.a1-y.a0;if(L>.13){p.save(),p.rotate((y.a0+y.a1)/2-Math.PI/2);const P=Math.max(22,Math.min(44,L*150));p.font=`800\
 ${P}px Inter, system-ui, sans-serif`,p.fillStyle=["#F5A524","#22C55E","#EAB308"].includes(y.color)?"#0B1F3A":"#fff",p.textAlign="right",p.textBaseline="middle";let D=y.pseudo;for(;p.measureText(D).width>f-120&&D.length>3;)D=`${D.slice(0,-2)}…`;p.fillText(D,f-26,0),p.restore()}}),p.restore(),p.beginPath(),p.arc(h,h,f,0,2*Math.PI),p.lineWidth=10,p.strokeStyle="#fff",p.stroke()},m=()=>{const y=(-T%
(2*Math.PI)+2*Math.PI)%(2*Math.PI);return u.find(L=>y>=L.a0&&y<L.a1)||u[u.length-1]};M(),n(".wh-now").textContent=t&&a.done?"":"Prêt ?";const _=(y,L)=>{const P=Math.round(1e3*y.tickets/r)/10;n(".wh-win").innerHTML=`<div class="bp-confetti">${Array.from({length:18},(D,N)=>`<i style="--i:${N}"></i>`).join("")}</div>
      <div class="wh-win-t">🎉 Bravo</div><div class="wh-win-p">${v(y.pseudo)}</div>
      <div class="wh-win-s">${d(y.tickets,"ticket")} sur ${r.toLocaleString("fr-FR")} (${String(P).replace(".",",")} % de chances)</div>
      <div class="wh-win-n">${L||""}</div>`,n(".wh-win").hidden=!1};if(t&&a.done){const y=u.find(L=>L.pseudo===a.done.pseudo)||{pseudo:a.done.pseudo,tickets:a.done.tickets};_(y,`Tirage officiel enregistré le ${new Date(a.done.created_at).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}.`),n(".wh-go").textContent="Tirage déjà fait ✅";
return}const E=n(".wh-go");E.disabled=!1,E.onclick=()=>{E.disabled=!0,s.classList.add("spinning"),n(".wh-win").hidden=!0,o.resume();const y=xt(r);let L=0,P=u[0];for(const me of u){if(y<L+me.tickets){P=me;break}L+=me.tickets}const D=P.a0+(P.a1-P.a0)*(.15+.7*(xt(1e3)/1e3)),N=T,O=N-N%(2*Math.PI),ie=Math.min(22,6+Math.round(u.length/5))+xt(3),F=O-D-2*Math.PI*ie,C=Math.min(1e4,7e3+u.length*30)+xt(1200),
pe=performance.now();let et=null,hs=Math.floor(T/(Math.PI/16));const ra=me=>1-Math.pow(1-me,4),ys=me=>{const ws=Math.min(1,(me-pe)/C);T=N+(F-N)*ra(ws),M();const St=m(),$s=Math.floor(T/(Math.PI/16));if($s!==hs&&(hs=$s,o.tick()),St!==et&&(et=St,n(".wh-now").textContent=St.pseudo),ws<1){requestAnimationFrame(ys);return}if(s.classList.remove("spinning"),n(".wh-now").textContent=P.pseudo,o.win(),!t){_(
P,"Essai : rien n'est enregistré."),E.disabled=!1,E.textContent="Relancer (essai) 🎡";return}_(P,"Enregistrement…"),w.saveDraw(e,P.pseudo).then(ke=>{n(".wh-win-n").textContent=ke?.ok?"Tirage officiel enregistré ✅":ke?.message||"Pas enregistré.",E.textContent=ke?.ok?"Tirage déjà fait ✅":"Lancer la roue 🎡",ke?.ok||(E.disabled=!1)}).catch(ke=>{n(".wh-win-n").textContent=ke.message,E.disabled=
!1})};requestAnimationFrame(ys)}}["gesturestart","gesturechange"].forEach(e=>document.addEventListener(e,t=>{t.target.closest?.("#map")||t.preventDefault()},{passive:!1}));
