// Panneau latéral : réponses de l'IA avec les vrais noms (gardées en mémoire seulement, jamais renvoyées au site)
"use strict";
const $ = id => document.getElementById(id);
const envoyer = msg => chrome.runtime.sendMessage(msg);

function carte(texte, meta) {
  const a = document.createElement("article");
  const m = document.createElement("div"); m.className = "meta";
  const s = document.createElement("span"); s.textContent = meta;
  const b = document.createElement("button"); b.textContent = "Copier";
  b.onclick = async () => { await navigator.clipboard.writeText(texte); b.textContent = "Copié"; setTimeout(() => { b.textContent = "Copier"; }, 1500); };
  m.append(s, b);
  const p = document.createElement("pre"); p.textContent = texte;
  a.append(m, p);
  return a;
}

async function afficher() {
  const { lectures = [] } = await chrome.storage.session.get("lectures");
  const liste = $("liste");
  liste.replaceChildren();
  if (!lectures.length) {
    const v = document.createElement("p"); v.className = "vide";
    v.textContent = "Les réponses de Claude ou ChatGPT contenant des marqueurs ([PERSONNE_1]…) s'afficheront ici avec les vrais noms.";
    liste.append(v);
  }
  for (const l of lectures) liste.append(carte(l.texte, `${l.site} — ${new Date(l.quand).toLocaleTimeString("fr-FR")}`));
}

async function etat() {
  const r = await envoyer({ type: "etat" });
  const e = $("etat");
  e.classList.toggle("erreur", !!r.erreur);
  e.textContent = r.erreur ? r.erreur
    : `Anonymiseur ${r.version} connecté — ${r.dossier ? `dossier courant : « ${r.dossier} »` : "aucun dossier courant (référence par défaut)"}.`;
}

$("presse-papiers").onclick = async () => {
  let texte = "";
  try { texte = await navigator.clipboard.readText(); } catch { /* refusé */ }
  if (!texte.trim()) return alert("Copiez d'abord la réponse de l'IA (Ctrl+C).");
  const r = await envoyer({ type: "reidentifier", texte });
  if (r.erreur) return alert(r.erreur);
  $("liste").prepend(carte(r.texte, `texte copié — ${r.remplacements} marqueur(s) remplacé(s)`));
};

chrome.storage.onChanged.addListener((changes, zone) => { if (zone === "session" && changes.lectures) afficher(); });
afficher();
etat();
