import { Caveat } from 'next/font/google';
import SiteHeader from '../../../SiteHeader';
import Fusain, { type FusainKind } from '../../../equipe/Fusain';
import { NEWSLETTERS } from '../../../../lib/newsletters';

export const metadata = { title: 'Aperçu : qui sommes-nous · loftissime.', robots: { index: false, follow: false } };

// Page de travail, cachée : « Qui sommes-nous ? » réécrite pour le positionnement « Loftissime accompagne l'acheteur d'un bien atypique » (1er décembre 2026).
// Copie de app/lettre/QuiSommesNous.tsx, seuls les textes changent.

// L'écriture au feutre de « Notre conviction » (variante A choisie par Evrard, sans signature)
const feutre = Caveat({ subsets: ['latin'], weight: ['500', '700'], display: 'swap' });

// Trois verbes : informer, accompagner, rapprocher (texte d'Evrard, 1er décembre 2026)
const GESTES: [string, string][] = [
  ['Nous informons.', 'Nos articles et notre masterclass expliquent, simplement et sources à l’appui, ce qu’il faut savoir avant d’acheter un bien de caractère.'],
  ['Nous accompagnons.', 'Chaque mois, notre newsletter vous fait visiter un bien avec nos experts : l’architecte, l’entrepreneur, le courtier, le notaire.'],
  ['Nous rapprochons.', 'Nos annonces réunissent les biens de caractère de nombreuses agences, classés par thème, pour que vous trouviez le vôtre.'],
];

const METIERS: [string, FusainKind][] = [
  ['L’architecte', 'architecte'],
  ['L’entrepreneur', 'entrepreneur'],
  ['Le courtier', 'courtier'],
  ['Le notaire', 'notaire'],
  ['Le négociateur', 'negociateur'],
];

export default function ApercuQuiSommesNous() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] font-sans text-[#1F1E1C]">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:pt-20">
        <h1 className="font-serif text-[2.35rem] leading-[1.02] tracking-tight text-stone-900 md:text-7xl">
          Qui <span className="whitespace-nowrap italic text-stone-500">sommes-nous&nbsp;?</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700 md:mt-8 md:text-2xl md:leading-relaxed">
          Loftissime accompagne ceux qui veulent acheter un bien qui sort de l’ordinaire : un loft, un atelier, une péniche, un bien à rénover.
        </p>

        {/* ce que nous faisons : trois verbes, puis les gens de métier */}
        <section className="mt-12 border-t border-stone-900 pt-4 md:mt-20" aria-labelledby="faisons">
          <h2 id="faisons" className="font-serif text-3xl leading-[1.1] md:text-4xl">
            Ce que <span className="italic text-stone-500">nous faisons.</span>
          </h2>
          <ol className="mt-8 grid gap-x-10 gap-y-8 md:mt-12 md:grid-cols-3">
            {GESTES.map(([verbe, texte]) => (
              <li key={verbe}>
                <h3 className="font-serif text-[1.9rem] leading-[1.1] tracking-tight text-stone-900 md:text-[2.2rem]">{verbe}</h3>
                <p className="mt-3 text-lg leading-relaxed text-stone-700">{texte}</p>
              </li>
            ))}
          </ol>

          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:mt-16 md:grid-cols-5 md:gap-x-5">
            {METIERS.map(([nom, kind]) => (
              <li key={kind}>
                <span className="block overflow-hidden rounded-[12px] border-2 border-stone-900 shadow-[4px_4px_0_#1F1E1C]">
                  <Fusain kind={kind} className="block w-full" />
                </span>
                <span className="mt-3 block font-serif text-xl italic text-stone-500">{nom}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-stone-800 md:text-xl md:leading-relaxed">
            Les mêmes experts d’un numéro à l’autre. Seul le négociateur change : c’est l’invité du mois.{' '}
            <a href="/equipe" className="font-medium text-stone-900 underline underline-offset-4 decoration-stone-400">Découvrir l’équipe</a>
          </p>
        </section>

        {/* la série : une saison, douze épisodes, rangés dans l'ordre */}
        <section className="mt-20 border-t border-stone-900 pt-4 md:mt-28" aria-labelledby="serie">
          <div className="grid gap-x-12 gap-y-4 md:grid-cols-[1fr_1.2fr]">
            <h2 id="serie" className="font-serif text-3xl leading-[1.1] tracking-tight text-stone-900 md:text-5xl">
              Une année, <span className="italic text-stone-500">douze thèmes.</span>
            </h2>
            <p className="text-lg leading-relaxed text-stone-800 md:text-xl md:leading-relaxed">
              Chaque mois, notre newsletter prend un thème, un bien à la une et la même équipe pour vous le faire visiter. Premier numéro en janvier : <span className="italic">Béton ciré</span>, les biens à rénover.
            </p>
          </div>
          <ol className="mt-10 grid grid-cols-4 gap-x-3 gap-y-6 sm:grid-cols-6 md:mt-14 md:gap-x-4 lg:grid-cols-12">
            {NEWSLETTERS.map((n) => (
              <li key={n.slug}>
                <a href={`/theme/${n.slug}`} className="group block">
                  <span className="block aspect-[4/5] rounded-[10px] border-2 border-stone-900 shadow-[3px_3px_0_#1F1E1C]" style={n.matiere} />
                  <span className="mt-3 hidden text-[13px] text-stone-500 sm:block">N° {n.mois}</span>
                  <span className="mt-3 block font-serif text-[15px] italic leading-tight text-stone-900 underline-offset-4 group-hover:underline sm:mt-0">{n.nom}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* le nom : le loft, puis son superlatif */}
        <section className="mt-20 border-t border-stone-900 pt-4 md:mt-28" aria-labelledby="nom">
          <h2 id="nom" className="font-serif text-3xl leading-[1.1] md:text-4xl">
            Le <span className="italic text-stone-500">nom.</span>
          </h2>
          <p aria-hidden className="mt-8 font-logo text-[3.4rem] font-semibold leading-none tracking-tight md:mt-12 md:text-[8.5rem]">
            <span className="text-stone-300">loft</span>
            <span className="text-stone-900">issime.</span>
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-800 md:mt-8 md:text-xl md:leading-relaxed">
            Loftissime, comme un superlatif : le loft, et tout ce qui lui ressemble, en plus haut, en plus lumineux, en plus rare.
          </p>
        </section>

        {/* notre rôle : dit simplement, sans rien opposer à personne */}
        <section className="mt-20 border-t border-stone-900 pt-4 md:mt-28" aria-labelledby="role">
          <div className="grid gap-x-12 gap-y-4 md:grid-cols-[1fr_1.2fr]">
            <h2 id="role" className="font-serif text-3xl leading-[1.1] tracking-tight text-stone-900 md:text-5xl">
              Notre rôle : <span className="italic text-stone-500">vous accompagner jusqu’à la signature.</span>
            </h2>
            <div className="text-lg leading-relaxed text-stone-800 md:text-xl md:leading-relaxed">
              <p>
                Loftissime n’est pas une agence et ne vend aucun bien : chaque bien reste vendu par son propriétaire ou par son agence. Nous, nous sommes à vos côtés : nous expliquons, nous faisons visiter, nous vous aidons à vous poser les bonnes questions.
              </p>
              <p className="mt-4">La masterclass et la newsletter sont gratuites. Votre adresse ne sert qu’à vous écrire.</p>
            </div>
          </div>
        </section>

        {/* la conviction, seule et en grand : c'est la phrase qu'on retient */}
        <section className="mt-20 bg-[#F6CF4E] px-7 py-10 md:mt-28 md:px-14 md:py-16">
          <p className="text-[15px] font-medium text-stone-800">Notre conviction</p>
          <p className={`mt-5 max-w-4xl text-[2.3rem] leading-[1.15] text-stone-900 md:text-[3.4rem] ${feutre.className}`}>
            Habiter un lieu qui ne ressemble à aucun autre n’est pas réservé à quelques-uns. Il faut oser, faire ses comptes et être bien accompagné. Alors on y arrive.
          </p>
        </section>
      </main>
    </div>
  );
}
