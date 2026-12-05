import { getSupabase } from './supabase';

// Les avis publiés (demande d'Evrard, 5 décembre 2026) : déposés par formulaire, validés un à un dans le back-office.
// Seuls le prénom et l'initiale du nom sortent de la base ; l'e-mail n'est jamais public.
export interface AvisPublic {
  id: string;
  nom: string;
  ville: string | null;
  note: number;
  texte: string;
  date: string;
  reponse: string | null;
}
export interface AvisPublics {
  accueil: boolean;
  nombre: number;
  moyenne: number | null;
  repartition: number[];
  avis: AvisPublic[];
}
const VIDE: AvisPublics = { accueil: false, nombre: 0, moyenne: null, repartition: [0, 0, 0, 0, 0], avis: [] };

export async function getAvisPublics(): Promise<AvisPublics> {
  try {
    const { data, error } = await getSupabase().rpc('avis_public');
    if (error || !data) return VIDE;
    const d = data as AvisPublics;
    return { accueil: d.accueil === true, nombre: Number(d.nombre) || 0, moyenne: d.moyenne == null ? null : Number(d.moyenne), repartition: Array.isArray(d.repartition) ? d.repartition.map(Number) : VIDE.repartition, avis: Array.isArray(d.avis) ? d.avis : [] };
  } catch {
    return VIDE;
  }
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export function dateAvis(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return '';
  return `${Number(m[3]) === 1 ? '1er' : Number(m[3])} ${MOIS[Number(m[2]) - 1]} ${m[1]}`;
}
export const noteFr = (n: number) => n.toFixed(1).replace('.', ',');
