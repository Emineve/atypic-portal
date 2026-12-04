'use client';

import { useCallback, useEffect, useState } from 'react';
import { getSupabase } from '../../../lib/supabase';
import { NEWSLETTERS } from '../../../lib/newsletters';

// Les annonces repérées par la veille. Ici on les trie d'un geste, sur la photo : publier, retenir (l'agence reste à trouver)
// ou écarter. La photo ne sert qu'à ce tri : elle n'est jamais montrée sur le site.
// Même clé que la page d'administration : on se connecte d'abord sur /admin.
const KEY = 'singulier:admin-token';

type Statut = 'a_trier' | 'retenu' | 'publie' | 'ecarte' | 'retire';
type Action = 'publier' | 'retenir' | 'ecarter' | 'retirer' | 'remettre';

interface Ligne {
  id: string;
  theme: string;
  type: string;
  lieu: string;
  surface: string | null;
  prix: string | null;
  travaux: string | null;
  agence: string | null;
  url: string | null;
  lienPortail: string | null;
  portail: string | null;
  image: string | null;
  statut: Statut;
  une?: boolean; // mise en avant sur l'accueil
  accroche?: string | null; // la phrase qui présente le bien sur l'accueil
  cree: string | null;
  maj: string | null;
}

const APRES: Record<Action, Statut> = { publier: 'publie', retenir: 'retenu', ecarter: 'ecarte', retirer: 'retire', remettre: 'a_trier' };

const ONGLETS: { cle: string; nom: string; statuts: Statut[]; vide: string }[] = [
  { cle: 'a_trier', nom: 'À trier', statuts: ['a_trier'], vide: 'Rien à trier pour l’instant.' },
  { cle: 'retenu', nom: 'Retenues, agence à trouver', statuts: ['retenu'], vide: 'Aucune annonce en attente d’agence.' },
  { cle: 'publie', nom: 'En ligne', statuts: ['publie'], vide: 'Aucune annonce en ligne.' },
  { cle: 'ecarte', nom: 'Écartées', statuts: ['ecarte', 'retire'], vide: 'Aucune annonce écartée.' },
];

const nomDuTheme = (slug: string) => NEWSLETTERS.find((n) => n.slug === slug)?.nom || slug;
const estParticulier = (a?: string | null) => (a || '').trim().toLowerCase() === 'particulier';
// Publiable tout de suite : une agence et sa fiche, ou un particulier et son annonce
const publiable = (l: Ligne) => !!(l.agence || '').trim() && (!!l.url || (estParticulier(l.agence) && !!l.lienPortail));

function Photo({ src }: { src: string | null }) {
  const [ko, setKo] = useState(false);
  if (!src || ko) {
    return <div className="flex aspect-[4/3] w-full items-center justify-center bg-stone-200 text-xs text-stone-500">Sans photo</div>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setKo(true)} className="aspect-[4/3] w-full bg-stone-200 object-cover" />;
}

export default function Veille() {
  const [token, setToken] = useState<string | null>(null);
  const [lignes, setLignes] = useState<Ligne[] | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [onglet, setOnglet] = useState('a_trier');
  const [theme, setTheme] = useState('');
  const [saisie, setSaisie] = useState<Record<string, { agence?: string; url?: string }>>({});

  useEffect(() => {
    try {
      setToken(sessionStorage.getItem(KEY) || '');
    } catch {
      setToken('');
    }
  }, []);

  const load = useCallback(async (t: string) => {
    setError('');
    const { data, error: e } = await getSupabase().rpc('admin_veille_listings', { p_token: t });
    if (e) {
      setError('Accès refusé ou erreur. Reconnectez-vous sur la page Administration.');
      setLignes(null);
      return;
    }
    setLignes((data as Ligne[]) || []);
  }, []);

  useEffect(() => {
    if (token) load(token);
  }, [token, load]);

  async function agir(l: Ligne, action: Action) {
    if (!token || busy) return;
    const s = saisie[l.id] || {};
    const agence = (s.agence ?? '').trim() || null;
    const url = (s.url ?? '').trim() || null;
    if (url && !url.startsWith('https://')) {
      setError('Le lien de l’agence doit commencer par https://');
      return;
    }
    setBusy(l.id);
    setError('');
    const { error: e } = await getSupabase().rpc('admin_trier_theme_listing', { p_token: token, p_id: l.id, p_action: action, p_agence: agence, p_url: url });
    setBusy('');
    if (e) {
      setError(
        e.message.includes('agence_ou_lien_manquant')
          ? 'Pour publier, il faut le nom de l’agence et le lien de sa fiche. En attendant, utilisez « Retenir ».'
          : 'La modification n’a pas pu être enregistrée : ' + e.message
      );
      return;
    }
    // On met la carte à jour sur place, sans recharger la liste : le tri reste rapide
    setLignes((prev) =>
      (prev || []).map((x) =>
        x.id === l.id
          ? { ...x, statut: APRES[action], agence: agence || x.agence, url: url || x.url || (action === 'publier' && estParticulier(agence || x.agence) ? x.lienPortail : null) }
          : x
      )
    );
  }

  // Mise en avant sur l'accueil : trois annonces y tournent, tirées parmi celles qui sont cochées ici
  async function mettreEnAvant(l: Ligne, une: boolean, accroche: string) {
    if (!token || busy) return;
    setBusy(l.id);
    setError('');
    const { error: e } = await getSupabase().rpc('admin_une_theme_listing', { p_token: token, p_id: l.id, p_une: une, p_accroche: accroche.trim() || null });
    setBusy('');
    if (e) {
      setError('La mise en avant n’a pas pu être enregistrée : ' + e.message);
      return;
    }
    setLignes((prev) => (prev || []).map((x) => (x.id === l.id ? { ...x, une, accroche: accroche.trim() || null } : x)));
  }

  if (token === null) return null;

  const toutes = lignes || [];
  const duTheme = toutes.filter((l) => !theme || l.theme === theme);
  const courant = ONGLETS.find((o) => o.cle === onglet) || ONGLETS[0];
  const vues = duTheme.filter((l) => courant.statuts.includes(l.statut));
  const themes = Array.from(new Set(toutes.map((l) => l.theme))).sort((a, b) => nomDuTheme(a).localeCompare(nomDuTheme(b)));

  const bouton = 'h-11 rounded-full px-5 text-sm font-medium disabled:opacity-50';
  const plein = `${bouton} bg-stone-900 text-white hover:bg-stone-700`;
  const contour = `${bouton} border border-stone-300 bg-white text-stone-800 hover:border-stone-900`;

  const carte = (l: Ligne) => {
    const s = saisie[l.id] || {};
    const pret = publiable({ ...l, agence: (s.agence ?? '').trim() || l.agence, url: (s.url ?? '').trim() || l.url });
    const lien = l.url || l.lienPortail;
    const occupe = busy === l.id;
    return (
      <li key={l.id} className="flex flex-col overflow-hidden border border-stone-200 bg-white">
        {lien ? (
          <a href={lien} target="_blank" rel="noopener noreferrer" aria-label="Voir l’annonce">
            <Photo src={l.image} />
          </a>
        ) : (
          <Photo src={l.image} />
        )}
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="min-w-0 flex-1">
            <p className="font-medium text-stone-900">
              {l.type}
              {l.travaux ? `, ${l.travaux}` : ''}
            </p>
            <p className="text-sm text-stone-600">{[l.lieu, l.surface, l.prix].filter(Boolean).join(' · ')}</p>
            <p className="mt-1 text-sm text-stone-500">
              {[nomDuTheme(l.theme), l.agence || 'agence à trouver', l.portail].filter(Boolean).join(' · ')}
            </p>
            <p className="mt-1 text-sm">
              {l.url && (
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="mr-4 underline underline-offset-2">
                  fiche de l’agence
                </a>
              )}
              {l.lienPortail && (
                <a href={l.lienPortail} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  annonce sur le portail
                </a>
              )}
            </p>
          </div>

          {(l.statut === 'a_trier' || l.statut === 'retenu') && !publiable(l) && (
            <div className="grid gap-2">
              {!(l.agence || '').trim() && (
                <input
                  value={s.agence ?? ''}
                  onChange={(e) => setSaisie((p) => ({ ...p, [l.id]: { ...p[l.id], agence: e.target.value } }))}
                  placeholder="Nom de l’agence (ou Particulier)"
                  aria-label="Nom de l’agence"
                  className="h-11 rounded-[10px] border border-stone-300 px-3 text-base"
                />
              )}
              <input
                value={s.url ?? ''}
                onChange={(e) => setSaisie((p) => ({ ...p, [l.id]: { ...p[l.id], url: e.target.value } }))}
                placeholder="Lien de la fiche sur le site de l’agence"
                aria-label="Lien de la fiche sur le site de l’agence"
                inputMode="url"
                className="h-11 rounded-[10px] border border-stone-300 px-3 text-base"
              />
            </div>
          )}

          {l.statut === 'publie' && (
            <div className="flex flex-col gap-2 rounded-[10px] bg-stone-50 p-3">
              <label className="text-xs font-medium uppercase tracking-wide text-stone-500" htmlFor={`accroche-${l.id}`}>
                Accroche pour l’accueil (ex. « 6 m sous plafond »)
              </label>
              <input
                id={`accroche-${l.id}`}
                defaultValue={l.accroche || ''}
                maxLength={80}
                onBlur={(e) => {
                  if ((e.target.value.trim() || null) !== (l.accroche || null)) mettreEnAvant(l, !!l.une, e.target.value);
                }}
                placeholder="Sans accroche, l’accueil affiche le type de bien"
                className="h-11 rounded-[10px] border border-stone-300 bg-white px-3 text-base"
              />
              <label className="flex items-center gap-2 text-sm font-medium text-stone-800">
                <input type="checkbox" checked={!!l.une} disabled={occupe} onChange={(e) => mettreEnAvant(l, e.target.checked, l.accroche || '')} className="h-5 w-5" />
                Mettre en avant sur l’accueil
              </label>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {(l.statut === 'a_trier' || l.statut === 'retenu') && (
              <>
                {pret ? (
                  <button type="button" onClick={() => agir(l, 'publier')} disabled={occupe} className={plein}>
                    Publier
                  </button>
                ) : (
                  l.statut === 'a_trier' && (
                    <button type="button" onClick={() => agir(l, 'retenir')} disabled={occupe} className={plein}>
                      Retenir
                    </button>
                  )
                )}
                <button type="button" onClick={() => agir(l, 'ecarter')} disabled={occupe} className={contour}>
                  Écarter
                </button>
              </>
            )}
            {l.statut === 'publie' && (
              <button type="button" onClick={() => agir(l, 'retirer')} disabled={occupe} className={contour}>
                Retirer du site
              </button>
            )}
            {(l.statut === 'ecarte' || l.statut === 'retire') && (
              <button type="button" onClick={() => agir(l, l.statut === 'retire' && publiable(l) ? 'publier' : 'remettre')} disabled={occupe} className={contour}>
                {l.statut === 'retire' && publiable(l) ? 'Remettre en ligne' : 'Remettre à trier'}
              </button>
            )}
          </div>
        </div>
      </li>
    );
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <h1 className="font-serif text-xl">Annonces repérées</h1>
          <a href="/admin" className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-900">
            Retour à l’administration
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {!token && (
          <p className="text-sm text-stone-600">
            Connectez-vous d’abord sur la page <a href="/admin" className="underline">Administration</a>, puis revenez ici.
          </p>
        )}
        {error && (
          <p role="alert" className="mb-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {lignes && (
          <>
            <p className="max-w-3xl text-sm text-stone-600">
              Triez sur la photo. « Publier » met l’annonce sur le site dans les dix minutes. « Retenir » la garde : l’agence est cherchée au passage suivant de la veille. La photo n’est
              visible qu’ici.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {ONGLETS.map((o) => {
                const n = duTheme.filter((l) => o.statuts.includes(l.statut)).length;
                const actif = o.cle === courant.cle;
                return (
                  <button
                    key={o.cle}
                    type="button"
                    onClick={() => setOnglet(o.cle)}
                    aria-pressed={actif}
                    className={`h-11 rounded-full border px-4 text-sm ${actif ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-stone-900'}`}
                  >
                    {o.nom} ({n})
                  </button>
                );
              })}
              {themes.length > 1 && (
                <select value={theme} onChange={(e) => setTheme(e.target.value)} aria-label="Thème" className="h-11 rounded-[10px] border border-stone-300 bg-white px-3 text-base sm:ml-auto">
                  <option value="">Tous les thèmes</option>
                  {themes.map((t) => (
                    <option key={t} value={t}>
                      {nomDuTheme(t)} ({toutes.filter((l) => l.theme === t && courant.statuts.includes(l.statut)).length})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {vues.length === 0 ? (
              <p className="mt-6 border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">{courant.vide}</p>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{vues.map(carte)}</ul>
            )}
          </>
        )}
      </div>
    </main>
  );
}
