// Y'a du peuple ? — logique de l'appli (carte, fiche, signalement, compte).
import { api, DEMO } from './api.js?v=317';
import {
  MAP_STYLE_URL, DEFAULT_CENTER, DEFAULT_ZOOM, CONTACT_EMAIL, GOOGLE_CLIENT_ID,
  ROUTE, REFRESH_MS,
} from './config.js?v=317';
import {
  LEVELS, LEVEL_INFO, WAIT_INFO, NO_INFO, levelInfo, describeStatus, mainStatus, brandShort,
  theoryLevelAt, parisNow, bestTimeToday, fmtHour, distanceM, fmtDistance, ago,
  levelFromPercent, gDay, dayHours, openDuringHour, bestTimeFromProfile, openState, hoursLines,
  estimateRoute, fmtDuration,
} from './levels.js?v=317';
import { airbnbize, addShieldImage } from './mapstyle.js?v=317';
import { BRAND_PATHS } from './brands.js?v=317';
import { suggestEmail } from './email-check.js?v=317';
import { animeAccueil, fermeAccueil } from './accueil.js?v=317';

// ---------------------------------------------------------------------------
// État
// ---------------------------------------------------------------------------
const state = {
  user: null,
  profile: null,
  establishments: new Map(), // id -> resto (+ status_salle, status_drive)
  markers: new Map(),        // id -> { marker, el }
  favorites: new Set(),
  selectedId: null,
  gps: null,                 // { lat, lng, accuracy }
  sheetView: null,
  hours: {},                 // id -> horaires de la salle (ou du resto entier)
  driveHours: {},            // id -> horaires du drive, quand on les connaît
};

const $ = (sel, root = document) => root.querySelector(sel);

// ---------------------------------------------------------------------------
// Journal des erreurs (23/11/2026) : chaque plantage est envoyé à la base (table app_errors), sans donnée personnelle.
// ---------------------------------------------------------------------------
const IGNORED_ERRORS = /WebGL context|ResizeObserver loop|^Script error\.?$|Load failed|Failed to fetch|NetworkError|AbortError|The user aborted/i;
const noHash = (s) => (s ? String(s).replace(/#[^\s:)]*/g, '') : s); // un lien « mot de passe oublié » porte un jeton de connexion après le # : jamais dans le journal
function reportError(message, extra = {}) {
  const msg = noHash(String(message || '').trim());
  if (!msg || IGNORED_ERRORS.test(msg)) return;
  let version = '?'; try { version = APP_VERSION; } catch {} // erreur au tout début du chargement
  api.logError?.(msg, { ...extra, source: noHash(extra.source), stack: noHash(extra.stack), screen: state.sheetView || (document.getElementById('welcome')?.hidden === false ? 'accueil' : 'carte'), version });
}
window.addEventListener('error', (e) => {
  if (!e.message) return; // image ou fichier qui ne charge pas : pas une erreur de code
  reportError(e.message, { source: (e.filename || '').replace(location.origin, ''), line: e.lineno, stack: e.error?.stack });
});
window.addEventListener('unhandledrejection', (e) => {
  const r = e.reason;
  if (r?.name === 'ApiError') return; // erreurs déjà expliquées à l'utilisateur (réseau, serveur)
  if (/dispatchToBridge|logLoginFormFocused/.test(r?.stack || '')) return; // script ajouté par le navigateur de Facebook, pas le nôtre
  reportError(r?.message || String(r), { source: 'promise', stack: r?.stack });
});
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
};

// Mode test (position fictive) : réservé au compte d'Alexis (pseudo Maylixela).
const TEST_ACCOUNTS = ['a0c88505-a026-42cd-95e1-cad71c0c196c'];
const isTester = () => DEMO || TEST_ACCOUNTS.includes(state.user?.id);
function testPosition() {
  if (!isTester()) return null;
  const raw = store.get('ydp_test_pos');
  if (!raw) return null;
  const [lat, lng] = raw.split(',').map((x) => Number(x.trim()));
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng, accuracy: 10, test: true } : null;
}
function myPosition() { return testPosition() || state.gps; }

let toastTimer;
function toast(msg, ms = 2600) {
  const t = $('#toast');
  t.textContent = msg;
  t.dataset.action = /localisation/i.test(msg) ? 'gps' : '';
  t.style.cursor = t.dataset.action ? 'pointer' : '';
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}

// ---------------------------------------------------------------------------
// Carte
// ---------------------------------------------------------------------------
const FALLBACK_STYLE = {
  version: 8, sources: {},
  layers: [{ id: 'fond', type: 'background', paint: { 'background-color': '#EEF1F4' } }],
};

// Sans WebGL (robots d'aperçu de liens, accélération graphique coupée), la carte ne peut pas démarrer :
// message clair au lieu d'un écran figé, et pas de faux plantage dans le journal des erreurs.
function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
if (!webglOk()) {
  document.documentElement.classList.remove('booting');
  const box = document.createElement('div');
  box.className = 'no-webgl';
  box.innerHTML = '<img src="icons/logo-boot.webp" alt="Y\'a du peuple ?"><p><b>La carte ne peut pas s\'afficher sur cet appareil.</b></p><p>L\'accélération graphique du navigateur est désactivée. Essaie avec Chrome ou Safari à jour, ou active l\'accélération matérielle dans les réglages du navigateur.</p>';
  const w = $('#welcome');
  if (!store.get('ydp_known_account') && !/[?&](carte|r)\b/.test(location.search)) { // l'accueil se lit quand même : le message vient quand on demande la carte (v307)
    w.hidden = false; animeAccueil(w);
    box.insertAdjacentHTML('beforeend', '<button class="btn btn-dark">Retour</button>');
    box.lastChild.onclick = () => box.remove();
    w.querySelectorAll('.btn, [data-go]').forEach((b) => { b.onclick = () => document.body.appendChild(box); });
  } else document.body.appendChild(box);
  throw new Error('WebGL context indisponible');
}
const map = new maplibregl.Map({
  container: 'map',
  style: FALLBACK_STYLE,
  center: DEFAULT_CENTER,
  zoom: DEFAULT_ZOOM,
  attributionControl: false,
  fadeDuration: 0, // tuiles et noms affichés tout de suite (pas de fondu de 300 ms à chaque zoom)
  maxTileCacheSize: 400,
  dragRotate: false,
  pitchWithRotate: false,
});
map.touchZoomRotate.disableRotation();
// Mentions de la carte (obligatoires) : petit bouton « i » discret en haut à gauche, sous le titre,
// replié par défaut ; un toucher affiche les crédits.
map.addControl(new maplibregl.AttributionControl({ compact: true }), 'top-left');
const foldAttrib = () => document.querySelectorAll('.maplibregl-ctrl-attrib').forEach((el) => el.classList.remove('maplibregl-compact-show'));
// Chronométrage du démarrage (ms depuis l'ouverture), gardé sur le téléphone : visible dans 🧪 Mode test.
const perf = { t: {}, sw: !!navigator.serviceWorker?.controller, cached: false, welcome: false, saved: false };
const mark = (k) => { if (perf.t[k] == null) perf.t[k] = Math.round(performance.now()); };
function savePerf() {
  if (perf.saved) return; perf.saved = true;
  try {
    const list = JSON.parse(localStorage.getItem('ydp_perf') || '[]');
    list.unshift({ d: Date.now(), t: perf.t, sw: perf.sw, cached: perf.cached, welcome: perf.welcome, demo: DEMO, net: navigator.connection?.effectiveType || '' });
    localStorage.setItem('ydp_perf', JSON.stringify(list.slice(0, 12)));
  } catch {}
}
setTimeout(savePerf, 12000);
map.on('load', () => { mark('style'); foldAttrib(); });
map.once('idle', () => mark('idle'));
map.on('styledata', foldAttrib);
map.on('movestart', foldAttrib);
map.on('styleimagemissing', (e) => { if (e.id === 'ydp-shield') addShieldImage(map); });
if (!(DEMO && new URLSearchParams(location.search).has('nomap'))) {
  map.setStyle(MAP_STYLE_URL, { transformStyle: airbnbize });
}
let styleFailed = false;
map.on('error', (e) => {
  // Fond de carte injoignable : on garde l'appli utilisable sur un fond uni.
  if (!styleFailed && !map.isStyleLoaded()) {
    styleFailed = true;
    console.warn('Fond de carte indisponible', e?.error);
    map.setStyle(FALLBACK_STYLE);
  }
});

// Partenaires : fiche Pro + offre du jour. Ne touche jamais aux statuts d'affluence (la base décide de tout).
const partners = new Map();
const partnerOf = (id) => partners.get(id) || null;
async function loadPartners() {
  try {
    const rows = await api.partners();
    partners.clear();
    for (const r of rows || []) partners.set(r.id, r);
  } catch { /* la carte marche sans les partenaires */ }
}
function offerEnd(iso) {
  const d = new Date(iso), n = new Date();
  const hm = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }).replace(':', ' h ');
  if (d.toDateString() === n.toDateString()) return `jusqu'à ${hm}`;
  return `jusqu'au ${d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}`;
}
function partnerHtml(e) {
  const p = partnerOf(e.id);
  if (!p) return '';
  const o = p.offer;
  return `<div class="partner-box">
    <div class="pb-head"><span class="pb-badge">⭐ Partenaire${p.founder ? ' fondateur' : ''}</span>${p.tagline ? `<span class="pb-tag">${esc(p.tagline)}</span>` : ''}</div>
    ${o ? `<div class="offer"><div class="offer-t">🎁 ${esc(o.title)}</div>${o.details ? `<div class="offer-d">${esc(o.details)}</div>` : ''}<div class="offer-e">${o.only_when_calm ? 'Offre heures creuses · ' : ''}${offerEnd(o.ends_at)}</div></div>` : ''}
    ${p.link_url || p.phone ? `<div class="pb-actions">
      ${p.link_url ? `<a class="btn btn-dark" data-ptrack href="${esc(p.link_url)}" target="_blank" rel="noopener">${esc(p.link_label || 'Voir le site')}</a>` : ''}
      ${p.phone ? `<a class="btn btn-ghost" data-ptrack href="tel:${esc(p.phone.replace(/\s/g, ''))}">📞 Appeler</a>` : ''}
    </div>` : ''}
  </div>`;
}

// ---------------------------------------------------------------------------
// Filtres (bouton entre la loupe et le profil) : enseignes, affluence, Drive. Gardés sur le téléphone.
// ---------------------------------------------------------------------------
const BRANDS = ["McDonald's", 'Burger King', 'KFC', 'Quick', 'Subway', "O'Tacos", 'Starbucks'];
const FILTER_LEVELS = [
  ['calme', LEVEL_INFO.calme], ['modere', LEVEL_INFO.modere], ['frequente', LEVEL_INFO.frequente],
  ['tres_frequente', LEVEL_INFO.tres_frequente],
];
const filters = (() => {
  try {
    const f = JSON.parse(store.get('ydp_filters') || '{}');
    return { brands: new Set(f.brands || []), levels: new Set((f.levels || []).filter((l) => l !== 'aucune')), open: !!f.open, drive: !!f.drive, highway: !!f.highway };
  } catch { return { brands: new Set(), levels: new Set(), open: false, drive: false, highway: false }; }
})();
const filtersActive = () => filters.brands.size > 0 || filters.levels.size > 0 || filters.open || filters.drive || filters.highway;
const clearFilters = () => { filters.brands.clear(); filters.levels.clear(); filters.open = filters.drive = filters.highway = false; };
function saveFilters() {
  store.set('ydp_filters', JSON.stringify({ brands: [...filters.brands], levels: [...filters.levels], open: filters.open, drive: filters.drive, highway: filters.highway }));
  const n = filters.brands.size + filters.levels.size + (filters.open ? 1 : 0) + (filters.drive ? 1 : 0) + (filters.highway ? 1 : 0);
  const badge = $('#filter-badge');
  if (badge) { badge.hidden = !n; badge.textContent = n; }
  $('#btn-filter')?.classList.toggle('on', n > 0);
}
// ---------- Ouvert ou fermé ? (v296 : salle et drive séparés quand on connaît l'horaire du drive) ----------
const knownDrive = (e) => !!(e.has_drive && state.driveHours?.[e.id]);
const svcState = (e, service) => openState(service === 'drive' && knownDrive(e) ? state.driveHours[e.id] : state.hours?.[e.id]);
// McDonald's (v297) : l'horaire général du resto est celui du drive ; la salle ferme parfois plus tôt, sans qu'on sache à quelle heure.
// On le reconnaît à deux horaires identiques en base. On affiche alors la même heure des deux côtés (v303) ; la nuit (22 h - 7 h), la salle est « peut-être fermée ».
const salleFloue = (e) => e.brand === "McDonald's" && e.has_dine_in && knownDrive(e) && JSON.stringify(state.hours?.[e.id]) === JSON.stringify(state.driveHours[e.id])
  && state.driveHours[e.id].some((j) => j.some(([, b]) => b > 1320)); // drive ouvert après 22 h au moins un soir
const salleDoute = (e) => { if (!salleFloue(e) || !openState(state.hours[e.id])?.open) return false; const { h } = parisNow(); return h >= 22 || h < 7; };
// Le resto est ouvert si la salle OU le drive l'est ; by = 'drive' quand il n'y a plus que le drive.
function restoState(e) {
  const salle = openState(state.hours?.[e.id]);
  if (!knownDrive(e)) return salle;
  const drive = svcState(e, 'drive');
  if (!e.has_dine_in) return drive;
  if (salleDoute(e) && drive?.open) return { ...drive, by: 'drive' };
  return !salle?.open && drive?.open ? { ...drive, by: 'drive' } : salle;
}
// Niveau affiché pour le resto (même règle que la pastille : fermé ou sans info = « aucune »).
function levelKey(e) {
  const os = restoState(e);
  if (os && !os.open) return 'aucune';
  return describeStatus(mainStatus(e)).level || 'aucune';
}
// v304 : « Ouvert maintenant ». Avec « Avec drive », c'est l'heure du drive qui compte ; horaires inconnus = pas montré.
const openNow = (e) => !!(filters.drive ? svcState(e, 'drive') : restoState(e))?.open;
function passesFilter(e) {
  if (filters.brands.size && !filters.brands.has(e.brand)) return false;
  if (filters.drive && !e.has_drive) return false;
  if (filters.highway && !e.on_highway) return false;
  if (filters.open && !openNow(e)) return false;
  if (filters.levels.size && !filters.levels.has(levelKey(e))) return false;
  return true;
}
// Sans GPS : la carte s'ouvre sur le dernier endroit regardé (France entière la 1re fois).
const FRANCE = [[-5.2, 41.3], [9.6, 51.1]];
function savedView() { try { return JSON.parse(localStorage.getItem('ydp_view') || 'null'); } catch { return null; } }
function rememberZone() {
  if (map.getZoom() < 9) return;
  const c = map.getCenter();
  try { localStorage.setItem('ydp_view', JSON.stringify({ lng: +c.lng.toFixed(4), lat: +c.lat.toFixed(4), zoom: +map.getZoom().toFixed(1) })); } catch {}
}
function zonePicker() {
  const el = $('#zone-pick');
  el.innerHTML = `<span>Tous les fast-foods de France sont là.</span><button type="button" data-find="1">🔍 Ma ville</button><button type="button" class="zp-x" aria-label="Fermer">✕</button>`;
  el.hidden = false;
  el.querySelector('[data-find]').onclick = () => { el.hidden = true; $('#btn-search').click(); };
  el.querySelector('.zp-x').onclick = () => { el.hidden = true; };
  setTimeout(() => { el.hidden = true; }, 12000);
}

// v290 : rien à l'écran avec ces filtres (ex. aires d'autoroute) → on dézoome jusqu'aux 3 restos les plus proches.
function zoomToNearest() {
  const b = map.getBounds(); const c = map.getCenter();
  const found = [...state.establishments.values()].filter(passesFilter);
  if (!found.length || found.some((e) => b.contains([e.lng, e.lat]))) return;
  const box = new maplibregl.LngLatBounds(c, c);
  found.map((e) => ({ e, d: distanceM(c.lat, c.lng, e.lat, e.lng) })).sort((x, y) => x.d - y.d).slice(0, 3)
    .forEach(({ e }) => box.extend([e.lng, e.lat]));
  map.fitBounds(box, { padding: { top: 90, bottom: 200, left: 40, right: 40 }, duration: 1200 });
}

function openFilters() {
  const brands = [...new Set([...BRANDS, ...[...state.establishments.values()].map((e) => e.brand).filter(Boolean)])];
  const label = () => {
    if (filters.levels.size && !franceAt) return 'Voir les restos'; // affluence de la France pas encore reçue : pas de nombre faux
    const n = [...state.establishments.values()].filter(passesFilter).length; return `Voir ${n} resto${n > 1 ? 's' : ''}`;
  };
  const draw = () => {
    openSheet('filters', `
      <div class="sheet-head">
        <div class="grow"><h2>Filtrer</h2><div class="sub">Choisis ce que tu veux voir sur la carte</div></div>
        <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
      </div>
      <div class="section-title">Affluence</div>
      <div class="fchips">${FILTER_LEVELS.map(([k, i]) => `<button type="button" class="fchip ${filters.levels.has(k) ? 'on' : ''}" data-level="${k}"><span class="dot" style="background:${i.color}"></span>${esc(i.label)}</button>`).join('')}</div>
      <div class="section-title">Enseignes</div>
      <div class="fchips">${brands.map((b) => `<button type="button" class="fchip ${filters.brands.has(b) ? 'on' : ''}" data-brand="${esc(b)}">${esc(b)}</button>`).join('')}</div>
      <div class="section-title">Pratique</div>
      <div class="fchips"><button type="button" class="fchip ${filters.open ? 'on' : ''}" data-toggle="open"><span class="emo">🕒</span>Ouvert maintenant</button><button type="button" class="fchip ${filters.drive ? 'on' : ''}" data-toggle="drive"><span class="emo">🚗</span>Avec drive</button><button type="button" class="fchip ${filters.highway ? 'on' : ''}" data-toggle="highway"><span class="emo">🛣️</span>Aires d'autoroute</button></div>
      <div class="filter-actions ${filtersActive() ? '' : 'single'}">
        ${filtersActive() ? '<button type="button" class="btn btn-ghost" id="btn-freset">Effacer</button>' : ''}
        <button type="button" class="btn btn-primary" id="btn-fok">${label()}</button>
      </div>`);
    const keep = $('#sheet-body').scrollTop;
    $('#btn-close').onclick = closeSheet;
    $('#btn-fok').onclick = () => { closeSheet(); zoomToNearest(); };
    if ($('#btn-freset')) $('#btn-freset').onclick = () => { clearFilters(); apply(); };
    document.querySelectorAll('#sheet-body .fchip').forEach((b) => b.onclick = () => {
      if (b.dataset.level) filters.levels.has(b.dataset.level) ? filters.levels.delete(b.dataset.level) : filters.levels.add(b.dataset.level);
      else if (b.dataset.brand) filters.brands.has(b.dataset.brand) ? filters.brands.delete(b.dataset.brand) : filters.brands.add(b.dataset.brand);
      else filters[b.dataset.toggle] = !filters[b.dataset.toggle];
      apply();
    });
    return keep;
  };
  const apply = () => {
    const y = $('#sheet-body').scrollTop;
    saveFilters(); renderMarkers(); renderCards(); draw();
    $('#sheet-body').scrollTop = y;
    const recount = () => { if (state.sheetView === 'filters') $('#btn-fok').textContent = label(); };
    if (filters.highway) loadHighway().then(recount);
    if (filters.levels.size) loadFrance().then(recount);
  };
  draw();
}

function pillHtml(e) {
  // Une seule pastille : la couleur du service le plus chargé (salle ou drive), détail dans la fiche.
  const os = restoState(e);
  if (os && !os.open) return `<span class="dot" style="background:#9CA3AF"></span>${esc(brandShort(e))}`;
  const d = describeStatus(mainStatus(e));
  const halo = d.info.rank < 0 ? '' : ' halo';
  return `<span class="dot${halo}" data-rang="${d.info.rank}" style="background:${d.info.color};color:${d.info.color}"></span>${esc(brandShort(e))}${partnerOf(e.id)?.offer ? '<span class="gift" title="Offre du jour">🎁</span>' : ''}${signaleHtml(e)}`;
}
// Bulle « Signalé il y a 5 min » pendant 30 min : salle ou drive, le plus récent des deux.
// Seule la zone affichée est relue chaque minute : on ajoute le temps passé depuis la lecture, sinon un resto à côté garderait un âge faux.
function signaleHtml(e) {
  const lu = Math.floor((Date.now() - (e.status_at || Date.now())) / 60_000);
  const min = Math.min(...[e.status_salle, e.status_drive].filter((s) => s?.state === 'recent').map((s) => (s.last_report_minutes ?? 0) + lu));
  return min <= 30 ? `<span class="signale">Signalé ${ago(min)}</span>` : '';
}

// Pastilles : seuls les restos visibles à l'écran ont une pastille (France entière = plusieurs milliers de restos).
function makeMarker(e) {
  const el = document.createElement('button');
  el.className = 'pill';
  el.type = 'button';
  el.setAttribute('aria-label', e.name);
  el.addEventListener('click', (ev) => { ev.stopPropagation(); openDetail(e.id); });
  const marker = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat([e.lng, e.lat]);
  const m = { marker, el, onMap: false };
  state.markers.set(e.id, m);
  return m;
}
function paintMarker(e, m) {
  m.el.innerHTML = pillHtml(e);
  const os = restoState(e);
  m.el.classList.toggle('closed', !!(os && !os.open));
  m.el.classList.toggle('selected', state.selectedId === e.id);
  m.el.classList.toggle('focus', focusId === e.id);
  m.el.classList.toggle('a-signale', !!m.el.querySelector('.signale'));
  m.painted = true;
}
function renderMarkers() {
  for (const [id, m] of state.markers) m.painted = false;
  updateClusters();
}

// ---------------------------------------------------------------------------
// Regroupement des pastilles trop proches (« 3 restos »), par grille : rapide même avec des milliers de restos
// ---------------------------------------------------------------------------
const CLUSTER_PX = 46;
let markersOn = false;
// Pendant la plongée de l'animation d'entrée : les restos apparaissent au fil du zoom (rafraîchi 4 fois / s max)
let zoomTick = 0;
let introZoom = false; // vrai seulement pendant la plongée d'entrée
map.on('zoom', () => {
  if (!introZoom || !markersOn || map.getZoom() < 7.5) return;
  const t = Date.now(); if (t - zoomTick < 250) return; zoomTick = t; updateClusters();
});
const clusterMarkers = [];
let focusId = null; // resto mis en avant par la liste du bas
const clusterCache = new Map(); // groupes déjà dessinés, réutilisés tant qu'ils ne changent pas (zoom plus fluide)
function updateClusters() {
  const prevClusters = new Map(clusterCache); clusterCache.clear();
  clusterMarkers.length = 0;
  // Grille fixée sur la carte (coordonnées du monde, pas de l'écran) : déplacer la carte sans zoomer ne change pas les groupes.
  const b = map.getBounds();
  const padLng = (b.getEast() - b.getWest()) * 1.5, padLat = (b.getNorth() - b.getSouth()) * 1.5;
  const W = b.getWest() - padLng, E = b.getEast() + padLng, S = b.getSouth() - padLat, N = b.getNorth() + padLat;
  const cell = map.getZoom() < 9 ? CLUSTER_PX * 1.6 : CLUSTER_PX;
  const ws = 512 * Math.pow(2, map.getZoom());
  const wx = (lng) => (lng + 180) / 360 * ws;
  const wy = (lat) => { const r = Math.sin(lat * Math.PI / 180); return (0.5 - Math.log((1 + r) / (1 - r)) / (4 * Math.PI)) * ws; };
  const cells = new Map();
  // Restos affichés seulement une fois l'animation d'entrée lancée vers la position (sinon l'écran se remplit d'un coup)
  if (!markersOn) { for (const c of prevClusters.values()) c.remove(); for (const [, m] of state.markers) if (m.onMap) { m.marker.remove(); m.onMap = false; } return; }
  for (const e of state.establishments.values()) {
    if (e.lng < W || e.lng > E || e.lat < S || e.lat > N || !passesFilter(e)) continue;
    const x = wx(e.lng), y = wy(e.lat);
    const cx = Math.floor(x / cell), cy = Math.floor(y / cell), k = cx + ':' + cy;
    let g = cells.get(k);
    if (!g) cells.set(k, g = { m: [], sx: 0, sy: 0, cx, cy, k });
    g.m.push(e); g.sx += x; g.sy += y;
  }
  // Fusion des groupes voisins trop proches (ordre fixe : le plus gros d'abord, puis la case)
  const groups = [...cells.values()];
  groups.forEach((g) => { g.x = g.sx / g.m.length; g.y = g.sy / g.m.length; });
  groups.sort((g1, g2) => g2.m.length - g1.m.length || (g1.k < g2.k ? -1 : 1));
  for (const a of groups) {
    if (a.dead) continue;
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      if (!dx && !dy) continue;
      const g = cells.get((a.cx + dx) + ':' + (a.cy + dy));
      if (!g || g.dead || g === a || g.m.length > a.m.length || (g.m.length === a.m.length && g.k < a.k)) continue;
      if (Math.hypot(a.x - g.x, a.y - g.y) >= cell) continue;
      const n = a.m.length + g.m.length;
      a.x = (a.x * a.m.length + g.x * g.m.length) / n; a.y = (a.y * a.m.length + g.y * g.m.length) / n;
      a.m = a.m.concat(g.m);
      g.dead = true;
    }
  }
  const shown = new Set();
  for (const members of groups.filter((g) => !g.dead).map((g) => g.m)) {
    if (members.length === 1) {
      const e = members[0];
      const m = state.markers.get(e.id) || makeMarker(e);
      if (!m.painted) paintMarker(e, m);
      if (!m.onMap) { m.marker.addTo(map); m.onMap = true; }
      m.el.style.display = '';
      shown.add(e.id);
      continue;
    }
    const lng = members.reduce((t, e) => t + e.lng, 0) / members.length;
    const lat = members.reduce((t, e) => t + e.lat, 0) / members.length;
    // couleur = resto le plus chargé du groupe
    let worst = describeStatus(mainStatus(members[0])).info;
    for (const e of members) { const i = describeStatus(mainStatus(e)).info; if (i.rank > worst.rank) worst = i; }
    const ckey = members.map((m) => m.id).sort().join(',') + '|' + worst.color + '|' + (members.some((m) => m.id === focusId) ? 'f' : '');
    const old = prevClusters.get(ckey);
    if (old) { prevClusters.delete(ckey); old.setLngLat([lng, lat]); clusterCache.set(ckey, old); clusterMarkers.push(old); continue; }
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'pill cluster' + (members.some((m) => m.id === focusId) ? ' focus' : '');
    el.dataset.ids = members.map((m) => m.id).join(',');
    el.setAttribute('aria-label', `${members.length} restaurants`);
    el.innerHTML = `<span class="dot${worst.rank < 0 ? '' : ' halo'}" data-rang="${worst.rank}" style="background:${worst.color};color:${worst.color}"></span>${members.length}`;
    el.addEventListener('click', (ev) => { ev.stopPropagation(); openCluster(members); });
    const cm = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat([lng, lat]).addTo(map);
    clusterCache.set(ckey, cm); clusterMarkers.push(cm);
  }
  for (const c of prevClusters.values()) c.remove();
  // Les pastilles hors écran ou regroupées sont retirées de la carte (moins d'éléments = carte fluide)
  for (const [id, m] of state.markers) {
    if (!shown.has(id) && m.onMap) { m.marker.remove(); m.onMap = false; }
  }
  applyZoomClass();
  if (!introZoom) colorePoint();
}
// Points de couleur visibles, entre la barre du haut et les cartes du bas (un groupe compte pour un, comme à l'œil)
function pointsVus() {
  return [...document.querySelectorAll('.pill .dot.halo')].filter((x) => {
    const r = x.getBoundingClientRect(); return r.left > 0 && r.right < innerWidth && r.top > 60 && r.bottom < innerHeight - 160;
  });
}
// Le point à côté de « Y'a du peuple ? » prend la couleur la plus présente à l'écran ; à égalité, la plus chargée ; sans couleur, le turquoise.
function colorePoint() {
  const n = [0, 0, 0, 0];
  for (const x of pointsVus()) n[x.dataset.rang] += 1;
  const max = Math.max(...n);
  $('.brand-dot').style.color = max ? levelInfo(LEVELS[n.lastIndexOf(max)]).color : '';
}
// Tout le travail lourd (pastilles, liste du bas, statuts) attend que la carte soit immobile 250 ms :
// pendant une suite de glissements / zooms, plus aucun calcul ne vient couper l'élan de la carte (saccades).
let mapMoving = false, settleTimer = null, cardsSettle = true, pendingPaint = false;
map.on('movestart', () => { mapMoving = true; clearTimeout(settleTimer); });
map.on('moveend', () => {
  mapMoving = false;
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    if (mapMoving) return;
    updateClusters(); rememberZone();
    if (cardsSettle) renderCards(); cardsSettle = true;
    if (pendingPaint) { pendingPaint = false; renderMarkers(); }
    refreshStatuses();
  }, 250);
});

// Comme sur l'accueil, en plus espacé : toutes les 3 s, le halo d'un resto affiché à l'écran s'agrandit, puis celui d'un autre.
// Un seul à la fois, et rien pendant que la carte bouge : elle reste fluide.
let dernierHalo = null;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
  if (mapMoving || document.hidden || !introDone || state.sheetView) return;
  const vus = pointsVus().filter((x) => x !== dernierHalo);
  dernierHalo?.classList.remove('onde');
  dernierHalo = vus[Math.floor(Math.random() * vus.length)] || dernierHalo;
  if (dernierHalo) { void dernierHalo.offsetWidth; dernierHalo.classList.add('onde'); }
}, 3000);

function openCluster(members) {
  const b = new maplibregl.LngLatBounds();
  members.forEach((e) => b.extend([e.lng, e.lat]));
  // Zoom modéré : juste assez pour séparer le groupe, en gardant les restos voisins visibles.
  const cam = map.cameraForBounds(b, { padding: { top: 140, bottom: 220, left: 110, right: 110 } });
  if (cam && cam.zoom > map.getZoom() + 0.6 && map.getZoom() < 16) {
    const z = Math.min(cam.zoom - 0.4, map.getZoom() + 2, 15.5);
    map.easeTo({ center: cam.center, zoom: Math.max(z, map.getZoom() + 0.7), duration: 450 });
    return;
  }
  openSheet('cluster', `
    <div class="sheet-head">
      <div class="grow"><h2>${members.length} restaurants ici</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <ul class="list" id="cluster-list">${members.map((r) => {
      const st = describeStatus(mainStatus(r));
      return `<li data-id="${r.id}" style="cursor:pointer">
        <span class="badge-ico" style="background:${st.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${st.info.color}"></span></span>
        <div class="grow"><div class="t">${esc(r.name)}</div><div class="s">${esc(r.city || '')} · ${esc(st.info.label)}</div></div>
      </li>`;
    }).join('')}</ul>`);
  $('#btn-close').onclick = closeSheet;
  $('#cluster-list').querySelectorAll('li[data-id]').forEach((li) => li.onclick = () => openDetail(li.dataset.id));
}

// Pastilles réduites à un point quand on dézoome : une seule classe sur la carte, changée seulement au passage du seuil
// (avant : chaque pastille retouchée à chaque image du zoom → saccades).
let zoomCompact = null;
function applyZoomClass() {
  const compact = map.getZoom() < 11.5;
  if (compact === zoomCompact) return;
  zoomCompact = compact;
  map.getContainer().classList.toggle('map-compact', compact);
}
map.on('zoom', applyZoomClass);

let meMarker = null;
function renderMe() {
  const p = myPosition();
  if (!p) { meMarker?.remove(); meMarker = null; return; }
  if (!meMarker) {
    const el = document.createElement('div');
    el.className = 'me-dot';
    meMarker = new maplibregl.Marker({ element: el }).setLngLat([p.lng, p.lat]).addTo(map);
  } else {
    glideMe(p);
  }
}
// Point bleu fluide en roulant (v247) : au lieu de sauter d'une position GPS à la suivante, il glisse entre les deux
// pendant le temps qui les sépare (≈ 1 s en GPS précis), image par image. Grand écart (> 2 km) ou position de test : saut direct.
let meAnim = null, meLastFix = 0;
function glideMe(p) {
  const now = performance.now();
  const gap = meLastFix ? now - meLastFix : 1000;
  meLastFix = now;
  if (meAnim) cancelAnimationFrame(meAnim.raf);
  const from = meMarker.getLngLat();
  const far = distanceM(from.lat, from.lng, p.lat, p.lng) > 2000;
  if (far || testPosition() || document.hidden) { meAnim = null; meMarker.setLngLat([p.lng, p.lat]); return; }
  const dur = Math.max(300, Math.min(gap, 2500));
  const a = { from, to: p, t0: now, dur, raf: 0 };
  const step = (t) => {
    const k = Math.min(1, (t - a.t0) / a.dur);
    meMarker.setLngLat([a.from.lng + (a.to.lng - a.from.lng) * k, a.from.lat + (a.to.lat - a.from.lat) * k]);
    if (k < 1) a.raf = requestAnimationFrame(step); else meAnim = null;
  };
  a.raf = requestAnimationFrame(step);
  meAnim = a;
}

// ---------------------------------------------------------------------------
// Données : restos + statuts
// ---------------------------------------------------------------------------
// Liste des restos gardée sur le téléphone (24 h) : à l'ouverture suivante la carte s'affiche tout de suite,
// puis la liste est remise à jour en arrière-plan.
const EST_CACHE = 'ydp_est_cache_v3';
const EST_FRESH = 6 * 3600e3; // copie de moins de 6 h : pas retéléchargée (450 Ko à chaque ouverture, le forfait gratuit de Supabase s'arrête à 5 Go par mois)
let estAt = 0;
store.set('ydp_est_cache_v2', null); // ancienne liste (sans les aires d'autoroute) : place libérée
const EST_FIELDS = ['id', 'name', 'brand', 'city', 'address', 'lat', 'lng', 'has_dine_in', 'has_drive', 'on_highway'];
function cachedEstablishments() {
  if (DEMO) return false;
  try {
    const c = JSON.parse(localStorage.getItem(EST_CACHE) || 'null');
    if (!c || Date.now() - c.t > 24 * 3600e3 || !Array.isArray(c.rows)) return false;
    for (const a of c.rows) { const r = {}; EST_FIELDS.forEach((f, i) => { r[f] = a[i]; }); state.establishments.set(r.id, r); }
    if (c.hours) state.hours = c.hours;
    if (c.drive) state.driveHours = c.drive;
    estAt = c.drive ? c.t : 0; // copie d'avant les horaires du drive : à refaire tout de suite
    return state.establishments.size > 0;
  } catch { return false; }
}
async function loadEstablishments() {
  const [rows, oh] = await Promise.all([
    api.listEstablishments(),
    api.openingHours ? api.openingHours().catch(() => ({})) : {},
  ]);
  state.hours = oh?.hours || {};
  state.driveHours = oh?.drive || {};
  const ids = new Set(rows.map((r) => r.id));
  for (const id of [...state.establishments.keys()]) if (!ids.has(id)) { state.markers.get(id)?.marker.remove(); state.markers.delete(id); state.establishments.delete(id); }
  for (const r of rows) state.establishments.set(r.id, { ...state.establishments.get(r.id), ...r });
  if (!DEMO) try { localStorage.setItem(EST_CACHE, JSON.stringify({ t: Date.now(), rows: rows.map((r) => EST_FIELDS.map((f) => r[f])), hours: state.hours, drive: state.driveHours })); } catch {}
  renderMarkers();
  renderCards();
}

// Statuts : un seul appel par zone (get_statuses_in_box, 2° × 3° max, la base décide).
// On charge la zone affichée élargie, et on précharge autour de l'utilisateur dès l'ouverture :
// en dézoomant, les pastilles ont déjà leur couleur (plus de gris en attendant).
const BOX_MAX = { lat: 2, lng: 3 };
const loadedBoxes = []; // { s, w, n, e, t }
function viewBox() {
  if (map.getZoom() < 7) return null;
  const b = map.getBounds(); const c = map.getCenter();
  const dl = Math.min((b.getNorth() - b.getSouth()) / 2 * 1.4, BOX_MAX.lat / 2);
  const dg = Math.min((b.getEast() - b.getWest()) / 2 * 1.4, BOX_MAX.lng / 2);
  return { s: c.lat - dl, n: c.lat + dl, w: c.lng - dg, e: c.lng + dg };
}
function aroundBox(lat, lng) { return { s: lat - 0.6, n: lat + 0.6, w: lng - 0.9, e: lng + 0.9 }; }
function boxCovered(x) {
  const now = Date.now();
  return loadedBoxes.some((b) => now - b.t < REFRESH_MS && b.s <= x.s && b.n >= x.n && b.w <= x.w && b.e >= x.e);
}
let statusTimer;

function applyStatuses(rows) {
  for (const row of rows) {
    const e = state.establishments.get(row.id);
    if (e) { e.status_salle = row.status_salle; e.status_drive = row.status_drive; e.status_at = Date.now(); }
  }
  if (mapMoving) pendingPaint = true; // on repeindra une fois la carte posée
  else { renderMarkers(); renderCards(true); }
  if (state.sheetView === 'detail' && state.selectedId) renderDetail(state.selectedId);
}
// v290 : filtre « Aires d'autoroute » → statuts de toutes les aires de France, à n'importe quel zoom.
let highwayAt = 0;
async function loadHighway(force) {
  if (!force && Date.now() - highwayAt < REFRESH_MS) return;
  highwayAt = Date.now();
  const rows = await api.highwayStatuses().catch(() => null);
  if (rows) applyStatuses(rows); else highwayAt = 0;
}
// v305 : filtre par affluence → affluence de toute la France (avant, seuls les restos autour de soi étaient connus : « Voir 37 restos » sur 3 800).
// La base garde ce calcul 2 min : une zone lue il y a moins de 3 min est plus à jour (ex. son propre signalement), on n'y touche pas.
let franceAt = 0, franceJob = null;
function loadFrance() {
  if (!state.establishments.size || Date.now() - franceAt < 5 * REFRESH_MS) return Promise.resolve();
  return franceJob ||= api.allStatuses().then((groups) => {
    const zones = loadedBoxes.filter((b) => Date.now() - b.t < 3 * REFRESH_MS);
    const fresh = (e) => zones.some((b) => e.lat >= b.s && e.lat <= b.n && e.lng >= b.w && e.lng <= b.e);
    franceAt = Date.now();
    applyStatuses(groups.flatMap((g) => g.ids.filter((id) => { const e = state.establishments.get(id); return e && !fresh(e); }).map((id) => ({ id, status_salle: g.s, status_drive: g.d }))));
  }).catch(() => {}).finally(() => { franceJob = null; });
}

const inflight = new Set();
async function loadBox(x) {
  const key = [x.s, x.w, x.n, x.e].map((v) => v.toFixed(2)).join(',');
  if (inflight.has(key)) return;
  inflight.add(key);
  try {
    const rows = await api.statusesInBox(x.s, x.w, x.n, x.e).catch(() => null);
    if (!rows) return;
    loadedBoxes.push({ ...x, t: Date.now() });
    while (loadedBoxes.length > 12) loadedBoxes.shift();
    applyStatuses(rows);
  } finally {
    inflight.delete(key);
  }
}
// Précharge autour de la position (ou du dernier endroit regardé) avant même la plongée d'entrée.
function preloadAround(lat, lng) { const x = aroundBox(lat, lng); if (!boxCovered(x)) loadBox(x); }
async function refreshStatuses(force = false) {
  if (!state.establishments.size) return;
  const x = viewBox();
  const sel = state.selectedId && state.establishments.get(state.selectedId);
  const jobs = [loadPartners()];
  if (filters.highway) jobs.push(loadHighway(force));
  if (filters.levels.size) jobs.push(loadFrance());
  if (x && (force || !boxCovered(x))) jobs.push(loadBox(x));
  else if (!x && sel) jobs.push(loadBox(aroundBox(sel.lat, sel.lng)));
  await Promise.all(jobs);
}

// ---------------------------------------------------------------------------
// Cartes du bas (restos proches)
// ---------------------------------------------------------------------------
function refPoint() {
  const p = myPosition();
  if (p) return p;
  const c = map.getCenter();
  return { lat: c.lat, lng: c.lng };
}

function chipHtml(label, st) {
  const d = describeStatus(st);
  return `<span class="chip"><span class="dot" style="background:${d.info.color}"></span>${label} · ${esc(d.info.label)}</span>`;
}

// v288 : 24, 25, 31 décembre et 1er janvier. La base ne connaît que les horaires d'une semaine normale : on prévient au lieu d'afficher « Ouvert ».
const jourFete = () => /-(12-24|12-25|12-31|01-01)$/.test(parisDay());
function openLabelHtml(e) {
  const os = restoState(e);
  if (!os) return '';
  if (os.open && jourFete()) return ' · <span class="os-soon">🕒 À vérifier</span>';
  return ` · <span class="${os.open ? (os.closesSoon ? 'os-soon' : 'os-open') : 'os-closed'}">${os.open ? (os.by === 'drive' ? (os.closesSoon ? 'Drive ferme bientôt' : 'Drive ouvert') : os.closesSoon ? 'Ferme bientôt' : 'Ouvert') : 'Fermé'}</span>`;
}
// keep : simple mise à jour des couleurs (chaque minute) → mêmes restos, même ordre, même place dans la liste.
function renderCards(keep = false) {
  const box = $('#cards');
  if (!state.establishments.size) { box.innerHTML = ''; return; }
  const left = keep ? box.scrollLeft : 0, order = keep && left > 0 ? [...box.querySelectorAll('.card')].map((c) => c.dataset.id) : [];
  const ref = refPoint();
  const b = map.getBounds();
  const visible = [...state.establishments.values()].filter((e) => b.contains([e.lng, e.lat]) && passesFilter(e));
  if (!visible.length) {
    box.innerHTML = filtersActive()
      ? '<div class="cards-empty">Aucun restaurant ne correspond à tes filtres ici. <button type="button" class="link-btn" id="btn-funset">Retirer les filtres</button></div>'
      : '<div class="cards-empty">Aucun restaurant dans cette zone. Dézoome ou déplace la carte.</div>';
    const un = $('#btn-funset');
    if (un) un.onclick = () => { clearFilters(); saveFilters(); renderMarkers(); renderCards(); };
    setFocus(null);
    return;
  }
  const dist = (e) => ({ e, d: distanceM(ref.lat, ref.lng, e.lat, e.lng) });
  const near = (es) => es.map(dist).sort((a, b2) => a.d - b2.d);
  const kept = order.map((id) => state.establishments.get(id)).filter((e) => e && passesFilter(e));
  const list = (kept.length
    ? [...kept.map(dist), ...(filters.levels.size ? near(visible.filter((e) => !order.includes(e.id))) : [])] // filtre par niveau : ceux qui viennent d'y entrer, à la suite
    : near(visible)).slice(0, 60);
  const fromMe = !!myPosition();
  box.innerHTML = `<div class="cards-count">${visible.length}<small>resto${visible.length > 1 ? 's' : ''}<br>ici</small></div>` + list.map(({ e, d }) => `
    <button class="card" data-id="${e.id}" type="button">
      <p class="card-title">${partnerOf(e.id) ? '<span class="card-star" title="Partenaire">⭐</span> ' : ''}${partnerOf(e.id)?.offer ? '<span class="card-star" title="Offre du jour">🎁</span> ' : ''}${esc(e.name)}</p>
      <div class="card-sub">${esc(e.city)}${fromMe ? ` · <span class="card-dist">${fmtDistance(d > 150 ? (cachedRoute(e, myPosition()) || estimateRoute(d, ROUTE)).m : d)}</span>` : ''}${openLabelHtml(e)}</div>
      <div class="card-row">
        ${e.has_dine_in ? chipHtml('Salle', salleDoute(e) && !describeStatus(e.status_salle).isLive ? null : e.status_salle) : ''}
        ${e.has_drive ? chipHtml('Drive', e.status_drive) : ''}
      </div>
    </button>`).join('');
  box.scrollLeft = kept.length ? left : 0;
  setFocus(kept.some((e) => e.id === focusId) ? focusId : list[0]?.e.id || null);
}
$('#cards').addEventListener('click', (ev) => {
  const c = ev.target.closest('.card');
  if (c) openDetail(c.dataset.id);
});
let cardsTimer;
let cardsMove = false; // déplacement de carte provoqué par la liste : ne pas reconstruire la liste
map.on('moveend', () => {
  if (cardsMove) { cardsMove = false; cardsSettle = false; } // la liste reste telle quelle
});

// Resto « en avant » : la 1re carte visible à gauche de la liste. Sa pastille est entourée sur la carte.
// (focusId déclaré plus haut)
function setFocus(id) {
  if (focusId && focusId !== id) state.markers.get(focusId)?.el.classList.remove('focus');
  focusId = id;
  if (id) state.markers.get(id)?.el.classList.add('focus');
  for (const c of clusterMarkers) {
    const el = c.getElement();
    el.classList.toggle('focus', !!id && el.dataset.ids.split(',').includes(id));
  }
  document.querySelectorAll('#cards .card').forEach((c) => c.classList.toggle('focus', c.dataset.id === id));
}
function leftCard() {
  const box = $('#cards');
  const left = box.getBoundingClientRect().left;
  let best = null, bestD = Infinity;
  box.querySelectorAll('.card').forEach((c) => {
    const d = Math.abs(c.getBoundingClientRect().left - left);
    if (d < bestD) { bestD = d; best = c; }
  });
  return best;
}
// PC : la molette fait défiler la liste horizontalement, et on peut la faire glisser à la souris.
{
  const box = $('#cards');
  box.addEventListener('wheel', (ev) => {
    if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
    ev.preventDefault();
    box.scrollBy({ left: ev.deltaY, behavior: 'auto' });
  }, { passive: false });
  let drag = null;
  box.addEventListener('mousedown', (ev) => { if (ev.button === 0) drag = { x: ev.clientX, left: box.scrollLeft, moved: false }; });
  window.addEventListener('mousemove', (ev) => {
    if (!drag) return;
    const dx = ev.clientX - drag.x;
    if (Math.abs(dx) > 4) { drag.moved = true; box.style.scrollSnapType = 'none'; box.classList.add('dragging'); }
    if (drag.moved) box.scrollLeft = drag.left - dx;
  });
  window.addEventListener('mouseup', () => {
    if (!drag) return;
    const moved = drag.moved; drag = null;
    box.style.scrollSnapType = ''; box.classList.remove('dragging');
    if (moved) box.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); }, { capture: true, once: true });
  });
}

// Quand on fait défiler la liste, la carte suit le resto mis en avant.
let scrollTimer;
$('#cards').addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    const c = leftCard();
    if (!c || c.dataset.id === focusId) return;
    setFocus(c.dataset.id);
    const e = state.establishments.get(c.dataset.id);
    if (!e) return;
    cardsMove = true;
    const hidden = !state.markers.get(e.id)?.onMap;
    map.easeTo({
      center: [e.lng, e.lat],
      zoom: hidden ? Math.min(Math.max(map.getZoom() + 1.5, 14), 16) : map.getZoom(),
      offset: [0, -70],
      duration: 600,
    });
  }, 160);
}, { passive: true });

// ---------------------------------------------------------------------------
// Feuille du bas
// ---------------------------------------------------------------------------
// Connexion depuis l'écran d'accueil : le formulaire s'affiche DANS la page bleue.
let authInWelcome = false;
function welcomeForm(on) {
  authInWelcome = on;
  $('#welcome').classList.toggle('with-form', on);
  $('#welcome-form').hidden = !on;
  if (!on) $('#welcome-form').innerHTML = '';
}
function openSheet(view, html) {
  document.getElementById('my-rank')?.remove();
  document.getElementById('nudge')?.remove(); // le rappel « Tu es chez… » ne doit pas cacher le haut d'une feuille
  const zp = document.getElementById('zone-pick'); if (zp) zp.hidden = true;
  if (authInWelcome && view === 'auth' && !$('#welcome').hidden) {
    state.sheetView = view;
    $('#sheet-body').innerHTML = '';
    $('#welcome-form').innerHTML = html;
    $('#welcome').scrollTop = 0;
    return;
  }
  state.sheetView = view;
  $('#sheet-body').innerHTML = html;
  // Profil (compte, personnalisation, profil public) : plein écran sur téléphone, toute la hauteur sur PC.
  const full = ['account', 'custom', 'public'].includes(view);
  // Fiche resto : monte jusqu'en haut, mais la carte reste visible autour (pas en plein écran comme le profil).
  $('#sheet').classList.toggle('tall', view === 'detail');
  $('#sheet').classList.toggle('full', full);
  document.documentElement.classList.toggle('sheet-full', full);
  $('#sheet').hidden = false;
  $('#backdrop').hidden = false;
  $('#sheet-body').scrollTop = 0;
  requestAnimationFrame(updateScrollHints);
  [250, 700, 1500].forEach((t) => setTimeout(updateScrollHints, t));
  $('#cards').style.visibility = 'hidden';
}
function closeSheet() {
  document.getElementById('my-rank')?.remove();
  detailShown = null;
  document.documentElement.classList.remove('sheet-full');
  if (authInWelcome) { welcomeForm(false); state.sheetView = null; return; }
  state.sheetView = null;
  $('#sheet').hidden = true;
  $('#backdrop').hidden = true;
  $('#cards').style.visibility = '';
  if (state.selectedId) {
    state.markers.get(state.selectedId)?.el.classList.remove('selected');
    state.selectedId = null;
  }
  if (state.user && introDone && !store.get('ydp_tuto')) setTimeout(maybeShowTuto, 350);
}
$('#backdrop').addEventListener('click', closeSheet);

// Flèches de défilement de la feuille : ↓ s'il reste du contenu en bas (ex. bouton Signaler), ↑ une fois descendu.
// Classement : « ma place » = barre posée sur l'écran (hors de la feuille), toujours à 10 px du bas visible,
// alignée sur la liste. Retirée dès qu'on change d'onglet ou qu'on ferme la feuille.
function myRankBar(html) {
  let el = document.getElementById('my-rank');
  if (!html) { el?.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'my-rank'; el.className = 'lb-me lb-me-fixed'; document.body.appendChild(el); }
  el.innerHTML = html;
  alignMyRank();
}
function alignMyRank() {
  const el = document.getElementById('my-rank'), l = document.getElementById('lb-list');
  if (!el) return;
  if (!l || state.sheetView !== 'account' || $('#sheet').hidden) { el.remove(); return; }
  const r = l.getBoundingClientRect();
  if (!r.width) return;
  el.style.left = `${r.left}px`; el.style.width = `${r.width}px`;
}
window.addEventListener('resize', alignMyRank);
function updateScrollHints() {
  const b = $('#sheet-body');
  const more = b.scrollHeight - b.clientHeight - b.scrollTop > 40;
  $('#hint-down').hidden = $('#sheet').hidden || !more || !!document.getElementById('my-rank'); // classement : ma place collée en bas à la place de la flèche
  $('#hint-up').hidden = $('#sheet').hidden || b.scrollTop < 80;
}
$('#sheet-body').addEventListener('scroll', updateScrollHints, { passive: true });
new MutationObserver(() => requestAnimationFrame(updateScrollHints)).observe($('#sheet-body'), { childList: true, subtree: true });
window.addEventListener('resize', updateScrollHints);
// Images (avatar, ruban…) et animation d'ouverture changent la hauteur après coup : on revérifie.
$('#sheet-body').addEventListener('load', () => requestAnimationFrame(updateScrollHints), true);
['transitionend', 'animationend'].forEach((ev) => $('#sheet').addEventListener(ev, updateScrollHints));
if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(updateScrollHints)).observe($('#sheet-body'));
$('#hint-down').addEventListener('click', () => { const b = $('#sheet-body'); b.scrollTo({ top: b.scrollHeight, behavior: 'smooth' }); });
$('#hint-up').addEventListener('click', () => $('#sheet-body').scrollTo({ top: 0, behavior: 'smooth' }));
$('.sheet-grip').addEventListener('click', closeSheet);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });

const ICON = {
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
  google: '<svg class="g-ico" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>',
};

// ---------------------------------------------------------------------------
// Avis des utilisateurs (table feedback, lue dans Supabase)
// ---------------------------------------------------------------------------
function openFeedback() {
  openSheet('feedback', `
    <div class="sheet-head">
      <div class="grow"><h2>Ton avis</h2><div class="sub">Un bug, une idée, une info fausse sur un resto ? Dis-nous tout.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <textarea id="fb-text" class="select" rows="6" maxlength="2000" placeholder="Ex. : le drive du McDo de … est fermé le dimanche" style="width:100%;font-size:16px;resize:vertical"></textarea>
    <button type="button" class="btn btn-primary" id="fb-send" style="margin-top:10px">Envoyer</button>
    <p class="muted" style="font-size:12.5px">Ou par e-mail : contact.yadupeuple@gmail.com</p>
    <div id="fb-mine"></div>`);
  $('#btn-close').onclick = closeSheet;
  loadMyFeedback();
  setTimeout(() => $('#fb-text')?.focus(), 80);
  $('#fb-send').onclick = async () => {
    const btn = $('#fb-send'); btn.disabled = true;
    try {
      const ctx = [`v${APP_VERSION}`, state.selectedId ? `resto ${state.selectedId}` : '', navigator.userAgent.slice(0, 200)].filter(Boolean).join(' | ');
      const r = await api.submitFeedback($('#fb-text').value, ctx);
      toast(r?.message || 'Merci !');
      if (r?.ok) closeSheet(); else btn.disabled = false;
    } catch (err) { toast(err.message || 'Envoi impossible pour le moment.'); btn.disabled = false; }
  };
}

// ---------- Réponses aux avis (v295, idée d'Alexis) ----------
const dayLabel = (iso) => new Date(iso).toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris', day: 'numeric', month: 'long' });
const myFeedbackHtml = (x) => `<div class="adm-fb"><small>${dayLabel(x.created_at)}${x.about ? ` · ${esc(x.about)}` : ''}</small>${esc(x.message)}${x.reply
  ? `<div class="adm-reply"><small>Réponse d'Alexis · ${dayLabel(x.replied_at)}</small>${esc(x.reply)}</div>` : ''}</div>`;
async function loadMyFeedback() {
  if (!state.user) return;
  const list = await api.myFeedback().catch(() => null);
  const box = document.getElementById('fb-mine');
  if (!box || !list?.length) return;
  box.innerHTML = `<div class="section-title">Tes avis</div>${list.map(myFeedbackHtml).join('')}`;
  requestAnimationFrame(updateScrollHints);
  const ids = list.filter((x) => x.unread).map((x) => x.id);
  if (ids.length) api.markFeedbackRead(ids);
}
// À l'ouverture de l'appli : la réponse s'affiche dès que la carte est posée et que rien d'autre n'est ouvert.
let repliesAt = 0, replyWait = null;
async function checkReplies() {
  if (!state.user || DEMO || replyWait || Date.now() - repliesAt < 5 * 60e3) return;
  repliesAt = Date.now();
  const list = await api.myFeedback().catch(() => null);
  const fresh = (list || []).filter((x) => x.unread);
  if (!fresh.length || replyWait) return;
  const stop = () => { clearInterval(replyWait); replyWait = null; };
  replyWait = setInterval(() => {
    if (!state.user) { stop(); return; }
    // Le petit guide passe d'abord (1re ouverture sur ce téléphone), et jamais deux fenêtres à la fois.
    if (!introDone || state.sheetView || document.hidden || (!store.get('ydp_tuto') && !deepLink)
      || document.body.classList.contains('intro') || document.querySelector('.badge-pop, .tuto-pop')) return;
    stop();
    showReply(fresh);
  }, 800);
}
function showReply(list) {
  const x = list[0], left = list.length - 1;
  const mine = x.message.length > 180 ? `${x.message.slice(0, 180).trim()}…` : x.message;
  document.getElementById('nudge')?.remove();
  const el = document.createElement('div');
  el.className = 'badge-pop reply-pop';
  el.innerHTML = `
    <div class="bp-card" role="dialog" aria-label="Réponse à ton avis">
      <div class="tuto-icon">💬</div>
      <div class="bp-name">Alexis t'a répondu</div>
      <div class="rep-mine"><small>Ton avis du ${dayLabel(x.created_at)}${x.about ? ` · ${esc(x.about)}` : ''}</small>${esc(mine)}</div>
      <div class="rep-text">${esc(x.reply)}</div>
      <button type="button" class="btn btn-primary bp-btn">${left ? `Suivante (encore ${left})` : "D'accord"}</button>
    </div>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  $('.bp-btn', el).onclick = () => {
    api.markFeedbackRead([x.id]);
    el.classList.remove('show'); el.classList.add('hide');
    setTimeout(() => { el.remove(); if (left) showReply(list.slice(1)); }, 260);
  };
}
// Côté Alexis : répondre depuis le tableau de bord
const QUICK_REPLIES = ["Merci, c'est corrigé !", 'Merci pour ton avis, on regarde ça.', "Merci pour l'idée, c'est noté !"];
function openReply(x) {
  openSheet('reply', `
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
      <div class="grow"><h2>Répondre à ${esc(x.pseudo)}</h2><div class="sub">Ta réponse s'affichera à sa prochaine ouverture de l'appli.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <div class="adm-fb">${x.context ? `<small>${esc(x.context.split(' | Mozilla')[0])}</small>` : ''}${esc(x.message)}</div>
    <div class="rep-quick">${QUICK_REPLIES.map((q) => `<button type="button" class="chip chip-btn">${esc(q)}</button>`).join('')}</div>
    <textarea id="rep-text" class="select" rows="5" maxlength="1000" placeholder="Ta réponse" style="width:100%;font-size:16px;font-weight:500;resize:vertical">${esc(x.reply || '')}</textarea>
    <button type="button" class="btn btn-primary" id="rep-send" style="margin-top:10px">Envoyer la réponse</button>`);
  $('#btn-close').onclick = closeSheet;
  $('#btn-back').onclick = () => openDashboard();
  const t = $('#rep-text');
  document.querySelectorAll('.rep-quick button').forEach((b, i) => b.onclick = () => { t.value = QUICK_REPLIES[i]; t.focus(); });
  $('#rep-send').onclick = async () => {
    const btn = $('#rep-send'); btn.disabled = true;
    try {
      const r = await api.replyFeedback(x.id, t.value);
      toast(r?.message || 'Réponse envoyée.');
      if (r?.ok) openDashboard(); else btn.disabled = false;
    } catch (err) { toast(err.message || 'Envoi impossible pour le moment.'); btn.disabled = false; }
  };
}
// « Une info est fausse ? » depuis une fiche : arrive dans les avis (table feedback) avec le resto en contexte.
// Pas besoin de compte. Rien n'est corrigé tout seul : Alexis vérifie puis corrige dans la base.
function openWrongInfo(id, first = null) {
  const e = state.establishments.get(id);
  if (!e) return;
  const opts = [
    ...(e.has_drive && e.has_dine_in
      ? [['hours', '🕒', 'Horaires de la salle faux'], ['hours_drive', '🕒', 'Horaires du drive faux']]
      : [['hours', '🕒', 'Les horaires sont faux']]),
    e.has_drive ? ['nodrive', '🚗', "Il n'y a pas de drive"] : ['drive', '🚗', 'Il y a un drive'],
    ['closed', '🔒', 'Fermé définitivement'],
    ['place', '📍', 'Mal placé sur la carte'],
    ['name', '✏️', 'Nom ou adresse faux'],
    ['other', '💬', 'Autre chose'],
  ];
  let pick = null;
  openSheet('wrong-info', `
    <div class="sheet-head">
      <div class="grow"><h2>Une info est fausse ?</h2><div class="sub">${esc(e.name)}${e.city ? ` · ${esc(e.city)}` : ''}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <div class="wi-opts">${opts.map(([k, emo, label]) => `<button type="button" class="wi-opt" data-k="${k}"><span class="emo emo-flat">${emo}</span>${esc(label)}</button>`).join('')}</div>
    <textarea id="wi-text" class="select" rows="3" maxlength="500" placeholder="Précise si tu veux. Ex. : drive ouvert jusqu'à 1 h du matin, 2 h le samedi"></textarea>
    <button type="button" class="btn btn-primary" id="wi-send" disabled>Envoyer</button>
    <p class="muted wi-note">Merci ! On vérifie puis on corrige pour tout le monde.</p>`);
  $('#btn-close').onclick = () => renderDetail(id); // retour à la fiche sans recompter une vue partenaire
  document.querySelectorAll('#sheet-body .wi-opt').forEach((b) => b.onclick = () => {
    pick = b.dataset.k;
    document.querySelectorAll('#sheet-body .wi-opt').forEach((x) => x.classList.toggle('on', x === b));
    $('#wi-send').disabled = false;
  });
  if (first) document.querySelector(`#sheet-body .wi-opt[data-k="${first}"]`)?.click();
  $('#wi-send').onclick = async () => {
    const btn = $('#wi-send');
    const opt = opts.find((o) => o[0] === pick);
    if (!opt) return;
    btn.disabled = true;
    const detail = $('#wi-text').value.trim();
    const msg = `Info fausse : ${opt[2]}${detail ? ` — ${detail}` : ''}`;
    const ctx = [`info fausse (${pick})`, `${e.name}${e.city ? ` (${e.city})` : ''}`, `resto ${id}`, `v${APP_VERSION}`].join(' | ');
    try {
      const r = await api.submitFeedback(msg, ctx);
      toast(r?.ok ? 'Merci, c\'est noté ! On vérifie 👍' : (r?.message || 'Envoi impossible pour le moment.'), 3500);
      if (r?.ok) renderDetail(id); else btn.disabled = false;
    } catch (err) { toast(err.message || 'Envoi impossible pour le moment.'); btn.disabled = false; }
  };
}

// ---------------------------------------------------------------------------
// Installer l'appli sur l'écran d'accueil (ceux qui l'installent reviennent bien plus souvent)
// ---------------------------------------------------------------------------
let installEvent = null;
window.addEventListener('beforeinstallprompt', (ev) => { ev.preventDefault(); installEvent = ev; });
window.addEventListener('appinstalled', () => { installEvent = null; track('raccourci-ajoute'); toast("Raccourci ajouté ✅ Retrouve-le sur ton écran d'accueil."); });
const isStandalone = () => window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function canInstall() { return !isStandalone() && !inAppName() && (!!installEvent || isIos() || /Android/.test(navigator.userAgent)); }
async function installApp() {
  if (installEvent) {
    const ev = installEvent; installEvent = null;
    ev.prompt();
    try { await ev.userChoice; } catch {}
    return;
  }
  const steps = isIos()
    ? ['Ouvre cette page dans <b>Safari</b>.', 'Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).', 'Choisis <b>Sur l\'écran d\'accueil</b>, puis <b>Ajouter</b>.']
    : ['Touche les <b>3 points</b> en haut à droite du navigateur.', 'Choisis <b>Ajouter à l\'écran d\'accueil</b> (ou <b>Installer l\'application</b>).', 'Valide. Ton téléphone peut parler d\'installation, mais ça crée juste l\'icône.'];
  openSheet('install', `
    <div class="sheet-head">
      <div class="grow"><h2>Ajouter un raccourci</h2><div class="sub">Juste une icône sur ton écran d'accueil, rien à télécharger dans un store.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <ol class="gps-steps">${steps.map((t) => `<li>${t}</li>`).join('')}</ol>`);
  $('#btn-close').onclick = closeSheet;
}

// ---------------------------------------------------------------------------
// Partage (WhatsApp, Snapchat, Facebook, Instagram via le menu du téléphone…)
// ---------------------------------------------------------------------------
const APP_URL = 'https://yadupeuple.fr/';
const APP_VERSION = (import.meta.url.match(/v=(\d+)/) || [])[1] || '?';
function openShare(e = null) {
  // Lien d'invitation perso : ?p=CODE (parrainage). Sur une fiche : ?r=resto (+ code si connecté).
  const code = state.profile?.ref_code;
  const params = [e ? `r=${e.id}` : '', code ? `p=${code}` : ''].filter(Boolean).join('&');
  const url = params ? `${APP_URL}?${params}` : APP_URL;
  const text = e
    ? `${e.name} : y'a du peuple en ce moment ? Regarde l'affluence en direct 👉`
    : "Y'a du peuple ? L'affluence des fast-foods en direct, salle et drive 🍔👉";
  const full = `${text} ${url}`;
  const u = encodeURIComponent(url), t = encodeURIComponent(full);
  // [nom, fond, lien, logo officiel]
  const links = [
    ['WhatsApp', '#25D366', `https://wa.me/?text=${t}`, 'whatsapp'],
    ['Instagram', 'linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF 75%,#515BD4)', 'instagram', 'instagram'],
    ['Snapchat', '#FFFC00', `https://www.snapchat.com/scan?attachmentUrl=${u}`, 'snapchat'],
    ['Facebook', '#0866FF', `https://www.facebook.com/sharer/sharer.php?u=${u}`, 'facebook'],
    ['Messenger', '#0084FF', `fb-messenger://share/?link=${u}`, 'messenger'],
    ['X', '#000000', `https://twitter.com/intent/tweet?text=${t}`, 'x'],
    ['Telegram', '#26A5E4', `https://t.me/share/url?url=${u}&text=${encodeURIComponent(text)}`, 'telegram'],
    ['SMS', '#14B8A6', `sms:?&body=${t}`, null],
    ['E-mail', '#0B1F3A', `mailto:?subject=${encodeURIComponent("Y'a du peuple ?")}&body=${t}`, null],
  ];
  const logo = (n, key, c) => key
    ? `<svg viewBox="0 0 24 24" class="brand-ico"><path fill="${c === '#FFFC00' ? '#000' : '#fff'}" d="${BRAND_PATHS[key]}"/></svg>`
    : (n === 'SMS' ? '💬' : '✉️');
  openSheet('share', `
    <div class="sheet-head">
      <div class="grow"><h2>${e ? 'Partager ce resto' : 'Inviter des amis'}</h2><div class="sub">Plus on est nombreux à signaler, plus l'info est fiable.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    ${navigator.share ? `<button class="btn btn-primary" id="share-native">${ICON.share}Partager</button>` : ''}
    <div class="share-grid">${links.map(([n, c, href, key]) => `
      <a class="share-item" href="${href === 'instagram' ? 'https://www.instagram.com/direct/inbox/' : href}" ${href === 'instagram' ? 'data-insta="1"' : ''} target="_blank" rel="noopener"><span class="share-ico" style="background:${c}">${logo(n, key, c)}</span>${n}</a>`).join('')}
      <button type="button" class="share-item" id="share-copy"><span class="share-ico" style="background:#E5E7EB;color:#0B1F3A">🔗</span>Copier le lien</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin-top:10px">Instagram : le lien est copié automatiquement, il suffit de le coller dans un message ou une story.</p>`);
  const insta = document.querySelector('[data-insta]');
  if (insta) insta.addEventListener('click', () => { navigator.clipboard?.writeText(full).then(() => toast('Lien copié : colle-le dans Instagram'), () => {}); });
  $('#btn-close').onclick = () => (e ? renderDetail(e.id) : closeSheet());
  const nat = document.querySelector('#share-native');
  if (nat) nat.onclick = () => navigator.share({ title: "Y'a du peuple ?", text, url }).catch(() => {});
  $('#share-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(full); toast('Lien copié ✅'); }
    catch { toast(url, 5000); }
  };
}

// ---------------------------------------------------------------------------
// Fiche restaurant
// ---------------------------------------------------------------------------
const detailExtra = new Map(); // id -> { history: {salle, drive}, calmer }

function serviceBlock(e, service) {
  const st = service === 'salle' ? e.status_salle : e.status_drive;
  let d = describeStatus(st);
  if (service === 'salle' && !d.isLive && !d.closed && salleDoute(e)) d = { ...d, level: null, info: { ...NO_INFO, label: 'Peut-être fermée' }, line: 'La salle ferme souvent à 22h ou 23h' };
  const hist = detailExtra.get(e.id)?.history?.[service];
  const waitHtml = service === 'drive' && st?.wait && WAIT_INFO[st.wait]
    ? `<div class="service-wait"><span class="emo">🚗</span>File au drive : ${WAIT_INFO[st.wait].label}</div>` : '';
  const histHtml = hist && hist.length && !state.user
    ? `<button type="button" class="hist-lock" data-join>🔒 Derniers signalements (${hist.length}) · crée ton compte pour les voir</button>`
    : hist && hist.length ? `
    <details class="history">
      <summary>Derniers signalements (${hist.length})</summary>
      <ul>${hist.map((h) => `<li><span class="dot" style="width:9px;height:9px;border-radius:50%;background:${levelInfo(h.level).color}"></span>${esc(levelInfo(h.level).label)}<span class="muted" style="margin-left:auto">${ago(h.minutes_ago)}</span></li>`).join('')}</ul>
    </details>` : '';
  return `
    <div class="service">
      <div class="service-top"><span class="service-name">${service === 'salle' ? 'En salle' : 'Au drive'}</span></div>
      <div class="level-badge"><span class="dot" style="background:${d.info.color}"></span>${esc(d.info.label)}</div>
      <div class="service-line">${esc(d.line)}</div>
      ${waitHtml}
      ${histHtml}
    </div>`;
}

const DAY_SHORT = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
let curveDay = null; // jour affiché dans le graphique (0 = dimanche), null = aujourd'hui

function liveStatusOf(e) {
  const st = mainStatus(e);
  return st && (st.state === 'recent' || st.state === 'a_confirmer') && !st.uncertain && st.level ? st : null;
}

function curveHtml(e, profile, loading = false) {
  const { h, dow } = parisNow();
  if (loading) {
    // Courbe pas encore chargée : barres grises qui clignotent (évite d'afficher la courbe type 1 s avant la vraie)
    const bars = [30, 45, 70, 55, 35, 30, 40, 65, 80, 60, 40, 25].map((v) => `<div class="bar bar-wait" style="height:${v}%"></div>`).join('');
    return `
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${bars}</div>
        <div class="bar-labels"><span></span></div>
      </div>`;
  }
  if (!profile) {
    // Pas d'estimation pour ce resto : courbe type des fast-foods
    const hours = [];
    const ohT = state.hours?.[e.id], dT = gDay(dow);
    for (let t = 11; t <= 22; t++) if (openDuringHour(ohT, dT, t) !== false) hours.push(t);
    if (!hours.length) for (let t = 11; t <= 22; t++) hours.push(t);
    const heights = { calme: 25, modere: 50, frequente: 75, tres_frequente: 100 };
    const bars = hours.map((t) => {
      const lvl = theoryLevelAt(t + 0.25, dow);
      const info = lvl ? LEVEL_INFO[lvl] : NO_INFO;
      const now = Math.floor(h) === t ? ' now' : '';
      return `<div class="bar${now}" style="height:${lvl ? heights[lvl] : 6}%;background:${info.color}" title="${t}h : ${info.label}"></div>`;
    }).join('');
    const labels = hours.map((t) => `<span>${t % 2 === 1 ? t + 'h' : ''}</span>`).join('');
    return `
      <div class="curve">
        <h3>Affluence habituelle aujourd'hui</h3>
        <div class="bars">${bars}</div>
        <div class="bar-labels">${labels}</div>
        <div class="curve-note">Courbe type des fast-foods : pas encore de données propres à ce resto.</div>
      </div>`;
  }
  const todayG = gDay(h < 5 ? (dow === 1 ? 7 : dow - 1) : dow);
  const day = curveDay ?? todayG;
  const isToday = day === todayG;
  const nowH = Math.floor(h);
  const live = isToday ? liveStatusOf(e) : null;
  const hours = dayHours(profile, day, state.hours?.[e.id]);
  const tabs = [1, 2, 3, 4, 5, 6, 0].map((d) =>
    `<button type="button" class="day-tab${d === day ? ' on' : ''}" data-day="${d}">${d === todayG ? 'Auj.' : DAY_SHORT[d]}</button>`).join('');
  let body;
  if (!hours.length) {
    body = '<div class="curve-note">Fermé ou pas assez de passage ce jour-là.</div>';
  } else {
    const bars = hours.map((x) => {
      const isNow = isToday && x.h === nowH;
      let lvl = levelFromPercent(x.v);
      let height = Math.max(4, x.v || 0);
      let cls = isNow ? ' now' : '';
      let title = `${x.h}h : ${lvl ? LEVEL_INFO[lvl].label : 'calme'} d'habitude`;
      if (isNow && live) {
        // Un signalement récent remplace l'habitude pour l'heure actuelle
        lvl = live.level;
        height = { calme: 25, modere: 50, frequente: 75, tres_frequente: 100 }[lvl];
        cls += ' live';
        title = `Maintenant : ${LEVEL_INFO[lvl].label} (signalé)`;
      }
      const info = lvl ? LEVEL_INFO[lvl] : NO_INFO;
      return `<div class="bar${cls}" style="height:${height}%;background:${info.color}" title="${esc(title)}"></div>`;
    }).join('');
    const labels = hours.map((x, i) => `<span>${x.h % 3 === 0 ? x.h + 'h' : ''}</span>`).join('');
    body = `<div class="bars">${bars}</div><div class="bar-labels">${labels}</div>`;
  }
  const note = live
    ? '<span class="live-dot"></span> Barre de l\'heure actuelle : signalement en direct.'
    : 'Notre estimation, selon le jour, l\'heure, l\'enseigne et le quartier. Vos signalements prennent le dessus.';
  return `
    <div class="curve">
      <h3>Affluence habituelle</h3>
      <div class="day-tabs">${tabs}</div>
      ${body}
      <div class="curve-note">${note}</div>
    </div>`;
}

const osClass = (os) => (os.open ? (os.closesSoon ? 'os-soon' : 'os-open') : 'os-closed');
function hoursHtml(e) {
  const h = state.hours?.[e.id];
  const os = openState(h);
  if (!os) return '';
  const fete = jourFete();
  const both = e.has_drive && e.has_dine_in; // v298 : toujours deux colonnes ; si on ne connaît qu'un des deux horaires, on l'affiche des deux côtés avec la question en dessous
  const today = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'long' }).format(new Date());
  const dh = knownDrive(e) ? state.driveHours[e.id] : h;
  const lines = hoursLines(both || !e.has_drive ? h : dh);
  const dLines = both ? hoursLines(dh) : [];
  const salle = both && salleDoute(e) ? { open: true, closesSoon: true, label: 'Peut-être fermée' } : os;
  const rows = lines.map((l, k) =>
    `<li class="${l.name.toLowerCase() === today ? 'today' : ''}"><span>${l.name}</span><span>${esc(l.text)}</span>${both ? `<span>${esc(dLines[k].text)}</span>` : ''}</li>`).join('');
  const main = both ? null : restoState(e);
  const label = fete ? '<span class="os-soon">🕒 Jour de fête : horaires à vérifier</span>'
    : both ? `<span class="hours-two"><span><b>Salle</b> <span class="${osClass(salle)}">${esc(salle.label.replace('ouvre demain à', 'ouvre à'))}</span></span><span><b>Drive</b> <span class="${osClass(svcState(e, 'drive'))}">${esc(svcState(e, 'drive').label.replace('ouvre demain à', 'ouvre à'))}</span></span></span>`
    : `<span class="${osClass(main)}">${esc(main.label)}</span>`;
  return `<details class="hours${both ? ' hours-both' : ''}">
    <summary>${label}</summary>
    <ul>${both ? '<li class="hours-head"><span></span><span>Salle</span><span>Drive</span></li>' : ''}${rows}</ul>
    ${both && !knownDrive(e) ? '<button type="button" class="hours-ask" data-ask-drive>Le drive a un autre horaire ? Dis-le-nous</button>' : ''}
    ${both && salleFloue(e) ? '<p class="hours-note">La salle peut fermer plus tôt, vers 22h ou 23h.</p><button type="button" class="hours-ask" data-ask-salle>Tu connais l\'heure ? Dis-le-nous</button>' : ''}
  </details>`;
}

// Vrai trajet par la route (OSRM, gratuit) : seulement à l'ouverture d'une fiche ; sinon on garde l'estimation.
const routeCache = new Map();
const routeKey = (e, p) => `${e.id}|${p.lat.toFixed(3)}|${p.lng.toFixed(3)}`;
function cachedRoute(e, p) { const r = routeCache.get(routeKey(e, p)); return r && r.m ? r : null; }
async function refineRoute(e, p) {
  const key = routeKey(e, p);
  const prev = routeCache.get(key);
  if (prev && !(prev.failed && Date.now() - prev.failed > 60000)) return;
  routeCache.set(key, {});
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 6000);
    const url = `https://router.project-osrm.org/route/v1/driving/${p.lng.toFixed(5)},${p.lat.toFixed(5)};${e.lng.toFixed(5)},${e.lat.toFixed(5)}?overview=false&alternatives=false&steps=false`;
    const res = await fetch(url, { signal: ctl.signal });
    clearTimeout(timer);
    const j = await res.json();
    const rt = j?.code === 'Ok' && j.routes?.[0];
    if (!rt) { routeCache.set(key, { failed: Date.now() }); return; }
    const r = { m: rt.distance, min: Math.max(1, Math.round(rt.duration / 60)) };
    routeCache.set(key, r);
    const dist = $('#route-dist'), time = $('#route-time');
    if (dist && time && state.selectedId === e.id) {
      dist.innerHTML = `<span class="emo emo-pin">📍</span>${fmtDistance(r.m)}`;
      time.innerHTML = `<span class="emo">🚗</span>${fmtDuration(r.min)} de trajet`;
    }
    const sub = document.querySelector(`#cards .card[data-id="${e.id}"] .card-dist`);
    if (sub) sub.textContent = fmtDistance(r.m);
  } catch { routeCache.set(key, { failed: Date.now() }); }
}

function routeHtml(e) {
  const p = myPosition();
  if (!p) {
    return `<div class="route"><button type="button" class="chip chip-btn" id="btn-route-gps"><span class="emo emo-pin">📍</span>Voir le temps de trajet</button>${goHtml(e)}</div>`;
  }
  const d = distanceM(p.lat, p.lng, e.lat, e.lng);
  const real = d > 150 ? cachedRoute(e, p) : null;
  const r = real || estimateRoute(d, ROUTE);
  const approx = real ? '' : '≈ ';
  const parts = [`<span class="chip" id="route-dist"><span class="emo emo-pin">📍</span>${d > 150 ? approx + fmtDistance(r.m) : fmtDistance(d)}</span>`];
  if (d > 150) {
    parts.push(`<span class="chip" id="route-time"><span class="emo">🚗</span>${approx}${fmtDuration(r.min)} de trajet</span>`);
    if (!real) setTimeout(() => refineRoute(e, p), 0);
  }
  if (e.has_drive) {
    const w = e.status_drive?.wait && WAIT_INFO[e.status_drive.wait];
    parts.push(w
      ? `<span class="chip">+ file au drive : ${w.short} voitures</span>`
      : `<span class="chip chip-muted">Voitures au drive : pas d'info récente</span>`);
  }
  // « S'y rendre » juste après le trajet (la file du drive passe en dessous)
  parts.splice(d > 150 ? 2 : 1, 0, goHtml(e));
  return `<div class="route">${parts.join('')}</div>`;
}
// « S'y rendre » : ouvre Google Maps (l'appli si elle est installée) en itinéraire voiture.
// Sur iPhone (v284) : le bouton propose le choix Plans (Apple) ou Google Maps.
function goHtml(e) {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.lng}&travelmode=driving`;
  if (!isIos()) return `<a class="chip chip-go" href="${url}" target="_blank" rel="noopener" id="btn-go"><span class="emo emo-flat">🧭</span>S'y rendre</a>`;
  const apple = `https://maps.apple.com/?daddr=${e.lat},${e.lng}&dirflg=d&q=${encodeURIComponent(e.name)}`;
  return `<button type="button" class="chip chip-go" id="btn-go" data-apple="${esc(apple)}" data-google="${esc(url)}"><span class="emo emo-flat">🧭</span>S'y rendre</button>`;
}
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('button#btn-go');
  if (!b) return;
  b.outerHTML = `<a class="chip chip-go" href="${b.dataset.apple}" target="_blank" rel="noopener">Plans</a>`
    + `<a class="chip chip-go" href="${b.dataset.google}" target="_blank" rel="noopener">Google Maps</a>`;
});

// Resto dont la fiche est affichée : quand on la redessine (jour du graphique, rafraîchissement…), on garde la position de défilement.
let detailShown = null;
// v286 : après 3 fiches regardées sans compte, petite carte d'invitation (✕ = pas avant 3 jours)
function joinCardHtml() {
  if (state.user || DEMO && !new URLSearchParams(location.search).has('join')) return '';
  if ((+store.get('ydp_views_noacc') || 0) < 3) return '';
  if (Date.now() - (+store.get('ydp_joincard_x') || 0) < 3 * 864e5) return '';
  return `<div class="join-card" id="join-card"><button type="button" class="join-x" id="join-card-x" aria-label="Fermer">✕</button>
    <b>Tu aimes l'appli ? 🙌</b><span>Crée ton compte en 10 secondes pour signaler et gagner des points.</span>
    <button type="button" class="btn btn-primary" data-join>Créer mon compte</button></div>`;
}

function renderDetail(id) {
  const e = state.establishments.get(id);
  if (!e) return;
  const keepScroll = state.sheetView === 'detail' && detailShown === id && !$('#sheet').hidden ? $('#sheet-body').scrollTop : null;
  const foldKey = (d) => d.className + (d.closest('.service')?.querySelector('.service-name')?.textContent || '');
  const unfolded = keepScroll === null ? [] : [...document.querySelectorAll('#sheet-body details[open]')].map(foldKey); // horaires ou historique ouverts : ils le restent
  const profile = detailExtra.get(id)?.profile || null;
  const curveLoading = !detailExtra.has(id);
  const calmer = detailExtra.get(id)?.calmer;
  const fav = state.favorites.has(id);
  const back = detailBack?.for === id ? state.establishments.get(detailBack.from) : null;
  const html = `
    ${back ? `<button type="button" class="back-link" id="btn-detail-back">‹ Retour à ${esc(back.name)}</button>` : ''}
    <div class="sheet-head">
      <div class="grow">
        <h2>${esc(e.name)}</h2>
        <div class="sub">${esc((e.address || '').replace(/\n/g, ', '))}</div>
      </div>
      <button class="round-btn" id="btn-share" aria-label="Partager">${ICON.share}</button>
      <button class="round-btn ${fav ? 'fav-on' : ''}" id="btn-fav" aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}">${ICON.star}</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    ${hoursHtml(e)}
    ${routeHtml(e)}
    ${joinCardHtml()}
    ${partnerHtml(e)}
    ${e.has_dine_in ? serviceBlock(e, 'salle') : ''}
    ${e.has_drive ? serviceBlock(e, 'drive') : ''}
    ${calmer?.label ? (calmer.id && state.establishments.has(calmer.id)
      ? `<button type="button" class="hint hint-go" id="btn-calmer"><span class="hint-grid"><span>💡</span><span>${esc(calmer.label)}</span>${calmer.distance_m != null ? `<span>📍</span><small>à ${calmer.distance_m < 1000 ? calmer.distance_m + ' m' : (calmer.distance_m / 1000).toFixed(1).replace('.', ',') + ' km'}</small>` : ''}</span><span class="hint-arrow">›</span></button>`
      : `<div class="hint">💡 ${esc(calmer.label)}</div>`) : ''}
    ${curveHtml(e, profile, curveLoading)}
    <div class="report-bar">${isClosedNow(e)
      ? (driveMaybeOpen(e)
        ? `<button class="btn btn-primary" id="btn-report">Drive encore ouvert ? Je le signale</button>`
        : `<button class="btn btn-primary btn-closed" id="btn-report" disabled>Fermé : signalement impossible</button>`)
      : `<button class="btn btn-primary" id="btn-report">J'y suis : je signale ${e.has_dine_in && e.has_drive && openServices(e).length === 1 ? (openServices(e)[0] === 'drive' ? 'le drive' : 'la salle') : "l'affluence"}</button>`}</div>
    <button type="button" class="wrong-info-link" id="btn-wrong-info">Une info est fausse sur ce resto ?</button>
  `;
  openSheet('detail', html);
  if (unfolded.length) document.querySelectorAll('#sheet-body details').forEach((d) => { if (unfolded.includes(foldKey(d))) d.open = true; });
  if (keepScroll !== null) { $('#sheet-body').scrollTop = keepScroll; requestAnimationFrame(updateScrollHints); }
  detailShown = id;
  $('#btn-close').onclick = closeSheet;
  $('#btn-report').onclick = () => openReport(id);
  $('#btn-wrong-info').onclick = () => openWrongInfo(id);
  const ask = document.querySelector('#sheet-body [data-ask-drive]'); if (ask) ask.onclick = () => openWrongInfo(id, 'hours_drive');
  const askSalle = document.querySelector('#sheet-body [data-ask-salle]'); if (askSalle) askSalle.onclick = () => openWrongInfo(id, 'hours');
  document.querySelectorAll('#sheet-body [data-join]').forEach((b) => b.onclick = () => openAccount('', null, 'signup'));
  const jx = $('#join-card-x'); if (jx) jx.onclick = () => { store.set('ydp_joincard_x', String(Date.now())); $('#join-card')?.remove(); };
  const bc = $('#btn-calmer'); if (bc) bc.onclick = () => openDetail(calmer.id, id);
  const bb = $('#btn-detail-back'); if (bb) bb.onclick = () => { const f = detailBack.from; detailBack = null; openDetail(f); };
  const gpsBtn = document.querySelector('#btn-route-gps');
  if (gpsBtn) gpsBtn.onclick = () => askLocation();
  document.querySelectorAll('#sheet-body .day-tab').forEach((b) => b.onclick = () => { curveDay = Number(b.dataset.day); renderDetail(id); });
  $('#btn-fav').onclick = () => toggleFav(id);
  $('#btn-share').onclick = () => openShare(e);
  document.querySelectorAll('#sheet-body [data-ptrack]').forEach((a) => a.addEventListener('click', () => api.partnerTrack(id, 'click')));
}

// Centre le resto dans la partie de carte visible au-dessus de la fiche.
function focusResto(e) {
  const sheetH = Math.min(window.innerHeight * 0.62, 640);
  map.flyTo({
    center: [e.lng, e.lat],
    // Zoom limité pour voir les autres restos autour (au-dessus de la fiche) : entre 13 et 14,5.
    zoom: Math.min(Math.max(map.getZoom(), 13), 14.5),
    offset: [0, -sheetH / 2],
    duration: 900,
    essential: true,
  });
}

let detailBack = null; // { for: id affiché, from: id de la fiche d'origine } (« Plus calme à côté »)
async function openDetail(id, fromId) {
  const e = state.establishments.get(id);
  if (!e) { // resto ajouté depuis la copie gardée sur le téléphone
    await loadEstablishments().catch(() => {});
    if (state.establishments.has(id)) openDetail(id, fromId);
    return;
  }
  if (!state.user && detailShown !== id) store.set('ydp_views_noacc', String((+store.get('ydp_views_noacc') || 0) + 1));
  if (fromId) detailBack = { for: id, from: fromId };
  else if (detailBack?.for !== id) detailBack = null;
  if (state.selectedId && state.selectedId !== id) state.markers.get(state.selectedId)?.el.classList.remove('selected');
  state.selectedId = id;
  state.markers.get(id)?.el.classList.add('selected');
  curveDay = null;
  detailShown = null; // nouvelle fiche : on part du haut
  if (partnerOf(id)) api.partnerTrack(id, 'view');
  setFocus(id); // un seul resto entouré : celui de la fiche
  focusResto(e);
  renderDetail(id);
  // Données fraîches pour cette fiche
  try {
    const [salle, drive, hs, hd, calmer, profile] = await Promise.all([
      e.has_dine_in ? api.serviceStatus(id, 'salle') : null,
      e.has_drive ? api.serviceStatus(id, 'drive') : null,
      e.has_dine_in ? api.history(id, 'salle') : [],
      e.has_drive ? api.history(id, 'drive') : [],
      e.has_dine_in ? api.calmerNearby(id).catch(() => null) : null,
      api.popularTimes ? api.popularTimes(id).catch(() => null) : null,
    ]);
    if (e.has_dine_in) e.status_salle = salle;
    if (e.has_drive) e.status_drive = drive;
    e.status_at = Date.now();
    detailExtra.set(id, { history: { salle: hs || [], drive: hd || [] }, calmer, profile });
    renderMarkers();
    if (state.sheetView === 'detail' && state.selectedId === id) renderDetail(id);
  } catch (err) {
    if (!detailExtra.has(id)) {
      detailExtra.set(id, { history: { salle: [], drive: [] }, calmer: null, profile: null });
      if (state.sheetView === 'detail' && state.selectedId === id) renderDetail(id);
    }
    toast(err.message || 'Impossible de charger la fiche.');
  }
}

async function toggleFav(id) {
  if (!state.user) { openAccount('Connecte-toi pour garder tes restos favoris.'); return; }
  try {
    const msg = await api.toggleFavorite(id);
    if (msg === 'Ajoute aux favoris') state.favorites.add(id);
    else if (msg === 'Retire des favoris') state.favorites.delete(id);
    toast(msg === 'Ajoute aux favoris' ? (pushSupported() && Notification.permission === 'default' && !store.get('ydp_push_hint') ? (store.set('ydp_push_hint', '1'), 'Ajouté ⭐ Active les alertes dans Réglages 🔔') : 'Ajouté aux favoris ⭐') : msg === 'Retire des favoris' ? 'Retiré des favoris' : msg);
    if (state.sheetView === 'detail') renderDetail(id);
  } catch (err) { toast(err.message); }
}

// ---------------------------------------------------------------------------
// Signalement
// ---------------------------------------------------------------------------
// v294 : on garde la meilleure position reçue pendant quelques secondes. Avant, la toute première était envoyée,
// souvent trop imprécise (refusée par la base au-delà de 80 m) alors que la bonne arrivait 2 ou 3 secondes après.
const GPS_GOOD = 50, GPS_MAX = 80;
function getPreciseLocation() {
  const t = testPosition();
  if (t) return Promise.resolve(t);
  const g = state.gps;
  if (g?.t && Date.now() - g.t < 5000 && g.accuracy <= GPS_GOOD) return Promise.resolve({ lat: g.lat, lng: g.lng, accuracy: g.accuracy });
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) { reject(new Error("Ton navigateur ne donne pas accès au GPS.")); return; }
    let best = null, id = null, over = false;
    const end = (fn, v) => {
      if (over) return;
      over = true; clearTimeout(soft); clearTimeout(hard);
      if (id !== null) navigator.geolocation.clearWatch(id);
      fn(v);
    };
    const soft = setTimeout(() => { if (best && best.accuracy <= GPS_MAX) end(resolve, best); }, 5000);
    const hard = setTimeout(() => (best ? end(resolve, best) : end(reject, new Error('Le GPS met trop de temps à répondre. Réessaie dehors ou près d\'une fenêtre.'))), 13000);
    id = navigator.geolocation.watchPosition((p) => {
      const q = { lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy };
      if (!best || q.accuracy <= best.accuracy) best = q;
      if (q.accuracy <= GPS_GOOD) end(resolve, best);
    }, (err) => {
      if (err.code === 1) end(reject, new Error('Autorise la localisation pour signaler (réglages du navigateur).'));
      else if (err.code === 2 && !best) end(reject, new Error('Position GPS indisponible. Active la localisation précise puis réessaie.'));
    }, { enableHighAccuracy: true, timeout: 13000, maximumAge: 0 });
  });
}

// Resto fermé en ce moment : statut « ferme » renvoyé par la base, sinon les horaires connus (la base refuse aussi le signalement).
function isClosedNow(e) {
  const st = [e.has_dine_in && e.status_salle, e.has_drive && e.status_drive].filter(Boolean);
  if (st.length && st.every((x) => x.state === 'ferme')) return true;
  if (st.some((x) => x.state && x.state !== 'ferme')) return false;
  return restoState(e)?.open === false;
}

// v294 : le drive ferme souvent plus tard que la salle, et nos horaires sont ceux de la salle. Jusqu'à 6 h après la
// fermeture, une personne sur place peut donc signaler le drive (la base applique la même règle : fonction drive_late,
// réglage drive_late_hours).
const DRIVE_LATE_MIN = 6 * 60;
const driveMaybeOpen = (e) => !!e.has_drive && !knownDrive(e) && openState(state.hours?.[e.id])?.open === false && openState(state.hours?.[e.id], DRIVE_LATE_MIN)?.open === true;

// Services ouverts en ce moment, donc signalables (ex. à 23 h 30 : seulement le drive).
function openServices(e) {
  const all = [e.has_dine_in && 'salle', e.has_drive && 'drive'].filter(Boolean);
  const now = all.filter((s) => svcState(e, s)?.open !== false || (s === 'drive' && driveMaybeOpen(e)));
  return now.length ? now : all; // horaires inconnus ou périmés sur ce téléphone : la base décide
}

// Distance au resto, seulement si on est sûr que la personne n'est pas sur place (sinon null).
function farFrom(e) {
  const p = myPosition();
  if (!p || (p.accuracy && p.accuracy > 300)) return null;
  if (p.t && Date.now() - p.t > 60e3) return null; // GPS arrêté (téléphone resté en veille) : vieille position, la personne est peut-être arrivée
  const d = distanceM(p.lat, p.lng, e.lat, e.lng);
  return d - (p.accuracy || 0) > 150 ? d : null;
}

function reportErrorText(res) {
  const acc = Number(res?.accuracy_m);
  if (res?.error === 'too_far' && res.distance_m != null) return `Tu es à ${fmtDistance(res.distance_m)} du resto : il faut être à moins de ${res.limit_m || 100} m pour signaler.`;
  if (res?.error === 'location_inaccurate' && acc > 500) {
    return `Ton téléphone ne donne qu'une position approximative (à ${fmtDistance(acc)} près). Active « Position exacte » : ${isIos()
      ? 'Réglages › Confidentialité et sécurité › Service de localisation › Safari.'
      : 'Paramètres › Localisation › Autorisations des applis › Chrome.'}`;
  }
  if (res?.error === 'location_inaccurate') return `Le GPS est encore trop imprécis${acc ? ` (à ${Math.round(acc)} m près)` : ''}. Approche-toi d'une fenêtre ou sors un instant, puis réessaie.`;
  if (res?.error === 'location_unavailable' || res?.error === 'location_invalid') return 'Position introuvable. Active la localisation précise, puis réessaie.';
  if (res?.error === 'implausible_travel') return 'Signalement refusé : tu étais trop loin d\'ici à ton dernier signalement.';
  if (res?.error === 'not_authenticated' || res?.error === 'profile_missing') return 'Reconnecte-toi pour envoyer ton signalement.';
  return res?.message || 'Signalement impossible pour le moment.';
}

let reportTick = null; // appelé à chaque nouvelle position tant que le formulaire est ouvert
function openReport(id, presetService) {
  const e = state.establishments.get(id);
  if (!e) return;
  const late = driveMaybeOpen(e);
  if (isClosedNow(e) && !late) { toast('Ce restaurant est fermé en ce moment : signalement impossible.'); return; }
  if (!state.user) { openAccount('Crée un compte (gratuit) pour signaler et gagner des points.', () => openReport(id, presetService)); return; }
  const services = openServices(e);
  const form = { service: services.includes(presetService) ? presetService : salleDoute(e) ? 'drive' : services[0], level: null, wait: null, far: false, busy: false };
  if (!testPosition()) watchGps(); // le GPS chauffe pendant qu'on choisit le niveau
  track('signaler-ouvert');

  const render = (error = '') => {
    const far = farFrom(e);
    form.far = far !== null;
    form.busy = false;
    const html = `
      <div class="sheet-head">
        <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
        <div class="grow"><h2>Signaler</h2><div class="sub">${esc(e.name)}</div></div>
      </div>
      ${error ? `<div class="error-box">${esc(error)}</div>` : ''}
      ${form.far && !error ? `<div class="hint far-hint">📍 Tu es à <b>${fmtDistance(far)}</b> de ce resto. Regarde comme c'est simple : tu pourras l'envoyer une fois sur place.</div>` : ''}
      ${services.length > 1 ? `
        <div class="seg" role="tablist">
          ${services.map((s) => `<button data-service="${s}" class="${form.service === s ? 'on' : ''}">${s === 'salle' ? '<span class="emo emo-flat">🍔</span>En salle' : '<span class="emo">🚗</span>Au drive'}</button>`).join('')}
        </div>` : ''}
      <div class="label">${form.service === 'drive' ? 'Comment ça bouge au drive ?' : 'Combien de monde en salle ?'}</div>
      <div class="levels">
        ${LEVELS.map((l) => `<button class="level-btn ${form.level === l ? 'on' : ''}" data-level="${l}" style="background:${LEVEL_INFO[l].soft}"><span class="dot" style="background:${LEVEL_INFO[l].color}"></span>${esc(LEVEL_INFO[l].label)}</button>`).join('')}
      </div>
      <details class="lexique ${form.level ? 'picked' : ''}" ${form.lexOpen ? 'open' : ''}>
        <summary class="lx-title">💡 Comment choisir ?<span class="pc-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span></summary>
        ${LEVELS.map((l) => `<div class="lx-row ${form.level === l ? 'on' : ''}"><span class="dot" style="background:${LEVEL_INFO[l].color}"></span><div><b>${esc(LEVEL_INFO[l].label)}</b> ${esc(LEXIQUE[form.service === 'drive' ? 'drive' : 'salle'][l])}</div></div>`).join('')}
      </details>
      ${form.service === 'drive' ? `
        <div class="label">Voitures dans la file <span class="muted">(facultatif)</span></div>
        <div class="cars">
          ${Object.entries(WAIT_INFO).map(([k, v]) => `<button data-wait="${k}" class="${form.wait === k ? 'on' : ''}">${v.short}<small>voitures</small></button>`).join('')}
        </div>` : ''}
      ${form.far
        ? `<button class="btn btn-primary" id="btn-send" disabled>À envoyer sur place</button>
           ${state.favorites.has(id) ? '' : '<button class="btn btn-ghost" id="btn-far-fav" style="margin-top:8px">⭐ Garder ce resto en favori</button>'}`
        : `<button class="btn btn-primary" id="btn-send" ${form.level ? '' : 'disabled'}>Envoyer mon signalement</button>`}
      <p class="muted" style="text-align:center;margin-top:10px">Il faut être à moins de 100 m du restaurant.${testPosition() ? ' <b>Position de test active.</b>' : ''}</p>
    `;
    const y = state.sheetView === 'report' && !error ? $('#sheet-body').scrollTop : 0; // petit écran : choisir le nombre de voitures ne remonte plus tout en haut
    openSheet('report', html);
    $('#sheet-body').scrollTop = y;
    $('#btn-back').onclick = () => openDetail(id);
    $('#sheet-body').querySelectorAll('[data-service]').forEach((b) => b.onclick = () => { form.service = b.dataset.service; form.wait = null; render(); });
    $('#sheet-body').querySelectorAll('[data-level]').forEach((b) => b.onclick = () => { form.level = b.dataset.level; render(); });
    const lx = $('#sheet-body .lexique'); if (lx) lx.ontoggle = () => { form.lexOpen = lx.open; };
    $('#sheet-body').querySelectorAll('[data-wait]').forEach((b) => b.onclick = () => { form.wait = form.wait === b.dataset.wait ? null : b.dataset.wait; render(); });
    $('#btn-send').onclick = send;
    const ff = $('#btn-far-fav'); if (ff) ff.onclick = async () => { ff.disabled = true; await toggleFav(id); if (state.sheetView === 'report') render(); };
  };
  // La personne arrive sur place (ou s'éloigne) pendant que le formulaire est ouvert : le bouton suit.
  reportTick = () => {
    if (state.sheetView !== 'report') { reportTick = null; return; }
    if (!form.busy && (farFrom(e) !== null) !== form.far) render();
  };

  const send = async () => {
    const btn = $('#btn-send');
    form.busy = true;
    btn.disabled = true;
    btn.textContent = 'Localisation en cours…';
    let pos;
    try {
      pos = await getPreciseLocation();
    } catch (err) { if (/Autorise la localisation/.test(err.message)) { track('signalement-refuse-position'); gpsHelp('denied'); return; } track('signalement-refuse-gps'); render(err.message); return; }
    btn.textContent = 'Envoi…';
    const slow = setTimeout(() => { btn.textContent = 'Réseau lent, ça arrive…'; }, 5000);
    let res;
    try {
      res = await api.submitReport({ establishmentId: id, service: form.service, level: form.level, wait: form.wait, ...pos });
    } catch (err) { clearTimeout(slow); render(err.message); return; }
    clearTimeout(slow);
    if (!res?.ok) {
      track(`signalement-refuse-${res?.error || 'autre'}`);
      render(reportErrorText(res));
      return;
    }
    track('signalement-envoye');
    showReportResult(id, res, form.service);
  };

  render();
}

// Petit lexique sous les 4 choix du signalement (idée d'Alexis et de sa femme, 17/11/2026)
const LEXIQUE = {
  salle: {
    calme: ': on entre et on commande tout de suite, la salle est presque vide.',
    modere: ': quelques bornes encore libres pour commander sans attendre, on trouve une table sans problème.',
    frequente: ': toutes les bornes sont prises, tu attends ton tour, il reste peu de tables.',
    tres_frequente: ': salle pleine, longue attente aux bornes, pas mal de gens attendent leur commande au comptoir.',
  },
  drive: {
    calme: ': pas de voiture devant toi, tu commandes direct.',
    modere: ': 2 ou 3 voitures devant toi, mais ça avance bien.',
    frequente: ': une bonne file de voitures, il faut patienter un moment.',
    tres_frequente: ': la file déborde sur le parking ou la route, longue attente.',
  },
};

const BADGE_NAMES = {
  v1: 'Premier signalement', v10: '5 signalements', v50: '10 signalements', v100: '25 signalements',
  v250: '50 signalements', v500: '100 signalements', drive10: 'Éclaireur du drive',
  explorer: 'Explorateur', explorer10: 'Gastronome', explorer15: 'Cartographe', explorer20: 'Habitué du drive', resto20: 'Fin gourmet', explorer30: 'Passeport gourmand', tour_zone: 'Tour de la zone', tour_zone6: 'Baroudeur',
  tour_zone10: 'Voyageur international', testeur: 'Pionnier', ref1: 'Parrain', ref10: 'Ambassadeur',
  ref30: 'Légende du bouche-à-oreille', coup_de_feu: 'Sentinelle', regulier: 'Régulier', regulier8: 'Fidèle', regulier12: 'Inarrêtable', fiable: 'Fiable', oeil_lynx: 'Œil de lynx',
};

function showReportResult(id, res, service) {
  // v294 : « Et au drive ? » dans la foulée (la base donne 5 points au 2e signalement du même resto dans la journée)
  const e = state.establishments.get(id);
  const other = res.window_pos === 1 && e ? openServices(e).find((s) => s !== service) || null : null;
  const inApp = inAppName();
  const html = `
    <div class="result">
      <div style="font-size:42px">🙌</div>
      <h2 style="margin:6px 0">Merci, c'est envoyé !</h2>
      <div class="big">${res.points > 0 ? `+${res.points} point${res.points > 1 ? 's' : ''}` : 'Merci !'}</div>
      ${res.confirm_bonus > 0 ? `<div class="res-bonus">✅ Confirmé par un autre joueur : +${res.confirm_bonus} pts bonus (pour vous deux)</div>` : ''}
      <p>${res.reduced ? 'Déjà 3 restos aujourd\'hui : les suivants rapportent 1 point. Reviens demain pour le plein de points !' : res.capped ? 'Tu es là depuis un moment : ton info compte toujours, mais plus de points ici aujourd\'hui.' : res.window_pos > 2 ? 'Merci pour la mise à jour, ton info reste fraîche pour les prochains clients.' : 'Ton info aide les prochains clients à éviter la foule.'}</p>
    </div>
    ${other ? `<button class="btn btn-primary" id="btn-result-other" style="margin-bottom:8px">${other === 'drive' ? '🚗 Et au drive ?' : '🍔 Et en salle ?'}${res.reduced ? '' : ' +5 points'}</button>` : ''}
    <button class="btn ${other ? 'btn-ghost' : 'btn-primary'}" id="btn-result-share">${ICON.share}Inviter un ami</button>
    ${inApp ? `<a class="btn btn-ghost" data-outside href="${esc(outsideUrl('connexion'))}" style="margin-top:8px">Retrouver l'appli dans ${outsideName()}</a><p class="outside-help" hidden>${outsideHelp()}</p>` : ''}
    ${canInstall() ? `<button class="btn btn-ghost" id="btn-result-install" style="margin-top:8px">📲 Ajouter un raccourci sur mon téléphone</button>` : ''}
    <button class="btn btn-dark" id="btn-done" style="margin-top:8px">Voir la fiche</button>
  `;
  openSheet('result', html);
  $('#btn-done').onclick = () => openDetail(id);
  $('#btn-result-share').onclick = () => openShare();
  const ro = $('#btn-result-other'); if (ro) ro.onclick = () => openReport(id, other);
  bindOutside();
  const ri = $('#btn-result-install'); if (ri) ri.onclick = installApp;
  refreshProfile();
  openDetailRefreshOnly(id);
}

async function openDetailRefreshOnly(id) {
  const e = state.establishments.get(id);
  try {
    if (e.has_dine_in) e.status_salle = await api.serviceStatus(id, 'salle');
    if (e.has_drive) e.status_drive = await api.serviceStatus(id, 'drive');
    e.status_at = Date.now();
    renderMarkers();
    renderCards();
  } catch {}
}

// ---------------------------------------------------------------------------
// Recherche
// ---------------------------------------------------------------------------
const normTxt = (t) => (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-'’]/g, ' ').replace(/\s+/g, ' ').trim();
function openSearch() {
  openSheet('search', `
    <div class="sheet-head">
      <div class="grow"><h2>Rechercher</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <label class="search-input">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-q" type="search" placeholder="Enseigne, ville, adresse…" autocomplete="off" enterkeyhint="search">
    </label>
    <ul class="list" id="search-results"></ul>
  `);
  $('#btn-close').onclick = closeSheet;
  const input = $('#search-q');
  setTimeout(() => input.focus(), 80);
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = input.value.trim();
      const ul = $('#search-results');
      if (q.length < 2) { ul.innerHTML = ''; return; }
      const p = myPosition();
      // Villes correspondantes (tous les restos sont déjà chargés) : un clic montre tous les restos de la ville.
      const nq = normTxt(q);
      const byCity = new Map();
      for (const e of state.establishments.values()) {
        const nc = normTxt(e.city);
        if (!nc.includes(nq)) continue;
        const k = nc;
        if (!byCity.has(k)) byCity.set(k, { name: e.city, list: [] });
        byCity.get(k).list.push(e);
      }
      const cities = [...byCity.values()]
        .sort((a, b) => (normTxt(a.name).startsWith(nq) ? 0 : 1) - (normTxt(b.name).startsWith(nq) ? 0 : 1) || b.list.length - a.list.length)
        .slice(0, 4);
      const cityHtml = cities.map((c, i) => `<li data-city="${i}" style="cursor:pointer">
            <span class="badge-ico" style="background:#E6F7F5">📍</span>
            <div class="grow"><div class="t">${esc(c.name)}</div><div class="s">${c.list.length} resto${c.list.length > 1 ? 's' : ''} · voir sur la carte</div></div>
          </li>`).join('');
      const bindCities = () => ul.querySelectorAll('li[data-city]').forEach((li) => li.onclick = () => {
        const c = cities[+li.dataset.city];
        const b = new maplibregl.LngLatBounds();
        c.list.forEach((e) => b.extend([e.lng, e.lat]));
        closeSheet();
        map.fitBounds(b, { padding: { top: 90, bottom: 200, left: 40, right: 40 }, maxZoom: 14.5, duration: 1200 });
      });
      ul.innerHTML = cityHtml;
      bindCities();
      try {
        const rows = await api.search(q, p?.lat ?? null, p?.lng ?? null);
        if (input.value.trim() !== q) return;
        if (!rows?.length) { ul.innerHTML = cityHtml || '<li class="muted">Aucun restaurant trouvé.</li>'; bindCities(); return; }
        // Restos de la ville cherchée d'abord
        rows.sort((a, b) => (normTxt(a.city).includes(nq) ? 0 : 1) - (normTxt(b.city).includes(nq) ? 0 : 1));
        ul.innerHTML = cityHtml + rows.map((r) => {
          const st = describeStatus(mainStatus(r));
          return `<li data-id="${r.id}" style="cursor:pointer">
            <span class="badge-ico" style="background:${st.info.soft}"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:${st.info.color}"></span></span>
            <div class="grow"><div class="t">${esc(r.name)}</div><div class="s">${esc(r.city)}${r.distance_m != null ? ' · ' + fmtDistance(r.distance_m) : ''} · ${esc(st.info.label)}</div></div>
          </li>`;
        }).join('');
        bindCities();
        ul.querySelectorAll('li[data-id]').forEach((li) => li.onclick = () => {
          openDetail(li.dataset.id);
        });
      } catch (err) { ul.innerHTML = `<li class="muted">${esc(err.message)}</li>`; }
    }, 250);
  });
}
$('#btn-search').addEventListener('click', openSearch);
$('#btn-filter').addEventListener('click', openFilters);
saveFilters(); // badge au démarrage

// ---------------------------------------------------------------------------
// Compte
// ---------------------------------------------------------------------------
let afterLogin = null;

function openAccount(message = '', then = null, mode = null) {
  if (then) afterLogin = then;
  if (state.user) { renderAccount(); return; }
  // v285 : un téléphone qui n'a jamais eu de compte arrive directement sur « Créer un compte »
  renderAuth(message, mode || (store.get('ydp_known_account') ? 'login' : 'signup'));
}
// Mesure anonyme des étapes d'inscription (GoatCounter, js/stats.js)
const track = (name) => { try { window.ydpEvent?.(name); } catch {} };
$('#btn-account').addEventListener('click', () => openAccount());

// Navigateurs intégrés aux réseaux sociaux : Google y bloque la connexion (« disallowed_useragent »)
function inAppName() {
  const ua = navigator.userAgent;
  if (/FBAN|FBAV|FB_IAB|FBIOS/.test(ua)) return 'Facebook';
  if (/Instagram/.test(ua)) return 'Instagram';
  if (/musical_ly|BytedanceWebview|TikTok/i.test(ua)) return 'TikTok';
  if (/Snapchat/i.test(ua)) return 'Snapchat';
  return '';
}

// v294 : sortir du navigateur de Facebook ou d'Instagram. Un compte créé là-dedans y reste enfermé : la personne ne
// retrouve plus l'appli ensuite, Google y est bloqué et la position souvent aussi.
// Android : lien « intent » vers Chrome. iPhone : lien propre à Instagram, sinon Safari. Ça ne marche qu'au toucher,
// et pas dans toutes les versions : le mode d'emploi s'affiche si la page est toujours là.
function outsideName() { return isIos() ? 'Safari' : 'Chrome'; }
function outsideUrl(query) {
  const ref = store.get(REF_KEY); // code de parrainage : à emporter, il n'est gardé que dans ce navigateur
  const page = `${location.host}${location.pathname.replace(/[^/]*$/, '')}?${query}${ref ? `&p=${ref}` : ''}`;
  if (!isIos()) return `intent://${page}#Intent;scheme=https;package=com.android.chrome;end`;
  if (/Instagram/.test(navigator.userAgent)) return `instagram://extbrowser/?url=${encodeURIComponent(`https://${page}`)}`;
  return `x-safari-https://${page}`;
}
function outsideHelp() { return `Rien ne s'ouvre ? Touche <b>⋯</b> ou <b>⋮</b> dans la barre de ${inAppName()}, puis <b>Ouvrir dans le navigateur</b>.`; }
function bindOutside() {
  document.querySelectorAll('[data-outside]').forEach((a) => {
    a.onclick = () => {
      track('ouvrir-navigateur');
      const h = a.parentElement.querySelector('.outside-help');
      if (h) setTimeout(() => { if (!document.hidden) h.hidden = false; }, 1500);
    };
  });
}
// kind : 'compte' (juste après l'inscription ou la connexion) ou 'gps' (position bloquée)
function showOutside(kind) {
  const b = outsideName(), app = inAppName();
  const query = kind === 'gps' && state.selectedId ? `r=${state.selectedId}` : 'connexion';
  openSheet('outside', `
    <div class="sheet-head">
      <div class="grow"><h2>${kind === 'gps' ? `Ouvre l'appli dans ${b}` : `Bienvenue ${esc(state.profile?.pseudo || '')} 🎉`}</h2></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <p class="outside-txt">${kind === 'gps'
      ? `${app} bloque souvent la position, et il la faut pour signaler. Dans ${b}, ça marche.`
      : `Ton compte est prêt. Pour retrouver l'appli quand tu seras au fast-food, ouvre-la dans <b>${b}</b> et connecte-toi avec le même e-mail et le même mot de passe.`}</p>
    <a class="btn btn-primary" data-outside href="${esc(outsideUrl(query))}">Ouvrir dans ${b}</a>
    <p class="outside-help" hidden>${outsideHelp()}</p>
    <button class="btn btn-ghost" id="outside-stay" style="margin-top:8px">${kind === 'gps' ? 'Réessayer ici' : 'Rester ici pour l\'instant'}</button>`);
  bindOutside();
  $('#btn-close').onclick = closeSheet;
  $('#outside-stay').onclick = () => { closeSheet(); if (kind === 'gps') askLocation(); };
}

function renderAuth(message = '', mode = 'login', error = '') {
  if (mode === 'signup' && !error) track('inscription-ouverte');
  // v292 : après une erreur, on garde ce qui était déjà saisi (rien n'est enregistré sur le téléphone)
  const old = error ? $('#auth-form') : null;
  const typed = old ? { pseudo: old.pseudo?.value, email: old.email?.value, password: old.password?.value, kept: old.dataset.kept } : null;
  const inApp = inAppName();
  const lean = inApp || new URLSearchParams(location.search).has('inscription'); // lien direct vers l'inscription : on va droit au formulaire
  openSheet('auth', `
    <div class="sheet-head">
      <div class="grow"><h2>${mode === 'login' ? 'Connexion' : 'Créer un compte'}</h2>
      ${message ? `<div class="sub">${esc(message)}</div>` : ''}</div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    ${mode === 'signup' && !lean ? `<ul class="benefits">
      <li>📍 Signale l'affluence en 2 secondes</li>
      <li>🏅 Gagne des points et des badges</li>
      <li>⭐ Garde tes restos favoris</li>
      <li>🏆 Grimpe au classement</li>
    </ul>` : ''}
    ${error ? `<div class="error-box">${esc(error)}</div>` : ''}
    ${inApp ? `<div class="social-auth">
      <a class="btn btn-social" data-outside href="${esc(outsideUrl(mode === 'login' ? 'connexion' : 'inscription'))}">${isIos() ? 'Ouvrir dans Safari' : `${ICON.google}Continuer avec Google`}</a>
      <p class="outside-sub">${isIos() ? `Conseillé : tu retrouveras l'appli plus facilement que dans ${inApp}.` : `S'ouvre dans Chrome : Google ne marche pas dans ${inApp}.`}</p>
      <p class="outside-help" hidden>${outsideHelp()}</p>
    </div>
    <div class="or-sep"><span>ou ici, avec ton e-mail</span></div>` : `<div class="social-auth">
      <div id="gis-btn" class="gis-btn"></div>
      <button type="button" class="btn btn-social" id="auth-google">${ICON.google}Continuer avec Google</button>
    </div>
    <div class="or-sep"><span>ou avec ton e-mail</span></div>`}
    <form id="auth-form" novalidate>
      ${mode === 'signup' ? `<label class="field"><span>Pseudo (visible par les autres)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>` : ''}
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" required></label>
      <label class="field field-pw"><span>Mot de passe${mode === 'signup' ? ' (8 caractères, lettres et chiffres)' : ''}</span><button type="button" class="pw-eye" id="pw-eye" aria-label="Afficher le mot de passe">Voir</button><input name="password" type="password" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" ${mode === 'signup' ? 'minlength="8" pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" title="8 caractères minimum, avec au moins une lettre et un chiffre"' : ''} required></label>
      <button class="btn btn-primary" type="submit" id="auth-submit">${mode === 'login' ? 'Se connecter' : 'Créer mon compte'}</button>
    </form>
    ${mode === 'login' ? '<p style="text-align:center;margin:8px 0 0"><button type="button" class="link-btn" id="auth-forgot">Mot de passe oublié ?</button></p>' : ''}
    <p style="text-align:center;margin:${mode === 'login' ? '0' : '14px 0 0'}">
      <button class="link-btn" id="auth-switch">${mode === 'login' ? 'Pas encore de compte ? Créer un compte' : "J'ai déjà un compte : me connecter"}</button>
    </p>
  `);
  $('#btn-close').onclick = () => { afterLogin = null; closeSheet(); };
  bindOutside();
  $('#auth-switch').onclick = () => {
    const mail = $('#auth-form').email.value;
    renderAuth(message, mode === 'login' ? 'signup' : 'login');
    $('#auth-form').email.value = mail; // l'e-mail déjà tapé est gardé
  };
  $('#pw-eye').onclick = (ev) => {
    ev.preventDefault();
    const i = $('#auth-form').password, show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    $('#pw-eye').textContent = show ? 'Cacher' : 'Voir';
    $('#pw-eye').setAttribute('aria-label', show ? 'Cacher le mot de passe' : 'Afficher le mot de passe');
  };
  const ag = $('#auth-google');
  if (ag) ag.onclick = async () => {
    try { await api.signInWithGoogle(); } catch (err) { renderAuth(message, mode, err.message); }
  };
  const fg = $('#auth-forgot');
  if (fg) fg.onclick = () => renderForgot(message, String(new FormData($('#auth-form')).get('email') || '').trim());
  mountGoogleButton(message, mode);
  const authForm = $('#auth-form');
  if (typed) {
    for (const k of ['pseudo', 'email', 'password']) if (authForm[k] && typed[k]) authForm[k].value = typed[k];
    if (typed.kept) authForm.dataset.kept = typed.kept;
  }
  $('#auth-form').onsubmit = async (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const email = String(f.get('email') || '').trim();
    const password = String(f.get('password') || '');
    const pseudo = String(f.get('pseudo') || '').trim();
    if (!email || !password) { renderAuth(message, mode, 'Renseigne ton e-mail et ton mot de passe.'); return; }
    if (mode === 'signup' && (pseudo.length < 3 || pseudo.length > 20)) { renderAuth(message, mode, 'Le pseudo doit faire de 3 à 20 caractères.'); return; }
    if (mode === 'signup' && !/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(password)) { renderAuth(message, mode, 'Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.'); return; }
    const better = mode === 'signup' && email !== ev.target.dataset.kept ? suggestEmail(email) : '';
    $('#mail-hint')?.remove();
    if (better) {
      const form = ev.target;
      form.email.closest('.field').insertAdjacentHTML('afterend', `<div class="mail-hint" id="mail-hint" role="alert">Tu voulais dire <b>${esc(better)}</b> ?
        <div><button type="button" class="btn btn-primary" id="mail-yes">Oui, corriger</button><button type="button" class="btn btn-ghost" id="mail-no">Non, garder</button></div></div>`);
      $('#mail-yes').onclick = () => { form.email.value = better; form.requestSubmit ? form.requestSubmit() : $('#auth-submit').click(); };
      $('#mail-no').onclick = () => { form.dataset.kept = email; form.requestSubmit ? form.requestSubmit() : $('#auth-submit').click(); };
      $('#mail-hint').scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    const btn = $('#auth-submit');
    btn.disabled = true;
    btn.textContent = 'Un instant…';
    try {
      if (mode === 'login') {
        // v302 : adresse tapée avec une faute de frappe (hormail.fr) → on essaie aussi l'adresse corrigée, avec le même mot de passe.
        const fixed = suggestEmail(email);
        await api.signIn(email, password).catch(async (err) => {
          if (!fixed || !/incorrect/.test(err.message)) throw err;
          await api.signIn(fixed, password).catch(() => { throw err; });
        });
      } else {
        const r = await api.signUp(email, password, pseudo);
        if (r.needsConfirmation) {
          openSheet('auth', `<div class="result"><div style="font-size:40px">📬</div><h2>Vérifie tes e-mails</h2><p>Clique sur le lien reçu pour activer ton compte, puis reviens te connecter.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`);
          $('#btn-ok').onclick = () => renderAuth('', 'login');
          return;
        }
        wantedPseudo = pseudo;
      }
      // La suite se fait dans onUserChanged().
    } catch (err) {
      // v294 : compte déjà créé avec cet e-mail (souvent dans un autre navigateur) → on connecte directement si le mot de passe est bon.
      if (mode === 'signup' && /existe déjà/.test(err.message)) {
        try { await api.signIn(email, password); return; } catch {}
        renderAuth(message, 'login', 'Tu as déjà un compte avec cet e-mail : entre ton mot de passe.');
        $('#auth-form').password.value = '';
        return;
      }
      renderAuth(message, mode, err.message);
    }
  };
}

// Bouton officiel Google : la fenêtre Google affiche « Y'a du peuple ? » au lieu de l'adresse technique Supabase.
// Si le script Google ne se charge pas, on garde notre bouton (connexion par redirection).
let gisPromise = null;
function loadGis() {
  if (window.google?.accounts?.id) return Promise.resolve();
  gisPromise ||= new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = ok; s.onerror = ko;
    document.head.appendChild(s);
  });
  return gisPromise;
}
async function sha256Hex(txt) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function mountGoogleButton(message, mode) {
  if (DEMO || !GOOGLE_CLIENT_ID) return;
  const box = document.querySelector('#gis-btn');
  if (!box) return;
  try {
    await loadGis();
    const raw = crypto.randomUUID() + crypto.randomUUID();
    const hashed = await sha256Hex(raw);
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      nonce: hashed,
      use_fedcm_for_button: true,
      callback: async (resp) => {
        try { await api.signInWithGoogleToken(resp.credential, raw); }
        catch (err) { renderAuth(message, mode, err.message); }
      },
    });
    const live = document.querySelector('#gis-btn');
    if (!live) return;
    google.accounts.id.renderButton(live, {
      theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: 'fr',
      width: Math.min(400, Math.max(220, live.clientWidth || 320)),
    });
    document.querySelector('#auth-google')?.setAttribute('hidden', '');
    live.classList.add('ready');
  } catch {
    // script Google bloqué : le bouton de secours reste visible
  }
}

// Mot de passe oublié : e-mail avec un lien qui ramène sur l'appli pour choisir un nouveau mot de passe.
function renderForgot(message = '', email = '', error = '') {
  openSheet('auth', `
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
      <div class="grow"><h2>Mot de passe oublié</h2><div class="sub">Indique ton e-mail : tu reçois un lien pour choisir un nouveau mot de passe.</div></div>
    </div>
    ${error ? `<div class="error-box">${esc(error)}</div>` : ''}
    <form id="forgot-form" novalidate>
      <label class="field"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${esc(email)}" required></label>
      <button class="btn btn-primary" type="submit" id="forgot-submit">Recevoir le lien</button>
    </form>`);
  $('#btn-back').onclick = () => renderAuth(message);
  $('#forgot-form').onsubmit = async (ev) => {
    ev.preventDefault();
    const mail = String(new FormData(ev.target).get('email') || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { renderForgot(message, mail, 'Adresse e-mail invalide.'); return; }
    const btn = $('#forgot-submit');
    btn.disabled = true; btn.textContent = 'Envoi…';
    try {
      await api.sendPasswordReset(mail);
      openSheet('auth', `<div class="result"><div style="font-size:40px">📬</div><h2>Regarde tes e-mails</h2><p>Si un compte existe avec <strong>${esc(mail)}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de passe. Pense à regarder dans les spams.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`);
      $('#btn-ok').onclick = () => renderAuth(message);
    } catch (err) { renderForgot(message, mail, err.message); }
  };
}

// Retour du lien « mot de passe oublié » : la personne est connectée, elle choisit son nouveau mot de passe.
let newPasswordShown = false;
function renderNewPassword(error = '') {
  newPasswordShown = true;
  openSheet('auth', `
    <div class="sheet-head">
      <div class="grow"><h2>Nouveau mot de passe</h2><div class="sub">Choisis ton nouveau mot de passe.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    ${error ? `<div class="error-box">${esc(error)}</div>` : ''}
    <form id="newpw-form" novalidate>
      <label class="field"><span>Nouveau mot de passe (8 caractères minimum, avec lettres et chiffres)</span><input name="password" type="password" autocomplete="new-password" minlength="8" required></label>
      <button class="btn btn-primary" type="submit" id="newpw-submit">Enregistrer</button>
    </form>`);
  $('#btn-close').onclick = closeSheet;
  $('#newpw-form').onsubmit = async (ev) => {
    ev.preventDefault();
    const pw = String(new FormData(ev.target).get('password') || '');
    if (!/^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/.test(pw)) { renderNewPassword('8 caractères minimum, avec au moins une lettre et un chiffre.'); return; }
    const btn = $('#newpw-submit');
    btn.disabled = true; btn.textContent = 'Un instant…';
    try {
      await api.updatePassword(pw);
      openSheet('auth', `<div class="result"><div style="font-size:40px">✅</div><h2>Mot de passe changé</h2><p>C'est fait, tu es connecté.</p></div><button class="btn btn-dark" id="btn-ok">OK</button>`);
      $('#btn-ok').onclick = closeSheet;
    } catch (err) { renderNewPassword(err.message); }
  };
}
const showNewPassword = () => { if (!newPasswordShown) renderNewPassword(); };

// Compte créé via Google : pseudo automatique « Membre… » à personnaliser.
const isAutoPseudo = (p) => /^Membre[0-9A-F]{6,}$/i.test(p || '');
function askPseudo() {
  openSheet('pseudo', `
    <div class="sheet-head"><div class="grow"><h2>Choisis ton pseudo</h2><div class="sub">Il s'affiche dans le classement. Tu pourras le changer plus tard.</div></div></div>
    <form id="first-pseudo" novalidate>
      <label class="field"><span>Pseudo (3 à 20 caractères)</span><input name="pseudo" minlength="3" maxlength="20" autocomplete="nickname" required></label>
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p style="text-align:center;margin:12px 0 0"><button class="link-btn" id="pseudo-later">Plus tard</button></p>`);
  $('#pseudo-later').onclick = closeSheet;
  $('#first-pseudo').onsubmit = async (ev) => {
    ev.preventDefault();
    const v = String(new FormData(ev.target).get('pseudo') || '').trim();
    const r = await api.changePseudo(v).catch((e) => e.message);
    if (r === 'ok') { await refreshProfile(); closeSheet(); toast(`Bienvenue ${v} 👋`); }
    else toast(r === 'Pseudo deja pris' ? 'Ce pseudo est déjà pris.' : r === 'Le pseudo doit faire 3 a 20 caracteres' ? 'Le pseudo doit faire de 3 à 20 caractères.' : r);
  };
}

// Parrainage : le code ?p=CODE est gardé jusqu'à ce que le filleul ait un compte.
const REF_KEY = 'ydp_ref';
{
  const p = new URLSearchParams(location.search).get('p');
  if (p && /^[A-Za-z0-9]{4,12}$/.test(p)) store.set(REF_KEY, p.toUpperCase());
}
async function applyPendingReferral() {
  const code = store.get(REF_KEY);
  if (!code || !state.user) return;
  if (state.profile?.ref_code === code) { store.set(REF_KEY, null); return; }
  if (state.profile && !state.profile.can_set_referrer) { store.set(REF_KEY, null); return; }
  try {
    const r = await api.setReferrer(code);
    store.set(REF_KEY, null);
    if (r?.ok) { toast(`Parrainé par ${r.parrain} 🎉 Ton 1er signalement vous rapporte des points à tous les deux.`, 5000); refreshProfile(); }
  } catch {}
}

let wantedPseudo = null;

async function refreshProfile() {
  if (!state.user) { state.profile = null; return; }
  try { state.profile = await api.myProfile(); } catch {}
  checkNewBadges();
}

// Animation « Nouveau badge » : compare les badges du profil à ceux déjà vus sur ce téléphone.
// Plusieurs badges gagnés d'un coup → affichés l'un après l'autre.
const badgeQueue = [];
function checkNewBadges() {
  const uid = state.user?.id, list = state.profile?.badges;
  if (!uid || !Array.isArray(list)) return;
  const key = `ydp_seen_badges_${uid}`;
  const raw = store.get(key);
  if (raw == null) { store.set(key, JSON.stringify(list)); return; } // 1re fois sur ce téléphone : rien à fêter
  let seen; try { seen = JSON.parse(raw) || []; } catch { seen = []; }
  const fresh = list.filter((b) => !seen.includes(b) && !badgeQueue.includes(b));
  if (!fresh.length) return;
  store.set(key, JSON.stringify([...new Set([...seen, ...fresh])]));
  const wasIdle = !badgeQueue.length;
  badgeQueue.push(...fresh);
  if (wasIdle) setTimeout(showNextBadge, 700);
}
function showNextBadge() {
  const code = badgeQueue[0];
  if (!code) return;
  const left = badgeQueue.length - 1;
  const el = document.createElement('div');
  el.className = 'badge-pop';
  el.innerHTML = `
    <div class="bp-card" role="dialog" aria-label="Nouveau badge">
      <div class="bp-rays"></div>
      <div class="bp-confetti">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
      <div class="bp-kicker">Nouveau badge débloqué !</div>
      <div class="bp-img">${badgeImg(code)}</div>
      <div class="bp-name">${esc(BADGE_NAMES[code] || code)}</div>
      <div class="bp-sub">Retrouve-le dans Profil › Badges.</div>
      <button type="button" class="btn btn-primary bp-btn">${left ? `Suivant (encore ${left})` : 'Super !'}</button>
    </div>`;
  document.body.appendChild(el);
  try { navigator.vibrate?.([60, 40, 120]); } catch {}
  requestAnimationFrame(() => el.classList.add('show'));
  const next = () => {
    el.classList.remove('show'); el.classList.add('hide');
    setTimeout(() => { el.remove(); badgeQueue.shift(); if (badgeQueue.length) showNextBadge(); }, 260);
  };
  $('.bp-btn', el).onclick = next;
  el.onclick = (ev) => { if (ev.target === el) next(); };
}

async function loadFavorites() {
  state.favorites.clear();
  if (!state.user) return;
  try { (await api.myFavorites() || []).forEach((e) => state.favorites.add(e.id)); } catch {}
}

// Onglets du compte : on affiche tout de suite ce qu'on a déjà (profil, badges, classement gardés en mémoire)
// et on met à jour en arrière-plan ; seul le tout premier affichage attend le réseau.
const acctCache = { badges: null, rank: {}, podium: null, fav: null };
let acctSeq = 0;
// Images des badges, avatars et rubans téléchargées à l'avance (une fois) : Badges et Personnaliser s'affichent d'un coup.
const preloaded = [];
let imagesPreloaded = false;
function preloadAccountImages() {
  if (imagesPreloaded) return;
  imagesPreloaded = true;
  const urls = new Set([...BADGE_ART].map((c) => `icons/badges/${c}.webp?v=317`));
  custom.load().then((list) => {
    (list || []).forEach((c) => { if (/\.(webp|png|svg)$/.test(c.value || '')) urls.add(`${c.value}?v=317`); });
  }).catch(() => {}).finally(() => {
    const go = () => urls.forEach((u) => { const im = new Image(); im.decoding = 'async'; im.src = u; im.decode?.().catch(() => {}); preloaded.push(im); });
    (window.requestIdleCallback || ((f) => setTimeout(f, 300)))(go);
  });
}
function prefetchAccount() {
  if (!state.user) return;
  preloadAccountImages();
  api.badgesProgress().then((r) => { acctCache.badges = r || []; }).catch(() => {});
  api.ranking('month', null).then((r) => { acctCache.rank.month = r || []; }).catch(() => {});
  api.lastMonthPodium().then((r) => { acctCache.podium = r || []; }).catch(() => {});
  api.myFavorites().then((r) => { acctCache.fav = r || []; }).catch(() => {});
}
async function renderAccount(tab = 'profil', opts = {}) {
  const seq = ++acctSeq;
  if (!custom.list.length) await custom.load();
  if (!state.profile) await refreshProfile();
  else if (!opts.fresh) {
    const before = JSON.stringify(state.profile);
    refreshProfile().then(() => {
      if (seq === acctSeq && JSON.stringify(state.profile) !== before && state.sheetView === 'account' && !$('#sheet').hidden && tab === 'profil') renderAccount(tab, { fresh: true });
    });
  }
  if (!opts.fresh && tab === 'profil') prefetchAccount();
  const p = state.profile || { pseudo: '…', points: 0, level_name: '', next_level_at: null };
  const pct = p.next_level_at ? Math.min(100, Math.round((p.points / p.next_level_at) * 100)) : 100;
  openSheet('account', `
    <div class="sheet-head">
      <div class="grow"><h2>${tab === 'reglages' ? 'Réglages' : 'Mon compte'}</h2></div>
      ${isTester() ? '<button class="round-btn" id="btn-test" aria-label="Outils du fondateur">🧪</button>' : ''}
      <button class="round-btn" id="btn-custom" aria-label="Personnaliser mon image et mon ruban">🎨</button>
      <button class="round-btn ${tab === 'reglages' ? 'on' : ''}" id="btn-settings" aria-label="Réglages">⚙️</button>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <div class="tabs" role="tablist">
      ${[['profil', 'Mon profil'], ['badges', 'Badges'], ['classement', 'Classement'], ['favoris', 'Favoris']]
        .map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}
    </div>
    ${tab === 'profil' ? `
    <div class="profile-card">
      <div class="profile-head">
        <button class="avatar" id="btn-avatar" aria-label="Personnaliser mon profil">${custom.avatar(p.avatar) || esc((p.pseudo || '?').slice(0, 1).toUpperCase())}</button>
        ${custom.ribbon(p.banner, p.pseudo)}
        <div class="lvl">Niveau ${p.level ?? 1} · ${esc(p.level_name)}</div>
        ${p.member_since ? `<div class="since">Membre depuis ${memberSince(p.member_since)}</div>` : ''}
      </div>
      <div class="progress"><div style="width:${pct}%"></div></div>
      <small>${p.points} points${p.next_level_at ? ` · encore ${p.next_level_at - p.points} pour le niveau suivant` : ' · niveau maximum 🎉'}</small>
      <div class="stats">
        <div><strong>${p.reports_total ?? 0}</strong><span>signalements</span></div>
        <div><strong>${p.restos_total ?? 0}</strong><span>restos</span></div>
        <div><strong>${(p.badges || []).length}</strong><span>badges</span></div>
      </div>
      ${p.top_resto ? `<div class="top-resto"><span class="star">⭐</span><div>Ton resto le plus signalé :<br><strong>${esc(p.top_resto)}</strong></div></div>` : ''}
      ${p.is_admin ? founderHtml() : ''}${champHtml(p.champions)}
    </div>
    <div class="referral">
      <div class="ref-head">
        <img class="ref-ico" src="icons/badges/ref1.webp?v=317" alt="">
        <div class="grow"><div class="t">Parrainage</div><div class="s">Invite tes amis : vous gagnez tous les deux.</div></div>
        <span class="ref-count"><b>${p.referrals ?? 0}</b>${(p.referrals ?? 0) > 1 ? 'amis' : 'ami'}</span>
      </div>
      <div class="ref-gifts"><div><button type="button" class="ref-i" id="ref-i" aria-label="Comment ça marche ?" aria-expanded="false">i</button><b>+20 pts</b><span>pour toi</span></div><div><b>+10 pts</b><span>pour ton ami</span></div></div>
      <div class="ref-bubble" id="ref-bubble" hidden><b>+5 pts</b> dès son 1er signalement, puis <b>+15 pts</b> s'il revient signaler au moins une semaine plus tard. Ton ami gagne <b>+10 pts</b> dès son 1er signalement.</div>
      ${p.referrals_pending || p.parrain ? `<div class="ref-note">${p.referrals_pending ? `${p.referrals_pending} en attente` : ''}${p.referrals_pending && p.parrain ? '<br>' : ''}${p.parrain ? `Ton parrain : <strong>${esc(p.parrain)}</strong>` : ''}</div>` : ''}
      ${p.can_set_referrer && !p.parrain ? `<form id="ref-form" class="ref-form"><input name="code" placeholder="Code d'un parrain" maxlength="12" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false"><button class="btn btn-dark">OK</button></form>` : ''}
      <button class="btn btn-primary ref-btn" id="btn-refer">Inviter des amis</button>
    </div>` : ''}
    <div id="tab-body">${tab === 'profil' ? '' : '<div class="spinner"></div>'}</div>
  `);
  $('#btn-close').onclick = closeSheet;
  $('#btn-settings').onclick = () => renderAccount(tab === 'reglages' ? 'profil' : 'reglages');
  const on = (sel, fn) => { const el = document.querySelector(sel); if (el) el.onclick = fn; };
  on('#btn-custom', () => openCustomize());
  on('#btn-test', () => openTestTools());
  on('#btn-avatar', () => openCustomize());
  on('#btn-refer', () => openShare());
  on('#ref-i', () => { const b = $('#ref-bubble'), i = $('#ref-i'); b.hidden = !b.hidden; i.setAttribute('aria-expanded', String(!b.hidden)); i.classList.toggle('on', !b.hidden); });
  const rf = document.querySelector('#ref-form');
  if (rf) rf.onsubmit = async (ev) => {
    ev.preventDefault();
    const code = String(new FormData(rf).get('code') || '').trim();
    if (!code) return;
    const r = await api.setReferrer(code).catch((e) => ({ ok: false, message: e.message }));
    if (r?.ok) { toast(`Parrainé par ${r.parrain} 🎉`); renderAccount(tab); }
    else toast(r?.message || 'Code refusé.');
  };
  $('#sheet-body').querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => renderAccount(b.dataset.tab));
  const body = $('#tab-body');
  try {
    if (tab === 'badges') {
      if (acctCache.badges) body.innerHTML = badgesHtml(acctCache.badges);
      const rows = await api.badgesProgress() || [];
      const changed = JSON.stringify(rows) !== JSON.stringify(acctCache.badges);
      acctCache.badges = rows;
      if (seq === acctSeq && (changed || !body.innerHTML.trim() || body.querySelector('.spinner'))) { const y = $('#sheet-body')?.scrollTop; body.innerHTML = badgesHtml(rows); if (y != null) $('#sheet-body').scrollTop = y; }
    }
    if (tab === 'classement') { await renderLeaderboard(body); return; }
    if (tab === 'favoris') {
      if (acctCache.fav) { body.innerHTML = await favoritesHtml(true); bindFavList(body); }
      const prev = JSON.stringify(acctCache.fav);
      const html = await favoritesHtml();
      if (seq === acctSeq && JSON.stringify(acctCache.fav) !== prev) { body.innerHTML = html; bindFavList(body); }
    }
    if (tab === 'reglages') { const resto = await api.myRestaurant().catch(() => null); body.innerHTML = settingsHtml(resto); bindSettings(body, resto); }
  } catch (err) {
    body.innerHTML = `<p class="muted">${esc(err.message)}</p>`;
  }
}

// Personnalisation : avatars et bannières proposés par l'appli, débloqués en montant de niveau (la base contrôle).
// Pseudo des rubans : chaque téléphone a sa police, plus ou moins haute dans sa ligne.
// On mesure où tombent les majuscules et on décale pour que le milieu des lettres soit pile sur --ty (v244).
function measureRibbonInk() {
  try {
    const fam = getComputedStyle(document.body).fontFamily;
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = `900 100px ${fam}`;
    const m = ctx.measureText('HBFE');
    const A = m.fontBoundingBoxAscent, D = m.fontBoundingBoxDescent, cap = m.actualBoundingBoxAscent;
    if (!(A > 0 && D >= 0 && cap > 0)) return;
    const dy = -((A - D) / 2 - cap / 2) / 100; // en em : négatif = remonter
    if (Math.abs(dy) < 0.4) document.documentElement.style.setProperty('--ink-dy', dy.toFixed(3) + 'em');
  } catch (e) { /* rien : décalage 0 */ }
}
measureRibbonInk();
const custom = {
  list: [],
  async load() { if (!this.list.length) this.list = await api.customizations() || []; return this.list; },
  find(kind, code) { return this.list.find((c) => c.kind === kind && c.code === code); },
  // Valeur = fichier image de l'appli (icons/avatars/…svg, icons/banners/…svg) ; ancien format emoji/dégradé toléré.
  img(v, cls = '') { return /\.(webp|png|svg)$/.test(v || '') ? `<img src="${v}?v=317" alt="" class="${cls}">` : (v || ''); },
  bg(v) { return /\.(webp|png|svg)$/.test(v || '') ? `url(${v}?v=317) center/cover` : v; },
  avatar(code) { return this.img(this.find('avatar', code)?.value, 'avatar-img' + (String(code).startsWith('badge_') ? ' is-badge' : '')); },
  // Bannière = ruban qui porte le pseudo (rubans du 16/11/2026, outils/rubans_sheet2.py, découpés tels quels).
  // Pseudo : centré sur la bande de chaque ruban (hauteur mesurée) + contour de la couleur du ruban, foncée.
  // --ty = milieu vertical de la bande du ruban, au centre (mesuré sur les images v240, outils/rubans_decoupe_v3.py)
  RIB: { ruban_ciel: ['39.3%', '#1c4e7f'], ruban_bonbon: ['41.7%', '#7a1f55'], ruban_rouge_simple: ['39.8%', '#6a0505'], ruban_orange: ['39.8%', '#7a3a00'], ruban_violet: ['40.4%', '#3d1466'], ruban_laurier: ['40.4%', '#1e5a4c'], ruban_nuit: ['39.5%', '#04203f'], ruban_vache: ['39.3%', '#5a3418'], ruban_damier: ['40.0%', '#111111'], ruban_flammes: ['40.1%', '#4a0a05'], ruban_vert: ['48%', '#1f5a0f', 0.86], ruban_engrenage: ['50.5%', '#064450', 0.86], ruban_coeur: ['52%', '#7d0f45', 0.86], ruban_fleurs: ['50.5%', '#245c0b', 0.86], ruban_flocon: ['48%', '#0b3a7a', 0.86], ruban_etoile_violet: ['46.5%', '#3a0b5c', 0.86], ruban_etoile_or: ['49%', '#6e3300', 0.86], ruban_diamant: ['48%', '#0a2f6e', 0.86], ruban_flamme_violet: ['55%', '#2e0a52', 0.86], ruban_couronne: ['61.5%', '#5a0606', 0.86], ruban_fondateur: ['58%', '#04203f', 0.9] },
  ribbon(code, pseudo) {
    const b = this.find('banner', code) || this.list.find((c) => c.kind === 'banner');
    const [ty, tc, fs = 1] = this.RIB[b?.code] || ['46%', '#0B1F3A'];
    return `<div class="ribbon${fs < 1 ? ' big' : ''}" style="--ty:${ty};--tc:${tc};--fs:${fs};--n:${Math.max(8, [...String(pseudo || '')].length)}">${b ? `<img src="${b.value}?v=317" alt="">` : ''}<span>${esc(pseudo || '')}</span></div>`;
  },
};
async function openCustomize() {
  await custom.load();
  const p = state.profile || {};
  const lvl = p.level || 1;
  const mine = new Set((p.badges || []).map((b) => (typeof b === 'string' ? b : b.code)));
  const cell = (c) => {
    const all = !!p.is_admin; // compte organisateur : tout débloqué (la base le vérifie aussi)
    const needBadge = !all && c.requires_badge && !mine.has(c.requires_badge);
    const locked = !all && (lvl < c.min_level || needBadge);
    const on = (c.kind === 'avatar' ? p.avatar : p.banner) === c.code;
    const inner = c.kind === 'avatar' ? `<span class="cz-emoji">${custom.img(c.value, 'cz-img')}</span>` : `<span class="cz-ribbon"><img src="${c.value}?v=317" alt=""></span>`;
    const label = c.requires_badge ? (needBadge ? '🔒' : '✅') : `${locked ? '🔒 ' : ''}Niv. ${c.min_level}`;
    return `<button type="button" class="cz ${on ? 'on' : ''} ${locked ? 'locked' : ''}" data-kind="${c.kind}" data-code="${c.code}" ${locked ? 'disabled' : ''}>
      ${inner}<span class="cz-lock">${esc(label)}</span></button>`;
  };
  // Ruban et badge du fondateur : visibles seulement sur le compte fondateur (la base les réserve aussi : badge « fondateur » jamais attribué à quelqu'un d'autre).
  const vis = (c) => p.is_admin || (c.requires_badge !== 'fondateur' && (c.requires_badge !== 'testeur' || mine.has('testeur'))); // Fondateur et Pionnier (100 premiers inscrits) : montrés seulement à ceux qui les ont
  const avatars = custom.list.filter(vis).filter((c) => c.kind === 'avatar' && !c.requires_badge);
  const badgeAv = custom.list.filter(vis).filter((c) => c.kind === 'avatar' && c.requires_badge)
    .sort((a, b) => (mine.has(b.requires_badge) - mine.has(a.requires_badge)));
  openSheet('custom', `
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
      <div class="grow"><h2>Personnaliser mon profil</h2><div class="sub">Niveau ${lvl} · rubans et images se débloquent en montant de niveau, et avec tes badges.</div></div>
    </div>
    <div class="section-title">Ruban (porte ton pseudo)</div>
    <div class="cz-grid banners">${custom.list.filter(vis).filter((c) => c.kind === 'banner').map(cell).join('')}</div>
    <div class="section-title">Image de profil</div>
    <div class="cz-grid avatars">${avatars.map(cell).join('')}</div>
    ${badgeAv.length ? `<div class="section-title">Mes badges en image de profil</div>
    <p class="muted" style="font-size:12.5px;margin:-4px 0 8px">Chaque badge gagné peut devenir ton image de profil.</p>
    <div class="cz-grid avatars">${badgeAv.map(cell).join('')}</div>` : ''}`);
  $('#btn-back').onclick = () => renderAccount('profil');
  $('#sheet-body').querySelectorAll('.cz:not(.locked)').forEach((b) => b.onclick = async () => {
    // Le choix est mis en avant sur place : la page ne bouge pas (plus de retour en haut).
    const same = [...$('#sheet-body').querySelectorAll(`.cz[data-kind="${b.dataset.kind}"]`)];
    const prev = same.find((x) => x.classList.contains('on'));
    if (prev === b) return;
    same.forEach((x) => x.classList.toggle('on', x === b));
    const r = await api.setCustomization(b.dataset.kind, b.dataset.code).catch((e) => ({ ok: false, message: e.message }));
    if (!r?.ok) { same.forEach((x) => x.classList.toggle('on', x === prev)); toast(r?.message || 'Impossible pour le moment.'); return; }
    await refreshProfile();
  });
}

const deMois = (m) => (/^[ao]/.test(m) ? `d'${m}` : `de ${m}`); // d'avril, d'août, d'octobre
const memberSince = (d) => new Date(d).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

// Profil public d'un autre joueur (depuis le classement) : aucune info de contact, aucun lieu.
async function openPublicProfile(pseudo, back) {
  await custom.load();
  openSheet('public', '<div class="spinner"></div>');
  const p = await api.publicProfile(pseudo).catch(() => null);
  if (!p) { toast('Profil introuvable.'); back(); return; }
  openSheet('public', `
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
      <div class="grow"><h2>Profil</h2></div>
    </div>
    <div class="profile-card">
      <div class="profile-head">
        <span class="avatar">${custom.avatar(p.avatar)}</span>
        ${custom.ribbon(p.banner, p.pseudo)}
        <div class="lvl">Niveau ${p.level} · ${esc(p.level_name)}</div>
        <div class="since">Membre depuis ${memberSince(p.member_since)}</div>
      </div>
      <div class="stats">
        <div><strong>${p.points}</strong><span>points</span></div>
        <div><strong>${p.reports_total}</strong><span>signalements</span></div>
        <div><strong>${p.restos_total}</strong><span>restos</span></div>
      </div>
      ${p.founder ? founderHtml() : ''}${champHtml(p.champions)}
    </div>
    <div class="section-title">Badges (${p.badges.length})</div>
    ${p.badges.length ? `<div class="pub-badges">${p.badges.map((b) => `<span class="pub-badge">${badgeImg(b.code)} ${esc(b.name)}</span>`).join('')}</div>` : '<p class="muted">Pas encore de badge.</p>'}`);
  $('#btn-back').onclick = back;
}

// Compte fondateur (app_admins) : hors classement, podium, tirage et titres de ville (décidé par la base).
function founderHtml() {
  return '<div class="champs"><div class="champ"><span class="cup">👑</span><div><strong>Fondateur</strong> de Y\'a du peuple ?<small>Hors classement</small></div></div></div>';
}

// Champion de ville : titres calculés par la base le 1er du mois (city_champions).
function champHtml(list) {
  if (!list || !list.length) return '';
  const mois = (m) => new Date(`${m}T12:00:00`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  return `<div class="champs">${list.slice(0, 6).map((c) => `<div class="champ"><span class="cup">🏙️</span><div>Champion de <strong>${esc(c.city)}</strong><small>${mois(c.month)}</small></div></div>`).join('')}${list.length > 6 ? `<div class="champ-more">+ ${list.length - 6} autre${list.length - 6 > 1 ? 's' : ''}</div>` : ''}</div>`;
}

// Badges rangés par catégorie ; les badges pas encore disponibles tout en bas.
const BADGE_FAMILIES = [
  ['Fondateur', 'Fondateur'], ['Spécial', 'Spécial'], ['Classement', 'Classement du mois'], ['Volume', 'Signalements'], ['Variété', 'Exploration'], ['Parrainage', 'Parrainage'],
  ['Moments', 'Moments'], ['Fiabilité', 'Fiabilité'],
];
const BADGE_ICONS = {
  v1: '📍', v10: '🖐️', v50: '🔟', v100: '🥉', v250: '🥈', v500: '🥇',
  drive10: '🚗', explorer: '🧭', explorer10: '🍽️', explorer15: '🗺️', explorer20: '🛣️', resto20: '👨‍🍳', explorer30: '✈️', tour_zone: '🗺️', tour_zone6: '✈️', tour_zone10: '🌍', testeur: '🚀',
  ref1: '🤝', ref10: '📣', ref30: '👑',
  coup_de_feu: '🛡️', regulier: '📅', regulier8: '📅', regulier12: '📅', fiable: '⚡', oeil_lynx: '🦉', podium1: '🥇', podium2: '🥈', podium3: '🥉',
};
// Illustrations des badges (icons/badges/*.webp, images ChatGPT d'Alexis) ; emoji en secours pour un badge sans image.
const BADGE_ART = new Set(['fondateur', 'v1', 'v10', 'v50', 'v100', 'v250', 'v500', 'drive10', 'explorer', 'explorer10', 'explorer15', 'explorer20', 'resto20', 'explorer30', 'tour_zone', 'tour_zone6', 'tour_zone10', 'testeur', 'ref1', 'ref10', 'ref30', 'coup_de_feu', 'regulier', 'regulier8', 'regulier12', 'fiable', 'oeil_lynx', 'podium1', 'podium2', 'podium3']);
// Badges en .svg : plus aucun (outils/badges_sheet.py et badges_sheet2.py découpent les images ChatGPT).
const BADGE_SVG = new Set(); // tous les badges sont maintenant des images ChatGPT (.webp)
const badgeImg = (code) => BADGE_ART.has(code)
  ? `<img src="icons/badges/${code}.${BADGE_SVG.has(code) ? 'svg' : 'webp'}?v=317" alt="" class="badge-img">`
  : `<span class="badge-emoji">${BADGE_ICONS[code] || '🏅'}</span>`;
function badgesHtml(rows = []) {
  if (!rows.length) return '<p class="muted">Aucun badge pour le moment.</p>';
  const item = (b) => {
    const noCount = b.current_value == null; // badges du podium : donnés le 1er du mois, pas de compteur
    const prog = b.is_active && b.target_value && !noCount ? Math.round((b.current_value / b.target_value) * 100) : 0;
    const sub = !b.is_active ? 'Bientôt disponible' : b.earned ? '✅' : noCount ? 'Attribué le 1er du mois' : `${b.current_value} / ${b.target_value}`;
    return `<li class="${b.is_active ? '' : 'locked'}">
      <span class="badge-art ${b.earned ? 'on' : ''}">${badgeImg(b.code)}${b.is_active ? '' : '<span class="badge-lock">🔒</span>'}</span>
      <div class="grow"><div class="t">${esc(b.name)}</div><div class="s">${esc(b.description)} · ${sub}</div>
      ${b.is_active && !b.earned && !noCount ? `<div class="mini-progress"><div style="width:${prog}%"></div></div>` : ''}</div>
    </li>`;
  };
  const known = BADGE_FAMILIES.map(([f]) => f);
  const fams = [...BADGE_FAMILIES, ...[...new Set(rows.map((b) => b.family))].filter((f) => !known.includes(f)).map((f) => [f, f])];
  const active = rows.filter((b) => b.is_active);
  const locked = rows.filter((b) => !b.is_active);
  let html = '<div class="badge-rule rule-grid"><span>🏅</span><span>+1 point par badge</span><span>🎉</span><span>+10 points par catégorie complète</span></div>';
  for (const [fam, label] of fams) {
    const list = active.filter((b) => b.family === fam).sort((a, b2) => (b2.earned - a.earned));
    if (!list.length) continue;
    const got = list.filter((b) => b.earned).length;
    html += `<div class="badge-fam"><span>${esc(label)}</span><small>${got === list.length ? (fam === 'Spécial' ? '✅ ' : '✅ +10 pts · ') : ''}${got}/${list.length}</small></div><ul class="list">${list.map(item).join('')}</ul>`;
  }
  if (locked.length) html += `<div class="badge-fam muted-fam"><span>Bientôt disponibles</span></div><ul class="list">${locked.map(item).join('')}</ul>`;
  return html;
}

// Classements : « Ce mois-ci » (remis à zéro le 1er du mois) et « Depuis le début ».
const REL_LABEL = { parrain: 'Ton parrain', filleul: 'Ton filleul', ami: 'Filleul de ton parrain' };
async function renderLeaderboard(body, city = null, scope = 'month') {
  const month = new Intl.DateTimeFormat('fr-FR', { month: 'long', timeZone: 'Europe/Paris' }).format(new Date());
  body.innerHTML = `
    <div class="tabs lb-tabs">
      <button data-scope="month" class="${scope === 'month' ? 'on' : ''}">Ce mois-ci</button>
      <button data-scope="all" class="${scope === 'all' ? 'on' : ''}">Depuis le début</button>
      <button data-scope="friends" class="${scope === 'friends' ? 'on' : ''}">Amis</button>
    </div>
    <p class="muted" style="font-size:12.5px;margin:2px 0 8px">${scope === 'month'
      ? `Points gagnés en ${month}. Le classement repart de zéro le 1er de chaque mois.`
      : scope === 'friends' ? `Toi, ton parrain, tes filleuls et les autres filleuls de ton parrain · points ${deMois(month)}.`
      : 'Tous les points gagnés depuis l\'inscription.'}</p>
    <div id="lb-prize"${scope === 'friends' ? ' hidden' : ''}><div class="prize prize-soon"><span class="prize-ico">🎁</span><div><div class="prize-t">Des récompenses arrivent bientôt</div>
      <div class="prize-s">Les meilleurs du classement gagneront des cadeaux offerts par nos restos partenaires. Tes points comptent déjà : continue à signaler !</div></div></div></div>
    <div id="lb-podium"></div>
    <div id="lb-list"><div class="spinner"></div></div>`;
  // Podium du mois dernier (rien s'il n'y a eu personne).
  const drawPodium = (rows) => {
    const box = document.querySelector('#lb-podium');
    if (!box || !rows?.length) return;
    const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    const m = MOIS[Number(String(rows[0].mois || '').slice(5, 7)) - 1] || 'le mois dernier';
    const order = [rows[1], rows[0], rows[2]].filter(Boolean);
    box.innerHTML = `<div class="podium"><div class="podium-t">🏆 Podium ${deMois(m)}</div><div class="podium-row">${order.map((r) => `
      <button type="button" class="pod pod-${r.rang}" data-pseudo="${esc(r.pseudo)}">
        <span class="pod-medal">${['🥇', '🥈', '🥉'][r.rang - 1]}</span>
        <span class="lb-av pod-av">${custom.avatar(r.avatar)}</span>
        <span class="pod-name">${esc(r.pseudo)}</span><span class="pod-pts">${r.points} pts</span>
        <span class="pod-step">${r.rang}</span></button>`).join('')}</div></div>`;
    box.querySelectorAll('.pod').forEach((b) => b.onclick = () => openPublicProfile(b.dataset.pseudo, () => renderAccount('classement')));
  };
  if (scope === 'month') {
    if (acctCache.podium) drawPodium(acctCache.podium);
    api.lastMonthPodium().then((rows) => { if (JSON.stringify(rows) !== JSON.stringify(acctCache.podium)) { acctCache.podium = rows; drawPodium(rows); } }).catch(() => {});
  }
  // Lot du mois offert par un partenaire (rien ne s'affiche s'il n'y en a pas).
  if (scope === 'month') api.monthlyPrize().then((pz) => {
    const box = document.querySelector('#lb-prize');
    if (!pz || !box) return;
    const e = pz.establishment_id ? state.establishments.get(pz.establishment_id) : null;
    box.innerHTML = `<div class="prize"><span class="prize-ico">🏆</span><div><div class="prize-t">Lot du mois : ${esc(pz.title)}</div>
      <div class="prize-s">Pour ${pz.winners > 1 ? `les ${pz.winners} premiers` : 'le n°1'} du classement ${deMois(month)}${pz.sponsor_name ? `, offert par <strong>${esc(pz.sponsor_name)}</strong>` : ''}${e ? ' · <button type="button" class="link-btn" id="prize-resto">voir le resto</button>' : ''}</div></div></div>`;
    const b = document.querySelector('#prize-resto');
    if (b) b.onclick = () => { closeSheet(); openDetail(e.id); };
  }).catch(() => {});
  // Classement général uniquement (plus de filtre par ville) ; par région plus tard si l'appli s'étend.
  body.querySelectorAll('[data-scope]').forEach((b) => b.onclick = () => renderLeaderboard(body, null, b.dataset.scope));
  const drawRank = (rows) => {
  if (!$('#lb-list')) return;
  $('#lb-list').innerHTML = rows.length ? `<ul class="list">${rows.map((r) => `
    <li class="${r.is_me ? 'me-row' : ''} lb-row" data-pseudo="${esc(r.pseudo)}" role="button" tabindex="0">
    <span class="rank">${r.rang <= 3 ? ['🥇', '🥈', '🥉'][r.rang - 1] : r.rang}</span>
    <span class="lb-av">${custom.avatar(r.avatar)}</span>
    <div class="grow"><div class="t">${esc(r.pseudo)}${r.is_me ? ' (moi)' : ''}</div>${r.relation && !r.is_me ? `<div class="s">${REL_LABEL[r.relation] || ''}</div>` : ''}</div><strong>${r.points} pts</strong></li>`).join('')}</ul>`
    : '<p class="muted">Personne n\'a encore gagné de points sur cette période. À toi de jouer !</p>';
  if (scope === 'friends' && rows.length <= 1) $('#lb-list').insertAdjacentHTML('beforeend', `
    <div class="set-card lb-invite">
      <div class="set-block"><span class="set-big">🤝</span><div class="grow"><div class="t">Invite tes amis pour jouer ensemble</div><div class="s">Ils s'inscrivent avec ton lien : vous gagnez des points tous les deux et vous vous retrouvez ici.</div></div></div>
      <button type="button" class="btn btn-primary" id="lb-invite-btn">Inviter un ami</button>
    </div>`);
  const inv = $('#lb-invite-btn'); if (inv) inv.onclick = () => openShare();
  // Dernière ligne : ma place (même hors des 100 premiers).
  const me = rows.find((r) => r.is_me);
  const ord = (n) => (n === 1 ? '1er' : `${Number(n).toLocaleString('fr-FR')}e`);
  // Motivation : combien de points pour passer la place du dessus (rangs et points viennent de la base).
  const gapTxt = (m) => {
    if (m.rang === 1) return ' · tu es en tête 🔥';
    const above = rows.find((r) => r.rang === m.rang - 1);
    if (!above) return '';
    const gap = Number(above.points) - Number(m.points) + 1;
    return ` · encore ${gap} pt${gap > 1 ? 's' : ''} pour passer ${ord(m.rang - 1)}`;
  };
  if (state.user && state.profile?.is_admin) myRankBar('<span class="lb-av lb-crown">👑</span><div class="grow"><div class="t">Fondateur</div><div class="s">Hors classement : tu organises les lots</div></div>');
  else if (state.user) myRankBar(me
    ? `<span class="lb-av">${custom.avatar(me.avatar)}</span><div class="grow"><div class="t">${esc(me.pseudo)}</div><div class="s">${me.points} pts${gapTxt(me)}</div></div><span class="lb-me-rank">${ord(me.rang)}</span>`
    : '<div class="grow"><div class="t">Pas encore classé</div><div class="s">Fais un signalement pour entrer dans le classement !</div></div>');
  $('#lb-list').querySelectorAll('.lb-row').forEach((li) => li.onclick = () => openPublicProfile(li.dataset.pseudo, () => renderAccount('classement')));
  };
  const key = scope + '|' + (city || '');
  if (scope === 'friends' && !state.user) { $('#lb-list').innerHTML = '<p class="muted">Connecte-toi pour voir le classement de tes amis.</p>'; return; }
  if (acctCache.rank[key] || (!city && acctCache.rank[scope])) drawRank(acctCache.rank[key] || acctCache.rank[scope]);
  const rows = await (scope === 'friends' ? api.friendsRanking('month') : api.ranking(scope, city)) || [];
  if (JSON.stringify(rows) !== JSON.stringify(acctCache.rank[key] || (!city && acctCache.rank[scope]))) drawRank(rows);
  acctCache.rank[key] = rows; if (!city) acctCache.rank[scope] = rows;
}

async function favoritesHtml(cached = false) {
  const rows = cached ? acctCache.fav : (acctCache.fav = await api.myFavorites() || []);
  state.favorites = new Set(rows.map((r) => r.id));
  if (!rows.length) return '<p class="muted">Aucun favori. Touche l\'étoile ⭐ sur la fiche d\'un restaurant pour l\'ajouter.</p>';
  return `<ul class="list">${rows.map((r) => {
    const e = state.establishments.get(r.id) || r;
    const st = describeStatus(mainStatus(e));
    return `<li data-id="${r.id}" style="cursor:pointer">
      <span class="badge-ico" style="background:${st.info.soft}"><span style="width:12px;height:12px;border-radius:50%;background:${st.info.color}"></span></span>
      <div class="grow"><div class="t">${esc(r.name)}</div><div class="s">${esc(r.city)} · ${esc(st.info.label)}</div></div></li>`;
  }).join('')}</ul>`;
}
function bindFavList(body) {
  body.querySelectorAll('li[data-id]').forEach((li) => li.onclick = () => {
    openDetail(li.dataset.id);
  });
}

// Espace du restaurateur partenaire : ses chiffres (30 jours) et son offre du jour.
function myRestoHtml(r) {
  const o = r.offer;
  const hours = (r.busiest || []).map((h) => `${h} h`).join(', ');
  return `
    <div class="partner-card mine">
      <div class="pc-head"><span class="pc-ico">🏪</span><div><div class="pc-title">${esc(r.name)}</div><div class="pc-sub">⭐ Partenaire${r.founder ? ' fondateur' : ''}</div></div></div>
      <div class="pc-stats">
        <div><strong>${r.views_30d ?? 0}</strong><span>vues de la fiche</span></div>
        <div><strong>${r.clicks_30d ?? 0}</strong><span>clics lien / tél.</span></div>
        <div><strong>${r.reports_30d ?? 0}</strong><span>signalements</span></div>
        <div><strong>${r.favorites ?? 0}</strong><span>en favori</span></div>
      </div>
      <div class="pc-note" style="text-align:left">Sur 30 jours${hours ? ` · heures les plus chargées : <strong>${hours}</strong>` : ''}</div>
      <a class="btn btn-ghost pc-poster" href="affiche.html?r=${encodeURIComponent(r.id)}" target="_blank" rel="noopener">🖨️ Mon affiche QR code à poser en caisse</a>
      <div class="pc-offer">
        <div class="pc-offer-t">🎁 Offre du jour</div>
        ${o ? `<div class="pc-current"><strong>${esc(o.title)}</strong>${o.details ? `<br>${esc(o.details)}` : ''}<br><small>${o.visible ? '🟢 Visible en ce moment' : '⏸️ En pause : visible seulement quand c\'est calme'} · ${offerEnd(o.ends_at)}</small></div>` : '<div class="pc-current"><small>Aucune offre en cours.</small></div>'}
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
        ${o ? '<button type="button" class="link-btn" id="offer-clear" style="color:#fff">Retirer l\'offre en cours</button>' : ''}
      </div>
      <div class="pc-note">Les statuts d'affluence restent toujours neutres : un partenariat ne les modifie jamais.</div>
    </div>`;
}

function settingsHtml(resto = null) {
  return `
    <div class="set-pseudo">
      <span class="set-av">${custom.avatar(state.profile?.avatar) || ''}</span>
      <div class="grow"><div class="lbl">Ton pseudo</div><div class="val">${esc(state.profile?.pseudo || '')}</div></div>
      <button type="button" class="set-edit" id="btn-pseudo">✏️ Modifier</button>
    </div>

    ${canInstall() ? `<div class="set-card">
      <div class="set-block"><span class="set-big">📲</span><div class="grow"><div class="t">Raccourci sur ton téléphone</div><div class="s">Une icône sur ton écran d'accueil pour ouvrir la carte en un clic.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-install">Ajouter le raccourci</button>
    </div>` : ''}
    ${pushCardHtml()}
    <div class="set-card">
      <div class="set-block"><span class="set-big">💬</span><div class="grow"><div class="t">Ton avis compte</div><div class="s">L'appli est en test : une idée, un bug ? Dis-le-nous.</div></div></div>
      <button type="button" class="btn btn-primary" id="btn-feedback">Donner mon avis</button>
    </div>

<div class="set-resto">
    ${resto ? myRestoHtml(resto) : `<details class="partner-card pc-fold">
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
      <a class="btn btn-primary" href="mailto:${CONTACT_EMAIL}?subject=Partenariat%20Y'a%20du%20peuple">✉️ Nous contacter</a>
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
  `;
}

function bindSettings(body, resto = null) {
  $('#btn-pseudo', body).onclick = () => openPseudo();
  const ins = $('#btn-install'); if (ins) ins.onclick = installApp;
  const fb = $('#btn-feedback'); if (fb) fb.onclick = () => openFeedback();
  bindPushCard(body);
  const of = $('#offer-form', body);
  if (of) {
    const send = async (o) => {
      const r = await api.setPartnerOffer(o).catch((e) => ({ ok: false, message: e.message }));
      toast(r?.message || 'Impossible pour le moment.');
      if (r?.ok) { await loadPartners(); renderMarkers(); renderCards(); renderAccount('reglages'); }
    };
    of.onsubmit = (ev) => {
      ev.preventDefault();
      const f = new FormData(of);
      send({ title: String(f.get('title') || ''), details: String(f.get('details') || ''), hours: Number(f.get('hours')), onlyWhenCalm: f.get('calm') === 'on' });
    };
    const clr = $('#offer-clear', body);
    if (clr) clr.onclick = () => send({ title: '' });
  }
  const bf = $('#btn-founder', body); if (bf) bf.onclick = () => openPublicProfile('Fondateur', () => renderAccount('reglages'));
  $('#btn-export', body).onclick = async () => {
    try {
      const data = await api.exportMyData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'yadupeuple-mes-donnees.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast('Fichier téléchargé');
    } catch (err) { toast(err.message || 'Téléchargement impossible.'); }
  };
  $('#btn-logout', body).onclick = async () => { await api.signOut(); closeSheet(); toast('Déconnecté'); showWelcome(); };
  $('#btn-delete', body).onclick = () => {
    $('#delete-box').innerHTML = `<div class="error-box" style="margin-top:10px">Supprimer définitivement ton compte, tes points et tes badges ? Tes signalements restent, de façon anonyme.</div>
      <button class="btn btn-danger" id="btn-delete-yes">Oui, supprimer définitivement</button>`;
    $('#btn-delete-yes').onclick = async () => {
      const r = await api.deleteMyAccount().catch(() => null);
      if (r?.ok) { await api.signOut(); closeSheet(); toast('Compte supprimé'); }
      else toast('Suppression impossible pour le moment.');
    };
  };
}

// Changer de pseudo (petite page à part, ouverte depuis Réglages)
function openPseudo() {
  openSheet('pseudo', `
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
      <div class="grow"><h2>Mon pseudo</h2><div class="sub">C'est le nom affiché dans le classement.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <form id="pseudo-form">
      <input class="select" style="width:100%;font-size:17px" name="pseudo" value="${esc(state.profile?.pseudo || '')}" minlength="3" maxlength="20" autocomplete="off">
      <p class="muted" style="font-size:12.5px;margin:6px 0 12px">De 3 à 20 caractères.</p>
      <button class="btn btn-primary">Enregistrer</button>
    </form>`);
  $('#btn-close').onclick = closeSheet;
  $('#btn-back').onclick = () => renderAccount('reglages');
  setTimeout(() => $('#pseudo-form input')?.focus(), 80);
  $('#pseudo-form').onsubmit = async (ev) => {
    ev.preventDefault();
    const v = String(new FormData(ev.target).get('pseudo') || '').trim();
    if (v === state.profile?.pseudo) { renderAccount('reglages'); return; }
    const r = await api.changePseudo(v).catch((e) => e.message);
    if (r === 'ok') { toast('Pseudo modifié ✅'); renderAccount('reglages'); }
    else toast(r === 'Pseudo deja pris' ? 'Ce pseudo est déjà pris.' : r === 'Le pseudo doit faire 3 a 20 caracteres' ? 'Le pseudo doit faire de 3 à 20 caractères.' : r);
  };
}

// Outils du fondateur (son compte seulement) : position fictive + affiches QR code
function perfHtml() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem('ydp_perf') || '[]'); } catch {}
  if (!list.length) return '<p class="muted" style="margin:0 0 8px">Rien encore : ouvre l\'appli quelques fois puis reviens ici.</p>';
  const L = { user: 'compte', style: 'carte', est: 'restos', gps: 'GPS', fly: 'plongée', cards: 'liste', idle: 'tuiles', statuts: 'statuts' };
  const sec = (v) => (v / 1000).toFixed(1).replace('.', ',');
  return '<p class="muted" style="margin:0 0 8px">Secondes depuis l\'ouverture. Tuiles = carte entièrement dessinée.</p>' + list.map((r) => {
    const d = new Date(r.d).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const marks = Object.entries(r.t).sort((a, b) => a[1] - b[1]).map(([k, v]) => `${L[k] || k} ${sec(v)}`).join(' · ');
    const tags = [r.sw ? 'cache carte' : 'sans cache carte', r.cached ? 'restos en cache' : 'restos réseau', r.welcome ? 'accueil' : '', r.demo ? 'démo' : '', r.net].filter(Boolean).join(', ');
    return `<div style="margin:0 0 10px;font-size:13px;line-height:1.4"><b>${d}</b> <span class="muted">(${tags})</span><br>${marks}</div>`;
  }).join('');
}
function openTestTools() {
  const t = testPosition();
  openSheet('testtools', `
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
      <div class="grow"><h2>Outils du fondateur</h2><div class="sub">Visible seulement sur ton compte.</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <button class="btn btn-primary" id="btn-dashboard" style="margin-top:4px">📊 Tableau de bord</button>
    <button class="btn btn-dark" id="btn-wheel" style="margin-top:8px">🎡 Roue du tirage au sort</button>
    <div class="section-title">Position fictive</div>
    <p class="muted" style="margin:0 0 8px">« latitude, longitude » pour tester sans être sur place. Vide = vrai GPS.</p>
    <form id="test-form" style="display:flex;gap:8px">
      <input class="select" style="flex:1;font-size:16px" name="pos" placeholder="49.3581, 6.1378" value="${t ? `${t.lat}, ${t.lng}` : ''}">
      <button class="btn btn-dark" style="width:auto;padding:10px 16px">OK</button>
    </form>
    <div class="section-title">⏱ Ouvertures récentes</div>
    ${perfHtml()}
    <div class="section-title">Affiches</div>
    <div class="set-list"><a class="set-row" href="affiche.html" target="_blank" rel="noopener"><span class="set-ico">🖨️</span><span class="grow">Affiches QR code des restaurants</span><span class="set-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></a></div>`);
  $('#btn-close').onclick = closeSheet;
  $('#btn-back').onclick = () => renderAccount();
  $('#btn-dashboard').onclick = () => openDashboard();
  $('#btn-wheel').onclick = () => openWheel();
  $('#test-form').onsubmit = (ev) => {
    ev.preventDefault();
    const v = String(new FormData(ev.target).get('pos') || '').trim();
    if (!v) { store.set('ydp_test_pos', null); toast('Position de test désactivée'); }
    else {
      const [lat, lng] = v.split(',').map((x) => Number(x.trim()));
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) { toast('Format attendu : 49.3581, 6.1378'); return; }
      store.set('ydp_test_pos', `${lat},${lng}`);
      toast('Position de test enregistrée');
    }
    renderMe();
    renderCards();
  };
}

// Tableau de bord du test (27/11/2026) : chiffres pour Alexis. La base vérifie que c'est bien son compte (get_admin_dashboard).
async function openDashboard() {
  const head = (sub) => `
    <div class="sheet-head">
      <button class="round-btn" id="btn-back" aria-label="Retour">${ICON.back}</button>
      <div class="grow"><h2>Tableau de bord</h2><div class="sub">${sub}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>`;
  const bind = () => { $('#btn-close').onclick = closeSheet; $('#btn-back').onclick = () => openTestTools(); };
  openSheet('dashboard', `${head('Chargement…')}<div class="adm-loading">⏳</div>`); bind();
  let d;
  try { d = await api.adminDashboard(); } catch (err) { if (state.sheetView !== 'dashboard') return; openSheet('dashboard', `${head('')}<div class="error-box">${esc(err.message)}</div>`); bind(); return; }
  if (state.sheetView !== 'dashboard') return;
  if (!d?.ok) { openSheet('dashboard', `${head('')}<div class="error-box">${esc(d?.message || 'Indisponible.')}</div>`); bind(); return; }
  const a = d.accounts, r = d.reports, n = (x) => Number(x || 0).toLocaleString('fr-FR');
  const plus = (x, what) => (x ? `<em>+${n(x)} ${what}</em>` : `<em class="zero">0 ${what}</em>`);
  const when = (iso) => new Date(iso).toLocaleString('fr-FR', { timeZone: 'Europe/Paris', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const chart = (key, label) => {
    const max = Math.max(1, ...d.days.map((x) => x[key]));
    const last = d.days.length - 1;
    return `<div class="section-title">${label}</div>
      <div class="adm-chart">${d.days.map((x, i) => `<div class="adm-bar${i === last ? ' today' : ''}" style="height:${Math.round(100 * x[key] / max)}%" title="${x.day} : ${x[key]}">${x[key] && x[key] === max ? `<b>${x[key]}</b>` : ''}</div>`).join('')}</div>
      <div class="adm-axis"><span>il y a 3 semaines</span><span>aujourd'hui</span></div>`;
  };
  const tot = (r.salle_21d || 0) + (r.drive_21d || 0), ps = tot ? Math.round(100 * r.salle_21d / tot) : 50;
  const list = (rows, fmt) => rows.length ? rows.map(fmt).join('') : '<p class="muted">Rien pour l\'instant.</p>';
  // Objectifs du test (calculés par la base) : fidélité des comptes de 15 jours et plus, direct à midi dans la zone de test.
  const goals = (() => {
    const g = d.goals;
    if (!g) return '';
    const rt = g.retention || {}, cohort = rt.cohort || 0, act = rt.active_7d || 0, tp = g.target_pct || 33;
    const pct = cohort ? Math.round(100 * act / cohort) : null;
    const rtTxt = !cohort ? "Aucun compte de 15 jours ou plus pour l'instant : revenez dans quelques jours."
      : act === 0 ? `Aucun des ${n(cohort)} compte${cohort > 1 ? 's' : ''} de 15 jours et plus n'a signalé ces 7 derniers jours.`
      : `${n(act)} compte${act > 1 ? 's' : ''} sur ${n(cohort)} ${act > 1 ? 'ont' : 'a'} signalé ces 7 derniers jours (comptes de 15 jours et plus).`;
    const days = g.lunch || [], target = g.lunch_target || 15, last = days.length - 1;
    const yest = days.length > 1 ? days[last - 1] : null;
    const max = Math.max(target, ...days.map((x) => x.midi));
    const week = days.slice(Math.max(0, last - 7), last);
    const soir = week.length ? Math.round(10 * week.reduce((s, x) => s + x.soir, 0) / week.length) / 10 : 0;
    const cls = (ok, known) => (known ? (ok ? ' ok' : ' ko') : '');
    return `<div class="section-title">🎯 Objectifs</div>
      <div class="adm-goal${cls(pct !== null && pct >= tp, pct !== null)}">
        <div class="adm-goal-top"><strong>${pct === null ? '—' : `${pct} %`}</strong><span>Fidélité</span></div>
        <p>${rtTxt}</p>
        <small>Objectif : au moins 1 sur 3 (${tp} %)${cohort ? ` · ${n(rt.reported_ever)} ${rt.reported_ever > 1 ? 'ont' : 'a'} déjà signalé au moins une fois` : ''} · ton compte n'est pas compté</small>
      </div>
      <div class="adm-goal${cls(yest && yest.midi >= target, !!yest)}">
        <div class="adm-goal-top"><strong>${yest ? n(yest.midi) : '—'}</strong><span>Direct à midi, hier</span></div>
        <p>Restos de la zone ${esc(g.zone || '')} qui ont reçu un signalement entre 12 h et 14 h.</p>
        <div class="adm-chart adm-chart-goal"><div class="adm-target" style="bottom:${(78 * target / max).toFixed(1)}px"><span>${target}</span></div>${days.map((x, i) => `<div class="adm-bar${i === last ? ' today' : ''}" style="height:${Math.round(100 * x.midi / max)}%" title="${x.day} : ${x.midi}">${x.midi && x.midi === Math.max(...days.map((y) => y.midi)) ? `<b>${x.midi}</b>` : ''}</div>`).join('')}</div>
        <div class="adm-axis"><span>il y a 2 semaines</span><span>aujourd'hui</span></div>
        <small>Objectif : ${target} restos chaque midi · le soir (19 h-21 h) : ${String(soir).replace('.', ',')} resto${soir > 1 ? 's' : ''} en moyenne sur 7 jours</small>
      </div>`;
  })();
  openSheet('dashboard', `${head(`Mis à jour à ${new Date(d.generated_at).toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' })}`)}
    <div class="adm-kpis">
      <div class="adm-kpi"><strong>${n(a.total)}</strong><span>comptes</span>${plus(a.today, "aujourd'hui")}</div>
      <div class="adm-kpi"><strong>${n(a.active_7d)}</strong><span>actifs sur 7 jours</span><em class="zero">${n(a.with_report)} ${a.with_report > 1 ? 'ont' : 'a'} déjà signalé</em></div>
      <div class="adm-kpi"><strong>${n(r.total)}</strong><span>signalements</span>${plus(r.today, "aujourd'hui")}</div>
      <div class="adm-kpi" id="adm-goto-fb" role="button" tabindex="0" style="cursor:pointer"><strong>${n(d.feedback.total)}</strong><span>avis reçus ›</span>${d.feedback.to_answer ? `<em>${n(d.feedback.to_answer)} sans réponse</em>` : plus(d.feedback.week, 'sur 7 jours')}</div>
    </div>
    ${goals}
    <div class="section-title">📍 Restos signalés aujourd'hui${(d.today_restos || []).length ? ` (${(d.today_restos || []).length})` : ''}</div>
    ${(d.today_restos || []).length ? d.today_restos.map((t) => `<div class="adm-row adm-resto"><span><i style="background:${({ calme: '#22C55E', modere: '#EAB308', frequente: '#F97316', tres_frequente: '#EF4444' })[t.last_level] || '#9CA3AF'}"></i>${esc(t.name)}<small>${esc(t.city || '')} · dernier à ${new Date(t.last_at).toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }).replace(':', ' h ')}</small></span><b>${n(t.n)} <em>(Drive ${n(t.drive)})</em></b></div>`).join('') : `<div class="adm-row"><span>Aucun signalement pour l'instant aujourd'hui.</span></div>`}
    ${chart('reports', '📍 Signalements par jour')}
    ${chart('signups', '🙋 Nouveaux comptes par jour')}
    <div class="section-title">Salle ou drive (3 semaines)</div>
    <div class="adm-split"><div style="width:${ps}%;background:#14B8A6"></div><div style="width:${100 - ps}%;background:#0B1F3A"></div></div>
    <div class="adm-axis"><span>🪑 Salle ${n(r.salle_21d)}</span><span>🚗 Drive ${n(r.drive_21d)}</span></div>
    <div class="section-title">🏙️ Villes (3 semaines)</div>
    ${list(d.cities, (c) => `<div class="adm-row"><span>${esc(c.city)}</span><b>${n(c.n)}</b></div>`)}
    <div class="section-title">🏅 Les plus actifs (3 semaines)</div>
    ${list(d.top, (t, i) => `<div class="adm-row"><span>${i + 1}. ${esc(t.pseudo)}</span><b>${n(t.n)}</b></div>`)}
    <div class="section-title" id="adm-fb-title">💬 Derniers avis${d.feedback.to_answer ? ` (${n(d.feedback.to_answer)} sans réponse)` : ''}</div>
    ${list(d.feedback.last, (f) => `<div class="adm-fb"><small>${esc(f.pseudo)} · ${when(f.created_at)}${f.context ? ` · ${esc(f.context)}` : ''}</small>${esc(f.message)}
      ${f.reply ? `<div class="adm-reply"><small>Ta réponse · ${when(f.replied_at)} · ${f.reply_read_at ? 'lue ✓' : 'pas encore lue'}</small>${esc(f.reply)}</div>` : ''}
      ${f.can_reply ? `<button type="button" class="adm-answer" data-fb="${f.id}">${f.reply ? 'Modifier ma réponse' : 'Répondre'}</button>` : f.can_reply === false ? '<small class="adm-noreply">Envoyé sans compte : pas de réponse possible.</small>' : ''}</div>`)}
    <div class="section-title">⚠️ Erreurs de l'appli (24 h)</div>
    <p class="muted" style="margin:0 0 6px">${d.errors.rows_24h ? `${n(d.errors.rows_24h)} erreur${d.errors.rows_24h > 1 ? 's différentes' : ''}, ${n(d.errors.hits_24h)} fois en tout.` : 'Aucune erreur ces dernières 24 h ✅'}</p>
    ${d.errors.rows_24h ? list(d.errors.last, (e) => `<div class="adm-fb"><small>${when(e.created_at)} · ${esc(e.screen || '?')} · v${esc(e.app_version || '?')} · ×${n(e.hits)}</small>${esc(e.message)}</div>`) : ''}
    <div class="section-title">En plus</div>
    <div class="adm-row"><span>🚀 Badges Pionnier donnés</span><b>${n(a.testeur_badges)} / 100</b></div>
    <div class="adm-row"><span>🤝 Comptes venus par parrainage</span><b>${n(a.referred)}</b></div>
    <div class="adm-row"><span>🔔 Comptes avec les alertes activées</span><b>${n(a.push_users)}</b></div>
    <div class="adm-row"><span>🔔 Alertes « c'est calme » envoyées (7 jours)</span><b>${n(d.push.sent_7d)}</b></div>
    <div class="adm-row"><span>⭐ Favoris enregistrés</span><b>${n(a.favorites)}</b></div>
    <button class="btn btn-ghost" id="btn-dash-refresh" style="margin-top:14px">🔄 Actualiser</button>`);
  bind();
  $('#adm-goto-fb').onclick = () => $('#adm-fb-title').scrollIntoView({ block: 'start', behavior: 'smooth' });
  document.querySelectorAll('#sheet-body .adm-answer').forEach((b) => b.onclick = () => openReply(d.feedback.last.find((x) => String(x.id) === b.dataset.fb)));
  $('#btn-dash-refresh').onclick = () => openDashboard();
}

// Identifiant anonyme et aléatoire de ce téléphone (aucune info personnelle), gardé dans le navigateur.
function deviceId() {
  let d = store.get('ydp_device');
  if (!d || !/^[A-Za-z0-9_-]{16,64}$/.test(d)) {
    const a = new Uint8Array(16); crypto.getRandomValues(a);
    d = Array.from(a, (x) => x.toString(16).padStart(2, '0')).join('');
    store.set('ydp_device', d);
  }
  return d;
}
async function onUserChanged(user) {
  const was = state.user?.id;
  state.user = user;
  if (!user || user.id !== was) { acctCache.badges = null; acctCache.rank = {}; acctCache.podium = null; acctCache.fav = null; }
  $('#btn-account').classList.toggle('logged', !!user);
  if (user && user.id !== was) {
    const fromWelcome = !$('#welcome').hidden;
    $('#welcome').hidden = true;
    if (authInWelcome) welcomeForm(false);
    if (fromWelcome) introFly();
    store.set('ydp_seen_welcome', '1');
    if (!store.get('ydp_known_account')) { store.set('ydp_known_account', '1'); if (Date.now() - new Date(user.created_at || 0).getTime() < 10 * 60e3) track('compte-cree'); }
    api.registerDevice(deviceId()); // anti-triche parrainage : identifiant anonyme du téléphone
    setTimeout(syncPushSubscription, 4000); // alertes : remet l'abonnement de ce téléphone à jour côté serveur
    setTimeout(() => { custom.load().catch(() => {}); prefetchAccount(); }, 2500); // compte prêt avant qu'on l'ouvre
    repliesAt = 0; setTimeout(checkReplies, 3000); // une réponse à un de ses avis ?
    await Promise.all([refreshProfile(), loadFavorites()]);
    if (wantedPseudo && state.profile && state.profile.pseudo !== wantedPseudo) {
      toast(`Pseudo « ${wantedPseudo} » déjà pris : tu peux le changer dans Réglages.`, 4500);
    }
    wantedPseudo = null;
    applyPendingReferral();
    if (isAutoPseudo(state.profile?.pseudo)) { setTimeout(askPseudo, 600); return; }
    if (state.sheetView === 'auth') {
      const next = afterLogin;
      afterLogin = null;
      if (next) next();
      else if (inAppName()) showOutside('compte');
      else { toast(`Bienvenue ${state.profile?.pseudo || ''} 👋`); closeSheet(); }
    }
  }
  if (!user) { state.profile = null; state.favorites.clear(); }
}

// ---------------------------------------------------------------------------
// Écran d'accueil
// ---------------------------------------------------------------------------
const SLOGANS = [
  'Venu pour manger, pas pour poireauter.',
  "Le parking, c'est pas un camping.",
  "J'ai une pause déjeuner, pas un congé sabbatique.",
  'Pas venu pour camper au drive.',
  'Pas besoin de poser un RTT pour un burger.',
];
// Fond bleu jusqu'en bas de l'écran (barre de navigation du téléphone) tant que l'accueil est affiché.
const syncWelcomeBg = () => document.documentElement.classList.toggle('on-welcome', !$('#welcome').hidden);
new MutationObserver(syncWelcomeBg).observe($('#welcome'), { attributes: true, attributeFilter: ['hidden'] });

function showWelcome() {
  const w = $('#welcome');
  w.hidden = false;
  animeAccueil(w);
  if (store.get(REF_KEY) && !document.querySelector('.invite-note')) {
    $('.welcome-actions').insertAdjacentHTML('beforebegin', '<p class="invite-note">🎉 Un ami t\'a invité : crée ton compte, ton 1er signalement vous rapporte des points à tous les deux.</p>');
  }
  let i = 0;
  const el = $('#slogan');
  const timer = setInterval(() => {
    if (w.hidden) { clearInterval(timer); return; }
    el.style.opacity = 0;
    setTimeout(() => { i = (i + 1) % SLOGANS.length; el.textContent = SLOGANS[i]; el.style.opacity = 1; }, 350);
  }, 3500);
  const voirCarte = (e) => { fermeAccueil(w, e?.currentTarget); store.set('ydp_seen_welcome', '1'); track('sans-compte'); introFly(); };
  const compte = () => { welcomeForm(true); openAccount(); };
  $('#welcome-skip').onclick = voirCarte;
  w.querySelectorAll('[data-go]').forEach((b) => { b.onclick = b.dataset.go === 'carte' ? voirCarte : compte; });
  // Connexion ouverte par-dessus l'écran bleu : la carte n'apparaît qu'une fois connecté.
  if (store.get('ydp_known_account')) w.querySelectorAll('#welcome-login, [data-go=compte]').forEach((b) => { b.textContent = 'Me connecter'; });
  if (store.get('ydp_known_account') || store.get(REF_KEY)) { // déjà un compte, ou invité par un ami : le compte passe avant la carte
    $('#welcome-login').className = 'btn btn-primary'; $('#welcome-skip').className = 'btn btn-ghost-light';
    $('#welcome-skip').before($('#welcome-login'));
  }
  $('#welcome-login').onclick = compte;
  const have = $('#welcome-have'); // « J'ai déjà un compte » : inutile si le grand bouton dit déjà « Me connecter »
  if (have) { have.hidden = !!store.get('ydp_known_account'); have.onclick = () => { welcomeForm(true); openAccount('', null, 'login'); }; }
  const qs = new URLSearchParams(location.search);
  if (qs.has('inscription')) { welcomeForm(true); openAccount('', null, 'signup'); }
  else if (qs.has('connexion')) { welcomeForm(true); openAccount('', null, 'login'); }
}

function showCards() {
  mark('cards'); setTimeout(savePerf, 2500);
  introZoom = false;
  document.body.classList.remove('intro');
  renderCards();
  setTimeout(maybeShowTuto, 900);
  if (jourFete()) setTimeout(feteBanner, 900);
}

// ---------------------------------------------------------------------------
// Premier lancement guidé (23/11/2026) : 3 écrans, une seule fois par téléphone (localStorage ydp_tuto).
// ---------------------------------------------------------------------------
const TUTO = [
  { icon: '🗺️', title: 'Les couleurs', html: `
    <div class="tuto-levels">
      <span><i style="background:#22C55E"></i>Calme</span>
      <span><i style="background:#EAB308"></i>Un peu de monde</span>
      <span><i style="background:#F97316"></i>Animé</span>
      <span><i style="background:#EF4444"></i>Y'a du peuple !</span>
      <span><i style="background:#9CA3AF"></i>Pas d'info</span>
    </div>
    <p>Chaque fast-food affiche son affluence, salle et drive séparés. Appuie sur une pastille pour voir le détail.</p>` },
  { icon: '🙋', title: 'Signale en quelques secondes', html: `
    <p>Tu es au fast-food ? Ouvre sa fiche et appuie sur <b>« J'y suis : je signale l'affluence »</b>.</p>
    <p>Tu aides ceux qui hésitent à venir, et tu gagnes des points, des badges et des places au classement.</p>
    <p class="tuto-small" data-nologin>La carte se consulte sans compte. Un compte gratuit sert à signaler.</p>` },
];
// v294 : la position est demandée ici, une fois qu'on sait à quoi elle sert. Avant, le téléphone la demandait dès
// l'arrivée, par-dessus le formulaire d'inscription (et un refus empêche ensuite de signaler).
const TUTO_GPS = { icon: '📍', title: 'Autorise ta position', html: `
    <p>Elle montre les fast-foods autour de toi et vérifie que tu es sur place quand tu signales.</p>
    <p><b>Sans elle, tu ne peux pas signaler.</b></p>
    <p class="tuto-small">Elle n'est jamais affichée aux autres.</p>`, gps: true };
async function gpsPermission() {
  try { return (await navigator.permissions.query({ name: 'geolocation' })).state; } catch { return 'prompt'; }
}
let tutoBusy = false;
async function maybeShowTuto() {
  const no = () => store.get('ydp_tuto') || state.sheetView || document.querySelector('.badge-pop, .tuto-pop');
  if (tutoBusy || no()) return;
  tutoBusy = true;
  const perm = myPosition() ? 'granted' : navigator.geolocation ? await gpsPermission() : 'denied';
  tutoBusy = false;
  if (no()) return;
  store.set('ydp_tuto', '1');
  const zp = $('#zone-pick'); if (zp) zp.hidden = true;
  const steps = perm === 'prompt' ? [...TUTO, TUTO_GPS] : TUTO;
  let i = 0;
  const el = document.createElement('div');
  el.className = 'badge-pop tuto-pop';
  const paint = () => {
    const t = steps[i];
    el.innerHTML = `
      <div class="bp-card tuto-card" role="dialog" aria-label="Comment ça marche">
        <button type="button" class="tuto-skip">${t.gps ? 'Plus tard' : 'Passer'}</button>
        <div class="tuto-icon">${t.icon}</div>
        <div class="bp-name">${t.title}</div>
        <div class="tuto-body">${t.html}</div>
        <div class="tuto-dots">${steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
        <button type="button" class="btn btn-primary bp-btn tuto-next">${t.gps ? 'Autoriser ma position' : i < steps.length - 1 ? 'Suivant' : "C'est parti !"}</button>
      </div>`;
    if (state.user) el.querySelector('[data-nologin]')?.remove();
    $('.tuto-next', el).onclick = () => {
      if (t.gps) { close(); askLocation(true); } // au toucher : la fenêtre « Autoriser » du téléphone s'ouvre
      else if (i < steps.length - 1) { i++; paint(); }
      else { close(); after(); }
    };
    $('.tuto-skip', el).onclick = () => { close(); if (t.gps || perm !== 'prompt') after(); else askLocation(true); };
  };
  const after = () => { if (perm === 'granted') watchGps(); else if (perm === 'denied') noPosition(); else if (!myPosition() && !savedView()) zonePicker(); };
  const close = () => { el.classList.remove('show'); el.classList.add('hide'); setTimeout(() => el.remove(), 260); };
  paint();
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
}

// Animation d'entrée : la carte part de loin (vue de la région) et plonge sur la position.
const FAR_VIEW = { center: [4.2, 46.2], zoom: 4.8 };
let introDone = false;
// Zoom d'arrivée de la plongée : assez rapproché, mais en gardant les 3 restos les plus proches à l'écran
// (sinon, depuis un village, on arrivait sur une carte vide « Aucun restaurant dans cette zone »).
function introZoomFor(p) {
  const kx = 111320 * Math.cos(p.lat * Math.PI / 180);
  const d = [];
  for (const e of state.establishments.values()) {
    const dx = (e.lng - p.lng) * kx, dy = (e.lat - p.lat) * 111320;
    d.push(dx * dx + dy * dy);
  }
  if (!d.length) return 13.5;
  d.sort((a, b) => a - b);
  const far = Math.sqrt(d[Math.min(2, d.length - 1)]) * 1.15;
  const halfPx = Math.max(120, Math.min(innerWidth, innerHeight - 280) / 2);
  const z = Math.log2(78271.5 * Math.cos(p.lat * Math.PI / 180) * halfPx / Math.max(far, 1));
  return Math.max(10.5, Math.min(13.5, z));
}

function introFly() {
  if (introDone) return;
  introDone = true;
  if (store.get('ydp_tuto')) watchGps(); // déjà venu : on demande la position en arrivant sur la carte (sinon, c'est le petit guide)
  // On efface d'abord l'écran de démarrage, puis la plongée part de la France entière (visible en entier).
  const go = () => { const fade = !bootEnded; endBoot(); setTimeout(dive, fade ? 380 : 0); };
  const dive = () => {
    // La liste du bas n'apparaît qu'une fois la carte posée (plus d'animation, zoom rapproché).
    let still = 0;
    const started = Date.now();
    const watch = setInterval(() => {
      const landed = !map.isMoving() && map.getZoom() >= 8 && Date.now() - started > 800;
      still = landed ? still + 1 : 0;
      if (still >= 2 || Date.now() - started > 7000) { clearInterval(watch); showCards(); }
    }, 200);
    const p = myPosition();
    mark('fly');
    introZoom = true;
    markersOn = true; // les pastilles apparaîtront pendant la plongée
    if (p) {
      firstFix = false;
      map.flyTo({ center: [p.lng, p.lat], zoom: introZoomFor(p), duration: map.getZoom() > 8 ? 1300 : 1900, curve: 1.42, essential: true });
    } else if (state.establishments.size) {
      // Sans GPS : dernier endroit regardé, sinon la France entière + bulle « Ma ville ».
      const v = savedView();
      if (v) map.flyTo({ center: [v.lng, v.lat], zoom: v.zoom, duration: 1800, curve: 1.42, essential: true });
      else { map.fitBounds(FRANCE, { padding: { top: 80, bottom: 190, left: 20, right: 20 }, duration: 1600 }); if (store.get('ydp_tuto')) setTimeout(zonePicker, 1800); setTimeout(showCards, 1800); }
    } else {
      showCards();
    }
  };
  // Localisation autorisée : on attend la position (jusqu'à 6 s) plutôt que le dernier endroit regardé.
  // Réseau lent (v294) : on attend aussi la liste des restos, sinon la carte restait vide sur toute l'Europe.
  const ready = () => state.establishments.size > 0;
  if (myPosition() && ready()) { go(); return; }
  if (!ready() && bootEnded) toast('Chargement des fast-foods…', 4000);
  const wait = (ms) => {
    const t0 = Date.now();
    const iv = setInterval(() => {
      const dt = Date.now() - t0;
      if ((myPosition() || dt > ms) && (ready() || dt > 20000)) { clearInterval(iv); go(); }
    }, 150);
  };
  if (navigator.permissions?.query) {
    navigator.permissions.query({ name: 'geolocation' })
      .then((r) => wait(r.state === 'granted' ? 3500 : 900))
      .catch(() => wait(900));
  } else wait(900);
}

// ---------------------------------------------------------------------------
// Position de l'utilisateur
// ---------------------------------------------------------------------------
let firstFix = true;
let gpsWatch = null;
function setGps(p) { state.gps = { lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy, t: Date.now() }; }
function watchGps(again = false) {
  if (!navigator.geolocation) return;
  if (gpsWatch !== null) { if (!again) return; navigator.geolocation.clearWatch(gpsWatch); }
  // Position récente gardée par le téléphone (< 10 min) : réponse quasi immédiate pour la plongée d'entrée.
  navigator.geolocation.getCurrentPosition((p) => {
    if (state.gps) return;
    setGps(p);
    mark('gps');
    preloadAround(state.gps.lat, state.gps.lng); renderMe();
  }, () => {}, { enableHighAccuracy: false, maximumAge: 600000, timeout: 4000 });
  gpsWatch = navigator.geolocation.watchPosition((p) => {
    const first = !state.gps;
    setGps(p);
    if (reportTick) reportTick();
    if (first) preloadAround(state.gps.lat, state.gps.lng);
    renderMe();
    maybeNudge();
    if (firstFix && state.sheetView === 'detail' && state.selectedId) renderDetail(state.selectedId);
    if (firstFix && !testPosition() && introDone) {
      firstFix = false;
      map.flyTo({ center: [state.gps.lng, state.gps.lat], zoom: 13 });
    }
  }, () => {}, { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 }); // GPS précis : environ une position par seconde (v247)
}

// ---------------------------------------------------------------------------
// Rappel « Tu es chez … » : une seule fois par jour, quand on est à moins de 100 m d'un resto
// (la base reste juge de la distance au moment du signalement ; ici on propose seulement).
// ---------------------------------------------------------------------------
const NUDGE_M = 100;
const parisDay = () => new Date().toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });
let nudgeTick = 0;
function maybeNudge() {
  if (!introDone || state.sheetView || document.querySelector('#nudge, .tuto-pop, .badge-pop')) return;
  const p = myPosition();
  if (!p || (p.accuracy && p.accuracy > 80)) return;
  if (store.get('ydp_nudge_day') === parisDay()) return;
  if (mapMoving || Date.now() - nudgeTick < 10000) return; // au plus toutes les 10 s, jamais pendant un déplacement
  nudgeTick = Date.now();
  let best = null;
  const dLat = 0.002, dLng = 0.003; // tri rapide (~200 m) avant le calcul exact
  state.establishments.forEach((e) => {
    if (Math.abs(e.lat - p.lat) > dLat || Math.abs(e.lng - p.lng) > dLng) return;
    const d = distanceM(p.lat, p.lng, e.lat, e.lng);
    if (d > NUDGE_M || (best && d >= best.d)) return;
    if (restoState(e)?.open === false && !driveMaybeOpen(e)) return;
    best = { e, d };
  });
  if (!best) return;
  store.set('ydp_nudge_day', parisDay());
  const el = document.createElement('div');
  el.id = 'nudge'; el.className = 'nudge';
  el.innerHTML = `<div class="nudge-t"><b>📍 Tu es chez ${esc(best.e.name)}</b><span>Y'a du peuple ?</span></div>
    <button class="btn btn-primary" id="nudge-go">Signaler</button>
    <button class="nudge-x" id="nudge-x" aria-label="Fermer">✕</button>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  $('#nudge-x').onclick = close;
  $('#nudge-go').onclick = () => { close(); openReport(best.e.id); };
  setTimeout(close, 20000);
}
setInterval(maybeNudge, 15000);

// v288 : bandeau des jours de fête, à chaque ouverture (12 s, pour laisser la place aux autres rappels)
function feteBanner() {
  if (state.sheetView || document.getElementById('nudge')) return;
  const el = document.createElement('div');
  el.id = 'nudge'; el.className = 'nudge';
  el.innerHTML = `<div class="nudge-t"><b>🕒 Jour de fête</b><span>Horaires à vérifier avant de partir</span></div>
    <button class="nudge-x" aria-label="Fermer">✕</button>`;
  document.body.appendChild(el);
  $('.nudge-x', el).onclick = () => el.remove();
  setTimeout(() => el.remove(), 12000);
}

// v294 : jamais deux messages en même temps (petit guide, badge, choix de la ville ou autre bandeau)
let deepLink = false; // arrivé par un lien partagé vers un resto : pas de petit guide
const popupOpen = () => !!document.querySelector('#nudge, .badge-pop, .tuto-pop') || !$('#zone-pick')?.hidden || (!store.get('ydp_tuto') && !deepLink);

// v294 : raccourci proposé aux inscrits, en bandeau discret : 3 fois maximum, à 10 jours d'écart.
let shortcutShown = false;
function maybeShortcut() {
  if (shortcutShown || !state.user || DEMO || !introDone || state.sheetView || document.hidden || !canInstall() || popupOpen()) return;
  const n = +store.get('ydp_short_n') || 0;
  if (n >= 3 || Date.now() - (+store.get('ydp_short_t') || 0) < 10 * 864e5) return;
  shortcutShown = true;
  store.set('ydp_short_n', String(n + 1));
  store.set('ydp_short_t', String(Date.now()));
  const el = document.createElement('div');
  el.id = 'nudge'; el.className = 'nudge';
  el.innerHTML = `<div class="nudge-t"><b>📲 Ajoute un raccourci</b><span>Pour retrouver la carte au resto</span></div>
    <button class="btn btn-primary" id="short-go">Ajouter</button>
    <button class="nudge-x" id="short-x" aria-label="Fermer">✕</button>`;
  document.body.appendChild(el);
  $('#short-x').onclick = () => el.remove();
  $('#short-go').onclick = () => { el.remove(); installApp(); };
}

// v285 : visiteur sans compte sur la carte → petit bandeau « Crée ton compte » (fermé = revient au plus tôt 3 jours après)
let joinShown = false;
function maybeJoin() {
  if (joinShown || state.user || !introDone || state.sheetView || DEMO || popupOpen()) return;
  if (Date.now() - (+store.get('ydp_join_x') || 0) < 3 * 864e5) return;
  joinShown = true;
  const el = document.createElement('div');
  el.id = 'nudge'; el.className = 'nudge';
  el.innerHTML = `<div class="nudge-t"><b>Crée ton compte</b><span>Gratuit, en 10 secondes</span></div>
    <button class="btn btn-primary" id="join-go">C'est parti</button>
    <button class="nudge-x" id="join-x" aria-label="Fermer">✕</button>`;
  document.body.appendChild(el);
  $('#join-x').onclick = () => { store.set('ydp_join_x', String(Date.now())); el.remove(); };
  $('#join-go').onclick = () => { el.remove(); openAccount('', null, 'signup'); };
  track('bandeau-compte');
}
setTimeout(() => { const tick = () => { maybeJoin(); maybePushLost(); maybeShortcut(); }; tick(); setInterval(tick, 8000); }, 12000);

// ---------------------------------------------------------------------------
// Alertes « c'est calme » sur les favoris (notifications push, 18/11/2026)
// La base décide qui prévient et quand (8 h-22 h, 1 par resto et par jour, 3 par jour max) ; l'appli abonne ou désabonne.
// ---------------------------------------------------------------------------
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
function b64ToUint8(b64) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}
async function pushSub() {
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? reg.pushManager.getSubscription() : null;
}
function pushCardHtml() {
  if (!state.user) return '';
  if (!pushSupported()) {
    return isIos() && !isStandalone()
      ? `<div class="set-card"><div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s">Pour les recevoir sur iPhone, ajoute d'abord le raccourci sur ton écran d'accueil.</div></div></div></div>`
      : '';
  }
  return `<div class="set-card" id="push-card">
    <div class="set-block"><span class="set-big">🔔</span><div class="grow"><div class="t">Alertes sur tes favoris</div><div class="s" id="push-sub">Reçois une notif quand un de tes restos favoris est calme (pas plus de 3 par jour).</div></div></div>
    <button type="button" class="btn btn-primary" id="btn-push" disabled>…</button>
    <button type="button" class="btn btn-ghost" id="btn-push-test" hidden style="margin-top:8px">📳 M'envoyer une notification test</button>
  </div>`;
}
// Abonne ce téléphone (ou retrouve son abonnement) et le donne au serveur. ydp_push_on = « ici, les alertes doivent marcher ».
async function subscribePush() {
  const key = await api.pushPublicKey();
  if (!key) throw new Error('Alertes pas encore disponibles, réessaie plus tard.');
  const reg = await navigator.serviceWorker.ready;
  const opts = { userVisibleOnly: true, applicationServerKey: b64ToUint8(key) };
  let s = await reg.pushManager.getSubscription();
  if (!s) {
    try { s = await reg.pushManager.subscribe(opts); }
    catch (e1) { await new Promise((r) => setTimeout(r, 1500)); s = await reg.pushManager.subscribe(opts).catch(() => { throw e1; }); } // 2e essai : l'erreur est souvent passagère
  }
  const r = await api.savePushSubscription(s.toJSON());
  if (r && r.ok === false) throw new Error('Impossible d\'activer les alertes.');
  store.set('ydp_push_on', '1');
}
async function enablePush() {
  try {
    if (await Notification.requestPermission() !== 'granted') { toast('Notifications refusées'); return; }
    await subscribePush();
    toast('Alertes activées 🔔');
  } catch (err) {
    const m = String(err?.message || '');
    toast(/push service|registration failed|AbortError/i.test(m) || err?.name === 'AbortError'
      ? `Ton téléphone n'arrive pas à joindre le service de notifications ${isIos() ? "d'Apple" : 'de Google'}. Redémarre-le, puis réessaie.`
      : (m || 'Impossible d\'activer les alertes.'), 6000);
  }
}
// À chaque connexion (27/11/2026) : redonne l'abonnement au serveur, qui sinon garde un ancien abonnement qui ne mène plus nulle part.
// 23/12/2026 : si le téléphone l'a perdu alors que les notifications sont encore autorisées, on le refait sans rien demander.
async function syncPushSubscription() {
  try {
    if (DEMO || !state.user || !pushSupported() || Notification.permission !== 'granted') return;
    if (store.get('ydp_push_on') || await pushSub()) await subscribePush();
  } catch {}
}
// Autorisation retirée par le téléphone (appli peu ouverte, raccourci réinstallé) : on le dit, au plus une fois par semaine.
let pushLostShown = false;
function maybePushLost() {
  if (pushLostShown || DEMO || !state.user || !introDone || state.sheetView || popupOpen()) return;
  if (!store.get('ydp_push_on') || !pushSupported() || Notification.permission !== 'default') return;
  if (Date.now() - (+store.get('ydp_push_lost_t') || 0) < 7 * 864e5) return;
  pushLostShown = true;
  store.set('ydp_push_lost_t', String(Date.now()));
  const el = document.createElement('div');
  el.id = 'nudge'; el.className = 'nudge';
  el.innerHTML = `<div class="nudge-t"><b>🔕 Tes alertes se sont coupées</b><span>L'autorisation a sauté</span></div>
    <button class="btn btn-primary" id="push-go">Réactiver</button>
    <button class="nudge-x" id="push-x" aria-label="Fermer">✕</button>`;
  document.body.appendChild(el);
  $('#push-x').onclick = () => el.remove();
  $('#push-go').onclick = () => { el.remove(); enablePush(); };
}
async function bindPushCard(body) {
  const btn = $('#btn-push', body); if (!btn) return;
  const sub = $('#push-sub', body);
  const paint = async () => {
    const perm = Notification.permission;
    const s = perm === 'granted' ? await pushSub().catch(() => null) : null;
    if (perm === 'denied') { btn.hidden = true; sub.textContent = 'Les notifications sont bloquées pour cette appli : autorise-les dans les réglages du téléphone.'; return; }
    btn.hidden = false; btn.disabled = false;
    btn.textContent = s ? 'Désactiver les alertes' : 'Activer les alertes';
    btn.className = s ? 'btn btn-ghost' : 'btn btn-primary';
    btn.dataset.on = s ? '1' : '';
    if (test) test.hidden = !s;
  };
  const test = $('#btn-push-test', body);
  if (test) test.onclick = async () => {
    test.disabled = true;
    const label = test.textContent; test.textContent = 'Envoi…'; // jusqu'à 10 s juste après l'activation
    try {
      const s = await pushSub().catch(() => null);
      if (s) await api.savePushSubscription(s.toJSON()).catch(() => {}); // remet ce téléphone à jour côté serveur avant le test
      const r = await api.pushTest(s?.endpoint);
      toast(r?.message || (r?.ok ? 'Notification envoyée' : 'Envoi impossible'), 4500);
    } catch (err) { toast(err.message || 'Envoi impossible'); }
    test.textContent = label; test.disabled = false;
  };
  btn.onclick = async () => {
    btn.disabled = true;
    if (btn.dataset.on) {
      store.set('ydp_push_on', null);
      const s = await pushSub().catch(() => null);
      if (s) { await api.deletePushSubscription(s.endpoint).catch(() => {}); await s.unsubscribe().catch(() => {}); }
      toast('Alertes désactivées');
    } else await enablePush();
    paint();
  };
  paint();
}
if (!DEMO && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}));
}
// Demande la localisation : fenêtre du navigateur si possible, sinon explications pour la réactiver.
function gpsHelp(kind) {
  if (inAppName()) { showOutside('gps'); return; } // les réglages de Safari ou de Chrome ne changent rien dans Facebook
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const pwa = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone;
  const off = kind === 'off';
  const steps = off
    ? (ios
      ? ['Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.', 'Active-le, puis descends sur <b>Safari</b> (ou l\'appli) › <b>Lorsque l\'app est active</b>.']
      : ['Fais glisser le haut de l\'écran vers le bas.', 'Active <b>Localisation</b> (ou <b>Position</b>).'])
    : ios
      ? (pwa
        ? ['Ouvre <b>Réglages</b> du téléphone › <b>Confidentialité et sécurité</b> › <b>Service de localisation</b>.', 'Choisis <b>Safari</b> (ou « Sites web Safari ») › <b>Lorsque l\'app est active</b>.', 'Reviens ici et touche <b>Réessayer</b>.']
        : ['Dans Safari, touche <b>aA</b> (ou l\'icône à gauche de l\'adresse) › <b>Réglages du site web</b>.', '<b>Position</b> › <b>Autoriser</b> (ou « Demander »).', 'Si ça ne marche pas : Réglages du téléphone › Confidentialité › Service de localisation › Safari › <b>Lorsque l\'app est active</b>.'])
      : (pwa
        ? ['Appui long sur l\'icône <b>Y\'a du peuple ?</b> › <b>Infos sur l\'appli</b>.', '<b>Autorisations</b> › <b>Position</b> › <b>Autoriser</b>.', 'Reviens ici et touche <b>Réessayer</b>.']
        : ['Touche l\'icône à gauche de l\'adresse (🔒 ou ⚙️) en haut.', '<b>Autorisations</b> (ou Paramètres du site) › <b>Position</b> › <b>Autoriser</b>.', 'Recharge la page.']);
  openSheet('gpshelp', `
    <div class="sheet-head">
      <div class="grow"><h2>${off ? 'Active la localisation' : 'Autorise la localisation'}</h2>
        <div class="sub">${off ? 'La localisation du téléphone est coupée.' : 'Elle a été refusée : le navigateur ne peut plus la redemander tout seul.'}</div></div>
      <button class="round-btn" id="btn-close" aria-label="Fermer">${ICON.close}</button>
    </div>
    <ol class="gps-steps">${steps.map((t) => `<li>${t}</li>`).join('')}</ol>
    <div class="hint">Ta position sert à trouver les restos proches et à signaler. Elle n'est jamais affichée aux autres.</div>
    <button class="btn btn-primary" id="btn-gps-retry" style="width:100%">Réessayer</button>`);
  $('#btn-close').onclick = closeSheet;
  $('#btn-gps-retry').onclick = () => { closeSheet(); askLocation(); };
}
// Position refusée ou bloquée dès le départ (v301) : on dit tout de suite ce que ça change, sinon la personne le découvre
// au moment de signaler. Le message se touche (mot « localisation » : voir toast) ; ensuite, on propose de chercher sa ville.
function noPosition() {
  toast('Sans la localisation, tu ne peux pas signaler. Touche ici pour l\'activer.', 7000);
  setTimeout(() => { if (!savedView() && !state.sheetView && !myPosition()) zonePicker(); }, 7200);
}
// first : 1re demande, à la fin du petit guide
function askLocation(first = false) {
  if (!navigator.geolocation) { toast('Ce navigateur ne donne pas la position.'); return; }
  // Appel direct au toucher : c'est ce qui fait apparaître la fenêtre « Autoriser » du navigateur.
  navigator.geolocation.getCurrentPosition((p) => {
    setGps(p);
    firstFix = false;
    if (first) { track('position-ok'); preloadAround(state.gps.lat, state.gps.lng); }
    renderMe();
    map.flyTo({ center: [state.gps.lng, state.gps.lat], zoom: first ? introZoomFor(state.gps) : 14 });
    if (state.sheetView === 'detail' && state.selectedId) renderDetail(state.selectedId);
    watchGps(true);
  }, (err) => {
    if (first) {
      track(err.code === 1 ? 'position-refusee' : 'position-introuvable'); // introuvable = GPS coupé ou trop lent, pas un refus
      noPosition();
      return;
    }
    if (err.code === 1) gpsHelp('denied');
    else if (err.code === 2) gpsHelp('off');
    else toast('Position introuvable pour l\'instant, réessaie dehors ou dans un instant.');
  }, { enableHighAccuracy: true, maximumAge: 30000, timeout: 15000 });
}
window.askLocation = askLocation;
$('#toast').addEventListener('click', () => {
  if ($('#toast').dataset.action === 'gps') { $('#toast').hidden = true; askLocation(); }
});
$('#btn-locate').addEventListener('click', () => {
  const p = myPosition();
  if (p) map.flyTo({ center: [p.lng, p.lat], zoom: 14 });
  else askLocation();
});

// ---------------------------------------------------------------------------
// Démarrage
// ---------------------------------------------------------------------------
// Bandeau « pas de connexion » avec un bouton pour réessayer.
function showOffline(msg) {
  const el = $('#offline');
  el.innerHTML = `<span>📡 ${esc(msg)}</span><button type="button">Réessayer</button>`;
  el.hidden = false;
  el.querySelector('button').onclick = () => location.reload();
}
window.addEventListener('offline', () => showOffline('Pas de connexion internet.'));
window.addEventListener('online', () => {
  if (!state.establishments.size) location.reload();
  else { $('#offline').hidden = true; refreshStatuses(); }
});

// Écran de démarrage (logo sur turquoise) : gardé tant que la carte se prépare, puis effacé en fondu.
let bootEnded = false;
function endBoot() {
  if (bootEnded) return;
  bootEnded = true;
  const root = document.documentElement;
  root.classList.add('boot-out');
  setTimeout(() => root.classList.remove('booting', 'boot-out'), 450);
}

async function start() {
  if (DEMO) $('#demo-banner').hidden = false;
  api.onAuthChange(onUserChanged, showNewPassword);
  const user = await api.getUser().catch(() => null);
  if (user && api.cameFromRecoveryLink()) setTimeout(showNewPassword, 2500); // laisse passer l'accueil / la plongée
  mark('user');
  onUserChanged(user).catch(() => {}); // profil et favoris se chargent en parallèle : on n'attend plus avant de lancer la carte
  document.body.classList.add('intro'); // liste du bas cachée jusqu'à la fin de l'animation
  // Départ de la plongée : vue sur la France entière, puis zoom jusqu'à la position.

  map.jumpTo(FAR_VIEW); // v217 : plongée toujours depuis la France entière (demande d'Alexis)
  if (!user && !new URLSearchParams(location.search).has('carte')) { perf.welcome = true; showWelcome(); endBoot(); } // écran d'accueil à chaque ouverture tant qu'on n'est pas connecté
  setTimeout(endBoot, 6000); // sécurité : l'écran de démarrage ne reste jamais plus de 6 s
  const deep = new URLSearchParams(location.search).get('r');

  try {
    if (cachedEstablishments()) {
      perf.cached = true; mark('est');
      renderMarkers();
      if (deep && !state.establishments.has(deep)) await loadEstablishments().catch(() => {}); // lien vers un resto ajouté depuis
      else if (Date.now() - estAt > EST_FRESH || isTester()) loadEstablishments().catch(() => {}); // mise à jour en arrière-plan
    } else {
      await loadEstablishments();
      mark('est');
    }
  } catch (err) {
    endBoot();
    showOffline(navigator.onLine === false ? 'Pas de connexion internet.' : (err.message || 'Impossible de charger les restaurants.'));
    return;
  }
  $('#offline').hidden = true;
  renderMe();
  // Position : tout de suite si elle est déjà autorisée ; sinon jamais pendant l'accueil ou l'inscription (v294).
  if ($('#welcome').hidden && store.get('ydp_tuto')) watchGps();
  else if (navigator.geolocation) gpsPermission().then((s) => { if (s === 'granted') watchGps(); });
  { const p = myPosition() || savedView(); if (p) preloadAround(p.lat, p.lng); }
  if (deep && state.establishments.has(deep)) {
    // Lien partagé vers un resto : on ouvre directement sa fiche.
    introDone = deepLink = true;
    endBoot();
    $('#welcome').hidden = true;
    markersOn = true;
    map.jumpTo({ center: [state.establishments.get(deep).lng, state.establishments.get(deep).lat], zoom: 15 });
    showCards();
    openDetail(deep);
  } else if (DEMO && new URLSearchParams(location.search).has('resto')) {
    // Démo envoyée aux futurs partenaires : carte sur le resto de démonstration, puis « Mon restaurant » ouvert directement.
    introDone = true;
    endBoot();
    $('#welcome').hidden = true;
    markersOn = true;
    const demoResto = state.establishments.get('1410c6a8-46d9-4d6c-83f2-c98b8c7a4c42');
    if (demoResto) map.jumpTo({ center: [demoResto.lng, demoResto.lat], zoom: 13.5 });
    showCards();
    renderAccount('reglages').then(() => setTimeout(() => $('#sheet-body .set-resto')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 350)).catch(() => {});
  } else if ($('#welcome').hidden) {
    introFly();
  }
  await refreshStatuses();
  mark('statuts');
  setInterval(() => { if (!document.hidden) refreshStatuses(true); }, REFRESH_MS);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshStatuses(); checkReplies(); } });
}

start();

// Pour les tests automatiques uniquement.
window.__ydp = { state, map, openDetail, openReport, openAccount, openSearch, openShare, renderAccount, renderAuth };

// Bouton « ma position » toujours juste au-dessus des cartes du bas
(() => {
  const box = $('#cards');
  const place = () => {
    const h = box.offsetHeight || 140;
    document.documentElement.style.setProperty('--cards-h', h + 'px');
  };
  if (window.ResizeObserver) new ResizeObserver(place).observe(box);
  window.addEventListener('resize', place);
  place();
})();

// Fiche : glisser vers le bas depuis la barre grise (ou le titre) pour fermer
(() => {
  const sheet = $('#sheet');
  let y0 = null, dy = 0, t0 = 0;
  const startOk = (ev) => !sheet.classList.contains('full') &&
    (ev.target.closest('.sheet-grip') || (ev.target.closest('.sheet-head') && !ev.target.closest('button, a, input')));
  sheet.addEventListener('touchstart', (ev) => {
    if (!startOk(ev)) return;
    y0 = ev.touches[0].clientY; dy = 0; t0 = Date.now();
    sheet.style.transition = 'none';
  }, { passive: true });
  window.addEventListener('touchmove', (ev) => {
    if (y0 === null) return;
    dy = Math.max(0, ev.touches[0].clientY - y0);
    sheet.style.setProperty('--drag', dy + 'px');
    if (dy > 4) ev.preventDefault();
  }, { passive: false });
  const end = () => {
    if (y0 === null) return;
    y0 = null;
    const fast = dy > 40 && dy / Math.max(1, Date.now() - t0) > 0.5;
    sheet.style.transition = 'transform .2s ease';
    if (dy > 110 || fast) {
      sheet.style.setProperty('--drag', sheet.offsetHeight + 'px');
      setTimeout(() => { closeSheet(); sheet.style.transition = ''; sheet.style.setProperty('--drag', '0px'); }, 200);
    } else {
      sheet.style.setProperty('--drag', '0px');
      setTimeout(() => { sheet.style.transition = ''; }, 200);
    }
  };
  // Sur la fenêtre : la fiche peut être redessinée pendant le glissé (le doigt « perd » alors son élément)
  window.addEventListener('touchend', end);
  window.addEventListener('touchcancel', end);
})();

// ---------- Roue du tirage au sort (28/11/2026, v233, idée d'Alexis) ----------
// 1 jour avec un signalement validé dans le mois = 1 ticket = une part de roue proportionnelle. Participants donnés par la base
// (get_draw_wheel, réservé à l'organisateur ; podium du mois exclu). La roue tire au hasard au moment où on la lance
// (crypto.getRandomValues) ; le gagnant du mois terminé est enregistré par save_draw_result (1 tirage officiel par mois).
// Plein écran vertical aux couleurs de l'appli, pour filmer l'écran et poster la vidéo.
const WHEEL_COLORS = ['#14B8A6', '#0B1F3A', '#F5A524', '#22C55E', '#0D9488', '#1E3A5F', '#F97316', '#EAB308'];
function parisMonth(offset = 0) {
  const p = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' }).slice(0, 7).split('-').map(Number);
  const d = new Date(Date.UTC(p[0], p[1] - 1 + offset, 1));
  return d.toISOString().slice(0, 10);
}
const monthLabel = (m) => { const t = new Date(`${m}T12:00:00`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); };
function secureRandom(n) { // entier au hasard dans [0, n[, sans biais
  const max = Math.floor(0xFFFFFFFF / n) * n, a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= max);
  return a[0] % n;
}
// Sons de la roue, fabriqués par le téléphone (Web Audio : aucun fichier, aucun droit d'auteur).
function wheelSound() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return { tick() {}, win() {}, muted: true };
  const ctx = new AC();
  const out = ctx.createGain(); out.gain.value = 0.9; out.connect(ctx.destination);
  const tone = (freq, t, dur, type = 'triangle', vol = 0.3) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  };
  let lastTick = 0;
  return {
    muted: false,
    resume() { if (ctx.state === 'suspended') ctx.resume(); },
    tick() { // « clac » de la languette à chaque part
      if (this.muted) return;
      const t = ctx.currentTime; if (t - lastTick < 0.035) return; lastTick = t;
      tone(1800, t, 0.035, 'square', 0.12); tone(900, t, 0.05, 'triangle', 0.1);
    },
    win() { // petite fanfare
      if (this.muted) return;
      const t = ctx.currentTime + 0.05;
      [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36]].forEach(([f, d]) => tone(f, t + d, 0.22, 'triangle', 0.28));
      [523, 659, 784, 1047].forEach((f) => tone(f, t + 0.52, 1.1, 'triangle', 0.18));
      [1568, 2093].forEach((f, i) => tone(f, t + 0.56 + i * 0.1, 0.5, 'sine', 0.08));
    },
  };
}
async function openWheel(month = parisMonth(-1)) {
  closeSheet();
  document.getElementById('wheel')?.remove();
  const official = month < parisMonth(0);
  const el = document.createElement('div');
  el.id = 'wheel';
  el.innerHTML = `<button class="wh-x" aria-label="Fermer">✕</button><button class="wh-snd" aria-label="Son">🔊</button>
    <div class="wh-head"><img src="icons/logo-boot.webp" alt="Y'a du peuple ?"><div class="wh-t">Tirage au sort</div><div class="wh-m">${monthLabel(month)}${official ? '' : ' · essai'}</div></div>
    <div class="wh-stage"><div class="wh-ptr"></div><canvas width="900" height="900"></canvas><div class="wh-hub"></div></div>
    <div class="wh-now">⏳</div>
    <div class="wh-info"></div>
    <div class="wh-actions"><button class="btn btn-dark wh-go" disabled>Lancer la roue 🎡</button>
      <div class="wh-tabs"><button data-m="${parisMonth(-1)}" class="${official ? 'on' : ''}">${monthLabel(parisMonth(-1))}</button><button data-m="${parisMonth(0)}" class="${official ? '' : 'on'}">Essai (mois en cours)</button></div></div>
    <div class="wh-win" hidden></div>`;
  document.body.appendChild(el);
  const $w = (q) => el.querySelector(q);
  const snd = wheelSound();
  snd.muted = store.get('ydp_wheel_mute') === '1';
  $w('.wh-snd').textContent = snd.muted ? '🔇' : '🔊';
  $w('.wh-snd').onclick = () => { snd.muted = !snd.muted; store.set('ydp_wheel_mute', snd.muted ? '1' : null); $w('.wh-snd').textContent = snd.muted ? '🔇' : '🔊'; };
  $w('.wh-x').onclick = () => el.remove();
  el.querySelectorAll('.wh-tabs button').forEach((b) => { b.onclick = () => { if (!el.classList.contains('spinning')) openWheel(b.dataset.m); }; });
  let d;
  try { d = await api.drawWheel(month); } catch (err) { $w('.wh-now').textContent = err.message; return; }
  if (!d?.ok) { $w('.wh-now').textContent = d?.message || 'Indisponible.'; return; }
  const entries = (d.entries || []).filter((e) => e.tickets > 0);
  const total = entries.reduce((n, e) => n + e.tickets, 0);
  const plural = (n, w) => `${n.toLocaleString('fr-FR')} ${w}${n > 1 ? 's' : ''}`;
  $w('.wh-info').textContent = `${plural(entries.length, 'participant')} · ${plural(total, 'ticket')}`;
  if (!entries.length) { $w('.wh-now').textContent = 'Personne sur la roue pour ce mois-ci.'; return; }
  // Parts de la roue (angle 0 = en haut, sens des aiguilles d'une montre)
  let acc = 0;
  const slices = entries.map((e, i) => { const a0 = acc; acc += (e.tickets / total) * 2 * Math.PI; return { ...e, a0, a1: acc, color: WHEEL_COLORS[i % WHEEL_COLORS.length] }; });
  if (slices.length > 1 && slices[slices.length - 1].color === slices[0].color) slices[slices.length - 1].color = WHEEL_COLORS[(slices.length) % WHEEL_COLORS.length === 0 ? 1 : slices.length % WHEEL_COLORS.length];
  const cv = $w('canvas'), ctx = cv.getContext('2d'), R = 440, C = 450;
  let rot = 0;
  const draw = () => {
    ctx.clearRect(0, 0, 900, 900);
    ctx.save(); ctx.translate(C, C); ctx.rotate(rot);
    slices.forEach((sl) => {
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, sl.a0 - Math.PI / 2, sl.a1 - Math.PI / 2); ctx.closePath();
      ctx.fillStyle = sl.color; ctx.fill();
      if (slices.length > 1) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); }
      const span = sl.a1 - sl.a0;
      if (span > 0.13) { // nom écrit seulement si la part est assez grande
        ctx.save(); ctx.rotate((sl.a0 + sl.a1) / 2 - Math.PI / 2);
        const fs = Math.max(22, Math.min(44, span * 150));
        ctx.font = `800 ${fs}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = ['#F5A524', '#22C55E', '#EAB308'].includes(sl.color) ? '#0B1F3A' : '#fff';
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        let txt = sl.pseudo; while (ctx.measureText(txt).width > R - 120 && txt.length > 3) txt = `${txt.slice(0, -2)}…`;
        ctx.fillText(txt, R - 26, 0); ctx.restore();
      }
    });
    ctx.restore();
    ctx.beginPath(); ctx.arc(C, C, R, 0, 2 * Math.PI); ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.stroke();
  };
  const under = () => { // part sous le pointeur (en haut)
    const a = ((-rot % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    return slices.find((sl) => a >= sl.a0 && a < sl.a1) || slices[slices.length - 1];
  };
  draw();
  $w('.wh-now').textContent = official && d.done ? '' : 'Prêt ?';
  const showWin = (sl, saved) => {
    const pct = Math.round(1000 * sl.tickets / total) / 10;
    $w('.wh-win').innerHTML = `<div class="bp-confetti">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
      <div class="wh-win-t">🎉 Bravo</div><div class="wh-win-p">${esc(sl.pseudo)}</div>
      <div class="wh-win-s">${plural(sl.tickets, 'ticket')} sur ${total.toLocaleString('fr-FR')} (${String(pct).replace('.', ',')} % de chances)</div>
      <div class="wh-win-n">${saved || ''}</div>`;
    $w('.wh-win').hidden = false;
  };
  if (official && d.done) {
    const sl = slices.find((x) => x.pseudo === d.done.pseudo) || { pseudo: d.done.pseudo, tickets: d.done.tickets };
    showWin(sl, `Tirage officiel enregistré le ${new Date(d.done.created_at).toLocaleString('fr-FR', { timeZone: 'Europe/Paris', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.`);
    $w('.wh-go').textContent = 'Tirage déjà fait ✅';
    return;
  }
  const go = $w('.wh-go');
  go.disabled = false;
  go.onclick = () => {
    go.disabled = true; el.classList.add('spinning'); $w('.wh-win').hidden = true; snd.resume();
    const t = secureRandom(total); // ticket gagnant
    let k = 0, win = slices[0];
    for (const sl of slices) { if (t < k + sl.tickets) { win = sl; break; } k += sl.tickets; }
    const inside = win.a0 + (win.a1 - win.a0) * (0.15 + 0.7 * (secureRandom(1000) / 1000));
    const start = rot, base = start - (start % (2 * Math.PI));
    // Plus il y a de participants (parts fines), plus la roue démarre vite : 8 tours à 10 participants, jusqu'à 22 tours au-delà de 70.
    const turns = Math.min(22, 6 + Math.round(slices.length / 5)) + secureRandom(3);
    const target = base - inside - 2 * Math.PI * turns; // la roue tourne dans le sens des aiguilles d'une montre
    const dur = Math.min(10000, 7000 + slices.length * 30) + secureRandom(1200), t0 = performance.now();
    let last = null, lastPeg = Math.floor(rot / (Math.PI / 16));
    const ease = (x) => 1 - Math.pow(1 - x, 4);
    const step = (now) => {
      const x = Math.min(1, (now - t0) / dur);
      rot = start + (target - start) * ease(x);
      draw();
      const u = under();
      const peg = Math.floor(rot / (Math.PI / 16)); // 32 picots sur le tour : un « clac » par picot
      if (peg !== lastPeg) { lastPeg = peg; snd.tick(); }
      if (u !== last) { last = u; $w('.wh-now').textContent = u.pseudo; }
      if (x < 1) { requestAnimationFrame(step); return; }
      el.classList.remove('spinning');
      $w('.wh-now').textContent = win.pseudo;
      snd.win();
      if (!official) { showWin(win, 'Essai : rien n\'est enregistré.'); go.disabled = false; go.textContent = 'Relancer (essai) 🎡'; return; }
      showWin(win, 'Enregistrement…');
      api.saveDraw(month, win.pseudo).then((r) => {
        $w('.wh-win-n').textContent = r?.ok ? 'Tirage officiel enregistré ✅' : (r?.message || 'Pas enregistré.');
        go.textContent = r?.ok ? 'Tirage déjà fait ✅' : 'Lancer la roue 🎡';
        if (!r?.ok) go.disabled = false;
      }).catch((err) => { $w('.wh-win-n').textContent = err.message; go.disabled = false; });
    };
    requestAnimationFrame(step);
  };
}

// iPhone (Safari ignore user-scalable=no) : bloque le pincement hors de la carte
['gesturestart', 'gesturechange'].forEach((t) => document.addEventListener(t, (ev) => {
  if (!ev.target.closest?.('#map')) ev.preventDefault();
}, { passive: false }));
