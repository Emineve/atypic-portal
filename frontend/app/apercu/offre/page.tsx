import Link from 'next/link';
import SiteHeader from '../../SiteHeader';

// Page de travail, cachée : l'offre aux acheteurs en trois rendez-vous (Trouver, Se projeter, Signer sereinement), puis la masterclass gratuite,
// telle que décrite par Evrard le 3 décembre 2026. Version resserrée : chaque rendez-vous tient en un panneau
// (la situation de l'acheteur, ce qu'il reçoit, un bouton), et le déroulé en trois étapes se déplie à la demande.
// Maquette seulement : le vocal WhatsApp, la sélection sur mesure et les échanges avec les partenaires n'existent pas encore,
// les boutons mènent aux pages existantes.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Aperçu : l’offre aux acheteurs · loftissime.',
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
  ancre: string; verbe: string; situation: string; recu: string; prix: string; qui: string;
  bouton: string; ecrit: string; href: string; etapes: [string, string][];
  fond: string; texte: string; doux: string;
}[] = [
  {
    ancre: 'trouver',
    verbe: 'Trouver',
    situation: 'Vous rêvez d’un loft ou d’un atelier, sans savoir par où commencer.',
    recu: 'Racontez-nous le bien que vous cherchez. Nous vous envoyons votre sélection, dès qu’un bien lui ressemble.',
    prix: 'Gratuit',
    qui: 'avec Loftissime',
    bouton: 'Envoyer un vocal sur WhatsApp',
    ecrit: 'ou décrire ma recherche par écrit',
    href: '/annonces',
    etapes: [
      ['Vous décrivez', 'Un vocal de deux minutes, avec vos mots : le lieu, le budget, ce qui vous fait envie.'],
      ['Vous confirmez', 'Nous vous renvoyons votre recherche mise au propre. Vous corrigez si besoin.'],
      ['Vous recevez', 'Votre sélection arrive par e-mail, dès qu’un bien correspond.'],
    ],
    fond: PAPIER, texte: ENCRE, doux: '#4a4843',
  },
  {
    ancre: 'se-projeter',
    verbe: 'Se projeter',
    situation: 'Vous avez repéré un bien atypique, le projet, le budget et la durée des travaux restent flous.',
    recu: 'Notre architecte d’intérieur vous aide à imaginer le bien. Notre entrepreneur vous donne ensuite un ordre de prix et une durée de travaux.',
    prix: 'Premier échange offert',
    qui: 'avec l’architecte et l’entrepreneur',
    bouton: 'Envoyer l’annonce sur WhatsApp',
    ecrit: 'ou l’envoyer par écrit',
    href: '/equipe',
    etapes: [
      ['Vous envoyez', 'L’annonce, le plan, vos photos, et ce que vous aimeriez faire du bien.'],
      ['L’architecte vous rappelle', 'Il vous aide à imaginer ce que le bien peut devenir.'],
      ['Vous y voyez clair', 'Une idée du projet, puis un ordre de prix et une durée de travaux.'],
    ],
    fond: BETON, texte: ENCRE, doux: '#3a3834',
  },
  {
    ancre: 'signer',
    verbe: 'Signer sereinement',
    situation: 'Vous souhaitez vous positionner sur un bien hors norme, et vous vous demandez quoi vérifier avant d’aller plus loin.',
    recu: 'Notre notaire fait le point avec vous sur les documents du bien, avant votre offre.',
    prix: 'Premier échange offert',
    qui: 'avec le notaire',
    bouton: 'Poser ma question sur WhatsApp',
    ecrit: 'ou la poser par écrit',
    href: '/equipe',
    etapes: [
      ['Vous envoyez', 'Votre question, et les documents que vous avez déjà : règlement de copropriété, diagnostics, procès-verbaux.'],
      ['Le notaire vous rappelle', 'Il fait le point avec vous sur ce bien.'],
      ['Vous savez quoi vérifier', 'Les points à faire confirmer et les pièces à demander au vendeur, avant de signer.'],
    ],
    fond: ENCRE, texte: PAPIER, doux: BETON,
  },
];

export default function ApercuOffre() {
  return (
    <div className="min-h-screen overflow-x-clip font-sans" style={{ backgroundColor: PAPIER, color: ENCRE }}>
      <SiteHeader apparait />

      {/* la promesse, puis le sommaire des trois rendez-vous : trois liens qui descendent au bon panneau */}
      <section className="px-6 pb-10 pt-12 md:pb-14 md:pt-20">
        <div className={LARGEUR}>
          <h1 className="max-w-5xl text-[3.1rem] leading-[0.92] md:text-[5rem] lg:text-[6.5rem]" style={TITRE}>Acheter un bien qui sort de l’ordinaire, bien accompagné.</h1>
          <p className="mt-6 max-w-2xl text-2xl font-semibold leading-tight md:mt-8 md:text-3xl">Trois rendez-vous, un pour chaque moment de votre achat. Gratuits pour vous.</p>
          <nav aria-label="Les trois rendez-vous" className="mt-8 md:mt-10">
            <ol className="grid border-[3px] border-[#1f1e1c] sm:grid-cols-3">
              {RENDEZ_VOUS.map((r, i) => (
                <li key={r.ancre} className="border-b-[3px] border-[#1f1e1c] last:border-b-0 sm:border-b-0 sm:border-r-[3px] sm:last:border-r-0">
                  <a href={`#${r.ancre}`} className="flex h-full items-baseline gap-3 px-4 py-4 text-[1.5rem] leading-none md:px-5 md:py-5 md:text-[1.9rem] [@media(hover:hover)]:hover:bg-[#F6CF4E]" style={GRAS}>
                    <span>{i + 1}</span>
                    <span>{r.verbe}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* un panneau par rendez-vous : à gauche le moment de l'acheteur, à droite ce qu'il reçoit et le geste à faire */}
      {RENDEZ_VOUS.map((r, i) => (
        <section key={r.ancre} id={r.ancre} className="scroll-mt-20 px-6 py-14 md:py-20" aria-labelledby={`rdv-${i + 1}`} style={{ backgroundColor: r.fond, color: r.texte }}>
          <div className={`${LARGEUR} grid gap-x-16 gap-y-8 md:grid-cols-[1fr_1fr]`}>
            <div>
              <h2 id={`rdv-${i + 1}`} className="flex items-baseline gap-4 text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>
                <span style={{ color: i === 2 ? JAUNE : undefined }}>{i + 1}</span>
                <span>{r.verbe}</span>
              </h2>
              <p className="mt-5 text-[1.5rem] leading-[1.14] md:mt-7 md:text-[1.9rem]" style={GRAS}>{r.situation}</p>
            </div>
            <div className="md:pt-3">
              <p className="text-xl leading-snug md:text-[1.45rem]">{r.recu}</p>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg">
                <span className="bg-[#F6CF4E] px-2.5 py-1 font-bold text-[#1f1e1c]">{r.prix}</span>
                <span style={{ color: r.doux }}>{r.qui}</span>
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  href="/recevoir"
                  className="px-6 py-4 text-lg font-extrabold md:text-xl"
                  style={i === 2 ? { backgroundColor: JAUNE, color: ENCRE } : { backgroundColor: ENCRE, color: PAPIER }}
                >
                  {r.bouton}
                </Link>
                <Link href={r.href} className="text-lg font-semibold underline decoration-2 underline-offset-4">{r.ecrit}</Link>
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

      {/* la masterclass : l'accompagnement gratuit, poussé le plus loin possible */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="masterclass" style={{ backgroundColor: JAUNE, color: ENCRE }}>
        <div className={`${LARGEUR} flex flex-wrap items-end justify-between gap-x-12 gap-y-8`}>
          <div className="min-w-0 flex-[1_1_32rem]">
            <h2 id="masterclass" className="text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>La masterclass</h2>
            <p className="mt-5 max-w-2xl text-[1.5rem] leading-[1.14] md:text-[1.9rem]" style={GRAS}>Il y a de fortes chances que nos experts aient déjà répondu à la question que vous vous posez.</p>
            <p className="mt-4 text-lg md:text-xl">Sept leçons gratuites, par e-mail, de la première visite à la signature.</p>
          </div>
          <Link href="/recevoir" className="bg-[#1f1e1c] px-7 py-5 text-xl font-extrabold text-[#F4F2EE]">Participer à la masterclass</Link>
        </div>
      </section>
    </div>
  );
}
