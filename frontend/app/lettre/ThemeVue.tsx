import Link from 'next/link';
import SiteHeader from '../SiteHeader';
import Recevoir from './Recevoir';
import { Verriere } from './Beton';
import { dateLettre } from './LetterView';
import { GUIDE_ARTICLES } from '../../lib/guide';
import { ARTICLES_DU_THEME, SUJET_DU_THEME } from '../../lib/themeArticles';
import { agencesDe, jourEnClair, type AnnonceReperee } from '../../lib/themeAnnonces';
import { typo } from '../../lib/typo';
import type { IssueRow } from '../../lib/lettre';
import { MOIS, NEWSLETTERS, themeDe, type Newsletter } from '../../lib/newsletters';



// La page du prochain numéro : son thème, à qui il s'adresse, ce qu'on y trouve, et l'inscription.
// En dessous, les numéros déjà parus, quand il y en a. Même fond et même air que l'accueil.

const TEMPS: [string, string][] = [
  ['Le bien à la une', 'Un bien atypique visité pour vous, en vidéo.'],
  ['Aujourd’hui, demain', 'Le lieu tel qu’il est, et le projet dessiné par un architecte.'],
  ['L’addition', 'Le prix, les frais, les travaux, puis ce que cela coûte chaque mois.'],
  ['Avant la promesse', 'Le point à vérifier pour ce bien-là, avant de s’engager.'],
];

// Ce qui est propre à chaque thème, en deux phrases : ce qu'on y fait, et pourquoi il porte ce nom. Complété thème après thème.
const PROPOS: Record<string, { pour: string; nom: string }> = {
  'beton-cire': {
    pour: 'Un atelier fatigué, une ancienne boutique, un plateau resté brut : les plus beaux lieux sont souvent ceux qui font le plus hésiter. Nous en visitons un avec un architecte, un entrepreneur et un courtier, pour savoir ce qu’il peut devenir et ce qu’il coûtera une fois les travaux finis.',
    nom: 'Le béton ciré, c’est le sol que l’on coule quand tout est à refaire : brut au départ, superbe à l’arrivée.',
  },
};

const LIEN = 'font-medium text-stone-900 underline underline-offset-4 decoration-stone-400 [@media(hover:hover)]:hover:decoration-[#F6CF4E]';

// La page d'un thème, de haut en bas : la matière et l'inscription, un sommaire, les annonces du moment,
// les articles, les agences qui vendent ces biens, puis ce que contient le numéro.
// La page d'un thème : habillée de sa matière, elle dit à qui il s'adresse, ce qu'on y trouve, et propose l'inscription.
export default function ThemeVue({ theme, parus = [], annonces = [], source }: { theme: Newsletter; parus?: IssueRow[]; annonces?: AnnonceReperee[]; source: string }) {
  const mois = MOIS[theme.mois - 1];
  // « de janvier », mais « d’avril », « d’août », « d’octobre »
  const deMois = /^[aeiouéèh]/i.test(mois) ? `d’${mois}` : `de ${mois}`;
  const propos = PROPOS[theme.slug];
  // les articles du site qui touchent ce thème, dans l'ordre choisi
  const articles = (ARTICLES_DU_THEME[theme.slug] || [])
    .map((slug) => GUIDE_ARTICLES.find((x) => x.slug === slug))
    .filter((x): x is (typeof GUIDE_ARTICLES)[number] => Boolean(x));

  const agences = agencesDe(annonces);
  // la mise à jour la plus récente parmi les annonces affichées
  const maj = jourEnClair(annonces.map((a) => a.maj || '').sort().pop());

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FCFBF8] font-sans text-stone-900">
      <SiteHeader />
      {/* le haut de page est posé sur la matière du thème : le titre sur une carte de papier, l'inscription à côté */}
      <div className="relative -mt-7 overflow-hidden rounded-t-[28px] md:-mt-9 md:rounded-t-[36px]" style={theme.matiere}>
        <section className="mx-auto grid max-w-6xl items-stretch gap-x-10 gap-y-8 px-6 py-10 md:py-16 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-[18px] border-2 border-stone-900 bg-[#FCFBF8] p-7 shadow-[6px_6px_0_#3A2E2A] md:p-10">
            <p className="text-sm text-stone-500">Le numéro {deMois}</p>
            <h1 className="mt-3 font-serif text-6xl italic leading-[0.95] tracking-tight md:text-7xl lg:text-[5.5rem]">{theme.nom}</h1>
            <p className="mt-6 font-serif text-3xl leading-tight md:text-4xl">{theme.sujet}</p>
            {propos && (
              <>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone-700">{propos.pour}</p>
                <p className="mt-4 max-w-xl font-serif text-lg italic leading-snug text-stone-500">{propos.nom}</p>
              </>
            )}
          </div>
          <div className="self-center">
            <Recevoir source={source} titre={<>Abonnez-vous gratuitement pour recevoir <em>{theme.nom}</em> et {theme.mois === 1 ? 'les numéros suivants' : 'tous les autres numéros'}.</>} />
          </div>
        </section>
      </div>

      <main className="mx-auto max-w-6xl px-6 pb-24">
        {/* le sommaire de la page : ce qu'on y trouve, avec le compte de chaque bloc */}
        <nav aria-label="Sur cette page" className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-[15px] md:mt-14">
          {annonces.length > 0 && <a href="#annonces" className={LIEN}>{annonces.length} {annonces.length > 1 ? 'annonces' : 'annonce'}</a>}
          {articles.length > 0 && <a href="#articles" className={LIEN}>{articles.length} {articles.length > 1 ? 'articles' : 'article'}</a>}
          {agences.length > 0 && <a href="#agences" className={LIEN}>{agences.length} {agences.length > 1 ? 'agences' : 'agence'}</a>}
          <a href="#numero" className={LIEN}>Le numéro {deMois}</a>
        </nav>

        {annonces.length > 0 && (
          <section id="annonces" className="mt-14 scroll-mt-28 md:mt-20" aria-labelledby="titre-annonces">
            <div className="grid gap-x-12 gap-y-3 border-t border-stone-900 pt-4 md:grid-cols-[1fr_1.4fr]">
              <div>
                <h2 id="titre-annonces" className="font-serif text-3xl leading-[1.1] md:text-4xl">
                  Les annonces <span className="italic text-stone-500">du moment.</span>
                </h2>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-stone-500">
                  Des biens repérés pour ce thème, que nous n’avons pas visités. Chaque lien mène à l’annonce, chez l’agence qui le vend.
                  {maj ? ` Mise à jour du ${maj}.` : ''}
                </p>
              </div>
              <ul className="border-b border-stone-200">
                {annonces.map((a, i) => (
                  <li key={a.url} className={i === 0 ? '' : 'border-t border-stone-200'}>
                    <a href={a.url} target="_blank" rel="noopener noreferrer nofollow" className="group grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[1fr_auto] md:py-5">
                      <span>
                        <span className="block text-[15px] text-stone-500">{[a.lieu, a.surface].filter(Boolean).join(' · ')}</span>
                        <span className="mt-1 block font-serif text-[1.3rem] leading-snug text-stone-900 underline-offset-4 group-hover:underline md:text-[1.5rem]">
                          {a.type}{a.travaux ? `, ${a.travaux}` : ''}
                        </span>
                      </span>
                      {a.prix && <span className="font-serif text-[1.3rem] text-stone-900 sm:pt-6 sm:text-right md:text-[1.5rem]">{a.prix}</span>}
                      <span className="text-[15px] text-stone-700 sm:col-span-2">
                        {a.agence.toLowerCase() === 'particulier' ? 'Vendu par son propriétaire' : `Voir l’annonce chez ${a.agence}`} <span aria-hidden>↗</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {articles.length > 0 && (
          <section id="articles" className="mt-20 scroll-mt-28 md:mt-28" aria-labelledby="a-lire">
            <div className="grid gap-x-12 gap-y-3 border-t border-stone-900 pt-4 md:grid-cols-[1fr_1.4fr]">
              <h2 id="a-lire" className="font-serif text-3xl leading-[1.1] md:text-4xl">
                Nos articles{' '}
                <span className="italic text-stone-500">
                  {(() => {
                    const s = SUJET_DU_THEME[theme.slug] || '';
                    if (!s) return 'sur le thème du mois.';
                    const nom = s.replace(/^(des|du)\s+/, '').replace(/,? (et )?des /g, (m) => (m.includes('et') ? ' et ' : ', '));
                    return `sur ${s.startsWith('du ') ? 'le' : 'les'} «\u00a0${nom}\u00a0»`;
                  })()}
                </span>
              </h2>
              <ul className="border-b border-stone-200">
                {articles.map((a, i) => (
                  <li key={a.slug} className={i === 0 ? '' : 'border-t border-stone-200'}>
                    <Link href={`/guide/${a.slug}`} className="group block py-4 md:py-5">
                      <span className="block text-[15px] text-stone-500">{a.category} · {a.readMinutes} min de lecture</span>
                      <span className="mt-1 block font-serif text-[1.3rem] leading-snug text-stone-900 underline-offset-4 group-hover:underline md:text-[1.5rem]">{typo(a.title)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {agences.length > 0 && (
          <section id="agences" className="mt-20 scroll-mt-28 md:mt-28" aria-labelledby="titre-agences">
            <div className="grid gap-x-12 gap-y-3 border-t border-stone-900 pt-4 md:grid-cols-[1fr_1.4fr]">
              <div>
                <h2 id="titre-agences" className="font-serif text-3xl leading-[1.1] md:text-4xl">
                  Les agences <span className="italic text-stone-500">qui vendent ces biens.</span>
                </h2>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-stone-500">Celles chez qui nous avons repéré une annonce sur ce thème.</p>
              </div>
              <ul className="border-b border-stone-200">
                {agences.map((g, i) => (
                  <li key={g.nom} className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 md:py-5 ${i === 0 ? '' : 'border-t border-stone-200'}`}>
                    <span>
                      <span className="block font-serif text-[1.3rem] leading-snug text-stone-900 md:text-[1.5rem]">{g.nom}</span>
                      <span className="mt-1 block text-[15px] text-stone-500">{g.biens} {g.biens > 1 ? 'biens repérés' : 'bien repéré'}</span>
                    </span>
                    {g.site && (
                      <a href={g.site} target="_blank" rel="noopener noreferrer nofollow" className={LIEN}>
                        Voir le site <span aria-hidden>↗</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="numero" className="mt-20 scroll-mt-28 md:mt-28" aria-labelledby="dans-ce-numero">
          <div className="grid gap-x-12 gap-y-3 border-t border-stone-900 pt-4 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 id="dans-ce-numero" className="font-serif text-3xl leading-[1.1] md:text-4xl">
                Dans ce numéro, <span className="italic text-stone-500">quatre temps.</span>
              </h2>
              <figure className="mt-6 max-w-sm md:mt-8">
                <div className="overflow-hidden rounded-[14px]">
                  <Verriere label={`La visite filmée du numéro ${theme.nom}`} />
                </div>
                <figcaption className="mt-3 text-sm text-stone-500">Dans chaque numéro, la visite en vidéo.</figcaption>
              </figure>
            </div>
            <ol>
              {TEMPS.map(([titre, texte], i) => (
                <li key={titre} className="flex gap-5 border-b border-stone-200 py-5 first:pt-1">
                  <span className="w-7 shrink-0 font-serif text-2xl italic text-stone-500">{i + 1}.</span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight">{titre}</span>
                    <span className="mt-1 block text-lg leading-relaxed text-stone-700">{texte}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {parus.length > 0 && (
          <section className="mt-20 md:mt-28" aria-labelledby="parus">
            <h2 id="parus" className="border-t border-stone-900 pt-4 font-serif text-3xl leading-[1.1] md:text-4xl">
              Les numéros parus
            </h2>
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {parus.map((l) => (
                <li key={l.numero}>
                  <Link href={`/lettre/numero-${l.numero}`} className="group block">
                    <span className="block overflow-hidden rounded-[14px]">
                      <Verriere label={`La visite du numéro ${l.numero}`} />
                    </span>
                    <span className="mt-4 block text-sm text-stone-500">
                      {themeDe(NEWSLETTERS[(l.numero - 1) % NEWSLETTERS.length].slug).nom}, n° {l.numero}, {dateLettre(l.date_parution, false)}
                    </span>
                    <span className="mt-1 block font-serif text-2xl leading-tight underline-offset-4 group-hover:underline">{l.titre}</span>
                    {l.resume && <span className="mt-2 block text-[15px] leading-relaxed text-stone-700">{l.resume}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
