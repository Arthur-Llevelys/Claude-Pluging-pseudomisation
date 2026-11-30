/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Reconnaissance des noms de personnes et d'organisations par un modèle de classification de jetons (CamemBERT-NER),
 * exécuté sur le poste (dans le navigateur avec transformers.js, ou sous Node). Aucun texte ne sort du poste.
 *
 * Le texte est découpé en mots (avec leur position exacte), chaque mot est découpé en jetons, le modèle donne une
 * étiquette par jeton ; l'étiquette du premier jeton vaut pour le mot. Les mots consécutifs de même type forment une
 * proposition [début, fin, "PER"|"ORG"], filtrée ensuite par les règles (detect.filtrerCandidatsNer), comme spaCy ou Ollama.
 */
"use strict";

const RE_MOT = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*|[^\s\p{L}\p{N}]/gu;

function typeEtiquette(brut) {
  const t = String(brut || "O").replace(/^[BI]-/, "");
  if (/^(PER|PERSON|PERSONNE|NOM_PERSONNE|PRENOM_PERSONNE)$/i.test(t)) return "PER";
  if (/^(ORG|ORGANIZATION|ORGANISATION|SOCIETE|NOM_SOCIETE)$/i.test(t)) return "ORG";
  return null;
}

/**
 * @param texte texte à analyser
 * @param outils { tokenizer, model, Tensor } (transformers.js), maxJetons : taille d'une fenêtre (≤ 510)
 * @returns [[début, fin, "PER"|"ORG"], …]
 */
async function candidatsModele(texte, { tokenizer, model, Tensor, maxJetons = 256 }) {
  const mots = [];
  for (const m of texte.matchAll(RE_MOT)) {
    const ids = tokenizer.encode(m[0], { add_special_tokens: false });
    mots.push({ debut: m.index, fin: m.index + m[0].length, ids: ids.length ? ids.slice(0, 50) : [] });
  }
  const id2label = model.config.id2label;
  const cadre = tokenizer.encode("a");
  const CLS = cadre[0], SEP = cadre[cadre.length - 1];
  const etiquettes = new Array(mots.length).fill("O");
  let i = 0;
  while (i < mots.length) {
    // Fenêtre de mots ; on coupe de préférence après une fin de phrase
    let j = i, n = 0;
    while (j < mots.length && (n + mots[j].ids.length <= maxJetons || j === i)) { n += mots[j].ids.length; j++; }
    if (j < mots.length) {
      for (let k = j - 1; k > i + Math.floor((j - i) / 2); k--) {
        if (/^[.!?;\n]$/.test(texte.slice(mots[k].debut, mots[k].fin))) { j = k + 1; break; }
      }
    }
    const ids = [CLS], premiers = [];
    for (let k = i; k < j; k++) { premiers.push(mots[k].ids.length ? ids.length : -1); ids.push(...mots[k].ids); }
    ids.push(SEP);
    const tenseur = valeurs => new Tensor("int64", BigInt64Array.from(valeurs.map(v => BigInt(v))), [1, valeurs.length]);
    const { logits } = await model({ input_ids: tenseur(ids), attention_mask: tenseur(ids.map(() => 1)) });
    const nb = logits.dims[2], donnees = logits.data;
    premiers.forEach((p, k) => {
      if (p < 0) return;
      let meilleur = 0;
      for (let c = 1; c < nb; c++) if (donnees[p * nb + c] > donnees[p * nb + meilleur]) meilleur = c;
      etiquettes[i + k] = id2label[meilleur] || "O";
    });
    i = j;
  }
  // Regroupement des mots consécutifs de même type (séparés par des espaces, ou par « & » / « - »)
  const out = [];
  let cour = null;
  mots.forEach((m, k) => {
    const brut = etiquettes[k], type = typeEtiquette(brut);
    const entre = texte.slice(cour ? cour.fin : 0, m.debut);
    if (type && cour && cour.type === type && !String(brut).startsWith("B-") && /^(?:[  ]+|[  ]?[&\-][  ]?)$/.test(entre)) {
      cour.fin = m.fin;
      return;
    }
    if (cour) out.push([cour.debut, cour.fin, cour.type]);
    cour = type ? { debut: m.debut, fin: m.fin, type } : null;
  });
  if (cour) out.push([cour.debut, cour.fin, cour.type]);
  return out;
}

module.exports = { candidatsModele, typeEtiquette };
