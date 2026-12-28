/*! © 2026 Y'a du peuple ? (yadupeuple.fr). Tous droits réservés : copie et réutilisation interdites sans accord écrit. */
import{api as w,DEMO as B}from"./api.js?v=323";import{MAP_STYLE_URL as ta,DEFAULT_CENTER as sa,DEFAULT_ZOOM as na,CONTACT_EMAIL as aa,GOOGLE_CLIENT_ID as hs,ROUTE as ys,REFRESH_MS as Pe}from"./config.js?v=323";import{LEVELS as yt,LEVEL_INFO as V,WAIT_INFO as Xe,NO_INFO as wt,levelInfo as $t,describeStatus as Y,mainStatus as re,brandShort as ws,theoryLevelAt as oa,parisNow as $s,distanceM as $e,fmtDistance as se,
ago as ks,levelFromPercent as ia,gDay as _s,dayHours as ra,openDuringHour as la,openState as ke,hoursLines as xs,estimateRoute as Ss,fmtDuration as Ls}from"./levels.js?v=323";import{airbnbize as ca,addShieldImage as da}from"./mapstyle.js?v=323";import{BRAND_PATHS as ua}from"./brands.js?v=323";import{suggestEmail as Ts}from"./email-check.js?v=323";import{animeAccueil as Es,fermeAccueil as pa}from"./accueil.js?v=323";
const l={user:null,profile:null,establishments:new Map,markers:new Map,favorites:new Set,selectedId:null,gps:null,sheetView:null,hours:{},driveHours:{}},i=(e,t=document)=>t.querySelector(e),ma=/WebGL context|ResizeObserver loop|^Script error\.?$|Load failed|Failed to fetch|NetworkError|AbortError|The user aborted/i,kt=e=>e&&String(e).replace(/#[^\s:)]*/g,"");function As(e,t={}){const s=kt(String(e||
"").trim());if(!s||ma.test(s))return;let n="?";try{n=Jt}catch{}w.logError?.(s,{...t,source:kt(t.source),stack:kt(t.stack),screen:l.sheetView||(document.getElementById("welcome")?.hidden===!1?"accueil":"carte"),version:n})}window.addEventListener("error",e=>{e.message&&As(e.message,{source:(e.filename||"").replace(location.origin,""),line:e.lineno,stack:e.error?.stack})}),window.addEventListener("u\
nhandledrejection",e=>{const t=e.reason;t?.name!=="ApiError"&&(/dispatchToBridge|logLoginFormFocused/.test(t?.stack||"")||As(t?.message||String(t),{source:"promise",stack:t?.stack}))});const b=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),_={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{t==null?localStorage.removeItem(
e):localStorage.setItem(e,t)}catch{}}},fa=["a0c88505-a026-42cd-95e1-cad71c0c196c"],_t=()=>B||fa.includes(l.user?.id);function me(){if(!_t())return null;const e=_.get("ydp_test_pos");if(!e)return null;const[t,s]=e.split(",").map(n=>Number(n.trim()));return Number.isFinite(t)&&Number.isFinite(s)?{lat:t,lng:s,accuracy:10,test:!0}:null}function z(){return me()||l.gps}let Ms;function S(e,t=2600){const s=i(
"#toast");s.textContent=e,s.dataset.action=/localisation/i.test(e)?"gps":"",s.style.cursor=s.dataset.action?"pointer":"",s.hidden=!1,clearTimeout(Ms),Ms=setTimeout(()=>{s.hidden=!0},t)}const Fs={version:8,sources:{},layers:[{id:"fond",type:"background",paint:{"background-color":"#EEF1F4"}}]};function ba(){try{const e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("w\
ebgl"))}catch{return!1}}if(!ba()){document.documentElement.classList.remove("booting");const e=document.createElement("div");e.className="no-webgl",e.innerHTML=`<img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><p><b>La carte ne peut pas s'afficher sur cet appareil.</b></p><p>L'accélération graphique du navigateur est désactivée. Essaie avec Chrome ou Safari à jour, ou active l'accélération ma\
térielle dans les réglages du navigateur.</p>`;const t=i("#welcome");throw!_.get("ydp_known_account")&&!/[?&](carte|r)\b/.test(location.search)?(t.hidden=!1,Es(t),e.insertAdjacentHTML("beforeend",'<button class="btn btn-dark">Retour</button>'),e.lastChild.onclick=()=>e.remove(),t.querySelectorAll(".btn, [data-go]").forEach(s=>{s.onclick=()=>document.body.appendChild(e)})):document.body.appendChild(
e),new Error("WebGL context indisponible")}const $=new maplibregl.Map({container:"map",style:Fs,center:sa,zoom:na,attributionControl:!1,fadeDuration:0,maxTileCacheSize:400,dragRotate:!1,pitchWithRotate:!1});$.touchZoomRotate.disableRotation(),$.addControl(new maplibregl.AttributionControl({compact:!0}),"top-left");const xt=()=>document.querySelectorAll(".maplibregl-ctrl-attrib").forEach(e=>e.classList.
remove("maplibregl-compact-show")),K={t:{},sw:!!navigator.serviceWorker?.controller,cached:!1,welcome:!1,saved:!1},ne=e=>{K.t[e]==null&&(K.t[e]=Math.round(performance.now()))};function Ps(){if(!K.saved){K.saved=!0;try{const e=JSON.parse(localStorage.getItem("ydp_perf")||"[]");e.unshift({d:Date.now(),t:K.t,sw:K.sw,cached:K.cached,welcome:K.welcome,demo:B,net:navigator.connection?.effectiveType||""}),
localStorage.setItem("ydp_perf",JSON.stringify(e.slice(0,12)))}catch{}}}setTimeout(Ps,12e3),$.on("load",()=>{ne("style"),xt()}),$.once("idle",()=>ne("idle")),$.on("styledata",xt),$.on("movestart",xt),$.on("styleimagemissing",e=>{e.id==="ydp-shield"&&da($)}),B&&new URLSearchParams(location.search).has("nomap")||$.setStyle(ta,{transformStyle:ca});let Cs=!1;$.on("error",e=>{!Cs&&!$.isStyleLoaded()&&(Cs=
!0,console.warn("Fond de carte indisponible",e?.error),$.setStyle(Fs))});const St=new Map,Ce=e=>St.get(e)||null;async function js(){try{const e=await w.partners();St.clear();for(const t of e||[])St.set(t.id,t)}catch{}}function Rs(e){const t=new Date(e),s=new Date,n=t.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," h ");return t.toDateString()===s.toDateString()?`jusqu'à\
 ${n}`:`jusqu'au ${t.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`}function va(e){const t=Ce(e.id);if(!t)return"";const s=t.offer;return`<div class="partner-box">
    <div class="pb-head"><span class="pb-badge">⭐ Partenaire${t.founder?" fondateur":""}</span>${t.tagline?`<span class="pb-tag">${b(t.tagline)}</span>`:""}</div>
    ${s?`<div class="offer"><div class="offer-t">🎁 ${b(s.title)}</div>${s.details?`<div class="offer-d">${b(s.details)}</div>`:""}<div class="offer-e">${s.only_when_calm?"Offre heures creuses · ":""}${Rs(s.ends_at)}</div></div>`:""}
    ${t.link_url||t.phone?`<div class="pb-actions">
      ${t.link_url?`<a class="btn btn-dark" data-ptrack href="${b(t.link_url)}" target="_blank" rel="noopener">${b(t.link_label||"Voir le site")}</a>`:""}
      ${t.phone?`<a class="btn btn-ghost" data-ptrack href="tel:${b(t.phone.replace(/\s/g,""))}">📞 Appeler</a>`:""}
    </div>`:""}
  </div>`}const ga=["McDonald's","Burger King","KFC","Quick","Subway","O'Tacos","Starbucks","Five Guys","Popeyes","Chamas Tacos","Chicken Street","Bioburger"],ha=[["calme",V.calme],["modere",V.modere],["frequente",V.frequente],["tres_frequente",V.tres_frequente]],x=(()=>{try{const e=JSON.parse(_.get("ydp_filters")||"{}");return{brands:new Set(e.brands||[]),levels:new Set((e.levels||[]).filter(t=>t!==
"aucune")),open:!!e.open,drive:!!e.drive,highway:!!e.highway}}catch{return{brands:new Set,levels:new Set,open:!1,drive:!1,highway:!1}}})(),Lt=()=>x.brands.size>0||x.levels.size>0||x.open||x.drive||x.highway,qs=()=>{x.brands.clear(),x.levels.clear(),x.open=x.drive=x.highway=!1};function Tt(){_.set("ydp_filters",JSON.stringify({brands:[...x.brands],levels:[...x.levels],open:x.open,drive:x.drive,highway:x.
highway}));const e=x.brands.size+x.levels.size+(x.open?1:0)+(x.drive?1:0)+(x.highway?1:0),t=i("#filter-badge");t&&(t.hidden=!e,t.textContent=e),i("#btn-filter")?.classList.toggle("on",e>0)}const _e=e=>!!(e.has_drive&&l.driveHours?.[e.id]),je=(e,t)=>ke(t==="drive"&&_e(e)?l.driveHours[e.id]:l.hours?.[e.id]),Ds=e=>e.brand==="McDonald's"&&e.has_dine_in&&_e(e)&&JSON.stringify(l.hours?.[e.id])===JSON.stringify(
l.driveHours[e.id])&&l.driveHours[e.id].some(t=>t.some(([,s])=>s>1320)),Re=e=>{if(!Ds(e)||!ke(l.hours[e.id])?.open)return!1;const{h:t}=$s();return t>=22||t<7};function le(e){const t=ke(l.hours?.[e.id]);if(!_e(e))return t;const s=je(e,"drive");return e.has_dine_in?Re(e)&&s?.open?{...s,by:"drive"}:!t?.open&&s?.open?{...s,by:"drive"}:t:s}function ya(e){const t=le(e);return t&&!t.open?"aucune":Y(re(e)).
level||"aucune"}const wa=e=>!!(x.drive?je(e,"drive"):le(e))?.open;function qe(e){return!(x.brands.size&&!x.brands.has(e.brand)||x.drive&&!e.has_drive||x.highway&&!e.on_highway||x.open&&!wa(e)||x.levels.size&&!x.levels.has(ya(e)))}const $a=[[-5.2,41.3],[9.6,51.1]];function Qe(){try{return JSON.parse(localStorage.getItem("ydp_view")||"null")}catch{return null}}function ka(){if($.getZoom()<9)return;const e=$.
getCenter();try{localStorage.setItem("ydp_view",JSON.stringify({lng:+e.lng.toFixed(4),lat:+e.lat.toFixed(4),zoom:+$.getZoom().toFixed(1)}))}catch{}}function Et(){const e=i("#zone-pick");e.innerHTML='<span>Tous les fast-foods de France sont là.</span><button type="button" data-find="1">🔍 Ma ville</button><button type="button" class="zp-x" aria-label="Fermer">✕</button>',e.hidden=!1,e.querySelector(
"[data-find]").onclick=()=>{e.hidden=!0,i("#btn-search").click()},e.querySelector(".zp-x").onclick=()=>{e.hidden=!0},setTimeout(()=>{e.hidden=!0},12e3)}function _a(){const e=$.getBounds(),t=$.getCenter(),s=[...l.establishments.values()].filter(qe);if(!s.length||s.some(a=>e.contains([a.lng,a.lat])))return;const n=new maplibregl.LngLatBounds(t,t);s.map(a=>({e:a,d:$e(t.lat,t.lng,a.lat,a.lng)})).sort(
(a,o)=>a.d-o.d).slice(0,3).forEach(({e:a})=>n.extend([a.lng,a.lat])),$.fitBounds(n,{padding:{top:90,bottom:200,left:40,right:40},duration:1200})}function xa(){const e=[...new Set([...ga,...[...l.establishments.values()].map(a=>a.brand).filter(Boolean)])],t=()=>{if(x.levels.size&&!Dt)return"Voir les restos";const a=[...l.establishments.values()].filter(qe).length;return`Voir ${a} resto${a>1?"s":""}`},
s=()=>{R("filters",`
      <div class="sheet-head">
        <div class="grow"><h2>Filtrer</h2><div class="sub">Choisis ce que tu veux voir sur la carte</div></div>
        <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
      </div>
      <div class="section-title">Affluence</div>
      <div class="fchips">${ha.map(([o,c])=>`<button type="button" class="fchip ${x.levels.has(o)?"on":""}" data-level="${o}"><span class="dot" style="background:${c.color}"></span>${b(c.label)}</button>`).join("")}</div>
      <div class="section-title">Enseignes</div>
      <div class="fchips">${e.map(o=>`<button type="button" class="fchip ${x.brands.has(o)?"on":""}" data-brand="${b(o)}">${b(o)}</button>`).join("")}</div>
      <div class="section-title">Pratique</div>
      <div class="fchips"><button type="button" class="fchip ${x.open?"on":""}" data-toggle="open"><span class="emo">🕒</span>Ouvert maintenant</button><button type="button" class="fchip ${x.drive?"on":""}" data-toggle="drive"><span class="emo">🚗</span>Avec drive</button><button type="button" class="fchip ${x.highway?"on":""}" data-toggle="highway"><span class="emo">🛣️</span>Aires d'autorout\
e</button></div>
      <div class="filter-actions ${Lt()?"":"single"}">
        ${Lt()?'<button type="button" class="btn btn-ghost" id="btn-freset">Effacer</button>':""}
        <button type="button" class="btn btn-primary" id="btn-fok">${t()}</button>
      </div>`);const a=i("#sheet-body").scrollTop;return i("#btn-close").onclick=A,i("#btn-fok").onclick=()=>{A(),_a()},i("#btn-freset")&&(i("#btn-freset").onclick=()=>{qs(),n()}),document.querySelectorAll("#sheet-body .fchip").forEach(o=>o.onclick=()=>{o.dataset.level?x.levels.has(o.dataset.level)?x.levels.delete(o.dataset.level):x.levels.add(o.dataset.level):o.dataset.brand?x.brands.has(o.dataset.
brand)?x.brands.delete(o.dataset.brand):x.brands.add(o.dataset.brand):x[o.dataset.toggle]=!x[o.dataset.toggle],n()}),a},n=()=>{const a=i("#sheet-body").scrollTop;Tt(),ae(),oe(),s(),i("#sheet-body").scrollTop=a;const o=()=>{l.sheetView==="filters"&&(i("#btn-fok").textContent=t())};x.highway&&Ks().then(o),x.levels.size&&Xs().then(o)};s()}function Sa(e){const t=le(e);if(t&&!t.open)return`<span class=\
"dot" style="background:#9CA3AF"></span>${b(ws(e))}`;const s=Y(re(e));return`<span class="dot${s.info.rank<0?"":" halo"}" data-rang="${s.info.rank}" style="background:${s.info.color};color:${s.info.color}"></span>${b(ws(e))}${Ce(e.id)?.offer?'<span class="gift" title="Offre du jour">🎁</span>':""}${La(e)}`}function La(e){const t=Math.floor((Date.now()-(e.status_at||Date.now()))/6e4),s=Math.min(...[
e.status_salle,e.status_drive].filter(n=>n?.state==="recent").map(n=>(n.last_report_minutes??0)+t));return s<=30?`<span class="signale">Signalé ${ks(s)}</span>`:""}function Ta(e){const t=document.createElement("button");t.className="pill",t.type="button",t.setAttribute("aria-label",e.name),t.addEventListener("click",a=>{a.stopPropagation(),U(e.id)});const n={marker:new maplibregl.Marker({element:t,
anchor:"center"}).setLngLat([e.lng,e.lat]),el:t,onMap:!1};return l.markers.set(e.id,n),n}function Ea(e,t){t.el.innerHTML=Sa(e);const s=le(e);t.el.classList.toggle("closed",!!(s&&!s.open)),t.el.classList.toggle("selected",l.selectedId===e.id),t.el.classList.toggle("focus",X===e.id),t.el.classList.toggle("a-signale",!!t.el.querySelector(".signale")),t.painted=!0}function ae(){for(const[e,t]of l.markers)
t.painted=!1;Mt()}const Is=46;let De=!1;const zs=()=>Math.round($.getZoom()*2)/2;let et=null,Hs=0,tt=!1;$.on("zoom",()=>{if(!De||zs()===et||tt&&$.getZoom()<7.5)return;const e=Date.now();e-Hs<200||(Hs=e,Mt())});const Aa=matchMedia("(prefers-reduced-motion: reduce)");let xe=new Map;function Bs(e,t){const s=t.get(e[0]);return s&&e.every(n=>t.get(n)===s)?s:null}function At(e,t,s,n){const a=e.getElement(),
o=$.project(e.getLngLat()),c=t?$.project(t.at):o,r=u=>u.x>-60&&u.y>-60&&u.x<innerWidth+60&&u.y<innerHeight+60;if(Aa.matches||document.hidden||!a.animate||!(r(o)||r(c)))return n?.(),null;const d={translate:`${c.x-o.x}px ${c.y-o.y}px`,opacity:0,offset:s?1:0},v=a.animate([d],{duration:s?220:320,easing:"ease-out",fill:s?"forwards":"none"});return n&&(v.onfinish=()=>{n(),v.cancel()}),v}const st=[];let X=null;
const nt=new Map;function Mt(){const e=new Map(nt);nt.clear(),et=zs();const t=xe,s=[];xe=new Map,st.length=0;const n=$.getBounds(),a=(n.getEast()-n.getWest())*1.5,o=(n.getNorth()-n.getSouth())*1.5,c=n.getWest()-a,r=n.getEast()+a,d=n.getSouth()-o,v=n.getNorth()+o,u=et<9?Is*1.6:Is,g=512*Math.pow(2,et),m=f=>(f+180)/360*g,p=f=>{const k=Math.sin(f*Math.PI/180);return(.5-Math.log((1+k)/(1-k))/(4*Math.PI))*
g},y=new Map;if(!De){for(const f of e.values())f.remove();for(const[,f]of l.markers)f.onMap&&(f.marker.remove(),f.onMap=!1);return}for(const f of l.establishments.values()){if(f.lng<c||f.lng>r||f.lat<d||f.lat>v||!qe(f))continue;const k=m(f.lng),E=p(f.lat),h=Math.floor(k/u),T=Math.floor(E/u),C=h+":"+T;let D=y.get(C);D||y.set(C,D={m:[],sx:0,sy:0,cx:h,cy:T,k:C}),D.m.push(f),D.sx+=k,D.sy+=E}const L=[...y.
values()];L.forEach(f=>{f.x=f.sx/f.m.length,f.y=f.sy/f.m.length}),L.sort((f,k)=>k.m.length-f.m.length||(f.k<k.k?-1:1));for(const f of L)if(!f.dead)for(let k=-1;k<=1;k++)for(let E=-1;E<=1;E++){if(!k&&!E)continue;const h=y.get(f.cx+k+":"+(f.cy+E));if(!h||h.dead||h===f||h.m.length>f.m.length||h.m.length===f.m.length&&h.k<f.k||Math.hypot(f.x-h.x,f.y-h.y)>=u)continue;const T=f.m.length+h.m.length;f.x=(f.
x*f.m.length+h.x*h.m.length)/T,f.y=(f.y*f.m.length+h.y*h.m.length)/T,f.m=f.m.concat(h.m),h.dead=!0}const P=new Set;for(const f of L.filter(k=>!k.dead).map(k=>k.m)){if(f.length===1){const M=f[0],F=l.markers.get(M.id)||Ta(M);F.painted||Ea(M,F),F.onMap||(F.part?.cancel(),F.part=null,F.el.classList.remove("part"),F.marker.addTo($),F.onMap=!0,s.push([F.marker,[M.id]])),xe.set(M.id,{k:M.id,at:[M.lng,M.lat]}),
F.el.style.display="",P.add(M.id);continue}const k=f.reduce((M,F)=>M+F.lng,0)/f.length,E=f.reduce((M,F)=>M+F.lat,0)/f.length;let h=Y(re(f[0])).info;for(const M of f){const F=Y(re(M)).info;F.rank>h.rank&&(h=F)}const T=f.map(M=>M.id).sort(),C={k:T.join(","),at:[k,E]};for(const M of T)xe.set(M,C);const D=C.k+"|"+h.color+"|"+(f.some(M=>M.id===X)?"f":""),O=e.get(D);if(O){e.delete(D),O.setLngLat([k,E]),
nt.set(D,O),st.push(O);continue}const N=document.createElement("button");N.type="button",N.className="pill cluster"+(f.some(M=>M.id===X)?" focus":""),N.dataset.ids=f.map(M=>M.id).join(","),N.setAttribute("aria-label",`${f.length} restaurants`),N.innerHTML=`<span class="dot${h.rank<0?"":" halo"}" data-rang="${h.rank}" style="background:${h.color};color:${h.color}"></span>${f.length}`,N.addEventListener(
"click",M=>{M.stopPropagation(),Ma(f)});const ie=new maplibregl.Marker({element:N,anchor:"center"}).setLngLat([k,E]).addTo($);nt.set(D,ie),st.push(ie),s.push([ie,T])}for(const[f,k]of s){const E=Bs(k,t);E?.k!==k.join(",")&&At(f,E,!1)}for(const f of e.values()){const k=f.getElement().dataset.ids.split(","),E=Bs(k,xe);if(E&&E.k===k.slice().sort().join(",")){f.remove();continue}f.getElement().classList.
add("part"),At(f,E,!0,()=>f.remove())}for(const[f,k]of l.markers)!P.has(f)&&k.onMap&&(k.onMap=!1,k.el.classList.add("part"),k.part=At(k.marker,xe.get(f),!0,()=>{k.part=null,k.marker.remove()}));Vs(),!tt&&!Se&&Os();for(const f of document.getAnimations())f.animationName==="onde"&&f.startTime!==0&&(f.startTime=0)}function Os(){const e=[0,0,0,0];for(const s of document.querySelectorAll(".pill:not(.pa\
rt) .dot.halo")){const n=s.getBoundingClientRect();n.left>0&&n.right<innerWidth&&n.top>60&&n.bottom<innerHeight-160&&(e[s.dataset.rang]+=1)}const t=Math.max(...e);i(".brand-dot").style.color=t?$t(yt[e.lastIndexOf(t)]).color:""}let Se=!1,Ft=null,Pt=!0,Ct=!1;$.on("movestart",()=>{Se=!0,clearTimeout(Ft)}),$.on("moveend",()=>{Se=!1,clearTimeout(Ft),Ft=setTimeout(()=>{Se||(Mt(),ka(),Pt&&oe(),Pt=!0,Ct&&
(Ct=!1,ae()),Be())},250)});function Ma(e){const t=new maplibregl.LngLatBounds;e.forEach(n=>t.extend([n.lng,n.lat]));const s=$.cameraForBounds(t,{padding:{top:140,bottom:220,left:110,right:110}});if(s&&s.zoom>$.getZoom()+.6&&$.getZoom()<16){const n=Math.min(s.zoom-.4,$.getZoom()+2,15.5);$.easeTo({center:s.center,zoom:Math.max(n,$.getZoom()+.7),duration:450});return}R("cluster",`
    <div class="sheet-head">
      <div class="grow"><h2>${e.length} restaurants ici</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <ul class="list" id="cluster-list">${e.map(n=>{const a=Y(re(n));return`<li data-id="${n.id}" style="cursor:pointer">
        <span class="badge-ico" style="background:${a.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${a.info.color}"></span></span>
        <div class="grow"><div class="t">${b(n.name)}</div><div class="s">${b(n.city||"")} · ${b(a.info.label)}</div></div>
      </li>`}).join("")}</ul>`),i("#btn-close").onclick=A,i("#cluster-list").querySelectorAll("li[data-id]").forEach(n=>n.onclick=()=>U(n.dataset.id))}let Ns=null;function Vs(){const e=$.getZoom()<11.5;e!==Ns&&(Ns=e,$.getContainer().classList.toggle("map-compact",e))}$.on("zoom",Vs);let fe=null;function Ie(){const e=z();if(!e){fe?.remove(),fe=null;return}if(fe)Fa(e);else{const t=document.createElement(
"div");t.className="me-dot",fe=new maplibregl.Marker({element:t}).setLngLat([e.lng,e.lat]).addTo($)}}let ze=null,jt=0;function Fa(e){const t=performance.now(),s=jt?t-jt:1e3;jt=t,ze&&cancelAnimationFrame(ze.raf);const n=fe.getLngLat();if($e(n.lat,n.lng,e.lat,e.lng)>2e3||me()||document.hidden){ze=null,fe.setLngLat([e.lng,e.lat]);return}const o=Math.max(300,Math.min(s,2500)),c={from:n,to:e,t0:t,dur:o,
raf:0},r=d=>{const v=Math.min(1,(d-c.t0)/c.dur);fe.setLngLat([c.from.lng+(c.to.lng-c.from.lng)*v,c.from.lat+(c.to.lat-c.from.lat)*v]),v<1?c.raf=requestAnimationFrame(r):ze=null};c.raf=requestAnimationFrame(r),ze=c}const Us="ydp_est_cache_v4",Pa=6*36e5;let Gs=0;_.set("ydp_est_cache_v3",null);const Ws=["id","name","brand","city","address","lat","lng","has_dine_in","has_drive","on_highway"];function Ca(){
if(B)return!1;try{const e=JSON.parse(localStorage.getItem(Us)||"null");if(!e||Date.now()-e.t>24*36e5||!Array.isArray(e.rows))return!1;for(const t of e.rows){const s={};Ws.forEach((n,a)=>{s[n]=t[a]}),l.establishments.set(s.id,s)}return e.hours&&(l.hours=e.hours),e.drive&&(l.driveHours=e.drive),Gs=e.drive?e.t:0,l.establishments.size>0}catch{return!1}}async function at(){const[e,t]=await Promise.all(
[w.listEstablishments(),w.openingHours?w.openingHours().catch(()=>({})):{}]);l.hours=t?.hours||{},l.driveHours=t?.drive||{};const s=new Set(e.map(n=>n.id));for(const n of[...l.establishments.keys()])s.has(n)||(l.markers.get(n)?.marker.remove(),l.markers.delete(n),l.establishments.delete(n));for(const n of e)l.establishments.set(n.id,{...l.establishments.get(n.id),...n});if(!B)try{localStorage.setItem(
Us,JSON.stringify({t:Date.now(),rows:e.map(n=>Ws.map(a=>n[a])),hours:l.hours,drive:l.driveHours}))}catch{}ae(),oe()}const Js={lat:2,lng:3},He=[];function ja(){if($.getZoom()<7)return null;const e=$.getBounds(),t=$.getCenter(),s=Math.min((e.getNorth()-e.getSouth())/2*1.4,Js.lat/2),n=Math.min((e.getEast()-e.getWest())/2*1.4,Js.lng/2);return{s:t.lat-s,n:t.lat+s,w:t.lng-n,e:t.lng+n}}function Zs(e,t){return{
s:e-.6,n:e+.6,w:t-.9,e:t+.9}}function Ys(e){const t=Date.now();return He.some(s=>t-s.t<Pe&&s.s<=e.s&&s.n>=e.n&&s.w<=e.w&&s.e>=e.e)}let Zo;function Rt(e){for(const t of e){const s=l.establishments.get(t.id);s&&(s.status_salle=t.status_salle,s.status_drive=t.status_drive,s.status_at=Date.now())}Se?Ct=!0:(ae(),oe(!0)),l.sheetView==="detail"&&l.selectedId&&J(l.selectedId)}let qt=0;async function Ks(e){
if(!e&&Date.now()-qt<Pe)return;qt=Date.now();const t=await w.highwayStatuses().catch(()=>null);t?Rt(t):qt=0}let Dt=0,It=null;function Xs(){return!l.establishments.size||Date.now()-Dt<5*Pe?Promise.resolve():It||(It=w.allStatuses().then(e=>{const t=He.filter(n=>Date.now()-n.t<3*Pe),s=n=>t.some(a=>n.lat>=a.s&&n.lat<=a.n&&n.lng>=a.w&&n.lng<=a.e);Dt=Date.now(),Rt(e.flatMap(n=>n.ids.filter(a=>{const o=l.
establishments.get(a);return o&&!s(o)}).map(a=>({id:a,status_salle:n.s,status_drive:n.d}))))}).catch(()=>{}).finally(()=>{It=null}))}const zt=new Set;async function Ht(e){const t=[e.s,e.w,e.n,e.e].map(s=>s.toFixed(2)).join(",");if(!zt.has(t)){zt.add(t);try{const s=await w.statusesInBox(e.s,e.w,e.n,e.e).catch(()=>null);if(!s)return;for(He.push({...e,t:Date.now()});He.length>12;)He.shift();Rt(s)}finally{
zt.delete(t)}}}function ot(e,t){const s=Zs(e,t);Ys(s)||Ht(s)}async function Be(e=!1){if(!l.establishments.size)return;const t=ja(),s=l.selectedId&&l.establishments.get(l.selectedId),n=[js()];x.highway&&n.push(Ks(e)),x.levels.size&&n.push(Xs()),t&&(e||!Ys(t))?n.push(Ht(t)):!t&&s&&n.push(Ht(Zs(s.lat,s.lng))),await Promise.all(n)}function Ra(){const e=z();if(e)return e;const t=$.getCenter();return{lat:t.
lat,lng:t.lng}}function Qs(e,t){const s=Y(t);return`<span class="chip"><span class="dot" style="background:${s.info.color}"></span>${e} · ${b(s.info.label)}</span>`}const Bt=()=>/-(12-24|12-25|12-31|01-01)$/.test(ds());function qa(e){const t=le(e);return t?t.open&&Bt()?' · <span class="os-soon">🕒 À vérifier</span>':` · <span class="${t.open?t.closesSoon?"os-soon":"os-open":"os-closed"}">${t.
open?t.by==="drive"?t.closesSoon?"Drive ferme bientôt":"Drive ouvert":t.closesSoon?"Ferme bientôt":"Ouvert":"Fermé"}</span>`:""}function oe(e=!1){const t=i("#cards");if(!l.establishments.size){t.innerHTML="";return}const s=e?t.scrollLeft:0,n=e&&s>0?[...t.querySelectorAll(".card")].map(m=>m.dataset.id):[],a=Ra(),o=$.getBounds(),c=[...l.establishments.values()].filter(m=>o.contains([m.lng,m.lat])&&
qe(m));if(!c.length){t.innerHTML=Lt()?'<div class="cards-empty">Aucun restaurant ne correspond à tes filtres ici. <button type="button" class="link-btn" id="btn-funset">Retirer les filtres</button></div>':'<div class="cards-empty">Aucun restaurant dans cette zone. Dézoome ou déplace la carte.</div>';const m=i("#btn-funset");m&&(m.onclick=()=>{qs(),Tt(),ae(),oe()}),it(null);return}const r=m=>({e:m,
d:$e(a.lat,a.lng,m.lat,m.lng)}),d=m=>m.map(r).sort((p,y)=>p.d-y.d),v=n.map(m=>l.establishments.get(m)).filter(m=>m&&qe(m)),u=(v.length?[...v.map(r),...x.levels.size?d(c.filter(m=>!n.includes(m.id))):[]]:d(c)).slice(0,60),g=!!z();t.innerHTML=`<div class="cards-count">${c.length}<small>resto${c.length>1?"s":""}<br>ici</small></div>`+u.map(({e:m,d:p})=>`
    <button class="card" data-id="${m.id}" type="button">
      <p class="card-title">${Ce(m.id)?'<span class="card-star" title="Partenaire">⭐</span> ':""}${Ce(m.id)?.offer?'<span class="card-star" title="Offre du jour">🎁</span> ':""}${b(m.name)}</p>
      <div class="card-sub">${b(m.city)}${g?` · <span class="card-dist">${se(p>150?(un(m,z())||Ss(p,ys)).m:p)}</span>`:""}${qa(m)}</div>
      <div class="card-row">
        ${m.has_dine_in?Qs("Salle",Re(m)&&!Y(m.status_salle).isLive?null:m.status_salle):""}
        ${m.has_drive?Qs("Drive",m.status_drive):""}
      </div>
    </button>`).join(""),t.scrollLeft=v.length?s:0,it(v.some(m=>m.id===X)?X:u[0]?.e.id||null)}i("#cards").addEventListener("click",e=>{const t=e.target.closest(".card");t&&U(t.dataset.id)});let Yo,Ot=!1;$.on("moveend",()=>{Ot&&(Ot=!1,Pt=!1)});function it(e){X&&X!==e&&l.markers.get(X)?.el.classList.remove("focus"),X=e,e&&l.markers.get(e)?.el.classList.add("focus");for(const t of st){const s=t.getElement();
s.classList.toggle("focus",!!e&&s.dataset.ids.split(",").includes(e))}document.querySelectorAll("#cards .card").forEach(t=>t.classList.toggle("focus",t.dataset.id===e))}function Da(){const e=i("#cards"),t=e.getBoundingClientRect().left;let s=null,n=1/0;return e.querySelectorAll(".card").forEach(a=>{const o=Math.abs(a.getBoundingClientRect().left-t);o<n&&(n=o,s=a)}),s}{const e=i("#cards");e.addEventListener(
"wheel",s=>{Math.abs(s.deltaY)<=Math.abs(s.deltaX)||(s.preventDefault(),e.scrollBy({left:s.deltaY,behavior:"auto"}))},{passive:!1});let t=null;e.addEventListener("mousedown",s=>{s.button===0&&(t={x:s.clientX,left:e.scrollLeft,moved:!1})}),window.addEventListener("mousemove",s=>{if(!t)return;const n=s.clientX-t.x;Math.abs(n)>4&&(t.moved=!0,e.style.scrollSnapType="none",e.classList.add("dragging")),
t.moved&&(e.scrollLeft=t.left-n)}),window.addEventListener("mouseup",()=>{if(!t)return;const s=t.moved;t=null,e.style.scrollSnapType="",e.classList.remove("dragging"),s&&e.addEventListener("click",n=>{n.stopPropagation(),n.preventDefault()},{capture:!0,once:!0})})}let en;i("#cards").addEventListener("scroll",()=>{clearTimeout(en),en=setTimeout(()=>{const e=Da();if(!e||e.dataset.id===X)return;it(e.
dataset.id);const t=l.establishments.get(e.dataset.id);if(!t)return;Ot=!0;const s=!l.markers.get(t.id)?.onMap;$.easeTo({center:[t.lng,t.lat],zoom:s?Math.min(Math.max($.getZoom()+1.5,14),16):$.getZoom(),offset:[0,-70],duration:600})},160)},{passive:!0});let rt=!1;function Le(e){rt=e,i("#welcome").classList.toggle("with-form",e),i("#welcome-form").hidden=!e,e||(i("#welcome-form").innerHTML="")}function R(e,t){
document.getElementById("my-rank")?.remove(),document.getElementById("nudge")?.remove();const s=document.getElementById("zone-pick");if(s&&(s.hidden=!0),rt&&e==="auth"&&!i("#welcome").hidden){l.sheetView=e,i("#sheet-body").innerHTML="",i("#welcome-form").innerHTML=t,i("#welcome").scrollTop=0;return}l.sheetView=e,i("#sheet-body").innerHTML=t;const n=["account","custom","public"].includes(e);i("#she\
et").classList.toggle("tall",e==="detail"),i("#sheet").classList.toggle("full",n),document.documentElement.classList.toggle("sheet-full",n),i("#sheet").hidden=!1,i("#backdrop").hidden=!1,i("#sheet-body").scrollTop=0,requestAnimationFrame(Q),[250,700,1500].forEach(a=>setTimeout(Q,a)),i("#cards").style.visibility="hidden"}function A(){if(document.getElementById("my-rank")?.remove(),Ve=null,document.
documentElement.classList.remove("sheet-full"),rt){Le(!1),l.sheetView=null;return}l.sheetView=null,i("#sheet").hidden=!0,i("#backdrop").hidden=!0,i("#cards").style.visibility="",l.selectedId&&(l.markers.get(l.selectedId)?.el.classList.remove("selected"),l.selectedId=null),l.user&&Z&&!_.get("ydp_tuto")&&setTimeout(Bn,350)}i("#backdrop").addEventListener("click",A);function tn(e){let t=document.getElementById(
"my-rank");if(!e){t?.remove();return}t||(t=document.createElement("div"),t.id="my-rank",t.className="lb-me lb-me-fixed",document.body.appendChild(t)),t.innerHTML=e,sn()}function sn(){const e=document.getElementById("my-rank"),t=document.getElementById("lb-list");if(!e)return;if(!t||l.sheetView!=="account"||i("#sheet").hidden){e.remove();return}const s=t.getBoundingClientRect();s.width&&(e.style.left=
`${s.left}px`,e.style.width=`${s.width}px`)}window.addEventListener("resize",sn);function Q(){const e=i("#sheet-body"),t=e.scrollHeight-e.clientHeight-e.scrollTop>40;i("#hint-down").hidden=i("#sheet").hidden||!t||!!document.getElementById("my-rank"),i("#hint-up").hidden=i("#sheet").hidden||e.scrollTop<80}i("#sheet-body").addEventListener("scroll",Q,{passive:!0}),new MutationObserver(()=>requestAnimationFrame(
Q)).observe(i("#sheet-body"),{childList:!0,subtree:!0}),window.addEventListener("resize",Q),i("#sheet-body").addEventListener("load",()=>requestAnimationFrame(Q),!0),["transitionend","animationend"].forEach(e=>i("#sheet").addEventListener(e,Q)),window.ResizeObserver&&new ResizeObserver(()=>requestAnimationFrame(Q)).observe(i("#sheet-body")),i("#hint-down").addEventListener("click",()=>{const e=i("\
#sheet-body");e.scrollTo({top:e.scrollHeight,behavior:"smooth"})}),i("#hint-up").addEventListener("click",()=>i("#sheet-body").scrollTo({top:0,behavior:"smooth"})),i(".sheet-grip").addEventListener("click",A),document.addEventListener("keydown",e=>{e.key==="Escape"&&!i("#sheet").hidden&&A()});const j={close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',star:'<svg viewBox="0 0 2\
4 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',google:'<svg class="g-ico" viewBox="0 0 48 48" aria-hidde\
n="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M2\
4 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'};function Ia(){R("feedback",`
    <div class="sheet-head">
      <div class="grow"><h2>Ton avis</h2><div class="sub">Un bug, une idée, une info fausse sur un resto ? Dis-nous tout.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <textarea id="fb-text" class="select" rows="6" maxlength="2000" placeholder="Ex. : le drive du McDo de … est fermé le dimanche" style="width:100%;font-size:16px;resize:vertical"></textarea>
    <button type="button" class="btn btn-primary" id="fb-send" style="margin-top:10px">Envoyer</button>
    <p class="muted" style="font-size:12.5px">Ou par e-mail : contact.yadupeuple@gmail.com</p>
    <div id="fb-mine"></div>`),i("#btn-close").onclick=A,Ha(),setTimeout(()=>i("#fb-text")?.focus(),80),i("#fb-send").onclick=async()=>{const e=i("#fb-send");e.disabled=!0;try{const t=[`v${Jt}`,l.selectedId?`resto ${l.selectedId}`:"",navigator.userAgent.slice(0,200)].filter(Boolean).join(" | "),s=await w.submitFeedback(i("#fb-text").value,t);S(s?.message||"Merci !"),s?.ok?A():e.disabled=!1}catch(t){
S(t.message||"Envoi impossible pour le moment."),e.disabled=!1}}}const Nt=e=>new Date(e).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long"}),za=e=>`<div class="adm-fb"><small>${Nt(e.created_at)}${e.about?` · ${b(e.about)}`:""}</small>${b(e.message)}${e.reply?`<div class="adm-reply"><small>Réponse d'Alexis · ${Nt(e.replied_at)}</small>${b(e.reply)}</div>`:""}</div>`;
async function Ha(){if(!l.user)return;const e=await w.myFeedback().catch(()=>null),t=document.getElementById("fb-mine");if(!t||!e?.length)return;t.innerHTML=`<div class="section-title">Tes avis</div>${e.map(za).join("")}`,requestAnimationFrame(Q);const s=e.filter(n=>n.unread).map(n=>n.id);s.length&&w.markFeedbackRead(s)}let Vt=0,Oe=null;async function nn(){if(!l.user||B||Oe||Date.now()-Vt<5*6e4)return;
Vt=Date.now();const t=(await w.myFeedback().catch(()=>null)||[]).filter(n=>n.unread);if(!t.length||Oe)return;const s=()=>{clearInterval(Oe),Oe=null};Oe=setInterval(()=>{if(!l.user){s();return}!Z||l.sheetView||document.hidden||!_.get("ydp_tuto")&&!us||document.body.classList.contains("intro")||document.querySelector(".badge-pop, .tuto-pop")||(s(),an(t))},800)}function an(e){const t=e[0],s=e.length-
1,n=t.message.length>180?`${t.message.slice(0,180).trim()}…`:t.message;document.getElementById("nudge")?.remove();const a=document.createElement("div");a.className="badge-pop reply-pop",a.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Réponse à ton avis">
      <div class="tuto-icon">💬</div>
      <div class="bp-name">Alexis t'a répondu</div>
      <div class="rep-mine"><small>Ton avis du ${Nt(t.created_at)}${t.about?` · ${b(t.about)}`:""}</small>${b(n)}</div>
      <div class="rep-text">${b(t.reply)}</div>
      <button type="button" class="btn btn-primary bp-btn">${s?`Suivante (encore ${s})`:"D'accord"}</button>
    </div>`,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("show")),i(".bp-btn",a).onclick=()=>{w.markFeedbackRead([t.id]),a.classList.remove("show"),a.classList.add("hide"),setTimeout(()=>{a.remove(),s&&an(e.slice(1))},260)}}const on=["Merci, c'est corrigé !","Merci pour ton avis, on regarde ça.","Merci pour l'idée, c'est noté !"];function Ba(e){R("reply",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Répondre à ${b(e.pseudo)}</h2><div class="sub">Ta réponse s'affichera à sa prochaine ouverture de l'appli.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <div class="adm-fb">${e.context?`<small>${b(e.context.split(" | Mozilla")[0])}</small>`:""}${b(e.message)}</div>
    <div class="rep-quick">${on.map(s=>`<button type="button" class="chip chip-btn">${b(s)}</button>`).join("")}</div>
    <textarea id="rep-text" class="select" rows="5" maxlength="1000" placeholder="Ta réponse" style="width:100%;font-size:16px;font-weight:500;resize:vertical">${b(e.reply||"")}</textarea>
    <button type="button" class="btn btn-primary" id="rep-send" style="margin-top:10px">Envoyer la réponse</button>`),i("#btn-close").onclick=A,i("#btn-back").onclick=()=>mt();const t=i("#rep-text");document.querySelectorAll(".rep-quick button").forEach((s,n)=>s.onclick=()=>{t.value=on[n],t.focus()}),i("#rep-send").onclick=async()=>{const s=i("#rep-send");s.disabled=!0;try{const n=await w.replyFeedback(
e.id,t.value);S(n?.message||"Réponse envoyée."),n?.ok?mt():s.disabled=!1}catch(n){S(n.message||"Envoi impossible pour le moment."),s.disabled=!1}}}function Ut(e,t=null){const s=l.establishments.get(e);if(!s)return;const n=[...s.has_drive&&s.has_dine_in?[["hours","🕒","Horaires de la salle faux"],["hours_drive","🕒","Horaires du drive faux"]]:[["hours","🕒","Les horaires sont faux"]],s.has_drive?
["nodrive","🚗","Il n'y a pas de drive"]:["drive","🚗","Il y a un drive"],["closed","🔒","Fermé définitivement"],["place","📍","Mal placé sur la carte"],["name","✏️","Nom ou adresse faux"],["other","💬","Autre chose"]];let a=null;R("wrong-info",`
    <div class="sheet-head">
      <div class="grow"><h2>Une info est fausse ?</h2><div class="sub">${b(s.name)}${s.city?` · ${b(s.city)}`:""}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <div class="wi-opts">${n.map(([o,c,r])=>`<button type="button" class="wi-opt" data-k="${o}"><span class="emo emo-flat">${c}</span>${b(r)}</button>`).join("")}</div>
    <textarea id="wi-text" class="select" rows="3" maxlength="500" placeholder="Précise si tu veux. Ex. : drive ouvert jusqu'à 1 h du matin, 2 h le samedi"></textarea>
    <button type="button" class="btn btn-primary" id="wi-send" disabled>Envoyer</button>
    <p class="muted wi-note">Merci ! On vérifie puis on corrige pour tout le monde.</p>`),i("#btn-close").onclick=()=>J(e),document.querySelectorAll("#sheet-body .wi-opt").forEach(o=>o.onclick=()=>{a=o.dataset.k,document.querySelectorAll("#sheet-body .wi-opt").forEach(c=>c.classList.toggle("on",c===o)),i("#wi-send").disabled=!1}),t&&document.querySelector(`#sheet-body .wi-opt[data-k="${t}"]`)?.click(),
i("#wi-send").onclick=async()=>{const o=i("#wi-send"),c=n.find(u=>u[0]===a);if(!c)return;o.disabled=!0;const r=i("#wi-text").value.trim(),d=`Info fausse : ${c[2]}${r?` — ${r}`:""}`,v=[`info fausse (${a})`,`${s.name}${s.city?` (${s.city})`:""}`,`resto ${e}`,`v${Jt}`].join(" | ");try{const u=await w.submitFeedback(d,v);S(u?.ok?"Merci, c'est noté ! On vérifie 👍":u?.message||"Envoi impossible p\
our le moment.",3500),u?.ok?J(e):o.disabled=!1}catch(u){S(u.message||"Envoi impossible pour le moment."),o.disabled=!1}}}let Te=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Te=e}),window.addEventListener("appinstalled",()=>{Te=null,G("raccourci-ajoute"),S("Raccourci ajouté ✅ Retrouve-le sur ton écran d'accueil.")});const rn=()=>window.matchMedia?.("(display-mode: s\
tandalone)").matches||navigator.standalone===!0,ee=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Gt(){return!rn()&&!ge()&&(!!Te||ee()||/Android/.test(navigator.userAgent))}async function Wt(){if(Te){const t=Te;Te=null,t.prompt();try{await t.userChoice}catch{}return}const e=ee()?["Ouvre cette page dans <b>Safari</b>.","Touche \
le bouton <b>Partager</b> (le carré avec une flèche vers le haut).","Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>."]:["Touche les <b>3 points</b> en haut à droite du navigateur.","Choisis <b>Ajouter à l'écran d'accueil</b> (ou <b>Installer l'application</b>).","Valide. Ton téléphone peut parler d'installation, mais ça crée juste l'icône."];R("install",`
    <div class="sheet-head">
      <div class="grow"><h2>Ajouter un raccourci</h2><div class="sub">Juste une icône sur ton écran d'accueil, rien à télécharger dans un store.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <ol class="gps-steps">${e.map(t=>`<li>${t}</li>`).join("")}</ol>`),i("#btn-close").onclick=A}const ln="https://yadupeuple.fr/",Jt=(import.meta.url.match(/v=(\d+)/)||[])[1]||"?";function Ne(e=null){const t=l.profile?.ref_code,s=[e?`r=${e.id}`:"",t?`p=${t}`:""].filter(Boolean).join("&"),n=s?`${ln}?${s}`:ln,a=e?`${e.name} : y'a du peuple en ce moment ? Regarde l'affluence en direct 👉`:"Y'a du \
peuple ? L'affluence des fast-foods en direct, salle et drive 🍔👉",o=`${a} ${n}`,c=encodeURIComponent(n),r=encodeURIComponent(o),d=[["WhatsApp","#25D366",`https://wa.me/?text=${r}`,"whatsapp"],["Instagram","linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)","instagram","instagram"],["Snapchat","#FFFC00",`https://www.snapchat.com/scan?attachmentUrl=${c}`,"snapchat"],["Facebook","#\
0866FF",`https://www.facebook.com/sharer/sharer.php?u=${c}`,"facebook"],["Messenger","#0084FF",`fb-messenger://share/?link=${c}`,"messenger"],["X","#000000",`https://twitter.com/intent/tweet?text=${r}`,"x"],["Telegram","#26A5E4",`https://t.me/share/url?url=${c}&text=${encodeURIComponent(a)}`,"telegram"],["SMS","#14B8A6",`sms:?&body=${r}`,null],["E-mail","#0B1F3A",`mailto:?subject=${encodeURIComponent(
"Y'a du peuple ?")}&body=${r}`,null]],v=(m,p,y)=>p?`<svg viewBox="0 0 24 24" class="brand-ico"><path fill="${y==="#FFFC00"?"#000":"#fff"}" d="${ua[p]}"/></svg>`:m==="SMS"?"💬":"✉️";R("share",`
    <div class="sheet-head">
      <div class="grow"><h2>${e?"Partager ce resto":"Inviter des amis"}</h2><div class="sub">Plus on est nombreux à signaler, plus l'info est fiable.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${navigator.share?`<button class="btn btn-primary" id="share-native">${j.share}Partager</button>`:""}
    <div class="share-grid">${d.map(([m,p,y,L])=>`
      <a class="share-item" href="${y==="instagram"?"https://www.instagram.com/direct/inbox/":y}" ${y==="instagram"?'data-insta="1"':""} target="_blank" rel="noopener"><span class="share-ico" style="background:${p}">${v(m,L,p)}</span>${m}</a>`).join("")}
      <button type="button" class="share-item" id="share-copy"><span class="share-ico" style="background:#E5E7EB;color:#0B1F3A">🔗</span>Copier le lien</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin-top:10px">Instagram : le lien est copié automatiquement, il suffit de le coller dans un message ou une story.</p>`);const u=document.querySelector("[data-insta]");u&&u.addEventListener("click",()=>{navigator.clipboard?.writeText(o).then(()=>S("Lien copié : colle-le dans Instagram"),()=>{})}),i("#btn-close").onclick=()=>e?J(e.id):A();const g=document.
querySelector("#share-native");g&&(g.onclick=()=>navigator.share({title:"Y'a du peuple ?",text:a,url:n}).catch(()=>{})),i("#share-copy").onclick=async()=>{try{await navigator.clipboard.writeText(o),S("Lien copié ✅")}catch{S(n,5e3)}}}const be=new Map;function cn(e,t){const s=t==="salle"?e.status_salle:e.status_drive;let n=Y(s);t==="salle"&&!n.isLive&&!n.closed&&Re(e)&&(n={...n,level:null,info:{...wt,
label:"Peut-être fermée"},line:"La salle ferme souvent à 22h ou 23h"});const a=be.get(e.id)?.history?.[t],o=t==="drive"&&s?.wait&&Xe[s.wait]?`<div class="service-wait"><span class="emo">🚗</span>File au drive : ${Xe[s.wait].label}</div>`:"",c=a&&a.length&&!l.user?`<button type="button" class="hist-lock" data-join>🔒 Derniers signalements (${a.length}) · crée ton compte pour les voir</button\
>`:a&&a.length?`
    <details class="history">
      <summary>Derniers signalements (${a.length})</summary>
      <ul>${a.map(r=>`<li><span class="dot" style="width:9px;height:9px;border-radius:50%;background:${$t(r.level).color}"></span>${b($t(r.level).label)}<span class="muted" style="margin-left:auto">${ks(r.minutes_ago)}</span></li>`).join("")}</ul>
    </details>`:"";return`
    <div class="service">
      <div class="service-top"><span class="service-name">${t==="salle"?"En salle":"Au drive"}</span></div>
      <div class="level-badge"><span class="dot" style="background:${n.info.color}"></span>${b(n.info.label)}</div>
      <div class="service-line">${b(n.line)}</div>
      ${o}
      ${c}
    </div>`}const Oa=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];let Zt=null;function Na(e){const t=re(e);return t&&(t.state==="recent"||t.state==="a_confirmer")&&!t.uncertain&&t.level?t:null}function Va(e,t,s=!1){const{h:n,dow:a}=$s();if(s)return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${[30,45,70,55,35,30,40,65,80,60,40,25].map(L=>`<div class="bar bar-wait" style="height:${L}%"></div>`).join("")}</div>
        <div class="bar-labels"><span></span></div>
      </div>`;if(!t){const y=[],L=l.hours?.[e.id],P=_s(a);for(let h=11;h<=22;h++)la(L,P,h)!==!1&&y.push(h);if(!y.length)for(let h=11;h<=22;h++)y.push(h);const f={calme:25,modere:50,frequente:75,tres_frequente:100},k=y.map(h=>{const T=oa(h+.25,a),C=T?V[T]:wt;return`<div class="bar${Math.floor(n)===h?" now":""}" style="height:${T?f[T]:6}%;background:${C.color}" title="${h}h : ${C.label}"></div>`}).join(
""),E=y.map(h=>`<span>${h%2===1?h+"h":""}</span>`).join("");return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${k}</div>
        <div class="bar-labels">${E}</div>
        <div class="curve-note">Courbe type des fast-foods : pas encore de données propres à ce resto.</div>
      </div>`}const o=_s(n<5?a===1?7:a-1:a),c=Zt??o,r=c===o,d=Math.floor(n),v=r?Na(e):null,u=ra(t,c,l.hours?.[e.id]),g=[1,2,3,4,5,6,0].map(y=>`<button type="button" class="day-tab${y===c?" on":""}" data-day="${y}">${y===o?"Auj.":Oa[y]}</button>`).join("");let m;if(!u.length)m='<div class="curve-note">Fermé ou pas assez de passage ce jour-là.</div>';else{const y=u.map(P=>{const f=r&&P.h===d;let k=ia(
P.v),E=Math.max(4,P.v||0),h=f?" now":"",T=`${P.h}h : ${k?V[k].label:"calme"} d'habitude`;f&&v&&(k=v.level,E={calme:25,modere:50,frequente:75,tres_frequente:100}[k],h+=" live",T=`Maintenant : ${V[k].label} (signalé)`);const C=k?V[k]:wt;return`<div class="bar${h}" style="height:${E}%;background:${C.color}" title="${b(T)}"></div>`}).join(""),L=u.map((P,f)=>`<span>${P.h%3===0?P.h+"h":""}</span>`).join(
"");m=`<div class="bars">${y}</div><div class="bar-labels">${L}</div>`}return`
    <div class="curve">
      <h3>Affluence habituelle</h3>
      <div class="day-tabs">${g}</div>
      ${m}
      <div class="curve-note">${v?`<span class="live-dot"></span> Barre de l'heure actuelle : signalement en direct.`:"Notre estimation, selon le jour, l'heure, l'enseigne et le quartier. Vos signalements prennent le dessus."}</div>
    </div>`}const Yt=e=>e.open?e.closesSoon?"os-soon":"os-open":"os-closed";function Ua(e){const t=l.hours?.[e.id],s=ke(t);if(!s)return"";const n=Bt(),a=e.has_drive&&e.has_dine_in,o=new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",weekday:"long"}).format(new Date),c=_e(e)?l.driveHours[e.id]:t,r=xs(a||!e.has_drive?t:c),d=a?xs(c):[],v=a&&Re(e)?{open:!0,closesSoon:!0,label:"Peut-être fermée"}:
s,u=r.map((p,y)=>`<li class="${p.name.toLowerCase()===o?"today":""}"><span>${p.name}</span><span>${b(p.text)}</span>${a?`<span>${b(d[y].text)}</span>`:""}</li>`).join(""),g=a?null:le(e),m=n?'<span class="os-soon">🕒 Jour de fête : horaires à vérifier</span>':a?`<span class="hours-two"><span><b>Salle</b> <span class="${Yt(v)}">${b(v.label.replace("ouvre demain à","ouvre à"))}</span></span><s\
pan><b>Drive</b> <span class="${Yt(je(e,"drive"))}">${b(je(e,"drive").label.replace("ouvre demain à","ouvre à"))}</span></span></span>`:`<span class="${Yt(g)}">${b(g.label)}</span>`;return`<details class="hours${a?" hours-both":""}">
    <summary>${m}</summary>
    <ul>${a?'<li class="hours-head"><span></span><span>Salle</span><span>Drive</span></li>':""}${u}</ul>
    ${a&&!_e(e)?'<button type="button" class="hours-ask" data-ask-drive>Le drive a un autre horaire ? Dis-le-nous</button>':""}
    ${a&&Ds(e)?`<p class="hours-note">La salle peut fermer plus tôt, vers 22h ou 23h.</p><button type="button" class="hours-ask" data-ask-salle>Tu connais l'heure ? Dis-le-nous</button>`:""}
  </details>`}const Ee=new Map,dn=(e,t)=>`${e.id}|${t.lat.toFixed(3)}|${t.lng.toFixed(3)}`;function un(e,t){const s=Ee.get(dn(e,t));return s&&s.m?s:null}async function Ga(e,t){const s=dn(e,t),n=Ee.get(s);if(!(n&&!(n.failed&&Date.now()-n.failed>6e4))){Ee.set(s,{});try{const a=new AbortController,o=setTimeout(()=>a.abort(),6e3),c=`https://router.project-osrm.org/route/v1/driving/${t.lng.toFixed(5)},${t.
lat.toFixed(5)};${e.lng.toFixed(5)},${e.lat.toFixed(5)}?overview=false&alternatives=false&steps=false`,r=await fetch(c,{signal:a.signal});clearTimeout(o);const d=await r.json(),v=d?.code==="Ok"&&d.routes?.[0];if(!v){Ee.set(s,{failed:Date.now()});return}const u={m:v.distance,min:Math.max(1,Math.round(v.duration/60))};Ee.set(s,u);const g=i("#route-dist"),m=i("#route-time");g&&m&&l.selectedId===e.id&&
(g.innerHTML=`<span class="emo emo-pin">📍</span>${se(u.m)}`,m.innerHTML=`<span class="emo">🚗</span>${Ls(u.min)} de trajet`);const p=document.querySelector(`#cards .card[data-id="${e.id}"] .card-dist`);p&&(p.textContent=se(u.m))}catch{Ee.set(s,{failed:Date.now()})}}}function Wa(e){const t=z();if(!t)return`<div class="route"><button type="button" class="chip chip-btn" id="btn-route-gps"><span \
class="emo emo-pin">📍</span>Voir le temps de trajet</button>${pn(e)}</div>`;const s=$e(t.lat,t.lng,e.lat,e.lng),n=s>150?un(e,t):null,a=n||Ss(s,ys),o=n?"":"≈ ",c=[`<span class="chip" id="route-dist"><span class="emo emo-pin">📍</span>${s>150?o+se(a.m):se(s)}</span>`];if(s>150&&(c.push(`<span class="chip" id="route-time"><span class="emo">🚗</span>${o}${Ls(a.min)} de trajet</span>`),n||setTimeout(
()=>Ga(e,t),0)),e.has_drive){const r=e.status_drive?.wait&&Xe[e.status_drive.wait];c.push(r?`<span class="chip">+ file au drive : ${r.short} voitures</span>`:`<span class="chip chip-muted">Voitures au drive : pas d'info récente</span>`)}return c.splice(s>150?2:1,0,pn(e)),`<div class="route">${c.join("")}</div>`}function pn(e){const t=`https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.
lng}&travelmode=driving`;if(!ee())return`<a class="chip chip-go" href="${t}" target="_blank" rel="noopener" id="btn-go"><span class="emo emo-flat">🧭</span>S'y rendre</a>`;const s=`https://maps.apple.com/?daddr=${e.lat},${e.lng}&dirflg=d&q=${encodeURIComponent(e.name)}`;return`<button type="button" class="chip chip-go" id="btn-go" data-apple="${b(s)}" data-google="${b(t)}"><span class="emo emo-f\
lat">🧭</span>S'y rendre</button>`}document.addEventListener("click",e=>{const t=e.target.closest("button#btn-go");t&&(t.outerHTML=`<a class="chip chip-go" href="${t.dataset.apple}" target="_blank" rel="noopener">Plans</a><a class="chip chip-go" href="${t.dataset.google}" target="_blank" rel="noopener">Google Maps</a>`)});let Ve=null;function Ja(){return l.user||B&&!new URLSearchParams(location.
search).has("join")||(+_.get("ydp_views_noacc")||0)<3||Date.now()-(+_.get("ydp_joincard_x")||0)<3*864e5?"":`<div class="join-card" id="join-card"><button type="button" class="join-x" id="join-card-x" aria-label="Fermer">✕</button>
    <b>Tu aimes l'appli ? 🙌</b><span>Crée ton compte en 10 secondes pour signaler et gagner des points.</span>
    <button type="button" class="btn btn-primary" data-join>Créer mon compte</button></div>`}function J(e){const t=l.establishments.get(e);if(!t)return;const s=l.sheetView==="detail"&&Ve===e&&!i("#sheet").hidden?i("#sheet-body").scrollTop:null,n=f=>f.className+(f.closest(".service")?.querySelector(".service-name")?.textContent||""),a=s===null?[]:[...document.querySelectorAll("#sheet-body details[\
open]")].map(n),o=be.get(e)?.profile||null,c=!be.has(e),r=be.get(e)?.calmer,d=l.favorites.has(e),v=ve?.for===e?l.establishments.get(ve.from):null,u=`
    ${v?`<button type="button" class="back-link" id="btn-detail-back">‹ Retour à ${b(v.name)}</button>`:""}
    <div class="sheet-head">
      <div class="grow">
        <h2>${b(t.name)}</h2>
        <div class="sub">${b((t.address||"").replace(/\n/g,", "))}</div>
      </div>
      <button class="round-btn" id="btn-share" aria-label="Partager">${j.share}</button>
      <button class="round-btn ${d?"fav-on":""}" id="btn-fav" aria-label="${d?"Retirer des favoris":"Ajouter aux favoris"}">${j.star}</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${Ua(t)}
    ${Wa(t)}
    ${Ja()}
    ${va(t)}
    ${t.has_dine_in?cn(t,"salle"):""}
    ${t.has_drive?cn(t,"drive"):""}
    ${r?.label?r.id&&l.establishments.has(r.id)?`<button type="button" class="hint hint-go" id="btn-calmer"><span class="hint-grid"><span>💡</span><span>${b(r.label)}</span>${r.distance_m!=null?`<span>📍</span><small>à ${r.distance_m<1e3?r.distance_m+" m":(r.distance_m/1e3).toFixed(1).replace(".",",")+" km"}</small>`:""}</span><span class="hint-arrow">›</span></button>`:`<div class="hint">💡\
 ${b(r.label)}</div>`:""}
    ${Va(t,o,c)}
    <div class="report-bar">${bn(t)?lt(t)?'<button class="btn btn-primary" id="btn-report">Drive encore ouvert ? Je le signale</button>':'<button class="btn btn-primary btn-closed" id="btn-report" disabled>Fermé : signalement impossible</button>':`<button class="btn btn-primary" id="btn-report">J'y suis : je signale ${t.has_dine_in&&t.has_drive&&ct(t).length===1?ct(t)[0]==="drive"?"le drive":"la \
salle":"l'affluence"}</button>`}</div>
    <button type="button" class="wrong-info-link" id="btn-wrong-info">Une info est fausse sur ce resto ?</button>
  `;R("detail",u),a.length&&document.querySelectorAll("#sheet-body details").forEach(f=>{a.includes(n(f))&&(f.open=!0)}),s!==null&&(i("#sheet-body").scrollTop=s,requestAnimationFrame(Q)),Ve=e,i("#btn-close").onclick=A,i("#btn-report").onclick=()=>Ue(e),i("#btn-wrong-info").onclick=()=>Ut(e);const g=document.querySelector("#sheet-body [data-ask-drive]");g&&(g.onclick=()=>Ut(e,"hours_drive"));const m=document.
querySelector("#sheet-body [data-ask-salle]");m&&(m.onclick=()=>Ut(e,"hours")),document.querySelectorAll("#sheet-body [data-join]").forEach(f=>f.onclick=()=>te("",null,"signup"));const p=i("#join-card-x");p&&(p.onclick=()=>{_.set("ydp_joincard_x",String(Date.now())),i("#join-card")?.remove()});const y=i("#btn-calmer");y&&(y.onclick=()=>U(r.id,e));const L=i("#btn-detail-back");L&&(L.onclick=()=>{const f=ve.
from;ve=null,U(f)});const P=document.querySelector("#btn-route-gps");P&&(P.onclick=()=>de()),document.querySelectorAll("#sheet-body .day-tab").forEach(f=>f.onclick=()=>{Zt=Number(f.dataset.day),J(e)}),i("#btn-fav").onclick=()=>mn(e),i("#btn-share").onclick=()=>Ne(t),document.querySelectorAll("#sheet-body [data-ptrack]").forEach(f=>f.addEventListener("click",()=>w.partnerTrack(e,"click")))}function Za(e){
const t=Math.min(window.innerHeight*.62,640);$.flyTo({center:[e.lng,e.lat],zoom:Math.min(Math.max($.getZoom(),13),14.5),offset:[0,-t/2],duration:900,essential:!0})}let ve=null;async function U(e,t){const s=l.establishments.get(e);if(!s){await at().catch(()=>{}),l.establishments.has(e)&&U(e,t);return}!l.user&&Ve!==e&&_.set("ydp_views_noacc",String((+_.get("ydp_views_noacc")||0)+1)),t?ve={for:e,from:t}:
ve?.for!==e&&(ve=null),l.selectedId&&l.selectedId!==e&&l.markers.get(l.selectedId)?.el.classList.remove("selected"),l.selectedId=e,l.markers.get(e)?.el.classList.add("selected"),Zt=null,Ve=null,Ce(e)&&w.partnerTrack(e,"view"),it(e),Za(s),J(e);try{const[n,a,o,c,r,d]=await Promise.all([s.has_dine_in?w.serviceStatus(e,"salle"):null,s.has_drive?w.serviceStatus(e,"drive"):null,s.has_dine_in?w.history(e,
"salle"):[],s.has_drive?w.history(e,"drive"):[],s.has_dine_in?w.calmerNearby(e).catch(()=>null):null,w.popularTimes?w.popularTimes(e).catch(()=>null):null]);s.has_dine_in&&(s.status_salle=n),s.has_drive&&(s.status_drive=a),s.status_at=Date.now(),be.set(e,{history:{salle:o||[],drive:c||[]},calmer:r,profile:d}),ae(),l.sheetView==="detail"&&l.selectedId===e&&J(e)}catch(n){be.has(e)||(be.set(e,{history:{
salle:[],drive:[]},calmer:null,profile:null}),l.sheetView==="detail"&&l.selectedId===e&&J(e)),S(n.message||"Impossible de charger la fiche.")}}async function mn(e){if(!l.user){te("Connecte-toi pour garder tes restos favoris.");return}try{const t=await w.toggleFavorite(e);t==="Ajoute aux favoris"?l.favorites.add(e):t==="Retire des favoris"&&l.favorites.delete(e),S(t==="Ajoute aux favoris"?ft()&&Notification.
permission==="default"&&!_.get("ydp_push_hint")?(_.set("ydp_push_hint","1"),"Ajouté ⭐ Active les alertes dans Réglages 🔔"):"Ajouté aux favoris ⭐":t==="Retire des favoris"?"Retiré des favoris":t),l.sheetView==="detail"&&J(e)}catch(t){S(t.message)}}const fn=50,Ya=80;function Ka(){const e=me();if(e)return Promise.resolve(e);const t=l.gps;return t?.t&&Date.now()-t.t<5e3&&t.accuracy<=fn?Promise.
resolve({lat:t.lat,lng:t.lng,accuracy:t.accuracy}):new Promise((s,n)=>{if(!navigator.geolocation){n(new Error("Ton navigateur ne donne pas accès au GPS."));return}let a=null,o=null,c=!1;const r=(u,g)=>{c||(c=!0,clearTimeout(d),clearTimeout(v),o!==null&&navigator.geolocation.clearWatch(o),u(g))},d=setTimeout(()=>{a&&a.accuracy<=Ya&&r(s,a)},5e3),v=setTimeout(()=>a?r(s,a):r(n,new Error("Le GPS met t\
rop de temps à répondre. Réessaie dehors ou près d'une fenêtre.")),13e3);o=navigator.geolocation.watchPosition(u=>{const g={lat:u.coords.latitude,lng:u.coords.longitude,accuracy:u.coords.accuracy};(!a||g.accuracy<=a.accuracy)&&(a=g),g.accuracy<=fn&&r(s,a)},u=>{u.code===1?r(n,new Error("Autorise la localisation pour signaler (réglages du navigateur).")):u.code===2&&!a&&r(n,new Error("Position\
 GPS indisponible. Active la localisation précise puis réessaie."))},{enableHighAccuracy:!0,timeout:13e3,maximumAge:0})})}function bn(e){const t=[e.has_dine_in&&e.status_salle,e.has_drive&&e.status_drive].filter(Boolean);return t.length&&t.every(s=>s.state==="ferme")?!0:t.some(s=>s.state&&s.state!=="ferme")?!1:le(e)?.open===!1}const Xa=360,lt=e=>!!e.has_drive&&!_e(e)&&ke(l.hours?.[e.id])?.open===
!1&&ke(l.hours?.[e.id],Xa)?.open===!0;function ct(e){const t=[e.has_dine_in&&"salle",e.has_drive&&"drive"].filter(Boolean),s=t.filter(n=>je(e,n)?.open!==!1||n==="drive"&&lt(e));return s.length?s:t}function vn(e){const t=z();if(!t||t.accuracy&&t.accuracy>300||t.t&&Date.now()-t.t>6e4)return null;const s=$e(t.lat,t.lng,e.lat,e.lng);return s-(t.accuracy||0)>130?s:null}function Qa(e){const t=Number(e?.
accuracy_m);return e?.error==="too_far"&&e.distance_m!=null?`Tu es à ${se(e.distance_m)} du resto : il faut être à moins de ${e.limit_m||80} m pour signaler.`:e?.error==="location_inaccurate"&&t>500?`Ton téléphone ne donne qu'une position approximative (à ${se(t)} près). Active « Position exacte » : ${ee()?"Réglages › Confidentialité et sécurité › Service de localisation › Safari.":
"Paramètres › Localisation › Autorisations des applis › Chrome."}`:e?.error==="location_inaccurate"?`Le GPS est encore trop imprécis${t?` (à ${Math.round(t)} m près)`:""}. Approche-toi d'une fenêtre ou sors un instant, puis réessaie.`:e?.error==="location_unavailable"||e?.error==="location_invalid"?"Position introuvable. Active la localisation précise, puis réessaie.":e?.error==="imp\
lausible_travel"?"Signalement refusé : tu étais trop loin d'ici à ton dernier signalement.":e?.error==="not_authenticated"||e?.error==="profile_missing"?"Reconnecte-toi pour envoyer ton signalement.":e?.message||"Signalement impossible pour le moment."}let dt=null;function Ue(e,t){const s=l.establishments.get(e);if(!s)return;const n=lt(s);if(bn(s)&&!n){S("Ce restaurant est fermé en ce moment : \
signalement impossible.");return}if(!l.user){te("Crée un compte (gratuit) pour signaler et gagner des points.",()=>Ue(e,t));return}const a=ct(s),o={service:a.includes(t)?t:Re(s)?"drive":a[0],level:null,wait:null,far:!1,busy:!1};me()||Me(),G("signaler-ouvert");const c=(d="")=>{const v=vn(s);o.far=v!==null,o.busy=!1;const u=`
      <div class="sheet-head">
        <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
        <div class="grow"><h2>Signaler</h2><div class="sub">${b(s.name)}</div></div>
      </div>
      ${d?`<div class="error-box">${b(d)}</div>`:""}
      ${o.far&&!d?`<div class="hint far-hint">📍 Tu es à <b>${se(v)}</b> de ce resto. Tu peux signaler quand tu es sur place.</div>`:""}
      ${a.length>1?`
        <div class="seg" role="tablist">
          ${a.map(y=>`<button data-service="${y}" class="${o.service===y?"on":""}">${y==="salle"?'<span class="emo emo-flat">🍔</span>En salle':'<span class="emo">🚗</span>Au drive'}</button>`).join("")}
        </div>`:""}
      <div class="label">${o.service==="drive"?"Comment ça bouge au drive ?":"Combien de monde en salle ?"}</div>
      <div class="levels">
        ${yt.map(y=>`<button class="level-btn ${o.level===y?"on":""}" data-level="${y}" style="background:${V[y].soft}"><span class="dot" style="background:${V[y].color}"></span>${b(V[y].label)}</button>`).join("")}
      </div>
      <details class="lexique ${o.level?"picked":""}" ${o.lexOpen?"open":""}>
        <summary class="lx-title">💡 Comment choisir ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
        ${yt.map(y=>`<div class="lx-row ${o.level===y?"on":""}"><span class="dot" style="background:${V[y].color}"></span><div><b>${b(V[y].label)}</b> ${b(eo[o.service==="drive"?"drive":"salle"][y])}</div></div>`).join("")}
      </details>
      ${o.service==="drive"?`
        <div class="label">Voitures dans la file <span class="muted">(facultatif)</span></div>
        <div class="cars">
          ${Object.entries(Xe).map(([y,L])=>`<button data-wait="${y}" class="${o.wait===y?"on":""}">${L.short}<small>voitures</small></button>`).join("")}
        </div>`:""}
      ${o.far?`<button class="btn btn-primary" id="btn-send" disabled>À envoyer sur place</button>
           ${l.favorites.has(e)?"":'<button class="btn btn-ghost" id="btn-far-fav" style="margin-top:8px">⭐ Garder ce resto en favori</button>'}`:`<button class="btn btn-primary" id="btn-send" ${o.level?"":"disabled"}>Envoyer mon signalement</button>`}
      <p class="muted" style="text-align:center;margin-top:10px">Il faut être à moins de 80 m du restaurant.${me()?" <b>Position de test active.</b>":""}</p>
    `,g=l.sheetView==="report"&&!d?i("#sheet-body").scrollTop:0;R("report",u),i("#sheet-body").scrollTop=g,i("#btn-back").onclick=()=>U(e),i("#sheet-body").querySelectorAll("[data-service]").forEach(y=>y.onclick=()=>{o.service=y.dataset.service,o.wait=null,c()}),i("#sheet-body").querySelectorAll("[data-level]").forEach(y=>y.onclick=()=>{o.level=y.dataset.level,c()});const m=i("#sheet-body .lexique");
m&&(m.ontoggle=()=>{o.lexOpen=m.open}),i("#sheet-body").querySelectorAll("[data-wait]").forEach(y=>y.onclick=()=>{o.wait=o.wait===y.dataset.wait?null:y.dataset.wait,c()}),i("#btn-send").onclick=r;const p=i("#btn-far-fav");p&&(p.onclick=async()=>{p.disabled=!0,await mn(e),l.sheetView==="report"&&c()})};dt=()=>{if(l.sheetView!=="report"){dt=null;return}!o.busy&&vn(s)!==null!==o.far&&c()};const r=async()=>{
const d=i("#btn-send");o.busy=!0,d.disabled=!0,d.textContent="Localisation en cours…";let v;try{v=await Ka()}catch(m){if(/Autorise la localisation/.test(m.message)){G("signalement-refuse-position"),ms("denied");return}G("signalement-refuse-gps"),c(m.message);return}d.textContent="Envoi…";const u=setTimeout(()=>{d.textContent="Réseau lent, ça arrive…"},5e3);let g;try{g=await w.submitReport(
{establishmentId:e,service:o.service,level:o.level,wait:o.wait,...v})}catch(m){clearTimeout(u),c(m.message);return}if(clearTimeout(u),!g?.ok){G(`signalement-refuse-${g?.error||"autre"}`),c(Qa(g));return}G("signalement-envoye"),so(e,g,o.service)};c()}const eo={salle:{calme:": on entre et on commande tout de suite, la salle est presque vide.",modere:": quelques bornes encore libres pour commander sa\
ns attendre, on trouve une table sans problème.",frequente:": toutes les bornes sont prises, tu attends ton tour, il reste peu de tables.",tres_frequente:": salle pleine, longue attente aux bornes, pas mal de gens attendent leur commande au comptoir."},drive:{calme:": pas de voiture devant toi, tu commandes direct.",modere:": 2 ou 3 voitures devant toi, mais ça avance bien.",frequente:": une bon\
ne file de voitures, il faut patienter un moment.",tres_frequente:": la file déborde sur le parking ou la route, longue attente."}},to={v1:"Premier signalement",v10:"5 signalements",v50:"10 signalements",v100:"25 signalements",v250:"50 signalements",v500:"100 signalements",drive10:"Éclaireur du drive",explorer:"Explorateur",explorer10:"Gastronome",explorer15:"Cartographe",explorer20:"Habitué du \
drive",resto20:"Fin gourmet",explorer30:"Passeport gourmand",tour_zone:"Tour de la zone",tour_zone6:"Baroudeur",tour_zone10:"Voyageur international",testeur:"Pionnier",ref1:"Parrain",ref10:"Ambassadeur",ref30:"Légende du bouche-à-oreille",coup_de_feu:"Sentinelle",regulier:"Régulier",regulier8:"Fidèle",regulier12:"Inarrêtable",fiable:"Fiable",oeil_lynx:"Œil de lynx"};function so(e,t,s){const n=l.
establishments.get(e),a=t.window_pos===1&&n&&ct(n).find(v=>v!==s)||null,o=ge(),c=`
    <div class="result">
      <div style="font-size:42px">🙌</div>
      <h2 style="margin:6px 0">Merci, c'est envoyé !</h2>
      <div class="big">${t.points>0?`+${t.points} point${t.points>1?"s":""}`:"Merci !"}</div>
      ${t.confirm_bonus>0?`<div class="res-bonus">✅ Confirmé par un autre joueur : +${t.confirm_bonus} pts bonus (pour vous deux)</div>`:""}
      <p>${t.reduced?"Déjà 3 restos aujourd'hui : les suivants rapportent 1 point. Reviens demain pour le plein de points !":t.capped?"Tu es là depuis un moment : ton info compte toujours, mais plus de points ici aujourd'hui.":t.window_pos>2?"Merci pour la mise à jour, ton info reste fraîche pour les prochains clients.":"Ton info aide les prochains clients à éviter la foule."}</p>
    </div>
    ${a?`<button class="btn btn-primary" id="btn-result-other" style="margin-bottom:8px">${a==="drive"?"🚗 Et au drive ?":"🍔 Et en salle ?"}${t.reduced?"":" +5 points"}</button>`:""}
    <button class="btn ${a?"btn-ghost":"btn-primary"}" id="btn-result-share">${j.share}Inviter un ami</button>
    ${o?`<a class="btn btn-ghost" data-outside href="${b(Kt("connexion"))}" style="margin-top:8px">Retrouver l'appli dans ${hn()}</a><p class="outside-help" hidden>${Xt()}</p>`:""}
    ${Gt()?'<button class="btn btn-ghost" id="btn-result-install" style="margin-top:8px">📲 Ajouter un raccourci sur mon téléphone</button>':""}
    <button class="btn btn-dark" id="btn-done" style="margin-top:8px">Voir la fiche</button>
  `;R("result",c),i("#btn-done").onclick=()=>U(e),i("#btn-result-share").onclick=()=>Ne();const r=i("#btn-result-other");r&&(r.onclick=()=>Ue(e,a)),Qt();const d=i("#btn-result-install");d&&(d.onclick=Wt),he(),no(e)}async function no(e){const t=l.establishments.get(e);try{t.has_dine_in&&(t.status_salle=await w.serviceStatus(e,"salle")),t.has_drive&&(t.status_drive=await w.serviceStatus(e,"drive")),
t.status_at=Date.now(),ae(),oe()}catch{}}const Ae=e=>(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[-'’]/g," ").replace(/\s+/g," ").trim();function gn(){R("search",`
    <div class="sheet-head">
      <div class="grow"><h2>Rechercher</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <label class="search-input">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-q" type="search" placeholder="Enseigne, ville, adresse…" autocomplete="off" enterkeyhint="search">
    </label>
    <ul class="list" id="search-results"></ul>
  `),i("#btn-close").onclick=A;const e=i("#search-q");setTimeout(()=>e.focus(),80);let t;e.addEventListener("input",()=>{clearTimeout(t),t=setTimeout(async()=>{const s=e.value.trim(),n=i("#search-results");if(s.length<2){n.innerHTML="";return}const a=z(),o=Ae(s),c=new Map;for(const u of l.establishments.values()){const g=Ae(u.city);if(!g.includes(o))continue;const m=g;c.has(m)||c.set(m,{name:u.city,
list:[]}),c.get(m).list.push(u)}const r=[...c.values()].sort((u,g)=>(Ae(u.name).startsWith(o)?0:1)-(Ae(g.name).startsWith(o)?0:1)||g.list.length-u.list.length).slice(0,4),d=r.map((u,g)=>`<li data-city="${g}" style="cursor:pointer">
            <span class="badge-ico" style="background:#E6F7F5">📍</span>
            <div class="grow"><div class="t">${b(u.name)}</div><div class="s">${u.list.length} resto${u.list.length>1?"s":""} · voir sur la carte</div></div>
          </li>`).join(""),v=()=>n.querySelectorAll("li[data-city]").forEach(u=>u.onclick=()=>{const g=r[+u.dataset.city],m=new maplibregl.LngLatBounds;g.list.forEach(p=>m.extend([p.lng,p.lat])),A(),$.fitBounds(m,{padding:{top:90,bottom:200,left:40,right:40},maxZoom:14.5,duration:1200})});n.innerHTML=d,v();try{const u=await w.search(s,a?.lat??null,a?.lng??null);if(e.value.trim()!==s)return;if(!u?.
length){n.innerHTML=d||'<li class="muted">Aucun restaurant trouvé.</li>',v();return}u.sort((g,m)=>(Ae(g.city).includes(o)?0:1)-(Ae(m.city).includes(o)?0:1)),n.innerHTML=d+u.map(g=>{const m=Y(re(g));return`<li data-id="${g.id}" style="cursor:pointer">
            <span class="badge-ico" style="background:${m.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${m.info.color}"></span></span>
            <div class="grow"><div class="t">${b(g.name)}</div><div class="s">${b(g.city)}${g.distance_m!=null?" · "+se(g.distance_m):""} · ${b(m.info.label)}</div></div>
          </li>`}).join(""),v(),n.querySelectorAll("li[data-id]").forEach(g=>g.onclick=()=>{U(g.dataset.id)})}catch(u){n.innerHTML=`<li class="muted">${b(u.message)}</li>`}},250)})}i("#btn-search").addEventListener("click",gn),i("#btn-filter").addEventListener("click",xa),Tt();let ut=null;function te(e="",t=null,s=null){if(t&&(ut=t),l.user){H();return}W(e,s||(_.get("ydp_known_account")?"login":"si\
gnup"))}const G=e=>{try{window.ydpEvent?.(e)}catch{}};i("#btn-account").addEventListener("click",()=>te());function ge(){const e=navigator.userAgent;return/FBAN|FBAV|FB_IAB|FBIOS/.test(e)?"Facebook":/Instagram/.test(e)?"Instagram":/musical_ly|BytedanceWebview|TikTok/i.test(e)?"TikTok":/Snapchat/i.test(e)?"Snapchat":""}function hn(){return ee()?"Safari":"Chrome"}function Kt(e){const t=_.get(ce),s=`${location.
host}${location.pathname.replace(/[^/]*$/,"")}?${e}${t?`&p=${t}`:""}`;return ee()?/Instagram/.test(navigator.userAgent)?`instagram://extbrowser/?url=${encodeURIComponent(`https://${s}`)}`:`x-safari-https://${s}`:`intent://${s}#Intent;scheme=https;package=com.android.chrome;end`}function Xt(){return`Rien ne s'ouvre ? Touche <b>⋯</b> ou <b>⋮</b> dans la barre de ${ge()}, puis <b>Ouvrir dans le n\
avigateur</b>.`}function Qt(){document.querySelectorAll("[data-outside]").forEach(e=>{e.onclick=()=>{G("ouvrir-navigateur");const t=e.parentElement.querySelector(".outside-help");t&&setTimeout(()=>{document.hidden||(t.hidden=!1)},1500)}})}function yn(e){const t=hn(),s=ge(),n=e==="gps"&&l.selectedId?`r=${l.selectedId}`:"connexion";R("outside",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="gps"?`Ouvre l'appli dans ${t}`:`Bienvenue ${b(l.profile?.pseudo||"")} 🎉`}</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <p class="outside-txt">${e==="gps"?`${s} bloque souvent la position, et il la faut pour signaler. Dans ${t}, ça marche.`:`Ton compte est prêt. Pour retrouver l'appli quand tu seras au fast-food, ouvre-la dans <b>${t}</b> et connecte-toi avec le même e-mail et le même mot de passe.`}</p>
    <a class="btn btn-primary" data-outside href="${b(Kt(n))}">Ouvrir dans ${t}</a>
    <p class="outside-help" hidden>${Xt()}</p>
    <button class="btn btn-ghost" id="outside-stay" style="margin-top:8px">${e==="gps"?"Réessayer ici":"Rester ici pour l'instant"}</button>`),Qt(),i("#btn-close").onclick=A,i("#outside-stay").onclick=()=>{A(),e==="gps"&&de()}}function W(e="",t="login",s=""){t==="signup"&&!s&&G("inscription-ouverte");const n=s?i("#auth-form"):null,a=n?{pseudo:n.pseudo?.value,email:n.email?.value,password:n.password?.
value,kept:n.dataset.kept}:null,o=ge(),c=o||new URLSearchParams(location.search).has("inscription");R("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>${t==="login"?"Connexion":"Créer un compte"}</h2>
      ${e?`<div class="sub">${b(e)}</div>`:""}</div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${t==="signup"&&!c?`<ul class="benefits">
      <li>📍 Signale l'affluence en 2 secondes</li>
      <li>🏅 Gagne des points et des badges</li>
      <li>⭐ Garde tes restos favoris</li>
      <li>🏆 Grimpe au classement</li>
    </ul>`:""}
    ${s?`<div class="error-box">${b(s)}</div>`:""}
    ${o?`<div class="social-auth">
      <a class="btn btn-social" data-outside href="${b(Kt(t==="login"?"connexion":"inscription"))}">${ee()?"Ouvrir dans Safari":`${j.google}Continuer avec Google`}</a>
      <p class="outside-sub">${ee()?`Conseillé : tu retrouveras l'appli plus facilement que dans ${o}.`:`S'ouvre dans Chrome : Google ne marche pas dans ${o}.`}</p>
      <p class="outside-help" hidden>${Xt()}</p>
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
  `),i("#btn-close").onclick=()=>{ut=null,A()},Qt(),i("#auth-switch").onclick=()=>{const u=i("#auth-form").email.value;W(e,t==="login"?"signup":"login"),i("#auth-form").email.value=u},i("#pw-eye").onclick=u=>{u.preventDefault();const g=i("#auth-form").password,m=g.type==="password";g.type=m?"text":"password",i("#pw-eye").textContent=m?"Cacher":"Voir",i("#pw-eye").setAttribute("aria-label",m?"Cache\
r le mot de passe":"Afficher le mot de passe")};const r=i("#auth-google");r&&(r.onclick=async()=>{try{await w.signInWithGoogle()}catch(u){W(e,t,u.message)}});const d=i("#auth-forgot");d&&(d.onclick=()=>ts(e,String(new FormData(i("#auth-form")).get("email")||"").trim())),io(e,t);const v=i("#auth-form");if(a){for(const u of["pseudo","email","password"])v[u]&&a[u]&&(v[u].value=a[u]);a.kept&&(v.dataset.
kept=a.kept)}i("#auth-form").onsubmit=async u=>{u.preventDefault();const g=new FormData(u.target),m=String(g.get("email")||"").trim(),p=String(g.get("password")||""),y=String(g.get("pseudo")||"").trim();if(!m||!p){W(e,t,"Renseigne ton e-mail et ton mot de passe.");return}if(t==="signup"&&(y.length<3||y.length>20)){W(e,t,"Le pseudo doit faire de 3 à 20 caractères.");return}if(t==="signup"&&!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.
test(p)){W(e,t,"Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.");return}const L=t==="signup"&&m!==u.target.dataset.kept?Ts(m):"";if(i("#mail-hint")?.remove(),L){const f=u.target;f.email.closest(".field").insertAdjacentHTML("afterend",`<div class="mail-hint" id="mail-hint" role="alert">Tu voulais dire <b>${b(L)}</b> ?
        <div><button type="button" class="btn btn-primary" id="mail-yes">Oui, corriger</button><button type="button" class="btn btn-ghost" id="mail-no">Non, garder</button></div></div>`),i("#mail-yes").onclick=()=>{f.email.value=L,f.requestSubmit?f.requestSubmit():i("#auth-submit").click()},i("#mail-no").onclick=()=>{f.dataset.kept=m,f.requestSubmit?f.requestSubmit():i("#auth-submit").click()},i("\
#mail-hint").scrollIntoView({block:"center",behavior:"smooth"});return}const P=i("#auth-submit");P.disabled=!0,P.textContent="Un instant…";try{if(t==="login"){const f=Ts(m);await w.signIn(m,p).catch(async k=>{if(!f||!/incorrect/.test(k.message))throw k;await w.signIn(f,p).catch(()=>{throw k})})}else{if((await w.signUp(m,p,y)).needsConfirmation){R("auth",'<div class="result"><div style="font-size\
:40px">📬</div><h2>Vérifie tes e-mails</h2><p>Clique sur le lien reçu pour activer ton compte, puis reviens te connecter.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>'),i("#btn-ok").onclick=()=>W("","login");return}Ge=y}}catch(f){if(t==="signup"&&/existe déjà/.test(f.message)){try{await w.signIn(m,p);return}catch{}W(e,"login","Tu as déjà un compte avec cet e-mail : entre ton\
 mot de passe."),i("#auth-form").password.value="";return}W(e,t,f.message)}}}let es=null;function ao(){return window.google?.accounts?.id?Promise.resolve():(es||(es=new Promise((e,t)=>{const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client",s.async=!0,s.onload=e,s.onerror=t,document.head.appendChild(s)})),es)}async function oo(e){const t=await crypto.subtle.digest("\
SHA-256",new TextEncoder().encode(e));return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("")}async function io(e,t){if(!(B||!hs||!document.querySelector("#gis-btn")))try{await ao();const n=crypto.randomUUID()+crypto.randomUUID(),a=await oo(n);google.accounts.id.initialize({client_id:hs,nonce:a,use_fedcm_for_button:!0,callback:async c=>{try{await w.signInWithGoogleToken(c.credential,
n)}catch(r){W(e,t,r.message)}}});const o=document.querySelector("#gis-btn");if(!o)return;google.accounts.id.renderButton(o,{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:"fr",width:Math.min(400,Math.max(220,o.clientWidth||320))}),document.querySelector("#auth-google")?.setAttribute("hidden",""),o.classList.add("ready")}catch{}}function ts(e="",t="",s=""){R("auth",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Mot de passe oublié</h2><div class="sub">Indique ton e-mail : tu reçois un lien pour choisir un nouveau mot de passe.</div></div>
    </div>
    ${s?`<div class="error-box">${b(s)}</div>`:""}
    <form id="forgot-form" novalidate>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${b(t)}" required></label>
      <button class="btn btn-primary" type="submit" id="forgot-submit">Recevoir le lien</button>
    </form>`),i("#btn-back").onclick=()=>W(e),i("#forgot-form").onsubmit=async n=>{n.preventDefault();const a=String(new FormData(n.target).get("email")||"").trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a)){ts(e,a,"Adresse e-mail invalide.");return}const o=i("#forgot-submit");o.disabled=!0,o.textContent="Envoi…";try{await w.sendPasswordReset(a),R("auth",`<div class="result"><div style="font-size\
:40px">📬</div><h2>Regarde tes e-mails</h2><p>Si un compte existe avec <strong>${b(a)}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de passe. Pense à regarder dans les spams.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=()=>W(e)}catch(c){ts(e,a,c.message)}}}let wn=!1;function ss(e=""){wn=!0,R("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>Nouveau mot de passe</h2><div class="sub">Choisis ton nouveau mot de passe.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    ${e?`<div class="error-box">${b(e)}</div>`:""}
    <form id="newpw-form" novalidate>
      <label class="field"><span>Nouveau mot de passe (8 caractères minimum, avec lettres et chiffres)</span><input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="btn btn-primary" type="submit" id="newpw-submit">Enregistrer</button>
    </form>`),i("#btn-close").onclick=A,i("#newpw-form").onsubmit=async t=>{t.preventDefault();const s=String(new FormData(t.target).get("password")||"");if(!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(s)){ss("8 caractères minimum, avec au moins une lettre et un chiffre.");return}const n=i("#newpw-submit");n.disabled=!0,n.textContent="Un instant…";try{await w.updatePassword(s),R("auth",`<div class=\
"result"><div style="font-size:40px">✅</div><h2>Mot de passe changé</h2><p>C'est fait, tu es connecté.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=A}catch(a){ss(a.message)}}}const $n=()=>{wn||ss()},ro=e=>/^Membre[0-9A-F]{6,}$/i.test(e||"");function lo(){R("pseudo",`
    <div class="sheet-head"><div class="grow"><h2>Choisis ton pseudo</h2><div class="sub">Il s'affiche dans le classement. Tu pourras le changer plus tard.</div></div></div>
    <form id="first-pseudo" novalidate>
      <label class="field"><span>Pseudo (3 à 20 caractères)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p style="text-align:center;margin:12px 0 0"><button class="link-btn" id="pseudo-later">Plus tard</button></p>`),i("#pseudo-later").onclick=A,i("#first-pseudo").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim(),s=await w.changePseudo(t).catch(n=>n.message);s==="ok"?(await he(),A(),S(`Bienvenue ${t} 👋`)):S(s==="Pseudo deja pris"?"Ce pseudo \
est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}const ce="ydp_ref";{const e=new URLSearchParams(location.search).get("p");e&&/^[A-Za-z0-9]{4,12}$/.test(e)&&_.set(ce,e.toUpperCase())}async function co(){const e=_.get(ce);if(!(!e||!l.user)){if(l.profile?.ref_code===e){_.set(ce,null);return}if(l.profile&&!l.profile.can_set_referrer){_.
set(ce,null);return}try{const t=await w.setReferrer(e);_.set(ce,null),t?.ok&&(S(`Parrainé par ${t.parrain} 🎉 Ton 1er signalement vous rapporte des points à tous les deux.`,5e3),he())}catch{}}}let Ge=null;async function he(){if(!l.user){l.profile=null;return}try{l.profile=await w.myProfile()}catch{}uo()}const ye=[];function uo(){const e=l.user?.id,t=l.profile?.badges;if(!e||!Array.isArray(t))return;
const s=`ydp_seen_badges_${e}`,n=_.get(s);if(n==null){_.set(s,JSON.stringify(t));return}let a;try{a=JSON.parse(n)||[]}catch{a=[]}const o=t.filter(r=>!a.includes(r)&&!ye.includes(r));if(!o.length)return;_.set(s,JSON.stringify([...new Set([...a,...o])]));const c=!ye.length;ye.push(...o),c&&setTimeout(kn,700)}function kn(){const e=ye[0];if(!e)return;const t=ye.length-1,s=document.createElement("div");
s.className="badge-pop",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Nouveau badge">
      <div class="bp-rays"></div>
      <div class="bp-confetti">${Array.from({length:18},(a,o)=>`<i style="--i:${o}"></i>`).join("")}</div>
      <div class="bp-kicker">Nouveau badge débloqué !</div>
      <div class="bp-img">${os(e)}</div>
      <div class="bp-name">${b(to[e]||e)}</div>
      <div class="bp-sub">Retrouve-le dans Profil › Badges.</div>
      <button type="button" class="btn btn-primary bp-btn">${t?`Suivant (encore ${t})`:"Super !"}</button>
    </div>`,document.body.appendChild(s);try{navigator.vibrate?.([60,40,120])}catch{}requestAnimationFrame(()=>s.classList.add("show"));const n=()=>{s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>{s.remove(),ye.shift(),ye.length&&kn()},260)};i(".bp-btn",s).onclick=n,s.onclick=a=>{a.target===s&&n()}}async function po(){if(l.favorites.clear(),!!l.user)try{(await w.myFavorites()||[]).
forEach(e=>l.favorites.add(e.id))}catch{}}const q={badges:null,rank:{},podium:null,fav:null};let pt=0;const mo=[];let _n=!1;function fo(){if(_n)return;_n=!0;const e=new Set([...Mn].map(t=>`icons/badges/${t}.webp?v=323`));I.load().then(t=>{(t||[]).forEach(s=>{/\.(webp|png|svg)$/.test(s.value||"")&&e.add(`${s.value}?v=323`)})}).catch(()=>{}).finally(()=>{const t=()=>e.forEach(s=>{const n=new Image;n.
decoding="async",n.src=s,n.decode?.().catch(()=>{}),mo.push(n)});(window.requestIdleCallback||(s=>setTimeout(s,300)))(t)})}function xn(){l.user&&(fo(),w.badgesProgress().then(e=>{q.badges=e||[]}).catch(()=>{}),w.ranking("month",null).then(e=>{q.rank.month=e||[]}).catch(()=>{}),w.lastMonthPodium().then(e=>{q.podium=e||[]}).catch(()=>{}),w.myFavorites().then(e=>{q.fav=e||[]}).catch(()=>{}))}async function H(e="\
profil",t={}){const s=++pt;if(I.list.length||await I.load(),!l.profile)await he();else if(!t.fresh){const d=JSON.stringify(l.profile);he().then(()=>{s===pt&&JSON.stringify(l.profile)!==d&&l.sheetView==="account"&&!i("#sheet").hidden&&e==="profil"&&H(e,{fresh:!0})})}!t.fresh&&e==="profil"&&xn();const n=l.profile||{pseudo:"…",points:0,level_name:"",next_level_at:null},a=n.next_level_at?Math.min(100,
Math.round(n.points/n.next_level_at*100)):100;R("account",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="reglages"?"Réglages":"Mon compte"}</h2></div>
      ${_t()?'<button class="round-btn" id="btn-test" aria-label="Outils du fondateur">🧪</button>':""}
      <button class="round-btn" id="btn-custom" aria-label="Personnaliser mon image et mon ruban">🎨</button>
      <button class="round-btn ${e==="reglages"?"on":""}" id="btn-settings" aria-label="Réglages">⚙️</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <div class="tabs" role="tablist">
      ${[["profil","Mon profil"],["badges","Badges"],["classement","Classement"],["favoris","Favoris"]].map(([d,v])=>`<button data-tab="${d}" class="${e===d?"on":""}">${v}</button>`).join("")}
    </div>
    ${e==="profil"?`
    <div class="profile-card">
      <div class="profile-head">
        <button class="avatar" id="btn-avatar" aria-label="Personnaliser mon profil">${I.avatar(n.avatar)||b((n.pseudo||"?").slice(0,1).toUpperCase())}</button>
        ${I.ribbon(n.banner,n.pseudo)}
        <div class="lvl">Niveau ${n.level??1} · ${b(n.level_name)}</div>
        ${n.member_since?`<div class="since">Membre depuis ${Ln(n.member_since)}</div>`:""}
      </div>
      <div class="progress"><div style="width:${a}%"></div></div>
      <small>${n.points} points${n.next_level_at?` · encore ${n.next_level_at-n.points} pour le niveau suivant`:" · niveau maximum 🎉"}</small>
      <div class="stats">
        <div><strong>${n.reports_total??0}</strong><span>signalements</span></div>
        <div><strong>${n.restos_total??0}</strong><span>restos</span></div>
        <div><strong>${(n.badges||[]).length}</strong><span>badges</span></div>
      </div>
      ${n.top_resto?`<div class="top-resto"><span class="star">⭐</span><div>Ton resto le plus signalé :<br><strong>${b(n.top_resto)}</strong></div></div>`:""}
      ${n.is_admin?Tn():""}${En(n.champions)}
    </div>
    <div class="referral">
      <div class="ref-head">
        <img class="ref-ico" src="icons/badges/ref1.webp?v=323" alt="">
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
  `),i("#btn-close").onclick=A,i("#btn-settings").onclick=()=>H(e==="reglages"?"profil":"reglages");const o=(d,v)=>{const u=document.querySelector(d);u&&(u.onclick=v)};o("#btn-custom",()=>Sn()),o("#btn-test",()=>Rn()),o("#btn-avatar",()=>Sn()),o("#btn-refer",()=>Ne()),o("#ref-i",()=>{const d=i("#ref-bubble"),v=i("#ref-i");d.hidden=!d.hidden,v.setAttribute("aria-expanded",String(!d.hidden)),v.classList.
toggle("on",!d.hidden)});const c=document.querySelector("#ref-form");c&&(c.onsubmit=async d=>{d.preventDefault();const v=String(new FormData(c).get("code")||"").trim();if(!v)return;const u=await w.setReferrer(v).catch(g=>({ok:!1,message:g.message}));u?.ok?(S(`Parrainé par ${u.parrain} 🎉`),H(e)):S(u?.message||"Code refusé.")}),i("#sheet-body").querySelectorAll("[data-tab]").forEach(d=>d.onclick=
()=>H(d.dataset.tab));const r=i("#tab-body");try{if(e==="badges"){q.badges&&(r.innerHTML=Fn(q.badges));const d=await w.badgesProgress()||[],v=JSON.stringify(d)!==JSON.stringify(q.badges);if(q.badges=d,s===pt&&(v||!r.innerHTML.trim()||r.querySelector(".spinner"))){const u=i("#sheet-body")?.scrollTop;r.innerHTML=Fn(d),u!=null&&(i("#sheet-body").scrollTop=u)}}if(e==="classement"){await Pn(r);return}if(e===
"favoris"){q.fav&&(r.innerHTML=await Cn(!0),jn(r));const d=JSON.stringify(q.fav),v=await Cn();s===pt&&JSON.stringify(q.fav)!==d&&(r.innerHTML=v,jn(r))}if(e==="reglages"){const d=await w.myRestaurant().catch(()=>null);r.innerHTML=wo(d),$o(r,d)}}catch(d){r.innerHTML=`<p class="muted">${b(d.message)}</p>`}}function bo(){try{const e=getComputedStyle(document.body).fontFamily,t=document.createElement("\
canvas").getContext("2d");t.font=`900 100px ${e}`;const s=t.measureText("HBFE"),n=s.fontBoundingBoxAscent,a=s.fontBoundingBoxDescent,o=s.actualBoundingBoxAscent;if(!(n>0&&a>=0&&o>0))return;const c=-((n-a)/2-o/2)/100;Math.abs(c)<.4&&document.documentElement.style.setProperty("--ink-dy",c.toFixed(3)+"em")}catch{}}bo();const I={list:[],async load(){return this.list.length||(this.list=await w.customizations()||
[]),this.list},find(e,t){return this.list.find(s=>s.kind===e&&s.code===t)},img(e,t=""){return/\.(webp|png|svg)$/.test(e||"")?`<img src="${e}?v=323" alt="" class="${t}">`:e||""},bg(e){return/\.(webp|png|svg)$/.test(e||"")?`url(${e}?v=323) center/cover`:e},avatar(e){return this.img(this.find("avatar",e)?.value,"avatar-img"+(String(e).startsWith("badge_")?" is-badge":""))},RIB:{ruban_ciel:["39.3%","#\
1c4e7f"],ruban_bonbon:["41.7%","#7a1f55"],ruban_rouge_simple:["39.8%","#6a0505"],ruban_orange:["39.8%","#7a3a00"],ruban_violet:["40.4%","#3d1466"],ruban_laurier:["40.4%","#1e5a4c"],ruban_nuit:["39.5%","#04203f"],ruban_vache:["39.3%","#5a3418"],ruban_damier:["40.0%","#111111"],ruban_flammes:["40.1%","#4a0a05"],ruban_vert:["48%","#1f5a0f",.86],ruban_engrenage:["50.5%","#064450",.86],ruban_coeur:["52\
%","#7d0f45",.86],ruban_fleurs:["50.5%","#245c0b",.86],ruban_flocon:["48%","#0b3a7a",.86],ruban_etoile_violet:["46.5%","#3a0b5c",.86],ruban_etoile_or:["49%","#6e3300",.86],ruban_diamant:["48%","#0a2f6e",.86],ruban_flamme_violet:["55%","#2e0a52",.86],ruban_couronne:["61.5%","#5a0606",.86],ruban_fondateur:["58%","#04203f",.9]},ribbon(e,t){const s=this.find("banner",e)||this.list.find(c=>c.kind==="ba\
nner"),[n,a,o=1]=this.RIB[s?.code]||["46%","#0B1F3A"];return`<div class="ribbon${o<1?" big":""}" style="--ty:${n};--tc:${a};--fs:${o};--n:${Math.max(8,[...String(t||"")].length)}">${s?`<img src="${s.value}?v=323" alt="">`:""}<span>${b(t||"")}</span></div>`}};async function Sn(){await I.load();const e=l.profile||{},t=e.level||1,s=new Set((e.badges||[]).map(r=>typeof r=="string"?r:r.code)),n=r=>{const d=!!e.
is_admin,v=!d&&r.requires_badge&&!s.has(r.requires_badge),u=!d&&(t<r.min_level||v),g=(r.kind==="avatar"?e.avatar:e.banner)===r.code,m=r.kind==="avatar"?`<span class="cz-emoji">${I.img(r.value,"cz-img")}</span>`:`<span class="cz-ribbon"><img src="${r.value}?v=323" alt=""></span>`,p=r.requires_badge?v?"🔒":"✅":`${u?"🔒 ":""}Niv. ${r.min_level}`;return`<button type="button" class="cz ${g?"on":""}\
 ${u?"locked":""}" data-kind="${r.kind}" data-code="${r.code}" ${u?"disabled":""}>
      ${m}<span class="cz-lock">${b(p)}</span></button>`},a=r=>e.is_admin||r.requires_badge!=="fondateur"&&(r.requires_badge!=="testeur"||s.has("testeur")),o=I.list.filter(a).filter(r=>r.kind==="avatar"&&!r.requires_badge),c=I.list.filter(a).filter(r=>r.kind==="avatar"&&r.requires_badge).sort((r,d)=>s.has(d.requires_badge)-s.has(r.requires_badge));R("custom",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Personnaliser mon profil</h2><div class="sub">Niveau ${t} · rubans et images se débloquent en montant de niveau, et avec tes badges.</div></div>
    </div>
    <div class="section-title">Ruban (porte ton pseudo)</div>
    <div class="cz-grid banners">${I.list.filter(a).filter(r=>r.kind==="banner").map(n).join("")}</div>
    <div class="section-title">Image de profil</div>
    <div class="cz-grid avatars">${o.map(n).join("")}</div>
    ${c.length?`<div class="section-title">Mes badges en image de profil</div>
    <p class="muted" style="font-size:12.5px;margin:-4px 0 8px">Chaque badge gagné peut devenir ton image de profil.</p>
    <div class="cz-grid avatars">${c.map(n).join("")}</div>`:""}`),i("#btn-back").onclick=()=>H("profil"),i("#sheet-body").querySelectorAll(".cz:not(.locked)").forEach(r=>r.onclick=async()=>{const d=[...i("#sheet-body").querySelectorAll(`.cz[data-kind="${r.dataset.kind}"]`)],v=d.find(g=>g.classList.contains("on"));if(v===r)return;d.forEach(g=>g.classList.toggle("on",g===r));const u=await w.setCustomization(
r.dataset.kind,r.dataset.code).catch(g=>({ok:!1,message:g.message}));if(!u?.ok){d.forEach(g=>g.classList.toggle("on",g===v)),S(u?.message||"Impossible pour le moment.");return}await he()})}const ns=e=>/^[ao]/.test(e)?`d'${e}`:`de ${e}`,Ln=e=>new Date(e).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});async function as(e,t){await I.load(),R("public",'<div class="spinner"></div>');const s=await w.
publicProfile(e).catch(()=>null);if(!s){S("Profil introuvable."),t();return}R("public",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Profil</h2></div>
    </div>
    <div class="profile-card">
      <div class="profile-head">
        <span class="avatar">${I.avatar(s.avatar)}</span>
        ${I.ribbon(s.banner,s.pseudo)}
        <div class="lvl">Niveau ${s.level} · ${b(s.level_name)}</div>
        <div class="since">Membre depuis ${Ln(s.member_since)}</div>
      </div>
      <div class="stats">
        <div><strong>${s.points}</strong><span>points</span></div>
        <div><strong>${s.reports_total}</strong><span>signalements</span></div>
        <div><strong>${s.restos_total}</strong><span>restos</span></div>
      </div>
      ${s.founder?Tn():""}${En(s.champions)}
    </div>
    <div class="section-title">Badges (${s.badges.length})</div>
    ${s.badges.length?`<div class="pub-badges">${s.badges.map(n=>`<span class="pub-badge">${os(n.code)} ${b(n.name)}</span>`).join("")}</div>`:'<p class="muted">Pas encore de badge.</p>'}`),i("#btn-back").onclick=t}function Tn(){return`<div class="champs"><div class="champ"><span class="cup">👑</span><div><strong>Fondateur</strong> de Y'a du peuple ?<small>Hors classement</small></div></div></div>`}
function En(e){if(!e||!e.length)return"";const t=s=>new Date(`${s}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return`<div class="champs">${e.slice(0,6).map(s=>`<div class="champ"><span class="cup">🏙️</span><div>Champion de <strong>${b(s.city)}</strong><small>${t(s.month)}</small></div></div>`).join("")}${e.length>6?`<div class="champ-more">+ ${e.length-6} autre${e.length-
6>1?"s":""}</div>`:""}</div>`}const An=[["Fondateur","Fondateur"],["Spécial","Spécial"],["Classement","Classement du mois"],["Volume","Signalements"],["Variété","Exploration"],["Parrainage","Parrainage"],["Moments","Moments"],["Fiabilité","Fiabilité"]],vo={v1:"📍",v10:"🖐️",v50:"🔟",v100:"🥉",v250:"🥈",v500:"🥇",drive10:"🚗",explorer:"🧭",explorer10:"🍽️",explorer15:"🗺\
️",explorer20:"🛣️",resto20:"👨‍🍳",explorer30:"✈️",tour_zone:"🗺️",tour_zone6:"✈️",tour_zone10:"🌍",testeur:"🚀",ref1:"🤝",ref10:"📣",ref30:"👑",coup_de_feu:"🛡️",regulier:"📅",regulier8:"📅",regulier12:"📅",fiable:"⚡",oeil_lynx:"🦉",podium1:"🥇",podium2:"🥈",podium3:"🥉"},Mn=new Set(["fondateur","v1","v10","v50","v100","v250","v500","drive10",
"explorer","explorer10","explorer15","explorer20","resto20","explorer30","tour_zone","tour_zone6","tour_zone10","testeur","ref1","ref10","ref30","coup_de_feu","regulier","regulier8","regulier12","fiable","oeil_lynx","podium1","podium2","podium3"]),go=new Set,os=e=>Mn.has(e)?`<img src="icons/badges/${e}.${go.has(e)?"svg":"webp"}?v=323" alt="" class="badge-img">`:`<span class="badge-emoji">${vo[e]||
"🏅"}</span>`;function Fn(e=[]){if(!e.length)return'<p class="muted">Aucun badge pour le moment.</p>';const t=r=>{const d=r.current_value==null,v=r.is_active&&r.target_value&&!d?Math.round(r.current_value/r.target_value*100):0,u=r.is_active?r.earned?"✅":d?"Attribué le 1er du mois":`${r.current_value} / ${r.target_value}`:"Bientôt disponible";return`<li class="${r.is_active?"":"locked"}">
      <span class="badge-art ${r.earned?"on":""}">${os(r.code)}${r.is_active?"":'<span class="badge-lock">🔒</span>'}</span>
      <div class="grow"><div class="t">${b(r.name)}</div><div class="s">${b(r.description)} · ${u}</div>
      ${r.is_active&&!r.earned&&!d?`<div class="mini-progress"><div style="width:${v}%"></div></div>`:""}</div>
    </li>`},s=An.map(([r])=>r),n=[...An,...[...new Set(e.map(r=>r.family))].filter(r=>!s.includes(r)).map(r=>[r,r])],a=e.filter(r=>r.is_active),o=e.filter(r=>!r.is_active);let c='<div class="badge-rule rule-grid"><span>🏅</span><span>+1 point par badge</span><span>🎉</span><span>+10 points par catégorie complète</span></div>';for(const[r,d]of n){const v=a.filter(g=>g.family===r).sort((g,m)=>m.
earned-g.earned);if(!v.length)continue;const u=v.filter(g=>g.earned).length;c+=`<div class="badge-fam"><span>${b(d)}</span><small>${u===v.length?r==="Spécial"?"✅ ":"✅ +10 pts · ":""}${u}/${v.length}</small></div><ul class="list">${v.map(t).join("")}</ul>`}return o.length&&(c+=`<div class="badge-fam muted-fam"><span>Bientôt disponibles</span></div><ul class="list">${o.map(t).join("")}</ul>`),
c}const ho={parrain:"Ton parrain",filleul:"Ton filleul",ami:"Filleul de ton parrain"};async function Pn(e,t=null,s="month"){const n=new Intl.DateTimeFormat("fr-FR",{month:"long",timeZone:"Europe/Paris"}).format(new Date);e.innerHTML=`
    <div class="tabs lb-tabs">
      <button data-scope="month" class="${s==="month"?"on":""}">Ce mois-ci</button>
      <button data-scope="all" class="${s==="all"?"on":""}">Depuis le début</button>
      <button data-scope="friends" class="${s==="friends"?"on":""}">Amis</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin:2px 0 8px">${s==="month"?`Points gagnés en ${n}. Le classement repart de zéro le 1er de chaque mois.`:s==="friends"?`Toi, ton parrain, tes filleuls et les autres filleuls de ton parrain · points ${ns(n)}.`:"Tous les points gagnés depuis l'inscription."}</p>
    <div id="lb-prize"${s==="friends"?" hidden":""}><div class="prize prize-soon"><span class="prize-ico">🎁</span><div><div class="prize-t">Des récompenses arrivent bientôt</div>
      <div class="prize-s">Les meilleurs du classement gagneront des cadeaux offerts par nos restos partenaires. Tes points comptent déjà : continue à signaler !</div></div></div></div>
    <div id="lb-podium"></div>
    <div id="lb-list"><div class="spinner"></div></div>`;const a=d=>{const v=document.querySelector("#lb-podium");if(!v||!d?.length)return;const g=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][Number(String(d[0].mois||"").slice(5,7))-1]||"le mois dernier",m=[d[1],d[0],d[2]].filter(Boolean);v.innerHTML=`<div class="podium"><div cla\
ss="podium-t">🏆 Podium ${ns(g)}</div><div class="podium-row">${m.map(p=>`
      <button type="button" class="pod pod-${p.rang}" data-pseudo="${b(p.pseudo)}">
        <span class="pod-medal">${["🥇","🥈","🥉"][p.rang-1]}</span>
        <span class="lb-av pod-av">${I.avatar(p.avatar)}</span>
        <span class="pod-name">${b(p.pseudo)}</span><span class="pod-pts">${p.points} pts</span>
        <span class="pod-step">${p.rang}</span></button>`).join("")}</div></div>`,v.querySelectorAll(".pod").forEach(p=>p.onclick=()=>as(p.dataset.pseudo,()=>H("classement")))};s==="month"&&(q.podium&&a(q.podium),w.lastMonthPodium().then(d=>{JSON.stringify(d)!==JSON.stringify(q.podium)&&(q.podium=d,a(d))}).catch(()=>{})),s==="month"&&w.monthlyPrize().then(d=>{const v=document.querySelector("#lb-pr\
ize");if(!d||!v)return;const u=d.establishment_id?l.establishments.get(d.establishment_id):null;v.innerHTML=`<div class="prize"><span class="prize-ico">🏆</span><div><div class="prize-t">Lot du mois : ${b(d.title)}</div>
      <div class="prize-s">Pour ${d.winners>1?`les ${d.winners} premiers`:"le n°1"} du classement ${ns(n)}${d.sponsor_name?`, offert par <strong>${b(d.sponsor_name)}</strong>`:""}${u?' · <button type="button" class="link-btn" id="prize-resto">voir le resto</button>':""}</div></div></div>`;const g=document.querySelector("#prize-resto");g&&(g.onclick=()=>{A(),U(u.id)})}).catch(()=>{}),e.querySelectorAll(
"[data-scope]").forEach(d=>d.onclick=()=>Pn(e,null,d.dataset.scope));const o=d=>{if(!i("#lb-list"))return;i("#lb-list").innerHTML=d.length?`<ul class="list">${d.map(p=>`
    <li class="${p.is_me?"me-row":""} lb-row" data-pseudo="${b(p.pseudo)}" role="button" tabindex="0">
    <span class="rank">${p.rang<=3?["🥇","🥈","🥉"][p.rang-1]:p.rang}</span>
    <span class="lb-av">${I.avatar(p.avatar)}</span>
    <div class="grow"><div class="t">${b(p.pseudo)}${p.is_me?" (moi)":""}</div>${p.relation&&!p.is_me?`<div class="s">${ho[p.relation]||""}</div>`:""}</div><strong>${p.points} pts</strong></li>`).join("")}</ul>`:`<p class="muted">Personne n'a encore gagné de points sur cette période. À toi de jouer !</p>`,s==="friends"&&d.length<=1&&i("#lb-list").insertAdjacentHTML("beforeend",`
    <div class="set-card lb-invite">
      <div class="set-block"><span class="set-big">🤝</span><div class="grow"><div class="t">Invite tes amis pour jouer ensemble</div><div class="s">Ils s'inscrivent avec ton lien : vous gagnez des points tous les deux et vous vous retrouvez ici.</div></div></div>
      <button type="button" class="btn btn-primary" id="lb-invite-btn">Inviter un ami</button>
    </div>`);const v=i("#lb-invite-btn");v&&(v.onclick=()=>Ne());const u=d.find(p=>p.is_me),g=p=>p===1?"1er":`${Number(p).toLocaleString("fr-FR")}e`,m=p=>{if(p.rang===1)return" · tu es en tête 🔥";const y=d.find(P=>P.rang===p.rang-1);if(!y)return"";const L=Number(y.points)-Number(p.points)+1;return` · encore ${L} pt${L>1?"s":""} pour passer ${g(p.rang-1)}`};l.user&&l.profile?.is_admin?tn('<sp\
an class="lb-av lb-crown">👑</span><div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement : tu organises les lots</div></div>'):l.user&&tn(u?`<span class="lb-av">${I.avatar(u.avatar)}</span><div class="grow"><div class="t">${b(u.pseudo)}</div><div class="s">${u.points} pts${m(u)}</div></div><span class="lb-me-rank">${g(u.rang)}</span>`:'<div class="grow"><div class="t">Pa\
s encore classé</div><div class="s">Fais un signalement pour entrer dans le classement !</div></div>'),i("#lb-list").querySelectorAll(".lb-row").forEach(p=>p.onclick=()=>as(p.dataset.pseudo,()=>H("classement")))},c=s+"|"+(t||"");if(s==="friends"&&!l.user){i("#lb-list").innerHTML='<p class="muted">Connecte-toi pour voir le classement de tes amis.</p>';return}(q.rank[c]||!t&&q.rank[s])&&o(q.rank[c]||
q.rank[s]);const r=await(s==="friends"?w.friendsRanking("month"):w.ranking(s,t))||[];JSON.stringify(r)!==JSON.stringify(q.rank[c]||!t&&q.rank[s])&&o(r),q.rank[c]=r,t||(q.rank[s]=r)}async function Cn(e=!1){const t=e?q.fav:q.fav=await w.myFavorites()||[];return l.favorites=new Set(t.map(s=>s.id)),t.length?`<ul class="list">${t.map(s=>{const n=l.establishments.get(s.id)||s,a=Y(re(n));return`<li data-\
id="${s.id}" style="cursor:pointer">
      <span class="badge-ico" style="background:${a.info.soft}"><span style="width:12px;height:12px;border-radius:50%;background:${a.info.color}"></span></span>
      <div class="grow"><div class="t">${b(s.name)}</div><div class="s">${b(s.city)} · ${b(a.info.label)}</div></div></li>`}).join("")}</ul>`:`<p class="muted">Aucun favori. Touche l'étoile ⭐ sur la fiche d'un restaurant pour l'ajouter.</p>`}function jn(e){e.querySelectorAll("li[data-id]").forEach(t=>t.onclick=()=>{U(t.dataset.id)})}function yo(e){const t=e.offer,s=(e.busiest||[]).map(n=>`${n}\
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
        ${t?`<div class="pc-current"><strong>${b(t.title)}</strong>${t.details?`<br>${b(t.details)}`:""}<br><small>${t.visible?"🟢 Visible en ce moment":"⏸️ En pause : visible seulement quand c'est calme"} · ${Rs(t.ends_at)}</small></div>`:'<div class="pc-current"><small>Aucune offre en cours.</small></div>'}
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
    </div>`}function wo(e=null){return`
    <div class="set-pseudo">
      <span class="set-av">${I.avatar(l.profile?.avatar)||""}</span>
      <div class="grow"><div class="lbl">Ton pseudo</div><div class="val">${b(l.profile?.pseudo||"")}</div></div>
      <button type="button" class="set-edit" id="btn-pseudo">✏️ Modifier</button>
    </div>

    ${Gt()?`<div class="set-card">
      <div class="set-block"><span class="set-big">📲</span><div class="grow"><div class="t">Raccourci sur ton téléphone</div><div class="s">Une icône sur ton écran d'accueil pour ouvrir la carte en un clic.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-install">Ajouter le raccourci</button>
    </div>`:""}
    ${Co()}
    <div class="set-card">
      <div class="set-block"><span class="set-big">💬</span><div class="grow"><div class="t">Ton avis compte</div><div class="s">L'appli est en test : une idée, un bug ? Dis-le-nous.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-feedback">Donner mon avis</button>
    </div>

<div class="set-resto">
    ${e?yo(e):`<details class="partner-card pc-fold">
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
      <a class="btn btn-primary" href="mailto:${aa}?subject=Partenariat%20Y'a%20du%20peuple">✉️ Nous contacter</a>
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
  `}function $o(e,t=null){i("#btn-pseudo",e).onclick=()=>ko();const s=i("#btn-install");s&&(s.onclick=Wt);const n=i("#btn-feedback");n&&(n.onclick=()=>Ia()),qo(e);const a=i("#offer-form",e);if(a){const c=async d=>{const v=await w.setPartnerOffer(d).catch(u=>({ok:!1,message:u.message}));S(v?.message||"Impossible pour le moment."),v?.ok&&(await js(),ae(),oe(),H("reglages"))};a.onsubmit=d=>{d.preventDefault();
const v=new FormData(a);c({title:String(v.get("title")||""),details:String(v.get("details")||""),hours:Number(v.get("hours")),onlyWhenCalm:v.get("calm")==="on"})};const r=i("#offer-clear",e);r&&(r.onclick=()=>c({title:""}))}const o=i("#btn-founder",e);o&&(o.onclick=()=>as("Fondateur",()=>H("reglages"))),i("#btn-export",e).onclick=async()=>{try{const c=await w.exportMyData(),r=new Blob([JSON.stringify(
c,null,2)],{type:"application/json"}),d=document.createElement("a");d.href=URL.createObjectURL(r),d.download="yadupeuple-mes-donnees.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(d.href),2e3),S("Fichier téléchargé")}catch(c){S(c.message||"Téléchargement impossible.")}},i("#btn-logout",e).onclick=async()=>{await w.signOut(),A(),S("Déconnecté"),In()},
i("#btn-delete",e).onclick=()=>{i("#delete-box").innerHTML=`<div class="error-box" style="margin-top:10px">Supprimer définitivement ton compte, tes points et tes badges ? Tes signalements restent, de façon anonyme.</div>
      <button class="btn btn-danger" id="btn-delete-yes">Oui, supprimer définitivement</button>`,i("#btn-delete-yes").onclick=async()=>{(await w.deleteMyAccount().catch(()=>null))?.ok?(await w.signOut(),A(),S("Compte supprimé")):S("Suppression impossible pour le moment.")}}}function ko(){R("pseudo",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Mon pseudo</h2><div class="sub">C'est le nom affiché dans le classement.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <form id="pseudo-form">
      <input class="select" style="width:100%;font-size:17px" name="pseudo" value="${b(l.profile?.pseudo||"")}" minlength="3" maxlength="20" autocomplete="off">
      <p class="muted" style="font-size:12.5px;margin:6px 0 12px">De 3 à 20 caractères.</p>
      <button class="btn btn-primary">Enregistrer</button>
    </form>`),i("#btn-close").onclick=A,i("#btn-back").onclick=()=>H("reglages"),setTimeout(()=>i("#pseudo-form input")?.focus(),80),i("#pseudo-form").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim();if(t===l.profile?.pseudo){H("reglages");return}const s=await w.changePseudo(t).catch(n=>n.message);s==="ok"?(S("Pseudo modifié ✅"),H("reglages")):
S(s==="Pseudo deja pris"?"Ce pseudo est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}function _o(){let e=[];try{e=JSON.parse(localStorage.getItem("ydp_perf")||"[]")}catch{}if(!e.length)return`<p class="muted" style="margin:0 0 8px">Rien encore : ouvre l'appli quelques fois puis reviens ici.</p>`;const t={user:"compte",style:"carte",est:"\
restos",gps:"GPS",fly:"plongée",cards:"liste",idle:"tuiles",statuts:"statuts"},s=n=>(n/1e3).toFixed(1).replace(".",",");return`<p class="muted" style="margin:0 0 8px">Secondes depuis l'ouverture. Tuiles = carte entièrement dessinée.</p>`+e.map(n=>{const a=new Date(n.d).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),o=Object.entries(n.t).sort((r,d)=>r[1]-
d[1]).map(([r,d])=>`${t[r]||r} ${s(d)}`).join(" · "),c=[n.sw?"cache carte":"sans cache carte",n.cached?"restos en cache":"restos réseau",n.welcome?"accueil":"",n.demo?"démo":"",n.net].filter(Boolean).join(", ");return`<div style="margin:0 0 10px;font-size:13px;line-height:1.4"><b>${a}</b> <span class="muted">(${c})</span><br>${o}</div>`}).join("")}function Rn(){const e=me();R("testtools",`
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
    ${_o()}
    <div class="section-title">Affiches</div>
    <div class="set-list"><a class="set-row" href="affiche.html" target="_blank" rel="noopener"><span class="set-ico">🖨️</span><span class="grow">Affiches QR code des restaurants</span><span class="set-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></a></div>`),i("#btn-close").onclick=A,i("#btn-back").onclick=()=>H(),i("#btn-dashboard").onclick=()=>mt(),
i("#btn-wheel").onclick=()=>Qn(),i("#test-form").onsubmit=t=>{t.preventDefault();const s=String(new FormData(t.target).get("pos")||"").trim();if(!s)_.set("ydp_test_pos",null),S("Position de test désactivée");else{const[n,a]=s.split(",").map(o=>Number(o.trim()));if(!Number.isFinite(n)||!Number.isFinite(a)||Math.abs(n)>90||Math.abs(a)>180){S("Format attendu : 49.3581, 6.1378");return}_.set("ydp_te\
st_pos",`${n},${a}`),S("Position de test enregistrée")}Ie(),oe()}}async function mt(){const e=p=>`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${j.back}</button>
      <div class="grow"><h2>Tableau de bord</h2><div class="sub">${p}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>`,t=()=>{i("#btn-close").onclick=A,i("#btn-back").onclick=()=>Rn()};R("dashboard",`${e("Chargement…")}<div class="adm-loading">⏳</div>`),t();let s;try{s=await w.adminDashboard()}catch(p){if(l.sheetView!=="dashboard")return;R("dashboard",`${e("")}<div class="error-box">${b(p.message)}</div>`),t();return}if(l.sheetView!=="dashboard")return;if(!s?.ok){R("dashboard",`${e("")}<div class="\
error-box">${b(s?.message||"Indisponible.")}</div>`),t();return}const n=s.accounts,a=s.reports,o=p=>Number(p||0).toLocaleString("fr-FR"),c=(p,y)=>p?`<em>+${o(p)} ${y}</em>`:`<em class="zero">0 ${y}</em>`,r=p=>new Date(p).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),d=(p,y)=>{const L=Math.max(1,...s.days.map(f=>f[p])),P=s.days.length-
1;return`<div class="section-title">${y}</div>
      <div class="adm-chart">${s.days.map((f,k)=>`<div class="adm-bar${k===P?" today":""}" style="height:${Math.round(100*f[p]/L)}%" title="${f.day} : ${f[p]}">${f[p]&&f[p]===L?`<b>${f[p]}</b>`:""}</div>`).join("")}</div>
      <div class="adm-axis"><span>il y a 3 semaines</span><span>aujourd'hui</span></div>`},v=(a.salle_21d||0)+(a.drive_21d||0),u=v?Math.round(100*a.salle_21d/v):50,g=(p,y)=>p.length?p.map(y).join(""):`<p class="muted">Rien pour l'instant.</p>`,m=(()=>{const p=s.goals;if(!p)return"";const y=p.retention||{},L=y.cohort||0,P=y.active_7d||0,f=p.target_pct||33,k=L?Math.round(100*P/L):null,E=L?P===0?`Auc\
un des ${o(L)} compte${L>1?"s":""} de 15 jours et plus n'a signalé ces 7 derniers jours.`:`${o(P)} compte${P>1?"s":""} sur ${o(L)} ${P>1?"ont":"a"} signalé ces 7 derniers jours (comptes de 15 jours et plus).`:"Aucun compte de 15 jours ou plus pour l'instant : revenez dans quelques jours.",h=p.lunch||[],T=p.lunch_target||15,C=h.length-1,D=h.length>1?h[C-1]:null,O=Math.max(T,...h.map(F=>F.midi)),N=h.
slice(Math.max(0,C-7),C),ie=N.length?Math.round(10*N.reduce((F,ue)=>F+ue.soir,0)/N.length)/10:0,M=(F,ue)=>ue?F?" ok":" ko":"";return`<div class="section-title">🎯 Objectifs</div>
      <div class="adm-goal${M(k!==null&&k>=f,k!==null)}">
        <div class="adm-goal-top"><strong>${k===null?"—":`${k} %`}</strong><span>Fidélité</span></div>
        <p>${E}</p>
        <small>Objectif : au moins 1 sur 3 (${f} %)${L?` · ${o(y.reported_ever)} ${y.reported_ever>1?"ont":"a"} déjà signalé au moins une fois`:""} · ton compte n'est pas compté</small>
      </div>
      <div class="adm-goal${M(D&&D.midi>=T,!!D)}">
        <div class="adm-goal-top"><strong>${D?o(D.midi):"—"}</strong><span>Direct à midi, hier</span></div>
        <p>Restos de la zone ${b(p.zone||"")} qui ont reçu un signalement entre 12 h et 14 h.</p>
        <div class="adm-chart adm-chart-goal"><div class="adm-target" style="bottom:${(78*T/O).toFixed(1)}px"><span>${T}</span></div>${h.map((F,ue)=>`<div class="adm-bar${ue===C?" today":""}" style="height:${Math.round(100*F.midi/O)}%" title="${F.day} : ${F.midi}">${F.midi&&F.midi===Math.max(...h.map(Ke=>Ke.midi))?`<b>${F.midi}</b>`:""}</div>`).join("")}</div>
        <div class="adm-axis"><span>il y a 2 semaines</span><span>aujourd'hui</span></div>
        <small>Objectif : ${T} restos chaque midi · le soir (19 h-21 h) : ${String(ie).replace(".",",")} resto${ie>1?"s":""} en moyenne sur 7 jours</small>
      </div>`})();R("dashboard",`${e(`Mis à jour à ${new Date(s.generated_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"})}`)}
    <div class="adm-kpis">
      <div class="adm-kpi"><strong>${o(n.total)}</strong><span>comptes</span>${c(n.today,"aujourd'hui")}</div>
      <div class="adm-kpi"><strong>${o(n.active_7d)}</strong><span>actifs sur 7 jours</span><em class="zero">${o(n.with_report)} ${n.with_report>1?"ont":"a"} déjà signalé</em></div>
      <div class="adm-kpi"><strong>${o(a.total)}</strong><span>signalements</span>${c(a.today,"aujourd'hui")}</div>
      <div class="adm-kpi" id="adm-goto-fb" role="button" tabindex="0" style="cursor:pointer"><strong>${o(s.feedback.total)}</strong><span>avis reçus ›</span>${s.feedback.to_answer?`<em>${o(s.feedback.to_answer)} sans réponse</em>`:c(s.feedback.week,"sur 7 jours")}</div>
    </div>
    ${m}
    <div class="section-title">📍 Restos signalés aujourd'hui${(s.today_restos||[]).length?` (${(s.today_restos||[]).length})`:""}</div>
    ${(s.today_restos||[]).length?s.today_restos.map(p=>`<div class="adm-row adm-resto"><span><i style="background:${{calme:"#22C55E",modere:"#EAB308",frequente:"#F97316",tres_frequente:"#EF4444"}[p.last_level]||"#9CA3AF"}"></i>${b(p.name)}<small>${b(p.city||"")} · dernier à ${new Date(p.last_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ")}</small></span><b>${o(p.n)} <em>(Drive ${o(p.drive)})</em></b></div>`).join(""):`<div class="adm-row"><span>Aucun signalement pour l'instant aujourd'hui.</span></div>`}
    ${d("reports","📍 Signalements par jour")}
    ${d("signups","🙋 Nouveaux comptes par jour")}
    <div class="section-title">Salle ou drive (3 semaines)</div>
    <div class="adm-split"><div style="width:${u}%;background:#14B8A6"></div><div style="width:${100-u}%;background:#0B1F3A"></div></div>
    <div class="adm-axis"><span>🪑 Salle ${o(a.salle_21d)}</span><span>🚗 Drive ${o(a.drive_21d)}</span></div>
    <div class="section-title">🏙️ Villes (3 semaines)</div>
    ${g(s.cities,p=>`<div class="adm-row"><span>${b(p.city)}</span><b>${o(p.n)}</b></div>`)}
    <div class="section-title">🏅 Les plus actifs (3 semaines)</div>
    ${g(s.top,(p,y)=>`<div class="adm-row"><span>${y+1}. ${b(p.pseudo)}</span><b>${o(p.n)}</b></div>`)}
    <div class="section-title" id="adm-fb-title">💬 Derniers avis${s.feedback.to_answer?` (${o(s.feedback.to_answer)} sans réponse)`:""}</div>
    ${g(s.feedback.last,p=>`<div class="adm-fb"><small>${b(p.pseudo)} · ${r(p.created_at)}${p.context?` · ${b(p.context)}`:""}</small>${b(p.message)}
      ${p.reply?`<div class="adm-reply"><small>Ta réponse · ${r(p.replied_at)} · ${p.reply_read_at?"lue ✓":"pas encore lue"}</small>${b(p.reply)}</div>`:""}
      ${p.can_reply?`<button type="button" class="adm-answer" data-fb="${p.id}">${p.reply?"Modifier ma réponse":"Répondre"}</button>`:p.can_reply===!1?'<small class="adm-noreply">Envoyé sans compte : pas de réponse possible.</small>':""}</div>`)}
    <div class="section-title">⚠️ Erreurs de l'appli (24 h)</div>
    <p class="muted" style="margin:0 0 6px">${s.errors.rows_24h?`${o(s.errors.rows_24h)} erreur${s.errors.rows_24h>1?"s différentes":""}, ${o(s.errors.hits_24h)} fois en tout.`:"Aucune erreur ces dernières 24 h ✅"}</p>
    ${s.errors.rows_24h?g(s.errors.last,p=>`<div class="adm-fb"><small>${r(p.created_at)} · ${b(p.screen||"?")} · v${b(p.app_version||"?")} · ×${o(p.hits)}</small>${b(p.message)}</div>`):""}
    <div class="section-title">En plus</div>
    <div class="adm-row"><span>🚀 Badges Pionnier donnés</span><b>${o(n.testeur_badges)} / 100</b></div>
    <div class="adm-row"><span>🤝 Comptes venus par parrainage</span><b>${o(n.referred)}</b></div>
    <div class="adm-row"><span>🔔 Comptes avec les alertes activées</span><b>${o(n.push_users)}</b></div>
    <div class="adm-row"><span>🔔 Alertes « c'est calme » envoyées (7 jours)</span><b>${o(s.push.sent_7d)}</b></div>
    <div class="adm-row"><span>⭐ Favoris enregistrés</span><b>${o(n.favorites)}</b></div>
    <button class="btn btn-ghost" id="btn-dash-refresh" style="margin-top:14px">🔄 Actualiser</button>`),t(),i("#adm-goto-fb").onclick=()=>i("#adm-fb-title").scrollIntoView({block:"start",behavior:"smooth"}),document.querySelectorAll("#sheet-body .adm-answer").forEach(p=>p.onclick=()=>Ba(s.feedback.last.find(y=>String(y.id)===p.dataset.fb))),i("#btn-dash-refresh").onclick=()=>mt()}function xo(){
let e=_.get("ydp_device");if(!e||!/^[A-Za-z0-9_-]{16,64}$/.test(e)){const t=new Uint8Array(16);crypto.getRandomValues(t),e=Array.from(t,s=>s.toString(16).padStart(2,"0")).join(""),_.set("ydp_device",e)}return e}async function qn(e){const t=l.user?.id;if(l.user=e,(!e||e.id!==t)&&(q.badges=null,q.rank={},q.podium=null,q.fav=null),i("#btn-account").classList.toggle("logged",!!e),e&&e.id!==t){const s=!i(
"#welcome").hidden;if(i("#welcome").hidden=!0,rt&&Le(!1),s&&rs(),_.set("ydp_seen_welcome","1"),_.get("ydp_known_account")||(_.set("ydp_known_account","1"),Date.now()-new Date(e.created_at||0).getTime()<10*6e4&&G("compte-cree")),w.registerDevice(xo()),setTimeout(jo,4e3),setTimeout(()=>{I.load().catch(()=>{}),xn()},2500),Vt=0,setTimeout(nn,3e3),await Promise.all([he(),po()]),Ge&&l.profile&&l.profile.
pseudo!==Ge&&S(`Pseudo « ${Ge} » déjà pris : tu peux le changer dans Réglages.`,4500),Ge=null,co(),ro(l.profile?.pseudo)){setTimeout(lo,600);return}if(l.sheetView==="auth"){const n=ut;ut=null,n?n():ge()?yn("compte"):(S(`Bienvenue ${l.profile?.pseudo||""} 👋`),A())}}e||(l.profile=null,l.favorites.clear())}const Dn=["Venu pour manger, pas pour poireauter.","Le parking, c'est pas un camping.",
"J'ai une pause déjeuner, pas un congé sabbatique.","Pas venu pour camper au drive.","Pas besoin de poser un RTT pour un burger."],So=()=>document.documentElement.classList.toggle("on-welcome",!i("#welcome").hidden);new MutationObserver(So).observe(i("#welcome"),{attributes:!0,attributeFilter:["hidden"]});function In(){const e=i("#welcome");e.hidden=!1,Es(e),_.get(ce)&&!document.querySelector(".\
invite-note")&&i(".welcome-actions").insertAdjacentHTML("beforebegin",`<p class="invite-note">🎉 Un ami t'a invité : crée ton compte, ton 1er signalement vous rapporte des points à tous les deux.</p>`);let t=0;const s=i("#slogan"),n=setInterval(()=>{if(e.hidden){clearInterval(n);return}s.style.opacity=0,setTimeout(()=>{t=(t+1)%Dn.length,s.textContent=Dn[t],s.style.opacity=1},350)},3500),a=d=>{
pa(e,d?.currentTarget),_.set("ydp_seen_welcome","1"),G("sans-compte"),rs()},o=()=>{Le(!0),te()};i("#welcome-skip").onclick=a,e.querySelectorAll("[data-go]").forEach(d=>{d.onclick=d.dataset.go==="carte"?a:o}),_.get("ydp_known_account")&&e.querySelectorAll("#welcome-login, [data-go=compte]").forEach(d=>{d.textContent="Me connecter"}),(_.get("ydp_known_account")||_.get(ce))&&(i("#welcome-login").className=
"btn btn-primary",i("#welcome-skip").className="btn btn-ghost-light",i("#welcome-skip").before(i("#welcome-login"))),i("#welcome-login").onclick=o;const c=i("#welcome-have");c&&(c.hidden=!!_.get("ydp_known_account"),c.onclick=()=>{Le(!0),te("",null,"login")});const r=new URLSearchParams(location.search);r.has("inscription")?(Le(!0),te("",null,"signup")):r.has("connexion")&&(Le(!0),te("",null,"logi\
n"))}function We(){ne("cards"),setTimeout(Ps,2500),tt=!1,Os(),document.body.classList.remove("intro"),oe(),setTimeout(Bn,900),Bt()&&setTimeout(Ao,900)}const zn=[{icon:"🗺️",title:"Les couleurs",html:`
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
    <p class="tuto-small" data-nologin>La carte se consulte sans compte. Un compte gratuit sert à signaler.</p>`}],Lo={icon:"📍",title:"Autorise ta position",html:`
    <p>Elle montre les fast-foods autour de toi et vérifie que tu es sur place quand tu signales.</p>
    <p><b>Sans elle, tu ne peux pas signaler.</b></p>
    <p class="tuto-small">Elle n'est jamais affichée aux autres.</p>`,gps:!0};async function Hn(){try{return(await navigator.permissions.query({name:"geolocation"})).state}catch{return"prompt"}}let is=!1;async function Bn(){const e=()=>_.get("ydp_tuto")||l.sheetView||document.querySelector(".badge-pop, .tuto-pop");if(is||e())return;is=!0;const t=z()?"granted":navigator.geolocation?await Hn():"den\
ied";if(is=!1,e())return;_.set("ydp_tuto","1");const s=i("#zone-pick");s&&(s.hidden=!0);const n=t==="prompt"?[...zn,Lo]:zn;let a=0;const o=document.createElement("div");o.className="badge-pop tuto-pop";const c=()=>{const v=n[a];o.innerHTML=`
      <div class="bp-card tuto-card" role="dialog" aria-label="Comment ça marche">
        <button type="button" class="tuto-skip">${v.gps?"Plus tard":"Passer"}</button>
        <div class="tuto-icon">${v.icon}</div>
        <div class="bp-name">${v.title}</div>
        <div class="tuto-body">${v.html}</div>
        <div class="tuto-dots">${n.map((u,g)=>`<i class="${g===a?"on":""}"></i>`).join("")}</div>
        <button type="button" class="btn btn-primary bp-btn tuto-next">${v.gps?"Autoriser ma position":a<n.length-1?"Suivant":"C'est parti !"}</button>
      </div>`,l.user&&o.querySelector("[data-nologin]")?.remove(),i(".tuto-next",o).onclick=()=>{v.gps?(d(),de(!0)):a<n.length-1?(a++,c()):(d(),r())},i(".tuto-skip",o).onclick=()=>{d(),v.gps||t!=="prompt"?r():de(!0)}},r=()=>{t==="granted"?Me():t==="denied"?Yn():!z()&&!Qe()&&Et()},d=()=>{o.classList.remove("show"),o.classList.add("hide"),setTimeout(()=>o.remove(),260)};c(),document.body.appendChild(
o),requestAnimationFrame(()=>o.classList.add("show"))}const To={center:[4.2,46.2],zoom:4.8};let Z=!1;function On(e){const t=111320*Math.cos(e.lat*Math.PI/180),s=[];for(const c of l.establishments.values()){const r=(c.lng-e.lng)*t,d=(c.lat-e.lat)*111320;s.push(r*r+d*d)}if(!s.length)return 13.5;s.sort((c,r)=>c-r);const n=Math.sqrt(s[Math.min(2,s.length-1)])*1.15,a=Math.max(120,Math.min(innerWidth,innerHeight-
280)/2),o=Math.log2(78271.5*Math.cos(e.lat*Math.PI/180)*a/Math.max(n,1));return Math.max(10.5,Math.min(13.5,o))}function rs(){if(Z)return;Z=!0,_.get("ydp_tuto")&&Me();const e=()=>{const a=!vt;Fe(),setTimeout(t,a?380:0)},t=()=>{let a=0;const o=Date.now(),c=setInterval(()=>{a=!$.isMoving()&&$.getZoom()>=8&&Date.now()-o>800?a+1:0,(a>=2||Date.now()-o>7e3)&&(clearInterval(c),We())},200),r=z();if(ne("fl\
y"),tt=!0,De=!0,r)Je=!1,$.flyTo({center:[r.lng,r.lat],zoom:On(r),duration:$.getZoom()>8?1300:1900,curve:1.42,essential:!0});else if(l.establishments.size){const d=Qe();d?$.flyTo({center:[d.lng,d.lat],zoom:d.zoom,duration:1800,curve:1.42,essential:!0}):($.fitBounds($a,{padding:{top:80,bottom:190,left:20,right:20},duration:1600}),_.get("ydp_tuto")&&setTimeout(Et,1800),setTimeout(We,1800))}else We()},
s=()=>l.establishments.size>0;if(z()&&s()){e();return}!s()&&vt&&S("Chargement des fast-foods…",4e3);const n=a=>{const o=Date.now(),c=setInterval(()=>{const r=Date.now()-o;(z()||r>a)&&(s()||r>2e4)&&(clearInterval(c),e())},150)};navigator.permissions?.query?navigator.permissions.query({name:"geolocation"}).then(a=>n(a.state==="granted"?3500:900)).catch(()=>n(900)):n(900)}let Je=!0,ls=null;function cs(e){
l.gps={lat:e.coords.latitude,lng:e.coords.longitude,accuracy:e.coords.accuracy,t:Date.now()}}function Me(e=!1){if(navigator.geolocation){if(ls!==null){if(!e)return;navigator.geolocation.clearWatch(ls)}navigator.geolocation.getCurrentPosition(t=>{l.gps||(cs(t),ne("gps"),ot(l.gps.lat,l.gps.lng),Ie())},()=>{},{enableHighAccuracy:!1,maximumAge:6e5,timeout:4e3}),ls=navigator.geolocation.watchPosition(t=>{
const s=!l.gps;cs(t),dt&&dt(),s&&ot(l.gps.lat,l.gps.lng),Ie(),Vn(),Je&&l.sheetView==="detail"&&l.selectedId&&J(l.selectedId),Je&&!me()&&Z&&(Je=!1,$.flyTo({center:[l.gps.lng,l.gps.lat],zoom:13}))},()=>{},{enableHighAccuracy:!0,maximumAge:1e3,timeout:2e4})}}const Eo=80,ds=()=>new Date().toLocaleDateString("fr-CA",{timeZone:"Europe/Paris"});let Nn=0;function Vn(){if(!Z||l.sheetView||document.querySelector(
"#nudge, .tuto-pop, .badge-pop"))return;const e=z();if(!e||e.accuracy&&e.accuracy>80||_.get("ydp_nudge_day")===ds()||Se||Date.now()-Nn<1e4)return;Nn=Date.now();let t=null;const s=.002,n=.003;if(l.establishments.forEach(c=>{if(Math.abs(c.lat-e.lat)>s||Math.abs(c.lng-e.lng)>n)return;const r=$e(e.lat,e.lng,c.lat,c.lng);r>Eo||t&&r>=t.d||le(c)?.open===!1&&!lt(c)||(t={e:c,d:r})}),!t)return;_.set("ydp_nu\
dge_day",ds());const a=document.createElement("div");a.id="nudge",a.className="nudge",a.innerHTML=`<div class="nudge-t"><b>📍 Tu es chez ${b(t.e.name)}</b><span>Y'a du peuple ?</span></div>
    <button class="btn btn-primary" id="nudge-go">Signaler</button>
    <button class="nudge-x" id="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(a);const o=()=>a.remove();i("#nudge-x").onclick=o,i("#nudge-go").onclick=()=>{o(),Ue(t.e.id)},setTimeout(o,2e4)}setInterval(Vn,15e3);function Ao(){if(l.sheetView||document.getElementById("nudge"))return;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="\
nudge-t"><b>🕒 Jour de fête</b><span>Horaires à vérifier avant de partir</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),12e3)}let us=!1;const ps=()=>!!document.querySelector("#nudge, .badge-pop, .tuto-pop")||!i("#zone-pick")?.hidden||!_.get("ydp_tuto")&&!us;let Un=!1;function Mo(){if(Un||!l.user||B||!Z||l.sheetView||document.hidden||!Gt()||ps())return;const e=+_.
get("ydp_short_n")||0;if(e>=3||Date.now()-(+_.get("ydp_short_t")||0)<10*864e5)return;Un=!0,_.set("ydp_short_n",String(e+1)),_.set("ydp_short_t",String(Date.now()));const t=document.createElement("div");t.id="nudge",t.className="nudge",t.innerHTML=`<div class="nudge-t"><b>📲 Ajoute un raccourci</b><span>Pour retrouver la carte au resto</span></div>
    <button class="btn btn-primary" id="short-go">Ajouter</button>
    <button class="nudge-x" id="short-x" aria-label="Fermer">✕</button>`,document.body.appendChild(t),i("#short-x").onclick=()=>t.remove(),i("#short-go").onclick=()=>{t.remove(),Wt()}}let Gn=!1;function Fo(){if(Gn||l.user||!Z||l.sheetView||B||ps()||Date.now()-(+_.get("ydp_join_x")||0)<3*864e5)return;Gn=!0;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div cl\
ass="nudge-t"><b>Crée ton compte</b><span>Gratuit, en 10 secondes</span></div>
    <button class="btn btn-primary" id="join-go">C'est parti</button>
    <button class="nudge-x" id="join-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#join-x").onclick=()=>{_.set("ydp_join_x",String(Date.now())),e.remove()},i("#join-go").onclick=()=>{e.remove(),te("",null,"signup")},G("bandeau-compte")}setTimeout(()=>{const e=()=>{Fo(),Ro(),Mo()};e(),setInterval(e,8e3)},12e3);const ft=()=>"serviceWorker"in navigator&&"PushManager"in window&&
"Notification"in window;function Po(e){const t="=".repeat((4-e.length%4)%4),s=atob((e+t).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...s].map(n=>n.charCodeAt(0)))}async function bt(){const e=await navigator.serviceWorker.getRegistration();return e?e.pushManager.getSubscription():null}function Co(){return l.user?ft()?`<div class="set-card" id="push-card">
    <div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s" id="push-sub">Reçois une notif quand un de tes restos favoris est calme (pas plus de 3 par jour).</div></div></div>
    <button type="button" class="btn btn-primary" id="btn-push" disabled>…</button>
    <button type="button" class="btn btn-ghost" id="btn-push-test" hidden style="margin-top:8px">📳 M'envoyer une notification test</button>
  </div>`:ee()&&!rn()?`<div class="set-card"><div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s">Pour les recevoir sur iPhone, ajoute d'abord le raccourci sur ton écran d'accueil.</div></div></div></div>`:"":""}async function Wn(){const e=await w.pushPublicKey();if(!e)throw new Error("Alertes pas encore disponibles, \
réessaie plus tard.");const t=await navigator.serviceWorker.ready,s={userVisibleOnly:!0,applicationServerKey:Po(e)};let n=await t.pushManager.getSubscription();if(!n)try{n=await t.pushManager.subscribe(s)}catch(o){await new Promise(c=>setTimeout(c,1500)),n=await t.pushManager.subscribe(s).catch(()=>{throw o})}const a=await w.savePushSubscription(n.toJSON());if(a&&a.ok===!1)throw new Error("Imposs\
ible d'activer les alertes.");_.set("ydp_push_on","1")}async function Jn(){try{if(await Notification.requestPermission()!=="granted"){S("Notifications refusées");return}await Wn(),S("Alertes activées 🔔")}catch(e){const t=String(e?.message||"");S(/push service|registration failed|AbortError/i.test(t)||e?.name==="AbortError"?`Ton téléphone n'arrive pas à joindre le service de notifications ${ee()?
"d'Apple":"de Google"}. Redémarre-le, puis réessaie.`:t||"Impossible d'activer les alertes.",6e3)}}async function jo(){try{if(B||!l.user||!ft()||Notification.permission!=="granted")return;(_.get("ydp_push_on")||await bt())&&await Wn()}catch{}}let Zn=!1;function Ro(){if(Zn||B||!l.user||!Z||l.sheetView||ps()||!_.get("ydp_push_on")||!ft()||Notification.permission!=="default"||Date.now()-(+_.get("yd\
p_push_lost_t")||0)<7*864e5)return;Zn=!0,_.set("ydp_push_lost_t",String(Date.now()));const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🔕 Tes alertes se sont coupées</b><span>L'autorisation a sauté</span></div>
    <button class="btn btn-primary" id="push-go">Réactiver</button>
    <button class="nudge-x" id="push-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#push-x").onclick=()=>e.remove(),i("#push-go").onclick=()=>{e.remove(),Jn()}}async function qo(e){const t=i("#btn-push",e);if(!t)return;const s=i("#push-sub",e),n=async()=>{const o=Notification.permission,c=o==="granted"?await bt().catch(()=>null):null;if(o==="denied"){t.hidden=!0,s.textContent=
"Les notifications sont bloquées pour cette appli : autorise-les dans les réglages du téléphone.";return}t.hidden=!1,t.disabled=!1,t.textContent=c?"Désactiver les alertes":"Activer les alertes",t.className=c?"btn btn-ghost":"btn btn-primary",t.dataset.on=c?"1":"",a&&(a.hidden=!c)},a=i("#btn-push-test",e);a&&(a.onclick=async()=>{a.disabled=!0;const o=a.textContent;a.textContent="Envoi…";try{
const c=await bt().catch(()=>null);c&&await w.savePushSubscription(c.toJSON()).catch(()=>{});const r=await w.pushTest(c?.endpoint);S(r?.message||(r?.ok?"Notification envoyée":"Envoi impossible"),4500)}catch(c){S(c.message||"Envoi impossible")}a.textContent=o,a.disabled=!1}),t.onclick=async()=>{if(t.disabled=!0,t.dataset.on){_.set("ydp_push_on",null);const o=await bt().catch(()=>null);o&&(await w.
deletePushSubscription(o.endpoint).catch(()=>{}),await o.unsubscribe().catch(()=>{})),S("Alertes désactivées")}else await Jn();n()},n()}!B&&"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}));function ms(e){if(ge()){yn("gps");return}const t=navigator.userAgent,s=/iPhone|iPad|iPod/.test(t)||navigator.platform===
"MacIntel"&&navigator.maxTouchPoints>1,n=window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone,a=e==="off",o=a?s?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Active-le, puis descends sur <b>Safari</b> (ou l'appli) › <b>Lorsque l'app est active</b>."]:["Fais glisser le haut de l'écran vers le bas.",
"Active <b>Localisation</b> (ou <b>Position</b>)."]:s?n?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Choisis <b>Safari</b> (ou « Sites web Safari ») › <b>Lorsque l'app est active</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Dans Safari, touche <b>aA</b> (ou l'icône à gauche de l'adresse) › <b>Réglages du site web\
</b>.","<b>Position</b> › <b>Autoriser</b> (ou « Demander »).","Si ça ne marche pas : Réglages du téléphone › Confidentialité › Service de localisation › Safari › <b>Lorsque l'app est active</b>."]:n?["Appui long sur l'icône <b>Y'a du peuple ?</b> › <b>Infos sur l'appli</b>.","<b>Autorisations</b> › <b>Position</b> › <b>Autoriser</b>.","Reviens ici et touche <b>Réessayer</b\
>."]:["Touche l'icône à gauche de l'adresse (🔒 ou ⚙️) en haut.","<b>Autorisations</b> (ou Paramètres du site) › <b>Position</b> › <b>Autoriser</b>.","Recharge la page."];R("gpshelp",`
    <div class="sheet-head">
      <div class="grow"><h2>${a?"Active la localisation":"Autorise la localisation"}</h2>
        <div class="sub">${a?"La localisation du téléphone est coupée.":"Elle a été refusée : le navigateur ne peut plus la redemander tout seul."}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${j.close}</button>
    </div>
    <ol class="gps-steps">${o.map(c=>`<li>${c}</li>`).join("")}</ol>
    <div class="hint">Ta position sert à trouver les restos proches et à signaler. Elle n'est jamais affichée aux autres.</div>
    <button class="btn btn-primary" id="btn-gps-retry" style="width:100%">Réessayer</button>`),i("#btn-close").onclick=A,i("#btn-gps-retry").onclick=()=>{A(),de()}}function Yn(){S("Sans la localisation, tu ne peux pas signaler. Touche ici pour l'activer.",7e3),setTimeout(()=>{!Qe()&&!l.sheetView&&!z()&&Et()},7200)}function de(e=!1){if(!navigator.geolocation){S("Ce navigateur ne donne pas la posit\
ion.");return}navigator.geolocation.getCurrentPosition(t=>{cs(t),Je=!1,e&&(G("position-ok"),ot(l.gps.lat,l.gps.lng)),Ie(),$.flyTo({center:[l.gps.lng,l.gps.lat],zoom:e?On(l.gps):14}),l.sheetView==="detail"&&l.selectedId&&J(l.selectedId),Me(!0)},t=>{if(e){G(t.code===1?"position-refusee":"position-introuvable"),Yn();return}t.code===1?ms("denied"):t.code===2?ms("off"):S("Position introuvable pour l'in\
stant, réessaie dehors ou dans un instant.")},{enableHighAccuracy:!0,maximumAge:3e4,timeout:15e3})}window.askLocation=de,i("#toast").addEventListener("click",()=>{i("#toast").dataset.action==="gps"&&(i("#toast").hidden=!0,de())}),i("#btn-locate").addEventListener("click",()=>{const e=z();e?$.flyTo({center:[e.lng,e.lat],zoom:14}):de()});function Kn(e){const t=i("#offline");t.innerHTML=`<span>📡 ${b(
e)}</span><button type="button">Réessayer</button>`,t.hidden=!1,t.querySelector("button").onclick=()=>location.reload()}window.addEventListener("offline",()=>Kn("Pas de connexion internet.")),window.addEventListener("online",()=>{l.establishments.size?(i("#offline").hidden=!0,Be()):location.reload()});let vt=!1;function Fe(){if(vt)return;vt=!0;const e=document.documentElement;e.classList.add("boo\
t-out"),setTimeout(()=>e.classList.remove("booting","boot-out"),450)}async function Do(){B&&(i("#demo-banner").hidden=!1),w.onAuthChange(qn,$n);const e=await w.getUser().catch(()=>null);e&&w.cameFromRecoveryLink()&&setTimeout($n,2500),ne("user"),qn(e).catch(()=>{}),document.body.classList.add("intro"),$.jumpTo(To),!e&&!new URLSearchParams(location.search).has("carte")&&(K.welcome=!0,In(),Fe()),setTimeout(
Fe,6e3);const t=new URLSearchParams(location.search).get("r");try{Ca()?(K.cached=!0,ne("est"),ae(),t&&!l.establishments.has(t)?await at().catch(()=>{}):(Date.now()-Gs>Pa||_t())&&at().catch(()=>{})):(await at(),ne("est"))}catch(s){Fe(),Kn(navigator.onLine===!1?"Pas de connexion internet.":s.message||"Impossible de charger les restaurants.");return}i("#offline").hidden=!0,Ie(),i("#welcome").hidden&&
_.get("ydp_tuto")?Me():navigator.geolocation&&Hn().then(s=>{s==="granted"&&Me()});{const s=z()||Qe();s&&ot(s.lat,s.lng)}if(t&&l.establishments.has(t))Z=us=!0,Fe(),i("#welcome").hidden=!0,De=!0,$.jumpTo({center:[l.establishments.get(t).lng,l.establishments.get(t).lat],zoom:15}),We(),U(t);else if(B&&new URLSearchParams(location.search).has("resto")){Z=!0,Fe(),i("#welcome").hidden=!0,De=!0;const s=l.
establishments.get("1410c6a8-46d9-4d6c-83f2-c98b8c7a4c42");s&&$.jumpTo({center:[s.lng,s.lat],zoom:13.5}),We(),H("reglages").then(()=>setTimeout(()=>i("#sheet-body .set-resto")?.scrollIntoView({block:"start",behavior:"smooth"}),350)).catch(()=>{})}else i("#welcome").hidden&&rs();await Be(),ne("statuts"),setInterval(()=>{document.hidden||Be(!0)},Pe),document.addEventListener("visibilitychange",()=>{
document.hidden||(Be(),nn())})}Do(),window.__ydp={state:l,map:$,openDetail:U,openReport:Ue,openAccount:te,openSearch:gn,openShare:Ne,renderAccount:H,renderAuth:W},(()=>{const e=i("#cards"),t=()=>{const s=e.offsetHeight||140;document.documentElement.style.setProperty("--cards-h",s+"px")};window.ResizeObserver&&new ResizeObserver(t).observe(e),window.addEventListener("resize",t),t()})(),(()=>{const e=i(
"#sheet");let t=null,s=0,n=0;const a=c=>!e.classList.contains("full")&&(c.target.closest(".sheet-grip")||c.target.closest(".sheet-head")&&!c.target.closest("button, a, input"));e.addEventListener("touchstart",c=>{a(c)&&(t=c.touches[0].clientY,s=0,n=Date.now(),e.style.transition="none")},{passive:!0}),window.addEventListener("touchmove",c=>{t!==null&&(s=Math.max(0,c.touches[0].clientY-t),e.style.setProperty(
"--drag",s+"px"),s>4&&c.preventDefault())},{passive:!1});const o=()=>{if(t===null)return;t=null;const c=s>40&&s/Math.max(1,Date.now()-n)>.5;e.style.transition="transform .2s ease",s>110||c?(e.style.setProperty("--drag",e.offsetHeight+"px"),setTimeout(()=>{A(),e.style.transition="",e.style.setProperty("--drag","0px")},200)):(e.style.setProperty("--drag","0px"),setTimeout(()=>{e.style.transition=""},
200))};window.addEventListener("touchend",o),window.addEventListener("touchcancel",o)})();const Ze=["#14B8A6","#0B1F3A","#F5A524","#22C55E","#0D9488","#1E3A5F","#F97316","#EAB308"];function Ye(e=0){const t=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Paris"}).slice(0,7).split("-").map(Number);return new Date(Date.UTC(t[0],t[1]-1+e,1)).toISOString().slice(0,10)}const Xn=e=>{const t=new Date(
`${e}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return t.charAt(0).toUpperCase()+t.slice(1)};function gt(e){const t=Math.floor(4294967295/e)*e,s=new Uint32Array(1);do crypto.getRandomValues(s);while(s[0]>=t);return s[0]%e}function Io(){const e=window.AudioContext||window.webkitAudioContext;if(!e)return{tick(){},win(){},muted:!0};const t=new e,s=t.createGain();s.gain.value=
.9,s.connect(t.destination);const n=(o,c,r,d="triangle",v=.3)=>{const u=t.createOscillator(),g=t.createGain();u.type=d,u.frequency.setValueAtTime(o,c),g.gain.setValueAtTime(1e-4,c),g.gain.exponentialRampToValueAtTime(v,c+.01),g.gain.exponentialRampToValueAtTime(1e-4,c+r),u.connect(g),g.connect(s),u.start(c),u.stop(c+r+.05)};let a=0;return{muted:!1,resume(){t.state==="suspended"&&t.resume()},tick(){
if(this.muted)return;const o=t.currentTime;o-a<.035||(a=o,n(1800,o,.035,"square",.12),n(900,o,.05,"triangle",.1))},win(){if(this.muted)return;const o=t.currentTime+.05;[[523,0],[659,.12],[784,.24],[1047,.36]].forEach(([c,r])=>n(c,o+r,.22,"triangle",.28)),[523,659,784,1047].forEach(c=>n(c,o+.52,1.1,"triangle",.18)),[1568,2093].forEach((c,r)=>n(c,o+.56+r*.1,.5,"sine",.08))}}}async function Qn(e=Ye(-1)){
A(),document.getElementById("wheel")?.remove();const t=e<Ye(0),s=document.createElement("div");s.id="wheel",s.innerHTML=`<button class="wh-x" aria-label="Fermer">✕</button><button class="wh-snd" aria-label="Son">🔊</button>
    <div class="wh-head"><img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><div class="wh-t">Tirage au sort</div><div class="wh-m">${Xn(e)}${t?"":" · essai"}</div></div>
    <div class="wh-stage"><div class="wh-ptr"></div><canvas width="900" height="900"></canvas><div class="wh-hub"></div></div>
    <div class="wh-now">⏳</div>
    <div class="wh-info"></div>
    <div class="wh-actions"><button class="btn btn-dark wh-go" disabled>Lancer la roue 🎡</button>
      <div class="wh-tabs"><button data-m="${Ye(-1)}" class="${t?"on":""}">${Xn(Ye(-1))}</button><button data-m="${Ye(0)}" class="${t?"":"on"}">Essai (mois en cours)</button></div></div>
    <div class="wh-win" hidden></div>`,document.body.appendChild(s);const n=h=>s.querySelector(h),a=Io();a.muted=_.get("ydp_wheel_mute")==="1",n(".wh-snd").textContent=a.muted?"🔇":"🔊",n(".wh-snd").onclick=()=>{a.muted=!a.muted,_.set("ydp_wheel_mute",a.muted?"1":null),n(".wh-snd").textContent=a.muted?"🔇":"🔊"},n(".wh-x").onclick=()=>s.remove(),s.querySelectorAll(".wh-tabs button").forEach(
h=>{h.onclick=()=>{s.classList.contains("spinning")||Qn(h.dataset.m)}});let o;try{o=await w.drawWheel(e)}catch(h){n(".wh-now").textContent=h.message;return}if(!o?.ok){n(".wh-now").textContent=o?.message||"Indisponible.";return}const c=(o.entries||[]).filter(h=>h.tickets>0),r=c.reduce((h,T)=>h+T.tickets,0),d=(h,T)=>`${h.toLocaleString("fr-FR")} ${T}${h>1?"s":""}`;if(n(".wh-info").textContent=`${d(c.
length,"participant")} · ${d(r,"ticket")}`,!c.length){n(".wh-now").textContent="Personne sur la roue pour ce mois-ci.";return}let v=0;const u=c.map((h,T)=>{const C=v;return v+=h.tickets/r*2*Math.PI,{...h,a0:C,a1:v,color:Ze[T%Ze.length]}});u.length>1&&u[u.length-1].color===u[0].color&&(u[u.length-1].color=Ze[u.length%Ze.length===0?1:u.length%Ze.length]);const g=n("canvas"),m=g.getContext("2d"),p=440,
y=450;let L=0;const P=()=>{m.clearRect(0,0,900,900),m.save(),m.translate(y,y),m.rotate(L),u.forEach(h=>{m.beginPath(),m.moveTo(0,0),m.arc(0,0,p,h.a0-Math.PI/2,h.a1-Math.PI/2),m.closePath(),m.fillStyle=h.color,m.fill(),u.length>1&&(m.strokeStyle="#fff",m.lineWidth=4,m.stroke());const T=h.a1-h.a0;if(T>.13){m.save(),m.rotate((h.a0+h.a1)/2-Math.PI/2);const C=Math.max(22,Math.min(44,T*150));m.font=`800\
 ${C}px Inter, system-ui, sans-serif`,m.fillStyle=["#F5A524","#22C55E","#EAB308"].includes(h.color)?"#0B1F3A":"#fff",m.textAlign="right",m.textBaseline="middle";let D=h.pseudo;for(;m.measureText(D).width>p-120&&D.length>3;)D=`${D.slice(0,-2)}…`;m.fillText(D,p-26,0),m.restore()}}),m.restore(),m.beginPath(),m.arc(y,y,p,0,2*Math.PI),m.lineWidth=10,m.strokeStyle="#fff",m.stroke()},f=()=>{const h=(-L%
(2*Math.PI)+2*Math.PI)%(2*Math.PI);return u.find(T=>h>=T.a0&&h<T.a1)||u[u.length-1]};P(),n(".wh-now").textContent=t&&o.done?"":"Prêt ?";const k=(h,T)=>{const C=Math.round(1e3*h.tickets/r)/10;n(".wh-win").innerHTML=`<div class="bp-confetti">${Array.from({length:18},(D,O)=>`<i style="--i:${O}"></i>`).join("")}</div>
      <div class="wh-win-t">🎉 Bravo</div><div class="wh-win-p">${b(h.pseudo)}</div>
      <div class="wh-win-s">${d(h.tickets,"ticket")} sur ${r.toLocaleString("fr-FR")} (${String(C).replace(".",",")} % de chances)</div>
      <div class="wh-win-n">${T||""}</div>`,n(".wh-win").hidden=!1};if(t&&o.done){const h=u.find(T=>T.pseudo===o.done.pseudo)||{pseudo:o.done.pseudo,tickets:o.done.tickets};k(h,`Tirage officiel enregistré le ${new Date(o.done.created_at).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}.`),n(".wh-go").textContent="Tirage déjà fait ✅";
return}const E=n(".wh-go");E.disabled=!1,E.onclick=()=>{E.disabled=!0,s.classList.add("spinning"),n(".wh-win").hidden=!0,a.resume();const h=gt(r);let T=0,C=u[0];for(const pe of u){if(h<T+pe.tickets){C=pe;break}T+=pe.tickets}const D=C.a0+(C.a1-C.a0)*(.15+.7*(gt(1e3)/1e3)),O=L,N=O-O%(2*Math.PI),ie=Math.min(22,6+Math.round(u.length/5))+gt(3),M=N-D-2*Math.PI*ie,F=Math.min(1e4,7e3+u.length*30)+gt(1200),
ue=performance.now();let Ke=null,fs=Math.floor(L/(Math.PI/16));const ea=pe=>1-Math.pow(1-pe,4),bs=pe=>{const vs=Math.min(1,(pe-ue)/F);L=O+(M-O)*ea(vs),P();const ht=f(),gs=Math.floor(L/(Math.PI/16));if(gs!==fs&&(fs=gs,a.tick()),ht!==Ke&&(Ke=ht,n(".wh-now").textContent=ht.pseudo),vs<1){requestAnimationFrame(bs);return}if(s.classList.remove("spinning"),n(".wh-now").textContent=C.pseudo,a.win(),!t){k(
C,"Essai : rien n'est enregistré."),E.disabled=!1,E.textContent="Relancer (essai) 🎡";return}k(C,"Enregistrement…"),w.saveDraw(e,C.pseudo).then(we=>{n(".wh-win-n").textContent=we?.ok?"Tirage officiel enregistré ✅":we?.message||"Pas enregistré.",E.textContent=we?.ok?"Tirage déjà fait ✅":"Lancer la roue 🎡",we?.ok||(E.disabled=!1)}).catch(we=>{n(".wh-win-n").textContent=we.message,E.disabled=
!1})};requestAnimationFrame(bs)}}["gesturestart","gesturechange"].forEach(e=>document.addEventListener(e,t=>{t.target.closest?.("#map")||t.preventDefault()},{passive:!1}));
