import Link from 'next/link';
import SiteHeader from '../SiteHeader';
import { Verriere } from './Beton';
import { dateLettre } from './LetterView';
import { GUIDE_ARTICLES } from '../../lib/guide';
import { ARTICLES_DU_THEME, SUJET_DU_THEME, sujetCourt } from '../../lib/themeArticles';
import { agencesDe, jourEnClair, type AnnonceReperee } from '../../lib/themeAnnonces';
import { typo } from '../../lib/typo';
import type { IssueRow } from '../../lib/lettre';
import { NEWSLETTERS, themeDe, type Newsletter } from '../../lib/newsletters';
import { peauDe, photoDe } from '../../lib/peaux';
import Ouverture from './Ouverture';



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

// Les grands titres : une police étroite et très grasse, la même sur les douze pages
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const H2 = 'text-[2.6rem] leading-[0.95] md:text-6xl lg:text-7xl';
const BLOC = 'px-6 py-16 md:py-24';
const LARGEUR = 'mx-auto max-w-6xl';

// L'icône du site d'une agence, pour la reconnaître d'un coup d'œil dans la liste
function icone(site?: string | null): string {
  try {
    return site ? `https://www.google.com/s2/favicons?domain=${new URL(site).hostname}&sz=128` : '';
  } catch {
    return '';
  }
}

// La page d'un thème prend la peau de sa matière : un mur dessiné en tête, le nom en très grand,
// puis de haut en bas les annonces du moment, les articles, les agences, ce que contient le numéro, et l'abonnement sur fond jaune.
export default function ThemeVue({ theme, parus = [], annonces = [], source }: { theme: Newsletter; parus?: IssueRow[]; annonces?: AnnonceReperee[]; source: string }) {
  const propos = PROPOS[theme.slug];
  const peau = peauDe(theme.slug);
  // les articles du site qui touchent ce thème, dans l'ordre choisi
  const articles = (ARTICLES_DU_THEME[theme.slug] || [])
    .map((slug) => GUIDE_ARTICLES.find((x) => x.slug === slug))
    .filter((x): x is (typeof GUIDE_ARTICLES)[number] => Boolean(x));

  const agences = agencesDe(annonces);
  // la mise à jour la plus récente parmi les annonces affichées
  const maj = jourEnClair(annonces.map((a) => a.maj || '').sort().pop());
  // le sujet du thème, pour le titre des articles : « les biens à rénover », « le haut de gamme »
  const s = SUJET_DU_THEME[theme.slug] || '';
  const sujetArticles = s ? `${s.startsWith('du ') ? 'le' : 'les'} ${s.replace(/^(des|du)\s+/, '').replace(/,? (et )?des /g, (m) => (m.includes('et') ? ' et ' : ', '))}` : '';
  const filet = { borderColor: peau.encre };

  return (
    <div className="min-h-screen overflow-x-clip font-sans" style={{ backgroundColor: peau.papier, color: peau.encre }} data-source={source}>
      <SiteHeader />

      {/* l'ouverture : la photo du thème quand il en a une, sinon le mur de sa matière ; le nom en très grand */}
      <Ouverture peau={peau} photo={photoDe(theme.slug)}>
          {/* dans l'ordre : le numéro et le nom du thème sur une ligne (sans le mois, à la demande d'Evrard), puis en très grand ce qu'on y trouve */}
          <h1>
            <span className="block text-2xl leading-none md:text-4xl" style={GRAS}>n° {theme.mois} · {theme.nom}</span>
            <span className="mt-4 block text-[15vw] leading-[0.88] md:text-[7.5rem] lg:text-[9.5rem]" style={TITRE}>{sujetCourt(theme.slug)}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-2xl font-semibold leading-tight md:mt-9 md:text-[2rem]">{theme.sujet}</p>
          <div className="mt-10 flex flex-wrap gap-3 md:mt-14">
            <Link href={`/recevoir?theme=${theme.slug}#themes`} className="bg-[#F6CF4E] px-6 py-4 text-lg font-bold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">
              Recevoir ce numéro
            </Link>
            {annonces.length > 0 && (
              <a href="#annonces" className="px-6 py-4 text-lg font-bold" style={{ backgroundColor: peau.encre, color: peau.papier }}>
                {annonces.length} {annonces.length > 1 ? 'biens' : 'bien'} à découvrir
              </a>
            )}
            {articles.length > 0 && (
              <a href="#articles" className="px-6 py-4 text-lg font-bold" style={{ backgroundColor: peau.papier, color: peau.encre }}>
                {articles.length} {articles.length > 1 ? 'articles' : 'article'}
              </a>
            )}
          </div>
      </Ouverture>

      {annonces.length > 0 && (
        <section id="annonces" className={`${BLOC} scroll-mt-20`} aria-labelledby="titre-annonces">
          <div className={LARGEUR}>
            <h2 id="titre-annonces" className={H2} style={TITRE}>Les biens à découvrir</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: peau.gris }}>
              Des biens repérés pour ce thème, que nous n’avons pas visités. Chaque lien mène à l’annonce d’origine.
              {maj ? ` Dernière mise à jour, le ${maj}.` : ''}
            </p>
            <ul className="mt-10 border-y-[3px] md:mt-14" style={filet}>
              {annonces.map((a, i) => (
                <li key={a.url} className={i === 0 ? '' : 'border-t'} style={filet}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer nofollow" className="group flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-7 md:py-9">
                    <span className="min-w-0 flex-[1_1_26rem]">
                      <span className="block text-[1.75rem] leading-[1.05] md:text-[2.5rem]" style={GRAS}>{a.lieu}</span>
                      <span className="mt-2 block text-lg leading-snug" style={{ color: peau.gris }}>
                        {[`${a.type}${a.travaux ? `, ${a.travaux}` : ''}`, a.surface].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                    <span className="flex flex-col items-start gap-3 md:items-end">
                      <span className="text-[1.75rem] leading-none md:text-[2.5rem]" style={{ ...TITRE, wordSpacing: '0.16em', letterSpacing: '0' }}>{a.prix ? a.prix.replace(/\s/g, '\u00a0') : 'Prix sur demande'}</span>
                      <span className="border-2 px-4 py-2.5 text-base font-bold [@media(hover:hover)]:group-hover:bg-[#F6CF4E] [@media(hover:hover)]:group-hover:text-[#1f1e1c]" style={filet}>
                        Voir l’annonce <span aria-hidden>↗</span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section id="articles" className={`${BLOC} scroll-mt-20`} aria-labelledby="a-lire" style={{ backgroundColor: peau.encre, color: peau.papier }}>
          <div className={LARGEUR}>
            <h2 id="a-lire" className={H2} style={TITRE}>Nos articles sur {sujetArticles || 'le thème du mois'}</h2>
            <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
              {articles.slice(0, 6).map((a) => (
                <li key={a.slug}>
                  <Link href={`/guide/${a.slug}`} className="group block border-t-[3px] border-[#F6CF4E] pt-5">
                    <span className="block text-[1.6rem] leading-[1.12] underline-offset-4 group-hover:underline" style={GRAS}>{typo(a.title)}</span>
                    <span className="mt-3 block text-base" style={{ color: peau.moyen }}>{a.category} · {a.readMinutes} min de lecture</span>
                  </Link>
                </li>
              ))}
            </ul>
            {articles.length > 6 && (
              <p className="mt-10">
                <Link href="/guide" className="inline-block border-2 px-5 py-3 text-base font-bold" style={{ borderColor: peau.papier }}>Voir les {articles.length} articles</Link>
              </p>
            )}
          </div>
        </section>
      )}

      {agences.length > 0 && (
        <section id="agences" className={`${BLOC} scroll-mt-20`} aria-labelledby="titre-agences" style={{ backgroundColor: peau.moyen }}>
          <div className={LARGEUR}>
            <h2 id="titre-agences" className={H2} style={TITRE}>Les agences qui vendent ces biens</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: peau.gris }}>Celles chez qui nous avons repéré une annonce sur ce thème.</p>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {agences.map((g) => (
                <li key={g.nom} className="flex flex-col gap-2 p-7" style={{ backgroundColor: peau.papier }}>
                  <span className="flex items-center gap-3">
                    {/* le petit logo de l'agence : l'icône de son propre site */}
                    {icone(g.site) && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={icone(g.site)} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 shrink-0 bg-white object-contain p-1" />
                    )}
                    <span className="text-[1.6rem] leading-tight" style={GRAS}>{g.nom}</span>
                  </span>
                  <span className="text-base" style={{ color: peau.gris }}>{g.biens} {g.biens > 1 ? 'biens repérés' : 'bien repéré'}</span>
                  {g.site && (
                    <a href={g.site} target="_blank" rel="noopener noreferrer nofollow" className="mt-2 self-start py-2 text-base font-bold underline underline-offset-4">
                      Voir le site <span aria-hidden>↗</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="numero" className={`${BLOC} scroll-mt-20`} aria-labelledby="dans-ce-numero">
        <div className={LARGEUR}>
          <h2 id="dans-ce-numero" className={H2} style={TITRE}>Dans ce numéro, quatre temps</h2>
          {propos && <p className="mt-6 max-w-3xl text-xl leading-relaxed" style={{ color: peau.gris }}>{propos.pour}</p>}
          <div className="mt-10 grid gap-x-12 gap-y-10 md:mt-14 md:grid-cols-[1fr_1.4fr]">
            <figure className="max-w-sm">
              <Verriere label={`La visite filmée du numéro ${theme.nom}`} />
              <figcaption className="mt-3 text-base" style={{ color: peau.gris }}>Dans chaque numéro, la visite en vidéo.</figcaption>
            </figure>
            <ol className="border-t-[3px]" style={filet}>
              {TEMPS.map(([titre, texte], i) => (
                <li key={titre} className="flex gap-5 border-b py-5" style={filet}>
                  <span className="w-8 shrink-0 text-3xl" style={TITRE}>{i + 1}</span>
                  <span>
                    <span className="block text-[1.6rem] leading-tight" style={GRAS}>{titre}</span>
                    <span className="mt-1 block text-lg leading-relaxed" style={{ color: peau.gris }}>{texte}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {parus.length > 0 && (
        <section className={BLOC} aria-labelledby="parus" style={{ backgroundColor: peau.moyen }}>
          <div className={LARGEUR}>
            <h2 id="parus" className={H2} style={TITRE}>Les numéros parus</h2>
            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {parus.map((l) => (
                <li key={l.numero}>
                  <Link href={`/lettre/numero-${l.numero}`} className="group block">
                    <Verriere label={`La visite du numéro ${l.numero}`} />
                    <span className="mt-4 block text-base" style={{ color: peau.gris }}>
                      {themeDe(NEWSLETTERS[(l.numero - 1) % NEWSLETTERS.length].slug).nom}, n° {l.numero}, {dateLettre(l.date_parution, false)}
                    </span>
                    <span className="mt-1 block text-[1.6rem] leading-tight underline-offset-4 group-hover:underline" style={GRAS}>{l.titre}</span>
                    {l.resume && <span className="mt-2 block text-base leading-relaxed" style={{ color: peau.gris }}>{l.resume}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* l'abonnement : le seul endroit où le jaune prend toute la place */}
      <section className="bg-[#F6CF4E] px-6 py-20 text-[#1f1e1c] md:py-28" aria-labelledby="recevoir-numero">
        <div className={`${LARGEUR} flex flex-wrap items-end justify-between gap-10`}>
          <div className="min-w-0 flex-[1_1_30rem]">
            <h2 id="recevoir-numero" className="text-[3.2rem] leading-[0.9] md:text-[5.5rem] lg:text-[7rem]" style={TITRE}>Recevez ce numéro</h2>
            <p className="mt-6 max-w-xl text-xl leading-snug">Une newsletter, douze thèmes, un par mois. Vous choisissez ceux qui vous intéressent.</p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Link href={`/recevoir?theme=${theme.slug}#themes`} className="bg-[#1f1e1c] px-8 py-5 text-xl font-extrabold text-[#F6CF4E] [@media(hover:hover)]:hover:bg-black">
              Choisir mes thèmes
            </Link>
            <Link href="/annonces" className="text-base underline decoration-2 underline-offset-4 [@media(hover:hover)]:hover:decoration-[#1f1e1c]">
              Non merci, je préfère les appartements comme les autres
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
