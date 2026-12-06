import Link from 'next/link';
import { getToutesAnnonces } from '../../lib/toutesAnnonces';
import { jourEnClair } from '../../lib/themeAnnonces';
import SiteHeader from '../SiteHeader';
import { NEWSLETTERS } from '../../lib/newsletters';
import { sujetCourt } from '../../lib/themeArticles';
import { PHOTOS_ACCUEIL, peauDe, slugDuMoment } from '../../lib/peaux';
import { prixCourt, type AnnonceReperee } from '../../lib/themeAnnonces';
import Ouverture from './Ouverture';
import Recherche from './Recherche';
import Mesure from './Mesure';
import Croquis, { type CroquisKind } from '../experts/Croquis';
import { getAvisPublics } from '../../lib/avis';
import { Carte, Synthese } from '../avis/Liste';

// L'accueil du site (en ligne depuis le 4 décembre 2026, à la demande d'Evrard ; il remplace l'accueil de la lettre, LetterHome).
// Repensé le 4 décembre 2026 sur les demandes d'Evrard pour que la proposition
// de valeur soit évidente. De haut en bas :
// 1. la promesse sur la photo du thème, et la recherche à écrire ou à dicter (avec des exemples) : c'est le geste principal ;
// 2. « Nous savons à quel point il est parfois difficile » : chaque difficulté d'un acheteur, et l'expert qui y répond,
//    que l'on peut solliciter à tout moment ;
// 3. trois biens mis en avant depuis le back-office, présentés par leur accroche, et un lien vers toutes les annonces ;
// 4. la masterclass, la newsletter et son calendrier, puis les questions fréquentes, réécrites.
// Loftissime n'est plus présenté comme un média. Pas de mention « gratuit » dans les panneaux, pas de bouton « Commencer gratuitement » ; seule la phrase sous le parcours dit que les experts répondent gratuitement (texte d'Evrard, 4 décembre 2026).
// Ce qui reste à construire : l'envoi des sélections (à la main au début), le numéro WhatsApp, la masterclass, les accords des partenaires.
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 500, letterSpacing: '-0.01em' };
const LARGEUR = 'mx-auto max-w-6xl';
// des titres de section plus petits et moins serrés qu'ailleurs sur le site : Evrard trouvait la page dure (4 décembre 2026)
const H2 = 'text-[1.76rem] leading-[1.06] md:text-[2.4rem] lg:text-[2.72rem]';

const ENCRE = '#1f1e1c';
const JAUNE = '#F6CF4E';

const CONTACT = 'mailto:contact@loftissime.fr';

// Ce qui est difficile pour un acheteur, et qui y répond. Le texte de gauche est celui d'Evrard ; à droite, l'apport de chacun.
// Le parcours d'un achat atypique : cinq étapes, et l'expert de chacune. Une ligne suffit par étape.
// Quand le visiteur a envoyé sa recherche (attribut posé sur <html> par le bloc Recherche), l'étape 1 se grise
const FAITE = "[html[data-recherche=faite]_&]:pointer-events-none [html[data-recherche=faite]_&]:opacity-40";

// Le parcours (retravaillé le 6 décembre 2026, demande d'Evrard) : l'expert est mis en avant, par son dessin et son nom en grand ;
// plus de lien « Voir » : toute la colonne mène à la page de l'expert.
const PARCOURS: { quoi: string; qui: string; apport: string; href: string; croquis?: CroquisKind }[] = [
  { quoi: 'de trouver un bien qui vous correspond', qui: 'Loftissime', apport: 'Vous décrivez votre recherche, nous vous envoyons les biens qui correspondent.', href: '#recherche' },
  { quoi: 'de vous y projeter, d’imaginer ce qu’il peut devenir', qui: 'L’architecte d’intérieur', apport: 'Il vous aide à voir ce que le bien peut devenir.', href: '/experts/architecte', croquis: 'architecte' },
  { quoi: 'de chiffrer les travaux', qui: 'L’entrepreneur', apport: 'Un ordre de prix et une durée de travaux.', href: '/experts/entrepreneur', croquis: 'entrepreneur' },
  { quoi: 'de savoir comment le financer', qui: 'Le courtier', apport: 'Ce qu’une banque peut vous prêter, travaux compris.', href: '/experts/courtier', croquis: 'courtier' },
  { quoi: 'de lever les incertitudes avant de vous engager', qui: 'Le notaire', apport: 'Le tour des points de vigilance, avant votre offre.', href: '/experts/notaire', croquis: 'notaire' },
];

// Les questions fréquentes, réécrites pour le nouveau positionnement
const LIEN_FAQ = 'underline decoration-1 underline-offset-4 [@media(hover:hover)]:hover:text-[#1f1e1c]';
const QUESTIONS: [string, React.ReactNode][] = [
  ['Qu’est-ce que Loftissime ?', 'Loftissime accompagne ceux qui veulent acheter un bien atypique : un loft, un ancien atelier, une péniche, un bien à rénover. Nous vous aidons à le trouver, à l’imaginer, à chiffrer les travaux, à le financer et à lever les incertitudes avant de vous engager.'],
  ['Comment ça marche ?', 'Vous décrivez le bien que vous cherchez, par écrit ou à la voix. Nous vous envoyons les biens qui lui ressemblent. Et à tout moment, vous pouvez solliciter l’un de nos experts.'],
  ['Qui sont les experts ?', 'Un réseau d’architectes d’intérieur, d’entrepreneurs du bâtiment, de courtiers en crédit et de notaires, triés sur le volet. Tous connaissent l’immobilier atypique : ses volumes, ses contraintes, ses règles.'],
  ['D’où viennent les annonces ?', 'Nous suivons chaque jour les sites de dizaines d’agences, pour ne passer à côté d’aucun bien atypique à vendre. Nos relations avec elles nous permettent en outre de vous proposer des biens en avant-première.'],
  ['Est-ce que Loftissime vend les biens ?', 'Non. Loftissime n’est pas une agence. Les biens présentés sont vendus, pour l’essentiel, par l’intermédiaire d’une agence, et parfois en direct par leur propriétaire.'],
  ['Est-ce payant ?', 'Non. Loftissime est rémunéré par ses partenaires, pas par vous.'],
  ['Où cherchez-vous des biens ?', 'Partout en France. Une grande partie des biens se trouve aujourd’hui à Paris et en Île-de-France, et la sélection s’élargit chaque semaine.'],
  ['Je n’ai pas encore de projet précis, est-ce trop tôt ?', 'Non. Décrivez ce qui vous attire, même en quelques mots : les biens que nous vous envoyons vous aident à préciser votre recherche. Et la masterclass est faite pour prendre les bons réflexes avant de commencer.'],
  ['Qu’est-ce que la masterclass ?', 'Sept thèmes abordés par nos experts, dans l’ordre d’un achat : savoir ce que vous cherchez, trouver les biens, visiter, chiffrer les travaux, financer, vérifier avant de faire une offre, puis signer. Elle est en préparation : inscrivez-vous pour être prévenu de sa sortie.'],
  ['Puis-je solliciter un expert si j’ai trouvé mon bien ailleurs ?', <>Oui. Que vous ayez trouvé votre bien ici ou ailleurs, vous pouvez solliciter un architecte d’intérieur, un entrepreneur, un courtier ou un notaire du réseau. <Link href="/contact" className={LIEN_FAQ}>Écrivez-nous</Link>.</>],
  ['Je vends un bien atypique, pouvez-vous m’aider ?', <>Loftissime s’adresse aux acheteurs et ne vend pas de biens. Pour vendre, consultez <Link href="/agences" className={LIEN_FAQ}>la liste des agences spécialisées, région par région</Link>.</>],
  ['Que faites-vous de mon adresse e-mail ?', 'Elle sert à vous envoyer les biens qui correspondent à votre recherche et, si vous le souhaitez, la newsletter. Elle n’est ni vendue ni transmise sans votre accord, et vous pouvez tout arrêter en un clic.'],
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

// accroche : la mesure qui présente le bien (« 6 m ») ; accrocheDetail : son complément (« sous plafond ») ; croquis : le dessin qui l'illustre
type AnnonceUne = AnnonceReperee & { theme: string; accroche?: string | null; accrocheDetail?: string | null; croquis?: string | null; croquisValeur?: number | null; croquisNote?: string | null };

// Trois biens pour l'accueil : ceux mis en avant depuis le back-office, tirés au hasard à chaque visite ; si la base ne répond pas, le bloc disparaît
async function getAnnoncesUne(): Promise<AnnonceUne[]> {
  try {
    const { getSupabase } = await import('../../lib/supabase');
    const { data } = await getSupabase().rpc('theme_listings_une_public');
    return Array.isArray(data)
      ? (data as AnnonceUne[]).filter((a) => a && typeof a.url === 'string' && a.url.startsWith('https://')).map((a) => ({ ...a, prix: prixCourt(a.prix) }))
      : [];
  } catch {
    return [];
  }
}

// La photo d'ouverture ne dépend plus du thème du mois : c'est celle de l'accueil (lib/peaux.ts, préparée en AVIF avant chaque build)
const PHOTO_ACCUEIL = PHOTOS_ACCUEIL['accueil'];
// La photo de l'aperçu « aéré » : un loft clair, grandes fenêtres d'atelier et parquet (Christian Lendl / Unsplash). Choisie le 5 décembre 2026
// parce que la photo de l'accueil, plus sombre, pèse sous le carton blanc. Recadrée le 6 décembre (demande d'Evrard) pour sortir du champ
// le château d'eau sur un toit, qui faisait penser à New York. À valider par Evrard.
const PHOTO_AERE = { src: 'https://images.unsplash.com/photo-1664261421791-c25c5760f577?w=1920&h=1080&fit=crop&crop=focalpoint&fp-x=0.75&fp-y=0.62&fp-z=1.7&q=70&auto=format', alt: 'Un loft clair : canapé sous de grandes fenêtres d’atelier, parquet et murs de brique peints' };

// « aere » : l'habillage d'essai de la page /apercu/aere (titres fins, fond blanc, plus d'espace), sans toucher au contenu
export default async function Accueil({ searchParams, aere }: { searchParams?: { photo?: string }; aere?: boolean }) {
  const slug = slugDuMoment();
  // pour essayer une autre photo d'ouverture : ?photo=photo-… (l'identifiant Unsplash, tel qu'affiché sur /apercu/photos)
  const essai = typeof searchParams?.photo === 'string' && /^photo-[0-9a-z-]{8,40}$/i.test(searchParams.photo)
    ? { src: `https://images.unsplash.com/${searchParams.photo}?w=2400&q=80&auto=format&fit=crop`, alt: '' }
    : undefined;
  const peau = peauDe(slug);
  const une = await getAnnoncesUne();
  // les avis ne paraissent sur l'accueil que si Evrard l'a décidé dans le back-office, et s'il y en a au moins un en ligne
  const avis = await getAvisPublics();
  // la date de la dernière annonce entrée sur le site, comme sur la page des annonces
  const maj = jourEnClair((await getToutesAnnonces()).map((a) => a.maj || '').sort().pop());
  return (
    <div className={`accueil min-h-screen overflow-x-clip font-sans ${aere ? 'aere' : ''}`} style={{ backgroundColor: '#f4f2ee', color: ENCRE }}>
      <SiteHeader apparait />
      {/* le filtre qui donne aux croquis des vignettes leur trait à main levée */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="main-levee" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="bruit" />
          <feDisplacementMap in="SourceGraphic" in2="bruit" scale="3.4" />
        </filter>
      </svg>

      {/* la promesse, puis le geste principal : décrire sa recherche, au clavier ou à la voix */}
      <Ouverture peau={peau} photo={essai || PHOTO_ACCUEIL} photoClaire={essai ? undefined : PHOTO_AERE} voile="bg-gradient-to-r from-black/70 via-black/50 to-black/35 md:to-black/15">
        <h1 className="max-w-5xl text-[2.48rem] leading-[1.06] md:text-[4rem] lg:text-[5.2rem]" style={TITRE}>Acheter un bien atypique, simplement.</h1>
        <p className="mt-6 max-w-3xl text-2xl font-semibold leading-tight md:mt-8 md:text-3xl">Décrivez le bien dont vous rêvez, nos experts vous accompagnent étape par étape.</p>
        <div className="mt-8 max-w-2xl md:mt-10">
          <Recherche repli />
        </div>
      </Ouverture>

      {/* la proposition de valeur, en un coup d'œil : cinq étapes, un expert à chacune (demande d'Evrard, 4 décembre 2026 :
          le parcours des pages partenaires remplace le texte à lire). Chaque case mène à la page de l'expert. */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="parcours" style={{ backgroundColor: '#ffffff', color: ENCRE }}>
        <div className={LARGEUR}>
          {/* la phrase d'Evrard ouvre la section, et chaque case la termine : la difficulté, puis l'expert qui y répond */}
          <h2 id="parcours" className={`${H2} max-w-5xl scroll-mt-28`} style={TITRE}>Vous accompagner, parce que nous savons qu’il est parfois difficile…</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-12 md:grid-cols-5">
            {PARCOURS.map((e, i) => (
              <li key={e.quoi} className={`border-t border-[#1f1e1c]/40 ${i === 0 ? FAITE : ''}`}>
                <a href={e.href} className="group flex h-full flex-col pt-4">
                  {/* la difficulté termine la phrase du titre, en petit ; puis l'expert qui y répond, en grand */}
                  <span className="text-lg leading-snug text-[#4a4843] md:min-h-[5.2rem]">…{e.quoi}</span>
                  <span
                    className="mt-3 flex aspect-[200/190] items-center justify-center overflow-hidden"
                    style={e.croquis ? undefined : { backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 11px, rgba(31,30,28,0.07) 11px 12px), repeating-linear-gradient(90deg, transparent 0 11px, rgba(31,30,28,0.07) 11px 12px)' }}
                  >
                    {e.croquis ? (
                      <Croquis kind={e.croquis} className="block w-full" />
                    ) : (
                      <span className="block h-[80%]" style={{ filter: 'url(#main-levee)' }}>
                        <Mesure kind="maison" className="block h-full w-auto" />
                      </span>
                    )}
                  </span>
                  <span className="mt-4 text-[1.7rem] font-medium leading-[1.05] tracking-[-0.02em] underline-offset-4 md:text-[1.6rem] lg:text-[1.9rem] [@media(hover:hover)]:group-hover:underline">{e.qui}</span>
                  <span className="mt-2 text-base leading-snug text-[#4a4843]">{e.apport}</span>
                  {i === 0 && (
                    <span className="mt-3 hidden items-center gap-2 text-base font-semibold [html[data-recherche=faite]_&]:flex">
                      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3.2 3.2L13 5" /></svg>
                      Recherche envoyée
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-lg leading-snug text-[#4a4843] md:text-xl">D’un bout à l’autre, ou seulement à l’étape où vous en avez besoin. Nos experts, triés sur le volet, répondent gratuitement à vos questions. <a href="/contact" className="font-semibold text-[#1f1e1c] underline decoration-2 underline-offset-4 [@media(hover:hover)]:hover:decoration-[#F6CF4E]">Contactez nos experts.</a></p>
        </div>
      </section>

      {/* trois biens mis en avant depuis le back-office, présentés par leur accroche */}
      {une.length > 0 && (
        <section className="px-6 py-14 md:py-20" aria-labelledby="a-vendre">
          <div className={LARGEUR}>
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
              <div className="min-w-0 flex-[1_1_30rem]">
                <h2 id="a-vendre" className={`${H2} scroll-mt-28`} style={TITRE}>Biens coup de cœur</h2>
                <p className="mt-2 max-w-2xl text-base text-[#4a4843]">{maj ? `Mis à jour le ${maj}.` : 'Trois biens atypiques, parmi ceux que nous suivons.'}</p>
              </div>
              <Link href="/annonces" className="inline-flex min-h-11 items-center text-base font-medium text-[#1f1e1c] underline decoration-1 underline-offset-4 [@media(hover:hover)]:hover:text-[#4a4843]">Voir toutes les annonces</Link>
            </div>
            {/* les vignettes au croquis de l'ancienne lettre (choix d'Evrard) : le dessin sur papier quadrillé, la mesure en titre, puis le lieu et le prix */}
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {une.map((a) => (
                <li key={a.url} className="flex">
                  <a href={a.url} target="_blank" rel="noopener noreferrer nofollow" className="group flex w-full flex-col border border-[#1f1e1c]/30 bg-white">
                    <span
                      className="flex aspect-[3/2] items-center justify-center border-b border-[#1f1e1c]/30 bg-white"
                      style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 23px, rgba(31,30,28,0.07) 23px 24px), repeating-linear-gradient(90deg, transparent 0 23px, rgba(31,30,28,0.07) 23px 24px)' }}
                    >
                      {a.croquis && a.croquis !== 'aucun' ? (
                        <span className="block h-[82%]" style={{ filter: 'url(#main-levee)' }}>
                          <Mesure kind={a.croquis} valeur={a.croquisValeur} note={a.croquisNote} className="block h-full w-auto" />
                        </span>
                      ) : (
                        <span className="block h-[82%] opacity-60" style={{ filter: 'url(#main-levee)' }}>
                          <Mesure kind="vue" className="block h-full w-auto" />
                        </span>
                      )}
                    </span>
                    <span className="flex flex-1 flex-col p-5">
                      {/* sans accroche rédigée, le descriptif tient en trois lignes au plus, dans un corps plus petit */}
                      <span className={a.accroche ? 'text-[1.9rem] leading-[1.05]' : 'line-clamp-3 text-[1.3rem] leading-tight'} style={GRAS}>{a.accroche || a.type}</span>
                      {a.accrocheDetail && <span className="mt-0.5 text-xl leading-tight text-[#4a4843]">{a.accrocheDetail}</span>}
                      <span className="mt-3 text-base text-[#4a4843]">{[a.lieu, a.surface].filter(Boolean).join(', ')}</span>
                      {a.agence && a.agence.trim().toLowerCase() !== 'particulier' && <span className="text-base text-[#4a4843]">Chez {a.agence}</span>}
                      {/* le prix à gauche, la sortie vers le site de l'agence à droite */}
                      <span className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pt-5">
                        <span className="text-[1.5rem] leading-none" style={{ ...GRAS, wordSpacing: '0.12em' }}>{a.prix || 'Prix sur demande'}</span>
                        <span className="inline-flex items-center gap-1.5 text-base font-semibold underline decoration-1 underline-offset-4 [@media(hover:hover)]:group-hover:decoration-2">
                          Voir l’annonce
                          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12L12 4M6 4h6v6" /></svg>
                        </span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* la masterclass : pour ceux qui veulent avoir tout de suite les bons réflexes ; les sept leçons sont visibles, numérotées parce qu'elles se suivent */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="masterclass" style={{ backgroundColor: JAUNE, color: ENCRE }}>
        <div className={`${LARGEUR} grid gap-x-16 gap-y-10 md:grid-cols-[1fr_1fr]`}>
          <div>
            <h2 id="masterclass" className={H2} style={TITRE}>La masterclass</h2>
            <p className="mt-5 text-[1.5rem] leading-[1.14] md:mt-7 md:text-[1.9rem]" style={GRAS}>Prenez tout de suite les bons réflexes.</p>
            <p className="mt-4 max-w-xl text-xl leading-snug md:text-[1.45rem]">Sept thèmes abordés par nos experts, pour que l’immobilier atypique n’ait plus de secret pour vous.</p>
            <div className="mt-8">
              <Link href="/recevoir" className="inline-block border-2 border-[#1f1e1c] px-6 py-3.5 text-lg font-bold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#1f1e1c] [@media(hover:hover)]:hover:text-[#F4F2EE]">Participer à la masterclass</Link>
            </div>
          </div>
          {/* les quatre premiers thèmes sont visibles, les trois derniers se déplient et se replient (demande d'Evrard) */}
          <div>
            <ol className="border-t-2 border-[#1f1e1c]">
              {LECONS.slice(0, 4).map(([nom, texte], n) => (
              <li key={nom} className="grid grid-cols-[2rem_1fr] gap-x-2 border-b border-[#1f1e1c]/40 py-3.5">
                <span className="text-[1.5rem] leading-none" style={GRAS}>{n + 1}</span>
                <span>
                  <span className="block text-[1.35rem] leading-tight" style={GRAS}>{nom}</span>
                  <span className="mt-1 block text-lg leading-snug">{texte}</span>
                </span>
              </li>
              ))}
            </ol>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 border-b border-[#1f1e1c]/40 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Voir tous les thèmes</span>
                <span className="hidden group-open:inline">Replier</span>
                <span aria-hidden="true" className="text-2xl leading-none group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-2xl leading-none group-open:inline">−</span>
              </summary>
              <ol start={5}>
                {LECONS.slice(4).map(([nom, texte], n) => (
                <li key={nom} className="grid grid-cols-[2rem_1fr] gap-x-2 border-b border-[#1f1e1c]/40 py-3.5">
                <span className="text-[1.5rem] leading-none" style={GRAS}>{n + 5}</span>
                <span>
                  <span className="block text-[1.35rem] leading-tight" style={GRAS}>{nom}</span>
                  <span className="mt-1 block text-lg leading-snug">{texte}</span>
                </span>
              </li>
                ))}
              </ol>
            </details>
          </div>
        </div>
      </section>

      {/* la newsletter, en bandeau : une ligne de texte et un bouton ; le calendrier des douze thèmes se déplie dessous (demande d'Evrard) */}
      <section className="px-6 py-12 md:py-16" aria-labelledby="newsletter">
        <div className={`${LARGEUR} bg-white px-6 md:px-10`}>
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-7 md:py-8">
            <div className="min-w-0 flex-[1_1_28rem]">
              <h2 id="newsletter" className="text-[1.7rem] leading-tight md:text-[2.1rem]" style={GRAS}>La newsletter</h2>
              <p className="mt-1.5 text-lg leading-snug md:text-xl">Chaque mois, un thème et un bien visité avec nos experts. En janvier, un loft à rénover intégralement.</p>
            </div>
            <Link href="/recevoir" className="inline-block bg-[#F6CF4E] px-6 py-3.5 text-lg font-bold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">Recevoir la newsletter</Link>
          </div>
          <details className="group border-t border-[#1f1e1c]/25">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-bold [&::-webkit-details-marker]:hidden">
              <span>Voir le calendrier</span>
              <span aria-hidden="true" className="text-2xl leading-none group-open:hidden">+</span>
              <span aria-hidden="true" className="hidden text-2xl leading-none group-open:inline">−</span>
            </summary>
              <ol className="pb-4 md:columns-2 md:gap-x-12">
                {NEWSLETTERS.map((n) => (
                  <li key={n.slug} className="break-inside-avoid border-t border-[#c8c5be]">
                    <Link href={`/theme/${n.slug}`} className="group/l grid grid-cols-[7rem_1fr] gap-x-2 py-3 text-lg leading-snug">
                      <span className="text-[#4a4843]">{MOIS[n.mois - 1]}</span>
                      <span className="font-bold underline-offset-4 [@media(hover:hover)]:group-hover/l:underline">{sujetCourt(n.slug)}</span>
                    </Link>
                  </li>
                ))}
              </ol>
          </details>
        </div>
      </section>

      {/* les avis : la note moyenne et les trois derniers, puis le lien vers tous. Affichés seulement sur décision d'Evrard (back-office, onglet Avis) */}
      {avis.accueil && avis.nombre > 0 && (
        <section className="px-6 pb-14 pt-2 md:pb-20" aria-labelledby="avis">
          <div className={LARGEUR}>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
              <div>
                <h2 id="avis" className={H2} style={TITRE}>Ils ont cherché avec nous</h2>
                <div className="mt-6"><Synthese a={avis} /></div>
              </div>
              <Link href="/avis" className="text-lg font-medium underline decoration-1 underline-offset-4 [@media(hover:hover)]:hover:text-[#4a4843]">Lire tous les avis ({avis.nombre})</Link>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {avis.avis.slice(0, 3).map((v) => <li key={v.id}><Carte v={v} court /></li>)}
            </ul>
          </div>
        </section>
      )}

      {/* les questions fréquentes, réécrites : ce qu'est Loftissime, comment ça marche, qui paie */}
      <section className="px-6 pb-20 pt-4 md:pb-28" aria-labelledby="questions">
        <div className={LARGEUR}>
          <h2 id="questions" className={H2} style={TITRE}>Vos questions fréquentes</h2>
          <div className="mt-8 max-w-4xl border-t-2 border-[#1f1e1c]">
            {QUESTIONS.map(([q, r], i) => (
              <details key={q} open={i === 0} className="group border-b border-[#1f1e1c]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.4rem] leading-tight md:text-[1.7rem] [&::-webkit-details-marker]:hidden" style={GRAS}>
                  <span>{q}</span>
                  <span aria-hidden="true" className="text-2xl leading-none group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-2xl leading-none group-open:inline">−</span>
                </summary>
                <p className="pb-6 text-lg leading-relaxed text-[#4a4843] md:text-xl">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
