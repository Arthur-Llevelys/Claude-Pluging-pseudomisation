// Panneau latéral : interrupteur, réponses de l'IA avec les vrais noms, historique des données masquées.
// Tout est gardé en mémoire seulement (chrome.storage.session) et n'est jamais renvoyé au site.
"use strict";
const $ = id => document.getElementById(id);
const envoyer = msg => chrome.runtime.sendMessage(msg);
const heure = q => new Date(q).toLocaleTimeString("fr-FR");

function boutonCopier(texte) {
  const b = document.createElement("button"); b.className = "b"; b.textContent = "Copier";
  b.onclick = async () => { await navigator.clipboard.writeText(texte); b.textContent = "Copié"; setTimeout(() => { b.textContent = "Copier"; }, 1500); };
  return b;
}
function carte(texte, meta) {
  const a = document.createElement("article");
  const m = document.createElement("div"); m.className = "meta";
  const s = document.createElement("span"); s.textContent = meta;
  m.append(s, boutonCopier(texte));
  const p = document.createElement("pre"); p.textContent = texte;
  a.append(m, p);
  return a;
}
function vide(texte) { const v = document.createElement("p"); v.className = "vide"; v.textContent = texte; return v; }

// --- Interrupteur -------------------------------------------------------------------------------------------------
async function afficherInterrupteur() {
  const { actif = true } = await chrome.storage.local.get("actif");
  $("interrupteur").checked = actif;
  $("libelle-interrupteur").textContent = actif ? "Activée" : "DÉSACTIVÉE";
  $("entete").classList.toggle("arret", !actif);
  $("sous-titre").textContent = actif ? "Affiché sur ce poste seulement : rien n'est renvoyé au site ni à l'IA."
    : "Protection désactivée : ce que vous collez ou envoyez sur claude.ai et chatgpt.com part en clair.";
}
$("interrupteur").onchange = async () => {
  const actif = $("interrupteur").checked;
  if (!actif && !confirm("Désactiver la protection ? Vos collages et envois sur claude.ai et chatgpt.com partiront en clair.")) {
    $("interrupteur").checked = true; return;
  }
  await chrome.storage.local.set({ actif });
};

// --- Onglets --------------------------------------------------------------------------------------------------------
function onglet(nom) {
  $("onglet-lectures").classList.toggle("actif", nom === "lectures");
  $("onglet-historique").classList.toggle("actif", nom === "historique");
  $("vue-lectures").classList.toggle("cache", nom !== "lectures");
  $("vue-historique").classList.toggle("cache", nom !== "historique");
}
$("onglet-lectures").onclick = () => onglet("lectures");
$("onglet-historique").onclick = () => onglet("historique");

// --- Réponses en clair -----------------------------------------------------------------------------------------------
async function afficherLectures() {
  const { lectures = [] } = await chrome.storage.session.get("lectures");
  const liste = $("liste");
  liste.replaceChildren();
  if (!lectures.length) liste.append(vide("Les réponses de Claude ou ChatGPT contenant des marqueurs ([PERSONNE_1]…) s'afficheront ici avec les vrais noms."));
  for (const l of lectures) liste.append(carte(l.texte, `${l.site} — ${heure(l.quand)}`));
}
$("presse-papiers").onclick = async () => {
  let texte = "";
  try { texte = await navigator.clipboard.readText(); } catch { /* refusé */ }
  if (!texte.trim()) return alert("Copiez d'abord la réponse de l'IA (Ctrl+C).");
  const r = await envoyer({ type: "reidentifier", texte });
  if (r.erreur) return alert(r.erreur);
  $("liste").prepend(carte(r.texte, `texte copié — ${r.remplacements} marqueur(s) remplacé(s)`));
};

// --- Historique des données masquées ------------------------------------------------------------------------------
async function afficherHistorique() {
  const { historique = [] } = await chrome.storage.session.get("historique");
  const zone = $("historique");
  zone.replaceChildren();
  if (!historique.length) zone.append(vide("Chaque collage ou envoi pseudonymisé s'affichera ici, avec les données masquées."));
  for (const h of historique) {
    const a = document.createElement("article");
    const m = document.createElement("div"); m.className = "meta";
    const s = document.createElement("span");
    s.textContent = `${heure(h.quand)} — ${h.site} — ${h.action === "envoi" ? "envoi" : "collage"} — ${h.remplacements} donnée(s) masquée(s)` +
      (h.dossier ? ` — dossier « ${h.dossier} »` : "");
    m.append(s);
    a.append(m);
    if ((h.correspondances || []).length) {
      const t = document.createElement("table");
      for (const c of h.correspondances) {
        const tr = document.createElement("tr");
        const td1 = document.createElement("td"); td1.className = "m"; td1.textContent = c.marqueur;
        const td2 = document.createElement("td"); td2.textContent = "→ " + (c.valeur || "?");
        tr.append(td1, td2); t.append(tr);
      }
      a.append(t);
    }
    zone.append(a);
  }
}
$("effacer").onclick = async () => { await chrome.storage.session.set({ historique: [] }); };

// --- État de la connexion -----------------------------------------------------------------------------------------
async function etat() {
  const r = await envoyer({ type: "etat" });
  const e = $("etat");
  e.classList.toggle("erreur", !!r.erreur);
  if (r.erreur) e.textContent = r.erreur;
  else if (r.mode === "integre") {
    const m = r.modele || {};
    e.textContent = `Moteur intégré à l'extension — modèle de noms : ${m.statut || "?"}${m.statut === "indisponible" ? " (règles seules)" : ""}.`;
    e.classList.toggle("erreur", m.statut === "indisponible");
  } else e.textContent = `Anonymiseur du poste ${r.version} connecté — ${r.dossier ? `dossier courant : « ${r.dossier} »` : "aucun dossier courant (référence par défaut)"}.`;
}

chrome.storage.onChanged.addListener((ch, zone) => {
  if (zone === "session" && ch.lectures) afficherLectures();
  if (zone === "session" && ch.historique) afficherHistorique();
  if (zone === "local" && ch.actif) afficherInterrupteur();
});
afficherInterrupteur();
afficherLectures();
afficherHistorique();
etat();
setInterval(etat, 30000);
