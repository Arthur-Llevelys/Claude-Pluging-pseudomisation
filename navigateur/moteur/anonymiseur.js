// FICHIER GÉNÉRÉ par outils/construire-navigateur.js à partir de server/moteur/*.js : ne pas le modifier à la main.
// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
const DONNEES = {"institutions.txt":"# Institutions et textes désignés par plusieurs mots : jamais une société ni une personne.\n# Une expression par ligne. Comparaison sans casse ni accents.\n# Pour en ajouter sans toucher au code : /etc/anonymiseur/ne_jamais_masquer.txt\nBanque de France\nUnion européenne\nCommission européenne\nParlement européen\nConseil de l'Europe\nCour européenne des droits de l'homme\nCour de justice de l'Union européenne\nOrganisation des Nations unies\nConseil constitutionnel\nConseil d'État\nCour de cassation\nCour des comptes\nCour d'appel\nCour administrative d'appel\nTribunal judiciaire\nTribunal de commerce\nTribunal des activités économiques\nTribunal administratif\nConseil de prud'hommes\nJuge de l'exécution\nJuge aux affaires familiales\nMinistère public\nParquet général\nAutorité de la concurrence\nAutorité des marchés financiers\nDirection générale des finances publiques\nDirection générale du travail\nInspection du travail\nDéfenseur des droits\nAssemblée nationale\nJournal officiel\nTrésor public\nSécurité sociale\nAssurance maladie\nCaisse d'allocations familiales\nCaisse primaire d'assurance maladie\nPôle emploi\nFrance Travail\nÉducation nationale\nOrdre des avocats\nConseil national des barreaux\nBarreau de Lyon\nBarreau de Paris\nChambre des notaires\nChambre de commerce et d'industrie\nRegistre du commerce et des sociétés\nRegistre national des entreprises\nCode civil\nCode de commerce\nCode du travail\nCode pénal\nCode de procédure civile\nCode de procédure pénale\nCode de la consommation\nCode de la construction et de l'habitation\nCode général des impôts\nCode monétaire et financier\nCode de la sécurité sociale\nPrésident Directeur Général\nDirecteur Général\nDirecteur Juridique\n","mots_courants.txt":"# Mots courants qui ne sont JAMAIS, à eux seuls, un nom de personne ou de société.\n# Un par ligne ou plusieurs séparés par des espaces. Comparaison sans casse ni accents.\n# Cette liste est livrée avec l'application. Pour l'étendre sans toucher au code, ajoutez vos\n# mots dans /etc/anonymiseur/mots_courants.txt puis redémarrez le service.\n\n# --- en-têtes de courriel et de courrier\nobjet subject sujet from to cc cci bcc date sent envoye envoyee recu recue de a re tr fw fwd\nexpediteur destinataire destinataires copie reponse transfert piece pieces jointe jointes\nbonjour bonsoir cordialement salutations merci urgent important confidentiel rappel relance\n\n# --- argent, créances, comptabilité\ncreance creances montant montants solde soldes total totaux sous-total acompte acomptes\necheance echeances echeancier loyer loyers charges charge provision provisions depot garantie\ncaution cautions honoraires frais interets interet penalite penalites indemnite indemnites\nprejudice prejudices dommages remboursement paiement paiements reglement reglements virement\nvirements prelevement cheque cheques facture factures devis avoir avoirs note debit credit\ndette dettes impaye impayes impayee impayees arriere arrieres capital principal accessoire\naccessoires tva taxe taxes remise rabais escompte majoration minoration retenue budget exercice\ncompte comptes bilan resultat recette recettes depense depenses tresorerie\n\n# --- procédure et rédaction juridique\nfaits procedure discussion moyens dispositif pretentions demande demandes defense replique\nconclusions conclusion introduction contexte synthese resume observations remarques attention\nnota exemple annexe annexes bordereau piece communication signification notification\ncitation assignation requete ordonnance jugement arret decision avis recours appel pourvoi\naudience plaidoirie delibere mediation conciliation transaction protocole accord contrat\ncontrats avenant clause clauses article articles alinea paragraphe chapitre section titre\npreambule definitions obligations responsabilite resiliation resolution nullite prescription\nforclusion mise demeure sommation commandement saisie execution titre executoire\ndemandeur demanderesse defendeur defenderesse appelant appelante intime intimee requerant\nrequerante partie parties adverse creancier creanciere debiteur debitrice bailleur bailleresse\npreneur locataire locataires proprietaire proprietaires coproprietaire coproprietaires\nvendeur vendeuse acquereur acheteur cedant cessionnaire mandant mandataire employeur salarie\nsalariee client cliente clients confrere consoeur conseil avocat avocate\n\n# --- dispositif des décisions et abréviations de citation\ncondamne condamnons deboute deboutons ordonne ordonnons rejette rejetons confirme infirme\nconstate constatons dit disons declare declarons juge jugeons statuant depens motifs moyen\nattendu considerant vu cass civ com soc crim bull req ass plen obs ibid op cit cf ex etc\nqpc litige solution amiable delai delais\n\n# --- fonctions, adjectifs et noms génériques d'organisation\ngeneral generale generaux juridique juridiques adjoint adjointe delegue deleguee national\nnationale regional regionale departemental departementale municipal municipale central\ncentrale international internationale europeen europeenne francais francaise public publique\nprive privee commercial commerciale industriel industrielle medical medicale hospitalier\nuniversitaire superieur superieure financier financiere technique administratif\nbanque assurance assurances mutuelle caisse agence cabinet groupe association syndicat\nfederation administration ministere prefecture mairie finances concurrence direction autorite\nprestataire fournisseur sous-traitant beneficiaire souscripteur assure assureur victime tiers\ndecision decisions comite commission conseil bureau siege etablissement succursale filiale\n\n# --- immeuble et copropriété\nlot lots cave caves parking parkings garage garages box appartement appartements studio local\nlocaux bureau bureaux commerce commerces batiment batiments etage etages escalier porte entree\nhall loge grenier combles jardin terrasse balcon chaufferie ascenseur toiture facade parties\ncommunes privatives tantiemes quote-part copropriete syndic syndicat assemblee resolution vote\nmajorite unanimite travaux ravalement entretien sinistre degat degats eaux\n\n# --- tableaux et documents\ntableau colonne ligne lignes numero reference references libelle designation description\nquantite prix unitaire nombre taux duree periode debut fin statut etat type nature categorie\ncommentaire commentaires observation remarque nom prenom adresse telephone courriel email\nsignature cachet fait lu approuve bon\n\n# --- temps\nannee annees mois trimestre semestre semaine jour jours aujourd hui hier demain\njanvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre\nlundi mardi mercredi jeudi vendredi samedi dimanche\n\n# --- divers fréquents en tête de phrase\nnous vous ils elles notre votre nos vos leur leurs son sa ses mon ma mes ce cet cette ces\nvoici voila ci-joint ci-dessus ci-dessous ainsi donc cependant toutefois neanmoins enfin\npremierement deuxiemement troisiemement suite selon conformement concernant suivant\nmadame monsieur mesdames messieurs maitre cher chere chers\n","sigles.txt":"# Sigles courants qui ne sont jamais un nom de famille en capitales ni une société.\n# (« Son IBAN », « Votre RIB », « Voir PJ » ne sont pas des « Prénom NOM ».)\n# Pour en ajouter : /etc/anonymiseur/mots_courants.txt\n\n# --- identifiants et banque\nIBAN BIC RIB SWIFT SEPA SIREN SIRET RCS TVA NIR NIF KBIS APE NAF INSEE URSSAF RNE RNCS BODACC\n\n# --- courrier et procédure\nLRAR LR AR RAR PJ PS NB CC CCI RE TR FW FWD RDV SMS URL PDF RG TJ TC TGI TI CPH CA CE TA CAA\nJEX JAF JLD JCP JME CPC CPP CGI CGV CGU RGPD CNIL DPO PV AG AGO AGE CSE CDD CDI RH DRH DG PDG\nDAF DSI SAV HT TTC TTC EUR USD CHF GBP\n\n# --- copropriété, immobilier, assurance\nSDC ASL AFUL SCI HLM VEFA DPE ERP PLU POS SHON SRU ALUR ELAN MRH RC DO PNO\n\n# --- divers\nOK KO NA ND NC FR UE EU ONU OTAN\n","villes.txt":"# Villes, sièges de juridictions et lieux qui, employés SEULS, ne sont pas un nom de personne\n# ni de société (« Fait à Lyon », « le tribunal de Villefranche »).\n# Une ville par ligne. Comparaison sans casse ni accents, tirets et espaces équivalents.\n# Une ville reste masquée lorsqu'elle fait partie d'une adresse (« 69003 Lyon ») ou d'un lieu\n# de naissance : cette liste ne concerne que les noms proposés à tort comme personne ou société.\n# Pour en ajouter : /etc/anonymiseur/villes.txt\n\n# --- préfectures et grandes villes\nParis\nMarseille\nLyon\nToulouse\nNice\nNantes\nMontpellier\nStrasbourg\nBordeaux\nLille\nRennes\nReims\nSaint-Étienne\nToulon\nLe Havre\nGrenoble\nDijon\nAngers\nNîmes\nVilleurbanne\nClermont-Ferrand\nLe Mans\nAix-en-Provence\nBrest\nTours\nAmiens\nLimoges\nAnnecy\nPerpignan\nMetz\nBesançon\nOrléans\nRouen\nMulhouse\nCaen\nNancy\nArgenteuil\nMontreuil\nRoubaix\nTourcoing\nAvignon\nDunkerque\nPoitiers\nPau\nCalais\nLa Rochelle\nColmar\nBourg-en-Bresse\nLaon\nMoulins\nDigne-les-Bains\nGap\nPrivas\nCharleville-Mézières\nFoix\nTroyes\nCarcassonne\nRodez\nAurillac\nAngoulême\nBourges\nTulle\nAjaccio\nBastia\nSaint-Brieuc\nGuéret\nPérigueux\nValence\nÉvreux\nChartres\nQuimper\nAuch\nChâteauroux\nLons-le-Saunier\nMont-de-Marsan\nBlois\nLe Puy-en-Velay\nCahors\nAgen\nMende\nSaint-Lô\nChâlons-en-Champagne\nChaumont\nLaval\nBar-le-Duc\nVannes\nNevers\nBeauvais\nAlençon\nArras\nTarbes\nVesoul\nMâcon\nChambéry\nMelun\nVersailles\nNiort\nAlbi\nMontauban\nLa Roche-sur-Yon\nÉpinal\nAuxerre\nBelfort\nÉvry\nNanterre\nBobigny\nCréteil\nPontoise\nCergy\nBasse-Terre\nFort-de-France\nCayenne\nSaint-Denis\nMamoudzou\nPointe-à-Pitre\nSaint-Pierre\nNouméa\nPapeete\n\n# --- autres sièges de tribunaux et villes moyennes\nVillefranche-sur-Saône\nBourgoin-Jallieu\nVienne\nRoanne\nMontbrison\nSaint-Chamond\nAnnemasse\nThonon-les-Bains\nBonneville\nAlbertville\nMontélimar\nRomans-sur-Isère\nDieppe\nLorient\nSaint-Malo\nSaint-Nazaire\nCherbourg\nLisieux\nCoutances\nArgentan\nValenciennes\nDouai\nCambrai\nBéthune\nBoulogne-sur-Mer\nSaint-Omer\nLens\nAvesnes-sur-Helpe\nCompiègne\nSenlis\nSoissons\nSaint-Quentin\nMeaux\nFontainebleau\nSaverne\nSarreguemines\nThionville\nVerdun\nVal-de-Briey\nBayonne\nDax\nLibourne\nBergerac\nBrive-la-Gaillarde\nBéziers\nNarbonne\nAlès\nCarpentras\nTarascon\nDraguignan\nGrasse\nCannes\nAntibes\nFréjus\nSaintes\nRochefort\nCholet\nSaumur\nLes Sables-d'Olonne\nMontargis\nCastres\nSaint-Gaudens\nMontluçon\nCusset\nVichy\nRiom\nThiers\nChalon-sur-Saône\nSens\nMontbéliard\nLure\nDole\nAix-les-Bains\nBoulogne-Billancourt\nCourbevoie\nNeuilly-sur-Seine\nVincennes\nIvry-sur-Seine\nVillejuif\nMassy\nSaint-Germain-en-Laye\nLevallois-Perret\nIssy-les-Moulineaux\nAsnières-sur-Seine\nColombes\nRueil-Malmaison\nAubervilliers\nAulnay-sous-Bois\nChampigny-sur-Marne\nSaint-Maur-des-Fossés\nDrancy\nNoisy-le-Grand\nAntony\nClichy\nPantin\nSarcelles\nMérignac\nPessac\nTalence\n\n# --- agglomération lyonnaise\nVénissieux\nSaint-Priest\nBron\nCaluire-et-Cuire\nVaulx-en-Velin\nÉcully\nOullins\nGivors\nDécines-Charpieu\nMeyzieu\nRillieux-la-Pape\nSainte-Foy-lès-Lyon\nTassin-la-Demi-Lune\nFrancheville\nSaint-Fons\nPierre-Bénite\nVillefranche\nGuillotière\nCroix-Rousse\nPart-Dieu\nBellecour\nConfluence\nVaise\nGerland\nMonplaisir\n\n# --- régions, pays et villes étrangères fréquentes\nFrance\nAuvergne-Rhône-Alpes\nÎle-de-France\nBretagne\nNormandie\nOccitanie\nProvence\nAlsace\nLorraine\nBourgogne\nCorse\nRhône\nIsère\nLoire\nAin\nSavoie\nHaute-Savoie\nDrôme\nArdèche\nEurope\nAllemagne\nBelgique\nSuisse\nLuxembourg\nItalie\nEspagne\nPortugal\nRoyaume-Uni\nAngleterre\nÉtats-Unis\nCanada\nMaroc\nAlgérie\nTunisie\nBruxelles\nGenève\nLausanne\nZurich\nLondres\nBerlin\nMadrid\nBarcelone\nRome\nMilan\nLisbonne\nAmsterdam\nMonaco\nNew York\nMontréal\nCasablanca\nAlger\nTunis\n"};
const INDISPONIBLE = () => { throw new Error("indisponible dans le navigateur"); };
const SUBSTITUTS = {
  fs: { readFileSync(p) { const n = String(p).split(/[\/]/).pop(); if (n in DONNEES) return DONNEES[n]; throw new Error("absent : " + n); },
        existsSync: () => false, writeFileSync: INDISPONIBLE, mkdirSync: INDISPONIBLE, readdirSync: () => [], statSync: INDISPONIBLE },
  path: { join: (...a) => a.join("/"), basename: p => String(p).split(/[\/]/).pop(), dirname: p => String(p).split(/[\/]/).slice(0, -1).join("/") },
  crypto: {},
  child_process: { spawn: INDISPONIBLE },
};
const MODULES = {
  "./detect": function (module, exports, require, __dirname) {
/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Détection des données identifiantes — portage JavaScript des règles du serveur 1.1.0 (app/detect.py).
 * Même comportement que le serveur : les tests de comparaison (tests/comparer-moteurs.js) le vérifient.
 *
 * Différences d'écriture avec Python, toutes traitées ici :
 *  - \b et \w de JavaScript ne connaissent que l'ASCII : remplacés par des équivalents Unicode (helper rx) ;
 *  - pas de groupes « (?i:…) » portables : les parties insensibles à la casse sont écrites lettre par lettre (ci).
 */
"use strict";
const fs = require("fs");
const path = require("path");

const TYPES = ["PERSONNE", "SOCIETE", "ADRESSE", "DATE_NAISSANCE", "LIEU_NAISSANCE", "SIRET", "SIREN", "TVA", "EMAIL",
  "TELEPHONE", "IBAN", "NIR", "DATE", "AUTRE"];
const TYPES_PAR_DEFAUT = TYPES.filter(t => t !== "DATE");

const P_IMPOSE = 100, P_CONNU = 90, P_IDENTIFIANT = 80, P_DATE_NAISSANCE = 75, P_ADRESSE = 70, P_LIEU_NAISSANCE = 65,
  P_CIVILITE = 60, P_SOCIETE = 55, P_PRENOM_NOM = 50, P_PROPAGATION = 45, P_NER = 40, P_DATE = 30;

function span(start, end, type, priority, source, canonical = null) {
  return { start, end, type, priority, source, value: "", canonical };
}

// ---------------------------------------------------------------------------- outils d'écriture des motifs
const W = "\\p{L}\\p{N}_";
const WB = `(?:(?<=[${W}])(?![${W}])|(?<![${W}])(?=[${W}]))`;

/** Motif « à la Python » -> RegExp Unicode : \b et \w Unicode, (?P<nom> -> (?<nom>. */
function rx(source, flags = "") {
  let out = "", dansClasse = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === "\\") {
      const n = source[i + 1];
      if (n === "w") out += dansClasse ? W : `[${W}]`;
      else if (n === "b" && !dansClasse) out += WB;
      else out += c + n;
      i++;
      continue;
    }
    if (c === "[" && !dansClasse) dansClasse = true;
    else if (c === "]" && dansClasse) dansClasse = false;
    out += c;
  }
  out = out.replace(/\(\?P</g, "(?<");
  return new RegExp(out, (flags.includes("u") ? flags : flags + "u"));
}

/** Rend insensible à la casse un morceau de motif (lettres hors séquences d'échappement). */
function ci(source) {
  let out = "", dansClasse = false;
  const lettre = c => !!c && c.toUpperCase() !== c.toLowerCase() && c.toUpperCase().length === 1 && c.toLowerCase().length === 1;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === "\\") {
      // ’ : séquence complète recopiée telle quelle
      const n = source[i + 1];
      const long = n === "u" ? 5 : 1;
      out += source.slice(i, i + 1 + long);
      i += long;
      continue;
    }
    if (c === "[" && !dansClasse) { dansClasse = true; out += c; continue; }
    if (c === "]" && dansClasse) { dansClasse = false; out += c; continue; }
    if (dansClasse && lettre(c) && source[i + 1] === "-" && lettre(source[i + 2])) {
      // plage « a-d » : a-dA-D
      const fin = source[i + 2];
      out += `${c.toLowerCase()}-${fin.toLowerCase()}${c.toUpperCase()}-${fin.toUpperCase()}`;
      i += 2;
      continue;
    }
    if (lettre(c)) out += dansClasse ? c.toLowerCase() + c.toUpperCase() : `[${c.toLowerCase()}${c.toUpperCase()}]`;
    else out += c;
  }
  return out;
}

// ---------------------------------------------------------------------------- utilitaires
const UP = "A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸÆŒ";
const LOW = "a-zàâäçéèêëîïôöùûüÿæœß";

function sansAccents(s) {
  return s.normalize("NFKD").replace(/\p{M}/gu, "");
}
function fold(s) {
  return sansAccents(s).toLowerCase();
}

function normaliser(valeur, type = null) {
  let v = fold(valeur);
  if (["SIRET", "SIREN", "TVA", "IBAN", "NIR", "TELEPHONE", "RCS"].includes(type)) {
    v = v.replace(/[^0-9a-z]/g, "");
    if (type === "TELEPHONE" && v.startsWith("0033")) v = "0" + v.slice(4);
    if (type === "TELEPHONE" && v.startsWith("33") && v.length === 11) v = "0" + v.slice(2);
    return v;
  }
  v = v.replace(/[’`´]/g, "'").replace(/\s+/g, " ");
  return strip(v, " .,;:«»\"'()[]");
}

function strip(s, chars) {
  let a = 0, b = s.length;
  while (a < b && chars.includes(s[a])) a++;
  while (b > a && chars.includes(s[b - 1])) b--;
  return s.slice(a, b);
}
function rstrip(s, chars) {
  let b = s.length;
  while (b > 0 && chars.includes(s[b - 1])) b--;
  return s.slice(0, b);
}

function luhnOk(chiffres) {
  let total = 0;
  [...chiffres].reverse().forEach((ch, i) => {
    let n = parseInt(ch, 10);
    if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
    total += n;
  });
  return total % 10 === 0;
}
function siretOk(d) {
  if (d.length !== 14) return false;
  if (d.startsWith("356000000")) return [...d].reduce((a, c) => a + parseInt(c, 10), 0) % 5 === 0;
  return luhnOk(d);
}
function ibanOk(iban) {
  let s = iban.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
  s = s.slice(4) + s.slice(0, 4);
  const num = [...s].map(c => parseInt(c, 36).toString()).join("");
  return BigInt(num) % 97n === 1n;
}
function nirOk(nir) {
  const s = nir.replace(/\s/g, "").toUpperCase();
  if (s.length === 13) return true;
  if (s.length !== 15) return false;
  const corps = s.slice(0, 13).replace("2A", "19").replace("2B", "18"), cle = s.slice(13);
  if (!/^\d+$/.test(corps) || !/^\d+$/.test(cle)) return false;
  return 97n - (BigInt(corps) % 97n) === BigInt(cle);
}

function ligneEnMajuscules(texte, pos) {
  const debut = texte.lastIndexOf("\n", pos - 1) + 1;
  let fin = texte.indexOf("\n", pos);
  if (fin === -1) fin = texte.length;
  const lettres = [...texte.slice(debut, fin)].filter(c => /\p{L}/u.test(c));
  if (lettres.length < 12) return false;
  return lettres.filter(c => c === c.toUpperCase() && c !== c.toLowerCase()).length / lettres.length > 0.8;
}
function contexteAvant(texte, pos, n = 45) {
  return fold(texte.slice(Math.max(0, pos - n), pos));
}
function estMajuscules(s) {
  return s === s.toUpperCase() && s !== s.toLowerCase();
}

// ---------------------------------------------------------------------------- listes de mots
const FORMES = "SASU|SAS|SARL|EURL|SA|SNC|SCI|SCP|SCM|SCS|SCA|SELARL|SELAS|SELASU|SELAFA|SELCA|SPFPL|SCEA|EARL|GAEC|GIE|SCOP|SEM|SPL|EIRL|SEL";
const FORMES_SET = new Set(FORMES.split("|"));
const CIVILITES = String.raw`(?:M\.|MM\.|Mme|Mmes|Mlle|Mlles|Monsieur|Messieurs|Madame|Mesdames|Mademoiselle|Me|Maître|Maitre|Dr|Docteur|Pr|Professeur)`;

const MOTS_VIDES = new Set(("le la les l un une des du de d et ou entre par pour avec contre chez dont mais ce cette ces cet en a au aux " +
  "selon suivant attendu considerant vu sur sous dans objet fait monsieur madame mademoiselle maitre me societe ladite ledit lesdites " +
  "lesdits article articles alinea tribunal cour conseil chambre code loi decret arrete ordonnance jugement arret dossier reference ref " +
  "affaire president presidente juge procureur batonnier greffier greffe directeur directrice gerant gerante ministre maire prefet conseiller " +
  "conseillere avocat avocate huissier commissaire notaire expert demandeur demanderesse defendeur defenderesse appelant appelante intime intimee " +
  "partie parties client cliente bailleur preneur vendeur acquereur cedant cessionnaire employeur salarie salariee janvier fevrier mars " +
  "avril mai juin juillet aout septembre octobre novembre decembre lundi mardi mercredi jeudi vendredi samedi dimanche france paris " +
  "republique etat cedex rcs tva siret siren ttc ht eur euros rgpd cnil urssaf annexe page total messieurs cher chere bonjour cordialement " +
  "pj nb ps tel fax mail email courriel adresse siege social capital premier premiere titre chapitre section preambule definitions conditions " +
  "generales particulieres responsable service chef assistant assistante comptable juriste associe associee rh dg pdg daf drh dsi ceo cfo cto " +
  "equipe pole departement region ville commune note memo courrier lettre mise demeure requete assignation conclusions sommation facture devis").split(/\s+/));

const MOTS_INSTITUTIONS = new Set(["tribunal", "cour", "conseil", "chambre", "parquet", "ministere", "republique", "barreau", "ordre", "greffe",
  "prefecture", "mairie", "urssaf", "cpam", "caf", "dgfip", "impots", "tresor", "code", "loi", "decret", "cnil", "inpi", "insee", "assemblee",
  "senat", "gouvernement", "etat", "union", "europeenne", "cjue", "cedh", "juridiction", "cassation", "commission", "autorite", "agence",
  "direction", "bulletin", "journal", "officiel", "rcs", "registre", "bodacc", "legifrance", "prud'hommes", "prudhommes", "prud'homal",
  "commerce", "judiciaire", "administratif", "administrative", "constitutionnel", "police", "gendarmerie", "douane", "douanes",
  "banque de france", "caisse", "sécurité", "securite", "sociale", "pole", "emploi", "travail", "article", "articles", "tva", "ue", "onu", "ocde"]);

const TITRES = new Set(["le", "la", "president", "presidente", "juge", "procureur", "batonnier", "greffier", "directeur", "directrice",
  "conseiller", "conseillere", "ministre", "maire", "prefet", "rapporteur", "commissaire", "avocat", "general", "generale", "premier",
  "premiere", "substitut", "doyen", "professeur", "docteur", "gerant", "gerante"]);

function cleMot(s) {
  let v = fold(s).replace(/’/g, "'");
  v = v.replace(/[-‐‑]+/g, " ");
  return strip(v.replace(/\s+/g, " "), " .,;:«»\"'()[]");
}

function lireListe(chemin, parLigne = false) {
  const out = new Set();
  let contenu;
  try { contenu = fs.readFileSync(chemin, "utf8"); } catch { return out; }
  for (let ligne of contenu.split(/\r?\n/)) {
    ligne = ligne.split("#")[0].trim();
    if (!ligne) continue;
    for (const el of parLigne ? [ligne] : ligne.split(/\s+/)) {
      const c = cleMot(el);
      if (c) out.add(c);
    }
  }
  return out;
}

const DOSSIER_DONNEES = path.join(__dirname, "data");
const MOTS_COURANTS = lireListe(path.join(DOSSIER_DONNEES, "mots_courants.txt"));
const SIGLES = lireListe(path.join(DOSSIER_DONNEES, "sigles.txt"));
const VILLES = lireListe(path.join(DOSSIER_DONNEES, "villes.txt"), true);
const INSTITUTIONS = lireListe(path.join(DOSSIER_DONNEES, "institutions.txt"), true);
const RE_CHIFFRE_ROMAIN = /^[IVXLCDM]{1,7}$/;

const DETERMINANTS = new Set(("le la les l un une des du de d au aux ce cet cette ces son sa ses leur leurs notre votre nos vos mon ma mes " +
  "ton ta tes quel quelle quels quelles chaque tout toute tous toutes aucun aucune selon voir cf par pour sur sous avec sans chez dans en a et ou").split(" "));

const DENOMINATIONS = "Agence|Cabinet|R[ée]gie|Groupe|[ÉE]tablissements|Ets|Garage|Pharmacie|Boulangerie|P[âa]tisserie|" +
  "Boucherie|Restaurant|Brasserie|H[ôo]tel|Clinique|Laboratoires?|[ÉE]tude|Office|Ateliers?|Maison|" +
  "Entreprise|Transports|Imprimerie|Librairie|Institut|Studio|Domaine|Ch[âa]teau|Banque|Assurances|" +
  "Mutuelle|Auto-[ÉEé]cole|Carrosserie|Menuiserie|Plomberie|Holding|Fondation|Comptoir|Galerie|" +
  "R[ée]sidence|Camping|Optique|Compagnie|Cie|St[ée]|Immobili[èe]re|Fonci[èe]re|Syndic";

function estMotBanal(mot, courants = null) {
  const cle = cleMot(mot.replace(/^[dlDL]['’]/, ""));
  const connu = c => MOTS_VIDES.has(c) || MOTS_COURANTS.has(c) || SIGLES.has(c) || DETERMINANTS.has(c) || MOTS_INSTITUTIONS.has(c) ||
    (courants !== null && courants.has(c));
  if (!cle || connu(cle)) return true;
  return cle.length > 3 && "sx".includes(cle[cle.length - 1]) && connu(cle.slice(0, -1));
}
function estVille(valeur, villes = null) {
  const cle = cleMot(valeur);
  return VILLES.has(cle) || (villes !== null && villes.has(cle));
}

const PARTICULES = String.raw`(?:de|du|des|d'|d’|le|la|van|von|der|den|di|da|del|dos|ben|bin|el|al)`;
const RE_PARTICULE = new RegExp(`^${PARTICULES}$`, "i");
const MOIS = String.raw`(?:janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre|janv\.?|f[ée]vr?\.?|avr\.?|juil\.?|sept\.?|oct\.?|nov\.?|d[ée]c\.?)`;

// ---------------------------------------------------------------------------- expressions régulières
const SEP = String.raw`[ \u00a0\u202f.\-]?`;
const RE_EMAIL = rx(String.raw`\b[\w.+\-]+@[\w\-]+(?:\.[\w\-]+)*\.[a-zA-Z]{2,}\b`, "g");
const RE_TEL = rx(String.raw`(?<![\d\w])(?:(?:\+|00)33[ \u00a0.\-]?(?:\(0\)[ \u00a0]?)?|0)[1-9](?:[ \u00a0.\-]?\d{2}){4}(?!\d)`, "g");
const RE_IBAN = rx(String.raw`\b[A-Z]{2}\d{2}(?:[ \u00a0]?[A-Z0-9]{4}){2,7}(?:[ \u00a0]?[A-Z0-9]{1,4})?\b`, "g");
const RE_NIR = rx(String.raw`(?<!\d)[12][ \u00a0]?\d{2}[ \u00a0]?(?:0[1-9]|1[0-2]|[2-9]\d)[ \u00a0]?(?:\d{2}|2[ABab])[ \u00a0]?\d{3}[ \u00a0]?\d{3}(?:[ \u00a0]?\d{2})?(?!\d)`, "g");
const RE_TVA = rx(String.raw`\bFR[ \u00a0]?[0-9A-Z]{2}[ \u00a0]?\d{3}[ \u00a0]?\d{3}[ \u00a0]?\d{3}\b`, "g");
const RE_SIRET = rx(String.raw`(?<![\d])\d{3}${SEP}\d{3}${SEP}\d{3}${SEP}\d{5}(?![\d])`, "g");
const RE_SIREN = rx(String.raw`(?<![\d])\d{3}${SEP}\d{3}${SEP}\d{3}(?![\d])`, "g");
const SEPL = String.raw`(?:[ \u00a0\u202f.\-]?(?:\r?\n[ \t\u00a0]*)?)`;
// Toute l'expression peut être insensible à la casse : le reste du motif ne contient que des chiffres et des classes négatives
const RE_RCS = rx(String.raw`(?:\bR\.?[ \u00a0]?C\.?[ \u00a0]?S\.?(?![\w])|\bregistre du commerce(?: et des soci[ée]t[ée]s)?\b|\bsiren\b|\bsiret\b)` +
  String.raw`(?<entre>[^\d\n]{0,70}(?:\r?\n[^\d\n]{0,40})?)` +
  String.raw`(?<num>\d{3}${SEPL}\d{3}${SEPL}\d{3}(?:${SEPL}\d{5})?)(?!\d)`, "gi");

const DATE_PAT = String.raw`(?:\d{1,2}[/.\-]\d{1,2}[/.\-](?:\d{4}|\d{2})|(?:1er|\d{1,2})[ \u00a0]+${MOIS}[ \u00a0]+\d{4}|\d{4}-\d{2}-\d{2})`;
const RE_DATE = rx(String.raw`(?<![\d/])(?:${DATE_PAT})(?![\d/])`, "gi");
const RE_DATE_NAISSANCE = rx(String.raw`(?:\bn[ée]e?s?\b(?:\s?\(e\))?|\bnaissance\b|\bdate de naiss\.?|\bd\.?o\.?b\.?\b|\bborn\b)[^\n\d]{0,35}?(?<d>${DATE_PAT})`, "gi");
const VILLE_PAT = String.raw`[${UP}][\w\-'’]+(?:[ \-](?:sur|sous|en|l[eè]s|les|le|la|de|du|des|aux|[${UP}][\w\-'’]+)(?=[ \-][${UP}]|\b)){0,3}(?:[ \-][${UP}][\w\-'’]+)?`;
const RE_LIEU_NAISSANCE = rx(ci(String.raw`\bn[ée]e?s?\b(?:\s?\(e\))?`) + String.raw`[^\n]{0,45}?\b(?:[àa])[ \u00a0]+(?<lieu>${VILLE_PAT})` +
  String.raw`(?:[ \u00a0]*\((?<dep>\d{2,3}|2[AB])\))?`, "g");

const TYPES_VOIE = String.raw`(?:rue|avenue|av\.|bd|boulevard|place|pl\.|chemin|ch\.|all[ée]e|impasse|imp\.|quai|cours|route|rte|square|sq\.|passage|voie|rond-point|lieu-dit|lieudit|hameau|mont[ée]e|faubourg|fg|cit[ée]|r[ée]sidence|parvis|esplanade|promenade|sentier|chauss[ée]e|traverse|villa|domaine|lotissement|zone|za|zi|zac|parc|port|mail)`;
const MOT_VOIE = String.raw`(?:(?:[lLdD]['’])?[${UP}0-9][${UP}${LOW}0-9'’\-\.]*|de|du|des|la|le|les|aux|au|sur|sous|en)(?![\w'’])`;
const NUM_VOIE = String.raw`\d{1,4}(?:[ \u00a0]?(?:bis|ter|quater|[a-d])\b)?(?:[ \u00a0]?(?:/|-|\u2013|et|\u00e0|au)[ \u00a0]?\d{1,4}(?:[ \u00a0]?(?:bis|ter|quater|[a-d])\b)?)?`;
const QUALIF_VOIE = String.raw`(?:(?:grande?|grand['\u2019]|petite?|vieille|vieux|vieil|nouvelle|nouveau|haute?|basse?|ancienne?)[ \u00a0\-]?)?`;
const RE_ADRESSE = rx(String.raw`(?:(?<![\w/])(?<num>${ci(NUM_VOIE)})[,]?[ \u00a0]+${ci(QUALIF_VOIE)}${ci(TYPES_VOIE)}\.?)` +
  String.raw`(?:[ \u00a0]+${MOT_VOIE}){1,7}` +
  String.raw`(?:[ \u00a0]*,?[ \u00a0]*(?:(?:BP|CS|TSA)[ \u00a0]*\d{2,6}[ \u00a0]*,?[ \u00a0]*)?\d{5}[ \u00a0]+${VILLE_PAT}` +
  String.raw`(?:[ \u00a0]+${ci("cedex")}(?:[ \u00a0]*\d{1,2})?)?)?`, "g");
const RE_CP_VILLE = rx(String.raw`(?<![\d\-/.])\d{5}[ \u00a0]+(?<ville>[${UP}][${UP}${LOW}\-'’]+(?:[ \-][${UP}][${UP}${LOW}\-'’]+){0,3})` +
  String.raw`(?:[ \u00a0]+${ci("cedex")}(?:[ \u00a0]*\d{1,2})?)?`, "g");
const RE_BOITE = rx(String.raw`\b(?:BP|B\.P\.|CS|TSA)[ \u00a0]*\d{2,6}\b`, "g");

const NOM_MOT = String.raw`[${UP}][${UP}${LOW}'’\-]*[${UP}${LOW}]`;
const RE_CIVILITE = rx(String.raw`(?<![\w])${CIVILITES}[ \u00a0]+(?<nom>(?:${NOM_MOT}|[${UP}]\.)(?:[ \u00a0]+(?:${PARTICULES}[ \u00a0]*)?(?:${NOM_MOT})){0,3})`, "g");
const PRENOM = String.raw`[${UP}][${LOW}]+(?:-[${UP}][${LOW}]+)?`;
const NOM_CAPS = String.raw`[${UP}]{2,}(?:[\-'’ ][${UP}]{2,})*`;
const RE_PRENOM_NOM = rx(String.raw`(?<![\w])(?<nom>${PRENOM}(?:[ \u00a0]+${PRENOM})?[ \u00a0]+(?:${PARTICULES}[ \u00a0]+)?${NOM_CAPS})(?![\w])`, "g");
const RE_NOM_PRENOM = rx(String.raw`(?<![\w])(?<nom>${NOM_CAPS}[ \u00a0]+${PRENOM}(?:[ \u00a0]+${PRENOM})?)(?![\w])`, "g");

const MOT_SOC = String.raw`[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜ0-9&][\w&'’\.\-]*`;
const LIAISON_SOC = String.raw`(?:&|et|de|du|des|d'|d’|la|le|les|and|of|the)`;
const NOM_SOC = String.raw`${MOT_SOC}(?:[ \u00a0]+(?:${MOT_SOC}|${LIAISON_SOC})){0,5}`;
const RE_SOC_FORME_AVANT = rx(String.raw`(?<![\w])(?:${FORMES})\b\.?[ \u00a0]+(?<nom>${NOM_SOC})`, "g");
const RE_SOC_FORME_APRES = rx(String.raw`(?<![\w])(?<nom>${MOT_SOC}(?:[ \u00a0]+(?:${MOT_SOC}|&)){0,4})[ \u00a0]*,?[ \u00a0]*\(?(?:${FORMES})\)?(?![\w])`, "g");
const RE_SOC_SOCIETE = rx(String.raw`\b[Ss]oci[ée]t[ée][ \u00a0]+(?:(?:d[ée]nomm[ée]e|anonyme|civile(?:[ \u00a0]+immobili[èe]re)?|` +
  String.raw`par actions simplifi[ée]e(?:[ \u00a0]+unipersonnelle)?|[àa] responsabilit[ée] limit[ée]e|` +
  String.raw`en nom collectif|d'exercice lib[ée]ral[\w ]*?)[ \u00a0]+)?(?<nom>${NOM_SOC})`, "g");
const RE_SOC_GUILLEMETS = rx(ci(String.raw`(?:soci[ée]t[ée]|d[ée]nomm[ée]e?|d[ée]nomination(?: sociale)?|enseigne|nom commercial|marque|groupe)`) +
  String.raw`[^«"“\n]{0,30}?[«"“][ \u00a0]*(?<nom>[^»"”\n]{2,60}?)[ \u00a0]*[»"”]`, "g");
const RE_MARQUEUR = /\[[A-Z_]+_\d+\]/g;
const RE_MARQUEUR_SEUL = /^\[[A-Z_]+_\d+\]$/;

const RE_SOC_DENOMINATION = rx(String.raw`(?<![\w])(?<nom>(?:${DENOMINATIONS})(?:[ \u00a0]+(?:(?:&|et|de|du|des|d'|d’|la|le|les)[ \u00a0]*)?[${UP}][\w&'’\.\-]*){1,4})`, "g");
const RE_LIGNE_TABLEAU = rx(String.raw`(?:^|[\t|;])[ \u00a0]*(?<code>[A-Z]{1,3}[ \u00a0]?\d{1,4}[A-Z]?|${ci(String.raw`(?:lot|lots|appt?\.?|appartement|porte|local|n°|no)`)}[ \u00a0]*\d{1,4}[A-Z]?)` +
  String.raw`[ \u00a0\t]+(?:[|;][ \u00a0]*)?(?<nom>(?:${PARTICULES}[ \u00a0]+)?${NOM_MOT}(?:[ \u00a0\-]+(?:${PARTICULES}[ \u00a0]+)?${NOM_MOT}){0,2})` +
  String.raw`[ \u00a0]*(?=$|[\r\t|;]|[ \u00a0]{2,}|\d)`, "gm");

const NOMBRE = String.raw`(?:\d{1,3}(?:[ \u00a0\u202f.]\d{3})+|\d+)`;
const RE_MONTANT = rx(String.raw`(?<![\w,.])${NOMBRE}(?:[,.]\d{1,2})?[ \u00a0\u202f]?(?:€|euros?\b|EUR\b|[kKM]€|francs?\b)(?:[ \u00a0](?:HT|TTC)\b)?` +
  String.raw`|(?<![\w,.])${NOMBRE},\d{2}(?![\d\w])` +
  String.raw`|(?:€|EUR)[ \u00a0]?\d[\d \u00a0\u202f.]*(?:,\d{1,2})?`, "gi");
const RE_REF_JURIDIQUE = rx(
  ci(String.raw`\b(?:articles?|art\.)`) + String.raw`[ \u00a0]+(?:[LRDA]\.?[ \u00a0]?)?\*?\d+(?:[-–.]\d+)*` +
  String.raw`(?:(?:[ \u00a0]+(?:et|à)[ \u00a0]+|,[ \u00a0]*)(?:[LRDA]\.?[ \u00a0]?)?\d+(?:[-–.]\d+)*)*` +
  String.raw`|\b[LRDA]\.[ \u00a0]?\d{1,4}(?:[-–]\d+){0,4}\b` +
  String.raw`|\b[LRD]\d{3,4}(?:-\d+){1,4}\b` +
  String.raw`|` + ci(String.raw`\bn[°o]`) + String.raw`[ \u00a0]?\d{2}-\d{2}[.\u00a0 ]?\d{3}\b` +
  String.raw`|\b\d{2}-\d{2}\.\d{3}\b` +
  String.raw`|\bECLI:[A-Z]{2}:[A-Z0-9]+:\d{4}:[A-Z0-9.]+` +
  String.raw`|\b[1-9E]\d{4}[A-Z]{1,2}\d{4}\b` +
  String.raw`|` + ci(String.raw`\b(?:RG|R\.G\.)`) + String.raw`[ \u00a0]?(?:n[°o][ \u00a0]?)?\d{2}/\d{4,5}\b` +
  String.raw`|` + ci(String.raw`\b(?:loi|d[ée]cret|ordonnance|directive|r[èe]glement|arr[êe]t[ée]|circulaire)`) + String.raw`[ \u00a0]+` +
  String.raw`(?:\((?:UE|CE|CEE)\)[ \u00a0]+)?n[°o][ \u00a0]?\d{2,4}[-/]\d{1,5}\b` +
  String.raw`|\((?:UE|CE|CEE)\)[ \u00a0]+(?:n[°o][ \u00a0]?)?\d{2,4}/\d{1,5}\b`, "g");

const TYPES_IDENTIFIANTS = new Set(["SIRET", "SIREN", "TVA", "EMAIL", "TELEPHONE", "IBAN", "NIR", "DATE", "DATE_NAISSANCE"]);
const BORDURE = " \u00a0\u202f\t–—-:;,|()";

function* chercher(re, texte) {
  re.lastIndex = 0;
  let m;
  while ((m = re.exec(texte))) {
    if (m[0] === "") { re.lastIndex++; continue; }
    yield m;
  }
}
// Positions d'un groupe nommé (JavaScript ne les donne qu'avec le drapeau « d » : on les recalcule)
function groupe(m, nom) {
  const v = m.groups && m.groups[nom];
  if (v === undefined || v === null) return null;
  return m.indices ? { start: m.indices.groups[nom][0], end: m.indices.groups[nom][1], value: v } : null;
}

function avecIndices(re) {
  return new RegExp(re.source, re.flags.includes("d") ? re.flags : re.flags + "d");
}
// Toutes les expressions à groupes nommés sont recompilées avec les indices de groupes
const RX = {};
for (const [nom, re] of Object.entries({ RE_RCS, RE_DATE_NAISSANCE, RE_LIEU_NAISSANCE, RE_CP_VILLE, RE_CIVILITE, RE_PRENOM_NOM, RE_NOM_PRENOM,
  RE_SOC_FORME_AVANT, RE_SOC_FORME_APRES, RE_SOC_SOCIETE, RE_SOC_GUILLEMETS, RE_SOC_DENOMINATION, RE_LIGNE_TABLEAU, RE_ADRESSE })) {
  RX[nom] = avecIndices(re);
}

// ---------------------------------------------------------------------------- zones protégées
function zonesProtegees(texte) {
  const zones = [];
  for (const m of chercher(RE_MONTANT, texte)) zones.push([m.index, m.index + m[0].length]);
  for (const m of chercher(RE_REF_JURIDIQUE, texte)) zones.push([m.index, m.index + m[0].length]);
  zones.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return zones;
}

function appliquerZones(spans, zones, texte) {
  if (!zones.length) return spans;
  const out = [];
  for (let s of spans) {
    if (s.source === "impose" || TYPES_IDENTIFIANTS.has(s.type)) { out.push(s); continue; }
    let debut = s.start, fin = s.end;
    for (const [a, b] of zones) {
      if (b <= debut || a >= fin) continue;
      if (a <= debut && b >= fin) { fin = debut; break; }
      if (a > debut) fin = Math.min(fin, a);
      else debut = Math.max(debut, b);
    }
    if (debut !== s.start || fin !== s.end) {
      while (fin > debut && BORDURE.includes(texte[fin - 1])) fin--;
      while (debut < fin && BORDURE.includes(texte[debut])) debut++;
      if (fin - debut < 2) continue;
      s = Object.assign({}, s, { start: debut, end: fin });
    }
    out.push(s);
  }
  return out;
}

function fusionnerAdjacents(retenus, texte) {
  const out = [];
  for (const s of retenus) {
    if (out.length) {
      const p = out[out.length - 1];
      const entre = texte.slice(p.end, s.start);
      if (p.type === "SOCIETE" && (s.type === "PERSONNE" || s.type === "SOCIETE") && (entre === " " || entre === "\u00a0") &&
          (p.source === "ner" || s.source === "ner") && p.source !== "impose" && s.source !== "impose") {
        out[out.length - 1] = Object.assign({}, p, { end: s.end, value: texte.slice(p.start, s.end), priority: Math.max(p.priority, s.priority), source: "fusion" });
        continue;
      }
    }
    out.push(s);
  }
  return out;
}

// ---------------------------------------------------------------------------- listes personnalisées
function analyserTerme(ligne) {
  const m = /^\s*([A-Z_]+)\s*[:;]\s*(.+)$/.exec(ligne);
  if (m && TYPES.includes(m[1])) return [m[1], m[2].trim()];
  return ["AUTRE", ligne.trim()];
}

function chargerListes(dossierConf) {
  const l = { jamais: new Set(), toujours: [], courants: new Set(), villes: new Set() };
  if (!dossierConf) return l;
  l.courants = lireListe(path.join(dossierConf, "mots_courants.txt"));
  l.villes = lireListe(path.join(dossierConf, "villes.txt"), true);
  for (const [fichier, ajouter] of [["ne_jamais_masquer.txt", v => l.jamais.add(normaliser(v))], ["toujours_masquer.txt", v => l.toujours.push(analyserTerme(v))]]) {
    let contenu = "";
    try { contenu = fs.readFileSync(path.join(dossierConf, fichier), "utf8"); } catch { continue; }
    for (const brut of contenu.split(/\r?\n/)) {
      const ligne = brut.trim();
      if (ligne && !ligne.startsWith("#")) ajouter(ligne);
    }
  }
  return l;
}

// ---------------------------------------------------------------------------- propositions du modèle de langue
function mots(valeur) {
  return fold(valeur).split(/[\s\-'’.,]+/).filter(Boolean);
}

const RE_PRENOM_AVANT = rx(String.raw`(?<![\w'’])(${PRENOM})[  ]$`);
const RE_TETE_NER = rx(String.raw`^(?:${CIVILITES}[ \u00a0]+|[LlDd]['’]|(?<mot>[\w]+)[ \u00a0]+)`);

function filtrerCandidatsNer(texte, candidats, listes = null) {
  const courants = listes ? listes.courants : null, villes = listes ? listes.villes : null;
  const spans = [];
  for (let [debut, fin, etiquette] of candidats) {
    let val = texte.slice(debut, fin);
    for (;;) {
      const m = RE_TETE_NER.exec(val);
      if (!m || m[0].length >= val.length) break;
      if (m.groups && m.groups.mot !== undefined && !DETERMINANTS.has(cleMot(m.groups.mot))) break;
      debut += m[0].length;
      val = texte.slice(debut, fin);
    }
    const valS = strip(val, " .,;:«»\"'()");
    if (valS.length < 2 || !/\p{Lu}/u.test(valS) || /\d/.test(valS)) continue;
    if (valS.includes("\n")) continue;
    const ms = mots(valS);
    if (!ms.length || ms.every(m => estMotBanal(m, courants))) continue;
    if (estVille(valS, villes) || INSTITUTIONS.has(cleMot(valS))) continue;
    if (RE_CHIFFRE_ROMAIN.test(valS)) continue;
    const finSpan = debut + rstrip(val, " .,;:").length;
    if (etiquette === "PER") {
      if (ms.length === 1 && (MOTS_VIDES.has(ms[0]) || TITRES.has(ms[0]))) continue;
      // Le modèle propose parfois le seul nom de famille : un prénom juste devant (« Jean » Dupont) lui est rattaché
      const avant = RE_PRENOM_AVANT.exec(texte.slice(Math.max(0, debut - 30), debut));
      let d = debut;
      if (avant && !estMotBanal(avant[1], courants) && !estVille(avant[1], villes)) d -= avant[0].length;
      spans.push(span(d, finSpan, "PERSONNE", P_NER, "ner"));
    } else {
      if (ms.some(m => MOTS_INSTITUTIONS.has(m)) || FORMES_SET.has(valS.toUpperCase())) continue;
      if (estMajuscules(valS) && valS.length <= 3) continue;
      spans.push(span(debut, finSpan, "SOCIETE", P_NER, "ner"));
    }
  }
  return spans;
}

// ---------------------------------------------------------------------------- règles
const ARTICLES = new Set(["les", "la", "le", "l'", "l’"]);
const LIAISONS_FIN = new Set(["&", "et", "de", "du", "des", "d'", "la", "le", "les", "and", "of", "the"]);

function nettoyerNomSociete(texte, debut, fin, garderArticle = false) {
  const ms = texte.slice(debut, fin).split(/\s+/).filter(Boolean);
  while (ms.length && LIAISONS_FIN.has(strip(fold(ms[ms.length - 1]), ".,"))) ms.pop();
  while (ms.length && MOTS_VIDES.has(strip(fold(ms[0]), ".,"))) {
    if (garderArticle && ARTICLES.has(fold(ms[0])) && ms.length > 1) break;
    ms.shift();
  }
  if (!ms.length) return null;
  if (!/^(?:[A-Za-z]\.)+$/.test(ms[ms.length - 1])) {
    ms[ms.length - 1] = rstrip(ms[ms.length - 1], ".,;:");
    if (!ms[ms.length - 1]) { ms.pop(); if (!ms.length) return null; }
  }
  const nom = ms.join(" ");
  if (FORMES_SET.has(nom.toUpperCase()) || nom.length < 2) return null;
  if (ms.every(m => { const f = fold(m); return MOTS_VIDES.has(f) || MOTS_INSTITUTIONS.has(f); })) return null;
  const d = texte.indexOf(ms[0], debut);
  const f = texte.lastIndexOf(ms[ms.length - 1], fin - ms[ms.length - 1].length) + ms[ms.length - 1].length;
  if (d < 0 || f <= d) return null;
  return [d, f];
}

function detecterRegles(texte, types, toutesDates, listes = null) {
  const spans = [];
  const courants = listes ? listes.courants : null, villes = listes ? listes.villes : null;
  const ajouter = (d, f, t, p, src) => { if (types.has(t) && f > d) spans.push(span(d, f, t, p, src)); };
  const debutM = m => m.index, finM = m => m.index + m[0].length;

  for (const m of chercher(RE_EMAIL, texte)) ajouter(debutM(m), finM(m), "EMAIL", P_IDENTIFIANT, "regle");
  for (const m of chercher(RE_IBAN, texte)) if (ibanOk(m[0])) ajouter(debutM(m), finM(m), "IBAN", P_IDENTIFIANT + 2, "regle");
  for (const m of chercher(RE_TVA, texte)) ajouter(debutM(m), finM(m), "TVA", P_IDENTIFIANT + 1, "regle");
  for (const m of chercher(RE_NIR, texte)) {
    const ctx = contexteAvant(texte, m.index, 60);
    const indice = ["secu", "nir", "insee", "numero ss", "n° ss", "assure social"].some(k => ctx.includes(k));
    const longueur = m[0].replace(/\s/g, "").length;
    if (indice || (longueur === 15 && nirOk(m[0]))) ajouter(debutM(m), finM(m), "NIR", P_IDENTIFIANT + 1, "regle");
  }
  for (const m of chercher(RE_SIRET, texte)) {
    const chiffres = m[0].replace(/\D/g, "");
    if (siretOk(chiffres) || contexteAvant(texte, m.index).includes("siret")) ajouter(debutM(m), finM(m), "SIRET", P_IDENTIFIANT, "regle");
  }
  const RE_DEVISE = /^\s*(?:€|euros?(?![\p{L}\p{N}_])|eur(?![\p{L}\p{N}_])|k€|m€)/iu;
  for (const m of chercher(RX.RE_RCS, texte)) {
    const num = groupe(m, "num");
    if (RE_DEVISE.test(texte.slice(num.end, num.end + 8))) continue;
    const chiffres = num.value.replace(/\D/g, "");
    ajouter(num.start, num.end, chiffres.length === 14 ? "SIRET" : "SIREN", P_IDENTIFIANT + 1, "regle");
  }
  for (const m of chercher(RE_SIREN, texte)) {
    const chiffres = m[0].replace(/\D/g, "");
    const ctx = contexteAvant(texte, m.index).split(/\d/).pop();
    if (RE_DEVISE.test(texte.slice(finM(m), finM(m) + 8))) continue;
    if (["siren", "rcs", "r.c.s", "immatricul", "identification", "registre"].some(k => ctx.includes(k)) ||
        (luhnOk(chiffres) && /(?:n[°o]\s*|numero\s*)$/.test(ctx))) {
      ajouter(debutM(m), finM(m), "SIREN", P_IDENTIFIANT - 1, "regle");
    }
  }
  for (const m of chercher(RE_TEL, texte)) ajouter(debutM(m), finM(m), "TELEPHONE", P_IDENTIFIANT - 2, "regle");

  for (const m of chercher(RX.RE_DATE_NAISSANCE, texte)) { const g = groupe(m, "d"); ajouter(g.start, g.end, "DATE_NAISSANCE", P_DATE_NAISSANCE, "regle"); }
  for (const m of chercher(RX.RE_LIEU_NAISSANCE, texte)) {
    const lieu = groupe(m, "lieu"), dep = groupe(m, "dep");
    ajouter(lieu.start, dep ? dep.end + 1 : lieu.end, "LIEU_NAISSANCE", P_LIEU_NAISSANCE, "regle");
  }
  if (toutesDates) for (const m of chercher(RE_DATE, texte)) ajouter(debutM(m), finM(m), "DATE", P_DATE, "regle");

  for (const m of chercher(RX.RE_ADRESSE, texte)) {
    let fin = finM(m);
    for (;;) {
      while (fin > m.index && " ,.;".includes(texte[fin - 1])) fin--;
      const queue = /[ \u00a0](?:de|du|des|la|le|les|aux|au|sur|sous|en)$/.exec(texte.slice(m.index, fin));
      if (!queue) break;
      fin = m.index + queue.index;
    }
    ajouter(m.index, fin, "ADRESSE", P_ADRESSE, "regle");
  }
  for (const m of chercher(RX.RE_CP_VILLE, texte)) ajouter(debutM(m), finM(m), "ADRESSE", P_ADRESSE - 1, "regle");
  for (const m of chercher(RE_BOITE, texte)) ajouter(debutM(m), finM(m), "ADRESSE", P_ADRESSE - 1, "regle");

  // Personnes précédées d'une civilité
  for (const m of chercher(RX.RE_CIVILITE, texte)) {
    const g = groupe(m, "nom");
    const ms = mots(g.value);
    if (!ms.length || ms.every(x => TITRES.has(x) || MOTS_VIDES.has(x))) continue;
    const d = g.start;
    let f = g.end;
    const brut = g.value.split(/\s+/).filter(Boolean);
    const garde = [];
    for (const w of brut) {
      if (MOTS_VIDES.has(strip(fold(w), ".,")) && garde.length) break;
      garde.push(w);
    }
    if (garde.length) f = d + garde.join(" ").length;
    if (garde.length && MOTS_VIDES.has(fold(garde[0]))) continue;
    if (garde.length && garde.every(w => new RegExp(`^[${UP}]\\.?$`, "u").test(w))) continue;
    ajouter(d, f, "PERSONNE", P_CIVILITE, "regle");
  }

  // Prénom NOM / NOM Prénom
  for (const [re, bonus] of [[RX.RE_PRENOM_NOM, 0], [RX.RE_NOM_PRENOM, -5]]) {
    for (const m of chercher(re, texte)) {
      if (ligneEnMajuscules(texte, m.index)) continue;
      const g = groupe(m, "nom");
      const ms = g.value.split(/\s+/).filter(Boolean);
      const msN = ms.map(fold);
      if (msN.some(x => MOTS_VIDES.has(x) || MOTS_INSTITUTIONS.has(x) || FORMES_SET.has(x.toUpperCase()))) continue;
      if (ms.some(x => DETERMINANTS.has(cleMot(x)) || SIGLES.has(cleMot(x))) || ms.every(x => estMotBanal(x, courants))) continue;
      ajouter(g.start, g.end, "PERSONNE", P_PRENOM_NOM + bonus, "regle");
    }
  }

  // Sociétés
  for (const nomRe of ["RE_SOC_GUILLEMETS", "RE_SOC_FORME_AVANT", "RE_SOC_FORME_APRES", "RE_SOC_SOCIETE"]) {
    for (const m of chercher(RX[nomRe], texte)) {
      const g = groupe(m, "nom");
      if (nomRe !== "RE_SOC_GUILLEMETS" && ligneEnMajuscules(texte, m.index)) {
        const forme = strip(texte.slice(m.index, g.start), " .");
        if (nomRe !== "RE_SOC_FORME_AVANT" || ["SA", "SEL", "SEM"].includes(forme)) continue;
      }
      const garder = nomRe === "RE_SOC_FORME_AVANT" || nomRe === "RE_SOC_SOCIETE";
      const res = nettoyerNomSociete(texte, g.start, g.end, garder);
      if (res) ajouter(res[0], res[1], "SOCIETE", P_SOCIETE + (nomRe === "RE_SOC_GUILLEMETS" ? 3 : 0), "regle");
    }
  }

  // Dénomination commerciale
  for (const m of chercher(RX.RE_SOC_DENOMINATION, texte)) {
    if (ligneEnMajuscules(texte, m.index)) continue;
    const g = groupe(m, "nom");
    const d = g.start;
    let f = g.end;
    while (f > d && ".,;:".includes(texte[f - 1])) f--;
    const suite = texte.slice(d, f).split(/[ \u00a0]+/).slice(1).filter(w => !["&", "et", "de", "du", "des", "d", "la", "le", "les"].includes(cleMot(w)));
    if (!suite.length || suite.every(w => estMotBanal(w, courants) || estVille(w, villes))) continue;
    if (INSTITUTIONS.has(cleMot(texte.slice(d, f)))) continue;
    ajouter(d, f, "SOCIETE", P_SOCIETE + 1, "regle");
  }

  // Nom isolé dans un tableau
  for (const m of chercher(RX.RE_LIGNE_TABLEAU, texte)) {
    const g = groupe(m, "nom");
    const ms = g.value.split(/[ \u00a0\-]+/).filter(w => w && !RE_PARTICULE.test(w));
    if (!ms.length || ms.some(w => estMotBanal(w, courants) || FORMES_SET.has(w.toUpperCase()))) continue;
    if (estVille(g.value, villes) || ms.some(w => estVille(w, villes))) continue;
    ajouter(g.start, g.end, "PERSONNE", P_NER - 2, "tableau");
  }
  return spans;
}

// ---------------------------------------------------------------------------- termes, propagation, arbitrage
function motifSouple(valeur) {
  const parties = valeur.trim().split(/\s+/).filter(Boolean).map(p => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return parties.join("[ \\u00a0]+").replace(/['’]/g, "['’]");
}

function rechercherTermes(texte, termes, priorite, source, exigerMajuscule = false) {
  const spans = [];
  for (const [type, valeur] of termes) {
    if (!valeur || valeur.trim().length < 2) continue;
    let re;
    if (["SIRET", "SIREN", "TVA", "IBAN", "NIR", "TELEPHONE"].includes(type)) {
      const chiffres = valeur.replace(/[^0-9A-Za-z]/g, "");
      re = new RegExp(`(?<![0-9A-Za-z])${[...chiffres].join("[ \\u00a0.\\-]?")}(?![0-9A-Za-z])`, "giu");
    } else {
      re = rx(`(?<![\\w])${motifSouple(valeur)}(?![\\w])`, "gi");
    }
    for (const m of chercher(re, texte)) {
      if (exigerMajuscule && !estMajuscules(m[0][0])) continue;
      spans.push(span(m.index, m.index + m[0].length, type, priorite, source, valeur));
    }
  }
  return spans;
}

function variantesNom(valeur, type) {
  const out = [];
  const ms = valeur.trim().split(/[ \u00a0]+/).filter(Boolean);
  if (type === "PERSONNE" && ms.length >= 2) {
    const caps = ms.filter(w => w.length >= 3 && estMajuscules(w));
    if (caps.length) out.push(caps.join(" "));
    const dernier = ms[ms.length - 1];
    if (dernier.length >= 3 && !MOTS_VIDES.has(fold(dernier))) out.push(dernier);
    for (let i = 1; i < ms.length; i++) {
      if (RE_PARTICULE.test(ms[i])) { out.push(ms.slice(i).join(" ")); break; }
    }
  }
  if (type === "SOCIETE") {
    const sansForme = ms.filter(w => !FORMES_SET.has(strip(w.toUpperCase(), "().,")));
    if (sansForme.length > 0 && sansForme.length < ms.length) out.push(sansForme.join(" "));
  }
  const uniques = [];
  for (const v of out) if (v !== valeur && !uniques.includes(v) && !MOTS_VIDES.has(fold(v))) uniques.push(v);
  return uniques;
}

function resoudre(spans, texte, jamais) {
  for (const s of spans) s.value = texte.slice(s.start, s.end);
  const candidats = spans.filter(s => s.value.trim() && !jamais.has(normaliser(s.value)) && !RE_MARQUEUR_SEUL.test(s.value.trim()));
  candidats.sort((a, b) => (b.priority - a.priority) || ((b.end - b.start) - (a.end - a.start)) || (a.start - b.start));
  const occupe = new Uint8Array(texte.length + 1);
  const retenus = [];
  for (const s of candidats) {
    let libre = true;
    for (let i = s.start; i < s.end; i++) if (occupe[i]) { libre = false; break; }
    if (!libre) continue;
    retenus.push(s);
    occupe.fill(1, s.start, s.end);
  }
  retenus.sort((a, b) => a.start - b.start);
  return retenus;
}

module.exports = {
  TYPES, TYPES_PAR_DEFAUT, P_IMPOSE, P_CONNU, P_PROPAGATION, P_NER, RE_MARQUEUR,
  normaliser, estMotBanal, estVille, zonesProtegees, appliquerZones, fusionnerAdjacents, chargerListes, analyserTerme,
  filtrerCandidatsNer, detecterRegles, rechercherTermes, variantesNom, resoudre, ibanOk, nirOk, siretOk, luhnOk, rx, ci,
};

  },
  "./moteur": function (module, exports, require, __dirname) {
/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Moteur local : anonymisation et ré-identification sur le poste, sans serveur
 * (portage de app/engine.py du serveur 1.1.0), avec une table de correspondance chiffrée par affaire.
 *
 * Table de correspondance :
 *  - un fichier par référence d'anonymisation (D-xxxxxxxx.json) ;
 *  - valeurs réelles chiffrées en AES-256-GCM avec une clé propre à l'affaire (dérivée par HKDF) ;
 *  - recherche d'une valeur déjà vue par empreinte HMAC-SHA256 (jamais de valeur en clair) ;
 *  - clé maîtresse protégée sous Windows par DPAPI (liée à la session Windows de l'utilisateur).
 */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { spawn } = require("child_process");
const D = require("./detect");
const { candidatsOllama } = require("./ner-ollama");

const CONSIGNE =
  "Consigne : le texte ci-dessous a été pseudonymisé. Les éléments d'identification ont été remplacés par des marqueurs entre crochets " +
  "([PERSONNE_1], [SOCIETE_1], [ADRESSE_1], [SIRET_1]…). Reprends ces marqueurs exactement à l'identique dans ta réponse (sans les traduire, " +
  "les accorder ni les modifier) et ne cherche pas à deviner les données d'origine. Un même marqueur désigne toujours la même personne ou entité.";
const TYPES_RE = [...D.TYPES].sort((a, b) => b.length - a.length).join("|");
const RE_MARQUEUR_SOUPLE = new RegExp(`\\[\\s*(${TYPES_RE})[ _\\-]?(\\d+)\\s*\\]|(?<![\\p{L}\\p{N}_\\[])(${TYPES_RE})_(\\d+)(?![\\p{L}\\p{N}_\\]])`, "giu");
const RE_DOSSIER = /^[\p{L}\p{N}_\-. ]{1,64}$/u;

// ---------------------------------------------------------------------------- clé maîtresse
function powershell(script, entree) {
  return new Promise(resolve => {
    const p = spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand",
      Buffer.from(script, "utf16le").toString("base64")], { windowsHide: true, stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    p.stdout.on("data", d => { out += d; });
    p.on("error", () => resolve(""));
    p.on("close", () => resolve(out.trim()));
    p.stdin.end(entree || "");
  });
}
const PS_DPAPI = op => `
Add-Type -AssemblyName System.Security
$e = [Convert]::FromBase64String([Console]::In.ReadToEnd().Trim())
$s = [Text.Encoding]::UTF8.GetBytes('anonymiseur-cabinet')
$r = [Security.Cryptography.ProtectedData]::${op}($e, $s, [Security.Cryptography.DataProtectionScope]::CurrentUser)
[Console]::Out.Write([Convert]::ToBase64String($r))`;

async function cleMaitresse(dossier) {
  fs.mkdirSync(dossier, { recursive: true });
  const fichier = path.join(dossier, "cle.dat");
  const dpapi = process.platform === "win32" && process.env.ANON_DPAPI !== "0";
  if (fs.existsSync(fichier)) {
    const contenu = JSON.parse(fs.readFileSync(fichier, "utf8"));
    if (contenu.protection === "dpapi") {
      const b64 = await powershell(PS_DPAPI("Unprotect"), contenu.cle);
      const cle = Buffer.from(b64, "base64");
      if (cle.length !== 32) throw new Error("clé de la table locale illisible (session Windows différente ?)");
      return cle;
    }
    return Buffer.from(contenu.cle, "base64");
  }
  const cle = crypto.randomBytes(32);
  let enregistre = { protection: "fichier", cle: cle.toString("base64") };
  if (dpapi) {
    const prot = await powershell(PS_DPAPI("Protect"), cle.toString("base64"));
    if (prot) enregistre = { protection: "dpapi", cle: prot };
  }
  fs.writeFileSync(fichier, JSON.stringify(enregistre), { encoding: "utf8", mode: 0o600 });
  return cle;
}

// ---------------------------------------------------------------------------- table de correspondance
class Stockage {
  constructor(dossier) {
    this.dossier = dossier;
    this.cle = null;
    this.cache = new Map();
    this.modifies = new Set();
  }

  async ouvrir() {
    if (!this.cle) this.cle = await cleMaitresse(this.dossier);
    return this;
  }

  valider(dossier) {
    const d = String(dossier || "general").trim();
    if (!RE_DOSSIER.test(d)) throw new Error("Nom de dossier invalide (lettres, chiffres, espace, - _ . ; 64 caractères max)");
    return d;
  }

  cleDe(ref, usage) {
    return Buffer.from(crypto.hkdfSync("sha256", this.cle, Buffer.from("anonymiseur-cabinet"), Buffer.from(`${usage}:${ref}`), 32));
  }

  fichier(ref) {
    return path.join(this.dossier, encodeURIComponent(ref) + ".json");
  }

  table(ref) {
    // Relue si une autre instance de l'extension l'a modifiée sur le disque (et qu'aucun changement n'attend ici)
    let mtime = 0;
    try { mtime = fs.statSync(this.fichier(ref)).mtimeMs; } catch { /* pas encore de fichier */ }
    if (this.cache.has(ref) && !this.modifies.has(ref) && (this.mtimes || new Map()).get(ref) !== mtime) this.cache.delete(ref);
    if (!this.cache.has(ref)) {
      let t;
      try { t = JSON.parse(fs.readFileSync(this.fichier(ref), "utf8")); } catch { t = null; }
      this.cache.set(ref, t || { version: 1, ref, cree: Date.now(), utilise: Date.now(), compteurs: {}, entrees: [] });
      (this.mtimes = this.mtimes || new Map()).set(ref, mtime);
    }
    return this.cache.get(ref);
  }

  empreinte(ref, norm) {
    return crypto.createHmac("sha256", this.cleDe(ref, "empreinte")).update(norm, "utf8").digest("hex");
  }

  chiffrer(ref, valeur) {
    const iv = crypto.randomBytes(12);
    const c = crypto.createCipheriv("aes-256-gcm", this.cleDe(ref, "table"), iv);
    const corps = Buffer.concat([c.update(valeur, "utf8"), c.final()]);
    return [iv, c.getAuthTag(), corps].map(b => b.toString("base64")).join(".");
  }

  dechiffrer(ref, chiffre) {
    const [iv, tag, corps] = chiffre.split(".").map(b => Buffer.from(b, "base64"));
    const d = crypto.createDecipheriv("aes-256-gcm", this.cleDe(ref, "table"), iv);
    d.setAuthTag(tag);
    return Buffer.concat([d.update(corps), d.final()]).toString("utf8");
  }

  toucher(ref) {
    this.table(ref).utilise = Date.now();
    this.modifies.add(ref);
  }

  marqueurPour(ref, type, valeur, norm, canoniqueDe = null) {
    const t = this.table(ref);
    const emp = this.empreinte(ref, norm);
    const existante = t.entrees.find(e => e.empreinte === emp);
    this.modifies.add(ref);
    if (existante) { existante.occurrences++; return existante.marqueur; }
    let marqueur = null, canonique = false;
    if (canoniqueDe !== null) {
      const ref2 = t.entrees.find(e => e.empreinte === this.empreinte(ref, canoniqueDe));
      if (ref2) { marqueur = ref2.marqueur; type = ref2.type; }
    }
    if (marqueur === null) {
      const n = (t.compteurs[type] || 0) + 1;
      t.compteurs[type] = n;
      marqueur = `[${type}_${n}]`;
      canonique = true;
    }
    t.entrees.push({ marqueur, type, empreinte: emp, valeur: this.chiffrer(ref, valeur), canonique, occurrences: 1, cree: Date.now() });
    return marqueur;
  }

  enregistrer() {
    for (const ref of this.modifies) {
      const f = this.fichier(ref), tmp = f + ".tmp";
      fs.writeFileSync(tmp, JSON.stringify(this.cache.get(ref) || this.table(ref)), { encoding: "utf8", mode: 0o600 });
      fs.renameSync(tmp, f);
      try { (this.mtimes = this.mtimes || new Map()).set(ref, fs.statSync(f).mtimeMs); } catch { /* relu au prochain accès */ }
    }
    this.modifies.clear();
  }

  valeursConnues(ref) {
    const exclus = this.exclusions(ref);
    return this.table(ref).entrees.filter(e => !exclus.has(e.empreinte)).map(e => [e.marqueur, e.type, this.dechiffrer(ref, e.valeur), e.canonique]);
  }

  tableInverse(ref) {
    const out = {};
    const entrees = this.table(ref).entrees;
    for (const e of entrees) if (e.canonique) out[e.marqueur] = this.dechiffrer(ref, e.valeur);
    // Marqueurs absorbés par une fusion : toujours ré-identifiables dans les anciens documents
    for (const e of entrees) if (e.ancien && e.ancienCanonique && !(e.ancien in out)) out[e.ancien] = this.dechiffrer(ref, e.valeur);
    return out;
  }

  // ------------------------------------------------------------------ corrections (aucune valeur réelle renvoyée)
  typesMarqueurs(ref) {
    const out = {};
    for (const e of this.table(ref).entrees) if (!(e.marqueur in out)) out[e.marqueur] = e.type;
    return out;
  }

  fusionner(ref, garder, absorbes) {
    const type = this.typesMarqueurs(ref)[garder];
    let n = 0;
    for (const e of this.table(ref).entrees) {
      if (!absorbes.includes(e.marqueur)) continue;
      if (!e.ancien) { e.ancien = e.marqueur; e.ancienCanonique = e.canonique; }
      Object.assign(e, { marqueur: garder, type, canonique: false });
      n++;
    }
    this.modifies.add(ref);
    return n;
  }

  exclure(ref, marqueur) {
    const t = this.table(ref);
    t.exclus = t.exclus || [];
    const emps = t.entrees.filter(e => e.marqueur === marqueur).map(e => e.empreinte);
    for (const e of emps) if (!t.exclus.includes(e)) t.exclus.push(e);
    this.modifies.add(ref);
    return emps.length;
  }

  reinclure(ref, { marqueur = null, empreinte = null } = {}) {
    const t = this.table(ref);
    const cibles = new Set(empreinte !== null ? [empreinte] : t.entrees.filter(e => e.marqueur === marqueur).map(e => e.empreinte));
    const avant = (t.exclus || []).length;
    t.exclus = (t.exclus || []).filter(e => !cibles.has(e));
    this.modifies.add(ref);
    return avant - t.exclus.length;
  }

  exclusions(ref) {
    return new Set(this.table(ref).exclus || []);
  }

  entites(ref, avecValeurs) {
    const parMarqueur = new Map();
    for (const e of this.table(ref).entrees) {
      const x = parMarqueur.get(e.marqueur) || { marqueur: e.marqueur, type: e.type, occurrences: 0, variantes: [] };
      x.occurrences += e.occurrences;
      if (avecValeurs) { if (e.canonique) x.valeur = this.dechiffrer(ref, e.valeur); else x.variantes.push(this.dechiffrer(ref, e.valeur)); }
      parMarqueur.set(e.marqueur, x);
    }
    const out = [...parMarqueur.values()];
    const exclus = this.exclusions(ref);
    const marqueursExclus = new Set(this.table(ref).entrees.filter(e => exclus.has(e.empreinte)).map(e => e.marqueur));
    for (const x of out) if (marqueursExclus.has(x.marqueur)) x.exclu = true;
    if (!avecValeurs) for (const x of out) delete x.variantes;
    return out.sort((a, b) => a.type.localeCompare(b.type) || parseInt(a.marqueur.replace(/\D/g, ""), 10) - parseInt(b.marqueur.replace(/\D/g, ""), 10));
  }

  listerDossiers() {
    let noms = [];
    try { noms = fs.readdirSync(this.dossier).filter(n => n.endsWith(".json")); } catch { /* aucun */ }
    return noms.map(n => {
      const t = this.table(decodeURIComponent(n.slice(0, -5)));
      return { id: t.ref, cree: t.cree / 1000, utilise: t.utilise / 1000, nb_entites: new Set(t.entrees.map(e => e.marqueur)).size };
    }).sort((a, b) => b.utilise - a.utilise);
  }

  supprimer(ref) {
    this.cache.delete(ref);
    this.modifies.delete(ref);
    try { fs.unlinkSync(this.fichier(ref)); } catch { /* déjà absent */ }
  }
}

// ---------------------------------------------------------------------------- moteur
class Moteur {
  /**
   * @param stockage Stockage ouvert
   * @param listes   listes personnalisées (D.chargerListes)
   * @param ner      { url, modele } pour Ollama, ou null (règles seules) ; ner.candidats(texte) pour les tests
   */
  constructor(stockage, listes, ner = null) {
    this.store = stockage;
    this.listes = listes || D.chargerListes(null);
    this.ner = ner;
    this.etatNer = { actif: false, modele: ner && ner.modele, erreur: ner ? null : "non configuré" };
  }

  async candidats(texte) {
    if (!this.ner) return null;
    try {
      const r = this.ner.candidats ? { candidats: await this.ner.candidats(texte) } : await candidatsOllama(texte, this.ner);
      this.etatNer = { actif: true, modele: this.ner.modele, erreur: null };
      return r.candidats;
    } catch (e) {
      this.etatNer = { actif: false, modele: this.ner.modele, erreur: e.message };
      return null;
    }
  }

  async anonymiser(texte, dossier, options = {}, inclureValeurs = false) {
    dossier = this.store.valider(dossier);
    this.store.toucher(dossier);
    const types = new Set(options.types || D.TYPES_PAR_DEFAUT);
    const toutesDates = !!options.toutes_dates;
    if (toutesDates) types.add("DATE");
    const utiliserNer = options.ner !== false;

    const zonesMarqueurs = [];
    for (const m of texte.matchAll(D.RE_MARQUEUR)) zonesMarqueurs.push([m.index, m.index + m[0].length]);
    const horsMarqueurs = spans => spans.filter(s => !zonesMarqueurs.some(([a, b]) => a < s.end && s.start < b));
    const zones = D.zonesProtegees(texte);
    const jamais = new Set(this.listes.jamais);
    for (const t of options.jamais || []) if (typeof t === "string" && t.trim()) jamais.add(D.normaliser(t));

    // 1. Détection automatique
    let spans = D.detecterRegles(texte, types, toutesDates, this.listes);
    let nerActif = false;
    if (utiliserNer && this.ner) {
      const cands = await this.candidats(texte);
      if (cands) {
        nerActif = true;
        spans = spans.concat(D.filtrerCandidatsNer(texte, cands, this.listes).filter(s => types.has(s.type)));
      }
    }
    // 2. Termes imposés
    const imposes = [...this.listes.toujours];
    for (const t of options.termes || []) if (typeof t === "string" && t.trim()) imposes.push(D.analyserTerme(t));
    spans = spans.concat(D.rechercherTermes(texte, imposes, D.P_IMPOSE, "impose"));
    // 3. Valeurs déjà connues du dossier
    const connues = this.store.valeursConnues(dossier);
    for (const [, type, valeur] of connues) {
      const unMot = valeur.split(/\s+/).filter(Boolean).length === 1;
      spans = spans.concat(D.rechercherTermes(texte, [[type, valeur]], D.P_CONNU, "connu", ["PERSONNE", "SOCIETE", "AUTRE"].includes(type) && unMot));
    }
    // Valeurs exclues par l'utilisateur pour ce dossier (corriger_entite) : plus jamais masquées, sauf terme imposé
    const exclus = this.store.exclusions(dossier);
    const nonExclus = liste => !exclus.size ? liste
      : liste.filter(s => s.source === "impose" || !exclus.has(this.store.empreinte(dossier, D.normaliser(texte.slice(s.start, s.end), s.type))));
    spans = nonExclus(D.appliquerZones(horsMarqueurs(spans), zones, texte));
    let retenus = D.resoudre(spans, texte, jamais);

    // 4. Propagation
    let propag = [];
    const references = new Map();
    for (const s of retenus) if (s.type === "PERSONNE" || s.type === "SOCIETE") references.set(`${s.type}\u0000${s.value}`, [s.type, s.value]);
    for (const [, t, v, c] of connues) if (c && (t === "PERSONNE" || t === "SOCIETE")) references.set(`${t}\u0000${v}`, [t, v]);
    for (const [type, valeur] of references.values()) {
      propag = propag.concat(D.rechercherTermes(texte, [[type, valeur]], D.P_PROPAGATION + 1, "meme_texte", true));
      for (const variante of D.variantesNom(valeur, type)) {
        if (jamais.has(D.normaliser(variante))) continue;
        for (const s of D.rechercherTermes(texte, [[type, variante]], D.P_PROPAGATION, "propagation", true)) {
          s.canonical = valeur;
          propag.push(s);
        }
      }
    }
    if (propag.length) {
      propag = nonExclus(D.appliquerZones(horsMarqueurs(propag), zones, texte));
      retenus = D.resoudre(spans.concat(propag), texte, jamais);
    }
    retenus = D.fusionnerAdjacents(retenus, texte);

    // Rattacher une forme courte au nom complet quand il n'y a pas d'ambiguïté
    const varianteVersRef = new Map();
    for (const [type, valeur] of references.values()) {
      for (const v of D.variantesNom(valeur, type)) {
        const k = `${type}\u0000${D.normaliser(v)}`;
        if (!varianteVersRef.has(k)) varianteVersRef.set(k, new Set());
        varianteVersRef.get(k).add(D.normaliser(valeur));
      }
    }
    const refsOriginales = new Map();
    for (const [, v] of references.values()) refsOriginales.set(D.normaliser(v), v);
    for (const s of retenus) {
      if (s.source === "propagation" || (s.type !== "PERSONNE" && s.type !== "SOCIETE")) continue;
      const refs = varianteVersRef.get(`${s.type}\u0000${D.normaliser(s.value)}`);
      if (refs && refs.size === 1) {
        const ref = [...refs][0];
        if (ref !== D.normaliser(s.value)) { s.source = "propagation"; s.canonical = refsOriginales.get(ref); }
      }
    }

    // 5. Attribution des marqueurs (références d'abord, variantes ensuite)
    const attribution = new Map();
    const ordre = retenus.map((_, i) => i).sort((a, b) => (retenus[a].source === "propagation") - (retenus[b].source === "propagation"));
    for (const i of ordre) {
      const s = retenus[i];
      const norm = D.normaliser(s.value, s.type);
      const canon = s.source === "propagation" && s.canonical ? D.normaliser(s.canonical, s.type) : null;
      const valeur = s.value.trim().replace(/[ \t]*\r?\n[ \t]*/g, " ");
      attribution.set(i, this.store.marqueurPour(dossier, s.type, valeur, norm, canon));
    }
    this.store.enregistrer();

    // 6. Remplacement
    let sortie = "", pos = 0;
    retenus.forEach((s, i) => { sortie += texte.slice(pos, s.start) + attribution.get(i); pos = s.end; });
    sortie += texte.slice(pos);
    if (options.consigne) sortie = CONSIGNE + "\n\n---\n\n" + sortie;

    const compte = new Map(), typesParMarqueur = new Map();
    for (const [i, m] of attribution) { compte.set(m, (compte.get(m) || 0) + 1); typesParMarqueur.set(m, retenus[i].type); }
    const inverse = inclureValeurs ? this.store.tableInverse(dossier) : {};
    const entites = [...compte.entries()].map(([marqueur, n]) => {
      const e = { marqueur, type: typesParMarqueur.get(marqueur), occurrences: n };
      if (inclureValeurs) {
        e.valeur = inverse[marqueur] || "";
        e.formes = [...new Set([...attribution].filter(([, m]) => m === marqueur).map(([i]) => retenus[i].value))].sort();
      }
      return e;
    }).sort((a, b) => a.type.localeCompare(b.type) || parseInt(a.marqueur.replace(/\D/g, ""), 10) - parseInt(b.marqueur.replace(/\D/g, ""), 10));
    const statistiques = {};
    for (const e of entites) statistiques[e.type] = (statistiques[e.type] || 0) + 1;
    const avertissements = [];
    if (utiliserNer && !nerActif) {
      avertissements.push("Reconnaissance des noms par le modèle local (Ollama) inactive : seules les règles ont été appliquées. " +
        "Relisez particulièrement les noms de personnes et de sociétés.");
    }
    const r = { dossier, texte: sortie, entites, statistiques, nb_remplacements: retenus.length, avertissements };
    // Positions des données masquées dans le texte d'origine (aperçu de l'extension de navigateur)
    if (options.positions) r.segments = retenus.map((sp, i) => ({ debut: sp.start, fin: sp.end, marqueur: attribution.get(i), type: sp.type }));
    return r;
  }

  /** Corrections d'un dossier : fusionner, exclure, reinclure, ajouter (même comportement que le serveur 1.2.0). */
  corriger(dossier, action, marqueurs = null, type = null, valeur = null) {
    dossier = this.store.valider(dossier);
    const connus = this.store.typesMarqueurs(dossier);
    const norme = m => {
      const r = new RegExp(`^(?:${RE_MARQUEUR_SOUPLE.source})$`, "iu").exec(String(m).trim());
      if (!r) throw new Error(`Marqueur mal formé : ${String(m).slice(0, 40)}`);
      return `[${(r[1] || r[3]).toUpperCase()}_${r[2] || r[4]}]`;
    };
    const ms = [...new Set((marqueurs || []).map(norme))];
    if (["fusionner", "exclure", "reinclure"].includes(action)) {
      if (!ms.length) throw new Error("Indiquez le ou les marqueurs concernés.");
      const inconnus = ms.filter(m => !(m in connus));
      if (inconnus.length) throw new Error("Marqueur(s) inconnu(s) dans ce dossier : " + inconnus.join(", "));
    }
    let r;
    if (action === "fusionner") {
      if (ms.length < 2) throw new Error("Indiquez au moins deux marqueurs : celui à garder, puis celui ou ceux à fusionner.");
      r = { action, marqueur: ms[0], absorbes: ms.slice(1), valeurs: this.store.fusionner(dossier, ms[0], ms.slice(1)) };
    } else if (action === "exclure") {
      r = { action, marqueurs: ms, valeurs: ms.reduce((n, m) => n + this.store.exclure(dossier, m), 0) };
    } else if (action === "reinclure") {
      r = { action, marqueurs: ms, valeurs: ms.reduce((n, m) => n + this.store.reinclure(dossier, { marqueur: m }), 0) };
    } else if (action === "ajouter") {
      if (!D.TYPES.includes(type)) throw new Error("Type inconnu : " + D.TYPES.join(", "));
      const v = String(valeur || "").trim();
      if (v.length < 2 || v.length > 300 || /\[[A-Z_]+_\d+\]/.test(v)) throw new Error("Valeur invalide (2 à 300 caractères, sans marqueur).");
      const norm = D.normaliser(v, type);
      this.store.reinclure(dossier, { empreinte: this.store.empreinte(dossier, norm) });
      const m = this.store.marqueurPour(dossier, type, v, norm);
      r = { action, marqueur: m, deja_connu: m in connus };
    } else {
      throw new Error("Action inconnue : fusionner, exclure, reinclure ou ajouter.");
    }
    this.store.enregistrer();
    return r;
  }

  reidentifier(texte, dossier) {
    dossier = this.store.valider(dossier);
    const table = this.store.tableInverse(dossier);
    this.store.toucher(dossier);
    let remplaces = 0;
    const inconnus = new Set();
    let sortie = texte.replace(RE_MARQUEUR_SOUPLE, (tout, t1, n1, t3, n4) => {
      const cle = `[${(t1 || t3).toUpperCase()}_${n1 || n4}]`;
      if (cle in table) { remplaces++; return table[cle]; }
      inconnus.add(cle);
      return tout;
    });
    this.store.enregistrer();
    sortie = sortie.split(CONSIGNE + "\n\n---\n\n").join("");
    return { dossier, texte: sortie, nb_remplacements: remplaces, marqueurs_inconnus: [...inconnus].sort() };
  }
}

module.exports = { Moteur, Stockage, CONSIGNE };

  },
  "./ner-ollama": function (module, exports, require, __dirname) {
/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Prototype — reconnaissance des noms de personnes et d'organisations par un petit modèle de langue local (Ollama).
 * Destiné à remplacer spaCy dans une version autonome de l'extension (sans serveur Python).
 *
 * Garde-fous :
 *  - seule une adresse locale ou du réseau privé est acceptée (127.0.0.1, ::1, localhost, 10.x, 172.16-31.x, 192.168.x) ;
 *  - les modèles « cloud » d'Ollama (qui envoient le texte à l'extérieur) sont refusés ;
 *  - un nom proposé par le modèle n'est retenu que s'il figure mot pour mot dans le texte (pas d'invention).
 */
"use strict";

const SCHEMA = {
  type: "object",
  properties: {
    personnes: { type: "array", items: { type: "string" } },
    organisations: { type: "array", items: { type: "string" } },
  },
  required: ["personnes", "organisations"],
};

const CONSIGNE =
  "Tu repères les noms propres dans un texte juridique français. Réponds uniquement en JSON.\n" +
  "- personnes : noms de personnes physiques (prénom et/ou nom de famille), recopiés exactement comme dans le texte, sans civilité (M., Mme, Maître, Me, Dr).\n" +
  "- organisations : noms de sociétés, entreprises, associations, cabinets, agences privées, recopiés exactement comme dans le texte, sans la forme juridique (SAS, SARL…).\n" +
  "N'inclus jamais : villes, pays, régions, rues, juridictions (tribunal, cour…), administrations et institutions publiques, lois, codes, articles, dates, mois, montants, fonctions (président, gérant…), mots courants (Objet, Montant, Créance, Madame…).\n" +
  "Si aucun nom n'est présent, renvoie des listes vides.";

function adresseAutorisee(url) {
  let u;
  try { u = new URL(url); } catch { return false; }
  const h = u.hostname.replace(/^\[|\]$/g, "");
  return h === "localhost" || h === "::1" || /^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(h);
}

function modeleAutorise(modele) {
  return !!modele && !/(^|[:\-])cloud\b/i.test(modele);
}

/** Découpe le texte en morceaux d'environ `taille` caractères, sur des fins de paragraphe ou de ligne. */
function morceaux(texte, taille = 1500) {
  const out = [];
  let pos = 0;
  while (pos < texte.length) {
    let fin = Math.min(texte.length, pos + taille);
    if (fin < texte.length) {
      const coupe = Math.max(texte.lastIndexOf("\n", fin), texte.lastIndexOf(". ", fin));
      if (coupe > pos + taille / 3) fin = coupe + 1;
    }
    out.push({ debut: pos, texte: texte.slice(pos, fin) });
    pos = fin;
  }
  return out;
}

function echapper(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Toutes les occurrences, mot entier, d'un nom proposé (espaces souples). */
function occurrences(texte, nom) {
  const motif = nom.trim().split(/\s+/).map(echapper).join("[\\s\\u00a0]+");
  if (!motif) return [];
  const rx = new RegExp(`(?<![\\p{L}\\p{N}])${motif}(?![\\p{L}\\p{N}])`, "gu");
  const out = [];
  let m;
  while ((m = rx.exec(texte))) out.push([m.index, m.index + m[0].length]);
  return out;
}

async function appeler(url, modele, texte, delaiMs) {
  const rep = await fetch(url.replace(/\/+$/, "") + "/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(delaiMs),
    body: JSON.stringify({
      model: modele,
      stream: false,
      think: false,
      format: SCHEMA,
      keep_alive: "10m",
      options: { temperature: 0, num_ctx: 4096, seed: 1 },
      messages: [{ role: "system", content: CONSIGNE }, { role: "user", content: texte }],
    }),
  });
  if (!rep.ok) throw new Error(`Ollama a répondu ${rep.status} : ${(await rep.text()).slice(0, 200)}`);
  const corps = await rep.json();
  try { return JSON.parse(corps.message.content); } catch { return { personnes: [], organisations: [] }; }
}

/**
 * Propositions du modèle : [[début, fin, "PER"|"ORG"], …] (même forme que les propositions de spaCy).
 * Retourne aussi des statistiques : noms proposés, noms écartés car absents du texte, durée.
 */
async function candidatsOllama(texte, { url = "http://127.0.0.1:11434", modele, delaiMs = 120000 } = {}) {
  if (!adresseAutorisee(url)) throw new Error("Adresse Ollama refusée : seules les adresses locales ou du réseau privé sont acceptées.");
  if (!modeleAutorise(modele)) throw new Error("Modèle refusé : les modèles « cloud » envoient le texte hors du poste.");
  const debut = Date.now();
  const candidats = [], stats = { proposes: 0, inventes: 0, duree_ms: 0 };
  for (const m of morceaux(texte)) {
    if (!m.texte.trim()) continue;
    const r = await appeler(url, modele, m.texte, delaiMs);
    for (const [cle, etiquette] of [["personnes", "PER"], ["organisations", "ORG"]]) {
      for (const nom of new Set((Array.isArray(r[cle]) ? r[cle] : []).filter(x => typeof x === "string" && x.trim().length >= 2))) {
        stats.proposes++;
        const occ = occurrences(m.texte, nom);
        if (!occ.length) { stats.inventes++; continue; }
        for (const [a, b] of occ) candidats.push([m.debut + a, m.debut + b, etiquette]);
      }
    }
  }
  stats.duree_ms = Date.now() - debut;
  return { candidats, stats };
}

module.exports = { candidatsOllama, adresseAutorisee, modeleAutorise, occurrences, morceaux, CONSIGNE };

  },
  "./ner-modele": function (module, exports, require, __dirname) {
/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Reconnaissance des noms de personnes et d'organisations par un modèle de classification de jetons (CamemBERT-NER),
 * exécuté sur le poste (dans le navigateur avec transformers.js, ou sous Node). Aucun texte ne sort du poste.
 *
 * Le texte est découpé en mots (avec leur position exacte), chaque mot est découpé en jetons, le modèle donne une
 * étiquette par jeton ; l'étiquette du premier jeton vaut pour le mot. Les mots consécutifs de même type forment une
 * proposition [début, fin, "PER"|"ORG"], filtrée ensuite par les règles (detect.filtrerCandidatsNer), comme spaCy ou Ollama.
 */
"use strict";

const RE_MOT = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*|[^\s\p{L}\p{N}]/gu;

function typeEtiquette(brut) {
  const t = String(brut || "O").replace(/^[BI]-/, "");
  if (/^(PER|PERSON|PERSONNE|NOM_PERSONNE|PRENOM_PERSONNE)$/i.test(t)) return "PER";
  if (/^(ORG|ORGANIZATION|ORGANISATION|SOCIETE|NOM_SOCIETE)$/i.test(t)) return "ORG";
  return null;
}

/**
 * @param texte texte à analyser
 * @param outils { tokenizer, model, Tensor } (transformers.js), maxJetons : taille d'une fenêtre (≤ 510)
 * @returns [[début, fin, "PER"|"ORG"], …]
 */
async function candidatsModele(texte, { tokenizer, model, Tensor, maxJetons = 256 }) {
  const mots = [];
  for (const m of texte.matchAll(RE_MOT)) {
    const ids = tokenizer.encode(m[0], { add_special_tokens: false });
    mots.push({ debut: m.index, fin: m.index + m[0].length, ids: ids.length ? ids.slice(0, 50) : [] });
  }
  const id2label = model.config.id2label;
  const cadre = tokenizer.encode("a");
  const CLS = cadre[0], SEP = cadre[cadre.length - 1];
  const etiquettes = new Array(mots.length).fill("O");
  let i = 0;
  while (i < mots.length) {
    // Fenêtre de mots ; on coupe de préférence après une fin de phrase
    let j = i, n = 0;
    while (j < mots.length && (n + mots[j].ids.length <= maxJetons || j === i)) { n += mots[j].ids.length; j++; }
    if (j < mots.length) {
      for (let k = j - 1; k > i + Math.floor((j - i) / 2); k--) {
        if (/^[.!?;\n]$/.test(texte.slice(mots[k].debut, mots[k].fin))) { j = k + 1; break; }
      }
    }
    const ids = [CLS], premiers = [];
    for (let k = i; k < j; k++) { premiers.push(mots[k].ids.length ? ids.length : -1); ids.push(...mots[k].ids); }
    ids.push(SEP);
    const tenseur = valeurs => new Tensor("int64", BigInt64Array.from(valeurs.map(v => BigInt(v))), [1, valeurs.length]);
    const { logits } = await model({ input_ids: tenseur(ids), attention_mask: tenseur(ids.map(() => 1)) });
    const nb = logits.dims[2], donnees = logits.data;
    premiers.forEach((p, k) => {
      if (p < 0) return;
      let meilleur = 0;
      for (let c = 1; c < nb; c++) if (donnees[p * nb + c] > donnees[p * nb + meilleur]) meilleur = c;
      etiquettes[i + k] = id2label[meilleur] || "O";
    });
    i = j;
  }
  // Regroupement des mots consécutifs de même type (séparés par des espaces, ou par « & » / « - »)
  const out = [];
  let cour = null;
  mots.forEach((m, k) => {
    const brut = etiquettes[k], type = typeEtiquette(brut);
    const entre = texte.slice(cour ? cour.fin : 0, m.debut);
    if (type && cour && cour.type === type && !String(brut).startsWith("B-") && /^(?:[  ]+|[  ]?[&\-][  ]?)$/.test(entre)) {
      cour.fin = m.fin;
      return;
    }
    if (cour) out.push([cour.debut, cour.fin, cour.type]);
    cour = type ? { debut: m.debut, fin: m.fin, type } : null;
  });
  if (cour) out.push([cour.debut, cour.fin, cour.type]);
  return out;
}

module.exports = { candidatsModele, typeEtiquette };

  },
  "./apercu": function (module, exports, require, __dirname) {
/*
 * AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat
 * Logiciel libre : GNU AGPL v3 ou ultérieure (fichiers LICENSE et NOTICE).
 */
/*
 * Aperçu avant collage (extension Claude et extension de navigateur) : positions des données masquées et texte final.
 */
"use strict";

/** Positions des données masquées, retrouvées à partir du texte pseudonymisé (moteur du poste, qui ne les donne pas) :
 *  le texte pseudonymisé est le texte d'origine où chaque donnée est remplacée par son marqueur ; les morceaux entre
 *  marqueurs se retrouvent donc, dans l'ordre, dans l'original. En cas d'ambiguïté (« [PERSONNE_1] [SOCIETE_1] »), on
 *  préfère la découpe où la donnée correspond à la valeur connue du marqueur. Renvoie null si l'alignement échoue. */
function segmentsMasques(original, pseudo, valeurs = {}) {
  const RE = /\[[A-Z][A-Z_]*_\d+\]/g;
  const morceaux = [], marqueurs = [];
  let pos = 0, m;
  while ((m = RE.exec(pseudo))) { morceaux.push(pseudo.slice(pos, m.index)); marqueurs.push(m[0]); pos = m.index + m[0].length; }
  morceaux.push(pseudo.slice(pos));
  if (!marqueurs.length) return original === pseudo ? [] : null;
  if (!original.startsWith(morceaux[0])) return null;
  const norme = v => String(v || "").normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
  const echecs = new Set();
  let etapes = 0;
  function chercher(i, curseur) {
    if (++etapes > 200000) return null;
    const suivant = morceaux[i + 1];
    let fins = [];
    if (i === marqueurs.length - 1) {
      const f = original.length - suivant.length;
      if (f > curseur && original.endsWith(suivant)) fins = [f];
    } else {
      for (let p = original.indexOf(suivant, curseur + 1); p >= 0; p = original.indexOf(suivant, p + 1)) { fins.push(p); if (!suivant) break; }
    }
    const connue = norme(valeurs[marqueurs[i]]);
    if (connue) fins.sort((a, b) => (norme(original.slice(curseur, b)) === connue) - (norme(original.slice(curseur, a)) === connue));
    for (const f of fins) {
      const seg = { debut: curseur, fin: f, marqueur: marqueurs[i] };
      if (i === marqueurs.length - 1) return [seg];
      const cle = (i + 1) + ":" + (f + suivant.length);
      if (echecs.has(cle)) continue;
      const reste = chercher(i + 1, f + suivant.length);
      if (reste) return [seg, ...reste];
      echecs.add(cle);
    }
    return null;
  }
  return chercher(0, morceaux[0].length);
}

/** Texte final : chaque donnée gardée masquée est remplacée par son marqueur, les autres restent telles quelles. */
function texteFinal(original, segments, decoches = []) {
  const exclus = new Set(decoches);
  let out = "", pos = 0;
  for (const s of segments) {
    out += original.slice(pos, s.debut) + (exclus.has(s.marqueur) ? original.slice(s.debut, s.fin) : s.marqueur);
    pos = s.fin;
  }
  return out + original.slice(pos);
}

module.exports = { segmentsMasques, texteFinal };

  },
};
const charges = {};
function exiger(nom) {
  if (nom in SUBSTITUTS) return SUBSTITUTS[nom];
  const n = nom.replace(/.js$/, "");
  if (!charges[n]) { const module = { exports: {} }; charges[n] = module; MODULES[n](module, module.exports, exiger, "moteur"); }
  return charges[n].exports;
}
const M = exiger("./moteur");
export const Moteur = M.Moteur, Stockage = M.Stockage, CONSIGNE = M.CONSIGNE;
export const D = exiger("./detect");
export const candidatsModele = exiger("./ner-modele").candidatsModele;
export const { segmentsMasques, texteFinal } = exiger("./apercu");
