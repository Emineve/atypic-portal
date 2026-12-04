// La « peau » de chaque thème : sa page prend la couleur et le dessin de sa matière.
// Un mur dessiné en tête de page (sans photo), puis quatre tons : l'encre, le papier, un ton moyen et un gris de texte.
// Le jaune reste le même partout : il ne sert qu'à l'abonnement.

export type Peau = {
  mur: React.CSSProperties; // le haut de page : couleur et motif de la matière
  surMur: string; // la couleur du texte posé sur le mur
  encre: string; // les titres, les filets et le bloc sombre
  papier: string; // le fond clair des listes
  moyen: string; // le fond du bloc des agences
  gris: string; // le texte secondaire sur fond clair
};

// des blocs posés en quinconce : une assise tous les `h` pixels, un joint vertical décalé d'une assise sur l'autre
const quinconce = (joint: string, w: number, h: number, e: number): Pick<React.CSSProperties, 'backgroundImage' | 'backgroundSize' | 'backgroundPosition'> => ({
  backgroundImage: `linear-gradient(to bottom, ${joint} 0 ${e}px, transparent ${e}px), conic-gradient(from 0deg at ${e}px ${h}px, transparent 0 270deg, ${joint} 270deg), conic-gradient(from 0deg at ${e}px ${h}px, transparent 0 270deg, ${joint} 270deg)`,
  backgroundSize: `${w}px ${h}px, ${w}px ${h * 2}px, ${w}px ${h * 2}px`,
  backgroundPosition: `0 0, 0 0, ${w / 2}px ${h}px`,
});

export const PEAUX: Record<string, Peau> = {
  // un mur de béton banché : panneaux, joints et trous de coffrage
  'beton-cire': {
    mur: {
      backgroundColor: '#b4b1aa',
      // chaque trou est en creux : un fond sombre, plus sombre au centre, et un liseré clair en bas, comme sous une lumière qui vient du haut
      backgroundImage: 'radial-gradient(circle, #6a6761 0 2.5px, #85827b 5.5px, transparent 6.5px), radial-gradient(circle, #d6d3cc 0 6.5px, transparent 7.5px), radial-gradient(circle, #6a6761 0 2.5px, #85827b 5.5px, transparent 6.5px), radial-gradient(circle, #d6d3cc 0 6.5px, transparent 7.5px), linear-gradient(to right, #9d9a93 0 2px, transparent 2px), linear-gradient(to bottom, #9d9a93 0 2px, transparent 2px)',
      backgroundSize: '340px 240px',
      backgroundPosition: '60px 50px, 60px 51.5px, 280px 190px, 280px 191.5px, 0 0, 0 0',
    },
    surMur: '#1f1e1c', encre: '#1f1e1c', papier: '#f4f2ee', moyen: '#c8c5be', gris: '#4a4843',
  },
  brique: {
    mur: { backgroundColor: '#a5452e', ...quinconce('#8a3521', 132, 44, 4) },
    surMur: '#fbf4ea', encre: '#2a1410', papier: '#f6efe6', moyen: '#e6d5c3', gris: '#5a3d35',
  },
  // une verrière d'atelier : de grands carreaux, des fers sombres
  verriere: {
    mur: {
      backgroundColor: '#cfe3df',
      backgroundImage: 'linear-gradient(to right, #9dbdb6 0 5px, transparent 5px), linear-gradient(to bottom, #9dbdb6 0 5px, transparent 5px)',
      backgroundSize: '170px 100%, 100% 250px',
      backgroundPosition: '40px 0, 0 120px',
    },
    surMur: '#16211f', encre: '#16211f', papier: '#f1f6f4', moyen: '#cfe3df', gris: '#40504c',
  },
  'cour-pavee': {
    mur: { backgroundColor: '#6f766c', ...quinconce('#4c534a', 76, 60, 5) },
    surMur: '#f7f8f3', encre: '#1d2420', papier: '#eef0ea', moyen: '#d3d8cf', gris: '#465047',
  },
  // une toiture à joints debout
  zinc: {
    mur: {
      backgroundColor: '#9aa8b2',
      backgroundImage: 'linear-gradient(to right, #7b8a95 0 3px, #b9c4cb 3px 7px, transparent 7px), linear-gradient(to bottom, #8898a3 0 2px, transparent 2px)',
      backgroundSize: '104px 100%, 100% 320px',
      backgroundPosition: '40px 0, 0 210px',
    },
    surMur: '#17212a', encre: '#17212a', papier: '#eef1f3', moyen: '#cdd6dc', gris: '#46535d',
  },
  // l'eau : des rangs de vagues
  'a-flot': {
    mur: {
      backgroundColor: '#1f5a73',
      backgroundImage: 'radial-gradient(circle at 50% -6px, transparent 24px, #3a7f97 24px 27px, transparent 27px)',
      backgroundSize: '72px 38px',
    },
    surMur: '#f1f8fa', encre: '#0f2a36', papier: '#eef5f7', moyen: '#cfe2e8', gris: '#3f5a65',
  },
  // une terrasse en teck : de longues lames posées à joints décalés
  teck: {
    mur: { backgroundColor: '#8f5f3b', ...quinconce('#6b4226', 420, 46, 3) },
    surMur: '#fbf3e8', encre: '#2a1a10', papier: '#f7f0e8', moyen: '#e3cdb6', gris: '#5c4433',
  },
  // un sol de carreaux de ciment, en damier doux
  'seconde-vie': {
    mur: { backgroundColor: '#e9dfc9', backgroundImage: 'repeating-conic-gradient(#dccfb3 0 25%, transparent 0 50%)', backgroundSize: '240px 240px' },
    surMur: '#2a211c', encre: '#2a211c', papier: '#f8f3e8', moyen: '#e9dfc9', gris: '#5a4c40',
  },
  // le bois d'un plan de travail : des lames et leurs veines
  etabli: {
    mur: {
      backgroundColor: '#c99a5b',
      backgroundImage: 'linear-gradient(to right, #8a6332 0 3px, transparent 3px), repeating-linear-gradient(90deg, rgba(138,99,50,.22) 0 2px, transparent 2px 11px)',
      backgroundSize: '150px 100%, auto',
    },
    surMur: '#2b1c0c', encre: '#2b1c0c', papier: '#f8f1e6', moyen: '#ead4b3', gris: '#5e4627',
  },
  // une façade moderne : une dalle sombre, portée par de fins poteaux
  pilotis: {
    mur: {
      backgroundColor: '#f3efe6',
      backgroundImage: 'linear-gradient(#23211f, #23211f), linear-gradient(to right, #d3ccbd 0 7px, transparent 7px)',
      backgroundSize: '100% 26px, 230px 100%',
      backgroundRepeat: 'no-repeat, repeat',
      backgroundPosition: 'top, 60px 0',
    },
    surMur: '#23211f', encre: '#23211f', papier: '#fbf9f4', moyen: '#e9e4d8', gris: '#4f4a42',
  },
  parpaing: {
    mur: { backgroundColor: '#bdbbb5', ...quinconce('#98958e', 220, 88, 5) },
    surMur: '#22211f', encre: '#22211f', papier: '#f3f2ef', moyen: '#d6d4cf', gris: '#4b4a46',
  },
  // du laiton brossé
  laiton: {
    mur: { backgroundColor: '#b8923a', backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,.14) 0 1px, transparent 1px 5px), repeating-linear-gradient(90deg, rgba(60,40,0,.10) 0 1px, transparent 1px 13px)' },
    surMur: '#241a05', encre: '#241a05', papier: '#faf5e8', moyen: '#ecdcae', gris: '#5c4a1c',
  },
};

// Le texte « ton sur ton » posé sur un mur : une teinte très foncée de la couleur du mur (ou très claire sur les murs sombres),
// plutôt qu'un noir ou un blanc neutres. Utilisé sur la mosaïque des douze thèmes de l'accueil.
export function tonSurTon(p: Peau): string {
  const fond = (p.mur.backgroundColor as string | undefined) || p.surMur;
  const clair = parseInt(p.surMur.slice(1, 3), 16) > 128; // le texte d'origine est clair : le mur est sombre
  return clair ? `color-mix(in oklab, ${fond} 28%, white)` : `color-mix(in oklab, ${fond} 42%, black)`;
}

export const peauDe = (slug: string): Peau => PEAUX[slug] || PEAUX['beton-cire'];

// La photo d'ouverture d'un thème : une image forte, plein écran, sur laquelle se pose le titre.
// Tant qu'un thème n'a pas sa photo, c'est le mur dessiné qui ouvre la page. Une photo n'entre ici qu'avec ses droits :
// une image libre de droits ou une image à nous, jamais la photo d'une annonce. Le crédit s'affiche sous l'image.
export type PhotoOuverture = { src: string; alt: string; credit?: string; position?: string };
export const PHOTOS: Record<string, PhotoOuverture> = {
  'beton-cire': { src: 'https://images.unsplash.com/photo-1569462993407-932bbcaee12a?w=2400&q=80&auto=format&fit=crop', alt: 'Un escalier de béton brut dans la lumière rasante', credit: 'John Tuesday / Unsplash' },
  'brique': { src: 'https://images.unsplash.com/photo-1507149833265-60c372daea22?w=2400&q=80&auto=format&fit=crop', alt: 'Un canapé de cuir noir devant un mur de briques apparentes', credit: 'Aaron Huber / Unsplash' },
  'cour-pavee': { src: 'https://images.unsplash.com/photo-1702506183913-4984987e5bf0?w=2400&q=80&auto=format&fit=crop', alt: 'Une cour d’hôtel particulier pavée, avec sa fontaine', credit: 'Thomas Leblanc / Unsplash' },
  'verriere': { src: 'https://images.unsplash.com/photo-1625987108223-3b038bd134f9?w=2400&q=80&auto=format&fit=crop', alt: 'Un loft habité sous une grande verrière d’atelier' },
  'zinc': { src: 'https://images.unsplash.com/photo-1679231926687-6bc6279e1e5b?w=2400&q=80&auto=format&fit=crop', alt: 'Les toits de Paris au coucher du soleil', credit: 'Timelab / Unsplash' },
  'a-flot': { src: 'https://images.unsplash.com/photo-1583937210305-67183a60e597?w=2400&q=80&auto=format&fit=crop', alt: 'Une péniche amarrée sur la Seine, vue sous l’arche d’un pont', credit: 'Robin Benzrihem / Unsplash' },
  'teck': { src: 'https://images.unsplash.com/photo-1776363284806-873eeef565a7?w=2400&q=80&auto=format&fit=crop', alt: 'Une terrasse en bois avec un salon de jardin et un arbre, au-dessus de la ville', credit: '@aalolens / Unsplash' },
  'etabli': { src: 'https://images.unsplash.com/photo-1591285687558-632ddc5e026a?w=2400&q=80&auto=format&fit=crop', alt: 'Un atelier de travail baigné de lumière, établis et outils', credit: 'Devin Berko / Unsplash' },
  'pilotis': { src: 'https://images.unsplash.com/photo-1760485275913-158eb385d5b6?w=2400&q=80&auto=format&fit=crop', alt: 'La villa Savoye de Le Corbusier, posée sur ses pilotis', credit: 'valentin ciccarone / Unsplash' },
  'parpaing': { src: 'https://images.unsplash.com/photo-1586711696425-561bb5fd9f81?w=2400&q=80&auto=format&fit=crop', alt: 'Un coin salon aménagé sous une fenêtre, dans un petit espace', credit: 'Andrea Davis / Unsplash' },
  'laiton': { src: 'https://images.unsplash.com/photo-1785441513748-8ef7034a4424?w=2400&q=80&auto=format&fit=crop', alt: 'Un salon ancien orné de boiseries et de dorures', credit: 'yann maignan / Unsplash' },
};
export const photoDe = (slug: string): PhotoOuverture | undefined => PHOTOS[slug];
// L'accueil, pendant le mois d'un thème, peut ouvrir sur une autre photo que la page du thème (choix d'Evrard, 1er décembre).
// Sans photo d'accueil propre, l'accueil reprend celle de la page.
export const PHOTOS_ACCUEIL: Record<string, PhotoOuverture> = {
  // l'accueil du site, quel que soit le mois : un loft clair et habité (choix d'Evrard, 4 décembre 2026)
  'accueil': { src: 'https://images.unsplash.com/photo-1704428381312-0579346a779c?w=2400&q=80&auto=format&fit=crop', alt: 'Un loft clair sous une grande baie vitrée, avec une cheminée, une table en bois et un canapé', credit: 'Suzanne Rushton / Unsplash' },
  'teck': { src: 'https://images.unsplash.com/photo-1493246318656-5bfd4cfb29b8?w=2400&q=80&auto=format&fit=crop', alt: 'Un salon de terrasse sur un toit, face à la ville au coucher du soleil', credit: '@garrettpsystems / Unsplash' },
  'beton-cire': { src: 'https://images.unsplash.com/photo-1791763259248-dc41a1e9f84c?w=2400&q=80&auto=format&fit=crop', alt: 'Un atelier industriel vide, ses grandes verrières et un sol de béton dans la lumière rasante', credit: 'Jason Leung / Unsplash' },
  'verriere': { src: 'https://images.unsplash.com/photo-1625987108223-3b038bd134f9?w=2400&q=80&auto=format&fit=crop', alt: 'Un loft habité sous une grande verrière d’atelier' },
  'cour-pavee': { src: 'https://images.unsplash.com/photo-1774032472155-4cf285e8e647?w=2400&q=80&auto=format&fit=crop', alt: 'Une cour pavée vue depuis le porche d’un immeuble' },
  'etabli': { src: 'https://images.unsplash.com/photo-1597960194599-22929afc25b1?w=2400&q=80&auto=format&fit=crop', alt: 'Un grand atelier de travail sous de hautes fenêtres' },
  'laiton': { src: 'https://images.unsplash.com/photo-1505409628601-edc9af17fda6?w=2400&q=80&auto=format&fit=crop', alt: 'Une salle à manger haussmannienne avec moulures, parquet et lustre' },
};
export const photoAccueilDe = (slug: string): PhotoOuverture | undefined => PHOTOS_ACCUEIL[slug] || PHOTOS[slug];


// Le thème du moment : celui du mois en cours, et Béton ciré tant que le premier numéro n'est pas paru (janvier 2027)
export function slugDuMoment(maintenant = new Date()): string {
  if (maintenant.getFullYear() < 2027) return 'beton-cire';
  const ordre = ['beton-cire', 'brique', 'verriere', 'cour-pavee', 'zinc', 'a-flot', 'teck', 'seconde-vie', 'etabli', 'pilotis', 'parpaing', 'laiton'];
  return ordre[maintenant.getMonth()];
}
