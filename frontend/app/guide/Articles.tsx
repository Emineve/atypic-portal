'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import GuideArt, { type GuideArtKey } from './GuideArt';
import { typo } from '../../lib/typo';
import { NEWSLETTERS } from '../../lib/newsletters';
import { SUJET_DU_THEME } from '../../lib/themeArticles';

// La page « Ressources » : une ligne de rubriques, puis la recherche avec deux menus (thème, lieu).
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

  // Les étiquettes de lieu présentes, les arrondissements dans l'ordre (Paris, Paris 6e, Paris 7e… Paris 19e). Les thèmes des lettres ont leur propre ligne.
  const etiquettes = useMemo(() => {
    const rang = (t: string) => parseInt(t.replace(/\D/g, ''), 10) || 0;
    return Array.from(new Set(articles.flatMap((a) => a.tags ?? []))).filter((t) => !themes.includes(t)).sort((x, y) => rang(x) - rang(y) || x.localeCompare(y, 'fr'));
  }, [articles, themes]);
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
  const parLieu = (t: string) => articles.filter((a) => passe(a, 'tag') && !!a.tags?.includes(t)).length;
  // « Béton ciré » ne dit rien à qui arrive : on ajoute le sujet du thème
  const libelleTheme = (t: string) => {
    const n = NEWSLETTERS.find((x) => x.nom === t);
    const sujet = n ? (SUJET_DU_THEME[n.slug] || '').replace(/^(des|du|de la|de l’|d’)\s*/, '') : '';
    return sujet ? `${t} : ${sujet}` : t;
  };
  const filtres = Boolean(rubrique || tag || theme || q);
  const menu = 'h-12 w-full truncate rounded-full border border-stone-300 bg-white pl-4 pr-9 text-[15px] text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-0';

  const choisir = (name: string) => {
    setRubrique(name);
    setMax(PAS);
  };
  const pastille = (on: boolean) =>
    `inline-flex h-10 items-center rounded-full border px-4 text-[15px] transition-colors ${on ? 'border-stone-900 bg-[#F6CF4E] font-medium text-stone-900' : 'border-stone-300 bg-white text-stone-900 [@media(hover:hover)]:hover:border-stone-900'}`;

  return (
    <div>
      <div className="hidden flex-wrap gap-2.5 sm:flex" role="group" aria-label="Rubriques">
        <button type="button" aria-pressed={!rubrique} onClick={() => choisir('')} className={pastille(!rubrique)}>Tous</button>
        {rubriques.filter((r) => rubrique === r.name || parRubrique(r.name) > 0).map((r) => (
          <button key={r.anchor} type="button" aria-pressed={rubrique === r.name} onClick={() => choisir(r.name)} className={pastille(rubrique === r.name)}>
            {r.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:mt-6">
        <label className="flex h-12 w-full max-w-md items-center gap-3 rounded-full border border-stone-300 bg-white px-5 focus-within:border-stone-900 sm:w-auto sm:min-w-[18rem] sm:flex-1">
          <Search aria-hidden className="h-5 w-5 shrink-0 text-stone-500" strokeWidth={1.75} />
          <span className="sr-only">Chercher un article</span>
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setMax(PAS);
            }}
            placeholder="Chercher un article"
            className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-0"
          />
        </label>
        <label className="w-full sm:hidden">
          <span className="sr-only">Rubrique</span>
          <select value={rubrique} onChange={(e) => choisir(e.target.value)} className={menu}>
            <option value="">Toutes les rubriques</option>
            {rubriques.filter((r) => rubrique === r.name || parRubrique(r.name) > 0).map((r) => (
              <option key={r.anchor} value={r.name}>{r.name} ({parRubrique(r.name)})</option>
            ))}
          </select>
        </label>
        {themesPresents.length > 0 && (
          <label className="w-full sm:w-72">
            <span className="sr-only">Thème de la newsletter</span>
            <select value={theme} onChange={(e) => { setTheme(e.target.value); setMax(PAS); }} className={menu}>
              <option value="">Tous les thèmes</option>
              {themesPresents.filter((t) => theme === t || parTheme(t) > 0).map((t) => (
                <option key={t} value={t}>{libelleTheme(t)} ({parTheme(t)})</option>
              ))}
            </select>
          </label>
        )}
        {etiquettes.length > 0 && (
          <label className="w-full sm:w-48">
            <span className="sr-only">Lieu</span>
            <select value={tag} onChange={(e) => { setTag(e.target.value); setMax(PAS); }} className={menu}>
              <option value="">Tous les lieux</option>
              {etiquettes.filter((t) => tag === t || parLieu(t) > 0).map((t) => (
                <option key={t} value={t}>{t} ({parLieu(t)})</option>
              ))}
            </select>
          </label>
        )}
        {filtres && (
          <button type="button" onClick={() => { setRubrique(''); setTag(''); setTheme(''); setQ(''); setMax(PAS); }} className="text-[15px] font-medium text-stone-900 underline underline-offset-4 decoration-stone-400">
            Tout afficher
          </button>
        )}
      </div>

      <p className="mt-10 font-serif text-3xl text-stone-900" aria-live="polite">
        {liste.length === 0 ? 'Aucun article' : liste.length === 1 ? '1 article' : `${liste.length} articles`}
      </p>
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
