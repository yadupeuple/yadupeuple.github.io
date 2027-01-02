/*! © 2026 Y'a du peuple ? (yadupeuple.fr). Tous droits réservés : copie et réutilisation interdites sans accord écrit. */
import{api as $,DEMO as O}from"./api.js?v=346";import{MAP_STYLE_URL as ha,DEFAULT_CENTER as ya,DEFAULT_ZOOM as $a,CONTACT_EMAIL as wa,GOOGLE_CLIENT_ID as Cs,ROUTE as Fs,REFRESH_MS as He}from"./config.js?v=346";import{LEVELS as Rt,LEVEL_INFO as J,WAIT_INFO as ct,NO_INFO as Dt,levelInfo as It,describeStatus as ee,mainStatus as pe,brandShort as js,theoryLevelAt as ka,parisNow as zt,distanceM as ge,fmtDistance as re,
ago as Ps,levelFromPercent as _a,gDay as qs,dayHours as xa,openDuringHour as Sa,openState as Te,hoursLines as Rs,ferie as dt,estimateRoute as Ds,fmtDuration as Is}from"./levels.js?v=346";import{airbnbize as La,addShieldImage as Ta}from"./mapstyle.js?v=346";import{BRAND_PATHS as Ea}from"./brands.js?v=346";import{suggestEmail as zs}from"./email-check.js?v=346";import{animeAccueil as Bs,fermeAccueil as Aa}from"./accueil.js?v=346";
const d={user:null,profile:null,establishments:new Map,markers:new Map,favorites:new Set,selectedId:null,gps:null,sheetView:null,hours:{},driveHours:{}},i=(e,t=document)=>t.querySelector(e),Ma=/WebGL context|ResizeObserver loop|^Script error\.?$|Load failed|Failed to fetch|NetworkError|AbortError|The user aborted/i,Bt=e=>e&&String(e).replace(/#[^\s:)]*/g,"");function Hs(e,t={}){const s=Bt(String(e||
"").trim());if(!s||Ma.test(s))return;let n="?";try{n=wt}catch{}$.logError?.(s,{...t,source:Bt(t.source),stack:Bt(t.stack),screen:d.sheetView||(document.getElementById("welcome")?.hidden===!1?"accueil":"carte"),version:n})}window.addEventListener("error",e=>{e.message&&Hs(e.message,{source:(e.filename||"").replace(location.origin,""),line:e.lineno,stack:e.error?.stack})}),window.addEventListener("u\
nhandledrejection",e=>{const t=e.reason;t?.name!=="ApiError"&&(/dispatchToBridge|logLoginFormFocused/.test(t?.stack||"")||Hs(t?.message||String(t),{source:"promise",stack:t?.stack}))});const b=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),w={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{t==null?localStorage.removeItem(
e):localStorage.setItem(e,t)}catch{}}},Ca=["a0c88505-a026-42cd-95e1-cad71c0c196c"],Ht=()=>O||Ca.includes(d.user?.id);function he(){if(!Ht())return null;const e=w.get("ydp_test_pos");if(!e)return null;const[t,s]=e.split(",").map(n=>Number(n.trim()));return Number.isFinite(t)&&Number.isFinite(s)?{lat:t,lng:s,accuracy:10,test:!0}:null}function B(){return he()||d.gps}let Ns;function S(e,t=2600){const s=i(
"#toast");s.textContent=e,s.dataset.action=/localisation/i.test(e)?"gps":"",s.style.cursor=s.dataset.action?"pointer":"",s.hidden=!1,clearTimeout(Ns),Ns=setTimeout(()=>{s.hidden=!0},t)}const Os={version:8,sources:{},layers:[{id:"fond",type:"background",paint:{"background-color":"#EEF1F4"}}]};function Fa(){try{const e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("w\
ebgl"))}catch{return!1}}if(!Fa()){document.documentElement.classList.remove("booting");const e=document.createElement("div");e.className="no-webgl",e.innerHTML=`<img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><p><b>La carte ne peut pas s'afficher sur cet appareil.</b></p><p>L'accélération graphique du navigateur est désactivée. Essaie avec Chrome ou Safari à jour, ou active l'accélération ma\
térielle dans les réglages du navigateur.</p>`;const t=i("#welcome");throw!w.get("ydp_known_account")&&!/[?&](carte|r)\b/.test(location.search)?(t.hidden=!1,Bs(t),e.insertAdjacentHTML("beforeend",'<button class="btn btn-dark">Retour</button>'),e.lastChild.onclick=()=>e.remove(),t.querySelectorAll(".btn, [data-go]").forEach(s=>{s.onclick=()=>document.body.appendChild(e)})):document.body.appendChild(
e),new Error("WebGL context indisponible")}const k=new maplibregl.Map({container:"map",style:Os,center:ya,zoom:$a,attributionControl:!1,fadeDuration:0,maxTileCacheSize:400,cancelPendingTileRequestsWhileZooming:!1,dragRotate:!1,pitchWithRotate:!1});k.touchZoomRotate.disableRotation(),k.addControl(new maplibregl.AttributionControl({compact:!0}),"top-left");const Nt=()=>document.querySelectorAll(".ma\
plibregl-ctrl-attrib").forEach(e=>e.classList.remove("maplibregl-compact-show")),te={t:{},sw:!!navigator.serviceWorker?.controller,cached:!1,welcome:!1,saved:!1},le=e=>{te.t[e]==null&&(te.t[e]=Math.round(performance.now()))};function Vs(){if(!te.saved){te.saved=!0;try{const e=JSON.parse(localStorage.getItem("ydp_perf")||"[]");e.unshift({d:Date.now(),t:te.t,sw:te.sw,cached:te.cached,welcome:te.welcome,
demo:O,net:navigator.connection?.effectiveType||""}),localStorage.setItem("ydp_perf",JSON.stringify(e.slice(0,12)))}catch{}}}setTimeout(Vs,12e3),k.on("load",()=>{le("style"),Nt()}),k.once("idle",()=>le("idle")),k.on("styledata",Nt),k.on("movestart",Nt),k.on("styleimagemissing",e=>{e.id==="ydp-shield"&&Ta(k)}),O&&new URLSearchParams(location.search).has("nomap")||k.setStyle(ha,{transformStyle:La});
let Us=!1;k.on("error",e=>{!Us&&!k.isStyleLoaded()&&(Us=!0,console.warn("Fond de carte indisponible",e?.error),k.setStyle(Os))});const Ot=new Map,Ne=e=>Ot.get(e)||null;async function Gs(){try{const e=await $.partners();Ot.clear();for(const t of e||[])Ot.set(t.id,t)}catch{}}function Ws(e){const t=new Date(e),s=new Date,n=t.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ");return t.toDateString()===s.toDateString()?`jusqu'à ${n}`:`jusqu'au ${t.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`}function ja(e){const t=Ne(e.id);if(!t)return"";const s=t.offer;return`<div class="partner-box">
    <div class="pb-head"><span class="pb-badge">⭐ Partenaire${t.founder?" fondateur":""}</span>${t.tagline?`<span class="pb-tag">${b(t.tagline)}</span>`:""}</div>
    ${s?`<div class="offer"><div class="offer-t">🎁 ${b(s.title)}</div>${s.details?`<div class="offer-d">${b(s.details)}</div>`:""}<div class="offer-e">${s.only_when_calm?"Offre heures creuses · ":""}${Ws(s.ends_at)}</div></div>`:""}
    ${t.link_url||t.phone?`<div class="pb-actions">
      ${t.link_url?`<a class="btn btn-dark" data-ptrack href="${b(t.link_url)}" target="_blank" rel="noopener">${b(t.link_label||"Voir le site")}</a>`:""}
      ${t.phone?`<a class="btn btn-ghost" data-ptrack href="tel:${b(t.phone.replace(/\s/g,""))}">📞 Appeler</a>`:""}
    </div>`:""}
  </div>`}const Pa=["McDonald's","Burger King","KFC","Quick","Subway","O'Tacos","Starbucks","Five Guys","Popeyes","Chamas Tacos","Chicken Street","Bioburger"],qa=[["calme",J.calme],["modere",J.modere],["frequente",J.frequente],["tres_frequente",J.tres_frequente]],L=(()=>{try{const e=JSON.parse(w.get("ydp_filters")||"{}");return{brands:new Set(e.brands||[]),levels:new Set((e.levels||[]).filter(t=>t!==
"aucune")),open:!!e.open,drive:!!e.drive,highway:!!e.highway}}catch{return{brands:new Set,levels:new Set,open:!1,drive:!1,highway:!1}}})(),Vt=()=>L.brands.size>0||L.levels.size>0||L.open||L.drive||L.highway,Js=()=>{L.brands.clear(),L.levels.clear(),L.open=L.drive=L.highway=!1};function Ut(){w.set("ydp_filters",JSON.stringify({brands:[...L.brands],levels:[...L.levels],open:L.open,drive:L.drive,highway:L.
highway}));const e=L.brands.size+L.levels.size+(L.open?1:0)+(L.drive?1:0)+(L.highway?1:0),t=i("#filter-badge");t&&(t.hidden=!e,t.textContent=e),i("#btn-filter")?.classList.toggle("on",e>0)}const Ee=e=>!!(e.has_drive&&d.driveHours?.[e.id]),Oe=(e,t)=>Te(t==="drive"&&Ee(e)?d.driveHours[e.id]:d.hours?.[e.id]),Zs=e=>e.brand==="McDonald's"&&e.has_dine_in&&Ee(e)&&JSON.stringify(d.hours?.[e.id])===JSON.stringify(
d.driveHours[e.id])&&d.driveHours[e.id].some(t=>t.some(([,s])=>s>1320)),Ve=e=>{if(!Zs(e)||!Te(d.hours[e.id])?.open)return!1;const{h:t}=zt();return t>=22||t<7};function me(e){const t=Te(d.hours?.[e.id]);if(!Ee(e))return t;const s=Oe(e,"drive");return e.has_dine_in?Ve(e)&&s?.open?{...s,by:"drive"}:!t?.open&&s?.open?{...s,by:"drive"}:t:s}function Ra(e){const t=me(e);return t&&!t.open?"aucune":ee(pe(e)).
level||"aucune"}const Da=e=>!!(L.drive?Oe(e,"drive"):me(e))?.open;function Ue(e){return!(L.brands.size&&!L.brands.has(e.brand)||L.drive&&!e.has_drive||L.highway&&!e.on_highway||L.open&&!Da(e)||L.levels.size&&!L.levels.has(Ra(e)))}const Ia=[[-5.2,41.3],[9.6,51.1]];function ye(){try{return JSON.parse(localStorage.getItem("ydp_view")||"null")}catch{return null}}function za(){if(k.getZoom()<9||!ve)return;
const e=k.getCenter();try{localStorage.setItem("ydp_view",JSON.stringify({lng:+e.lng.toFixed(4),lat:+e.lat.toFixed(4),zoom:+k.getZoom().toFixed(1)}))}catch{}}function ut(){const e=i("#zone-pick");e.innerHTML='<span>Tous les fast-foods de France sont là.</span><button type="button" data-find="1">🔍 Ma ville</button><button type="button" class="zp-x" aria-label="Fermer">✕</button>',e.hidden=!1,
e.querySelector("[data-find]").onclick=()=>{e.hidden=!0,i("#btn-search").click()},e.querySelector(".zp-x").onclick=()=>{e.hidden=!0},setTimeout(()=>{e.hidden=!0},12e3)}function Ba(){const e=k.getBounds(),t=k.getCenter(),s=[...d.establishments.values()].filter(Ue);if(!s.length||s.some(o=>e.contains([o.lng,o.lat])))return;const n=new maplibregl.LngLatBounds(t,t);s.map(o=>({e:o,d:ge(t.lat,t.lng,o.lat,
o.lng)})).sort((o,a)=>o.d-a.d).slice(0,3).forEach(({e:o})=>n.extend([o.lng,o.lat])),k.fitBounds(n,{padding:{top:90,bottom:200,left:40,right:40},duration:1200})}function Ha(){const e=[...new Set([...Pa,...[...d.establishments.values()].map(o=>o.brand).filter(Boolean)])],t=()=>{if(L.levels.size&&!es)return"Voir les restos";const o=[...d.establishments.values()].filter(Ue).length;return`Voir ${o} res\
to${o>1?"s":""}`},s=()=>{j("filters",`
      <div class="sheet-head">
        <div class="grow"><h2>Filtrer</h2><div class="sub">Choisis ce que tu veux voir sur la carte</div></div>
        <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
      </div>
      <div class="section-title">Affluence</div>
      <div class="fchips">${qa.map(([a,c])=>`<button type="button" class="fchip ${L.levels.has(a)?"on":""}" data-level="${a}"><span class="dot" style="background:${c.color}"></span>${b(c.label)}</button>`).join("")}</div>
      <div class="section-title">Enseignes</div>
      <div class="fchips">${e.map(a=>`<button type="button" class="fchip ${L.brands.has(a)?"on":""}" data-brand="${b(a)}">${b(a)}</button>`).join("")}</div>
      <div class="section-title">Pratique</div>
      <div class="fchips"><button type="button" class="fchip ${L.open?"on":""}" data-toggle="open"><span class="emo">🕒</span>Ouvert maintenant</button><button type="button" class="fchip ${L.drive?"on":""}" data-toggle="drive"><span class="emo">🚗</span>Avec drive</button><button type="button" class="fchip ${L.highway?"on":""}" data-toggle="highway"><span class="emo">🛣️</span>Aires d'autorout\
e</button></div>
      <div class="filter-actions ${Vt()?"":"single"}">
        ${Vt()?'<button type="button" class="btn btn-ghost" id="btn-freset">Effacer</button>':""}
        <button type="button" class="btn btn-primary" id="btn-fok">${t()}</button>
      </div>`);const o=i("#sheet-body").scrollTop;return i("#btn-close").onclick=C,i("#btn-fok").onclick=()=>{C(),Ba()},i("#btn-freset")&&(i("#btn-freset").onclick=()=>{Js(),n()}),document.querySelectorAll("#sheet-body .fchip").forEach(a=>a.onclick=()=>{a.dataset.level?L.levels.has(a.dataset.level)?L.levels.delete(a.dataset.level):L.levels.add(a.dataset.level):a.dataset.brand?L.brands.has(a.dataset.
brand)?L.brands.delete(a.dataset.brand):L.brands.add(a.dataset.brand):L[a.dataset.toggle]=!L[a.dataset.toggle],n()}),o},n=()=>{const o=i("#sheet-body").scrollTop;Ut(),ce(),de(),s(),i("#sheet-body").scrollTop=o;const a=()=>{d.sheetView==="filters"&&(i("#btn-fok").textContent=t())};L.highway&&dn().then(a),L.levels.size&&un().then(a)};s()}function Na(e){const t=me(e);if(t&&!t.open)return`<span class=\
"dot" style="background:#9CA3AF"></span>${b(js(e))}`;const s=ee(pe(e));return`<span class="dot${s.info.rank<0?"":" halo"}" data-rang="${s.info.rank}" style="background:${s.info.color};color:${s.info.color}"></span>${b(js(e))}${Ne(e.id)?.offer?'<span class="gift" title="Offre du jour">🎁</span>':""}${Oa(e)}`}function Oa(e){const t=Math.floor((Date.now()-(e.status_at||Date.now()))/6e4),s=Math.min(
...[e.status_salle,e.status_drive].filter(n=>n?.state==="recent").map(n=>(n.last_report_minutes??0)+t));return s<=30?`<span class="signale">Signalé ${Ps(s)}</span>`:""}function Va(e){const t=document.createElement("button");t.className="pill",t.type="button",t.setAttribute("aria-label",e.name),t.addEventListener("click",o=>{o.stopPropagation(),Z(e.id)});const n={marker:new maplibregl.Marker({element:t,
anchor:"center"}).setLngLat([e.lng,e.lat]),el:t,onMap:!1};return d.markers.set(e.id,n),n}function Ua(e,t){t.el.innerHTML=Na(e);const s=me(e);t.el.classList.toggle("closed",!!(s&&!s.open)),t.el.classList.toggle("selected",d.selectedId===e.id),t.el.classList.toggle("focus",se===e.id),t.el.classList.toggle("a-signale",!!t.el.querySelector(".signale")),t.painted=!0}function ce(){for(const[e,t]of d.markers)
t.painted=!1;Wt()}const Ys=46;let Ge=!1;const Ks=()=>Math.round(k.getZoom()*2)/2;let pt=null,Xs=0,mt=!1;k.on("zoom",()=>{if(!Ge||Ks()===pt||mt&&k.getZoom()<7.5)return;const e=Date.now();e-Xs<200||(Xs=e,Wt())});const Ga=matchMedia("(prefers-reduced-motion: reduce)");let Ae=new Map;function Qs(e,t){const s=t.get(e[0]);return s&&e.every(n=>t.get(n)===s)?s:null}function Gt(e,t,s,n){const o=e.getElement(),
a=k.project(e.getLngLat()),c=t?k.project(t.at):a,r=p=>p.x>-60&&p.y>-60&&p.x<innerWidth+60&&p.y<innerHeight+60;if(Ga.matches||document.hidden||!o.animate||!(r(a)||r(c)))return n?.(),null;const u={translate:`${c.x-a.x}px ${c.y-a.y}px`,opacity:0,offset:s?1:0},f=o.animate([u],{duration:s?220:320,easing:"ease-out",fill:s?"forwards":"none"});return n&&(f.onfinish=()=>{n(),f.cancel()}),f}const ft=[];let se=null;
const bt=new Map;function Wt(){const e=new Map(bt);bt.clear(),pt=Ks();const t=Ae,s=[];Ae=new Map,ft.length=0;const n=k.getBounds(),o=(n.getEast()-n.getWest())*1.5,a=(n.getNorth()-n.getSouth())*1.5,c=n.getWest()-o,r=n.getEast()+o,u=n.getSouth()-a,f=n.getNorth()+a,p=pt<9?Ys*1.6:Ys,v=512*Math.pow(2,pt),m=l=>(l+180)/360*v,_=l=>{const y=Math.sin(l*Math.PI/180);return(.5-Math.log((1+y)/(1-y))/(4*Math.PI))*
v},g=new Map;if(!Ge){for(const l of e.values())l.remove();for(const[,l]of d.markers)l.onMap&&(l.marker.remove(),l.onMap=!1);return}for(const l of d.establishments.values()){if(l.lng<c||l.lng>r||l.lat<u||l.lat>f||!Ue(l))continue;const y=m(l.lng),T=_(l.lat),h=Math.floor(y/p),x=Math.floor(T/p),M=h+":"+x;let D=g.get(M);D||g.set(M,D={m:[],sx:0,sy:0,cx:h,cy:x,k:M}),D.m.push(l),D.sx+=y,D.sy+=T}const E=[...g.
values()];E.forEach(l=>{l.x=l.sx/l.m.length,l.y=l.sy/l.m.length}),E.sort((l,y)=>y.m.length-l.m.length||(l.k<y.k?-1:1));for(const l of E)if(!l.dead)for(let y=-1;y<=1;y++)for(let T=-1;T<=1;T++){if(!y&&!T)continue;const h=g.get(l.cx+y+":"+(l.cy+T));if(!h||h.dead||h===l||h.m.length>l.m.length||h.m.length===l.m.length&&h.k<l.k||Math.hypot(l.x-h.x,l.y-h.y)>=p)continue;const x=l.m.length+h.m.length;l.x=(l.
x*l.m.length+h.x*h.m.length)/x,l.y=(l.y*l.m.length+h.y*h.m.length)/x,l.m=l.m.concat(h.m),h.dead=!0}const R=new Set;for(const l of E.filter(y=>!y.dead).map(y=>y.m)){if(l.length===1){const A=l[0],I=d.markers.get(A.id)||Va(A);I.painted||Ua(A,I),I.onMap||(I.part?.cancel(),I.part=null,I.el.classList.remove("part"),I.marker.addTo(k),I.onMap=!0,s.push([I.marker,[A.id]])),Ae.set(A.id,{k:A.id,at:[A.lng,A.lat]}),
I.el.style.display="",R.add(A.id);continue}const y=l.reduce((A,I)=>A+I.lng,0)/l.length,T=l.reduce((A,I)=>A+I.lat,0)/l.length;let h=ee(pe(l[0])).info;for(const A of l){const I=ee(pe(A)).info;I.rank>h.rank&&(h=I)}const x=l.map(A=>A.id).sort(),M={k:x.join(","),at:[y,T]};for(const A of x)Ae.set(A,M);const D=M.k+"|"+h.color+"|"+(l.some(A=>A.id===se)?"f":""),z=e.get(D);if(z){e.delete(D),z.setLngLat([y,T]),
bt.set(D,z),ft.push(z);continue}const q=document.createElement("button");q.type="button",q.className="pill cluster"+(l.some(A=>A.id===se)?" focus":""),q.dataset.ids=l.map(A=>A.id).join(","),q.setAttribute("aria-label",`${l.length} restaurants`),q.innerHTML=`<span class="dot${h.rank<0?"":" halo"}" data-rang="${h.rank}" style="background:${h.color};color:${h.color}"></span>${l.length}`,q.addEventListener(
"click",A=>{A.stopPropagation(),Wa(l)});const U=new maplibregl.Marker({element:q,anchor:"center"}).setLngLat([y,T]).addTo(k);bt.set(D,U),ft.push(U),s.push([U,x])}for(const[l,y]of s){const T=Qs(y,t);T?.k!==y.join(",")&&Gt(l,T,!1)}for(const l of e.values()){const y=l.getElement().dataset.ids.split(","),T=Qs(y,Ae);if(T&&T.k===y.slice().sort().join(",")){l.remove();continue}l.getElement().classList.add(
"part"),Gt(l,T,!0,()=>l.remove())}for(const[l,y]of d.markers)!R.has(l)&&y.onMap&&(y.onMap=!1,y.el.classList.add("part"),y.part=Gt(y.marker,Ae.get(l),!0,()=>{y.part=null,y.marker.remove()}));sn(),!mt&&!Me&&en();for(const l of document.getAnimations())l.animationName==="onde"&&l.startTime!==0&&(l.startTime=0)}function en(){const e=[0,0,0,0];for(const s of document.querySelectorAll(".pill:not(.part) \
.dot.halo")){const n=s.getBoundingClientRect();n.left>0&&n.right<innerWidth&&n.top>60&&n.bottom<innerHeight-160&&(e[s.dataset.rang]+=1)}const t=Math.max(...e);i(".brand-dot").style.color=t?It(Rt[e.lastIndexOf(t)]).color:""}let Me=!1,Jt=null,Zt=!0,Yt=!1;k.on("movestart",()=>{Me=!0,clearTimeout(Jt)}),k.on("moveend",()=>{Me=!1,clearTimeout(Jt),Jt=setTimeout(()=>{Me||(Wt(),za(),Zt&&de(),Zt=!0,Yt&&(Yt=
!1,ce()),Ye())},250)});function Wa(e){const t=new maplibregl.LngLatBounds;e.forEach(n=>t.extend([n.lng,n.lat]));const s=k.cameraForBounds(t,{padding:{top:140,bottom:220,left:110,right:110}});if(s&&s.zoom>k.getZoom()+.6&&k.getZoom()<16){const n=Math.min(s.zoom-.4,k.getZoom()+2,15.5);k.easeTo({center:s.center,zoom:Math.max(n,k.getZoom()+.7),duration:450});return}j("cluster",`
    <div class="sheet-head">
      <div class="grow"><h2>${e.length} restaurants ici</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <ul class="list" id="cluster-list">${e.map(n=>{const o=ee(pe(n));return`<li data-id="${n.id}" style="cursor:pointer">
        <span class="badge-ico" style="background:${o.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${o.info.color}"></span></span>
        <div class="grow"><div class="t">${b(n.name)}</div><div class="s">${b(n.city||"")} · ${b(o.info.label)}</div></div>
      </li>`}).join("")}</ul>`),i("#btn-close").onclick=C,i("#cluster-list").querySelectorAll("li[data-id]").forEach(n=>n.onclick=()=>Z(n.dataset.id))}let tn=null;function sn(){const e=k.getZoom()<11.5;e!==tn&&(tn=e,k.getContainer().classList.toggle("map-compact",e))}k.on("zoom",sn);let $e=null;function We(){const e=B();if(!e){$e?.remove(),$e=null;return}if($e)Ja(e);else{const t=document.createElement(
"div");t.className="me-dot",$e=new maplibregl.Marker({element:t}).setLngLat([e.lng,e.lat]).addTo(k)}}let Je=null,Kt=0;function Ja(e){const t=performance.now(),s=Kt?t-Kt:1e3;Kt=t,Je&&cancelAnimationFrame(Je.raf);const n=$e.getLngLat();if(ge(n.lat,n.lng,e.lat,e.lng)>2e3||he()||document.hidden){Je=null,$e.setLngLat([e.lng,e.lat]);return}const a=Math.max(300,Math.min(s,2500)),c={from:n,to:e,t0:t,dur:a,
raf:0},r=u=>{const f=Math.min(1,(u-c.t0)/c.dur);$e.setLngLat([c.from.lng+(c.to.lng-c.from.lng)*f,c.from.lat+(c.to.lat-c.from.lat)*f]),f<1?c.raf=requestAnimationFrame(r):Je=null};c.raf=requestAnimationFrame(r),Je=c}const nn="ydp_est_cache_v4",Za=6*36e5;let an=0;w.set("ydp_est_cache_v3",null);const on=["id","name","brand","city","address","lat","lng","has_dine_in","has_drive","on_highway"];function Ya(){
if(O)return!1;try{const e=JSON.parse(localStorage.getItem(nn)||"null");if(!e||Date.now()-e.t>24*36e5||!Array.isArray(e.rows))return!1;for(const t of e.rows){const s={};on.forEach((n,o)=>{s[n]=t[o]}),d.establishments.set(s.id,s)}return e.hours&&(d.hours=e.hours),e.drive&&(d.driveHours=e.drive),an=e.drive?e.t:0,d.establishments.size>0}catch{return!1}}async function vt(){const[e,t]=await Promise.all(
[$.listEstablishments(),$.openingHours?$.openingHours().catch(()=>({})):{}]);d.hours=t?.hours||{},d.driveHours=t?.drive||{};const s=new Set(e.map(n=>n.id));for(const n of[...d.establishments.keys()])s.has(n)||(d.markers.get(n)?.marker.remove(),d.markers.delete(n),d.establishments.delete(n));for(const n of e)d.establishments.set(n.id,{...d.establishments.get(n.id),...n});if(!O)try{localStorage.setItem(
nn,JSON.stringify({t:Date.now(),rows:e.map(n=>on.map(o=>n[o])),hours:d.hours,drive:d.driveHours}))}catch{}ce(),de()}const rn={lat:2,lng:3},Ze=[];function Ka(){if(k.getZoom()<7)return null;const e=k.getBounds(),t=k.getCenter(),s=Math.min((e.getNorth()-e.getSouth())/2*1.4,rn.lat/2),n=Math.min((e.getEast()-e.getWest())/2*1.4,rn.lng/2);return{s:t.lat-s,n:t.lat+s,w:t.lng-n,e:t.lng+n}}function ln(e,t){return{
s:e-.6,n:e+.6,w:t-.9,e:t+.9}}function cn(e){const t=Date.now();return Ze.some(s=>t-s.t<He&&s.s<=e.s&&s.n>=e.n&&s.w<=e.w&&s.e>=e.e)}let yo;function Xt(e){for(const t of e){const s=d.establishments.get(t.id);s&&(s.status_salle=t.status_salle,s.status_drive=t.status_drive,s.status_at=Date.now())}Me?Yt=!0:(ce(),de(!0)),d.sheetView==="detail"&&d.selectedId&&X(d.selectedId)}let Qt=0;async function dn(e){
if(!e&&Date.now()-Qt<He)return;Qt=Date.now();const t=await $.highwayStatuses().catch(()=>null);t?Xt(t):Qt=0}let es=0,ts=null;function un(){return!d.establishments.size||Date.now()-es<5*He?Promise.resolve():ts||(ts=$.allStatuses().then(e=>{const t=Ze.filter(n=>Date.now()-n.t<3*He),s=n=>t.some(o=>n.lat>=o.s&&n.lat<=o.n&&n.lng>=o.w&&n.lng<=o.e);es=Date.now(),Xt(e.flatMap(n=>n.ids.filter(o=>{const a=d.
establishments.get(o);return a&&!s(a)}).map(o=>({id:o,status_salle:n.s,status_drive:n.d}))))}).catch(()=>{}).finally(()=>{ts=null}))}const ss=new Set;async function ns(e){const t=[e.s,e.w,e.n,e.e].map(s=>s.toFixed(2)).join(",");if(!ss.has(t)){ss.add(t);try{const s=await $.statusesInBox(e.s,e.w,e.n,e.e).catch(()=>null);if(!s)return;for(Ze.push({...e,t:Date.now()});Ze.length>12;)Ze.shift();Xt(s)}finally{
ss.delete(t)}}}function gt(e,t){const s=ln(e,t);cn(s)||ns(s)}async function Ye(e=!1){if(!d.establishments.size)return;const t=Ka(),s=d.selectedId&&d.establishments.get(d.selectedId),n=[Gs()];L.highway&&n.push(dn(e)),L.levels.size&&n.push(un()),t&&(e||!cn(t))?n.push(ns(t)):!t&&s&&n.push(ns(ln(s.lat,s.lng))),await Promise.all(n)}function Xa(){const e=B();if(e)return e;const t=k.getCenter();return{lat:t.
lat,lng:t.lng}}function pn(e,t){const s=ee(t);return`<span class="chip"><span class="dot" style="background:${s.info.color}"></span>${e} · ${b(s.info.label)}</span>`}const ht=()=>/-(12-24|12-25|12-31|01-01|05-01)$/.test(K()),Qa=e=>/\b(57|67|68)\d{3}\b/.test(e.address||"");function ei(e){const t=me(e);return t?t.open&&ht()?' · <span class="os-soon">🕒 À vérifier</span>':` · <span class="${t.
open?t.closesSoon?"os-soon":"os-open":"os-closed"}">${t.open?t.by==="drive"?t.closesSoon?"Drive ferme bientôt":"Drive ouvert":t.closesSoon?"Ferme bientôt":"Ouvert":"Fermé"}</span>`:""}function de(e=!1){const t=i("#cards");if(!d.establishments.size){t.innerHTML="";return}const s=e?t.scrollLeft:0,n=e&&s>0?[...t.querySelectorAll(".card")].map(m=>m.dataset.id):[],o=Xa(),a=k.getBounds(),c=[...d.establishments.
values()].filter(m=>a.contains([m.lng,m.lat])&&Ue(m));if(!c.length){t.innerHTML=Vt()?'<div class="cards-empty">Aucun restaurant ne correspond à tes filtres ici. <button type="button" class="link-btn" id="btn-funset">Retirer les filtres</button></div>':'<div class="cards-empty">Aucun restaurant dans cette zone. Dézoome ou déplace la carte.</div>';const m=i("#btn-funset");m&&(m.onclick=()=>{Js(),
Ut(),ce(),de()}),yt(null);return}const r=m=>({e:m,d:ge(o.lat,o.lng,m.lat,m.lng)}),u=m=>m.map(r).sort((_,g)=>_.d-g.d),f=n.map(m=>d.establishments.get(m)).filter(m=>m&&Ue(m)),p=(f.length?[...f.map(r),...L.levels.size?u(c.filter(m=>!n.includes(m.id))):[]]:u(c)).slice(0,60),v=!!B();t.innerHTML=`<div class="cards-count">${c.length}<small>resto${c.length>1?"s":""}<br>ici</small></div>`+p.map(({e:m,d:_})=>`\

    <button class="card" data-id="${m.id}" type="button">
      <p class="card-title">${Ne(m.id)?'<span class="card-star" title="Partenaire">⭐</span> ':""}${Ne(m.id)?.offer?'<span class="card-star" title="Offre du jour">🎁</span> ':""}${b(m.name)}</p>
      <div class="card-sub">${b(m.city)}${v?` · <span class="card-dist">${re(_>150?(kn(m,B())||Ds(_,Fs)).m:_)}</span>`:""}${ei(m)}</div>
      <div class="card-row">
        ${m.has_dine_in?pn("Salle",Ve(m)&&!ee(m.status_salle).isLive?null:m.status_salle):""}
        ${m.has_drive?pn("Drive",m.status_drive):""}
      </div>
    </button>`).join(""),t.scrollLeft=f.length?s:0,yt(f.some(m=>m.id===se)?se:p[0]?.e.id||null)}i("#cards").addEventListener("click",e=>{const t=e.target.closest(".card");t&&Z(t.dataset.id)});let $o,as=!1;k.on("moveend",()=>{as&&(as=!1,Zt=!1)});function yt(e){se&&se!==e&&d.markers.get(se)?.el.classList.remove("focus"),se=e,e&&d.markers.get(e)?.el.classList.add("focus");for(const t of ft){const s=t.
getElement();s.classList.toggle("focus",!!e&&s.dataset.ids.split(",").includes(e))}document.querySelectorAll("#cards .card").forEach(t=>t.classList.toggle("focus",t.dataset.id===e))}function ti(){const e=i("#cards"),t=e.getBoundingClientRect().left;let s=null,n=1/0;return e.querySelectorAll(".card").forEach(o=>{const a=Math.abs(o.getBoundingClientRect().left-t);a<n&&(n=a,s=o)}),s}{const e=i("#card\
s");e.addEventListener("wheel",s=>{Math.abs(s.deltaY)<=Math.abs(s.deltaX)||(s.preventDefault(),e.scrollBy({left:s.deltaY,behavior:"auto"}))},{passive:!1});let t=null;e.addEventListener("mousedown",s=>{s.button===0&&(t={x:s.clientX,left:e.scrollLeft,moved:!1})}),window.addEventListener("mousemove",s=>{if(!t)return;const n=s.clientX-t.x;Math.abs(n)>4&&(t.moved=!0,e.style.scrollSnapType="none",e.classList.
add("dragging")),t.moved&&(e.scrollLeft=t.left-n)}),window.addEventListener("mouseup",()=>{if(!t)return;const s=t.moved;t=null,e.style.scrollSnapType="",e.classList.remove("dragging"),s&&e.addEventListener("click",n=>{n.stopPropagation(),n.preventDefault()},{capture:!0,once:!0})})}let mn;i("#cards").addEventListener("scroll",()=>{clearTimeout(mn),mn=setTimeout(()=>{const e=ti();if(!e||e.dataset.id===
se)return;yt(e.dataset.id);const t=d.establishments.get(e.dataset.id);if(!t)return;as=!0;const s=!d.markers.get(t.id)?.onMap;k.easeTo({center:[t.lng,t.lat],zoom:s?Math.min(Math.max(k.getZoom()+1.5,14),16):k.getZoom(),offset:[0,-70],duration:600})},160)},{passive:!0});let $t=!1;function Ce(e){$t=e,i("#welcome").classList.toggle("with-form",e),i("#welcome-form").hidden=!e,e||(i("#welcome-form").innerHTML=
"")}function j(e,t){document.getElementById("my-rank")?.remove(),document.getElementById("nudge")?.remove();const s=document.getElementById("zone-pick");if(s&&(s.hidden=!0),$t&&e==="auth"&&!i("#welcome").hidden){d.sheetView=e,i("#sheet-body").innerHTML="",i("#welcome-form").innerHTML=t,i("#welcome").scrollTop=0;return}d.sheetView=e,i("#sheet-body").innerHTML=t;const n=["account","custom","public"].
includes(e);i("#sheet").classList.toggle("tall",e==="detail"),i("#sheet").classList.toggle("full",n),document.documentElement.classList.toggle("sheet-full",n),i("#sheet").hidden=!1,i("#backdrop").hidden=!1,i("#sheet-body").scrollTop=0,requestAnimationFrame(ne),[250,700,1500].forEach(o=>setTimeout(ne,o)),i("#cards").style.visibility="hidden"}function C(){if(document.querySelector(".visite")?.remove(),
document.getElementById("my-rank")?.remove(),et=null,document.documentElement.classList.remove("sheet-full"),$t){Ce(!1),d.sheetView=null;return}d.sheetView=null,i("#sheet").hidden=!0,i("#backdrop").hidden=!0,i("#cards").style.visibility="",d.selectedId&&(d.markers.get(d.selectedId)?.el.classList.remove("selected"),d.selectedId=null),d.user&&W&&!w.get("ydp_tuto")&&setTimeout(Qn,350)}i("#backdrop").
addEventListener("click",C);function fn(e){let t=document.getElementById("my-rank");if(!e){t?.remove();return}t||(t=document.createElement("div"),t.id="my-rank",t.className="lb-me lb-me-fixed",document.body.appendChild(t)),t.innerHTML=e,bn()}function bn(){const e=document.getElementById("my-rank"),t=document.getElementById("lb-list");if(!e)return;if(!t||d.sheetView!=="account"||i("#sheet").hidden){
e.remove();return}const s=t.getBoundingClientRect();s.width&&(e.style.left=`${s.left}px`,e.style.width=`${s.width}px`)}window.addEventListener("resize",bn);function ne(){const e=i("#sheet-body"),t=e.scrollHeight-e.clientHeight-e.scrollTop>40;i("#hint-down").hidden=i("#sheet").hidden||!t||!!document.getElementById("my-rank"),i("#hint-up").hidden=i("#sheet").hidden||e.scrollTop<80}i("#sheet-body").addEventListener(
"scroll",ne,{passive:!0}),new MutationObserver(()=>requestAnimationFrame(ne)).observe(i("#sheet-body"),{childList:!0,subtree:!0}),window.addEventListener("resize",ne),i("#sheet-body").addEventListener("load",()=>requestAnimationFrame(ne),!0),["transitionend","animationend"].forEach(e=>i("#sheet").addEventListener(e,ne)),window.ResizeObserver&&new ResizeObserver(()=>requestAnimationFrame(ne)).observe(
i("#sheet-body")),i("#hint-down").addEventListener("click",()=>{const e=i("#sheet-body");e.scrollTo({top:e.scrollHeight,behavior:"smooth"})}),i("#hint-up").addEventListener("click",()=>i("#sheet-body").scrollTo({top:0,behavior:"smooth"})),i(".sheet-grip").addEventListener("click",C),document.addEventListener("keydown",e=>{e.key==="Escape"&&!i("#sheet").hidden&&C()});const F={close:'<svg viewBox="0\
 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l\
7.6 4.4"/></svg>',google:'<svg class="g-ico" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5\
.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'};function si(){j("feedback",`
    <div class="sheet-head">
      <div class="grow"><h2>Ton avis</h2><div class="sub">Un bug, une idée, une info fausse sur un resto ? Dis-nous tout.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <textarea id="fb-text" class="select" rows="6" maxlength="2000" placeholder="Ex. : le drive du McDo de … est fermé le dimanche" style="width:100%;font-size:16px;resize:vertical"></textarea>
    <button type="button" class="btn btn-primary" id="fb-send" style="margin-top:10px">Envoyer</button>
    <p class="muted" style="font-size:12.5px">Ou par e-mail : contact.yadupeuple@gmail.com</p>
    <div id="fb-mine"></div>`),i("#btn-close").onclick=C,ai(),setTimeout(()=>i("#fb-text")?.focus(),80),i("#fb-send").onclick=async()=>{const e=i("#fb-send");e.disabled=!0;try{const t=[`v${wt}`,d.selectedId?`resto ${d.selectedId}`:"",navigator.userAgent.slice(0,200)].filter(Boolean).join(" | "),s=await $.submitFeedback(i("#fb-text").value,t);S(s?.message||"Merci !"),s?.ok?C():e.disabled=!1}catch(t){
S(t.message||"Envoi impossible pour le moment."),e.disabled=!1}}}const is=e=>new Date(e).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long"}),ni=e=>`<div class="adm-fb"><small>${is(e.created_at)}${e.about?` · ${b(e.about)}`:""}</small>${b(e.message)}${e.reply?`<div class="adm-reply"><small>Réponse d'Alexis · ${is(e.replied_at)}</small>${b(e.reply)}</div>`:""}</div>`;
async function ai(){if(!d.user)return;const e=await $.myFeedback().catch(()=>null),t=document.getElementById("fb-mine");if(!t||!e?.length)return;t.innerHTML=`<div class="section-title">Tes avis</div>${e.map(ni).join("")}`,requestAnimationFrame(ne);const s=e.filter(n=>n.unread).map(n=>n.id);s.length&&$.markFeedbackRead(s)}let os=0,Ke=null;async function vn(){if(!d.user||O||Ke||Date.now()-os<5*6e4)return;
os=Date.now();const t=(await $.myFeedback().catch(()=>null)||[]).filter(n=>n.unread);if(!t.length||Ke)return;const s=()=>{clearInterval(Ke),Ke=null};Ke=setInterval(()=>{if(!d.user){s();return}!W||d.sheetView||document.hidden||!w.get("ydp_tuto")&&!Ss||document.body.classList.contains("intro")||document.querySelector(".badge-pop, .tuto-pop")||(s(),gn(t))},800)}function gn(e){const t=e[0],s=e.length-
1,n=t.message.length>180?`${t.message.slice(0,180).trim()}…`:t.message;document.getElementById("nudge")?.remove();const o=document.createElement("div");o.className="badge-pop reply-pop",o.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Réponse à ton avis">
      <div class="tuto-icon">💬</div>
      <div class="bp-name">Alexis t'a répondu</div>
      <div class="rep-mine"><small>Ton avis du ${is(t.created_at)}${t.about?` · ${b(t.about)}`:""}</small>${b(n)}</div>
      <div class="rep-text">${b(t.reply)}</div>
      <button type="button" class="btn btn-primary bp-btn">${s?`Suivante (encore ${s})`:"D'accord"}</button>
    </div>`,document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("show")),i(".bp-btn",o).onclick=()=>{$.markFeedbackRead([t.id]),o.classList.remove("show"),o.classList.add("hide"),setTimeout(()=>{o.remove(),s&&gn(e.slice(1))},260)}}const hn=["Merci, c'est corrigé !","Merci pour ton avis, on regarde ça.","Merci pour l'idée, c'est noté !"];function ii(e){j("reply",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Répondre à ${b(e.pseudo)}</h2><div class="sub">Ta réponse s'affichera à sa prochaine ouverture de l'appli.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <div class="adm-fb">${e.context?`<small>${b(e.context.split(" | Mozilla")[0])}</small>`:""}${b(e.message)}</div>
    <div class="rep-quick">${hn.map(s=>`<button type="button" class="chip chip-btn">${b(s)}</button>`).join("")}</div>
    <textarea id="rep-text" class="select" rows="5" maxlength="1000" placeholder="Ta réponse" style="width:100%;font-size:16px;font-weight:500;resize:vertical">${b(e.reply||"")}</textarea>
    <button type="button" class="btn btn-primary" id="rep-send" style="margin-top:10px">Envoyer la réponse</button>`),i("#btn-close").onclick=C,i("#btn-back").onclick=()=>Et();const t=i("#rep-text");document.querySelectorAll(".rep-quick button").forEach((s,n)=>s.onclick=()=>{t.value=hn[n],t.focus()}),i("#rep-send").onclick=async()=>{const s=i("#rep-send");s.disabled=!0;try{const n=await $.replyFeedback(
e.id,t.value);S(n?.message||"Réponse envoyée."),n?.ok?Et():s.disabled=!1}catch(n){S(n.message||"Envoi impossible pour le moment."),s.disabled=!1}}}function rs(e,t=null){const s=d.establishments.get(e);if(!s)return;const n=[...s.has_drive&&s.has_dine_in?[["hours","🕒","Horaires de la salle faux"],["hours_drive","🕒","Horaires du drive faux"]]:[["hours","🕒","Les horaires sont faux"]],s.has_drive?
["nodrive","🚗","Il n'y a pas de drive"]:["drive","🚗","Il y a un drive"],["closed","🔒","Fermé définitivement"],["place","📍","Mal placé sur la carte"],["name","✏️","Nom ou adresse faux"],["other","💬","Autre chose"]];let o=null;j("wrong-info",`
    <div class="sheet-head">
      <div class="grow"><h2>Une info est fausse ?</h2><div class="sub">${b(s.name)}${s.city?` · ${b(s.city)}`:""}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <div class="wi-opts">${n.map(([a,c,r])=>`<button type="button" class="wi-opt" data-k="${a}"><span class="emo emo-flat">${c}</span>${b(r)}</button>`).join("")}</div>
    <textarea id="wi-text" class="select" rows="3" maxlength="500" placeholder="Précise si tu veux. Ex. : drive ouvert jusqu'à 1 h du matin, 2 h le samedi"></textarea>
    <button type="button" class="btn btn-primary" id="wi-send" disabled>Envoyer</button>
    <p class="muted wi-note">Merci ! On vérifie puis on corrige pour tout le monde.</p>`),i("#btn-close").onclick=()=>X(e),document.querySelectorAll("#sheet-body .wi-opt").forEach(a=>a.onclick=()=>{o=a.dataset.k,document.querySelectorAll("#sheet-body .wi-opt").forEach(c=>c.classList.toggle("on",c===a)),i("#wi-send").disabled=!1}),t&&document.querySelector(`#sheet-body .wi-opt[data-k="${t}"]`)?.click(),
i("#wi-send").onclick=async()=>{const a=i("#wi-send"),c=n.find(p=>p[0]===o);if(!c)return;a.disabled=!0;const r=i("#wi-text").value.trim(),u=`Info fausse : ${c[2]}${r?` — ${r}`:""}`,f=[`info fausse (${o})`,`${s.name}${s.city?` (${s.city})`:""}`,`resto ${e}`,`v${wt}`].join(" | ");try{const p=await $.submitFeedback(u,f);S(p?.ok?"Merci, c'est noté ! On vérifie 👍":p?.message||"Envoi impossible p\
our le moment.",3500),p?.ok?X(e):a.disabled=!1}catch(p){S(p.message||"Envoi impossible pour le moment."),a.disabled=!1}}}let Fe=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Fe=e}),window.addEventListener("appinstalled",()=>{Fe=null,N("raccourci-ajoute"),S("Raccourci ajouté ✅ Retrouve-le sur ton écran d'accueil.")});const Xe=()=>window.matchMedia?.("(display-mode: s\
tandalone)").matches||navigator.standalone===!0,ae=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function ls(){return!Xe()&&!_e()&&(!!Fe||ae()||/Android/.test(navigator.userAgent))}async function cs(){if(Fe){const t=Fe;Fe=null,t.prompt();try{await t.userChoice}catch{}return}const e=ae()?["Ouvre cette page dans <b>Safari</b>.","Touche \
le bouton <b>Partager</b> (le carré avec une flèche vers le haut).","Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>."]:["Touche les <b>3 points</b> en haut à droite du navigateur.","Choisis <b>Ajouter à l'écran d'accueil</b> (ou <b>Installer l'application</b>).","Valide. Ton téléphone peut parler d'installation, mais ça crée juste l'icône."];j("install",`
    <div class="sheet-head">
      <div class="grow"><h2>Ajouter un raccourci</h2><div class="sub">Juste une icône sur ton écran d'accueil, rien à télécharger dans un store.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <ol class="gps-steps">${e.map(t=>`<li>${t}</li>`).join("")}</ol>`),i("#btn-close").onclick=C}const yn="https://yadupeuple.fr/",wt=(import.meta.url.match(/v=(\d+)/)||[])[1]||"?";function Qe(e=null){const t=d.profile?.ref_code,s=[e?`r=${e.id}`:"",t?`p=${t}`:""].filter(Boolean).join("&"),n=s?`${yn}?${s}`:yn,o=e?`${e.name} : y'a du peuple en ce moment ? Regarde l'affluence en direct 👉`:"Y'a du \
peuple ? L'affluence des fast-foods en direct, salle et drive 🍔👉",a=`${o} ${n}`,c=encodeURIComponent(n),r=encodeURIComponent(a),u=[["WhatsApp","#25D366",`https://wa.me/?text=${r}`,"whatsapp"],["Instagram","linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)","instagram","instagram"],["Snapchat","#FFFC00",`https://www.snapchat.com/scan?attachmentUrl=${c}`,"snapchat"],["Facebook","#\
0866FF",`https://www.facebook.com/sharer/sharer.php?u=${c}`,"facebook"],["Messenger","#0084FF",`fb-messenger://share/?link=${c}`,"messenger"],["X","#000000",`https://twitter.com/intent/tweet?text=${r}`,"x"],["Telegram","#26A5E4",`https://t.me/share/url?url=${c}&text=${encodeURIComponent(o)}`,"telegram"],["SMS","#14B8A6",`sms:?&body=${r}`,null],["E-mail","#0B1F3A",`mailto:?subject=${encodeURIComponent(
"Y'a du peuple ?")}&body=${r}`,null]],f=(m,_,g)=>_?`<svg viewBox="0 0 24 24" class="brand-ico"><path fill="${g==="#FFFC00"?"#000":"#fff"}" d="${Ea[_]}"/></svg>`:m==="SMS"?"💬":"✉️";j("share",`
    <div class="sheet-head">
      <div class="grow"><h2>${e?"Partager ce resto":"Inviter des amis"}</h2><div class="sub">Plus on est nombreux à signaler, plus l'info est fiable.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${navigator.share?`<button class="btn btn-primary" id="share-native">${F.share}Partager</button>`:""}
    <div class="share-grid">${u.map(([m,_,g,E])=>`
      <a class="share-item" href="${g==="instagram"?"https://www.instagram.com/direct/inbox/":g}" ${g==="instagram"?'data-insta="1"':""} target="_blank" rel="noopener"><span class="share-ico" style="background:${_}">${f(m,E,_)}</span>${m}</a>`).join("")}
      <button type="button" class="share-item" id="share-copy"><span class="share-ico" style="background:#E5E7EB;color:#0B1F3A">🔗</span>Copier le lien</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin-top:10px">Instagram : le lien est copié automatiquement, il suffit de le coller dans un message ou une story.</p>`);const p=document.querySelector("[data-insta]");p&&p.addEventListener("click",()=>{navigator.clipboard?.writeText(a).then(()=>S("Lien copié : colle-le dans Instagram"),()=>{})}),i("#btn-close").onclick=()=>e?X(e.id):C();const v=document.
querySelector("#share-native");v&&(v.onclick=()=>navigator.share({title:"Y'a du peuple ?",text:o,url:n}).catch(()=>{})),i("#share-copy").onclick=async()=>{try{await navigator.clipboard.writeText(a),S("Lien copié ✅")}catch{S(n,5e3)}}}const we=new Map;function $n(e,t){const s=t==="salle"?e.status_salle:e.status_drive;let n=ee(s);t==="salle"&&!n.isLive&&!n.closed&&Ve(e)&&(n={...n,level:null,info:{
...Dt,label:"Peut-être fermée"},line:"La salle ferme souvent à 22h ou 23h"});const o=we.get(e.id)?.history?.[t],a=t==="drive"&&s?.wait&&ct[s.wait]?`<div class="service-wait"><span class="emo">🚗</span>File au drive : ${ct[s.wait].label}</div>`:"",c=o&&o.length&&!d.user?`<button type="button" class="hist-lock" data-join>🔒 Derniers signalements (${o.length}) · crée ton compte pour les voir</\
button>`:o&&o.length?`
    <details class="history">
      <summary>Derniers signalements (${o.length})</summary>
      <ul>${o.map(r=>`<li><span class="dot" style="width:9px;height:9px;border-radius:50%;background:${It(r.level).color}"></span>${b(It(r.level).label)}<span class="muted" style="margin-left:auto">${Ps(r.minutes_ago)}</span></li>`).join("")}</ul>
    </details>`:"";return`
    <div class="service">
      <div class="service-top"><span class="service-name">${t==="salle"?"En salle":"Au drive"}</span></div>
      <div class="level-badge"><span class="dot" style="background:${n.info.color}"></span>${b(n.info.label)}</div>
      <div class="service-line">${b(n.line)}</div>
      ${a}
      ${c}
    </div>`}const oi=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];let ds=null;function ri(e){const t=pe(e);return t&&(t.state==="recent"||t.state==="a_confirmer")&&!t.uncertain&&t.level?t:null}function li(e,t,s=!1){const{h:n,dow:o}=zt();if(s)return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${[30,45,70,55,35,30,40,65,80,60,40,25].map(E=>`<div class="bar bar-wait" style="height:${E}%"></div>`).join("")}</div>
        <div class="bar-labels"><span></span></div>
      </div>`;if(!t){const g=[],E=d.hours?.[e.id],R=qs(o);for(let h=11;h<=22;h++)Sa(E,R,h)!==!1&&g.push(h);if(!g.length)for(let h=11;h<=22;h++)g.push(h);const l={calme:25,modere:50,frequente:75,tres_frequente:100},y=g.map(h=>{const x=ka(h+.25,o),M=x?J[x]:Dt;return`<div class="bar${Math.floor(n)===h?" now":""}" style="height:${x?l[x]:6}%;background:${M.color}" title="${h}h : ${M.label}"></div>`}).join(
""),T=g.map(h=>`<span>${h%2===1?h+"h":""}</span>`).join("");return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${y}</div>
        <div class="bar-labels">${T}</div>
        <div class="curve-note">Courbe type des fast-foods : pas encore de données propres à ce resto.</div>
      </div>`}const a=qs(n<5?o===1?7:o-1:o),c=ds??a,r=c===a,u=Math.floor(n),f=r?ri(e):null,p=xa(t,c,d.hours?.[e.id]),v=[1,2,3,4,5,6,0].map(g=>`<button type="button" class="day-tab${g===c?" on":""}" data-day="${g}">${g===a?"Auj.":oi[g]}</button>`).join("");let m;if(!p.length)m='<div class="curve-note">Fermé ou pas assez de passage ce jour-là.</div>';else{const g=p.map(R=>{const l=r&&R.h===u;let y=_a(
R.v),T=Math.max(4,R.v||0),h=l?" now":"",x=`${R.h}h : ${y?J[y].label:"calme"} d'habitude`;l&&f&&(y=f.level,T={calme:25,modere:50,frequente:75,tres_frequente:100}[y],h+=" live",x=`Maintenant : ${J[y].label} (signalé)`);const M=y?J[y]:Dt;return`<div class="bar${h}" style="height:${T}%;background:${M.color}" title="${b(x)}"></div>`}).join(""),E=p.map((R,l)=>`<span>${R.h%3===0?R.h+"h":""}</span>`).join(
"");m=`<div class="bars">${g}</div><div class="bar-labels">${E}</div>`}return`
    <div class="curve">
      <h3>Affluence habituelle</h3>
      <div class="day-tabs">${v}</div>
      ${m}
      <div class="curve-note">${f?`<span class="live-dot"></span> Barre de l'heure actuelle : signalement en direct.`:"Notre estimation, selon le jour, l'heure, l'enseigne et le quartier. Vos signalements prennent le dessus."}</div>
    </div>`}const us=e=>e.open?e.closesSoon?"os-soon":"os-open":"os-closed";function ci(e){const t=d.hours?.[e.id],s=Te(t);if(!s)return"";const n=ht(),o=e.has_drive&&e.has_dine_in,a=new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",weekday:"long"}).format(new Date),c=Ee(e)?d.driveHours[e.id]:t,r=Rs(o||!e.has_drive?t:c),u=o?Rs(c):[],f=o&&Ve(e)?{open:!0,closesSoon:!0,label:"Peut-être fermée"}:
s,p=zt().dow%7,v=Qa(e),m=l=>dt(new Date(Date.parse(K())+(l-p+7)%7*864e5).toISOString().slice(0,10),v),_=m(p),g=r.map((l,y)=>`<li class="${l.name.toLowerCase()===a?"today":""}"><span>${l.name}${m(l.day)?' <small class="ferie">férié</small>':""}</span><span>${b(l.text)}</span>${o?`<span>${b(u[y].text)}</span>`:""}</li>`).join(""),E=o?null:me(e),R=n?`<span class="os-soon">🕒 ${_||"Jour de fête"}\
 : peut-être fermé, à vérifier</span>`:o?`<span class="hours-two"><span><b>Salle</b> <span class="${us(f)}">${b(f.label.replace("ouvre demain à","ouvre à"))}</span></span><span><b>Drive</b> <span class="${us(Oe(e,"drive"))}">${b(Oe(e,"drive").label.replace("ouvre demain à","ouvre à"))}</span></span></span>`:`<span class="${us(E)}">${b(E.label)}</span>`;return`${_&&!n?`<div class="ferie-not\
e">🗓️ ${_}, jour férié : horaires à vérifier</div>`:""}<details class="hours${o?" hours-both":""}">
    <summary>${R}</summary>
    <ul>${o?'<li class="hours-head"><span></span><span>Salle</span><span>Drive</span></li>':""}${g}</ul>
    ${o&&!Ee(e)?'<button type="button" class="hours-ask" data-ask-drive>Le drive a un autre horaire ? Dis-le-nous</button>':""}
    ${o&&Zs(e)?`<p class="hours-note">La salle peut fermer plus tôt, vers 22h ou 23h.</p><button type="button" class="hours-ask" data-ask-salle>Tu connais l'heure ? Dis-le-nous</button>`:""}
  </details>`}const je=new Map,wn=(e,t)=>`${e.id}|${t.lat.toFixed(3)}|${t.lng.toFixed(3)}`;function kn(e,t){const s=je.get(wn(e,t));return s&&s.m?s:null}async function di(e,t){const s=wn(e,t),n=je.get(s);if(!(n&&!(n.failed&&Date.now()-n.failed>6e4))){je.set(s,{});try{const o=new AbortController,a=setTimeout(()=>o.abort(),6e3),c=`https://router.project-osrm.org/route/v1/driving/${t.lng.toFixed(5)},${t.
lat.toFixed(5)};${e.lng.toFixed(5)},${e.lat.toFixed(5)}?overview=false&alternatives=false&steps=false`,r=await fetch(c,{signal:o.signal});clearTimeout(a);const u=await r.json(),f=u?.code==="Ok"&&u.routes?.[0];if(!f){je.set(s,{failed:Date.now()});return}const p={m:f.distance,min:Math.max(1,Math.round(f.duration/60))};je.set(s,p);const v=i("#route-dist"),m=i("#route-time");v&&m&&d.selectedId===e.id&&
(v.innerHTML=`<span class="emo emo-pin">📍</span>${re(p.m)}`,m.innerHTML=`<span class="emo">🚗</span>${Is(p.min)} de trajet`);const _=document.querySelector(`#cards .card[data-id="${e.id}"] .card-dist`);_&&(_.textContent=re(p.m))}catch{je.set(s,{failed:Date.now()})}}}function ui(e){const t=B();if(!t)return`<div class="route"><button type="button" class="chip chip-btn" id="btn-route-gps"><span \
class="emo emo-pin">📍</span>Voir le temps de trajet</button>${_n(e)}</div>`;const s=ge(t.lat,t.lng,e.lat,e.lng),n=s>150?kn(e,t):null,o=n||Ds(s,Fs),a=n?"":"≈ ",c=[`<span class="chip" id="route-dist"><span class="emo emo-pin">📍</span>${s>150?a+re(o.m):re(s)}</span>`];if(s>150&&(c.push(`<span class="chip" id="route-time"><span class="emo">🚗</span>${a}${Is(o.min)} de trajet</span>`),n||setTimeout(
()=>di(e,t),0)),e.has_drive){const r=e.status_drive?.wait&&ct[e.status_drive.wait];c.push(r?`<span class="chip">+ file au drive : ${r.short} voitures</span>`:`<span class="chip chip-muted">Voitures au drive : pas d'info récente</span>`)}return c.splice(s>150?2:1,0,_n(e)),`<div class="route">${c.join("")}</div>`}function _n(e){const t=`https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.
lng}&travelmode=driving`;if(!ae())return`<a class="chip chip-go" href="${t}" target="_blank" rel="noopener" id="btn-go"><span class="emo emo-flat">🧭</span>S'y rendre</a>`;const s=`https://maps.apple.com/?daddr=${e.lat},${e.lng}&dirflg=d&q=${encodeURIComponent(e.name)}`;return`<button type="button" class="chip chip-go" id="btn-go" data-apple="${b(s)}" data-google="${b(t)}"><span class="emo emo-f\
lat">🧭</span>S'y rendre</button>`}document.addEventListener("click",e=>{const t=e.target.closest("button#btn-go");t&&(t.outerHTML=`<a class="chip chip-go" href="${t.dataset.apple}" target="_blank" rel="noopener">Plans</a><a class="chip chip-go" href="${t.dataset.google}" target="_blank" rel="noopener">Google Maps</a>`)});let et=null;function pi(){return d.user||O&&!new URLSearchParams(location.
search).has("join")||(+w.get("ydp_views_noacc")||0)<3||Date.now()-(+w.get("ydp_joincard_x")||0)<3*864e5?"":`<div class="join-card" id="join-card"><button type="button" class="join-x" id="join-card-x" aria-label="Fermer">✕</button>
    <b>Tu aimes l'appli ? 🙌</b><span>Crée ton compte en 10 secondes pour signaler et gagner des points.</span>
    <button type="button" class="btn btn-primary" data-join>Créer mon compte</button></div>`}function X(e){const t=d.establishments.get(e);if(!t)return;const s=d.sheetView==="detail"&&et===e&&!i("#sheet").hidden?i("#sheet-body").scrollTop:null,n=l=>l.className+(l.closest(".service")?.querySelector(".service-name")?.textContent||""),o=s===null?[]:[...document.querySelectorAll("#sheet-body details[\
open]")].map(n),a=we.get(e)?.profile||null,c=!we.has(e),r=we.get(e)?.calmer,u=d.favorites.has(e),f=ke?.for===e?d.establishments.get(ke.from):null,p=`
    ${f?`<button type="button" class="back-link" id="btn-detail-back">‹ Retour à ${b(f.name)}</button>`:""}
    <div class="sheet-head">
      <div class="grow">
        <h2>${b(t.name)}</h2>
        <div class="sub">${b((t.address||"").replace(/\n/g,", "))}</div>
      </div>
      <button class="round-btn" id="btn-share" aria-label="Partager">${F.share}</button>
      <button class="round-btn ${u?"fav-on":""}" id="btn-fav" aria-label="${u?"Retirer des favoris":"Ajouter aux favoris"}">${F.star}</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${ci(t)}
    ${ui(t)}
    ${pi()}
    ${ja(t)}
    ${t.has_dine_in?$n(t,"salle"):""}
    ${t.has_drive?$n(t,"drive"):""}
    ${r?.label?r.id&&d.establishments.has(r.id)?`<button type="button" class="hint hint-go" id="btn-calmer"><span class="hint-grid"><span>💡</span><span>${b(r.label)}</span>${r.distance_m!=null?`<span>📍</span><small>à ${r.distance_m<1e3?r.distance_m+" m":(r.distance_m/1e3).toFixed(1).replace(".",",")+" km"}</small>`:""}</span><span class="hint-arrow">›</span></button>`:`<div class="hint">💡\
 ${b(r.label)}</div>`:""}
    ${li(t,a,c)}
    <div class="report-bar">${Ln(t)?kt(t)?'<button class="btn btn-primary" id="btn-report">Drive encore ouvert ? Je le signale</button>':'<button class="btn btn-primary btn-closed" id="btn-report" disabled>Fermé : signalement impossible</button>':`<button class="btn btn-primary" id="btn-report">J'y suis : je signale ${t.has_dine_in&&t.has_drive&&_t(t).length===1?_t(t)[0]==="drive"?"le drive":"la \
salle":"l'affluence"}</button>`}</div>
    <button type="button" class="wrong-info-link" id="btn-wrong-info">Une info est fausse sur ce resto ?</button>
  `;j("detail",p),o.length&&document.querySelectorAll("#sheet-body details").forEach(l=>{o.includes(n(l))&&(l.open=!0)}),s!==null&&(i("#sheet-body").scrollTop=s,requestAnimationFrame(ne)),et=e,i("#btn-close").onclick=C,i("#btn-report").onclick=()=>tt(e),i("#btn-wrong-info").onclick=()=>rs(e);const v=document.querySelector("#sheet-body [data-ask-drive]");v&&(v.onclick=()=>rs(e,"hours_drive"));const m=document.
querySelector("#sheet-body [data-ask-salle]");m&&(m.onclick=()=>rs(e,"hours")),document.querySelectorAll("#sheet-body [data-join]").forEach(l=>l.onclick=()=>ie("",null,"signup"));const _=i("#join-card-x");_&&(_.onclick=()=>{w.set("ydp_joincard_x",String(Date.now())),i("#join-card")?.remove()});const g=i("#btn-calmer");g&&(g.onclick=()=>Z(r.id,e));const E=i("#btn-detail-back");E&&(E.onclick=()=>{const l=ke.
from;ke=null,Z(l)});const R=document.querySelector("#btn-route-gps");R&&(R.onclick=()=>be()),document.querySelectorAll("#sheet-body .day-tab").forEach(l=>l.onclick=()=>{ds=Number(l.dataset.day),X(e)}),i("#btn-fav").onclick=()=>xn(e),i("#btn-share").onclick=()=>Qe(t),document.querySelectorAll("#sheet-body [data-ptrack]").forEach(l=>l.addEventListener("click",()=>$.partnerTrack(e,"click")))}function mi(e){
const t=Math.min(window.innerHeight*.62,640);k.flyTo({center:[e.lng,e.lat],zoom:Math.min(Math.max(k.getZoom(),13),14.5),offset:[0,-t/2],duration:900,essential:!0})}let ke=null;async function Z(e,t){const s=d.establishments.get(e);if(!s){await vt().catch(()=>{}),d.establishments.has(e)&&Z(e,t);return}!d.user&&et!==e&&w.set("ydp_views_noacc",String((+w.get("ydp_views_noacc")||0)+1)),t?ke={for:e,from:t}:
ke?.for!==e&&(ke=null),d.selectedId&&d.selectedId!==e&&d.markers.get(d.selectedId)?.el.classList.remove("selected"),d.selectedId=e,d.markers.get(e)?.el.classList.add("selected"),ds=null,et=null,Ne(e)&&$.partnerTrack(e,"view"),yt(e),mi(s),X(e);try{const[n,o,a,c,r,u]=await Promise.all([s.has_dine_in?$.serviceStatus(e,"salle"):null,s.has_drive?$.serviceStatus(e,"drive"):null,s.has_dine_in?$.history(e,
"salle"):[],s.has_drive?$.history(e,"drive"):[],s.has_dine_in?$.calmerNearby(e).catch(()=>null):null,$.popularTimes?$.popularTimes(e).catch(()=>null):null]);s.has_dine_in&&(s.status_salle=n),s.has_drive&&(s.status_drive=o),s.status_at=Date.now(),we.set(e,{history:{salle:a||[],drive:c||[]},calmer:r,profile:u}),ce(),d.sheetView==="detail"&&d.selectedId===e&&X(e)}catch(n){we.has(e)||(we.set(e,{history:{
salle:[],drive:[]},calmer:null,profile:null}),d.sheetView==="detail"&&d.selectedId===e&&X(e)),S(n.message||"Impossible de charger la fiche.")}}async function xn(e){if(!d.user){ie("Connecte-toi pour garder tes restos favoris.");return}try{const t=await $.toggleFavorite(e);t==="Ajoute aux favoris"?d.favorites.add(e):t==="Retire des favoris"&&d.favorites.delete(e),S(t==="Ajoute aux favoris"?"Ajouté a\
ux favoris ⭐":t==="Retire des favoris"?"Retiré des favoris":t),t==="Ajoute aux favoris"&&(Ts="favori"),d.sheetView==="detail"&&X(e)}catch(t){S(t.message)}}const Sn=50,fi=80;function bi(){const e=he();if(e)return Promise.resolve(e);const t=d.gps;return t?.t&&Date.now()-t.t<5e3&&t.accuracy<=Sn?Promise.resolve({lat:t.lat,lng:t.lng,accuracy:t.accuracy}):new Promise((s,n)=>{if(!navigator.geolocation){
n(new Error("Ton navigateur ne donne pas accès au GPS."));return}let o=null,a=null,c=!1;const r=(p,v)=>{c||(c=!0,clearTimeout(u),clearTimeout(f),a!==null&&navigator.geolocation.clearWatch(a),p(v))},u=setTimeout(()=>{o&&o.accuracy<=fi&&r(s,o)},5e3),f=setTimeout(()=>o?r(s,o):r(n,new Error("Le GPS met trop de temps à répondre. Réessaie dehors ou près d'une fenêtre.")),13e3);a=navigator.geolocation.
watchPosition(p=>{const v={lat:p.coords.latitude,lng:p.coords.longitude,accuracy:p.coords.accuracy};(!o||v.accuracy<=o.accuracy)&&(o=v),v.accuracy<=Sn&&r(s,o)},p=>{p.code===1?r(n,new Error("Autorise la localisation pour signaler (réglages du navigateur).")):p.code===2&&!o&&r(n,new Error("Position GPS indisponible. Active la localisation précise puis réessaie."))},{enableHighAccuracy:!0,timeout:13e3,
maximumAge:0})})}function Ln(e){const t=[e.has_dine_in&&e.status_salle,e.has_drive&&e.status_drive].filter(Boolean);return t.length&&t.every(s=>s.state==="ferme")?!0:t.some(s=>s.state&&s.state!=="ferme")?!1:me(e)?.open===!1}const vi=360,kt=e=>!!e.has_drive&&!Ee(e)&&Te(d.hours?.[e.id])?.open===!1&&Te(d.hours?.[e.id],vi)?.open===!0;function _t(e){const t=[e.has_dine_in&&"salle",e.has_drive&&"drive"].
filter(Boolean),s=t.filter(n=>Oe(e,n)?.open!==!1||n==="drive"&&kt(e));return s.length?s:t}function Tn(e){const t=B();if(!t||t.accuracy&&t.accuracy>300||t.t&&Date.now()-t.t>6e4)return null;const s=ge(t.lat,t.lng,e.lat,e.lng);return s-(t.accuracy||0)>130?s:null}function gi(e){const t=Number(e?.accuracy_m);return e?.error==="too_far"&&e.distance_m!=null?`Tu es à ${re(e.distance_m)} du resto : il fau\
t être à moins de ${e.limit_m||80} m pour signaler.`:e?.error==="location_inaccurate"&&t>500?`Ton téléphone ne donne qu'une position approximative (à ${re(t)} près). Active « Position exacte » : ${ae()?"Réglages › Confidentialité et sécurité › Service de localisation › Safari.":"Paramètres › Localisation › Autorisations des applis › Chrome."}`:e?.error==="location_inaccura\
te"?`Le GPS est encore trop imprécis${t?` (à ${Math.round(t)} m près)`:""}. Approche-toi d'une fenêtre ou sors un instant, puis réessaie.`:e?.error==="location_unavailable"||e?.error==="location_invalid"?"Position introuvable. Active la localisation précise, puis réessaie.":e?.error==="implausible_travel"?"Signalement refusé : tu étais trop loin d'ici à ton dernier signalement.":e?.error===
"not_authenticated"||e?.error==="profile_missing"?"Reconnecte-toi pour envoyer ton signalement.":e?.message||"Signalement impossible pour le moment."}let xt=null;function tt(e,t){const s=d.establishments.get(e);if(!s)return;const n=kt(s);if(Ln(s)&&!n){S("Ce restaurant est fermé en ce moment : signalement impossible.");return}if(!d.user){ie("Crée un compte (gratuit) pour signaler et gagner des poi\
nts.",()=>tt(e,t));return}const o=_t(s),a={service:o.includes(t)?t:Ve(s)?"drive":o[0],level:null,wait:null,far:!1,busy:!1};he()||qe(),N("signaler-ouvert");const c=(u="")=>{const f=Tn(s);a.far=f!==null,a.busy=!1;const p=`
      <div class="sheet-head">
        <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
        <div class="grow"><h2>Signaler</h2><div class="sub">${b(s.name)}</div></div>
      </div>
      ${u?`<div class="error-box">${b(u)}</div>`:""}
      ${a.far&&!u?`<div class="hint far-hint">📍 Tu es à <b>${re(f)}</b> de ce resto. Tu peux signaler quand tu es sur place.</div>`:""}
      ${Q?.visiteurs||Q?.signalements?`<div class="jour-signaler">${[la(),ra(),Q.visiteurs&&`${Q.hier?"Dis":"Dis-leur"} s'il y a du monde !`].filter(Boolean).join("<br>")}</div>`:""}
      ${o.length>1?`
        <div class="seg" role="tablist">
          ${o.map(g=>`<button data-service="${g}" class="${a.service===g?"on":""}">${g==="salle"?'<span class="emo emo-flat">🍔</span>En salle':'<span class="emo">🚗</span>Au drive'}</button>`).join("")}
        </div>`:""}
      <div class="label">${a.service==="drive"?"Comment ça bouge au drive ?":"Combien de monde en salle ?"}</div>
      <div class="levels">
        ${Rt.map(g=>`<button class="level-btn ${a.level===g?"on":""}" data-level="${g}" style="background:${J[g].soft}"><span class="dot" style="background:${J[g].color}"></span>${b(J[g].label)}</button>`).join("")}
      </div>
      <details class="lexique ${a.level?"picked":""}" ${a.lexOpen?"open":""}>
        <summary class="lx-title">💡 Comment choisir ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
        ${Rt.map(g=>`<div class="lx-row ${a.level===g?"on":""}"><span class="dot" style="background:${J[g].color}"></span><div><b>${b(J[g].label)}</b> ${b(hi[a.service==="drive"?"drive":"salle"][g])}</div></div>`).join("")}
      </details>
      ${a.service==="drive"?`
        <div class="label">Voitures dans la file <span class="muted">(facultatif)</span></div>
        <div class="cars">
          ${Object.entries(ct).map(([g,E])=>`<button data-wait="${g}" class="${a.wait===g?"on":""}">${E.short}<small>voitures</small></button>`).join("")}
        </div>`:""}
      ${a.far?`<button class="btn btn-primary" id="btn-send" disabled>À envoyer sur place</button>
           ${d.favorites.has(e)?"":'<button class="btn btn-ghost" id="btn-far-fav" style="margin-top:8px">⭐ Garder ce resto en favori</button>'}`:`<button class="btn btn-primary" id="btn-send" ${a.level?"":"disabled"}>Envoyer mon signalement</button>`}
      <p class="muted" style="text-align:center;margin-top:10px">Il faut être à moins de 80 m du restaurant.${he()?" <b>Position de test active.</b>":""}</p>
      ${En()}
    `,v=d.sheetView==="report"&&!u?i("#sheet-body").scrollTop:0;j("report",p),i("#sheet-body").scrollTop=v,i("#btn-back").onclick=()=>Z(e),i("#sheet-body").querySelectorAll("[data-service]").forEach(g=>g.onclick=()=>{a.service=g.dataset.service,a.wait=null,c()}),i("#sheet-body").querySelectorAll("[data-level]").forEach(g=>g.onclick=()=>{a.level=g.dataset.level,c()});const m=i("#sheet-body .lexique");
m&&(m.ontoggle=()=>{a.lexOpen=m.open}),i("#sheet-body").querySelectorAll("[data-wait]").forEach(g=>g.onclick=()=>{a.wait=a.wait===g.dataset.wait?null:g.dataset.wait,c()}),i("#btn-send").onclick=r;const _=i("#btn-far-fav");_&&(_.onclick=async()=>{_.disabled=!0,await xn(e),d.sheetView==="report"&&c()})};xt=()=>{if(d.sheetView!=="report"){xt=null;return}!a.busy&&Tn(s)!==null!==a.far&&c()};const r=async()=>{
const u=i("#btn-send");a.busy=!0,u.disabled=!0,u.textContent="Localisation en cours…";let f;try{f=await bi()}catch(m){if(/Autorise la localisation/.test(m.message)){N("signalement-refuse-position"),jt("denied");return}N("signalement-refuse-gps"),c(m.message);return}u.textContent="Envoi…";const p=setTimeout(()=>{u.textContent="Réseau lent, ça arrive…"},5e3);let v;try{v=await $.submitReport(
{establishmentId:e,service:a.service,level:a.level,wait:a.wait,...f})}catch(m){clearTimeout(p),c(m.message);return}if(clearTimeout(p),!v?.ok){N(`signalement-refuse-${v?.error||"autre"}`),c(gi(v));return}N("signalement-envoye"),Ts="signalement",$i(e,v,a.service)};c()}const En=()=>`<details class="lexique points-regle">
  <summary class="lx-title">⭐ Combien de points ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
  <p><b>Dans un même resto, chaque jour :</b></p>
  ${[["+10","ton 1er signalement"],["+5","ton 2e, par exemple le drive après la salle"],["+1","pour chacun des 4 suivants dans ce resto, puis 0 jusqu'au lendemain"],["+3","en bonus si un autre joueur confirme ton signalement"]].map(([e,t])=>`<div class="lx-row"><b class="pr-n">${e}</b><div>${t}</div></div>`).join("")}
  <p><b>Tu changes de resto ?</b> Ça repart à +10. À partir du 4e resto de la journée, chaque signalement rapporte 1 point.</p>
  <p>Attends 30 min avant de signaler à nouveau la même salle ou le même drive.</p>
</details>`,hi={salle:{calme:": on entre et on commande tout de suite, la salle est presque vide.",modere:": quelques bornes encore libres pour commander sans attendre, on trouve une table sans problème.",frequente:": toutes les bornes sont prises, tu attends ton tour, il reste peu de tables.",tres_frequente:": salle pleine, longue attente aux bornes, pas mal de gens attendent leur commande au co\
mptoir."},drive:{calme:": pas de voiture devant toi, tu commandes direct.",modere:": 2 ou 3 voitures devant toi, mais ça avance bien.",frequente:": une bonne file de voitures, il faut patienter un moment.",tres_frequente:": la file déborde sur le parking ou la route, longue attente."}},yi={v1:"Premier signalement",v10:"5 signalements",v50:"10 signalements",v100:"25 signalements",v250:"50 signale\
ments",v500:"100 signalements",drive10:"Éclaireur du drive",explorer:"Explorateur",explorer10:"Gastronome",explorer15:"Cartographe",explorer20:"Habitué du drive",resto20:"Fin gourmet",explorer30:"Passeport gourmand",tour_zone:"Tour de la zone",tour_zone6:"Baroudeur",tour_zone10:"Voyageur international",testeur:"Pionnier",ref1:"Parrain",ref10:"Ambassadeur",ref30:"Légende du bouche-à-oreille",coup_de_feu:"\
Sentinelle",regulier:"Régulier",regulier8:"Fidèle",regulier12:"Inarrêtable",fiable:"Fiable",oeil_lynx:"Œil de lynx"};function $i(e,t,s){const n=d.establishments.get(e),o=t.window_pos===1&&n&&_t(n).find(f=>f!==s)||null,a=_e(),c=`
    <div class="result">
      <div style="font-size:42px">🙌</div>
      <h2 style="margin:6px 0">Merci, c'est envoyé !</h2>
      <div class="big">${t.points>0?`+${t.points} point${t.points>1?"s":""}`:"Merci !"}</div>
      ${t.confirm_bonus>0?`<div class="res-bonus">✅ Confirmé par un autre joueur : +${t.confirm_bonus} pts bonus (pour vous deux)</div>`:""}
      <p>${t.reduced?"Déjà 3 restos aujourd'hui : les suivants rapportent 1 point. Reviens demain pour le plein de points !":t.capped?"Tu es là depuis un moment : ton info compte toujours, mais plus de points ici aujourd'hui.":t.window_pos>2?"Merci pour la mise à jour, ton info reste fraîche pour les prochains clients.":"Ton info aide les prochains clients à éviter la foule."}</p>
    </div>
    ${o?`<button class="btn btn-primary" id="btn-result-other" style="margin-bottom:8px">${o==="drive"?"🚗 Et au drive ?":"🍔 Et en salle ?"}${t.reduced?"":" +5 points"}</button>`:""}
    <button class="btn ${o?"btn-ghost":"btn-primary"}" id="btn-result-share">${F.share}Inviter un ami</button>
    ${a?`<a class="btn btn-ghost" data-outside href="${b(ps("connexion"))}" style="margin-top:8px">Retrouver l'appli dans ${Mn()}</a><p class="outside-help" hidden>${ms()}</p>`:""}
    ${ls()?'<button class="btn btn-ghost" id="btn-result-install" style="margin-top:8px">📲 Ajouter un raccourci sur mon téléphone</button>':""}
    <button class="btn btn-dark" id="btn-done" style="margin-top:8px">Voir la fiche</button>
  `;j("result",c),i("#btn-done").onclick=()=>Z(e),i("#btn-result-share").onclick=()=>Qe();const r=i("#btn-result-other");r&&(r.onclick=()=>tt(e,o)),fs();const u=i("#btn-result-install");u&&(u.onclick=cs),xe(),wi(e)}async function wi(e){const t=d.establishments.get(e);try{t.has_dine_in&&(t.status_salle=await $.serviceStatus(e,"salle")),t.has_drive&&(t.status_drive=await $.serviceStatus(e,"drive")),
t.status_at=Date.now(),ce(),de()}catch{}}const Pe=e=>(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[-'’]/g," ").replace(/\s+/g," ").trim();function An(){j("search",`
    <div class="sheet-head">
      <div class="grow"><h2>Rechercher</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <label class="search-input">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-q" type="search" placeholder="Enseigne, ville, adresse…" autocomplete="off" enterkeyhint="search">
    </label>
    <ul class="list" id="search-results"></ul>
  `),i("#btn-close").onclick=C;const e=i("#search-q");setTimeout(()=>e.focus(),80);let t;e.addEventListener("input",()=>{clearTimeout(t),t=setTimeout(async()=>{const s=e.value.trim(),n=i("#search-results");if(s.length<2){n.innerHTML="";return}const o=B(),a=Pe(s),c=new Map;for(const p of d.establishments.values()){const v=Pe(p.city);if(!v.includes(a))continue;const m=v;c.has(m)||c.set(m,{name:p.city,
list:[]}),c.get(m).list.push(p)}const r=[...c.values()].sort((p,v)=>(Pe(p.name).startsWith(a)?0:1)-(Pe(v.name).startsWith(a)?0:1)||v.list.length-p.list.length).slice(0,4),u=r.map((p,v)=>`<li data-city="${v}" style="cursor:pointer">
            <span class="badge-ico" style="background:#E6F7F5">📍</span>
            <div class="grow"><div class="t">${b(p.name)}</div><div class="s">${p.list.length} resto${p.list.length>1?"s":""} · voir sur la carte</div></div>
          </li>`).join(""),f=()=>n.querySelectorAll("li[data-city]").forEach(p=>p.onclick=()=>{const v=r[+p.dataset.city],m=new maplibregl.LngLatBounds;v.list.forEach(_=>m.extend([_.lng,_.lat])),C(),k.fitBounds(m,{padding:{top:90,bottom:200,left:40,right:40},maxZoom:14.5,duration:1200})});n.innerHTML=u,f();try{const p=await $.search(s,o?.lat??null,o?.lng??null);if(e.value.trim()!==s)return;if(!p?.
length){n.innerHTML=u||'<li class="muted">Aucun restaurant trouvé.</li>',f();return}p.sort((v,m)=>(Pe(v.city).includes(a)?0:1)-(Pe(m.city).includes(a)?0:1)),n.innerHTML=u+p.map(v=>{const m=ee(pe(v));return`<li data-id="${v.id}" style="cursor:pointer">
            <span class="badge-ico" style="background:${m.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${m.info.color}"></span></span>
            <div class="grow"><div class="t">${b(v.name)}</div><div class="s">${b(v.city)}${v.distance_m!=null?" · "+re(v.distance_m):""} · ${b(m.info.label)}</div></div>
          </li>`}).join(""),f(),n.querySelectorAll("li[data-id]").forEach(v=>v.onclick=()=>{Z(v.dataset.id)})}catch(p){n.innerHTML=`<li class="muted">${b(p.message)}</li>`}},250)})}i("#btn-search").addEventListener("click",An),i("#btn-filter").addEventListener("click",Ha),Ut();let St=null;function ie(e="",t=null,s=null){if(t&&(St=t),d.user){V();return}Y(e,s||(w.get("ydp_known_account")?"login":"si\
gnup"))}const N=e=>{try{window.ydpEvent?.(e)}catch{}};i("#btn-account").addEventListener("click",()=>ie());function _e(){const e=navigator.userAgent;return/FBAN|FBAV|FB_IAB|FBIOS/.test(e)?"Facebook":/Instagram/.test(e)?"Instagram":/musical_ly|BytedanceWebview|TikTok/i.test(e)?"TikTok":/Snapchat/i.test(e)?"Snapchat":""}function Mn(){return ae()?"Safari":"Chrome"}function ps(e){const t=w.get(fe),s=`${location.
host}${location.pathname.replace(/[^/]*$/,"")}?${e}${t?`&p=${t}`:""}`;return ae()?/Instagram/.test(navigator.userAgent)?`instagram://extbrowser/?url=${encodeURIComponent(`https://${s}`)}`:`x-safari-https://${s}`:`intent://${s}#Intent;scheme=https;package=com.android.chrome;end`}function ms(){return`Rien ne s'ouvre ? Touche <b>⋯</b> ou <b>⋮</b> dans la barre de ${_e()}, puis <b>Ouvrir dans le n\
avigateur</b>.`}function fs(){document.querySelectorAll("[data-outside]").forEach(e=>{e.onclick=()=>{N("ouvrir-navigateur");const t=e.parentElement.querySelector(".outside-help");t&&setTimeout(()=>{document.hidden||(t.hidden=!1)},1500)}})}function Cn(e){const t=Mn(),s=_e(),n=e==="gps"&&d.selectedId?`r=${d.selectedId}`:"connexion";j("outside",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="gps"?`Ouvre l'appli dans ${t}`:`Bienvenue ${b(d.profile?.pseudo||"")} 🎉`}</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <p class="outside-txt">${e==="gps"?`${s} bloque souvent la position, et il la faut pour signaler. Dans ${t}, ça marche.`:`Ton compte est prêt. Pour retrouver l'appli quand tu seras au fast-food, ouvre-la dans <b>${t}</b> et connecte-toi avec le même e-mail et le même mot de passe.`}</p>
    <a class="btn btn-primary" data-outside href="${b(ps(n))}">Ouvrir dans ${t}</a>
    <p class="outside-help" hidden>${ms()}</p>
    <button class="btn btn-ghost" id="outside-stay" style="margin-top:8px">${e==="gps"?"Réessayer ici":"Rester ici pour l'instant"}</button>`),fs(),i("#btn-close").onclick=C,i("#outside-stay").onclick=()=>{C(),e==="gps"&&be()}}function Y(e="",t="login",s=""){t==="signup"&&!s&&N("inscription-ouverte");const n=s?i("#auth-form"):null,o=n?{pseudo:n.pseudo?.value,email:n.email?.value,password:n.password?.
value,kept:n.dataset.kept}:null,a=_e(),c=a||new URLSearchParams(location.search).has("inscription");j("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>${t==="login"?"Connexion":"Créer un compte"}</h2>
      ${e?`<div class="sub">${b(e)}</div>`:""}</div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${t==="signup"&&!c?`<ul class="benefits">
      <li>📍 Signale l'affluence en 2 secondes</li>
      <li>🏅 Gagne des points et des badges</li>
      <li>⭐ Garde tes restos favoris</li>
      <li>🏆 Grimpe au classement</li>
    </ul>`:""}
    ${s?`<div class="error-box">${b(s)}</div>`:""}
    ${a?`<div class="social-auth">
      <a class="btn btn-social" data-outside href="${b(ps(t==="login"?"connexion":"inscription"))}">${ae()?"Ouvrir dans Safari":`${F.google}Continuer avec Google`}</a>
      <p class="outside-sub">${ae()?`Conseillé : tu retrouveras l'appli plus facilement que dans ${a}.`:`S'ouvre dans Chrome : Google ne marche pas dans ${a}.`}</p>
      <p class="outside-help" hidden>${ms()}</p>
    </div>
    <div class="or-sep"><span>ou ici, avec ton e-mail</span></div>`:`<div class="social-auth">
      <div id="gis-btn" class="gis-btn"></div>
      <button type="button" class="btn btn-social" id="auth-google">${F.google}Continuer avec Google</button>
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
  `),i("#btn-close").onclick=()=>{St=null,C()},fs(),i("#auth-switch").onclick=()=>{const p=i("#auth-form").email.value;Y(e,t==="login"?"signup":"login"),i("#auth-form").email.value=p},i("#pw-eye").onclick=p=>{p.preventDefault();const v=i("#auth-form").password,m=v.type==="password";v.type=m?"text":"password",i("#pw-eye").textContent=m?"Cacher":"Voir",i("#pw-eye").setAttribute("aria-label",m?"Cache\
r le mot de passe":"Afficher le mot de passe")};const r=i("#auth-google");r&&(r.onclick=async()=>{try{await $.signInWithGoogle()}catch(p){Y(e,t,p.message)}});const u=i("#auth-forgot");u&&(u.onclick=()=>vs(e,String(new FormData(i("#auth-form")).get("email")||"").trim())),xi(e,t);const f=i("#auth-form");if(o){for(const p of["pseudo","email","password"])f[p]&&o[p]&&(f[p].value=o[p]);o.kept&&(f.dataset.
kept=o.kept)}i("#auth-form").onsubmit=async p=>{p.preventDefault();const v=new FormData(p.target),m=String(v.get("email")||"").trim(),_=String(v.get("password")||""),g=String(v.get("pseudo")||"").trim();if(!m||!_){Y(e,t,"Renseigne ton e-mail et ton mot de passe.");return}if(t==="signup"&&(g.length<3||g.length>20)){Y(e,t,"Le pseudo doit faire de 3 à 20 caractères.");return}if(t==="signup"&&!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.
test(_)){Y(e,t,"Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.");return}const E=t==="signup"&&m!==p.target.dataset.kept?zs(m):"";if(i("#mail-hint")?.remove(),E){const l=p.target;l.email.closest(".field").insertAdjacentHTML("afterend",`<div class="mail-hint" id="mail-hint" role="alert">Tu voulais dire <b>${b(E)}</b> ?
        <div><button type="button" class="btn btn-primary" id="mail-yes">Oui, corriger</button><button type="button" class="btn btn-ghost" id="mail-no">Non, garder</button></div></div>`),i("#mail-yes").onclick=()=>{l.email.value=E,l.requestSubmit?l.requestSubmit():i("#auth-submit").click()},i("#mail-no").onclick=()=>{l.dataset.kept=m,l.requestSubmit?l.requestSubmit():i("#auth-submit").click()},i("\
#mail-hint").scrollIntoView({block:"center",behavior:"smooth"});return}const R=i("#auth-submit");R.disabled=!0,R.textContent="Un instant…";try{if(t==="login"){const l=zs(m);await $.signIn(m,_).catch(async y=>{if(!l||!/incorrect/.test(y.message))throw y;await $.signIn(l,_).catch(()=>{throw y})})}else{if((await $.signUp(m,_,g)).needsConfirmation){j("auth",'<div class="result"><div style="font-size\
:40px">📬</div><h2>Vérifie tes e-mails</h2><p>Clique sur le lien reçu pour activer ton compte, puis reviens te connecter.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>'),i("#btn-ok").onclick=()=>Y("","login");return}st=g}}catch(l){if(t==="signup"&&/existe déjà/.test(l.message)){try{await $.signIn(m,_);return}catch{}Y(e,"login","Tu as déjà un compte avec cet e-mail : entre ton\
 mot de passe."),i("#auth-form").password.value="";return}Y(e,t,l.message)}}}let bs=null;function ki(){return window.google?.accounts?.id?Promise.resolve():(bs||(bs=new Promise((e,t)=>{const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client",s.async=!0,s.onload=e,s.onerror=t,document.head.appendChild(s)})),bs)}async function _i(e){const t=await crypto.subtle.digest("\
SHA-256",new TextEncoder().encode(e));return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("")}async function xi(e,t){if(!(O||!Cs||!document.querySelector("#gis-btn")))try{await ki();const n=crypto.randomUUID()+crypto.randomUUID(),o=await _i(n);google.accounts.id.initialize({client_id:Cs,nonce:o,use_fedcm_for_button:!0,callback:async c=>{try{await $.signInWithGoogleToken(c.credential,
n)}catch(r){Y(e,t,r.message)}}});const a=document.querySelector("#gis-btn");if(!a)return;google.accounts.id.renderButton(a,{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:"fr",width:Math.min(400,Math.max(220,a.clientWidth||320))}),document.querySelector("#auth-google")?.setAttribute("hidden",""),a.classList.add("ready")}catch{}}function vs(e="",t="",s=""){j("auth",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Mot de passe oublié</h2><div class="sub">Indique ton e-mail : tu reçois un lien pour choisir un nouveau mot de passe.</div></div>
    </div>
    ${s?`<div class="error-box">${b(s)}</div>`:""}
    <form id="forgot-form" novalidate>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${b(t)}" required></label>
      <button class="btn btn-primary" type="submit" id="forgot-submit">Recevoir le lien</button>
    </form>`),i("#btn-back").onclick=()=>Y(e),i("#forgot-form").onsubmit=async n=>{n.preventDefault();const o=String(new FormData(n.target).get("email")||"").trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o)){vs(e,o,"Adresse e-mail invalide.");return}const a=i("#forgot-submit");a.disabled=!0,a.textContent="Envoi…";try{await $.sendPasswordReset(o),j("auth",`<div class="result"><div style="font-size\
:40px">📬</div><h2>Regarde tes e-mails</h2><p>Si un compte existe avec <strong>${b(o)}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de passe. Pense à regarder dans les spams.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=()=>Y(e)}catch(c){vs(e,o,c.message)}}}let Fn=!1;function gs(e=""){Fn=!0,j("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>Nouveau mot de passe</h2><div class="sub">Choisis ton nouveau mot de passe.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${e?`<div class="error-box">${b(e)}</div>`:""}
    <form id="newpw-form" novalidate>
      <label class="field"><span>Nouveau mot de passe (8 caractères minimum, avec lettres et chiffres)</span><input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="btn btn-primary" type="submit" id="newpw-submit">Enregistrer</button>
    </form>`),i("#btn-close").onclick=C,i("#newpw-form").onsubmit=async t=>{t.preventDefault();const s=String(new FormData(t.target).get("password")||"");if(!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(s)){gs("8 caractères minimum, avec au moins une lettre et un chiffre.");return}const n=i("#newpw-submit");n.disabled=!0,n.textContent="Un instant…";try{await $.updatePassword(s),j("auth",`<div class=\
"result"><div style="font-size:40px">✅</div><h2>Mot de passe changé</h2><p>C'est fait, tu es connecté.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=C}catch(o){gs(o.message)}}}const jn=()=>{Fn||gs()},Si=e=>/^Membre[0-9A-F]{6,}$/i.test(e||"");function Li(){j("pseudo",`
    <div class="sheet-head"><div class="grow"><h2>Choisis ton pseudo</h2><div class="sub">Il s'affiche dans le classement. Tu pourras le changer plus tard.</div></div></div>
    <form id="first-pseudo" novalidate>
      <label class="field"><span>Pseudo (3 à 20 caractères)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p style="text-align:center;margin:12px 0 0"><button class="link-btn" id="pseudo-later">Plus tard</button></p>`),i("#pseudo-later").onclick=C,i("#first-pseudo").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim(),s=await $.changePseudo(t).catch(n=>n.message);s==="ok"?(await xe(),C(),S(`Bienvenue ${t} 👋`)):S(s==="Pseudo deja pris"?"Ce pseudo \
est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}const fe="ydp_ref";{const e=new URLSearchParams(location.search).get("p");e&&/^[A-Za-z0-9]{4,12}$/.test(e)&&w.set(fe,e.toUpperCase())}async function Ti(){const e=w.get(fe);if(!(!e||!d.user)){if(d.profile?.ref_code===e){w.set(fe,null);return}if(d.profile&&!d.profile.can_set_referrer){w.
set(fe,null);return}try{const t=await $.setReferrer(e);w.set(fe,null),t?.ok&&(S(`Parrainé par ${t.parrain} 🎉 Ton 1er signalement vous rapporte des points à tous les deux.`,5e3),xe())}catch{}}}let st=null;async function xe(){if(!d.user){d.profile=null;return}try{d.profile=await $.myProfile()}catch{}Ei()}const Se=[];function Ei(){const e=d.user?.id,t=d.profile?.badges;if(!e||!Array.isArray(t))return;
const s=`ydp_seen_badges_${e}`,n=w.get(s);if(n==null){w.set(s,JSON.stringify(t));return}let o;try{o=JSON.parse(n)||[]}catch{o=[]}const a=t.filter(r=>!o.includes(r)&&!Se.includes(r));if(!a.length)return;w.set(s,JSON.stringify([...new Set([...o,...a])]));const c=!Se.length;Se.push(...a),c&&setTimeout(Pn,700)}function Pn(){const e=Se[0];if(!e)return;const t=Se.length-1,s=document.createElement("div");
s.className="badge-pop",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Nouveau badge">
      <div class="bp-rays"></div>
      <div class="bp-confetti">${Array.from({length:18},(o,a)=>`<i style="--i:${a}"></i>`).join("")}</div>
      <div class="bp-kicker">Nouveau badge débloqué !</div>
      <div class="bp-img">${Tt(e)}</div>
      <div class="bp-name">${b(yi[e]||e)}</div>
      <div class="bp-sub">Retrouve-le dans Profil › Badges.</div>
      <button type="button" class="btn btn-primary bp-btn">${t?`Suivant (encore ${t})`:"Super !"}</button>
    </div>`,document.body.appendChild(s);try{navigator.vibrate?.([60,40,120])}catch{}requestAnimationFrame(()=>s.classList.add("show"));const n=()=>{s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>{s.remove(),Se.shift(),Se.length&&Pn()},260)};i(".bp-btn",s).onclick=n,s.onclick=o=>{o.target===s&&n()}}function Ai(e){const t=e.is_active?e.earned?"✅ Tu as ce badge":e.current_value==
null?"Attribué le 1er du mois":`Pas encore gagné : ${e.current_value} / ${e.target_value}`:"Bientôt disponible",s=document.createElement("div");s.className="badge-pop voir-badge",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Badge ${b(e.name)}">
      <div class="bp-img">${Tt(e.code)}</div>
      <div class="bp-name">${b(e.name)}</div>
      <div class="bp-sub">${b(e.description)}<br><b>${t}</b></div>
      <button type="button" class="btn btn-primary bp-btn">Fermer</button>
    </div>`,document.body.appendChild(s);const n=i(".badge-img",s);(n?n.decode().catch(()=>{}):Promise.resolve()).then(()=>requestAnimationFrame(()=>s.classList.add("show"))),s.onclick=o=>{o.target!==s&&!o.target.closest(".bp-btn")||(s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>s.remove(),260))}}async function Mi(){if(d.favorites.clear(),!!d.user)try{(await $.myFavorites()||[]).
forEach(e=>d.favorites.add(e.id))}catch{}}const P={badges:null,rank:{},podium:null,fav:null};let Lt=0;const Ci=[];let qn=!1;function Fi(){if(qn)return;qn=!0;const e=new Set([...[1,2,3].map(t=>`icons/podium/${t}.webp?v=346`),...[...Nn].map(t=>`icons/badges/${t}.webp?v=346`)]);H.load().then(t=>{(t||[]).forEach(s=>{/\.(webp|png|svg)$/.test(s.value||"")&&e.add(`${s.value}?v=346`)})}).catch(()=>{}).finally(
()=>{const t=()=>e.forEach(s=>{const n=new Image;n.decoding="async",n.src=s,n.decode?.().catch(()=>{}),Ci.push(n)});(window.requestIdleCallback||(s=>setTimeout(s,300)))(t)})}function Rn(){d.user&&(Fi(),$.badgesProgress().then(e=>{P.badges=e||[]}).catch(()=>{}),$.ranking("month",null).then(e=>{P.rank.month=e||[]}).catch(()=>{}),$.lastMonthPodium().then(e=>{P.podium=e||[]}).catch(()=>{}),$.myFavorites().
then(e=>{P.fav=e||[]}).catch(()=>{}))}async function V(e="profil",t={}){const s=++Lt;if(H.list.length||await H.load(),!d.profile)await xe();else if(!t.fresh){const u=JSON.stringify(d.profile);xe().then(()=>{s===Lt&&JSON.stringify(d.profile)!==u&&d.sheetView==="account"&&!i("#sheet").hidden&&e==="profil"&&V(e,{fresh:!0})})}!t.fresh&&e==="profil"&&Rn();const n=d.profile||{pseudo:"…",points:0,level_name:"",
next_level_at:null},o=n.next_level_at?Math.min(100,Math.round(n.points/n.next_level_at*100)):100;j("account",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="reglages"?"Réglages":"Mon compte"}</h2></div>
      ${Ht()?'<button class="round-btn" id="btn-test" aria-label="Outils du fondateur">🧪</button>':""}
      <button class="round-btn" id="btn-custom" aria-label="Personnaliser mon image et mon ruban">🎨</button>
      <button class="round-btn ${e==="reglages"?"on":""}" id="btn-settings" aria-label="Réglages">⚙️</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <div class="tabs" role="tablist">
      ${[["profil","Mon profil"],["badges","Badges"],["classement","Classement"],["favoris","Favoris"]].map(([u,f])=>`<button data-tab="${u}" class="${e===u?"on":""}">${f}</button>`).join("")}
    </div>
    ${e==="profil"?`
    <div class="profile-card">
      <div class="profile-head">
        <button class="avatar" id="btn-avatar" aria-label="Personnaliser mon profil">${H.avatar(n.avatar)||b((n.pseudo||"?").slice(0,1).toUpperCase())}</button>
        ${H.ribbon(n.banner,n.pseudo)}
        <div class="lvl">Niveau ${n.level??1} · ${b(n.level_name)}</div>
        ${n.member_since?`<div class="since">Membre depuis ${In(n.member_since)}</div>`:""}
      </div>
      <div class="progress"><div style="width:${o}%"></div></div>
      <small>${n.points} points${n.next_level_at?` · encore ${n.next_level_at-n.points} pour le niveau suivant`:" · niveau maximum 🎉"}</small>
      <div class="stats">
        <div><strong>${n.reports_total??0}</strong><span>signalements</span></div>
        <div><strong>${n.restos_total??0}</strong><span>restos</span></div>
        <div><strong>${(n.badges||[]).length}</strong><span>badges</span></div>
      </div>
      ${n.top_resto?`<div class="top-resto"><span class="star">⭐</span><div>Ton resto le plus signalé :<br><strong>${b(n.top_resto)}</strong></div></div>`:""}
      ${n.is_admin?zn():""}${Bn(n.champions)}
    </div>
    ${En()}
    <div class="referral">
      <div class="ref-head">
        <img class="ref-ico" src="icons/badges/ref1.webp?v=346" alt="">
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
  `),i("#btn-close").onclick=C,e==="profil"&&setTimeout(ea,900),i("#btn-settings").onclick=()=>V(e==="reglages"?"profil":"reglages");const a=(u,f)=>{const p=document.querySelector(u);p&&(p.onclick=f)};a("#btn-custom",()=>Dn()),a("#btn-test",()=>Wn()),a("#btn-avatar",()=>Dn()),a("#btn-refer",()=>Qe()),a("#ref-i",()=>{const u=i("#ref-bubble"),f=i("#ref-i");u.hidden=!u.hidden,f.setAttribute("aria-exp\
anded",String(!u.hidden)),f.classList.toggle("on",!u.hidden)});const c=document.querySelector("#ref-form");c&&(c.onsubmit=async u=>{u.preventDefault();const f=String(new FormData(c).get("code")||"").trim();if(!f)return;const p=await $.setReferrer(f).catch(v=>({ok:!1,message:v.message}));p?.ok?(S(`Parrainé par ${p.parrain} 🎉`),V(e)):S(p?.message||"Code refusé.")}),i("#sheet-body").querySelectorAll(
"[data-tab]").forEach(u=>u.onclick=()=>V(u.dataset.tab));const r=i("#tab-body");try{if(e==="badges"){r.onclick=p=>{const v=p.target.closest("li")?.querySelector("[data-voir]")?.dataset.voir,m=v&&P.badges?.find(_=>_.code===v);m&&Ai(m)},P.badges&&(r.innerHTML=On(P.badges));const u=await $.badgesProgress()||[],f=JSON.stringify(u)!==JSON.stringify(P.badges);if(P.badges=u,s===Lt&&(f||!r.innerHTML.trim()||
r.querySelector(".spinner"))){const p=i("#sheet-body")?.scrollTop;r.innerHTML=On(u),p!=null&&(i("#sheet-body").scrollTop=p)}}if(e==="classement"){await Vn(r);return}if(e==="favoris"){P.fav&&(r.innerHTML=await Un(!0),Gn(r));const u=JSON.stringify(P.fav),f=await Un();s===Lt&&JSON.stringify(P.fav)!==u&&(r.innerHTML=f,Gn(r))}if(e==="reglages"){const u=await $.myRestaurant().catch(()=>null);r.innerHTML=
Ii(u),zi(r,u)}}catch(u){r.innerHTML=`<p class="muted">${b(u.message)}</p>`}}function ji(){try{const e=getComputedStyle(document.body).fontFamily,t=document.createElement("canvas").getContext("2d");t.font=`900 100px ${e}`;const s=t.measureText("HBFE"),n=s.fontBoundingBoxAscent,o=s.fontBoundingBoxDescent,a=s.actualBoundingBoxAscent;if(!(n>0&&o>=0&&a>0))return;const c=-((n-o)/2-a/2)/100;Math.abs(c)<.4&&
document.documentElement.style.setProperty("--ink-dy",c.toFixed(3)+"em")}catch{}}ji();const H={list:[],async load(){return this.list.length||(this.list=await $.customizations()||[]),this.list},find(e,t){return this.list.find(s=>s.kind===e&&s.code===t)},img(e,t=""){return/\.(webp|png|svg)$/.test(e||"")?`<img src="${e}?v=346" alt="" class="${t}">`:e||""},bg(e){return/\.(webp|png|svg)$/.test(e||"")?`\
url(${e}?v=346) center/cover`:e},avatar(e){return this.img(this.find("avatar",e)?.value,"avatar-img"+(String(e).startsWith("badge_")?" is-badge":""))},RIB:{ruban_ciel:["39.3%","#1c4e7f"],ruban_bonbon:["41.7%","#7a1f55"],ruban_rouge_simple:["39.8%","#6a0505"],ruban_orange:["39.8%","#7a3a00"],ruban_violet:["40.4%","#3d1466"],ruban_laurier:["40.4%","#1e5a4c"],ruban_nuit:["39.5%","#04203f"],ruban_vache:[
"39.3%","#5a3418"],ruban_damier:["40.0%","#111111"],ruban_flammes:["40.1%","#4a0a05"],ruban_vert:["48%","#1f5a0f",.86],ruban_engrenage:["50.5%","#064450",.86],ruban_coeur:["52%","#7d0f45",.86],ruban_fleurs:["50.5%","#245c0b",.86],ruban_flocon:["48%","#0b3a7a",.86],ruban_etoile_violet:["46.5%","#3a0b5c",.86],ruban_etoile_or:["49%","#6e3300",.86],ruban_diamant:["48%","#0a2f6e",.86],ruban_flamme_violet:[
"55%","#2e0a52",.86],ruban_couronne:["61.5%","#5a0606",.86],ruban_fondateur:["58%","#04203f",.9]},ribbon(e,t){const s=this.find("banner",e)||this.list.find(c=>c.kind==="banner"),[n,o,a=1]=this.RIB[s?.code]||["46%","#0B1F3A"];return`<div class="ribbon${a<1?" big":""}" style="--ty:${n};--tc:${o};--fs:${a};--n:${Math.max(8,[...String(t||"")].length)}">${s?`<img src="${s.value}?v=346" alt="">`:""}<spa\
n>${b(t||"")}</span></div>`}};async function Dn(){await H.load();const e=d.profile||{},t=e.level||1,s=new Set((e.badges||[]).map(r=>typeof r=="string"?r:r.code)),n=r=>{const u=!!e.is_admin,f=!u&&r.requires_badge&&!s.has(r.requires_badge),p=!u&&(t<r.min_level||f),v=(r.kind==="avatar"?e.avatar:e.banner)===r.code,m=r.kind==="avatar"?`<span class="cz-emoji">${H.img(r.value,"cz-img")}</span>`:`<span cl\
ass="cz-ribbon"><img src="${r.value}?v=346" alt=""></span>`,_=r.requires_badge?f?"🔒":"✅":`${p?"🔒 ":""}Niv. ${r.min_level}`;return`<button type="button" class="cz ${v?"on":""} ${p?"locked":""}" data-kind="${r.kind}" data-code="${r.code}" ${p?"disabled":""}>
      ${m}<span class="cz-lock">${b(_)}</span></button>`},o=r=>e.is_admin||r.requires_badge!=="fondateur"&&(r.requires_badge!=="testeur"||s.has("testeur")),a=H.list.filter(o).filter(r=>r.kind==="avatar"&&!r.requires_badge),c=H.list.filter(o).filter(r=>r.kind==="avatar"&&r.requires_badge).sort((r,u)=>s.has(u.requires_badge)-s.has(r.requires_badge));j("custom",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Personnaliser mon profil</h2><div class="sub">Niveau ${t} · rubans et images se débloquent en montant de niveau, et avec tes badges.</div></div>
    </div>
    <div class="section-title">Ruban (porte ton pseudo)</div>
    <div class="cz-grid banners">${H.list.filter(o).filter(r=>r.kind==="banner").map(n).join("")}</div>
    <div class="section-title">Image de profil</div>
    <div class="cz-grid avatars">${a.map(n).join("")}</div>
    ${c.length?`<div class="section-title">Mes badges en image de profil</div>
    <p class="muted" style="font-size:12.5px;margin:-4px 0 8px">Chaque badge gagné peut devenir ton image de profil.</p>
    <div class="cz-grid avatars">${c.map(n).join("")}</div>`:""}`),i("#btn-back").onclick=()=>V("profil"),i("#sheet-body").querySelectorAll(".cz:not(.locked)").forEach(r=>r.onclick=async()=>{const u=[...i("#sheet-body").querySelectorAll(`.cz[data-kind="${r.dataset.kind}"]`)],f=u.find(v=>v.classList.contains("on"));if(f===r)return;u.forEach(v=>v.classList.toggle("on",v===r));const p=await $.setCustomization(
r.dataset.kind,r.dataset.code).catch(v=>({ok:!1,message:v.message}));if(!p?.ok){u.forEach(v=>v.classList.toggle("on",v===f)),S(p?.message||"Impossible pour le moment.");return}await xe()})}const hs=e=>/^[ao]/.test(e)?`d'${e}`:`de ${e}`,In=e=>new Date(e).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});async function ys(e,t){await H.load(),j("public",'<div class="spinner"></div>');const s=await $.
publicProfile(e).catch(()=>null);if(!s){S("Profil introuvable."),t();return}j("public",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Profil</h2></div>
    </div>
    <div class="profile-card">
      <div class="profile-head">
        <span class="avatar">${H.avatar(s.avatar)}</span>
        ${H.ribbon(s.banner,s.pseudo)}
        <div class="lvl">Niveau ${s.level} · ${b(s.level_name)}</div>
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
    ${s.badges.length?`<div class="pub-badges">${s.badges.map(n=>`<span class="pub-badge">${Tt(n.code)} ${b(n.name)}</span>`).join("")}</div>`:'<p class="muted">Pas encore de badge.</p>'}`),i("#btn-back").onclick=t}function zn(){return`<div class="champs"><div class="champ"><span class="cup">👑</span><div><strong>Fondateur</strong> de Y'a du peuple ?<small>Hors classement</small></div></div></div>`}
function Bn(e){if(!e||!e.length)return"";const t=s=>new Date(`${s}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return`<div class="champs">${e.slice(0,6).map(s=>`<div class="champ"><span class="cup">🏙️</span><div>Champion de <strong>${b(s.city)}</strong><small>${t(s.month)}</small></div></div>`).join("")}${e.length>6?`<div class="champ-more">+ ${e.length-6} autre${e.length-
6>1?"s":""}</div>`:""}</div>`}const Hn=[["Fondateur","Fondateur"],["Spécial","Spécial"],["Classement","Classement du mois"],["Volume","Signalements"],["Variété","Exploration"],["Parrainage","Parrainage"],["Moments","Moments"],["Fiabilité","Fiabilité"]],Pi={v1:"📍",v10:"🖐️",v50:"🔟",v100:"🥉",v250:"🥈",v500:"🥇",drive10:"🚗",explorer:"🧭",explorer10:"🍽️",explorer15:"🗺\
️",explorer20:"🛣️",resto20:"👨‍🍳",explorer30:"✈️",tour_zone:"🗺️",tour_zone6:"✈️",tour_zone10:"🌍",testeur:"🚀",ref1:"🤝",ref10:"📣",ref30:"👑",coup_de_feu:"🛡️",regulier:"📅",regulier8:"📅",regulier12:"📅",fiable:"⚡",oeil_lynx:"🦉",podium1:"🥇",podium2:"🥈",podium3:"🥉"},Nn=new Set(["fondateur","v1","v10","v50","v100","v250","v500","drive10",
"explorer","explorer10","explorer15","explorer20","resto20","explorer30","tour_zone","tour_zone6","tour_zone10","testeur","ref1","ref10","ref30","coup_de_feu","regulier","regulier8","regulier12","fiable","oeil_lynx","podium1","podium2","podium3"]),qi=new Set,Tt=e=>Nn.has(e)?`<img src="icons/badges/${e}.${qi.has(e)?"svg":"webp"}?v=346" alt="" class="badge-img">`:`<span class="badge-emoji">${Pi[e]||
"🏅"}</span>`;function On(e=[]){if(!e.length)return'<p class="muted">Aucun badge pour le moment.</p>';const t=r=>{const u=r.current_value==null,f=r.is_active&&r.target_value&&!u?Math.round(r.current_value/r.target_value*100):0,p=r.is_active?r.earned?"✅":u?"Attribué le 1er du mois":`${r.current_value} / ${r.target_value}`:"Bientôt disponible";return`<li class="${r.is_active?"":"locked"}">
      <button type="button" class="badge-art ${r.earned?"on":""}" data-voir="${b(r.code)}" aria-label="Voir le badge ${b(r.name)}">${Tt(r.code)}${r.is_active?"":'<span class="badge-lock">🔒</span>'}</button>
      <div class="grow"><div class="t">${b(r.name)}</div><div class="s">${b(r.description)} · ${p}</div>
      ${r.is_active&&!r.earned&&!u?`<div class="mini-progress"><div style="width:${f}%"></div></div>`:""}</div>
    </li>`},s=Hn.map(([r])=>r),n=[...Hn,...[...new Set(e.map(r=>r.family))].filter(r=>!s.includes(r)).map(r=>[r,r])],o=e.filter(r=>r.is_active),a=e.filter(r=>!r.is_active);let c='<div class="badge-rule rule-grid"><span>🏅</span><span>+1 point par badge</span><span>🎉</span><span>+10 points par catégorie complète</span><span>👆</span><span>Touche un badge pour le voir en couleur</span></div>';
for(const[r,u]of n){const f=o.filter(v=>v.family===r).sort((v,m)=>m.earned-v.earned);if(!f.length)continue;const p=f.filter(v=>v.earned).length;c+=`<div class="badge-fam"><span>${b(u)}</span><small>${p===f.length?r==="Spécial"?"✅ ":"✅ +10 pts · ":""}${p}/${f.length}</small></div><ul class="list">${f.map(t).join("")}</ul>`}return a.length&&(c+=`<div class="badge-fam muted-fam"><span>Bientôt d\
isponibles</span></div><ul class="list">${a.map(t).join("")}</ul>`),c}const Ri={parrain:"Ton parrain",filleul:"Ton filleul",ami:"Filleul de ton parrain"};async function Vn(e,t=null,s="month"){const n=new Intl.DateTimeFormat("fr-FR",{month:"long",timeZone:"Europe/Paris"}).format(new Date);e.innerHTML=`
    <div class="tabs lb-tabs">
      <button data-scope="month" class="${s==="month"?"on":""}">Ce mois-ci</button>
      <button data-scope="all" class="${s==="all"?"on":""}">Depuis le début</button>
      <button data-scope="friends" class="${s==="friends"?"on":""}">Amis</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin:2px 0 8px">${s==="month"?`Points gagnés en ${n}. Le classement repart de zéro le 1er de chaque mois.`:s==="friends"?`Toi, ton parrain, tes filleuls et les autres filleuls de ton parrain · points ${hs(n)}.`:"Tous les points gagnés depuis l'inscription."}</p>
    <div id="lb-prize"${s==="friends"?" hidden":""}><div class="prize prize-soon"><span class="prize-ico">🎁</span><div><div class="prize-t">Des récompenses arrivent bientôt</div>
      <div class="prize-s">Les meilleurs du classement gagneront des cadeaux offerts par nos restos partenaires. Tes points comptent déjà : continue à signaler !</div></div></div></div>
    <div id="lb-podium"></div>
    <div id="lb-list"><div class="spinner"></div></div>`;const o=u=>{const f=document.querySelector("#lb-podium");if(!f||!u?.length)return;const v=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][Number(String(u[0].mois||"").slice(5,7))-1]||"le mois dernier",m=[u[1],u[0],u[2]].filter(Boolean);f.innerHTML=`<div class="podium"><div cla\
ss="podium-t">🏆 Podium ${hs(v)}</div><div class="podium-row">${m.map(_=>`
      <button type="button" class="pod pod-${_.rang}" data-pseudo="${b(_.pseudo)}">
        <span class="pod-photo"><span class="lb-av pod-av">${H.avatar(_.avatar)}</span><img class="pod-cadre" src="icons/podium/${_.rang}.webp?v=346" alt="" decoding="sync"></span>
        <span class="pod-name">${b(_.pseudo)}</span><span class="pod-pts">${_.points} pts</span>
        <span class="pod-step">${_.rang}</span></button>`).join("")}</div></div>`,f.querySelectorAll(".pod").forEach(_=>_.onclick=()=>ys(_.dataset.pseudo,()=>V("classement")))};s==="month"&&(P.podium&&o(P.podium),$.lastMonthPodium().then(u=>{JSON.stringify(u)!==JSON.stringify(P.podium)&&(P.podium=u,o(u))}).catch(()=>{})),s==="month"&&$.monthlyPrize().then(u=>{const f=document.querySelector("#lb-pr\
ize");if(!u||!f)return;const p=u.establishment_id?d.establishments.get(u.establishment_id):null;f.innerHTML=`<div class="prize"><span class="prize-ico">🏆</span><div><div class="prize-t">Lot du mois : ${b(u.title)}</div>
      <div class="prize-s">Pour ${u.winners>1?`les ${u.winners} premiers`:"le n°1"} du classement ${hs(n)}${u.sponsor_name?`, offert par <strong>${b(u.sponsor_name)}</strong>`:""}${p?' · <button type="button" class="link-btn" id="prize-resto">voir le resto</button>':""}</div></div></div>`;const v=document.querySelector("#prize-resto");v&&(v.onclick=()=>{C(),Z(p.id)})}).catch(()=>{}),e.querySelectorAll(
"[data-scope]").forEach(u=>u.onclick=()=>Vn(e,null,u.dataset.scope));const a=u=>{if(!i("#lb-list"))return;const f=s==="friends"?"":`<div class="lb-row lb-fond" data-pseudo="Fondateur" role="button" tabindex="0">
    <span class="lb-av">${H.avatar("badge_fondateur")}</span>
    <div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement · voir son profil</div></div><span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></div>`;i("#lb-list").innerHTML=f+(u.length?`<ul class="list">${u.map(g=>`
    <li class="${g.is_me?"me-row":""} lb-row" data-pseudo="${b(g.pseudo)}" role="button" tabindex="0">
    <span class="rank">${g.rang<=3?["🥇","🥈","🥉"][g.rang-1]:g.rang}</span>
    <span class="lb-av">${H.avatar(g.avatar)}</span>
    <div class="grow"><div class="t">${b(g.pseudo)}${g.is_me?" (moi)":""}</div>${g.relation&&!g.is_me?`<div class="s">${Ri[g.relation]||""}</div>`:""}</div><strong>${g.points} pts</strong></li>`).join("")}</ul>`:`<p class="muted">Personne n'a encore gagné de points sur cette période. À toi de jouer !</p>`),s==="friends"&&u.length<=1&&i("#lb-list").insertAdjacentHTML("beforeend",`
    <div class="set-card lb-invite">
      <div class="set-block"><span class="set-big">🤝</span><div class="grow"><div class="t">Invite tes amis pour jouer ensemble</div><div class="s">Ils s'inscrivent avec ton lien : vous gagnez des points tous les deux et vous vous retrouvez ici.</div></div></div>
      <button type="button" class="btn btn-primary" id="lb-invite-btn">Inviter un ami</button>
    </div>`);const p=i("#lb-invite-btn");p&&(p.onclick=()=>Qe());const v=u.find(g=>g.is_me),m=g=>g===1?"1er":`${Number(g).toLocaleString("fr-FR")}e`,_=g=>{if(g.rang===1)return" · tu es en tête 🔥";const E=u.find(l=>l.rang===g.rang-1);if(!E)return"";const R=Number(E.points)-Number(g.points)+1;return` · encore ${R} pt${R>1?"s":""} pour passer ${m(g.rang-1)}`};d.user&&d.profile?.is_admin?fn('<sp\
an class="lb-av lb-crown">👑</span><div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement : tu organises les lots</div></div>'):d.user&&fn(v?`<span class="lb-av">${H.avatar(v.avatar)}</span><div class="grow"><div class="t">${b(v.pseudo)}</div><div class="s">${v.points} pts${_(v)}</div></div><span class="lb-me-rank">${m(v.rang)}</span>`:'<div class="grow"><div class="t">Pa\
s encore classé</div><div class="s">Fais un signalement pour entrer dans le classement !</div></div>'),i("#lb-list").querySelectorAll(".lb-row").forEach(g=>g.onclick=()=>ys(g.dataset.pseudo,()=>V("classement")))},c=s+"|"+(t||"");if(s==="friends"&&!d.user){i("#lb-list").innerHTML='<p class="muted">Connecte-toi pour voir le classement de tes amis.</p>';return}(P.rank[c]||!t&&P.rank[s])&&a(P.rank[c]||
P.rank[s]);const r=await(s==="friends"?$.friendsRanking("month"):$.ranking(s,t))||[];JSON.stringify(r)!==JSON.stringify(P.rank[c]||!t&&P.rank[s])&&a(r),P.rank[c]=r,t||(P.rank[s]=r)}async function Un(e=!1){const t=e?P.fav:P.fav=await $.myFavorites()||[];return d.favorites=new Set(t.map(s=>s.id)),t.length?`<ul class="list">${t.map(s=>{const n=d.establishments.get(s.id)||s,o=ee(pe(n));return`<li data\
-id="${s.id}" style="cursor:pointer">
      <span class="badge-ico" style="background:${o.info.soft}"><span style="width:12px;height:12px;border-radius:50%;background:${o.info.color}"></span></span>
      <div class="grow"><div class="t">${b(s.name)}</div><div class="s">${b(s.city)} · ${b(o.info.label)}</div></div></li>`}).join("")}</ul>`:`<p class="muted">Aucun favori. Touche l'étoile ⭐ sur la fiche d'un restaurant pour l'ajouter.</p>`}function Gn(e){e.querySelectorAll("li[data-id]").forEach(t=>t.onclick=()=>{Z(t.dataset.id)})}function Di(e){const t=e.offer,s=(e.busiest||[]).map(n=>`${n}\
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
        ${t?`<div class="pc-current"><strong>${b(t.title)}</strong>${t.details?`<br>${b(t.details)}`:""}<br><small>${t.visible?"🟢 Visible en ce moment":"⏸️ En pause : visible seulement quand c'est calme"} · ${Ws(t.ends_at)}</small></div>`:'<div class="pc-current"><small>Aucune offre en cours.</small></div>'}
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
      <span class="set-av">${H.avatar(d.profile?.avatar)||""}</span>
      <div class="grow"><div class="lbl">Ton pseudo</div><div class="val">${b(d.profile?.pseudo||"")}</div></div>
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
  `}function zi(e,t=null){i("#btn-pseudo",e).onclick=()=>Bi();const s=i("#btn-install");s&&(s.onclick=cs);const n=i("#btn-feedback");n&&(n.onclick=()=>si()),to(e);const o=i("#offer-form",e);if(o){const c=async u=>{const f=await $.setPartnerOffer(u).catch(p=>({ok:!1,message:p.message}));S(f?.message||"Impossible pour le moment."),f?.ok&&(await Gs(),ce(),de(),V("reglages"))};o.onsubmit=u=>{u.preventDefault();
const f=new FormData(o);c({title:String(f.get("title")||""),details:String(f.get("details")||""),hours:Number(f.get("hours")),onlyWhenCalm:f.get("calm")==="on"})};const r=i("#offer-clear",e);r&&(r.onclick=()=>c({title:""}))}const a=i("#btn-founder",e);a&&(a.onclick=()=>ys("Fondateur",()=>V("reglages"))),i("#btn-export",e).onclick=async()=>{try{const c=await $.exportMyData(),r=new Blob([JSON.stringify(
c,null,2)],{type:"application/json"}),u=document.createElement("a");u.href=URL.createObjectURL(r),u.download="yadupeuple-mes-donnees.json",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(u.href),2e3),S("Fichier téléchargé")}catch(c){S(c.message||"Téléchargement impossible.")}},i("#btn-logout",e).onclick=async()=>{await $.signOut(),C(),S("Déconnecté"),Yn()},
i("#btn-delete",e).onclick=()=>{i("#delete-box").innerHTML=`<div class="error-box" style="margin-top:10px">Supprimer définitivement ton compte, tes points et tes badges ? Tes signalements restent, de façon anonyme.</div>
      <button class="btn btn-danger" id="btn-delete-yes">Oui, supprimer définitivement</button>`,i("#btn-delete-yes").onclick=async()=>{(await $.deleteMyAccount().catch(()=>null))?.ok?(await $.signOut(),C(),S("Compte supprimé")):S("Suppression impossible pour le moment.")}}}function Bi(){j("pseudo",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Mon pseudo</h2><div class="sub">C'est le nom affiché dans le classement.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <form id="pseudo-form">
      <input class="select" style="width:100%;font-size:17px" name="pseudo" value="${b(d.profile?.pseudo||"")}" minlength="3" maxlength="20" autocomplete="off">
      <p class="muted" style="font-size:12.5px;margin:6px 0 12px">De 3 à 20 caractères.</p>
      <button class="btn btn-primary">Enregistrer</button>
    </form>`),i("#btn-close").onclick=C,i("#btn-back").onclick=()=>V("reglages"),setTimeout(()=>i("#pseudo-form input")?.focus(),80),i("#pseudo-form").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim();if(t===d.profile?.pseudo){V("reglages");return}const s=await $.changePseudo(t).catch(n=>n.message);s==="ok"?(S("Pseudo modifié ✅"),V("reglages")):
S(s==="Pseudo deja pris"?"Ce pseudo est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}function Hi(){let e=[];try{e=JSON.parse(localStorage.getItem("ydp_perf")||"[]")}catch{}if(!e.length)return`<p class="muted" style="margin:0 0 8px">Rien encore : ouvre l'appli quelques fois puis reviens ici.</p>`;const t={user:"compte",style:"carte",est:"\
restos",gps:"GPS",fly:"plongée",cards:"liste",idle:"tuiles",statuts:"statuts"},s=n=>(n/1e3).toFixed(1).replace(".",",");return`<p class="muted" style="margin:0 0 8px">Secondes depuis l'ouverture. Tuiles = carte entièrement dessinée.</p>`+e.map(n=>{const o=new Date(n.d).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),a=Object.entries(n.t).sort((r,u)=>r[1]-
u[1]).map(([r,u])=>`${t[r]||r} ${s(u)}`).join(" · "),c=[n.sw?"cache carte":"sans cache carte",n.cached?"restos en cache":"restos réseau",n.welcome?"accueil":"",n.demo?"démo":"",n.net].filter(Boolean).join(", ");return`<div style="margin:0 0 10px;font-size:13px;line-height:1.4"><b>${o}</b> <span class="muted">(${c})</span><br>${a}</div>`}).join("")}function Wn(){const e=he();j("testtools",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Outils du fondateur</h2><div class="sub">Visible seulement sur ton compte.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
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
i("#btn-wheel").onclick=()=>ba(),i("#test-form").onsubmit=t=>{t.preventDefault();const s=String(new FormData(t.target).get("pos")||"").trim();if(!s)w.set("ydp_test_pos",null),S("Position de test désactivée");else{const[n,o]=s.split(",").map(a=>Number(a.trim()));if(!Number.isFinite(n)||!Number.isFinite(o)||Math.abs(n)>90||Math.abs(o)>180){S("Format attendu : 49.3581, 6.1378");return}w.set("ydp_te\
st_pos",`${n},${o}`),S("Position de test enregistrée")}We(),de()}}async function Et(){const e=l=>`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Tableau de bord</h2><div class="sub">${l}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>`,t=()=>{i("#btn-close").onclick=C,i("#btn-back").onclick=()=>Wn()};j("dashboard",`${e("Chargement…")}<div class="adm-loading">⏳</div>`),t();let s;try{s=await $.adminDashboard()}catch(l){if(d.sheetView!=="dashboard")return;j("dashboard",`${e("")}<div class="error-box">${b(l.message)}</div>`),t();return}if(d.sheetView!=="dashboard")return;if(!s?.ok){j("dashboard",`${e("")}<div class="\
error-box">${b(s?.message||"Indisponible.")}</div>`),t();return}const n=s.accounts,o=s.reports,a=l=>Number(l||0).toLocaleString("fr-FR"),c=l=>l?` <small style="opacity:.7">(toi : ${a(l)})</small>`:"",r=(l,y)=>l?`<em>+${a(l)} ${y}</em>`:`<em class="zero">0 ${y}</em>`,u=l=>new Date(l).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),f=(l,y)=>{
const T=Math.max(1,...s.days.map(x=>x[l])),h=s.days.length-1;return`<div class="section-title">${y}</div>
      <div class="adm-chart" data-jours="${l}">${s.days.map((x,M)=>`<div class="adm-bar${M===h?" today":""}" style="height:${Math.round(100*x[l]/T)}%" title="${x.day} : ${x[l]}">${x[l]&&x[l]===T?`<b>${x[l]}</b>`:""}</div>`).join("")}</div>
      <div class="adm-axis"><span>il y a 3 semaines</span><span>aujourd'hui</span></div>
      <div class="adm-jour" id="adm-jour-${l}" aria-live="polite"></div>`},p=l=>l>1?"s":"",v={reports:{rows:s.days,texte:l=>`<b>${a(l.reports)} signalement${p(l.reports)}${c(l.moi)}</b>${l.reports?`<span>🪑 Salle ${a(l.reports-l.drive)} · 🚗 Drive ${a(l.drive)} · 🙋 ${a(l.people)} contributeur${p(l.people)}</span>${(l.restos||[]).map(y=>`<div class="adm-row"><span>${b(y.name)}${y.city&&!y.
name.includes(y.city)?` <small class="muted">${b(y.city)}</small>`:""}</span><b>${a(y.n)}</b></div>`).join("")}`:""}`},signups:{rows:s.days,texte:l=>`<b>${a(l.signups)} nouveau${l.signups>1?"x":""} compte${p(l.signups)}</b>${l.signups?`<span>dont ${a(l.signups_active)} ${l.signups_active>1?"ont":"a"} déjà signalé</span>`:""}`},midi:{rows:s.goals?.lunch||[],texte:l=>`<b>Midi : ${a(l.midi)} resto${p(
l.midi)}</b><span>Soir (19 h-21 h) : ${a(l.soir)} resto${p(l.soir)}</span>`}},m=()=>document.querySelectorAll("#sheet-body [data-jours]").forEach(l=>{const{rows:y,texte:T}=v[l.dataset.jours],h=[...l.querySelectorAll(".adm-bar")],x=i(`#adm-jour-${l.dataset.jours}`);let M=-1;const D=q=>{if(q===M||!y[q])return;M=q,h.forEach((A,I)=>A.classList.toggle("vu",I===q));const U=new Date(`${y[q].day}T12:00:00\
Z`).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});x.innerHTML=`<small>${U}${q===y.length-1?" (aujourd'hui)":""}</small>${T(y[q])}`},z=q=>{const U=h[0].getBoundingClientRect().left,A=h[h.length-1].getBoundingClientRect().right;D(Math.max(0,Math.min(h.length-1,Math.floor((q.clientX-U)/(A-U)*h.length))))};l.onclick=z,l.onpointermove=q=>{(q.buttons||q.pointerType===
"touch")&&z(q)},y.length&&D(y.length-1)}),_=(o.salle_21d||0)+(o.drive_21d||0),g=_?Math.round(100*o.salle_21d/_):50,E=(l,y)=>l.length?l.map(y).join(""):`<p class="muted">Rien pour l'instant.</p>`,R=(()=>{const l=s.goals;if(!l)return"";const y=l.retention||{},T=y.cohort||0,h=y.active_7d||0,x=l.target_pct||33,M=T?Math.round(100*h/T):null,D=T?h===0?`Aucun des ${a(T)} compte${T>1?"s":""} de 15 jours et\
 plus n'a signalé ces 7 derniers jours.`:`${a(h)} compte${h>1?"s":""} sur ${a(T)} ${h>1?"ont":"a"} signalé ces 7 derniers jours (comptes de 15 jours et plus).`:"Aucun compte de 15 jours ou plus pour l'instant : revenez dans quelques jours.",z=l.lunch||[],q=l.lunch_target||15,U=z.length-1,A=z.length>1?z[U-1]:null,I=Math.max(q,...z.map(G=>G.midi)),Ie=z.slice(Math.max(0,U-7),U),ze=Ie.length?Math.round(
10*Ie.reduce((G,ue)=>G+ue.soir,0)/Ie.length)/10:0,Be=(G,ue)=>ue?G?" ok":" ko":"";return`<div class="section-title">🎯 Objectifs</div>
      <div class="adm-goal${Be(M!==null&&M>=x,M!==null)}">
        <div class="adm-goal-top"><strong>${M===null?"—":`${M} %`}</strong><span>Fidélité</span></div>
        <p>${D}</p>
        <small>Objectif : au moins 1 sur 3 (${x} %)${T?` · ${a(y.reported_ever)} ${y.reported_ever>1?"ont":"a"} déjà signalé au moins une fois`:""} · ton compte n'est pas compté</small>
      </div>
      <div class="adm-goal${Be(A&&A.midi>=q,!!A)}">
        <div class="adm-goal-top"><strong>${A?a(A.midi):"—"}</strong><span>Direct à midi, hier</span></div>
        <p>Restos de la zone ${b(l.zone||"")} qui ont reçu un signalement entre 12 h et 14 h.</p>
        <div class="adm-chart adm-chart-goal" data-jours="midi"><div class="adm-target" style="bottom:${(78*q/I).toFixed(1)}px"><span>${q}</span></div>${z.map((G,ue)=>`<div class="adm-bar${ue===U?" today":""}" style="height:${Math.round(100*G.midi/I)}%" title="${G.day} : ${G.midi}">${G.midi&&G.midi===Math.max(...z.map(oe=>oe.midi))?`<b>${G.midi}</b>`:""}</div>`).join("")}</div>
        <div class="adm-axis"><span>il y a 2 semaines</span><span>aujourd'hui</span></div>
        <div class="adm-jour" id="adm-jour-midi" aria-live="polite"></div>
        <small>Objectif : ${q} restos chaque midi · le soir (19 h-21 h) : ${String(ze).replace(".",",")} resto${ze>1?"s":""} en moyenne sur 7 jours</small>
      </div>`})();j("dashboard",`${e(`Mis à jour à ${new Date(s.generated_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"})} · sans toi`)}
    <div class="adm-kpis">
      <div class="adm-kpi"><strong>${a(n.total)}</strong><span>comptes</span>${r(n.today,"aujourd'hui")}</div>
      <div class="adm-kpi"><strong>${a(n.active_7d)}</strong><span>actifs sur 7 jours</span><em class="zero">${a(n.with_report)} ${n.with_report>1?"ont":"a"} déjà signalé</em></div>
      <div class="adm-kpi"><strong>${a(o.total)}</strong><span>signalements${c(o.moi_total)}</span>${r(o.today,"aujourd'hui")}</div>
      <div class="adm-kpi" id="adm-goto-fb" role="button" tabindex="0" style="cursor:pointer"><strong>${a(s.feedback.total)}</strong><span>avis reçus ›</span>${s.feedback.to_answer?`<em>${a(s.feedback.to_answer)} sans réponse</em>`:r(s.feedback.week,"sur 7 jours")}</div>
    </div>
    ${R}
    <div class="section-title">📍 Restos signalés aujourd'hui${(s.today_restos||[]).length?` (${(s.today_restos||[]).length})`:""}${c(o.moi_today)}</div>
    ${(s.today_restos||[]).length?s.today_restos.map(l=>`<div class="adm-row adm-resto"><span><i style="background:${{calme:"#22C55E",modere:"#EAB308",frequente:"#F97316",tres_frequente:"#EF4444"}[l.last_level]||"#9CA3AF"}"></i>${b(l.name)}<small>${b(l.city||"")} · dernier à ${new Date(l.last_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ")}</small></span><b>${a(l.n)} <em>(Drive ${a(l.drive)})</em></b></div>`).join(""):`<div class="adm-row"><span>Aucun signalement pour l'instant aujourd'hui.</span></div>`}
    ${f("reports","📍 Signalements par jour")}
    ${f("signups","🙋 Nouveaux comptes par jour")}
    <div class="section-title">Salle ou drive (3 semaines)</div>
    <div class="adm-split"><div style="width:${g}%;background:#14B8A6"></div><div style="width:${100-g}%;background:#0B1F3A"></div></div>
    <div class="adm-axis"><span>🪑 Salle ${a(o.salle_21d)}${c(o.moi_salle_21d)}</span><span>🚗 Drive ${a(o.drive_21d)}${c(o.moi_drive_21d)}</span></div>
    <div class="section-title">🏙️ Villes (3 semaines)</div>
    ${E(s.cities,l=>`<div class="adm-row"><span>${b(l.city)}</span><b>${a(l.n)}</b></div>`)}
    <div class="section-title">🏅 Les plus actifs (3 semaines)</div>
    ${E(s.top,(l,y)=>`<div class="adm-row"><span>${y+1}. ${b(l.pseudo)}</span><b>${a(l.n)}</b></div>`)}
    <div class="section-title" id="adm-fb-title">💬 Derniers avis${s.feedback.to_answer?` (${a(s.feedback.to_answer)} sans réponse)`:""}</div>
    ${E(s.feedback.last,l=>`<div class="adm-fb"><small>${b(l.pseudo)} · ${u(l.created_at)}${l.context?` · ${b(l.context)}`:""}</small>${b(l.message)}
      ${l.reply?`<div class="adm-reply"><small>Ta réponse · ${u(l.replied_at)} · ${l.reply_read_at?"lue ✓":"pas encore lue"}</small>${b(l.reply)}</div>`:""}
      ${l.can_reply?`<button type="button" class="adm-answer" data-fb="${l.id}">${l.reply?"Modifier ma réponse":"Répondre"}</button>`:l.can_reply===!1?'<small class="adm-noreply">Envoyé sans compte : pas de réponse possible.</small>':""}</div>`)}
    <div class="section-title">⚠️ Erreurs de l'appli (24 h)</div>
    <p class="muted" style="margin:0 0 6px">${s.errors.rows_24h?`${a(s.errors.rows_24h)} erreur${s.errors.rows_24h>1?"s différentes":""}, ${a(s.errors.hits_24h)} fois en tout.`:"Aucune erreur ces dernières 24 h ✅"}</p>
    ${s.errors.rows_24h?E(s.errors.last,l=>`<div class="adm-fb"><small>${u(l.created_at)} · ${b(l.screen||"?")} · v${b(l.app_version||"?")} · ×${a(l.hits)}</small>${b(l.message)}</div>`):""}
    <div class="section-title">En plus</div>
    <div class="adm-row"><span>🚀 Badges Pionnier donnés</span><b>${a(n.testeur_badges)} / 100</b></div>
    <div class="adm-row"><span>🤝 Comptes venus par parrainage</span><b>${a(n.referred)}</b></div>
    <div class="adm-row"><span>🔔 Comptes avec les alertes activées</span><b>${a(n.push_users)}</b></div>
    <div class="adm-row"><span>🔔 Alertes « c'est calme » envoyées (7 jours)</span><b>${a(s.push.sent_7d)}</b></div>
    <div class="adm-row"><span>⭐ Comptes avec un favori</span><b>${a(n.favorites)}</b></div>
    <button class="btn btn-ghost" id="btn-dash-refresh" style="margin-top:14px">🔄 Actualiser</button>`),t(),m(),i("#adm-goto-fb").onclick=()=>i("#adm-fb-title").scrollIntoView({block:"start",behavior:"smooth"}),document.querySelectorAll("#sheet-body .adm-answer").forEach(l=>l.onclick=()=>ii(s.feedback.last.find(y=>String(y.id)===l.dataset.fb))),i("#btn-dash-refresh").onclick=()=>Et()}function Ni(){
let e=w.get("ydp_device");if(!e||!/^[A-Za-z0-9_-]{16,64}$/.test(e)){const t=new Uint8Array(16);crypto.getRandomValues(t),e=Array.from(t,s=>s.toString(16).padStart(2,"0")).join(""),w.set("ydp_device",e)}return e}async function Jn(e){const t=d.user?.id;if(d.user=e,(!e||e.id!==t)&&(P.badges=null,P.rank={},P.podium=null,P.fav=null),i("#btn-account").classList.toggle("logged",!!e),e&&e.id!==t){const s=!i(
"#welcome").hidden;if(i("#welcome").hidden=!0,$t&&Ce(!1),s&&ks(),w.set("ydp_seen_welcome","1"),w.get("ydp_known_account")||(w.set("ydp_known_account","1"),Date.now()-new Date(e.created_at||0).getTime()<10*6e4&&N("compte-cree")),$.registerDevice(Ni()),setTimeout(Xi,4e3),setTimeout(()=>{H.load().catch(()=>{}),Rn()},2500),os=0,setTimeout(vn,3e3),await Promise.all([xe(),Mi()]),st&&d.profile&&d.profile.
pseudo!==st&&S(`Pseudo « ${st} » déjà pris : tu peux le changer dans Réglages.`,4500),st=null,Ti(),Si(d.profile?.pseudo)){setTimeout(Li,600);return}if(d.sheetView==="auth"){const n=St;St=null,n?n():_e()?Cn("compte"):(S(`Bienvenue ${d.profile?.pseudo||""} 👋`),C())}}e||(d.profile=null,d.favorites.clear())}const Zn=["Venu pour manger, pas pour poireauter.","Le parking, c'est pas un camping.",
"J'ai une pause déjeuner, pas un congé sabbatique.","Pas venu pour camper au drive.","Pas besoin de poser un RTT pour un burger."],Oi=()=>document.documentElement.classList.toggle("on-welcome",!i("#welcome").hidden);new MutationObserver(Oi).observe(i("#welcome"),{attributes:!0,attributeFilter:["hidden"]});function Yn(){const e=i("#welcome");e.hidden=!1,Bs(e),w.get(fe)&&!document.querySelector(".\
invite-note")&&i(".welcome-actions").insertAdjacentHTML("beforebegin",`<p class="invite-note">🎉 Un ami t'a invité : crée ton compte, ton 1er signalement vous rapporte des points à tous les deux.</p>`);let t=0;const s=i("#slogan"),n=setInterval(()=>{if(e.hidden){clearInterval(n);return}s.style.opacity=0,setTimeout(()=>{t=(t+1)%Zn.length,s.textContent=Zn[t],s.style.opacity=1},350)},3500),o=u=>{
Aa(e,u?.currentTarget),w.set("ydp_seen_welcome","1"),N("sans-compte"),ks()},a=()=>{Ce(!0),ie()};i("#welcome-skip").onclick=o,e.querySelectorAll("[data-go]").forEach(u=>{u.onclick=u.dataset.go==="carte"?o:a}),w.get("ydp_known_account")&&e.querySelectorAll("#welcome-login, [data-go=compte]").forEach(u=>{u.textContent="Me connecter"}),(w.get("ydp_known_account")||w.get(fe))&&(i("#welcome-login").className=
"btn btn-primary",i("#welcome-skip").className="btn btn-ghost-light",i("#welcome-skip").before(i("#welcome-login"))),i("#welcome-login").onclick=a;const c=i("#welcome-have");c&&(c.hidden=!!w.get("ydp_known_account"),c.onclick=()=>{Ce(!0),ie("",null,"login")});const r=new URLSearchParams(location.search);r.has("inscription")?(Ce(!0),ie("",null,"signup")):r.has("connexion")&&(Ce(!0),ie("",null,"logi\
n"))}function nt(){le("cards"),setTimeout(Vs,2500),mt=!1,en(),document.body.classList.remove("intro"),de(),setTimeout(Qn,900),setTimeout(ht()||dt(K())?Wi:Gi,900)}const Kn=[{icon:"🗺️",title:"Les couleurs",html:`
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
    <p class="tuto-small">Sans elle, tu ne peux pas signaler.</p>`,gps:!0};async function Xn(){try{return(await navigator.permissions.query({name:"geolocation"})).state}catch{return"prompt"}}let $s=!1;async function Qn(){const e=()=>w.get("ydp_tuto")||d.sheetView||document.querySelector(".badge-pop, .tuto-pop");if($s||e())return;$s=!0;const t=B()?"granted":navigator.geolocation?await Xn():"denied";
if($s=!1,e())return;w.set("ydp_tuto","1");const s=i("#zone-pick");s&&(s.hidden=!0);const n=t==="prompt"?[...Kn,Vi]:Kn;let o=0;const a=document.createElement("div");a.className="badge-pop tuto-pop";const c=()=>{const f=n[o];a.innerHTML=`
      <div class="bp-card tuto-card" role="dialog" aria-label="Comment ça marche">
        <button type="button" class="tuto-skip">${f.gps?"Plus tard":"Passer"}</button>
        <div class="tuto-icon">${f.icon}</div>
        <div class="bp-name">${f.title}</div>
        <div class="tuto-body">${f.html}</div>
        <div class="tuto-dots">${n.map((p,v)=>`<i class="${v===o?"on":""}"></i>`).join("")}</div>
        <button type="button" class="btn btn-primary bp-btn tuto-next">${f.gps?"Autoriser ma position":o<n.length-1?"Suivant":"C'est parti !"}</button>
      </div>`,d.user&&a.querySelector("[data-nologin]")?.remove(),i(".tuto-next",a).onclick=()=>{f.gps?(u(),be(!0)):o<n.length-1?(o++,c()):(u(),r())},i(".tuto-skip",a).onclick=()=>{u(),f.gps||t!=="prompt"?r():be(!0)}},r=()=>{t==="granted"?qe():t==="denied"?pa():!B()&&!ye()&&ut()},u=()=>{a.classList.remove("show"),a.classList.add("hide"),setTimeout(()=>a.remove(),260)};c(),document.body.appendChild(
a),requestAnimationFrame(()=>a.classList.add("show"))}const At=[['[data-tab="profil"]',"Mon profil","Ton niveau, tes points et tes signalements. Plus bas : comment gagner des points et inviter des amis."],['[data-tab="badges"]',"Badges","Les badges gagnés, et ce qu'il faut faire pour avoir les autres. Touche un badge pour le voir en couleur."],['[data-tab="classement"]',"Classement","Ta place ce \
mois-ci, depuis le début et entre amis."],['[data-tab="favoris"]',"Favoris","Tes restos préférés. Touche l'étoile sur la fiche d'un resto pour l'ajouter ici."],["#btn-custom","Ton image et ta bannière","Change-les ici, ou en touchant ton image. D'autres se débloquent avec les niveaux et les badges."],["#btn-settings","Réglages","Ton pseudo, les alertes quand un favori est calme, et l'endro\
it pour donner ton avis."]];function ea(){if(w.get("ydp_visite")||!d.user||d.sheetView!=="account"||i("#sheet").hidden||document.querySelector(".visite")||!i("#btn-avatar"))return;if(document.querySelector(".badge-pop")){setTimeout(ea,900);return}w.set("ydp_visite","1");const e=document.createElement("div");e.className="visite tuto-pop",e.innerHTML='<div class="vi-trou"></div><div class="vi-bulle"\
 role="dialog" aria-live="polite"></div>',document.body.appendChild(e);let t=0;const s=()=>{const a=i(`#sheet-body ${At[t][0]}`);if(!a){n();return}i("#sheet-body").scrollTop=0,a.scrollIntoView({block:"nearest",inline:"center"});const c=a.getBoundingClientRect(),r=i(".vi-trou",e),u=i(".vi-bulle",e);Object.assign(r.style,{left:`${c.left-5}px`,top:`${c.top-5}px`,width:`${c.width+10}px`,height:`${c.height+
10}px`}),u.style.top=`${c.bottom+20}px`,u.style.setProperty("--x",`${c.left+c.width/2-u.getBoundingClientRect().left}px`)},n=()=>{removeEventListener("resize",s),e.remove()},o=()=>{const[,a,c]=At[t],r=t===At.length-1;i(".vi-bulle",e).innerHTML=`<b>${a}</b><p>${c}</p>
      <div class="tuto-dots">${At.map((u,f)=>`<i class="${f===t?"on":""}"></i>`).join("")}</div>
      <div class="vi-bas">${r?"":'<button type="button" class="btn btn-ghost">Passer</button>'}<button type="button" class="btn btn-primary">${r?"C'est compris":"Suivant"}</button></div>`,i(".btn-primary",e).onclick=()=>{r?n():(t++,o())},r||(i(".btn-ghost",e).onclick=n),s()};o(),addEventListener("resize",s)}const Mt={center:[4.2,46.2],zoom:4.8};let W=!1;function ws(e){const t=111320*Math.cos(e.lat*
Math.PI/180),s=[];for(const c of d.establishments.values()){const r=(c.lng-e.lng)*t,u=(c.lat-e.lat)*111320;s.push(r*r+u*u)}if(!s.length)return 13.5;s.sort((c,r)=>c-r);const n=Math.sqrt(s[Math.min(2,s.length-1)])*1.15,o=Math.max(120,Math.min(innerWidth,innerHeight-280)/2),a=Math.log2(78271.5*Math.cos(e.lat*Math.PI/180)*o/Math.max(n,1));return Math.max(10.5,Math.min(13.5,a))}let ta=0;function sa(e,t){
const s=++ta,n=Date.now()+1500,o=e?B()?ws(e):e.zoom:0,a=e?[o-6,o-4,o-2,o].filter(p=>p>5.5).map(p=>({center:[e.lng,e.lat],zoom:p})):[];a.unshift(Mt),a.push(Mt);let c=null,r=!1;k.on("render",u);function u(){r=!0}const f=setInterval(()=>{if(s!==ta){clearInterval(f),k.off("render",u);return}const p=Date.now()>n||ve;!p&&(!k.isStyleLoaded()||c&&!(r&&k.areTilesLoaded()))||(c=p?Mt:a.shift(),c&&!ve&&(r=!1,
k.jumpTo(c)),!(c&&!p)&&(clearInterval(f),k.off("render",u),t()))},30)}function ks(){if(W)return;W=!0,w.get("ydp_tuto")&&qe();const e=()=>{if(ve){s();return}const a=B(),c=()=>{Re(),setTimeout(s,380)};if(t&&(!a||ge(a.lat,a.lng,t.lat,t.lng)<5e3)){t.pret?c():t.suite=c;return}sa(a||ye(),c)},t=!ve&&!B()&&ye();t&&sa(t,()=>{t.pret=!0,t.suite?.()});const s=()=>{let a=0;const c=Date.now(),r=setInterval(()=>{
a=!k.isMoving()&&k.getZoom()>=8&&Date.now()-c>800?a+1:0,(a>=2||Date.now()-c>7e3)&&(clearInterval(r),nt())},200),u=B();if(le("fly"),mt=!0,Ge=!0,u)at=!1,k.flyTo({center:[u.lng,u.lat],zoom:ws(u),duration:k.getZoom()>8?1300:1900,curve:1.42,essential:!0});else if(d.establishments.size){const f=ye();f?k.flyTo({center:[f.lng,f.lat],zoom:f.zoom,duration:1800,curve:1.42,essential:!0}):(k.fitBounds(Ia,{padding:{
top:80,bottom:190,left:20,right:20},duration:1600}),w.get("ydp_tuto")&&setTimeout(ut,1800),setTimeout(nt,1800))}else nt()},n=()=>d.establishments.size>0;if(B()&&n()){e();return}!n()&&ve&&S("Chargement des fast-foods…",4e3);const o=a=>{const c=Date.now(),r=setInterval(()=>{const u=Date.now()-c;(B()||u>a)&&(n()||u>2e4)&&(clearInterval(r),e())},150)};navigator.permissions?.query?navigator.permissions.
query({name:"geolocation"}).then(a=>o(a.state==="granted"?3500:900)).catch(()=>o(900)):o(900)}let at=!0,_s=null;function xs(e){d.gps={lat:e.coords.latitude,lng:e.coords.longitude,accuracy:e.coords.accuracy,t:Date.now()}}function qe(e=!1){if(navigator.geolocation){if(_s!==null){if(!e)return;navigator.geolocation.clearWatch(_s)}navigator.geolocation.getCurrentPosition(t=>{d.gps||(xs(t),le("gps"),gt(
d.gps.lat,d.gps.lng),We())},()=>{},{enableHighAccuracy:!1,maximumAge:6e5,timeout:4e3}),_s=navigator.geolocation.watchPosition(t=>{const s=!d.gps;xs(t),xt&&xt(),s&&gt(d.gps.lat,d.gps.lng),We(),aa(),at&&d.sheetView==="detail"&&d.selectedId&&X(d.selectedId),at&&!he()&&W&&(at=!1,k.flyTo({center:[d.gps.lng,d.gps.lat],zoom:13}))},()=>{},{enableHighAccuracy:!0,maximumAge:1e3,timeout:2e4})}}const Ui=80,K=()=>new Date().
toLocaleDateString("fr-CA",{timeZone:"Europe/Paris"});let na=0;function aa(){if(!W||d.sheetView||document.querySelector("#nudge, .tuto-pop, .badge-pop"))return;const e=B();if(!e||e.accuracy&&e.accuracy>80||w.get("ydp_nudge_day")===K()||Me||Date.now()-na<1e4)return;na=Date.now();let t=null;const s=.002,n=.003;if(d.establishments.forEach(c=>{if(Math.abs(c.lat-e.lat)>s||Math.abs(c.lng-e.lng)>n)return;
const r=ge(e.lat,e.lng,c.lat,c.lng);r>Ui||t&&r>=t.d||me(c)?.open===!1&&!kt(c)||(t={e:c,d:r})}),!t)return;w.set("ydp_nudge_day",K());const o=document.createElement("div");o.id="nudge",o.className="nudge",o.innerHTML=`<div class="nudge-t"><b>📍 Tu es chez ${b(t.e.name)}</b><span>Y'a du peuple ?</span></div>
    <button class="btn btn-primary" id="nudge-go">Signaler</button>
    <button class="nudge-x" id="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(o);const a=()=>o.remove();i("#nudge-x").onclick=a,i("#nudge-go").onclick=()=>{a(),tt(t.e.id)},setTimeout(a,2e4)}setInterval(aa,15e3);const it={id:"voir-badges",texte:"Dans ton profil, touche un badge pour le voir en couleur",fin:"2027-01-20"};w.get("ydp_tuto")||w.set("ydp_nouveau",it.id);function Gi(){
if(O||w.get("ydp_nouveau")===it.id||K()>it.fin||d.sheetView||ot())return;w.set("ydp_nouveau",it.id);const e=document.createElement("div");e.id="nudge",e.className="nudge nouveau",e.innerHTML=`<div class="nudge-t"><b>Nouveau</b><span>${b(it.texte)}</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),8e3)}function Wi(){if(d.sheetView||document.getElementById("nudge"))return;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🗓️ ${dt(K())?`${dt(K())}, jour férié`:"Jour de fête"}\
</b><span>${ht()?"Certains restos sont fermés : vérifie":"Horaires à vérifier"} avant de partir</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),12e3)}let Ss=!1;const ot=()=>!!document.querySelector("#nudge, .badge-pop, .tuto-pop")||!i("#zone-pick")?.hidden||!w.get("ydp_tuto")&&!Ss;let ia=!1;function Ji(){if(ia||!d.user||O||!W||d.sheetView||document.hidden||!ls()||ot())return;const e=+w.
get("ydp_short_n")||0;if(e>=3||Date.now()-(+w.get("ydp_short_t")||0)<10*864e5)return;ia=!0,w.set("ydp_short_n",String(e+1)),w.set("ydp_short_t",String(Date.now()));const t=document.createElement("div");t.id="nudge",t.className="nudge",t.innerHTML=`<div class="nudge-t"><b>📲 Ajoute un raccourci</b><span>Pour retrouver la carte au resto</span></div>
    <button class="btn btn-primary" id="short-go">Ajouter</button>
    <button class="nudge-x" id="short-x" aria-label="Fermer">✕</button>`,document.body.appendChild(t),i("#short-x").onclick=()=>t.remove(),i("#short-go").onclick=()=>{t.remove(),cs()}}let oa=!1;function Zi(){if(oa||d.user||!W||d.sheetView||O||ot()||Date.now()-(+w.get("ydp_join_x")||0)<3*864e5)return;oa=!0;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div cl\
ass="nudge-t"><b>Crée ton compte</b><span>Gratuit, en 10 secondes</span></div>
    <button class="btn btn-primary" id="join-go">C'est parti</button>
    <button class="nudge-x" id="join-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#join-x").onclick=()=>{w.set("ydp_join_x",String(Date.now())),e.remove()},i("#join-go").onclick=()=>{e.remove(),ie("",null,"signup")},N("bandeau-compte")}setTimeout(()=>{const e=()=>{Zi(),Qi(),eo(),Ji()};e(),setInterval(e,8e3)},12e3);let Q=null;const ra=()=>Q?.visiteurs?`👀 <b>${Q.visiteurs}\
</b> personnes ont regardé la carte ${Q.hier?"hier":"aujourd'hui"}`:"",la=()=>Q?.signalements?`📍 <b>${Q.signalements}</b> signalements aujourd'hui`:"";async function ca(){const e=w.get("ydp_vu_jour")!==K();try{Q=await $.dayActivity(e)}catch{return}e&&w.set("ydp_vu_jour",K());const t=[ra(),la()].filter(Boolean).map(n=>`<span>${n}</span>`).join("");if(!t||i("#jour-ligne"))return;const s=document.
createElement("div");s.id="jour-ligne",s.innerHTML=t,document.body.appendChild(s),setTimeout(()=>s.classList.add("fin"),12e3),setTimeout(()=>s.remove(),12600)}{const e=setInterval(()=>{W&&w.get("ydp_tuto")&&!document.querySelector(".tuto-pop")&&(clearInterval(e),setTimeout(ca,2500))},1e3)}document.addEventListener("visibilitychange",()=>{!document.hidden&&W&&Q&&w.get("ydp_vu_jour")!==K()&&ca()});const Ct=()=>"\
serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window;function Yi(e){const t="=".repeat((4-e.length%4)%4),s=atob((e+t).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...s].map(n=>n.charCodeAt(0)))}async function Ft(){const e=await navigator.serviceWorker.getRegistration();return e?e.pushManager.getSubscription():null}function Ki(){return d.user?Ct()?`<div class=\
"set-card" id="push-card">
    <div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Notifications</div><div class="s" id="push-sub">Une notif quand un de tes restos favoris est calme (3 par jour au maximum), et un rappel le samedi midi si tu n'as rien signalé dans la semaine.</div></div></div>
    <button type="button" class="btn btn-primary" id="btn-push" disabled>…</button>
    <button type="button" class="btn btn-ghost" id="btn-rappel" hidden style="margin-top:8px"></button>
    <button type="button" class="btn btn-ghost" id="btn-push-test" hidden style="margin-top:8px">📳 M'envoyer une notification test</button>
  </div>`:ae()&&!Xe()?`<div class="set-card"><div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Notifications</div><div class="s">Pour les recevoir sur iPhone, ajoute d'abord le raccourci sur ton écran d'accueil.</div></div></div></div>`:"":""}async function da(){const e=await $.pushPublicKey();if(!e)throw new Error("Alertes pas encore disponibles, réessaie p\
lus tard.");const t=await navigator.serviceWorker.ready,s={userVisibleOnly:!0,applicationServerKey:Yi(e)};let n=await t.pushManager.getSubscription();for(const c of[0,1500,4e3,7e3]){if(n)break;c&&await new Promise(r=>setTimeout(r,c)),n=await t.pushManager.subscribe(s).catch(r=>{if(c===7e3)throw $.logError?.(`alertes : ${r.name} ${r.message}`,{screen:Xe()?"installée":"navigateur"}),r})}const o=await $.
savePushSubscription(n.toJSON());if(o&&o.ok===!1)throw new Error("Impossible d'activer les alertes.");const a=w.get("ydp_push_ep");a&&a!==n.endpoint&&$.deletePushSubscription(a).catch(()=>{}),w.set("ydp_push_ep",n.endpoint),w.set("ydp_push_on","1")}async function Ls(){try{if(await Notification.requestPermission()!=="granted"){S("Notifications refusées");return}S("Activation en cours…",13e3),await da(),
S("Alertes activées 🔔")}catch(e){const t=String(e?.message||"");S(/push service|registration failed|AbortError/i.test(t)||e?.name==="AbortError"?`Ton téléphone n'arrive pas à joindre le service de notifications ${ae()?"d'Apple":"de Google"}. Réessaie dans quelques minutes. Si ça continue, redémarre-le.`:t||"Impossible d'activer les alertes.",6e3)}}async function Xi(){try{if(O||!d.user||!Ct()||
Notification.permission!=="granted")return;(w.get("ydp_push_on")||await Ft())&&await da()}catch{}}let ua=!1;function Qi(){if(ua||O||!d.user||!W||d.sheetView||ot()||!w.get("ydp_push_on")||!Ct()||Notification.permission!=="default"||Date.now()-(+w.get("ydp_push_lost_t")||0)<7*864e5)return;ua=!0,w.set("ydp_push_lost_t",String(Date.now()));const e=document.createElement("div");e.id="nudge",e.className=
"nudge",e.innerHTML=`<div class="nudge-t"><b>🔕 Tes alertes se sont coupées</b><span>L'autorisation a sauté</span></div>
    <button class="btn btn-primary" id="push-go">Réactiver</button>
    <button class="nudge-x" id="push-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#push-x").onclick=()=>e.remove(),i("#push-go").onclick=()=>{e.remove(),Ls()}}let Ts="compte";function eo(){if(O||!d.user||!W||d.sheetView||document.hidden||ot()||!Ct()||Notification.permission!=="default"||w.get("ydp_push_on"))return;const e=w.get("ydp_push_ask_compte")?Ts:"compte";if(w.get(`y\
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
const t=i("#btn-push",e);if(!t)return;const s=i("#push-sub",e),n=async()=>{const c=Notification.permission,r=c==="granted"?await Ft().catch(()=>null):null;if(c==="denied"){t.hidden=!0,s.textContent="Les notifications sont bloquées pour cette appli : autorise-les dans les réglages du téléphone.";return}t.hidden=!1,t.disabled=!1,t.textContent=r?"Désactiver les alertes":"Activer les alertes",t.className=
r?"btn btn-ghost":"btn btn-primary",t.dataset.on=r?"1":"",a&&(a.hidden=!r),o.hidden=!0,r&&$.mealReminder().then(u=>{o.hidden=!1,o.dataset.on=u?"1":"",o.textContent=u?"Arrêter le rappel du samedi midi":"Remettre le rappel du samedi midi"}).catch(()=>{})},o=i("#btn-rappel",e);o.onclick=async()=>{o.disabled=!0;try{const c=await $.mealReminder(!o.dataset.on);S(c?"Rappel du samedi remis":"Rappel du sa\
medi arrêté"),await n()}catch(c){S(c.message||"Réessaie dans un instant.")}o.disabled=!1};const a=i("#btn-push-test",e);a&&(a.onclick=async()=>{a.disabled=!0;const c=a.textContent;a.textContent="Envoi…";try{const r=await Ft().catch(()=>null);r&&await $.savePushSubscription(r.toJSON()).catch(()=>{});const u=await $.pushTest(r?.endpoint);S(u?.message||(u?.ok?"Notification envoyée":"Envoi impos\
sible"),4500)}catch(r){S(r.message||"Envoi impossible")}a.textContent=c,a.disabled=!1}),t.onclick=async()=>{if(t.disabled=!0,t.dataset.on){w.set("ydp_push_on",null);const c=await Ft().catch(()=>null);c&&(await $.deletePushSubscription(c.endpoint).catch(()=>{}),await c.unsubscribe().catch(()=>{})),S("Alertes désactivées")}else await Ls();n()},n()}!O&&"serviceWorker"in navigator&&window.addEventListener(
"load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}));function jt(e){if(_e()){Cn("gps");return}const t=navigator.userAgent,s=/iPhone|iPad|iPod/.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,n=window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone,o=e==="off",a=o?s?["Ouvre <b>Réglages</b> du téléphone › <b>Confide\
ntialité et sécurité</b> › <b>Service de localisation</b>.","Active-le, puis descends sur <b>Safari</b> (ou l'appli) › <b>Lorsque l'app est active</b>."]:["Fais glisser le haut de l'écran vers le bas.","Active <b>Localisation</b> (ou <b>Position</b>)."]:s?n?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Choisis <b>Saf\
ari</b> (ou « Sites web Safari ») › <b>Lorsque l'app est active</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Dans Safari, touche <b>aA</b> (ou l'icône à gauche de l'adresse) › <b>Réglages du site web</b>.","<b>Position</b> › <b>Autoriser</b> (ou « Demander »).","Si ça ne marche pas : Réglages du téléphone › Confidentialité › Service de localisation › Safari › <b>Lorsque l'app e\
st active</b>."]:n?["Appui long sur l'icône <b>Y'a du peuple ?</b> › <b>Infos sur l'appli</b>.","<b>Autorisations</b> › <b>Position</b> › <b>Autoriser</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Touche l'icône à gauche de l'adresse (🔒 ou ⚙️) en haut.","<b>Autorisations</b> (ou Paramètres du site) › <b>Position</b> › <b>Autoriser</b>.","Recharge la page."];j("gpshelp",`\

    <div class="sheet-head">
      <div class="grow"><h2>${o?"Active la localisation":"Autorise la localisation"}</h2>
        <div class="sub">${o?"La localisation du téléphone est coupée.":"Elle a été refusée : le navigateur ne peut plus la redemander tout seul."}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <ol class="gps-steps">${a.map(c=>`<li>${c}</li>`).join("")}</ol>
    <div class="hint">Ta position sert à trouver les restos proches et à signaler. On ne l'enregistre pas et les autres ne la voient jamais.</div>
    <button class="btn btn-primary" id="btn-gps-retry" style="width:100%">Réessayer</button>`),i("#btn-close").onclick=C,i("#btn-gps-retry").onclick=()=>{C(),be()}}function so(){S("Sans la localisation, tu ne peux pas signaler. Touche ici pour l'activer.",7e3),setTimeout(()=>{!ye()&&!d.sheetView&&!B()&&ut()},7200)}function pa(){const e=document.createElement("div");e.className="badge-pop tuto-pop",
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
    </div>`,document.body.appendChild(e),requestAnimationFrame(()=>e.classList.add("show"));const t=()=>{e.classList.remove("show"),e.classList.add("hide"),setTimeout(()=>e.remove(),260)};i(".tuto-skip",e).onclick=()=>{t(),ye()||ut()},i(".bp-btn",e).onclick=()=>{t(),N("refus-cherche-ville"),i("#btn-search").click()},i(".pr-avis",e).onclick=()=>{t(),N("refus-change-avis"),jt("denied")}}function be(e=!1){
if(!navigator.geolocation){S("Ce navigateur ne donne pas la position.");return}navigator.geolocation.getCurrentPosition(t=>{xs(t),at=!1,e&&(N("position-ok"),gt(d.gps.lat,d.gps.lng)),We(),k.flyTo({center:[d.gps.lng,d.gps.lat],zoom:e?ws(d.gps):14}),d.sheetView==="detail"&&d.selectedId&&X(d.selectedId),qe(!0)},t=>{if(e){N(t.code===1?"position-refusee":"position-introuvable"),t.code===1?pa():so();return}
t.code===1?jt("denied"):t.code===2?jt("off"):S("Position introuvable pour l'instant, réessaie dehors ou dans un instant.")},{enableHighAccuracy:!0,maximumAge:3e4,timeout:15e3})}window.askLocation=be,i("#toast").addEventListener("click",()=>{i("#toast").dataset.action==="gps"&&(i("#toast").hidden=!0,be())}),i("#btn-locate").addEventListener("click",()=>{const e=B();e?k.flyTo({center:[e.lng,e.lat],
zoom:14}):be()});function ma(e){const t=i("#offline");t.innerHTML=`<span>📡 ${b(e)}</span><button type="button">Réessayer</button>`,t.hidden=!1,t.querySelector("button").onclick=()=>location.reload()}window.addEventListener("offline",()=>ma("Pas de connexion internet.")),window.addEventListener("online",()=>{d.establishments.size?(i("#offline").hidden=!0,Ye()):location.reload()});let ve=!1;function Re(){
if(ve)return;ve=!0,w.set("ydp_v",wt);const e=document.documentElement;e.classList.add("boot-out"),setTimeout(()=>e.classList.remove("booting","boot-out"),450)}async function no(){O&&(i("#demo-banner").hidden=!1),$.onAuthChange(Jn,jn);const e=await $.getUser().catch(()=>null);e&&$.cameFromRecoveryLink()&&setTimeout(jn,2500),le("user"),Jn(e).catch(()=>{}),document.body.classList.add("intro"),k.jumpTo(
Mt),!e&&!new URLSearchParams(location.search).has("carte")&&(te.welcome=!0,Yn(),Re()),setTimeout(Re,6e3);const t=new URLSearchParams(location.search).get("r");try{Ya()?(te.cached=!0,le("est"),ce(),t&&!d.establishments.has(t)?await vt().catch(()=>{}):(Date.now()-an>Za||Ht())&&vt().catch(()=>{})):(await vt(),le("est"))}catch(s){Re(),ma(navigator.onLine===!1?"Pas de connexion internet.":s.message||"I\
mpossible de charger les restaurants.");return}i("#offline").hidden=!0,We(),i("#welcome").hidden&&w.get("ydp_tuto")?qe():navigator.geolocation&&Xn().then(s=>{s==="granted"&&qe()});{const s=B()||ye();s&&gt(s.lat,s.lng)}if(t&&d.establishments.has(t))W=Ss=!0,Re(),i("#welcome").hidden=!0,Ge=!0,k.jumpTo({center:[d.establishments.get(t).lng,d.establishments.get(t).lat],zoom:15}),nt(),Z(t);else if(O&&new URLSearchParams(
location.search).has("resto")){W=!0,Re(),i("#welcome").hidden=!0,Ge=!0;const s=d.establishments.get("1410c6a8-46d9-4d6c-83f2-c98b8c7a4c42");s&&k.jumpTo({center:[s.lng,s.lat],zoom:13.5}),nt(),V("reglages").then(()=>setTimeout(()=>i("#sheet-body .set-resto")?.scrollIntoView({block:"start",behavior:"smooth"}),350)).catch(()=>{})}else i("#welcome").hidden&&ks();await Ye(),le("statuts"),setInterval(()=>{
document.hidden||Ye(!0)},He),document.addEventListener("visibilitychange",()=>{document.hidden||(Ye(),vn())})}no(),window.__ydp={state:d,map:k,openDetail:Z,openReport:tt,openAccount:ie,openSearch:An,openShare:Qe,renderAccount:V,renderAuth:Y},(()=>{const e=i("#cards"),t=()=>{const s=e.offsetHeight||140;document.documentElement.style.setProperty("--cards-h",s+"px")};window.ResizeObserver&&new ResizeObserver(
t).observe(e),window.addEventListener("resize",t),t()})(),(()=>{const e=i("#sheet");let t=null,s=0,n=0;const o=c=>!e.classList.contains("full")&&(c.target.closest(".sheet-grip")||c.target.closest(".sheet-head")&&!c.target.closest("button, a, input"));e.addEventListener("touchstart",c=>{o(c)&&(t=c.touches[0].clientY,s=0,n=Date.now(),e.style.transition="none")},{passive:!0}),window.addEventListener(
"touchmove",c=>{t!==null&&(s=Math.max(0,c.touches[0].clientY-t),e.style.setProperty("--drag",s+"px"),s>4&&c.preventDefault())},{passive:!1});const a=()=>{if(t===null)return;t=null;const c=s>40&&s/Math.max(1,Date.now()-n)>.5;e.style.transition="transform .2s ease",s>110||c?(e.style.setProperty("--drag",e.offsetHeight+"px"),setTimeout(()=>{C(),e.style.transition="",e.style.setProperty("--drag","0px")},
200)):(e.style.setProperty("--drag","0px"),setTimeout(()=>{e.style.transition=""},200))};window.addEventListener("touchend",a),window.addEventListener("touchcancel",a)})();const rt=["#14B8A6","#0B1F3A","#F5A524","#22C55E","#0D9488","#1E3A5F","#F97316","#EAB308"];function lt(e=0){const t=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Paris"}).slice(0,7).split("-").map(Number);return new Date(
Date.UTC(t[0],t[1]-1+e,1)).toISOString().slice(0,10)}const fa=e=>{const t=new Date(`${e}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return t.charAt(0).toUpperCase()+t.slice(1)};function Pt(e){const t=Math.floor(4294967295/e)*e,s=new Uint32Array(1);do crypto.getRandomValues(s);while(s[0]>=t);return s[0]%e}function ao(){const e=window.AudioContext||window.webkitAudioContext;
if(!e)return{tick(){},win(){},muted:!0};const t=new e,s=t.createGain();s.gain.value=.9,s.connect(t.destination);const n=(a,c,r,u="triangle",f=.3)=>{const p=t.createOscillator(),v=t.createGain();p.type=u,p.frequency.setValueAtTime(a,c),v.gain.setValueAtTime(1e-4,c),v.gain.exponentialRampToValueAtTime(f,c+.01),v.gain.exponentialRampToValueAtTime(1e-4,c+r),p.connect(v),v.connect(s),p.start(c),p.stop(
c+r+.05)};let o=0;return{muted:!1,resume(){t.state==="suspended"&&t.resume()},tick(){if(this.muted)return;const a=t.currentTime;a-o<.035||(o=a,n(1800,a,.035,"square",.12),n(900,a,.05,"triangle",.1))},win(){if(this.muted)return;const a=t.currentTime+.05;[[523,0],[659,.12],[784,.24],[1047,.36]].forEach(([c,r])=>n(c,a+r,.22,"triangle",.28)),[523,659,784,1047].forEach(c=>n(c,a+.52,1.1,"triangle",.18)),
[1568,2093].forEach((c,r)=>n(c,a+.56+r*.1,.5,"sine",.08))}}}async function ba(e=lt(-1)){C(),document.getElementById("wheel")?.remove();const t=e<lt(0),s=document.createElement("div");s.id="wheel",s.innerHTML=`<button class="wh-x" aria-label="Fermer">✕</button><button class="wh-snd" aria-label="Son">🔊</button>
    <div class="wh-head"><img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><div class="wh-t">Tirage au sort</div><div class="wh-m">${fa(e)}${t?"":" · essai"}</div></div>
    <div class="wh-stage"><div class="wh-ptr"></div><canvas width="900" height="900"></canvas><div class="wh-hub"></div></div>
    <div class="wh-now">⏳</div>
    <div class="wh-info"></div>
    <div class="wh-actions"><button class="btn btn-dark wh-go" disabled>Lancer la roue 🎡</button>
      <div class="wh-tabs"><button data-m="${lt(-1)}" class="${t?"on":""}">${fa(lt(-1))}</button><button data-m="${lt(0)}" class="${t?"":"on"}">Essai (mois en cours)</button></div></div>
    <div class="wh-win" hidden></div>`,document.body.appendChild(s);const n=h=>s.querySelector(h),o=ao();o.muted=w.get("ydp_wheel_mute")==="1",n(".wh-snd").textContent=o.muted?"🔇":"🔊",n(".wh-snd").onclick=()=>{o.muted=!o.muted,w.set("ydp_wheel_mute",o.muted?"1":null),n(".wh-snd").textContent=o.muted?"🔇":"🔊"},n(".wh-x").onclick=()=>s.remove(),s.querySelectorAll(".wh-tabs button").forEach(
h=>{h.onclick=()=>{s.classList.contains("spinning")||ba(h.dataset.m)}});let a;try{a=await $.drawWheel(e)}catch(h){n(".wh-now").textContent=h.message;return}if(!a?.ok){n(".wh-now").textContent=a?.message||"Indisponible.";return}const c=(a.entries||[]).filter(h=>h.tickets>0),r=c.reduce((h,x)=>h+x.tickets,0),u=(h,x)=>`${h.toLocaleString("fr-FR")} ${x}${h>1?"s":""}`;if(n(".wh-info").textContent=`${u(c.
length,"participant")} · ${u(r,"ticket")}`,!c.length){n(".wh-now").textContent="Personne sur la roue pour ce mois-ci.";return}let f=0;const p=c.map((h,x)=>{const M=f;return f+=h.tickets/r*2*Math.PI,{...h,a0:M,a1:f,color:rt[x%rt.length]}});p.length>1&&p[p.length-1].color===p[0].color&&(p[p.length-1].color=rt[p.length%rt.length===0?1:p.length%rt.length]);const v=n("canvas"),m=v.getContext("2d"),_=440,
g=450;let E=0;const R=()=>{m.clearRect(0,0,900,900),m.save(),m.translate(g,g),m.rotate(E),p.forEach(h=>{m.beginPath(),m.moveTo(0,0),m.arc(0,0,_,h.a0-Math.PI/2,h.a1-Math.PI/2),m.closePath(),m.fillStyle=h.color,m.fill(),p.length>1&&(m.strokeStyle="#fff",m.lineWidth=4,m.stroke());const x=h.a1-h.a0;if(x>.13){m.save(),m.rotate((h.a0+h.a1)/2-Math.PI/2);const M=Math.max(22,Math.min(44,x*150));m.font=`800\
 ${M}px Inter, system-ui, sans-serif`,m.fillStyle=["#F5A524","#22C55E","#EAB308"].includes(h.color)?"#0B1F3A":"#fff",m.textAlign="right",m.textBaseline="middle";let D=h.pseudo;for(;m.measureText(D).width>_-120&&D.length>3;)D=`${D.slice(0,-2)}…`;m.fillText(D,_-26,0),m.restore()}}),m.restore(),m.beginPath(),m.arc(g,g,_,0,2*Math.PI),m.lineWidth=10,m.strokeStyle="#fff",m.stroke()},l=()=>{const h=(-E%
(2*Math.PI)+2*Math.PI)%(2*Math.PI);return p.find(x=>h>=x.a0&&h<x.a1)||p[p.length-1]};R(),n(".wh-now").textContent=t&&a.done?"":"Prêt ?";const y=(h,x)=>{const M=Math.round(1e3*h.tickets/r)/10;n(".wh-win").innerHTML=`<div class="bp-confetti">${Array.from({length:18},(D,z)=>`<i style="--i:${z}"></i>`).join("")}</div>
      <div class="wh-win-t">🎉 Bravo</div><div class="wh-win-p">${b(h.pseudo)}</div>
      <div class="wh-win-s">${u(h.tickets,"ticket")} sur ${r.toLocaleString("fr-FR")} (${String(M).replace(".",",")} % de chances)</div>
      <div class="wh-win-n">${x||""}</div>`,n(".wh-win").hidden=!1};if(t&&a.done){const h=p.find(x=>x.pseudo===a.done.pseudo)||{pseudo:a.done.pseudo,tickets:a.done.tickets};y(h,`Tirage officiel enregistré le ${new Date(a.done.created_at).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}.`),n(".wh-go").textContent="Tirage déjà fait ✅";
return}const T=n(".wh-go");T.disabled=!1,T.onclick=()=>{T.disabled=!0,s.classList.add("spinning"),n(".wh-win").hidden=!0,o.resume();const h=Pt(r);let x=0,M=p[0];for(const oe of p){if(h<x+oe.tickets){M=oe;break}x+=oe.tickets}const D=M.a0+(M.a1-M.a0)*(.15+.7*(Pt(1e3)/1e3)),z=E,q=z-z%(2*Math.PI),U=Math.min(22,6+Math.round(p.length/5))+Pt(3),A=q-D-2*Math.PI*U,I=Math.min(1e4,7e3+p.length*30)+Pt(1200),Ie=performance.
now();let ze=null,Be=Math.floor(E/(Math.PI/16));const G=oe=>1-Math.pow(1-oe,4),ue=oe=>{const As=Math.min(1,(oe-Ie)/I);E=z+(A-z)*G(As),R();const qt=l(),Ms=Math.floor(E/(Math.PI/16));if(Ms!==Be&&(Be=Ms,o.tick()),qt!==ze&&(ze=qt,n(".wh-now").textContent=qt.pseudo),As<1){requestAnimationFrame(ue);return}if(s.classList.remove("spinning"),n(".wh-now").textContent=M.pseudo,o.win(),!t){y(M,"Essai : rien n\
'est enregistré."),T.disabled=!1,T.textContent="Relancer (essai) 🎡";return}y(M,"Enregistrement…"),$.saveDraw(e,M.pseudo).then(Le=>{n(".wh-win-n").textContent=Le?.ok?"Tirage officiel enregistré ✅":Le?.message||"Pas enregistré.",T.textContent=Le?.ok?"Tirage déjà fait ✅":"Lancer la roue 🎡",Le?.ok||(T.disabled=!1)}).catch(Le=>{n(".wh-win-n").textContent=Le.message,T.disabled=!1})};requestAnimationFrame(
ue)}}const io=5;let De=history.state?.ydp||0,Es=!1;const va=()=>{if(!document.querySelector(".quitter"))for(;De<io;)history.pushState({ydp:++De},"")};function oo(){const e=document.createElement("div");e.className="badge-pop quitter",e.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Fermer l'appli">
      <div class="tuto-icon">👋</div>
      <div class="bp-name">Tu veux fermer l'appli ?</div>
      <div class="bp-sub">Refais le geste retour pour la fermer.</div>
      <button type="button" class="btn btn-primary bp-btn">Rester sur la carte</button>
    </div>`,document.body.appendChild(e),requestAnimationFrame(()=>e.classList.add("show"));const t=()=>{e.remove(),va()};e.onclick=s=>{(s.target===e||s.target.closest(".bp-btn"))&&t()},document.addEventListener("visibilitychange",()=>{document.hidden&&e.remove()},{once:!0})}function ro(){const e=[...document.querySelectorAll(".badge-pop:not(.hide), .tuto-pop:not(.hide)")].pop(),t=document.querySelector(
"#wheel .wh-x");if(e){(e.querySelector(".tuto-skip, .vi-bas .btn")||e.querySelector(".bp-btn"))?.click();return}if(t){t.click();return}if(d.sheetView==="account"&&i("#push-card")){V();return}if(d.sheetView){const s=i("#btn-back")||i("#btn-close");s?s.click():C();return}Xe()&&oo(),Es=!0,De?history.go(-De):ga()}const ga=()=>{Es=!1,Xe()||history.back()};!/iPhone|iPad|iPod/.test(navigator.userAgent)&&
!(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)&&(["pointerup","click"].forEach(e=>document.addEventListener(e,t=>{t.isTrusted&&va()},!0)),window.addEventListener("popstate",e=>{const t=e.state?.ydp||0,s=t<De;De=t,Es?ga():s&&ro()})),["gesturestart","gesturechange"].forEach(e=>document.addEventListener(e,t=>{t.target.closest?.("#map")||t.preventDefault()},{passive:!1}));
