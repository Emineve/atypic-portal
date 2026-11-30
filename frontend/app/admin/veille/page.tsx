'use client';

import { useCallback, useEffect, useState } from 'react';
import { getSupabase } from '../../../lib/supabase';
import { NEWSLETTERS } from '../../../lib/newsletters';

// Les annonces repérées, affichées sur les pages thème. Ici on retire d'un geste celle qui ne respecte pas
// la charte Loftissime, et on peut la remettre. Même clé que la page d'administration : on se connecte d'abord sur /admin.
const KEY = 'singulier:admin-token';

interface Ligne {
  id: string;
  theme: string;
  type: string;
  lieu: string;
  surface: string | null;
  prix: string | null;
  travaux: string | null;
  agence: string;
  url: string;
  published: boolean;
  maj: string | null;
}

const nomDuTheme = (slug: string) => NEWSLETTERS.find((n) => n.slug === slug)?.nom || slug;

export default function Veille() {
  const [token, setToken] = useState<string | null>(null);
  const [lignes, setLignes] = useState<Ligne[] | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [agence, setAgence] = useState('');

  useEffect(() => {
    try {
      setToken(sessionStorage.getItem(KEY) || '');
    } catch {
      setToken('');
    }
  }, []);

  const load = useCallback(async (t: string) => {
    setError('');
    const { data, error: e } = await getSupabase().rpc('admin_theme_listings', { p_token: t });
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

  async function basculer(l: Ligne) {
    if (!token) return;
    setBusy(l.id);
    const { error: e } = await getSupabase().rpc('admin_set_theme_listing', { p_token: token, p_id: l.id, p_published: !l.published });
    setBusy('');
    if (e) {
      setError('La modification n’a pas pu être enregistrée : ' + e.message);
      return;
    }
    load(token);
  }

  if (token === null) return null;

  const agences = Array.from(new Set((lignes || []).map((l) => l.agence))).sort((a, b) => a.localeCompare(b));
  const vues = (lignes || []).filter((l) => !agence || l.agence === agence);
  const enLigne = vues.filter((l) => l.published);
  const retirees = vues.filter((l) => !l.published);

  const rangee = (l: Ligne) => (
    <li key={l.id} className="flex flex-col gap-3 border border-stone-200 bg-white p-4 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <p className="font-medium text-stone-900">
          {l.type}
          {l.travaux ? `, ${l.travaux}` : ''}
        </p>
        <p className="text-sm text-stone-600">{[l.lieu, l.surface, l.prix].filter(Boolean).join(' · ')}</p>
        <p className="text-sm text-stone-500">
          {nomDuTheme(l.theme)} · {l.agence} ·{' '}
          <a href={l.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            voir l’annonce
          </a>
        </p>
      </div>
      <button
        type="button"
        onClick={() => basculer(l)}
        disabled={busy === l.id}
        className={`h-11 shrink-0 rounded-full border px-5 text-sm font-medium disabled:opacity-50 ${l.published ? 'border-stone-900 bg-white text-stone-900 hover:bg-stone-900 hover:text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-stone-900'}`}
      >
        {busy === l.id ? 'Un instant…' : l.published ? 'Retirer du site' : 'Remettre en ligne'}
      </button>
    </li>
  );

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <h1 className="font-serif text-xl">Annonces repérées</h1>
          <a href="/admin" className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-900">
            Retour à l’administration
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-8">
        {!token && (
          <p className="text-sm text-stone-600">
            Connectez-vous d’abord sur la page <a href="/admin" className="underline">Administration</a>, puis revenez ici.
          </p>
        )}
        {error && <p className="mb-4 text-sm text-red-700">{error}</p>}

        {lignes && (
          <>
            <p className="text-sm text-stone-600">
              Les annonces affichées sur les pages thème. Retirez celles qui ne respectent pas la charte Loftissime : elles disparaissent du site dans les dix minutes, et restent ici au cas où.
            </p>
            {agences.length > 1 && (
              <label className="mt-5 block text-sm font-medium text-stone-900">
                Agence
                <select value={agence} onChange={(e) => setAgence(e.target.value)} className="mt-1.5 block h-11 rounded-[10px] border border-stone-300 bg-white px-3 text-base">
                  <option value="">Toutes ({lignes.length})</option>
                  {agences.map((a) => (
                    <option key={a} value={a}>
                      {a} ({lignes.filter((l) => l.agence === a).length})
                    </option>
                  ))}
                </select>
              </label>
            )}

            <h2 className="mt-8 font-serif text-lg">En ligne ({enLigne.length})</h2>
            <ul className="mt-3 space-y-3">
              {enLigne.map(rangee)}
              {enLigne.length === 0 && <li className="border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">Aucune annonce en ligne.</li>}
            </ul>

            {retirees.length > 0 && (
              <>
                <h2 className="mt-10 font-serif text-lg">Retirées ({retirees.length})</h2>
                <ul className="mt-3 space-y-3">{retirees.map(rangee)}</ul>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}
