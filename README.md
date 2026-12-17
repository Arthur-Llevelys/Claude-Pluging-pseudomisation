# AxiorHub : Extension de pseudonymisation dans Claude Desktop
**Créée par Timo Rainio Avocat** · Logiciel libre sous licence [GNU AGPL v3 ou ultérieure](LICENSE) · Windows, macOS, Linux

## 📦 [Télécharger l'extension pour un navigateur Chrome](https://chromewebstore.google.com/detail/anonymiseur-cabinet-pour/jaedcbmaoaibfaepfdbilbahlfldhahj?authuser=0&hl=fr)

## 📦 [Télécharger l'extension pour Claude Desktop](https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/raw/main/paquets/anonymiseur-cabinet-1.14.0.mcpb)

*Nouveau : Version pour Mistral Vibe Desktop : [anonymiseur-vibe-1.14.0.zip](https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/raw/main/paquets/anonymiseur-vibe-1.14.0.zip) (voir « Nouveau dans la 1.9 »)*

### Extension pour Claude Desktop qui permet de travailler avec Claude sur des dossiers clients sans que les données personnelles quittent votre poste. 

Noms, sociétés, adresses, dates et lieux de naissance, SIREN/SIRET, TVA, IBAN, NIR,
e-mails et téléphones sont remplacés par des marqueurs (`[PERSONNE_1]`, `[SOCIETE_2]`, `[ADRESSE_1]`…) avant que Claude ne
lise quoi que ce soit ; les documents produits par Claude sont ensuite ré-identifiés sur votre poste, avec les vraies
données, directement dans le dossier de l'affaire.

```
Texte présent dans un document sur votre poste : « Madame Hélène Vasseur, 14 rue des Tanneurs, 69005 Lyon, IBAN FR76 3000 6000 0112 3456 7890 189… »
Avec cette extension, ce que Claude lit : « Madame [PERSONNE_1], [ADRESSE_1], IBAN [IBAN_1]… »
Courrier enregistré avec les données restituées : « Madame Hélène Vasseur… » (Word, dans le dossier de l'affaire, mise en forme de votre modèle)
```

> **Extension Claude pensée pour les avocats et les professions tenues au secret** . L'outil limite ce qui est transmis à l'IA (il "pseudomise", il n'anonymise pas), il ne
> remplace pas votre vigilance. Aucun détecteur n'est exhaustif à 100% : **relisez avant tout envoi**.
>
> **Comment ça fonctionne ?**
>
> - **À ne pas faire :** taper des noms ou des données identifiantes directement dans la conversation, ou y glisser un
>   fichier : ce que vous tapez et les fichiers glissés partent tels quels à Anthropic.
> - **Pour les pièces d'un dossier :** laissez-les dans le dossier de l'affaire et demandez à Claude : « Choisis le dossier
>   de l'affaire » ou « Ouvre un nouveau dossier ». Claude ne les lit que sous leur forme pseudonymisée.
> - **Pour un texte** (courriel, extrait…) : copiez-le (**Ctrl + C**), puis collez-le dans Claude Desktop avec
>   **Ctrl + V** : depuis la version 1.10, il est pseudonymisé automatiquement avant d'être collé. Vous pouvez aussi
>   demander à Claude de « lire le presse-papiers ».
> - **Pour un fichier isolé :** clic droit sur le fichier → **Envoyer vers → « Anonymiseur - copie pseudonymisée »**,
>   puis glissez cette copie dans Claude. Un fichier collé directement avec Ctrl + V est bloqué.
> - **Pour lire la réponse avec les vrais noms :** copiez-la, puis **Ctrl + Alt + Maj + R** : elle s'affiche en clair
>   dans une fenêtre locale et dans le presse-papiers. Pour un courrier ou un acte, demandez à Claude de l'enregistrer :
>   le fichier Word est écrit en clair dans le dossier de l'affaire.
> - **Sur claude.ai ou ChatGPT dans le navigateur :** utilisez l'extension Chrome / Edge, qui protège de la même façon le
>   collage et l'envoi, avec un aperçu avant collage ; depuis la 1.13, elle fonctionne seule, sans rien installer d'autre.

---
## Installation de l'extension dans Claude Desktop (Windows)

1. **[Claude Desktop](https://claude.com/fr/download)** installé et connecté. (un abonnement est nécessaire).

2. **Installez l'extension**. Le glisser-déposer du fichier `.mcpb` dans les Paramètres de Claude Desktop peut
   échouer : utilisez plutôt l'une de ces deux méthodes, qui ouvrent la fenêtre d'installation de Claude Desktop.

   **Méthode A, la plus simple : demandez-le à Claude.** Dans Claude Desktop, onglet **Code** (ou dans Claude Code),
   écrivez :
   ```
   Installe dans Claude Desktop l'extension de ce dépôt : https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation
   ```
   Claude télécharge le paquet et ouvre la fenêtre d'installation ; vous cliquez vous-même sur **Installer**.

   **Méthode B : une commande PowerShell.** Ouvrez **PowerShell** (menu Démarrer → tapez « PowerShell »), collez
   la commande ci-dessous, puis appuyez sur Entrée. Elle télécharge le paquet dans vos Téléchargements et l'ouvre
   avec Claude Desktop :
   ```powershell
   $f = "$env:USERPROFILE\Downloads\anonymiseur-cabinet-1.14.0.mcpb"; Invoke-WebRequest "https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/raw/main/paquets/anonymiseur-cabinet-1.14.0.mcpb" -OutFile $f; $exe = "$env:LOCALAPPDATA\Microsoft\WindowsApps\claude-desktop.exe"; if (-not (Test-Path $exe)) { $exe = "$env:LOCALAPPDATA\AnthropicClaude\claude.exe" }; Start-Process $exe -ArgumentList "`"$f`""
   ```
   Dans la fenêtre qui s'ouvre, vérifiez le nom « Anonymiseur (cabinet) » et cliquez sur **Installer**.

   Pour une **mise à jour**, refaites la même opération avec le nouveau paquet.

3. **Dans les réglages de l'extension :**
   - **Dossier racine de vos dossiers** : le dossier qui contient vos affaires ;
   - **Mode sans serveur linux** : cochez **Moteur local (sans serveur)** ;
   - **Mode avec un serveur d'anonymisation sous linux** : laissez « Moteur local » décoché, renseignez la **clé d'API** et l'**adresse du
     serveur**, par exemple `http://192.168.1.10:8765`. L'adresse proposée par défaut, `http://127.0.0.1:8765`, ne convient
     que si le serveur tourne sur le même ordinateur ;
   - **Raccourcis Windows** (coché par défaut) : `Ctrl` + `Alt` + `Maj` + `V`, `Ctrl` + `Alt` + `Maj` + `R` et « Envoyer vers » ;
   - facultatif : dossier de vos modèles Word, messagerie IMAP (le mot de passe est stocké chiffré par Claude Desktop).

4. **Facultatif : Installez Ollama** ( pour une meilleure reconnaissance des noms) : installez-le depuis [ollama.com](https://ollama.com/download), puis
   dans un terminal :
   ```
   ollama pull ministral-3:3b
   ```
   Le modèle (2,8 Go) n'est téléchargé qu'une fois. Sans Ollama, l'extension fonctionne avec les règles seules et vous le signale.

5. **Facultatif : pour les PDF scannés, installez Tesseract**
   (Windows : programme d'installation « [Tesseract at UB Mannheim](https://tesseractocr.org/fr/install/) », en cochant la langue
   française).

   Pour ajouter le français dans Tesseract
   - Ouvrez cette page : https://github.com/tesseract-ocr/tessdata/raw/main/fra.traineddata
   - Elle télécharge directement le fichier fra.traineddata.
   - Copiez le fichier téléchargé dans :
   ```
   C:\Program Files\Tesseract-OCR\tessdata
   ```
   Si Windows demande une autorisation pour coller dans Program Files, cliquez sur Continuer et validez avec votre compte administrateur.
   Fermez puis rouvrez PowerShell, puis tapez :
   ```
   tesseract --list-langs
   ```
   Vous devriez maintenant voir :
   ```
   eng
   fra
   osd
   ```
   
6. Pour voir les notifications des raccourcis : Paramètres Windows → Système → **Notifications**, activées, avec
   « Windows PowerShell » autorisé (c'est lui qui affiche les bulles de l'Anonymiseur), et « Ne pas déranger » désactivé.

7. Ouvrez une nouvelle conversation et dites : « Vérifie l'anonymiseur ». La réponse doit indiquer « moteur local » ou
   « serveur joignable » et « Clé d'API : acceptée ».

Serveur d’anonymisation Ubuntu (facultatif) : voir la section « Installation du serveur d’anonymisation Ubuntu » ci-dessous.

---

## Comment utiliser l'extension avec Claude ?

| Vous dites à Claude | Ce qui se passe sur votre poste |
|---|---|
| « Ouvre un nouveau dossier » | Dossier créé sous une référence neutre (`2026-11-25-01`) ; le libellé réel se tape dans une fenêtre locale |
| « Choisis le dossier de l'affaire » | Vous désignez le dossier dans une fenêtre ; les pièces sont lues **sur place**, sans copie |
| « Travaille dans ce dossier » ou clic droit sur le dossier → Envoyer vers → « Anonymiseur - travailler dans ce dossier » | Le dossier devient le dossier de travail sans fenêtre ; il est repris ensuite sans rien demander pendant 7 jours |
| « Importe les pièces » / « les 3 derniers téléchargements » | Copie dans le dossier ; Claude ne voit que des noms de fichiers pseudonymisés |
| « Lis le presse-papiers » | Le courriel que vous avez copié est enregistré ; Claude n'en reçoit que la version pseudonymisée |
| « Montre mes derniers courriels », « importe le C2 » | Lecture de votre messagerie (IMAP, lecture seule) ; message et pièces jointes rangés dans le dossier |
| « Prépare le courrier sur mon modèle » | Votre modèle Word est rempli (styles, en-têtes, logo conservés) puis ré-identifié |
| « Mets la réponse dans le presse-papiers » | Réponse ré-identifiée prête à coller dans votre webmail, hors historique du presse-papiers Windows |
| « Lyon n'est pas une personne », « ajoute ce nom oublié » | Correction du dossier (`corriger_entite`) ; un nom à ajouter se tape dans une fenêtre locale |

PDF scannés lus par reconnaissance de caractères (OCR), Word, OpenDocument, courriels, RTF, HTML et texte pris en charge.
Un journal local trace chaque opération **sans aucune donnée en clair**.

**Règle du projet :** aucun outil ne renvoie à Claude un texte, un nom de fichier ou un chemin contenant des
données réelles. Le texte ré-identifié est écrit sur votre poste ou dans le presse-papiers, jamais dans la conversation.

---
## Nouveau dans la 1.14.0 : aperçu avant collage dans Claude Desktop (et Vibe)

Quand le texte copié contient des données à masquer, **Ctrl+V** (ou Ctrl+Alt+Maj+V) n'envoie plus rien directement :
une **fenêtre Windows locale** s'ouvre d'abord.

- **Pastilles** : une par donnée repérée (« Claire Martin-Durand → [PERSONNE_1] »…), colorées par type. Décocher une
  pastille laisse la donnée en clair.
- **Texte copié**, données surlignées : un clic sur une donnée la laisse aussi en clair.
- **« Masquer la sélection »** : sélectionnez un nom oublié, choisissez son type (Personne, Société, Adresse, Autre).
- **« Voir le texte qui sera collé »** : la version exacte que recevra l'IA.
- **« Coller le texte pseudonymisé »** (ou Ctrl+Entrée) : la fenêtre de Claude revient au premier plan et le texte
  est collé. **Annuler** (Échap) : rien n'est collé, le presse-papiers garde votre texte.

Un texte sans donnée à masquer est collé directement, comme avant. Cette fenêtre reste sur votre poste : rien ne passe
par l'IA, et le journal ne garde que des nombres. Elle fonctionne avec le serveur du cabinet comme avec le moteur local.
Réglage **« Aperçu avant collage »** de l'extension (activé par défaut) : décoché, on retrouve le collage direct.

## Nouveau dans la 1.13.0 : extension de navigateur autonome, avec aperçu avant collage

- **Rien d'autre à installer** : l'extension Chrome / Edge contient désormais son propre moteur de détection (les
  mêmes règles que l'extension Claude) et un **modèle de reconnaissance des noms en français** (CamemBERT-NER, environ
  110 Mo), exécutés dans le navigateur, **hors ligne**. Plus de fichier `.cmd`, plus d'appairage, plus besoin de garder
  Claude Desktop ouvert.
- **Aperçu avant collage** : le texte collé s'affiche d'abord dans une fenêtre de l'extension, chaque donnée repérée
  surlignée (personnes, sociétés, adresses, numéros…).
  - Un clic sur une donnée la laisse en clair.
  - Un nom oublié se sélectionne, puis **« Masquer la sélection »**.
  - **« Insérer le texte pseudonymisé »** le place dans la zone de saisie ; **Échap** annule.

  Cette fenêtre appartient à l'extension : le site ne peut pas la lire. Réglage dans les options : aperçu « si des
  données sont repérées » (par défaut), « toujours » ou « jamais ».
- **Table de correspondance chiffrée dans le navigateur** (AES-256, clé non exportable), avec un bouton pour l'effacer
  dans les options.
- Le mode **« Anonymiseur du poste »** reste disponible dans les options : il partage la table de Claude Desktop et de
  Mistral Vibe, ou utilise le serveur du cabinet. Une extension déjà appairée garde ce mode.
- **Mesure sur un jeu d'essai fictif** (45 noms de personnes et de sociétés) : 27 masqués avec les règles seules, 44
  avec le modèle.
- **Rapidité** : un courriel est traité en moins d'une seconde, une dizaine de pages en quelques secondes. Le
  chargement du modèle prend environ une seconde à l'ouverture du site.

## Nouveau dans la 1.12.0 : extension de navigateur plus simple, interrupteur et historique

- **Plus rien à installer pour les utilisateurs de Claude Desktop** : tant que Claude Desktop est ouvert avec
  l'extension Anonymiseur, l'extension de navigateur (claude.ai, ChatGPT) l'utilise directement. Installez l'extension
  Chrome / Edge, cliquez sur **Appairer** dans ses options, répondez **Oui** : c'est tout.
  `installer-pour-navigateur.cmd` ne sert plus qu'à ceux qui n'utilisent pas Claude Desktop.
- **Interrupteur marche / arrêt** en haut du panneau latéral : à l'arrêt, l'icône porte un badge rouge **« OFF »** et
  un rappel s'affiche sur claude.ai et chatgpt.com.
- **Historique des données masquées** (onglet « Historique » du panneau) : pour chaque collage ou envoi, l'heure, le
  site et le tableau des correspondances (`[PERSONNE_1]` → nom réel). Gardé **en mémoire seulement** : il s'efface à la
  fermeture du navigateur, ou par le bouton « Effacer l'historique ».
- Réglage **« Service pour l'extension de navigateur »** de l'extension Claude (activé par défaut).

## Nouveau dans la 1.11.0 : claude.ai et ChatGPT dans le navigateur

Une extension pour **Chrome** et **Edge** protège ce que vous envoyez à **claude.ai** et **chatgpt.com**. Elle s'appuie
sur l'Anonymiseur installé sur votre poste : la détection reste faite chez vous (poste ou serveur du cabinet), aucun
texte en clair ne part chez un prestataire.

| Geste sur claude.ai ou chatgpt.com | Ce qui se passe |
|---|---|
| Coller un texte (Ctrl + V, clic droit → Coller) | Pseudonymisé avant d'entrer dans la zone de saisie ; une bulle indique le nombre de données masquées |
| Taper un texte puis l'envoyer (Entrée, bouton d'envoi) | Pseudonymisé juste avant de partir |
| Joindre un fichier (glisser, coller, trombone) | **Bloqué**, sauf les copies « (pseudonymisé) » créées par clic droit → Envoyer vers → Anonymiseur |
| Lire la réponse | Cliquez sur l'icône de l'extension : un **panneau latéral** l'affiche avec les vrais noms (gardée en mémoire seulement, jamais renvoyée au site) |
| Anonymiseur local arrêté | Rien ne part : collage et envoi bloqués, avec une bulle d'explication |

Les vrais noms ne sont volontairement **pas** remis dans la page du site, qui pourrait les lire : ils restent dans le
panneau de l'extension, sur votre poste.

**Installation de l'extension dans le navigateur**

## 📦 [Télécharger l'extension pour un navigateur Chrome](https://chromewebstore.google.com/detail/anonymiseur-cabinet-pour/jaedcbmaoaibfaepfdbilbahlfldhahj?authuser=0&hl=fr)

Installez-la depuis le Chrome Web Store, puis actualisez vos onglets claude.ai / chatgpt.com : c'est tout. Depuis la
1.13, rien d'autre n'est à installer.

**Installation manuelle (Chrome ou Edge) :**
1. Téléchargez ce dépôt (bouton vert **Code → Download ZIP**) et décompressez-le.
2. Ouvrez `chrome://extensions` (ou `edge://extensions`), activez le **Mode développeur**, cliquez sur **« Charger
   l'extension non empaquetée »** et choisissez le dossier **`navigateur`**.
3. Actualisez vos onglets claude.ai / chatgpt.com.

**Partager la table de Claude Desktop ou de Vibe (facultatif)** : options de l'extension → **« Anonymiseur du poste »**
→ **Appairer** : une fenêtre Windows s'ouvre, vérifiez que le code est le même, répondez **Oui**. Il faut alors Claude
Desktop (extension Anonymiseur 1.12 ou plus) ouvert, ou le service installé par `vibe\installer-pour-navigateur.cmd`
de l'archive Vibe. Seule cette extension, autorisée par vous, peut ensuite utiliser l'Anonymiseur ; aucune page Web ne le peut.

Limites : les sites changent régulièrement leur page ; si un geste n'est plus protégé, une mise à jour de l'extension
sera nécessaire. Ce que vous tapez reste visible du site **avant** l'envoi (brouillon). Relisez toujours avant d'envoyer.

## Nouveau dans la 1.10.0 : Ctrl + V protégé et lecture en clair

| Geste | Ce qui se passe |
|---|---|
| **Ctrl + V** dans Claude Desktop (ou Vibe Desktop) | Le texte copié est **pseudonymisé d'office** avant d'être collé : plus de raccourci à retenir, plus d'oubli. Une bulle s'affiche seulement si des données ont été masquées. Partout ailleurs (Word, messagerie…), Ctrl + V reste un collage ordinaire. |
| Ctrl + V d'un **fichier** ou d'une **image** dans Claude | **Bloqué**, avec une bulle d'explication : un fichier se joint par clic droit → Envoyer vers → « Anonymiseur - copie pseudonymisée » ; une image ne peut pas être pseudonymisée (pour la coller quand même : clic droit → Coller). |
| Copier une réponse de Claude, puis **Ctrl + Alt + Maj + R** | Une fenêtre **« lecture en clair »** affiche la réponse avec les vrais noms (boutons Copier et Fermer) ; les vrais noms sont aussi placés dans le presse-papiers. Cette fenêtre est locale : rien n'est envoyé à l'IA. |

Réglages (activés par défaut) : **« Ctrl+V pseudonymisé automatiquement dans Claude »** et **« Fenêtre lecture en clair »**.
Ils nécessitent les « Raccourcis Windows ». La détection reste faite sur votre poste ou votre serveur : aucun texte en clair
ne part chez un prestataire.

## Nouveau dans la 1.9 : la même extension dans Mistral Vibe Desktop

L'Anonymiseur fonctionne aussi avec **Mistral Vibe Desktop** (mode Code, sessions locales), avec les mêmes outils, la
même détection, les mêmes tables de correspondance et les mêmes marqueurs que dans Claude.

**Installation de l'extension spécifiquement pour Mistral Vibe Desktop (Windows)**

1. Installez **Node.js** (version LTS, [nodejs.org](https://nodejs.org)) : Vibe ne le fournit pas, contrairement à Claude Desktop.
2. Téléchargez [`paquets/anonymiseur-vibe-1.14.0.zip`](https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/raw/main/paquets/anonymiseur-vibe-1.14.0.zip),
   décompressez-le, puis double-cliquez sur **`vibe\installer-pour-vibe.cmd`**.
3. Une fenêtre s'ouvre : adresse du serveur et **clé d'API** (ou « Moteur local »), dossier racine des affaires, case
   **« Verrouiller le dossier racine pour Vibe »** (laissez-la cochée). Si l'extension est déjà installée dans Claude
   Desktop, ses réglages non secrets sont repris ; la clé se retape (sur le serveur Ubuntu :
   `sudo grep ANON_API_KEY /etc/anonymiseur/anonymiseur.env`). Elle est chiffrée par Windows, jamais écrite en clair.
4. Fermez puis rouvrez Vibe Desktop ; ouvrez une session locale **sur le dossier verrouillé** (ou un de ses
   sous-dossiers), puis demandez par exemple « Liste les pièces du dossier ».

**Comment ça marche.** Vibe Desktop sous Windows ne sait pas lancer une extension locale (erreur
`mcp_transport_failed`, y compris pour d'autres extensions que celle-ci). L'Anonymiseur tourne donc **en tâche de fond**,
sans fenêtre, à partir de l'ouverture de session Windows (raccourci « Anonymiseur pour Vibe » du dossier Démarrage) ;
il n'écoute que le poste lui-même (`127.0.0.1`), exige un jeton secret et refuse toute requête venant d'une page Web.
Vibe s'y connecte comme à un connecteur.

**Le dossier verrouillé, protection indispensable.** Vibe est un agent de programmation : dans une session ordinaire,
il lit les fichiers **en clair** et envoie au modèle l'**arborescence du dossier** (donc les noms de fichiers). Vibe
Desktop ne permet pas de choisir un agent personnalisé : c'est le **dossier** qui protège. Dans un dossier verrouillé
(fichier `.vibe\config.toml` posé par l'installateur), toute session n'a que les outils de l'Anonymiseur — lecture
directe des fichiers et commandes refusées — et Vibe n'envoie ni l'arborescence ni les détails du poste.

> **Précautions propres à Vibe Desktop**
> - **N'ouvrez jamais une session Vibe sur un dossier client non verrouillé.**
> - Le **nom du dossier** de la session reste visible du modèle : travaillez dans des dossiers d'affaires à référence
>   neutre (« 2026-11-25-01 », créés par « Ouvre un nouveau dossier »), pas dans un dossier nommé d'après le client.
> - Vibe Desktop n'applique pas les consignes de l'extension : s'il vous propose de **coller ou glisser** un document
>   dans la conversation, refusez ; demandez-lui d'utiliser les outils de l'Anonymiseur.
> - Le mode **Work** de Vibe Desktop n'a pas accès à l'extension : utilisez le mode **Code**, session locale.

| Fichier du dossier `vibe` | Rôle |
|---|---|
| `installer-pour-vibe.cmd` | Copie l'extension, ouvre les réglages, la lance en tâche de fond, la déclare dans Vibe (configuration sauvegardée, autres entrées intactes), verrouille le dossier racine |
| `reglages-vibe.cmd` | Rouvre la fenêtre des réglages (nouvelle clé, autre serveur, moteur local) et relance l'extension |
| `verrouiller-un-dossier-pour-vibe.cmd` | Verrouille un autre dossier |
| `desinstaller-de-vibe.cmd` | Arrête l'extension, retire verrous, lancement automatique et déclaration dans Vibe ; réglages et tables de correspondance conservés |

Les raccourcis Ctrl + Alt + Maj + V / R et « Envoyer vers » restent communs : si Claude et Vibe sont ouverts ensemble,
une seule copie de l'extension les prend en charge.

## Nouveau dans la 1.8.0 : le dossier de travail se gère tout seul

Vous désignez le dossier d'une affaire une fois ; ensuite, plus aucune fenêtre ne vous le redemande.

| Geste | Ce qui se passe |
|---|---|
| « Choisis le dossier de l'affaire » (première fois) | Une fenêtre s'ouvre ; le dossier choisi devient le **dossier de travail** |
| Les fois suivantes | Claude reprend ce dossier **sans rien demander**, pendant 7 jours après sa dernière utilisation (réglage « Durée de mémoire du dossier courant ») |
| « Change de dossier » | La fenêtre s'ouvre de nouveau pour désigner une autre affaire |
| « Importe les pièces » et vous choisissez des fichiers | Leur dossier devient le dossier de travail : les fichiers déjà rangés dans vos dossiers d'affaires sont **lus sur place, sans copie** ; seuls ceux venus d'ailleurs (Téléchargements, bureau…) sont copiés dans le dossier de travail |
| Clic droit sur un dossier (ou un fichier) → **Envoyer vers → « Anonymiseur - travailler dans ce dossier »** | Le dossier devient le dossier de travail de Claude, sans aucune fenêtre ; demandez ensuite « liste les pièces » |
| Clic droit sur un fichier → **Envoyer vers → « Anonymiseur - copie pseudonymisée »** | En plus de la copie, le dossier du fichier devient le dossier de travail |

Les livrables sont toujours enregistrés dans le dossier d'origine des pièces. Un sous-dossier d'une affaire créée par
l'extension (« Pièces », etc.) est rattaché à l'affaire : mêmes marqueurs, même table de correspondance.
Claude ne voit toujours ni le nom réel du dossier ni son chemin.

## Nouveau dans la 1.7.0 : coller pseudonymisé et « Envoyer vers »

Ce que vous tapez, collez ou glissez dans la zone de saisie de Claude part tel quel : aucune extension ne peut
filtrer ce champ. La 1.7.0 ajoute deux gestes qui remplacent le collage et la pièce jointe :

| Geste | Ce qui se passe |
|---|---|
| Copier un texte, puis **Ctrl + Alt + Maj + V** dans la conversation | Le texte copié est pseudonymisé sur le poste (mêmes marqueurs que le dossier courant), puis c'est cette version qui est collée. Une notification indique le nombre de données masquées. |
| Copier la réponse de Claude, puis **Ctrl + Alt + Maj + R** | Les vrais noms sont remis dans le presse-papiers (exclu de l'historique Windows) : collez dans votre messagerie. |
| Clic droit sur un fichier → **Envoyer vers → « Anonymiseur - copie pseudonymisée »** | Une copie texte pseudonymisée est créée à côté du fichier (OCR compris pour les PDF scannés), avec un nom lui-même pseudonymisé : glissez cette copie dans Claude. |

Les raccourcis fonctionnent tant que Claude Desktop est ouvert ; une icône en forme de bouclier dans la zone de
notification signale qu'ils sont actifs. Réglage **« Raccourcis Windows »** (activé par défaut) pour les
désactiver ; l'entrée « Envoyer vers » est alors retirée. Si vous désinstallez l'extension, supprimez à la main
l'entrée « Anonymiseur - copie pseudonymisée » de `%APPDATA%\Microsoft\Windows\SendTo`.
Rien ne vous empêche de coller l'original par erreur avec Ctrl + V : ces gestes réduisent le risque sans le supprimer.

## Deux façons de faire tourner la détection

1. **Via la moteur local (recommandé pour un cabinet sans serveur)** — tout se passe dans l'extension, sur le poste :
   - des **règles** éprouvées (formats d'identifiants avec contrôle de clé, adresses, civilités, sociétés, montants et
     références juridiques protégés…) ;
   - Optionnel : vous pouvez ajouter un **petit modèle de langue local via [Ollama](https://ollama.com)** pour
     reconnaître les noms de personnes et de sociétés sans indice formel (« Marine Marchande confirme… »,
     « la SAS Lumière a cessé les paiements ») ;
   - une **table de correspondance chiffrée par affaire** (AES-256-GCM), dont la clé est protégée par Windows (DPAPI).
     
2. **Via un serveur d'anonymisation** (dossier `serveur-ubuntu/`) — pour un cabinet qui dispose d'un serveur Linux : mêmes
   règles, reconnaissance des noms par spaCy, OCR par ocrmypdf, interface web. Les deux moteurs donnent des résultats
   identiques (vérifié par `tests/comparer-moteurs.js`).

---
### Pourquoi ajouter un petit modèle avec Ollama, plutôt qu'utiliser les règles seules de l'extension ?

Les règles ne voient un nom que s'il a une forme reconnaissable (« M. Dupont », « Jean DUPONT » ...etc.). 
Dans un courriel ou un compte rendu, les noms apparaissent parfois nus : sans modèle de langue, ils **fuiraient**. 

**Sur les tests, avec exemples fictifs :**

| Configuration | Données restées en clair | Mots masqués à tort |
|---|---|---|
| Règles seules | 12 sur 47 | 0 |
| Règles + petit modèle de 4 milliards de paramètres (Ollama) | 0 à 1 sur 47 | 0 |

Pourquoi un **petit** modèle LLM (3 à 4 milliards de paramètres, environ 2,5 à 3 Go) : il tourne sur un ordinateur ordinaire,
sans carte graphique, et il suffit pour repérer des noms. 

Pourquoi **Ollama** : le modèle tourne sur votre poste (ou sur une machine de votre réseau), gratuitement, sans abonnement 
ni envoi de données. L'extension refuse toute adresse Internet et les modèles « cloud » d'Ollama, et ne retient un nom 
proposé par le modèle que s'il figure mot pour mot dans le texte.

Détails et mesures : [`prototype-autonome/RESULTATS.md`](prototype-autonome/RESULTATS.md).

## Installation du serveur d'anonymisation Ubuntu (facultatif)

Le serveur n'est pas obligatoire : sans lui, l'extension fonctionne avec le **Moteur local**, sur le poste. Il sert au
cabinet qui veut une détection plus fine (spaCy) et une table de correspondance commune à plusieurs postes.

**Prérequis** : un ordinateur ou une machine virtuelle sous **Ubuntu** (22.04 ou 24.04) sur le réseau du cabinet,
avec un compte autorisé à utiliser `sudo`.

1. Téléchargez [`paquets/anonymiseur-serveur-1.3.0.tar.gz`](paquets/).
2. Depuis PowerShell, sur le poste Windows, dans le dossier où se trouve l'archive (remplacez `utilisateur` et
   l'adresse du serveur) :
   ```
   scp anonymiseur-serveur-1.3.0.tar.gz utilisateur@192.168.1.50:
   ssh -t utilisateur@192.168.1.50 "tar xzf anonymiseur-serveur-1.3.0.tar.gz && sudo bash anonymiseur-serveur-1.3.0/install.sh"
   ```
   Le mot de passe Ubuntu est demandé ; le script installe tout (Python, spaCy et son modèle français, OCR des PDF
   scannés) et démarre le service automatiquement.
3. Notez la **clé d'API** affichée à la fin. Pour la retrouver plus tard, sur le serveur :
   `sudo grep ANON_API_KEY /etc/anonymiseur/anonymiseur.env`
4. Dans les réglages de l'extension (Claude Desktop → Paramètres → Extensions → Anonymiseur → Configurer) :
   **Adresse du serveur** `http://192.168.1.50:8765` (l'adresse de votre serveur), **Clé d'API**, et **Moteur local**
   décoché. Pour Vibe et le navigateur : mêmes valeurs dans la fenêtre de `reglages-vibe.cmd`.
5. Nouvelle conversation : « Vérifie l'anonymiseur » → « serveur joignable » et « Clé d'API : acceptée ».

Si un pare-feu est actif sur le serveur, ouvrez le port **8765** au réseau local, et à lui seul.

**Mise à jour d'un serveur existant** : les deux mêmes commandes avec la nouvelle archive. `install.sh` conserve la clé
d'API, la clé de chiffrement, les réglages et la table de correspondance (copie de sécurité faite avant la mise à jour).
Détails : [`serveur-ubuntu/LISEZMOI.md`](serveur-ubuntu/LISEZMOI.md).

---
## Dépannage

| Ce que vous constatez | Cause probable et solution |
|---|---|
| Un **bip** quand vous appuyez sur `Ctrl` + `Alt` + `Maj` + `V`, et rien n'est collé | Le raccourci est bien reçu, mais l'extension a rencontré une erreur : le bip est le son de sa notification d'avertissement. Rendez les notifications visibles (étape 6 de l'installation) pour lire le message. Le plus souvent : **adresse du serveur** incorrecte (voir la ligne suivante), ou presse-papiers sans texte. |
| « Serveur d'anonymisation injoignable (http://127.0.0.1:8765) » | L'adresse du serveur est restée sur sa valeur par défaut. Réglages de l'extension → **Adresse du serveur d'anonymisation** → mettez celle de votre serveur (`http://192.168.1.10:8765`, par exemple), ou cochez **Moteur local**. |
| « Clé d'API refusée » | Recopiez la clé du serveur (`sudo grep ANON_API_KEY /etc/anonymiseur/anonymiseur.env`) dans les réglages de l'extension. |
| Aucune icône de bouclier près de l'horloge | Les raccourcis ne sont pas actifs : vérifiez le réglage **Raccourcis Windows**, puis quittez complètement Claude Desktop (icône près de l'horloge → Quitter) et rouvrez-le. Si une autre application utilise déjà la même combinaison de touches, Windows refuse de l'attribuer à l'Anonymiseur. |
| Le texte collé n'utilise pas les marqueurs de l'affaire | Les raccourcis suivent le **dossier courant** de l'extension. Faites d'abord choisir le dossier dans Claude. Le dossier courant est oublié après 12 heures sans utilisation. |
| Deux extensions « Anonymiseur (cabinet) » dans Claude après une mise à jour | Claude identifie une extension par son nom d'auteur. Gardez la version la plus récente et désinstallez l'autre, puis vérifiez ses réglages (adresse du serveur, clé). |
| « Envoyer vers » répond que Claude Desktop n'est pas ouvert | La copie pseudonymisée est produite par l'extension : ouvrez Claude Desktop, puis recommencez. |
| « Reconnaissance des noms inactive » | Ollama n'est pas démarré, ou le modèle n'est pas téléchargé (`ollama pull ministral-3:3b`). Les règles continuent de s'appliquer : relisez les noms. |

---
## Vérifications

```
node --test tests/extension.test.js      # 34 tests de l'extension (données fictives)
node tests/verifier-raccourcis-windows.js # raccourcis et « Envoyer vers » en conditions réelles (Windows)
node tests/comparer-moteurs.js           # moteur local et serveur : résultats identiques
cd serveur-ubuntu && python -m tests.test_moteur
```

---
## Et avec ChatGPT ou Mistral ?

L'extension parle MCP, un protocole ouvert que d'autres assistants commencent à utiliser ; seul son emballage
(paquet `.mcpb`, page de réglages) est propre à Claude Desktop. État des lieux en novembre 2026 :

| Assistant | Possible ? | Ce qu'il faudrait |
|---|---|---|
| **Mistral Vibe Desktop** (mode Code, sessions locales) | **Oui, depuis la 1.9** | Installateur `vibe/installer-pour-vibe.cmd` : extension en tâche de fond et dossier verrouillé (voir « Nouveau dans la 1.9 ») |
| **ChatGPT** (chatgpt.com) et **claude.ai** dans le navigateur | **Oui, depuis la 1.11.0** (sans rien installer d'autre depuis la 1.13.0) | Extension Chrome / Edge (voir « Nouveau dans la 1.13.0 » et « 1.11.0 ») ; l'application ChatGPT de bureau n'est pas couverte |

En attendant, les gestes **Ctrl + Alt + Maj + V** (coller pseudonymisé), **Ctrl + Alt + Maj + R** (remettre les vrais noms)
et **Envoyer vers → « Anonymiseur - copie pseudonymisée »** fonctionnent dans n'importe quelle fenêtre, y compris
ChatGPT ou Le Chat de Mistral, tant que Claude Desktop est ouvert : le texte collé ou le fichier joint n'y part que sous
sa forme pseudonymisée.

## Limites

- **Ce que vous tapez ou collez avec `Ctrl` + `V` directement dans la conversation, et les fichiers que vous y glissez, ne
  sont pas filtrés** : collez avec `Ctrl` + `Alt` + `Maj` + `V`, dites « lis le presse-papiers », ou utilisez « Envoyer vers ».
- La reconnaissance des noms par un petit modèle prend environ 15 à 30 s par page sur un portable sans carte graphique.
- L'OCR peut déformer un nom propre, qui échappe alors au masquage : relisez les PDF scannés.
- Un PDF contenant déjà des marqueurs ne peut pas être ré-identifié : faites produire un Word.
- si le mot « Claude » est masqué dans un texte que vous collez, vous pouvez : demander à Claude de corriger le dossier
  (« Claude n'est pas une personne », avec l'outil corriger_entite) ; ou coller ce texte tel quel par
  clic droit → Coller, s'il ne contient aucune donnée client.

---
## Licence

Copyright © 2026 Timo Rainio. Logiciel libre : vous pouvez le redistribuer et le modifier selon les termes de la
**GNU Affero General Public License** version 3 ou ultérieure (fichier [LICENSE](LICENSE)).

Conformément à l'article 7 (b) et (c) de la licence, la mention
**« AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat »** doit être conservée dans toute copie ou
version dérivée, ainsi que dans les mentions légales affichées par le logiciel (voir [NOTICE](NOTICE)). Si vous
mettez une version modifiée à disposition d'utilisateurs à travers un réseau, vous devez leur donner accès à son
code source (article 13).

Ce logiciel est fourni sans aucune garantie. Il ne constitue pas un conseil juridique ; son utilisation ne dispense
pas des obligations déontologiques et réglementaires (secret professionnel, RGPD) qui pèsent sur chaque utilisateur.

---

Historique des versions et notes techniques : [`NOTES-VERSIONS.md`](NOTES-VERSIONS.md). L'ancien proxy « AxiorHub
Pseudonymisation Claude » pour Claude Code (octobre 2026) est conservé dans [`archives/`](archives/).
