// Les croquis des quatre métiers du réseau : l'objet du métier, dessiné au trait sur papier quadrillé, dans la même main
// que les croquis des annonces (app/lettre/Mesure.tsx). Ils remplacent les portraits au fusain, jugés pas terribles par Evrard
// (4 décembre 2026) : pas de visage, un seul accent jaune par dessin.

export type CroquisKind = 'architecte' | 'entrepreneur' | 'courtier' | 'notaire';

const INK = '#1F1E1C';
const SUN = '#F6CF4E';
const W = 200;
const H = 190;

const NOMS: Record<CroquisKind, string> = {
  architecte: 'Un plan, une équerre et un crayon',
  entrepreneur: 'Un mur en cours de montage, un niveau et une échelle',
  courtier: 'Une maison, un taux et un échéancier',
  notaire: 'Un acte signé, son sceau et une plume',
};

function Architecte() {
  return (
    <>
      {/* le plan : les murs, une cloison, une porte et son débattement, un escalier */}
      <path d="M26 52H122V150H26Z" strokeWidth={3} />
      <path d="M74 52V104H96M26 112H52" strokeWidth={3} />
      <path d="M96 104V128M96 128A24 24 0 0 0 120 104" strokeWidth={1.3} />
      <path d="M40 49H64M40 55H64" strokeWidth={1.3} />
      <path d="M30 120H50M30 127H50M30 134H50M30 141H50M50 116V146" strokeWidth={1.3} />
      {/* l'équerre */}
      <path d="M140 152H184L140 84Z" fill={SUN} strokeWidth={2} />
      <path d="M149 144H168L149 115Z" fill="#fff" strokeWidth={1.3} />
      {/* le crayon */}
      <path d="M150 30L182 62M146 34L178 66M150 30L146 34L142 26ZM182 62L178 66" strokeWidth={1.6} />
    </>
  );
}

function Entrepreneur() {
  const rangs = [85, 100, 115, 130, 145];
  return (
    <>
      <path d="M16 160H184" strokeWidth={2.4} />
      {/* le mur, dont le haut n'est pas fini */}
      <path d="M28 160V70H76V85H106V160" strokeWidth={3} />
      {rangs.map((y) => (
        <path key={y} d={`M28 ${y}H106`} strokeWidth={1.3} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((r) => {
        const y = 70 + r * 15;
        const dec = r % 2 ? 13 : 0;
        return [41, 67, 93].map((x) => (x + dec < 104 && !(r === 0 && x + dec > 76) ? <path key={`${r}-${x}`} d={`M${x + dec} ${y}v15`} strokeWidth={1.3} /> : null));
      })}
      {/* le niveau posé sur le mur, sa bulle au centre */}
      <path d="M34 58H72V66H34Z" strokeWidth={1.6} fill="#fff" />
      <circle cx={53} cy={62} r={3} fill={SUN} strokeWidth={1.3} />
      {/* l'échelle */}
      <path d="M124 160L148 52M142 160L166 52" strokeWidth={2.2} />
      {[0.14, 0.3, 0.46, 0.62, 0.78, 0.92].map((t) => (
        <path key={t} d={`M${124 + 24 * t} ${160 - 108 * t}H${142 + 24 * t}`} strokeWidth={1.6} />
      ))}
    </>
  );
}

function Courtier() {
  return (
    <>
      <path d="M16 160H184" strokeWidth={2.4} />
      {/* la maison */}
      <path d="M26 160V104L58 76L90 104V160" strokeWidth={3} />
      <path d="M50 160V132H66V160" strokeWidth={1.6} />
      {/* ce qu'elle coûte chaque mois : la flèche, puis l'échéancier */}
      <path d="M100 124H124M117 117L124 124L117 131" strokeWidth={1.8} />
      <path d="M134 84H182V160H134Z" strokeWidth={2.2} fill="#fff" />
      <path d="M134 98H182M134 113H182M134 128H182M134 143H182M158 98V160" strokeWidth={1.2} />
      <path d="M134 84H182V98H134Z" fill={SUN} strokeWidth={2.2} />
      {/* le taux */}
      <text x={158} y={66} textAnchor="middle" fontFamily="Georgia, serif" fontSize={30} fill={INK} stroke="none">%</text>
    </>
  );
}

function Notaire() {
  return (
    <>
      {/* l'acte, son coin replié */}
      <path d="M44 28H124L148 52V164H44Z" strokeWidth={3} fill="#fff" />
      <path d="M124 28V52H148" strokeWidth={1.6} />
      {[70, 82, 94, 106].map((y, i) => (
        <path key={y} d={`M58 ${y}H${i === 3 ? 112 : 134}`} strokeWidth={1.3} />
      ))}
      {/* la signature et le sceau */}
      <path d="M58 142q5 -14 11 -2t10 -4t9 2q7 5 14 -3" strokeWidth={1.8} />
      <circle cx={126} cy={138} r={13} fill={SUN} strokeWidth={2} />
      <circle cx={126} cy={138} r={7.5} strokeWidth={1.2} />
      {/* la plume */}
      <path d="M176 72L158 124M170 70L152 122M176 72L170 70M158 124L152 122L153 132Z" strokeWidth={1.6} />
    </>
  );
}

export default function Croquis({ kind, className = '' }: { kind: CroquisKind; className?: string }) {
  const quad = `quadrillage-${kind}`;
  const main = `main-levee-${kind}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={NOMS[kind]}>
      <defs>
        <pattern id={quad} width={12} height={12} patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke={INK} strokeOpacity={0.09} strokeWidth={0.8} />
        </pattern>
        {/* le trait tremble un peu : un croquis fait à la main */}
        <filter id={main} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="5" result="bruit" />
          <feDisplacementMap in="SourceGraphic" in2="bruit" scale="2.4" />
        </filter>
      </defs>
      <rect width={W} height={H} fill="#fff" />
      <rect width={W} height={H} fill={`url(#${quad})`} />
      <g filter={`url(#${main})`} fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        {kind === 'architecte' ? <Architecte /> : kind === 'entrepreneur' ? <Entrepreneur /> : kind === 'courtier' ? <Courtier /> : <Notaire />}
      </g>
    </svg>
  );
}
