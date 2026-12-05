// Critères lus dans la demande d'un acheteur (texte et note), pour filtrer la liste du back-office.
// Rien n'est enregistré : tout est déduit à l'affichage. Quand une information manque, elle reste « non précisé ».

export interface Criteres {
  min: number | null; // budget, en euros
  max: number | null;
  secteurs: string[]; // « 16e », « 8e »…
  origine: string;
  mois: number; // ancienneté de la demande, en mois
}

const QUARTIERS: [RegExp, number][] = [
  [/auteuil|passy|muette|ranelagh|molitor|trocad[ée]ro|victor hugo/i, 16],
  [/montorgueil/i, 2],
  [/madeleine|[ée]toile|villiers|europe\b/i, 8],
  [/luxembourg|saint-sulpice/i, 6],
  [/sorbonne/i, 5],
];

const ORIGINES: [RegExp, string][] = [
  [/site Espaces Atypiques/i, 'Site Espaces Atypiques'],
  [/SeLoger/i, 'SeLoger'],
  [/Figaro/i, 'Propriétés Le Figaro'],
  [/R[ée]sidences Immobilier/i, 'Résidences Immobilier'],
  [/Bien.ici/i, 'Bien’ici'],
  [/Maisons & Appartements/i, 'Maisons & Appartements'],
  [/Belles Demeures/i, 'Belles Demeures'],
];

const N = String.raw`(\d+(?:\s\d{3})*(?:,\d+)?)`;
const U = String.raw`(M€|millions?|€|\$)`;
const valeur = (n: string, u: string) => {
  const x = parseFloat(n.replace(/\s/g, '').replace(',', '.'));
  return /^M|million/.test(u) ? Math.round(x * 1e6) : x;
};

export function lireBudget(texte: string): [number | null, number | null] {
  const t = texte.replace(/[   ]/g, ' ');
  const f = t.match(new RegExp(`(?:entre|de)\\s+${N}\\s*${U}?\\s+(?:et|à)\\s+${N}\\s*${U}`, 'i'));
  if (f) return [valeur(f[1], f[2] || f[4]), valeur(f[3], f[4])];
  const m = t.match(new RegExp(`(?:moins de|jusqu.à|maximum)\\s+${N}\\s*${U}`, 'i'));
  if (m) return [null, valeur(m[1], m[2])];
  const s = t.match(new RegExp(`${N}\\s*${U}`, 'i'));
  if (s) {
    const v = valeur(s[1], s[2]);
    return [v, v];
  }
  return [null, null];
}

export function lireSecteurs(texte: string): string[] {
  const vus = new Set<number>();
  const re = /\b(\d{1,2})e\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(texte))) {
    const n = Number(m[1]);
    if (n >= 2 && n <= 20) vus.add(n);
  }
  if (/\b1er\b/.test(texte)) vus.add(1);
  if (!vus.size) QUARTIERS.forEach(([q, n]) => { if (q.test(texte)) vus.add(n); });
  return Array.from(vus).sort((a, b) => a - b).map((n) => (n === 1 ? '1er' : `${n}e`));
}

export function lireCriteres(r: { texte: string; note: string | null; cree: string; source: string | null }, maintenant: number): Criteres {
  const [min, max] = lireBudget(r.texte);
  const origine = r.source === 'mail-ea' ? ORIGINES.find(([re]) => re.test(r.note || ''))?.[1] || 'Autre' : 'Loftissime';
  const mois = (maintenant - new Date(r.cree.slice(0, 10)).getTime()) / (30.44 * 864e5);
  return { min, max, secteurs: lireSecteurs(r.texte), origine, mois };
}

// Un bien en ligne correspond-il à ces critères ? Terrain préparé le 5 décembre 2026 : l'affichage seulement, aucun envoi.
// Budget : jusqu'à 5 % au-dessus du plafond, et pas en dessous des trois quarts du plancher. Secteur : mêmes arrondissements ;
// sans secteur connu, il faut au moins un budget et le bien doit être à Paris. Sans budget ni secteur, rien n'est proposé.
export function correspond(c: Criteres, bien: { prix: number; ville: string; zone: string }): boolean {
  const budget = c.min !== null || c.max !== null;
  if (!budget && !c.secteurs.length) return false;
  if (budget) {
    if (!bien.prix) return false;
    const hi = (c.max ?? c.min ?? 0) * 1.05;
    const lo = (c.min ?? 0) * 0.75;
    if (bien.prix > hi || bien.prix < lo) return false;
  }
  if (c.secteurs.length) return c.secteurs.some((s) => bien.ville === `Paris ${s}`);
  return bien.zone === 'paris';
}

export const BUDGETS: [string, string, number, number][] = [
  ['b1', 'Moins de 500 000 €', 0, 5e5],
  ['b2', '500 000 à 800 000 €', 5e5, 8e5],
  ['b3', '800 000 à 1,2 M€', 8e5, 12e5],
  ['b4', '1,2 à 2 M€', 12e5, 2e6],
  ['b5', 'Plus de 2 M€', 2e6, Infinity],
];

// Une fourchette d'acheteur entre dans une tranche dès qu'elle la recoupe.
export function dansTranche(c: Criteres, cle: string): boolean {
  if (cle === 'nc') return c.min === null && c.max === null;
  const t = BUDGETS.find((b) => b[0] === cle);
  if (!t || (c.min === null && c.max === null)) return false;
  const lo = c.min ?? 0;
  const hi = c.max ?? Infinity;
  return lo === hi ? lo >= t[2] && lo < t[3] : lo < t[3] && hi > t[2];
}

export function budgetCourt(c: Criteres): string {
  const e = (v: number) => (v >= 1e6 ? `${(v / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} M€` : `${Math.round(v / 1000)} k€`);
  if (c.min === null && c.max === null) return 'budget non précisé';
  if (c.min === null) return `moins de ${e(c.max as number)}`;
  if (c.max === null || c.min === c.max) return e(c.min);
  return `${e(c.min)} à ${e(c.max)}`;
}
