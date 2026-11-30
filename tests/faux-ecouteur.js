/*
 * Faux écouteur de raccourcis clavier pour les tests : remplace la fenêtre invisible Windows.
 * - annonce « PRET » ;
 * - quand le fichier ANON_FAUX_DECLENCHEUR apparaît, émet les raccourcis qu'il contient (une ligne par raccourci :
 *   COLLER ou REID), puis le supprime ;
 * - note dans ANON_FAUX_JOURNAL chaque commande reçue de l'extension (COLLER, NOTIF…) ;
 * - fenêtre d'aperçu simulée (1.14.0) : à chaque commande APERCU, répond la première ligne du fichier ANON_FAUX_APERCU
 *   (OK:<marqueurs décochés>, ANNULER, AJOUTER:<type>:<base64>), qu'il retire du fichier.
 */
"use strict";
const fs = require("fs");
const declencheur = process.env.ANON_FAUX_DECLENCHEUR;
const journal = process.env.ANON_FAUX_JOURNAL;
const fichierApercu = process.env.ANON_FAUX_APERCU;

function repondreApercu(ligne) {
  let reponses = [];
  try { reponses = fs.readFileSync(fichierApercu, "utf8").split(/\r?\n/).filter(Boolean); } catch { return; }
  if (!reponses.length) return;
  fs.writeFileSync(fichierApercu, reponses.slice(1).join("\n"), "utf8");
  const id = ligne.split("\t")[1];
  setTimeout(() => process.stdout.write(`APERCU:${id}:${reponses[0]}\n`), 50);
}

process.stdout.write("PRET:COLLER,REID\n");
let tampon = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", d => {
  tampon += d;
  let i;
  while ((i = tampon.indexOf("\n")) >= 0) {
    const ligne = tampon.slice(0, i);
    fs.appendFileSync(journal, ligne + "\n", "utf8");
    tampon = tampon.slice(i + 1);
    if (fichierApercu && ligne.startsWith("APERCU\t")) repondreApercu(ligne);
  }
});
process.stdin.on("end", () => process.exit(0));
setInterval(() => {
  let contenu = null;
  try { contenu = fs.readFileSync(declencheur, "utf8"); fs.unlinkSync(declencheur); } catch { return; }
  for (const l of contenu.split(/\r?\n/).filter(Boolean)) process.stdout.write(`HOTKEY:${l.trim()}\n`);
}, 100);
