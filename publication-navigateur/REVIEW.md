# Test instructions for Chrome Web Store / Edge Add-ons reviewers

This extension only works together with a local companion service (the "Anonymiseur", open source, same author),
included in this repository. No account or login is needed. The extension never contacts any remote server: it only
talks to `http://127.0.0.1` (the local service), and only acts on claude.ai and chatgpt.com.

## Steps (Windows, macOS or Linux, Node.js 18+)

1. Download this repository (green "Code" button → Download ZIP) and unzip it.
2. In a terminal, in the repository folder, start the local service:
   - macOS / Linux:
     ```
     ANON_MOTEUR_LOCAL=1 ANON_HTTP_JETON=reviewer-test-token-1234 ANON_APPAIRAGE_SIMULE=oui node server/index.js --http
     ```
   - Windows PowerShell:
     ```
     $env:ANON_MOTEUR_LOCAL="1"; $env:ANON_HTTP_JETON="reviewer-test-token-1234"; $env:ANON_APPAIRAGE_SIMULE="oui"; node server/index.js --http
     ```
   `ANON_APPAIRAGE_SIMULE=oui` auto-accepts the pairing (normally the user confirms it in a local Windows dialog).
   `ANON_MOTEUR_LOCAL=1` uses the built-in rule-based detection: no server needed.
3. Open the extension options page, keep port 8790, click **Appairer** (Pair): "Appairage réussi" appears.
4. On claude.ai or chatgpt.com, paste `Jean Dupont doit 1 200 € à la société ZORVAL SARL, SIRET 552 100 554 00025`
   into the prompt box. It enters the box as `Jean Dupont doit 1 200 € à la société [SOCIETE_1], SIRET [SIRET_1]`,
   with a green notice. (Without the optional local language model, Ollama, only rule-based data such as companies,
   SIRET, IBAN, e-mails and phone numbers are masked; person names additionally need Ollama, as the notice says.)
5. Type `Write to jean.dupont@example.com` and press Enter: it is sent as `Write to [EMAIL_1]`.
6. Click the extension icon: the side panel shows the assistant's answer with real values (kept in memory only,
   never injected into the page).
7. Try to drop a file into the prompt box: it is blocked with a red notice (only files whose name contains
   "(pseudonymisé)", produced by the local service, are accepted).
8. Stop the local service (Ctrl+C) and paste again: pasting is blocked with a red notice (fail-closed).
