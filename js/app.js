/*! © 2026 Y'a du peuple ? (yadupeuple.fr). Tous droits réservés : copie et réutilisation interdites sans accord écrit. */
import{api as y,DEMO as B}from"./api.js?v=321";import{MAP_STYLE_URL as Yn,DEFAULT_CENTER as Kn,DEFAULT_ZOOM as Xn,CONTACT_EMAIL as Qn,GOOGLE_CLIENT_ID as bs,ROUTE as vs,REFRESH_MS as Ee}from"./config.js?v=321";import{LEVELS as gt,LEVEL_INFO as O,WAIT_INFO as Ke,NO_INFO as ht,levelInfo as yt,describeStatus as J,mainStatus as ae,brandShort as gs,theoryLevelAt as ea,parisNow as hs,distanceM as he,fmtDistance as ee,
ago as ys,levelFromPercent as ta,gDay as ws,dayHours as sa,openDuringHour as na,openState as ye,hoursLines as $s,estimateRoute as ks,fmtDuration as _s}from"./levels.js?v=321";import{airbnbize as aa,addShieldImage as oa}from"./mapstyle.js?v=321";import{BRAND_PATHS as ia}from"./brands.js?v=321";import{suggestEmail as xs}from"./email-check.js?v=321";import{animeAccueil as Ss,fermeAccueil as ra}from"./accueil.js?v=321";
const l={user:null,profile:null,establishments:new Map,markers:new Map,favorites:new Set,selectedId:null,gps:null,sheetView:null,hours:{},driveHours:{}},i=(e,t=document)=>t.querySelector(e),la=/WebGL context|ResizeObserver loop|^Script error\.?$|Load failed|Failed to fetch|NetworkError|AbortError|The user aborted/i,wt=e=>e&&String(e).replace(/#[^\s:)]*/g,"");function Ls(e,t={}){const s=wt(String(e||
"").trim());if(!s||la.test(s))return;let n="?";try{n=Ut}catch{}y.logError?.(s,{...t,source:wt(t.source),stack:wt(t.stack),screen:l.sheetView||(document.getElementById("welcome")?.hidden===!1?"accueil":"carte"),version:n})}window.addEventListener("error",e=>{e.message&&Ls(e.message,{source:(e.filename||"").replace(location.origin,""),line:e.lineno,stack:e.error?.stack})}),window.addEventListener("u\
nhandledrejection",e=>{const t=e.reason;t?.name!=="ApiError"&&(/dispatchToBridge|logLoginFormFocused/.test(t?.stack||"")||Ls(t?.message||String(t),{source:"promise",stack:t?.stack}))});const f=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),_={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{t==null?localStorage.removeItem(
e):localStorage.setItem(e,t)}catch{}}},ca=["a0c88505-a026-42cd-95e1-cad71c0c196c"],$t=()=>B||ca.includes(l.user?.id);function de(){if(!$t())return null;const e=_.get("ydp_test_pos");if(!e)return null;const[t,s]=e.split(",").map(n=>Number(n.trim()));return Number.isFinite(t)&&Number.isFinite(s)?{lat:t,lng:s,accuracy:10,test:!0}:null}function I(){return de()||l.gps}let Ts;function E(e,t=2600){const s=i(
"#toast");s.textContent=e,s.dataset.action=/localisation/i.test(e)?"gps":"",s.style.cursor=s.dataset.action?"pointer":"",s.hidden=!1,clearTimeout(Ts),Ts=setTimeout(()=>{s.hidden=!0},t)}const Es={version:8,sources:{},layers:[{id:"fond",type:"background",paint:{"background-color":"#EEF1F4"}}]};function da(){try{const e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("w\
ebgl"))}catch{return!1}}if(!da()){document.documentElement.classList.remove("booting");const e=document.createElement("div");e.className="no-webgl",e.innerHTML=`<img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><p><b>La carte ne peut pas s'afficher sur cet appareil.</b></p><p>L'accélération graphique du navigateur est désactivée. Essaie avec Chrome ou Safari à jour, ou active l'accélération ma\
térielle dans les réglages du navigateur.</p>`;const t=i("#welcome");throw!_.get("ydp_known_account")&&!/[?&](carte|r)\b/.test(location.search)?(t.hidden=!1,Ss(t),e.insertAdjacentHTML("beforeend",'<button class="btn btn-dark">Retour</button>'),e.lastChild.onclick=()=>e.remove(),t.querySelectorAll(".btn, [data-go]").forEach(s=>{s.onclick=()=>document.body.appendChild(e)})):document.body.appendChild(
e),new Error("WebGL context indisponible")}const $=new maplibregl.Map({container:"map",style:Es,center:Kn,zoom:Xn,attributionControl:!1,fadeDuration:0,maxTileCacheSize:400,dragRotate:!1,pitchWithRotate:!1});$.touchZoomRotate.disableRotation(),$.addControl(new maplibregl.AttributionControl({compact:!0}),"top-left");const kt=()=>document.querySelectorAll(".maplibregl-ctrl-attrib").forEach(e=>e.classList.
remove("maplibregl-compact-show")),Z={t:{},sw:!!navigator.serviceWorker?.controller,cached:!1,welcome:!1,saved:!1},te=e=>{Z.t[e]==null&&(Z.t[e]=Math.round(performance.now()))};function As(){if(!Z.saved){Z.saved=!0;try{const e=JSON.parse(localStorage.getItem("ydp_perf")||"[]");e.unshift({d:Date.now(),t:Z.t,sw:Z.sw,cached:Z.cached,welcome:Z.welcome,demo:B,net:navigator.connection?.effectiveType||""}),
localStorage.setItem("ydp_perf",JSON.stringify(e.slice(0,12)))}catch{}}}setTimeout(As,12e3),$.on("load",()=>{te("style"),kt()}),$.once("idle",()=>te("idle")),$.on("styledata",kt),$.on("movestart",kt),$.on("styleimagemissing",e=>{e.id==="ydp-shield"&&oa($)}),B&&new URLSearchParams(location.search).has("nomap")||$.setStyle(Yn,{transformStyle:aa});let Ms=!1;$.on("error",e=>{!Ms&&!$.isStyleLoaded()&&(Ms=
!0,console.warn("Fond de carte indisponible",e?.error),$.setStyle(Es))});const _t=new Map,Ae=e=>_t.get(e)||null;async function Fs(){try{const e=await y.partners();_t.clear();for(const t of e||[])_t.set(t.id,t)}catch{}}function Ps(e){const t=new Date(e),s=new Date,n=t.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," h ");return t.toDateString()===s.toDateString()?`jusqu'à\
 ${n}`:`jusqu'au ${t.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}`}function ua(e){const t=Ae(e.id);if(!t)return"";const s=t.offer;return`<div class="partner-box">
    <div class="pb-head"><span class="pb-badge">⭐ Partenaire${t.founder?" fondateur":""}</span>${t.tagline?`<span class="pb-tag">${f(t.tagline)}</span>`:""}</div>
    ${s?`<div class="offer"><div class="offer-t">🎁 ${f(s.title)}</div>${s.details?`<div class="offer-d">${f(s.details)}</div>`:""}<div class="offer-e">${s.only_when_calm?"Offre heures creuses · ":""}${Ps(s.ends_at)}</div></div>`:""}
    ${t.link_url||t.phone?`<div class="pb-actions">
      ${t.link_url?`<a class="btn btn-dark" data-ptrack href="${f(t.link_url)}" target="_blank" rel="noopener">${f(t.link_label||"Voir le site")}</a>`:""}
      ${t.phone?`<a class="btn btn-ghost" data-ptrack href="tel:${f(t.phone.replace(/\s/g,""))}">📞 Appeler</a>`:""}
    </div>`:""}
  </div>`}const pa=["McDonald's","Burger King","KFC","Quick","Subway","O'Tacos","Starbucks","Five Guys","Popeyes","Chamas Tacos","Chicken Street","Bioburger"],ma=[["calme",O.calme],["modere",O.modere],["frequente",O.frequente],["tres_frequente",O.tres_frequente]],L=(()=>{try{const e=JSON.parse(_.get("ydp_filters")||"{}");return{brands:new Set(e.brands||[]),levels:new Set((e.levels||[]).filter(t=>t!==
"aucune")),open:!!e.open,drive:!!e.drive,highway:!!e.highway}}catch{return{brands:new Set,levels:new Set,open:!1,drive:!1,highway:!1}}})(),xt=()=>L.brands.size>0||L.levels.size>0||L.open||L.drive||L.highway,Cs=()=>{L.brands.clear(),L.levels.clear(),L.open=L.drive=L.highway=!1};function St(){_.set("ydp_filters",JSON.stringify({brands:[...L.brands],levels:[...L.levels],open:L.open,drive:L.drive,highway:L.
highway}));const e=L.brands.size+L.levels.size+(L.open?1:0)+(L.drive?1:0)+(L.highway?1:0),t=i("#filter-badge");t&&(t.hidden=!e,t.textContent=e),i("#btn-filter")?.classList.toggle("on",e>0)}const we=e=>!!(e.has_drive&&l.driveHours?.[e.id]),Me=(e,t)=>ye(t==="drive"&&we(e)?l.driveHours[e.id]:l.hours?.[e.id]),js=e=>e.brand==="McDonald's"&&e.has_dine_in&&we(e)&&JSON.stringify(l.hours?.[e.id])===JSON.stringify(
l.driveHours[e.id])&&l.driveHours[e.id].some(t=>t.some(([,s])=>s>1320)),Fe=e=>{if(!js(e)||!ye(l.hours[e.id])?.open)return!1;const{h:t}=hs();return t>=22||t<7};function oe(e){const t=ye(l.hours?.[e.id]);if(!we(e))return t;const s=Me(e,"drive");return e.has_dine_in?Fe(e)&&s?.open?{...s,by:"drive"}:!t?.open&&s?.open?{...s,by:"drive"}:t:s}function fa(e){const t=oe(e);return t&&!t.open?"aucune":J(ae(e)).
level||"aucune"}const ba=e=>!!(L.drive?Me(e,"drive"):oe(e))?.open;function Pe(e){return!(L.brands.size&&!L.brands.has(e.brand)||L.drive&&!e.has_drive||L.highway&&!e.on_highway||L.open&&!ba(e)||L.levels.size&&!L.levels.has(fa(e)))}const va=[[-5.2,41.3],[9.6,51.1]];function Xe(){try{return JSON.parse(localStorage.getItem("ydp_view")||"null")}catch{return null}}function ga(){if($.getZoom()<9)return;const e=$.
getCenter();try{localStorage.setItem("ydp_view",JSON.stringify({lng:+e.lng.toFixed(4),lat:+e.lat.toFixed(4),zoom:+$.getZoom().toFixed(1)}))}catch{}}function Lt(){const e=i("#zone-pick");e.innerHTML='<span>Tous les fast-foods de France sont là.</span><button type="button" data-find="1">🔍 Ma ville</button><button type="button" class="zp-x" aria-label="Fermer">✕</button>',e.hidden=!1,e.querySelector(
"[data-find]").onclick=()=>{e.hidden=!0,i("#btn-search").click()},e.querySelector(".zp-x").onclick=()=>{e.hidden=!0},setTimeout(()=>{e.hidden=!0},12e3)}function ha(){const e=$.getBounds(),t=$.getCenter(),s=[...l.establishments.values()].filter(Pe);if(!s.length||s.some(a=>e.contains([a.lng,a.lat])))return;const n=new maplibregl.LngLatBounds(t,t);s.map(a=>({e:a,d:he(t.lat,t.lng,a.lat,a.lng)})).sort(
(a,o)=>a.d-o.d).slice(0,3).forEach(({e:a})=>n.extend([a.lng,a.lat])),$.fitBounds(n,{padding:{top:90,bottom:200,left:40,right:40},duration:1200})}function ya(){const e=[...new Set([...pa,...[...l.establishments.values()].map(a=>a.brand).filter(Boolean)])],t=()=>{if(L.levels.size&&!jt)return"Voir les restos";const a=[...l.establishments.values()].filter(Pe).length;return`Voir ${a} resto${a>1?"s":""}`},
s=()=>{P("filters",`
      <div class="sheet-head">
        <div class="grow"><h2>Filtrer</h2><div class="sub">Choisis ce que tu veux voir sur la carte</div></div>
        <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
      </div>
      <div class="section-title">Affluence</div>
      <div class="fchips">${ma.map(([o,c])=>`<button type="button" class="fchip ${L.levels.has(o)?"on":""}" data-level="${o}"><span class="dot" style="background:${c.color}"></span>${f(c.label)}</button>`).join("")}</div>
      <div class="section-title">Enseignes</div>
      <div class="fchips">${e.map(o=>`<button type="button" class="fchip ${L.brands.has(o)?"on":""}" data-brand="${f(o)}">${f(o)}</button>`).join("")}</div>
      <div class="section-title">Pratique</div>
      <div class="fchips"><button type="button" class="fchip ${L.open?"on":""}" data-toggle="open"><span class="emo">🕒</span>Ouvert maintenant</button><button type="button" class="fchip ${L.drive?"on":""}" data-toggle="drive"><span class="emo">🚗</span>Avec drive</button><button type="button" class="fchip ${L.highway?"on":""}" data-toggle="highway"><span class="emo">🛣️</span>Aires d'autorout\
e</button></div>
      <div class="filter-actions ${xt()?"":"single"}">
        ${xt()?'<button type="button" class="btn btn-ghost" id="btn-freset">Effacer</button>':""}
        <button type="button" class="btn btn-primary" id="btn-fok">${t()}</button>
      </div>`);const a=i("#sheet-body").scrollTop;return i("#btn-close").onclick=M,i("#btn-fok").onclick=()=>{M(),ha()},i("#btn-freset")&&(i("#btn-freset").onclick=()=>{Cs(),n()}),document.querySelectorAll("#sheet-body .fchip").forEach(o=>o.onclick=()=>{o.dataset.level?L.levels.has(o.dataset.level)?L.levels.delete(o.dataset.level):L.levels.add(o.dataset.level):o.dataset.brand?L.brands.has(o.dataset.
brand)?L.brands.delete(o.dataset.brand):L.brands.add(o.dataset.brand):L[o.dataset.toggle]=!L[o.dataset.toggle],n()}),a},n=()=>{const a=i("#sheet-body").scrollTop;St(),se(),ne(),s(),i("#sheet-body").scrollTop=a;const o=()=>{l.sheetView==="filters"&&(i("#btn-fok").textContent=t())};L.highway&&Gs().then(o),L.levels.size&&Ws().then(o)};s()}function wa(e){const t=oe(e);if(t&&!t.open)return`<span class=\
"dot" style="background:#9CA3AF"></span>${f(gs(e))}`;const s=J(ae(e));return`<span class="dot${s.info.rank<0?"":" halo"}" data-rang="${s.info.rank}" style="background:${s.info.color};color:${s.info.color}"></span>${f(gs(e))}${Ae(e.id)?.offer?'<span class="gift" title="Offre du jour">🎁</span>':""}${$a(e)}`}function $a(e){const t=Math.floor((Date.now()-(e.status_at||Date.now()))/6e4),s=Math.min(...[
e.status_salle,e.status_drive].filter(n=>n?.state==="recent").map(n=>(n.last_report_minutes??0)+t));return s<=30?`<span class="signale">Signalé ${ys(s)}</span>`:""}function ka(e){const t=document.createElement("button");t.className="pill",t.type="button",t.setAttribute("aria-label",e.name),t.addEventListener("click",a=>{a.stopPropagation(),N(e.id)});const n={marker:new maplibregl.Marker({element:t,
anchor:"center"}).setLngLat([e.lng,e.lat]),el:t,onMap:!1};return l.markers.set(e.id,n),n}function _a(e,t){t.el.innerHTML=wa(e);const s=oe(e);t.el.classList.toggle("closed",!!(s&&!s.open)),t.el.classList.toggle("selected",l.selectedId===e.id),t.el.classList.toggle("focus",Y===e.id),t.el.classList.toggle("a-signale",!!t.el.querySelector(".signale")),t.painted=!0}function se(){for(const[e,t]of l.markers)
t.painted=!1;Tt()}const Rs=46;let Ce=!1,Ds=0,Qe=!1;$.on("zoom",()=>{if(!Qe||!Ce||$.getZoom()<7.5)return;const e=Date.now();e-Ds<250||(Ds=e,Tt())});const et=[];let Y=null;const tt=new Map;function Tt(){const e=new Map(tt);tt.clear(),et.length=0;const t=$.getBounds(),s=(t.getEast()-t.getWest())*1.5,n=(t.getNorth()-t.getSouth())*1.5,a=t.getWest()-s,o=t.getEast()+s,c=t.getSouth()-n,r=t.getNorth()+n,d=$.
getZoom()<9?Rs*1.6:Rs,b=512*Math.pow(2,$.getZoom()),p=v=>(v+180)/360*b,g=v=>{const x=Math.sin(v*Math.PI/180);return(.5-Math.log((1+x)/(1-x))/(4*Math.PI))*b},m=new Map;if(!Ce){for(const v of e.values())v.remove();for(const[,v]of l.markers)v.onMap&&(v.marker.remove(),v.onMap=!1);return}for(const v of l.establishments.values()){if(v.lng<a||v.lng>o||v.lat<c||v.lat>r||!Pe(v))continue;const x=p(v.lng),k=g(
v.lat),S=Math.floor(x/d),R=Math.floor(k/d),w=S+":"+R;let T=m.get(w);T||m.set(w,T={m:[],sx:0,sy:0,cx:S,cy:R,k:w}),T.m.push(v),T.sx+=x,T.sy+=k}const u=[...m.values()];u.forEach(v=>{v.x=v.sx/v.m.length,v.y=v.sy/v.m.length}),u.sort((v,x)=>x.m.length-v.m.length||(v.k<x.k?-1:1));for(const v of u)if(!v.dead)for(let x=-1;x<=1;x++)for(let k=-1;k<=1;k++){if(!x&&!k)continue;const S=m.get(v.cx+x+":"+(v.cy+k));
if(!S||S.dead||S===v||S.m.length>v.m.length||S.m.length===v.m.length&&S.k<v.k||Math.hypot(v.x-S.x,v.y-S.y)>=d)continue;const R=v.m.length+S.m.length;v.x=(v.x*v.m.length+S.x*S.m.length)/R,v.y=(v.y*v.m.length+S.y*S.m.length)/R,v.m=v.m.concat(S.m),S.dead=!0}const h=new Set;for(const v of u.filter(x=>!x.dead).map(x=>x.m)){if(v.length===1){const A=v[0],D=l.markers.get(A.id)||ka(A);D.painted||_a(A,D),D.
onMap||(D.marker.addTo($),D.onMap=!0),D.el.style.display="",h.add(A.id);continue}const x=v.reduce((A,D)=>A+D.lng,0)/v.length,k=v.reduce((A,D)=>A+D.lat,0)/v.length;let S=J(ae(v[0])).info;for(const A of v){const D=J(ae(A)).info;D.rank>S.rank&&(S=D)}const R=v.map(A=>A.id).sort().join(",")+"|"+S.color+"|"+(v.some(A=>A.id===Y)?"f":""),w=e.get(R);if(w){e.delete(R),w.setLngLat([x,k]),tt.set(R,w),et.push(
w);continue}const T=document.createElement("button");T.type="button",T.className="pill cluster"+(v.some(A=>A.id===Y)?" focus":""),T.dataset.ids=v.map(A=>A.id).join(","),T.setAttribute("aria-label",`${v.length} restaurants`),T.innerHTML=`<span class="dot${S.rank<0?"":" halo"}" data-rang="${S.rank}" style="background:${S.color};color:${S.color}"></span>${v.length}`,T.addEventListener("click",A=>{A.stopPropagation(),
xa(v)});const j=new maplibregl.Marker({element:T,anchor:"center"}).setLngLat([x,k]).addTo($);tt.set(R,j),et.push(j)}for(const v of e.values())v.remove();for(const[v,x]of l.markers)!h.has(v)&&x.onMap&&(x.marker.remove(),x.onMap=!1);zs(),Qe||qs();for(const v of document.getAnimations())v.animationName==="onde"&&v.startTime!==0&&(v.startTime=0)}function qs(){const e=[0,0,0,0];for(const s of document.
querySelectorAll(".pill .dot.halo")){const n=s.getBoundingClientRect();n.left>0&&n.right<innerWidth&&n.top>60&&n.bottom<innerHeight-160&&(e[s.dataset.rang]+=1)}const t=Math.max(...e);i(".brand-dot").style.color=t?yt(gt[e.lastIndexOf(t)]).color:""}let je=!1,Et=null,At=!0,Mt=!1;$.on("movestart",()=>{je=!0,clearTimeout(Et)}),$.on("moveend",()=>{je=!1,clearTimeout(Et),Et=setTimeout(()=>{je||(Tt(),ga(),
At&&ne(),At=!0,Mt&&(Mt=!1,se()),Ie())},250)});function xa(e){const t=new maplibregl.LngLatBounds;e.forEach(n=>t.extend([n.lng,n.lat]));const s=$.cameraForBounds(t,{padding:{top:140,bottom:220,left:110,right:110}});if(s&&s.zoom>$.getZoom()+.6&&$.getZoom()<16){const n=Math.min(s.zoom-.4,$.getZoom()+2,15.5);$.easeTo({center:s.center,zoom:Math.max(n,$.getZoom()+.7),duration:450});return}P("cluster",`
    <div class="sheet-head">
      <div class="grow"><h2>${e.length} restaurants ici</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <ul class="list" id="cluster-list">${e.map(n=>{const a=J(ae(n));return`<li data-id="${n.id}" style="cursor:pointer">
        <span class="badge-ico" style="background:${a.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${a.info.color}"></span></span>
        <div class="grow"><div class="t">${f(n.name)}</div><div class="s">${f(n.city||"")} · ${f(a.info.label)}</div></div>
      </li>`}).join("")}</ul>`),i("#btn-close").onclick=M,i("#cluster-list").querySelectorAll("li[data-id]").forEach(n=>n.onclick=()=>N(n.dataset.id))}let Is=null;function zs(){const e=$.getZoom()<11.5;e!==Is&&(Is=e,$.getContainer().classList.toggle("map-compact",e))}$.on("zoom",zs);let ue=null;function Re(){const e=I();if(!e){ue?.remove(),ue=null;return}if(ue)Sa(e);else{const t=document.createElement(
"div");t.className="me-dot",ue=new maplibregl.Marker({element:t}).setLngLat([e.lng,e.lat]).addTo($)}}let De=null,Ft=0;function Sa(e){const t=performance.now(),s=Ft?t-Ft:1e3;Ft=t,De&&cancelAnimationFrame(De.raf);const n=ue.getLngLat();if(he(n.lat,n.lng,e.lat,e.lng)>2e3||de()||document.hidden){De=null,ue.setLngLat([e.lng,e.lat]);return}const o=Math.max(300,Math.min(s,2500)),c={from:n,to:e,t0:t,dur:o,
raf:0},r=d=>{const b=Math.min(1,(d-c.t0)/c.dur);ue.setLngLat([c.from.lng+(c.to.lng-c.from.lng)*b,c.from.lat+(c.to.lat-c.from.lat)*b]),b<1?c.raf=requestAnimationFrame(r):De=null};c.raf=requestAnimationFrame(r),De=c}const Bs="ydp_est_cache_v4",La=6*36e5;let Hs=0;_.set("ydp_est_cache_v3",null);const Os=["id","name","brand","city","address","lat","lng","has_dine_in","has_drive","on_highway"];function Ta(){
if(B)return!1;try{const e=JSON.parse(localStorage.getItem(Bs)||"null");if(!e||Date.now()-e.t>24*36e5||!Array.isArray(e.rows))return!1;for(const t of e.rows){const s={};Os.forEach((n,a)=>{s[n]=t[a]}),l.establishments.set(s.id,s)}return e.hours&&(l.hours=e.hours),e.drive&&(l.driveHours=e.drive),Hs=e.drive?e.t:0,l.establishments.size>0}catch{return!1}}async function st(){const[e,t]=await Promise.all(
[y.listEstablishments(),y.openingHours?y.openingHours().catch(()=>({})):{}]);l.hours=t?.hours||{},l.driveHours=t?.drive||{};const s=new Set(e.map(n=>n.id));for(const n of[...l.establishments.keys()])s.has(n)||(l.markers.get(n)?.marker.remove(),l.markers.delete(n),l.establishments.delete(n));for(const n of e)l.establishments.set(n.id,{...l.establishments.get(n.id),...n});if(!B)try{localStorage.setItem(
Bs,JSON.stringify({t:Date.now(),rows:e.map(n=>Os.map(a=>n[a])),hours:l.hours,drive:l.driveHours}))}catch{}se(),ne()}const Ns={lat:2,lng:3},qe=[];function Ea(){if($.getZoom()<7)return null;const e=$.getBounds(),t=$.getCenter(),s=Math.min((e.getNorth()-e.getSouth())/2*1.4,Ns.lat/2),n=Math.min((e.getEast()-e.getWest())/2*1.4,Ns.lng/2);return{s:t.lat-s,n:t.lat+s,w:t.lng-n,e:t.lng+n}}function Vs(e,t){return{
s:e-.6,n:e+.6,w:t-.9,e:t+.9}}function Us(e){const t=Date.now();return qe.some(s=>t-s.t<Ee&&s.s<=e.s&&s.n>=e.n&&s.w<=e.w&&s.e>=e.e)}let No;function Pt(e){for(const t of e){const s=l.establishments.get(t.id);s&&(s.status_salle=t.status_salle,s.status_drive=t.status_drive,s.status_at=Date.now())}je?Mt=!0:(se(),ne(!0)),l.sheetView==="detail"&&l.selectedId&&G(l.selectedId)}let Ct=0;async function Gs(e){
if(!e&&Date.now()-Ct<Ee)return;Ct=Date.now();const t=await y.highwayStatuses().catch(()=>null);t?Pt(t):Ct=0}let jt=0,Rt=null;function Ws(){return!l.establishments.size||Date.now()-jt<5*Ee?Promise.resolve():Rt||(Rt=y.allStatuses().then(e=>{const t=qe.filter(n=>Date.now()-n.t<3*Ee),s=n=>t.some(a=>n.lat>=a.s&&n.lat<=a.n&&n.lng>=a.w&&n.lng<=a.e);jt=Date.now(),Pt(e.flatMap(n=>n.ids.filter(a=>{const o=l.
establishments.get(a);return o&&!s(o)}).map(a=>({id:a,status_salle:n.s,status_drive:n.d}))))}).catch(()=>{}).finally(()=>{Rt=null}))}const Dt=new Set;async function qt(e){const t=[e.s,e.w,e.n,e.e].map(s=>s.toFixed(2)).join(",");if(!Dt.has(t)){Dt.add(t);try{const s=await y.statusesInBox(e.s,e.w,e.n,e.e).catch(()=>null);if(!s)return;for(qe.push({...e,t:Date.now()});qe.length>12;)qe.shift();Pt(s)}finally{
Dt.delete(t)}}}function nt(e,t){const s=Vs(e,t);Us(s)||qt(s)}async function Ie(e=!1){if(!l.establishments.size)return;const t=Ea(),s=l.selectedId&&l.establishments.get(l.selectedId),n=[Fs()];L.highway&&n.push(Gs(e)),L.levels.size&&n.push(Ws()),t&&(e||!Us(t))?n.push(qt(t)):!t&&s&&n.push(qt(Vs(s.lat,s.lng))),await Promise.all(n)}function Aa(){const e=I();if(e)return e;const t=$.getCenter();return{lat:t.
lat,lng:t.lng}}function Js(e,t){const s=J(t);return`<span class="chip"><span class="dot" style="background:${s.info.color}"></span>${e} · ${f(s.info.label)}</span>`}const It=()=>/-(12-24|12-25|12-31|01-01)$/.test(rs());function Ma(e){const t=oe(e);return t?t.open&&It()?' · <span class="os-soon">🕒 À vérifier</span>':` · <span class="${t.open?t.closesSoon?"os-soon":"os-open":"os-closed"}">${t.
open?t.by==="drive"?t.closesSoon?"Drive ferme bientôt":"Drive ouvert":t.closesSoon?"Ferme bientôt":"Ouvert":"Fermé"}</span>`:""}function ne(e=!1){const t=i("#cards");if(!l.establishments.size){t.innerHTML="";return}const s=e?t.scrollLeft:0,n=e&&s>0?[...t.querySelectorAll(".card")].map(m=>m.dataset.id):[],a=Aa(),o=$.getBounds(),c=[...l.establishments.values()].filter(m=>o.contains([m.lng,m.lat])&&
Pe(m));if(!c.length){t.innerHTML=xt()?'<div class="cards-empty">Aucun restaurant ne correspond à tes filtres ici. <button type="button" class="link-btn" id="btn-funset">Retirer les filtres</button></div>':'<div class="cards-empty">Aucun restaurant dans cette zone. Dézoome ou déplace la carte.</div>';const m=i("#btn-funset");m&&(m.onclick=()=>{Cs(),St(),se(),ne()}),at(null);return}const r=m=>({e:m,
d:he(a.lat,a.lng,m.lat,m.lng)}),d=m=>m.map(r).sort((u,h)=>u.d-h.d),b=n.map(m=>l.establishments.get(m)).filter(m=>m&&Pe(m)),p=(b.length?[...b.map(r),...L.levels.size?d(c.filter(m=>!n.includes(m.id))):[]]:d(c)).slice(0,60),g=!!I();t.innerHTML=`<div class="cards-count">${c.length}<small>resto${c.length>1?"s":""}<br>ici</small></div>`+p.map(({e:m,d:u})=>`
    <button class="card" data-id="${m.id}" type="button">
      <p class="card-title">${Ae(m.id)?'<span class="card-star" title="Partenaire">⭐</span> ':""}${Ae(m.id)?.offer?'<span class="card-star" title="Offre du jour">🎁</span> ':""}${f(m.name)}</p>
      <div class="card-sub">${f(m.city)}${g?` · <span class="card-dist">${ee(u>150?(on(m,I())||ks(u,vs)).m:u)}</span>`:""}${Ma(m)}</div>
      <div class="card-row">
        ${m.has_dine_in?Js("Salle",Fe(m)&&!J(m.status_salle).isLive?null:m.status_salle):""}
        ${m.has_drive?Js("Drive",m.status_drive):""}
      </div>
    </button>`).join(""),t.scrollLeft=b.length?s:0,at(b.some(m=>m.id===Y)?Y:p[0]?.e.id||null)}i("#cards").addEventListener("click",e=>{const t=e.target.closest(".card");t&&N(t.dataset.id)});let Vo,zt=!1;$.on("moveend",()=>{zt&&(zt=!1,At=!1)});function at(e){Y&&Y!==e&&l.markers.get(Y)?.el.classList.remove("focus"),Y=e,e&&l.markers.get(e)?.el.classList.add("focus");for(const t of et){const s=t.getElement();
s.classList.toggle("focus",!!e&&s.dataset.ids.split(",").includes(e))}document.querySelectorAll("#cards .card").forEach(t=>t.classList.toggle("focus",t.dataset.id===e))}function Fa(){const e=i("#cards"),t=e.getBoundingClientRect().left;let s=null,n=1/0;return e.querySelectorAll(".card").forEach(a=>{const o=Math.abs(a.getBoundingClientRect().left-t);o<n&&(n=o,s=a)}),s}{const e=i("#cards");e.addEventListener(
"wheel",s=>{Math.abs(s.deltaY)<=Math.abs(s.deltaX)||(s.preventDefault(),e.scrollBy({left:s.deltaY,behavior:"auto"}))},{passive:!1});let t=null;e.addEventListener("mousedown",s=>{s.button===0&&(t={x:s.clientX,left:e.scrollLeft,moved:!1})}),window.addEventListener("mousemove",s=>{if(!t)return;const n=s.clientX-t.x;Math.abs(n)>4&&(t.moved=!0,e.style.scrollSnapType="none",e.classList.add("dragging")),
t.moved&&(e.scrollLeft=t.left-n)}),window.addEventListener("mouseup",()=>{if(!t)return;const s=t.moved;t=null,e.style.scrollSnapType="",e.classList.remove("dragging"),s&&e.addEventListener("click",n=>{n.stopPropagation(),n.preventDefault()},{capture:!0,once:!0})})}let Zs;i("#cards").addEventListener("scroll",()=>{clearTimeout(Zs),Zs=setTimeout(()=>{const e=Fa();if(!e||e.dataset.id===Y)return;at(e.
dataset.id);const t=l.establishments.get(e.dataset.id);if(!t)return;zt=!0;const s=!l.markers.get(t.id)?.onMap;$.easeTo({center:[t.lng,t.lat],zoom:s?Math.min(Math.max($.getZoom()+1.5,14),16):$.getZoom(),offset:[0,-70],duration:600})},160)},{passive:!0});let ot=!1;function $e(e){ot=e,i("#welcome").classList.toggle("with-form",e),i("#welcome-form").hidden=!e,e||(i("#welcome-form").innerHTML="")}function P(e,t){
document.getElementById("my-rank")?.remove(),document.getElementById("nudge")?.remove();const s=document.getElementById("zone-pick");if(s&&(s.hidden=!0),ot&&e==="auth"&&!i("#welcome").hidden){l.sheetView=e,i("#sheet-body").innerHTML="",i("#welcome-form").innerHTML=t,i("#welcome").scrollTop=0;return}l.sheetView=e,i("#sheet-body").innerHTML=t;const n=["account","custom","public"].includes(e);i("#she\
et").classList.toggle("tall",e==="detail"),i("#sheet").classList.toggle("full",n),document.documentElement.classList.toggle("sheet-full",n),i("#sheet").hidden=!1,i("#backdrop").hidden=!1,i("#sheet-body").scrollTop=0,requestAnimationFrame(K),[250,700,1500].forEach(a=>setTimeout(K,a)),i("#cards").style.visibility="hidden"}function M(){if(document.getElementById("my-rank")?.remove(),He=null,document.
documentElement.classList.remove("sheet-full"),ot){$e(!1),l.sheetView=null;return}l.sheetView=null,i("#sheet").hidden=!0,i("#backdrop").hidden=!0,i("#cards").style.visibility="",l.selectedId&&(l.markers.get(l.selectedId)?.el.classList.remove("selected"),l.selectedId=null),l.user&&W&&!_.get("ydp_tuto")&&setTimeout(Dn,350)}i("#backdrop").addEventListener("click",M);function Ys(e){let t=document.getElementById(
"my-rank");if(!e){t?.remove();return}t||(t=document.createElement("div"),t.id="my-rank",t.className="lb-me lb-me-fixed",document.body.appendChild(t)),t.innerHTML=e,Ks()}function Ks(){const e=document.getElementById("my-rank"),t=document.getElementById("lb-list");if(!e)return;if(!t||l.sheetView!=="account"||i("#sheet").hidden){e.remove();return}const s=t.getBoundingClientRect();s.width&&(e.style.left=
`${s.left}px`,e.style.width=`${s.width}px`)}window.addEventListener("resize",Ks);function K(){const e=i("#sheet-body"),t=e.scrollHeight-e.clientHeight-e.scrollTop>40;i("#hint-down").hidden=i("#sheet").hidden||!t||!!document.getElementById("my-rank"),i("#hint-up").hidden=i("#sheet").hidden||e.scrollTop<80}i("#sheet-body").addEventListener("scroll",K,{passive:!0}),new MutationObserver(()=>requestAnimationFrame(
K)).observe(i("#sheet-body"),{childList:!0,subtree:!0}),window.addEventListener("resize",K),i("#sheet-body").addEventListener("load",()=>requestAnimationFrame(K),!0),["transitionend","animationend"].forEach(e=>i("#sheet").addEventListener(e,K)),window.ResizeObserver&&new ResizeObserver(()=>requestAnimationFrame(K)).observe(i("#sheet-body")),i("#hint-down").addEventListener("click",()=>{const e=i("\
#sheet-body");e.scrollTo({top:e.scrollHeight,behavior:"smooth"})}),i("#hint-up").addEventListener("click",()=>i("#sheet-body").scrollTo({top:0,behavior:"smooth"})),i(".sheet-grip").addEventListener("click",M),document.addEventListener("keydown",e=>{e.key==="Escape"&&!i("#sheet").hidden&&M()});const F={close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',star:'<svg viewBox="0 0 2\
4 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',google:'<svg class="g-ico" viewBox="0 0 48 48" aria-hidde\
n="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M2\
4 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'};function Pa(){P("feedback",`
    <div class="sheet-head">
      <div class="grow"><h2>Ton avis</h2><div class="sub">Un bug, une idée, une info fausse sur un resto ? Dis-nous tout.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <textarea id="fb-text" class="select" rows="6" maxlength="2000" placeholder="Ex. : le drive du McDo de … est fermé le dimanche" style="width:100%;font-size:16px;resize:vertical"></textarea>
    <button type="button" class="btn btn-primary" id="fb-send" style="margin-top:10px">Envoyer</button>
    <p class="muted" style="font-size:12.5px">Ou par e-mail : contact.yadupeuple@gmail.com</p>
    <div id="fb-mine"></div>`),i("#btn-close").onclick=M,ja(),setTimeout(()=>i("#fb-text")?.focus(),80),i("#fb-send").onclick=async()=>{const e=i("#fb-send");e.disabled=!0;try{const t=[`v${Ut}`,l.selectedId?`resto ${l.selectedId}`:"",navigator.userAgent.slice(0,200)].filter(Boolean).join(" | "),s=await y.submitFeedback(i("#fb-text").value,t);E(s?.message||"Merci !"),s?.ok?M():e.disabled=!1}catch(t){
E(t.message||"Envoi impossible pour le moment."),e.disabled=!1}}}const Bt=e=>new Date(e).toLocaleDateString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long"}),Ca=e=>`<div class="adm-fb"><small>${Bt(e.created_at)}${e.about?` · ${f(e.about)}`:""}</small>${f(e.message)}${e.reply?`<div class="adm-reply"><small>Réponse d'Alexis · ${Bt(e.replied_at)}</small>${f(e.reply)}</div>`:""}</div>`;
async function ja(){if(!l.user)return;const e=await y.myFeedback().catch(()=>null),t=document.getElementById("fb-mine");if(!t||!e?.length)return;t.innerHTML=`<div class="section-title">Tes avis</div>${e.map(Ca).join("")}`,requestAnimationFrame(K);const s=e.filter(n=>n.unread).map(n=>n.id);s.length&&y.markFeedbackRead(s)}let Ht=0,ze=null;async function Xs(){if(!l.user||B||ze||Date.now()-Ht<5*6e4)return;
Ht=Date.now();const t=(await y.myFeedback().catch(()=>null)||[]).filter(n=>n.unread);if(!t.length||ze)return;const s=()=>{clearInterval(ze),ze=null};ze=setInterval(()=>{if(!l.user){s();return}!W||l.sheetView||document.hidden||!_.get("ydp_tuto")&&!ls||document.body.classList.contains("intro")||document.querySelector(".badge-pop, .tuto-pop")||(s(),Qs(t))},800)}function Qs(e){const t=e[0],s=e.length-
1,n=t.message.length>180?`${t.message.slice(0,180).trim()}…`:t.message;document.getElementById("nudge")?.remove();const a=document.createElement("div");a.className="badge-pop reply-pop",a.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Réponse à ton avis">
      <div class="tuto-icon">💬</div>
      <div class="bp-name">Alexis t'a répondu</div>
      <div class="rep-mine"><small>Ton avis du ${Bt(t.created_at)}${t.about?` · ${f(t.about)}`:""}</small>${f(n)}</div>
      <div class="rep-text">${f(t.reply)}</div>
      <button type="button" class="btn btn-primary bp-btn">${s?`Suivante (encore ${s})`:"D'accord"}</button>
    </div>`,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("show")),i(".bp-btn",a).onclick=()=>{y.markFeedbackRead([t.id]),a.classList.remove("show"),a.classList.add("hide"),setTimeout(()=>{a.remove(),s&&Qs(e.slice(1))},260)}}const en=["Merci, c'est corrigé !","Merci pour ton avis, on regarde ça.","Merci pour l'idée, c'est noté !"];function Ra(e){P("reply",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Répondre à ${f(e.pseudo)}</h2><div class="sub">Ta réponse s'affichera à sa prochaine ouverture de l'appli.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <div class="adm-fb">${e.context?`<small>${f(e.context.split(" | Mozilla")[0])}</small>`:""}${f(e.message)}</div>
    <div class="rep-quick">${en.map(s=>`<button type="button" class="chip chip-btn">${f(s)}</button>`).join("")}</div>
    <textarea id="rep-text" class="select" rows="5" maxlength="1000" placeholder="Ta réponse" style="width:100%;font-size:16px;font-weight:500;resize:vertical">${f(e.reply||"")}</textarea>
    <button type="button" class="btn btn-primary" id="rep-send" style="margin-top:10px">Envoyer la réponse</button>`),i("#btn-close").onclick=M,i("#btn-back").onclick=()=>ut();const t=i("#rep-text");document.querySelectorAll(".rep-quick button").forEach((s,n)=>s.onclick=()=>{t.value=en[n],t.focus()}),i("#rep-send").onclick=async()=>{const s=i("#rep-send");s.disabled=!0;try{const n=await y.replyFeedback(
e.id,t.value);E(n?.message||"Réponse envoyée."),n?.ok?ut():s.disabled=!1}catch(n){E(n.message||"Envoi impossible pour le moment."),s.disabled=!1}}}function Ot(e,t=null){const s=l.establishments.get(e);if(!s)return;const n=[...s.has_drive&&s.has_dine_in?[["hours","🕒","Horaires de la salle faux"],["hours_drive","🕒","Horaires du drive faux"]]:[["hours","🕒","Les horaires sont faux"]],s.has_drive?
["nodrive","🚗","Il n'y a pas de drive"]:["drive","🚗","Il y a un drive"],["closed","🔒","Fermé définitivement"],["place","📍","Mal placé sur la carte"],["name","✏️","Nom ou adresse faux"],["other","💬","Autre chose"]];let a=null;P("wrong-info",`
    <div class="sheet-head">
      <div class="grow"><h2>Une info est fausse ?</h2><div class="sub">${f(s.name)}${s.city?` · ${f(s.city)}`:""}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <div class="wi-opts">${n.map(([o,c,r])=>`<button type="button" class="wi-opt" data-k="${o}"><span class="emo emo-flat">${c}</span>${f(r)}</button>`).join("")}</div>
    <textarea id="wi-text" class="select" rows="3" maxlength="500" placeholder="Précise si tu veux. Ex. : drive ouvert jusqu'à 1 h du matin, 2 h le samedi"></textarea>
    <button type="button" class="btn btn-primary" id="wi-send" disabled>Envoyer</button>
    <p class="muted wi-note">Merci ! On vérifie puis on corrige pour tout le monde.</p>`),i("#btn-close").onclick=()=>G(e),document.querySelectorAll("#sheet-body .wi-opt").forEach(o=>o.onclick=()=>{a=o.dataset.k,document.querySelectorAll("#sheet-body .wi-opt").forEach(c=>c.classList.toggle("on",c===o)),i("#wi-send").disabled=!1}),t&&document.querySelector(`#sheet-body .wi-opt[data-k="${t}"]`)?.click(),
i("#wi-send").onclick=async()=>{const o=i("#wi-send"),c=n.find(p=>p[0]===a);if(!c)return;o.disabled=!0;const r=i("#wi-text").value.trim(),d=`Info fausse : ${c[2]}${r?` — ${r}`:""}`,b=[`info fausse (${a})`,`${s.name}${s.city?` (${s.city})`:""}`,`resto ${e}`,`v${Ut}`].join(" | ");try{const p=await y.submitFeedback(d,b);E(p?.ok?"Merci, c'est noté ! On vérifie 👍":p?.message||"Envoi impossible p\
our le moment.",3500),p?.ok?G(e):o.disabled=!1}catch(p){E(p.message||"Envoi impossible pour le moment."),o.disabled=!1}}}let ke=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ke=e}),window.addEventListener("appinstalled",()=>{ke=null,V("raccourci-ajoute"),E("Raccourci ajouté ✅ Retrouve-le sur ton écran d'accueil.")});const tn=()=>window.matchMedia?.("(display-mode: s\
tandalone)").matches||navigator.standalone===!0,X=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Nt(){return!tn()&&!fe()&&(!!ke||X()||/Android/.test(navigator.userAgent))}async function Vt(){if(ke){const t=ke;ke=null,t.prompt();try{await t.userChoice}catch{}return}const e=X()?["Ouvre cette page dans <b>Safari</b>.","Touche le \
bouton <b>Partager</b> (le carré avec une flèche vers le haut).","Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>."]:["Touche les <b>3 points</b> en haut à droite du navigateur.","Choisis <b>Ajouter à l'écran d'accueil</b> (ou <b>Installer l'application</b>).","Valide. Ton téléphone peut parler d'installation, mais ça crée juste l'icône."];P("install",`
    <div class="sheet-head">
      <div class="grow"><h2>Ajouter un raccourci</h2><div class="sub">Juste une icône sur ton écran d'accueil, rien à télécharger dans un store.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <ol class="gps-steps">${e.map(t=>`<li>${t}</li>`).join("")}</ol>`),i("#btn-close").onclick=M}const sn="https://yadupeuple.fr/",Ut=(import.meta.url.match(/v=(\d+)/)||[])[1]||"?";function Be(e=null){const t=l.profile?.ref_code,s=[e?`r=${e.id}`:"",t?`p=${t}`:""].filter(Boolean).join("&"),n=s?`${sn}?${s}`:sn,a=e?`${e.name} : y'a du peuple en ce moment ? Regarde l'affluence en direct 👉`:"Y'a du \
peuple ? L'affluence des fast-foods en direct, salle et drive 🍔👉",o=`${a} ${n}`,c=encodeURIComponent(n),r=encodeURIComponent(o),d=[["WhatsApp","#25D366",`https://wa.me/?text=${r}`,"whatsapp"],["Instagram","linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)","instagram","instagram"],["Snapchat","#FFFC00",`https://www.snapchat.com/scan?attachmentUrl=${c}`,"snapchat"],["Facebook","#\
0866FF",`https://www.facebook.com/sharer/sharer.php?u=${c}`,"facebook"],["Messenger","#0084FF",`fb-messenger://share/?link=${c}`,"messenger"],["X","#000000",`https://twitter.com/intent/tweet?text=${r}`,"x"],["Telegram","#26A5E4",`https://t.me/share/url?url=${c}&text=${encodeURIComponent(a)}`,"telegram"],["SMS","#14B8A6",`sms:?&body=${r}`,null],["E-mail","#0B1F3A",`mailto:?subject=${encodeURIComponent(
"Y'a du peuple ?")}&body=${r}`,null]],b=(m,u,h)=>u?`<svg viewBox="0 0 24 24" class="brand-ico"><path fill="${h==="#FFFC00"?"#000":"#fff"}" d="${ia[u]}"/></svg>`:m==="SMS"?"💬":"✉️";P("share",`
    <div class="sheet-head">
      <div class="grow"><h2>${e?"Partager ce resto":"Inviter des amis"}</h2><div class="sub">Plus on est nombreux à signaler, plus l'info est fiable.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${navigator.share?`<button class="btn btn-primary" id="share-native">${F.share}Partager</button>`:""}
    <div class="share-grid">${d.map(([m,u,h,v])=>`
      <a class="share-item" href="${h==="instagram"?"https://www.instagram.com/direct/inbox/":h}" ${h==="instagram"?'data-insta="1"':""} target="_blank" rel="noopener"><span class="share-ico" style="background:${u}">${b(m,v,u)}</span>${m}</a>`).join("")}
      <button type="button" class="share-item" id="share-copy"><span class="share-ico" style="background:#E5E7EB;color:#0B1F3A">🔗</span>Copier le lien</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin-top:10px">Instagram : le lien est copié automatiquement, il suffit de le coller dans un message ou une story.</p>`);const p=document.querySelector("[data-insta]");p&&p.addEventListener("click",()=>{navigator.clipboard?.writeText(o).then(()=>E("Lien copié : colle-le dans Instagram"),()=>{})}),i("#btn-close").onclick=()=>e?G(e.id):M();const g=document.
querySelector("#share-native");g&&(g.onclick=()=>navigator.share({title:"Y'a du peuple ?",text:a,url:n}).catch(()=>{})),i("#share-copy").onclick=async()=>{try{await navigator.clipboard.writeText(o),E("Lien copié ✅")}catch{E(n,5e3)}}}const pe=new Map;function nn(e,t){const s=t==="salle"?e.status_salle:e.status_drive;let n=J(s);t==="salle"&&!n.isLive&&!n.closed&&Fe(e)&&(n={...n,level:null,info:{...ht,
label:"Peut-être fermée"},line:"La salle ferme souvent à 22h ou 23h"});const a=pe.get(e.id)?.history?.[t],o=t==="drive"&&s?.wait&&Ke[s.wait]?`<div class="service-wait"><span class="emo">🚗</span>File au drive : ${Ke[s.wait].label}</div>`:"",c=a&&a.length&&!l.user?`<button type="button" class="hist-lock" data-join>🔒 Derniers signalements (${a.length}) · crée ton compte pour les voir</button\
>`:a&&a.length?`
    <details class="history">
      <summary>Derniers signalements (${a.length})</summary>
      <ul>${a.map(r=>`<li><span class="dot" style="width:9px;height:9px;border-radius:50%;background:${yt(r.level).color}"></span>${f(yt(r.level).label)}<span class="muted" style="margin-left:auto">${ys(r.minutes_ago)}</span></li>`).join("")}</ul>
    </details>`:"";return`
    <div class="service">
      <div class="service-top"><span class="service-name">${t==="salle"?"En salle":"Au drive"}</span></div>
      <div class="level-badge"><span class="dot" style="background:${n.info.color}"></span>${f(n.info.label)}</div>
      <div class="service-line">${f(n.line)}</div>
      ${o}
      ${c}
    </div>`}const Da=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];let Gt=null;function qa(e){const t=ae(e);return t&&(t.state==="recent"||t.state==="a_confirmer")&&!t.uncertain&&t.level?t:null}function Ia(e,t,s=!1){const{h:n,dow:a}=hs();if(s)return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${[30,45,70,55,35,30,40,65,80,60,40,25].map(v=>`<div class="bar bar-wait" style="height:${v}%"></div>`).join("")}</div>
        <div class="bar-labels"><span></span></div>
      </div>`;if(!t){const h=[],v=l.hours?.[e.id],x=ws(a);for(let w=11;w<=22;w++)na(v,x,w)!==!1&&h.push(w);if(!h.length)for(let w=11;w<=22;w++)h.push(w);const k={calme:25,modere:50,frequente:75,tres_frequente:100},S=h.map(w=>{const T=ea(w+.25,a),j=T?O[T]:ht;return`<div class="bar${Math.floor(n)===w?" now":""}" style="height:${T?k[T]:6}%;background:${j.color}" title="${w}h : ${j.label}"></div>`}).join(
""),R=h.map(w=>`<span>${w%2===1?w+"h":""}</span>`).join("");return`
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${S}</div>
        <div class="bar-labels">${R}</div>
        <div class="curve-note">Courbe type des fast-foods : pas encore de données propres à ce resto.</div>
      </div>`}const o=ws(n<5?a===1?7:a-1:a),c=Gt??o,r=c===o,d=Math.floor(n),b=r?qa(e):null,p=sa(t,c,l.hours?.[e.id]),g=[1,2,3,4,5,6,0].map(h=>`<button type="button" class="day-tab${h===c?" on":""}" data-day="${h}">${h===o?"Auj.":Da[h]}</button>`).join("");let m;if(!p.length)m='<div class="curve-note">Fermé ou pas assez de passage ce jour-là.</div>';else{const h=p.map(x=>{const k=r&&x.h===d;let S=ta(
x.v),R=Math.max(4,x.v||0),w=k?" now":"",T=`${x.h}h : ${S?O[S].label:"calme"} d'habitude`;k&&b&&(S=b.level,R={calme:25,modere:50,frequente:75,tres_frequente:100}[S],w+=" live",T=`Maintenant : ${O[S].label} (signalé)`);const j=S?O[S]:ht;return`<div class="bar${w}" style="height:${R}%;background:${j.color}" title="${f(T)}"></div>`}).join(""),v=p.map((x,k)=>`<span>${x.h%3===0?x.h+"h":""}</span>`).join(
"");m=`<div class="bars">${h}</div><div class="bar-labels">${v}</div>`}return`
    <div class="curve">
      <h3>Affluence habituelle</h3>
      <div class="day-tabs">${g}</div>
      ${m}
      <div class="curve-note">${b?`<span class="live-dot"></span> Barre de l'heure actuelle : signalement en direct.`:"Notre estimation, selon le jour, l'heure, l'enseigne et le quartier. Vos signalements prennent le dessus."}</div>
    </div>`}const Wt=e=>e.open?e.closesSoon?"os-soon":"os-open":"os-closed";function za(e){const t=l.hours?.[e.id],s=ye(t);if(!s)return"";const n=It(),a=e.has_drive&&e.has_dine_in,o=new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",weekday:"long"}).format(new Date),c=we(e)?l.driveHours[e.id]:t,r=$s(a||!e.has_drive?t:c),d=a?$s(c):[],b=a&&Fe(e)?{open:!0,closesSoon:!0,label:"Peut-être fermée"}:
s,p=r.map((u,h)=>`<li class="${u.name.toLowerCase()===o?"today":""}"><span>${u.name}</span><span>${f(u.text)}</span>${a?`<span>${f(d[h].text)}</span>`:""}</li>`).join(""),g=a?null:oe(e),m=n?'<span class="os-soon">🕒 Jour de fête : horaires à vérifier</span>':a?`<span class="hours-two"><span><b>Salle</b> <span class="${Wt(b)}">${f(b.label.replace("ouvre demain à","ouvre à"))}</span></span><s\
pan><b>Drive</b> <span class="${Wt(Me(e,"drive"))}">${f(Me(e,"drive").label.replace("ouvre demain à","ouvre à"))}</span></span></span>`:`<span class="${Wt(g)}">${f(g.label)}</span>`;return`<details class="hours${a?" hours-both":""}">
    <summary>${m}</summary>
    <ul>${a?'<li class="hours-head"><span></span><span>Salle</span><span>Drive</span></li>':""}${p}</ul>
    ${a&&!we(e)?'<button type="button" class="hours-ask" data-ask-drive>Le drive a un autre horaire ? Dis-le-nous</button>':""}
    ${a&&js(e)?`<p class="hours-note">La salle peut fermer plus tôt, vers 22h ou 23h.</p><button type="button" class="hours-ask" data-ask-salle>Tu connais l'heure ? Dis-le-nous</button>`:""}
  </details>`}const _e=new Map,an=(e,t)=>`${e.id}|${t.lat.toFixed(3)}|${t.lng.toFixed(3)}`;function on(e,t){const s=_e.get(an(e,t));return s&&s.m?s:null}async function Ba(e,t){const s=an(e,t),n=_e.get(s);if(!(n&&!(n.failed&&Date.now()-n.failed>6e4))){_e.set(s,{});try{const a=new AbortController,o=setTimeout(()=>a.abort(),6e3),c=`https://router.project-osrm.org/route/v1/driving/${t.lng.toFixed(5)},${t.
lat.toFixed(5)};${e.lng.toFixed(5)},${e.lat.toFixed(5)}?overview=false&alternatives=false&steps=false`,r=await fetch(c,{signal:a.signal});clearTimeout(o);const d=await r.json(),b=d?.code==="Ok"&&d.routes?.[0];if(!b){_e.set(s,{failed:Date.now()});return}const p={m:b.distance,min:Math.max(1,Math.round(b.duration/60))};_e.set(s,p);const g=i("#route-dist"),m=i("#route-time");g&&m&&l.selectedId===e.id&&
(g.innerHTML=`<span class="emo emo-pin">📍</span>${ee(p.m)}`,m.innerHTML=`<span class="emo">🚗</span>${_s(p.min)} de trajet`);const u=document.querySelector(`#cards .card[data-id="${e.id}"] .card-dist`);u&&(u.textContent=ee(p.m))}catch{_e.set(s,{failed:Date.now()})}}}function Ha(e){const t=I();if(!t)return`<div class="route"><button type="button" class="chip chip-btn" id="btn-route-gps"><span \
class="emo emo-pin">📍</span>Voir le temps de trajet</button>${rn(e)}</div>`;const s=he(t.lat,t.lng,e.lat,e.lng),n=s>150?on(e,t):null,a=n||ks(s,vs),o=n?"":"≈ ",c=[`<span class="chip" id="route-dist"><span class="emo emo-pin">📍</span>${s>150?o+ee(a.m):ee(s)}</span>`];if(s>150&&(c.push(`<span class="chip" id="route-time"><span class="emo">🚗</span>${o}${_s(a.min)} de trajet</span>`),n||setTimeout(
()=>Ba(e,t),0)),e.has_drive){const r=e.status_drive?.wait&&Ke[e.status_drive.wait];c.push(r?`<span class="chip">+ file au drive : ${r.short} voitures</span>`:`<span class="chip chip-muted">Voitures au drive : pas d'info récente</span>`)}return c.splice(s>150?2:1,0,rn(e)),`<div class="route">${c.join("")}</div>`}function rn(e){const t=`https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.
lng}&travelmode=driving`;if(!X())return`<a class="chip chip-go" href="${t}" target="_blank" rel="noopener" id="btn-go"><span class="emo emo-flat">🧭</span>S'y rendre</a>`;const s=`https://maps.apple.com/?daddr=${e.lat},${e.lng}&dirflg=d&q=${encodeURIComponent(e.name)}`;return`<button type="button" class="chip chip-go" id="btn-go" data-apple="${f(s)}" data-google="${f(t)}"><span class="emo emo-fl\
at">🧭</span>S'y rendre</button>`}document.addEventListener("click",e=>{const t=e.target.closest("button#btn-go");t&&(t.outerHTML=`<a class="chip chip-go" href="${t.dataset.apple}" target="_blank" rel="noopener">Plans</a><a class="chip chip-go" href="${t.dataset.google}" target="_blank" rel="noopener">Google Maps</a>`)});let He=null;function Oa(){return l.user||B&&!new URLSearchParams(location.search).
has("join")||(+_.get("ydp_views_noacc")||0)<3||Date.now()-(+_.get("ydp_joincard_x")||0)<3*864e5?"":`<div class="join-card" id="join-card"><button type="button" class="join-x" id="join-card-x" aria-label="Fermer">✕</button>
    <b>Tu aimes l'appli ? 🙌</b><span>Crée ton compte en 10 secondes pour signaler et gagner des points.</span>
    <button type="button" class="btn btn-primary" data-join>Créer mon compte</button></div>`}function G(e){const t=l.establishments.get(e);if(!t)return;const s=l.sheetView==="detail"&&He===e&&!i("#sheet").hidden?i("#sheet-body").scrollTop:null,n=k=>k.className+(k.closest(".service")?.querySelector(".service-name")?.textContent||""),a=s===null?[]:[...document.querySelectorAll("#sheet-body details[\
open]")].map(n),o=pe.get(e)?.profile||null,c=!pe.has(e),r=pe.get(e)?.calmer,d=l.favorites.has(e),b=me?.for===e?l.establishments.get(me.from):null,p=`
    ${b?`<button type="button" class="back-link" id="btn-detail-back">‹ Retour à ${f(b.name)}</button>`:""}
    <div class="sheet-head">
      <div class="grow">
        <h2>${f(t.name)}</h2>
        <div class="sub">${f((t.address||"").replace(/\n/g,", "))}</div>
      </div>
      <button class="round-btn" id="btn-share" aria-label="Partager">${F.share}</button>
      <button class="round-btn ${d?"fav-on":""}" id="btn-fav" aria-label="${d?"Retirer des favoris":"Ajouter aux favoris"}">${F.star}</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${za(t)}
    ${Ha(t)}
    ${Oa()}
    ${ua(t)}
    ${t.has_dine_in?nn(t,"salle"):""}
    ${t.has_drive?nn(t,"drive"):""}
    ${r?.label?r.id&&l.establishments.has(r.id)?`<button type="button" class="hint hint-go" id="btn-calmer"><span class="hint-grid"><span>💡</span><span>${f(r.label)}</span>${r.distance_m!=null?`<span>📍</span><small>à ${r.distance_m<1e3?r.distance_m+" m":(r.distance_m/1e3).toFixed(1).replace(".",",")+" km"}</small>`:""}</span><span class="hint-arrow">›</span></button>`:`<div class="hint">💡\
 ${f(r.label)}</div>`:""}
    ${Ia(t,o,c)}
    <div class="report-bar">${dn(t)?it(t)?'<button class="btn btn-primary" id="btn-report">Drive encore ouvert ? Je le signale</button>':'<button class="btn btn-primary btn-closed" id="btn-report" disabled>Fermé : signalement impossible</button>':`<button class="btn btn-primary" id="btn-report">J'y suis : je signale ${t.has_dine_in&&t.has_drive&&rt(t).length===1?rt(t)[0]==="drive"?"le drive":"la \
salle":"l'affluence"}</button>`}</div>
    <button type="button" class="wrong-info-link" id="btn-wrong-info">Une info est fausse sur ce resto ?</button>
  `;P("detail",p),a.length&&document.querySelectorAll("#sheet-body details").forEach(k=>{a.includes(n(k))&&(k.open=!0)}),s!==null&&(i("#sheet-body").scrollTop=s,requestAnimationFrame(K)),He=e,i("#btn-close").onclick=M,i("#btn-report").onclick=()=>Oe(e),i("#btn-wrong-info").onclick=()=>Ot(e);const g=document.querySelector("#sheet-body [data-ask-drive]");g&&(g.onclick=()=>Ot(e,"hours_drive"));const m=document.
querySelector("#sheet-body [data-ask-salle]");m&&(m.onclick=()=>Ot(e,"hours")),document.querySelectorAll("#sheet-body [data-join]").forEach(k=>k.onclick=()=>Q("",null,"signup"));const u=i("#join-card-x");u&&(u.onclick=()=>{_.set("ydp_joincard_x",String(Date.now())),i("#join-card")?.remove()});const h=i("#btn-calmer");h&&(h.onclick=()=>N(r.id,e));const v=i("#btn-detail-back");v&&(v.onclick=()=>{const k=me.
from;me=null,N(k)});const x=document.querySelector("#btn-route-gps");x&&(x.onclick=()=>re()),document.querySelectorAll("#sheet-body .day-tab").forEach(k=>k.onclick=()=>{Gt=Number(k.dataset.day),G(e)}),i("#btn-fav").onclick=()=>ln(e),i("#btn-share").onclick=()=>Be(t),document.querySelectorAll("#sheet-body [data-ptrack]").forEach(k=>k.addEventListener("click",()=>y.partnerTrack(e,"click")))}function Na(e){
const t=Math.min(window.innerHeight*.62,640);$.flyTo({center:[e.lng,e.lat],zoom:Math.min(Math.max($.getZoom(),13),14.5),offset:[0,-t/2],duration:900,essential:!0})}let me=null;async function N(e,t){const s=l.establishments.get(e);if(!s){await st().catch(()=>{}),l.establishments.has(e)&&N(e,t);return}!l.user&&He!==e&&_.set("ydp_views_noacc",String((+_.get("ydp_views_noacc")||0)+1)),t?me={for:e,from:t}:
me?.for!==e&&(me=null),l.selectedId&&l.selectedId!==e&&l.markers.get(l.selectedId)?.el.classList.remove("selected"),l.selectedId=e,l.markers.get(e)?.el.classList.add("selected"),Gt=null,He=null,Ae(e)&&y.partnerTrack(e,"view"),at(e),Na(s),G(e);try{const[n,a,o,c,r,d]=await Promise.all([s.has_dine_in?y.serviceStatus(e,"salle"):null,s.has_drive?y.serviceStatus(e,"drive"):null,s.has_dine_in?y.history(e,
"salle"):[],s.has_drive?y.history(e,"drive"):[],s.has_dine_in?y.calmerNearby(e).catch(()=>null):null,y.popularTimes?y.popularTimes(e).catch(()=>null):null]);s.has_dine_in&&(s.status_salle=n),s.has_drive&&(s.status_drive=a),s.status_at=Date.now(),pe.set(e,{history:{salle:o||[],drive:c||[]},calmer:r,profile:d}),se(),l.sheetView==="detail"&&l.selectedId===e&&G(e)}catch(n){pe.has(e)||(pe.set(e,{history:{
salle:[],drive:[]},calmer:null,profile:null}),l.sheetView==="detail"&&l.selectedId===e&&G(e)),E(n.message||"Impossible de charger la fiche.")}}async function ln(e){if(!l.user){Q("Connecte-toi pour garder tes restos favoris.");return}try{const t=await y.toggleFavorite(e);t==="Ajoute aux favoris"?l.favorites.add(e):t==="Retire des favoris"&&l.favorites.delete(e),E(t==="Ajoute aux favoris"?pt()&&Notification.
permission==="default"&&!_.get("ydp_push_hint")?(_.set("ydp_push_hint","1"),"Ajouté ⭐ Active les alertes dans Réglages 🔔"):"Ajouté aux favoris ⭐":t==="Retire des favoris"?"Retiré des favoris":t),l.sheetView==="detail"&&G(e)}catch(t){E(t.message)}}const cn=50,Va=80;function Ua(){const e=de();if(e)return Promise.resolve(e);const t=l.gps;return t?.t&&Date.now()-t.t<5e3&&t.accuracy<=cn?Promise.
resolve({lat:t.lat,lng:t.lng,accuracy:t.accuracy}):new Promise((s,n)=>{if(!navigator.geolocation){n(new Error("Ton navigateur ne donne pas accès au GPS."));return}let a=null,o=null,c=!1;const r=(p,g)=>{c||(c=!0,clearTimeout(d),clearTimeout(b),o!==null&&navigator.geolocation.clearWatch(o),p(g))},d=setTimeout(()=>{a&&a.accuracy<=Va&&r(s,a)},5e3),b=setTimeout(()=>a?r(s,a):r(n,new Error("Le GPS met t\
rop de temps à répondre. Réessaie dehors ou près d'une fenêtre.")),13e3);o=navigator.geolocation.watchPosition(p=>{const g={lat:p.coords.latitude,lng:p.coords.longitude,accuracy:p.coords.accuracy};(!a||g.accuracy<=a.accuracy)&&(a=g),g.accuracy<=cn&&r(s,a)},p=>{p.code===1?r(n,new Error("Autorise la localisation pour signaler (réglages du navigateur).")):p.code===2&&!a&&r(n,new Error("Position\
 GPS indisponible. Active la localisation précise puis réessaie."))},{enableHighAccuracy:!0,timeout:13e3,maximumAge:0})})}function dn(e){const t=[e.has_dine_in&&e.status_salle,e.has_drive&&e.status_drive].filter(Boolean);return t.length&&t.every(s=>s.state==="ferme")?!0:t.some(s=>s.state&&s.state!=="ferme")?!1:oe(e)?.open===!1}const Ga=360,it=e=>!!e.has_drive&&!we(e)&&ye(l.hours?.[e.id])?.open===
!1&&ye(l.hours?.[e.id],Ga)?.open===!0;function rt(e){const t=[e.has_dine_in&&"salle",e.has_drive&&"drive"].filter(Boolean),s=t.filter(n=>Me(e,n)?.open!==!1||n==="drive"&&it(e));return s.length?s:t}function un(e){const t=I();if(!t||t.accuracy&&t.accuracy>300||t.t&&Date.now()-t.t>6e4)return null;const s=he(t.lat,t.lng,e.lat,e.lng);return s-(t.accuracy||0)>150?s:null}function Wa(e){const t=Number(e?.
accuracy_m);return e?.error==="too_far"&&e.distance_m!=null?`Tu es à ${ee(e.distance_m)} du resto : il faut être à moins de ${e.limit_m||100} m pour signaler.`:e?.error==="location_inaccurate"&&t>500?`Ton téléphone ne donne qu'une position approximative (à ${ee(t)} près). Active « Position exacte » : ${X()?"Réglages › Confidentialité et sécurité › Service de localisation › Safari.":
"Paramètres › Localisation › Autorisations des applis › Chrome."}`:e?.error==="location_inaccurate"?`Le GPS est encore trop imprécis${t?` (à ${Math.round(t)} m près)`:""}. Approche-toi d'une fenêtre ou sors un instant, puis réessaie.`:e?.error==="location_unavailable"||e?.error==="location_invalid"?"Position introuvable. Active la localisation précise, puis réessaie.":e?.error==="imp\
lausible_travel"?"Signalement refusé : tu étais trop loin d'ici à ton dernier signalement.":e?.error==="not_authenticated"||e?.error==="profile_missing"?"Reconnecte-toi pour envoyer ton signalement.":e?.message||"Signalement impossible pour le moment."}let lt=null;function Oe(e,t){const s=l.establishments.get(e);if(!s)return;const n=it(s);if(dn(s)&&!n){E("Ce restaurant est fermé en ce moment : \
signalement impossible.");return}if(!l.user){Q("Crée un compte (gratuit) pour signaler et gagner des points.",()=>Oe(e,t));return}const a=rt(s),o={service:a.includes(t)?t:Fe(s)?"drive":a[0],level:null,wait:null,far:!1,busy:!1};de()||Se(),V("signaler-ouvert");const c=(d="")=>{const b=un(s);o.far=b!==null,o.busy=!1;const p=`
      <div class="sheet-head">
        <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
        <div class="grow"><h2>Signaler</h2><div class="sub">${f(s.name)}</div></div>
      </div>
      ${d?`<div class="error-box">${f(d)}</div>`:""}
      ${o.far&&!d?`<div class="hint far-hint">📍 Tu es à <b>${ee(b)}</b> de ce resto. Regarde comme c'est simple : tu pourras l'envoyer une fois sur place.</div>`:""}
      ${a.length>1?`
        <div class="seg" role="tablist">
          ${a.map(h=>`<button data-service="${h}" class="${o.service===h?"on":""}">${h==="salle"?'<span class="emo emo-flat">🍔</span>En salle':'<span class="emo">🚗</span>Au drive'}</button>`).join("")}
        </div>`:""}
      <div class="label">${o.service==="drive"?"Comment ça bouge au drive ?":"Combien de monde en salle ?"}</div>
      <div class="levels">
        ${gt.map(h=>`<button class="level-btn ${o.level===h?"on":""}" data-level="${h}" style="background:${O[h].soft}"><span class="dot" style="background:${O[h].color}"></span>${f(O[h].label)}</button>`).join("")}
      </div>
      <details class="lexique ${o.level?"picked":""}" ${o.lexOpen?"open":""}>
        <summary class="lx-title">💡 Comment choisir ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
        ${gt.map(h=>`<div class="lx-row ${o.level===h?"on":""}"><span class="dot" style="background:${O[h].color}"></span><div><b>${f(O[h].label)}</b> ${f(Ja[o.service==="drive"?"drive":"salle"][h])}</div></div>`).join("")}
      </details>
      ${o.service==="drive"?`
        <div class="label">Voitures dans la file <span class="muted">(facultatif)</span></div>
        <div class="cars">
          ${Object.entries(Ke).map(([h,v])=>`<button data-wait="${h}" class="${o.wait===h?"on":""}">${v.short}<small>voitures</small></button>`).join("")}
        </div>`:""}
      ${o.far?`<button class="btn btn-primary" id="btn-send" disabled>À envoyer sur place</button>
           ${l.favorites.has(e)?"":'<button class="btn btn-ghost" id="btn-far-fav" style="margin-top:8px">⭐ Garder ce resto en favori</button>'}`:`<button class="btn btn-primary" id="btn-send" ${o.level?"":"disabled"}>Envoyer mon signalement</button>`}
      <p class="muted" style="text-align:center;margin-top:10px">Il faut être à moins de 100 m du restaurant.${de()?" <b>Position de test active.</b>":""}</p>
    `,g=l.sheetView==="report"&&!d?i("#sheet-body").scrollTop:0;P("report",p),i("#sheet-body").scrollTop=g,i("#btn-back").onclick=()=>N(e),i("#sheet-body").querySelectorAll("[data-service]").forEach(h=>h.onclick=()=>{o.service=h.dataset.service,o.wait=null,c()}),i("#sheet-body").querySelectorAll("[data-level]").forEach(h=>h.onclick=()=>{o.level=h.dataset.level,c()});const m=i("#sheet-body .lexique");
m&&(m.ontoggle=()=>{o.lexOpen=m.open}),i("#sheet-body").querySelectorAll("[data-wait]").forEach(h=>h.onclick=()=>{o.wait=o.wait===h.dataset.wait?null:h.dataset.wait,c()}),i("#btn-send").onclick=r;const u=i("#btn-far-fav");u&&(u.onclick=async()=>{u.disabled=!0,await ln(e),l.sheetView==="report"&&c()})};lt=()=>{if(l.sheetView!=="report"){lt=null;return}!o.busy&&un(s)!==null!==o.far&&c()};const r=async()=>{
const d=i("#btn-send");o.busy=!0,d.disabled=!0,d.textContent="Localisation en cours…";let b;try{b=await Ua()}catch(m){if(/Autorise la localisation/.test(m.message)){V("signalement-refuse-position"),ds("denied");return}V("signalement-refuse-gps"),c(m.message);return}d.textContent="Envoi…";const p=setTimeout(()=>{d.textContent="Réseau lent, ça arrive…"},5e3);let g;try{g=await y.submitReport(
{establishmentId:e,service:o.service,level:o.level,wait:o.wait,...b})}catch(m){clearTimeout(p),c(m.message);return}if(clearTimeout(p),!g?.ok){V(`signalement-refuse-${g?.error||"autre"}`),c(Wa(g));return}V("signalement-envoye"),Ya(e,g,o.service)};c()}const Ja={salle:{calme:": on entre et on commande tout de suite, la salle est presque vide.",modere:": quelques bornes encore libres pour commander sa\
ns attendre, on trouve une table sans problème.",frequente:": toutes les bornes sont prises, tu attends ton tour, il reste peu de tables.",tres_frequente:": salle pleine, longue attente aux bornes, pas mal de gens attendent leur commande au comptoir."},drive:{calme:": pas de voiture devant toi, tu commandes direct.",modere:": 2 ou 3 voitures devant toi, mais ça avance bien.",frequente:": une bon\
ne file de voitures, il faut patienter un moment.",tres_frequente:": la file déborde sur le parking ou la route, longue attente."}},Za={v1:"Premier signalement",v10:"5 signalements",v50:"10 signalements",v100:"25 signalements",v250:"50 signalements",v500:"100 signalements",drive10:"Éclaireur du drive",explorer:"Explorateur",explorer10:"Gastronome",explorer15:"Cartographe",explorer20:"Habitué du \
drive",resto20:"Fin gourmet",explorer30:"Passeport gourmand",tour_zone:"Tour de la zone",tour_zone6:"Baroudeur",tour_zone10:"Voyageur international",testeur:"Pionnier",ref1:"Parrain",ref10:"Ambassadeur",ref30:"Légende du bouche-à-oreille",coup_de_feu:"Sentinelle",regulier:"Régulier",regulier8:"Fidèle",regulier12:"Inarrêtable",fiable:"Fiable",oeil_lynx:"Œil de lynx"};function Ya(e,t,s){const n=l.
establishments.get(e),a=t.window_pos===1&&n&&rt(n).find(b=>b!==s)||null,o=fe(),c=`
    <div class="result">
      <div style="font-size:42px">🙌</div>
      <h2 style="margin:6px 0">Merci, c'est envoyé !</h2>
      <div class="big">${t.points>0?`+${t.points} point${t.points>1?"s":""}`:"Merci !"}</div>
      ${t.confirm_bonus>0?`<div class="res-bonus">✅ Confirmé par un autre joueur : +${t.confirm_bonus} pts bonus (pour vous deux)</div>`:""}
      <p>${t.reduced?"Déjà 3 restos aujourd'hui : les suivants rapportent 1 point. Reviens demain pour le plein de points !":t.capped?"Tu es là depuis un moment : ton info compte toujours, mais plus de points ici aujourd'hui.":t.window_pos>2?"Merci pour la mise à jour, ton info reste fraîche pour les prochains clients.":"Ton info aide les prochains clients à éviter la foule."}</p>
    </div>
    ${a?`<button class="btn btn-primary" id="btn-result-other" style="margin-bottom:8px">${a==="drive"?"🚗 Et au drive ?":"🍔 Et en salle ?"}${t.reduced?"":" +5 points"}</button>`:""}
    <button class="btn ${a?"btn-ghost":"btn-primary"}" id="btn-result-share">${F.share}Inviter un ami</button>
    ${o?`<a class="btn btn-ghost" data-outside href="${f(Jt("connexion"))}" style="margin-top:8px">Retrouver l'appli dans ${mn()}</a><p class="outside-help" hidden>${Zt()}</p>`:""}
    ${Nt()?'<button class="btn btn-ghost" id="btn-result-install" style="margin-top:8px">📲 Ajouter un raccourci sur mon téléphone</button>':""}
    <button class="btn btn-dark" id="btn-done" style="margin-top:8px">Voir la fiche</button>
  `;P("result",c),i("#btn-done").onclick=()=>N(e),i("#btn-result-share").onclick=()=>Be();const r=i("#btn-result-other");r&&(r.onclick=()=>Oe(e,a)),Yt();const d=i("#btn-result-install");d&&(d.onclick=Vt),be(),Ka(e)}async function Ka(e){const t=l.establishments.get(e);try{t.has_dine_in&&(t.status_salle=await y.serviceStatus(e,"salle")),t.has_drive&&(t.status_drive=await y.serviceStatus(e,"drive")),
t.status_at=Date.now(),se(),ne()}catch{}}const xe=e=>(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[-'’]/g," ").replace(/\s+/g," ").trim();function pn(){P("search",`
    <div class="sheet-head">
      <div class="grow"><h2>Rechercher</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <label class="search-input">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-q" type="search" placeholder="Enseigne, ville, adresse…" autocomplete="off" enterkeyhint="search">
    </label>
    <ul class="list" id="search-results"></ul>
  `),i("#btn-close").onclick=M;const e=i("#search-q");setTimeout(()=>e.focus(),80);let t;e.addEventListener("input",()=>{clearTimeout(t),t=setTimeout(async()=>{const s=e.value.trim(),n=i("#search-results");if(s.length<2){n.innerHTML="";return}const a=I(),o=xe(s),c=new Map;for(const p of l.establishments.values()){const g=xe(p.city);if(!g.includes(o))continue;const m=g;c.has(m)||c.set(m,{name:p.city,
list:[]}),c.get(m).list.push(p)}const r=[...c.values()].sort((p,g)=>(xe(p.name).startsWith(o)?0:1)-(xe(g.name).startsWith(o)?0:1)||g.list.length-p.list.length).slice(0,4),d=r.map((p,g)=>`<li data-city="${g}" style="cursor:pointer">
            <span class="badge-ico" style="background:#E6F7F5">📍</span>
            <div class="grow"><div class="t">${f(p.name)}</div><div class="s">${p.list.length} resto${p.list.length>1?"s":""} · voir sur la carte</div></div>
          </li>`).join(""),b=()=>n.querySelectorAll("li[data-city]").forEach(p=>p.onclick=()=>{const g=r[+p.dataset.city],m=new maplibregl.LngLatBounds;g.list.forEach(u=>m.extend([u.lng,u.lat])),M(),$.fitBounds(m,{padding:{top:90,bottom:200,left:40,right:40},maxZoom:14.5,duration:1200})});n.innerHTML=d,b();try{const p=await y.search(s,a?.lat??null,a?.lng??null);if(e.value.trim()!==s)return;if(!p?.
length){n.innerHTML=d||'<li class="muted">Aucun restaurant trouvé.</li>',b();return}p.sort((g,m)=>(xe(g.city).includes(o)?0:1)-(xe(m.city).includes(o)?0:1)),n.innerHTML=d+p.map(g=>{const m=J(ae(g));return`<li data-id="${g.id}" style="cursor:pointer">
            <span class="badge-ico" style="background:${m.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${m.info.color}"></span></span>
            <div class="grow"><div class="t">${f(g.name)}</div><div class="s">${f(g.city)}${g.distance_m!=null?" · "+ee(g.distance_m):""} · ${f(m.info.label)}</div></div>
          </li>`}).join(""),b(),n.querySelectorAll("li[data-id]").forEach(g=>g.onclick=()=>{N(g.dataset.id)})}catch(p){n.innerHTML=`<li class="muted">${f(p.message)}</li>`}},250)})}i("#btn-search").addEventListener("click",pn),i("#btn-filter").addEventListener("click",ya),St();let ct=null;function Q(e="",t=null,s=null){if(t&&(ct=t),l.user){z();return}U(e,s||(_.get("ydp_known_account")?"login":"sig\
nup"))}const V=e=>{try{window.ydpEvent?.(e)}catch{}};i("#btn-account").addEventListener("click",()=>Q());function fe(){const e=navigator.userAgent;return/FBAN|FBAV|FB_IAB|FBIOS/.test(e)?"Facebook":/Instagram/.test(e)?"Instagram":/musical_ly|BytedanceWebview|TikTok/i.test(e)?"TikTok":/Snapchat/i.test(e)?"Snapchat":""}function mn(){return X()?"Safari":"Chrome"}function Jt(e){const t=_.get(ie),s=`${location.
host}${location.pathname.replace(/[^/]*$/,"")}?${e}${t?`&p=${t}`:""}`;return X()?/Instagram/.test(navigator.userAgent)?`instagram://extbrowser/?url=${encodeURIComponent(`https://${s}`)}`:`x-safari-https://${s}`:`intent://${s}#Intent;scheme=https;package=com.android.chrome;end`}function Zt(){return`Rien ne s'ouvre ? Touche <b>⋯</b> ou <b>⋮</b> dans la barre de ${fe()}, puis <b>Ouvrir dans le na\
vigateur</b>.`}function Yt(){document.querySelectorAll("[data-outside]").forEach(e=>{e.onclick=()=>{V("ouvrir-navigateur");const t=e.parentElement.querySelector(".outside-help");t&&setTimeout(()=>{document.hidden||(t.hidden=!1)},1500)}})}function fn(e){const t=mn(),s=fe(),n=e==="gps"&&l.selectedId?`r=${l.selectedId}`:"connexion";P("outside",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="gps"?`Ouvre l'appli dans ${t}`:`Bienvenue ${f(l.profile?.pseudo||"")} 🎉`}</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <p class="outside-txt">${e==="gps"?`${s} bloque souvent la position, et il la faut pour signaler. Dans ${t}, ça marche.`:`Ton compte est prêt. Pour retrouver l'appli quand tu seras au fast-food, ouvre-la dans <b>${t}</b> et connecte-toi avec le même e-mail et le même mot de passe.`}</p>
    <a class="btn btn-primary" data-outside href="${f(Jt(n))}">Ouvrir dans ${t}</a>
    <p class="outside-help" hidden>${Zt()}</p>
    <button class="btn btn-ghost" id="outside-stay" style="margin-top:8px">${e==="gps"?"Réessayer ici":"Rester ici pour l'instant"}</button>`),Yt(),i("#btn-close").onclick=M,i("#outside-stay").onclick=()=>{M(),e==="gps"&&re()}}function U(e="",t="login",s=""){t==="signup"&&!s&&V("inscription-ouverte");const n=s?i("#auth-form"):null,a=n?{pseudo:n.pseudo?.value,email:n.email?.value,password:n.password?.
value,kept:n.dataset.kept}:null,o=fe(),c=o||new URLSearchParams(location.search).has("inscription");P("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>${t==="login"?"Connexion":"Créer un compte"}</h2>
      ${e?`<div class="sub">${f(e)}</div>`:""}</div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${t==="signup"&&!c?`<ul class="benefits">
      <li>📍 Signale l'affluence en 2 secondes</li>
      <li>🏅 Gagne des points et des badges</li>
      <li>⭐ Garde tes restos favoris</li>
      <li>🏆 Grimpe au classement</li>
    </ul>`:""}
    ${s?`<div class="error-box">${f(s)}</div>`:""}
    ${o?`<div class="social-auth">
      <a class="btn btn-social" data-outside href="${f(Jt(t==="login"?"connexion":"inscription"))}">${X()?"Ouvrir dans Safari":`${F.google}Continuer avec Google`}</a>
      <p class="outside-sub">${X()?`Conseillé : tu retrouveras l'appli plus facilement que dans ${o}.`:`S'ouvre dans Chrome : Google ne marche pas dans ${o}.`}</p>
      <p class="outside-help" hidden>${Zt()}</p>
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
  `),i("#btn-close").onclick=()=>{ct=null,M()},Yt(),i("#auth-switch").onclick=()=>{const p=i("#auth-form").email.value;U(e,t==="login"?"signup":"login"),i("#auth-form").email.value=p},i("#pw-eye").onclick=p=>{p.preventDefault();const g=i("#auth-form").password,m=g.type==="password";g.type=m?"text":"password",i("#pw-eye").textContent=m?"Cacher":"Voir",i("#pw-eye").setAttribute("aria-label",m?"Cache\
r le mot de passe":"Afficher le mot de passe")};const r=i("#auth-google");r&&(r.onclick=async()=>{try{await y.signInWithGoogle()}catch(p){U(e,t,p.message)}});const d=i("#auth-forgot");d&&(d.onclick=()=>Xt(e,String(new FormData(i("#auth-form")).get("email")||"").trim())),eo(e,t);const b=i("#auth-form");if(a){for(const p of["pseudo","email","password"])b[p]&&a[p]&&(b[p].value=a[p]);a.kept&&(b.dataset.
kept=a.kept)}i("#auth-form").onsubmit=async p=>{p.preventDefault();const g=new FormData(p.target),m=String(g.get("email")||"").trim(),u=String(g.get("password")||""),h=String(g.get("pseudo")||"").trim();if(!m||!u){U(e,t,"Renseigne ton e-mail et ton mot de passe.");return}if(t==="signup"&&(h.length<3||h.length>20)){U(e,t,"Le pseudo doit faire de 3 à 20 caractères.");return}if(t==="signup"&&!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.
test(u)){U(e,t,"Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.");return}const v=t==="signup"&&m!==p.target.dataset.kept?xs(m):"";if(i("#mail-hint")?.remove(),v){const k=p.target;k.email.closest(".field").insertAdjacentHTML("afterend",`<div class="mail-hint" id="mail-hint" role="alert">Tu voulais dire <b>${f(v)}</b> ?
        <div><button type="button" class="btn btn-primary" id="mail-yes">Oui, corriger</button><button type="button" class="btn btn-ghost" id="mail-no">Non, garder</button></div></div>`),i("#mail-yes").onclick=()=>{k.email.value=v,k.requestSubmit?k.requestSubmit():i("#auth-submit").click()},i("#mail-no").onclick=()=>{k.dataset.kept=m,k.requestSubmit?k.requestSubmit():i("#auth-submit").click()},i("\
#mail-hint").scrollIntoView({block:"center",behavior:"smooth"});return}const x=i("#auth-submit");x.disabled=!0,x.textContent="Un instant…";try{if(t==="login"){const k=xs(m);await y.signIn(m,u).catch(async S=>{if(!k||!/incorrect/.test(S.message))throw S;await y.signIn(k,u).catch(()=>{throw S})})}else{if((await y.signUp(m,u,h)).needsConfirmation){P("auth",'<div class="result"><div style="font-size\
:40px">📬</div><h2>Vérifie tes e-mails</h2><p>Clique sur le lien reçu pour activer ton compte, puis reviens te connecter.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>'),i("#btn-ok").onclick=()=>U("","login");return}Ne=h}}catch(k){if(t==="signup"&&/existe déjà/.test(k.message)){try{await y.signIn(m,u);return}catch{}U(e,"login","Tu as déjà un compte avec cet e-mail : entre ton\
 mot de passe."),i("#auth-form").password.value="";return}U(e,t,k.message)}}}let Kt=null;function Xa(){return window.google?.accounts?.id?Promise.resolve():(Kt||(Kt=new Promise((e,t)=>{const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client",s.async=!0,s.onload=e,s.onerror=t,document.head.appendChild(s)})),Kt)}async function Qa(e){const t=await crypto.subtle.digest("\
SHA-256",new TextEncoder().encode(e));return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("")}async function eo(e,t){if(!(B||!bs||!document.querySelector("#gis-btn")))try{await Xa();const n=crypto.randomUUID()+crypto.randomUUID(),a=await Qa(n);google.accounts.id.initialize({client_id:bs,nonce:a,use_fedcm_for_button:!0,callback:async c=>{try{await y.signInWithGoogleToken(c.credential,
n)}catch(r){U(e,t,r.message)}}});const o=document.querySelector("#gis-btn");if(!o)return;google.accounts.id.renderButton(o,{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:"fr",width:Math.min(400,Math.max(220,o.clientWidth||320))}),document.querySelector("#auth-google")?.setAttribute("hidden",""),o.classList.add("ready")}catch{}}function Xt(e="",t="",s=""){P("auth",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Mot de passe oublié</h2><div class="sub">Indique ton e-mail : tu reçois un lien pour choisir un nouveau mot de passe.</div></div>
    </div>
    ${s?`<div class="error-box">${f(s)}</div>`:""}
    <form id="forgot-form" novalidate>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${f(t)}" required></label>
      <button class="btn btn-primary" type="submit" id="forgot-submit">Recevoir le lien</button>
    </form>`),i("#btn-back").onclick=()=>U(e),i("#forgot-form").onsubmit=async n=>{n.preventDefault();const a=String(new FormData(n.target).get("email")||"").trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a)){Xt(e,a,"Adresse e-mail invalide.");return}const o=i("#forgot-submit");o.disabled=!0,o.textContent="Envoi…";try{await y.sendPasswordReset(a),P("auth",`<div class="result"><div style="font-size\
:40px">📬</div><h2>Regarde tes e-mails</h2><p>Si un compte existe avec <strong>${f(a)}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de passe. Pense à regarder dans les spams.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=()=>U(e)}catch(c){Xt(e,a,c.message)}}}let bn=!1;function Qt(e=""){bn=!0,P("auth",`
    <div class="sheet-head">
      <div class="grow"><h2>Nouveau mot de passe</h2><div class="sub">Choisis ton nouveau mot de passe.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    ${e?`<div class="error-box">${f(e)}</div>`:""}
    <form id="newpw-form" novalidate>
      <label class="field"><span>Nouveau mot de passe (8 caractères minimum, avec lettres et chiffres)</span><input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="btn btn-primary" type="submit" id="newpw-submit">Enregistrer</button>
    </form>`),i("#btn-close").onclick=M,i("#newpw-form").onsubmit=async t=>{t.preventDefault();const s=String(new FormData(t.target).get("password")||"");if(!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(s)){Qt("8 caractères minimum, avec au moins une lettre et un chiffre.");return}const n=i("#newpw-submit");n.disabled=!0,n.textContent="Un instant…";try{await y.updatePassword(s),P("auth",`<div class=\
"result"><div style="font-size:40px">✅</div><h2>Mot de passe changé</h2><p>C'est fait, tu es connecté.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`),i("#btn-ok").onclick=M}catch(a){Qt(a.message)}}}const vn=()=>{bn||Qt()},to=e=>/^Membre[0-9A-F]{6,}$/i.test(e||"");function so(){P("pseudo",`
    <div class="sheet-head"><div class="grow"><h2>Choisis ton pseudo</h2><div class="sub">Il s'affiche dans le classement. Tu pourras le changer plus tard.</div></div></div>
    <form id="first-pseudo" novalidate>
      <label class="field"><span>Pseudo (3 à 20 caractères)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p style="text-align:center;margin:12px 0 0"><button class="link-btn" id="pseudo-later">Plus tard</button></p>`),i("#pseudo-later").onclick=M,i("#first-pseudo").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim(),s=await y.changePseudo(t).catch(n=>n.message);s==="ok"?(await be(),M(),E(`Bienvenue ${t} 👋`)):E(s==="Pseudo deja pris"?"Ce pseudo \
est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}const ie="ydp_ref";{const e=new URLSearchParams(location.search).get("p");e&&/^[A-Za-z0-9]{4,12}$/.test(e)&&_.set(ie,e.toUpperCase())}async function no(){const e=_.get(ie);if(!(!e||!l.user)){if(l.profile?.ref_code===e){_.set(ie,null);return}if(l.profile&&!l.profile.can_set_referrer){_.
set(ie,null);return}try{const t=await y.setReferrer(e);_.set(ie,null),t?.ok&&(E(`Parrainé par ${t.parrain} 🎉 Ton 1er signalement vous rapporte des points à tous les deux.`,5e3),be())}catch{}}}let Ne=null;async function be(){if(!l.user){l.profile=null;return}try{l.profile=await y.myProfile()}catch{}ao()}const ve=[];function ao(){const e=l.user?.id,t=l.profile?.badges;if(!e||!Array.isArray(t))return;
const s=`ydp_seen_badges_${e}`,n=_.get(s);if(n==null){_.set(s,JSON.stringify(t));return}let a;try{a=JSON.parse(n)||[]}catch{a=[]}const o=t.filter(r=>!a.includes(r)&&!ve.includes(r));if(!o.length)return;_.set(s,JSON.stringify([...new Set([...a,...o])]));const c=!ve.length;ve.push(...o),c&&setTimeout(gn,700)}function gn(){const e=ve[0];if(!e)return;const t=ve.length-1,s=document.createElement("div");
s.className="badge-pop",s.innerHTML=`
    <div class="bp-card" role="dialog" aria-label="Nouveau badge">
      <div class="bp-rays"></div>
      <div class="bp-confetti">${Array.from({length:18},(a,o)=>`<i style="--i:${o}"></i>`).join("")}</div>
      <div class="bp-kicker">Nouveau badge débloqué !</div>
      <div class="bp-img">${ss(e)}</div>
      <div class="bp-name">${f(Za[e]||e)}</div>
      <div class="bp-sub">Retrouve-le dans Profil › Badges.</div>
      <button type="button" class="btn btn-primary bp-btn">${t?`Suivant (encore ${t})`:"Super !"}</button>
    </div>`,document.body.appendChild(s);try{navigator.vibrate?.([60,40,120])}catch{}requestAnimationFrame(()=>s.classList.add("show"));const n=()=>{s.classList.remove("show"),s.classList.add("hide"),setTimeout(()=>{s.remove(),ve.shift(),ve.length&&gn()},260)};i(".bp-btn",s).onclick=n,s.onclick=a=>{a.target===s&&n()}}async function oo(){if(l.favorites.clear(),!!l.user)try{(await y.myFavorites()||[]).
forEach(e=>l.favorites.add(e.id))}catch{}}const C={badges:null,rank:{},podium:null,fav:null};let dt=0;const io=[];let hn=!1;function ro(){if(hn)return;hn=!0;const e=new Set([...Sn].map(t=>`icons/badges/${t}.webp?v=321`));q.load().then(t=>{(t||[]).forEach(s=>{/\.(webp|png|svg)$/.test(s.value||"")&&e.add(`${s.value}?v=321`)})}).catch(()=>{}).finally(()=>{const t=()=>e.forEach(s=>{const n=new Image;n.
decoding="async",n.src=s,n.decode?.().catch(()=>{}),io.push(n)});(window.requestIdleCallback||(s=>setTimeout(s,300)))(t)})}function yn(){l.user&&(ro(),y.badgesProgress().then(e=>{C.badges=e||[]}).catch(()=>{}),y.ranking("month",null).then(e=>{C.rank.month=e||[]}).catch(()=>{}),y.lastMonthPodium().then(e=>{C.podium=e||[]}).catch(()=>{}),y.myFavorites().then(e=>{C.fav=e||[]}).catch(()=>{}))}async function z(e="\
profil",t={}){const s=++dt;if(q.list.length||await q.load(),!l.profile)await be();else if(!t.fresh){const d=JSON.stringify(l.profile);be().then(()=>{s===dt&&JSON.stringify(l.profile)!==d&&l.sheetView==="account"&&!i("#sheet").hidden&&e==="profil"&&z(e,{fresh:!0})})}!t.fresh&&e==="profil"&&yn();const n=l.profile||{pseudo:"…",points:0,level_name:"",next_level_at:null},a=n.next_level_at?Math.min(100,
Math.round(n.points/n.next_level_at*100)):100;P("account",`
    <div class="sheet-head">
      <div class="grow"><h2>${e==="reglages"?"Réglages":"Mon compte"}</h2></div>
      ${$t()?'<button class="round-btn" id="btn-test" aria-label="Outils du fondateur">🧪</button>':""}
      <button class="round-btn" id="btn-custom" aria-label="Personnaliser mon image et mon ruban">🎨</button>
      <button class="round-btn ${e==="reglages"?"on":""}" id="btn-settings" aria-label="Réglages">⚙️</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <div class="tabs" role="tablist">
      ${[["profil","Mon profil"],["badges","Badges"],["classement","Classement"],["favoris","Favoris"]].map(([d,b])=>`<button data-tab="${d}" class="${e===d?"on":""}">${b}</button>`).join("")}
    </div>
    ${e==="profil"?`
    <div class="profile-card">
      <div class="profile-head">
        <button class="avatar" id="btn-avatar" aria-label="Personnaliser mon profil">${q.avatar(n.avatar)||f((n.pseudo||"?").slice(0,1).toUpperCase())}</button>
        ${q.ribbon(n.banner,n.pseudo)}
        <div class="lvl">Niveau ${n.level??1} · ${f(n.level_name)}</div>
        ${n.member_since?`<div class="since">Membre depuis ${$n(n.member_since)}</div>`:""}
      </div>
      <div class="progress"><div style="width:${a}%"></div></div>
      <small>${n.points} points${n.next_level_at?` · encore ${n.next_level_at-n.points} pour le niveau suivant`:" · niveau maximum 🎉"}</small>
      <div class="stats">
        <div><strong>${n.reports_total??0}</strong><span>signalements</span></div>
        <div><strong>${n.restos_total??0}</strong><span>restos</span></div>
        <div><strong>${(n.badges||[]).length}</strong><span>badges</span></div>
      </div>
      ${n.top_resto?`<div class="top-resto"><span class="star">⭐</span><div>Ton resto le plus signalé :<br><strong>${f(n.top_resto)}</strong></div></div>`:""}
      ${n.is_admin?kn():""}${_n(n.champions)}
    </div>
    <div class="referral">
      <div class="ref-head">
        <img class="ref-ico" src="icons/badges/ref1.webp?v=321" alt="">
        <div class="grow"><div class="t">Parrainage</div><div class="s">Invite tes amis : vous gagnez tous les deux.</div></div>
        <span class="ref-count"><b>${n.referrals??0}</b>${(n.referrals??0)>1?"amis":"ami"}</span>
      </div>
      <div class="ref-gifts"><div><button type="button" class="ref-i" id="ref-i" aria-label="Comment ça marche ?" aria-expanded="false">i</button><b>+20 pts</b><span>pour toi</span></div><div><b>+10 pts</b><span>pour ton ami</span></div></div>
      <div class="ref-bubble" id="ref-bubble" hidden><b>+5 pts</b> dès son 1er signalement, puis <b>+15 pts</b> s'il revient signaler au moins une semaine plus tard. Ton ami gagne <b>+10 pts</b> dès son 1er signalement.</div>
      ${n.referrals_pending||n.parrain?`<div class="ref-note">${n.referrals_pending?`${n.referrals_pending} en attente`:""}${n.referrals_pending&&n.parrain?"<br>":""}${n.parrain?`Ton parrain : <strong>${f(n.parrain)}</strong>`:""}</div>`:""}
      ${n.can_set_referrer&&!n.parrain?`<form id="ref-form" class="ref-form"><input name="code" placeholder="Code d'un parrain" maxlength="12" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false"><button class="btn btn-dark">OK</button></form>`:""}
      <button class="btn btn-primary ref-btn" id="btn-refer">Inviter des amis</button>
    </div>`:""}
    <div id="tab-body">${e==="profil"?"":'<div class="spinner"></div>'}</div>
  `),i("#btn-close").onclick=M,i("#btn-settings").onclick=()=>z(e==="reglages"?"profil":"reglages");const o=(d,b)=>{const p=document.querySelector(d);p&&(p.onclick=b)};o("#btn-custom",()=>wn()),o("#btn-test",()=>Mn()),o("#btn-avatar",()=>wn()),o("#btn-refer",()=>Be()),o("#ref-i",()=>{const d=i("#ref-bubble"),b=i("#ref-i");d.hidden=!d.hidden,b.setAttribute("aria-expanded",String(!d.hidden)),b.classList.
toggle("on",!d.hidden)});const c=document.querySelector("#ref-form");c&&(c.onsubmit=async d=>{d.preventDefault();const b=String(new FormData(c).get("code")||"").trim();if(!b)return;const p=await y.setReferrer(b).catch(g=>({ok:!1,message:g.message}));p?.ok?(E(`Parrainé par ${p.parrain} 🎉`),z(e)):E(p?.message||"Code refusé.")}),i("#sheet-body").querySelectorAll("[data-tab]").forEach(d=>d.onclick=
()=>z(d.dataset.tab));const r=i("#tab-body");try{if(e==="badges"){C.badges&&(r.innerHTML=Ln(C.badges));const d=await y.badgesProgress()||[],b=JSON.stringify(d)!==JSON.stringify(C.badges);if(C.badges=d,s===dt&&(b||!r.innerHTML.trim()||r.querySelector(".spinner"))){const p=i("#sheet-body")?.scrollTop;r.innerHTML=Ln(d),p!=null&&(i("#sheet-body").scrollTop=p)}}if(e==="classement"){await Tn(r);return}if(e===
"favoris"){C.fav&&(r.innerHTML=await En(!0),An(r));const d=JSON.stringify(C.fav),b=await En();s===dt&&JSON.stringify(C.fav)!==d&&(r.innerHTML=b,An(r))}if(e==="reglages"){const d=await y.myRestaurant().catch(()=>null);r.innerHTML=fo(d),bo(r,d)}}catch(d){r.innerHTML=`<p class="muted">${f(d.message)}</p>`}}function lo(){try{const e=getComputedStyle(document.body).fontFamily,t=document.createElement("\
canvas").getContext("2d");t.font=`900 100px ${e}`;const s=t.measureText("HBFE"),n=s.fontBoundingBoxAscent,a=s.fontBoundingBoxDescent,o=s.actualBoundingBoxAscent;if(!(n>0&&a>=0&&o>0))return;const c=-((n-a)/2-o/2)/100;Math.abs(c)<.4&&document.documentElement.style.setProperty("--ink-dy",c.toFixed(3)+"em")}catch{}}lo();const q={list:[],async load(){return this.list.length||(this.list=await y.customizations()||
[]),this.list},find(e,t){return this.list.find(s=>s.kind===e&&s.code===t)},img(e,t=""){return/\.(webp|png|svg)$/.test(e||"")?`<img src="${e}?v=321" alt="" class="${t}">`:e||""},bg(e){return/\.(webp|png|svg)$/.test(e||"")?`url(${e}?v=321) center/cover`:e},avatar(e){return this.img(this.find("avatar",e)?.value,"avatar-img"+(String(e).startsWith("badge_")?" is-badge":""))},RIB:{ruban_ciel:["39.3%","#\
1c4e7f"],ruban_bonbon:["41.7%","#7a1f55"],ruban_rouge_simple:["39.8%","#6a0505"],ruban_orange:["39.8%","#7a3a00"],ruban_violet:["40.4%","#3d1466"],ruban_laurier:["40.4%","#1e5a4c"],ruban_nuit:["39.5%","#04203f"],ruban_vache:["39.3%","#5a3418"],ruban_damier:["40.0%","#111111"],ruban_flammes:["40.1%","#4a0a05"],ruban_vert:["48%","#1f5a0f",.86],ruban_engrenage:["50.5%","#064450",.86],ruban_coeur:["52\
%","#7d0f45",.86],ruban_fleurs:["50.5%","#245c0b",.86],ruban_flocon:["48%","#0b3a7a",.86],ruban_etoile_violet:["46.5%","#3a0b5c",.86],ruban_etoile_or:["49%","#6e3300",.86],ruban_diamant:["48%","#0a2f6e",.86],ruban_flamme_violet:["55%","#2e0a52",.86],ruban_couronne:["61.5%","#5a0606",.86],ruban_fondateur:["58%","#04203f",.9]},ribbon(e,t){const s=this.find("banner",e)||this.list.find(c=>c.kind==="ba\
nner"),[n,a,o=1]=this.RIB[s?.code]||["46%","#0B1F3A"];return`<div class="ribbon${o<1?" big":""}" style="--ty:${n};--tc:${a};--fs:${o};--n:${Math.max(8,[...String(t||"")].length)}">${s?`<img src="${s.value}?v=321" alt="">`:""}<span>${f(t||"")}</span></div>`}};async function wn(){await q.load();const e=l.profile||{},t=e.level||1,s=new Set((e.badges||[]).map(r=>typeof r=="string"?r:r.code)),n=r=>{const d=!!e.
is_admin,b=!d&&r.requires_badge&&!s.has(r.requires_badge),p=!d&&(t<r.min_level||b),g=(r.kind==="avatar"?e.avatar:e.banner)===r.code,m=r.kind==="avatar"?`<span class="cz-emoji">${q.img(r.value,"cz-img")}</span>`:`<span class="cz-ribbon"><img src="${r.value}?v=321" alt=""></span>`,u=r.requires_badge?b?"🔒":"✅":`${p?"🔒 ":""}Niv. ${r.min_level}`;return`<button type="button" class="cz ${g?"on":""}\
 ${p?"locked":""}" data-kind="${r.kind}" data-code="${r.code}" ${p?"disabled":""}>
      ${m}<span class="cz-lock">${f(u)}</span></button>`},a=r=>e.is_admin||r.requires_badge!=="fondateur"&&(r.requires_badge!=="testeur"||s.has("testeur")),o=q.list.filter(a).filter(r=>r.kind==="avatar"&&!r.requires_badge),c=q.list.filter(a).filter(r=>r.kind==="avatar"&&r.requires_badge).sort((r,d)=>s.has(d.requires_badge)-s.has(r.requires_badge));P("custom",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Personnaliser mon profil</h2><div class="sub">Niveau ${t} · rubans et images se débloquent en montant de niveau, et avec tes badges.</div></div>
    </div>
    <div class="section-title">Ruban (porte ton pseudo)</div>
    <div class="cz-grid banners">${q.list.filter(a).filter(r=>r.kind==="banner").map(n).join("")}</div>
    <div class="section-title">Image de profil</div>
    <div class="cz-grid avatars">${o.map(n).join("")}</div>
    ${c.length?`<div class="section-title">Mes badges en image de profil</div>
    <p class="muted" style="font-size:12.5px;margin:-4px 0 8px">Chaque badge gagné peut devenir ton image de profil.</p>
    <div class="cz-grid avatars">${c.map(n).join("")}</div>`:""}`),i("#btn-back").onclick=()=>z("profil"),i("#sheet-body").querySelectorAll(".cz:not(.locked)").forEach(r=>r.onclick=async()=>{const d=[...i("#sheet-body").querySelectorAll(`.cz[data-kind="${r.dataset.kind}"]`)],b=d.find(g=>g.classList.contains("on"));if(b===r)return;d.forEach(g=>g.classList.toggle("on",g===r));const p=await y.setCustomization(
r.dataset.kind,r.dataset.code).catch(g=>({ok:!1,message:g.message}));if(!p?.ok){d.forEach(g=>g.classList.toggle("on",g===b)),E(p?.message||"Impossible pour le moment.");return}await be()})}const es=e=>/^[ao]/.test(e)?`d'${e}`:`de ${e}`,$n=e=>new Date(e).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});async function ts(e,t){await q.load(),P("public",'<div class="spinner"></div>');const s=await y.
publicProfile(e).catch(()=>null);if(!s){E("Profil introuvable."),t();return}P("public",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Profil</h2></div>
    </div>
    <div class="profile-card">
      <div class="profile-head">
        <span class="avatar">${q.avatar(s.avatar)}</span>
        ${q.ribbon(s.banner,s.pseudo)}
        <div class="lvl">Niveau ${s.level} · ${f(s.level_name)}</div>
        <div class="since">Membre depuis ${$n(s.member_since)}</div>
      </div>
      <div class="stats">
        <div><strong>${s.points}</strong><span>points</span></div>
        <div><strong>${s.reports_total}</strong><span>signalements</span></div>
        <div><strong>${s.restos_total}</strong><span>restos</span></div>
      </div>
      ${s.founder?kn():""}${_n(s.champions)}
    </div>
    <div class="section-title">Badges (${s.badges.length})</div>
    ${s.badges.length?`<div class="pub-badges">${s.badges.map(n=>`<span class="pub-badge">${ss(n.code)} ${f(n.name)}</span>`).join("")}</div>`:'<p class="muted">Pas encore de badge.</p>'}`),i("#btn-back").onclick=t}function kn(){return`<div class="champs"><div class="champ"><span class="cup">👑</span><div><strong>Fondateur</strong> de Y'a du peuple ?<small>Hors classement</small></div></div></div>`}
function _n(e){if(!e||!e.length)return"";const t=s=>new Date(`${s}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return`<div class="champs">${e.slice(0,6).map(s=>`<div class="champ"><span class="cup">🏙️</span><div>Champion de <strong>${f(s.city)}</strong><small>${t(s.month)}</small></div></div>`).join("")}${e.length>6?`<div class="champ-more">+ ${e.length-6} autre${e.length-
6>1?"s":""}</div>`:""}</div>`}const xn=[["Fondateur","Fondateur"],["Spécial","Spécial"],["Classement","Classement du mois"],["Volume","Signalements"],["Variété","Exploration"],["Parrainage","Parrainage"],["Moments","Moments"],["Fiabilité","Fiabilité"]],co={v1:"📍",v10:"🖐️",v50:"🔟",v100:"🥉",v250:"🥈",v500:"🥇",drive10:"🚗",explorer:"🧭",explorer10:"🍽️",explorer15:"🗺\
️",explorer20:"🛣️",resto20:"👨‍🍳",explorer30:"✈️",tour_zone:"🗺️",tour_zone6:"✈️",tour_zone10:"🌍",testeur:"🚀",ref1:"🤝",ref10:"📣",ref30:"👑",coup_de_feu:"🛡️",regulier:"📅",regulier8:"📅",regulier12:"📅",fiable:"⚡",oeil_lynx:"🦉",podium1:"🥇",podium2:"🥈",podium3:"🥉"},Sn=new Set(["fondateur","v1","v10","v50","v100","v250","v500","drive10",
"explorer","explorer10","explorer15","explorer20","resto20","explorer30","tour_zone","tour_zone6","tour_zone10","testeur","ref1","ref10","ref30","coup_de_feu","regulier","regulier8","regulier12","fiable","oeil_lynx","podium1","podium2","podium3"]),uo=new Set,ss=e=>Sn.has(e)?`<img src="icons/badges/${e}.${uo.has(e)?"svg":"webp"}?v=321" alt="" class="badge-img">`:`<span class="badge-emoji">${co[e]||
"🏅"}</span>`;function Ln(e=[]){if(!e.length)return'<p class="muted">Aucun badge pour le moment.</p>';const t=r=>{const d=r.current_value==null,b=r.is_active&&r.target_value&&!d?Math.round(r.current_value/r.target_value*100):0,p=r.is_active?r.earned?"✅":d?"Attribué le 1er du mois":`${r.current_value} / ${r.target_value}`:"Bientôt disponible";return`<li class="${r.is_active?"":"locked"}">
      <span class="badge-art ${r.earned?"on":""}">${ss(r.code)}${r.is_active?"":'<span class="badge-lock">🔒</span>'}</span>
      <div class="grow"><div class="t">${f(r.name)}</div><div class="s">${f(r.description)} · ${p}</div>
      ${r.is_active&&!r.earned&&!d?`<div class="mini-progress"><div style="width:${b}%"></div></div>`:""}</div>
    </li>`},s=xn.map(([r])=>r),n=[...xn,...[...new Set(e.map(r=>r.family))].filter(r=>!s.includes(r)).map(r=>[r,r])],a=e.filter(r=>r.is_active),o=e.filter(r=>!r.is_active);let c='<div class="badge-rule rule-grid"><span>🏅</span><span>+1 point par badge</span><span>🎉</span><span>+10 points par catégorie complète</span></div>';for(const[r,d]of n){const b=a.filter(g=>g.family===r).sort((g,m)=>m.
earned-g.earned);if(!b.length)continue;const p=b.filter(g=>g.earned).length;c+=`<div class="badge-fam"><span>${f(d)}</span><small>${p===b.length?r==="Spécial"?"✅ ":"✅ +10 pts · ":""}${p}/${b.length}</small></div><ul class="list">${b.map(t).join("")}</ul>`}return o.length&&(c+=`<div class="badge-fam muted-fam"><span>Bientôt disponibles</span></div><ul class="list">${o.map(t).join("")}</ul>`),
c}const po={parrain:"Ton parrain",filleul:"Ton filleul",ami:"Filleul de ton parrain"};async function Tn(e,t=null,s="month"){const n=new Intl.DateTimeFormat("fr-FR",{month:"long",timeZone:"Europe/Paris"}).format(new Date);e.innerHTML=`
    <div class="tabs lb-tabs">
      <button data-scope="month" class="${s==="month"?"on":""}">Ce mois-ci</button>
      <button data-scope="all" class="${s==="all"?"on":""}">Depuis le début</button>
      <button data-scope="friends" class="${s==="friends"?"on":""}">Amis</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin:2px 0 8px">${s==="month"?`Points gagnés en ${n}. Le classement repart de zéro le 1er de chaque mois.`:s==="friends"?`Toi, ton parrain, tes filleuls et les autres filleuls de ton parrain · points ${es(n)}.`:"Tous les points gagnés depuis l'inscription."}</p>
    <div id="lb-prize"${s==="friends"?" hidden":""}><div class="prize prize-soon"><span class="prize-ico">🎁</span><div><div class="prize-t">Des récompenses arrivent bientôt</div>
      <div class="prize-s">Les meilleurs du classement gagneront des cadeaux offerts par nos restos partenaires. Tes points comptent déjà : continue à signaler !</div></div></div></div>
    <div id="lb-podium"></div>
    <div id="lb-list"><div class="spinner"></div></div>`;const a=d=>{const b=document.querySelector("#lb-podium");if(!b||!d?.length)return;const g=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][Number(String(d[0].mois||"").slice(5,7))-1]||"le mois dernier",m=[d[1],d[0],d[2]].filter(Boolean);b.innerHTML=`<div class="podium"><div cla\
ss="podium-t">🏆 Podium ${es(g)}</div><div class="podium-row">${m.map(u=>`
      <button type="button" class="pod pod-${u.rang}" data-pseudo="${f(u.pseudo)}">
        <span class="pod-medal">${["🥇","🥈","🥉"][u.rang-1]}</span>
        <span class="lb-av pod-av">${q.avatar(u.avatar)}</span>
        <span class="pod-name">${f(u.pseudo)}</span><span class="pod-pts">${u.points} pts</span>
        <span class="pod-step">${u.rang}</span></button>`).join("")}</div></div>`,b.querySelectorAll(".pod").forEach(u=>u.onclick=()=>ts(u.dataset.pseudo,()=>z("classement")))};s==="month"&&(C.podium&&a(C.podium),y.lastMonthPodium().then(d=>{JSON.stringify(d)!==JSON.stringify(C.podium)&&(C.podium=d,a(d))}).catch(()=>{})),s==="month"&&y.monthlyPrize().then(d=>{const b=document.querySelector("#lb-pr\
ize");if(!d||!b)return;const p=d.establishment_id?l.establishments.get(d.establishment_id):null;b.innerHTML=`<div class="prize"><span class="prize-ico">🏆</span><div><div class="prize-t">Lot du mois : ${f(d.title)}</div>
      <div class="prize-s">Pour ${d.winners>1?`les ${d.winners} premiers`:"le n°1"} du classement ${es(n)}${d.sponsor_name?`, offert par <strong>${f(d.sponsor_name)}</strong>`:""}${p?' · <button type="button" class="link-btn" id="prize-resto">voir le resto</button>':""}</div></div></div>`;const g=document.querySelector("#prize-resto");g&&(g.onclick=()=>{M(),N(p.id)})}).catch(()=>{}),e.querySelectorAll(
"[data-scope]").forEach(d=>d.onclick=()=>Tn(e,null,d.dataset.scope));const o=d=>{if(!i("#lb-list"))return;i("#lb-list").innerHTML=d.length?`<ul class="list">${d.map(u=>`
    <li class="${u.is_me?"me-row":""} lb-row" data-pseudo="${f(u.pseudo)}" role="button" tabindex="0">
    <span class="rank">${u.rang<=3?["🥇","🥈","🥉"][u.rang-1]:u.rang}</span>
    <span class="lb-av">${q.avatar(u.avatar)}</span>
    <div class="grow"><div class="t">${f(u.pseudo)}${u.is_me?" (moi)":""}</div>${u.relation&&!u.is_me?`<div class="s">${po[u.relation]||""}</div>`:""}</div><strong>${u.points} pts</strong></li>`).join("")}</ul>`:`<p class="muted">Personne n'a encore gagné de points sur cette période. À toi de jouer !</p>`,s==="friends"&&d.length<=1&&i("#lb-list").insertAdjacentHTML("beforeend",`
    <div class="set-card lb-invite">
      <div class="set-block"><span class="set-big">🤝</span><div class="grow"><div class="t">Invite tes amis pour jouer ensemble</div><div class="s">Ils s'inscrivent avec ton lien : vous gagnez des points tous les deux et vous vous retrouvez ici.</div></div></div>
      <button type="button" class="btn btn-primary" id="lb-invite-btn">Inviter un ami</button>
    </div>`);const b=i("#lb-invite-btn");b&&(b.onclick=()=>Be());const p=d.find(u=>u.is_me),g=u=>u===1?"1er":`${Number(u).toLocaleString("fr-FR")}e`,m=u=>{if(u.rang===1)return" · tu es en tête 🔥";const h=d.find(x=>x.rang===u.rang-1);if(!h)return"";const v=Number(h.points)-Number(u.points)+1;return` · encore ${v} pt${v>1?"s":""} pour passer ${g(u.rang-1)}`};l.user&&l.profile?.is_admin?Ys('<sp\
an class="lb-av lb-crown">👑</span><div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement : tu organises les lots</div></div>'):l.user&&Ys(p?`<span class="lb-av">${q.avatar(p.avatar)}</span><div class="grow"><div class="t">${f(p.pseudo)}</div><div class="s">${p.points} pts${m(p)}</div></div><span class="lb-me-rank">${g(p.rang)}</span>`:'<div class="grow"><div class="t">Pa\
s encore classé</div><div class="s">Fais un signalement pour entrer dans le classement !</div></div>'),i("#lb-list").querySelectorAll(".lb-row").forEach(u=>u.onclick=()=>ts(u.dataset.pseudo,()=>z("classement")))},c=s+"|"+(t||"");if(s==="friends"&&!l.user){i("#lb-list").innerHTML='<p class="muted">Connecte-toi pour voir le classement de tes amis.</p>';return}(C.rank[c]||!t&&C.rank[s])&&o(C.rank[c]||
C.rank[s]);const r=await(s==="friends"?y.friendsRanking("month"):y.ranking(s,t))||[];JSON.stringify(r)!==JSON.stringify(C.rank[c]||!t&&C.rank[s])&&o(r),C.rank[c]=r,t||(C.rank[s]=r)}async function En(e=!1){const t=e?C.fav:C.fav=await y.myFavorites()||[];return l.favorites=new Set(t.map(s=>s.id)),t.length?`<ul class="list">${t.map(s=>{const n=l.establishments.get(s.id)||s,a=J(ae(n));return`<li data-\
id="${s.id}" style="cursor:pointer">
      <span class="badge-ico" style="background:${a.info.soft}"><span style="width:12px;height:12px;border-radius:50%;background:${a.info.color}"></span></span>
      <div class="grow"><div class="t">${f(s.name)}</div><div class="s">${f(s.city)} · ${f(a.info.label)}</div></div></li>`}).join("")}</ul>`:`<p class="muted">Aucun favori. Touche l'étoile ⭐ sur la fiche d'un restaurant pour l'ajouter.</p>`}function An(e){e.querySelectorAll("li[data-id]").forEach(t=>t.onclick=()=>{N(t.dataset.id)})}function mo(e){const t=e.offer,s=(e.busiest||[]).map(n=>`${n}\
 h`).join(", ");return`
    <div class="partner-card mine">
      <div class="pc-head"><span class="pc-ico">🏪</span><div><div class="pc-title">${f(e.name)}</div><div class="pc-sub">⭐ Partenaire${e.founder?" fondateur":""}</div></div></div>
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
        ${t?`<div class="pc-current"><strong>${f(t.title)}</strong>${t.details?`<br>${f(t.details)}`:""}<br><small>${t.visible?"🟢 Visible en ce moment":"⏸️ En pause : visible seulement quand c'est calme"} · ${Ps(t.ends_at)}</small></div>`:'<div class="pc-current"><small>Aucune offre en cours.</small></div>'}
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
    </div>`}function fo(e=null){return`
    <div class="set-pseudo">
      <span class="set-av">${q.avatar(l.profile?.avatar)||""}</span>
      <div class="grow"><div class="lbl">Ton pseudo</div><div class="val">${f(l.profile?.pseudo||"")}</div></div>
      <button type="button" class="set-edit" id="btn-pseudo">✏️ Modifier</button>
    </div>

    ${Nt()?`<div class="set-card">
      <div class="set-block"><span class="set-big">📲</span><div class="grow"><div class="t">Raccourci sur ton téléphone</div><div class="s">Une icône sur ton écran d'accueil pour ouvrir la carte en un clic.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-install">Ajouter le raccourci</button>
    </div>`:""}
    ${To()}
    <div class="set-card">
      <div class="set-block"><span class="set-big">💬</span><div class="grow"><div class="t">Ton avis compte</div><div class="s">L'appli est en test : une idée, un bug ? Dis-le-nous.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-feedback">Donner mon avis</button>
    </div>

<div class="set-resto">
    ${e?mo(e):`<details class="partner-card pc-fold">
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
      <a class="btn btn-primary" href="mailto:${Qn}?subject=Partenariat%20Y'a%20du%20peuple">✉️ Nous contacter</a>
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
  `}function bo(e,t=null){i("#btn-pseudo",e).onclick=()=>vo();const s=i("#btn-install");s&&(s.onclick=Vt);const n=i("#btn-feedback");n&&(n.onclick=()=>Pa()),Mo(e);const a=i("#offer-form",e);if(a){const c=async d=>{const b=await y.setPartnerOffer(d).catch(p=>({ok:!1,message:p.message}));E(b?.message||"Impossible pour le moment."),b?.ok&&(await Fs(),se(),ne(),z("reglages"))};a.onsubmit=d=>{d.preventDefault();
const b=new FormData(a);c({title:String(b.get("title")||""),details:String(b.get("details")||""),hours:Number(b.get("hours")),onlyWhenCalm:b.get("calm")==="on"})};const r=i("#offer-clear",e);r&&(r.onclick=()=>c({title:""}))}const o=i("#btn-founder",e);o&&(o.onclick=()=>ts("Fondateur",()=>z("reglages"))),i("#btn-export",e).onclick=async()=>{try{const c=await y.exportMyData(),r=new Blob([JSON.stringify(
c,null,2)],{type:"application/json"}),d=document.createElement("a");d.href=URL.createObjectURL(r),d.download="yadupeuple-mes-donnees.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(d.href),2e3),E("Fichier téléchargé")}catch(c){E(c.message||"Téléchargement impossible.")}},i("#btn-logout",e).onclick=async()=>{await y.signOut(),M(),E("Déconnecté"),Cn()},
i("#btn-delete",e).onclick=()=>{i("#delete-box").innerHTML=`<div class="error-box" style="margin-top:10px">Supprimer définitivement ton compte, tes points et tes badges ? Tes signalements restent, de façon anonyme.</div>
      <button class="btn btn-danger" id="btn-delete-yes">Oui, supprimer définitivement</button>`,i("#btn-delete-yes").onclick=async()=>{(await y.deleteMyAccount().catch(()=>null))?.ok?(await y.signOut(),M(),E("Compte supprimé")):E("Suppression impossible pour le moment.")}}}function vo(){P("pseudo",`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Mon pseudo</h2><div class="sub">C'est le nom affiché dans le classement.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <form id="pseudo-form">
      <input class="select" style="width:100%;font-size:17px" name="pseudo" value="${f(l.profile?.pseudo||"")}" minlength="3" maxlength="20" autocomplete="off">
      <p class="muted" style="font-size:12.5px;margin:6px 0 12px">De 3 à 20 caractères.</p>
      <button class="btn btn-primary">Enregistrer</button>
    </form>`),i("#btn-close").onclick=M,i("#btn-back").onclick=()=>z("reglages"),setTimeout(()=>i("#pseudo-form input")?.focus(),80),i("#pseudo-form").onsubmit=async e=>{e.preventDefault();const t=String(new FormData(e.target).get("pseudo")||"").trim();if(t===l.profile?.pseudo){z("reglages");return}const s=await y.changePseudo(t).catch(n=>n.message);s==="ok"?(E("Pseudo modifié ✅"),z("reglages")):
E(s==="Pseudo deja pris"?"Ce pseudo est déjà pris.":s==="Le pseudo doit faire 3 a 20 caracteres"?"Le pseudo doit faire de 3 à 20 caractères.":s)}}function go(){let e=[];try{e=JSON.parse(localStorage.getItem("ydp_perf")||"[]")}catch{}if(!e.length)return`<p class="muted" style="margin:0 0 8px">Rien encore : ouvre l'appli quelques fois puis reviens ici.</p>`;const t={user:"compte",style:"carte",est:"\
restos",gps:"GPS",fly:"plongée",cards:"liste",idle:"tuiles",statuts:"statuts"},s=n=>(n/1e3).toFixed(1).replace(".",",");return`<p class="muted" style="margin:0 0 8px">Secondes depuis l'ouverture. Tuiles = carte entièrement dessinée.</p>`+e.map(n=>{const a=new Date(n.d).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),o=Object.entries(n.t).sort((r,d)=>r[1]-
d[1]).map(([r,d])=>`${t[r]||r} ${s(d)}`).join(" · "),c=[n.sw?"cache carte":"sans cache carte",n.cached?"restos en cache":"restos réseau",n.welcome?"accueil":"",n.demo?"démo":"",n.net].filter(Boolean).join(", ");return`<div style="margin:0 0 10px;font-size:13px;line-height:1.4"><b>${a}</b> <span class="muted">(${c})</span><br>${o}</div>`}).join("")}function Mn(){const e=de();P("testtools",`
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
    ${go()}
    <div class="section-title">Affiches</div>
    <div class="set-list"><a class="set-row" href="affiche.html" target="_blank" rel="noopener"><span class="set-ico">🖨️</span><span class="grow">Affiches QR code des restaurants</span><span class="set-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></a></div>`),i("#btn-close").onclick=M,i("#btn-back").onclick=()=>z(),i("#btn-dashboard").onclick=()=>ut(),
i("#btn-wheel").onclick=()=>Jn(),i("#test-form").onsubmit=t=>{t.preventDefault();const s=String(new FormData(t.target).get("pos")||"").trim();if(!s)_.set("ydp_test_pos",null),E("Position de test désactivée");else{const[n,a]=s.split(",").map(o=>Number(o.trim()));if(!Number.isFinite(n)||!Number.isFinite(a)||Math.abs(n)>90||Math.abs(a)>180){E("Format attendu : 49.3581, 6.1378");return}_.set("ydp_te\
st_pos",`${n},${a}`),E("Position de test enregistrée")}Re(),ne()}}async function ut(){const e=u=>`
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${F.back}</button>
      <div class="grow"><h2>Tableau de bord</h2><div class="sub">${u}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>`,t=()=>{i("#btn-close").onclick=M,i("#btn-back").onclick=()=>Mn()};P("dashboard",`${e("Chargement…")}<div class="adm-loading">⏳</div>`),t();let s;try{s=await y.adminDashboard()}catch(u){if(l.sheetView!=="dashboard")return;P("dashboard",`${e("")}<div class="error-box">${f(u.message)}</div>`),t();return}if(l.sheetView!=="dashboard")return;if(!s?.ok){P("dashboard",`${e("")}<div class="\
error-box">${f(s?.message||"Indisponible.")}</div>`),t();return}const n=s.accounts,a=s.reports,o=u=>Number(u||0).toLocaleString("fr-FR"),c=(u,h)=>u?`<em>+${o(u)} ${h}</em>`:`<em class="zero">0 ${h}</em>`,r=u=>new Date(u).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),d=(u,h)=>{const v=Math.max(1,...s.days.map(k=>k[u])),x=s.days.length-
1;return`<div class="section-title">${h}</div>
      <div class="adm-chart">${s.days.map((k,S)=>`<div class="adm-bar${S===x?" today":""}" style="height:${Math.round(100*k[u]/v)}%" title="${k.day} : ${k[u]}">${k[u]&&k[u]===v?`<b>${k[u]}</b>`:""}</div>`).join("")}</div>
      <div class="adm-axis"><span>il y a 3 semaines</span><span>aujourd'hui</span></div>`},b=(a.salle_21d||0)+(a.drive_21d||0),p=b?Math.round(100*a.salle_21d/b):50,g=(u,h)=>u.length?u.map(h).join(""):`<p class="muted">Rien pour l'instant.</p>`,m=(()=>{const u=s.goals;if(!u)return"";const h=u.retention||{},v=h.cohort||0,x=h.active_7d||0,k=u.target_pct||33,S=v?Math.round(100*x/v):null,R=v?x===0?`Auc\
un des ${o(v)} compte${v>1?"s":""} de 15 jours et plus n'a signalé ces 7 derniers jours.`:`${o(x)} compte${x>1?"s":""} sur ${o(v)} ${x>1?"ont":"a"} signalé ces 7 derniers jours (comptes de 15 jours et plus).`:"Aucun compte de 15 jours ou plus pour l'instant : revenez dans quelques jours.",w=u.lunch||[],T=u.lunch_target||15,j=w.length-1,A=w.length>1?w[j-1]:null,D=Math.max(T,...w.map(H=>H.midi)),Te=w.
slice(Math.max(0,j-7),j),Je=Te.length?Math.round(10*Te.reduce((H,le)=>H+le.soir,0)/Te.length)/10:0,Ze=(H,le)=>le?H?" ok":" ko":"";return`<div class="section-title">🎯 Objectifs</div>
      <div class="adm-goal${Ze(S!==null&&S>=k,S!==null)}">
        <div class="adm-goal-top"><strong>${S===null?"—":`${S} %`}</strong><span>Fidélité</span></div>
        <p>${R}</p>
        <small>Objectif : au moins 1 sur 3 (${k} %)${v?` · ${o(h.reported_ever)} ${h.reported_ever>1?"ont":"a"} déjà signalé au moins une fois`:""} · ton compte n'est pas compté</small>
      </div>
      <div class="adm-goal${Ze(A&&A.midi>=T,!!A)}">
        <div class="adm-goal-top"><strong>${A?o(A.midi):"—"}</strong><span>Direct à midi, hier</span></div>
        <p>Restos de la zone ${f(u.zone||"")} qui ont reçu un signalement entre 12 h et 14 h.</p>
        <div class="adm-chart adm-chart-goal"><div class="adm-target" style="bottom:${(78*T/D).toFixed(1)}px"><span>${T}</span></div>${w.map((H,le)=>`<div class="adm-bar${le===j?" today":""}" style="height:${Math.round(100*H.midi/D)}%" title="${H.day} : ${H.midi}">${H.midi&&H.midi===Math.max(...w.map(Ye=>Ye.midi))?`<b>${H.midi}</b>`:""}</div>`).join("")}</div>
        <div class="adm-axis"><span>il y a 2 semaines</span><span>aujourd'hui</span></div>
        <small>Objectif : ${T} restos chaque midi · le soir (19 h-21 h) : ${String(Je).replace(".",",")} resto${Je>1?"s":""} en moyenne sur 7 jours</small>
      </div>`})();P("dashboard",`${e(`Mis à jour à ${new Date(s.generated_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"})}`)}
    <div class="adm-kpis">
      <div class="adm-kpi"><strong>${o(n.total)}</strong><span>comptes</span>${c(n.today,"aujourd'hui")}</div>
      <div class="adm-kpi"><strong>${o(n.active_7d)}</strong><span>actifs sur 7 jours</span><em class="zero">${o(n.with_report)} ${n.with_report>1?"ont":"a"} déjà signalé</em></div>
      <div class="adm-kpi"><strong>${o(a.total)}</strong><span>signalements</span>${c(a.today,"aujourd'hui")}</div>
      <div class="adm-kpi" id="adm-goto-fb" role="button" tabindex="0" style="cursor:pointer"><strong>${o(s.feedback.total)}</strong><span>avis reçus ›</span>${s.feedback.to_answer?`<em>${o(s.feedback.to_answer)} sans réponse</em>`:c(s.feedback.week,"sur 7 jours")}</div>
    </div>
    ${m}
    <div class="section-title">📍 Restos signalés aujourd'hui${(s.today_restos||[]).length?` (${(s.today_restos||[]).length})`:""}</div>
    ${(s.today_restos||[]).length?s.today_restos.map(u=>`<div class="adm-row adm-resto"><span><i style="background:${{calme:"#22C55E",modere:"#EAB308",frequente:"#F97316",tres_frequente:"#EF4444"}[u.last_level]||"#9CA3AF"}"></i>${f(u.name)}<small>${f(u.city||"")} · dernier à ${new Date(u.last_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit"}).replace(":"," \
h ")}</small></span><b>${o(u.n)} <em>(Drive ${o(u.drive)})</em></b></div>`).join(""):`<div class="adm-row"><span>Aucun signalement pour l'instant aujourd'hui.</span></div>`}
    ${d("reports","📍 Signalements par jour")}
    ${d("signups","🙋 Nouveaux comptes par jour")}
    <div class="section-title">Salle ou drive (3 semaines)</div>
    <div class="adm-split"><div style="width:${p}%;background:#14B8A6"></div><div style="width:${100-p}%;background:#0B1F3A"></div></div>
    <div class="adm-axis"><span>🪑 Salle ${o(a.salle_21d)}</span><span>🚗 Drive ${o(a.drive_21d)}</span></div>
    <div class="section-title">🏙️ Villes (3 semaines)</div>
    ${g(s.cities,u=>`<div class="adm-row"><span>${f(u.city)}</span><b>${o(u.n)}</b></div>`)}
    <div class="section-title">🏅 Les plus actifs (3 semaines)</div>
    ${g(s.top,(u,h)=>`<div class="adm-row"><span>${h+1}. ${f(u.pseudo)}</span><b>${o(u.n)}</b></div>`)}
    <div class="section-title" id="adm-fb-title">💬 Derniers avis${s.feedback.to_answer?` (${o(s.feedback.to_answer)} sans réponse)`:""}</div>
    ${g(s.feedback.last,u=>`<div class="adm-fb"><small>${f(u.pseudo)} · ${r(u.created_at)}${u.context?` · ${f(u.context)}`:""}</small>${f(u.message)}
      ${u.reply?`<div class="adm-reply"><small>Ta réponse · ${r(u.replied_at)} · ${u.reply_read_at?"lue ✓":"pas encore lue"}</small>${f(u.reply)}</div>`:""}
      ${u.can_reply?`<button type="button" class="adm-answer" data-fb="${u.id}">${u.reply?"Modifier ma réponse":"Répondre"}</button>`:u.can_reply===!1?'<small class="adm-noreply">Envoyé sans compte : pas de réponse possible.</small>':""}</div>`)}
    <div class="section-title">⚠️ Erreurs de l'appli (24 h)</div>
    <p class="muted" style="margin:0 0 6px">${s.errors.rows_24h?`${o(s.errors.rows_24h)} erreur${s.errors.rows_24h>1?"s différentes":""}, ${o(s.errors.hits_24h)} fois en tout.`:"Aucune erreur ces dernières 24 h ✅"}</p>
    ${s.errors.rows_24h?g(s.errors.last,u=>`<div class="adm-fb"><small>${r(u.created_at)} · ${f(u.screen||"?")} · v${f(u.app_version||"?")} · ×${o(u.hits)}</small>${f(u.message)}</div>`):""}
    <div class="section-title">En plus</div>
    <div class="adm-row"><span>🚀 Badges Pionnier donnés</span><b>${o(n.testeur_badges)} / 100</b></div>
    <div class="adm-row"><span>🤝 Comptes venus par parrainage</span><b>${o(n.referred)}</b></div>
    <div class="adm-row"><span>🔔 Comptes avec les alertes activées</span><b>${o(n.push_users)}</b></div>
    <div class="adm-row"><span>🔔 Alertes « c'est calme » envoyées (7 jours)</span><b>${o(s.push.sent_7d)}</b></div>
    <div class="adm-row"><span>⭐ Favoris enregistrés</span><b>${o(n.favorites)}</b></div>
    <button class="btn btn-ghost" id="btn-dash-refresh" style="margin-top:14px">🔄 Actualiser</button>`),t(),i("#adm-goto-fb").onclick=()=>i("#adm-fb-title").scrollIntoView({block:"start",behavior:"smooth"}),document.querySelectorAll("#sheet-body .adm-answer").forEach(u=>u.onclick=()=>Ra(s.feedback.last.find(h=>String(h.id)===u.dataset.fb))),i("#btn-dash-refresh").onclick=()=>ut()}function ho(){
let e=_.get("ydp_device");if(!e||!/^[A-Za-z0-9_-]{16,64}$/.test(e)){const t=new Uint8Array(16);crypto.getRandomValues(t),e=Array.from(t,s=>s.toString(16).padStart(2,"0")).join(""),_.set("ydp_device",e)}return e}async function Fn(e){const t=l.user?.id;if(l.user=e,(!e||e.id!==t)&&(C.badges=null,C.rank={},C.podium=null,C.fav=null),i("#btn-account").classList.toggle("logged",!!e),e&&e.id!==t){const s=!i(
"#welcome").hidden;if(i("#welcome").hidden=!0,ot&&$e(!1),s&&as(),_.set("ydp_seen_welcome","1"),_.get("ydp_known_account")||(_.set("ydp_known_account","1"),Date.now()-new Date(e.created_at||0).getTime()<10*6e4&&V("compte-cree")),y.registerDevice(ho()),setTimeout(Eo,4e3),setTimeout(()=>{q.load().catch(()=>{}),yn()},2500),Ht=0,setTimeout(Xs,3e3),await Promise.all([be(),oo()]),Ne&&l.profile&&l.profile.
pseudo!==Ne&&E(`Pseudo « ${Ne} » déjà pris : tu peux le changer dans Réglages.`,4500),Ne=null,no(),to(l.profile?.pseudo)){setTimeout(so,600);return}if(l.sheetView==="auth"){const n=ct;ct=null,n?n():fe()?fn("compte"):(E(`Bienvenue ${l.profile?.pseudo||""} 👋`),M())}}e||(l.profile=null,l.favorites.clear())}const Pn=["Venu pour manger, pas pour poireauter.","Le parking, c'est pas un camping.",
"J'ai une pause déjeuner, pas un congé sabbatique.","Pas venu pour camper au drive.","Pas besoin de poser un RTT pour un burger."],yo=()=>document.documentElement.classList.toggle("on-welcome",!i("#welcome").hidden);new MutationObserver(yo).observe(i("#welcome"),{attributes:!0,attributeFilter:["hidden"]});function Cn(){const e=i("#welcome");e.hidden=!1,Ss(e),_.get(ie)&&!document.querySelector(".\
invite-note")&&i(".welcome-actions").insertAdjacentHTML("beforebegin",`<p class="invite-note">🎉 Un ami t'a invité : crée ton compte, ton 1er signalement vous rapporte des points à tous les deux.</p>`);let t=0;const s=i("#slogan"),n=setInterval(()=>{if(e.hidden){clearInterval(n);return}s.style.opacity=0,setTimeout(()=>{t=(t+1)%Pn.length,s.textContent=Pn[t],s.style.opacity=1},350)},3500),a=d=>{
ra(e,d?.currentTarget),_.set("ydp_seen_welcome","1"),V("sans-compte"),as()},o=()=>{$e(!0),Q()};i("#welcome-skip").onclick=a,e.querySelectorAll("[data-go]").forEach(d=>{d.onclick=d.dataset.go==="carte"?a:o}),_.get("ydp_known_account")&&e.querySelectorAll("#welcome-login, [data-go=compte]").forEach(d=>{d.textContent="Me connecter"}),(_.get("ydp_known_account")||_.get(ie))&&(i("#welcome-login").className=
"btn btn-primary",i("#welcome-skip").className="btn btn-ghost-light",i("#welcome-skip").before(i("#welcome-login"))),i("#welcome-login").onclick=o;const c=i("#welcome-have");c&&(c.hidden=!!_.get("ydp_known_account"),c.onclick=()=>{$e(!0),Q("",null,"login")});const r=new URLSearchParams(location.search);r.has("inscription")?($e(!0),Q("",null,"signup")):r.has("connexion")&&($e(!0),Q("",null,"login"))}
function Ve(){te("cards"),setTimeout(As,2500),Qe=!1,qs(),document.body.classList.remove("intro"),ne(),setTimeout(Dn,900),It()&&setTimeout(_o,900)}const jn=[{icon:"🗺️",title:"Les couleurs",html:`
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
    <p class="tuto-small" data-nologin>La carte se consulte sans compte. Un compte gratuit sert à signaler.</p>`}],wo={icon:"📍",title:"Autorise ta position",html:`
    <p>Elle montre les fast-foods autour de toi et vérifie que tu es sur place quand tu signales.</p>
    <p><b>Sans elle, tu ne peux pas signaler.</b></p>
    <p class="tuto-small">Elle n'est jamais affichée aux autres.</p>`,gps:!0};async function Rn(){try{return(await navigator.permissions.query({name:"geolocation"})).state}catch{return"prompt"}}let ns=!1;async function Dn(){const e=()=>_.get("ydp_tuto")||l.sheetView||document.querySelector(".badge-pop, .tuto-pop");if(ns||e())return;ns=!0;const t=I()?"granted":navigator.geolocation?await Rn():"den\
ied";if(ns=!1,e())return;_.set("ydp_tuto","1");const s=i("#zone-pick");s&&(s.hidden=!0);const n=t==="prompt"?[...jn,wo]:jn;let a=0;const o=document.createElement("div");o.className="badge-pop tuto-pop";const c=()=>{const b=n[a];o.innerHTML=`
      <div class="bp-card tuto-card" role="dialog" aria-label="Comment ça marche">
        <button type="button" class="tuto-skip">${b.gps?"Plus tard":"Passer"}</button>
        <div class="tuto-icon">${b.icon}</div>
        <div class="bp-name">${b.title}</div>
        <div class="tuto-body">${b.html}</div>
        <div class="tuto-dots">${n.map((p,g)=>`<i class="${g===a?"on":""}"></i>`).join("")}</div>
        <button type="button" class="btn btn-primary bp-btn tuto-next">${b.gps?"Autoriser ma position":a<n.length-1?"Suivant":"C'est parti !"}</button>
      </div>`,l.user&&o.querySelector("[data-nologin]")?.remove(),i(".tuto-next",o).onclick=()=>{b.gps?(d(),re(!0)):a<n.length-1?(a++,c()):(d(),r())},i(".tuto-skip",o).onclick=()=>{d(),b.gps||t!=="prompt"?r():re(!0)}},r=()=>{t==="granted"?Se():t==="denied"?Un():!I()&&!Xe()&&Lt()},d=()=>{o.classList.remove("show"),o.classList.add("hide"),setTimeout(()=>o.remove(),260)};c(),document.body.appendChild(
o),requestAnimationFrame(()=>o.classList.add("show"))}const $o={center:[4.2,46.2],zoom:4.8};let W=!1;function qn(e){const t=111320*Math.cos(e.lat*Math.PI/180),s=[];for(const c of l.establishments.values()){const r=(c.lng-e.lng)*t,d=(c.lat-e.lat)*111320;s.push(r*r+d*d)}if(!s.length)return 13.5;s.sort((c,r)=>c-r);const n=Math.sqrt(s[Math.min(2,s.length-1)])*1.15,a=Math.max(120,Math.min(innerWidth,innerHeight-
280)/2),o=Math.log2(78271.5*Math.cos(e.lat*Math.PI/180)*a/Math.max(n,1));return Math.max(10.5,Math.min(13.5,o))}function as(){if(W)return;W=!0,_.get("ydp_tuto")&&Se();const e=()=>{const a=!ft;Le(),setTimeout(t,a?380:0)},t=()=>{let a=0;const o=Date.now(),c=setInterval(()=>{a=!$.isMoving()&&$.getZoom()>=8&&Date.now()-o>800?a+1:0,(a>=2||Date.now()-o>7e3)&&(clearInterval(c),Ve())},200),r=I();if(te("fl\
y"),Qe=!0,Ce=!0,r)Ue=!1,$.flyTo({center:[r.lng,r.lat],zoom:qn(r),duration:$.getZoom()>8?1300:1900,curve:1.42,essential:!0});else if(l.establishments.size){const d=Xe();d?$.flyTo({center:[d.lng,d.lat],zoom:d.zoom,duration:1800,curve:1.42,essential:!0}):($.fitBounds(va,{padding:{top:80,bottom:190,left:20,right:20},duration:1600}),_.get("ydp_tuto")&&setTimeout(Lt,1800),setTimeout(Ve,1800))}else Ve()},
s=()=>l.establishments.size>0;if(I()&&s()){e();return}!s()&&ft&&E("Chargement des fast-foods…",4e3);const n=a=>{const o=Date.now(),c=setInterval(()=>{const r=Date.now()-o;(I()||r>a)&&(s()||r>2e4)&&(clearInterval(c),e())},150)};navigator.permissions?.query?navigator.permissions.query({name:"geolocation"}).then(a=>n(a.state==="granted"?3500:900)).catch(()=>n(900)):n(900)}let Ue=!0,os=null;function is(e){
l.gps={lat:e.coords.latitude,lng:e.coords.longitude,accuracy:e.coords.accuracy,t:Date.now()}}function Se(e=!1){if(navigator.geolocation){if(os!==null){if(!e)return;navigator.geolocation.clearWatch(os)}navigator.geolocation.getCurrentPosition(t=>{l.gps||(is(t),te("gps"),nt(l.gps.lat,l.gps.lng),Re())},()=>{},{enableHighAccuracy:!1,maximumAge:6e5,timeout:4e3}),os=navigator.geolocation.watchPosition(t=>{
const s=!l.gps;is(t),lt&&lt(),s&&nt(l.gps.lat,l.gps.lng),Re(),zn(),Ue&&l.sheetView==="detail"&&l.selectedId&&G(l.selectedId),Ue&&!de()&&W&&(Ue=!1,$.flyTo({center:[l.gps.lng,l.gps.lat],zoom:13}))},()=>{},{enableHighAccuracy:!0,maximumAge:1e3,timeout:2e4})}}const ko=100,rs=()=>new Date().toLocaleDateString("fr-CA",{timeZone:"Europe/Paris"});let In=0;function zn(){if(!W||l.sheetView||document.querySelector(
"#nudge, .tuto-pop, .badge-pop"))return;const e=I();if(!e||e.accuracy&&e.accuracy>80||_.get("ydp_nudge_day")===rs()||je||Date.now()-In<1e4)return;In=Date.now();let t=null;const s=.002,n=.003;if(l.establishments.forEach(c=>{if(Math.abs(c.lat-e.lat)>s||Math.abs(c.lng-e.lng)>n)return;const r=he(e.lat,e.lng,c.lat,c.lng);r>ko||t&&r>=t.d||oe(c)?.open===!1&&!it(c)||(t={e:c,d:r})}),!t)return;_.set("ydp_nu\
dge_day",rs());const a=document.createElement("div");a.id="nudge",a.className="nudge",a.innerHTML=`<div class="nudge-t"><b>📍 Tu es chez ${f(t.e.name)}</b><span>Y'a du peuple ?</span></div>
    <button class="btn btn-primary" id="nudge-go">Signaler</button>
    <button class="nudge-x" id="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(a);const o=()=>a.remove();i("#nudge-x").onclick=o,i("#nudge-go").onclick=()=>{o(),Oe(t.e.id)},setTimeout(o,2e4)}setInterval(zn,15e3);function _o(){if(l.sheetView||document.getElementById("nudge"))return;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="\
nudge-t"><b>🕒 Jour de fête</b><span>Horaires à vérifier avant de partir</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i(".nudge-x",e).onclick=()=>e.remove(),setTimeout(()=>e.remove(),12e3)}let ls=!1;const cs=()=>!!document.querySelector("#nudge, .badge-pop, .tuto-pop")||!i("#zone-pick")?.hidden||!_.get("ydp_tuto")&&!ls;let Bn=!1;function xo(){if(Bn||!l.user||B||!W||l.sheetView||document.hidden||!Nt()||cs())return;const e=+_.
get("ydp_short_n")||0;if(e>=3||Date.now()-(+_.get("ydp_short_t")||0)<10*864e5)return;Bn=!0,_.set("ydp_short_n",String(e+1)),_.set("ydp_short_t",String(Date.now()));const t=document.createElement("div");t.id="nudge",t.className="nudge",t.innerHTML=`<div class="nudge-t"><b>📲 Ajoute un raccourci</b><span>Pour retrouver la carte au resto</span></div>
    <button class="btn btn-primary" id="short-go">Ajouter</button>
    <button class="nudge-x" id="short-x" aria-label="Fermer">✕</button>`,document.body.appendChild(t),i("#short-x").onclick=()=>t.remove(),i("#short-go").onclick=()=>{t.remove(),Vt()}}let Hn=!1;function So(){if(Hn||l.user||!W||l.sheetView||B||cs()||Date.now()-(+_.get("ydp_join_x")||0)<3*864e5)return;Hn=!0;const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div cl\
ass="nudge-t"><b>Crée ton compte</b><span>Gratuit, en 10 secondes</span></div>
    <button class="btn btn-primary" id="join-go">C'est parti</button>
    <button class="nudge-x" id="join-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#join-x").onclick=()=>{_.set("ydp_join_x",String(Date.now())),e.remove()},i("#join-go").onclick=()=>{e.remove(),Q("",null,"signup")},V("bandeau-compte")}setTimeout(()=>{const e=()=>{So(),Ao(),xo()};e(),setInterval(e,8e3)},12e3);const pt=()=>"serviceWorker"in navigator&&"PushManager"in window&&
"Notification"in window;function Lo(e){const t="=".repeat((4-e.length%4)%4),s=atob((e+t).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...s].map(n=>n.charCodeAt(0)))}async function mt(){const e=await navigator.serviceWorker.getRegistration();return e?e.pushManager.getSubscription():null}function To(){return l.user?pt()?`<div class="set-card" id="push-card">
    <div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s" id="push-sub">Reçois une notif quand un de tes restos favoris est calme (pas plus de 3 par jour).</div></div></div>
    <button type="button" class="btn btn-primary" id="btn-push" disabled>…</button>
    <button type="button" class="btn btn-ghost" id="btn-push-test" hidden style="margin-top:8px">📳 M'envoyer une notification test</button>
  </div>`:X()&&!tn()?`<div class="set-card"><div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s">Pour les recevoir sur iPhone, ajoute d'abord le raccourci sur ton écran d'accueil.</div></div></div></div>`:"":""}async function On(){const e=await y.pushPublicKey();if(!e)throw new Error("Alertes pas encore disponibles, r\
éessaie plus tard.");const t=await navigator.serviceWorker.ready,s={userVisibleOnly:!0,applicationServerKey:Lo(e)};let n=await t.pushManager.getSubscription();if(!n)try{n=await t.pushManager.subscribe(s)}catch(o){await new Promise(c=>setTimeout(c,1500)),n=await t.pushManager.subscribe(s).catch(()=>{throw o})}const a=await y.savePushSubscription(n.toJSON());if(a&&a.ok===!1)throw new Error("Impossi\
ble d'activer les alertes.");_.set("ydp_push_on","1")}async function Nn(){try{if(await Notification.requestPermission()!=="granted"){E("Notifications refusées");return}await On(),E("Alertes activées 🔔")}catch(e){const t=String(e?.message||"");E(/push service|registration failed|AbortError/i.test(t)||e?.name==="AbortError"?`Ton téléphone n'arrive pas à joindre le service de notifications ${X()?
"d'Apple":"de Google"}. Redémarre-le, puis réessaie.`:t||"Impossible d'activer les alertes.",6e3)}}async function Eo(){try{if(B||!l.user||!pt()||Notification.permission!=="granted")return;(_.get("ydp_push_on")||await mt())&&await On()}catch{}}let Vn=!1;function Ao(){if(Vn||B||!l.user||!W||l.sheetView||cs()||!_.get("ydp_push_on")||!pt()||Notification.permission!=="default"||Date.now()-(+_.get("yd\
p_push_lost_t")||0)<7*864e5)return;Vn=!0,_.set("ydp_push_lost_t",String(Date.now()));const e=document.createElement("div");e.id="nudge",e.className="nudge",e.innerHTML=`<div class="nudge-t"><b>🔕 Tes alertes se sont coupées</b><span>L'autorisation a sauté</span></div>
    <button class="btn btn-primary" id="push-go">Réactiver</button>
    <button class="nudge-x" id="push-x" aria-label="Fermer">✕</button>`,document.body.appendChild(e),i("#push-x").onclick=()=>e.remove(),i("#push-go").onclick=()=>{e.remove(),Nn()}}async function Mo(e){const t=i("#btn-push",e);if(!t)return;const s=i("#push-sub",e),n=async()=>{const o=Notification.permission,c=o==="granted"?await mt().catch(()=>null):null;if(o==="denied"){t.hidden=!0,s.textContent=
"Les notifications sont bloquées pour cette appli : autorise-les dans les réglages du téléphone.";return}t.hidden=!1,t.disabled=!1,t.textContent=c?"Désactiver les alertes":"Activer les alertes",t.className=c?"btn btn-ghost":"btn btn-primary",t.dataset.on=c?"1":"",a&&(a.hidden=!c)},a=i("#btn-push-test",e);a&&(a.onclick=async()=>{a.disabled=!0;const o=a.textContent;a.textContent="Envoi…";try{
const c=await mt().catch(()=>null);c&&await y.savePushSubscription(c.toJSON()).catch(()=>{});const r=await y.pushTest(c?.endpoint);E(r?.message||(r?.ok?"Notification envoyée":"Envoi impossible"),4500)}catch(c){E(c.message||"Envoi impossible")}a.textContent=o,a.disabled=!1}),t.onclick=async()=>{if(t.disabled=!0,t.dataset.on){_.set("ydp_push_on",null);const o=await mt().catch(()=>null);o&&(await y.
deletePushSubscription(o.endpoint).catch(()=>{}),await o.unsubscribe().catch(()=>{})),E("Alertes désactivées")}else await Nn();n()},n()}!B&&"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}));function ds(e){if(fe()){fn("gps");return}const t=navigator.userAgent,s=/iPhone|iPad|iPod/.test(t)||navigator.platform===
"MacIntel"&&navigator.maxTouchPoints>1,n=window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone,a=e==="off",o=a?s?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Active-le, puis descends sur <b>Safari</b> (ou l'appli) › <b>Lorsque l'app est active</b>."]:["Fais glisser le haut de l'écran vers le bas.",
"Active <b>Localisation</b> (ou <b>Position</b>)."]:s?n?["Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.","Choisis <b>Safari</b> (ou « Sites web Safari ») › <b>Lorsque l'app est active</b>.","Reviens ici et touche <b>Réessayer</b>."]:["Dans Safari, touche <b>aA</b> (ou l'icône à gauche de l'adresse) › <b>Réglages du site web\
</b>.","<b>Position</b> › <b>Autoriser</b> (ou « Demander »).","Si ça ne marche pas : Réglages du téléphone › Confidentialité › Service de localisation › Safari › <b>Lorsque l'app est active</b>."]:n?["Appui long sur l'icône <b>Y'a du peuple ?</b> › <b>Infos sur l'appli</b>.","<b>Autorisations</b> › <b>Position</b> › <b>Autoriser</b>.","Reviens ici et touche <b>Réessayer</b\
>."]:["Touche l'icône à gauche de l'adresse (🔒 ou ⚙️) en haut.","<b>Autorisations</b> (ou Paramètres du site) › <b>Position</b> › <b>Autoriser</b>.","Recharge la page."];P("gpshelp",`
    <div class="sheet-head">
      <div class="grow"><h2>${a?"Active la localisation":"Autorise la localisation"}</h2>
        <div class="sub">${a?"La localisation du téléphone est coupée.":"Elle a été refusée : le navigateur ne peut plus la redemander tout seul."}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${F.close}</button>
    </div>
    <ol class="gps-steps">${o.map(c=>`<li>${c}</li>`).join("")}</ol>
    <div class="hint">Ta position sert à trouver les restos proches et à signaler. Elle n'est jamais affichée aux autres.</div>
    <button class="btn btn-primary" id="btn-gps-retry" style="width:100%">Réessayer</button>`),i("#btn-close").onclick=M,i("#btn-gps-retry").onclick=()=>{M(),re()}}function Un(){E("Sans la localisation, tu ne peux pas signaler. Touche ici pour l'activer.",7e3),setTimeout(()=>{!Xe()&&!l.sheetView&&!I()&&Lt()},7200)}function re(e=!1){if(!navigator.geolocation){E("Ce navigateur ne donne pas la posit\
ion.");return}navigator.geolocation.getCurrentPosition(t=>{is(t),Ue=!1,e&&(V("position-ok"),nt(l.gps.lat,l.gps.lng)),Re(),$.flyTo({center:[l.gps.lng,l.gps.lat],zoom:e?qn(l.gps):14}),l.sheetView==="detail"&&l.selectedId&&G(l.selectedId),Se(!0)},t=>{if(e){V(t.code===1?"position-refusee":"position-introuvable"),Un();return}t.code===1?ds("denied"):t.code===2?ds("off"):E("Position introuvable pour l'in\
stant, réessaie dehors ou dans un instant.")},{enableHighAccuracy:!0,maximumAge:3e4,timeout:15e3})}window.askLocation=re,i("#toast").addEventListener("click",()=>{i("#toast").dataset.action==="gps"&&(i("#toast").hidden=!0,re())}),i("#btn-locate").addEventListener("click",()=>{const e=I();e?$.flyTo({center:[e.lng,e.lat],zoom:14}):re()});function Gn(e){const t=i("#offline");t.innerHTML=`<span>📡 ${f(
e)}</span><button type="button">Réessayer</button>`,t.hidden=!1,t.querySelector("button").onclick=()=>location.reload()}window.addEventListener("offline",()=>Gn("Pas de connexion internet.")),window.addEventListener("online",()=>{l.establishments.size?(i("#offline").hidden=!0,Ie()):location.reload()});let ft=!1;function Le(){if(ft)return;ft=!0;const e=document.documentElement;e.classList.add("boo\
t-out"),setTimeout(()=>e.classList.remove("booting","boot-out"),450)}async function Fo(){B&&(i("#demo-banner").hidden=!1),y.onAuthChange(Fn,vn);const e=await y.getUser().catch(()=>null);e&&y.cameFromRecoveryLink()&&setTimeout(vn,2500),te("user"),Fn(e).catch(()=>{}),document.body.classList.add("intro"),$.jumpTo($o),!e&&!new URLSearchParams(location.search).has("carte")&&(Z.welcome=!0,Cn(),Le()),setTimeout(
Le,6e3);const t=new URLSearchParams(location.search).get("r");try{Ta()?(Z.cached=!0,te("est"),se(),t&&!l.establishments.has(t)?await st().catch(()=>{}):(Date.now()-Hs>La||$t())&&st().catch(()=>{})):(await st(),te("est"))}catch(s){Le(),Gn(navigator.onLine===!1?"Pas de connexion internet.":s.message||"Impossible de charger les restaurants.");return}i("#offline").hidden=!0,Re(),i("#welcome").hidden&&
_.get("ydp_tuto")?Se():navigator.geolocation&&Rn().then(s=>{s==="granted"&&Se()});{const s=I()||Xe();s&&nt(s.lat,s.lng)}if(t&&l.establishments.has(t))W=ls=!0,Le(),i("#welcome").hidden=!0,Ce=!0,$.jumpTo({center:[l.establishments.get(t).lng,l.establishments.get(t).lat],zoom:15}),Ve(),N(t);else if(B&&new URLSearchParams(location.search).has("resto")){W=!0,Le(),i("#welcome").hidden=!0,Ce=!0;const s=l.
establishments.get("1410c6a8-46d9-4d6c-83f2-c98b8c7a4c42");s&&$.jumpTo({center:[s.lng,s.lat],zoom:13.5}),Ve(),z("reglages").then(()=>setTimeout(()=>i("#sheet-body .set-resto")?.scrollIntoView({block:"start",behavior:"smooth"}),350)).catch(()=>{})}else i("#welcome").hidden&&as();await Ie(),te("statuts"),setInterval(()=>{document.hidden||Ie(!0)},Ee),document.addEventListener("visibilitychange",()=>{
document.hidden||(Ie(),Xs())})}Fo(),window.__ydp={state:l,map:$,openDetail:N,openReport:Oe,openAccount:Q,openSearch:pn,openShare:Be,renderAccount:z,renderAuth:U},(()=>{const e=i("#cards"),t=()=>{const s=e.offsetHeight||140;document.documentElement.style.setProperty("--cards-h",s+"px")};window.ResizeObserver&&new ResizeObserver(t).observe(e),window.addEventListener("resize",t),t()})(),(()=>{const e=i(
"#sheet");let t=null,s=0,n=0;const a=c=>!e.classList.contains("full")&&(c.target.closest(".sheet-grip")||c.target.closest(".sheet-head")&&!c.target.closest("button, a, input"));e.addEventListener("touchstart",c=>{a(c)&&(t=c.touches[0].clientY,s=0,n=Date.now(),e.style.transition="none")},{passive:!0}),window.addEventListener("touchmove",c=>{t!==null&&(s=Math.max(0,c.touches[0].clientY-t),e.style.setProperty(
"--drag",s+"px"),s>4&&c.preventDefault())},{passive:!1});const o=()=>{if(t===null)return;t=null;const c=s>40&&s/Math.max(1,Date.now()-n)>.5;e.style.transition="transform .2s ease",s>110||c?(e.style.setProperty("--drag",e.offsetHeight+"px"),setTimeout(()=>{M(),e.style.transition="",e.style.setProperty("--drag","0px")},200)):(e.style.setProperty("--drag","0px"),setTimeout(()=>{e.style.transition=""},
200))};window.addEventListener("touchend",o),window.addEventListener("touchcancel",o)})();const Ge=["#14B8A6","#0B1F3A","#F5A524","#22C55E","#0D9488","#1E3A5F","#F97316","#EAB308"];function We(e=0){const t=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Paris"}).slice(0,7).split("-").map(Number);return new Date(Date.UTC(t[0],t[1]-1+e,1)).toISOString().slice(0,10)}const Wn=e=>{const t=new Date(
`${e}T12:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"});return t.charAt(0).toUpperCase()+t.slice(1)};function bt(e){const t=Math.floor(4294967295/e)*e,s=new Uint32Array(1);do crypto.getRandomValues(s);while(s[0]>=t);return s[0]%e}function Po(){const e=window.AudioContext||window.webkitAudioContext;if(!e)return{tick(){},win(){},muted:!0};const t=new e,s=t.createGain();s.gain.value=
.9,s.connect(t.destination);const n=(o,c,r,d="triangle",b=.3)=>{const p=t.createOscillator(),g=t.createGain();p.type=d,p.frequency.setValueAtTime(o,c),g.gain.setValueAtTime(1e-4,c),g.gain.exponentialRampToValueAtTime(b,c+.01),g.gain.exponentialRampToValueAtTime(1e-4,c+r),p.connect(g),g.connect(s),p.start(c),p.stop(c+r+.05)};let a=0;return{muted:!1,resume(){t.state==="suspended"&&t.resume()},tick(){
if(this.muted)return;const o=t.currentTime;o-a<.035||(a=o,n(1800,o,.035,"square",.12),n(900,o,.05,"triangle",.1))},win(){if(this.muted)return;const o=t.currentTime+.05;[[523,0],[659,.12],[784,.24],[1047,.36]].forEach(([c,r])=>n(c,o+r,.22,"triangle",.28)),[523,659,784,1047].forEach(c=>n(c,o+.52,1.1,"triangle",.18)),[1568,2093].forEach((c,r)=>n(c,o+.56+r*.1,.5,"sine",.08))}}}async function Jn(e=We(-1)){
M(),document.getElementById("wheel")?.remove();const t=e<We(0),s=document.createElement("div");s.id="wheel",s.innerHTML=`<button class="wh-x" aria-label="Fermer">✕</button><button class="wh-snd" aria-label="Son">🔊</button>
    <div class="wh-head"><img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><div class="wh-t">Tirage au sort</div><div class="wh-m">${Wn(e)}${t?"":" · essai"}</div></div>
    <div class="wh-stage"><div class="wh-ptr"></div><canvas width="900" height="900"></canvas><div class="wh-hub"></div></div>
    <div class="wh-now">⏳</div>
    <div class="wh-info"></div>
    <div class="wh-actions"><button class="btn btn-dark wh-go" disabled>Lancer la roue 🎡</button>
      <div class="wh-tabs"><button data-m="${We(-1)}" class="${t?"on":""}">${Wn(We(-1))}</button><button data-m="${We(0)}" class="${t?"":"on"}">Essai (mois en cours)</button></div></div>
    <div class="wh-win" hidden></div>`,document.body.appendChild(s);const n=w=>s.querySelector(w),a=Po();a.muted=_.get("ydp_wheel_mute")==="1",n(".wh-snd").textContent=a.muted?"🔇":"🔊",n(".wh-snd").onclick=()=>{a.muted=!a.muted,_.set("ydp_wheel_mute",a.muted?"1":null),n(".wh-snd").textContent=a.muted?"🔇":"🔊"},n(".wh-x").onclick=()=>s.remove(),s.querySelectorAll(".wh-tabs button").forEach(
w=>{w.onclick=()=>{s.classList.contains("spinning")||Jn(w.dataset.m)}});let o;try{o=await y.drawWheel(e)}catch(w){n(".wh-now").textContent=w.message;return}if(!o?.ok){n(".wh-now").textContent=o?.message||"Indisponible.";return}const c=(o.entries||[]).filter(w=>w.tickets>0),r=c.reduce((w,T)=>w+T.tickets,0),d=(w,T)=>`${w.toLocaleString("fr-FR")} ${T}${w>1?"s":""}`;if(n(".wh-info").textContent=`${d(c.
length,"participant")} · ${d(r,"ticket")}`,!c.length){n(".wh-now").textContent="Personne sur la roue pour ce mois-ci.";return}let b=0;const p=c.map((w,T)=>{const j=b;return b+=w.tickets/r*2*Math.PI,{...w,a0:j,a1:b,color:Ge[T%Ge.length]}});p.length>1&&p[p.length-1].color===p[0].color&&(p[p.length-1].color=Ge[p.length%Ge.length===0?1:p.length%Ge.length]);const g=n("canvas"),m=g.getContext("2d"),u=440,
h=450;let v=0;const x=()=>{m.clearRect(0,0,900,900),m.save(),m.translate(h,h),m.rotate(v),p.forEach(w=>{m.beginPath(),m.moveTo(0,0),m.arc(0,0,u,w.a0-Math.PI/2,w.a1-Math.PI/2),m.closePath(),m.fillStyle=w.color,m.fill(),p.length>1&&(m.strokeStyle="#fff",m.lineWidth=4,m.stroke());const T=w.a1-w.a0;if(T>.13){m.save(),m.rotate((w.a0+w.a1)/2-Math.PI/2);const j=Math.max(22,Math.min(44,T*150));m.font=`800\
 ${j}px Inter, system-ui, sans-serif`,m.fillStyle=["#F5A524","#22C55E","#EAB308"].includes(w.color)?"#0B1F3A":"#fff",m.textAlign="right",m.textBaseline="middle";let A=w.pseudo;for(;m.measureText(A).width>u-120&&A.length>3;)A=`${A.slice(0,-2)}…`;m.fillText(A,u-26,0),m.restore()}}),m.restore(),m.beginPath(),m.arc(h,h,u,0,2*Math.PI),m.lineWidth=10,m.strokeStyle="#fff",m.stroke()},k=()=>{const w=(-v%
(2*Math.PI)+2*Math.PI)%(2*Math.PI);return p.find(T=>w>=T.a0&&w<T.a1)||p[p.length-1]};x(),n(".wh-now").textContent=t&&o.done?"":"Prêt ?";const S=(w,T)=>{const j=Math.round(1e3*w.tickets/r)/10;n(".wh-win").innerHTML=`<div class="bp-confetti">${Array.from({length:18},(A,D)=>`<i style="--i:${D}"></i>`).join("")}</div>
      <div class="wh-win-t">🎉 Bravo</div><div class="wh-win-p">${f(w.pseudo)}</div>
      <div class="wh-win-s">${d(w.tickets,"ticket")} sur ${r.toLocaleString("fr-FR")} (${String(j).replace(".",",")} % de chances)</div>
      <div class="wh-win-n">${T||""}</div>`,n(".wh-win").hidden=!1};if(t&&o.done){const w=p.find(T=>T.pseudo===o.done.pseudo)||{pseudo:o.done.pseudo,tickets:o.done.tickets};S(w,`Tirage officiel enregistré le ${new Date(o.done.created_at).toLocaleString("fr-FR",{timeZone:"Europe/Paris",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}.`),n(".wh-go").textContent="Tirage déjà fait ✅";
return}const R=n(".wh-go");R.disabled=!1,R.onclick=()=>{R.disabled=!0,s.classList.add("spinning"),n(".wh-win").hidden=!0,a.resume();const w=bt(r);let T=0,j=p[0];for(const ce of p){if(w<T+ce.tickets){j=ce;break}T+=ce.tickets}const A=j.a0+(j.a1-j.a0)*(.15+.7*(bt(1e3)/1e3)),D=v,Te=D-D%(2*Math.PI),Je=Math.min(22,6+Math.round(p.length/5))+bt(3),Ze=Te-A-2*Math.PI*Je,H=Math.min(1e4,7e3+p.length*30)+bt(1200),
le=performance.now();let Ye=null,us=Math.floor(v/(Math.PI/16));const Zn=ce=>1-Math.pow(1-ce,4),ps=ce=>{const ms=Math.min(1,(ce-le)/H);v=D+(Ze-D)*Zn(ms),x();const vt=k(),fs=Math.floor(v/(Math.PI/16));if(fs!==us&&(us=fs,a.tick()),vt!==Ye&&(Ye=vt,n(".wh-now").textContent=vt.pseudo),ms<1){requestAnimationFrame(ps);return}if(s.classList.remove("spinning"),n(".wh-now").textContent=j.pseudo,a.win(),!t){S(
j,"Essai : rien n'est enregistré."),R.disabled=!1,R.textContent="Relancer (essai) 🎡";return}S(j,"Enregistrement…"),y.saveDraw(e,j.pseudo).then(ge=>{n(".wh-win-n").textContent=ge?.ok?"Tirage officiel enregistré ✅":ge?.message||"Pas enregistré.",R.textContent=ge?.ok?"Tirage déjà fait ✅":"Lancer la roue 🎡",ge?.ok||(R.disabled=!1)}).catch(ge=>{n(".wh-win-n").textContent=ge.message,R.disabled=
!1})};requestAnimationFrame(ps)}}["gesturestart","gesturechange"].forEach(e=>document.addEventListener(e,t=>{t.target.closest?.("#map")||t.preventDefault()},{passive:!1}));
