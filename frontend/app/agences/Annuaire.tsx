'use client';

import { useEffect, useMemo, useState } from 'react';
import { cle, dansLieux, estParticulier, iconeAgence, type AnnonceDuCatalogue } from '../../lib/toutesAnnonces';
import { libelleFiltre } from '../Filtres';
import LocationPicker from '../LocationPicker';

// L'annuaire des agences dont nous publions des biens : mêmes filtres que la page Annonces (le thème, le lieu).
// Une agence apparaît dès qu'un de ses biens est publié ; ses chiffres sont ceux des biens repérés en ce moment.
// Toutes les agences sont traitées de la même façon : ordre alphabétique, même carte pour toutes.

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };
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
      <section aria-label="Filtrer les agences" className="px-6 pb-2 pt-12 md:pt-16">
        <div className="mx-auto max-w-6xl">
          {/* un seul filtre, le lieu : les noms des thèmes de la newsletter ne disaient rien à qui arrive ici (demande d'Evrard, 4 décembre 2026) */}
          <div className="max-w-md">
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
            <div className="mt-10 border border-[#1f1e1c]/30 px-6 py-12 text-center md:py-16">
              <p className="text-3xl md:text-4xl" style={TITRE}>Aucune agence ici pour l’instant.</p>
              <p className="mt-3 text-lg" style={{ color: GRIS }}>La liste s’enrichit chaque semaine. Essayez un autre lieu ou un autre thème.</p>
            </div>
          ) : (
            <ol className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {agences.map((g) => (
                <Carte key={g.nom} g={g} filtre={{ theme, loc }} />
              ))}
            </ol>
          )}
        </div>
      </section>
    </>
  );
}

function Carte({ g, filtre }: { g: Agence; filtre: { theme: string; loc: string[] } }) {
  const nb = g.biens.length;
  // ses lieux, sans doublon : « Paris 11e, Pantin, Montreuil »
  const lieux = Array.from(new Set(g.biens.map((a) => a.ville)));
  const icone = iconeAgence(g.site);
  const p = new URLSearchParams({ agence: g.nom });
  if (filtre.theme) p.set('theme', filtre.theme);
  if (filtre.loc.length) p.set('loc', filtre.loc.join(','));

  return (
    <li className="flex">
      <article className="flex w-full flex-col border border-[#1f1e1c]/30 bg-white" style={{ color: ENCRE }}>
        <div className="flex items-center gap-3 border-b border-[#1f1e1c]/30 p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#1f1e1c]/30 bg-white">
            {icone ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={icone} alt="" width={36} height={36} loading="lazy" className="h-7 w-7 object-contain" />
            ) : (
              <span className="text-2xl" style={TITRE}>{g.nom.replace(/^l['’]\s*/i, '').charAt(0)}</span>
            )}
          </span>
          <h2 className="min-w-0 text-[1.35rem] leading-[1.05]" style={GRAS}>{g.nom}</h2>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className="text-base leading-snug" style={{ color: GRIS }}>
            {lieux.slice(0, 4).join(', ')}
            {lieux.length > 4 ? ` et ${lieux.length - 4} autre${lieux.length - 4 > 1 ? 's' : ''} lieu${lieux.length - 4 > 1 ? 'x' : ''}` : ''}
          </p>

          <div className="mt-auto pt-4">
            <p className="flex items-baseline gap-2.5">
              <span className="text-[2rem] leading-none" style={TITRE}>{nb}</span>
              <span className="text-base font-semibold" style={{ color: GRIS }}>{nb > 1 ? 'biens repérés en ce moment' : 'bien repéré en ce moment'}</span>
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1f1e1c]/30 pt-3">
              <a href={`/annonces?${p.toString()}`} className="border border-[#1f1e1c]/50 px-3 py-1.5 text-base font-bold transition-colors [@media(hover:hover)]:hover:bg-[#F6CF4E]">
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
