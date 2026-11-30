// Réglages : moteur (intégré ou Anonymiseur du poste), aperçu avant collage, appairage avec l'Anonymiseur du poste
"use strict";
const $ = id => document.getElementById(id);

async function etat() {
  const r = await chrome.runtime.sendMessage({ type: "etat" });
  if (!r || r.erreur) { $("etat").className = "ko"; $("etat").textContent = (r && r.erreur) || "état indisponible"; return; }
  $("etat").className = "";
  if (r.mode === "integre") {
    const m = r.modele || {};
    $("etat").textContent = `Moteur intégré — modèle de noms : ${m.statut || "?"}${m.erreur ? ` (${m.erreur})` : ""} — ${r.entites || 0} donnée(s) dans la table.`;
  } else {
    $("etat").textContent = `Anonymiseur du poste ${r.version} connecté — ${r.dossier ? `dossier courant : « ${r.dossier} »` : "aucun dossier courant"}.`;
  }
}

async function afficher() {
  const r = await chrome.storage.local.get({ port: 8790, jeton: "", mode: "", apercu: "detection" });
  const mode = r.mode || (r.jeton ? "poste" : "integre");
  for (const el of document.querySelectorAll("input[name=mode]")) el.checked = el.value === mode;
  for (const el of document.querySelectorAll("input[name=apercu]")) el.checked = el.value === r.apercu;
  $("bloc-poste").classList.toggle("cache", mode !== "poste");
  $("bloc-integre").classList.toggle("cache", mode !== "integre");
  $("port").value = r.port;
  if (r.jeton && !$("resultat").textContent) { $("resultat").className = "ok"; $("resultat").textContent = "Extension déjà appairée. Vous pouvez recommencer si besoin."; }
  etat();
}
for (const el of document.querySelectorAll("input[name=mode]")) el.onchange = async () => { await chrome.storage.local.set({ mode: el.value }); afficher(); };
for (const el of document.querySelectorAll("input[name=apercu]")) el.onchange = () => chrome.storage.local.set({ apercu: el.value });

$("appairer").onclick = async () => {
  const octets = crypto.getRandomValues(new Uint32Array(1));
  const code = String(100000 + (octets[0] % 900000));
  $("code").textContent = code;
  $("resultat").className = "";
  $("resultat").textContent = "Répondez à la fenêtre ouverte sur votre bureau Windows (elle peut être derrière le navigateur)…";
  $("appairer").disabled = true;
  try {
    const r = await chrome.runtime.sendMessage({ type: "appairer", code, port: $("port").value });
    $("resultat").className = r.ok ? "ok" : "ko";
    $("resultat").textContent = r.ok ? "Appairage réussi. Ouvrez claude.ai ou chatgpt.com : vos collages et envois sont désormais pseudonymisés."
      : "Échec : " + (r.erreur || "inconnu");
  } finally {
    $("appairer").disabled = false;
    $("code").textContent = "";
    afficher();
  }
};
$("effacer").onclick = async () => {
  if (!confirm("Effacer la table de correspondance du navigateur ? Les marqueurs déjà envoyés ne pourront plus être remplacés par les vrais noms.")) return;
  const r = await chrome.runtime.sendMessage({ type: "effacer-table" });
  $("resultat-effacer").className = r.ok ? "ok" : "ko";
  $("resultat-effacer").textContent = r.ok ? "Table effacée." : "Échec : " + (r.erreur || "inconnu");
  etat();
};
afficher();
