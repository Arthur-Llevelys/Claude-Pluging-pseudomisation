// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
// Moteur intégré à l'extension (document hors écran, invisible) : détection par règles + modèle CamemBERT-NER exécuté
// localement (transformers.js / onnxruntime en WebAssembly), table de correspondance chiffrée au repos.
// Aucun appel réseau : le modèle et les bibliothèques sont dans l'extension. Ne répond qu'au service de l'extension.
import { Moteur, Stockage, D, candidatsModele } from "./moteur/anonymiseur.js";
import { classeStockageMemoire } from "./moteur/stockage.js";

const DOSSIER = "navigateur";
const StockageMemoire = classeStockageMemoire(Stockage);

// ---------------------------------------------------------------- table chiffrée (IndexedDB de l'extension)
function base() {
  return new Promise((ok, ko) => {
    const r = indexedDB.open("anonymiseur", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("coffre");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error);
  });
}
async function lire(cle) {
  const db = await base();
  return new Promise((ok, ko) => { const r = db.transaction("coffre").objectStore("coffre").get(cle); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
}
async function ecrire(cle, valeur) {
  const db = await base();
  return new Promise((ok, ko) => { const t = db.transaction("coffre", "readwrite"); t.objectStore("coffre").put(valeur, cle); t.oncomplete = ok; t.onerror = () => ko(t.error); });
}
async function cleChiffrement() {
  let k = await lire("cle");
  if (!k) {
    // Clé AES-256 non exportable : utilisable par l'extension, jamais lisible en clair (ni par elle, ni par une page Web)
    k = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    await ecrire("cle", k);
  }
  return k;
}
async function chargerTables() {
  const bloc = await lire("table");
  if (!bloc) return {};
  const clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bloc.iv }, await cleChiffrement(), bloc.donnees);
  return JSON.parse(new TextDecoder().decode(clair));
}
let sauvegarde = Promise.resolve();
function sauvegarder() {
  sauvegarde = sauvegarde.then(async () => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const donnees = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await cleChiffrement(), new TextEncoder().encode(JSON.stringify(store.tables)));
    await ecrire("table", { iv, donnees });
  }).catch(e => console.error("table non enregistrée :", e.message));
  return sauvegarde;
}

let store = null;
const pret = (async () => {
  store = new StockageMemoire(await chargerTables());
  store.surModification = sauvegarder;
})();

// ---------------------------------------------------------------- modèle de reconnaissance des noms
let modele = null, etatModele = { statut: "non chargé" };
async function outilsModele() {
  if (modele) return modele;
  if (!modele) modele = (async () => {
    const debut = Date.now();
    etatModele = { statut: "chargement" };
    const T = await import("./lib/transformers.min.js");
    const info = await (await fetch(chrome.runtime.getURL("modele/modele.json"))).json();
    T.env.allowRemoteModels = false;
    T.env.allowLocalModels = true;
    T.env.localModelPath = chrome.runtime.getURL("modele/");
    T.env.useBrowserCache = false;
    T.env.backends.onnx.wasm.wasmPaths = chrome.runtime.getURL("lib/");
    // Plusieurs cœurs si la page est isolée (manifeste : cross_origin_embedder/opener_policy), sinon un seul
    T.env.backends.onnx.wasm.numThreads = self.crossOriginIsolated ? Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)) : 1;
    T.env.backends.onnx.wasm.proxy = false;
    // Le fichier du modèle est livré en deux parties : on les recolle en mémoire et on vérifie son empreinte
    T.env.useCustomCache = true;
    T.env.customCache = {
      async match(cle) {
        if (!String(cle).endsWith("/onnx/model_quantized.onnx")) return undefined;
        const base = chrome.runtime.getURL(`modele/${info.nom}/onnx/`);
        const parties = await Promise.all(info.parties.map(async p => new Uint8Array(await (await fetch(base + p)).arrayBuffer())));
        const tout = new Uint8Array(info.taille);
        let pos = 0;
        for (const p of parties) { tout.set(p, pos); pos += p.length; }
        const empreinte = [...new Uint8Array(await crypto.subtle.digest("SHA-256", tout))].map(b => b.toString(16).padStart(2, "0")).join("");
        if (pos !== info.taille || empreinte !== info.sha256) throw new Error("fichier du modèle altéré");
        return new Response(tout, { headers: { "Content-Type": "application/octet-stream", "Content-Length": String(info.taille) } });
      },
      async put() {},
    };
    const tokenizer = await T.AutoTokenizer.from_pretrained(info.nom);
    const model = await T.AutoModelForTokenClassification.from_pretrained(info.nom, { dtype: "q8", device: "wasm" });
    etatModele = { statut: "prêt", duree_ms: Date.now() - debut, fils: T.env.backends.onnx.wasm.numThreads };
    return { tokenizer, model, Tensor: T.Tensor };
  })().catch(e => { modele = null; etatModele = { statut: "indisponible", erreur: e.message }; throw e; });
  return modele;
}
const ner = { modele: "CamemBERT-NER", candidats: async texte => candidatsModele(texte, await outilsModele()) };

function moteur() { return new Moteur(store, D.chargerListes(null), ner); }
const AVERTISSEMENT_MODELE = "Reconnaissance des noms indisponible : seules les règles ont été appliquées. Relisez particulièrement les noms de personnes et de sociétés.";

async function traiter(msg) {
  await pret;
  switch (msg.action) {
    case "pseudonymiser": {
      const termes = (Array.isArray(msg.termes) ? msg.termes : []).filter(t => typeof t === "string" && t.trim()).slice(0, 200);
      const r = await moteur().anonymiser(String(msg.texte || ""), DOSSIER, { positions: true, termes }, true);
      const avertissements = r.avertissements.map(a => /Ollama/.test(a) ? AVERTISSEMENT_MODELE : a);
      return { texte: r.texte, remplacements: r.nb_remplacements, avertissements, segments: r.segments,
        correspondances: r.entites.map(e => ({ marqueur: e.marqueur, type: e.type, valeur: e.valeur })) };
    }
    case "reidentifier": {
      const r = moteur().reidentifier(String(msg.texte || ""), DOSSIER);
      return { texte: r.texte, remplacements: r.nb_remplacements };
    }
    case "etat": {
      const t = store.tables[DOSSIER];
      return { moteur: "intégré", modele: etatModele, entites: t ? new Set(t.entrees.map(e => e.marqueur)).size : 0 };
    }
    case "precharger":
      outilsModele().catch(() => {});
      return { ok: true };
    case "effacer":
      store.supprimer(DOSSIER);
      await sauvegarde;
      return { ok: true };
    default:
      return { erreur: "action inconnue" };
  }
}

chrome.runtime.onMessage.addListener((msg, expediteur, repondre) => {
  // Seul le service de l'extension s'adresse au moteur (jamais une page Web, ni une autre page de l'extension)
  if (!msg || msg.cible !== "moteur") return false;
  if (expediteur.id !== chrome.runtime.id || expediteur.tab || !String(expediteur.url || "").endsWith("/service.js")) return false;
  traiter(msg).then(repondre, e => repondre({ erreur: e.message }));
  return true;
});
outilsModele().catch(() => {});
