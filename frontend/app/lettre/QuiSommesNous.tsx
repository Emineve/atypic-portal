import { Caveat } from 'next/font/google';
import SiteHeader from '../SiteHeader';
import Croquis, { type CroquisKind } from '../experts/Croquis';

// « Qui sommes-nous ? » en mode lettre, refaite sur le texte d'Evrard du 3 décembre 2026 :
// des spécialistes de l'immobilier atypique depuis quinze ans, qui aiment ces biens, savent ce qui est difficile
// pour un acheteur (trouver, se projeter, imaginer, s'entourer) et sont là pour ça. Dessin « matière », comme l'accueil.
// Loftissime ne se présente plus comme un média. La liste des douze thèmes vit sur l'accueil et n'est plus répétée ici.

// L'écriture au feutre de « Notre conviction » (variante A choisie par Evrard, sans signature)
const feutre = Caveat({ subsets: ['latin'], weight: ['500', '700'], display: 'swap' });

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const LARGEUR = 'mx-auto max-w-6xl';

// Ce qui est difficile pour un acheteur, dans les mots d'Evrard
const DIFFICILE = [
  'de trouver un bien qui vous correspond,',
  'de vous y projeter,',
  'd’imaginer ce qu’il peut devenir,',
  'de trouver des professionnels sur qui vous appuyer.',
];

// Les experts, avec ce que chacun apporte à l'acheteur
const METIERS: [string, string, CroquisKind][] = [
  ['L’architecte d’intérieur', 'Vous aide à imaginer ce que le bien peut devenir.', 'architecte'],
  ['L’entrepreneur', 'Chiffre les travaux et leur durée.', 'entrepreneur'],
  ['Le courtier', 'Vous dit ce qu’une banque peut financer.', 'courtier'],
  ['Le notaire', 'Lève les incertitudes avant votre offre.', 'notaire'],
];

export default function QuiSommesNous() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f2ee] font-sans text-[#1f1e1c]">
      <SiteHeader />

      {/* qui nous sommes, et ce que nous aimons */}
      <section className="px-6 pb-14 pt-12 md:pb-20 md:pt-20">
        <div className={LARGEUR}>
          <p className="text-xl font-semibold md:text-2xl">Qui sommes-nous ?</p>
          <h1 className="mt-4 max-w-5xl text-[3.1rem] leading-[0.92] md:text-[5rem] lg:text-[6.5rem]" style={TITRE}>Spécialistes de l’immobilier atypique depuis quinze ans.</h1>
          {/* le texte d'ouverture : ce que nous aimons, pourquoi c'est difficile, ce que nous avons choisi de faire */}
          <div className="mt-8 max-w-4xl space-y-6 text-xl leading-relaxed md:mt-12 md:text-2xl md:leading-relaxed">
            <p>
              Un loft, un atelier d’artiste, une ancienne fabrique, une péniche : ces lieux n’ont pas été dessinés pour qu’on y vive, et c’est ce qui les rend si attachants. On y trouve de la hauteur, de la lumière, une histoire, et la liberté de tout réinventer. Ce sont des lieux de vie qui ne ressemblent à aucun autre.
            </p>
            <p>
              Ce qui fait leur charme demande aussi plus d’attention. Un bien atypique ne se cherche pas, ne se visite pas, ne se chiffre pas et ne se finance pas tout à fait comme un autre. Devant ces questions, l’acheteur se retrouve souvent seul, alors que le lieu était peut-être fait pour lui.
            </p>
            <p>
              Nous avons choisi de nous consacrer à ces lieux, et à celles et ceux qui veulent y vivre. Loftissime réunit autour de l’acheteur des experts qui connaissent l’immobilier atypique, de la première recherche jusqu’à la signature.
            </p>
          </div>
        </div>
      </section>

      {/* ce qui est difficile, puis la réponse */}
      <section className="bg-[#1f1e1c] px-6 py-14 text-[#f4f2ee] md:py-20">
        <div className={LARGEUR}>
          <h2 className="max-w-3xl text-2xl font-semibold leading-tight md:text-3xl">Nous vous accompagnons parce que nous savons à quel point il est parfois difficile</h2>
          <ul className="mt-8 border-t-[3px] border-[#F6CF4E] md:mt-10">
            {DIFFICILE.map((t) => (
              <li key={t} className="border-b border-[#c8c5be]/50 py-5 text-[1.7rem] leading-[1.1] md:py-6 md:text-[2.6rem]" style={GRAS}>{t}</li>
            ))}
          </ul>
          <p className="mt-10 md:mt-12">
            <a href="mailto:contact@loftissime.fr?subject=Mon%20projet%20d%E2%80%99achat" className="inline-block whitespace-nowrap bg-[#F6CF4E] px-5 py-3 text-[2.2rem] leading-none text-[#1f1e1c] md:px-7 md:py-4 md:text-[3.4rem] [@media(hover:hover)]:hover:bg-[#ffdf6b]" style={TITRE}>Nous contacter</a>
          </p>
        </div>
      </section>

      {/* les experts, et ce que chacun apporte */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="equipe">
        <div className={LARGEUR}>
          <h2 id="equipe" className="max-w-4xl text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>Des experts pour vous accompagner, étape par étape</h2>
          <p className="mt-5 max-w-3xl text-2xl font-semibold leading-tight md:text-3xl">Un réseau trié sur le volet, qui connaît parfaitement l’immobilier atypique.</p>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
            {METIERS.map(([nom, apport, kind]) => (
              <li key={kind}>
                <span className="block overflow-hidden border-2 border-[#1f1e1c]">
                  <Croquis kind={kind} className="block w-full" />
                </span>
                <span className="mt-3 block text-xl md:text-2xl" style={GRAS}>{nom}</span>
                <span className="mt-1 block text-lg leading-snug text-[#4a4843]">{apport}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* la conviction, seule et en grand : c'est la phrase qu'on retient */}
      <section className="bg-[#F6CF4E] px-6 py-14 md:py-20">
        <div className={LARGEUR}>
          <p className="text-lg font-semibold">Notre conviction</p>
          <p className={`mt-4 max-w-4xl text-[2.3rem] leading-[1.15] md:text-[3.4rem] ${feutre.className}`}>
            Habiter un lieu qui ne ressemble à aucun autre n’est pas réservé à quelques-uns. Il faut oser, faire ses comptes et être bien accompagné. Alors on y arrive.
          </p>
        </div>
      </section>
    </div>
  );
}
