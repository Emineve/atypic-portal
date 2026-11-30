// « Repéré cette semaine » : une sélection courte d'annonces en lien avec un thème.
// Règles : trois à cinq biens, une ligne écrite par nous (des faits, aucun jugement), pas de photo,
// pas de texte recopié, la source nommée et un lien vers l'annonce d'origine. Validé à la main avant publication.
// La rubrique ne s'affiche que s'il y a au moins une annonce ; on renouvelle la liste chaque semaine.
export type AnnonceReperee = {
  type: string; // « Ancien atelier », « Plateau brut »…
  lieu: string; // « Paris 11e »
  surface?: string; // « 82 m² »
  prix?: string; // « 640 000 € »
  travaux?: string; // ce que l'annonce dit des travaux, avec nos mots
  source: string; // « PAP », « Bien'ici »…
  url: string; // l'annonce d'origine
};

export const SEMAINE_DES_ANNONCES: Record<string, string> = {
  // 'beton-cire': '7 décembre',
};

export const ANNONCES_DU_THEME: Record<string, AnnonceReperee[]> = {
  'beton-cire': [],
};
