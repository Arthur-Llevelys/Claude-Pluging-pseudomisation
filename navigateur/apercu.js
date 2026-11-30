// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
// Aperçu avant collage : montre, sur le poste seulement, chaque donnée qui sera masquée. Un clic sur une donnée (ou sur
// sa pastille) la laisse en clair ; une sélection peut être masquée en plus. Ce cadre appartient à l'extension : la page
// du site qui l'affiche ne peut pas en lire le contenu.
"use strict";
const $ = id => document.getElementById(id);
const ID = location.hash.slice(1);
const NOMS = { PERSONNE: "personne", SOCIETE: "société", ADRESSE: "adresse", EMAIL: "e-mail", TELEPHONE: "téléphone", IBAN: "IBAN",
  SIRET: "SIRET", SIREN: "SIREN", NIR: "n° de sécurité sociale", DATE_NAISSANCE: "date de naissance", LIEU_NAISSANCE: "lieu de naissance",
  TVA: "n° de TVA", DATE: "date", AUTRE: "autre" };
const envoyer = msg => chrome.runtime.sendMessage(Object.assign({ id: ID }, msg));
const decoches = new Set();
let donnees = null, vueEnvoyee = false;

function texteFinal() {
  let out = "", pos = 0;
  for (const s of donnees.segments) {
    out += donnees.original.slice(pos, s.debut) + (decoches.has(s.marqueur) ? donnees.original.slice(s.debut, s.fin) : s.marqueur);
    pos = s.fin;
  }
  return out + donnees.original.slice(pos);
}

function basculer(marqueur) {
  if (decoches.has(marqueur)) decoches.delete(marqueur); else decoches.add(marqueur);
  afficher();
}

function afficher() {
  const { original, segments, correspondances, avertissements } = donnees;
  // Pastilles : une par marqueur
  const parMarqueur = new Map();
  for (const s of segments) {
    const x = parMarqueur.get(s.marqueur) || { type: s.type, n: 0, valeur: original.slice(s.debut, s.fin) };
    x.n++;
    parMarqueur.set(s.marqueur, x);
  }
  for (const c of correspondances) if (parMarqueur.has(c.marqueur) && c.valeur) parMarqueur.get(c.marqueur).valeur = c.valeur;
  const puces = $("puces");
  puces.replaceChildren();
  if (!parMarqueur.size) puces.append("Aucune donnée détectée dans ce texte.");
  for (const [m, x] of parMarqueur) {
    const l = document.createElement("label");
    l.className = "puce" + (decoches.has(m) ? " off" : "");
    l.title = `${m} — ${NOMS[x.type] || x.type}${x.n > 1 ? ` — ${x.n} occurrences` : ""}`;
    const c = document.createElement("input");
    c.type = "checkbox";
    c.checked = !decoches.has(m);
    c.onchange = () => basculer(m);
    l.append(c, `${x.valeur} → ${m}`);
    puces.append(l);
  }
  // Texte d'origine, données surlignées
  const zone = $("texte");
  zone.replaceChildren();
  let pos = 0;
  for (const s of segments) {
    zone.append(original.slice(pos, s.debut));
    const mk = document.createElement("mark");
    mk.className = decoches.has(s.marqueur) ? "off" : (s.type || "x");
    mk.title = decoches.has(s.marqueur) ? "Restera en clair — cliquez pour masquer" : `Sera remplacé par ${s.marqueur} — cliquez pour laisser en clair`;
    mk.append(original.slice(s.debut, s.fin));
    const p = document.createElement("small");
    p.textContent = s.marqueur;
    mk.append(p);
    mk.onclick = () => basculer(s.marqueur);
    zone.append(mk);
    pos = s.fin;
  }
  zone.append(original.slice(pos));
  $("envoye").textContent = texteFinal();
  const gardees = segments.filter(s => !decoches.has(s.marqueur)).length;
  $("resume").textContent = `${gardees} donnée(s) masquée(s) sur ${segments.length} repérée(s)` +
    (decoches.size ? ` — ${decoches.size} laissée(s) en clair à votre demande` : "") + ` — ${donnees.site}`;
  $("avert").textContent = (avertissements || []).join(" ");
  $("avert").classList.toggle("cache", !(avertissements || []).length);
}

async function charger() {
  const r = await envoyer({ type: "apercu-lire" });
  if (!r || r.erreur) { $("resume").textContent = (r && r.erreur) || "aperçu indisponible"; $("inserer").disabled = true; return; }
  donnees = r;
  for (const m of [...decoches]) if (!r.segments.some(s => s.marqueur === m)) decoches.delete(m);
  afficher();
}

$("ajouter").onclick = async () => {
  const valeur = String(getSelection() || "").replace(/\s+/g, " ").trim();
  $("message").className = "";
  if (valeur.length < 2) { $("message").className = "erreur"; $("message").textContent = "sélectionnez d'abord le mot dans le texte."; return; }
  $("ajouter").disabled = true;
  $("message").textContent = "…";
  const r = await envoyer({ type: "apercu-ajouter", valeur, typeEntite: $("type-ajout").value });
  $("ajouter").disabled = false;
  if (r.erreur) { $("message").className = "erreur"; $("message").textContent = r.erreur; return; }
  $("message").textContent = "masqué.";
  getSelection().removeAllRanges();
  await charger();
};
$("bascule").onclick = () => {
  vueEnvoyee = !vueEnvoyee;
  $("texte").classList.toggle("cache", vueEnvoyee);
  $("envoye").classList.toggle("cache", !vueEnvoyee);
  $("bascule").textContent = vueEnvoyee ? "Voir les données repérées" : "Voir le texte qui sera envoyé";
};
$("inserer").onclick = async () => {
  $("inserer").disabled = true;
  const r = await envoyer({ type: "apercu-valider", decoches: [...decoches] });
  if (r.erreur) { $("inserer").disabled = false; $("resume").textContent = r.erreur; }
};
const annuler = () => envoyer({ type: "apercu-annuler" });
$("annuler").onclick = annuler;
addEventListener("keydown", e => {
  if (e.key === "Escape") annuler();
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) $("inserer").click();
});
charger().then(() => $("inserer").focus());
