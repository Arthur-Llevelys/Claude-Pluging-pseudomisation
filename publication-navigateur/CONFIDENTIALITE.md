# Politique de confidentialité — Anonymiseur (cabinet) pour claude.ai et ChatGPT

*AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat. Logiciel libre (GNU AGPL v3 ou ultérieure).*
*Dernière mise à jour : 30 novembre 2026 (version 1.13.0).*

## En bref

L'extension **ne collecte, ne transmet et ne vend aucune donnée** à son auteur ni à un tiers. Elle n'a ni serveur,
ni compte utilisateur, ni mesure d'audience, ni publicité. Tout se passe sur l'ordinateur de l'utilisateur.

## Ce que fait l'extension

Sur **claude.ai** et **chatgpt.com** uniquement, l'extension :

1. lit le texte que l'utilisateur **colle** ou **envoie** dans la zone de saisie du site ;
2. y repère les données identifiantes (noms, sociétés, adresses, numéros…) et les remplace par des marqueurs neutres
   (`[PERSONNE_1]`, `[SOCIETE_1]`…). Ce traitement est fait :
   - par défaut, par le **moteur intégré à l'extension** : des règles et un modèle de reconnaissance des noms
     (CamemBERT-NER) livrés avec l'extension et exécutés dans le navigateur, **sans aucune connexion réseau** ;
   - ou, si l'utilisateur le choisit dans les options, par l'**Anonymiseur installé sur le même ordinateur**
     (adresse locale `http://127.0.0.1`, jamais Internet), lui-même éventuellement relié au serveur que l'utilisateur a
     installé dans son propre réseau (par exemple celui de son cabinet) ;
3. avant de coller, affiche un **aperçu** dans une fenêtre propre à l'extension (que le site ne peut pas lire) : les
   données repérées y sont surlignées, l'utilisateur peut en laisser en clair ou en masquer d'autres ;
4. remet le texte pseudonymisé dans la zone de saisie, que l'utilisateur envoie ensuite au site ;
5. lit les **réponses** affichées par le site et, si elles contiennent des marqueurs, y remet les vraies valeurs pour
   les afficher **dans le panneau latéral de l'extension**, sur l'ordinateur de l'utilisateur ; ces vraies valeurs ne
   sont jamais réinjectées dans la page du site ;
6. bloque les fichiers que l'utilisateur tenterait de joindre, sauf les copies déjà pseudonymisées.

L'auteur de l'extension n'a accès à aucune de ces données.

## Données conservées, et où

| Donnée | Où | Durée |
|---|---|---|
| Table de correspondance entre marqueurs et vraies valeurs (moteur intégré) | stockage de l'extension sur l'ordinateur (IndexedDB), **chiffrée** (AES-256-GCM, clé non exportable gardée par le navigateur) | jusqu'à « Effacer la table de correspondance » ou la désinstallation |
| Table de correspondance (mode « Anonymiseur du poste ») | Anonymiseur local, chiffrée, sur l'ordinateur ou le serveur de l'utilisateur | gérée par l'utilisateur |
| Aperçu en cours (texte collé et données repérées) | **mémoire** du navigateur (`chrome.storage.session`), jamais sur disque | effacé à la validation ou à l'annulation, au plus une heure |
| Historique des données masquées : heure, site, marqueurs et vraies valeurs correspondantes (50 entrées au plus) | **mémoire** du navigateur (`chrome.storage.session`), jamais sur disque | effacé à la fermeture du navigateur ou par « Effacer l'historique » |
| Réponses ré-identifiées affichées dans le panneau (20 au plus) | **mémoire** du navigateur (`chrome.storage.session`), jamais sur disque | effacées à la fermeture du navigateur |
| Réglages (moteur choisi, aperçu, interrupteur marche / arrêt, jeton d'appairage et port de l'Anonymiseur local) | stockage de l'extension sur l'ordinateur (`chrome.storage.local`) | jusqu'à la désinstallation |
| Journal des opérations (mode « Anonymiseur du poste ») | Anonymiseur local, **sans aucune donnée en clair** (types et nombres seulement) | géré par l'utilisateur |

## Autorisations demandées

- **Accès à claude.ai et chatgpt.com** : intercepter le collage et l'envoi pour pseudonymiser, afficher l'aperçu, lire les réponses.
- **Accès à `http://127.0.0.1`** : dialoguer avec l'Anonymiseur installé sur l'ordinateur, si l'utilisateur choisit ce mode. Aucun autre serveur n'est contacté.
- **Document hors écran (offscreen)** : exécuter le moteur intégré et le modèle de reconnaissance des noms (WebAssembly) dans une page invisible de l'extension.
- **Stockage** : conserver les réglages, la table de correspondance chiffrée et, en mémoire, l'aperçu, l'historique et les réponses du panneau.
- **Panneau latéral** : afficher les réponses avec les vraies valeurs, hors de la page du site.
- **Lecture du presse-papiers** : uniquement quand l'utilisateur clique sur « Remettre les vrais noms dans le texte copié ».

## Ce que l'extension ne fait pas

- Elle n'envoie rien à son auteur, ni à aucun service autre que, si l'utilisateur le choisit, l'Anonymiseur local.
- Elle ne télécharge aucun code ni modèle : tout est livré avec l'extension.
- Elle n'agit sur aucun autre site que claude.ai et chatgpt.com.
- Elle ne lit pas l'historique de navigation, les mots de passe ni les cookies.
- Elle n'empêche pas le site de voir ce que l'utilisateur tape **avant** l'envoi : relisez toujours vos messages.

## Composants tiers

Modèle CamemBERT-NER (Jean-Baptiste Polle, licence MIT ; version ONNX de Xenova), transformers.js (Hugging Face,
Apache 2.0) et onnxruntime-web (Microsoft, MIT), livrés dans l'extension et exécutés localement.

## Contact

Questions et signalements : [page « Issues » du dépôt GitHub](https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/issues).
Code source : <https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation>.
