'use client';

import { useEffect, useMemo, useState } from 'react';
import { cle, dansLieux, estParticulier, iconeAgence, type AnnonceDuCatalogue } from '../../lib/toutesAnnonces';
import { Matiere, libelleFiltre, pastilleFiltre } from '../Filtres';
import LocationPicker from '../LocationPicker';

// L'annuaire des agences dont nous publions des biens : mêmes filtres que la page Annonces (le thème, le lieu).
// Une agence apparaît dès qu'un de ses biens est publié ; ses chiffres sont ceux des biens repérés en ce moment.
// Toutes les agences sont traitées de la même façon : ordre alphabétique, même carte pour toutes.

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const ENCRE = '#1f1e1c';
const GRIS = '#4a4843';

export type ThemeOption = { slug: string; nom: string };

type Agence = { nom: string; site?: string | null; biens: AnnonceDuCatalogue[] };

// « Immopolis » et « L’Agence du Fleuve » rangées ensemble : on ignore « L’ », « Agence », les accents
const cleTri = (nom: string) => cle(nom.replace(/^(l['’]\s*|la |le |les )/i, '').replace(/^agence (de la |des |du |de )?/i, ''));

export default function Annuaire({ annonces, themes }: { annonces: AnnonceDuCatalogue[]; themes: ThemeOption[] }) {
  const [theme, setTheme] = useState('');
  const [loc, setLoc] = useState<string[]>([]);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setTheme(p.get('theme') || '');
    setLoc((p.get('loc') || '').split(',').map((x) => x.trim()).filter(Boolean));
  }, []);
  const choisir = (t: string, l: string[]) => {
    setTheme(t);
    setLoc(l);
    const p = new URLSearchParams();
    if (t) p.set('theme', t);
    if (l.length) p.set('loc', l.join(','));
    const q = p.toString();
    window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
  };

  const pro = useMemo(() => annonces.filter((a) => !estParticulier(a)), [annonces]);
  const dansTheme = (a: AnnonceDuCatalogue, t: string) => !t || a.theme === t;

  // les agences qui ont au moins un bien dans le choix en cours, avec ces biens-là
  const agences = useMemo(() => {
    const m = new Map<string, Agence>();
    for (const a of pro) {
      if (!dansTheme(a, theme) || !dansLieux(a, loc)) continue;
      const k = cle(a.agence);
      const x = m.get(k) || { nom: a.agence, site: a.agenceSite, biens: [] };
      if (!x.site && a.agenceSite) x.site = a.agenceSite;
      x.biens.push(a);
      m.set(k, x);
    }
    return Array.from(m.values()).sort((x, y) => cleTri(x.nom).localeCompare(cleTri(y.nom), 'fr'));
  }, [pro, theme, loc]);

  // pour chaque thème : combien d'agences y ont un bien, compte tenu des lieux choisis
  const parTheme = useMemo(() => {
    const c: Record<string, Set<string>> = {};
    for (const a of pro) if (dansLieux(a, loc)) (c[a.theme] ||= new Set()).add(cle(a.agence));
    return c;
  }, [pro, loc]);
  const toutes = useMemo(() => new Set(pro.filter((a) => dansLieux(a, loc)).map((a) => cle(a.agence))).size, [pro, loc]);

  const suggestions = useMemo(() => {
    const c = new Map<string, Set<string>>();
    for (const a of pro) {
      if (!dansTheme(a, theme)) continue;
      const lieu = a.zone === 'paris' ? 'Paris' : a.ville;
      if (!c.has(lieu)) c.set(lieu, new Set());
      c.get(lieu)!.add(cle(a.agence));
    }
    return Array.from(c.entries())
      .map(([v, s]) => [v, s.size] as [string, number])
      .sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], 'fr'))
      .filter(([v]) => !loc.some((l) => cle(l) === cle(v)))
      .slice(0, 5);
  }, [pro, theme, loc]);

  const nomTheme = themes.find((t) => t.slug === theme)?.nom;
  const n = agences.length;

  return (
    <>
      <section aria-label="Filtrer les agences" className="border-b-[3px] px-6 pb-10 pt-12 md:pt-16" style={{ borderColor: ENCRE }}>
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
            <fieldset>
              <legend className={libelleFiltre}>Le thème</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button type="button" aria-pressed={!theme} onClick={() => choisir('', loc)} className={`${pastilleFiltre(!theme)} pl-2`}>
                  <Matiere />
                  <span>Toutes</span>
                  <span className="text-sm font-semibold tabular-nums opacity-60">{toutes}</span>
                </button>
                {themes.map((t) => {
                  const nb = parTheme[t.slug]?.size || 0;
                  const on = theme === t.slug;
                  return (
                    <button key={t.slug} type="button" aria-pressed={on} disabled={!nb && !on} onClick={() => choisir(on ? '' : t.slug, loc)} className={`${pastilleFiltre(on)} pl-2`}>
                      <Matiere slug={t.slug} />
                      <span>{t.nom}</span>
                      <span className="text-sm font-semibold tabular-nums opacity-60">{nb}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div>
              <span className={libelleFiltre}>Où</span>
              <div className="mt-4">
                <LocationPicker look="filtre" value={loc} onChange={(l) => choisir(theme, l)} placeholder="Une ville, un arrondissement" />
                {suggestions.length > 0 && (
                  <p className="mt-3 text-base" style={{ color: GRIS }}>
                    {loc.length ? 'Ajouter : ' : 'Par exemple : '}
                    {suggestions.map(([v, nb], i) => (
                      <span key={v}>
                        {i > 0 && ' · '}
                        <button type="button" onClick={() => choisir(theme, [...loc, v])} className="font-semibold text-[#1f1e1c] underline decoration-2 underline-offset-4 hover:decoration-[#F6CF4E]">
                          {v}
                        </button>
                        <span className="tabular-nums"> {nb}</span>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-live="polite" className="px-6 pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
            <p className="text-2xl leading-tight md:text-4xl" style={TITRE}>
              {n} {n > 1 ? 'agences' : 'agence'}
              {nomTheme ? ` · ${nomTheme}` : ''}
              {loc.length ? ` · ${loc.join(', ')}` : ''}
            </p>
            {(theme || loc.length > 0) && (
              <button type="button" onClick={() => choisir('', [])} className="text-base font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#F6CF4E]">
                Tout afficher
              </button>
            )}
          </div>

          {n === 0 ? (
            <div className="mt-10 border-[3px] px-6 py-12 text-center md:py-16" style={{ borderColor: ENCRE }}>
              <p className="text-3xl md:text-4xl" style={TITRE}>Aucune agence ici pour l’instant.</p>
              <p className="mt-3 text-lg" style={{ color: GRIS }}>La liste s’enrichit chaque semaine. Essayez un autre lieu ou un autre thème.</p>
            </div>
          ) : (
            <ol className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {agences.map((g) => (
                <Carte key={g.nom} g={g} themes={themes} filtre={{ theme, loc }} />
              ))}
            </ol>
          )}
        </div>
      </section>
    </>
  );
}

function Carte({ g, themes, filtre }: { g: Agence; themes: ThemeOption[]; filtre: { theme: string; loc: string[] } }) {
  const nb = g.biens.length;
  // ses thèmes, du plus fourni au moins fourni
  const sesThemes = Object.entries(
    g.biens.reduce<Record<string, number>>((c, a) => ((c[a.theme] = (c[a.theme] || 0) + 1), c), {}),
  ).sort((x, y) => y[1] - x[1]);
  // ses lieux, sans doublon : « Paris 11e, Pantin, Montreuil »
  const lieux = Array.from(new Set(g.biens.map((a) => a.ville)));
  const icone = iconeAgence(g.site);
  const p = new URLSearchParams({ agence: g.nom });
  if (filtre.theme) p.set('theme', filtre.theme);
  if (filtre.loc.length) p.set('loc', filtre.loc.join(','));

  return (
    <li className="flex">
      <article className="flex w-full flex-col border-[3px] bg-white" style={{ borderColor: ENCRE, color: ENCRE }}>
        <div className="flex items-center gap-4 border-b-[3px] p-5" style={{ borderColor: ENCRE }}>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center border-[3px] bg-white" style={{ borderColor: ENCRE }}>
            {icone ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={icone} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
            ) : (
              <span className="text-2xl" style={TITRE}>{g.nom.replace(/^l['’]\s*/i, '').charAt(0)}</span>
            )}
          </span>
          <h2 className="min-w-0 text-[1.6rem] leading-[1.05]" style={GRAS}>{g.nom}</h2>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap gap-2">
            {sesThemes.map(([slug, k]) => (
              <span key={slug} className="inline-flex items-center gap-2 border-2 py-1 pl-1 pr-2.5 text-sm font-bold" style={{ borderColor: ENCRE }}>
                <span className="scale-[0.8]"><Matiere slug={slug} /></span>
                {themes.find((t) => t.slug === slug)?.nom || slug}
                <span className="font-semibold tabular-nums opacity-60">{k}</span>
              </span>
            ))}
          </div>
          <p className="mt-4 text-base leading-snug" style={{ color: GRIS }}>
            {lieux.slice(0, 4).join(', ')}
            {lieux.length > 4 ? ` et ${lieux.length - 4} autre${lieux.length - 4 > 1 ? 's' : ''} lieu${lieux.length - 4 > 1 ? 'x' : ''}` : ''}
          </p>

          <div className="mt-auto pt-7">
            <p className="flex items-baseline gap-2.5">
              <span className="text-[2.6rem] leading-none" style={TITRE}>{nb}</span>
              <span className="text-base font-semibold" style={{ color: GRIS }}>{nb > 1 ? 'biens repérés en ce moment' : 'bien repéré en ce moment'}</span>
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 pt-4" style={{ borderColor: ENCRE }}>
              <a href={`/annonces?${p.toString()}`} className="border-2 px-3.5 py-2 text-base font-bold transition-colors [@media(hover:hover)]:hover:bg-[#F6CF4E]" style={{ borderColor: ENCRE }}>
                Voir {nb > 1 ? 'ses biens' : 'son bien'} <span aria-hidden>→</span>
              </a>
              {g.site && (
                <a href={g.site} target="_blank" rel="noopener noreferrer nofollow" className="text-base font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#F6CF4E]">
                  Son site <span aria-hidden>↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}
