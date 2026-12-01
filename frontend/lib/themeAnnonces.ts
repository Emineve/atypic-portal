// Les annonces repérées pour un thème, affichées sur la page du thème avec les agences qui les vendent.
// Règles : une ligne écrite par nous (des faits, aucun jugement), pas de photo, pas de texte recopié,
// un lien vers l'annonce sur le site de l'agence qui vend. Chaque annonce est validée à la main avant publication :
// elle vient du tableau « Veille Béton ciré – annonces et agences » (statut « Publié »), recopié dans la table
// theme_listings de la base. Les blocs de la page ne s'affichent que s'il y a au moins une annonce.
export type AnnonceReperee = {
  type: string; // « Ancien atelier », « Local commercial ou habitation »…
  lieu: string; // « Paris 11e »
  surface?: string | null; // « 82 m² »
  prix?: string | null; // « 640 000 € »
  travaux?: string | null; // ce que l'annonce dit des travaux, avec nos mots
  agence: string; // le nom de l'agence qui vend, ou « Particulier »
  agenceSite?: string | null; // la page de l'agence, pour la liste des agences
  url: string; // l'annonce sur le site de l'agence
  maj?: string | null; // jour de la dernière mise à jour (AAAA-MM-JJ)
};

// « 1 150 000 € net vendeur » → « 1 150 000 € (NV) » (à la demande d'Evrard), quelle que soit la façon dont c'est écrit dans la base
export function prixCourt(prix?: string | null): string | null {
  if (!prix) return prix ?? null;
  return prix.replace(/\s*\(?\s*net\s+vendeur\s*\)?/i, ' (NV)').trim();
}

// Les annonces publiées d'un thème, lues dans la base. Si la base ne répond pas, la page s'affiche sans ce bloc.
export async function getAnnonces(slug: string): Promise<AnnonceReperee[]> {
  try {
    const { getSupabase } = await import('./supabase');
    const { data } = await getSupabase().rpc('theme_listings_public', { p_theme: slug });
    return Array.isArray(data)
      ? (data as AnnonceReperee[]).filter((a) => a && typeof a.url === 'string' && a.url.startsWith('https://')).map((a) => ({ ...a, prix: prixCourt(a.prix) }))
      : [];
  } catch {
    return [];
  }
}

// Toutes les annonces publiées, rangées par thème, en un seul appel : pour l'accueil, qui en montre de plusieurs thèmes
export async function getAnnoncesParTheme(): Promise<Record<string, AnnonceReperee[]>> {
  const parTheme: Record<string, AnnonceReperee[]> = {};
  try {
    const { getSupabase } = await import('./supabase');
    const { data } = await getSupabase().rpc('theme_listings_all_public');
    for (const a of Array.isArray(data) ? (data as (AnnonceReperee & { theme: string })[]) : []) {
      if (!a || typeof a.url !== 'string' || !a.url.startsWith('https://')) continue;
      (parTheme[a.theme] ||= []).push(a);
    }
  } catch {
    // si la base ne répond pas, l'accueil s'affiche sans ce bloc
  }
  return parTheme;
}

// Les agences d'une liste d'annonces, avec le nombre d'annonces repérées chez chacune, de la plus présente à la moins présente
export function agencesDe(annonces: AnnonceReperee[]): { nom: string; site?: string | null; biens: number }[] {
  const liste: { nom: string; site?: string | null; biens: number }[] = [];
  for (const a of annonces) {
    if (a.agence.toLowerCase() === 'particulier') continue;
    const deja = liste.find((x) => x.nom === a.agence);
    if (deja) {
      deja.biens += 1;
      if (!deja.site && a.agenceSite) deja.site = a.agenceSite;
    } else liste.push({ nom: a.agence, site: a.agenceSite, biens: 1 });
  }
  return liste.sort((x, y) => y.biens - x.biens || x.nom.localeCompare(y.nom));
}

// « 2026-11-30 » → « 30 novembre »
export function jourEnClair(iso?: string | null): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return '';
  const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'][Number(m[2]) - 1];
  return `${Number(m[3]) === 1 ? '1er' : Number(m[3])} ${mois}`;
}
