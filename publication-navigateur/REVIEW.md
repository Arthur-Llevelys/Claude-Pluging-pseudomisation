# Test instructions for Chrome Web Store / Edge Add-ons reviewers

No account, login or companion software is needed. By default (version 1.13.0) the extension works entirely on its
own: a rule-based engine and a bundled named-entity recognition model (CamemBERT-NER, ONNX, run with transformers.js /
onnxruntime-web in WebAssembly inside an offscreen document) detect personal data locally. The extension never
contacts any remote server and downloads no code or model; it only acts on claude.ai and chatgpt.com.

## Steps (built-in engine, default)

1. Install the extension and open claude.ai or chatgpt.com (refresh the tab if it was already open).
2. Paste into the prompt box:
   `Le contrat a été signé entre Grégoire Aubertin, gérant de la SARL Altenor, et Odile Fontanel (odile.fontanel@exemple.fr).`
   Nothing enters the box yet: a preview window (an extension page in an iframe, unreadable by the site) opens, with
   the names, the company and the e-mail address highlighted.
3. Click a highlighted item to leave it in clear text; select another word and click "Masquer la sélection" to mask it.
4. Click "Insérer le texte pseudonymisé": the box receives e.g.
   `Le contrat a été signé entre [PERSONNE_1], gérant de la SARL [SOCIETE_1], et [PERSONNE_2] ([EMAIL_1]).`
5. Type `Write to jean.dupont@example.com` and press Enter: it is sent as `Write to [EMAIL_1]` (no preview on send).
6. Click the extension icon: the side panel shows assistant answers containing markers with the real values
   (kept in memory only, never injected into the page). The "Historique" tab lists what was masked.
7. Try to drop a file into the prompt box: it is blocked with a red notice.
8. Options page: engine choice, preview setting ("Si des données sont repérées" / "Toujours" / "Jamais"),
   "Effacer la table de correspondance" (the encrypted mapping table stored in IndexedDB).

## Optional: "Anonymiseur du poste" mode (local companion service)

Users of the companion desktop software can share its mapping table. To test (Node.js 18+), download this
repository and run in its folder:

- macOS / Linux: `ANON_MOTEUR_LOCAL=1 ANON_HTTP_JETON=reviewer-test-token-1234 ANON_APPAIRAGE_SIMULE=oui node server/index.js --http`
- Windows PowerShell: `$env:ANON_MOTEUR_LOCAL="1"; $env:ANON_HTTP_JETON="reviewer-test-token-1234"; $env:ANON_APPAIRAGE_SIMULE="oui"; node server/index.js --http`

Then in the options page choose "Anonymiseur du poste", keep port 8790 and click "Appairer" ("Appairage réussi"
appears; `ANON_APPAIRAGE_SIMULE=oui` auto-accepts the pairing that a user normally confirms in a local dialog). The
extension then only talks to `http://127.0.0.1:8790`. Stopping the service makes pasting fail closed (red notice).
