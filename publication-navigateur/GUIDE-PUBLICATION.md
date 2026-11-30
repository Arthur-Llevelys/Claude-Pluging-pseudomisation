# Publier l'extension de navigateur — guide pas à pas

Tout ce qu'il faut copier-coller est dans ce document, dans l'ordre où les magasins le demandent.

**Fichiers à déposer** (dossier `publication-navigateur`) :

- `anonymiseur-navigateur-1.14.0.zip` : l'extension (à déposer telle quelle, sans la décompresser) ;
- `captures/capture-1-panneau.png`, `captures/capture-2-appairage.png`, `captures/capture-3-apercu.png` (1280 × 800) ;
- `captures/vignette-440x280.png` (petite vignette promotionnelle) ;
- l'icône `icone-128.png` (dans le dossier `navigateur`).

**Politique de confidentialité** (adresse à indiquer) :
<https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/blob/main/publication-navigateur/CONFIDENTIALITE.md>

---

## Mise à jour de la fiche vers la 1.14.0 (extension déjà publiée)

1. <https://chrome.google.com/webstore/devconsole> → votre extension → **Package** (Paquet) → **Upload new package**
   (Importer un nouveau paquet) → `anonymiseur-navigateur-1.14.0.zip` (84 Mo : le modèle de reconnaissance des noms
   est inclus, l'envoi peut prendre une minute).
2. **Fiche** : remplacez la description par celle de la section A.3 ci-dessous, et ajoutez la capture
   `captures/capture-3-apercu.png` (placez-la en premier).
3. **Pratiques de confidentialité** : une nouvelle autorisation, `offscreen`, doit être justifiée (texte dans le
   tableau de la section A.4). « Code distant » : toujours **Non** (le modèle et les bibliothèques sont dans le paquet).
4. **Notes pour l'examen** (Test instructions), à remplacer par :

```
No account or other software needed: the default engine (rules + bundled CamemBERT NER model, WebAssembly) runs fully in the extension, offline. On claude.ai or chatgpt.com, paste "Le contrat est signé entre Grégoire Aubertin et la société Altenor SARL.": a preview opens with names highlighted; click "Insérer le texte pseudonymisé" → [PERSONNE_1], [SOCIETE_1]. Full steps: https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/blob/main/publication-navigateur/REVIEW.md
```

5. **Envoyer pour examen**. La politique de confidentialité en ligne est déjà à jour (même adresse).

---

## A. Chrome Web Store (5 $ une seule fois)

### 1. Ouvrir le compte développeur

1. Allez sur <https://chrome.google.com/webstore/devconsole> avec le compte Google qui portera la publication
   (la validation en deux étapes doit être activée sur ce compte).
2. Acceptez le contrat développeur, payez les **5 $** par carte.
3. **Statut professionnel / non professionnel** (règlement européen sur les services numériques) : si vous déclarez
   publier en tant que **professionnel**, votre adresse et votre téléphone apparaîtront publiquement sur la fiche.
   Pour un logiciel libre et gratuit, le statut **non professionnel** est en principe possible : à vous d'apprécier.
4. Renseignez une adresse e-mail de contact (elle peut être affichée sur la fiche) et validez-la.

### 2. Déposer l'extension

**Nouvel élément** → choisissez `anonymiseur-navigateur-1.14.0.zip`.

### 3. Onglet « Fiche Play Store » (Store listing)

**Langue** : français.

**Description** (à copier) :

```
Travaillez avec claude.ai et ChatGPT sur des dossiers confidentiels sans que les données identifiantes quittent votre poste. Rien à installer d'autre que l'extension.

Conçue pour les avocats et les professions tenues au secret :

• Détection sur votre ordinateur : règles et modèle de reconnaissance des noms en français (CamemBERT) intégrés à l'extension, exécutés dans le navigateur, hors ligne. Noms, sociétés, adresses, SIRET, IBAN, NIR, e-mails, téléphones… sont remplacés par [PERSONNE_1], [SOCIETE_1]…
• Aperçu avant collage : le texte collé s'affiche d'abord avec les données surlignées ; un clic en laisse une en clair, un nom oublié se masque en le sélectionnant. Le site ne peut pas lire cette fenêtre.
• Envoi protégé : ce que vous tapez directement est pseudonymisé juste avant de partir.
• Fichiers bloqués : seules les copies pseudonymisées créées par l'Anonymiseur peuvent être jointes.
• Lecture en clair : les réponses s'affichent avec les vrais noms dans un panneau latéral, sur votre poste. Les vraies valeurs ne sont jamais remises dans la page du site.
• Table de correspondance chiffrée dans le navigateur ; interrupteur marche / arrêt ; historique en mémoire seulement.

Option : relier l'extension à l'Anonymiseur (cabinet) pour Claude Desktop ou Mistral Vibe (table commune, serveur du cabinet), disponible gratuitement sur GitHub : https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation

Aucun détecteur n'est exhaustif : relisez avant tout envoi. L'extension réduit ce qui est transmis à l'IA (pseudonymisation), elle ne remplace pas votre vigilance.

AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat. Logiciel libre, licence GNU AGPL v3 ou ultérieure.
```

**Catégorie** : Outils (ou « Productivité »).
**Icône** : `navigateur/icone-128.png`.
**Captures d'écran** : les deux fichiers du dossier `captures`.
**Petite vignette promotionnelle** : `captures/vignette-440x280.png`.
**Site Web officiel** : `https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation`.
**URL d'assistance** : `https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/issues`.

### 4. Onglet « Pratiques de confidentialité » (Privacy practices)

**Objectif unique** (Single purpose) :

```
Pseudonymiser, sur l'ordinateur de l'utilisateur et au moyen de l'Anonymiseur installé localement, le texte que l'utilisateur colle ou envoie sur claude.ai et chatgpt.com, et lui afficher les réponses avec les vraies valeurs dans un panneau local.
```

**Justification des autorisations** :

| Autorisation | Justification à copier |
|---|---|
| `offscreen` | Exécuter le moteur de détection et le modèle de reconnaissance des noms (WebAssembly), livrés avec l'extension, dans une page invisible de l'extension, sans aucune connexion réseau. |
| `storage` | Conserver le jeton d'appairage avec l'Anonymiseur local et, en mémoire de session uniquement, les dernières réponses affichées dans le panneau. |
| `sidePanel` | Afficher les réponses avec les vraies valeurs dans un panneau de l'extension, hors de la page du site, afin qu'elles ne soient jamais réinjectées dans le site. |
| `clipboardRead` | Uniquement lorsque l'utilisateur clique sur « Remettre les vrais noms dans le texte copié » dans le panneau : lire le texte qu'il vient de copier pour l'afficher avec les vraies valeurs. |
| Autorisation d'hôte `http://127.0.0.1/*` | Dialoguer avec l'Anonymiseur installé sur le même ordinateur (adresse locale), qui effectue la pseudonymisation. Aucun serveur distant n'est contacté. |
| Scripts sur `claude.ai`, `chatgpt.com`, `chat.openai.com` | Intercepter le collage et l'envoi dans la zone de saisie pour pseudonymiser le texte avant son envoi, bloquer les pièces jointes non pseudonymisées et lire les réponses pour le panneau. |
| Code distant | **Non** : l'extension n'utilise aucun code distant. |

**Utilisation des données** — cochez :

- *Informations personnellement identifiables* et *Contenu de site Web* : **oui** (l'extension traite le texte saisi,
  qui peut en contenir), avec la précision qu'il n'est traité que localement ;
- et les **trois certifications** : les données ne sont pas vendues à des tiers ; elles ne sont pas utilisées à des
  fins sans rapport avec l'objectif unique ; elles ne servent pas à évaluer la solvabilité ni à accorder des prêts.

**Politique de confidentialité** : l'adresse indiquée en haut de ce guide.

### 5. Onglet « Distribution »

Visibilité **publique** (ou **non répertoriée** : seules les personnes ayant le lien peuvent l'installer, utile pour
la diffuser d'abord à quelques confrères). Pays : tous, ou Union européenne.

### 6. Notes pour l'examen (Test instructions) — en anglais

```
This extension only works together with a local companion service (the "Anonymiseur", open source, same author):
https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation
The extension never contacts any remote server: it only talks to http://127.0.0.1 (the local service), and only acts on claude.ai and chatgpt.com.

How to test (Windows, macOS or Linux, Node.js 18+):
1. Download the repository, then in a terminal, in the repository folder:
   macOS/Linux:  ANON_MOTEUR_LOCAL=1 ANON_HTTP_JETON=reviewer-test-token-1234 ANON_APPAIRAGE_SIMULE=oui node server/index.js --http
   Windows PowerShell:  $env:ANON_MOTEUR_LOCAL="1"; $env:ANON_HTTP_JETON="reviewer-test-token-1234"; $env:ANON_APPAIRAGE_SIMULE="oui"; node server/index.js --http
   (ANON_APPAIRAGE_SIMULE=oui auto-accepts the pairing; normally the user confirms it in a local Windows dialog. ANON_MOTEUR_LOCAL=1 uses the built-in rule-based detection, no server needed.)
2. Open the extension options page, keep port 8790, click "Appairer" (Pair): "Appairage réussi" appears.
3. On claude.ai or chatgpt.com, paste "Jean Dupont doit 1 200 € à la société ZORVAL SARL, SIRET 552 100 554 00025" into the prompt box: it enters the box as "Jean Dupont doit 1 200 € à la société [SOCIETE_1], SIRET [SIRET_1]", with a green notice. (Without the optional local language model, Ollama, only rule-based data such as companies, SIRET, IBAN, e-mails and phone numbers are masked; person names additionally need Ollama, as the notice says.)
4. Type a message containing an e-mail address, e.g. "Write to jean.dupont@example.com", and press Enter: it is pseudonymized ([EMAIL_1]) before being sent.
5. Click the extension icon: the side panel shows the assistant's answer with real values (kept in memory only, never injected into the page).
6. Stop the local service and try to paste again: pasting is blocked with a red notice (fail-closed).
```

### 7. Envoyer pour examen

Bouton **« Envoyer pour examen »**. Délai habituel : quelques jours. En cas de refus, Google indique le motif par
e-mail : transmettez-le-moi, je corrigerai.

---

## B. Microsoft Edge Add-ons (gratuit)

1. Allez sur <https://partner.microsoft.com/dashboard/microsoftedge/overview> et inscrivez-vous au programme
   « Microsoft Edge » (compte Microsoft, inscription gratuite pour un particulier).
2. **Créer une extension** → déposez le même `anonymiseur-navigateur-1.14.0.zip`.
3. **Disponibilité** : publique ou masquée ; marchés : tous ou Europe.
4. **Propriétés** : catégorie « Productivité » ; URL de confidentialité : l'adresse indiquée en haut de ce guide ;
   site Web et assistance : les mêmes adresses GitHub que pour Chrome.
5. **Fiches du Store** (langue française) : la même description, les mêmes captures, l'icône 128 × 128 (Edge peut
   demander une icône 300 × 300 : utilisez `icon.png` du dossier principal, 256 × 256, ou demandez-moi de la générer).
6. **Notes pour la certification** : le même texte anglais que pour Chrome (section 6 ci-dessus).
7. **Publier**. Délai de certification : jusqu'à sept jours ouvrés.

---

## Après publication

Communiquez-moi les liens des deux fiches : je les ajouterai au README (bouton « Installer depuis le Chrome Web
Store / Edge Add-ons ») à la place du chargement en mode développeur.
