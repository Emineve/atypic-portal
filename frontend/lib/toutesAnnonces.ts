// Toutes les annonces repérées, tous thèmes confondus, pour la page /annonces.
// Elles viennent de la même table que les pages thème (theme_listings, via la RPC theme_listings_public) :
// une annonce publiée sur un thème apparaît ici sans rien faire de plus.
import { getAnnoncesParTheme, prixCourt, type AnnonceReperee } from './themeAnnonces';
import { NEWSLETTERS } from './newsletters';

export type AnnonceDuCatalogue = AnnonceReperee & { theme: string; ville: string; zone: 'paris' | 'idf' | 'ailleurs' };

const IDF = ['75', '77', '78', '91', '92', '93', '94', '95'];

// « Paris 16e, plaine de Bagatelle » → Paris 16e ; « Montreuil (93) » → Montreuil ; « Yvelines (78) » → Yvelines
export function villeDe(lieu: string): { ville: string; zone: AnnonceDuCatalogue['zone'] } {
  const l = lieu.trim();
  const paris = /^Paris\s+(\d{1,2})\s*(e|er)\b/i.exec(l);
  if (paris) return { ville: `Paris ${paris[1]}${paris[1] === '1' ? 'er' : 'e'}`, zone: 'paris' };
  if (/^Paris\b/i.test(l)) return { ville: 'Paris', zone: 'paris' };
  const dep = /\((\d{2,3}|2A|2B)\)/i.exec(l)?.[1] || '';
  const ville = l.split(/\s*[(,]/)[0].trim() || l;
  return { ville, zone: IDF.includes(dep) ? 'idf' : 'ailleurs' };
}

// Toutes les annonces publiées, lues en un seul appel ; si la base ne répond pas, la liste est vide.
export async function getToutesAnnonces(): Promise<AnnonceDuCatalogue[]> {
  const parSlug = await getAnnoncesParTheme();
  const parTheme = NEWSLETTERS.map((n) => (parSlug[n.slug] || []).map((a) => ({ ...a, prix: prixCourt(a.prix), theme: n.slug, ...villeDe(a.lieu || '') })));
  const vues = new Set<string>();
  // de la plus récente à la plus ancienne ; une annonce rangée dans deux thèmes n'apparaît qu'une fois
  return parTheme
    .flat()
    .sort((a, b) => (b.maj || '').localeCompare(a.maj || ''))
    .filter((a) => (vues.has(a.url) ? false : (vues.add(a.url), true)));
}
