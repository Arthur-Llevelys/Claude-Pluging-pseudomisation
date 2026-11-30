/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Aperçu avant collage (extension Claude et extension de navigateur) : positions des données masquées et texte final.
 */
"use strict";

/** Positions des données masquées, retrouvées à partir du texte pseudonymisé (moteur du poste, qui ne les donne pas) :
 *  le texte pseudonymisé est le texte d'origine où chaque donnée est remplacée par son marqueur ; les morceaux entre
 *  marqueurs se retrouvent donc, dans l'ordre, dans l'original. En cas d'ambiguïté (« [PERSONNE_1] [SOCIETE_1] »), on
 *  préfère la découpe où la donnée correspond à la valeur connue du marqueur. Renvoie null si l'alignement échoue. */
function segmentsMasques(original, pseudo, valeurs = {}) {
  const RE = /\[[A-Z][A-Z_]*_\d+\]/g;
  const morceaux = [], marqueurs = [];
  let pos = 0, m;
  while ((m = RE.exec(pseudo))) { morceaux.push(pseudo.slice(pos, m.index)); marqueurs.push(m[0]); pos = m.index + m[0].length; }
  morceaux.push(pseudo.slice(pos));
  if (!marqueurs.length) return original === pseudo ? [] : null;
  if (!original.startsWith(morceaux[0])) return null;
  const norme = v => String(v || "").normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
  const echecs = new Set();
  let etapes = 0;
  function chercher(i, curseur) {
    if (++etapes > 200000) return null;
    const suivant = morceaux[i + 1];
    let fins = [];
    if (i === marqueurs.length - 1) {
      const f = original.length - suivant.length;
      if (f > curseur && original.endsWith(suivant)) fins = [f];
    } else {
      for (let p = original.indexOf(suivant, curseur + 1); p >= 0; p = original.indexOf(suivant, p + 1)) { fins.push(p); if (!suivant) break; }
    }
    const connue = norme(valeurs[marqueurs[i]]);
    if (connue) fins.sort((a, b) => (norme(original.slice(curseur, b)) === connue) - (norme(original.slice(curseur, a)) === connue));
    for (const f of fins) {
      const seg = { debut: curseur, fin: f, marqueur: marqueurs[i] };
      if (i === marqueurs.length - 1) return [seg];
      const cle = (i + 1) + ":" + (f + suivant.length);
      if (echecs.has(cle)) continue;
      const reste = chercher(i + 1, f + suivant.length);
      if (reste) return [seg, ...reste];
      echecs.add(cle);
    }
    return null;
  }
  return chercher(0, morceaux[0].length);
}

/** Texte final : chaque donnée gardée masquée est remplacée par son marqueur, les autres restent telles quelles. */
function texteFinal(original, segments, decoches = []) {
  const exclus = new Set(decoches);
  let out = "", pos = 0;
  for (const s of segments) {
    out += original.slice(pos, s.debut) + (exclus.has(s.marqueur) ? original.slice(s.debut, s.fin) : s.marqueur);
    pos = s.fin;
  }
  return out + original.slice(pos);
}

module.exports = { segmentsMasques, texteFinal };
