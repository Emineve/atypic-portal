import Link from 'next/link';

// Logo du site : minuscules, police géométrique, point final. La signature ne s'affiche jamais dans un en-tête.
// 5 décembre 2026 : le logo prend la police du site (DM Sans, gras), comme les titres (avant : Archivo 900 étroite).
// En mode lettre (`titre`), le logo prend la police des titres, comme le grand « loftissime. » de l'accueil (version C choisie par Evrard le 1er décembre).
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.045em' };
export default function Logo({ className = 'text-2xl', tagline = false, titre = false }: { className?: string; tagline?: boolean; titre?: boolean }) {
  return (
    <Link href="/" aria-label="Loftissime : retour à l'accueil" className="inline-flex flex-col">
      <span className={`${titre ? '' : 'font-logo font-semibold tracking-tight'} lowercase leading-none text-stone-900 whitespace-nowrap ${className}`} style={titre ? TITRE : undefined}>loftissime<span className="text-[#F6CF4E]">.</span></span>
      {tagline && <span className="mt-1 text-xs leading-none text-stone-500 whitespace-nowrap">Curateur de biens atypiques</span>}
    </Link>
  );
}
