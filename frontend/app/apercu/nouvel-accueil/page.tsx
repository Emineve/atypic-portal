import Link from 'next/link';
import SiteHeader from '../../SiteHeader';
import { NEWSLETTERS } from '../../../lib/newsletters';
import { sujetCourt } from '../../../lib/themeArticles';
import { peauDe, photoAccueilDe, slugDuMoment } from '../../../lib/peaux';
import Ouverture from '../../lettre/Ouverture';

// Page de travail, cachée : le nouvel accueil, qui fond l'offre aux acheteurs et l'accueil actuel (demande d'Evrard, 3 décembre 2026).
// De haut en bas : la promesse sur la photo du thème et un seul bouton vers la page de démarrage (/apercu/demarrer), les trois rendez-vous (un panneau chacun), la masterclass et ses sept leçons
// à déplier, puis les douze thèmes comme sur l'accueil actuel. La suite de l'accueil actuel (annonces du moment, questions) viendrait dessous, inchangée.
// Maquette seulement : le vocal WhatsApp, la sélection sur mesure, les échanges avec les partenaires et la masterclass n'existent pas encore.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Aperçu : le nouvel accueil · loftissime.',
  robots: { index: false, follow: false },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const LARGEUR = 'mx-auto max-w-6xl';

const ENCRE = '#1f1e1c';
const PAPIER = '#f4f2ee';
const BETON = '#c8c5be';
const JAUNE = '#F6CF4E';

// Les trois rendez-vous, dans l'ordre d'un achat. Chaque panneau a son fond, pour qu'on les distingue d'un coup d'œil.
const RENDEZ_VOUS: {
  ancre: string; verbe: string; situation: string; recu: string;
  bouton: string; href: string; etapes: [string, string][];
  fond: string; texte: string; doux: string;
}[] = [
  {
    ancre: 'trouver',
    verbe: 'Trouver',
    situation: 'Vous rêvez d’un loft ou d’un ancien atelier d’artiste, sans savoir par où commencer.',
    recu: 'Racontez-nous le bien que vous cherchez. Nous vous envoyons une sélection, dès qu’un bien lui ressemble.',
    bouton: 'Décrire ma recherche',
    href: '/annonces',
    etapes: [
      ['Vous décrivez', 'Avec vos mots : le lieu, le budget, ce qui vous fait envie.'],
      ['Vous confirmez', 'Nous vous renvoyons votre recherche mise au propre. Vous corrigez si besoin.'],
      ['Vous recevez', 'Votre sélection arrive par e-mail, ou par WhatsApp pour plus de réactivité, dès qu’un bien correspond.'],
    ],
    fond: PAPIER, texte: ENCRE, doux: '#4a4843',
  },
  {
    ancre: 'se-projeter',
    verbe: 'Se projeter',
    situation: 'Vous avez repéré un bien atypique, le projet, le budget et la durée des travaux restent flous.',
    recu: 'Un architecte d’intérieur vous aide à imaginer le bien. Un entrepreneur vous donne ensuite un ordre de prix et une durée de travaux.',
    bouton: 'Découvrir nos architectes',
    href: '',
    etapes: [
      ['Vous choisissez', 'Un architecte d’intérieur parmi ceux que nous vous présentons.'],
      ['Vous partagez votre projet', 'L’annonce, le plan, vos photos, et ce que vous aimeriez faire du bien.'],
      ['Vous y voyez clair', 'Une idée du projet, puis un ordre de prix et une durée de travaux.'],
    ],
    fond: BETON, texte: ENCRE, doux: '#3a3834',
  },
  {
    ancre: 'offre',
    verbe: 'Faire une offre',
    situation: 'Vous souhaitez vous positionner sur un bien atypique, et vous vous demandez quoi vérifier avant d’aller plus loin.',
    recu: 'Un notaire fait le tour des points de vigilance avec vous, avant de formuler votre offre.',
    bouton: 'Poser ma question',
    href: '',
    etapes: [
      ['Vous envoyez', 'Votre question, et les documents que vous avez déjà : règlement de copropriété, diagnostics, procès-verbaux.'],
      ['Le notaire vous rappelle', 'Il fait le point avec vous sur ce bien.'],
      ['Vous savez quoi vérifier', 'Les points à faire confirmer et les pièces à demander au vendeur, avant de signer.'],
    ],
    fond: ENCRE, texte: PAPIER, doux: BETON,
  },
];

// Les sept leçons de la masterclass, dans l'ordre d'un achat
const LECONS: [string, string][] = [
  ['Savoir ce que vous cherchez', 'Les bonnes questions à vous poser avant de commencer.'],
  ['Trouver les biens', 'Comment être informé le premier des biens atypiques qui arrivent à la vente.'],
  ['Visiter', 'Ce qu’on regarde, et les questions à poser sur place.'],
  ['Chiffrer les travaux', 'Du premier devis au budget complet.'],
  ['Financer', 'Comment présenter à la banque un bien qui ne rentre pas dans les cases.'],
  ['Préparer votre offre', 'Les points à faire confirmer par le notaire, et ce qui fait qu’une offre est prise au sérieux.'],
  ['Faire une offre et signer', 'De l’offre écrite à l’acte, étape par étape.'],
];

const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

export default function ApercuNouvelAccueil() {
  const slug = slugDuMoment();
  const peau = peauDe(slug);
  return (
    <div className="min-h-screen overflow-x-clip font-sans" style={{ backgroundColor: PAPIER, color: ENCRE }}>
      <SiteHeader apparait />

      {/* la promesse sur la photo du thème, puis le sommaire des trois rendez-vous : trois liens qui descendent au bon panneau */}
      <Ouverture peau={peau} photo={photoAccueilDe(slug)}>
        <h1 className="max-w-5xl text-[3.1rem] leading-[0.92] md:text-[5rem] lg:text-[6.5rem]" style={TITRE}>Vous souhaitez acheter un bien atypique ?</h1>
        <p className="mt-6 max-w-3xl text-2xl font-semibold leading-tight md:mt-8 md:text-3xl">Nous vous accompagnons pour trouver le bien, l’imaginer, chiffrer les travaux et signer. Nous sommes à vos côtés à chaque étape, avec nos experts.</p>
        <div className="mt-9 md:mt-11">
          <Link href="/apercu/demarrer" className="inline-block bg-[#F6CF4E] px-8 py-5 text-xl font-extrabold text-[#1f1e1c] md:text-2xl [@media(hover:hover)]:hover:bg-[#ffdf6b]">Commencer gratuitement</Link>
          <ul className="mt-4 flex flex-wrap gap-2 text-[15px] font-semibold">
            <li className="flex items-center gap-2 border border-current px-2.5 py-1">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2.5" y="5" width="19" height="14" /><path d="M2.5 10h19" /></svg>
              Sans frais
            </li>
            <li className="flex items-center gap-2 border border-current px-2.5 py-1">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.200-8-4.500-8-9V6l8-3z" /></svg>
              Sans engagement
            </li>
          </ul>
        </div>
      </Ouverture>

      {/* là où nous accompagnons : le titre, puis le sommaire des trois rendez-vous, trois liens qui descendent au bon panneau */}
      <section className="px-6 pb-10 pt-14 md:pb-14 md:pt-20">
        <div className={LARGEUR}>
          <h2 className="text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>Là où nous vous accompagnons</h2>
          <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">À chaque moment de votre achat.</p>
        </div>
      </section>

      {/* un panneau par rendez-vous : à gauche le moment de l'acheteur, à droite ce qu'il reçoit et le geste à faire */}
      {RENDEZ_VOUS.map((r, i) => (
        <section key={r.ancre} id={r.ancre} className="scroll-mt-20 px-6 py-14 md:py-20" aria-labelledby={`rdv-${i + 1}`} style={{ backgroundColor: r.fond, color: r.texte }}>
          <div className={`${LARGEUR} grid gap-x-16 gap-y-8 md:grid-cols-[1fr_1fr]`}>
            <div>
              <h2 id={`rdv-${i + 1}`} className="text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>
                <span>{r.verbe}</span>
              </h2>
              <p className="mt-5 text-[1.5rem] leading-[1.14] md:mt-7 md:text-[1.9rem]" style={GRAS}>{r.situation}</p>
            </div>
            <div className="md:pt-3">
              <p className="text-xl leading-snug md:text-[1.45rem]">{r.recu}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                {/* sans page à ouvrir pour l'instant, le bouton est affiché en dur, non cliquable (demande d'Evrard) */}
                {r.href ? (
                  <Link href={r.href} className="px-6 py-4 text-lg font-extrabold md:text-xl" style={{ backgroundColor: ENCRE, color: PAPIER }}>
                    {r.bouton}
                  </Link>
                ) : (
                  <span className="px-6 py-4 text-lg font-extrabold md:text-xl" style={i === 2 ? { backgroundColor: JAUNE, color: ENCRE } : { backgroundColor: ENCRE, color: PAPIER }}>
                    {r.bouton}
                  </span>
                )}
              </div>
              <details className="group mt-8 border-t-2" style={{ borderColor: r.texte }}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  <span>Comment ça se passe</span>
                  <span aria-hidden="true" className="text-2xl leading-none group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-2xl leading-none group-open:inline">−</span>
                </summary>
                <ol className="pb-2">
                  {r.etapes.map(([nom, texte], n) => (
                    <li key={nom} className="grid grid-cols-[1.6rem_1fr] gap-x-2 border-t py-3 text-lg leading-snug" style={{ borderColor: r.doux }}>
                      <span className="font-bold">{n + 1}</span>
                      <span><span className="font-bold">{nom}.</span> <span style={{ color: r.doux }}>{texte}</span></span>
                    </li>
                  ))}
                </ol>
              </details>
            </div>
          </div>
        </section>
      ))}

      {/* la masterclass : pour ceux qui veulent avoir tout de suite les bons réflexes ; les sept leçons sont visibles, numérotées parce qu'elles se suivent */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="masterclass" style={{ backgroundColor: JAUNE, color: ENCRE }}>
        <div className={`${LARGEUR} grid gap-x-16 gap-y-10 md:grid-cols-[1fr_1fr]`}>
          <div>
            <h2 id="masterclass" className="text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>La masterclass</h2>
            <p className="mt-5 text-[1.5rem] leading-[1.14] md:mt-7 md:text-[1.9rem]" style={GRAS}>Prenez tout de suite les bons réflexes.</p>
            <p className="mt-4 max-w-xl text-xl leading-snug md:text-[1.45rem]">Sept leçons par e-mail, pour acheter un bien atypique en sachant quoi regarder, quoi demander et quoi vérifier.</p>
            <div className="mt-8">
              <Link href="/recevoir" className="inline-block bg-[#1f1e1c] px-6 py-4 text-lg font-extrabold text-[#F4F2EE] md:text-xl">Participer à la masterclass</Link>
            </div>
          </div>
          <ol className="border-t-[3px] border-[#1f1e1c]">
            {LECONS.map(([nom, texte], n) => (
              <li key={nom} className="grid grid-cols-[2rem_1fr] gap-x-2 border-b border-[#1f1e1c]/40 py-3.5">
                <span className="text-[1.5rem] leading-none" style={GRAS}>{n + 1}</span>
                <span>
                  <span className="block text-[1.35rem] leading-tight" style={GRAS}>{nom}</span>
                  <span className="mt-1 block text-lg leading-snug">{texte}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* la newsletter : une phrase, un bouton, et le calendrier des douze thèmes à déplier (sans pastilles de couleur, demande d'Evrard) */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="newsletter">
        <div className={`${LARGEUR} grid gap-x-16 gap-y-8 md:grid-cols-[1fr_1fr]`}>
          <div>
            <h2 id="newsletter" className="text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>La newsletter</h2>
            <p className="mt-5 text-[1.5rem] leading-[1.14] md:mt-7 md:text-[1.9rem]" style={GRAS}>Chaque mois, un thème et un bien visité avec nos experts.</p>
          </div>
          <div className="md:pt-3">
            <p className="text-xl leading-snug md:text-[1.45rem]">Premier numéro en janvier, sur les biens à rénover.</p>
            <div className="mt-7">
              <Link href="/recevoir" className="inline-block bg-[#1f1e1c] px-6 py-4 text-lg font-extrabold text-[#F4F2EE] md:text-xl">Recevoir la newsletter</Link>
            </div>
            <details className="group mt-8 border-t-2 border-[#1f1e1c]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                <span>Voir le calendrier</span>
                <span aria-hidden="true" className="text-2xl leading-none group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-2xl leading-none group-open:inline">−</span>
              </summary>
              <ol className="pb-2">
                {NEWSLETTERS.map((n) => (
                  <li key={n.slug} className="border-t border-[#c8c5be]">
                    <Link href={`/theme/${n.slug}`} className="group/l grid grid-cols-[7rem_1fr] gap-x-2 py-3 text-lg leading-snug">
                      <span className="text-[#4a4843]">{MOIS[n.mois - 1]}</span>
                      <span className="font-bold underline-offset-4 [@media(hover:hover)]:group-hover/l:underline">{sujetCourt(n.slug)}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
