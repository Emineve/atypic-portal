'use client';

import { useCallback, useEffect, useState } from 'react';
import { getSupabase } from '../../../lib/supabase';

// Les partenaires à approcher (demande d'Evrard, 5 décembre 2026) : des professionnels repérés sur le web, rangés par métier.
// Rien n'est envoyé d'ici : c'est un carnet. Seules des coordonnées professionnelles publiques y figurent.
// Même clé que la page d'administration.
const KEY = 'singulier:admin-token';

type Statut = 'a_contacter' | 'contacte' | 'partenaire' | 'ecarte';
interface Partenaire {
  id: string;
  metier: 'architecte' | 'courtier' | 'notaire' | 'entrepreneur' | 'negociateur';
  nom: string;
  ville: string | null;
  instagram: string | null;
  tiktok: string | null;
  site: string | null;
  note: string | null;
  source: string | null;
  statut: Statut;
}
// dans l'ordre donné par Evrard (5 décembre 2026)
const METIERS: [Partenaire['metier'], string][] = [['notaire', 'Notaires'], ['courtier', 'Courtiers'], ['entrepreneur', 'Entrepreneurs du bâtiment'], ['architecte', 'Architectes d’intérieur'], ['negociateur', 'Négociateurs immobiliers']];
const ETATS: [Statut, string][] = [['a_contacter', 'À contacter'], ['contacte', 'Contacté'], ['partenaire', 'Partenaire'], ['ecarte', 'Écarté']];
const lien = (v: string) => (/^https?:\/\//.test(v) ? v : /^(www\.)?(instagram|tiktok)\.com\//.test(v) ? `https://${v}` : null);

export default function Partenaires() {
  const [token, setToken] = useState<string | null>(null);
  const [liste, setListe] = useState<Partenaire[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      setToken(sessionStorage.getItem(KEY) || '');
    } catch {
      setToken('');
    }
  }, []);
  const load = useCallback(async (t: string) => {
    const { data, error: e } = await getSupabase().rpc('admin_partenaires_bo', { p_token: t });
    if (e) setError('Accès refusé ou erreur. Reconnectez-vous sur la page Administration.');
    else setListe((data as Partenaire[]) || []);
  }, []);
  useEffect(() => {
    if (token) load(token);
  }, [token, load]);

  async function maj(p: Partenaire, champs: { statut?: Statut; note?: string; instagram?: string; tiktok?: string }) {
    if (!token) return;
    await getSupabase().rpc('admin_partenaire_maj', { p_token: token, p_id: p.id, p_statut: champs.statut ?? null, p_note: champs.note ?? null, p_instagram: champs.instagram ?? null, p_tiktok: champs.tiktok ?? null });
    await load(token);
  }

  const champ = 'h-10 w-full border border-stone-300 bg-white px-2 text-sm outline-none focus:border-stone-900';
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <h1 className="font-serif text-xl">Partenaires</h1>
          <a href="/admin" className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-900">Retour à l’administration</a>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 py-8">
        {!token && (
          <p className="text-sm text-stone-600">
            Connectez-vous d’abord sur la page <a href="/admin" className="underline">Administration</a>, puis revenez ici.
          </p>
        )}
        {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}
        {liste && (
          <>
            <p className="max-w-3xl text-sm leading-relaxed text-stone-600">
              Des professionnels repérés sur le web, à approcher. Une veille en ajoute de nouveaux le lundi et le jeudi. Rien n’est envoyé d’ici. Les comptes Instagram et TikTok marqués « à vérifier » n’ont pas pu être confirmés : corrigez-les dans le champ, la modification s’enregistre en quittant le champ.
            </p>
            {METIERS.map(([m, nom]) => {
              const du = liste.filter((p) => p.metier === m);
              return (
                <section key={m} className="mt-8">
                  <h2 className="border-b border-stone-200 pb-2 text-base font-semibold">{nom} ({du.length})</h2>
                  {du.length === 0 && <p className="mt-3 text-sm text-stone-600">Aucun contact pour l’instant.</p>}
                  <ul className="mt-4 grid gap-5 md:grid-cols-2">
                    {du.map((p) => (
                      <li key={p.id} className={`border border-stone-200 bg-white p-4 text-sm ${p.statut === 'ecarte' ? 'opacity-50' : ''}`}>
                        <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <span className="text-base font-semibold">{p.nom}</span>
                          <span className="text-stone-500">{p.ville}</span>
                        </p>
                        {p.note && <p className="mt-2 leading-relaxed text-stone-600">{p.note}</p>}
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          <label>
                            <span className="text-xs font-semibold text-stone-500">Instagram</span>
                            <input defaultValue={p.instagram || ''} maxLength={120} onBlur={(e) => e.target.value.trim() !== (p.instagram || '') && maj(p, { instagram: e.target.value.trim() })} className={champ} />
                          </label>
                          <label>
                            <span className="text-xs font-semibold text-stone-500">TikTok</span>
                            <input defaultValue={p.tiktok || ''} maxLength={120} placeholder="non trouvé" onBlur={(e) => e.target.value.trim() !== (p.tiktok || '') && maj(p, { tiktok: e.target.value.trim() })} className={champ} />
                          </label>
                        </div>
                        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                          {p.site && <a href={p.site} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Site</a>}
                          {p.instagram && lien(p.instagram) && <a href={lien(p.instagram) as string} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Instagram</a>}
                          {p.source && lien(p.source) ? <a href={p.source} target="_blank" rel="noopener noreferrer" className="text-stone-500 underline underline-offset-2">Source</a> : p.source ? <span className="text-stone-500">Source : {p.source}</span> : null}
                        </p>
                        <label className="mt-3 block">
                          <span className="sr-only">Suivi</span>
                          <select value={p.statut} onChange={(e) => maj(p, { statut: e.target.value as Statut })} className={`${champ} sm:w-48`}>
                            {ETATS.map(([s, l]) => <option key={s} value={s}>{l}</option>)}
                          </select>
                        </label>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </>
        )}
      </div>
    </main>
  );
}
