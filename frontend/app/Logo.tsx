import Link from 'next/link';

// Logo du site : minuscules, police géométrique, point final. La signature ne s'affiche jamais dans un en-tête.
// En mode lettre (`titre`), le logo prend la police des titres, comme le grand « loftissime. » de l'accueil (version C choisie par Evrard le 1er décembre).
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '68%', letterSpacing: '-0.03em' };
export default function Logo({ className = 'text-2xl', tagline = false, titre = false }: { className?: string; tagline?: boolean; titre?: boolean }) {
  return (
    <Link href="/" aria-label="Loftissime, le média de l'immobilier atypique : retour à l'accueil" className="inline-flex flex-col">
      <span className={`${titre ? '' : 'font-logo font-semibold tracking-tight'} lowercase leading-none text-stone-900 whitespace-nowrap ${className}`} style={titre ? TITRE : undefined}>loftissime.</span>
      {tagline && <span className="mt-1 text-xs leading-none text-stone-500 whitespace-nowrap">Curateur de biens atypiques</span>}
    </Link>
  );
}
