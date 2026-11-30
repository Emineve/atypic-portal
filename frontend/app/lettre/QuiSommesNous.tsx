import SiteHeader from '../SiteHeader';
import Fusain, { type FusainKind } from '../equipe/Fusain';
import { NEWSLETTERS } from '../../lib/newsletters';

// « Pourquoi Loftissime ? », version du site tant qu'il vit par sa newsletter.
// La page se lit de haut en bas : le constat (des lieux éparpillés, montrés par les douze matières),
// ce que nous faisons (trois verbes, puis les gens de métier), le nom, notre rôle, la conviction.
// Le ton : on accompagne l'acheteur, on ne lui fait jamais peur et on n'oppose Loftissime à personne.

// Les douze matières des thèmes, posées de travers : des lieux éparpillés
const PENCHE = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2', 'rotate-1', 'rotate-2', '-rotate-3', 'rotate-1', '-rotate-2', 'rotate-3', '-rotate-1'];
const DECALE = ['translate-y-1', '-translate-y-2', 'translate-y-3', '-translate-y-1', 'translate-y-2', '-translate-y-3', '-translate-y-1', 'translate-y-2', '-translate-y-2', 'translate-y-3', '-translate-y-1', 'translate-y-1'];

// Trois verbes, dans l'ordre où les choses se font
const GESTES: [string, string][] = [
  ['Nous cherchons.', 'Un atelier, une ancienne imprimerie, une péniche : nous repérons les biens qui sortent de l’ordinaire.'],
  ['Nous visitons.', 'Sur place, avec ceux dont c’est le métier, pour comprendre le lieu et imaginer ce qu’on peut en faire.'],
  ['Nous faisons les comptes.', 'Le prix, les frais, les travaux, puis ce que cela représente chaque mois. Pour décider sereinement.'],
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
    <div className="min-h-screen bg-[#FCFBF8] font-sans text-[#3A2E2A]">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:pt-20">
        <h1 className="font-serif text-[2.6rem] leading-[1.02] tracking-tight text-stone-900 md:text-7xl">
          Pourquoi <span className="italic text-stone-500">Loftissime ?</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700 md:mt-8 md:text-2xl md:leading-relaxed">
          Parce que les lieux qui ne ressemblent à aucun autre existent, et que l’on passe à côté.
        </p>

        {/* le constat : douze matières, douze lieux, éparpillés */}
        <section className="mt-12 md:mt-20" aria-labelledby="constat">
          <ul aria-hidden className="grid grid-cols-4 gap-x-3 gap-y-6 px-1 sm:grid-cols-6 md:gap-5 lg:grid-cols-12">
            {NEWSLETTERS.map((n, i) => (
              <li key={n.slug} className={`${PENCHE[i % 12]} ${DECALE[i % 12]}`}>
                <span className="block aspect-[4/5] rounded-[10px] border-2 border-stone-900 shadow-[3px_3px_0_#3A2E2A]" style={n.matiere} />
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-x-12 gap-y-4 md:mt-16 md:grid-cols-[1fr_1.2fr]">
            <h2 id="constat" className="font-serif text-3xl leading-[1.1] tracking-tight text-stone-900 md:text-5xl">
              Ces lieux existent. <span className="italic text-stone-500">Ils sont éparpillés.</span>
            </h2>
            <p className="text-lg leading-relaxed text-stone-800 md:text-xl md:leading-relaxed">
              Un atelier sous verrière, une ancienne imprimerie, une péniche, un dernier étage ouvert sur les toits. Quand on en trouve un, on hésite : est-ce le bon, à quoi faut-il penser, par où commencer ?
            </p>
          </div>
        </section>

        {/* ce que nous faisons : trois verbes, puis les gens de métier */}
        <section className="mt-20 border-t border-stone-900 pt-4 md:mt-28" aria-labelledby="faisons">
          <h2 id="faisons" className="font-serif text-3xl leading-[1.1] md:text-4xl">
            Ce que <span className="italic text-stone-500">nous faisons.</span>
          </h2>
          <ol className="mt-8 grid gap-x-10 gap-y-8 md:mt-12 md:grid-cols-3">
            {GESTES.map(([verbe, texte]) => (
              <li key={verbe}>
                <span aria-hidden className="block text-2xl text-[#F6CF4E]">✦</span>
                <h3 className="mt-2 font-serif text-[1.9rem] leading-[1.1] tracking-tight text-stone-900 md:text-[2.2rem]">{verbe}</h3>
                <p className="mt-3 text-lg leading-relaxed text-stone-700">{texte}</p>
              </li>
            ))}
          </ol>

          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:mt-16 md:grid-cols-5 md:gap-x-5">
            {METIERS.map(([nom, kind]) => (
              <li key={kind}>
                <span className="block overflow-hidden rounded-[12px] border-2 border-stone-900 shadow-[4px_4px_0_#3A2E2A]">
                  <Fusain kind={kind} className="block w-full" />
                </span>
                <span className="mt-3 block font-serif text-xl italic text-stone-500">{nom}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-stone-800 md:text-xl md:leading-relaxed">
            Puis nous vous le racontons dans notre newsletter : douze numéros par an, un thème par mois.{' '}
            <a href="/equipe" className="font-medium text-stone-900 underline underline-offset-4 decoration-stone-400">Découvrir l’équipe</a>
          </p>
        </section>

        {/* le nom : le loft, puis son superlatif */}
        <section className="mt-20 border-t border-stone-900 pt-4 md:mt-28" aria-labelledby="nom">
          <h2 id="nom" className="font-serif text-3xl leading-[1.1] md:text-4xl">
            Le <span className="italic text-stone-500">nom.</span>
          </h2>
          <p aria-hidden className="mt-8 font-logo text-[3.4rem] font-semibold leading-none tracking-tight md:mt-12 md:text-[8.5rem]">
            <span className="text-stone-300">loft</span>
            <span className="text-stone-900">issime.</span>
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-800 md:mt-8 md:text-xl md:leading-relaxed">
            Loftissime, comme un superlatif : le loft, et tout ce qui lui ressemble, en plus haut, en plus lumineux, en plus rare.
          </p>
        </section>

        {/* notre rôle : dit simplement, sans rien opposer à personne */}
        <section className="mt-20 border-t border-stone-900 pt-4 md:mt-28" aria-labelledby="role">
          <div className="grid gap-x-12 gap-y-4 md:grid-cols-[1fr_1.2fr]">
            <h2 id="role" className="font-serif text-3xl leading-[1.1] tracking-tight text-stone-900 md:text-5xl">
              Notre rôle : <span className="italic text-stone-500">raconter et accompagner.</span>
            </h2>
            <div className="text-lg leading-relaxed text-stone-800 md:text-xl md:leading-relaxed">
              <p>
                Loftissime est un média. Chaque bien reste vendu par son propriétaire ou par son agence : nous, nous le racontons, et nous vous aidons à vous poser les bonnes questions.
              </p>
              <p className="mt-4">Votre adresse ne sert qu’à vous écrire.</p>
            </div>
          </div>
        </section>

        {/* la conviction, seule et en grand : c'est la phrase qu'on retient */}
        <section className="mt-20 rounded-[14px] border-2 border-stone-900 bg-[#F6CF4E] px-7 py-10 shadow-[6px_6px_0_#3A2E2A] md:mt-28 md:px-14 md:py-16">
          <p className="text-[15px] font-medium text-stone-800">Notre conviction</p>
          <p className="mt-4 max-w-4xl font-serif text-3xl leading-[1.15] tracking-tight text-stone-900 md:text-5xl md:leading-[1.1]">
            Habiter un lieu qui ne ressemble à aucun autre n’est pas réservé à quelques-uns. <span className="italic">Il faut oser, faire ses comptes et être bien accompagné. Alors on y arrive.</span>
          </p>
          <p className="mt-8">
            <a href="/#recevoir" className="inline-block rounded-full border-2 border-stone-900 bg-white px-6 py-3 text-[15px] font-medium text-stone-900 shadow-[3px_3px_0_#3A2E2A]">Recevoir la newsletter</a>
          </p>
        </section>
      </main>
    </div>
  );
}
