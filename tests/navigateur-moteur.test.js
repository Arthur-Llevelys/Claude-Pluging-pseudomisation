/*
 * Tests de la 1.13.0 : moteur intégré à l'extension de navigateur.
 *  - navigateur/moteur/anonymiseur.js doit être à jour (construit depuis server/moteur par outils/construire-navigateur.js)
 *    et donner exactement le même résultat que le moteur de l'extension Claude ;
 *  - positions des données masquées (aperçu) et texte final avec données laissées en clair.
 * Lancement : node --test tests/navigateur-moteur.test.js
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { pathToFileURL } = require("url");
const { spawnSync } = require("child_process");

const RACINE = path.join(__dirname, "..");
const importer = f => import(pathToFileURL(path.join(RACINE, f)).href);

test("le moteur du navigateur est à jour et identique au moteur de l'extension Claude", async () => {
  const avant = fs.readFileSync(path.join(RACINE, "navigateur", "moteur", "anonymiseur.js"), "utf8");
  const r = spawnSync(process.execPath, [path.join(RACINE, "outils", "construire-navigateur.js")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.readFileSync(path.join(RACINE, "navigateur", "moteur", "anonymiseur.js"), "utf8"), avant,
    "navigateur/moteur/anonymiseur.js n'était pas à jour : lancez node outils/construire-navigateur.js");

  const N = await importer("navigateur/moteur/anonymiseur.js");
  const { classeStockageMemoire } = await importer("navigateur/moteur/stockage.js");
  process.env.ANON_DPAPI = "0";
  const { Moteur, Stockage } = require("../server/moteur/moteur");
  const D = require("../server/moteur/detect");
  const texte = "Maître Hélène Vasseur représente M. Karim Benali contre la société Lumicor SAS (SIRET 552 100 554 00025), " +
    "domiciliée 14 rue des Lilas, 69003 Lyon. Courriel : k.benali@exemple.fr. Benali conteste.";
  const noms = [["Hélène Vasseur", "PER"], ["Karim Benali", "PER"], ["Lumicor", "ORG"], ["Benali", "PER"]];
  const candidats = async t => noms.flatMap(([n, e]) => { const o = []; let i = -1; while ((i = t.indexOf(n, i + 1)) >= 0) o.push([i, i + n.length, e]); return o; });

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "anon-navm-"));
  try {
    const node = await new Moteur(await new Stockage(tmp).ouvrir(), D.chargerListes(null), { modele: "essai", candidats })
      .anonymiser(texte, "navigateur", { positions: true }, true);
    const StockageMemoire = classeStockageMemoire(N.Stockage);
    const store = new StockageMemoire();
    let sauvegardes = 0;
    store.surModification = () => { sauvegardes++; };
    const nav = await new N.Moteur(store, N.D.chargerListes(null), { modele: "essai", candidats }).anonymiser(texte, "navigateur", { positions: true }, true);
    assert.equal(nav.texte, node.texte);
    assert.deepEqual(nav.entites, node.entites);
    assert.deepEqual(nav.segments, node.segments);
    assert.ok(sauvegardes >= 1, "la table est enregistrée après modification");
    assert.ok(!/Vasseur|Benali|Lumicor|552 100|Lilas|exemple/.test(nav.texte));
    // Positions exactes dans le texte d'origine
    for (const s of nav.segments) assert.ok(texte.slice(s.debut, s.fin).length > 0 && /^\[[A-Z_]+_\d+\]$/.test(s.marqueur));
    // Ré-identification depuis la table en mémoire (une forme courte, « Benali », revient sous la forme complète)
    const attendu = texte.replace(/. Benali conteste/, ". Karim Benali conteste");
    const ri = new N.Moteur(store, N.D.chargerListes(null), null).reidentifier(nav.texte, "navigateur");
    assert.equal(ri.texte, attendu);
    // La table sérialisée (chiffrée en bloc par l'extension) se recharge à l'identique
    const recharge = new StockageMemoire(JSON.parse(JSON.stringify(store.tables)));
    assert.equal(new N.Moteur(recharge, N.D.chargerListes(null), null).reidentifier(nav.texte, "navigateur").texte, attendu);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test("aperçu : positions retrouvées à partir du texte pseudonymisé, texte final avec données laissées en clair", async () => {
  const { segmentsMasques, texteFinal } = await importer("navigateur/moteur/anonymiseur.js");
  const commun = require("../server/moteur/apercu");
  assert.equal(typeof commun.segmentsMasques, "function");
  const o = "Jean Dupont ZORVAL. Puis Jean Dupont revient chez ZORVAL.";
  const p = "[PERSONNE_1] [SOCIETE_1]. Puis [PERSONNE_1] revient chez [SOCIETE_1].";
  const s = segmentsMasques(o, p, { "[PERSONNE_1]": "Jean Dupont", "[SOCIETE_1]": "ZORVAL" });
  assert.deepEqual(s.map(x => o.slice(x.debut, x.fin)), ["Jean Dupont", "ZORVAL", "Jean Dupont", "ZORVAL"]);
  assert.equal(texteFinal(o, s), p);
  assert.equal(texteFinal(o, s, ["[SOCIETE_1]"]), "[PERSONNE_1] ZORVAL. Puis [PERSONNE_1] revient chez ZORVAL.");
  assert.deepEqual(segmentsMasques("Rien à masquer.", "Rien à masquer."), []);
  assert.equal(segmentsMasques("a X b", "a [PERSONNE_1] c"), null, "texte incohérent : pas d'aperçu");
});

test("extension de navigateur : manifeste 1.13.0, modèle complet et intègre", () => {
  const nav = path.join(RACINE, "navigateur");
  const m = JSON.parse(fs.readFileSync(path.join(nav, "manifest.json"), "utf8"));
  assert.equal(m.version, JSON.parse(fs.readFileSync(path.join(RACINE, "manifest.json"), "utf8")).version);
  assert.ok(m.description.length <= 132);
  assert.ok(m.permissions.includes("offscreen"));
  assert.deepEqual(m.host_permissions, ["http://127.0.0.1/*"], "aucun autre serveur contacté");
  assert.match(m.content_security_policy.extension_pages, /^script-src 'self' 'wasm-unsafe-eval'; object-src 'self'$/);
  const info = JSON.parse(fs.readFileSync(path.join(nav, "modele", "modele.json"), "utf8"));
  const h = require("crypto").createHash("sha256");
  let taille = 0;
  for (const p of info.parties) {
    const b = fs.readFileSync(path.join(nav, "modele", info.nom, "onnx", p));
    assert.ok(b.length < 100 * 1024 * 1024, "partie de moins de 100 Mo (limite de GitHub)");
    h.update(b); taille += b.length;
  }
  assert.equal(taille, info.taille);
  assert.equal(h.digest("hex"), info.sha256);
  for (const f of ["lib/transformers.min.js", "lib/ort-wasm-simd-threaded.jsep.mjs", "lib/ort-wasm-simd-threaded.jsep.wasm", "moteur.html", "moteur-page.js", "apercu.html", "apercu.js"]) {
    assert.ok(fs.existsSync(path.join(nav, f)), f);
  }
});
