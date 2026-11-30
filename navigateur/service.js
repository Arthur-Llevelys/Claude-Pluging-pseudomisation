// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
// Service de l'extension : seul à parler à l'Anonymiseur local (http://127.0.0.1:<port>), avec le jeton d'appairage.
// Les textes en clair ré-identifiés ne sont gardés qu'en mémoire (chrome.storage.session), jamais sur disque.
"use strict";

// Interrupteur marche / arrêt : badge rouge « OFF » sur l'icône tant que la protection est désactivée
async function majBadge() {
  const { actif = true } = await chrome.storage.local.get("actif");
  await chrome.action.setBadgeText({ text: actif ? "" : "OFF" });
  await chrome.action.setBadgeBackgroundColor({ color: "#b3261e" });
  await chrome.action.setTitle({ title: actif ? "Anonymiseur : protection active — lecture en clair" : "Anonymiseur : PROTECTION DÉSACTIVÉE" });
}
function initialiser() {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
  chrome.storage.session.setAccessLevel({ accessLevel: "TRUSTED_CONTEXTS" }).catch(() => {});
  majBadge().catch(() => {});
}
chrome.runtime.onInstalled.addListener(initialiser);
chrome.runtime.onStartup.addListener(initialiser);
chrome.storage.onChanged.addListener((ch, zone) => { if (zone === "local" && ch.actif) majBadge().catch(() => {}); });

async function reglages() {
  const r = await chrome.storage.local.get({ port: 8790, jeton: "" });
  return { port: parseInt(r.port, 10) || 8790, jeton: r.jeton || "" };
}

async function appeler(chemin, corps, sansJeton = false) {
  const { port, jeton } = await reglages();
  if (!sansJeton && !jeton) return { erreur: "Extension non appairée : ouvrez ses options et cliquez sur « Appairer »." };
  let rep;
  try {
    rep = await fetch(`http://127.0.0.1:${port}/navigateur/${chemin}`, {
      method: "POST",
      headers: Object.assign({ "Content-Type": "application/json" }, sansJeton ? {} : { Authorization: `Bearer ${jeton}` }),
      body: JSON.stringify(corps || {}),
    });
  } catch {
    return { erreur: "L'Anonymiseur local ne répond pas : ouvrez Claude Desktop (extension Anonymiseur 1.12 ou plus), ou lancez installer-pour-navigateur.cmd." };
  }
  let d = {};
  try { d = await rep.json(); } catch { /* corps vide */ }
  if (!rep.ok) return { erreur: d.erreur || `Erreur ${rep.status}` };
  return d;
}

// Historique des données masquées : en mémoire seulement (effacé à la fermeture du navigateur), 50 entrées au plus
async function memoriserHistorique(entree) {
  const { historique = [] } = await chrome.storage.session.get("historique");
  historique.unshift(entree);
  await chrome.storage.session.set({ historique: historique.slice(0, 50) });
}

async function memoriserLecture(texte, site) {
  const { lectures = [] } = await chrome.storage.session.get("lectures");
  if (lectures.length && lectures[0].texte === texte) return;
  lectures.unshift({ texte, site, quand: Date.now() });
  await chrome.storage.session.set({ lectures: lectures.slice(0, 20) });
}

chrome.runtime.onMessage.addListener((msg, expediteur, repondre) => {
  (async () => {
    // Les demandes de pseudonymisation viennent des pages claude.ai / chatgpt.com ; le reste, des pages de l'extension
    // (la page d'options s'ouvre dans un onglet : on reconnaît les pages de l'extension à leur adresse, pas à l'absence d'onglet)
    const depuisExtension = expediteur.id === chrome.runtime.id && String(expediteur.url || "").startsWith(chrome.runtime.getURL(""));
    switch (msg && msg.type) {
      case "pseudonymiser": {
        const r = await appeler("pseudonymiser", { texte: String(msg.texte || ""), site: msg.site || "" });
        if (!r.erreur && r.remplacements) {
          await memoriserHistorique({ quand: Date.now(), site: msg.site || "", action: msg.action || "", remplacements: r.remplacements,
            dossier: r.dossier || null, correspondances: r.correspondances || [] });
        }
        delete r.correspondances; delete r.dossier; // vraies valeurs et nom du dossier ne retournent jamais vers la page
        return r;
      }
      case "reponse": { // réponse de l'IA vue dans la page : ré-identifiée pour le panneau, jamais renvoyée à la page
        const r = await appeler("reidentifier", { texte: String(msg.texte || "") });
        if (!r.erreur && r.remplacements) await memoriserLecture(r.texte, msg.site || "");
        return { ok: !r.erreur };
      }
      case "reidentifier":
        if (!depuisExtension) return { erreur: "refusé" };
        return appeler("reidentifier", { texte: String(msg.texte || "") });
      case "etat":
        if (!depuisExtension) return { erreur: "refusé" };
        return appeler("etat", {});
      case "appairer": {
        if (!depuisExtension) return { erreur: "refusé" };
        if (msg.port) await chrome.storage.local.set({ port: parseInt(msg.port, 10) || 8790 });
        const r = await appeler("appairer", { code: msg.code }, true);
        if (r.jeton) { await chrome.storage.local.set({ jeton: r.jeton }); return { ok: true }; }
        return r;
      }
      default:
        return { erreur: "demande inconnue" };
    }
  })().then(repondre, e => repondre({ erreur: e.message }));
  return true;
});
