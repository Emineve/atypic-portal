import Mesure from '../lettre/Mesure';
import { TIRAGES, svgTirage } from '../../lib/tirages';

// Le dessin d'un tirage, avec le nom du bien en tout petit sous la ligne de sol.
// Deux familles : les dessins tracés un par un (lib/tirages.ts), et les modèles à la mesure (Mesure) des premiers coups de cœur.
export default function Dessin({ croquis, valeur, titre, className }: { croquis: string; valeur?: number | null; titre?: string | null; className?: string }) {
  const sur = TIRAGES.find((x) => x.cle === croquis);
  if (sur) {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label={titre || sur.titre}>
        <g dangerouslySetInnerHTML={{ __html: svgTirage(sur) }} />
        {/* un nom trop long est resserré pour tenir dans la feuille */}
        {titre && <text x={100} y={194} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={5.6} fill="#4a4843" {...(titre.length > 60 ? { textLength: 190, lengthAdjust: 'spacingAndGlyphs' as const } : {})}>{titre}</text>}
      </svg>
    );
  }
  return (
    <span className={`relative block ${className || ''}`}>
      <Mesure kind={croquis} valeur={valeur} className="block h-full w-full" />
      {titre && <span className="absolute inset-x-0 bottom-[1%] text-center italic leading-none text-[#4a4843]" style={{ fontFamily: 'Georgia, serif', fontSize: '2.2cqw' }}>{titre}</span>}
    </span>
  );
}
