/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Construit le moteur de l'extension de navigateur à partir du moteur de l'extension Claude (une seule source) :
 *   node outils/construire-navigateur.js
 *     → navigateur/moteur/anonymiseur.js (detect.js + moteur.js + ner-modele.js + apercu.js + listes, en module ES pour le navigateur)
 *   node outils/construire-navigateur.js --vendre <node_modules> <cache des modèles>
 *     → copie en plus transformers.js et onnxruntime (navigateur/lib) et le modèle CamemBERT-NER (navigateur/modele),
 *       le fichier du modèle étant coupé en deux parties de moins de 100 Mo (limite de GitHub), recollées par l'extension.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const RACINE = path.join(__dirname, "..");
const SRC = path.join(RACINE, "server", "moteur");
const NAV = path.join(RACINE, "navigateur");

function construireMoteur() {
  const donnees = {};
  for (const f of fs.readdirSync(path.join(SRC, "data"))) donnees[f] = fs.readFileSync(path.join(SRC, "data", f), "utf8");
  const modules = ["detect", "moteur", "ner-ollama", "ner-modele", "apercu"].map(n =>
    `  "./${n}": function (module, exports, require, __dirname) {\n${fs.readFileSync(path.join(SRC, n + ".js"), "utf8")}\n  },`).join("\n");
  const sortie = `// FICHIER GÉNÉRÉ par outils/construire-navigateur.js à partir de server/moteur/*.js : ne pas le modifier à la main.
// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
const DONNEES = ${JSON.stringify(donnees)};
const INDISPONIBLE = () => { throw new Error("indisponible dans le navigateur"); };
const SUBSTITUTS = {
  fs: { readFileSync(p) { const n = String(p).split(/[\\/]/).pop(); if (n in DONNEES) return DONNEES[n]; throw new Error("absent : " + n); },
        existsSync: () => false, writeFileSync: INDISPONIBLE, mkdirSync: INDISPONIBLE, readdirSync: () => [], statSync: INDISPONIBLE },
  path: { join: (...a) => a.join("/"), basename: p => String(p).split(/[\\/]/).pop(), dirname: p => String(p).split(/[\\/]/).slice(0, -1).join("/") },
  crypto: {},
  child_process: { spawn: INDISPONIBLE },
};
const MODULES = {
${modules}
};
const charges = {};
function exiger(nom) {
  if (nom in SUBSTITUTS) return SUBSTITUTS[nom];
  const n = nom.replace(/\.js$/, "");
  if (!charges[n]) { const module = { exports: {} }; charges[n] = module; MODULES[n](module, module.exports, exiger, "moteur"); }
  return charges[n].exports;
}
const M = exiger("./moteur");
export const Moteur = M.Moteur, Stockage = M.Stockage, CONSIGNE = M.CONSIGNE;
export const D = exiger("./detect");
export const candidatsModele = exiger("./ner-modele").candidatsModele;
export const { segmentsMasques, texteFinal } = exiger("./apercu");
`;
  fs.mkdirSync(path.join(NAV, "moteur"), { recursive: true });
  fs.writeFileSync(path.join(NAV, "moteur", "anonymiseur.js"), sortie);
  console.log("navigateur/moteur/anonymiseur.js construit");
}

const MIT_ONNXRUNTIME = `MIT License

Copyright (c) Microsoft Corporation.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;

function vendre(nodeModules, cacheModeles) {
  const lib = path.join(NAV, "lib");
  fs.mkdirSync(lib, { recursive: true });
  const tjs = path.join(nodeModules, "@huggingface", "transformers");
  const version = JSON.parse(fs.readFileSync(path.join(tjs, "package.json"), "utf8")).version;
  let code = fs.readFileSync(path.join(tjs, "dist", "transformers.min.js"), "utf8").replace(/\n\/\/# sourceMappingURL=.*$/m, "");
  fs.writeFileSync(path.join(lib, "transformers.min.js"), code);
  for (const f of ["ort-wasm-simd-threaded.jsep.mjs", "ort-wasm-simd-threaded.jsep.wasm"]) fs.copyFileSync(path.join(tjs, "dist", f), path.join(lib, f));
  fs.copyFileSync(path.join(tjs, "LICENSE"), path.join(lib, "LICENCE-transformers.js.txt"));
  fs.writeFileSync(path.join(lib, "LICENCE-onnxruntime.txt"), MIT_ONNXRUNTIME);
  const ortVersion = JSON.parse(fs.readFileSync(path.join(nodeModules, "onnxruntime-web", "package.json"), "utf8")).version;

  const src = path.join(cacheModeles, "Xenova", "camembert-ner");
  const dst = path.join(NAV, "modele", "Xenova", "camembert-ner");
  fs.rmSync(path.join(NAV, "modele"), { recursive: true, force: true });
  fs.mkdirSync(path.join(dst, "onnx"), { recursive: true });
  for (const f of ["config.json", "tokenizer.json", "tokenizer_config.json"]) fs.copyFileSync(path.join(src, f), path.join(dst, f));
  const onnx = fs.readFileSync(path.join(src, "onnx", "model_quantized.onnx"));
  const moitie = Math.ceil(onnx.length / 2);
  fs.writeFileSync(path.join(dst, "onnx", "model_quantized.onnx.partie1"), onnx.subarray(0, moitie));
  fs.writeFileSync(path.join(dst, "onnx", "model_quantized.onnx.partie2"), onnx.subarray(moitie));
  const empreinte = crypto.createHash("sha256").update(onnx).digest("hex");
  fs.writeFileSync(path.join(NAV, "modele", "modele.json"), JSON.stringify({
    nom: "Xenova/camembert-ner", parties: ["model_quantized.onnx.partie1", "model_quantized.onnx.partie2"], taille: onnx.length, sha256: empreinte,
  }, null, 2) + "\n");
  fs.writeFileSync(path.join(NAV, "modele", "LISEZMOI.md"),
`# Modèle de reconnaissance des noms

- Modèle : CamemBERT-NER (Jean-Baptiste Polle), entraîné sur WikiNER français — licence MIT
  <https://huggingface.co/Jean-Baptiste/camembert-ner>
- Version ONNX quantifiée 8 bits : <https://huggingface.co/Xenova/camembert-ner> (\`onnx/model_quantized.onnx\`)
- Empreinte SHA-256 du fichier complet : \`${empreinte}\` (vérifiée par l'extension après recollage des deux parties)
- Exécuté localement par transformers.js ${version} (Apache 2.0) et onnxruntime-web ${ortVersion} (MIT) : dossier \`lib/\`.

Le fichier du modèle est coupé en deux parties de moins de 100 Mo (limite de GitHub) ; l'extension les recolle en mémoire.
`);
  console.log(`bibliothèques (transformers.js ${version}, onnxruntime-web ${ortVersion}) et modèle copiés`);
}

construireMoteur();
const i = process.argv.indexOf("--vendre");
if (i > 0) vendre(process.argv[i + 1], process.argv[i + 2]);
