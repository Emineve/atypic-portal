import { PEAUX } from '../lib/peaux';

// Le style commun des filtres du site (Annonces, Ressources) : bordures épaisses à angles droits, texte en gras,
// jaune pour le choix en cours, petits libellés en capitales au-dessus, pastille de la matière pour un thème.

export const ENCRE_FILTRE = '#1f1e1c';
export const JAUNE_FILTRE = '#F6CF4E';

const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };

// Le petit libellé en capitales posé au-dessus d'un filtre
export const libelleFiltre = 'block text-sm font-bold uppercase tracking-[0.18em] text-[#4a4843]';

// Une pastille de choix ; `on` quand elle est choisie
export const pastilleFiltre = (on: boolean) =>
  `inline-flex items-center gap-2.5 border-[3px] border-[#1f1e1c] py-2 px-3.5 text-base font-bold text-[#1f1e1c] transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
    on ? 'bg-[#F6CF4E]' : 'bg-transparent [@media(hover:hover)]:enabled:hover:bg-white'
  }`;

// Le cadre d'un menu ou d'un champ de recherche
export const champFiltre =
  'w-full border-[3px] border-[#1f1e1c] bg-white text-lg text-[#1f1e1c] outline-none focus-within:ring-4 focus-within:ring-[#F6CF4E] focus-visible:ring-4 focus-visible:ring-[#F6CF4E]';

// Le petit carré de la matière d'un thème ; sans slug, les quatre couleurs mêlées (« Tous »)
export function Matiere({ slug, petit = false }: { slug?: string; petit?: boolean }) {
  const style: React.CSSProperties = slug
    ? { ...PEAUX[slug]?.mur }
    : { background: 'conic-gradient(#a5452e 0 25%, #1f5a73 0 50%, #b8923a 0 75%, #b4b1aa 0)' };
  return <span aria-hidden className={`inline-block shrink-0 border-2 border-[#1f1e1c] ${petit ? 'h-4 w-4' : 'h-6 w-6'}`} style={style} />;
}

// Un menu déroulant aux couleurs des filtres : jaune quand un choix est fait, flèche à droite
export function MenuFiltre({ id, value, onChange, children }: { id?: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <span className="relative block">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${champFiltre} cursor-pointer appearance-none truncate py-2.5 pl-4 pr-12 text-xl`}
        style={{ ...GRAS, backgroundColor: value ? JAUNE_FILTRE : '#fff' }}
      >
        {children}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl" style={GRAS}>↓</span>
    </span>
  );
}
