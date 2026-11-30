// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
// Script de page pour claude.ai et chatgpt.com :
//  - collage (Ctrl+V, clic droit) dans la zone de saisie : le texte est pseudonymisé avant d'entrer ; s'il contient des
//    données, un aperçu (cadre de l'extension, illisible par le site) montre ce qui sera masqué avant l'insertion ;
//  - envoi (Entrée, bouton d'envoi) : ce qui a été tapé est pseudonymisé avant de partir ;
//  - fichiers joints (glisser, coller, trombone) : bloqués, sauf les copies « (pseudonymisé) » créées par l'Anonymiseur ;
//  - réponses de l'IA : transmises au panneau de l'extension, qui les affiche avec les vrais noms. Les vrais noms ne sont
//    jamais réinjectés dans la page (le site pourrait les lire) ;
//  - si l'Anonymiseur local ne répond pas, rien ne part (blocage plutôt que fuite).
(() => {
  "use strict";
  const SITE = location.hostname;
  const RE_MARQUEUR = /\[[A-Z][A-Z_]*_\d+\]/;
  const SELECTEUR_ZONE = '#prompt-textarea, div.ProseMirror[contenteditable="true"], [contenteditable="true"][role="textbox"], textarea';
  const SELECTEUR_ENVOI = 'button[data-testid="send-button"], #composer-submit-button, button[aria-label="Send message"], ' +
    'button[aria-label="Send Message"], button[aria-label="Envoyer le message"], button[aria-label="Envoyer"], button[aria-label="Send"]';
  const SELECTEUR_REPONSES = '[data-message-author-role="assistant"], .font-claude-response, .font-claude-message, [data-testid="assistant-message"]';
  let collageInterne = false;
  // Interrupteur : à l'arrêt, plus aucune interception (badge « OFF » sur l'icône, rappel sur la page)
  let actif = true;
  chrome.storage.local.get({ actif: true }).then(r => { actif = r.actif !== false; if (!actif) setTimeout(() => avertir("protection DÉSACTIVÉE : vos collages et envois partent en clair.", true), 1500); });
  chrome.storage.onChanged.addListener((ch, zone) => {
    if (zone !== "local" || !ch.actif) return;
    actif = ch.actif.newValue !== false;
    avertir(actif ? "protection réactivée." : "protection DÉSACTIVÉE : vos collages et envois partent en clair.", !actif);
  });
  let passage = null;
  let enCours = false;

  const envoyer = msg => new Promise(ok => {
    try { chrome.runtime.sendMessage(msg, r => ok(chrome.runtime.lastError ? { erreur: "extension rechargée : actualisez la page" } : (r || {}))); }
    catch { ok({ erreur: "extension rechargée : actualisez la page" }); }
  });
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const bloquer = e => { e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation(); };
  const zoneDe = el => (el && el.closest ? el.closest('[contenteditable="true"], textarea') : null);
  const zonePrincipale = () => document.querySelector(SELECTEUR_ZONE);
  const texteZone = z => (z.tagName === "TEXTAREA" ? z.value : z.innerText) || "";
  const pseudonymise = f => /\(pseudonymisé\)/i.test(f.name || "");

  // --- Bulle d'information (aucune donnée réelle n'y figure : seulement des nombres) -------------------------------
  let hote = null, bulle = null, minuterie = null;
  function avertir(texte, alerte = false) {
    if (!hote) {
      hote = document.createElement("div");
      const ombre = hote.attachShadow({ mode: "closed" });
      bulle = document.createElement("div");
      bulle.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:2147483647;max-width:380px;padding:10px 14px;border-radius:10px;" +
        "font:13px/1.4 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.25);color:#fff;display:none";
      ombre.appendChild(bulle);
      document.documentElement.appendChild(hote);
    }
    bulle.textContent = "🛡 Anonymiseur : " + texte;
    bulle.style.background = alerte ? "#b3261e" : "#1f5132";
    bulle.style.display = "block";
    clearTimeout(minuterie);
    minuterie = setTimeout(() => { bulle.style.display = "none"; }, alerte ? 9000 : 5000);
  }

  // --- Insertion d'un texte dans la zone de saisie (éditeur ProseMirror ou zone de texte) ---------------------------
  function selectionnerTout(z) {
    z.focus();
    if (z.tagName === "TEXTAREA") { z.select(); return; }
    const r = document.createRange(); r.selectNodeContents(z);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  function inserer(z, texte) {
    z.focus();
    if (z.tagName === "TEXTAREA") {
      z.setRangeText(texte, z.selectionStart, z.selectionEnd, "end");
      z.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    const dt = new DataTransfer();
    dt.setData("text/plain", texte);
    const ev = new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true });
    collageInterne = true;
    try { z.dispatchEvent(ev); } finally { collageInterne = false; }
    if (!ev.defaultPrevented) document.execCommand("insertText", false, texte);
  }

  // --- Collage --------------------------------------------------------------------------------------------------
  window.addEventListener("paste", async e => {
    if (collageInterne || !actif) return;
    const z = zoneDe(e.target);
    const dt = e.clipboardData;
    if (!dt) return;
    const fichiers = Array.from(dt.files || []);
    const texte = dt.getData("text/plain");
    if (fichiers.length && !texte) {
      if (fichiers.every(pseudonymise)) return;
      bloquer(e);
      return avertir("fichier non joint. Clic droit sur le fichier → Envoyer vers → « Anonymiseur - copie pseudonymisée », puis joignez la copie.", true);
    }
    if (!z || !texte) return;
    bloquer(e);
    if (texte.length > 1500) avertir("analyse du texte collé en cours…");
    const r = await envoyer({ type: "pseudonymiser", texte, site: SITE, action: "collage" });
    if (bulle) bulle.style.display = "none";
    if (r.erreur) return avertir("collage annulé — " + r.erreur, true);
    if (r.apercu) return ouvrirApercu(r.apercu, z);
    inserer(z, r.texte);
    if (r.remplacements) avertir(`${r.remplacements} donnée(s) masquée(s) avant collage.`);
  }, true);

  // --- Aperçu : cadre de l'extension posé sur la page (son contenu n'est pas lisible par le site) -------------------
  const apercus = new Map();
  function ouvrirApercu(id, z) {
    fermerApercu();
    const hoteA = document.createElement("div");
    const ombre = hoteA.attachShadow({ mode: "closed" });
    const fond = document.createElement("div");
    fond.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center";
    const cadre = document.createElement("iframe");
    cadre.src = chrome.runtime.getURL("apercu.html") + "#" + id;
    cadre.style.cssText = "width:min(820px,94vw);height:min(640px,88vh);border:0;border-radius:12px;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.35)";
    cadre.allow = "clipboard-write";
    fond.appendChild(cadre);
    ombre.appendChild(fond);
    document.documentElement.appendChild(hoteA);
    apercus.set(id, { z, hote: hoteA });
  }
  function fermerApercu(id = null) {
    for (const [k, a] of apercus) {
      if (id !== null && k !== id) continue;
      a.hote.remove();
      apercus.delete(k);
    }
  }
  chrome.runtime.onMessage.addListener((msg, expediteur) => {
    if (expediteur.id !== chrome.runtime.id || expediteur.tab || !msg || !apercus.has(msg.id)) return;
    const { z } = apercus.get(msg.id);
    fermerApercu(msg.id);
    if (msg.type === "apercu-inserer") {
      inserer(z, String(msg.texte || ""));
      avertir(msg.remplacements ? `${msg.remplacements} donnée(s) masquée(s) avant collage.` : "texte collé sans masquage (tout a été décoché).", !msg.remplacements);
    } else if (msg.type === "apercu-fermer") {
      avertir("collage annulé.");
    }
  });

  // --- Glisser-déposer et trombone : fichiers bloqués sauf copies pseudonymisées ------------------------------------
  window.addEventListener("drop", e => {
    if (!actif) return;
    const fichiers = Array.from((e.dataTransfer && e.dataTransfer.files) || []);
    if (fichiers.length && !fichiers.every(pseudonymise)) {
      bloquer(e);
      avertir("fichier non joint : seules les copies « (pseudonymisé) » créées par l'Anonymiseur peuvent être déposées.", true);
    } else if (!fichiers.length && zoneDe(e.target) && e.dataTransfer && e.dataTransfer.getData("text/plain")) {
      bloquer(e);
      avertir("texte non déposé : copiez-le puis collez-le (Ctrl+V), il sera pseudonymisé.", true);
    }
  }, true);
  window.addEventListener("change", e => {
    const t = e.target;
    if (!actif || !(t instanceof HTMLInputElement) || t.type !== "file") return;
    const fichiers = Array.from(t.files || []);
    if (fichiers.length && !fichiers.every(pseudonymise)) {
      bloquer(e);
      t.value = "";
      avertir("fichier non joint : choisissez la copie « (pseudonymisé) » créée par clic droit → Envoyer vers → Anonymiseur.", true);
    }
  }, true);

  // --- Envoi : ce qui a été tapé est pseudonymisé avant de partir ---------------------------------------------------
  async function avantEnvoi(e, z, relancer) {
    const texte = texteZone(z).trim();
    if (!texte) return;
    if (passage !== null && texte === passage) { passage = null; return; }
    bloquer(e);
    if (enCours) return;
    enCours = true;
    try {
      const r = await envoyer({ type: "pseudonymiser", texte, site: SITE, action: "envoi" });
      if (r.erreur) return avertir("envoi bloqué — " + r.erreur, true);
      if (r.remplacements) {
        selectionnerTout(z);
        inserer(z, r.texte);
        avertir(`${r.remplacements} donnée(s) masquée(s) avant envoi.`);
        await pause(200);
      }
      passage = texteZone(z).trim();
      relancer();
      setTimeout(() => { passage = null; }, 3000);
    } finally { enCours = false; }
  }
  window.addEventListener("keydown", e => {
    if (!actif || e.key !== "Enter" || e.shiftKey || e.isComposing || e.altKey) return;
    const z = zoneDe(e.target);
    if (!z || !z.matches(SELECTEUR_ZONE)) return;
    avantEnvoi(e, z, () => {
      const b = document.querySelector(SELECTEUR_ENVOI);
      if (b && !b.disabled) b.click();
      else z.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true }));
    });
  }, true);
  window.addEventListener("click", e => {
    const b = e.target && e.target.closest ? e.target.closest(SELECTEUR_ENVOI) : null;
    if (!b || !actif) return;
    const z = zonePrincipale();
    if (z) avantEnvoi(e, z, () => b.click());
  }, true);

  // --- Réponses de l'IA : vers le panneau de lecture en clair --------------------------------------------------------
  const dejaVues = new Set();
  let attente = null;
  function examinerReponses() {
    const reponses = Array.from(document.querySelectorAll(SELECTEUR_REPONSES)).slice(-3);
    if (!actif) return;
    for (const el of reponses) {
      const texte = (el.innerText || "").trim();
      if (!texte || !RE_MARQUEUR.test(texte) || dejaVues.has(texte)) continue;
      dejaVues.add(texte);
      envoyer({ type: "reponse", texte, site: SITE });
    }
  }
  const observateur = new MutationObserver(() => { clearTimeout(attente); attente = setTimeout(examinerReponses, 2000); });
  const demarrer = () => observateur.observe(document.body, { childList: true, subtree: true, characterData: true });
  if (document.body) demarrer(); else document.addEventListener("DOMContentLoaded", demarrer);
  // Le modèle de reconnaissance des noms se charge dès l'ouverture du site, pour que le premier collage soit rapide
  setTimeout(() => { if (actif) envoyer({ type: "precharger" }); }, 1000);
})();
