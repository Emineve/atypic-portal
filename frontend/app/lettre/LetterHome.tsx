import Link from 'next/link';
import SiteHeader from '../SiteHeader';
import { publishedArticles } from '../../lib/guide';
import { typo } from '../../lib/typo';
import { MOIS, NEWSLETTERS, themeDe } from '../../lib/newsletters';
import { ARTICLES_DU_THEME, sujetCourt } from '../../lib/themeArticles';
import { getAnnoncesParTheme, type AnnonceReperee } from '../../lib/themeAnnonces';
import { peauDe, photoAccueilDe, slugDuMoment } from '../../lib/peaux';
import Ouverture from './Ouverture';
import Mesure from './Mesure';
import { EXEMPLES_ACTIFS } from '../../lib/lettreExemples';
import type { LetterItem } from './LetterView';
import { getIssue, getIssues } from '../../lib/lettre';

// L'accueil du mode lettre est le générique de la série. De haut en bas : l'ouverture dans la peau du thème du mois
// (sa photo quand il en a une, sinon son mur), les douze matières en mosaïque, les annonces du moment tous thèmes confondus,
// quelques articles, les biens parus dans la newsletter quand il y en a, les questions, et l'abonnement sur fond jaune.

// Les questions de l'accueil : ce qu'est le site, ce qu'est sa newsletter, ce qu'on fait de l'adresse e-mail
const QUESTIONS: [string, string][] = [
  ['Qu’est-ce que Loftissime ?', 'Loftissime accompagne ceux qui veulent acheter un bien atypique. Il édite une fois par mois une newsletter, sur un thème différent à chaque numéro : les biens à rénover, les lofts, les ateliers d’artistes, les péniches… Avec toujours le même objectif : vous accompagner, vous rassurer et vous aider à vous poser les bonnes questions, pour oser acheter un bien qui ne ressemble à aucun autre.'],
  ['Que trouve-t-on dans un numéro ?', 'Chaque numéro a son thème : Béton ciré, le premier, est consacré aux biens atypiques à rénover. À chaque fois, nous poussons la porte d’un bien : la visite en vidéo, ce qu’on peut en faire, ce qu’il coûte vraiment, travaux et mensualité compris, et le point à vérifier avant de signer.'],
  ['Qui sont nos experts ?', 'Un architecte, un entrepreneur du bâtiment, un courtier en crédit et un notaire, les mêmes d’un numéro à l’autre. Seul le négociateur immobilier change chaque mois. Chacun intervient dans son domaine et s’engage sur ce qu’il avance.'],
  ['Quand paraît la newsletter ?', 'Une fois par mois, douze fois par an. Chaque mois a son thème : les biens à rénover, les lofts, les ateliers d’artistes, les derniers étages, les péniches… Le calendrier complet est sur cette page.'],
  ['Est-ce que Loftissime vend les biens ?', 'Non. Loftissime n’est pas une agence. Les biens présentés sont vendus, pour l’essentiel, par l’intermédiaire d’une agence, et parfois en direct par leur propriétaire.'],
  ['L’abonnement est-il payant ?', 'Non, la newsletter de Loftissime est gratuite.'],
  ['Que faites-vous de mon adresse e-mail ?', 'Elle sert à vous envoyer la newsletter, rien d’autre. Elle n’est ni vendue ni transmise, et chaque numéro contient un lien pour se désinscrire en un clic.'],
];

// Les grands titres : la même police étroite et très grasse que sur les pages thème
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const H2 = 'text-[2.6rem] leading-[0.95] md:text-6xl lg:text-7xl';
const BLOC = 'px-6 py-16 md:py-24';
const LARGEUR = 'mx-auto max-w-6xl';
const Maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const euros = (n: number | null) => (n == null ? '' : n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €');

// La vignette d'un bien paru dans la lettre : même gabarit que les vignettes d'annonces du site, avec le dessin à la
// place de la photo. On n'entre pas dans une fiche : le seul lien mène à l'annonce de l'agence ou du propriétaire.
function BienCard({ b }: { b: LetterItem }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[14px] border border-stone-200 bg-white">
      <div className="flex aspect-[3/2] items-center justify-center border-b border-stone-900 bg-white sm:aspect-[4/3]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 23px, rgba(33,28,21,.06) 23px 24px), repeating-linear-gradient(90deg, transparent 0 23px, rgba(33,28,21,.06) 23px 24px)' }}>
        {b.kind !== 'aucun' ? (
          // le trait tremble un peu et le jaune devient gris : un croquis fait à la main, sur papier quadrillé
          <span className="block h-[82%]" style={{ filter: 'url(#main-levee) grayscale(1) contrast(1.2)' }}>
            <Mesure kind={b.kind} valeur={b.valeur} className="block h-full w-auto" />
          </span>
        ) : (
          <span className="px-6 text-center font-serif text-2xl italic leading-tight text-stone-900">{b.mesure}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-serif text-2xl leading-tight text-stone-900">{b.mesure}</p>
        {b.mesure_detail && <p className="font-serif text-lg italic leading-tight text-stone-500">{b.mesure_detail}</p>}
        <p className="mt-3 text-sm text-stone-600">
          {b.lieu}
          {b.surface && <span className="text-stone-500">, {b.surface}</span>}
        </p>
        <p className="mt-auto pt-4 font-serif text-xl lining-nums text-stone-900">{euros(b.prix)}</p>
        {b.agency_url && (
          <p className="mt-2 text-sm">
            <a href={b.agency_url} target="_blank" rel="noreferrer" className="text-stone-900 underline underline-offset-4 decoration-stone-400 hover:decoration-stone-900">
              Voir l’annonce
            </a>
          </p>
        )}
      </div>
    </article>
  );
}

// Les articles de l'accueil tournent tout seuls : le dernier article publié, puis deux articles du thème du moment, qui changent chaque jour.
function articlesUne(slug: string) {
  const tous = publishedArticles();
  const maintenant = new Date();
  const slugs = ARTICLES_DU_THEME[slug] ?? [];
  const dernier = tous[0];
  const duTheme = slugs.map((x) => tous.find((a) => a.slug === x)).filter((a): a is NonNullable<typeof a> => !!a && a.slug !== dernier?.slug);
  // le jour sert de compteur : la liste avance d'un cran par jour et revient au début
  const jour = Math.floor((maintenant.getTime() + 3600000) / 86400000);
  const tournants = duTheme.length <= 2 ? duTheme : [0, 1].map((k) => duTheme[(jour + k) % duTheme.length]);
  return [dernier, ...tournants].filter((a): a is NonNullable<typeof a> => !!a);
}

export default async function LetterHome() {
  const parus = (await getIssues()).filter((i) => i.paru);
  // Les biens parus dans la newsletter : rien tant qu'aucun numéro n'est paru
  const exemples = parus.length === 0 && EXEMPLES_ACTIFS;
  const full = exemples ? [] : await Promise.all(parus.slice(0, 2).map((i) => getIssue(i.numero)));
  const biens: LetterItem[] = full.flatMap((d) => (d ? d.items : []));

  const slug = slugDuMoment();
  const theme = themeDe(slug);
  const peau = peauDe(slug);
  const mois = MOIS[theme.mois - 1];
  const deMois = /^[aeiouéèh]/i.test(mois) ? `d’${mois}` : `de ${mois}`;
  const filet = { borderColor: peau.encre };

  // Les annonces du moment, tous thèmes confondus : on en prend une par thème à tour de rôle, en commençant par le thème du mois
  const toutes = await getAnnoncesParTheme();
  const parTheme = NEWSLETTERS.map((n) => ({ n, liste: toutes[n.slug] || [] }));
  parTheme.sort((a, b) => Number(b.n.slug === slug) - Number(a.n.slug === slug));
  const annonces: { a: AnnonceReperee; nom: string }[] = [];
  for (let rang = 0; rang < 3 && annonces.length < 6; rang++) {
    for (const { n, liste } of parTheme) {
      if (liste[rang] && annonces.length < 6 && !annonces.some((x) => x.a.url === liste[rang].url)) annonces.push({ a: liste[rang], nom: n.nom });
    }
  }
  const total = parTheme.reduce((t, x) => t + x.liste.length, 0);
  const articles = articlesUne(slug);

  return (
    <div className="min-h-screen overflow-x-clip font-sans" style={{ backgroundColor: peau.papier, color: peau.encre }}>
      <SiteHeader apparait />
      {/* le filtre qui donne aux croquis des vignettes leur trait à main levée */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="main-levee" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="bruit" />
          <feDisplacementMap in="SourceGraphic" in2="bruit" scale="3.4" />
        </filter>
      </svg>

      <Ouverture peau={peau} photo={photoAccueilDe(slug)}>
        <p className="text-lg font-semibold md:text-xl">Acheter un bien atypique, simplement</p>
        <h1 className="mt-3 text-[19vw] leading-[0.84] md:text-[10.5rem] lg:text-[14.5rem]" style={{ ...TITRE, fontStretch: '68%', letterSpacing: '-0.03em' }}>loftissime.</h1>
        <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight md:mt-9 md:text-[2.2rem]">
          Une newsletter, douze thèmes, un par mois. En {mois} : {theme.nom}, {sujetCourt(slug).toLowerCase()}.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 md:mt-12">
          <Link href="/recevoir" data-recevoir className="bg-[#F6CF4E] px-7 py-5 text-xl font-extrabold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">
            Recevoir la newsletter
          </Link>
          <Link href={`/theme/${slug}`} className="px-7 py-5 text-xl font-extrabold" style={{ backgroundColor: peau.encre, color: peau.papier }}>
            Voir le numéro {deMois}
          </Link>
        </div>
      </Ouverture>

      {/* les douze matières : le calendrier de l'année, en grands pavés bord à bord */}
      <section aria-labelledby="douze-matieres">
        <div className="px-6 pb-10 pt-16 md:pb-12 md:pt-24">
          <div className={LARGEUR}>
            <h2 id="douze-matieres" className={H2} style={TITRE}>Douze thèmes</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">pour ceux qui aiment les biens qui sortent de l’ordinaire.</p>
          </div>
        </div>
        {/* chaque pavé : la matière sur toute la surface, et le texte sur deux étiquettes pleines pour qu'il ne croise jamais les joints (proposition A, choisie par Evrard) */}
        <ul className="grid grid-cols-2 gap-[3px] bg-[#1f1e1c] lg:grid-cols-3">
          {NEWSLETTERS.map((n) => {
            const p = peauDe(n.slug);
            return (
              <li key={n.slug} className="flex">
                <Link href={`/theme/${n.slug}`} className="group flex h-48 w-full flex-col items-start justify-end gap-1.5 p-3 sm:h-64 sm:gap-2 sm:p-6 md:h-80" style={p.mur}>
                  <span className="border-2 border-[#1f1e1c] bg-[#F4F2EE] px-2 py-1 text-sm leading-none text-[#1f1e1c] sm:px-3 sm:py-1.5 sm:text-lg" style={GRAS}>n° {n.mois} · {n.nom}</span>
                  {/* le sujet : chaque ligne porte son propre fond noir, ajusté au texte, même quand il passe sur deux lignes */}
                  <span className="text-[1.45rem] leading-[1.42] sm:text-[2.2rem] md:text-[2.6rem]" style={TITRE}>
                    <span className="box-decoration-clone bg-[#1f1e1c] px-2.5 py-1 text-white sm:px-4 sm:py-1.5 [@media(hover:hover)]:group-hover:bg-[#F6CF4E] [@media(hover:hover)]:group-hover:text-[#1f1e1c]">{sujetCourt(n.slug)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {annonces.length > 0 && (
        <section className={BLOC} aria-labelledby="annonces-moment">
          <div className={LARGEUR}>
            <h2 id="annonces-moment" className={H2} style={TITRE}>Les annonces du moment</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: peau.gris }}>
              Des biens repérés chez les agences ou les particuliers, que nous n’avons pas visités. {total > annonces.length ? `${total} annonces en ce moment, classées par thème.` : 'Tous thèmes confondus.'}
            </p>
            <ul className="mt-10 border-y-[3px] md:mt-14" style={filet}>
              {annonces.map(({ a, nom }, i) => (
                <li key={a.url} className={i === 0 ? '' : 'border-t'} style={filet}>
                  <a href={a.url} target="_blank" rel="noopener noreferrer nofollow" className="group flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-7 md:py-8">
                    <span className="min-w-0 flex-[1_1_26rem]">
                      <span className="block text-base font-bold">{nom}</span>
                      <span className="mt-1 block text-[1.75rem] leading-[1.05] md:text-[2.4rem]" style={GRAS}>{a.lieu}</span>
                      <span className="mt-2 block text-lg leading-snug" style={{ color: peau.gris }}>
                        {[`${a.type}${a.travaux ? `, ${a.travaux}` : ''}`, a.surface].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                    <span className="flex flex-col items-start gap-3 md:items-end">
                      <span className="text-[1.75rem] leading-none md:text-[2.4rem]" style={{ ...TITRE, wordSpacing: '0.16em', letterSpacing: '0' }}>{a.prix ? a.prix.replace(/\s/g, '\u00a0') : 'Prix sur demande'}</span>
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
        <section className={BLOC} aria-labelledby="a-lire" style={{ backgroundColor: peau.encre, color: peau.papier }}>
          <div className={LARGEUR}>
            <h2 id="a-lire" className={H2} style={TITRE}>À lire</h2>
            <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/guide/${a.slug}`} className="group block border-t-[3px] border-[#F6CF4E] pt-5">
                    <span className="block text-[1.6rem] leading-[1.12] underline-offset-4 group-hover:underline" style={GRAS}>{typo(a.title)}</span>
                    <span className="mt-3 block text-base" style={{ color: peau.moyen }}>{a.category} · {a.readMinutes} min de lecture</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10">
              <Link href="/guide" className="inline-block border-2 px-5 py-3 text-base font-bold" style={{ borderColor: peau.papier }}>Tous les articles</Link>
            </p>
          </div>
        </section>
      )}

      {biens.length > 0 && (
        <section className={BLOC} aria-labelledby="biens-une" style={{ backgroundColor: peau.moyen }}>
          <div className={LARGEUR}>
            <h2 id="biens-une" className={H2} style={TITRE}>Nos biens à la une</h2>
            <p className="mt-5 text-lg" style={{ color: peau.gris }}>Parus dans la newsletter.</p>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {biens.map((b) => (
                <li key={b.id}>
                  <BienCard b={b} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={BLOC} aria-labelledby="questions">
        <div className={LARGEUR}>
          <h2 id="questions" className={H2} style={TITRE}>Vos questions fréquentes</h2>
          <div className="mt-8 max-w-3xl border-t-[3px]" style={filet}>
            {QUESTIONS.map(([q, r], i) => (
              <details key={q} open={i === 0} className="group border-b" style={filet}>
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-[1.4rem] leading-snug outline-none focus-visible:underline md:text-[1.6rem] [&::-webkit-details-marker]:hidden" style={GRAS}>
                  <span>{q}</span>
                  <span aria-hidden className="text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 text-lg leading-relaxed" style={{ color: peau.gris }}>{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* l'abonnement : le seul endroit où le jaune prend toute la place */}
      <section className="bg-[#F6CF4E] px-6 py-20 text-[#1f1e1c] md:py-28" aria-labelledby="choisir">
        <div className={`${LARGEUR} flex flex-wrap items-end justify-between gap-10`}>
          <div className="min-w-0 flex-[1_1_30rem]">
            <h2 id="choisir" className="text-[3.2rem] leading-[0.9] md:text-[5.5rem] lg:text-[7rem]" style={TITRE}>Choisissez vos thèmes</h2>
            <p className="mt-6 max-w-xl text-xl leading-snug">Vous recevez les numéros qui vous intéressent. Un numéro par mois, gratuit.</p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Link href="/recevoir" className="bg-[#1f1e1c] px-8 py-5 text-xl font-extrabold text-[#F6CF4E] [@media(hover:hover)]:hover:bg-black">
              Je m’abonne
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
