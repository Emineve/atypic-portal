import Link from 'next/link';
import SiteHeader from '../../SiteHeader';
import { NEWSLETTERS } from '../../../lib/newsletters';
import { sujetCourt } from '../../../lib/themeArticles';
import { peauDe, photoAccueilDe, slugDuMoment } from '../../../lib/peaux';
import Ouverture from '../../lettre/Ouverture';

// Page de travail, cachée : l'accueil réécrit pour le positionnement « Loftissime accompagne l'acheteur d'un bien atypique »
// (choisi par Evrard le 1er décembre 2026). Maquette seulement : la masterclass n'existe pas encore, ses boutons mènent à l'abonnement.
// De haut en bas : l'ouverture, trois situations d'acheteur, les trois façons d'accompagner, les sept leçons, puis les douze thèmes comme sur l'accueil actuel.
// Deux ouvertures à comparer : A (le nom en grand, comme aujourd'hui) et B (?v=b : la promesse en grand, le nom restant dans l'en-tête).
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Aperçu : le positionnement · loftissime.',
  robots: { index: false, follow: false },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const H2 = 'text-[2.6rem] leading-[0.95] md:text-6xl lg:text-7xl';
const BLOC = 'px-6 py-16 md:py-24';
const LARGEUR = 'mx-auto max-w-6xl';

// Trois façons d'accompagner : apprendre, suivre, chercher
const FACONS: { nom: string; texte: string; lien: string; href: string }[] = [
  { nom: 'La masterclass', texte: 'Sept leçons par e-mail pour préparer votre achat, de la première visite à la signature.', lien: 'Voir les sept leçons', href: '#lecons' },
  { nom: 'La newsletter', texte: 'Chaque mois, un thème et un bien visité avec nos experts : l’architecte, l’entrepreneur, le courtier, le notaire.', lien: 'Recevoir la newsletter', href: '/recevoir' },
  { nom: 'Les annonces', texte: 'Les biens de caractère de nombreuses agences, réunis et classés par thème.', lien: 'Voir les annonces', href: '/annonces' },
];

// Les sept leçons, dans l'ordre d'un achat
const LECONS: [string, string][] = [
  ['Savoir ce que vous cherchez', 'Loft, atelier, péniche, dernier étage : les grandes familles de biens et ce que chacune change au quotidien.'],
  ['Trouver les biens', 'Où paraissent les annonces qui sortent de l’ordinaire, et comment les voir passer.'],
  ['Visiter', 'Ce qu’on regarde dans un bien atypique, et les questions à poser sur place.'],
  ['Chiffrer les travaux', 'Du premier devis au budget complet, avec les bons interlocuteurs.'],
  ['Financer', 'Présenter à la banque un bien qui ne rentre pas dans les cases.'],
  ['Vérifier avant de signer', 'Destination, copropriété, autorisations : les points à faire confirmer par le notaire.'],
  ['Faire une offre et signer', 'De l’offre à l’acte, étape par étape.'],
];

// Trois situations dans lesquelles un acheteur se reconnaît, dites sans inquiéter
const SITUATIONS = [
  'Vous rêvez d’un loft ou d’un atelier, sans savoir par où commencer.',
  'Vous avez repéré un bien atypique, et vous peinez à imaginer ce qu’il peut devenir, à quel prix et en combien de temps.',
  'Vous souhaitez vous positionner sur un bien hors norme, et vous vous demandez quoi vérifier avant d’aller plus loin.',
];

export default function ApercuPositionnement({ searchParams }: { searchParams?: { v?: string } }) {
  const b = searchParams?.v === 'b';
  const slug = slugDuMoment();
  const peau = peauDe(slug);
  const filet = { borderColor: peau.encre };

  return (
    <div className="min-h-screen overflow-x-clip font-sans" style={{ backgroundColor: peau.papier, color: peau.encre }}>
      <SiteHeader apparait />

      <Ouverture peau={peau} photo={photoAccueilDe(slug)}>
        {b ? (
          <>
            <p className="text-lg font-semibold md:text-xl">Le média qui accompagne les acheteurs de biens atypiques</p>
            <h1 className="mt-4 max-w-5xl text-[3.3rem] leading-[0.92] md:text-[5rem] lg:text-[6.5rem]" style={TITRE}>Acheter un bien qui sort de l’ordinaire, bien accompagné.</h1>
            <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight md:mt-9 md:text-[2.2rem]">
              Loft, atelier, péniche, bien à rénover : le plan, étape par étape, de l’envie à la signature.
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-semibold md:text-xl">Le média qui accompagne les acheteurs de biens atypiques</p>
            <h1 className="mt-3 text-[19vw] leading-[0.84] md:text-[10.5rem] lg:text-[14.5rem]" style={{ ...TITRE, fontStretch: '68%', letterSpacing: '-0.03em' }}>loftissime.</h1>
            <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight md:mt-9 md:text-[2.2rem]">
              Pour acheter un bien qui sort de l’ordinaire, bien accompagné.
            </p>
          </>
        )}
        <div className="mt-10 flex flex-wrap gap-3 md:mt-12">
          <Link href="#lecons" className="bg-[#F6CF4E] px-7 py-5 text-xl font-extrabold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">
            Commencer la masterclass
          </Link>
          <Link href="/recevoir" className="px-7 py-5 text-xl font-extrabold" style={{ backgroundColor: peau.encre, color: peau.papier }}>
            Recevoir la newsletter
          </Link>
        </div>
        <p className="mt-5 text-lg">Sept leçons par e-mail. Gratuit.</p>
      </Ouverture>

      {/* trois situations : l'acheteur se reconnaît, puis on lui dit qu'on est là pour ça */}
      <section className="px-6 pt-16 md:pt-24" aria-labelledby="situations">
        <div className={LARGEUR}>
          <h2 id="situations" className="sr-only">Vous vous reconnaissez ?</h2>
          <ul className="border-t-[3px]" style={filet}>
            {SITUATIONS.map((t) => (
              <li key={t} className="border-b py-6 text-[1.7rem] leading-[1.12] md:py-8 md:text-[2.6rem]" style={{ ...GRAS, ...filet }}>{t}</li>
            ))}
          </ul>
          <p className="mt-8 text-2xl font-semibold md:text-3xl">
            <span className="bg-[#F6CF4E] px-3 py-1 text-[#1f1e1c]">Loftissime est là pour ça.</span>
          </p>
        </div>
      </section>

      {/* trois façons d'accompagner : apprendre, suivre, chercher */}
      <section className={BLOC} aria-labelledby="accompagner">
        <div className={LARGEUR}>
          <h2 id="accompagner" className={H2} style={TITRE}>De l’envie à la signature</h2>
          <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">Un loft, un atelier, une péniche, un bien à rénover : nous vous aidons à le comprendre, à le trouver et à l’acheter.</p>
          <ul className="mt-10 grid gap-x-10 gap-y-10 md:mt-14 md:grid-cols-3">
            {FACONS.map((f) => (
              <li key={f.nom} className="flex flex-col items-start border-t-[3px] pt-5" style={filet}>
                <h3 className="text-[2rem] leading-none md:text-[2.4rem]" style={GRAS}>{f.nom}</h3>
                <p className="mt-4 text-lg leading-relaxed" style={{ color: peau.gris }}>{f.texte}</p>
                <Link href={f.href} className="mt-6 border-2 px-4 py-2.5 text-base font-bold [@media(hover:hover)]:hover:bg-[#F6CF4E]" style={filet}>{f.lien}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* la masterclass : sept leçons, numérotées parce qu'elles se suivent dans l'ordre d'un achat */}
      <section id="lecons" className={BLOC} aria-labelledby="masterclass" style={{ backgroundColor: peau.encre, color: peau.papier }}>
        <div className={LARGEUR}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <div className="min-w-0 flex-[1_1_30rem]">
              <h2 id="masterclass" className={H2} style={TITRE}>La masterclass</h2>
              <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">Sept leçons pour acheter un bien atypique. Par e-mail, gratuites.</p>
            </div>
            <Link href="/recevoir" className="bg-[#F6CF4E] px-7 py-5 text-xl font-extrabold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">
              Recevoir la première leçon
            </Link>
          </div>
          <ol className="mt-10 border-t-[3px] border-[#F6CF4E] md:mt-14">
            {LECONS.map(([nom, texte], i) => (
              <li key={nom} className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-1 border-b py-6 md:grid-cols-[5rem_1fr_1.1fr] md:gap-x-10 md:py-7" style={{ borderColor: peau.gris }}>
                <span className="text-[2.2rem] leading-none text-[#F6CF4E] md:text-[3.2rem]" style={TITRE}>{i + 1}</span>
                <span className="text-[1.6rem] leading-[1.1] md:text-[2.1rem]" style={GRAS}>{nom}</span>
                <span className="col-start-2 text-lg leading-snug md:col-start-3" style={{ color: peau.moyen }}>{texte}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* les douze thèmes : inchangés */}
      <section aria-labelledby="douze-themes">
        <div className="px-6 pb-10 pt-16 md:pb-12 md:pt-24">
          <div className={LARGEUR}>
            <h2 id="douze-themes" className={H2} style={TITRE}>Douze thèmes</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">pour ceux qui aiment les biens qui sortent de l’ordinaire.</p>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-[3px] bg-[#1f1e1c] lg:grid-cols-3">
          {NEWSLETTERS.map((n) => {
            const p = peauDe(n.slug);
            return (
              <li key={n.slug} className="flex">
                <Link href={`/theme/${n.slug}`} className="group flex h-48 w-full flex-col items-start justify-end gap-1.5 p-3 sm:h-64 sm:gap-2 sm:p-6 md:h-80" style={p.mur}>
                  <span className="border-2 border-[#1f1e1c] bg-[#F4F2EE] px-2 py-1 text-sm leading-none text-[#1f1e1c] sm:px-3 sm:py-1.5 sm:text-lg" style={GRAS}>n° {n.mois} · {n.nom}</span>
                  <span className="text-[1.45rem] leading-[1.42] sm:text-[2.2rem] md:text-[2.6rem]" style={TITRE}>
                    <span className="box-decoration-clone bg-[#1f1e1c] px-2.5 py-1 text-white sm:px-4 sm:py-1.5 [@media(hover:hover)]:group-hover:bg-[#F6CF4E] [@media(hover:hover)]:group-hover:text-[#1f1e1c]">{sujetCourt(n.slug)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
