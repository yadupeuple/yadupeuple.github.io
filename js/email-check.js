// v291 : repère les fautes de frappe dans le domaine d'un e-mail (hormail.fr → hotmail.fr).
// Simple proposition : la personne peut toujours garder son adresse.
const COMMON = ['gmail.com', 'hotmail.fr', 'hotmail.com', 'outlook.fr', 'outlook.com', 'live.fr', 'yahoo.fr', 'yahoo.com', 'icloud.com', 'orange.fr', 'wanadoo.fr', 'free.fr', 'sfr.fr', 'laposte.net', 'bbox.fr', 'neuf.fr', 'numericable.fr'];
// Vrais domaines proches des précédents : jamais signalés.
const REAL = ['mail.com', 'email.com', 'ymail.com', 'gmx.com', 'gmx.fr', 'live.com', 'live.be', 'hotmail.be', 'hotmail.de', 'hotmail.it', 'hotmail.es', 'hotmail.ch', 'outlook.be', 'outlook.de', 'outlook.es', 'outlook.it', 'yahoo.de', 'yahoo.es', 'yahoo.it', 'yahoo.be', 'aol.com', 'aol.fr', 'me.com', 'mac.com', 'msn.com', 'pm.me', 'sfr.net', 'free.com', 'cegetel.net', 'club-internet.fr', 'aliceadsl.fr', 'pt.lu'];
const FIXED = { 'gmail.fr': 'gmail.com', 'icloud.fr': 'icloud.com', 'laposte.fr': 'laposte.net' };

function distance(a, b) { // lettres en trop, oubliées, remplacées ou inversées
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

// Renvoie l'adresse corrigée à proposer, ou '' si rien à signaler.
export function suggestEmail(email) {
  const at = email.lastIndexOf('@');
  if (at < 1) return '';
  const local = email.slice(0, at), dom = email.slice(at + 1).toLowerCase();
  if (!dom || COMMON.includes(dom) || REAL.includes(dom)) return '';
  if (FIXED[dom]) return `${local}@${FIXED[dom]}`;
  let best = '', score = 9;
  for (const c of COMMON) {
    const n = distance(dom, c);
    if (n <= (c.length >= 9 ? 2 : 1) && n < score) { best = c; score = n; }
  }
  return best ? `${local}@${best}` : '';
}
