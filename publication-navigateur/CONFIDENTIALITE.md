# Politique de confidentialité — Anonymiseur (cabinet) pour claude.ai et ChatGPT

*AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat. Logiciel libre (GNU AGPL v3 ou ultérieure).*
*Dernière mise à jour : 30 novembre 2026.*

## En bref

L'extension **ne collecte, ne transmet et ne vend aucune donnée** à son auteur ni à un tiers. Elle n'a ni serveur,
ni compte utilisateur, ni mesure d'audience, ni publicité. Tout se passe sur l'ordinateur de l'utilisateur.

## Ce que fait l'extension

Sur **claude.ai** et **chatgpt.com** uniquement, l'extension :

1. lit le texte que l'utilisateur **colle** ou **envoie** dans la zone de saisie du site ;
2. le transmet à l'**Anonymiseur installé sur le même ordinateur** (adresse locale `http://127.0.0.1`, jamais Internet),
   qui remplace les données identifiantes (noms, sociétés, adresses, numéros…) par des marqueurs neutres
   (`[PERSONNE_1]`, `[SOCIETE_1]`…) ;
3. remet ce texte pseudonymisé dans la zone de saisie, que l'utilisateur envoie ensuite au site ;
4. lit les **réponses** affichées par le site et, si elles contiennent des marqueurs, demande à l'Anonymiseur local
   d'y remettre les vraies valeurs, pour les afficher **dans le panneau latéral de l'extension**, sur l'ordinateur de
   l'utilisateur ; ces vraies valeurs ne sont jamais réinjectées dans la page du site ;
5. bloque les fichiers que l'utilisateur tenterait de joindre, sauf les copies déjà pseudonymisées.

L'Anonymiseur local détecte les données sur l'ordinateur de l'utilisateur, ou sur le serveur que celui-ci a lui-même
installé dans son réseau (par exemple le serveur de son cabinet). L'auteur de l'extension n'y a aucun accès.

## Données conservées, et où

| Donnée | Où | Durée |
|---|---|---|
| Jeton d'appairage et port de l'Anonymiseur local | stockage de l'extension sur l'ordinateur (`chrome.storage.local`) | jusqu'à la désinstallation |
| Historique des données masquées : heure, site, marqueurs et vraies valeurs correspondantes (50 entrées au plus) | **mémoire** du navigateur (`chrome.storage.session`), jamais sur disque | effacé à la fermeture du navigateur ou par « Effacer l'historique » |
| Interrupteur marche / arrêt | stockage de l'extension (`chrome.storage.local`) | jusqu'à la désinstallation |
| Réponses ré-identifiées affichées dans le panneau (20 au plus) | **mémoire** du navigateur (`chrome.storage.session`), jamais sur disque | effacées à la fermeture du navigateur |
| Table de correspondance entre marqueurs et vraies valeurs | **Anonymiseur local**, chiffrée, sur l'ordinateur ou le serveur de l'utilisateur | gérée par l'utilisateur |
| Journal des opérations | Anonymiseur local, **sans aucune donnée en clair** (types et nombres seulement) | géré par l'utilisateur |

## Autorisations demandées

- **Accès à claude.ai et chatgpt.com** : intercepter le collage et l'envoi pour pseudonymiser, lire les réponses.
- **Accès à `http://127.0.0.1`** : dialoguer avec l'Anonymiseur installé sur l'ordinateur. Aucun autre serveur n'est contacté.
- **Stockage** : conserver le jeton d'appairage et, en mémoire, les réponses du panneau.
- **Panneau latéral** : afficher les réponses avec les vraies valeurs, hors de la page du site.
- **Lecture du presse-papiers** : uniquement quand l'utilisateur clique sur « Remettre les vrais noms dans le texte copié ».

## Ce que l'extension ne fait pas

- Elle n'envoie rien à son auteur, ni à aucun service autre que l'Anonymiseur local.
- Elle n'agit sur aucun autre site que claude.ai et chatgpt.com.
- Elle ne lit pas l'historique de navigation, les mots de passe ni les cookies.
- Elle n'empêche pas le site de voir ce que l'utilisateur tape **avant** l'envoi : relisez toujours vos messages.

## Contact

Questions et signalements : [page « Issues » du dépôt GitHub](https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation/issues).
Code source : <https://github.com/Arthur-Llevelys/Claude-Pluging-pseudomisation>.
