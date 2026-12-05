// Les tirages d'art : trois dessins par thème, chacun tracé d'après un bien repéré (demande d'Evrard, 5 décembre 2026).
// Dessins originaux, au trait, sur une feuille carrée de 200 × 200. Un chiffre n'apparaît que s'il mesure ce qui est dessiné
// et s'il vient de la fiche du bien. Le nom du bien s'écrit en tout petit sous la ligne de sol (voir Tirage.tsx).

const INK = '#1F1E1C';
const SUN = '#F6CF4E';
const PAPER = '#F4F2EE';

// silhouette debout, pieds en (x, y) ; s = 1 pour 24 px de haut
const P = (x: number, y: number, s = 1) =>
  `<g stroke-width="${1.3 * Math.max(0.7, s)}"><circle cx="${x}" cy="${y - 21 * s}" r="${2.6 * s}" fill="${PAPER}"/><path d="M${x} ${y - 18 * s}V${y - 8 * s}M${x} ${y - 8 * s}l${-3 * s} ${8 * s}M${x} ${y - 8 * s}l${3 * s} ${8 * s}M${x - 4 * s} ${y - 11 * s}l${4 * s} ${-4 * s}l${4 * s} ${4 * s}"/></g>`;
const T = (x: number, y: number, label: string, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Georgia, serif" font-size="9" fill="${INK}" stroke="none">${label}</text>`;
// cotes d'architecte : le trait, ses attaches, ses barres obliques, le chiffre
const cH = (x1: number, x2: number, y: number, label: string) =>
  `<g stroke-width="0.9"><path d="M${x1} ${y}H${x2}M${x1} ${y - 4}v8M${x2} ${y - 4}v8M${x1 - 3} ${y + 3}l6 -6M${x2 - 3} ${y + 3}l6 -6"/></g>${T((x1 + x2) / 2, y + 12, label)}`;
const cV = (x: number, y1: number, y2: number, label: string) =>
  `<g stroke-width="0.9"><path d="M${x} ${y1}V${y2}M${x - 4} ${y1}h8M${x - 4} ${y2}h8M${x - 3} ${y1 + 3}l6 -6M${x - 3} ${y2 + 3}l6 -6"/></g>${T(x + 7, (y1 + y2) / 2 + 3, label, 'start')}`;
// un arbre : le tronc, deux branches, le houppier
const A = (x: number, y: number, r = 13, h = 30) =>
  `<path d="M${x} ${y}V${y - h}M${x} ${y - h + 8}l${-r * 0.5} ${-r * 0.5}M${x} ${y - h + 4}l${r * 0.4} ${-r * 0.5}" stroke-width="1.2"/><path d="M${x - r} ${y - h - 2}c${-r * 0.5} ${-r * 1.1} ${r * 0.5} ${-r * 1.9} ${r} ${-r * 1.6}c${r * 0.7} ${-r * 0.5} ${r * 1.5} ${r * 0.3} ${r * 1.1} ${r * 1.1}c${r * 0.4} ${r * 0.9} ${-r * 0.5} ${r * 1.4} ${-r * 1.1} ${r * 0.9}c${-r * 0.5} ${r * 0.4} ${-r * 0.9} 0 ${-r} ${-r * 0.4}Z" fill="${PAPER}" stroke-width="1.2"/>`;
const SOL = (x1 = 12, x2 = 188, y = 165) => `<path d="M${x1} ${y}H${x2}"/>`;
const EAU = (y = 165, x1 = 10, n = 13) => `<path d="M${x1} ${y}${'q7 -5 14 0'}${'t14 0'.repeat(n - 1)}" stroke-width="1.1"/>`;

export interface Tirage {
  cle: string;
  theme: string;
  bien: string; // l'identifiant du bien repéré dont le dessin s'inspire
  titre: string; // écrit en tout petit sous le dessin
  svg: string;
}

const t = (cle: string, theme: string, bien: string, titre: string, svg: string): Tirage => ({ cle, theme, bien, titre, svg });

export const TIRAGES: Tirage[] = [
  // ——— Péniches
  t('a-flot-1', 'a-flot', '43291e47-d2de-42f9-91de-204910b2ad95', 'Maison flottante face à l’île Saint-Louis, Paris',
    `<path d="M14 112V88h13v-9h10v11h12V76h9V64l6 -9l6 9v12h10v15h13V82h12v30" stroke-width="1"/><path d="M10 112H146" stroke-width="1"/><path d="M146 112q21 -30 42 0M146 112v12M188 112v12" stroke-width="1"/>
     <rect x="52" y="124" width="84" height="27" fill="#fff"/><path d="M52 124v-9h84v9M66 115v9M80 115v9M94 115v9M108 115v9M122 115v9" stroke-width="1"/>
     <rect x="60" y="131" width="15" height="13" fill="${SUN}"/><rect x="83" y="131" width="15" height="13" fill="#fff"/><rect x="106" y="131" width="22" height="13" fill="#fff"/>
     <path d="M42 151h104l-5 10H47Z" fill="#fff"/>${P(120, 115, 0.55)}${EAU(166)}<path d="M30 176q7 -5 14 0t14 0t14 0M118 178q7 -5 14 0t14 0" stroke-width="0.9"/>`),
  t('a-flot-2', 'a-flot', '5b115bef-b201-4378-a2fb-261b5a53749b', 'Péniche avec terrasse, vue sur la tour Eiffel, Paris',
    `<path d="M150 150L160 96L164 62L166 30L168 62L172 96L182 150M156 118h20M159 96h14M163 66h6M153 150q13 -22 26 0" stroke-width="1"/>
     <path d="M16 140H150l-12 20H28Z" fill="#fff"/><rect x="48" y="124" width="62" height="16" fill="#fff"/><rect x="110" y="114" width="20" height="26" fill="${SUN}"/><path d="M107 114h26"/>
     <g fill="${PAPER}" stroke-width="1"><rect x="54" y="128" width="10" height="8"/><rect x="70" y="128" width="10" height="8"/><rect x="86" y="128" width="10" height="8"/></g>
     <path d="M22 140v-8h22v8M33 132v8" stroke-width="1"/>${P(34, 132, 0.5)}${EAU(166)}<path d="M40 176q7 -5 14 0t14 0t14 0t14 0" stroke-width="0.9"/>`),
  t('a-flot-3', 'a-flot', '09db2b5a-acaa-4a04-8964-8e379123fcda', 'Péniche navigante et sa terrasse, à Saint-Cloud',
    `<path d="M14 136H186l-14 22H30Z" fill="#fff"/><rect x="118" y="118" width="46" height="18" fill="#fff"/><rect x="146" y="104" width="20" height="32" fill="#fff"/><path d="M143 104h26"/>
     <g fill="${PAPER}" stroke-width="1"><rect x="124" y="122" width="9" height="8"/><rect x="150" y="109" width="12" height="9"/></g>
     <path d="M26 136v-10h86v10M40 126v10M54 126v10M68 126v10M82 126v10M96 126v10" stroke-width="1"/>
     <path d="M70 126V98M52 100L70 90L88 100Z" fill="${SUN}"/><path d="M60 126v-8h20v8M64 118v8M76 118v8" stroke-width="1"/>${P(98, 126, 0.6)}
     ${cH(26, 112, 64, '60 m²')}${EAU(165)}<path d="M24 176q7 -5 14 0t14 0t14 0M120 177q7 -5 14 0t14 0" stroke-width="0.9"/>`),

  // ——— Biens à rénover
  t('beton-cire-1', 'beton-cire', 'c7b5d2c4-dc43-49de-9cf2-eabd2f162eeb', 'Trois niveaux à rénover : restaurant, logement, atelier, Paris',
    `<path d="M56 165V52L100 30L144 52V165" fill="#fff"/><path d="M56 92H144M56 128H144"/>
     <path d="M70 52L100 38L130 52" stroke-width="1"/><rect x="84" y="58" width="32" height="26" fill="${SUN}"/><path d="M100 58v26M84 71h32" stroke-width="1"/>
     <g fill="${PAPER}" stroke-width="1"><rect x="66" y="102" width="16" height="18"/><rect x="92" y="102" width="16" height="18"/><rect x="118" y="102" width="16" height="18"/></g>
     <path d="M62 165v-28h76v28M100 137v28M62 144h76" stroke-width="1.1"/><path d="M52 137h96l-6 -7H58Z" fill="${PAPER}" stroke-width="1"/>
     <g stroke-width="1"><path d="M150 165V40M166 165V40M150 60h16M150 80h16M150 100h16M150 120h16M150 140h16M150 40l16 20M166 80l-16 20M150 120l16 20"/></g>
     ${SOL()}${P(34, 165, 0.9)}`),
  t('beton-cire-2', 'beton-cire', 'cca8ef33-8d57-4fee-bdbe-a75358c2154e', 'Atelier d’artiste des années 1950, à Meudon',
    `<rect x="24" y="26" width="152" height="124" stroke-dasharray="5 4" stroke-width="1"/>
     <rect x="82" y="70" width="46" height="34" fill="#fff"/><path d="M82 87h46M105 70v34" stroke-width="0.9"/><rect x="82" y="70" width="23" height="17" fill="${SUN}"/>
     <g fill="${PAPER}" stroke-width="1.1"><circle cx="46" cy="48" r="11"/><circle cx="66" cy="124" r="13"/><circle cx="150" cy="54" r="12"/><circle cx="148" cy="118" r="9"/><circle cx="118" cy="38" r="7"/><circle cx="40" cy="92" r="8"/></g>
     <path d="M105 104v16q0 14 -18 18" stroke-dasharray="2 3" stroke-width="1"/>
     ${cH(24, 176, 160, '2 000 m²')}`),
  t('beton-cire-3', 'beton-cire', '32d4ed8f-d3fd-4d1f-9368-93b77773afb3', 'Maison à rénover avec terrasse, jardin et patio, à Asnières-sur-Seine',
    `<rect x="30" y="40" width="96" height="110" fill="#fff"/><rect x="62" y="78" width="34" height="34" fill="${SUN}"/><path d="M62 78l34 34M96 78l-34 34" stroke-width="0.8"/>
     <path d="M30 78h32M96 78h30M30 112h32M96 112h30M62 40v38M96 112v38" stroke-width="1"/>
     <path d="M44 150v-10M112 150q0 -12 12 -12" stroke-width="0.9"/>
     <rect x="126" y="40" width="46" height="46" stroke-width="1" stroke-dasharray="4 3"/><path d="M132 46h34M132 54h34M132 62h34M132 70h34M132 78h34" stroke-width="0.7"/>
     <g fill="${PAPER}" stroke-width="1.1"><circle cx="148" cy="112" r="12"/><circle cx="164" cy="138" r="8"/></g><path d="M126 86v64h46V86" stroke-width="1" stroke-dasharray="4 3"/>`),

  // ——— Lofts
  t('brique-1', 'brique', 'c66e13ad-d848-46ef-945d-1dacf298347e', 'Loft dans une ancienne distillerie de 1907, à Pantin',
    `<rect x="146" y="34" width="14" height="131" fill="#fff"/><path d="M142 34h22M146 50h14M146 66h14" stroke-width="1"/>
     <rect x="30" y="72" width="108" height="93" fill="#fff"/><path d="M30 103h108M30 134h108"/>
     <g fill="${PAPER}" stroke-width="1"><rect x="40" y="80" width="18" height="16"/><rect x="66" y="80" width="18" height="16"/><rect x="92" y="80" width="18" height="16"/><rect x="40" y="111" width="18" height="16"/><rect x="66" y="111" width="18" height="16"/><rect x="92" y="111" width="18" height="16"/></g>
     <path d="M49 80v16M75 80v16M101 80v16M49 111v16M75 111v16M101 111v16M40 88h70M40 119h70" stroke-width="0.7"/>
     <rect x="42" y="142" width="26" height="23" fill="${SUN}"/><path d="M55 142v23" stroke-width="1"/>
     <path d="M30 72v-8h108v8M48 64v8M66 64v8M84 64v8M102 64v8M120 64v8" stroke-width="1"/>${P(100, 64, 0.5)}<path d="M112 64v-16M104 50l8 -5l8 5Z" fill="${SUN}" stroke-width="1"/>
     ${T(84, 153, '1907')}${cH(30, 138, 24, '30 m²')}${SOL()}${P(178, 165, 0.8)}`),
  t('brique-2', 'brique', '4ed13925-9178-4976-abf2-bae73498b0b6', 'Loft dans une ancienne papeterie, à Pantin',
    `<path d="M24 165V70l38 -24v24l38 -24v24l38 -24v24l38 -24V165" fill="#fff"/>
     <path d="M32 70l30 -19M70 70l30 -19M108 70l30 -19M146 70l30 -19" stroke-width="0.9"/>
     <path d="M24 118H104v47" /><path d="M104 118v-10M24 108h80" stroke-width="1"/><path d="M36 108v10M48 108v10M60 108v10M72 108v10M84 108v10M96 108v10" stroke-width="0.8"/>
     <path d="M104 165l-34 -47" stroke-width="1"/><path d="M98 157h6M92 149h12M86 141h18M80 133h24M74 125h30" stroke-width="0.8"/>
     <rect x="122" y="96" width="46" height="69" fill="${SUN}"/><path d="M137 96v69M152 96v69M122 113h46M122 130h46M122 147h46" stroke-width="1"/>
     ${P(50, 108, 0.6)}${P(112, 165, 0.8)}${SOL()}`),
  t('brique-3', 'brique', 'cd448d1d-8200-4a01-9cce-1275186fcd7f', 'Maison-loft en brique, à Montreuil',
    `<path d="M40 165V82L74 60L108 82V165" fill="#fff"/><path d="M108 165V96h60v69" fill="#fff"/>
     <g stroke-width="0.7"><path d="M40 94h68M40 106h68M40 118h68M40 130h68M40 142h68M40 154h68M52 82v12M74 82v12M96 82v12M62 94v12M86 94v12M52 106v12M96 106v12M46 142v12M102 142v12M52 154v11M96 154v11M50 130v12M100 130v12"/></g>
     <path d="M62 118h24v-6a12 12 0 0 0 -24 0Z" fill="${SUN}"/><path d="M74 100v18M62 112h24" stroke-width="0.9"/>
     <rect x="64" y="136" width="20" height="29" fill="${PAPER}"/>
     <rect x="116" y="106" width="44" height="38" fill="${SUN}"/><path d="M127 106v38M138 106v38M149 106v38M116 119h44M116 132h44" stroke-width="1"/>
     ${A(22, 165, 10, 26)}${SOL()}${P(180, 165, 0.8)}`),

  // ——— Fonds de cour
  t('cour-pavee-1', 'cour-pavee', '75d1e8d7-c1dd-4698-bf74-089d03d685cd', 'Local sur cour pavée, cité Trévise, Paris',
    `<path d="M20 165V30H180V165" fill="#fff"/><path d="M62 165V86a38 38 0 0 1 76 0V165" fill="${PAPER}"/>
     <path d="M78 165V104h44v61" fill="#fff" stroke-width="1"/><rect x="88" y="112" width="24" height="20" fill="${SUN}" stroke-width="1"/><path d="M100 112v20" stroke-width="0.8"/><rect x="92" y="140" width="16" height="25" fill="#fff" stroke-width="1"/>
     <g stroke-width="0.7"><path d="M62 165L78 150M138 165L122 150M70 165l10 -9M130 165l-10 -9M84 165l4 -6M116 165l-4 -6M100 165v-6M66 158h68M72 153h56"/></g>
     <g fill="${PAPER}" stroke-width="1"><rect x="30" y="44" width="18" height="24"/><rect x="152" y="44" width="18" height="24"/><rect x="30" y="92" width="18" height="24"/><rect x="152" y="92" width="18" height="24"/></g>
     <path d="M100 48v10M96 58h8l-2 9h-4Z" fill="${SUN}" stroke-width="1"/>
     ${cV(146, 104, 165, '3,20 m')}${SOL()}${P(110, 165, 0.75)}`),
  t('cour-pavee-2', 'cour-pavee', '1ee2e074-667e-4071-bd01-3ce11f8347c1', 'Duplex vécu comme une maisonnette, sur cour, à Paris',
    `<path d="M14 165V34h30v131M156 165V26h30v139" fill="#fff" stroke-width="1.1"/>
     <g fill="${PAPER}" stroke-width="0.9"><rect x="22" y="46" width="14" height="18"/><rect x="22" y="80" width="14" height="18"/><rect x="22" y="114" width="14" height="18"/><rect x="164" y="40" width="14" height="18"/><rect x="164" y="74" width="14" height="18"/><rect x="164" y="108" width="14" height="18"/></g>
     <path d="M68 165V112L100 90L132 112V165" fill="#fff"/><path d="M62 114L100 88L138 114" /><path d="M68 138H132" stroke-width="1"/>
     <rect x="76" y="118" width="16" height="14" fill="${PAPER}" stroke-width="1"/><rect x="108" y="118" width="16" height="14" fill="${PAPER}" stroke-width="1"/><rect x="92" y="143" width="16" height="22" fill="${SUN}"/>
     <rect x="114" y="146" width="12" height="19" fill="${PAPER}" stroke-width="1"/>
     <g stroke-width="0.7"><path d="M44 172h112M50 179h100M56 172v7M70 172v7M84 172v7M98 172v7M112 172v7M126 172v7M140 172v7M63 165v7M77 165v7M91 165v7M105 165v7M119 165v7M133 165v7M147 165v7"/></g>
     ${SOL(44, 156)}${P(56, 165, 0.8)}`),
  t('cour-pavee-3', 'cour-pavee', 'f8230a75-5390-46df-b01d-07eca4807d58', 'Appartement familial dans une cité, à Paris',
    `<path d="M18 165V58L62 78V165M182 165V58L138 78V165" fill="#fff"/><path d="M62 78L62 165M138 78V165"/>
     <path d="M62 165V96h76v69" fill="${PAPER}" stroke-width="1"/><path d="M84 165v-44a16 16 0 0 1 32 0v44" fill="${SUN}"/><path d="M100 105v60" stroke-width="0.9"/>
     <g stroke-width="0.9" fill="${PAPER}"><path d="M26 80l28 12v20l-28 -8Z"/><path d="M26 118l28 8v20l-28 -4Z"/><path d="M174 80l-28 12v20l28 -8Z"/><path d="M174 118l-28 8v20l28 -4Z"/></g>
     <path d="M62 78L100 60L138 78" stroke-width="1" stroke-dasharray="3 3"/>
     <g stroke-width="0.7"><path d="M18 165L62 165M70 172h60M76 179h48M84 165l-6 14M100 165v14M116 165l6 14"/></g>
     <path d="M70 100v8M68 108h4l-1 6h-2Z" fill="${SUN}" stroke-width="0.9"/><path d="M130 100v8M128 108h4l-1 6h-2Z" fill="${SUN}" stroke-width="0.9"/>
     ${SOL()}${P(100, 172, 0.7)}`),

  // ——— Lieux atypiques où travailler
  t('etabli-1', 'etabli', '403f2636-3cc0-4e79-a085-9eeb2bf3af71', 'Ancien atelier d’imprimerie devenu galerie, à Paris',
    `<rect x="26" y="62" width="130" height="103" fill="#fff"/>
     <rect x="38" y="84" width="26" height="34" fill="${SUN}" stroke-width="1.1"/><rect x="74" y="92" width="18" height="22" fill="${PAPER}" stroke-width="1.1"/><rect x="102" y="80" width="40" height="28" fill="${PAPER}" stroke-width="1.1"/>
     <path d="M110 100l8 -10l8 8l6 -5l6 9" stroke-width="0.9"/><circle cx="51" cy="98" r="6" stroke-width="0.9"/>
     <path d="M26 62l18 -14h112l0 14M44 48v14M62 48v14M80 48v14M98 48v14M116 48v14M134 48v14" stroke-width="0.9"/>
     <path d="M38 70h110" stroke-width="0.8"/><path d="M51 70v14M83 70v22M122 70v10" stroke-width="0.6"/>
     ${cV(164, 62, 165, '4 m')}${SOL()}${P(88, 165, 0.85)}${P(128, 165, 0.8)}`),
  t('etabli-2', 'etabli', '65524cfc-6cb0-4416-bbb7-a3c527219390', 'Ancien atelier de métallerie, à Paris',
    `<rect x="24" y="44" width="152" height="121" fill="#fff"/><path d="M24 106H82M118 106H176"/>
     <path d="M82 165L118 106" /><path d="M82 165v-6h4v-6.5h4v-6.5h4v-6.5h4v-6.5h4v-6.5h4v-6.5h4v-6.5h4v-6.5h4v-1" stroke-width="1"/>
     <path d="M82 149L118 90M82 149v16M118 90v16M91 134.5v15M100 119.5v15M109 104.5v15" stroke-width="0.9"/>
     <rect x="130" y="54" width="36" height="42" fill="${SUN}" stroke-width="1.1"/><path d="M139 54v42M148 54v42M157 54v42M130 64.5h36M130 75h36M130 85.5h36" stroke-width="0.8"/>
     <rect x="34" y="54" width="36" height="42" fill="${PAPER}" stroke-width="1.1"/><path d="M43 54v42M52 54v42M61 54v42M34 64.5h36M34 75h36M34 85.5h36" stroke-width="0.8"/>
     <path d="M36 165v-22h30v22M36 150h30" stroke-width="1"/>
     ${SOL()}${P(150, 165, 0.85)}${P(50, 106, 0.6)}`),
  t('etabli-3', 'etabli', '6a410210-bd0f-4a04-88e2-466b559c6f5f', 'Atelier industriel, à Montreuil',
    `<path d="M22 165V74L64 52V74L106 52V74L148 52V165" fill="#fff"/>
     <path d="M22 74l42 -22M64 74l42 -22M106 74l42 -22" stroke-width="0.9"/>
     <path d="M22 82H148" stroke-width="2.4"/><path d="M34 82v-5M50 82v-5M66 82v-5M82 82v-5M98 82v-5M114 82v-5M130 82v-5" stroke-width="0.8"/>
     <path d="M86 82v26M80 108h12v6h-12Z" fill="${SUN}" stroke-width="1"/>
     <path d="M30 165v-40h44v40" fill="${SUN}"/><path d="M30 133h44M30 141h44M30 149h44M30 157h44" stroke-width="0.8"/>
     <rect x="98" y="140" width="40" height="6" fill="${PAPER}" stroke-width="1"/><path d="M102 146v19M134 146v19" stroke-width="1"/>
     ${cV(158, 52, 165, '4,6 m')}${SOL()}${P(118, 165, 0.85)}`),

  // ——— Haut de gamme
  t('laiton-1', 'laiton', '42e6ad8f-b034-4871-bf6e-b5abf653ee11', 'Hôtel particulier sur quatre niveaux, parc Monceau, Paris',
    `<path d="M50 165V54H150V165" fill="#fff"/><path d="M46 54H154M50 84H150M50 114H150M50 140H150" stroke-width="1"/>
     <path d="M54 54L62 30H138L146 54" fill="${PAPER}"/><path d="M62 30v-7h76v7M74 23v7M88 23v7M100 23v7M112 23v7M126 23v7" stroke-width="0.9"/>
     <g fill="${PAPER}" stroke-width="1"><path d="M72 50v-10a6 6 0 0 1 12 0v10ZM116 50v-10a6 6 0 0 1 12 0v10Z"/></g>
     <g fill="#fff" stroke-width="1"><rect x="60" y="62" width="14" height="18"/><rect x="93" y="62" width="14" height="18"/><rect x="126" y="62" width="14" height="18"/><rect x="60" y="92" width="14" height="18"/><rect x="126" y="92" width="14" height="18"/><rect x="60" y="120" width="14" height="16"/><rect x="126" y="120" width="14" height="16"/></g>
     <rect x="91" y="90" width="18" height="24" fill="${SUN}" stroke-width="1"/><path d="M86 114h28" stroke-width="1"/><path d="M90 165v-20a10 10 0 0 1 20 0v20" fill="${PAPER}"/><path d="M100 136v29" stroke-width="0.8"/>
     <path d="M14 165v-16M22 165v-18M30 165v-16M38 165v-18M162 165v-18M170 165v-16M178 165v-18M186 165v-16M12 153h30M158 153h30" stroke-width="0.9"/>
     ${A(28, 165, 9, 40)}${SOL()}${P(168, 165, 0.75)}`),
  t('laiton-2', 'laiton', '6864e365-2fa1-4b75-a56b-ef35a531aab3', 'Hôtel particulier et son jardin, voie privée, Paris',
    `<path d="M18 150V70H92V150" fill="#fff"/><path d="M14 70L55 44L96 70" fill="${PAPER}"/><path d="M18 96h74M18 124h74" stroke-width="1"/>
     <g fill="#fff" stroke-width="1"><rect x="26" y="76" width="12" height="16"/><rect x="49" y="76" width="12" height="16"/><rect x="72" y="76" width="12" height="16"/><rect x="26" y="102" width="12" height="16"/><rect x="72" y="102" width="12" height="16"/></g>
     <rect x="49" y="102" width="12" height="16" fill="${SUN}" stroke-width="1"/><rect x="48" y="130" width="14" height="20" fill="${PAPER}" stroke-width="1"/><circle cx="55" cy="58" r="4" stroke-width="0.9"/>
     ${A(120, 150, 11, 30)}${A(162, 150, 14, 40)}
     <path d="M100 150c6 -10 14 -10 18 0M132 150c5 -8 12 -8 16 0" stroke-width="0.9"/><path d="M100 144h8M104 138v6" stroke-width="0.8"/>
     <path d="M12 150H188"/>${P(142, 150, 0.8)}${cH(96, 186, 160, '150 m²')}`),
  t('laiton-3', 'laiton', '0626a1be-0176-46c7-9747-b249a88795c1', 'Maison au fond d’une allée arborée, à Paris',
    `<path d="M84 110V84h32v26" fill="#fff"/><path d="M80 86L100 70L120 86" fill="${PAPER}"/><rect x="95" y="96" width="10" height="14" fill="${SUN}" stroke-width="1"/>
     <path d="M100 110L60 180M100 110L140 180" stroke-width="1.1"/><path d="M92 124h16M86 135h28M79 148h42M71 162h58" stroke-width="0.6"/>
     ${A(74, 118, 6, 16)}${A(126, 118, 6, 16)}${A(58, 136, 10, 26)}${A(142, 136, 10, 26)}${A(34, 164, 16, 44)}${A(166, 164, 16, 44)}
     ${P(100, 150, 0.6)}`),

  // ——— Petits budgets
  t('parpaing-1', 'parpaing', '49432de1-bfe2-4264-838b-c15b2946b377', 'Studio au 6e étage, vue sur la tour Eiffel, Paris',
    `<path d="M40 165V58H110V165" fill="#fff"/><path d="M40 58L48 36H102L110 58" fill="${PAPER}"/>
     <path d="M40 76h70M40 94h70M40 112h70M40 130h70M40 148h70" stroke-width="0.9"/>
     <rect x="62" y="40" width="26" height="16" fill="${SUN}"/><path d="M75 40v16" stroke-width="0.9"/>
     <path d="M118 165l8 -17.8l-8 0l8 -17.8l-8 0l8 -17.8l-8 0l8 -17.8l-8 0l8 -17.8l-8 0l8 -17.8" stroke-width="0.9"/>
     <path d="M150 165L160 118L164 86L166 58L168 86L172 118L182 165M157 136h18M160 118h12M154 165q12 -18 24 0" stroke-width="1"/>
     <path d="M90 48H160" stroke-dasharray="2 3" stroke-width="0.8"/>
     ${T(26, 51, '6e')}${cH(40, 110, 14, '13,2 m²')}${SOL()}${P(134, 165, 0.7)}`),
  t('parpaing-2', 'parpaing', '43eb262c-6d51-4e27-8722-b9329def2586', 'Vedette hollandaise aménagée, port de Nogent-sur-Marne',
    `<path d="M26 128H168q10 0 14 -8l-12 30H40Z" fill="#fff"/><path d="M58 128v-16h64l10 16" fill="#fff"/><rect x="74" y="98" width="30" height="14" fill="${SUN}"/><path d="M70 98h38"/>
     <g fill="${PAPER}" stroke-width="1"><circle cx="70" cy="120" r="3.5"/><circle cx="86" cy="120" r="3.5"/><circle cx="102" cy="120" r="3.5"/></g>
     <path d="M148 128V70M148 74l20 8l-20 8" fill="${SUN}" stroke-width="1"/><path d="M30 128v-8h22v8M41 120v8" stroke-width="1"/>
     ${P(140, 128, 0.55)}${cH(26, 182, 66, '15 m')}${EAU(156)}<path d="M30 168q7 -5 14 0t14 0t14 0M112 170q7 -5 14 0t14 0t14 0" stroke-width="0.9"/>
     <path d="M12 150v-26M8 124h8" stroke-width="1.6"/>`),
  t('parpaing-3', 'parpaing', '05f06f8c-7356-40db-979b-d5e25cd3d031', 'Mini-loft de plain-pied, à la campagne',
    `<path d="M72 165V128L132 112V165" fill="#fff"/><path d="M66 130L136 111" /><rect x="82" y="136" width="26" height="29" fill="${SUN}"/><path d="M95 136v29" stroke-width="0.9"/><rect x="114" y="132" width="12" height="12" fill="${PAPER}" stroke-width="1"/>
     <path d="M12 165q40 -22 76 -6M112 160q40 -22 76 4" stroke-width="0.9"/>
     <path d="M20 150q30 -40 70 -52q40 -10 96 34" stroke-width="0.8" stroke-dasharray="1 4"/>
     ${A(40, 165, 14, 36)}${A(166, 165, 9, 22)}
     <circle cx="150" cy="46" r="12" fill="${SUN}"/>
     <path d="M52 176h8M70 180h10M120 178h12M146 174h8" stroke-width="0.8"/>
     ${SOL()}${P(150, 165, 0.8)}`),

  // ——— Maisons d'architecte
  t('pilotis-1', 'pilotis', 'fd388177-b138-4434-8a56-404d8fabe633', 'Villa moderniste des années 1920, Yvelines',
    `<rect x="20" y="118" width="160" height="47" fill="#fff"/><rect x="44" y="86" width="96" height="32" fill="#fff"/><rect x="92" y="38" width="26" height="48" fill="#fff"/><rect x="118" y="62" width="40" height="24" fill="#fff"/>
     <rect x="52" y="94" width="48" height="16" fill="${SUN}" stroke-width="1.1"/><path d="M64 94v16M76 94v16M88 94v16" stroke-width="0.8"/>
     <path d="M98 46h14M98 54h14M98 62h14M98 70h14" stroke-width="0.9"/>
     <g fill="${PAPER}" stroke-width="1"><rect x="30" y="128" width="40" height="12"/><rect x="82" y="128" width="40" height="12"/><rect x="134" y="128" width="36" height="12"/></g>
     <path d="M20 118v-7h24M140 86v-6h18M158 62v-6h-40" stroke-width="0.9"/><path d="M96 165v-18h14v18" fill="${PAPER}" stroke-width="1"/>
     ${SOL()}${P(160, 165, 0.8)}`),
  t('pilotis-2', 'pilotis', 'afca5485-7eee-4693-96eb-b5a4493bb1bf', 'Appartement au 5e étage d’un immeuble de 1934, Paris 16e',
    `<rect x="54" y="26" width="92" height="139" fill="#fff"/>
     <path d="M54 46h92M54 66h92M54 86h92M54 106h92M54 126h92M54 146h92" stroke-width="0.9"/>
     <rect x="54" y="66" width="92" height="20" fill="${SUN}"/><path d="M54 66h92M54 86h92"/>
     <g stroke-width="0.8"><path d="M69 26v139M84 26v139M100 26v139M116 26v139M131 26v139"/></g>
     <path d="M50 86h100v-6M50 80h100" stroke-width="1"/>
     <path d="M88 165v-14h24v14" fill="${PAPER}" stroke-width="1"/>
     ${T(158, 80, '5e', 'start')}${T(100, 20, '1934')}${SOL()}${P(30, 165, 0.7)}`),
  t('pilotis-3', 'pilotis', '4cec114f-eff8-4659-bb79-6d0e8d343903', 'Maison d’architecte en bois, deux modules et une terrasse, à Crac’h',
    `<path d="M20 150V104H80V150" fill="#fff"/><path d="M120 150V92H180V150" fill="#fff"/><path d="M16 104H84M116 92H184"/>
     <g stroke-width="0.7"><path d="M28 104v46M36 104v46M44 104v46M52 104v46M60 104v46M68 104v46M128 92v58M136 92v58M144 92v58M152 92v58M160 92v58M168 92v58"/></g>
     <rect x="30" y="116" width="26" height="22" fill="${SUN}" stroke-width="1.1"/><rect x="134" y="106" width="34" height="44" fill="${PAPER}" stroke-width="1.1"/><path d="M151 106v44" stroke-width="0.9"/>
     <path d="M80 150H120M80 144H120" /><path d="M86 144v6M94 144v6M102 144v6M110 144v6" stroke-width="0.8"/>
     <path d="M24 150v15M76 150v15M124 150v15M176 150v15M84 150v15M116 150v15" stroke-width="1.1"/>
     ${P(100, 144, 0.7)}
     <path d="M12 165q20 -4 40 0t40 0t40 0t40 0t16 0" stroke-width="0.9"/>`),

  // ——— Lieux reconvertis
  t('seconde-vie-1', 'seconde-vie', '7c54c46b-5e55-4bd1-a62d-f673e969bd99', 'Moulin avec son bief, sa chute et sa roue, à Saint-Amour',
    `<path d="M70 150V78L112 52L154 78V150" fill="#fff"/><path d="M64 80L112 50L160 80" />
     <g fill="${PAPER}" stroke-width="1"><rect x="96" y="66" width="12" height="12"/><rect x="88" y="94" width="14" height="16"/><rect x="124" y="94" width="14" height="16"/></g><rect x="120" y="124" width="18" height="26" fill="${SUN}" stroke-width="1.1"/>
     <circle cx="52" cy="122" r="30" fill="#fff"/><circle cx="52" cy="122" r="22" stroke-width="0.9"/><circle cx="52" cy="122" r="3.5" fill="${SUN}"/>
     <path d="M52 92v60M22 122h60M31 101l42 42M73 101l-42 42" stroke-width="0.9"/>
     <path d="M10 92H40" /><path d="M10 96h28M38 96q8 2 8 14" stroke-width="0.8"/>
     ${EAU(158, 8, 6)}<path d="M92 160q7 -5 14 0t14 0t14 0t14 0t14 0t14 0" stroke-width="1.1"/><path d="M20 170q7 -5 14 0t14 0M120 172q7 -5 14 0t14 0" stroke-width="0.8"/>
     ${P(172, 150, 0.75)}<path d="M154 150h34"/>`),
  t('seconde-vie-2', 'seconde-vie', 'bfaa4a05-e8c1-4a2e-acc0-e6e92c7b44ee', 'Longère en briques et silex, à Villers-Écalles',
    `<path d="M16 165V122H176V165" fill="#fff"/><path d="M10 124L26 88H166L182 124Z" fill="${PAPER}"/>
     <path d="M50 88v-14h10v14M128 88v-14h10v14" fill="#fff" stroke-width="1.1"/>
     <g stroke-width="0.7"><path d="M22 110h152M30 98h132M40 88l-8 36M70 88l-4 36M100 88v36M130 88l4 36M160 88l8 36"/></g>
     <g fill="#fff" stroke-width="1"><rect x="28" y="134" width="14" height="16"/><rect x="74" y="134" width="14" height="16"/><rect x="120" y="134" width="14" height="16"/><rect x="150" y="134" width="14" height="16"/></g>
     <rect x="50" y="134" width="14" height="31" fill="${SUN}" stroke-width="1.1"/><rect x="96" y="134" width="14" height="31" fill="${PAPER}" stroke-width="1"/>
     <g stroke-width="0.6"><path d="M16 128h160M20 158h6M30 154h6M66 156h6M112 158h6M136 154h6M166 158h6M44 128v6M68 128v6M92 128v6M116 128v6M144 128v6"/></g>
     ${SOL()}${P(188, 165, 0.7)}`),
  t('seconde-vie-3', 'seconde-vie', '7c0a4621-4699-4d7d-aca8-2a6a1cfbab53', 'Ancienne maison forte et sa piscine, à Chambourcy',
    `<path d="M36 150V46h36v104" fill="#fff"/><path d="M32 46l22 -22l22 22Z" fill="${PAPER}"/><path d="M72 150V84h72v66" fill="#fff"/><path d="M68 86L108 62L148 86" fill="${PAPER}"/>
     <g fill="${PAPER}" stroke-width="1"><path d="M50 74v-10a4 4 0 0 1 8 0v10ZM50 108v-10a4 4 0 0 1 8 0v10Z"/><rect x="84" y="98" width="12" height="16"/><rect x="120" y="98" width="12" height="16"/></g>
     <path d="M100 150v-20a8 8 0 0 1 16 0v20" fill="${SUN}" stroke-width="1.1"/><path d="M48 150v-14h12v14" fill="${PAPER}" stroke-width="1"/>
     <g stroke-width="0.6"><path d="M38 60h8M62 66h8M40 90h8M60 124h8M40 132h6M78 92h8M134 122h8M84 140h8"/></g>
     <path d="M10 150H190"/><path d="M118 158h62v14h-62Z" fill="${SUN}" stroke-width="1.1"/><path d="M126 165q5 -4 10 0t10 0t10 0t10 0" stroke-width="0.8"/>
     ${A(170, 150, 11, 30)}${P(24, 150, 0.75)}`),

  // ——— Jardins et terrasses
  t('teck-1', 'teck', '78c39b02-6a1d-44af-b071-fde36435a587', 'Duplex en rez-de-jardin et son jardin, aux Buttes-Chaumont, Paris',
    `<rect x="22" y="22" width="156" height="126" stroke-width="1" stroke-dasharray="5 4"/>
     <rect x="22" y="22" width="56" height="38" fill="#fff"/><path d="M50 22v38M22 41h28" stroke-width="0.9"/><path d="M60 60v10" stroke-width="2.2"/>
     <path d="M62 70c20 6 10 30 34 34s30 26 60 28" stroke-width="0.9" stroke-dasharray="2 3"/>
     <g fill="${PAPER}" stroke-width="1.1"><circle cx="112" cy="46" r="15"/><circle cx="150" cy="78" r="12"/><circle cx="46" cy="104" r="14"/><circle cx="92" cy="126" r="9"/><circle cx="160" cy="34" r="7"/><circle cx="130" cy="112" r="6"/></g>
     <circle cx="112" cy="46" r="2" fill="${INK}"/><circle cx="46" cy="104" r="2" fill="${INK}"/><circle cx="150" cy="78" r="2" fill="${INK}"/>
     <rect x="134" y="124" width="26" height="14" fill="${SUN}" stroke-width="1.1"/><path d="M140 124v14M147 124v14M154 124v14" stroke-width="0.7"/>
     ${cH(22, 178, 160, '530 m²')}`),
  t('teck-2', 'teck', 'e78c6b97-670d-4a5e-a610-b488139c5866', 'Appartement en rez-de-jardin, au Trocadéro, Paris',
    `<path d="M16 150V40H96V150" fill="#fff"/><path d="M16 96H96" /><path d="M30 150V110h52v40" fill="${SUN}"/><path d="M56 110v40M30 130h52" stroke-width="1"/>
     <g fill="${PAPER}" stroke-width="1"><rect x="28" y="52" width="20" height="32"/><rect x="62" y="52" width="20" height="32"/></g><path d="M22 84h32M56 84h32" stroke-width="0.9"/>
     <path d="M96 150V128H182V150" stroke-width="1"/><path d="M104 128v22M112 128v22M120 128v22M128 128v22M136 128v22M144 128v22M152 128v22M160 128v22M168 128v22M176 128v22" stroke-width="0.6"/>
     <path d="M136 150v-12M124 138h24" stroke-width="1.2"/><path d="M118 150v-8h6M154 150v-8h-6" stroke-width="1.1"/>
     ${A(170, 128, 10, 22)}<path d="M100 128c2 -10 10 -10 12 0" stroke-width="0.9"/>
     <path d="M10 150H190"/>${P(108, 150, 0.8)}${cH(96, 182, 160, '46 m²')}`),
  t('teck-3', 'teck', '96a5434f-e6cd-4e7b-b202-f6e511bfa397', 'Maison avec jardin, terrasse et petite piscine, à Clamart',
    `<rect x="20" y="24" width="160" height="130" stroke-width="1" stroke-dasharray="5 4"/>
     <rect x="34" y="38" width="62" height="54" fill="#fff"/><path d="M34 65h62M65 38v27" stroke-width="0.9"/>
     <rect x="34" y="92" width="62" height="22" fill="${PAPER}" stroke-width="1"/><path d="M42 92v22M50 92v22M58 92v22M66 92v22M74 92v22M82 92v22M90 92v22" stroke-width="0.6"/>
     <rect x="116" y="94" width="48" height="26" rx="4" fill="${SUN}"/><path d="M124 104q5 -4 10 0t10 0t10 0M124 112q5 -4 10 0t10 0t10 0" stroke-width="0.8"/>
     <rect x="138" y="36" width="28" height="22" fill="#fff" stroke-width="1.1"/><path d="M138 47h28" stroke-width="0.8"/>
     <g fill="${PAPER}" stroke-width="1.1"><circle cx="118" cy="60" r="11"/><circle cx="58" cy="134" r="10"/><circle cx="150" cy="138" r="8"/><circle cx="104" cy="136" r="6"/></g>
     <circle cx="66" cy="103" r="5" stroke-width="0.9"/><path d="M58 103h-4M78 103h-4M66 95v-2M66 113v-2" stroke-width="0.9"/>`),

  // ——— Ateliers d'artistes
  t('verriere-1', 'verriere', '4f290060-9988-4cdc-a817-bcb6a917b876', 'Atelier d’artiste à 6 m sous plafond, à Ivry-sur-Seine',
    `<path d="M30 165V42H150V165" fill="#fff"/><path d="M30 42L150 42" />
     <rect x="40" y="50" width="64" height="100" fill="${SUN}"/><path d="M56 50v100M72 50v100M88 50v100M40 70h64M40 90h64M40 110h64M40 130h64" stroke-width="0.9"/>
     <path d="M126 165l-8 -44M126 165l8 -44M126 165v-40" stroke-width="1.1"/><rect x="112" y="92" width="28" height="30" fill="${PAPER}" stroke-width="1.1"/><path d="M118 112l6 -9l5 6l4 -4l4 7" stroke-width="0.8"/>
     ${cV(160, 42, 165, '6 m')}${SOL()}${P(98, 165, 0.85)}`),
  t('verriere-2', 'verriere', 'cfd10eb1-95e0-495e-a238-1f828fe0129d', 'Atelier d’artiste au dernier étage, immeuble Directoire, Paris',
    `<path d="M44 165V78H156V165" fill="#fff"/><path d="M40 78H160M44 108H156M44 138H156" stroke-width="1"/>
     <path d="M44 78V58L100 26L156 58V78" fill="${PAPER}"/><path d="M62 78V56L100 34L138 56V78Z" fill="${SUN}"/>
     <path d="M81 78V45M100 78V34M119 78V45M62 67h76M71 51l58 0" stroke-width="0.9"/>
     <g fill="#fff" stroke-width="1"><rect x="56" y="86" width="14" height="18"/><rect x="82" y="86" width="14" height="18"/><rect x="108" y="86" width="14" height="18"/><rect x="134" y="86" width="14" height="18"/><rect x="56" y="116" width="14" height="18"/><rect x="82" y="116" width="14" height="18"/><rect x="108" y="116" width="14" height="18"/><rect x="134" y="116" width="14" height="18"/></g>
     <path d="M92 165v-16a8 8 0 0 1 16 0v16" fill="${PAPER}" stroke-width="1"/><path d="M150 58v-16h8v22" fill="#fff" stroke-width="1"/>
     ${SOL()}${P(24, 165, 0.7)}`),
  t('verriere-3', 'verriere', 'ed36e377-d759-42fd-905e-8a4d69b9baea', 'Atelier et sa cour couverte sous verrière, à Montreuil',
    `<path d="M16 165V70H60V165M184 165V70H140V165" fill="#fff"/>
     <path d="M60 70L100 34L140 70" fill="${SUN}"/><path d="M60 70H140M70 61v9M80 52v18M90 43v27M100 34v36M110 43v27M120 52v18M130 61v9M60 70l40 -18l40 18" stroke-width="0.9"/>
     <g fill="${PAPER}" stroke-width="1"><rect x="24" y="82" width="26" height="24"/><rect x="150" y="82" width="26" height="24"/><rect x="24" y="122" width="26" height="24"/><rect x="150" y="122" width="26" height="24"/></g>
     <path d="M37 82v24M163 82v24M37 122v24M163 122v24" stroke-width="0.7"/>
     <path d="M60 165V70M140 165V70" /><path d="M76 165v-20h20v20M104 150h24v15" stroke-width="1"/><path d="M84 145v-6h6" stroke-width="0.9"/>
     ${A(118, 150, 7, 12)}${SOL()}${P(92, 165, 0.8)}`),

  // ——— Derniers étages
  t('zinc-1', 'zinc', '1680dda7-51e7-427b-8abc-e54cc3851564', 'Duplex au dernier étage et son toit-terrasse, à Neuilly-sur-Seine',
    `<path d="M26 165V84H174V165" fill="#fff"/><path d="M26 104h148M26 124h148M26 144h148" stroke-width="0.9"/>
     <rect x="26" y="84" width="148" height="20" fill="${SUN}"/><path d="M26 84H174M26 104H174"/>
     <rect x="70" y="58" width="50" height="26" fill="#fff"/><path d="M82 58v26M95 58v26M108 58v26" stroke-width="0.8"/><path d="M66 58h58"/>
     <path d="M26 84v-10h44M120 74h54v10M36 74v10M48 74v10M60 74v10M132 74v10M144 74v10M156 74v10M166 74v10" stroke-width="0.9"/>
     <path d="M146 74V52M134 54l12 -7l12 7Z" fill="${SUN}" stroke-width="1"/>
     <g stroke-width="1" fill="${PAPER}"><path d="M30 74c-2 -12 10 -12 8 0ZM50 74c-2 -9 9 -9 7 0Z"/></g>${P(136, 74, 0.5)}
     ${cH(26, 174, 40, '150 m²')}${SOL()}${P(190, 165, 0.6)}`),
  t('zinc-2', 'zinc', '96a9807e-6edd-420f-afc8-37bdd88c0113', 'Duplex sous les combles, vue sur le Panthéon, Paris',
    `<path d="M112 96h56v-10h-6v-6h-44v6h-6Z" stroke-width="0.9"/><path d="M118 80v-14h44v14M124 66v14M132 66v14M140 66v14M148 66v14M156 66v14" stroke-width="0.8"/>
     <path d="M120 66q20 -44 40 0" stroke-width="1"/><path d="M136 34v-8h8v8M140 26v-8" stroke-width="0.9"/>
     <path d="M10 165V112L34 96L58 112V165" fill="#fff"/><path d="M58 165V104l8 -18h52l8 18v61" fill="${PAPER}"/><path d="M126 165V118l20 -12l20 12v47" fill="#fff"/><path d="M166 165v-36h22v36" fill="#fff"/>
     <rect x="76" y="94" width="14" height="14" fill="${SUN}" stroke-width="1.1"/><rect x="98" y="94" width="14" height="14" fill="${SUN}" stroke-width="1.1"/>
     <path d="M70 86v-12h8v12M108 86v-16h6v16M30 100v-10h6v8" fill="#fff" stroke-width="1"/>
     <g stroke-width="0.6"><path d="M58 118h68M58 132h68M58 146h68M14 126h40M14 142h40M130 132h32M130 148h32"/></g>
     <path d="M112 100L138 78" stroke-dasharray="2 3" stroke-width="0.8"/>${SOL(6, 194)}`),
  t('zinc-3', 'zinc', 'f50f2dca-a8d5-4dfd-ac51-26bb6377ff05', 'Duplex avec véranda et terrasse, à Montmartre, Paris',
    `<path d="M24 165V96H176V165" fill="#fff"/><path d="M24 120h152M24 144h152" stroke-width="0.9"/>
     <path d="M24 96L34 70H96V96" fill="${PAPER}"/><path d="M46 70v-12h8v12M70 70v-16h6v16M56 58v-6M73 54v-6" stroke-width="1"/><rect x="50" y="78" width="14" height="14" fill="#fff" stroke-width="1"/>
     <path d="M96 96V64l22 -10v42" fill="${SUN}"/><path d="M103 96V61M110 96V58M96 75l22 -4M96 86l22 -2" stroke-width="0.8"/>
     <path d="M118 96v-10h58v10M128 86v10M138 86v10M148 86v10M158 86v10M168 86v10" stroke-width="0.9"/>
     <path d="M150 86V64M138 66l12 -7l12 7Z" fill="${SUN}" stroke-width="1"/>${P(132, 86, 0.5)}
     <g fill="${PAPER}" stroke-width="1"><rect x="36" y="126" width="14" height="14"/><rect x="66" y="126" width="14" height="14"/><rect x="96" y="126" width="14" height="14"/><rect x="126" y="126" width="14" height="14"/><rect x="152" y="126" width="14" height="14"/></g>
     ${cH(118, 176, 36, '24 m²')}${SOL()}`),
];

export const svgTirage = (x: Tirage) =>
  `<g fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${x.svg}</g>`;
