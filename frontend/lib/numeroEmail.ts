import type { LetterItem } from '../app/lettre/LetterView';
import { CHOIX, SITE, comptes, eur, liensDuNumero, type NumeroContent } from './numero';
import { NEWSLETTERS, themeDe } from './newsletters';

// Le mail d'un numéro de la newsletter de Loftissime : même contenu que la page, en tableaux et styles en ligne pour les messageries.
// {{TOKEN}} est remplacé à l'envoi par le jeton de chaque abonné (désinscription, réponse à la question).
// Une rubrique dont le contenu manque n'apparaît pas : rien n'est jamais envoyé entre crochets.
// Le dessin suit le site : fond gris très clair, encre presque noire, titres étroits et très gras en deux tons,
// angles droits, filets noirs, aplats sans ombre. Le jaune ne sert qu'aux actions et aux totaux.

const INK = '#1F1E1C';
const PAPIER = '#F4F2EE';
const FOND = '#E9E6E0';
const JAUNE = '#F6CF4E';
const GRIS = '#6F6C66';
// La police des titres du site (Archivo, étroite et très grasse) ; les messageries qui ne la chargent pas prennent une étroite ou un gras du système
const TITRE = "font-family:Archivo,'Arial Narrow','Helvetica Neue',Arial,sans-serif;font-weight:900;font-stretch:76%;letter-spacing:-0.3px;";
const SANS = "'DM Sans',Arial,Helvetica,sans-serif";
export const POLICES_MAIL = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=DM+Sans:opsz,wght@9..40,400..700&display=swap" rel="stylesheet">`;

const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const a = (s?: string | null) => !!s && !!s.trim();

export function numeroEmailHtml(numero: number, c: NumeroContent, items: { une: LetterItem | null; autres: LetterItem[] }): string {
  const { une, autres } = items;
  const k = comptes(c, une);
  const liens = liensDuNumero(c, une, autres);
  // dans le mail, chaque lien passe par le site, qui compte le clic par rubrique puis redirige
  const va = (cle: string) => `${SITE}/lettre/va?n=${numero}&k=${cle}`;
  const page = `${SITE}/lettre/numero-${numero}`;
  const nom = [c.surnom, c.surnom_italique].filter(a).join(' ');
  const theme = themeDe(c.theme).nom;

  // Un titre de rubrique : un filet noir, puis le titre en deux tons (la suite en gris)
  const titre = (t: string, i: string) =>
    `<tr><td style="padding:44px 24px 0;"><p style="margin:0;border-top:1px solid ${INK};padding-top:14px;${TITRE}font-size:30px;line-height:1.08;color:${INK};">${t} <span style="color:${GRIS};">${i}</span></p></td></tr>`;
  // Une carte : fond blanc, bord noir, angles droits
  const carte = (inner: string, fond = '#ffffff', couleur = INK) =>
    `<tr><td style="padding:18px 24px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${fond};border:2px solid ${INK};"><tr><td style="padding:24px 22px;color:${couleur};">${inner}</td></tr></table></td></tr>`;
  // Un compte : même carte, les lignes séparées par un filet noir
  const ticket = (inner: string) => carte(inner);
  // La barre de répartition : le prix en noir, les frais en jaune, les travaux en hachures
  const pct = (n: number | null, defaut: number) => (k.total && n ? Math.max(2, Math.round((n / k.total) * 100)) : defaut);
  const pPrix = pct(k.prix, 68);
  const pFrais = pct(k.notaire, 6);
  const barre = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 6px;border:1px solid ${INK};"><tr>
<td width="${pPrix}%" height="12" style="background:${INK};font-size:0;line-height:0;">&nbsp;</td>
<td width="${pFrais}%" height="12" style="background:${JAUNE};font-size:0;line-height:0;">&nbsp;</td>
<td height="12" background="${SITE}/lettre/hachures.png?v=3" style="background:#ffffff url(${SITE}/lettre/hachures.png?v=3);font-size:0;line-height:0;">&nbsp;</td>
</tr></table>`;
  const ligne = (label: string, note: string, montant: string) =>
    `<tr><td style="padding:12px 0;border-bottom:1px solid ${INK};font-family:${SANS};font-size:16px;color:${INK};">${label}${note ? `<br><span style="font-size:13px;color:${GRIS};">${note}</span>` : ''}</td><td align="right" valign="top" style="padding:12px 0;border-bottom:1px solid ${INK};${TITRE}font-weight:800;font-size:21px;color:${INK};white-space:nowrap;">${montant}</td></tr>`;
  const total = (label: string, montant: string) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;background:${JAUNE};"><tr><td style="padding:16px;font-family:${SANS};font-size:16px;font-weight:bold;color:${INK};">${label}</td><td align="right" style="padding:12px 16px;${TITRE}font-size:36px;line-height:1;color:${INK};white-space:nowrap;">${montant}</td></tr></table>`;
  const lien = (href: string, texte: string, couleur = INK) => `<a href="${esc(href)}" style="color:${couleur};text-decoration:underline;">${texte}</a>`;
  // Le bouton : un aplat jaune à angles droits, en gras
  const bouton = (href: string, texte: string) =>
    `<a href="${esc(href)}" style="display:inline-block;background:${JAUNE};padding:14px 24px;font-family:${SANS};font-size:16px;font-weight:bold;color:${INK};text-decoration:none;">${texte}</a>`;
  const texte = `font-family:${SANS};font-size:16px;line-height:1.6;color:${INK};`;

  const rows: string[] = [];

  // L'en-tête : le logo sur son filet épais, la matière du thème, puis le nom du thème en très grand
  rows.push(`<tr><td style="padding:20px 24px 14px;border-bottom:3px solid ${INK};"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td style="${TITRE}font-size:30px;line-height:1;color:${INK};">loftissime.</td>
<td align="right" style="font-family:${SANS};font-size:14px;font-weight:bold;color:${INK};">n°&nbsp;${numero}</td>
</tr></table></td></tr>
<tr><td style="font-size:0;line-height:0;"><img src="${SITE}/lettre/bande-${themeDe(c.theme).slug}.png" width="600" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr>
<tr><td style="padding:34px 24px 0;">
<p style="margin:0;${TITRE}font-size:68px;line-height:0.92;color:${INK};">${esc(theme)}</p>
<p style="margin:14px 0 0;font-family:${SANS};font-size:16px;line-height:1.5;font-weight:bold;color:${INK};">La newsletter de ceux qui aiment les biens atypiques.</p>
</td></tr>`);

  // 1. Le bien à la une
  rows.push(carte(`<p style="margin:0;font-family:${SANS};font-size:14px;color:${GRIS};">Le bien à la une, et ce qu’il coûte vraiment.</p>
<h1 style="margin:10px 0 0;${TITRE}font-size:44px;line-height:1;color:${INK};">${esc(c.surnom)}${a(c.surnom_italique) ? ` <span style="color:${GRIS};">${esc(c.surnom_italique)}</span>` : ''}</h1>
<p style="margin:16px 0 0;${texte}">${esc(c.chapo)}</p>
${k.prix != null ? `<p style="margin:16px 0 0;font-family:${SANS};font-size:14px;color:${GRIS};">Affiché <span style="background:${JAUNE};padding:3px 10px;${TITRE}font-size:26px;color:${INK};white-space:nowrap;">${eur(k.prix)}</span></p>` : ''}
${liens.video ? `<p style="margin:22px 0 0;"><a href="${va('video')}"><img src="${SITE}/lettre/video.png?v=3" width="504" alt="Voir la visite en vidéo" style="display:block;width:100%;max-width:504px;height:auto;border:0;"></a></p>` : ''}
${a(c.video_legende) ? `<p style="margin:10px 0 0;font-family:${SANS};font-size:14px;color:${GRIS};">${esc(c.video_legende)}</p>` : ''}
${liens.une ? `<p style="margin:20px 0 0;">${bouton(va('une'), une?.seller === 'particulier' ? 'Voir l’annonce du propriétaire' : 'Voir l’annonce')}</p>` : ''}`));

  // Aujourd'hui, demain
  if (a(c.aujourdhui) || a(c.demain) || a(c.croquis_url)) {
    rows.push(titre('Aujourd’hui,', 'demain.'));
    rows.push(`<tr><td style="padding:14px 24px 0;${texte}">
${a(c.aujourdhui) ? `<p style="margin:0;"><strong>Aujourd’hui.</strong> ${esc(c.aujourdhui)}</p>` : ''}
${a(c.croquis_url) ? `<p style="margin:14px 0 0;"><img src="${esc(c.croquis_url)}" width="552" alt="Le croquis de l’architecte" style="display:block;width:100%;max-width:552px;height:auto;border:2px solid ${INK};background:#ffffff;"></p>` : ''}
${a(c.demain) ? `<p style="margin:12px 0 0;"><strong>Demain.</strong> ${esc(c.demain)}</p>` : ''}
</td></tr>`);
  }

  // L'addition
  rows.push(titre('L’addition,', 'sans rien oublier.'));
  rows.push(ticket(`<p style="margin:0;${TITRE}font-size:26px;line-height:1.05;color:${INK};">${esc(nom || 'Le bien à la une')}</p>
<p style="margin:6px 0 8px;font-family:${SANS};font-size:14px;color:${GRIS};">Ce que coûte ce bien une fois habitable.</p>
${barre}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${k.prix != null ? ligne('Prix de vente affiché', une?.seller === 'particulier' ? 'Vendu en direct par son propriétaire' : 'Honoraires d’agence inclus', eur(k.prix)) : ''}
${k.notaire != null ? ligne('Frais de notaire', `Estimés, environ ${String(k.pct).replace('.', ',')} % dans l’ancien`, eur(k.notaire)) : ''}
${k.travaux != null ? ligne('Travaux', a(c.travaux_par) ? `Ordre de grandeur donné par ${esc(c.travaux_par)}` : 'Ordre de grandeur', eur(k.travaux)) : ''}
</table>
${k.total != null ? total('Le vrai prix', eur(k.total)) : ''}`));

  const profil: [string, string | undefined][] = [['Qui', c.profil_qui], ['Métier', c.profil_metier], ['Revenus', c.profil_revenus], ['Apport', c.profil_apport]];
  if (profil.some(([, v]) => a(v))) {
    // un petit personnage plutôt que quatre cases : seul, seule, à deux ou en famille, d'après la ligne « Qui »
    const qui = (c.profil_qui || '').toLowerCase();
    const figure = /enfant|famille|fils|fille|bébé/.test(qui) ? 'famille' : /couple|à deux|a deux|mari|épou|compagn|conjoint| et /.test(qui) ? 'couple' : /seule|\belle\b|madame|femme/.test(qui) ? 'seule' : 'seul';
    const suite = [c.profil_metier, c.profil_revenus, a(c.profil_apport) ? `${c.profil_apport} d’apport` : undefined].filter(a).map((v) => esc(v));
    rows.push(`<tr><td style="padding:34px 24px 0;${TITRE}font-size:24px;line-height:1.1;color:${INK};">Qui pourrait l’acheter&nbsp;? <span style="color:${GRIS};">On a imaginé quelqu’un.</span></td></tr>
<tr><td style="padding:14px 24px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td width="120" valign="bottom" style="padding:0 16px 0 0;"><img src="${SITE}/lettre/acheteur-${figure}.png?v=2" width="120" height="110" alt="" style="display:block;border:0;"></td>
<td valign="middle" style="font-family:${SANS};font-size:16px;line-height:1.5;color:${INK};">${a(c.profil_qui) ? `<strong style="font-size:19px;">${esc(c.profil_qui)}</strong><br>` : ''}${suite.join('<br>')}</td>
</tr></table></td></tr>`);
  }
  if (a(c.courtier_mots)) {
    rows.push(`<tr><td style="padding:14px 24px 0;${texte}"><strong>Ce que ${a(c.courtier_nom) ? esc(c.courtier_nom) : 'le courtier'} négocierait pour lui&nbsp;:</strong> ${esc(c.courtier_mots)}</td></tr>`);
  }
  if (k.mois != null) {
    rows.push(ticket(`<p style="margin:0;${TITRE}font-size:26px;line-height:1.05;color:${INK};">Par mois, tout compris</p>
<p style="margin:6px 0 8px;font-family:${SANS};font-size:14px;color:${GRIS};">Ce que cet acheteur paierait chaque mois pour y vivre.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${ligne('Mensualité du crédit', 'Travaux compris, calculée par le courtier', eur(c.mensualite))}
${c.charges != null ? ligne('Charges de copropriété', 'Données par l’annonce', eur(c.charges)) : ''}
${c.energie != null ? ligne('Énergie', 'D’après le diagnostic énergétique', eur(c.energie)) : ''}
${c.taxe != null ? ligne('Taxe foncière', 'Ramenée au mois', eur(c.taxe)) : ''}
</table>
${total('Total par mois', eur(k.mois))}
${a(c.credit_mentions) ? `<p style="margin:10px 0 0;font-family:${SANS};font-size:12px;line-height:1.5;color:${GRIS};">${esc(c.credit_mentions)}</p>` : ''}`));
  }

  // 2. Avant la promesse : un bloc sombre, c'est le passage à ne pas sauter
  if (a(c.vigilance_question)) {
    rows.push(titre('Avant la promesse,', 'un point de vigilance.'));
    rows.push(carte(`<p style="margin:0;${TITRE}font-size:26px;line-height:1.1;color:${PAPIER};">${esc(c.vigilance_question)}</p>
${a(c.vigilance_texte) ? `<p style="margin:12px 0 0;font-family:${SANS};font-size:16px;line-height:1.6;color:${PAPIER};">${esc(c.vigilance_texte)}</p>` : ''}
${liens.vigilance ? `<p style="margin:14px 0 0;font-family:${SANS};font-size:15px;font-weight:bold;">${lien(va('vigilance'), 'Lire l’article sur ce point', JAUNE)}</p>` : ''}`, INK, PAPIER));
  }

  // 3. Les autres biens : une liste, chaque bien entre deux filets
  if (autres.length) {
    rows.push(titre(autres.length === 3 ? 'Trois autres biens,' : autres.length === 2 ? 'Deux autres biens,' : 'Un autre bien,', autres.length === 1 ? 'sélectionné pour vous.' : 'sélectionnés pour vous.'));
    rows.push(`<tr><td style="padding:8px 24px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${autres
      .map(
        (b, i) => `<tr><td style="padding:14px 0;border-bottom:1px solid ${INK};font-family:${SANS};font-size:14px;line-height:1.5;color:${INK};"><span style="${TITRE}font-size:23px;line-height:1.1;">${esc(b.mesure)}${a(b.mesure_detail) ? ` <span style="color:${GRIS};">${esc(b.mesure_detail)}</span>` : ''}</span><br>${esc(b.lieu)}${a(b.surface) ? `<span style="color:${GRIS};">, ${esc(b.surface)}</span>` : ''}${liens[`autre${i + 1}`] ? `<br><strong>${lien(va(`autre${i + 1}`), 'Voir l’annonce')}</strong>` : ''}</td><td align="right" valign="top" style="padding:14px 0;border-bottom:1px solid ${INK};${TITRE}font-weight:800;font-size:21px;color:${INK};white-space:nowrap;">${eur(b.prix)}</td></tr>`,
      )
      .join('')}</table></td></tr>`);
  }

  // 4. La question : six cases à toucher, deux par ligne
  if (c.question_on !== false) {
    rows.push(titre('La question,', 'et vous, vous rêvez de quoi&nbsp;?'));
    const cell = ([code, t]: [string, string]) => `<td width="50%" align="center" style="background:#ffffff;border:2px solid ${INK};padding:0;"><a href="${SITE}/lettre/reponse?t={{TOKEN}}&amp;c=${code}" style="display:block;padding:14px 6px;font-family:${SANS};font-size:16px;font-weight:bold;color:${INK};text-decoration:none;">${t}</a></td>`;
    const paires = [0, 2, 4].map((i) => `<tr>${CHOIX.slice(i, i + 2).map(cell).join('')}</tr>`).join('');
    rows.push(`<tr><td style="padding:10px 16px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="8" style="border-collapse:separate;">${paires}</table>
<p style="margin:6px 8px 0;font-family:${SANS};font-size:14px;color:${GRIS};">Un clic suffit. Vos réponses décident des prochaines visites.</p></td></tr>`);
  }

  // Le mois prochain : la barre des douze matières, celle du prochain thème mise en avant
  const rang = NEWSLETTERS.findIndex((n) => n.slug === themeDe(c.theme).slug);
  const suivant = NEWSLETTERS[(rang + 1) % NEWSLETTERS.length];
  rows.push(titre('Et le mois prochain,', `le n°&nbsp;${suivant.mois}.`));
  rows.push(`<tr><td style="padding:16px 24px 0;">
<img src="${SITE}/lettre/barre-${suivant.slug}.png?v=3" width="552" alt="" style="display:block;width:100%;max-width:552px;height:auto;border:0;">
<p style="margin:18px 0 0;${TITRE}font-size:48px;line-height:0.95;color:${INK};">${esc(suivant.nom)}</p>
<p style="margin:10px 0 0;${texte}">${esc(suivant.sujet)}</p></td></tr>`);

  // Le bloc final
  rows.push(`<tr><td style="padding-top:48px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${INK};"><tr><td style="padding:36px 24px;">
<p style="margin:0;${TITRE}font-size:44px;line-height:1;color:${PAPIER};">loftissime.</p>
<p style="margin:12px 0 0;${TITRE}font-weight:800;font-size:21px;line-height:1.15;color:${PAPIER};">Acheter un bien <span style="color:#9D9A93;">atypique</span>, étape par étape</p>
<p style="margin:14px 0 0;font-family:${SANS};font-size:15px;line-height:1.5;color:#C8C5BE;">Douze numéros par an, un thème par mois.</p>
${a(c.collaborateurs) ? `<p style="margin:22px 0 0;font-family:${SANS};font-size:14px;line-height:1.6;color:#9D9A93;">Ont collaboré à ce numéro : ${esc(c.collaborateurs)}</p>` : ''}
<p style="margin:20px 0 0;font-family:${SANS};font-size:15px;line-height:2;">${lien(`mailto:?subject=${encodeURIComponent(`Loftissime, ${theme} n° ${numero}`)}&body=${encodeURIComponent(page)}`, 'Faire suivre à quelqu’un qui cherche', PAPIER)}<br>${lien(`${SITE}/lettre/va?n=${numero}&k=site`, 'Lire ce numéro sur le site', PAPIER)}</p>
<p style="margin:24px 0 0;border-top:1px solid #4A4843;padding-top:16px;font-family:${SANS};font-size:12px;line-height:1.6;color:#9D9A93;">Chaque bien est vendu en direct par son propriétaire ou par l’intermédiaire d’une agence. Les chiffres de travaux et de financement sont des ordres de grandeur donnés par ceux qui les signent. Loftissime n’est pas une agence et n’intervient pas dans la vente.<br>Vous recevez ce mail parce que vous êtes abonné à la newsletter de Loftissime. ${lien(`${SITE}/lettre/stop?t={{TOKEN}}`, 'Se désinscrire', '#9D9A93')}</p>
</td></tr></table></td></tr>`);

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(theme)} n° ${numero}</title>${POLICES_MAIL}</head>
<body style="margin:0;padding:0;background:${FOND};">
<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:${FOND};">${esc(c.chapo)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${FOND};"><tr><td align="center" style="padding:24px 0;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${PAPIER};">
${rows.join('\n')}
</table></td></tr></table></body></html>`;
}
