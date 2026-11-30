// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
// Service de l'extension : choisit le moteur et tient l'aperçu.
//  - moteur « intégré » (par défaut) : règles + modèle de noms exécutés dans l'extension (document hors écran moteur.html),
//    sans rien installer ;
//  - moteur « du poste » : l'Anonymiseur local (Claude Desktop ou service), appairé, à l'adresse http://127.0.0.1:<port>.
// Les vraies valeurs ne sont gardées qu'en mémoire (chrome.storage.session) et ne retournent jamais vers la page du site.
import { segmentsMasques, texteFinal } from "./moteur/anonymiseur.js";

// --------------------------------------------------------------------- interrupteur, badge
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
  const r = await chrome.storage.local.get({ port: 8790, jeton: "", mode: "", apercu: "detection" });
  // Sans choix explicite : moteur du poste si l'extension a déjà été appairée (versions 1.11 et 1.12), sinon moteur intégré
  return { port: parseInt(r.port, 10) || 8790, jeton: r.jeton || "", mode: r.mode || (r.jeton ? "poste" : "integre"), apercu: r.apercu };
}

// --------------------------------------------------------------------- moteur du poste (Anonymiseur local appairé)
async function appeler(chemin, corps, sansJeton = false) {
  const { port, jeton } = await reglages();
  if (!sansJeton && !jeton) return { erreur: "Extension non appairée : ouvrez ses options et cliquez sur « Appairer », ou choisissez le moteur intégré." };
  let rep;
  try {
    rep = await fetch(`http://127.0.0.1:${port}/navigateur/${chemin}`, {
      method: "POST",
      headers: Object.assign({ "Content-Type": "application/json" }, sansJeton ? {} : { Authorization: `Bearer ${jeton}` }),
      body: JSON.stringify(corps || {}),
    });
  } catch {
    return { erreur: "L'Anonymiseur du poste ne répond pas : ouvrez Claude Desktop, ou choisissez le moteur intégré dans les options de l'extension." };
  }
  let d = {};
  try { d = await rep.json(); } catch { /* corps vide */ }
  if (!rep.ok) return { erreur: d.erreur || `Erreur ${rep.status}` };
  return d;
}

// --------------------------------------------------------------------- moteur intégré (document hors écran)
let creation = null;
async function assurerMoteur() {
  const existants = await chrome.runtime.getContexts({ contextTypes: ["OFFSCREEN_DOCUMENT"] });
  if (existants.length) return;
  if (!creation) {
    creation = chrome.offscreen.createDocument({
      url: "moteur.html", reasons: ["WORKERS"],
      justification: "Détection locale des données personnelles (modèle exécuté en WebAssembly) avant l'envoi à claude.ai ou ChatGPT.",
    }).catch(e => { if (!/single offscreen/i.test(e.message)) throw e; }).finally(() => { creation = null; });
  }
  await creation;
}
async function moteurIntegre(action, donnees = {}) {
  await assurerMoteur();
  for (let essai = 0; essai < 40; essai++) {
    try {
      const r = await chrome.runtime.sendMessage(Object.assign({ cible: "moteur", action }, donnees));
      if (r !== undefined) return r;
    } catch { /* moteur pas encore prêt */ }
    await new Promise(ok => setTimeout(ok, 150));
  }
  return { erreur: "Le moteur intégré ne répond pas : rechargez l'extension." };
}

// --------------------------------------------------------------------- opérations communes aux deux moteurs
async function pseudonymiser(texte, site, termes = []) {
  const { mode } = await reglages();
  if (mode === "integre") return moteurIntegre("pseudonymiser", { texte, termes });
  const r = await appeler("pseudonymiser", { texte, site, termes });
  if (!r.erreur) {
    const valeurs = {};
    for (const c of r.correspondances || []) valeurs[c.marqueur] = c.valeur;
    r.segments = segmentsMasques(texte, String(r.texte || ""), valeurs);
  }
  return r;
}
async function reidentifier(texte) {
  const { mode } = await reglages();
  return mode === "integre" ? moteurIntegre("reidentifier", { texte }) : appeler("reidentifier", { texte });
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

// --------------------------------------------------------------------- aperçu avant collage
// L'aperçu s'affiche dans un cadre de l'extension (apercu.html) posé sur la page : le site ne peut pas en lire le contenu.
async function lireApercus() { return (await chrome.storage.session.get("apercus")).apercus || {}; }
async function ecrireApercu(id, a) {
  const tous = await lireApercus();
  if (a) tous[id] = a; else delete tous[id];
  for (const [k, v] of Object.entries(tous)) if (Date.now() - v.quand > 3600000) delete tous[k];
  await chrome.storage.session.set({ apercus: tous });
}
function contenuApercu(texte, r) {
  const types = new Map((r.correspondances || []).map(c => [c.marqueur, c.type]));
  return {
    original: texte,
    segments: r.segments.map(s => ({ debut: s.debut, fin: s.fin, marqueur: s.marqueur, type: s.type || types.get(s.marqueur) || "" })),
    correspondances: r.correspondances || [], avertissements: r.avertissements || [], remplacements: r.remplacements || 0,
  };
}

chrome.runtime.onMessage.addListener((msg, expediteur, repondre) => {
  if (!msg || msg.cible) return false; // messages destinés au moteur intégré
  (async () => {
    // Les demandes de pseudonymisation viennent des pages claude.ai / chatgpt.com ; le reste, des pages de l'extension
    // (options, panneau, aperçu), reconnues à leur adresse
    const depuisExtension = expediteur.id === chrome.runtime.id && String(expediteur.url || "").startsWith(chrome.runtime.getURL(""));
    const depuisSite = expediteur.id === chrome.runtime.id && !!expediteur.tab && !depuisExtension;
    switch (msg.type) {
      case "pseudonymiser": {
        if (!depuisSite) return { erreur: "refusé" };
        const texte = String(msg.texte || ""), site = String(msg.site || "").slice(0, 60);
        const r = await pseudonymiser(texte, site);
        if (r.erreur) return { erreur: r.erreur };
        const { apercu } = await reglages();
        const montrer = msg.action === "collage" && Array.isArray(r.segments) &&
          (apercu === "toujours" || (apercu !== "jamais" && r.remplacements > 0));
        if (montrer) {
          const id = crypto.randomUUID();
          await ecrireApercu(id, Object.assign(contenuApercu(texte, r), { tabId: expediteur.tab.id, frameId: expediteur.frameId || 0, site,
            termes: [], quand: Date.now() }));
          return { apercu: id, remplacements: r.remplacements };
        }
        if (r.remplacements) {
          await memoriserHistorique({ quand: Date.now(), site, action: msg.action || "", remplacements: r.remplacements,
            dossier: r.dossier || null, correspondances: r.correspondances || [] });
        }
        // Vraies valeurs, positions et nom du dossier ne retournent jamais vers la page
        return { texte: r.texte, remplacements: r.remplacements || 0, avertissements: r.avertissements || [] };
      }
      case "precharger": // à l'ouverture de claude.ai / chatgpt.com : le modèle de noms se charge à l'avance
        if ((await reglages()).mode === "integre") moteurIntegre("etat").catch(() => {});
        return { ok: true };
      case "reponse": { // réponse de l'IA vue dans la page : ré-identifiée pour le panneau, jamais renvoyée à la page
        if (!depuisSite) return { erreur: "refusé" };
        const r = await reidentifier(String(msg.texte || ""));
        if (!r.erreur && r.remplacements) await memoriserLecture(r.texte, msg.site || "");
        return { ok: !r.erreur };
      }

      // --- pages de l'extension uniquement
      case "apercu-lire":
      case "apercu-ajouter":
      case "apercu-valider":
      case "apercu-annuler": {
        if (!depuisExtension) return { erreur: "refusé" };
        const a = (await lireApercus())[msg.id];
        if (!a) return { erreur: "aperçu expiré : recollez le texte" };
        if (msg.type === "apercu-lire") return { original: a.original, segments: a.segments, correspondances: a.correspondances,
          avertissements: a.avertissements, site: a.site };
        if (msg.type === "apercu-ajouter") {
          const valeur = String(msg.valeur || "").replace(/\s+/g, " ").trim();
          const type = ["PERSONNE", "SOCIETE", "ADRESSE", "AUTRE"].includes(msg.typeEntite) ? msg.typeEntite : "AUTRE";
          if (valeur.length < 2 || valeur.length > 300) return { erreur: "sélection trop courte ou trop longue" };
          const termes = a.termes.concat(`${type}: ${valeur}`);
          const r = await pseudonymiser(a.original, a.site, termes);
          if (r.erreur) return { erreur: r.erreur };
          if (!Array.isArray(r.segments)) return { erreur: "aperçu impossible pour ce texte" };
          await ecrireApercu(msg.id, Object.assign(a, contenuApercu(a.original, r), { termes }));
          return { ok: true };
        }
        await ecrireApercu(msg.id, null);
        if (msg.type === "apercu-annuler") {
          await chrome.tabs.sendMessage(a.tabId, { type: "apercu-fermer", id: msg.id }, { frameId: a.frameId }).catch(() => {});
          return { ok: true };
        }
        const decoches = (Array.isArray(msg.decoches) ? msg.decoches : []).map(String);
        const texte = texteFinal(a.original, a.segments, decoches);
        const gardees = a.correspondances.filter(c => !decoches.includes(c.marqueur));
        const remplacements = a.segments.filter(s => !decoches.includes(s.marqueur)).length;
        if (remplacements) await memoriserHistorique({ quand: Date.now(), site: a.site, action: "collage", remplacements, dossier: null, correspondances: gardees });
        await chrome.tabs.sendMessage(a.tabId, { type: "apercu-inserer", id: msg.id, texte, remplacements }, { frameId: a.frameId }).catch(() => {});
        return { ok: true };
      }
      case "reidentifier":
        if (!depuisExtension) return { erreur: "refusé" };
        return reidentifier(String(msg.texte || ""));
      case "etat": {
        if (!depuisExtension) return { erreur: "refusé" };
        const { mode } = await reglages();
        if (mode === "integre") return Object.assign({ mode }, await moteurIntegre("etat"));
        return Object.assign({ mode }, await appeler("etat", {}));
      }
      case "effacer-table":
        if (!depuisExtension) return { erreur: "refusé" };
        return moteurIntegre("effacer");
      case "appairer": {
        if (!depuisExtension) return { erreur: "refusé" };
        if (msg.port) await chrome.storage.local.set({ port: parseInt(msg.port, 10) || 8790 });
        const r = await appeler("appairer", { code: msg.code }, true);
        if (r.jeton) { await chrome.storage.local.set({ jeton: r.jeton, mode: "poste" }); return { ok: true }; }
        return r;
      }
      default:
        return { erreur: "demande inconnue" };
    }
  })().then(repondre, e => repondre({ erreur: e.message }));
  return true;
});
