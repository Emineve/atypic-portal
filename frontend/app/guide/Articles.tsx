'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import GuideArt, { type GuideArtKey } from './GuideArt';
import { typo } from '../../lib/typo';
import { NEWSLETTERS } from '../../lib/newsletters';
import { SUJET_DU_THEME } from '../../lib/themeArticles';
import { MenuFiltre, champFiltre, libelleFiltre, pastilleFiltre } from '../Filtres';

// La page « Ressources » : une ligne de rubriques, puis la recherche avec un menu des thèmes.
// Les filtres ont le même style que ceux de la page Annonces (app/Filtres.tsx).
// Un choix qui ne donnerait aucun article n'est jamais proposé.

export type ArticleCard = { slug: string; art: GuideArtKey; title: string; description: string; category: string; tags?: string[]; date: string; minutes: number };

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const PAS = 12;

export default function Articles({ articles, rubriques, themes = [] }: { articles: ArticleCard[]; rubriques: { name: string; anchor: string }[]; themes?: string[] }) {
  const [rubrique, setRubrique] = useState('');
  const [tag, setTag] = useState('');
  const [theme, setTheme] = useState('');
  const [q, setQ] = useState('');
  const [max, setMax] = useState(PAS);

  // Une rubrique peut arriver par l'adresse : /guide?rubrique=financement
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get('rubrique');
    const hit = rubriques.find((x) => x.anchor === r);
    if (hit) setRubrique(hit.name);
    // Une étiquette aussi : /guide?tag=Paris%2018e
    const t = new URLSearchParams(window.location.search).get('tag');
    if (t && articles.some((a) => a.tags?.includes(t))) (themes.includes(t) ? setTheme : setTag)(t);
  }, [rubriques, articles, themes]);

  const themesPresents = useMemo(() => themes.filter((t) => articles.some((a) => a.tags?.includes(t))), [articles, themes]);

  // Un article passe-t-il les filtres ? On peut en ignorer un, pour compter ce que donnerait chaque autre choix.
  const mots = useMemo(() => plain(q).split(/\s+/).filter((m) => m.length >= 2), [q]);
  const passe = (a: ArticleCard, sauf?: 'rubrique' | 'tag' | 'theme') =>
    (sauf === 'rubrique' || !rubrique || a.category === rubrique) &&
    (sauf === 'tag' || !tag || !!a.tags?.includes(tag)) &&
    (sauf === 'theme' || !theme || !!a.tags?.includes(theme)) &&
    mots.every((m) => plain(`${a.title} ${a.description} ${(a.tags ?? []).join(' ')}`).includes(m));
  const liste = articles.filter((a) => passe(a));
  // Ce que chaque choix donnerait, compte tenu des autres filtres : on ne montre que ce qui mène à au moins un article
  const parRubrique = (name: string) => articles.filter((a) => passe(a, 'rubrique') && a.category === name).length;
  const parTheme = (t: string) => articles.filter((a) => passe(a, 'theme') && !!a.tags?.includes(t)).length;
  // « Béton ciré » ne dit rien à qui arrive : on ajoute le sujet du thème
  const libelleTheme = (t: string) => {
    const n = NEWSLETTERS.find((x) => x.nom === t);
    const sujet = n ? (SUJET_DU_THEME[n.slug] || '').replace(/^(des|du|de la|de l’|d’)\s*/, '') : '';
    return sujet ? `${t} : ${sujet}` : t;
  };
  const filtres = Boolean(rubrique || tag || theme || q);

  const choisir = (name: string) => {
    setRubrique(name);
    setMax(PAS);
  };
  return (
    <div>
      <div className="hidden sm:block" role="group" aria-labelledby="titre-rubriques">
        <span id="titre-rubriques" className={libelleFiltre}>La rubrique</span>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button type="button" aria-pressed={!rubrique} onClick={() => choisir('')} className={pastilleFiltre(!rubrique)}>Tous</button>
          {rubriques.filter((r) => rubrique === r.name || parRubrique(r.name) > 0).map((r) => (
            <button key={r.anchor} type="button" aria-pressed={rubrique === r.name} onClick={() => choisir(r.name)} className={pastilleFiltre(rubrique === r.name)}>
              {r.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-x-4 gap-y-6 sm:mt-8 sm:grid-cols-[minmax(0,1fr)_18rem]">
        <label className="block">
          <span className={libelleFiltre}>Chercher</span>
          <span className={`${champFiltre} mt-4 flex h-[3.25rem] items-center gap-3 px-4`}>
            <Search aria-hidden className="h-5 w-5 shrink-0" strokeWidth={2.5} />
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setMax(PAS);
              }}
              placeholder="Un mot, un lieu, un type de bien"
              className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-lg font-semibold text-[#1f1e1c] placeholder:font-normal placeholder:text-stone-500 focus:outline-none focus:ring-0"
            />
          </span>
        </label>
        <label className="block sm:hidden">
          <span className={libelleFiltre}>La rubrique</span>
          <span className="mt-4 block">
            <MenuFiltre value={rubrique} onChange={choisir}>
              <option value="">Toutes les rubriques</option>
              {rubriques.filter((r) => rubrique === r.name || parRubrique(r.name) > 0).map((r) => (
                <option key={r.anchor} value={r.name}>{r.name} ({parRubrique(r.name)})</option>
              ))}
            </MenuFiltre>
          </span>
        </label>
        {themesPresents.length > 0 && (
          <label className="block">
            <span className={libelleFiltre}>Le thème</span>
            <span className="mt-4 block">
              <MenuFiltre value={theme} onChange={(v) => { setTheme(v); setMax(PAS); }}>
                <option value="">Tous les thèmes</option>
                {themesPresents.filter((t) => theme === t || parTheme(t) > 0).map((t) => (
                  <option key={t} value={t}>{libelleTheme(t)} ({parTheme(t)})</option>
                ))}
              </MenuFiltre>
            </span>
          </label>
        )}
      </div>

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <p className="font-serif text-3xl text-stone-900" aria-live="polite">
          {liste.length === 0 ? 'Aucun article' : liste.length === 1 ? '1 article' : `${liste.length} articles`}
        </p>
        {filtres && (
          <button type="button" onClick={() => { setRubrique(''); setTag(''); setTheme(''); setQ(''); setMax(PAS); }} className="text-base font-semibold text-[#1f1e1c] underline decoration-2 underline-offset-4 hover:decoration-[#F6CF4E]">
            Tout afficher
          </button>
        )}
      </div>
      {liste.length === 0 && <p className="mt-3 text-lg text-stone-700">Essayez un autre mot, ou revenez à tous les articles.</p>}

      <ul className="mt-6 space-y-6">
        {liste.slice(0, max).map((a) => (
          <li key={a.slug}>
            <Link href={`/guide/${a.slug}`} className="group grid overflow-hidden rounded-[14px] border-2 border-stone-900 bg-white shadow-[5px_5px_0_#1F1E1C] sm:grid-cols-[minmax(0,260px)_1fr]">
              <span className="block overflow-hidden border-b-2 border-stone-900 sm:border-b-0 sm:border-r-2">
                <GuideArt art={a.art} className="block h-full w-full aspect-[12/5] sm:aspect-auto sm:min-h-[190px]" />
              </span>
              <span className="flex flex-col p-5 md:p-7">
                <span className="text-sm text-stone-500">{a.category}{a.tags?.length ? ` · ${a.tags.join(' · ')}` : ''}</span>
                <span className="mt-2 font-serif text-2xl leading-snug text-stone-900 underline-offset-4 group-hover:underline md:text-[1.7rem]">{typo(a.title)}</span>
                <span className="mt-2 text-[17px] leading-relaxed text-stone-700">{typo(a.description)}</span>
                <span className="mt-auto flex items-baseline justify-between gap-4 pt-5 text-sm">
                  <span className="text-stone-500">{a.date}, {a.minutes} min de lecture</span>
                  <span className="font-medium text-stone-900">Lire</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {liste.length > max && (
        <p className="mt-10">
          <button type="button" onClick={() => setMax((m) => m + PAS)} className="text-lg font-medium text-stone-900 underline underline-offset-4 decoration-stone-400">
            Voir les articles suivants
          </button>
        </p>
      )}
    </div>
  );
}
