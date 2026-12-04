import Link from 'next/link';
import SiteHeader from '../SiteHeader';
import Fusain, { type FusainKind } from '../equipe/Fusain';

// Une page par métier, écrite pour l'acheteur (4 décembre 2026) : ce que l'expert fait pour lui, à quel moment
// le solliciter, comment cela se passe. L'accueil y renvoie depuis chaque difficulté.
// Les experts forment un réseau trié sur le volet, qui connaît l'immobilier atypique : c'est le cœur de la page.
// Personne n'y est nommé tant que les accords ne sont pas signés. Hors moteurs de recherche pour l'instant.

export type Metier = 'architecte' | 'entrepreneur' | 'courtier' | 'notaire';

type Fiche = {
  nom: string; // « Nos architectes d'intérieur »
  fusain: FusainKind;
  titre: string;
  moment: string; // la situation de l'acheteur
  reseau: string; // ce qui distingue ceux du réseau
  apports: [string, string][]; // ce qu'il fait pour l'acheteur
  etapes: [string, string][]; // comment cela se passe
  regle: [string, string];
  bouton: string;
  objet: string; // l'objet de l'e-mail
};

export const EXPERTS: Record<Metier, Fiche> = {
  architecte: {
    nom: 'Nos architectes d’intérieur',
    fusain: 'architecte',
    titre: 'Imaginer votre bien avec un architecte d’intérieur.',
    moment: 'Vous avez repéré un loft, un ancien atelier, un volume brut, et vous peinez à voir ce qu’il peut devenir.',
    reseau: 'Nos architectes d’intérieur sont triés sur le volet, pour leur pratique des lofts, des ateliers et des grands volumes. Ils savent lire un plan qui ne ressemble à aucun autre.',
    apports: [
      ['Il regarde le bien avec vous', 'L’annonce, le plan, vos photos de visite.'],
      ['Il vous dit ce qu’on peut en faire', 'La distribution, la lumière, la hauteur, ce qui se garde et ce qui se transforme.'],
      ['Il vous donne une direction', 'De quoi vous projeter, avant de vous engager.'],
    ],
    etapes: [
      ['Vous présentez votre projet', 'Le bien que vous avez repéré, et ce que vous aimeriez en faire.'],
      ['Nous vous présentons un architecte', 'Celui du réseau qui connaît le mieux ce type de bien.'],
      ['Vous échangez avec lui', 'La suite, si vous lui confiez une mission, se décide entre vous.'],
    ],
    regle: ['Des idées, pas un engagement.', 'Ce premier échange donne une direction. Il ne vous oblige à rien.'],
    bouton: 'Présenter mon projet',
    objet: 'Imaginer un bien avec un architecte d’intérieur',
  },
  entrepreneur: {
    nom: 'Nos entrepreneurs',
    fusain: 'entrepreneur',
    titre: 'Chiffrer vos travaux avec un entrepreneur.',
    moment: 'Vous savez ce que vous voulez faire du bien, mais le budget et la durée des travaux restent flous.',
    reseau: 'Nos entrepreneurs sont triés sur le volet, pour leur habitude des chantiers atypiques : verrières, mezzanines, anciens locaux à transformer.',
    apports: [
      ['Il regarde le bien et votre projet', 'L’annonce, le plan, et ce que l’architecte ou vous-même avez imaginé.'],
      ['Il vous donne un ordre de prix', 'Poste par poste, avec ce qui fait monter ou descendre le chiffre.'],
      ['Il vous donne une durée', 'Pour savoir quand vous pourrez y vivre.'],
    ],
    etapes: [
      ['Vous présentez votre projet', 'Le bien, son état, et les travaux que vous envisagez.'],
      ['Nous vous présentons un entrepreneur', 'Celui du réseau qui a l’habitude de ce type de chantier.'],
      ['Vous recevez un ordre de grandeur', 'Le devis détaillé, si vous allez plus loin, se fait ensuite avec lui.'],
    ],
    regle: ['Un ordre de grandeur, pas un devis.', 'Il vous aide à décider. Il n’engage ni l’entrepreneur ni vous sur un chantier.'],
    bouton: 'Présenter mes travaux',
    objet: 'Chiffrer des travaux avec un entrepreneur',
  },
  courtier: {
    nom: 'Nos courtiers',
    fusain: 'courtier',
    titre: 'Financer un bien qui sort des cases.',
    moment: 'Une péniche, un local à transformer, un bien avec de gros travaux : vous vous demandez ce qu’une banque acceptera de suivre.',
    reseau: 'Nos courtiers sont triés sur le volet, parce qu’ils savent présenter à une banque un bien qui ne rentre pas dans ses cases.',
    apports: [
      ['Il regarde votre projet en entier', 'Le prix, les frais, les travaux.'],
      ['Il vous dit ce qu’une banque peut suivre', 'Et comment lui présenter le bien.'],
      ['Il vous donne une mensualité', 'Pour savoir ce que le bien vous coûterait chaque mois.'],
    ],
    etapes: [
      ['Vous présentez votre projet', 'Le bien, son prix, les travaux envisagés.'],
      ['Nous vous présentons un courtier', 'Celui du réseau qui connaît ce type de financement.'],
      ['Il vous rappelle', 'Et fait le point avec vous sur ce qui est finançable.'],
    ],
    regle: ['Une simulation, pas une offre de prêt.', 'Aucun versement ne peut vous être demandé avant l’obtention d’un prêt.'],
    bouton: 'Présenter mon projet',
    objet: 'Financer un bien avec un courtier',
  },
  notaire: {
    nom: 'Nos notaires',
    fusain: 'notaire',
    titre: 'Lever les incertitudes avant de vous engager.',
    moment: 'Vous êtes prêt à faire une offre, et il vous reste des questions sur le bien.',
    reseau: 'Nos notaires sont triés sur le volet, pour leur connaissance des questions que pose un bien atypique : destination du local, copropriété, travaux non déclarés.',
    apports: [
      ['Il fait le tour des points de vigilance', 'Ceux qui comptent pour ce bien-là.'],
      ['Il vous dit quoi demander au vendeur', 'Les pièces et les réponses à obtenir avant votre offre.'],
      ['Il vous aide à formuler une offre sérieuse', 'Avec les conditions qui vous protègent.'],
    ],
    etapes: [
      ['Vous posez vos questions', 'Avec les documents que vous avez déjà.'],
      ['Nous vous présentons un notaire', 'Celui du réseau qui connaît ce type de bien.'],
      ['Il fait le point avec vous', 'Vous restez libre de confier la vente au notaire de votre choix.'],
    ],
    regle: ['Une première information.', 'Elle ne remplace pas l’étude de votre dossier par le notaire qui recevra l’acte.'],
    bouton: 'Poser mes questions',
    objet: 'Faire le point avec un notaire',
  },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const LARGEUR = 'mx-auto max-w-6xl';
const H2 = 'text-[2.6rem] leading-[0.95] md:text-[3.6rem] lg:text-[4.4rem]';

const ORDRE: Metier[] = ['architecte', 'entrepreneur', 'courtier', 'notaire'];

export default function Expert({ metier }: { metier: Metier }) {
  const f = EXPERTS[metier];
  const ecrire = `mailto:contact@loftissime.fr?subject=${encodeURIComponent(f.objet)}`;
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f2ee] font-sans text-[#1f1e1c]">
      <SiteHeader />

      {/* le moment de l'acheteur, et le geste */}
      <section className="px-6 pb-14 pt-12 md:pb-20 md:pt-20">
        <div className={`${LARGEUR} grid items-end gap-x-12 gap-y-8 md:grid-cols-[1fr_15rem]`}>
          <div>
            <p className="text-xl font-semibold md:text-2xl">{f.nom}</p>
            <h1 className="mt-4 text-[3rem] leading-[0.92] md:text-[4.6rem] lg:text-[5.8rem]" style={TITRE}>{f.titre}</h1>
            <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight md:mt-9 md:text-3xl">{f.moment}</p>
            <div className="mt-9">
              <a href={ecrire} className="inline-block bg-[#F6CF4E] px-7 py-5 text-xl font-extrabold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">{f.bouton}</a>
            </div>
          </div>
          <span className="hidden overflow-hidden border-[3px] border-[#1f1e1c] bg-[#faf7f0] md:block">
            <Fusain kind={f.fusain} className="block w-full" />
          </span>
        </div>
      </section>

      {/* le réseau : ce qui distingue ces experts */}
      <section className="bg-[#1f1e1c] px-6 py-14 text-[#f4f2ee] md:py-20" aria-labelledby="reseau">
        <div className={LARGEUR}>
          <h2 id="reseau" className={H2} style={TITRE}>Un réseau trié sur le volet</h2>
          <p className="mt-6 max-w-4xl text-[1.7rem] leading-[1.14] md:text-[2.3rem]" style={GRAS}>{f.reseau}</p>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#c8c5be]">Sur ces sujets, l’agence qui vend le bien n’a pas vocation à vous accompagner. C’est notre rôle.</p>
        </div>
      </section>

      {/* ce qu'il fait pour vous, puis comment cela se passe */}
      <section className="px-6 py-14 md:py-20">
        <div className={`${LARGEUR} grid gap-x-16 gap-y-14 md:grid-cols-2`}>
          <div>
            <h2 className={H2} style={TITRE}>Ce qu’il fait pour vous</h2>
            <ul className="mt-8 border-t-[3px] border-[#1f1e1c]">
              {f.apports.map(([quoi, texte]) => (
                <li key={quoi} className="border-b border-[#c8c5be] py-5">
                  <p className="text-[1.5rem] leading-tight md:text-[1.7rem]" style={GRAS}>{quoi}</p>
                  <p className="mt-1.5 text-lg leading-snug text-[#4a4843]">{texte}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={H2} style={TITRE}>Comment ça se passe</h2>
            <ol className="mt-8 border-t-[3px] border-[#1f1e1c]">
              {f.etapes.map(([quoi, texte], i) => (
                <li key={quoi} className="grid grid-cols-[2.4rem_1fr] gap-x-2 border-b border-[#c8c5be] py-5">
                  <span className="text-[1.7rem] leading-none" style={TITRE}>{i + 1}</span>
                  <span>
                    <span className="block text-[1.5rem] leading-tight md:text-[1.7rem]" style={GRAS}>{quoi}</span>
                    <span className="mt-1.5 block text-lg leading-snug text-[#4a4843]">{texte}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* la règle, et le geste */}
      <section className="bg-[#F6CF4E] px-6 py-14 md:py-20">
        <div className={`${LARGEUR} flex flex-wrap items-end justify-between gap-x-12 gap-y-8`}>
          <div className="min-w-0 flex-[1_1_30rem]">
            <h2 className={H2} style={TITRE}>{f.regle[0]}</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">{f.regle[1]}</p>
          </div>
          <a href={ecrire} className="bg-[#1f1e1c] px-7 py-5 text-xl font-extrabold text-[#F4F2EE]">{f.bouton}</a>
        </div>
      </section>

      {/* les autres experts du parcours */}
      <section className="px-6 py-14 md:py-16" aria-labelledby="autres">
        <div className={LARGEUR}>
          <h2 id="autres" className="text-[1.9rem] leading-none md:text-[2.3rem]" style={GRAS}>Les autres experts du réseau</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {ORDRE.filter((m) => m !== metier).map((m) => (
              <li key={m}>
                <Link href={`/experts/${m}`} className="inline-block border-2 border-[#1f1e1c] px-4 py-2.5 text-lg font-bold [@media(hover:hover)]:hover:bg-[#F6CF4E]">{EXPERTS[m].nom}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
