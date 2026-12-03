import { Caveat } from 'next/font/google';
import Link from 'next/link';
import SiteHeader from '../SiteHeader';
import Fusain, { type FusainKind } from '../equipe/Fusain';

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

const METIERS: [string, FusainKind][] = [
  ['L’architecte', 'architecte'],
  ['L’entrepreneur', 'entrepreneur'],
  ['Le courtier', 'courtier'],
  ['Le notaire', 'notaire'],
  ['Le négociateur', 'negociateur'],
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
          <p className="mt-8 max-w-3xl text-2xl font-semibold leading-tight md:mt-10 md:text-3xl">
            Nous aimons les lieux de vie qui ne ressemblent à aucun autre : pour leurs volumes, qui donnent des idées, et pour leur histoire, qui n’appartient qu’à eux.
          </p>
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
            <span className="inline-block whitespace-nowrap bg-[#F6CF4E] px-3 py-2 text-[2.5rem] leading-none text-[#1f1e1c] md:px-4 md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>Nous sommes là.</span>
          </p>
          <div className="mt-10">
            <Link href="/recevoir" className="inline-block border-2 border-[#f4f2ee] px-6 py-4 text-lg font-extrabold md:text-xl [@media(hover:hover)]:hover:bg-[#F6CF4E] [@media(hover:hover)]:hover:text-[#1f1e1c]">Recevoir la newsletter</Link>
          </div>
        </div>
      </section>

      {/* les gens de métier */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="equipe">
        <div className={LARGEUR}>
          <h2 id="equipe" className="text-[3rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>Avec des gens de métier</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-5 md:gap-x-5">
            {METIERS.map(([nom, kind]) => (
              <li key={kind}>
                <span className="block overflow-hidden border-2 border-[#1f1e1c]">
                  <Fusain kind={kind} className="block w-full" />
                </span>
                <span className="mt-3 block text-xl" style={GRAS}>{nom}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8"><Link href="/equipe" className="text-lg font-semibold underline decoration-2 underline-offset-4">Découvrir l’équipe</Link></p>
        </div>
      </section>

      {/* notre rôle, dit simplement */}
      <section className="px-6 pb-14 md:pb-20">
        <div className={`${LARGEUR} grid gap-x-16 gap-y-8 border-t-[3px] border-[#1f1e1c] pt-8 md:grid-cols-2`}>
          <div>
            <h2 className="text-[1.9rem] leading-none md:text-[2.3rem]" style={GRAS}>Nous ne vendons aucun bien</h2>
            <p className="mt-4 text-xl leading-relaxed text-[#4a4843]">Loftissime n’est pas une agence. Chaque bien reste vendu par son propriétaire ou par son agence. Nous, nous sommes à vos côtés.</p>
          </div>
          <div>
            <h2 className="text-[1.9rem] leading-none md:text-[2.3rem]" style={GRAS}>Votre adresse reste chez nous</h2>
            <p className="mt-4 text-xl leading-relaxed text-[#4a4843]">Elle ne sert qu’à vous écrire.</p>
          </div>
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
