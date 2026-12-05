// Les dessins de la lettre « Avant-première » : un par caractéristique majeure d'un bien.
// Dessins originaux, au trait, avec une silhouette de 1,75 m pour donner l'échelle.

const INK = '#1F1E1C';
const PAPER = '#F4F2EE';
const SUN = '#F6CF4E';
const LINE = '#D9CFBC';

export const KINDS: [string, string][] = [
  ['hauteur', 'Hauteur sous plafond'],
  ['verriere', 'Verrière'],
  ['surface', 'Surface ou terrasse'],
  ['jardin', 'Jardin'],
  ['vue', 'Vue'],
  ['etage', 'Étage'],
  ['fabrique', 'Ancien lieu de travail'],
  ['maison', 'Maison sur plusieurs niveaux, dans une cour'],
  ['terrasse', 'Terrasse d’un ancien lieu de travail'],
  ['triplex', 'Duplex ou triplex avec terrasses, en haut d’un immeuble'],
  ['peniche', 'Péniche'],
  ['villa', 'Maison d’architecte'],
  ['aucun', 'Sans dessin'],
];

const fr = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',');

// Silhouette debout, pieds en (x, y), haute de 1,75 m à l'échelle k (pixels par mètre)
function Person({ x, y, k }: { x: number; y: number; k: number }) {
  const h = 52.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${k / 30}) translate(${-x} ${-y})`} stroke={INK} strokeWidth={1.6 * (30 / k)} fill="none" strokeLinecap="round">
      <circle cx={x} cy={y - h + 5} r={4.6} fill={PAPER} />
      <path d={`M${x} ${y - h + 10}V${y - 21}M${x} ${y - 21}L${x - 6} ${y}M${x} ${y - 21}L${x + 6} ${y}M${x - 8} ${y - h + 24}L${x} ${y - h + 15}L${x + 8} ${y - h + 24}`} />
    </g>
  );
}

// Cote verticale, avec ses deux traits d'attache
function CoteV({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  return (
    <g>
      <g stroke={INK} strokeWidth={1.2}>
        <path d={`M${x} ${y1}V${y2}M${x - 6} ${y1}h12M${x - 6} ${y2}h12M${x - 4} ${y1 + 4}l8 -8M${x - 4} ${y2 + 4}l8 -8`} />
      </g>
      <text x={x + 12} y={(y1 + y2) / 2 + 5} fontFamily="Georgia, serif" fontSize={15} fill={INK}>{label}</text>
    </g>
  );
}

function CoteH({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g>
      <g stroke={INK} strokeWidth={1.2}>
        <path d={`M${x1} ${y}H${x2}M${x1} ${y - 6}v12M${x2} ${y - 6}v12M${x1 - 4} ${y + 4}l8 -8M${x2 - 4} ${y + 4}l8 -8`} />
      </g>
      <text x={(x1 + x2) / 2} y={y + 22} textAnchor="middle" fontFamily="Georgia, serif" fontSize={15} fill={INK}>{label}</text>
    </g>
  );
}

const W = 200;
const H = 190;

function Hauteur({ m, verriere, cote = true }: { m: number; verriere?: boolean; cote?: boolean }) {
  const y0 = H - 22;
  const k = Math.min(30, 150 / m);
  const h = m * k;
  const x1 = 22;
  const x2 = 128;
  const top = y0 - h;
  const eave = y0 - h * 0.7;
  const mid = (x1 + x2) / 2;
  return (
    <>
      {verriere ? (
        <>
          <path d={`M${x1} ${y0}V${eave}L${mid} ${top}L${x2} ${eave}V${y0}Z`} fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
          <g stroke={INK} strokeWidth={1}>
            {[0.25, 0.5, 0.75].map((t) => (
              <path key={t} d={`M${x1 + (mid - x1) * t} ${eave - (eave - top) * t}V${eave}M${x2 - (x2 - mid) * t} ${eave - (eave - top) * t}V${eave}`} />
            ))}
            <path d={`M${x1} ${eave}H${x2}M${mid} ${top}V${eave}`} />
          </g>
        </>
      ) : (
        <rect x={x1} y={top} width={x2 - x1} height={h} fill="#fff" stroke={INK} strokeWidth={1.6} />
      )}
      <rect x={x1} y={y0 - 6} width={x2 - x1} height={6} fill={SUN} stroke={INK} strokeWidth={1.2} />
      <path d={`M6 ${y0}H${W - 40}`} stroke={INK} strokeWidth={1.6} />
      <Person x={58} y={y0 - 6} k={k} />
      {cote && <CoteV x={x2 + 18} y1={top} y2={y0} label={`${fr(m)} m`} />}
    </>
  );
}

function Plan({ m2, jardin, cote = true }: { m2: number; jardin?: boolean; cote?: boolean }) {
  const c = Math.sqrt(m2);
  const k = Math.min(22, 128 / c);
  const s = c * k;
  const x = (W - s) / 2;
  const y = 8;
  const step = c > 9 ? 2 : 1;
  const lines: number[] = [];
  for (let i = step; i < c; i += step) lines.push(i);
  const r = Math.max(6, Math.min(13, s * 0.1));
  return (
    <>
      <rect x={x} y={y} width={s} height={s} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <g stroke={LINE} strokeWidth={1}>
        {lines.map((i) => (
          <path key={i} d={`M${x + i * k} ${y}V${y + s}M${x} ${y + i * k}H${x + s}`} />
        ))}
      </g>
      {jardin ? (
        <g stroke={INK} strokeWidth={1.4}>
          <circle cx={x + s * 0.64} cy={y + s * 0.38} r={r * 1.7} fill={SUN} />
          <circle cx={x + s * 0.64} cy={y + s * 0.38} r={r * 0.5} fill={PAPER} />
          <circle cx={x + s * 0.3} cy={y + s * 0.28} r={r} fill={PAPER} />
        </g>
      ) : (
        <>
          <circle cx={x + s * 0.62} cy={y + s * 0.42} r={r} fill={SUN} stroke={INK} strokeWidth={1.4} />
          <g fill={PAPER} stroke={INK} strokeWidth={1.4}>
            <rect x={x + s * 0.62 - r * 0.45} y={y + s * 0.42 - r * 2.1} width={r * 0.9} height={r * 0.7} />
            <rect x={x + s * 0.62 - r * 0.45} y={y + s * 0.42 + r * 1.4} width={r * 0.9} height={r * 0.7} />
          </g>
        </>
      )}
      {/* silhouette vue de dessus : épaules larges de 50 cm environ */}
      <g stroke={INK} strokeWidth={1.4} fill={PAPER}>
        <ellipse cx={x + s * 0.2} cy={y + s * 0.78} rx={Math.max(3.5, k * 0.28)} ry={Math.max(2, k * 0.15)} />
        <circle cx={x + s * 0.2} cy={y + s * 0.78} r={Math.max(1.8, k * 0.12)} />
      </g>
      {cote && <CoteH x1={x} x2={x + s} y={y + s + 12} label={`${fr(m2)} m²`} />}
    </>
  );
}

function Vue() {
  const x = 30;
  const y = 14;
  const w = 140;
  const h = 150;
  return (
    <>
      <rect x={x} y={y} width={w} height={h} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <circle cx={x + w * 0.72} cy={y + h * 0.3} r={15} fill={SUN} stroke={INK} strokeWidth={1.4} />
      {/* les toits, un dôme, des cheminées */}
      <path
        d={`M${x} ${y + h * 0.72}h14v-10h10v-12h14v16h8v-8h6v8h10c0 -22 26 -22 26 0h8v-14h12v10h8v-6h6v16h8V${y + h}H${x}Z`}
        fill={PAPER}
        stroke={INK}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <path d={`M${x + 75} ${y + h * 0.72 - 17}v-9`} stroke={INK} strokeWidth={1.4} />
      <g stroke={INK} strokeWidth={1.6}>
        <path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.36}H${x + w}`} />
      </g>
      <path d={`M${x - 8} ${y + h}H${x + w + 8}`} stroke={INK} strokeWidth={2.4} />
    </>
  );
}

function Etage({ n, label = true }: { n: number; label?: boolean }) {
  const floors = Math.max(1, Math.min(14, Math.round(n) + 1)); // rez-de-chaussée compris
  const y0 = H - 22;
  const fh = Math.min(18, 150 / floors);
  const x = 40;
  const w = 66;
  const top = y0 - floors * fh;
  return (
    <>
      <rect x={x} y={top} width={w} height={floors * fh} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <rect x={x} y={top} width={w} height={fh} fill={SUN} stroke={INK} strokeWidth={1.6} />
      <g stroke={INK} strokeWidth={1}>
        {Array.from({ length: floors - 1 }, (_, i) => (
          <path key={i} d={`M${x} ${top + (i + 1) * fh}H${x + w}`} />
        ))}
      </g>
      {/* le garde-corps de la terrasse */}
      <path d={`M${x} ${top - 7}H${x + w}M${x} ${top}v-7M${x + w} ${top}v-7M${x + w / 3} ${top}v-7M${x + (2 * w) / 3} ${top}v-7`} stroke={INK} strokeWidth={1.2} />
      <path d={`M10 ${y0}H${W - 10}`} stroke={INK} strokeWidth={1.6} />
      <Person x={24} y={y0} k={fh / 2.9} />
      {label && <text x={x + w + 12} y={top + fh / 2 + 5} fontFamily="Georgia, serif" fontSize={15} fill={INK}>{Math.round(n)}e étage</text>}
    </>
  );
}

function Fabrique() {
  const y0 = H - 22;
  return (
    <>
      <rect x={150} y={36} width={16} height={y0 - 36} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <path d={`M146 36h24`} stroke={INK} strokeWidth={1.6} />
      <path d={`M20 ${y0}V96l40 -28v28l40 -28v28l40 -28v${y0 - 68}Z`} fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <g stroke={INK} strokeWidth={1}>
        <path d="M30 96l30 -21M70 96l30 -21M110 96l30 -21" />
      </g>
      <rect x={66} y={y0 - 44} width={30} height={44} fill={SUN} stroke={INK} strokeWidth={1.4} />
      <path d={`M6 ${y0}H${W - 6}`} stroke={INK} strokeWidth={1.6} />
      <Person x={42} y={y0} k={20} />
    </>
  );
}

// Une maison de ville en coupe, sur n niveaux, dans une cour pavée avec son arbre
function Maison({ n }: { n: number }) {
  const niveaux = Math.max(1, Math.min(4, Math.round(n)));
  const y0 = H - 22;
  const fh = Math.min(36, 112 / niveaux);
  const x = 78;
  const w = 82;
  const top = y0 - niveaux * fh;
  const k = fh / 3;
  return (
    <>
      {/* l'arbre de la cour */}
      <path d={`M36 ${y0}V${y0 - 58}M36 ${y0 - 34}l-10 -12M36 ${y0 - 42}l11 -12`} stroke={INK} strokeWidth={1.6} strokeLinecap="round" fill="none" />
      <path d={`M36 ${y0 - 104}c18 0 28 12 26 26c8 10 2 26 -14 26c-6 6 -20 6 -26 -2c-14 0 -20 -16 -12 -26c-2 -14 10 -24 26 -24Z`} fill={PAPER} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
      {/* la maison : le toit, les niveaux, une fenêtre par niveau, la porte */}
      <path d={`M${x - 6} ${top}L${x + w / 2} ${top - 24}L${x + w + 6} ${top}`} fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <rect x={x} y={top} width={w} height={niveaux * fh} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <g stroke={INK} strokeWidth={1}>
        {Array.from({ length: niveaux - 1 }, (_, i) => (
          <path key={i} d={`M${x} ${top + (i + 1) * fh}H${x + w}`} />
        ))}
      </g>
      <g fill={PAPER} stroke={INK} strokeWidth={1.3}>
        {Array.from({ length: niveaux }, (_, i) => {
          const y = top + i * fh + fh * 0.24;
          const bas = i === niveaux - 1;
          return (
            <g key={i}>
              <rect x={x + 12} y={y} width={18} height={fh * 0.5} />
              <path d={`M${x + 21} ${y}v${fh * 0.5}`} />
              {!bas && <rect x={x + w - 30} y={y} width={18} height={fh * 0.5} />}
              {!bas && <path d={`M${x + w - 21} ${y}v${fh * 0.5}`} />}
            </g>
          );
        })}
      </g>
      <rect x={x + w - 32} y={y0 - fh * 0.74} width={20} height={fh * 0.74} fill={SUN} stroke={INK} strokeWidth={1.4} />
      {/* les pavés de la cour */}
      <path d={`M6 ${y0}H${W - 6}`} stroke={INK} strokeWidth={1.6} />
      <g stroke={INK} strokeWidth={1}>
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${12 + i * 17} ${y0}v6`} />
        ))}
        <path d={`M6 ${y0 + 6}H${W - 6}`} />
      </g>
      <Person x={64} y={y0} k={k} />
    </>
  );
}

// Les derniers niveaux d'un immeuble, en retrait, chacun avec sa terrasse ; l'ascenseur intérieur en pointillé
function Triplex({ n }: { n: number }) {
  const niveaux = Math.max(2, Math.min(4, Math.round(n)));
  const y0 = H - 22;
  const total = niveaux + 4;
  const fh = Math.min(20, 150 / total);
  const x = 52;
  const w = 104;
  const top = y0 - total * fh;
  const retrait = 16;
  const rails = (xa: number, xb: number, y: number) => `M${xa} ${y - 7}H${xb}M${xa} ${y}v-7` + Array.from({ length: Math.max(1, Math.round((xb - xa) / 8)) }, (_, i) => `M${xa + (i + 1) * 8} ${y}v-7`).join('');
  return (
    <>
      {/* l'immeuble sous l'appartement */}
      <rect x={x} y={top + niveaux * fh} width={w} height={4 * fh} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <g stroke={INK} strokeWidth={1}>
        {[1, 2, 3].map((i) => (
          <path key={i} d={`M${x} ${top + (niveaux + i) * fh}H${x + w}`} />
        ))}
      </g>
      {/* les niveaux de l'appartement, en retrait l'un sur l'autre */}
      {Array.from({ length: niveaux }, (_, i) => {
        const dx = (niveaux - i) * retrait;
        const y = top + i * fh;
        return (
          <g key={i}>
            <rect x={x + dx} y={y} width={w - dx} height={fh} fill={SUN} stroke={INK} strokeWidth={1.6} />
            <path d={rails(x + dx - retrait, x + dx, y + fh)} stroke={INK} strokeWidth={1.1} fill="none" />
          </g>
        );
      })}
      <path d={rails(x + niveaux * retrait, x + w, top) + `M${x + w} ${top}v-7`} stroke={INK} strokeWidth={1.1} fill="none" />
      {/* l'ascenseur intérieur */}
      <rect x={x + w - 22} y={top + 3} width={12} height={niveaux * fh - 6} fill="none" stroke={INK} strokeWidth={1.1} strokeDasharray="3 3" />
      <rect x={x + w - 21} y={top + fh + 3} width={10} height={fh - 6} fill={PAPER} stroke={INK} strokeWidth={1.2} />
      <path d={`M10 ${y0}H${W - 10}`} stroke={INK} strokeWidth={1.6} />
      <Person x={30} y={y0} k={fh / 2.9} />
    </>
  );
}

// Un ancien atelier aux toits en sheds, sur deux niveaux, et sa terrasse cotée
function Terrasse({ m2, cote = true }: { m2: number; cote?: boolean }) {
  const y0 = 150;
  const mur = y0 - 72;
  const xt = 118;
  const xf = 188;
  return (
    <>
      <path d={`M16 ${y0}V${mur}l34 -24v24l34 -24v24l34 -24V${y0}Z`} fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <g stroke={INK} strokeWidth={1}>
        <path d={`M24 ${mur}l26 -18M58 ${mur}l26 -18M92 ${mur}l26 -18`} />
        <path d={`M16 ${y0 - 36}H${xt - 30}`} />
        <path d={`M${xt - 30} ${y0 - 36}v-10M${xt - 30} ${y0 - 46}H${xt - 46}`} />
      </g>
      {/* la baie qui ouvre sur la terrasse */}
      <rect x={xt - 24} y={y0 - 34} width={24} height={34} fill={SUN} stroke={INK} strokeWidth={1.4} />
      <path d={`M${xt - 12} ${y0 - 34}v34`} stroke={INK} strokeWidth={1} />
      {/* la terrasse : son platelage, son garde-corps, un parasol et une table */}
      <rect x={xt} y={y0 - 5} width={xf - xt} height={5} fill={PAPER} stroke={INK} strokeWidth={1.3} />
      <path d={`M${xf} ${y0 - 5}v-18M${xf - 14} ${y0 - 23}H${xf}M${xf - 14} ${y0 - 5}v-18M${xf - 7} ${y0 - 5}v-18`} stroke={INK} strokeWidth={1.2} fill="none" />
      <path d={`M${xt + 40} ${y0 - 5}V${y0 - 58}`} stroke={INK} strokeWidth={1.4} />
      <path d={`M${xt + 16} ${y0 - 54}L${xt + 40} ${y0 - 68}L${xt + 64} ${y0 - 54}Z`} fill={SUN} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <path d={`M${xt + 30} ${y0 - 19}h20M${xt + 34} ${y0 - 19}v14M${xt + 46} ${y0 - 19}v14`} stroke={INK} strokeWidth={1.3} fill="none" />
      <path d={`M6 ${y0}H${W - 4}`} stroke={INK} strokeWidth={1.6} />
      <Person x={xt + 14} y={y0 - 5} k={19} />
      {cote && <CoteH x1={xt} x2={xf} y={y0 + 12} label={`${fr(m2)} m²`} />}
    </>
  );
}

// Une péniche à quai : la coque, le logement, la timonerie
function Peniche() {
  const y0 = H - 22;
  return (
    <>
      <rect x={62} y={y0 - 40} width={76} height={22} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <g fill={PAPER} stroke={INK} strokeWidth={1.2}>
        <rect x={70} y={y0 - 34} width={12} height={10} />
        <rect x={90} y={y0 - 34} width={12} height={10} />
        <rect x={110} y={y0 - 34} width={12} height={10} />
      </g>
      <rect x={138} y={y0 - 54} width={24} height={36} fill={SUN} stroke={INK} strokeWidth={1.4} />
      <path d={`M134 ${y0 - 54}h32`} stroke={INK} strokeWidth={1.6} />
      <path d={`M14 ${y0 - 18}H186l-14 18H30Z`} fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <path d={`M24 ${y0 - 18}v-10h30v10`} fill="none" stroke={INK} strokeWidth={1.2} />
      <path d={`M4 ${y0 + 2}q8 -6 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0`} fill="none" stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
      <Person x={46} y={y0 - 18} k={11} />
    </>
  );
}

// Une maison d'architecte : un volume en porte-à-faux sur pilotis, toit plat, grande baie
function Villa() {
  const y0 = H - 22;
  return (
    <>
      <rect x={74} y={y0 - 52} width={92} height={52} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <rect x={132} y={y0 - 34} width={18} height={34} fill={PAPER} stroke={INK} strokeWidth={1.3} />
      <rect x={24} y={y0 - 96} width={118} height={44} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <rect x={36} y={y0 - 86} width={64} height={24} fill={SUN} stroke={INK} strokeWidth={1.4} />
      <path d={`M68 ${y0 - 86}v24`} stroke={INK} strokeWidth={1.1} />
      <path d={`M34 ${y0 - 52}V${y0}M54 ${y0 - 52}V${y0}`} stroke={INK} strokeWidth={1.6} />
      <path d={`M6 ${y0}H${W - 6}`} stroke={INK} strokeWidth={1.6} />
      <Person x={182} y={y0} k={15} />
    </>
  );
}

// `note` : une mesure à porter en cote sous le dessin, quand il n'en a pas déjà une (« 126 m² »)
export default function Mesure({ kind, valeur, note, className }: { kind: string; valeur?: number | null; note?: string | null; className?: string }) {
  if (kind === 'aucun') return null;
  const v = typeof valeur === 'number' && valeur > 0 ? valeur : Number(valeur) > 0 ? Number(valeur) : null;
  // La note ne s'écrit que si c'est une mesure (« 126 m² », « 6 m ») : elle devient alors une cote d'architecte, sous le dessin.
  // Des mots seuls (« dernier étage ») ne sont pas écrits : mieux vaut rien qu'une légende (demande d'Evrard, 5 décembre 2026).
  const cote = note && /^\d[\d\s.,]*\s?m²?$/.test(note.trim()) ? note.trim() : null;
  let inner: React.ReactNode;
  if (kind === 'hauteur') inner = <Hauteur m={v ?? 4} cote={v != null} />;
  else if (kind === 'verriere') inner = <Hauteur m={v ?? 5} verriere cote={v != null} />;
  else if (kind === 'surface') inner = <Plan m2={v ?? 20} cote={v != null} />;
  else if (kind === 'jardin') inner = <Plan m2={v ?? 30} jardin cote={v != null} />;
  else if (kind === 'etage') inner = <Etage n={v ?? 6} label={v != null} />;
  else if (kind === 'fabrique') inner = <Fabrique />;
  else if (kind === 'terrasse') inner = <Terrasse m2={v ?? 20} cote={v != null} />;
  else if (kind === 'maison') inner = <Maison n={v ?? 3} />;
  else if (kind === 'triplex') inner = <Triplex n={v ?? 3} />;
  else if (kind === 'peniche') inner = <Peniche />;
  else if (kind === 'villa') inner = <Villa />;
  else inner = <Vue />;
  return (
    <svg viewBox={`0 0 ${W} ${cote ? H + 32 : H}`} className={className} role="img" aria-label="Dessin à l’échelle, avec une silhouette de 1,75 m">
      {inner}
      {cote && <CoteH x1={24} x2={W - 24} y={H + 4} label={cote} />}
    </svg>
  );
}
