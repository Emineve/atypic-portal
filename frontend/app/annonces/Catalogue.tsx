'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AnnonceDuCatalogue } from '../../lib/toutesAnnonces';
import { PEAUX, peauDe } from '../../lib/peaux';

// Le catalogue : deux filtres (le thème, le lieu), puis les biens en cartes.
// Le filtrage se fait dans le navigateur, sans recharger la page ; l'adresse garde le choix (?theme=brique&loc=paris-11e),
// pour qu'un lien partagé ouvre la même sélection.

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const ENCRE = '#1f1e1c';
const GRIS = '#4a4843';
const JAUNE = '#F6CF4E';

export type ThemeOption = { slug: string; nom: string };

const cle = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// « Paris 2e » avant « Paris 11e »
const numero = (v: string) => parseInt(v.replace(/\D/g, ''), 10) || 0;

// « 1 150 000 € net vendeur » → « 1 150 000 € (NV) » (règle d'Evrard, 1er décembre)
const prixAffiche = (p: string) => p.replace(/\s*net vendeur\s*/i, ' (NV)').replace(/\s/g, '\u00a0').trim();

const estParticulier = (a: AnnonceDuCatalogue) => a.agence.trim().toLowerCase() === 'particulier';

export default function Catalogue({ annonces, themes }: { annonces: AnnonceDuCatalogue[]; themes: ThemeOption[] }) {
  const [theme, setTheme] = useState('');
  const [loc, setLoc] = useState('');

  // le choix arrive par l'adresse, puis y retourne à chaque changement
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setTheme(p.get('theme') || '');
    setLoc(p.get('loc') || '');
  }, []);
  const choisir = (t: string, l: string) => {
    setTheme(t);
    setLoc(l);
    const p = new URLSearchParams();
    if (t) p.set('theme', t);
    if (l) p.set('loc', l);
    const q = p.toString();
    window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
  };

  const dansLieu = (a: AnnonceDuCatalogue, l: string) => !l || (l === 'paris' ? a.zone === 'paris' : cle(a.ville) === l);
  const dansTheme = (a: AnnonceDuCatalogue, t: string) => !t || a.theme === t;

  const visibles = useMemo(() => annonces.filter((a) => dansTheme(a, theme) && dansLieu(a, loc)), [annonces, theme, loc]);

  // les compteurs de chaque filtre tiennent compte de l'autre
  const parTheme = useMemo(() => {
    const c: Record<string, number> = {};
    for (const a of annonces) if (dansLieu(a, loc)) c[a.theme] = (c[a.theme] || 0) + 1;
    return c;
  }, [annonces, loc]);
  const lieux = useMemo(() => {
    const c = new Map<string, { ville: string; zone: string; n: number }>();
    for (const a of annonces) {
      if (!dansTheme(a, theme)) continue;
      const k = cle(a.ville);
      const x = c.get(k) || { ville: a.ville, zone: a.zone, n: 0 };
      x.n += 1;
      c.set(k, x);
    }
    const liste = Array.from(c.entries()).map(([k, v]) => ({ k, ...v }));
    const de = (z: string) => liste.filter((x) => x.zone === z);
    return {
      paris: de('paris').filter((x) => x.k !== 'paris').sort((a, b) => numero(a.ville) - numero(b.ville)),
      toutParis: de('paris').reduce((s, x) => s + x.n, 0),
      idf: de('idf').sort((a, b) => a.ville.localeCompare(b.ville, 'fr')),
      ailleurs: de('ailleurs').sort((a, b) => a.ville.localeCompare(b.ville, 'fr')),
    };
  }, [annonces, theme]);

  const nomTheme = themes.find((t) => t.slug === theme)?.nom;
  const nomLieu = loc === 'paris' ? 'Paris' : annonces.find((a) => cle(a.ville) === loc)?.ville;
  const n = visibles.length;

  return (
    <>
      {/* les filtres */}
      <section aria-label="Filtrer les annonces" className="border-b-[3px] px-6 pb-10 pt-12 md:pt-16" style={{ borderColor: ENCRE }}>
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
            <fieldset>
              <legend className="text-sm font-bold uppercase tracking-[0.18em]" style={{ color: GRIS }}>Le thème</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Pastille actif={!theme} onClick={() => choisir('', loc)} nombre={annonces.filter((a) => dansLieu(a, loc)).length}>
                  Tous
                </Pastille>
                {themes.map((t) => (
                  <Pastille key={t.slug} actif={theme === t.slug} onClick={() => choisir(theme === t.slug ? '' : t.slug, loc)} nombre={parTheme[t.slug] || 0} matiere={t.slug}>
                    {t.nom}
                  </Pastille>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="loc" className="text-sm font-bold uppercase tracking-[0.18em]" style={{ color: GRIS }}>Où</label>
              <div className="relative mt-4">
                <select
                  id="loc"
                  value={loc}
                  onChange={(e) => choisir(theme, e.target.value)}
                  className="w-full cursor-pointer appearance-none border-[3px] bg-white py-3.5 pl-4 pr-12 text-xl outline-none focus-visible:ring-4 focus-visible:ring-[#F6CF4E]"
                  style={{ ...GRAS, borderColor: ENCRE, color: ENCRE, backgroundColor: loc ? JAUNE : '#fff' }}
                >
                  <option value="">Partout</option>
                  {lieux.toutParis > 0 && (
                    <optgroup label="Paris">
                      <option value="paris">Tout Paris ({lieux.toutParis})</option>
                      {lieux.paris.map((x) => (
                        <option key={x.k} value={x.k}>{x.ville} ({x.n})</option>
                      ))}
                    </optgroup>
                  )}
                  {lieux.idf.length > 0 && (
                    <optgroup label="Île-de-France">
                      {lieux.idf.map((x) => (
                        <option key={x.k} value={x.k}>{x.ville} ({x.n})</option>
                      ))}
                    </optgroup>
                  )}
                  {lieux.ailleurs.length > 0 && (
                    <optgroup label="Ailleurs en France">
                      {lieux.ailleurs.map((x) => (
                        <option key={x.k} value={x.k}>{x.ville} ({x.n})</option>
                      ))}
                    </optgroup>
                  )}
                </select>
                <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl" style={GRAS}>↓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* les biens */}
      <section aria-live="polite" className="px-6 pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
            <p className="text-2xl leading-tight md:text-4xl" style={TITRE}>
              {n} {n > 1 ? 'biens' : 'bien'}
              {nomTheme ? ` · ${nomTheme}` : ''}
              {nomLieu ? ` · ${nomLieu}` : ''}
            </p>
            {(theme || loc) && (
              <button type="button" onClick={() => choisir('', '')} className="text-base font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#F6CF4E]">
                Tout afficher
              </button>
            )}
          </div>

          {n === 0 ? (
            <div className="mt-10 border-[3px] px-6 py-12 text-center md:py-16" style={{ borderColor: ENCRE }}>
              <p className="text-3xl md:text-4xl" style={TITRE}>Rien pour l’instant, ici.</p>
              <p className="mt-3 text-lg" style={{ color: GRIS }}>La sélection s’enrichit chaque semaine. Essayez un autre lieu ou un autre thème.</p>
            </div>
          ) : (
            <ol className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibles.map((a) => (
                <Carte key={a.url} a={a} nomTheme={themes.find((t) => t.slug === a.theme)?.nom || ''} />
              ))}
            </ol>
          )}
        </div>
      </section>
    </>
  );
}

function Pastille({ actif, onClick, nombre, matiere, children }: { actif: boolean; onClick: () => void; nombre: number; matiere?: string; children: React.ReactNode }) {
  const vide = nombre === 0 && !actif;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={vide}
      aria-pressed={actif}
      className="flex items-center gap-2.5 border-[3px] py-2 pl-2 pr-3.5 text-base font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-30 [@media(hover:hover)]:enabled:hover:bg-white"
      style={{ borderColor: ENCRE, backgroundColor: actif ? JAUNE : 'transparent', color: ENCRE }}
    >
      {matiere ? (
        <span aria-hidden className="h-6 w-6 shrink-0 border-2" style={{ ...PEAUX[matiere]?.mur, borderColor: ENCRE }} />
      ) : (
        <span aria-hidden className="h-6 w-6 shrink-0 border-2" style={{ borderColor: ENCRE, background: `conic-gradient(#a5452e 0 25%, #1f5a73 0 50%, #b8923a 0 75%, #b4b1aa 0)` }} />
      )}
      <span>{children}</span>
      <span className="text-sm font-semibold tabular-nums opacity-60">{nombre}</span>
    </button>
  );
}

function Carte({ a, nomTheme }: { a: AnnonceDuCatalogue; nomTheme: string }) {
  const peau = peauDe(a.theme);
  const particulier = estParticulier(a);
  return (
    <li className="flex">
      <a
        href={a.url}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="group flex w-full flex-col border-[3px] bg-white transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1"
        style={{ borderColor: ENCRE, color: ENCRE }}
      >
        <span aria-hidden className="flex h-24 items-end border-b-[3px] px-5 pb-2.5" style={{ ...peau.mur, borderColor: ENCRE, color: peau.surMur }}>
          <span className="text-2xl leading-none" style={TITRE}>{nomTheme}</span>
        </span>
        <span className="flex flex-1 flex-col p-5 md:p-6">
          <span className="block text-[1.6rem] leading-[1.05] md:text-[1.85rem]" style={GRAS}>{a.lieu}</span>
          <span className="mt-3 block text-base leading-snug md:text-lg" style={{ color: GRIS }}>
            {a.type}
            {a.travaux ? `, ${a.travaux}` : ''}
          </span>
          <span className="mt-auto pt-7">
            <span className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <span className="text-[1.9rem] leading-none md:text-[2.2rem]" style={{ ...TITRE, wordSpacing: '0.16em', letterSpacing: '0' }}>
                {a.prix ? prixAffiche(a.prix) : 'Prix sur demande'}
              </span>
              {a.surface && <span className="text-base font-semibold" style={{ color: GRIS }}>{a.surface}</span>}
            </span>
            <span className="mt-5 flex items-center justify-between gap-4 border-t-2 pt-4" style={{ borderColor: ENCRE }}>
              <span className="min-w-0 truncate text-sm font-semibold" style={{ color: GRIS }}>
                {particulier ? 'Vente entre particuliers' : `Chez ${a.agence}`}
              </span>
              <span className="shrink-0 border-2 px-3.5 py-2 text-base font-bold transition-colors [@media(hover:hover)]:group-hover:bg-[#F6CF4E]" style={{ borderColor: ENCRE }}>
                Voir le bien <span aria-hidden>↗</span>
              </span>
            </span>
          </span>
        </span>
      </a>
    </li>
  );
}
