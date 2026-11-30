/*
 * Tests de la 1.11.0 : points d'accès de l'extension de navigateur (appairage, pseudonymisation, ré-identification),
 * réservés à une extension appairée ; aucune page Web ne peut les appeler.
 * Lancement : node --test tests/navigateur.test.js
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const { creer: creerFauxServeur } = require("./faux-serveur");

const SCRIPT = path.join(__dirname, "..", "server", "index.js");
const EXT = "chrome-extension://" + "abcdefghijklmnopabcdefghijklmnop";
const AUTRE = "chrome-extension://" + "ponmlkjihgfedcbaponmlkjihgfedcba";

async function demarrer(t, sup = {}) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "anon-nav-"));
  const faux = creerFauxServeur();
  const url = await faux.demarrer();
  const port = 19000 + Math.floor(Math.random() * 2000);
  const env = Object.assign({}, process.env, {
    ANON_SERVEUR: url, ANON_CLE: faux.CLE, ANON_ETAT: path.join(tmp, "etat", "etat.json"), ANON_JOURNAL: path.join(tmp, "journal.log"),
    ANON_RACCOURCIS: "0", ANON_HTTP_PORT: String(port), ANON_HTTP_JETON: "jeton-vibe-de-test-0123456789", ANON_APPAIRAGE_SIMULE: "oui",
  }, sup);
  delete env.ANON_MODE_TEST;
  const proc = spawn(process.execPath, [SCRIPT, "--http"], { env, stdio: ["ignore", "ignore", "pipe"] });
  t.after(async () => { proc.kill(); await faux.arreter(); fs.rmSync(tmp, { recursive: true, force: true }); });
  await new Promise((ok, ko) => {
    const delai = setTimeout(() => ko(new Error("pas démarré")), 15000);
    proc.stderr.on("data", d => { if (/mode HTTP local/.test(String(d))) { clearTimeout(delai); ok(); } });
  });
  const appel = async (chemin, { origine = EXT, jeton, corps = {} } = {}) => {
    const headers = { "Content-Type": "application/json" };
    if (origine) headers.Origin = origine;
    if (jeton) headers.Authorization = `Bearer ${jeton}`;
    const r = await fetch(`http://127.0.0.1:${port}${chemin}`, { method: "POST", headers, body: JSON.stringify(corps) });
    let d = null; try { d = await r.json(); } catch { /* vide */ }
    return { statut: r.status, d };
  };
  return { appel, tmp, faux };
}

test("extension de navigateur : appairage, pseudonymisation, ré-identification ; pages Web et autres extensions refusées", async t => {
  const { appel, tmp } = await demarrer(t);
  // Une page Web (claude.ai) ou une requête sans origine ne peut rien appeler
  assert.equal((await appel("/navigateur/etat", { origine: "https://claude.ai" })).statut, 403);
  assert.equal((await appel("/navigateur/appairer", { origine: "https://evil.example", corps: { code: "123456" } })).statut, 403);
  assert.equal((await appel("/navigateur/etat", { origine: "" })).statut, 403);
  // Le point d'accès MCP reste fermé à toute origine de navigateur, extension comprise
  assert.equal((await appel("/mcp", { origine: EXT, jeton: "jeton-vibe-de-test-0123456789" })).statut, 403);
  // Appairage : code obligatoire, confirmation locale (simulée), jeton propre à l'extension
  assert.equal((await appel("/navigateur/appairer", { corps: { code: "12" } })).statut, 400);
  assert.equal((await appel("/navigateur/etat")).statut, 401, "non appairée");
  const a = await appel("/navigateur/appairer", { corps: { code: "482913" } });
  assert.equal(a.statut, 200);
  const jeton = a.d.jeton;
  assert.ok(jeton && jeton.length >= 40);
  assert.ok(!fs.readFileSync(path.join(tmp, "etat", "navigateur.json"), "utf8").includes(jeton), "seule l'empreinte du jeton est gardée");
  assert.equal((await appel("/navigateur/etat", { jeton: "mauvais" })).statut, 401);
  assert.equal((await appel("/navigateur/etat", { origine: AUTRE, jeton })).statut, 401, "jeton lié à l'extension appairée");
  const e = await appel("/navigateur/etat", { jeton });
  assert.equal(e.statut, 200);
  assert.equal(e.d.version, JSON.parse(fs.readFileSync(path.join(__dirname, "..", "manifest.json"), "utf8")).version);

  // Pseudonymiser ce que l'utilisateur colle ou envoie, puis ré-identifier la réponse pour le panneau
  const p = await appel("/navigateur/pseudonymiser", { jeton, corps: { texte: "Jean Dupont attaque ZORVAL & Fils.", site: "claude.ai" } });
  assert.equal(p.statut, 200);
  assert.match(p.d.texte, /^\[PERSONNE_\d+\] attaque \[SOCIETE_\d+\]\.$/);
  assert.equal(p.d.remplacements, 2);
  const r = await appel("/navigateur/reidentifier", { jeton, corps: { texte: `Réponse pour ${p.d.texte}` } });
  assert.equal(r.statut, 200);
  assert.equal(r.d.texte, "Réponse pour Jean Dupont attaque ZORVAL & Fils.");
  const sans = await appel("/navigateur/reidentifier", { jeton, corps: { texte: "Aucun marqueur." } });
  assert.equal(sans.d.remplacements, 0);
  assert.equal((await appel("/navigateur/pseudonymiser", { jeton, corps: { texte: "  " } })).statut, 400);

  const journal = fs.readFileSync(path.join(tmp, "journal.log"), "utf8");
  assert.match(journal, /navigateur_appairage/);
  assert.match(journal, /navigateur_pseudonymiser/);
  assert.ok(!/Dupont|ZORVAL/.test(journal), "journal sans donnée réelle");
});

test("extension de navigateur : appairage refusé dans la fenêtre locale", async t => {
  const { appel } = await demarrer(t, { ANON_APPAIRAGE_SIMULE: "non" });
  const a = await appel("/navigateur/appairer", { corps: { code: "482913" } });
  assert.equal(a.statut, 403);
  assert.match(a.d.erreur, /refusé/);
});

test("1.12.0 : l'extension lancée par Claude Desktop (stdio) rend aussi le service du navigateur ; historique avec correspondances", async t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "anon-nav-stdio-"));
  const faux = creerFauxServeur();
  const url = await faux.demarrer();
  const port = 21000 + Math.floor(Math.random() * 2000);
  const env = Object.assign({}, process.env, {
    ANON_SERVEUR: url, ANON_CLE: faux.CLE, ANON_ETAT: path.join(tmp, "etat", "etat.json"), ANON_JOURNAL: path.join(tmp, "journal.log"),
    ANON_RACCOURCIS: "0", ANON_HTTP_PORT: String(port), ANON_APPAIRAGE_SIMULE: "oui",
  });
  delete env.ANON_MODE_TEST; delete env.ANON_HTTP_JETON; delete env.ANON_SERVICE_NAVIGATEUR;
  const proc = spawn(process.execPath, [SCRIPT], { env, stdio: ["pipe", "ignore", "pipe"] });
  t.after(async () => { proc.stdin.end(); proc.kill(); await faux.arreter(); fs.rmSync(tmp, { recursive: true, force: true }); });
  await new Promise((ok, ko) => {
    const delai = setTimeout(() => ko(new Error("service navigateur non démarré")), 15000);
    proc.stderr.on("data", d => { if (/service navigateur actif/.test(String(d))) { clearTimeout(delai); ok(); } });
  });
  const appel = async (chemin, corps = {}, jeton) => {
    const r = await fetch(`http://127.0.0.1:${port}${chemin}`, { method: "POST",
      headers: Object.assign({ Origin: EXT, "Content-Type": "application/json" }, jeton ? { Authorization: `Bearer ${jeton}` } : {}), body: JSON.stringify(corps) });
    let d = null; try { d = await r.json(); } catch { /* vide */ }
    return { statut: r.status, d };
  };
  // seul le navigateur est servi : pas de point d'accès MCP sur ce port
  assert.equal((await fetch(`http://127.0.0.1:${port}/mcp`, { method: "POST", body: "{}" })).status, 404);
  const { d: { jeton } } = await appel("/navigateur/appairer", { code: "482913" });
  assert.ok(jeton);
  const p = await appel("/navigateur/pseudonymiser", { texte: "Jean Dupont attaque ZORVAL & Fils.", site: "claude.ai" }, jeton);
  assert.equal(p.statut, 200);
  assert.deepEqual(p.d.correspondances.map(c => c.valeur).sort(), ["Jean Dupont", "ZORVAL & Fils"]);
  assert.ok(p.d.correspondances.every(c => /^\[[A-Z_]+_\d+\]$/.test(c.marqueur) && c.type));
});
