
## Carrousels TikTok (19/12/2026, demande d'Alexis)
- 1 carrousel par jour, TikTok seulement (Instagram : Reels uniquement, 1 post par jour).
- Format 1080×1440 (3:4), contenu dans x 150–930 / y 90–1250, rendu HD (×2 puis réduit).
- Illustrations dessinées en SVG (outils/videos/carrousels_hd/kit.js), polices Anton + Inter, pas d'emoji du téléphone.
- Pas de numéro de page (« 4/5 ») sur les images des carrousels (demande d'Alexis, 19/12/2026) ; kit.js nums() désactivé.
- Longue description sur chaque post + 5 hashtags fixes dans un ordre différent.
- Dernière image : une question qui se répond en un mot ou un numéro.
- Après la J7 (21/12) : 2 vidéos par jour (midi et soir) + le carrousel.
- Vidéo de recrutement : jamais de lieu précis (ni Moselle, ni ville).
- Règles de mise en page (19/12, demande d'Alexis, à garder) :
  - Jamais d'éléments empilés ou qui se touchent (image sur image, image sur texte, voiture dans un bâtiment).
  - Illustrations d'une même rangée : même taille, alignées sur la même ligne de base (flex + align-items:flex-end).
  - Grands titres (Anton) : interligne 1,14 et espacement 2,5 px, pour que les accents (É, À, Ê) ne soient jamais cachés.
  - Logo de fin : version HD (logo_hd.png), centré sur son centre visuel (left 290 px pour 540 px de large), même place sur tous les carrousels.
  - Contrôle automatique avant livraison : aucun élément visible hors de x 150–930 / y 90–1250 (script de vérification des positions dans la page).
  - Écran de fin (gabarit fixe) : colonne y 110–1250 en 3 blocs (question, logo avec halo, appel à l action + bandeau « Gratuit · Salle et Drive · Toute la France »), espaces au-dessus et au-dessous du logo toujours égaux (vérifiés à la mesure) ; bulle bleue centrée sur x 540 ; pas de compteur N/N sur cette image.
- Vidéos en plusieurs parties / épisodes (19/12, demande d'Alexis) : « Partie 1, 2, 3… » ou « Épisode N » seulement écrit à l'écran, jamais dit par la voix (Hugo ou autre).
- Accroche des vidéos (19/12, demande d'Alexis) : 1re phrase choc et concrète, dite et écrite dès la 1re seconde ; chiffres à l'échelle de la semaine ou du mois (pas « par an », jugé barbant).
- Cohérence (19/12, demande d'Alexis) : vidéos et carrousels utilisent les mêmes dessins et graphiques : kit.js (voitures, burger, personnages, Drive, horloge…), téléphone dessiné en HTML (plus de captures basse définition), barres d'affluence aux 4 couleurs, polices Anton + Inter, palette de la charte. Modèle vidéo : outils/videos/zone_sure/j8b.html.
- Début des vidéos (19/12, remarque d'Alexis) : jamais figé dans les 2-3 premières secondes ; du mouvement dès la 1re image (éléments qui arrivent, compteur qui défile, légère oscillation). Exemple : j8b.html (voitures qui entrent, chrono 00:00 → 20:00).
- Véhicules (19/12, demande d'Alexis) : toujours en marche avant. La voiture de kit.js regarde vers la droite (capot + phare jaune à droite) ; si elle se déplace vers la gauche, passer flip=true.
- Anti-auréoles (19/12) : grain fin dans base.css (body::after, opacité .09), images en JPEG qualité 98, encodage -crf 15 -tune grain. Sinon les dégradés font des anneaux visibles après compression.

- Écrire « drive » en minuscule dans les textes, légendes, vidéos et messages (nom commun ; demande d'Alexis 19/12/2026). Majuscule seulement en début de phrase.
- Accroches (19/12/2026, Alexis) : affirmatives et directes, jamais de question dans la 1re seconde ni en 1re ligne de légende ; gros texte (74-80 px) dès 0 s. On reste 1 mois sur le compte actuel (bilan vers le 19/01/2027) avant d'envisager un compte dédié.
- Tout toujours centré (textes, voitures, images) ; vérifier le centrage des textes ajoutés. Rangées de voitures/personnages : couleurs variées, jamais les mêmes couleurs dans le même ordre sur deux lignes d'affilée (19/12/2026).
