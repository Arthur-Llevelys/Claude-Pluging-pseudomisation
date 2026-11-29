// Appairage avec l'Anonymiseur local : un code à 6 chiffres, confirmé par l'utilisateur dans une fenêtre Windows
"use strict";
const $ = id => document.getElementById(id);
chrome.storage.local.get({ port: 8790, jeton: "" }).then(r => {
  $("port").value = r.port;
  if (r.jeton) { $("resultat").className = "ok"; $("resultat").textContent = "Extension déjà appairée. Vous pouvez recommencer si besoin."; }
});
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
  }
};
