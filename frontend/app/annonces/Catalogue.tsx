'use client';

import { useEffect, useMemo, useState } from 'react';
import { cle, dansLieux, estParticulier, type AnnonceDuCatalogue } from '../../lib/toutesAnnonces';
import { peauDe } from '../../lib/peaux';
import { sujetCourt } from '../../lib/themeArticles';
import { Matiere, champFiltre, libelleFiltre, pastilleFiltre } from '../Filtres';
import LocationPicker from '../LocationPicker';
import { getSupabase } from '../../lib/supabase';

// Le catalogue : trois filtres (le lieu d'abord, le type de bien replié sur « Tous », le budget maximum), puis les biens en cartes
// (demande d'Evrard, 5 décembre 2026).
// Le filtrage se fait dans le navigateur, sans recharger la page ; l'adresse garde le choix (?theme=brique&loc=paris-11e),
// pour qu'un lien partagé ouvre la même sélection.

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 500, letterSpacing: '-0.01em' };
const ENCRE = '#1f1e1c';
const GRIS = '#4a4843';

export type ThemeOption = { slug: string; nom: string };

// le prix arrive déjà raccourci (« 1 150 000 € (NV) », voir prixCourt) ; il ne se coupe pas en fin de ligne
const prixAffiche = (p: string) => p.trim().replace(/\s/g, '\u00a0');
// le prix en euros, lu dans le texte ; 0 quand il n'est pas précisé
const prixNombre = (p: string | null | undefined) => {
  const m = (p || '').replace(/[\s\u00a0\u202f]/g, '').match(/(\d{4,})€/);
  return m ? Number(m[1]) : 0;
};
const euros = (v: number) => `${v.toLocaleString('fr-FR').replace(/\s/g, '\u00a0')}\u00a0€`;

export default function Catalogue({ annonces, themes }: { annonces: AnnonceDuCatalogue[]; themes: ThemeOption[] }) {
  const [theme, setTheme] = useState('');
  // les lieux choisis : « Paris », un arrondissement (« Paris 11e ») ou une commune (« Pantin »), plusieurs à la fois
  const [loc, setLoc] = useState<string[]>([]);
  // une agence, quand on arrive de la page des agences (?agence=Immopolis)
  const [agence, setAgence] = useState('');
  // le budget maximum, en euros (0 : sans limite) ; un bien sans prix affiché sort de la liste dès qu'un budget est choisi
  const [max, setMax] = useState(0);
  // les types de bien restent repliés tant qu'on ne les demande pas
  const [typesOuverts, setTypesOuverts] = useState(false);

  // le choix arrive par l'adresse (?theme=brique&loc=Paris 11e,Pantin), puis y retourne à chaque changement
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setTheme(p.get('theme') || '');
    setLoc((p.get('loc') || '').split(',').map((x) => x.trim()).filter(Boolean));
    setAgence(p.get('agence') || '');
    setMax(Number(p.get('max')) || 0);
  }, []);
  const choisir = (t: string, l: string[], ag = agence, mx = max) => {
    setTheme(t);
    setLoc(l);
    setAgence(ag);
    setMax(mx);
    const p = new URLSearchParams();
    if (t) p.set('theme', t);
    if (l.length) p.set('loc', l.join(','));
    if (ag) p.set('agence', ag);
    if (mx) p.set('max', String(mx));
    const q = p.toString();
    window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
  };

  const dansLieu = dansLieux;
  const dansBudget = (a: AnnonceDuCatalogue) => {
    if (!max) return true;
    const v = prixNombre(a.prix);
    return v > 0 && v <= max;
  };
  const chezAgence = (a: AnnonceDuCatalogue) => (!agence || cle(a.agence) === cle(agence)) && dansBudget(a);
  // plusieurs sujets à la fois : « theme » les garde séparés par des virgules (?theme=brique,verriere)
  const choisis = theme.split(',').filter(Boolean);
  const dansTheme = (a: AnnonceDuCatalogue, t: string) => !t || t.split(',').includes(a.theme);
  const basculer = (slug: string) => (choisis.includes(slug) ? choisis.filter((x) => x !== slug) : [...choisis, slug]).join(',');

  const visibles = useMemo(() => annonces.filter((a) => chezAgence(a) && dansTheme(a, theme) && dansLieu(a, loc)), [annonces, theme, loc, agence, max]);

  // le compteur de chaque thème tient compte des lieux choisis
  const parTheme = useMemo(() => {
    const c: Record<string, number> = {};
    for (const a of annonces) if (chezAgence(a) && dansLieu(a, loc)) c[a.theme] = (c[a.theme] || 0) + 1;
    return c;
  }, [annonces, loc, agence, max]);
  // quelques lieux à proposer d'un clic : ceux qui ont le plus de biens, pour le thème choisi
  const suggestions = useMemo(() => {
    const c = new Map<string, number>();
    for (const a of annonces) if (dansTheme(a, theme) && dansBudget(a)) c.set(a.ville, (c.get(a.ville) || 0) + 1);
    const paris = annonces.filter((a) => dansTheme(a, theme) && dansBudget(a) && a.zone === 'paris').length;
    const liste = Array.from(c.entries()).filter(([v]) => v !== 'Paris' && !/^Paris \d/.test(v)).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], 'fr'));
    return [...(paris ? [['Paris', paris] as [string, number]] : []), ...liste]
      .filter(([v]) => !loc.some((l) => cle(l) === cle(v)))
      .slice(0, 5);
  }, [annonces, theme, loc, max]);

  const nomTheme = choisis.length ? choisis.map((c) => sujetCourt(c) || themes.find((t) => t.slug === c)?.nom || c).join(', ') : undefined;
  const nomLieu = loc.join(', ');
  const n = visibles.length;

  return (
    <>
      {/* les filtres */}
      <section aria-label="Filtrer les annonces" className="px-6 pb-2 pt-12 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-8">
            <div className="md:col-span-2 lg:col-span-1">
              <span className={libelleFiltre}>Où</span>
              <div className="mt-3">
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
            <div>
              <span className={libelleFiltre}>Type de bien</span>
              <button
                type="button"
                aria-expanded={typesOuverts}
                aria-controls="types-de-bien"
                onClick={() => setTypesOuverts((o) => !o)}
                className={`${champFiltre} mt-3 flex items-center justify-between gap-3 py-2.5 pl-4 pr-4 text-left text-xl`}
                style={{ ...GRAS, backgroundColor: theme ? '#F6CF4E' : '#fff' }}
              >
                <span className="truncate">{nomTheme || 'Tous'}</span>
                <span aria-hidden>{typesOuverts ? '↑' : '↓'}</span>
              </button>
            </div>
            <div>
              <label htmlFor="budget-max" className={libelleFiltre}>Budget maximum</label>
              <div className="mt-3">
                <input
                  id="budget-max"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="Par exemple 800 000 €"
                  value={max ? euros(max) : ''}
                  onChange={(e) => choisir(theme, loc, agence, Math.min(Number(e.target.value.replace(/\D/g, '')) || 0, 99999999))}
                  className={`${champFiltre} py-2.5 pl-4 pr-4 text-xl tabular-nums placeholder:font-normal placeholder:text-stone-500`}
                  style={{ ...GRAS, backgroundColor: max ? '#F6CF4E' : '#fff' }}
                />
              </div>
            </div>
          </div>
          {typesOuverts && (
            <fieldset id="types-de-bien" className="mt-6">
              <legend className="text-base" style={{ color: GRIS }}>Plusieurs choix possibles</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <Pastille actif={!theme} onClick={() => choisir('', loc)} nombre={annonces.filter((a) => chezAgence(a) && dansLieu(a, loc)).length}>
                  Tous
                </Pastille>
                {themes.map((t) => (
                  <Pastille key={t.slug} actif={choisis.includes(t.slug)} onClick={() => choisir(basculer(t.slug), loc)} nombre={parTheme[t.slug] || 0} matiere={t.slug}>
                    {sujetCourt(t.slug) || t.nom}
                  </Pastille>
                ))}
              </div>
            </fieldset>
          )}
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
              {max ? ` · jusqu’à ${euros(max)}` : ''}
              {agence ? ` · chez ${annonces.find((a) => cle(a.agence) === cle(agence))?.agence || agence}` : ''}
            </p>
            {(theme || loc.length > 0 || agence || max > 0) && (
              <button type="button" onClick={() => choisir('', [], '', 0)} className="text-base font-semibold underline decoration-2 underline-offset-4 hover:decoration-[#F6CF4E]">
                Tout afficher
              </button>
            )}
          </div>

          <Alerte theme={theme} loc={loc} resume={[nomTheme || 'Tous les thèmes', nomLieu || 'partout en France'].join(' · ')} />

          {n === 0 ? (
            <div className="mt-10 border px-6 py-12 text-center md:py-16" style={{ borderColor: ENCRE }}>
              <p className="text-3xl md:text-4xl" style={TITRE}>Rien pour l’instant, ici.</p>
              <p className="mt-3 text-lg" style={{ color: GRIS }}>La sélection s’enrichit chaque semaine. Essayez un autre lieu ou un autre thème.</p>
            </div>
          ) : (
            <ol className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibles.map((a) => (
                <Carte key={a.url} a={a} nomTheme={sujetCourt(a.theme) || themes.find((t) => t.slug === a.theme)?.nom || ''} />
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
    <button type="button" onClick={onClick} disabled={vide} aria-pressed={actif} className={`${pastilleFiltre(actif)} pl-2`}>
      <Matiere slug={matiere} />
      <span>{children}</span>
      <span className="text-sm font-semibold tabular-nums opacity-60">{nombre}</span>
    </button>
  );
}

function Carte({ a, nomTheme }: { a: AnnonceDuCatalogue; nomTheme: string }) {
  const peau = peauDe(a.theme);
  const particulier = estParticulier(a);
  return (
    <li className="flex min-w-0">
      <a
        href={a.url}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="group flex w-full min-w-0 flex-col border bg-white transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1"
        style={{ borderColor: ENCRE, color: ENCRE }}
      >
        {/* la bande reprend la matière du thème ; le sujet est écrit en clair sur une étiquette pleine, lisible sur toutes les matières */}
        <span className="carte-bande flex min-h-12 items-center border-b px-3 py-2" style={{ ...peau.mur, borderColor: ENCRE }}>
          <span className="carte-theme px-2.5 py-1.5 text-lg leading-none text-white" style={{ ...TITRE, backgroundColor: ENCRE }}>{nomTheme}</span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
          <span className="block truncate text-[1.6rem] leading-[1.05] md:text-[1.85rem]" style={GRAS} title={a.lieu}>{a.lieu}</span>
          {/* trois lignes au plus, puis « … » : toutes les cartes gardent la même hauteur ; l'état n'est pas répété s'il est déjà dans le descriptif */}
          <span className="mt-3 line-clamp-3 text-base leading-snug md:text-lg" style={{ color: GRIS }}>
            {a.type}
            {a.travaux && !a.type.toLowerCase().includes(a.travaux.toLowerCase()) ? `, ${a.travaux}` : ''}
          </span>
          <span className="mt-auto pt-7">
            <span className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <span className="text-[1.52rem] leading-none md:text-[1.76rem]" style={{ ...TITRE, wordSpacing: '0.16em', letterSpacing: '0' }}>
                {a.prix ? prixAffiche(a.prix) : 'Prix sur demande'}
              </span>
              {a.surface && <span className="text-base font-semibold" style={{ color: GRIS }}>{a.surface}</span>}
            </span>
            <span className="mt-5 flex items-center justify-between gap-4 border-t-2 pt-4" style={{ borderColor: ENCRE }}>
              <span className="min-w-0 text-sm font-semibold leading-snug" style={{ color: GRIS }}>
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

// L'alerte : être prévenu par mail des nouveaux biens de la sélection en cours (le type de bien et les lieux, rien d'autre).
// Un mail dès qu'un nouveau bien correspond (texte du 4 décembre 2026 ; l'envoi des alertes est encore coupé). Ce n'est pas un abonnement à la newsletter.
function Alerte({ theme, loc, resume }: { theme: string; loc: string[]; resume: string }) {
  const [ouvert, setOuvert] = useState(false);
  const [email, setEmail] = useState('');
  const [etat, setEtat] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');

  async function creer(e: React.FormEvent) {
    e.preventDefault();
    setEtat('busy');
    try {
      const { data, error } = await getSupabase().rpc('subscribe_annonces', { p_email: email, p_consent: true, p_themes: theme ? theme.split(',').filter(Boolean) : [], p_locations: loc, p_source: 'annonces' });
      setEtat(!error && data === true ? 'done' : 'error');
    } catch {
      setEtat('error');
    }
  }

  if (etat === 'done') {
    return (
      <p role="status" className="mt-6 bg-[#F6CF4E] px-5 py-4 text-lg font-semibold">
        Alerte créée : {resume}. Vous recevrez un mail dès qu’un nouveau bien correspond.
      </p>
    );
  }
  if (!ouvert) {
    return (
      <p className="mt-6">
        <button type="button" onClick={() => setOuvert(true)} className="bg-[#F6CF4E] px-5 py-3.5 text-lg font-bold [@media(hover:hover)]:hover:bg-[#ffdf6b]" style={{ color: ENCRE }}>
          Créer une alerte
        </button>
        <span className="ml-4 hidden text-base sm:inline" style={{ color: GRIS }}>Recevez par mail les nouveaux biens de cette sélection.</span>
      </p>
    );
  }
  return (
    <form onSubmit={creer} className="mt-6 border bg-white px-5 py-5 md:px-6" style={{ borderColor: ENCRE }}>
      <p className="text-2xl leading-tight" style={GRAS}>Créer une alerte</p>
      <p className="mt-2 text-lg leading-snug">
        Pour : <strong>{resume}</strong>. <span style={{ color: GRIS }}>Changez les filtres ci-dessus pour ajuster.</span>
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Votre e-mail</span>
          <input type="email" required autoFocus autoComplete="email" inputMode="email" placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} className="h-14 w-full border-2 bg-white px-4 text-lg outline-none focus:bg-[#F4F2EE]" style={{ borderColor: ENCRE }} />
        </label>
        <button type="submit" disabled={etat === 'busy'} className="h-14 bg-[#1f1e1c] px-6 text-lg font-bold text-[#F6CF4E] disabled:opacity-60">
          {etat === 'busy' ? 'Un instant…' : 'Créer mon alerte'}
        </button>
      </div>
      <p className="mt-3 text-sm leading-relaxed" style={{ color: GRIS }}>
        Un mail dès qu’un nouveau bien correspond. Votre adresse ne sert qu’à cela, et chaque mail permet d’arrêter l’alerte en un clic.
      </p>
      {etat === 'error' && <p role="alert" className="mt-2 text-sm text-red-700">L’alerte n’a pas pu être créée. Vérifiez votre adresse et réessayez.</p>}
    </form>
  );
}
