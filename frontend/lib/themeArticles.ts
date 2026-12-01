// Les articles rattachés à chaque thème de l'année : ils s'affichent sur la page du thème.
// À compléter quand un nouvel article paraît (les plus utiles en premier).
export const ARTICLES_DU_THEME: Record<string, string[]> = {
  'beton-cire': [
    'travaux-non-declares',
    'transformer-garage-entrepot-grange-en-logement',
    'dpe-et-aides-ce-qui-change-au-1er-janvier-2027',
    'amiante-plomb-anciens-ateliers',
    'ouvrir-un-mur-porteur-en-copropriete',
    'creer-une-mezzanine-autorisations',
    'visiter-avec-un-architecte',
    'loi-logement-vote-du-24-novembre-2026-dpe-confort-d-ete-bureaux',
    'paris-canal-saint-martin-ancien-garage-de-1935-transforme-en-logements',
    'financer-un-bien-atypique',
    'chauffer-un-grand-volume',
  ],
  'laiton': [
    'hotel-particulier-maison-en-ville',
    'paris-qui-achete-au-dela-de-3-millions-d-euros-etude-novembre-2026',
    'grandes-enseignes-marques-caractere-et-prestige',
    'haut-de-gamme-enseignes-qui-s-etendent-2026',
    'acheter-un-bien-classe-monument-historique',
    'paris-faubourg-saint-germain-hotel-particulier-anciennes-dependances',
  ],
  'verriere': [
    'acheter-un-atelier-d-artiste',
    'verriere-ce-qu-il-faut-verifier',
    'confort-d-ete-dpe-verriere-toits',
    'montmartre-atelier-que-toulouse-lautrec-aurait-occupe-a-vendre',
    'saint-prix-ancien-atelier-du-peintre-albert-maignan-a-vendre',
    'voie-privee-villa-cite-d-artistes',
  ],
  'brique': [
    'loft-ancien-local-commercial',
    'agences-specialisees-dans-les-lofts',
    'bruit-dans-un-loft',
    'chauffer-un-grand-volume',
    'dpe-loft-atelier-dernier-etage',
    'hauteur-sous-plafond-les-seuils-a-connaitre',
  ],
  'parpaing': [
    'acheter-une-ancienne-loge-de-gardien',
    'acheter-un-souplex',
    'rez-de-chaussee-sur-cour',
    'chambres-de-service-reunies-sous-les-toits',
    'mezzanine-combles-surface-carrez',
    'financer-un-bien-atypique',
  ],
  'seconde-vie': [
    'lieu-reconverti-eglise-ecole-usine',
    'transformer-garage-entrepot-grange-en-logement',
    'locaux-transformes-en-logements-les-chiffres',
    'habiter-une-ancienne-ecole',
    'une-prison-transformee-en-logements',
    'paris-canal-saint-martin-ancien-garage-de-1935-transforme-en-logements',
    'acheter-un-moulin',
    'une-chapelle-en-ruine-devenue-maison',
    'vivre-dans-un-moulin-l-eau-sous-le-plancher',
    'agences-moulins-granges-biens-de-caractere',
    'oudon-ancien-presbytere-de-1903-mis-en-vente-par-la-commune',
  ],
  'zinc': [
    'acheter-un-dernier-etage',
    'terrasse-jardin-jouissance-privative',
    'jacuzzi-bassin-sur-une-terrasse',
    'vue-degagee-est-elle-protegee',
    'etage-eleve-sans-ascenseur',
    'surelever-ou-racheter-des-combles',
  ],
  'a-flot': [
    'acheter-une-peniche',
    'agences-de-peniches-et-d-habitat-fluvial',
    'habiter-sur-la-seine',
    'schoonschip-le-quartier-flottant-d-amsterdam',
    'angleterre-vivre-sur-un-bateau-regle-des-14-jours-reforme',
  ],
  'pilotis': [
    'acheter-une-maison-d-architecte',
    'agences-specialisees-dans-les-maisons-d-architecte',
    'villa-vent-d-aval-pierre-chareau-grimaud-a-vendre',
    'villeneuve-les-avignon-bastide-rudy-ricciotti-a-vendre',
    'castel-beranger-guimard-appartement-a-vendre',
    'villa-zilveli-butte-bergeyre-terrain-a-vendre',
  ],
  'cour-pavee': [
    'rez-de-chaussee-sur-cour',
    'voie-privee-villa-cite-d-artistes',
    'hotel-particulier-maison-en-ville',
    'acheter-un-atelier-d-artiste',
    'veranda-jardin-d-hiver-autorisations',
  ],
  // Pierre sèche : les jardins et les terrasses (décision d'Evrard du 1er décembre 2026 ; les granges et les moulins sont passés à Seconde vie)
  'pierre-seche': [
    'terrasse-jardin-jouissance-privative',
    'jacuzzi-bassin-sur-une-terrasse',
    'veranda-jardin-d-hiver-autorisations',
    'paris-ternes-duplex-terrasses-hotel-particulier-voie-privee',
    'paris-luxembourg-duplex-jardin-hotel-particulier-prix-en-baisse',
  ],
  'etabli': [
    'travailler-chez-soi-usage-mixte',
    'acheter-un-atelier-d-artiste',
    'loft-ancien-local-commercial',
    'transformer-garage-entrepot-grange-en-logement',
  ],
};

// La fin du titre « Nos articles sur le thème … », pour chaque thème
export const SUJET_DU_THEME: Record<string, string> = {
  'beton-cire': 'des biens à rénover',
  laiton: 'du haut de gamme',
  verriere: 'des ateliers d’artistes',
  brique: 'des lofts',
  parpaing: 'des petits budgets',
  'seconde-vie': 'des lieux reconvertis',
  zinc: 'des derniers étages',
  'a-flot': 'des péniches',
  pilotis: 'des maisons d’architecte',
  'cour-pavee': 'des fonds de cour',
  'pierre-seche': 'des jardins et des terrasses',
  etabli: 'des lieux où travailler',
};

// Le sujet d'un thème en deux ou trois mots, pour une vignette : « Biens à rénover », « Péniches »
export function sujetCourt(slug: string): string {
  const s = (SUJET_DU_THEME[slug] || '').replace(/^(des|du)\s+/, '').replace(/,? (et )?des /g, (m) => (m.includes('et') ? ' et ' : ', '));
  return s.charAt(0).toUpperCase() + s.slice(1);
}
