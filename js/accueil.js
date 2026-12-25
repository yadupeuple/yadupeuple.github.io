// Mouvements de l'écran d'accueil (25/12/2026, v307). Les styles sont à la fin de css/app.css (.ac-anime).
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// La carte du téléphone vit : une pastille change de couleur, puis une autre. [pastille, niveau 0 à 3] ; exemple, pas de vraies données.
const VIE = [[4, 2], [1, 2], [5, 0], [0, 3], [3, 1], [4, 3], [1, 1], [6, 1], [0, 2], [5, 1], [4, 1], [3, 0], [1, 3], [6, 0]];

export function animeAccueil(w) {
  if (calme() || !('IntersectionObserver' in window) || w.classList.contains('ac-anime') || !w.classList.contains('explique')) return; // demo.html garde l'ancien accueil
  w.querySelectorAll('.ac-haut .ac-ecran, .ac-gens').forEach((g) => [...g.querySelectorAll('.ac-pin, svg')].forEach((e, i) => e.style.setProperty('--i', i)));
  w.classList.add('ac-anime');

  // La file se remplit et la fiche monte quand on arrive dessus
  const vus = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); vus.unobserve(e.target); } }), { root: w, threshold: 0.35 });
  w.querySelectorAll('.ac-niveaux li, .ac-coupe').forEach((e) => vus.observe(e));

  const mots = [...w.querySelectorAll('.ac-mot span')]; // « au drive ? » puis « en salle ? »
  const pins = [...w.querySelectorAll('.ac-pin')];
  let t = 0;
  const horloge = setInterval(() => {
    if (w.hidden) { clearInterval(horloge); w.classList.remove('ac-anime'); return; }
    if (document.hidden || w.classList.contains('with-form')) return;
    const [p, n] = VIE[t % VIE.length];
    pins[p].dataset.n = n;
    pins.forEach((x, i) => x.classList.toggle('change', i === p));
    if (t % 2) {
      mots.forEach((m) => { m.className = m.className === 'la' ? 'parti' : 'la'; });
      setTimeout(() => mots.forEach((m) => m.classList.remove('parti')), 700); // invisible, il redescend pour revenir par le bas
    }
    t += 1;
  }, 1600);
}

// « Voir la carte » : l'accueil se referme en rond sur le bouton touché et découvre la carte
export function fermeAccueil(w, bouton) {
  const fin = () => { w.hidden = true; w.style.pointerEvents = ''; };
  if (calme() || !w.animate || !bouton) { fin(); return; }
  const b = bouton.getBoundingClientRect(); const c = w.getBoundingClientRect();
  const x = b.left + b.width / 2 - c.left; const y = Math.min(Math.max(b.top + b.height / 2, 0), innerHeight) - c.top;
  const ici = `at ${x}px ${y}px`; const loin = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); // jusqu'au coin le plus éloigné
  w.style.pointerEvents = 'none';
  w.animate([{ clipPath: `circle(${loin}px ${ici})` }, { clipPath: `circle(0px ${ici})` }], { duration: 550, easing: 'ease-in-out', fill: 'both' })
    .finished.then((a) => { fin(); a.cancel(); }, fin);
}
