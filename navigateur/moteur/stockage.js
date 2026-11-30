// AxiorHub Pseudonymisation Claude - Créée par Timo Rainio Avocat (GNU AGPL v3 ou ultérieure)
// Table de correspondance du moteur intégré au navigateur.
//  - en mémoire (document hors écran de l'extension) : valeurs en clair, jamais transmises à une page Web ;
//  - au repos : la table entière est chiffrée en AES-256-GCM avec une clé non exportable gardée par le navigateur
//    (IndexedDB de l'extension) ; voir moteur-page.js.
// Même interface que la table du moteur de l'extension Claude (server/moteur/moteur.js), pour réutiliser le même Moteur.

export function classeStockageMemoire(Stockage) {
  return class StockageMemoire extends Stockage {
    constructor(tables = {}) {
      super("memoire");
      this.cle = "memoire";
      this.tables = tables;
      this.surModification = null;
    }
    async ouvrir() { return this; }
    table(ref) {
      if (!this.tables[ref]) this.tables[ref] = { version: 1, ref, cree: Date.now(), utilise: Date.now(), compteurs: {}, entrees: [] };
      return this.tables[ref];
    }
    // La table est chiffrée en bloc au repos : en mémoire, l'empreinte est la forme normalisée et la valeur reste en clair
    empreinte(ref, norm) { return norm; }
    chiffrer(ref, valeur) { return valeur; }
    dechiffrer(ref, valeur) { return valeur; }
    enregistrer() {
      const modifie = this.modifies.size > 0;
      this.modifies.clear();
      if (modifie && this.surModification) this.surModification();
    }
    listerDossiers() {
      return Object.values(this.tables).map(t => ({ id: t.ref, cree: t.cree / 1000, utilise: t.utilise / 1000,
        nb_entites: new Set(t.entrees.map(e => e.marqueur)).size }));
    }
    supprimer(ref) {
      delete this.tables[ref];
      this.modifies.delete(ref);
      if (this.surModification) this.surModification();
    }
  };
}
