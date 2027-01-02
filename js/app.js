/*! © 2026 Y'a du peuple ? (yadupeuple.fr). Tous droits réservés : copie et réutilisation interdites sans accord écrit. */
import{api as $,DEMO as O}from"./api.js?v=344";import{MAP_STYLE_URL as ha,DEFAULT_CENTER as ya,DEFAULT_ZOOM as $a,CONTACT_EMAIL as wa,GOOGLE_CLIENT_ID as Cs,ROUTE as Fs,REFRESH_MS as ze}from"./config.js?v=344";import{LEVELS as Rt,LEVEL_INFO as J,WAIT_INFO as ct,NO_INFO as Dt,levelInfo as It,describeStatus as ee,mainStatus as de,brandShort as js,theoryLevelAt as ka,parisNow as zt,distanceM as ge,fmtDistance as oe,
ago as Ps,levelFromPercent as _a,gDay as qs,dayHours as xa,openDuringHour as Sa,openState as Te,hoursLines as Rs,ferie as dt,estimateRoute as Ds,fmtDuration as Is}from"./levels.js?v=344";import{airbnbize as La,addShieldImage as Ta}from"./mapstyle.js?v=344";import{BRAND_PATHS as Ea}from"./brands.js?v=344";import{suggestEmail as zs}from"./email-check.js?v=344";import{animeAccueil as Bs,fermeAccueil as Aa}from"./accueil.js?v=344";
const c={user:null,profile:null,establishments:new Map,markers:new Map,favorites:new Set,selectedId:null,gps:null,sheetView:null,hours:{},driveHours:{}},i=(e,t=document)=>t.querySelector(e),Ma=/WebGL context|ResizeObserver loop|^Script error\.?$|Load failed|Failed to fetch|NetworkError|AbortError|The user aborted/i,Bt=e=>e&&String(e).replace(/#[^\s:)]*/g,"");function Hs(e,t={}){const s=Bt(String(e||
"").trim());if(!s||Ma.test(s))return;let n="?";try{n=wt}catch{}$.logError?.(s,{...t,source:Bt(t.source),stack:Bt(t.stack),screen:c.sheetView||(document.getElementById("welcome")?.hidden===!1?"accueil":"carte"),version:n})}window.addEventListener("error",e=>{e.message&&Hs(e.message,{source:(e.filename||"").replace(location.origin,""),line:e.lineno,stack:e.error?.stack})}),window.addEventListener("u\
nhandledrejection",e=>{const t=e.reason;t?.name!=="ApiError"&&(/dispatchToBridge|logLoginFormFocused/.test(t?.stack||"")||Hs(t?.message||String(t),{source:"promise",stack:t?.stack}))});const v=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),w={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{t==null?localStorage.removeItem(
e):localStorage.setItem(e,t)}catch{}}},Ca=["a0c88505-a026-42cd-95e1-cad71c0c196c"],Ht=()=>O||Ca.includes(c.user?.id);function he(){if(!Ht())return null;const e=w.get("ydp_test_pos");if(!e)return null;const[t,s]=e.split(",").map(n=>Number(n.trim()));return Number.isFinite(t)&&Number.isFinite(s)?{lat:t,lng:s,accuracy:10,test:!0}:null}function B(){return he()||c.gps}let Ns;function T(e,t=2600){const s=i(
"#toast");s.textContent=e,s.dataset.action=/localisation/i.test(e)?"gps":"",s.style.cursor=s.dataset.action?"pointer":"",s.hidden=!1,clearTimeout(Ns),Ns=setTimeout(()=>{s.hidden=!0},t)}const Os={version:8,sources:{},layers:[{id:"fond",type:"background",paint:{"background-color":"#EEF1F4"}}]};function Fa(){try{const e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("w\
ebgl"))}catch{return!1}}if(!Fa()){document.documentElement.classList.remove("booting");const e=document.createElement("div");e.className="no-webgl",e.innerHTML=`<img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><p><b>La carte ne peut pas s'afficher sur cet appareil.</b></p><p>L'accélération graphique du navigateur est désactivée. Essaie avec Chrome ou Safari à jour, ou active l'accélération ma\
térielle dans les réglages du navigateur.</p>`;const t=i("#welcome");throw!w.get("ydp_known_account")&&!/[?&](carte|r)\b/.test(location.search)?(t.hidden=!1,Bs(t),e.insertAdjacentHTML("beforeend",'<button class="btn btn-dark">Retour</button>'),e.lastChild.onclick=()=>e.remove(),t.querySelectorAll(".btn, [data-go]").forEach(s=>{s.onclick=()=>document.body.appendChild(e)})):document.body.appendChild(
e),new Error("WebGL context indisponible")}const k=new maplibregl.Map({container:"map",style:Os,center:ya,zoom:$a,attributionControl:!1,fadeDuration:0,maxTileCacheSize:400,cancelPendingTileRequestsWhileZooming:!1,dragRotate:!1,pitchWithRotate:!1});k.touchZoomRotate.disableRotation(),k.addControl(new maplibregl.AttributionControl({compact:!0}),"top-left");const Nt=()=>document.querySelectorAll(".ma\
plibregl-ctrl-attrib").forEach(e=>e.classList.remove("maplibregl-compact-show")),te={t:{},sw:!!navigator.serviceWorker?.controller,cached:!1,welcome:!1,saved:!1},re=e=>{te.t[e]==null&&(te.t[e]=Math.round(performance.now()))};function Vs(){if(!te.saved){te.saved=!0;try{const e=JSON.parse(localStorage.getItem("ydp_perf")||"[]");e.unshift({d:Date.now(),t:te.t,sw:te.sw,cached:te.cached,welcome:te.welcome,
demo:O,net:navigator.connection?.effectiveType||""}),localStorage.setItem("ydp_perf",JSON.stringify(e.slice(0,12)))}catch{}}}setTimeout(Vs,12e3),k.on("load",()=>{re("style"),Nt()}),k.once("idle",()=>re("idle")),k.on("styledata",Nt),k.on("movestart",Nt),k.on("styleimagemissing",e=>{e.id==="ydp-shield"&&Ta(k)}),O&&new URLSearchParams(location.search).has("nomap")||k.setStyle(ha,{transformStyle:La});
let Us=!1;k.on("error",e=>{!Us&&!k.isStyleLoaded()&&(Us=!0,console.warn("Fond de carte indisponible",e?.error),k.setStyle(Os))});const Ot=new Map,Be=e=>Ot.get(e)||null;async function Gs(){try{const e=await $.partners();Ot.clear();for(const t of e||[])Ot.set(t.id,t)}catch{}}function Ws(e){const t=new Date(e),s=new Date,n=t.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ");return t.toDateString()===s.toDateString()?`jusqu'à ${n}`:`jusqu'au ${t.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`}function ja(e){const t=Be(e.id);if(!t)return"";const s=t.offer;return`<div class="partner-box">
    <div class="pb-head"><span class="pb-badge">⭐ Partenaire${t.founder?" fondateur":""}</span>${t.tagline?`<span class="pb-tag">${v(t.tagline)}</span>`:""}</div>
    ${s?`<div class="offer"><div class="offer-t">🎁 ${v(s.title)}</div>${s.details?`<div class="offer-d">${v(s.details)}</div>`:""}<div class="offer-e">${s.only_when_calm?"Offre heures creuses · ":""}${Ws(s.ends_at)}</div></div>`:""}
    ${t.link_url||t.phone?`<div class="pb-actions">
      ${t.link_url?`<a class="btn btn-dark" data-ptrack href="${v(t.link_url)}" target="_blank" rel="noopener">${v(t.link_label||"Voir le site")}</a>`:""}
      ${t.phone?`<a class="btn btn-ghost" data-ptrack href="tel:${v(t.phone.replace(/\s/g,""))}">📞 Appeler</a>`:""}
    </div>`:""}
  </div>`}const Pa=["McDonald's","Burger King","KFC","Quick","Subway","O'Tacos","Starbucks","Five Guys","Popeyes","Chamas Tacos","Chicken Street","Bioburger"],qa=[["calme",J.calme],["modere",J.modere],["frequente",J.frequente],["tres_frequente",J.tres_frequente]],E=(()=>{try{const e=JSON.parse(w.get("ydp_filters")||"{}");return{brands:new Set(e.brands||[]),levels:new Set((e.levels||[]).filter(t=>t!==
"aucune")),open:!!e.open,drive:!!e.drive,highway:!!e.highway}}catch{return{brands:new Set,levels:new Set,open:!1,drive:!1,highway:!1}}})(),Vt=()=>E.brands.size>0||E.levels.size>0||E.open||E.drive||E.highway,Js=()=>{E.brands.clear(),E.levels.clear(),E.open=E.drive=E.highway=!1};function Ut(){w.set("ydp_filters",JSON.stringify({brands:[...E.brands],levels:[...E.levels],open:E.open,drive:E.drive,highway:E.
highway}));const e=E.brands.size+E.levels.size+(E.open?1:0)+(E.drive?1:0)+(E.highway?1:0),t=i("#filter-badge");t&&(t.hidden=!e,t.textContent=e),i("#btn-filter")?.classList.toggle("on",e>0)}const Ee=e=>!!(e.has_drive&&c.driveHours?.[e.id]),He=(e,t)=>Te(t==="drive"&&Ee(e)?c.driveHours[e.id]:c.hours?.[e.id]),Zs=e=>e.brand==="McDonald's"&&e.has_dine_in&&Ee(e)&&JSON.stringify(c.hours?.[e.id])===JSON.stringify(
c.driveHours[e.id])&&c.driveHours[e.id].some(t=>t.some(([,s])=>s>1320)),Ne=e=>{if(!Zs(e)||!Te(c.hours[e.id])?.open)return!1;const{h:t}=zt();return t>=22||t<7};function ue(e){const t=Te(c.hours?.[e.id]);if(!Ee(e))return t;const s=He(e,"drive");return e.has_dine_in?Ne(e)&&s?.open?{...s,by:"drive"}:!t?.open&&s?.open?{...s,by:"drive"}:t:s}function Ra(e){const t=ue(e);return t&&!t.open?"aucune":ee(de(e)).
level||"aucune"}const Da=e=>!!(E.drive?He(e,"drive"):ue(e))?.open;function Oe(e){return!(E.brands.size&&!E.brands.has(e.brand)||E.drive&&!e.has_drive||E.highway&&!e.on_highway||E.open&&!Da(e)||E.levels.size&&!E.levels.has(Ra(e)))}const Ia=[[-5.2,41.3],[9.6,51.1]];function ye(){try{return JSON.parse(localStorage.getItem("ydp_view")||"null")}catch{return null}}function za(){if(k.getZoom()<9||!fe)return;
const e=k.getCenter();try{localStorage.setItem("ydp_view",JSON.stringify({lng:+e.lng.toFixed(4),lat:+e.lat.toFixed(4),zoom:+k.getZoom().toFixed(1)}))}catch{}}function ut(){const e=i("#zone-pick");e.innerHTML='<span>Tous les fast-foods de France sont là.</span><button type="button" data-find="1">🔍 Ma ville</button><button type="button" class="zp-x" aria-label="Fermer">✕</button>',e.hidden=!1,
e.querySelector("[data-find]").onclick=()=>{e.hidden=!0,i("#btn-search").click()},e.querySelector(".zp-x").onclick=()=>{e.hidden=!0},setTimeout(()=>{e.hidden=!0},12e3)}function Ba(){const e=k.getBounds(),t=k.getCenter(),s=[...c.establishments.values()].filter(Oe);if(!s.length||s.some(o=>e.contains([o.lng,o.lat])))return;const n=new maplibregl.LngLatBounds(t,t);s.map(o=>({e:o,d:ge(t.lat,t.lng,o.lat,
o.lng)})).sort((o,a)=>o.d-a.d).slice(0,3).forEach(({e:o})=>n.extend([o.lng,o.lat])),k.fitBounds(n,{padding:{top:90,bottom:200,left:40,right:40},duration:1200})}function Ha(){const e=[...new Set([...Pa,...[...c.establishments.values()].map(o=>o.brand).filter(Boolean)])],t=()=>{if(E.levels.size&&!es)return"Voir les restos";const o=[...c.establishments.values()].filter(Oe).length;return`Voir ${o} res\
to${o>1?"s":""}`},s=()=>{R("filters",`
      <div class="sheet-head">
        <div class="grow"><h2>Filtrer</h2><div class="sub">Choisis ce que tu veux voir sur la carte</div></div>
        <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
      </div>
      <div class="section-title">Affluence</div>
      <div class="fchips">${qa.map(([a,l])=>`<button type="button" class="fchip ${E.levels.has(a)?"on":""}" data-level="${a}"><span class="dot" style="background:${l.color}"></span>${v(l.label)}</button>`).join("")}</div>
      <div class="section-title">Enseignes</div>
      <div class="fchips">${e.map(a=>`<button type="button" class="fchip ${E.brands.has(a)?"on":""}" data-brand="${v(a)}">${v(a)}</button>`).join("")}</div>
      <div class="section-title">Pratique</div>
      <div class="fchips"><button type="button" class="fchip ${E.open?"on":""}" data-toggle="open"><span class="emo">🕒</span>Ouvert maintenant</button><button type="button" class="fchip ${E.drive?"on":""}" data-toggle="drive"><span class="emo">🚗</span>Avec drive</button><button type="button" class="fchip ${E.highway?"on":""}" data-toggle="highway"><span class="emo">🛣️</span>Aires d'autorout\
e</button></div>
      <div class="filter-actions ${Vt()?"":"single"}">
        ${Vt()?'<button type="button" class="btn btn-ghost" id="btn-freset">Effacer</button>':""}
        <button type="button" class="btn btn-primary" id="btn-fok">${t()}</button>
      </div>`);const o=i("#sheet-body").scrollTop;return i("#btn-close").onclick=C,i("#btn-fok").onclick=()=>{C(),Ba()},i("#btn-freset")&&(i("#btn-freset").onclick=()=>{Js(),n()}),document.querySelectorAll("#sheet-body .fchip").forEach(a=>a.onclick=()=>{a.dataset.level?E.levels.has(a.dataset.level)?E.levels.delete(a.dataset.level):E.levels.add(a.dataset.level):a.dataset.brand?E.brands.has(a.dataset.
brand)?E.brands.delete(a.dataset.brand):E.brands.add(a.dataset.brand):E[a.dataset.toggle]=!E[a.dataset.toggle],n()}),o},n=()=>{const o=i("#sheet-body").scrollTop;Ut(),le(),ce(),s(),i("#sheet-body").scrollTop=o;const a=()=>{c.sheetView==="filters"&&(i("#btn-fok").textContent=t())};E.highway&&dn().then(a),E.levels.size&&un().then(a)};s()}function Na(e){const t=ue(e);if(t&&!t.open)return`<span class=\
"dot" style="background:#9CA3AF"></span>${v(js(e))}`;const s=ee(de(e));return`<span class="dot${s.info.rank<0?"":" halo"}" data-rang="${s.info.rank}" style="background:${s.info.color};color:${s.info.color}"></span>${v(js(e))}${Be(e.id)?.offer?'<span class="gift" title="Offre du jour">🎁</span>':""}${Oa(e)}`}function Oa(e){const t=Math.floor((Date.now()-(e.status_at||Date.now()))/6e4),s=Math.min(
...[e.status_salle,e.status_drive].filter(n=>n?.state==="recent").map(n=>(n.last_report_minutes??0)+t));return s<=30?`<span class="signale">Signalé ${Ps(s)}</span>`:""}function Va(e){const t=document.createElement("button");t.className="pill",t.type="button",t.setAttribute("aria-label",e.name),t.addEventListener("click",o=>{o.stopPropagation(),Z(e.id)});const n={marker:new maplibregl.Marker({element:t,
anchor:"center"}).setLngLat([e.lng,e.lat]),el:t,onMap:!1};return c.markers.set(e.id,n),n}function Ua(e,t){t.el.innerHTML=Na(e);const s=ue(e);t.el.classList.toggle("closed",!!(s&&!s.open)),t.el.classList.toggle("selected",c.selectedId===e.id),t.el.classList.toggle("focus",se===e.id),t.el.classList.toggle("a-signale",!!t.el.querySelector(".signale")),t.painted=!0}function le(){for(const[e,t]of c.markers)
t.painted=!1;Wt()}const Ys=46;let Ve=!1;const Ks=()=>Math.round(k.getZoom()*2)/2;let pt=null,Xs=0,mt=!1;k.on("zoom",()=>{if(!Ve||Ks()===pt||mt&&k.getZoom()<7.5)return;const e=Date.now();e-Xs<200||(Xs=e,Wt())});const Ga=matchMedia("(prefers-reduced-motion: reduce)");let Ae=new Map;function Qs(e,t){const s=t.get(e[0]);return s&&e.every(n=>t.get(n)===s)?s:null}function Gt(e,t,s,n){const o=e.getElement(),
a=k.project(e.getLngLat()),l=t?k.project(t.at):a,r=u=>u.x>-60&&u.y>-60&&u.x<innerWidth+60&&u.y<innerHeight+60;if(Ga.matches||document.hidden||!o.animate||!(r(a)||r(l)))return n?.(),null;const d={translate:`${l.x-a.x}px ${l.y-a.y}px`,opacity:0,offset:s?1:0},f=o.animate([d],{duration:s?220:320,easing:"ease-out",fill:s?"forwards":"none"});return n&&(f.onfinish=()=>{n(),f.cancel()}),f}const ft=[];let se=null;
const bt=new Map;function Wt(){const e=new Map(bt);bt.clear(),pt=Ks();const t=Ae,s=[];Ae=new Map,ft.length=0;const n=k.getBounds(),o=(n.getEast()-n.getWest())*1.5,a=(n.getNorth()-n.getSouth())*1.5,l=n.getWest()-o,r=n.getEast()+o,d=n.getSouth()-a,f=n.getNorth()+a,u=pt<9?Ys*1.6:Ys,g=512*Math.pow(2,pt),m=p=>(p+180)/360*g,x=p=>{const _=Math.sin(p*Math.PI/180);return(.5-Math.log((1+_)/(1-_))/(4*Math.PI))*
g},h=new Map;if(!Ve){for(const p of e.values())p.remove();for(const[,p]of c.markers)p.onMap&&(p.marker.remove(),p.onMap=!1);return}for(const p of c.establishments.values()){if(p.lng<l||p.lng>r||p.lat<d||p.lat>f||!Oe(p))continue;const _=m(p.lng),S=x(p.lat),y=Math.floor(_/u),L=Math.floor(S/u),F=y+":"+L;let j=h.get(F);j||h.set(F,j={m:[],sx:0,sy:0,cx:y,cy:L,k:F}),j.m.push(p),j.sx+=_,j.sy+=S}const A=[...h.
values()];A.forEach(p=>{p.x=p.sx/p.m.length,p.y=p.sy/p.m.length}),A.sort((p,_)=>_.m.length-p.m.length||(p.k<_.k?-1:1));for(const p of A)if(!p.dead)for(let _=-1;_<=1;_++)for(let S=-1;S<=1;S++){if(!_&&!S)continue;const y=h.get(p.cx+_+":"+(p.cy+S));if(!y||y.dead||y===p||y.m.length>p.m.length||y.m.length===p.m.length&&y.k<p.k||Math.hypot(p.x-y.x,p.y-y.y)>=u)continue;const L=p.m.length+y.m.length;p.x=(p.
x*p.m.length+y.x*y.m.length)/L,p.y=(p.y*p.m.length+y.y*y.m.length)/L,p.m=p.m.concat(y.m),y.dead=!0}const b=new Set;for(const p of A.filter(_=>!_.dead).map(_=>_.m)){if(p.length===1){const M=p[0],I=c.markers.get(M.id)||Va(M);I.painted||Ua(M,I),I.onMap||(I.part?.cancel(),I.part=null,I.el.classList.remove("part"),I.marker.addTo(k),I.onMap=!0,s.push([I.marker,[M.id]])),Ae.set(M.id,{k:M.id,at:[M.lng,M.lat]}),
I.el.style.display="",b.add(M.id);continue}const _=p.reduce((M,I)=>M+I.lng,0)/p.length,S=p.reduce((M,I)=>M+I.lat,0)/p.length;let y=ee(de(p[0])).info;for(const M of p){const I=ee(de(M)).info;I.rank>y.rank&&(y=I)}const L=p.map(M=>M.id).sort(),F={k:L.join(","),at:[_,S]};for(const M of L)Ae.set(M,F);const j=F.k+"|"+y.color+"|"+(p.some(M=>M.id===se)?"f":""),P=e.get(j);if(P){e.delete(j),P.setLngLat([_,S]),
bt.set(j,P),ft.push(P);continue}const z=document.createElement("button");z.type="button",z.className="pill cluster"+(p.some(M=>M.id===se)?" focus":""),z.dataset.ids=p.map(M=>M.id).join(","),z.setAttribute("aria-label",`${p.length} restaurants`),z.innerHTML=`<span class="dot${y.rank<0?"":" halo"}" data-rang="${y.rank}" style="background:${y.color};color:${y.color}"></span>${p.length}`,z.addEventListener(
"click",M=>{M.stopPropagation(),Wa(p)});const U=new maplibregl.Marker({element:z,anchor:"center"}).setLngLat([_,S]).addTo(k);bt.set(j,U),ft.push(U),s.push([U,L])}for(const[p,_]of s){const S=Qs(_,t);S?.k!==_.join(",")&&Gt(p,S,!1)}for(const p of e.values()){const _=p.getElement().dataset.ids.split(","),S=Qs(_,Ae);if(S&&S.k===_.slice().sort().join(",")){p.remove();continue}p.getElement().classList.add(
"part"),Gt(p,S,!0,()=>p.remove())}for(const[p,_]of c.markers)!b.has(p)&&_.onMap&&(_.onMap=!1,_.el.classList.add("part"),_.part=Gt(_.marker,Ae.get(p),!0,()=>{_.part=null,_.marker.remove()}));sn(),!mt&&!Me&&en();for(const p of document.getAnimations())p.animationName==="onde"&&p.startTime!==0&&(p.startTime=0)}function en(){const e=[0,0,0,0];for(const s of document.querySelectorAll(".pill:not(.part) \
.dot.halo")){const n=s.getBoundingClientRect();n.left>0&&n.right<innerWidth&&n.top>60&&n.bottom<innerHeight-160&&(e[s.dataset.rang]+=1)}const t=Math.max(...e);i(".brand-dot").style.color=t?It(Rt[e.lastIndexOf(t)]).color:""}let Me=!1,Jt=null,Zt=!0,Yt=!1;k.on("movestart",()=>{Me=!0,clearTimeout(Jt)}),k.on("moveend",()=>{Me=!1,clearTimeout(Jt),Jt=setTimeout(()=>{Me||(Wt(),za(),Zt&&ce(),Zt=!0,Yt&&(Yt=
!1,le()),Je())},250)});function Wa(e){const t=new maplibregl.LngLatBounds;e.forEach(n=>t.extend([n.lng,n.lat]));const s=k.cameraForBounds(t,{padding:{top:140,bottom:220,left:110,right:110}});if(s&&s.zoom>k.getZoom()+.6&&k.getZoom()<16){const n=Math.min(s.zoom-.4,k.getZoom()+2,15.5);k.easeTo({center:s.center,zoom:Math.max(n,k.getZoom()+.7),duration:450});return}R("cluster",`
    <div class="sheet-head">
      <div class="grow"><h2>${e.length} restaurants ici</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <ul class="list" id="cluster-list">${e.map(n=>{const o=ee(de(n));return`<li data-id="${n.id}" style="cursor:pointer">
        <span class="badge-ico" style="background:${o.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${o.info.color}"></span></span>
        <div class="grow"><div class="t">${v(n.name)}</div><div class="s">${v(n.city||"")} · ${v(o.info.label)}</div></div>
      </li>`}).join("")}</ul>`),i("#btn-close").onclick=C,i("#cluster-list").querySelectorAll("li[data-id]").forEach(n=>n.onclick=()=>Z(n.dataset.id))}let tn=null;function sn(){const e=k.getZoom()<11.5;e!==tn&&(tn=e,k.getContainer().classList.toggle("map-compact",e))}k.on("zoom",sn);let $e=null;function Ue(){const e=B();if(!e){$e?.remove(),$e=null;return}if($e)Ja(e);else{const t=document.createElement(
"div");t.className="me-dot",$e=new maplibregl.Marker({element:t}).setLngLat([e.lng,e.lat]).addTo(k)}}let Ge=null,Kt=0;function Ja(e){const t=performance.now(),s=Kt?t-Kt:1e3;Kt=t,Ge&&cancelAnimationFrame(Ge.raf);const n=$e.getLngLat();if(ge(n.lat,n.lng,e.lat,e.lng)>2e3||he()||document.hidden){Ge=null,$e.setLngLat([e.lng,e.lat]);return}const a=Math.max(300,Math.min(s,2500)),l={from:n,to:e,t0:t,dur:a,
raf:0},r=d=>{const f=Math.min(1,(d-l.t0)/l.dur);$e.setLngLat([l.from.lng+(l.to.lng-l.from.lng)*f,l.from.lat+(l.to.lat-l.from.lat)*f]),f<1?l.raf=requestAnimationFrame(r):Ge=null};l.raf=requestAnimationFrame(r),Ge=l}const nn="ydp_est_cache_v4",Za=6*36e5;let an=0;w.set("ydp_est_cache_v3",null);const on=["id","name","brand","city","address","lat","lng","has_dine_in","has_drive","on_highway"];function Ya(){
if(O)return!1;try{const e=JSON.parse(localStorage.getItem(nn)||"null");if(!e||Date.now()-e.t>24*36e5||!Array.isArray(e.rows))return!1;for(const t of e.rows){const s={};on.forEach((n,o)=>{s[n]=t[o]}),c.establishments.set(s.id,s)}return e.hours&&(c.hours=e.hours),e.drive&&(c.driveHours=e.drive),an=e.drive?e.t:0,c.establishments.size>0}catch{return!1}}async function vt(){const[e,t]=await Promise.all(
[$.listEstablishments(),$.openingHours?$.openingHours().catch(()=>({})):{}]);c.hours=t?.hours||{},c.driveHours=t?.drive||{};const s=new Set(e.map(n=>n.id));for(const n of[...c.establishments.keys()])s.has(n)||(c.markers.get(n)?.marker.remove(),c.markers.delete(n),c.establishments.delete(n));for(const n of e)c.establishments.set(n.id,{...c.establishments.get(n.id),...n});if(!O)try{localStorage.setItem(
nn,JSON.stringify({t:Date.now(),rows:e.map(n=>on.map(o=>n[o])),hours:c.hours,drive:c.driveHours}))}catch{}le(),ce()}const rn={lat:2,lng:3},We=[];function Ka(){if(k.getZoom()<7)return null;const e=k.getBounds(),t=k.getCenter(),s=Math.min((e.getNorth()-e.getSouth())/2*1.4,rn.lat/2),n=Math.min((e.getEast()-e.getWest())/2*1.4,rn.lng/2);return{s:t.lat-s,n:t.lat+s,w:t.lng-n,e:t.lng+n}}function ln(e,t){return{
s:e-.6,n:e+.6,w:t-.9,e:t+.9}}function cn(e){const t=Date.now();return We.some(s=>t-s.t<ze&&s.s<=e.s&&s.n>=e.n&&s.w<=e.w&&s.e>=e.e)}let yo;function Xt(e){for(const t of e){const s=c.establishments.get(t.id);s&&(s.status_salle=t.status_salle,s.status_drive=t.status_drive,s.status_at=Date.now())}Me?Yt=!0:(le(),ce(!0)),c.sheetView==="detail"&&c.selectedId&&X(c.selectedId)}let Qt=0;async function dn(e){
if(!e&&Date.now()-Qt<ze)return;Qt=Date.now();const t=await $.highwayStatuses().catch(()=>null);t?Xt(t):Qt=0}let es=0,ts=null;function un(){return!c.establishments.size||Date.now()-es<5*ze?Promise.resolve():ts||(ts=$.allStatuses().then(e=>{const t=We.filter(n=>Date.now()-n.t<3*ze),s=n=>t.some(o=>n.lat>=o.s&&n.lat<=o.n&&n.lng>=o.w&&n.lng<=o.e);es=Date.now(),Xt(e.flatMap(n=>n.ids.filter(o=>{const a=c.
establishments.get(o);return a&&!s(a)}).map(o=>({id:o,status_salle:n.s,status_drive:n.d}))))}).catch(()=>{}).finally(()=>{ts=null}))}const ss=new Set;async function ns(e){const t=[e.s,e.w,e.n,e.e].map(s=>s.toFixed(2)).join(",");if(!ss.has(t)){ss.add(t);try{const s=await $.statusesInBox(e.s,e.w,e.n,e.e).catch(()=>null);if(!s)return;for(We.push({...e,t:Date.now()});We.length>12;)We.shift();Xt(s)}finally{
ss.delete(t)}}}function gt(e,t){const s=ln(e,t);cn(s)||ns(s)}async function Je(e=!1){if(!c.establishments.size)return;const t=Ka(),s=c.selectedId&&c.establishments.get(c.selectedId),n=[Gs()];E.highway&&n.push(dn(e)),E.levels.size&&n.push(un()),t&&(e||!cn(t))?n.push(ns(t)):!t&&s&&n.push(ns(ln(s.lat,s.lng))),await Promise.all(n)}function Xa(){const e=B();if(e)return e;const t=k.getCenter();return{lat:t.
lat,lng:t.lng}}function pn(e,t){const s=ee(t);return`<span class="chip"><span class="dot" style="background:${s.info.color}"></span>${e} · ${v(s.info.label)}</span>`}const ht=()=>/-(12-24|12-25|12-31|01-01|05-01)$/.test(K()),Qa=e=>/\b(57|67|68)\d{3}\b/.test(e.address||"");function ei(e){const t=ue(e);return t?t.open&&ht()?' · <span class="os-soon">🕒 À vérifier</span>':` · <span class="${t.
open?t.closesSoon?"os-soon":"os-open":"os-closed"}">${t.open?t.by==="drive"?t.closesSoon?"Drive ferme bientôt":"Drive ouvert":t.closesSoon?"Ferme bientôt":"Ouvert":"Fermé"}</span>`:""}function ce(e=!1){const t=i("#cards");if(!c.establishments.size){t.innerHTML="";return}const s=e?t.scrollLeft:0,n=e&&s>0?[...t.querySelectorAll(".card")].map(m=>m.dataset.id):[],o=Xa(),a=k.getBounds(),l=[...c.establishments.
values()].filter(m=>a.contains([m.lng,m.lat])&&Oe(m));if(!l.length){t.innerHTML=Vt()?'<div class="cards-empty">Aucun restaurant ne correspond à tes filtres ici. <button type="button" class="link-btn" id="btn-funset">Retirer les filtres</button></div>':'<div class="cards-empty">Aucun restaurant dans cette zone. Dézoome ou déplace la carte.</div>';const m=i("#btn-funset");m&&(m.onclick=()=>{Js(),
Ut(),le(),ce()}),yt(null);return}const r=m=>({e:m,d:ge(o.lat,o.lng,m.lat,m.lng)}),d=m=>m.map(r).sort((x,h)=>x.d-h.d),f=n.map(m=>c.establishments.get(m)).filter(m=>m&&Oe(m)),u=(f.length?[...f.map(r),...E.levels.size?d(l.filter(m=>!n.includes(m.id))):[]]:d(l)).slice(0,60),g=!!B();t.innerHTML=`<div class="cards-count">${l.length}<small>resto${l.length>1?"s":""}<br>ici</small></div>`+u.map(({e:m,d:x})=>`\

    <button class="card" data-id="${m.id}" type="button">
      <p class="card-title">${Be(m.id)?'<span class="card-star" title="Partenaire">⭐</span> ':""}${Be(m.id)?.offer?'<span class="card-star" title="Offre du jour">🎁</span> ':""}${v(m.name)}</p>
      <div class="card-sub">${v(m.city)}${g?` · <span class="card-dist">${oe(x>150?(kn(m,B())||Ds(x,Fs)).m:x)}</span>`:""}${ei(m)}</div>
      <div class="card-row">
        ${m.has_dine_in?pn("Salle",Ne(m)&&!ee(m.status_salle).isLive?null:m.status_salle):""}
        ${m.has_drive?pn("Drive",m.status_drive):""}
      </div>
    </button>`).join(""),t.scrollLeft=f.length?s:0,yt(f.some(m=>m.id===se)?se:u[0]?.e.id||null)}i("#cards").addEventListener("click",e=>{const t=e.target.closest(".card");t&&Z(t.dataset.id)});let $o,as=!1;k.on("moveend",()=>{as&&(as=!1,Zt=!1)});function yt(e){se&&se!==e&&c.markers.get(se)?.el.classList.remove("focus"),se=e,e&&c.markers.get(e)?.el.classList.add("focus");for(const t of ft){const s=t.
getElement();s.classList.toggle("focus",!!e&&s.dataset.ids.split(",").includes(e))}document.querySelectorAll("#cards .card").forEach(t=>t.classList.toggle("focus",t.dataset.id===e))}function ti(){const e=i("#cards"),t=e.getBoundingClientRect().left;let s=null,n=1/0;return e.querySelectorAll(".card").forEach(o=>{const a=Math.abs(o.getBoundingClientRect().left-t);a<n&&(n=a,s=o)}),s}{const e=i("#card\
s");e.addEventListener("wheel",s=>{Math.abs(s.deltaY)<=Math.abs(s.deltaX)||(s.preventDefault(),e.scrollBy({left:s.deltaY,behavior:"auto"}))},{passive:!1});let t=null;e.addEventListener("mousedown",s=>{s.button===0&&(t={x:s.clientX,left:e.scrollLeft,moved:!1})}),window.addEventListener("mousemove",s=>{if(!t)return;const n=s.clientX-t.x;Math.abs(n)>4&&(t.moved=!0,e.style.scrollSnapType="none",e.classList.
add("dragging")),t.moved&&(e.scrollLeft=t.left-n)}),window.addEventListener("mouseup",()=>{if(!t)return;const s=t.moved;t=null,e.style.scrollSnapType="",e.classList.remove("dragging"),s&&e.addEventListener("click",n=>{n.stopPropagation(),n.preventDefault()},{capture:!0,once:!0})})}let mn;i("#cards").addEventListener("scroll",()=>{clearTimeout(mn),mn=setTimeout(()=>{const e=ti();if(!e||e.dataset.id===
se)return;yt(e.dataset.id);const t=c.establishments.get(e.dataset.id);if(!t)return;as=!0;const s=!c.markers.get(t.id)?.onMap;k.easeTo({center:[t.lng,t.lat],zoom:s?Math.min(Math.max(k.getZoom()+1.5,14),16):k.getZoom(),offset:[0,-70],duration:600})},160)},{passive:!0});let $t=!1;function Ce(e){$t=e,i("#welcome").classList.toggle("with-form",e),i("#welcome-form").hidden=!e,e||(i("#welcome-form").innerHTML=
"")}function R(e,t){document.getElementById("my-rank")?.remove(),document.getElementById("nudge")?.remove();const s=document.getElementById("zone-pick");if(s&&(s.hidden=!0),$t&&e==="auth"&&!i("#welcome").hidden){c.sheetView=e,i("#sheet-body").innerHTML="",i("#welcome-form").innerHTML=t,i("#welcome").scrollTop=0;return}c.sheetView=e,i("#sheet-body").innerHTML=t;const n=["account","custom","public"].
includes(e);i("#sheet").classList.toggle("tall",e==="detail"),i("#sheet").classList.toggle("full",n),document.documentElement.classList.toggle("sheet-full",n),i("#sheet").hidden=!1,i("#backdrop").hidden=!1,i("#sheet-body").scrollTop=0,requestAnimationFrame(ne),[250,700,1500].forEach(o=>setTimeout(ne,o)),i("#cards").style.visibility="hidden"}function C(){if(document.querySelector(".visite")?.remove(),
document.getElementById("my-rank")?.remove(),Xe=null,document.documentElement.classList.remove("sheet-full"),$t){Ce(!1),c.sheetView=null;return}c.sheetView=null,i("#sheet").hidden=!0,i("#backdrop").hidden=!0,i("#cards").style.visibility="",c.selectedId&&(c.markers.get(c.selectedId)?.el.classList.remove("selected"),c.selectedId=null),c.user&&W&&!w.get("ydp_tuto")&&setTimeout(Qn,350)}i("#backdrop").
addEventListener("click",C);function fn(e){let t=document.getElementById("my-rank");if(!e){t?.remove();return}t||(t=document.createElement("div"),t.id="my-rank",t.className="lb-me lb-me-fixed",document.body.appendChild(t)),t.innerHTML=e,bn()}function bn(){const e=document.getElementById("my-rank"),t=document.getElementById("lb-list");if(!e)return;if(!t||c.sheetView!=="account"||i("#sheet").hidden){
e.remove();return}const s=t.getBoundingClientRect();s.width&&(e.style.left=`${s.left}px`,e.style.width=`${s.width}px`)}window.addEventListener("resize",bn);function ne(){const e=i("#sheet-body"),t=e.scrollHeight-e.clientHeight-e.scrollTop>40;i("#hint-down").hidden=i("#sheet").hidden||!t||!!document.getElementById("my-rank"),i("#hint-up").hidden=i("#sheet").hidden||e.scrollTop<80}i("#sheet-body").addEventListener(
"scroll",ne,{passive:!0}),new MutationObserver(()=>requestAnimationFrame(ne)).observe(i("#sheet-body"),{childList:!0,subtree:!0}),window.addEventListener("resize",ne),i("#sheet-body").addEventListener("load",()=>requestAnimationFrame(ne),!0),["transitionend","animationend"].forEach(e=>i("#sheet").addEventListener(e,ne)),window.ResizeObserver&&new ResizeObserver(()=>requestAnimationFrame(ne)).observe(
i("#sheet-body")),i("#hint-down").addEventListener("click",()=>{const e=i("#sheet-body");e.scrollTo({top:e.scrollHeight,behavior:"smooth"})}),i("#hint-up").addEventListener("click",()=>i("#sheet-body").scrollTo({top:0,behavior:"smooth"})),i(".sheet-grip").addEventListener("click",C),document.addEventListener("keydown",e=>{e.key==="Escape"&&!i("#sheet").hidden&&C()});const q={close:'<svg viewBox="0\
 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l\
7.6 4.4"/></svg>',google:'<svg class="g-ico" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5\
.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'};function si(){R("feedback",`
    <div class="sheet-head">
      <div class="grow"><h2>Ton avis</h2><div class="sub">Un bug, une idée, une info fausse sur un resto ? Dis-nous tout.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <textarea id="fb-text" class="select" rows="6" maxlength="2000" placeholder="Ex. : le drive du McDo de … est fermé le dimanche" style="width:100%;font-size:16px;resize:vertical"></textarea>
    <button type="button" class="btn btn-primary" id="fb-send" style="margin-top:10px">Envoyer</button>
    <p class="muted" style="font-size:12.5px">Ou par e-mail : contact.yadupeuple@gmail.com</p>
    <div id="fb-mine"></div>`),i("#btn-close").onclick=C,ai(),setTimeout(()=>i("#fb-text")?.focus(),80),i("#fb-send").onclick=async()=>{const e=i("#fb-send");e.disabled=!0;try{const t=[`v${wt}`,c.selectedId?`resto ${c.selectedId}`:"",navigator.userAgent.slice(0,200)].filter(Boolean).join(" | "),s=await $.submitFeedback(i("#fb-text").value,t);T(s?.message||"Merci !"),s?.ok?C():e.disabled=!1}catch(t){
T(t.message||"Envoi impossible pour le moment."),e.disabled=!1}}}const is=e=>new Date(e).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long"}),ni=e=>`<div class="adm-fb"><small>${is(e.created_at)}${e.about?` · ${v(e.about)}`:""}</small>${v(e.message)}${e.reply?`<div class="adm-reply"><small>Réponse d'Alexis · ${is(e.replied_at)}</small>${v(e.reply)}</div>`:""}</div>`;
async function ai(){if(!c.user)return;const e=await $.myFeedback().catch(()=>null),t=document.getElementById("fb-mine");if(!t||!e?.length)return;t.innerHTML=`<div class="section-title">Tes avis</div>${e.map(ni).join("")}`,requestAnimationFrame(ne);const s=e.filter(n=>n.unread).map(n=>n.id);s.length&&$.markFeedbackRead(s)}let os=0,Ze=null;async function vn(){if(!c.user||O||Ze||Date.now()-os<5*6e4)return;
os=Date.now();const t=(await $.myFeedback().catch(()=>null)||[]).filter(n=>n.unread);if(!t.length||Ze)return;const s=()=>{clearInterval(Ze),Ze=null};Ze=setInterval(()=>{if(!c.user){s();return}!W||c.sheetView||document.hidden||!w.get("ydp_tuto")&&!Ss||document.body.classList.contains("intro")||document.querySelector(".badge-pop, .tuto-pop")||(s(),gn(t))},800)}function gn(e){const t=e[0],s=e.length-
1,n=t.message.length>180?`${t.message.slice(0,180).trim()}…`:t.message;document.getElementById("nudge")?.remove();const o=document.createElement("div");o.className="badge-pop reply-pop",o.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Réponse à ton avis">
      <div class="tuto-icon">💬</div>
      <div class="bp-name">Alexis t'a répondu</div>
      <div class="rep-mine"><small>Ton avis du ${is(t.created_at)}${t.about?` · ${v(t.about)}`:""}</small>${v(n)}</div>
      <div class="rep-text">${v(t.reply)}</div>
      <button type="button" class="btn btn-primary bp-btn">${s?`Suivante (encore ${s})`:"D'accord"}</button>
    </div>`,document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("show")),i(".bp-btn",o).onclick=()=>{$.markFeedbackRead([t.id]),o.classList.remove("show"),o.classList.add("hide"),setTimeout(()=>{o.remove(),s&&gn(e.slice(1))},260)}}const hn=["Merci, c'est corrigé !","Merci pour ton avis, on regarde ça.","Merci pour l'idée, c'est noté !"];function ii(e){R("reply",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Répondre à ${v(e.pseudo)}</h2><div class="sub">Ta réponse s'affichera à sa prochaine ouverture de l'appli.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <div class="adm-fb">${e.context?`<small>${v(e.context.split(" | Mozilla")[0])}</small>`:""}${v(e.message)}</div>
    <div class="rep-quick">${hn.map(s=>`<button type="button" class="chip chip-btn">${v(s)}</button>`).join("")}</div>
    <textarea id="rep-text" class="select" rows="5" maxlength="1000" placeholder="Ta réponse" style="width:100%;font-size:16px;font-weight:500;resize:vertical">${v(e.reply||"")}</textarea>
    <button type="button" class="btn btn-primary" id="rep-send" style="margin-top:10px">Envoyer la réponse</button>`),i("#btn-close").onclick=C,i("#btn-back").onclick=()=>Et();const t=i("#rep-text");document.querySelectorAll(".rep-quick button").forEach((s,n)=>s.onclick=()=>{t.value=hn[n],t.focus()}),i("#rep-send").onclick=async()=>{const s=i("#rep-send");s.disabled=!0;try{const n=await $.replyFeedback(
e.id,t.value);T(n?.message||"Réponse envoyée."),n?.ok?Et():s.disabled=!1}catch(n){T(n.message||"Envoi impossible pour le moment."),s.disabled=!1}}}function rs(e,t=null){const s=c.establishments.get(e);if(!s)return;const n=[...s.has_drive&&s.has_dine_in?[["hours","🕒","Horaires de la salle faux"],["hours_drive","🕒","Horaires du drive faux"]]:[["hours","🕒","Les horaires sont faux"]],s.has_drive?
["nodrive","🚗","Il n'y a pas de drive"]:["drive","🚗","Il y a un drive"],["closed","🔒","Fermé définitivement"],["place","📍","Mal placé sur la carte"],["name","✏️","Nom ou adresse faux"],["other","💬","Autre chose"]];let o=null;R("wrong-info",`
    <div class="sheet-head">
      <div class="grow"><h2>Une info est fausse ?</h2><div class="sub">${v(s.name)}${s.city?` · ${v(s.city)}`:""}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <div class="wi-opts">${n.map(([a,l,r])=>`<button type="button" class="wi-opt" data-k="${a}"><span class="emo emo-flat">${l}</span>${v(r)}</button>`).join("")}</div>
    <textarea id="wi-text" class="select" rows="3" maxlength="500" placeholder="Précise si tu veux. Ex. : drive ouvert jusqu'à 1 h du matin, 2 h le samedi"></textarea>
    <button type="button" class="btn btn-primary" id="wi-send" disabled>Envoyer</button>
    <p class="muted wi-note">Merci ! On vérifie puis on corrige pour tout le monde.</p>`),i("#btn-close").onclick=()=>X(e),document.querySelectorAll("#sheet-body .wi-opt").forEach(a=>a.onclick=()=>{o=a.dataset.k,document.querySelectorAll("#sheet-body .wi-opt").forEach(l=>l.classList.toggle("on",l===a)),i("#wi-send").disabled=!1}),t&&document.querySelector(`#sheet-body .wi-opt[data-k="${t}"]`)?.click(),
i("#wi-send").onclick=async()=>{const a=i("#wi-send"),l=n.find(u=>u[0]===o);if(!l)return;a.disabled=!0;const r=i("#wi-text").value.trim(),d=`Info fausse : ${l[2]}${r?` — ${r}`:""}`,f=[`info fausse (${o})`,`${s.name}${s.city?` (${s.city})`:""}`,`resto ${e}`,`v${wt}`].join(" | ");try{const u=await $.submitFeedback(d,f);T(u?.ok?"Merci, c'est noté ! On vérifie 👍":u?.message||"Envoi impossible p\
our le moment.",3500),u?.ok?X(e):a.disabled=!1}catch(u){T(u.message||"Envoi impossible pour le moment."),a.disabled=!1}}}let Fe=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Fe=e}),window.addEventListener("appinstalled",()=>{Fe=null,N("raccourci-ajoute"),T("Raccourci ajouté ✅ Retrouve-le sur ton écran d'accueil.")});const Ye=()=>window.matchMedia?.("(display-mode: s\
tandalone)").matches||navigator.standalone===!0,ae=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function ls(){return!Ye()&&!_e()&&(!!Fe||ae()||/Android/.test(navigator.userAgent))}async function cs(){if(Fe){const t=Fe;Fe=null,t.prompt();try{await t.userChoice}catch{}return}const e=ae()?["Ouvre cette page dans <b>Safari</b>.","Touche \
le bouton <b>Partager</b> (le carré avec une flèche vers le haut).","Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>."]:["Touche les <b>3 points</b> en haut à droite du navigateur.","Choisis <b>Ajouter à l'écran d'accueil</b> (ou <b>Installer l'application</b>).","Valide. Ton téléphone peut parler d'installation, mais ça crée juste l'icône."];R("install",`
    <div class="sheet-head">
      <div class="grow"><h2>Ajouter un raccourci</h2><div class="sub">Juste une icône sur ton écran d'accueil, rien à télécharger dans un store.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <ol class="gps-steps">${e.map(t=>`<li>${t}</li>`).join("")}</ol>`),i("#btn-close").onclick=C}const yn="https://yadupeuple.fr/",wt=(import.meta.url.match(/v=(\d+)/)||[])[1]||"?";function Ke(e=null){const t=c.profile?.ref_code,s=[e?`r=${e.id}`:"",t?`p=${t}`:""].filter(Boolean).join("&"),n=s?`${yn}?${s}`:yn,o=e?`${e.name} : y'a du peuple en ce moment ? Regarde l'affluence en direct 👉`:"Y'a du \
peuple ? L'affluence des fast-foods en direct, salle et drive 🍔👉",a=`${o} ${n}`,l=encodeURIComponent(n),r=encodeURIComponent(a),d=[["WhatsApp","#25D366",`https://wa.me/?text=${r}`,"whatsapp"],["Instagram","linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)","instagram","instagram"],["Snapchat","#FFFC00",`https://www.snapchat.com/scan?attachmentUrl=${l}`,"snapchat"],["Facebook","#\
0866FF",`https://www.facebook.com/sharer/sharer.php?u=${l}`,"facebook"],["Messenger","#0084FF",`fb-messenger://share/?link=${l}`,"messenger"],["X","#000000",`https://twitter.com/intent/tweet?text=${r}`,"x"],["Telegram","#26A5E4",`https://t.me/share/url?url=${l}&text=${encodeURIComponent(o)}`,"telegram"],["SMS","#14B8A6",`sms:?&body=${r}`,null],["E-mail","#0B1F3A",`mailto:?subject=${encodeURIComponent(
"Y'a du peuple ?")}&body=${r}`,null]],f=(m,x,h)=>x?`<svg viewBox="0 0 24 24" class="brand-ico"><path fill="${h==="#FFFC00"?"#000":"#fff"}" d="${Ea[x]}"/></svg>`:m==="SMS"?"💬":"✉️";R("share",`
    <div class="sheet-head">
      <div class="grow"><h2>${e?"Partager ce resto":"Inviter des amis"}</h2><div class="sub">Plus on est nombreux à signaler, plus l'info est fiable.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${navigator.share?`<button class="btn btn-primary" id="share-native">${q.share}Partager</button>`:""}
    <div class="share-grid">${d.map(([m,x,h,A])=>`
      <a class="share-item" href="${h==="instagram"?"https://www.instagram.com/direct/inbox/":h}" ${h==="instagram"?'data-insta="1"':""} target="_blank" rel="noopener"><span class="share-ico" style="background:${x}">${f(m,A,x)}</span>${m}</a>`).join("")}
      <button type="button" class="share-item" id="share-copy"><span class="share-ico" style="background:#E5E7EB;color:#0B1F3A">🔗</span>Copier le lien</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin-top:10px">Instagram : le lien est copié automatiquement, il suffit de le coller dans un message ou une story.</p>`);const u=document.querySelector("[data-insta]");u&&u.addEventListener("click",()=>{navigator.clipboard?.writeText(a).then(()=>T("Lien copié : colle-le dans Instagram"),()=>{})}),i("#btn-close").onclick=()=>e?X(e.id):C();const g=document.
querySelector("#share-native");g&&(g.onclick=()=>navigator.share({title:"Y'a du peuple ?",text:o,url:n}).catch(()=>{})),i("#share-copy").onclick=async()=>{try{await navigator.clipboard.writeText(a),T("Lien copié ✅")}catch{T(n,5e3)}}}const we=new Map;function $n(e,t){const s=t==="salle"?e.status_salle:e.status_drive;let n=ee(s);t==="salle"&&!n.isLive&&!n.closed&&Ne(e)&&(n={...n,level:null,info:{
...Dt,label:"Peut-être fermée"},line:"La salle ferme souvent à 22h ou 23h"});const o=we.get(e.id)?.history?.[t],a=t==="drive"&&s?.wait&&ct[s.wait]?`<div class="service-wait"><span class="emo">🚗</span>File au drive : ${ct[s.wait].label}</div>`:"",l=o&&o.length&&!c.user?`<button type="button" class="hist-lock" data-join>🔒 Derniers signalements (${o.length}) · crée ton compte pour les voir</\
button>`:o&&o.length?`
    <details class="history">
      <summary>Derniers signalements (${o.length})</summary>
      <ul>${o.map(r=>`<li><span class="dot" style="width:9px;height:9px;border-radius:50%;background:${It(r.level).color}"></span>${v(It(r.level).label)}<span class="muted" style="margin-left:auto">${Ps(r.minutes_ago)}</span></li>`).join("")}</ul>
    </details>`:"";return`
    <div class="service">
      <div class="service-top"><span class="service-name">${t==="salle"?"En salle":"Au drive"}</span></div>
      <div class="level-badge"><span class="dot" style="background:${n.info.color}"></span>${v(n.info.label)}</div>
      <div class="service-line">${v(n.line)}</div>
      ${a}
      ${l}
    </div>`}const oi=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];let ds=null;function ri(e){const t=de(e);return t&&(t.state==="recent"||t.state==="a_confirmer")&&!t.uncertain&&t.level?t:null}function li(e,t,s=!1){const{h:n,dow:o}=zt();if(s)return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${[30,45,70,55,35,30,40,65,80,60,40,25].map(A=>`<div class="bar bar-wait" style="height:${A}%"></div>`).join("")}</div>
        <div class="bar-labels"><span></span></div>
      </div>`;if(!t){const h=[],A=c.hours?.[e.id],b=qs(o);for(let y=11;y<=22;y++)Sa(A,b,y)!==!1&&h.push(y);if(!h.length)for(let y=11;y<=22;y++)h.push(y);const p={calme:25,modere:50,frequente:75,tres_frequente:100},_=h.map(y=>{const L=ka(y+.25,o),F=L?J[L]:Dt;return`<div class="bar${Math.floor(n)===y?" now":""}" style="height:${L?p[L]:6}%;background:${F.color}" title="${y}h : ${F.label}"></div>`}).join(
""),S=h.map(y=>`<span>${y%2===1?y+"h":""}</span>`).join("");return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${_}</div>
        <div class="bar-labels">${S}</div>
        <div class="curve-note">Courbe type des fast-foods : pas encore de données propres à ce resto.</div>
      </div>`}const a=qs(n<5?o===1?7:o-1:o),l=ds??a,r=l===a,d=Math.floor(n),f=r?ri(e):null,u=xa(t,l,c.hours?.[e.id]),g=[1,2,3,4,5,6,0].map(h=>`<button type="button" class="day-tab${h===l?" on":""}" data-day="${h}">${h===a?"Auj.":oi[h]}</button>`).join("");let m;if(!u.length)m='<div class="curve-note">Fermé ou pas assez de passage ce jour-là.</div>';else{const h=u.map(b=>{const p=r&&b.h===d;let _=_a(
b.v),S=Math.max(4,b.v||0),y=p?" now":"",L=`${b.h}h : ${_?J[_].label:"calme"} d'habitude`;p&&f&&(_=f.level,S={calme:25,modere:50,frequente:75,tres_frequente:100}[_],y+=" live",L=`Maintenant : ${J[_].label} (signalé)`);const F=_?J[_]:Dt;return`<div class="bar${y}" style="height:${S}%;background:${F.color}" title="${v(L)}"></div>`}).join(""),A=u.map((b,p)=>`<span>${b.h%3===0?b.h+"h":""}</span>`).join(
"");m=`<div class="bars">${h}</div><div class="bar-labels">${A}</div>`}return`
    <div class="curve">
      <h3>Affluence habituelle</h3>
      <div class="day-tabs">${g}</div>
      ${m}
      <div class="curve-note">${f?`<span class="live-dot"></span> Barre de l'heure actuelle : signalement en direct.`:"Notre estimation, selon le jour, l'heure, l'enseigne et le quartier. Vos signalements prennent le dessus."}</div>
    </div>`}const us=e=>e.open?e.closesSoon?"os-soon":"os-open":"os-closed";function ci(e){const t=c.hours?.[e.id],s=Te(t);if(!s)return"";const n=ht(),o=e.has_drive&&e.has_dine_in,a=new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",weekday:"long"}).format(new Date),l=Ee(e)?c.driveHours[e.id]:t,r=Rs(o||!e.has_drive?t:l),d=o?Rs(l):[],f=o&&Ne(e)?{open:!0,closesSoon:!0,label:"Peut-être fermée"}:
s,u=zt().dow%7,g=Qa(e),m=p=>dt(new Date(Date.parse(K())+(p-u+7)%7*864e5).toISOString().slice(0,10),g),x=m(u),h=r.map((p,_)=>`<li class="${p.name.toLowerCase()===a?"today":""}"><span>${p.name}${m(p.day)?' <small class="ferie">férié</small>':""}</span><span>${v(p.text)}</span>${o?`<span>${v(d[_].text)}</span>`:""}</li>`).join(""),A=o?null:ue(e),b=n?`<span class="os-soon">🕒 ${x||"Jour de fête"}\
 : peut-être fermé, à vérifier</span>`:o?`<span class="hours-two"><span><b>Salle</b> <span class="${us(f)}">${v(f.label.replace("ouvre demain à","ouvre à"))}</span></span><span><b>Drive</b> <span class="${us(He(e,"drive"))}">${v(He(e,"drive").label.replace("ouvre demain à","ouvre à"))}</span></span></span>`:`<span class="${us(A)}">${v(A.label)}</span>`;return`${x&&!n?`<div class="ferie-not\
e">🗓️ ${x}, jour férié : horaires à vérifier</div>`:""}<details class="hours${o?" hours-both":""}">
    <summary>${b}</summary>
    <ul>${o?'<li class="hours-head"><span></span><span>Salle</span><span>Drive</span></li>':""}${h}</ul>
    ${o&&!Ee(e)?'<button type="button" class="hours-ask" data-ask-drive>Le drive a un autre horaire ? Dis-le-nous</button>':""}
    ${o&&Zs(e)?`<p class="hours-note">La salle peut fermer plus tôt, vers 22h ou 23h.</p><button type="button" class="hours-ask" data-ask-salle>Tu connais l'heure ? Dis-le-nous</button>`:""}
  </details>`}const je=new Map,wn=(e,t)=>`${e.id}|${t.lat.toFixed(3)}|${t.lng.toFixed(3)}`;function kn(e,t){const s=je.get(wn(e,t));return s&&s.m?s:null}async function di(e,t){const s=wn(e,t),n=je.get(s);if(!(n&&!(n.failed&&Date.now()-n.failed>6e4))){je.set(s,{});try{const o=new AbortController,a=setTimeout(()=>o.abort(),6e3),l=`https://router.project-osrm.org/route/v1/driving/${t.lng.toFixed(5)},${t.
lat.toFixed(5)};${e.lng.toFixed(5)},${e.lat.toFixed(5)}?overview=false&alternatives=false&steps=false`,r=await fetch(l,{signal:o.signal});clearTimeout(a);const d=await r.json(),f=d?.code==="Ok"&&d.routes?.[0];if(!f){je.set(s,{failed:Date.now()});return}const u={m:f.distance,min:Math.max(1,Math.round(f.duration/60))};je.set(s,u);const g=i("#route-dist"),m=i("#route-time");g&&m&&c.selectedId===e.id&&
(g.innerHTML=`<span class="emo emo-pin">📍</span>${oe(u.m)}`,m.innerHTML=`<span class="emo">🚗</span>${Is(u.min)} de trajet`);const x=document.querySelector(`#cards .card[data-id="${e.id}"] .card-dist`);x&&(x.textContent=oe(u.m))}catch{je.set(s,{failed:Date.now()})}}}function ui(e){const t=B();if(!t)return`<div class="route"><button type="button" class="chip chip-btn" id="btn-route-gps"><span \
class="emo emo-pin">📍</span>Voir le temps de trajet</button>${_n(e)}</div>`;const s=ge(t.lat,t.lng,e.lat,e.lng),n=s>150?kn(e,t):null,o=n||Ds(s,Fs),a=n?"":"≈ ",l=[`<span class="chip" id="route-dist"><span class="emo emo-pin">📍</span>${s>150?a+oe(o.m):oe(s)}</span>`];if(s>150&&(l.push(`<span class="chip" id="route-time"><span class="emo">🚗</span>${a}${Is(o.min)} de trajet</span>`),n||setTimeout(
()=>di(e,t),0)),e.has_drive){const r=e.status_drive?.wait&&ct[e.status_drive.wait];l.push(r?`<span class="chip">+ file au drive : ${r.short} voitures</span>`:`<span class="chip chip-muted">Voitures au drive : pas d'info récente</span>`)}return l.splice(s>150?2:1,0,_n(e)),`<div class="route">${l.join("")}</div>`}function _n(e){const t=`https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.
lng}&travelmode=driving`;if(!ae())return`<a class="chip chip-go" href="${t}" target="_blank" rel="noopener" id="btn-go"><span class="emo emo-flat">🧭</span>S'y rendre</a>`;const s=`https://maps.apple.com/?daddr=${e.lat},${e.lng}&dirflg=d&q=${encodeURIComponent(e.name)}`;return`<button type="button" class="chip chip-go" id="btn-go" data-apple="${v(s)}" data-google="${v(t)}"><span class="emo emo-f\
lat">🧭</span>S'y rendre</button>`}document.addEventListener("click",e=>{const t=e.target.closest("button#btn-go");t&&(t.outerHTML=`<a class="chip chip-go" href="${t.dataset.apple}" target="_blank" rel="noopener">Plans</a><a class="chip chip-go" href="${t.dataset.google}" target="_blank" rel="noopener">Google Maps</a>`)});let Xe=null;function pi(){return c.user||O&&!new URLSearchParams(location.
search).has("join")||(+w.get("ydp_views_noacc")||0)<3||Date.now()-(+w.get("ydp_joincard_x")||0)<3*864e5?"":`<div class="join-card" id="join-card"><button type="button" class="join-x" id="join-card-x" aria-label="Fermer">✕</button>
    <b>Tu aimes l'appli ? 🙌</b><span>Crée ton compte en 10 secondes pour signaler et gagner des points.</span>
    <button type="button" class="btn btn-primary" data-join>Créer mon compte</button></div>`}function X(e){const t=c.establishments.get(e);if(!t)return;const s=c.sheetView==="detail"&&Xe===e&&!i("#sheet").hidden?i("#sheet-body").scrollTop:null,n=p=>p.className+(p.closest(".service")?.querySelector(".service-name")?.textContent||""),o=s===null?[]:[...document.querySelectorAll("#sheet-body details[\
open]")].map(n),a=we.get(e)?.profile||null,l=!we.has(e),r=we.get(e)?.calmer,d=c.favorites.has(e),f=ke?.for===e?c.establishments.get(ke.from):null,u=`
    ${f?`<button type="button" class="back-link" id="btn-detail-back">‹ Retour à ${v(f.name)}</button>`:""}
    <div class="sheet-head">
      <div class="grow">
        <h2>${v(t.name)}</h2>
        <div class="sub">${v((t.address||"").replace(/\n/g,", "))}</div>
      </div>
      <button class="round-btn" id="btn-share" aria-label="Partager">${q.share}</button>
      <button class="round-btn ${d?"fav-on":""}" id="btn-fav" aria-label="${d?"Retirer des favoris":"Ajouter aux favoris"}">${q.star}</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${ci(t)}
    ${ui(t)}
    ${pi()}
    ${ja(t)}
    ${t.has_dine_in?$n(t,"salle"):""}
    ${t.has_drive?$n(t,"drive"):""}
    ${r?.label?r.id&&c.establishments.has(r.id)?`<button type="button" class="hint hint-go" id="btn-calmer"><span class="hint-grid"><span>💡</span><span>${v(r.label)}</span>${r.distance_m!=null?`<span>📍</span><small>à ${r.distance_m<1e3?r.distance_m+" m":(r.distance_m/1e3).toFixed(1).replace(".",",")+" km"}</small>`:""}</span><span class="hint-arrow">›</span></button>`:`<div class="hint">💡\
 ${v(r.label)}</div>`:""}
    ${li(t,a,l)}
    <div class="report-bar">${Ln(t)?kt(t)?'<button class="btn btn-primary" id="btn-report">Drive encore ouvert ? Je le signale</button>':'<button class="btn btn-primary btn-closed" id="btn-report" disabled>Fermé : signalement impossible</button>':`<button class="btn btn-primary" id="btn-report">J'y suis : je signale ${t.has_dine_in&&t.has_drive&&_t(t).length===1?_t(t)[0]==="drive"?"le drive":"la \
salle":"l'affluence"}</button>`}</div>
    <button type="button" class="wrong-info-link" id="btn-wrong-info">Une info est fausse sur ce resto ?</button>
  `;R("detail",u),o.length&&document.querySelectorAll("#sheet-body details").forEach(p=>{o.includes(n(p))&&(p.open=!0)}),s!==null&&(i("#sheet-body").scrollTop=s,requestAnimationFrame(ne)),Xe=e,i("#btn-close").onclick=C,i("#btn-report").onclick=()=>Qe(e),i("#btn-wrong-info").onclick=()=>rs(e);const g=document.querySelector("#sheet-body [data-ask-drive]");g&&(g.onclick=()=>rs(e,"hours_drive"));const m=document.
querySelector("#sheet-body [data-ask-salle]");m&&(m.onclick=()=>rs(e,"hours")),document.querySelectorAll("#sheet-body [data-join]").forEach(p=>p.onclick=()=>ie("",null,"signup"));const x=i("#join-card-x");x&&(x.onclick=()=>{w.set("ydp_joincard_x",String(Date.now())),i("#join-card")?.remove()});const h=i("#btn-calmer");h&&(h.onclick=()=>Z(r.id,e));const A=i("#btn-detail-back");A&&(A.onclick=()=>{const p=ke.
from;ke=null,Z(p)});const b=document.querySelector("#btn-route-gps");b&&(b.onclick=()=>me()),document.querySelectorAll("#sheet-body .day-tab").forEach(p=>p.onclick=()=>{ds=Number(p.dataset.day),X(e)}),i("#btn-fav").onclick=()=>xn(e),i("#btn-share").onclick=()=>Ke(t),document.querySelectorAll("#sheet-body [data-ptrack]").forEach(p=>p.addEventListener("click",()=>$.partnerTrack(e,"click")))}function mi(e){
const t=Math.min(window.innerHeight*.62,640);k.flyTo({center:[e.lng,e.lat],zoom:Math.min(Math.max(k.getZoom(),13),14.5),offset:[0,-t/2],duration:900,essential:!0})}let ke=null;async function Z(e,t){const s=c.establishments.get(e);if(!s){await vt().catch(()=>{}),c.establishments.has(e)&&Z(e,t);return}!c.user&&Xe!==e&&w.set("ydp_views_noacc",String((+w.get("ydp_views_noacc")||0)+1)),t?ke={for:e,from:t}:
ke?.for!==e&&(ke=null),c.selectedId&&c.selectedId!==e&&c.markers.get(c.selectedId)?.el.classList.remove("selected"),c.selectedId=e,c.markers.get(e)?.el.classList.add("selected"),ds=null,Xe=null,Be(e)&&$.partnerTrack(e,"view"),yt(e),mi(s),X(e);try{const[n,o,a,l,r,d]=await Promise.all([s.has_dine_in?$.serviceStatus(e,"salle"):null,s.has_drive?$.serviceStatus(e,"drive"):null,s.has_dine_in?$.history(e,
"salle"):[],s.has_drive?$.history(e,"drive"):[],s.has_dine_in?$.calmerNearby(e).catch(()=>null):null,$.popularTimes?$.popularTimes(e).catch(()=>null):null]);s.has_dine_in&&(s.status_salle=n),s.has_drive&&(s.status_drive=o),s.status_at=Date.now(),we.set(e,{history:{salle:a||[],drive:l||[]},calmer:r,profile:d}),le(),c.sheetView==="detail"&&c.selectedId===e&&X(e)}catch(n){we.has(e)||(we.set(e,{history:{
salle:[],drive:[]},calmer:null,profile:null}),c.sheetView==="detail"&&c.selectedId===e&&X(e)),T(n.message||"Impossible de charger la fiche.")}}async function xn(e){if(!c.user){ie("Connecte-toi pour garder tes restos favoris.");return}try{const t=await $.toggleFavorite(e);t==="Ajoute aux favoris"?c.favorites.add(e):t==="Retire des favoris"&&c.favorites.delete(e),T(t==="Ajoute aux favoris"?"Ajouté a\
ux favoris ⭐":t==="Retire des favoris"?"Retiré des favoris":t),t==="Ajoute aux favoris"&&(Ts="favori"),c.sheetView==="detail"&&X(e)}catch(t){T(t.message)}}const Sn=50,fi=80;function bi(){const e=he();if(e)return Promise.resolve(e);const t=c.gps;return t?.t&&Date.now()-t.t<5e3&&t.accuracy<=Sn?Promise.resolve({lat:t.lat,lng:t.lng,accuracy:t.accuracy}):new Promise((s,n)=>{if(!navigator.geolocation){
n(new Error("Ton navigateur ne donne pas accès au GPS."));return}let o=null,a=null,l=!1;const r=(u,g)=>{l||(l=!0,clearTimeout(d),clearTimeout(f),a!==null&&navigator.geolocation.clearWatch(a),u(g))},d=setTimeout(()=>{o&&o.accuracy<=fi&&r(s,o)},5e3),f=setTimeout(()=>o?r(s,o):r(n,new Error("Le GPS met trop de temps à répondre. Réessaie dehors ou près d'une fenêtre.")),13e3);a=navigator.geolocation.
watchPosition(u=>{const g={lat:u.coords.latitude,lng:u.coords.longitude,accuracy:u.coords.accuracy};(!o||g.accuracy<=o.accuracy)&&(o=g),g.accuracy<=Sn&&r(s,o)},u=>{u.code===1?r(n,new Error("Autorise la localisation pour signaler (réglages du navigateur).")):u.code===2&&!o&&r(n,new Error("Position GPS indisponible. Active la localisation précise puis réessaie."))},{enableHighAccuracy:!0,timeout:13e3,
maximumAge:0})})}function Ln(e){const t=[e.has_dine_in&&e.status_salle,e.has_drive&&e.status_drive].filter(Boolean);return t.length&&t.every(s=>s.state==="ferme")?!0:t.some(s=>s.state&&s.state!=="ferme")?!1:ue(e)?.open===!1}const vi=360,kt=e=>!!e.has_drive&&!Ee(e)&&Te(c.hours?.[e.id])?.open===!1&&Te(c.hours?.[e.id],vi)?.open===!0;function _t(e){const t=[e.has_dine_in&&"salle",e.has_drive&&"drive"].
filter(Boolean),s=t.filter(n=>He(e,n)?.open!==!1||n==="drive"&&kt(e));return s.length?s:t}function Tn(e){const t=B();if(!t||t.accuracy&&t.accuracy>300||t.t&&Date.now()-t.t>6e4)return null;const s=ge(t.lat,t.lng,e.lat,e.lng);return s-(t.accuracy||0)>130?s:null}function gi(e){const t=Number(e?.accuracy_m);return e?.error==="too_far"&&e.distance_m!=null?`Tu es à ${oe(e.distance_m)} du resto : il fau\
t être à moins de ${e.limit_m||80} m pour signaler.`:e?.error==="location_inaccurate"&&t>500?`Ton téléphone ne donne qu'une position approximative (à ${oe(t)} près). Active « Position exacte » : ${ae()?"Réglages › Confidentialité et sécurité › Service de localisation › Safari.":"Paramètres › Localisation › Autorisations des applis › Chrome."}`:e?.error==="location_inaccura\
te"?`Le GPS est encore trop imprécis${t?` (à ${Math.round(t)} m près)`:""}. Approche-toi d'une fenêtre ou sors un instant, puis réessaie.`:e?.error==="location_unavailable"||e?.error==="location_invalid"?"Position introuvable. Active la localisation précise, puis réessaie.":e?.error==="implausible_travel"?"Signalement refusé : tu étais trop loin d'ici à ton dernier signalement.":e?.error===
"not_authenticated"||e?.error==="profile_missing"?"Reconnecte-toi pour envoyer ton signalement.":e?.message||"Signalement impossible pour le moment."}let xt=null;function Qe(e,t){const s=c.establishments.get(e);if(!s)return;const n=kt(s);if(Ln(s)&&!n){T("Ce restaurant est fermé en ce moment : signalement impossible.");return}if(!c.user){ie("Crée un compte (gratuit) pour signaler et gagner des poi\
nts.",()=>Qe(e,t));return}const o=_t(s),a={service:o.includes(t)?t:Ne(s)?"drive":o[0],level:null,wait:null,far:!1,busy:!1};he()||qe(),N("signaler-ouvert");const l=(d="")=>{const f=Tn(s);a.far=f!==null,a.busy=!1;const u=`
      <div class="sheet-head">
        <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
        <div class="grow"><h2>Signaler</h2><div class="sub">${v(s.name)}</div></div>
      </div>
      ${d?`<div class="error-box">${v(d)}</div>`:""}
      ${a.far&&!d?`<div class="hint far-hint">📍 Tu es à <b>${oe(f)}</b> de ce resto. Tu peux signaler quand tu es sur place.</div>`:""}
      ${Q?.visiteurs||Q?.signalements?`<div class="jour-signaler">${[la(),ra(),Q.visiteurs&&`${Q.hier?"Dis":"Dis-leur"} s'il y a du monde !`].filter(Boolean).join("<br>")}</div>`:""}
      ${o.length>1?`
        <div class="seg" role="tablist">
          ${o.map(h=>`<button data-service="${h}" class="${a.service===h?"on":""}">${h==="salle"?'<span class="emo emo-flat">🍔</span>En salle':'<span class="emo">🚗</span>Au drive'}</button>`).join("")}
        </div>`:""}
      <div class="label">${a.service==="drive"?"Comment ça bouge au drive ?":"Combien de monde en salle ?"}</div>
      <div class="levels">
        ${Rt.map(h=>`<button class="level-btn ${a.level===h?"on":""}" data-level="${h}" style="background:${J[h].soft}"><span class="dot" style="background:${J[h].color}"></span>${v(J[h].label)}</button>`).join("")}
      </div>
      <details class="lexique ${a.level?"picked":""}" ${a.lexOpen?"open":""}>
        <summary class="lx-title">💡 Comment choisir ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
        ${Rt.map(h=>`<div class="lx-row ${a.level===h?"on":""}"><span class="dot" style="background:${J[h].color}"></span><div><b>${v(J[h].label)}</b> ${v(hi[a.service==="drive"?"drive":"salle"][h])}</div></div>`).join("")}
      </details>
      ${a.service==="drive"?`
        <div class="label">Voitures dans la file <span class="muted">(facultatif)</span></div>
        <div class="cars">
          ${Object.entries(ct).map(([h,A])=>`<button data-wait="${h}" class="${a.wait===h?"on":""}">${A.short}<small>voitures</small></button>`).join("")}
        </div>`:""}
      ${a.far?`<button class="btn btn-primary" id="btn-send" disabled>À envoyer sur place</button>
           ${c.favorites.has(e)?"":'<button class="btn btn-ghost" id="btn-far-fav" style="margin-top:8px">⭐ Garder ce resto en favori</button>'}`:`<button class="btn btn-primary" id="btn-send" ${a.level?"":"disabled"}>Envoyer mon signalement</button>`}
      <p class="muted" style="text-align:center;margin-top:10px">Il faut être à moins de 80 m du restaurant.${he()?" <b>Position de test active.</b>":""}</p>
      ${En()}
    `,g=c.sheetView==="report"&&!d?i("#sheet-body").scrollTop:0;R("report",u),i("#sheet-body").scrollTop=g,i("#btn-back").onclick=()=>Z(e),i("#sheet-body").querySelectorAll("[data-service]").forEach(h=>h.onclick=()=>{a.service=h.dataset.service,a.wait=null,l()}),i("#sheet-body").querySelectorAll("[data-level]").forEach(h=>h.onclick=()=>{a.level=h.dataset.level,l()});const m=i("#sheet-body .lexique");
m&&(m.ontoggle=()=>{a.lexOpen=m.open}),i("#sheet-body").querySelectorAll("[data-wait]").forEach(h=>h.onclick=()=>{a.wait=a.wait===h.dataset.wait?null:h.dataset.wait,l()}),i("#btn-send").onclick=r;const x=i("#btn-far-fav");x&&(x.onclick=async()=>{x.disabled=!0,await xn(e),c.sheetView==="report"&&l()})};xt=()=>{if(c.sheetView!=="report"){xt=null;return}!a.busy&&Tn(s)!==null!==a.far&&l()};const r=async()=>{
const d=i("#btn-send");a.busy=!0,d.disabled=!0,d.textContent="Localisation en cours…";let f;try{f=await bi()}catch(m){if(/Autorise la localisation/.test(m.message)){N("signalement-refuse-position"),jt("denied");return}N("signalement-refuse-gps"),l(m.message);return}d.textContent="Envoi…";const u=setTimeout(()=>{d.textContent="Réseau lent, ça arrive…"},5e3);let g;try{g=await $.submitReport(
{establishmentId:e,service:a.service,level:a.level,wait:a.wait,...f})}catch(m){clearTimeout(u),l(m.message);return}if(clearTimeout(u),!g?.ok){N(`signalement-refuse-${g?.error||"autre"}`),l(gi(g));return}N("signalement-envoye"),Ts="signalement",$i(e,g,a.service)};l()}const En=()=>`<details class="lexique points-regle">
  <summary class="lx-title">⭐ Combien de points ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
  <p><b>Dans un même resto, chaque jour :</b></p>
  ${[["+10","ton 1er signalement"],["+5","ton 2e, par exemple le drive après la salle"],["+1","pour chacun des 4 suivants dans ce resto, puis 0 jusqu'au lendemain"],["+3","en bonus si un autre joueur confirme ton signalement"]].map(([e,t])=>`<div class="lx-row"><b class="pr-n">${e}</b><div>${t}</div></div>`).join("")}
  <p><b>Tu changes de resto ?</b> Ça repart à +10. À partir du 4e resto de la journée, chaque signalement rapporte 1 point.</p>
  <p>Attends 30 min avant de signaler à nouveau la même salle ou le même drive.</p>
</details>`,hi={salle:{calme:": on entre et on commande tout de suite, la salle est presque vide.",modere:": quelques bornes encore libres pour commander sans attendre, on trouve une table sans problème.",frequente:": toutes les bornes sont prises, tu attends ton tour, il reste peu de tables.",tres_frequente:": salle pleine, longue attente aux bornes, pas mal de gens attendent leur commande au co\
mptoir."},drive:{calme:": pas de voiture devant toi, tu commandes direct.",modere:": 2 ou 3 voitures devant toi, mais ça avance bien.",frequente:": une bonne file de voitures, il faut patienter un moment.",tres_frequente:": la file déborde sur le parking ou la route, longue attente."}},yi={v1:"Premier signalement",v10:"5 signalements",v50:"10 signalements",v100:"25 signalements",v250:"50 signale\
ments",v500:"100 signalements",drive10:"Éclaireur du drive",explorer:"Explorateur",explorer10:"Gastronome",explorer15:"Cartographe",explorer20:"Habitué du drive",resto20:"Fin gourmet",explorer30:"Passeport gourmand",tour_zone:"Tour de la zone",tour_zone6:"Baroudeur",tour_zone10:"Voyageur international",testeur:"Pionnier",ref1:"Parrain",ref10:"Ambassadeur",ref30:"Légende du bouche-à-oreille",coup_de_feu:"\
Sentinelle",regulier:"Régulier",regulier8:"Fidèle",regulier12:"Inarrêtable",fiable:"Fiable",oeil_lynx:"Œil de lynx"};function $i(e,t,s){const n=c.establishments.get(e),o=t.window_pos===1&&n&&_t(n).find(f=>f!==s)||null,a=_e(),l=`
    <div class="result">
      <div style="font-size:42px">🙌</div>
      <h2 style="margin:6px 0">Merci, c'est envoyé !</h2>
      <div class="big">${t.points>0?`+${t.points} point${t.points>1?"s":""}`:"Merci !"}</div>
      ${t.confirm_bonus>0?`<div class="res-bonus">✅ Confirmé par un autre joueur : +${t.confirm_bonus} pts bonus (pour vous deux)</div>`:""}
      <p>${t.reduced?"Déjà 3 restos aujourd'hui : les suivants rapportent 1 point. Reviens demain pour le plein de points !":t.capped?"Tu es là depuis un moment : ton info compte toujours, mais plus de points ici aujourd'hui.":t.window_pos>2?"Merci pour la mise à jour, ton info reste fraîche pour les prochains clients.":"Ton info aide les prochains clients à éviter la foule."}</p>
    </div>
    ${o?`<button class="btn btn-primary" id="btn-result-other" style="margin-bottom:8px">${o==="drive"?"🚗 Et au drive ?":"🍔 Et en salle ?"}${t.reduced?"":" +5 points"}</button>`:""}
    <button class="btn ${o?"btn-ghost":"btn-primary"}" id="btn-result-share">${q.share}Inviter un ami</button>
    ${a?`<a class="btn btn-ghost" data-outside href="${v(ps("connexion"))}" style="margin-top:8px">Retrouver l'appli dans ${Mn()}</a><p class="outside-help" hidden>${ms()}</p>`:""}
    ${ls()?'<button class="btn btn-ghost" id="btn-result-install" style="margin-top:8px">📲 Ajouter un raccourci sur mon téléphone</button>':""}
    <button class="btn btn-dark" id="btn-done" style="margin-top:8px">Voir la fiche</button>
  `;R("result",l),i("#btn-done").onclick=()=>Z(e),i("#btn-result-share").onclick=()=>Ke();const r=i("#btn-result-other");r&&(r.onclick=()=>Qe(e,o)),fs();const d=i("#btn-result-install");d&&(d.onclick=cs),xe(),wi(e)}async function wi(e){const t=c.establishments.get(e);try{t.has_dine_in&&(t.status_salle=await $.serviceStatus(e,"salle")),t.has_drive&&(t.status_drive=await $.serviceStatus(e,"drive")),
t.status_at=Date.now(),le(),ce()}catch{}}const Pe=e=>(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[-'’]/g," ").replace(/\s+/g," ").trim();function An(){R("search",`
    <div class="sheet-head">
      <div class="grow"><h2>Rechercher</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <label class="search-input">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-q" type="search" placeholder="Enseigne, ville, adresse…" autocomplete="off" enterkeyhint="search">
    </label>
    <ul class="list" id="search-results"></ul>
  `),i("#btn-close").onclick=C;const e=i("#search-q");setTimeout(()=>e.focus(),80);let t;e.addEventListener("input",()=>{clearTimeout(t),t=setTimeout(async()=>{const s=e.value.trim(),n=i("#search-results");if(s.length<2){n.innerHTML="";return}const o=B(),a=Pe(s),l=new Map;for(const u of c.establishments.values()){const g=Pe(u.city);if(!g.includes(a))continue;const m=g;l.has(m)||l.set(m,{name:u.city,
list:[]}),l.get(m).list.push(u)}const r=[...l.values()].sort((u,g)=>(Pe(u.name).startsWith(a)?0:1)-(Pe(g.name).startsWith(a)?0:1)||g.list.length-u.list.length).slice(0,4),d=r.map((u,g)=>`<li data-city="${g}" style="cursor:pointer">
            <span class="badge-ico" style="background:#E6F7F5">📍</span>
            <div class="grow"><div class="t">${v(u.name)}</div><div class="s">${u.list.length} resto${u.list.length>1?"s":""} · voir sur la carte</div></div>
          </li>`).join(""),f=()=>n.querySelectorAll("li[data-city]").forEach(u=>u.onclick=()=>{const g=r[+u.dataset.city],m=new maplibregl.LngLatBounds;g.list.forEach(x=>m.extend([x.lng,x.lat])),C(),k.fitBounds(m,{padding:{top:90,bottom:200,left:40,right:40},maxZoom:14.5,duration:1200})});n.innerHTML=d,f();try{const u=await $.search(s,o?.lat??null,o?.lng??null);if(e.value.trim()!==s)return;if(!u?.
length){n.innerHTML=d||'<li class="muted">Aucun restaurant trouvé.</li>',f();return}u.sort((g,m)=>(Pe(g.city).includes(a)?0:1)-(Pe(m.city).includes(a)?0:1)),n.innerHTML=d+u.map(g=>{const m=ee(de(g));return`<li data-id="${g.id}" style="cursor:pointer">
            <span class="badge-ico" style="background:${m.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${m.info.color}"></span></span>
            <div class="grow"><div class="t">${v(g.name)}</div><div class="s">${v(g.city)}${g.distance_m!=null?" · "+oe(g.distance_m):""} · ${v(m.info.label)}</div></div>
          </li>`}).join(""),f(),n.querySelectorAll("li[data-id]").forEach(g=>g.onclick=()=>{Z(g.dataset.id)})}catch(u){n.innerHTML=`<li class="muted">${v(u.message)}</li>`}},250)})}i("#btn-search").addEventListener("click",An),i("#btn-filter").addEventListener("click",Ha),Ut();let St=null;function ie(e="",t=null,s=null){if(t&&(St=t),c.user){V();return}Y(e,s||(w.get("ydp_known_account")?"login":"si\
gnup"))}const N=e=>{try{window.ydpEvent?.(e)}catch{}};i("#btn-account").addEventListener("click",()=>ie());function _e(){const e=navigator.userAgent;return/FBAN|FBAV|FB_IAB|FBIOS/.test(e)?"Facebook":/Instagram/.test(e)?"Instagram":/musical_ly|BytedanceWebview|TikTok/i.test(e)?"TikTok":/Snapchat/i.test(e)?"Snapchat":""}function Mn(){return ae()?"Safari":"Chrome"}function ps(e){const t=w.get(pe),s=`${location.
host}${location.pathname.replace(/[^/]*$/,"")}?${e}${t?`&p=${t}`:""}`;return ae()?/Instagram/.test(navigator.userAgent)?`instagram://extbrowser/?url=${encodeURIComponent(`https://${s}`)}`:`x-safari-https://${s}`:`intent://${s}#Intent;scheme=https;package=com.android.chrome;end`}function ms(){return`Rien ne s'ouvre ? Touche <b>⋯</b> ou <b>⋮</b> dans la barre de ${_e()}, puis <b>Ouvrir dans le n\
avigateur</b>.`}function fs(){document.querySelectorAll("[data-outside]").forEach(e=>{e.onclick=()=>{N("ouvrir-navigateur");const t=e.parentElement.querySelector(".outside-help");t&&setTimeout(()=>{document.hidden||(t.hidden=!1)},1500)}})}function Cn(e){const t=Mn(),s=_e(),n=e==="gps"&&c.selectedId?`r=${c.selectedId}`:"connexion";R("outside",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="gps"?`Ouvre l'appli dans ${t}`:`Bienvenue ${v(c.profile?.pseudo||"")} 🎉`}</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <p class="outside-txt">${e==="gps"?`${s} bloque souvent la position, et il la faut pour signaler. Dans ${t}, ça marche.`:`Ton compte est prêt. Pour retrouver l'appli quand tu seras au fast-food, ouvre-la dans <b>${t}</b> et connecte-toi avec le même e-mail et le même mot de passe.`}</p>
    <a class="btn btn-primary" data-outside href="${v(ps(n))}">Ouvrir dans ${t}</a>
    <p class="outside-help" hidden>${ms()}</p>
    <button class="btn btn-ghost" id="outside-stay" style="margin-top:8px">${e==="gps"?"Réessayer ici":"Rester ici pour l'instant"}</button>`),fs(),i("#btn-close").onclick=C,i("#outside-stay").onclick=()=>{C(),e==="gps"&&me()}}function Y(e="",t="login",s=""){t==="signup"&&!s&&N("inscription-ouverte");const n=s?i("#auth-form"):null,o=n?{pseudo:n.pseudo?.value,email:n.email?.value,password:n.password?.
value,kept:n.dataset.kept}:null,a=_e(),l=a||new URLSearchParams(location.search).has("inscription");R("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>${t==="login"?"Connexion":"Créer un compte"}</h2>
      ${e?`<div class="sub">${v(e)}</div>`:""}</div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${t==="signup"&&!l?`<ul class="benefits">
      <li>📍 Signale l'affluence en 2 secondes</li>
      <li>🏅 Gagne des points et des badges</li>
      <li>⭐ Garde tes restos favoris</li>
      <li>🏆 Grimpe au classement</li>
    </ul>`:""}
    ${s?`<div class="error-box">${v(s)}</div>`:""}
    ${a?`<div class="social-auth">
      <a class="btn btn-social" data-outside href="${v(ps(t==="login"?"connexion":"inscription"))}">${ae()?"Ouvrir dans Safari":`${q.google}Continuer avec Google`}</a>
      <p class="outside-sub">${ae()?`Conseillé : tu retrouveras l'appli plus facilement que dans ${a}.`:`S'ouvre dans Chrome : Google ne marche pas dans ${a}.`}</p>
      <p class="outside-help" hidden>${ms()}</p>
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
  `),i("#btn-close").onclick=()=>{St=null,C()},fs(),i("#auth-switch").onclick=()=>{const u=i("#auth-form").email.value;Y(e,t==="login"?"signup":"login"),i("#auth-form").email.value=u},i("#pw-eye").onclick=u=>{u.preventDefault();const g=i("#auth-form").password,m=g.type==="password";g.type=m?"text":"password",i("#pw-eye").textContent=m?"Cacher":"Voir",i("#pw-eye").setAttribute("aria-label",m?"Cache\
r le mot de passe":"Afficher le mot de passe")};const r=i("#auth-google");r&&(r.onclick=async()=>{try{await $.signInWithGoogle()}catch(u){Y(e,t,u.message)}});const d=i("#auth-forgot");d&&(d.onclick=()=>vs(e,String(new FormData(i("#auth-form")).get("email")||"").trim())),xi(e,t);const f=i("#auth-form");if(o){for(const u of["pseudo","email","password"])f[u]&&o[u]&&(f[u].value=o[u]);o.kept&&(f.dataset.
kept=o.kept)}i("#auth-form").onsubmit=async u=>{u.preventDefault();const g=new FormData(u.target),m=String(g.get("email")||"").trim(),x=String(g.get("password")||""),h=String(g.get("pseudo")||"").trim();if(!m||!x){Y(e,t,"Renseigne ton e-mail et ton mot de passe.");return}if(t==="signup"&&(h.length<3||h.length>20)){Y(e,t,"Le pseudo doit faire de 3 à 20 caractères.");return}if(t==="signup"&&!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.
test(x)){Y(e,t,"Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.");return}const A=t==="signup"&&m!==u.target.dataset.kept?zs(m):"";if(i("#mail-hint")?.remove(),A){const p=u.target;p.email.closest(".field").insertAdjacentHTML("afterend",`<div class="mail-hint" id="mail-hint" role="alert">Tu voulais dire <b>${v(A)}</b> ?
        <div><button type="button" class="btn btn-primary" id="mail-yes">Oui, corriger</button><button type="button" class="btn btn-ghost" id="mail-no">Non, garder</button></div></div>`),i("#mail-yes").onclick=()=>{p.email.value=A,p.requestSubmit?p.requestSubmit():i("#auth-submit").click()},i("#mail-no").onclick=()=>{p.dataset.kept=m,p.requestSubmit?p.requestSubmit():i("#auth-submit").click()},i("\
#mail-hint").scrollIntoView({block:"center",behavior:"smooth"});return}const b=i("#auth-submit");b.disabled=!0,b.textContent="Un instant…";try{if(t==="login"){const p=zs(m);await $.signIn(m,x).catch(async _=>{if(!p||!/incorrect/.test(_.message))throw _;await $.signIn(p,x).catch(()=>{throw _})})}else{if((await $.signUp(m,x,h)).needsConfirmation){R("auth",'<div class="result"><div style="font-size\
:40px">📬</div><h2>Vérifie tes e-mails</h2><p>Clique sur le lien reçu pour activer ton compte, puis reviens te connecter.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>'),i("#btn-ok").onclick=()=>Y("","login");return}et=h}}catch(p){if(t==="signup"&&/existe déjà/.test(p.message)){try{await $.signIn(m,x);return}catch{}Y(e,"login","Tu as déjà un compte avec cet e-mail : entre ton\
 mot de passe."),i("#auth-form").password.value="";return}Y(e,t,p.message)}}}let bs=null;function ki(){return window.google?.accounts?.id?Promise.resolve():(bs||(bs=new Promise((e,t)=>{const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client",s.async=!0,s.onload=e,s.onerror=t,document.head.appendChild(s)})),bs)}async function _i(e){const t=await crypto.subtle.digest("\
SHA-256",new TextEncoder().encode(e));return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("")}async function xi(e,t){if(!(O||!Cs||!document.querySelector("#gis-btn")))try{await ki();const n=crypto.randomUUID()+crypto.randomUUID(),o=await _i(n);google.accounts.id.initialize({client_id:Cs,nonce:o,use_fedcm_for_button:!0,callback:async l=>{try{await $.signInWithGoogleToken(l.credential,
n)}catch(r){Y(e,t,r.message)}}});const a=document.querySelector("#gis-btn");if(!a)return;google.accounts.id.renderButton(a,{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:"fr",width:Math.min(400,Math.max(220,a.clientWidth||320))}),document.querySelector("#auth-google")?.setAttribute("hidden",""),a.classList.add("ready")}catch{}}function vs(e="",t="",s=""){R("auth",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Mot de passe oublié</h2><div class="sub">Indique ton e-mail : tu reçois un lien pour choisir un nouveau mot de passe.</div></div>
    </div>
    ${s?`<div class="error-box">${v(s)}</div>`:""}
    <form id="forgot-form" novalidate>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${v(t)}" required></label>
      <button class="btn btn-primary" type="submit" id="forgot-submit">Recevoir le lien</button>
    </form>`),i("#btn-back").onclick=()=>Y(e),i("#forgot-form").onsubmit=async n=>{n.preventDefault();const o=String(new FormData(n.target).get("email")||"").trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o)){vs(e,o,"Adresse e-mail invalide.");return}const a=i("#forgot-submit");a.disabled=!0,a.textContent="Envoi…";try{await $.sendPasswordReset(o),R("auth",`<div class="result"><div style="font-size\
:40px">📬</div><h2>Regarde tes e-mails</h2><p>Si un compte existe avec <strong>${v(o)}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de passe. Pense à regarder dans les spams.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=()=>Y(e)}catch(l){vs(e,o,l.message)}}}let Fn=!1;function gs(e=""){Fn=!0,R("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>Nouveau mot de passe</h2><div class="sub">Choisis ton nouveau mot de passe.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    ${e?`<div class="error-box">${v(e)}</div>`:""}
    <form id="newpw-form" novalidate>
      <label class="field"><span>Nouveau mot de passe (8 caractères minimum, avec lettres et chiffres)</span><input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="btn btn-primary" type="submit" id="newpw-submit">Enregistrer</button>
    </form>`),i("#btn-close").onclick=C,i("#newpw-form").onsubmit=async t=>{t.preventDefault();const s=String(new FormData(t.target).get("password")||"");if(!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(s)){gs("8 caractères minimum, avec au moins une lettre et un chiffre.");return}const n=i("#newpw-submit");n.disabled=!0,n.textContent="Un instant…";try{await $.updatePassword(s),R("auth",`<div class=\
"result"><div style="font-size:40px">✅</div><h2>Mot de passe changé</h2><p>C'est fait, tu es connecté.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=C}catch(o){gs(o.message)}}}const jn=()=>{Fn||gs()},Si=e=>/^Membre[0-9A-F]{6,}$/i.test(e||"");function Li(){R("pseudo",`
    <div class="sheet-head"><div class="grow"><h2>Choisis ton pseudo</h2><div class="sub">Il s'affiche dans le classement. Tu pourras le changer plus tard.</div></div></div>
    <form id="first-pseudo" novalidate>
      <label class="field"><span>Pseudo (3 à 20 caractères)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p style="text-align:center;margin:12px 0 0"><button class="link-btn" id="pseudo-later">Plus tard</button></p>`),i("#pseudo-later").onclick=C,i("#first-pseudo").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim(),s=await $.changePseudo(t).catch(n=>n.message);s==="ok"?(await xe(),C(),T(`Bienvenue ${t} 👋`)):T(s==="Pseudo deja pris"?"Ce pseudo \
est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}const pe="ydp_ref";{const e=new URLSearchParams(location.search).get("p");e&&/^[A-Za-z0-9]{4,12}$/.test(e)&&w.set(pe,e.toUpperCase())}async function Ti(){const e=w.get(pe);if(!(!e||!c.user)){if(c.profile?.ref_code===e){w.set(pe,null);return}if(c.profile&&!c.profile.can_set_referrer){w.
set(pe,null);return}try{const t=await $.setReferrer(e);w.set(pe,null),t?.ok&&(T(`Parrainé par ${t.parrain} 🎉 Ton 1er signalement vous rapporte des points à tous les deux.`,5e3),xe())}catch{}}}let et=null;async function xe(){if(!c.user){c.profile=null;return}try{c.profile=await $.myProfile()}catch{}Ei()}const Se=[];function Ei(){const e=c.user?.id,t=c.profile?.badges;if(!e||!Array.isArray(t))return;
const s=`ydp_seen_badges_${e}`,n=w.get(s);if(n==null){w.set(s,JSON.stringify(t));return}let o;try{o=JSON.parse(n)||[]}catch{o=[]}const a=t.filter(r=>!o.includes(r)&&!Se.includes(r));if(!a.length)return;w.set(s,JSON.stringify([...new Set([...o,...a])]));const l=!Se.length;Se.push(...a),l&&setTimeout(Pn,700)}function Pn(){const e=Se[0];if(!e)return;const t=Se.length-1,s=document.createElement("div");
s.className="badge-pop",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Nouveau badge">
      <div class="bp-rays"></div>
      <div class="bp-confetti">${Array.from({length:18},(o,a)=>`<i style="--i:${a}"></i>`).join("")}</div>
      <div class="bp-kicker">Nouveau badge débloqué !</div>
      <div class="bp-img">${Tt(e)}</div>
      <div class="bp-name">${v(yi[e]||e)}</div>
      <div class="bp-sub">Retrouve-le dans Profil › Badges.</div>
      <button type="button" class="btn btn-primary bp-btn">${t?`Suivant (encore ${t})`:"Super !"}</button>
    </div>`,document.body.appendChild(s);try{navigator.vibrate?.([60,40,120])}catch{}requestAnimationFrame(()=>s.classList.add("show"));const n=()=>{s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>{s.remove(),Se.shift(),Se.length&&Pn()},260)};i(".bp-btn",s).onclick=n,s.onclick=o=>{o.target===s&&n()}}function Ai(e){const t=e.is_active?e.earned?"✅ Tu as ce badge":e.current_value==
null?"Attribué le 1er du mois":`Pas encore gagné : ${e.current_value} / ${e.target_value}`:"Bientôt disponible",s=document.createElement("div");s.className="badge-pop voir-badge",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Badge ${v(e.name)}">
      <div class="bp-img">${Tt(e.code)}</div>
      <div class="bp-name">${v(e.name)}</div>
      <div class="bp-sub">${v(e.description)}<br><b>${t}</b></div>
      <button type="button" class="btn btn-primary bp-btn">Fermer</button>
    </div>`,document.body.appendChild(s);const n=i(".badge-img",s);(n?n.decode().catch(()=>{}):Promise.resolve()).then(()=>requestAnimationFrame(()=>s.classList.add("show"))),s.onclick=o=>{o.target!==s&&!o.target.closest(".bp-btn")||(s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>s.remove(),260))}}async function Mi(){if(c.favorites.clear(),!!c.user)try{(await $.myFavorites()||[]).
forEach(e=>c.favorites.add(e.id))}catch{}}const D={badges:null,rank:{},podium:null,fav:null};let Lt=0;const Ci=[];let qn=!1;function Fi(){if(qn)return;qn=!0;const e=new Set([...Nn].map(t=>`icons/badges/${t}.webp?v=344`));H.load().then(t=>{(t||[]).forEach(s=>{/\.(webp|png|svg)$/.test(s.value||"")&&e.add(`${s.value}?v=344`)})}).catch(()=>{}).finally(()=>{const t=()=>e.forEach(s=>{const n=new Image;n.
decoding="async",n.src=s,n.decode?.().catch(()=>{}),Ci.push(n)});(window.requestIdleCallback||(s=>setTimeout(s,300)))(t)})}function Rn(){c.user&&(Fi(),$.badgesProgress().then(e=>{D.badges=e||[]}).catch(()=>{}),$.ranking("month",null).then(e=>{D.rank.month=e||[]}).catch(()=>{}),$.lastMonthPodium().then(e=>{D.podium=e||[]}).catch(()=>{}),$.myFavorites().then(e=>{D.fav=e||[]}).catch(()=>{}))}async function V(e="\
profil",t={}){const s=++Lt;if(H.list.length||await H.load(),!c.profile)await xe();else if(!t.fresh){const d=JSON.stringify(c.profile);xe().then(()=>{s===Lt&&JSON.stringify(c.profile)!==d&&c.sheetView==="account"&&!i("#sheet").hidden&&e==="profil"&&V(e,{fresh:!0})})}!t.fresh&&e==="profil"&&Rn();const n=c.profile||{pseudo:"…",points:0,level_name:"",next_level_at:null},o=n.next_level_at?Math.min(100,
Math.round(n.points/n.next_level_at*100)):100;R("account",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="reglages"?"Réglages":"Mon compte"}</h2></div>
      ${Ht()?'<button class="round-btn" id="btn-test" aria-label="Outils du fondateur">🧪</button>':""}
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
        <button class="avatar" id="btn-avatar" aria-label="Personnaliser mon profil">${H.avatar(n.avatar)||v((n.pseudo||"?").slice(0,1).toUpperCase())}</button>
        ${H.ribbon(n.banner,n.pseudo)}
        <div class="lvl">Niveau ${n.level??1} · ${v(n.level_name)}</div>
        ${n.member_since?`<div class="since">Membre depuis ${In(n.member_since)}</div>`:""}
      </div>
      <div class="progress"><div style="width:${o}%"></div></div>
      <small>${n.points} points${n.next_level_at?` · encore ${n.next_level_at-n.points} pour le niveau suivant`:" · niveau maximum 🎉"}</small>
      <div class="stats">
        <div><strong>${n.reports_total??0}</strong><span>signalements</span></div>
        <div><strong>${n.restos_total??0}</strong><span>restos</span></div>
        <div><strong>${(n.badges||[]).length}</strong><span>badges</span></div>
      </div>
      ${n.top_resto?`<div class="top-resto"><span class="star">⭐</span><div>Ton resto le plus signalé :<br><strong>${v(n.top_resto)}</strong></div></div>`:""}
      ${n.is_admin?zn():""}${Bn(n.champions)}
    </div>
    ${En()}
    <div class="referral">
      <div class="ref-head">
        <img class="ref-ico" src="icons/badges/ref1.webp?v=344" alt="">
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
  `),i("#btn-close").onclick=C,e==="profil"&&setTimeout(ea,900),i("#btn-settings").onclick=()=>V(e==="reglages"?"profil":"reglages");const a=(d,f)=>{const u=document.querySelector(d);u&&(u.onclick=f)};a("#btn-custom",()=>Dn()),a("#btn-test",()=>Wn()),a("#btn-avatar",()=>Dn()),a("#btn-refer",()=>Ke()),a("#ref-i",()=>{const d=i("#ref-bubble"),f=i("#ref-i");d.hidden=!d.hidden,f.setAttribute("aria-exp\
anded",String(!d.hidden)),f.classList.toggle("on",!d.hidden)});const l=document.querySelector("#ref-form");l&&(l.onsubmit=async d=>{d.preventDefault();const f=String(new FormData(l).get("code")||"").trim();if(!f)return;const u=await $.setReferrer(f).catch(g=>({ok:!1,message:g.message}));u?.ok?(T(`Parrainé par ${u.parrain} 🎉`),V(e)):T(u?.message||"Code refusé.")}),i("#sheet-body").querySelectorAll(
"[data-tab]").forEach(d=>d.onclick=()=>V(d.dataset.tab));const r=i("#tab-body");try{if(e==="badges"){r.onclick=u=>{const g=u.target.closest("li")?.querySelector("[data-voir]")?.dataset.voir,m=g&&D.badges?.find(x=>x.code===g);m&&Ai(m)},D.badges&&(r.innerHTML=On(D.badges));const d=await $.badgesProgress()||[],f=JSON.stringify(d)!==JSON.stringify(D.badges);if(D.badges=d,s===Lt&&(f||!r.innerHTML.trim()||
r.querySelector(".spinner"))){const u=i("#sheet-body")?.scrollTop;r.innerHTML=On(d),u!=null&&(i("#sheet-body").scrollTop=u)}}if(e==="classement"){await Vn(r);return}if(e==="favoris"){D.fav&&(r.innerHTML=await Un(!0),Gn(r));const d=JSON.stringify(D.fav),f=await Un();s===Lt&&JSON.stringify(D.fav)!==d&&(r.innerHTML=f,Gn(r))}if(e==="reglages"){const d=await $.myRestaurant().catch(()=>null);r.innerHTML=
Ii(d),zi(r,d)}}catch(d){r.innerHTML=`<p class="muted">${v(d.message)}</p>`}}function ji(){try{const e=getComputedStyle(document.body).fontFamily,t=document.createElement("canvas").getContext("2d");t.font=`900 100px ${e}`;const s=t.measureText("HBFE"),n=s.fontBoundingBoxAscent,o=s.fontBoundingBoxDescent,a=s.actualBoundingBoxAscent;if(!(n>0&&o>=0&&a>0))return;const l=-((n-o)/2-a/2)/100;Math.abs(l)<.4&&
document.documentElement.style.setProperty("--ink-dy",l.toFixed(3)+"em")}catch{}}ji();const H={list:[],async load(){return this.list.length||(this.list=await $.customizations()||[]),this.list},find(e,t){return this.list.find(s=>s.kind===e&&s.code===t)},img(e,t=""){return/\.(webp|png|svg)$/.test(e||"")?`<img src="${e}?v=344" alt="" class="${t}">`:e||""},bg(e){return/\.(webp|png|svg)$/.test(e||"")?`\
url(${e}?v=344) center/cover`:e},avatar(e){return this.img(this.find("avatar",e)?.value,"avatar-img"+(String(e).startsWith("badge_")?" is-badge":""))},RIB:{ruban_ciel:["39.3%","#1c4e7f"],ruban_bonbon:["41.7%","#7a1f55"],ruban_rouge_simple:["39.8%","#6a0505"],ruban_orange:["39.8%","#7a3a00"],ruban_violet:["40.4%","#3d1466"],ruban_laurier:["40.4%","#1e5a4c"],ruban_nuit:["39.5%","#04203f"],ruban_vache:[
"39.3%","#5a3418"],ruban_damier:["40.0%","#111111"],ruban_flammes:["40.1%","#4a0a05"],ruban_vert:["48%","#1f5a0f",.86],ruban_engrenage:["50.5%","#064450",.86],ruban_coeur:["52%","#7d0f45",.86],ruban_fleurs:["50.5%","#245c0b",.86],ruban_flocon:["48%","#0b3a7a",.86],ruban_etoile_violet:["46.5%","#3a0b5c",.86],ruban_etoile_or:["49%","#6e3300",.86],ruban_diamant:["48%","#0a2f6e",.86],ruban_flamme_violet:[
"55%","#2e0a52",.86],ruban_couronne:["61.5%","#5a0606",.86],ruban_fondateur:["58%","#04203f",.9]},ribbon(e,t){const s=this.find("banner",e)||this.list.find(l=>l.kind==="banner"),[n,o,a=1]=this.RIB[s?.code]||["46%","#0B1F3A"];return`<div class="ribbon${a<1?" big":""}" style="--ty:${n};--tc:${o};--fs:${a};--n:${Math.max(8,[...String(t||"")].length)}">${s?`<img src="${s.value}?v=344" alt="">`:""}<spa\
n>${v(t||"")}</span></div>`}};async function Dn(){await H.load();const e=c.profile||{},t=e.level||1,s=new Set((e.badges||[]).map(r=>typeof r=="string"?r:r.code)),n=r=>{const d=!!e.is_admin,f=!d&&r.requires_badge&&!s.has(r.requires_badge),u=!d&&(t<r.min_level||f),g=(r.kind==="avatar"?e.avatar:e.banner)===r.code,m=r.kind==="avatar"?`<span class="cz-emoji">${H.img(r.value,"cz-img")}</span>`:`<span cl\
ass="cz-ribbon"><img src="${r.value}?v=344" alt=""></span>`,x=r.requires_badge?f?"🔒":"✅":`${u?"🔒 ":""}Niv. ${r.min_level}`;return`<button type="button" class="cz ${g?"on":""} ${u?"locked":""}" data-kind="${r.kind}" data-code="${r.code}" ${u?"disabled":""}>
      ${m}<span class="cz-lock">${v(x)}</span></button>`},o=r=>e.is_admin||r.requires_badge!=="fondateur"&&(r.requires_badge!=="testeur"||s.has("testeur")),a=H.list.filter(o).filter(r=>r.kind==="avatar"&&!r.requires_badge),l=H.list.filter(o).filter(r=>r.kind==="avatar"&&r.requires_badge).sort((r,d)=>s.has(d.requires_badge)-s.has(r.requires_badge));R("custom",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Personnaliser mon profil</h2><div class="sub">Niveau ${t} · rubans et images se débloquent en montant de niveau, et avec tes badges.</div></div>
    </div>
    <div class="section-title">Ruban (porte ton pseudo)</div>
    <div class="cz-grid banners">${H.list.filter(o).filter(r=>r.kind==="banner").map(n).join("")}</div>
    <div class="section-title">Image de profil</div>
    <div class="cz-grid avatars">${a.map(n).join("")}</div>
    ${l.length?`<div class="section-title">Mes badges en image de profil</div>
    <p class="muted" style="font-size:12.5px;margin:-4px 0 8px">Chaque badge gagné peut devenir ton image de profil.</p>
    <div class="cz-grid avatars">${l.map(n).join("")}</div>`:""}`),i("#btn-back").onclick=()=>V("profil"),i("#sheet-body").querySelectorAll(".cz:not(.locked)").forEach(r=>r.onclick=async()=>{const d=[...i("#sheet-body").querySelectorAll(`.cz[data-kind="${r.dataset.kind}"]`)],f=d.find(g=>g.classList.contains("on"));if(f===r)return;d.forEach(g=>g.classList.toggle("on",g===r));const u=await $.setCustomization(
r.dataset.kind,r.dataset.code).catch(g=>({ok:!1,message:g.message}));if(!u?.ok){d.forEach(g=>g.classList.toggle("on",g===f)),T(u?.message||"Impossible pour le moment.");return}await xe()})}const hs=e=>/^[ao]/.test(e)?`d'${e}`:`de ${e}`,In=e=>new Date(e).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});async function ys(e,t){await H.load(),R("public",'<div class="spinner"></div>');const s=await $.
publicProfile(e).catch(()=>null);if(!s){T("Profil introuvable."),t();return}R("public",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Profil</h2></div>
    </div>
    <div class="profile-card">
      <div class="profile-head">
        <span class="avatar">${H.avatar(s.avatar)}</span>
        ${H.ribbon(s.banner,s.pseudo)}
        <div class="lvl">Niveau ${s.level} · ${v(s.level_name)}</div>
        <div class="since">Membre depuis ${In(s.member_since)}</div>
      </div>
      <div class="stats">
        <div><strong>${s.points}</strong><span>points</span></div>
        <div><strong>${s.reports_total}</strong><span>signalements</span></div>
        <div><strong>${s.restos_total}</strong><span>restos</span></div>
      </div>
      ${s.founder?zn():""}${Bn(s.champions)}
    </div>
    <div class="section-title">Badges (${s.badges.length})</div>
    ${s.badges.length?`<div class="pub-badges">${s.badges.map(n=>`<span class="pub-badge">${Tt(n.code)} ${v(n.name)}</span>`).join("")}</div>`:'<p class="muted">Pas encore de badge.</p>'}`),i("#btn-back").onclick=t}function zn(){return`<div class="champs"><div class="champ"><span class="cup">👑</span><div><strong>Fondateur</strong> de Y'a du peuple ?<small>Hors classement</small></div></div></div>`}
function Bn(e){if(!e||!e.length)return"";const t=s=>new Date(`${s}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return`<div class="champs">${e.slice(0,6).map(s=>`<div class="champ"><span class="cup">🏙️</span><div>Champion de <strong>${v(s.city)}</strong><small>${t(s.month)}</small></div></div>`).join("")}${e.length>6?`<div class="champ-more">+ ${e.length-6} autre${e.length-
6>1?"s":""}</div>`:""}</div>`}const Hn=[["Fondateur","Fondateur"],["Spécial","Spécial"],["Classement","Classement du mois"],["Volume","Signalements"],["Variété","Exploration"],["Parrainage","Parrainage"],["Moments","Moments"],["Fiabilité","Fiabilité"]],Pi={v1:"📍",v10:"🖐️",v50:"🔟",v100:"🥉",v250:"🥈",v500:"🥇",drive10:"🚗",explorer:"🧭",explorer10:"🍽️",explorer15:"🗺\
️",explorer20:"🛣️",resto20:"👨‍🍳",explorer30:"✈️",tour_zone:"🗺️",tour_zone6:"✈️",tour_zone10:"🌍",testeur:"🚀",ref1:"🤝",ref10:"📣",ref30:"👑",coup_de_feu:"🛡️",regulier:"📅",regulier8:"📅",regulier12:"📅",fiable:"⚡",oeil_lynx:"🦉",podium1:"🥇",podium2:"🥈",podium3:"🥉"},Nn=new Set(["fondateur","v1","v10","v50","v100","v250","v500","drive10",
"explorer","explorer10","explorer15","explorer20","resto20","explorer30","tour_zone","tour_zone6","tour_zone10","testeur","ref1","ref10","ref30","coup_de_feu","regulier","regulier8","regulier12","fiable","oeil_lynx","podium1","podium2","podium3"]),qi=new Set,Tt=e=>Nn.has(e)?`<img src="icons/badges/${e}.${qi.has(e)?"svg":"webp"}?v=344" alt="" class="badge-img">`:`<span class="badge-emoji">${Pi[e]||
"🏅"}</span>`;function On(e=[]){if(!e.length)return'<p class="muted">Aucun badge pour le moment.</p>';const t=r=>{const d=r.current_value==null,f=r.is_active&&r.target_value&&!d?Math.round(r.current_value/r.target_value*100):0,u=r.is_active?r.earned?"✅":d?"Attribué le 1er du mois":`${r.current_value} / ${r.target_value}`:"Bientôt disponible";return`<li class="${r.is_active?"":"locked"}">
      <button type="button" class="badge-art ${r.earned?"on":""}" data-voir="${v(r.code)}" aria-label="Voir le badge ${v(r.name)}">${Tt(r.code)}${r.is_active?"":'<span class="badge-lock">🔒</span>'}</button>
      <div class="grow"><div class="t">${v(r.name)}</div><div class="s">${v(r.description)} · ${u}</div>
      ${r.is_active&&!r.earned&&!d?`<div class="mini-progress"><div style="width:${f}%"></div></div>`:""}</div>
    </li>`},s=Hn.map(([r])=>r),n=[...Hn,...[...new Set(e.map(r=>r.family))].filter(r=>!s.includes(r)).map(r=>[r,r])],o=e.filter(r=>r.is_active),a=e.filter(r=>!r.is_active);let l='<div class="badge-rule rule-grid"><span>🏅</span><span>+1 point par badge</span><span>🎉</span><span>+10 points par catégorie complète</span><span>👆</span><span>Touche un badge pour le voir en couleur</span></div>';
for(const[r,d]of n){const f=o.filter(g=>g.family===r).sort((g,m)=>m.earned-g.earned);if(!f.length)continue;const u=f.filter(g=>g.earned).length;l+=`<div class="badge-fam"><span>${v(d)}</span><small>${u===f.length?r==="Spécial"?"✅ ":"✅ +10 pts · ":""}${u}/${f.length}</small></div><ul class="list">${f.map(t).join("")}</ul>`}return a.length&&(l+=`<div class="badge-fam muted-fam"><span>Bientôt d\
isponibles</span></div><ul class="list">${a.map(t).join("")}</ul>`),l}const Ri={parrain:"Ton parrain",filleul:"Ton filleul",ami:"Filleul de ton parrain"};async function Vn(e,t=null,s="month"){const n=new Intl.DateTimeFormat("fr-FR",{month:"long",timeZone:"Europe/Paris"}).format(new Date);e.innerHTML=`
    <div class="tabs lb-tabs">
      <button data-scope="month" class="${s==="month"?"on":""}">Ce mois-ci</button>
      <button data-scope="all" class="${s==="all"?"on":""}">Depuis le début</button>
      <button data-scope="friends" class="${s==="friends"?"on":""}">Amis</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin:2px 0 8px">${s==="month"?`Points gagnés en ${n}. Le classement repart de zéro le 1er de chaque mois.`:s==="friends"?`Toi, ton parrain, tes filleuls et les autres filleuls de ton parrain · points ${hs(n)}.`:"Tous les points gagnés depuis l'inscription."}</p>
    <div id="lb-prize"${s==="friends"?" hidden":""}><div class="prize prize-soon"><span class="prize-ico">🎁</span><div><div class="prize-t">Des récompenses arrivent bientôt</div>
      <div class="prize-s">Les meilleurs du classement gagneront des cadeaux offerts par nos restos partenaires. Tes points comptent déjà : continue à signaler !</div></div></div></div>
    <div id="lb-podium"></div>
    <div id="lb-list"><div class="spinner"></div></div>`;const o=d=>{const f=document.querySelector("#lb-podium");if(!f||!d?.length)return;const g=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][Number(String(d[0].mois||"").slice(5,7))-1]||"le mois dernier",m=[d[1],d[0],d[2]].filter(Boolean);f.innerHTML=`<div class="podium"><div cla\
ss="podium-t">🏆 Podium ${hs(g)}</div><div class="podium-row">${m.map(x=>`
      <button type="button" class="pod pod-${x.rang}" data-pseudo="${v(x.pseudo)}">
        <span class="pod-photo"><span class="lb-av pod-av">${H.avatar(x.avatar)}</span><img class="pod-cadre" src="icons/podium/${x.rang}.webp?v=344" alt="" decoding="async"></span>
        <span class="pod-name">${v(x.pseudo)}</span><span class="pod-pts">${x.points} pts</span>
        <span class="pod-step">${x.rang}</span></button>`).join("")}</div></div>`,f.querySelectorAll(".pod").forEach(x=>x.onclick=()=>ys(x.dataset.pseudo,()=>V("classement")))};s==="month"&&(D.podium&&o(D.podium),$.lastMonthPodium().then(d=>{JSON.stringify(d)!==JSON.stringify(D.podium)&&(D.podium=d,o(d))}).catch(()=>{})),s==="month"&&$.monthlyPrize().then(d=>{const f=document.querySelector("#lb-pr\
ize");if(!d||!f)return;const u=d.establishment_id?c.establishments.get(d.establishment_id):null;f.innerHTML=`<div class="prize"><span class="prize-ico">🏆</span><div><div class="prize-t">Lot du mois : ${v(d.title)}</div>
      <div class="prize-s">Pour ${d.winners>1?`les ${d.winners} premiers`:"le n°1"} du classement ${hs(n)}${d.sponsor_name?`, offert par <strong>${v(d.sponsor_name)}</strong>`:""}${u?' · <button type="button" class="link-btn" id="prize-resto">voir le resto</button>':""}</div></div></div>`;const g=document.querySelector("#prize-resto");g&&(g.onclick=()=>{C(),Z(u.id)})}).catch(()=>{}),e.querySelectorAll(
"[data-scope]").forEach(d=>d.onclick=()=>Vn(e,null,d.dataset.scope));const a=d=>{if(!i("#lb-list"))return;const f=s==="friends"?"":`<div class="lb-row lb-fond" data-pseudo="Fondateur" role="button" tabindex="0">
    <span class="lb-av">${H.avatar("badge_fondateur")}</span>
    <div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement · voir son profil</div></div><span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></div>`;i("#lb-list").innerHTML=f+(d.length?`<ul class="list">${d.map(h=>`
    <li class="${h.is_me?"me-row":""} lb-row" data-pseudo="${v(h.pseudo)}" role="button" tabindex="0">
    <span class="rank">${h.rang<=3?["🥇","🥈","🥉"][h.rang-1]:h.rang}</span>
    <span class="lb-av">${H.avatar(h.avatar)}</span>
    <div class="grow"><div class="t">${v(h.pseudo)}${h.is_me?" (moi)":""}</div>${h.relation&&!h.is_me?`<div class="s">${Ri[h.relation]||""}</div>`:""}</div><strong>${h.points} pts</strong></li>`).join("")}</ul>`:`<p class="muted">Personne n'a encore gagné de points sur cette période. À toi de jouer !</p>`),s==="friends"&&d.length<=1&&i("#lb-list").insertAdjacentHTML("beforeend",`
    <div class="set-card lb-invite">
      <div class="set-block"><span class="set-big">🤝</span><div class="grow"><div class="t">Invite tes amis pour jouer ensemble</div><div class="s">Ils s'inscrivent avec ton lien : vous gagnez des points tous les deux et vous vous retrouvez ici.</div></div></div>
      <button type="button" class="btn btn-primary" id="lb-invite-btn">Inviter un ami</button>
    </div>`);const u=i("#lb-invite-btn");u&&(u.onclick=()=>Ke());const g=d.find(h=>h.is_me),m=h=>h===1?"1er":`${Number(h).toLocaleString("fr-FR")}e`,x=h=>{if(h.rang===1)return" · tu es en tête 🔥";const A=d.find(p=>p.rang===h.rang-1);if(!A)return"";const b=Number(A.points)-Number(h.points)+1;return` · encore ${b} pt${b>1?"s":""} pour passer ${m(h.rang-1)}`};c.user&&c.profile?.is_admin?fn('<sp\
an class="lb-av lb-crown">👑</span><div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement : tu organises les lots</div></div>'):c.user&&fn(g?`<span class="lb-av">${H.avatar(g.avatar)}</span><div class="grow"><div class="t">${v(g.pseudo)}</div><div class="s">${g.points} pts${x(g)}</div></div><span class="lb-me-rank">${m(g.rang)}</span>`:'<div class="grow"><div class="t">Pa\
s encore classé</div><div class="s">Fais un signalement pour entrer dans le classement !</div></div>'),i("#lb-list").querySelectorAll(".lb-row").forEach(h=>h.onclick=()=>ys(h.dataset.pseudo,()=>V("classement")))},l=s+"|"+(t||"");if(s==="friends"&&!c.user){i("#lb-list").innerHTML='<p class="muted">Connecte-toi pour voir le classement de tes amis.</p>';return}(D.rank[l]||!t&&D.rank[s])&&a(D.rank[l]||
D.rank[s]);const r=await(s==="friends"?$.friendsRanking("month"):$.ranking(s,t))||[];JSON.stringify(r)!==JSON.stringify(D.rank[l]||!t&&D.rank[s])&&a(r),D.rank[l]=r,t||(D.rank[s]=r)}async function Un(e=!1){const t=e?D.fav:D.fav=await $.myFavorites()||[];return c.favorites=new Set(t.map(s=>s.id)),t.length?`<ul class="list">${t.map(s=>{const n=c.establishments.get(s.id)||s,o=ee(de(n));return`<li data\
-id="${s.id}" style="cursor:pointer">
      <span class="badge-ico" style="background:${o.info.soft}"><span style="width:12px;height:12px;border-radius:50%;background:${o.info.color}"></span></span>
      <div class="grow"><div class="t">${v(s.name)}</div><div class="s">${v(s.city)} · ${v(o.info.label)}</div></div></li>`}).join("")}</ul>`:`<p class="muted">Aucun favori. Touche l'étoile ⭐ sur la fiche d'un restaurant pour l'ajouter.</p>`}function Gn(e){e.querySelectorAll("li[data-id]").forEach(t=>t.onclick=()=>{Z(t.dataset.id)})}function Di(e){const t=e.offer,s=(e.busiest||[]).map(n=>`${n}\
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
        ${t?`<div class="pc-current"><strong>${v(t.title)}</strong>${t.details?`<br>${v(t.details)}`:""}<br><small>${t.visible?"🟢 Visible en ce moment":"⏸️ En pause : visible seulement quand c'est calme"} · ${Ws(t.ends_at)}</small></div>`:'<div class="pc-current"><small>Aucune offre en cours.</small></div>'}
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
    </div>`}function Ii(e=null){return`
    <div class="set-pseudo">
      <span class="set-av">${H.avatar(c.profile?.avatar)||""}</span>
      <div class="grow"><div class="lbl">Ton pseudo</div><div class="val">${v(c.profile?.pseudo||"")}</div></div>
      <button type="button" class="set-edit" id="btn-pseudo">✏️ Modifier</button>
    </div>

    ${ls()?`<div class="set-card">
      <div class="set-block"><span class="set-big">📲</span><div class="grow"><div class="t">Raccourci sur ton téléphone</div><div class="s">Une icône sur ton écran d'accueil pour ouvrir la carte en un clic.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-install">Ajouter le raccourci</button>
    </div>`:""}
    ${Ki()}
    <div class="set-card">
      <div class="set-block"><span class="set-big">💬</span><div class="grow"><div class="t">Ton avis compte</div><div class="s">L'appli est en test : une idée, un bug ? Dis-le-nous.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-feedback">Donner mon avis</button>
    </div>

<div class="set-resto">
    ${e?Di(e):`<details class="partner-card pc-fold">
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
      <a class="btn btn-primary" href="mailto:${wa}?subject=Partenariat%20Y'a%20du%20peuple">✉️ Nous contacter</a>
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
  `}function zi(e,t=null){i("#btn-pseudo",e).onclick=()=>Bi();const s=i("#btn-install");s&&(s.onclick=cs);const n=i("#btn-feedback");n&&(n.onclick=()=>si()),to(e);const o=i("#offer-form",e);if(o){const l=async d=>{const f=await $.setPartnerOffer(d).catch(u=>({ok:!1,message:u.message}));T(f?.message||"Impossible pour le moment."),f?.ok&&(await Gs(),le(),ce(),V("reglages"))};o.onsubmit=d=>{d.preventDefault();
const f=new FormData(o);l({title:String(f.get("title")||""),details:String(f.get("details")||""),hours:Number(f.get("hours")),onlyWhenCalm:f.get("calm")==="on"})};const r=i("#offer-clear",e);r&&(r.onclick=()=>l({title:""}))}const a=i("#btn-founder",e);a&&(a.onclick=()=>ys("Fondateur",()=>V("reglages"))),i("#btn-export",e).onclick=async()=>{try{const l=await $.exportMyData(),r=new Blob([JSON.stringify(
l,null,2)],{type:"application/json"}),d=document.createElement("a");d.href=URL.createObjectURL(r),d.download="yadupeuple-mes-donnees.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(d.href),2e3),T("Fichier téléchargé")}catch(l){T(l.message||"Téléchargement impossible.")}},i("#btn-logout",e).onclick=async()=>{await $.signOut(),C(),T("Déconnecté"),Yn()},
i("#btn-delete",e).onclick=()=>{i("#delete-box").innerHTML=`<div class="error-box" style="margin-top:10px">Supprimer définitivement ton compte, tes points et tes badges ? Tes signalements restent, de façon anonyme.</div>
      <button class="btn btn-danger" id="btn-delete-yes">Oui, supprimer définitivement</button>`,i("#btn-delete-yes").onclick=async()=>{(await $.deleteMyAccount().catch(()=>null))?.ok?(await $.signOut(),C(),T("Compte supprimé")):T("Suppression impossible pour le moment.")}}}function Bi(){R("pseudo",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Mon pseudo</h2><div class="sub">C'est le nom affiché dans le classement.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <form id="pseudo-form">
      <input class="select" style="width:100%;font-size:17px" name="pseudo" value="${v(c.profile?.pseudo||"")}" minlength="3" maxlength="20" autocomplete="off">
      <p class="muted" style="font-size:12.5px;margin:6px 0 12px">De 3 à 20 caractères.</p>
      <button class="btn btn-primary">Enregistrer</button>
    </form>`),i("#btn-close").onclick=C,i("#btn-back").onclick=()=>V("reglages"),setTimeout(()=>i("#pseudo-form input")?.focus(),80),i("#pseudo-form").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim();if(t===c.profile?.pseudo){V("reglages");return}const s=await $.changePseudo(t).catch(n=>n.message);s==="ok"?(T("Pseudo modifié ✅"),V("reglages")):
T(s==="Pseudo deja pris"?"Ce pseudo est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}function Hi(){let e=[];try{e=JSON.parse(localStorage.getItem("ydp_perf")||"[]")}catch{}if(!e.length)return`<p class="muted" style="margin:0 0 8px">Rien encore : ouvre l'appli quelques fois puis reviens ici.</p>`;const t={user:"compte",style:"carte",est:"\
restos",gps:"GPS",fly:"plongée",cards:"liste",idle:"tuiles",statuts:"statuts"},s=n=>(n/1e3).toFixed(1).replace(".",",");return`<p class="muted" style="margin:0 0 8px">Secondes depuis l'ouverture. Tuiles = carte entièrement dessinée.</p>`+e.map(n=>{const o=new Date(n.d).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),a=Object.entries(n.t).sort((r,d)=>r[1]-
d[1]).map(([r,d])=>`${t[r]||r} ${s(d)}`).join(" · "),l=[n.sw?"cache carte":"sans cache carte",n.cached?"restos en cache":"restos réseau",n.welcome?"accueil":"",n.demo?"démo":"",n.net].filter(Boolean).join(", ");return`<div style="margin:0 0 10px;font-size:13px;line-height:1.4"><b>${o}</b> <span class="muted">(${l})</span><br>${a}</div>`}).join("")}function Wn(){const e=he();R("testtools",`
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
    ${Hi()}
    <div class="section-title">Affiches</div>
    <div class="set-list"><a class="set-row" href="affiche.html" target="_blank" rel="noopener"><span class="set-ico">🖨️</span><span class="grow">Affiches QR code des restaurants</span><span class="set-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></a></div>`),i("#btn-close").onclick=C,i("#btn-back").onclick=()=>V(),i("#btn-dashboard").onclick=()=>Et(),
i("#btn-wheel").onclick=()=>ba(),i("#test-form").onsubmit=t=>{t.preventDefault();const s=String(new FormData(t.target).get("pos")||"").trim();if(!s)w.set("ydp_test_pos",null),T("Position de test désactivée");else{const[n,o]=s.split(",").map(a=>Number(a.trim()));if(!Number.isFinite(n)||!Number.isFinite(o)||Math.abs(n)>90||Math.abs(o)>180){T("Format attendu : 49.3581, 6.1378");return}w.set("ydp_te\
st_pos",`${n},${o}`),T("Position de test enregistrée")}Ue(),ce()}}async function Et(){const e=b=>`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${q.back}</button>
      <div class="grow"><h2>Tableau de bord</h2><div class="sub">${b}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>`,t=()=>{i("#btn-close").onclick=C,i("#btn-back").onclick=()=>Wn()};R("dashboard",`${e("Chargement…")}<div class="adm-loading">⏳</div>`),t();let s;try{s=await $.adminDashboard()}catch(b){if(c.sheetView!=="dashboard")return;R("dashboard",`${e("")}<div class="error-box">${v(b.message)}</div>`),t();return}if(c.sheetView!=="dashboard")return;if(!s?.ok){R("dashboard",`${e("")}<div class="\
error-box">${v(s?.message||"Indisponible.")}</div>`),t();return}const n=s.accounts,o=s.reports,a=b=>Number(b||0).toLocaleString("fr-FR"),l=(b,p)=>b?`<em>+${a(b)} ${p}</em>`:`<em class="zero">0 ${p}</em>`,r=b=>new Date(b).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),d=(b,p)=>{const _=Math.max(1,...s.days.map(y=>y[b])),S=s.days.length-
1;return`<div class="section-title">${p}</div>
      <div class="adm-chart" data-jours="${b}">${s.days.map((y,L)=>`<div class="adm-bar${L===S?" today":""}" style="height:${Math.round(100*y[b]/_)}%" title="${y.day} : ${y[b]}">${y[b]&&y[b]===_?`<b>${y[b]}</b>`:""}</div>`).join("")}</div>
      <div class="adm-axis"><span>il y a 3 semaines</span><span>aujourd'hui</span></div>
      <div class="adm-jour" id="adm-jour-${b}" aria-live="polite"></div>`},f=b=>b>1?"s":"",u={reports:{rows:s.days,texte:b=>`<b>${a(b.reports)} signalement${f(b.reports)}</b>${b.reports?`<span>🪑 Salle ${a(b.reports-b.drive)} · 🚗 Drive ${a(b.drive)} · 🙋 ${a(b.people)} contributeur${f(b.people)}</span>${(b.restos||[]).map(p=>`<div class="adm-row"><span>${v(p.name)}${p.city&&!p.name.includes(
p.city)?` <small class="muted">${v(p.city)}</small>`:""}</span><b>${a(p.n)}</b></div>`).join("")}`:""}`},signups:{rows:s.days,texte:b=>`<b>${a(b.signups)} nouveau${b.signups>1?"x":""} compte${f(b.signups)}</b>${b.signups?`<span>dont ${a(b.signups_active)} ${b.signups_active>1?"ont":"a"} déjà signalé</span>`:""}`},midi:{rows:s.goals?.lunch||[],texte:b=>`<b>Midi : ${a(b.midi)} resto${f(b.midi)}</\
b><span>Soir (19 h-21 h) : ${a(b.soir)} resto${f(b.soir)}</span>`}},g=()=>document.querySelectorAll("#sheet-body [data-jours]").forEach(b=>{const{rows:p,texte:_}=u[b.dataset.jours],S=[...b.querySelectorAll(".adm-bar")],y=i(`#adm-jour-${b.dataset.jours}`);let L=-1;const F=P=>{if(P===L||!p[P])return;L=P,S.forEach((U,M)=>U.classList.toggle("vu",M===P));const z=new Date(`${p[P].day}T12:00:00Z`).toLocaleDateString(
"fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});y.innerHTML=`<small>${z}${P===p.length-1?" (aujourd'hui)":""}</small>${_(p[P])}`},j=P=>{const z=S[0].getBoundingClientRect().left,U=S[S.length-1].getBoundingClientRect().right;F(Math.max(0,Math.min(S.length-1,Math.floor((P.clientX-z)/(U-z)*S.length))))};b.onclick=j,b.onpointermove=P=>{(P.buttons||P.pointerType==="touch")&&j(P)},p.
length&&F(p.length-1)}),m=(o.salle_21d||0)+(o.drive_21d||0),x=m?Math.round(100*o.salle_21d/m):50,h=(b,p)=>b.length?b.map(p).join(""):`<p class="muted">Rien pour l'instant.</p>`,A=(()=>{const b=s.goals;if(!b)return"";const p=b.retention||{},_=p.cohort||0,S=p.active_7d||0,y=b.target_pct||33,L=_?Math.round(100*S/_):null,F=_?S===0?`Aucun des ${a(_)} compte${_>1?"s":""} de 15 jours et plus n'a signalé \
ces 7 derniers jours.`:`${a(S)} compte${S>1?"s":""} sur ${a(_)} ${S>1?"ont":"a"} signalé ces 7 derniers jours (comptes de 15 jours et plus).`:"Aucun compte de 15 jours ou plus pour l'instant : revenez dans quelques jours.",j=b.lunch||[],P=b.lunch_target||15,z=j.length-1,U=j.length>1?j[z-1]:null,M=Math.max(P,...j.map(G=>G.midi)),I=j.slice(Math.max(0,z-7),z),rt=I.length?Math.round(10*I.reduce((G,be)=>G+
be.soir,0)/I.length)/10:0,Ie=(G,be)=>be?G?" ok":" ko":"";return`<div class="section-title">🎯 Objectifs</div>
      <div class="adm-goal${Ie(L!==null&&L>=y,L!==null)}">
        <div class="adm-goal-top"><strong>${L===null?"—":`${L} %`}</strong><span>Fidélité</span></div>
        <p>${F}</p>
        <small>Objectif : au moins 1 sur 3 (${y} %)${_?` · ${a(p.reported_ever)} ${p.reported_ever>1?"ont":"a"} déjà signalé au moins une fois`:""} · ton compte n'est pas compté</small>
      </div>
      <div class="adm-goal${Ie(U&&U.midi>=P,!!U)}">
        <div class="adm-goal-top"><strong>${U?a(U.midi):"—"}</strong><span>Direct à midi, hier</span></div>
        <p>Restos de la zone ${v(b.zone||"")} qui ont reçu un signalement entre 12 h et 14 h.</p>
        <div class="adm-chart adm-chart-goal" data-jours="midi"><div class="adm-target" style="bottom:${(78*P/M).toFixed(1)}px"><span>${P}</span></div>${j.map((G,be)=>`<div class="adm-bar${be===z?" today":""}" style="height:${Math.round(100*G.midi/M)}%" title="${G.day} : ${G.midi}">${G.midi&&G.midi===Math.max(...j.map(lt=>lt.midi))?`<b>${G.midi}</b>`:""}</div>`).join("")}</div>
        <div class="adm-axis"><span>il y a 2 semaines</span><span>aujourd'hui</span></div>
        <div class="adm-jour" id="adm-jour-midi" aria-live="polite"></div>
        <small>Objectif : ${P} restos chaque midi · le soir (19 h-21 h) : ${String(rt).replace(".",",")} resto${rt>1?"s":""} en moyenne sur 7 jours</small>
      </div>`})();R("dashboard",`${e(`Mis à jour à ${new Date(s.generated_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"})}`)}
    <div class="adm-kpis">
      <div class="adm-kpi"><strong>${a(n.total)}</strong><span>comptes</span>${l(n.today,"aujourd'hui")}</div>
      <div class="adm-kpi"><strong>${a(n.active_7d)}</strong><span>actifs sur 7 jours</span><em class="zero">${a(n.with_report)} ${n.with_report>1?"ont":"a"} déjà signalé</em></div>
      <div class="adm-kpi"><strong>${a(o.total)}</strong><span>signalements</span>${l(o.today,"aujourd'hui")}</div>
      <div class="adm-kpi" id="adm-goto-fb" role="button" tabindex="0" style="cursor:pointer"><strong>${a(s.feedback.total)}</strong><span>avis reçus ›</span>${s.feedback.to_answer?`<em>${a(s.feedback.to_answer)} sans réponse</em>`:l(s.feedback.week,"sur 7 jours")}</div>
    </div>
    ${A}
    <div class="section-title">📍 Restos signalés aujourd'hui${(s.today_restos||[]).length?` (${(s.today_restos||[]).length})`:""}</div>
    ${(s.today_restos||[]).length?s.today_restos.map(b=>`<div class="adm-row adm-resto"><span><i style="background:${{calme:"#22C55E",modere:"#EAB308",frequente:"#F97316",tres_frequente:"#EF4444"}[b.last_level]||"#9CA3AF"}"></i>${v(b.name)}<small>${v(b.city||"")} · dernier à ${new Date(b.last_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ")}</small></span><b>${a(b.n)} <em>(Drive ${a(b.drive)})</em></b></div>`).join(""):`<div class="adm-row"><span>Aucun signalement pour l'instant aujourd'hui.</span></div>`}
    ${d("reports","📍 Signalements par jour")}
    ${d("signups","🙋 Nouveaux comptes par jour")}
    <div class="section-title">Salle ou drive (3 semaines)</div>
    <div class="adm-split"><div style="width:${x}%;background:#14B8A6"></div><div style="width:${100-x}%;background:#0B1F3A"></div></div>
    <div class="adm-axis"><span>🪑 Salle ${a(o.salle_21d)}</span><span>🚗 Drive ${a(o.drive_21d)}</span></div>
    <div class="section-title">🏙️ Villes (3 semaines)</div>
    ${h(s.cities,b=>`<div class="adm-row"><span>${v(b.city)}</span><b>${a(b.n)}</b></div>`)}
    <div class="section-title">🏅 Les plus actifs (3 semaines)</div>
    ${h(s.top,(b,p)=>`<div class="adm-row"><span>${p+1}. ${v(b.pseudo)}</span><b>${a(b.n)}</b></div>`)}
    <div class="section-title" id="adm-fb-title">💬 Derniers avis${s.feedback.to_answer?` (${a(s.feedback.to_answer)} sans réponse)`:""}</div>
    ${h(s.feedback.last,b=>`<div class="adm-fb"><small>${v(b.pseudo)} · ${r(b.created_at)}${b.context?` · ${v(b.context)}`:""}</small>${v(b.message)}
      ${b.reply?`<div class="adm-reply"><small>Ta réponse · ${r(b.replied_at)} · ${b.reply_read_at?"lue ✓":"pas encore lue"}</small>${v(b.reply)}</div>`:""}
      ${b.can_reply?`<button type="button" class="adm-answer" data-fb="${b.id}">${b.reply?"Modifier ma réponse":"Répondre"}</button>`:b.can_reply===!1?'<small class="adm-noreply">Envoyé sans compte : pas de réponse possible.</small>':""}</div>`)}
    <div class="section-title">⚠️ Erreurs de l'appli (24 h)</div>
    <p class="muted" style="margin:0 0 6px">${s.errors.rows_24h?`${a(s.errors.rows_24h)} erreur${s.errors.rows_24h>1?"s différentes":""}, ${a(s.errors.hits_24h)} fois en tout.`:"Aucune erreur ces dernières 24 h ✅"}</p>
    ${s.errors.rows_24h?h(s.errors.last,b=>`<div class="adm-fb"><small>${r(b.created_at)} · ${v(b.screen||"?")} · v${v(b.app_version||"?")} · ×${a(b.hits)}</small>${v(b.message)}</div>`):""}
    <div class="section-title">En plus</div>
    <div class="adm-row"><span>🚀 Badges Pionnier donnés</span><b>${a(n.testeur_badges)} / 100</b></div>
    <div class="adm-row"><span>🤝 Comptes venus par parrainage</span><b>${a(n.referred)}</b></div>
    <div class="adm-row"><span>🔔 Comptes avec les alertes activées</span><b>${a(n.push_users)}</b></div>
    <div class="adm-row"><span>🔔 Alertes « c'est calme » envoyées (7 jours)</span><b>${a(s.push.sent_7d)}</b></div>
    <div class="adm-row"><span>⭐ Comptes avec un favori</span><b>${a(n.favorites)}</b></div>
    <button class="btn btn-ghost" id="btn-dash-refresh" style="margin-top:14px">🔄 Actualiser</button>`),t(),g(),i("#adm-goto-fb").onclick=()=>i("#adm-fb-title").scrollIntoView({block:"start",behavior:"smooth"}),document.querySelectorAll("#sheet-body .adm-answer").forEach(b=>b.onclick=()=>ii(s.feedback.last.find(p=>String(p.id)===b.dataset.fb))),i("#btn-dash-refresh").onclick=()=>Et()}function Ni(){
let e=w.get("ydp_device");if(!e||!/^[A-Za-z0-9_-]{16,64}$/.test(e)){const t=new Uint8Array(16);crypto.getRandomValues(t),e=Array.from(t,s=>s.toString(16).padStart(2,"0")).join(""),w.set("ydp_device",e)}return e}async function Jn(e){const t=c.user?.id;if(c.user=e,(!e||e.id!==t)&&(D.badges=null,D.rank={},D.podium=null,D.fav=null),i("#btn-account").classList.toggle("logged",!!e),e&&e.id!==t){const s=!i(
"#welcome").hidden;if(i("#welcome").hidden=!0,$t&&Ce(!1),s&&ks(),w.set("ydp_seen_welcome","1"),w.get("ydp_known_account")||(w.set("ydp_known_account","1"),Date.now()-new Date(e.created_at||0).getTime()<10*6e4&&N("compte-cree")),$.registerDevice(Ni()),setTimeout(Xi,4e3),setTimeout(()=>{H.load().catch(()=>{}),Rn()},2500),os=0,setTimeout(vn,3e3),await Promise.all([xe(),Mi()]),et&&c.profile&&c.profile.
pseudo!==et&&T(`Pseudo « ${et} » déjà pris : tu peux le changer dans Réglages.`,4500),et=null,Ti(),Si(c.profile?.pseudo)){setTimeout(Li,600);return}if(c.sheetView==="auth"){const n=St;St=null,n?n():_e()?Cn("compte"):(T(`Bienvenue ${c.profile?.pseudo||""} 👋`),C())}}e||(c.profile=null,c.favorites.clear())}const Zn=["Venu pour manger, pas pour poireauter.","Le parking, c'est pas un camping.",
"J'ai une pause déjeuner, pas un congé sabbatique.","Pas venu pour camper au drive.","Pas besoin de poser un RTT pour un burger."],Oi=()=>document.documentElement.classList.toggle("on-welcome",!i("#welcome").hidden);new MutationObserver(Oi).observe(i("#welcome"),{attributes:!0,attributeFilter:["hidden"]});function Yn(){const e=i("#welcome");e.hidden=!1,Bs(e),w.get(pe)&&!document.querySelector(".\
invite-note")&&i(".welcome-actions").insertAdjacentHTML("beforebegin",`<p class="invite-note">🎉 Un ami t'a invité : crée ton compte, ton 1er signalement vous rapporte des points à tous les deux.</p>`);let t=0;const s=i("#slogan"),n=setInterval(()=>{if(e.hidden){clearInterval(n);return}s.style.opacity=0,setTimeout(()=>{t=(t+1)%Zn.length,s.textContent=Zn[t],s.style.opacity=1},350)},3500),o=d=>{
Aa(e,d?.currentTarget),w.set("ydp_seen_welcome","1"),N("sans-compte"),ks()},a=()=>{Ce(!0),ie()};i("#welcome-skip").onclick=o,e.querySelectorAll("[data-go]").forEach(d=>{d.onclick=d.dataset.go==="carte"?o:a}),w.get("ydp_known_account")&&e.querySelectorAll("#welcome-login, [data-go=compte]").forEach(d=>{d.textContent="Me connecter"}),(w.get("ydp_known_account")||w.get(pe))&&(i("#welcome-login").className=
"btn btn-primary",i("#welcome-skip").className="btn btn-ghost-light",i("#welcome-skip").before(i("#welcome-login"))),i("#welcome-login").onclick=a;const l=i("#welcome-have");l&&(l.hidden=!!w.get("ydp_known_account"),l.onclick=()=>{Ce(!0),ie("",null,"login")});const r=new URLSearchParams(location.search);r.has("inscription")?(Ce(!0),ie("",null,"signup")):r.has("connexion")&&(Ce(!0),ie("",null,"logi\
n"))}function tt(){re("cards"),setTimeout(Vs,2500),mt=!1,en(),document.body.classList.remove("intro"),ce(),setTimeout(Qn,900),setTimeout(ht()||dt(K())?Wi:Gi,900)}const Kn=[{icon:"🗺️",title:"Les couleurs",html:`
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
    <p class="tuto-small" data-nologin>La carte se consulte sans compte. Un compte gratuit sert à signaler.</p>`}],Vi={icon:"📍",title:"Autorise ta position",html:`
    <p>Elle sert à te montrer les fast-foods autour de toi, et à vérifier que tu es sur place quand tu signales.</p>
    <p><b>On ne l'enregistre pas, on ne te suit pas, et les autres ne la voient jamais.</b></p>
    <p class="tuto-small">Sans elle, tu ne peux pas signaler.</p>`,gps:!0};async function Xn(){try{return(await navigator.permissions.query({name:"geolocation"})).state}catch{return"prompt"}}let $s=!1;async function Qn(){const e=()=>w.get("ydp_tuto")||c.sheetView||document.querySelector(".badge-pop, .tuto-pop");if($s||e())return;$s=!0;const t=B()?"granted":navigator.geolocation?await Xn():"denied";
if($s=!1,e())return;w.set("ydp_tuto","1");const s=i("#zone-pick");s&&(s.hidden=!0);const n=t==="prompt"?[...Kn,Vi]:Kn;let o=0;const a=document.createElement("div");a.className="badge-pop tuto-pop";const l=()=>{const f=n[o];a.innerHTML=`
      <div class="bp-card tuto-card" role="dialog" aria-label="Comment ça marche">
        <button type="button" class="tuto-skip">${f.gps?"Plus tard":"Passer"}</button>
        <div class="tuto-icon">${f.icon}</div>
        <div class="bp-name">${f.title}</div>
        <div class="tuto-body">${f.html}</div>
        <div class="tuto-dots">${n.map((u,g)=>`<i class="${g===o?"on":""}"></i>`).join("")}</div>
        <button type="button" class="btn btn-primary bp-btn tuto-next">${f.gps?"Autoriser ma position":o<n.length-1?"Suivant":"C'est parti !"}</button>
      </div>`,c.user&&a.querySelector("[data-nologin]")?.remove(),i(".tuto-next",a).onclick=()=>{f.gps?(d(),me(!0)):o<n.length-1?(o++,l()):(d(),r())},i(".tuto-skip",a).onclick=()=>{d(),f.gps||t!=="prompt"?r():me(!0)}},r=()=>{t==="granted"?qe():t==="denied"?pa():!B()&&!ye()&&ut()},d=()=>{a.classList.remove("show"),a.classList.add("hide"),setTimeout(()=>a.remove(),260)};l(),document.body.appendChild(
a),requestAnimationFrame(()=>a.classList.add("show"))}const At=[['[data-tab="profil"]',"Mon profil","Ton niveau, tes points et tes signalements. Plus bas : comment gagner des points et inviter des amis."],['[data-tab="badges"]',"Badges","Les badges gagnés, et ce qu'il faut faire pour avoir les autres. Touche un badge pour le voir en couleur."],['[data-tab="classement"]',"Classement","Ta place ce \
mois-ci, depuis le début et entre amis."],['[data-tab="favoris"]',"Favoris","Tes restos préférés. Touche l'étoile sur la fiche d'un resto pour l'ajouter ici."],["#btn-custom","Ton image et ta bannière","Change-les ici, ou en touchant ton image. D'autres se débloquent avec les niveaux et les badges."],["#btn-settings","Réglages","Ton pseudo, les alertes quand un favori est calme, et l'endro\
it pour donner ton avis."]];function ea(){if(w.get("ydp_visite")||!c.user||c.sheetView!=="account"||i("#sheet").hidden||document.querySelector(".visite")||!i("#btn-avatar"))return;if(document.querySelector(".badge-pop")){setTimeout(ea,900);return}w.set("ydp_visite","1");const e=document.createElement("div");e.className="visite tuto-pop",e.innerHTML='<div class="vi-trou"></div><div class="vi-bulle"\
 role="dialog" aria-live="polite"></div>',document.body.appendChild(e);let t=0;const s=()=>{const a=i(`#sheet-body ${At[t][0]}`);if(!a){n();return}i("#sheet-body").scrollTop=0,a.scrollIntoView({block:"nearest",inline:"center"});const l=a.getBoundingClientRect(),r=i(".vi-trou",e),d=i(".vi-bulle",e);Object.assign(r.style,{left:`${l.left-5}px`,top:`${l.top-5}px`,width:`${l.width+10}px`,height:`${l.height+
10}px`}),d.style.top=`${l.bottom+20}px`,d.style.setProperty("--x",`${l.left+l.width/2-d.getBoundingClientRect().left}px`)},n=()=>{removeEventListener("resize",s),e.remove()},o=()=>{const[,a,l]=At[t],r=t===At.length-1;i(".vi-bulle",e).innerHTML=`<b>${a}</b><p>${l}</p>
      <div class="tuto-dots">${At.map((d,f)=>`<i class="${f===t?"on":""}"></i>`).join("")}</div>
      <div class="vi-bas">${r?"":'<button type="button" class="btn btn-ghost">Passer</button>'}<button type="button" class="btn btn-primary">${r?"C'est compris":"Suivant"}</button></div>`,i(".btn-primary",e).onclick=()=>{r?n():(t++,o())},r||(i(".btn-ghost",e).onclick=n),s()};o(),addEventListener("resize",s)}const Mt={center:[4.2,46.2],zoom:4.8};let W=!1;function ws(e){const t=111320*Math.cos(e.lat*
Math.PI/180),s=[];for(const l of c.establishments.values()){const r=(l.lng-e.lng)*t,d=(l.lat-e.lat)*111320;s.push(r*r+d*d)}if(!s.length)return 13.5;s.sort((l,r)=>l-r);const n=Math.sqrt(s[Math.min(2,s.length-1)])*1.15,o=Math.max(120,Math.min(innerWidth,innerHeight-280)/2),a=Math.log2(78271.5*Math.cos(e.lat*Math.PI/180)*o/Math.max(n,1));return Math.max(10.5,Math.min(13.5,a))}let ta=0;function sa(e,t){
const s=++ta,n=Date.now()+1500,o=e?B()?ws(e):e.zoom:0,a=e?[o-6,o-4,o-2,o].filter(u=>u>5.5).map(u=>({center:[e.lng,e.lat],zoom:u})):[];a.unshift(Mt),a.push(Mt);let l=null,r=!1;k.on("render",d);function d(){r=!0}const f=setInterval(()=>{if(s!==ta){clearInterval(f),k.off("render",d);return}const u=Date.now()>n||fe;!u&&(!k.isStyleLoaded()||l&&!(r&&k.areTilesLoaded()))||(l=u?Mt:a.shift(),l&&!fe&&(r=!1,
k.jumpTo(l)),!(l&&!u)&&(clearInterval(f),k.off("render",d),t()))},30)}function ks(){if(W)return;W=!0,w.get("ydp_tuto")&&qe();const e=()=>{if(fe){s();return}const a=B(),l=()=>{Re(),setTimeout(s,380)};if(t&&(!a||ge(a.lat,a.lng,t.lat,t.lng)<5e3)){t.pret?l():t.suite=l;return}sa(a||ye(),l)},t=!fe&&!B()&&ye();t&&sa(t,()=>{t.pret=!0,t.suite?.()});const s=()=>{let a=0;const l=Date.now(),r=setInterval(()=>{
a=!k.isMoving()&&k.getZoom()>=8&&Date.now()-l>800?a+1:0,(a>=2||Date.now()-l>7e3)&&(clearInterval(r),tt())},200),d=B();if(re("fly"),mt=!0,Ve=!0,d)st=!1,k.flyTo({center:[d.lng,d.lat],zoom:ws(d),duration:k.getZoom()>8?1300:1900,curve:1.42,essential:!0});else if(c.establishments.size){const f=ye();f?k.flyTo({center:[f.lng,f.lat],zoom:f.zoom,duration:1800,curve:1.42,essential:!0}):(k.fitBounds(Ia,{padding:{
top:80,bottom:190,left:20,right:20},duration:1600}),w.get("ydp_tuto")&&setTimeout(ut,1800),setTimeout(tt,1800))}else tt()},n=()=>c.establishments.size>0;if(B()&&n()){e();return}!n()&&fe&&T("Chargement des fast-foods…",4e3);const o=a=>{const l=Date.now(),r=setInterval(()=>{const d=Date.now()-l;(B()||d>a)&&(n()||d>2e4)&&(clearInterval(r),e())},150)};navigator.permissions?.query?navigator.permissions.
query({name:"geolocation"}).then(a=>o(a.state==="granted"?3500:900)).catch(()=>o(900)):o(900)}let st=!0,_s=null;function xs(e){c.gps={lat:e.coords.latitude,lng:e.coords.longitude,accuracy:e.coords.accuracy,t:Date.now()}}function qe(e=!1){if(navigator.geolocation){if(_s!==null){if(!e)return;navigator.geolocation.clearWatch(_s)}navigator.geolocation.getCurrentPosition(t=>{c.gps||(xs(t),re("gps"),gt(
c.gps.lat,c.gps.lng),Ue())},()=>{},{enableHighAccuracy:!1,maximumAge:6e5,timeout:4e3}),_s=navigator.geolocation.watchPosition(t=>{const s=!c.gps;xs(t),xt&&xt(),s&&gt(c.gps.lat,c.gps.lng),Ue(),aa(),st&&c.sheetView==="detail"&&c.selectedId&&X(c.selectedId),st&&!he()&&W&&(st=!1,k.flyTo({center:[c.gps.lng,c.gps.lat],zoom:13}))},()=>{},{enableHighAccuracy:!0,maximumAge:1e3,timeout:2e4})}}const Ui=80,K=()=>new Date().
toLocaleDateString("fr-CA",{timeZone:"Europe/Paris"});let na=0;function aa(){if(!W||c.sheetView||document.querySelector("#nudge, .tuto-pop, .badge-pop"))return;const e=B();if(!e||e.accuracy&&e.accuracy>80||w.get("ydp_nudge_day")===K()||Me||Date.now()-na<1e4)return;na=Date.now();let t=null;const s=.002,n=.003;if(c.establishments.forEach(l=>{if(Math.abs(l.lat-e.lat)>s||Math.abs(l.lng-e.lng)>n)return;
const r=ge(e.lat,e.lng,l.lat,l.lng);r>Ui||t&&r>=t.d||ue(l)?.open===!1&&!kt(l)||(t={e:l,d:r})}),!t)return;w.set("ydp_nudge_day",K());const o=document.createElement("div");o.id="nudge",o.className="nudge",o.innerHTML=`<div class="nudge-t"><b>📍 Tu es chez ${v(t.e.name)}</b><span>Y'a du peuple ?</span></div>
    <button class="btn btn-primary" id="nudge-go">Signaler</button>
    <button class="nudge-x" id="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(o);const a=()=>o.remove();i("#nudge-x").onclick=a,i("#nudge-go").onclick=()=>{a(),Qe(t.e.id)},setTimeout(a,2e4)}setInterval(aa,15e3);const nt={id:"voir-badges",texte:"Dans ton profil, touche un badge pour le voir en couleur",fin:"2027-01-20"};w.get("ydp_tuto")||w.set("ydp_nouveau",nt.id);function Gi(){
if(O||w.get("ydp_nouveau")===nt.id||K()>nt.fin||c.sheetView||at())return;w.set("ydp_nouveau",nt.id);const e=document.createElement("div");e.id="nudge",e.className="nudge nouveau",e.innerHTML=`<div class="nudge-t"><b>Nouveau</b><span>${v(nt.texte)}</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),8e3)}function Wi(){if(c.sheetView||document.getElementById("nudge"))return;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🗓️ ${dt(K())?`${dt(K())}, jour férié`:"Jour de fête"}\
</b><span>${ht()?"Certains restos sont fermés : vérifie":"Horaires à vérifier"} avant de partir</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),12e3)}let Ss=!1;const at=()=>!!document.querySelector("#nudge, .badge-pop, .tuto-pop")||!i("#zone-pick")?.hidden||!w.get("ydp_tuto")&&!Ss;let ia=!1;function Ji(){if(ia||!c.user||O||!W||c.sheetView||document.hidden||!ls()||at())return;const e=+w.
get("ydp_short_n")||0;if(e>=3||Date.now()-(+w.get("ydp_short_t")||0)<10*864e5)return;ia=!0,w.set("ydp_short_n",String(e+1)),w.set("ydp_short_t",String(Date.now()));const t=document.createElement("div");t.id="nudge",t.className="nudge",t.innerHTML=`<div class="nudge-t"><b>📲 Ajoute un raccourci</b><span>Pour retrouver la carte au resto</span></div>
    <button class="btn btn-primary" id="short-go">Ajouter</button>
    <button class="nudge-x" id="short-x" aria-label="Fermer">✕</button>`,document.body.appendChild(t),i("#short-x").onclick=()=>t.remove(),i("#short-go").onclick=()=>{t.remove(),cs()}}let oa=!1;function Zi(){if(oa||c.user||!W||c.sheetView||O||at()||Date.now()-(+w.get("ydp_join_x")||0)<3*864e5)return;oa=!0;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div cl\
ass="nudge-t"><b>Crée ton compte</b><span>Gratuit, en 10 secondes</span></div>
    <button class="btn btn-primary" id="join-go">C'est parti</button>
    <button class="nudge-x" id="join-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#join-x").onclick=()=>{w.set("ydp_join_x",String(Date.now())),e.remove()},i("#join-go").onclick=()=>{e.remove(),ie("",null,"signup")},N("bandeau-compte")}setTimeout(()=>{const e=()=>{Zi(),Qi(),eo(),Ji()};e(),setInterval(e,8e3)},12e3);let Q=null;const ra=()=>Q?.visiteurs?`👀 <b>${Q.visiteurs}\
</b> personnes ont regardé la carte ${Q.hier?"hier":"aujourd'hui"}`:"",la=()=>Q?.signalements?`📍 <b>${Q.signalements}</b> signalements aujourd'hui`:"";async function ca(){const e=w.get("ydp_vu_jour")!==K();try{Q=await $.dayActivity(e)}catch{return}e&&w.set("ydp_vu_jour",K());const t=[ra(),la()].filter(Boolean).map(n=>`<span>${n}</span>`).join("");if(!t||i("#jour-ligne"))return;const s=document.
createElement("div");s.id="jour-ligne",s.innerHTML=t,document.body.appendChild(s),setTimeout(()=>s.classList.add("fin"),12e3),setTimeout(()=>s.remove(),12600)}{const e=setInterval(()=>{W&&w.get("ydp_tuto")&&!document.querySelector(".tuto-pop")&&(clearInterval(e),setTimeout(ca,2500))},1e3)}document.addEventListener("visibilitychange",()=>{!document.hidden&&W&&Q&&w.get("ydp_vu_jour")!==K()&&ca()});const Ct=()=>"\
serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window;function Yi(e){const t="=".repeat((4-e.length%4)%4),s=atob((e+t).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...s].map(n=>n.charCodeAt(0)))}async function Ft(){const e=await navigator.serviceWorker.getRegistration();return e?e.pushManager.getSubscription():null}function Ki(){return c.user?Ct()?`<div class=\
"set-card" id="push-card">
    <div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Notifications</div><div class="s" id="push-sub">Une notif quand un de tes restos favoris est calme (3 par jour au maximum), et un rappel le samedi midi si tu n'as rien signalé dans la semaine.</div></div></div>
    <button type="button" class="btn btn-primary" id="btn-push" disabled>…</button>
    <button type="button" class="btn btn-ghost" id="btn-rappel" hidden style="margin-top:8px"></button>
    <button type="button" class="btn btn-ghost" id="btn-push-test" hidden style="margin-top:8px">📳 M'envoyer une notification test</button>
  </div>`:ae()&&!Ye()?`<div class="set-card"><div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Notifications</div><div class="s">Pour les recevoir sur iPhone, ajoute d'abord le raccourci sur ton écran d'accueil.</div></div></div></div>`:"":""}async function da(){const e=await $.pushPublicKey();if(!e)throw new Error("Alertes pas encore disponibles, réessaie p\
lus tard.");const t=await navigator.serviceWorker.ready,s={userVisibleOnly:!0,applicationServerKey:Yi(e)};let n=await t.pushManager.getSubscription();for(const l of[0,1500,4e3,7e3]){if(n)break;l&&await new Promise(r=>setTimeout(r,l)),n=await t.pushManager.subscribe(s).catch(r=>{if(l===7e3)throw $.logError?.(`alertes : ${r.name} ${r.message}`,{screen:Ye()?"installée":"navigateur"}),r})}const o=await $.
savePushSubscription(n.toJSON());if(o&&o.ok===!1)throw new Error("Impossible d'activer les alertes.");const a=w.get("ydp_push_ep");a&&a!==n.endpoint&&$.deletePushSubscription(a).catch(()=>{}),w.set("ydp_push_ep",n.endpoint),w.set("ydp_push_on","1")}async function Ls(){try{if(await Notification.requestPermission()!=="granted"){T("Notifications refusées");return}T("Activation en cours…",13e3),await da(),
T("Alertes activées 🔔")}catch(e){const t=String(e?.message||"");T(/push service|registration failed|AbortError/i.test(t)||e?.name==="AbortError"?`Ton téléphone n'arrive pas à joindre le service de notifications ${ae()?"d'Apple":"de Google"}. Réessaie dans quelques minutes. Si ça continue, redémarre-le.`:t||"Impossible d'activer les alertes.",6e3)}}async function Xi(){try{if(O||!c.user||!Ct()||
Notification.permission!=="granted")return;(w.get("ydp_push_on")||await Ft())&&await da()}catch{}}let ua=!1;function Qi(){if(ua||O||!c.user||!W||c.sheetView||at()||!w.get("ydp_push_on")||!Ct()||Notification.permission!=="default"||Date.now()-(+w.get("ydp_push_lost_t")||0)<7*864e5)return;ua=!0,w.set("ydp_push_lost_t",String(Date.now()));const e=document.createElement("div");e.id="nudge",e.className=
"nudge",e.innerHTML=`<div class="nudge-t"><b>🔕 Tes alertes se sont coupées</b><span>L'autorisation a sauté</span></div>
    <button class="btn btn-primary" id="push-go">Réactiver</button>
    <button class="nudge-x" id="push-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#push-x").onclick=()=>e.remove(),i("#push-go").onclick=()=>{e.remove(),Ls()}}let Ts="compte";function eo(){if(O||!c.user||!W||c.sheetView||document.hidden||at()||!Ct()||Notification.permission!=="default"||w.get("ydp_push_on"))return;const e=w.get("ydp_push_ask_compte")?Ts:"compte";if(w.get(`y\
dp_push_ask_${e}`)||w.get("ydp_push_ask_day")===K())return;w.set(`ydp_push_ask_${e}`,"1"),w.set("ydp_push_ask_day",K());const t=document.createElement("div");t.className="badge-pop tuto-pop",t.innerHTML=`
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
    </div>`,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("show"));const s=()=>{t.classList.remove("show"),t.classList.add("hide"),setTimeout(()=>t.remove(),260)};i(".tuto-skip",t).onclick=()=>{s(),N("notifs-plus-tard")},i(".bp-btn",t).onclick=async()=>{s(),await Ls(),N(Notification.permission==="granted"?"notifs-ok":"notifs-refusees")},N("notifs-proposees")}async function to(e){
const t=i("#btn-push",e);if(!t)return;const s=i("#push-sub",e),n=async()=>{const l=Notification.permission,r=l==="granted"?await Ft().catch(()=>null):null;if(l==="denied"){t.hidden=!0,s.textContent="Les notifications sont bloquées pour cette appli : autorise-les dans les réglages du téléphone.";return}t.hidden=!1,t.disabled=!1,t.textContent=r?"Désactiver les alertes":"Activer les alertes",t.className=
r?"btn btn-ghost":"btn btn-primary",t.dataset.on=r?"1":"",a&&(a.hidden=!r),o.hidden=!0,r&&$.mealReminder().then(d=>{o.hidden=!1,o.dataset.on=d?"1":"",o.textContent=d?"Arrêter le rappel du samedi midi":"Remettre le rappel du samedi midi"}).catch(()=>{})},o=i("#btn-rappel",e);o.onclick=async()=>{o.disabled=!0;try{const l=await $.mealReminder(!o.dataset.on);T(l?"Rappel du samedi remis":"Rappel du sa\
medi arrêté"),await n()}catch(l){T(l.message||"Réessaie dans un instant.")}o.disabled=!1};const a=i("#btn-push-test",e);a&&(a.onclick=async()=>{a.disabled=!0;const l=a.textContent;a.textContent="Envoi…";try{const r=await Ft().catch(()=>null);r&&await $.savePushSubscription(r.toJSON()).catch(()=>{});const d=await $.pushTest(r?.endpoint);T(d?.message||(d?.ok?"Notification envoyée":"Envoi impos\
sible"),4500)}catch(r){T(r.message||"Envoi impossible")}a.textContent=l,a.disabled=!1}),t.onclick=async()=>{if(t.disabled=!0,t.dataset.on){w.set("ydp_push_on",null);const l=await Ft().catch(()=>null);l&&(await $.deletePushSubscription(l.endpoint).catch(()=>{}),await l.unsubscribe().catch(()=>{})),T("Alertes désactivées")}else await Ls();n()},n()}!O&&"serviceWorker"in navigator&&window.addEventListener(
"load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}));function jt(e){if(_e()){Cn("gps");return}const t=navigator.userAgent,s=/iPhone|iPad|iPod/.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,n=window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone,o=e==="off",a=o?s?["Ouvre <b>Réglages</b> du téléphone › <b>Confide\
ntialité et sécurité</b> › <b>Service de localisation</b>.","Active-le, puis descends sur <b>Safari</b> (ou l'appli) › <b>Lorsque l'app est active</b>."]:["Fais glisser le haut de l'écran vers le bas.","Active <b>Localisation</b> (ou <b>Position</b>)."]:s?n?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Choisis <b>Saf\
ari</b> (ou « Sites web Safari ») › <b>Lorsque l'app est active</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Dans Safari, touche <b>aA</b> (ou l'icône à gauche de l'adresse) › <b>Réglages du site web</b>.","<b>Position</b> › <b>Autoriser</b> (ou « Demander »).","Si ça ne marche pas : Réglages du téléphone › Confidentialité › Service de localisation › Safari › <b>Lorsque l'app e\
st active</b>."]:n?["Appui long sur l'icône <b>Y'a du peuple ?</b> › <b>Infos sur l'appli</b>.","<b>Autorisations</b> › <b>Position</b> › <b>Autoriser</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Touche l'icône à gauche de l'adresse (🔒 ou ⚙️) en haut.","<b>Autorisations</b> (ou Paramètres du site) › <b>Position</b> › <b>Autoriser</b>.","Recharge la page."];R("gpshelp",`\

    <div class="sheet-head">
      <div class="grow"><h2>${o?"Active la localisation":"Autorise la localisation"}</h2>
        <div class="sub">${o?"La localisation du téléphone est coupée.":"Elle a été refusée : le navigateur ne peut plus la redemander tout seul."}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${q.close}</button>
    </div>
    <ol class="gps-steps">${a.map(l=>`<li>${l}</li>`).join("")}</ol>
    <div class="hint">Ta position sert à trouver les restos proches et à signaler. On ne l'enregistre pas et les autres ne la voient jamais.</div>
    <button class="btn btn-primary" id="btn-gps-retry" style="width:100%">Réessayer</button>`),i("#btn-close").onclick=C,i("#btn-gps-retry").onclick=()=>{C(),me()}}function so(){T("Sans la localisation, tu ne peux pas signaler. Touche ici pour l'activer.",7e3),setTimeout(()=>{!ye()&&!c.sheetView&&!B()&&ut()},7200)}function pa(){const e=document.createElement("div");e.className="badge-pop tuto-pop",
e.innerHTML=`
    <div class="bp-card tuto-card" role="dialog" aria-label="Position refusée">
      <button type="button" class="tuto-skip">Fermer</button>
      <div class="tuto-icon">👌</div>
      <div class="bp-name">Pas de souci,<br>c'est ton choix</div>
      <div class="tuto-body">
        <p>Sans ta position, on ne peut pas te montrer les fast-foods autour de toi, et tu ne pourras pas signaler.</p>
        <p><b>La carte marche quand même : cherche ta ville.</b></p>
      </div>
      <button type="button" class="btn btn-primary bp-btn">🔍 Chercher ma ville</button>
      <button type="button" class="link-btn pr-avis">J'ai changé d'avis</button>
    </div>`,document.body.appendChild(e),requestAnimationFrame(()=>e.classList.add("show"));const t=()=>{e.classList.remove("show"),e.classList.add("hide"),setTimeout(()=>e.remove(),260)};i(".tuto-skip",e).onclick=()=>{t(),ye()||ut()},i(".bp-btn",e).onclick=()=>{t(),N("refus-cherche-ville"),i("#btn-search").click()},i(".pr-avis",e).onclick=()=>{t(),N("refus-change-avis"),jt("denied")}}function me(e=!1){
if(!navigator.geolocation){T("Ce navigateur ne donne pas la position.");return}navigator.geolocation.getCurrentPosition(t=>{xs(t),st=!1,e&&(N("position-ok"),gt(c.gps.lat,c.gps.lng)),Ue(),k.flyTo({center:[c.gps.lng,c.gps.lat],zoom:e?ws(c.gps):14}),c.sheetView==="detail"&&c.selectedId&&X(c.selectedId),qe(!0)},t=>{if(e){N(t.code===1?"position-refusee":"position-introuvable"),t.code===1?pa():so();return}
t.code===1?jt("denied"):t.code===2?jt("off"):T("Position introuvable pour l'instant, réessaie dehors ou dans un instant.")},{enableHighAccuracy:!0,maximumAge:3e4,timeout:15e3})}window.askLocation=me,i("#toast").addEventListener("click",()=>{i("#toast").dataset.action==="gps"&&(i("#toast").hidden=!0,me())}),i("#btn-locate").addEventListener("click",()=>{const e=B();e?k.flyTo({center:[e.lng,e.lat],
zoom:14}):me()});function ma(e){const t=i("#offline");t.innerHTML=`<span>📡 ${v(e)}</span><button type="button">Réessayer</button>`,t.hidden=!1,t.querySelector("button").onclick=()=>location.reload()}window.addEventListener("offline",()=>ma("Pas de connexion internet.")),window.addEventListener("online",()=>{c.establishments.size?(i("#offline").hidden=!0,Je()):location.reload()});let fe=!1;function Re(){
if(fe)return;fe=!0,w.set("ydp_v",wt);const e=document.documentElement;e.classList.add("boot-out"),setTimeout(()=>e.classList.remove("booting","boot-out"),450)}async function no(){O&&(i("#demo-banner").hidden=!1),$.onAuthChange(Jn,jn);const e=await $.getUser().catch(()=>null);e&&$.cameFromRecoveryLink()&&setTimeout(jn,2500),re("user"),Jn(e).catch(()=>{}),document.body.classList.add("intro"),k.jumpTo(
Mt),!e&&!new URLSearchParams(location.search).has("carte")&&(te.welcome=!0,Yn(),Re()),setTimeout(Re,6e3);const t=new URLSearchParams(location.search).get("r");try{Ya()?(te.cached=!0,re("est"),le(),t&&!c.establishments.has(t)?await vt().catch(()=>{}):(Date.now()-an>Za||Ht())&&vt().catch(()=>{})):(await vt(),re("est"))}catch(s){Re(),ma(navigator.onLine===!1?"Pas de connexion internet.":s.message||"I\
mpossible de charger les restaurants.");return}i("#offline").hidden=!0,Ue(),i("#welcome").hidden&&w.get("ydp_tuto")?qe():navigator.geolocation&&Xn().then(s=>{s==="granted"&&qe()});{const s=B()||ye();s&&gt(s.lat,s.lng)}if(t&&c.establishments.has(t))W=Ss=!0,Re(),i("#welcome").hidden=!0,Ve=!0,k.jumpTo({center:[c.establishments.get(t).lng,c.establishments.get(t).lat],zoom:15}),tt(),Z(t);else if(O&&new URLSearchParams(
location.search).has("resto")){W=!0,Re(),i("#welcome").hidden=!0,Ve=!0;const s=c.establishments.get("1410c6a8-46d9-4d6c-83f2-c98b8c7a4c42");s&&k.jumpTo({center:[s.lng,s.lat],zoom:13.5}),tt(),V("reglages").then(()=>setTimeout(()=>i("#sheet-body .set-resto")?.scrollIntoView({block:"start",behavior:"smooth"}),350)).catch(()=>{})}else i("#welcome").hidden&&ks();await Je(),re("statuts"),setInterval(()=>{
document.hidden||Je(!0)},ze),document.addEventListener("visibilitychange",()=>{document.hidden||(Je(),vn())})}no(),window.__ydp={state:c,map:k,openDetail:Z,openReport:Qe,openAccount:ie,openSearch:An,openShare:Ke,renderAccount:V,renderAuth:Y},(()=>{const e=i("#cards"),t=()=>{const s=e.offsetHeight||140;document.documentElement.style.setProperty("--cards-h",s+"px")};window.ResizeObserver&&new ResizeObserver(
t).observe(e),window.addEventListener("resize",t),t()})(),(()=>{const e=i("#sheet");let t=null,s=0,n=0;const o=l=>!e.classList.contains("full")&&(l.target.closest(".sheet-grip")||l.target.closest(".sheet-head")&&!l.target.closest("button, a, input"));e.addEventListener("touchstart",l=>{o(l)&&(t=l.touches[0].clientY,s=0,n=Date.now(),e.style.transition="none")},{passive:!0}),window.addEventListener(
"touchmove",l=>{t!==null&&(s=Math.max(0,l.touches[0].clientY-t),e.style.setProperty("--drag",s+"px"),s>4&&l.preventDefault())},{passive:!1});const a=()=>{if(t===null)return;t=null;const l=s>40&&s/Math.max(1,Date.now()-n)>.5;e.style.transition="transform .2s ease",s>110||l?(e.style.setProperty("--drag",e.offsetHeight+"px"),setTimeout(()=>{C(),e.style.transition="",e.style.setProperty("--drag","0px")},
200)):(e.style.setProperty("--drag","0px"),setTimeout(()=>{e.style.transition=""},200))};window.addEventListener("touchend",a),window.addEventListener("touchcancel",a)})();const it=["#14B8A6","#0B1F3A","#F5A524","#22C55E","#0D9488","#1E3A5F","#F97316","#EAB308"];function ot(e=0){const t=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Paris"}).slice(0,7).split("-").map(Number);return new Date(
Date.UTC(t[0],t[1]-1+e,1)).toISOString().slice(0,10)}const fa=e=>{const t=new Date(`${e}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return t.charAt(0).toUpperCase()+t.slice(1)};function Pt(e){const t=Math.floor(4294967295/e)*e,s=new Uint32Array(1);do crypto.getRandomValues(s);while(s[0]>=t);return s[0]%e}function ao(){const e=window.AudioContext||window.webkitAudioContext;
if(!e)return{tick(){},win(){},muted:!0};const t=new e,s=t.createGain();s.gain.value=.9,s.connect(t.destination);const n=(a,l,r,d="triangle",f=.3)=>{const u=t.createOscillator(),g=t.createGain();u.type=d,u.frequency.setValueAtTime(a,l),g.gain.setValueAtTime(1e-4,l),g.gain.exponentialRampToValueAtTime(f,l+.01),g.gain.exponentialRampToValueAtTime(1e-4,l+r),u.connect(g),g.connect(s),u.start(l),u.stop(
l+r+.05)};let o=0;return{muted:!1,resume(){t.state==="suspended"&&t.resume()},tick(){if(this.muted)return;const a=t.currentTime;a-o<.035||(o=a,n(1800,a,.035,"square",.12),n(900,a,.05,"triangle",.1))},win(){if(this.muted)return;const a=t.currentTime+.05;[[523,0],[659,.12],[784,.24],[1047,.36]].forEach(([l,r])=>n(l,a+r,.22,"triangle",.28)),[523,659,784,1047].forEach(l=>n(l,a+.52,1.1,"triangle",.18)),
[1568,2093].forEach((l,r)=>n(l,a+.56+r*.1,.5,"sine",.08))}}}async function ba(e=ot(-1)){C(),document.getElementById("wheel")?.remove();const t=e<ot(0),s=document.createElement("div");s.id="wheel",s.innerHTML=`<button class="wh-x" aria-label="Fermer">✕</button><button class="wh-snd" aria-label="Son">🔊</button>
    <div class="wh-head"><img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><div class="wh-t">Tirage au sort</div><div class="wh-m">${fa(e)}${t?"":" · essai"}</div></div>
    <div class="wh-stage"><div class="wh-ptr"></div><canvas width="900" height="900"></canvas><div class="wh-hub"></div></div>
    <div class="wh-now">⏳</div>
    <div class="wh-info"></div>
    <div class="wh-actions"><button class="btn btn-dark wh-go" disabled>Lancer la roue 🎡</button>
      <div class="wh-tabs"><button data-m="${ot(-1)}" class="${t?"on":""}">${fa(ot(-1))}</button><button data-m="${ot(0)}" class="${t?"":"on"}">Essai (mois en cours)</button></div></div>
    <div class="wh-win" hidden></div>`,document.body.appendChild(s);const n=y=>s.querySelector(y),o=ao();o.muted=w.get("ydp_wheel_mute")==="1",n(".wh-snd").textContent=o.muted?"🔇":"🔊",n(".wh-snd").onclick=()=>{o.muted=!o.muted,w.set("ydp_wheel_mute",o.muted?"1":null),n(".wh-snd").textContent=o.muted?"🔇":"🔊"},n(".wh-x").onclick=()=>s.remove(),s.querySelectorAll(".wh-tabs button").forEach(
y=>{y.onclick=()=>{s.classList.contains("spinning")||ba(y.dataset.m)}});let a;try{a=await $.drawWheel(e)}catch(y){n(".wh-now").textContent=y.message;return}if(!a?.ok){n(".wh-now").textContent=a?.message||"Indisponible.";return}const l=(a.entries||[]).filter(y=>y.tickets>0),r=l.reduce((y,L)=>y+L.tickets,0),d=(y,L)=>`${y.toLocaleString("fr-FR")} ${L}${y>1?"s":""}`;if(n(".wh-info").textContent=`${d(l.
length,"participant")} · ${d(r,"ticket")}`,!l.length){n(".wh-now").textContent="Personne sur la roue pour ce mois-ci.";return}let f=0;const u=l.map((y,L)=>{const F=f;return f+=y.tickets/r*2*Math.PI,{...y,a0:F,a1:f,color:it[L%it.length]}});u.length>1&&u[u.length-1].color===u[0].color&&(u[u.length-1].color=it[u.length%it.length===0?1:u.length%it.length]);const g=n("canvas"),m=g.getContext("2d"),x=440,
h=450;let A=0;const b=()=>{m.clearRect(0,0,900,900),m.save(),m.translate(h,h),m.rotate(A),u.forEach(y=>{m.beginPath(),m.moveTo(0,0),m.arc(0,0,x,y.a0-Math.PI/2,y.a1-Math.PI/2),m.closePath(),m.fillStyle=y.color,m.fill(),u.length>1&&(m.strokeStyle="#fff",m.lineWidth=4,m.stroke());const L=y.a1-y.a0;if(L>.13){m.save(),m.rotate((y.a0+y.a1)/2-Math.PI/2);const F=Math.max(22,Math.min(44,L*150));m.font=`800\
 ${F}px Inter, system-ui, sans-serif`,m.fillStyle=["#F5A524","#22C55E","#EAB308"].includes(y.color)?"#0B1F3A":"#fff",m.textAlign="right",m.textBaseline="middle";let j=y.pseudo;for(;m.measureText(j).width>x-120&&j.length>3;)j=`${j.slice(0,-2)}…`;m.fillText(j,x-26,0),m.restore()}}),m.restore(),m.beginPath(),m.arc(h,h,x,0,2*Math.PI),m.lineWidth=10,m.strokeStyle="#fff",m.stroke()},p=()=>{const y=(-A%
(2*Math.PI)+2*Math.PI)%(2*Math.PI);return u.find(L=>y>=L.a0&&y<L.a1)||u[u.length-1]};b(),n(".wh-now").textContent=t&&a.done?"":"Prêt ?";const _=(y,L)=>{const F=Math.round(1e3*y.tickets/r)/10;n(".wh-win").innerHTML=`<div class="bp-confetti">${Array.from({length:18},(j,P)=>`<i style="--i:${P}"></i>`).join("")}</div>
      <div class="wh-win-t">🎉 Bravo</div><div class="wh-win-p">${v(y.pseudo)}</div>
      <div class="wh-win-s">${d(y.tickets,"ticket")} sur ${r.toLocaleString("fr-FR")} (${String(F).replace(".",",")} % de chances)</div>
      <div class="wh-win-n">${L||""}</div>`,n(".wh-win").hidden=!1};if(t&&a.done){const y=u.find(L=>L.pseudo===a.done.pseudo)||{pseudo:a.done.pseudo,tickets:a.done.tickets};_(y,`Tirage officiel enregistré le ${new Date(a.done.created_at).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}.`),n(".wh-go").textContent="Tirage déjà fait ✅";
return}const S=n(".wh-go");S.disabled=!1,S.onclick=()=>{S.disabled=!0,s.classList.add("spinning"),n(".wh-win").hidden=!0,o.resume();const y=Pt(r);let L=0,F=u[0];for(const ve of u){if(y<L+ve.tickets){F=ve;break}L+=ve.tickets}const j=F.a0+(F.a1-F.a0)*(.15+.7*(Pt(1e3)/1e3)),P=A,z=P-P%(2*Math.PI),U=Math.min(22,6+Math.round(u.length/5))+Pt(3),M=z-j-2*Math.PI*U,I=Math.min(1e4,7e3+u.length*30)+Pt(1200),rt=performance.
now();let Ie=null,G=Math.floor(A/(Math.PI/16));const be=ve=>1-Math.pow(1-ve,4),lt=ve=>{const As=Math.min(1,(ve-rt)/I);A=P+(M-P)*be(As),b();const qt=p(),Ms=Math.floor(A/(Math.PI/16));if(Ms!==G&&(G=Ms,o.tick()),qt!==Ie&&(Ie=qt,n(".wh-now").textContent=qt.pseudo),As<1){requestAnimationFrame(lt);return}if(s.classList.remove("spinning"),n(".wh-now").textContent=F.pseudo,o.win(),!t){_(F,"Essai : rien n'\
est enregistré."),S.disabled=!1,S.textContent="Relancer (essai) 🎡";return}_(F,"Enregistrement…"),$.saveDraw(e,F.pseudo).then(Le=>{n(".wh-win-n").textContent=Le?.ok?"Tirage officiel enregistré ✅":Le?.message||"Pas enregistré.",S.textContent=Le?.ok?"Tirage déjà fait ✅":"Lancer la roue 🎡",Le?.ok||(S.disabled=!1)}).catch(Le=>{n(".wh-win-n").textContent=Le.message,S.disabled=!1})};requestAnimationFrame(
lt)}}const io=5;let De=history.state?.ydp||0,Es=!1;const va=()=>{if(!document.querySelector(".quitter"))for(;De<io;)history.pushState({ydp:++De},"")};function oo(){const e=document.createElement("div");e.className="badge-pop quitter",e.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Fermer l'appli">
      <div class="tuto-icon">👋</div>
      <div class="bp-name">Tu veux fermer l'appli ?</div>
      <div class="bp-sub">Refais le geste retour pour la fermer.</div>
      <button type="button" class="btn btn-primary bp-btn">Rester sur la carte</button>
    </div>`,document.body.appendChild(e),requestAnimationFrame(()=>e.classList.add("show"));const t=()=>{e.remove(),va()};e.onclick=s=>{(s.target===e||s.target.closest(".bp-btn"))&&t()},document.addEventListener("visibilitychange",()=>{document.hidden&&e.remove()},{once:!0})}function ro(){const e=[...document.querySelectorAll(".badge-pop:not(.hide), .tuto-pop:not(.hide)")].pop(),t=document.querySelector(
"#wheel .wh-x");if(e){(e.querySelector(".tuto-skip, .vi-bas .btn")||e.querySelector(".bp-btn"))?.click();return}if(t){t.click();return}if(c.sheetView==="account"&&i("#push-card")){V();return}if(c.sheetView){const s=i("#btn-back")||i("#btn-close");s?s.click():C();return}Ye()&&oo(),Es=!0,De?history.go(-De):ga()}const ga=()=>{Es=!1,Ye()||history.back()};!/iPhone|iPad|iPod/.test(navigator.userAgent)&&
!(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)&&(["pointerup","click"].forEach(e=>document.addEventListener(e,t=>{t.isTrusted&&va()},!0)),window.addEventListener("popstate",e=>{const t=e.state?.ydp||0,s=t<De;De=t,Es?ga():s&&ro()})),["gesturestart","gesturechange"].forEach(e=>document.addEventListener(e,t=>{t.target.closest?.("#map")||t.preventDefault()},{passive:!1}));
