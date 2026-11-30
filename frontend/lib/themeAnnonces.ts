// Les annonces repérées pour un thème, affichées sur la page du thème avec les agences qui les vendent.
// Règles : une ligne écrite par nous (des faits, aucun jugement), pas de photo, pas de texte recopié,
// un lien vers l'annonce sur le site de l'agence qui vend. Chaque annonce est validée à la main avant publication
// (tableau « Veille Béton ciré – annonces et agences », statut « Publié »). Les blocs ne s'affichent que s'il y a au moins une annonce.
export type AnnonceReperee = {
  type: string; // « Ancien atelier », « Local commercial ou habitation »…
  lieu: string; // « Paris 11e »
  surface?: string; // « 82 m² »
  prix?: string; // « 640 000 € »
  travaux?: string; // ce que l'annonce dit des travaux, avec nos mots
  agence: string; // le nom de l'agence qui vend, ou « Particulier »
  agenceSite?: string; // la page de l'agence, pour la liste des agences
  url: string; // l'annonce sur le site de l'agence
};

// La date de la dernière mise à jour, écrite en clair (« 30 novembre »)
export const MAJ_DES_ANNONCES: Record<string, string> = {
  'seconde-vie': '30 novembre',
};

export const ANNONCES_DU_THEME: Record<string, AnnonceReperee[]> = {
  'beton-cire': [],
  'seconde-vie': [
    {
      type: 'Local commercial ou habitation',
      lieu: 'Paris 15e, Commerce',
      surface: '70 m²',
      prix: '750 000 €',
      agence: 'Saint Ferdinand',
      agenceSite: 'https://www.agencessaintferdinand.com/agency/agence-immobiliere-paris15/',
      url: 'https://www.agencessaintferdinand.com/property/paris-15-commerce-local-commercial-habitation-prof-liberales/',
    },
  ],
};

// Les agences d'un thème, avec le nombre d'annonces repérées chez chacune, de la plus présente à la moins présente
export function agencesDuTheme(slug: string): { nom: string; site?: string; biens: number }[] {
  const liste: { nom: string; site?: string; biens: number }[] = [];
  for (const a of ANNONCES_DU_THEME[slug] ?? []) {
    if (a.agence.toLowerCase() === 'particulier') continue;
    const deja = liste.find((x) => x.nom === a.agence);
    if (deja) {
      deja.biens += 1;
      if (!deja.site && a.agenceSite) deja.site = a.agenceSite;
    } else liste.push({ nom: a.agence, site: a.agenceSite, biens: 1 });
  }
  return liste.sort((x, y) => y.biens - x.biens || x.nom.localeCompare(y.nom));
}
