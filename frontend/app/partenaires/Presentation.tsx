import Link from 'next/link';
import SiteHeader from '../SiteHeader';
import Croquis, { type CroquisKind } from '../experts/Croquis';

// La présentation de Loftissime à un futur partenaire, écrite pour son métier : architecte d'intérieur, entrepreneur,
// courtier, notaire. Refaite le 4 décembre 2026 sur le nouveau positionnement : Loftissime accompagne l'acheteur d'un
// bien atypique, étape par étape, et chaque partenaire tient une de ces étapes. Hors menu, hors moteurs de recherche.
// Rien n'y est promis qui ne soit décidé : pas de chiffre d'audience, pas de tarif. Le principe seul est dit
// (ce sont les partenaires qui financent Loftissime, par un forfait et sans commission) ; pour le notaire, dont la
// profession encadre la rémunération et la communication, la page renvoie à ce que ses règles permettent.

export type Role = 'architecte' | 'entrepreneur' | 'courtier' | 'notaire';

type Fiche = {
  metier: string; // « architecte d'intérieur »
  court: string; // « l'architecte d'intérieur », pour le parcours
  fusain: CroquisKind;
  etape: number; // sa place dans le parcours de l'acheteur (de 1 à 5)
  titre: string;
  accroche: string;
  moment: string; // ce que vit l'acheteur quand il le sollicite
  role: string; // ce que nous attendons de lui à ce moment
  demandes: [string, string][]; // ce que nous lui demandons : quoi, quand
  regle: [string, string]; // la règle propre à son métier
  accord: [string, string]; // comment nous travaillons ensemble
};

const FORFAIT: [string, string] = [
  'Un forfait, pas de commission.',
  'Loftissime ne coûte rien aux acheteurs : ce sont ses partenaires qui le financent, par un forfait. Nous ne prenons aucune commission sur vos dossiers. Notre intérêt est que l’acheteur soit bien conseillé, pas qu’il signe.',
];

export const FICHES: Record<Role, Fiche> = {
  architecte: {
    metier: 'architecte d’intérieur',
    court: 'L’architecte d’intérieur',
    fusain: 'architecte',
    etape: 2,
    titre: 'L’acheteur a trouvé le bien. Il lui manque le projet.',
    accroche: 'Un loft brut, un atelier à reprendre, un plan qui ne ressemble à rien : beaucoup d’acheteurs renoncent faute de voir ce que le lieu peut devenir. C’est là que nous vous présentons.',
    moment: 'Il a repéré un bien atypique et il hésite : il n’arrive pas à s’y projeter.',
    role: 'Vous l’aidez à imaginer ce que le bien peut devenir.',
    demandes: [
      ['Un premier échange avec l’acheteur qui vous sollicite', 'quand il a repéré un bien'],
      ['Votre thème de la masterclass', 'enregistré une fois'],
      ['Votre regard sur le bien du mois, dans la newsletter', 'une fois par mois'],
    ],
    regle: ['Des idées, jamais un engagement de résultat.', 'Le premier échange donne une direction. La mission, si l’acheteur vous la confie, se décide ensuite entre vous et lui.'],
    accord: FORFAIT,
  },
  entrepreneur: {
    metier: 'entrepreneur du bâtiment',
    court: 'L’entrepreneur',
    fusain: 'entrepreneur',
    etape: 3,
    titre: 'Avant de faire une offre, il lui faut un chiffre.',
    accroche: 'Entre le prix affiché et le prix du bien une fois habitable, il y a les travaux. Sans ordre de grandeur, l’acheteur d’un bien à rénover n’avance pas. C’est là que nous vous présentons.',
    moment: 'Il sait ce qu’il veut faire du bien, mais le budget et la durée des travaux restent flous.',
    role: 'Vous lui donnez un ordre de prix et une durée de travaux.',
    demandes: [
      ['Un ordre de grandeur pour l’acheteur qui vous sollicite', 'quand il a un projet'],
      ['Votre thème de la masterclass', 'enregistré une fois'],
      ['Votre chiffre pour le bien du mois, dans la newsletter', 'une fois par mois'],
    ],
    regle: ['Un ordre de grandeur, jamais un devis.', 'Nous le disons en toutes lettres à l’acheteur. Votre chiffre n’engage ni vous ni nous sur un chantier précis.'],
    accord: FORFAIT,
  },
  courtier: {
    metier: 'courtier en crédit',
    court: 'Le courtier',
    fusain: 'courtier',
    etape: 4,
    titre: 'Un bien qui sort des cases se finance aussi.',
    accroche: 'Une péniche, un local à transformer, un bien avec de gros travaux : l’acheteur ne sait pas ce qu’une banque peut prêter. C’est là que nous vous présentons.',
    moment: 'Il a un bien et un budget de travaux en tête, et il se demande comment financer l’ensemble.',
    role: 'Vous lui dites ce qu’une banque peut prêter, travaux compris.',
    demandes: [
      ['Un premier échange avec l’acheteur qui vous sollicite', 'quand il a un projet'],
      ['Votre thème de la masterclass', 'enregistré une fois'],
      ['Une mensualité pour le bien du mois, dans la newsletter', 'une fois par mois'],
    ],
    regle: ['Une simulation, jamais une offre de prêt.', 'Chaque chiffre publié porte la durée, le taux et les mentions légales que vous nous fournissez. Sans elles, il ne paraît pas.'],
    accord: FORFAIT,
  },
  notaire: {
    metier: 'notaire',
    court: 'Le notaire',
    fusain: 'notaire',
    etape: 5,
    titre: 'Avant de s’engager, il veut être sûr.',
    accroche: 'Destination du bien, règlement de copropriété, travaux non déclarés : un bien atypique pose des questions qu’un appartement classique ne pose pas. C’est là que nous vous présentons.',
    moment: 'Il est prêt à faire une offre, et il lui reste des incertitudes sur le bien.',
    role: 'Vous faites le tour des points de vigilance avec lui, avant son offre.',
    demandes: [
      ['Un point avec l’acheteur qui vous sollicite', 'avant son offre'],
      ['Votre thème de la masterclass', 'enregistré une fois'],
      ['Le point à vérifier pour le bien du mois, dans la newsletter', 'une fois par mois'],
    ],
    regle: ['Une information générale, jamais une consultation à distance.', 'L’acheteur est toujours invité à confier son dossier à un notaire, le sien ou vous.'],
    accord: [
      'Dans le cadre de votre profession.',
      'Loftissime ne coûte rien aux acheteurs et ne prend aucune commission. Votre profession a ses règles de communication et de rémunération : dites-nous ce qu’elles permettent, nous nous y tenons.',
    ],
  },
};

// Le parcours de l'acheteur, dans l'ordre : c'est lui qui dit à chaque partenaire où il intervient
export const PARCOURS: [string, string][] = [
  ['Trouver le bien', ''], // pas d'expert à cette étape : c'est la recherche du site
  ['L’imaginer', 'L’architecte d’intérieur'],
  ['Chiffrer les travaux', 'L’entrepreneur'],
  ['Le financer', 'Le courtier'],
  ['Lever les incertitudes', 'Le notaire'],
];

// Ce que Loftissime apporte, le même pour tous
const APPORTS: [string, string][] = [
  ['Un réseau trié sur le volet', 'Nous ne présentons aux acheteurs que des professionnels qui connaissent l’immobilier atypique. En faire partie vous distingue.'],
  ['Des acheteurs au bon moment', 'Ils nous ont décrit leur recherche et ils ont repéré un bien. Quand ils vous sollicitent, c’est avec un projet réel.'],
  ['Votre thème dans la masterclass', 'Sept thèmes pour acheter un bien atypique. Le vôtre est enregistré avec vous, à votre nom.'],
  ['Votre rubrique dans la newsletter', 'Chaque mois, un bien visité avec nos experts. Votre regard y est signé.'],
  ['Votre place sur le site', 'Votre nom et votre métier, là où l’acheteur cherche de l’aide. Si vous le souhaitez.'],
];

export const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };
export const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const LARGEUR = 'mx-auto max-w-6xl';
const H2 = 'text-[2.2rem] leading-[1] md:text-[3rem] lg:text-[3.4rem]';

// tout passe par le formulaire de contact, avec « devenir partenaire » déjà choisi
export const contact = (_metier: string) => '/contact?sujet=partenaire';

export default function Presentation({ role }: { role: Role }) {
  const f = FICHES[role];
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f2ee] font-sans text-[#1f1e1c]">
      <SiteHeader />

      {/* à qui l'on parle, et le moment où l'on a besoin de lui */}
      <section className="px-6 pb-14 pt-12 md:pb-20 md:pt-20">
        <div className={`${LARGEUR} grid items-end gap-x-12 gap-y-8 md:grid-cols-[1fr_15rem]`}>
          <div>
            <p className="text-xl font-semibold md:text-2xl">
              <Link href="/partenaires" className="underline decoration-2 underline-offset-4">Experts</Link>, {f.metier}
            </p>
            <h1 className="mt-4 text-[2.7rem] leading-[0.96] md:text-[3.8rem] lg:text-[4.6rem]" style={TITRE}>{f.titre}</h1>
            <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight md:mt-9 md:text-3xl">{f.accroche}</p>
            <div className="mt-9">
              <a href={contact(f.metier)} className="inline-block bg-[#F6CF4E] px-6 py-3.5 text-lg font-bold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">Parlons-en</a>
            </div>
          </div>
          <span className="hidden overflow-hidden border border-[#1f1e1c]/30 md:block">
            <Croquis kind={f.fusain} className="block w-full" />
          </span>
        </div>
      </section>

      {/* le parcours de l'acheteur : cinq étapes dans l'ordre, la sienne en jaune */}
      <section className="bg-white px-6 py-14 text-[#1f1e1c] md:py-20" aria-labelledby="parcours">
        <div className={LARGEUR}>
          <h2 id="parcours" className={H2} style={TITRE}>Votre moment dans le parcours</h2>
          <p className="mt-4 max-w-3xl text-2xl font-semibold leading-tight md:text-3xl">Loftissime accompagne l’acheteur d’un bien atypique, étape par étape. Chaque étape a son expert.</p>
          <ol className="mt-10 grid border border-[#1f1e1c]/40 md:grid-cols-5">
            {PARCOURS.map(([quoi, qui], i) => {
              const lui = i + 1 === f.etape;
              return (
                <li
                  key={quoi}
                  aria-current={lui ? 'step' : undefined}
                  className={`border-b border-[#1f1e1c]/40 px-4 py-4 last:border-b-0 md:border-b-0 md:border-r md:px-5 md:py-6 md:last:border-r-0 ${lui ? 'bg-[#F6CF4E] text-[#1f1e1c]' : ''}`}
                >
                  <span className="block text-[2rem] leading-none md:text-[2.6rem]" style={TITRE}>{i + 1}</span>
                  {/* sur les pages des partenaires, l'expert passe en titre et l'étape dessous */}
                  <span className="mt-2 block text-[1.35rem] leading-tight md:text-[1.5rem]" style={GRAS}>{lui ? 'Vous' : qui || quoi}</span>
                  {(lui || qui) && <span className={`mt-1 block text-base ${lui ? '' : 'text-[#4a4843]'}`}>{quoi}</span>}
                  {!qui && <a href="/#recherche" className="mt-2 inline-block text-base font-semibold underline decoration-1 underline-offset-4">Voir la recherche</a>}
                </li>
              );
            })}
          </ol>
          <div className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2">
            <div>
              <p className="text-lg text-[#4a4843]">L’acheteur, à ce moment-là</p>
              <p className="mt-2 text-[1.6rem] leading-[1.12] md:text-[2rem]" style={GRAS}>{f.moment}</p>
            </div>
            <div>
              <p className="text-lg text-[#4a4843]">Votre rôle</p>
              <p className="mt-2 text-[1.6rem] leading-[1.25] md:text-[2rem]"><span style={{ ...GRAS, backgroundImage: 'linear-gradient(transparent 58%, #F6CF4E 58%)' }}>{f.role}</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* ce que nous apportons, ce que nous demandons */}
      <section className="px-6 py-14 md:py-20">
        <div className={`${LARGEUR} grid gap-x-16 gap-y-14 md:grid-cols-2`}>
          <div>
            <h2 className={H2} style={TITRE}>Ce que vous y gagnez</h2>
            <ul className="mt-8 border-t-2 border-[#1f1e1c]">
              {APPORTS.map(([quoi, texte]) => (
                <li key={quoi} className="border-b border-[#c8c5be] py-5">
                  <p className="text-[1.5rem] leading-tight md:text-[1.7rem]" style={GRAS}>{quoi}</p>
                  <p className="mt-1.5 text-lg leading-snug text-[#4a4843]">{texte}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={H2} style={TITRE}>Ce que nous vous demandons</h2>
            <ul className="mt-8 border-t-2 border-[#1f1e1c]">
              {f.demandes.map(([quoi, quand]) => (
                <li key={quoi} className="border-b border-[#c8c5be] py-5">
                  <p className="text-[1.5rem] leading-tight md:text-[1.7rem]" style={GRAS}>{quoi}</p>
                  <p className="mt-1.5 text-lg leading-snug text-[#4a4843]">{quand.charAt(0).toUpperCase() + quand.slice(1)}.</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* la règle du métier, et la façon de travailler ensemble */}
      <section className="px-6 pb-14 md:pb-20">
        <div className={`${LARGEUR} grid gap-x-16 gap-y-8 border-t-2 border-[#1f1e1c] pt-8 md:grid-cols-2`}>
          {[f.regle, f.accord].map(([t, texte]) => (
            <div key={t}>
              <h2 className="text-[1.9rem] leading-[1.05] md:text-[2.3rem]" style={GRAS}>{t}</h2>
              <p className="mt-4 text-xl leading-relaxed text-[#4a4843]">{texte}</p>
            </div>
          ))}
        </div>
      </section>

      {/* la suite */}
      <section className="bg-[#F6CF4E] px-6 py-14 md:py-20">
        <div className={`${LARGEUR} flex flex-wrap items-end justify-between gap-x-12 gap-y-8`}>
          <div className="min-w-0 flex-[1_1_30rem]">
            <h2 className={H2} style={TITRE}>Parlons-en</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">Le site est en préparation : c’est le bon moment pour en discuter.</p>
          </div>
          <a href={contact(f.metier)} className="border-2 border-[#1f1e1c] px-6 py-3.5 text-lg font-bold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#1f1e1c] [@media(hover:hover)]:hover:text-[#F4F2EE]">Écrire à Loftissime</a>
        </div>
      </section>
    </div>
  );
}
