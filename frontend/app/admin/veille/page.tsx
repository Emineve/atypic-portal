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
  // Tri par lot : les annonces cochées, et ce que le dernier lot a donné
  const [choix, setChoix] = useState<Set<string>>(new Set());
  const [lot, setLot] = useState('');
  const [bilan, setBilan] = useState('');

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

  // Tri par lot. « Publier » met en ligne les annonces prêtes ; celles dont l'agence manque sont retenues, comme sur la carte.
  async function agirEnLot(action: 'publier' | 'ecarter', cibles: Ligne[]) {
    if (!token || busy || lot || cibles.length === 0) return;
    setError('');
    setBilan('');
    let publiees = 0;
    let retenues = 0;
    let ecartees = 0;
    let ratees = 0;
    let laissees = 0;
    for (let i = 0; i < cibles.length; i++) {
      const l = cibles[i];
      setLot(`${i + 1} sur ${cibles.length}`);
      const s = saisie[l.id] || {};
      const agence = (s.agence ?? '').trim() || null;
      const saisi = (s.url ?? '').trim();
      const url = saisi.startsWith('https://') ? saisi : null;
      let fait: Action = 'ecarter';
      if (action === 'publier') {
        if (publiable({ ...l, agence: agence || l.agence, url: url || l.url })) fait = 'publier';
        else if (l.statut === 'a_trier') fait = 'retenir';
        else {
          laissees++;
          continue;
        }
      }
      const { error: e } = await getSupabase().rpc('admin_trier_theme_listing', { p_token: token, p_id: l.id, p_action: fait, p_agence: agence, p_url: url });
      if (e) {
        ratees++;
        continue;
      }
      if (fait === 'publier') publiees++;
      else if (fait === 'retenir') retenues++;
      else ecartees++;
      setLignes((prev) =>
        (prev || []).map((x) =>
          x.id === l.id
            ? { ...x, statut: APRES[fait], agence: agence || x.agence, url: url || x.url || (fait === 'publier' && estParticulier(agence || x.agence) ? x.lienPortail : null) }
            : x
        )
      );
    }
    setLot('');
    setChoix(new Set());
    const n = (k: number, un: string, plusieurs: string) => `${k} ${k > 1 ? plusieurs : un}`;
    const morceaux = [
      publiees ? n(publiees, 'annonce publiée', 'annonces publiées') : '',
      retenues ? `${n(retenues, 'retenue', 'retenues')} (agence à trouver)` : '',
      ecartees ? n(ecartees, 'annonce écartée', 'annonces écartées') : '',
      laissees ? `${n(laissees, 'laissée', 'laissées')} en attente d’agence` : '',
    ].filter(Boolean);
    setBilan(morceaux.join(', ') + (morceaux.length ? '.' : ''));
    if (ratees) setError(`${n(ratees, 'annonce n’a pas pu être enregistrée', 'annonces n’ont pas pu être enregistrées')}. Réessayez.`);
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
  // La sélection ne vaut que pour ce qui est à l'écran, dans les deux onglets où l'on trie
  const lotPossible = courant.cle === 'a_trier' || courant.cle === 'retenu';
  const cochees = lotPossible ? vues.filter((l) => choix.has(l.id)) : [];
  const basculer = (id: string) =>
    setChoix((p) => {
      const q = new Set(p);
      if (q.has(id)) q.delete(id);
      else q.add(id);
      return q;
    });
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
      <li key={l.id} className={`relative flex flex-col overflow-hidden border bg-white ${choix.has(l.id) && lotPossible ? 'border-stone-900 ring-2 ring-stone-900' : 'border-stone-200'}`}>
        {lotPossible && (
          <label className="absolute left-2 top-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] bg-white/90 shadow">
            <input type="checkbox" checked={choix.has(l.id)} onChange={() => basculer(l.id)} disabled={!!lot} aria-label={`Sélectionner : ${l.type}, ${l.lieu}`} className="h-6 w-6 accent-stone-900" />
          </label>
        )}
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
                    onClick={() => {
                      setOnglet(o.cle);
                      setChoix(new Set());
                      setBilan('');
                    }}
                    aria-pressed={actif}
                    className={`h-11 rounded-full border px-4 text-sm ${actif ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-stone-900'}`}
                  >
                    {o.nom} ({n})
                  </button>
                );
              })}
              {themes.length > 1 && (
                <select value={theme} onChange={(e) => {
                    setTheme(e.target.value);
                    setChoix(new Set());
                  }} aria-label="Thème" className="h-11 rounded-[10px] border border-stone-300 bg-white px-3 text-base sm:ml-auto">
                  <option value="">Tous les thèmes</option>
                  {themes.map((t) => (
                    <option key={t} value={t}>
                      {nomDuTheme(t)} ({toutes.filter((l) => l.theme === t && courant.statuts.includes(l.statut)).length})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {lotPossible && vues.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <button
                  type="button"
                  disabled={!!lot}
                  onClick={() => setChoix(cochees.length === vues.length ? new Set() : new Set(vues.map((l) => l.id)))}
                  className="underline underline-offset-4 hover:text-stone-600 disabled:opacity-50"
                >
                  {cochees.length === vues.length ? 'Tout désélectionner' : `Tout sélectionner (${vues.length})`}
                </button>
                <span className="text-stone-500">Cochez les annonces sur leur photo pour les publier ou les écarter d’un coup.</span>
              </div>
            )}
            {bilan && (
              <p role="status" className="mt-3 text-sm font-medium text-stone-800">
                {bilan}
              </p>
            )}

            {vues.length === 0 ? (
              <p className="mt-6 border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">{courant.vide}</p>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{vues.map(carte)}</ul>
            )}
          </>
        )}
      </div>

      {cochees.length > 0 && (
        <div className="sticky bottom-0 z-20 border-t border-stone-300 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-6 py-3">
            <p className="mr-auto text-sm font-medium" aria-live="polite">
              {lot ? `Enregistrement : ${lot}…` : `${cochees.length} ${cochees.length > 1 ? 'annonces sélectionnées' : 'annonce sélectionnée'}`}
            </p>
            <button type="button" onClick={() => agirEnLot('publier', cochees)} disabled={!!lot} className={plein}>
              Publier la sélection
            </button>
            <button type="button" onClick={() => agirEnLot('ecarter', cochees)} disabled={!!lot} className={contour}>
              Écarter la sélection
            </button>
            <button type="button" onClick={() => setChoix(new Set())} disabled={!!lot} className="h-11 px-3 text-sm text-stone-600 underline underline-offset-4 disabled:opacity-50">
              Annuler
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
