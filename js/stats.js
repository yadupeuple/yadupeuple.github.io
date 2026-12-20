// Compteur de visites anonyme (GoatCounter, sans cookie ni stockage sur le téléphone).
// Ne compte que sur yadupeuple.fr, jamais en démo ni en local.
(function () {
  try {
    var h = location.hostname;
    if (h !== 'yadupeuple.fr' && h !== 'www.yadupeuple.fr') return;
    var q = new URLSearchParams(location.search);
    if (q.has('demo')) return;
    var src = q.get('src') || q.get('utm_source') || '';
    var p = location.pathname || '/';
    if (q.get('r')) p += '?resto'; // lien direct vers une fiche (sans l'identifiant)
    var u = 'https://yadupeuple.goatcounter.com/count'
      + '?p=' + encodeURIComponent(p)
      + '&t=' + encodeURIComponent(document.title)
      + '&r=' + encodeURIComponent(src || document.referrer || '')
      + '&s=' + encodeURIComponent(screen.width + ',' + screen.height + ',' + (window.devicePixelRatio || 1))
      + '&rnd=' + Math.random().toString(36).slice(2);
    var img = new Image();
    img.referrerPolicy = 'no-referrer-when-downgrade';
    img.src = u;
  } catch (e) { /* jamais bloquant */ }
})();

// Événements anonymes (étapes de l'inscription) : window.ydpEvent('compte-cree')
window.ydpEvent = function (name) {
  try {
    var h = location.hostname;
    if (h !== 'yadupeuple.fr' && h !== 'www.yadupeuple.fr') return;
    if (new URLSearchParams(location.search).has('demo')) return;
    var img = new Image();
    img.src = 'https://yadupeuple.goatcounter.com/count?e=true&p=' + encodeURIComponent(name) + '&t=' + encodeURIComponent(name) + '&rnd=' + Math.random().toString(36).slice(2);
  } catch (e) { /* jamais bloquant */ }
};
