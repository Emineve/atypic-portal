'use client';

import { useEffect, useState } from 'react';
import { getSupabase } from '../../../lib/supabase';
import Mesure, { KINDS } from '../../lettre/Mesure';

// Les dessins d'annonce (demande d'Evrard, 5 décembre 2026) : tous les croquis faits pour un bien, gardés ici même quand
// le bien n'est plus mis en avant, puis les modèles disponibles. Même clé que la page d'administration.
const KEY = 'singulier:admin-token';
const GRILLE = 'repeating-linear-gradient(0deg, transparent 0 23px, rgba(31,30,28,0.07) 23px 24px), repeating-linear-gradient(90deg, transparent 0 23px, rgba(31,30,28,0.07) 23px 24px)';
// une valeur d'exemple par modèle, pour le voir dessiné
const EXEMPLE: Record<string, number> = { hauteur: 4.5, verriere: 3, surface: 40, jardin: 60, vue: 6, etage: 6, fabrique: 0, maison: 3, terrasse: 18.5, triplex: 3 };

interface Dessin {
  id: string;
  croquis: string;
  valeur: number | null;
  note: string | null;
  accroche: string | null;
  detail: string | null;
  type: string;
  lieu: string | null;
  prix: string | null;
  agence: string | null;
  url: string | null;
  une: boolean;
  enLigne: boolean;
  maj: string;
}

const jour = (s: string) => s.split('-').reverse().join('/');
const nomModele = (k: string) => KINDS.find(([c]) => c === k)?.[1] || k;

function Cadre({ kind, valeur, note }: { kind: string; valeur?: number | null; note?: string | null }) {
  return (
    <span className="flex aspect-[3/2] items-center justify-center border-b border-stone-200 bg-white" style={{ backgroundImage: GRILLE }}>
      <span className="block h-[82%]" style={{ filter: 'url(#main-levee)' }}>
        <Mesure kind={kind} valeur={valeur} note={note} className="block h-full w-auto" />
      </span>
    </span>
  );
}

export default function Dessins() {
  const [token, setToken] = useState<string | null>(null);
  const [liste, setListe] = useState<Dessin[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      setToken(sessionStorage.getItem(KEY) || '');
    } catch {
      setToken('');
    }
  }, []);
  useEffect(() => {
    if (!token) return;
    getSupabase()
      .rpc('admin_croquis_bo', { p_token: token })
      .then(({ data, error: e }) => {
        if (e) setError('Accès refusé ou erreur. Reconnectez-vous sur la page Administration.');
        else setListe((data as Dessin[]) || []);
      });
  }, [token]);

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* le même trait « à main levée » que sur l'accueil */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="main-levee">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="b" />
          <feDisplacementMap in="SourceGraphic" in2="b" scale="2.2" />
        </filter>
      </svg>
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <h1 className="font-serif text-xl">Dessins d’annonce</h1>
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
            <h2 className="text-base font-semibold">Dessins faits pour un bien ({liste.length})</h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">Chaque dessin reste ici, même quand le bien n’est plus mis en avant sur l’accueil ou n’est plus en ligne.</p>
            {liste.length === 0 && <p className="mt-6 text-sm text-stone-600">Aucun dessin pour l’instant.</p>}
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {liste.map((d) => (
                <li key={d.id} className="flex flex-col border border-stone-200 bg-white">
                  <Cadre kind={d.croquis} valeur={d.valeur} note={d.note} />
                  <div className="p-4 text-sm">
                    <p className="font-semibold">{d.accroche || d.type}{d.detail ? ` ${d.detail}` : ''}</p>
                    <p className="mt-1 text-stone-600">{[d.lieu, d.prix, d.agence].filter(Boolean).join(' · ')}</p>
                    <p className="mt-1 text-stone-500">
                      Modèle : {nomModele(d.croquis)} · {d.une ? 'sur l’accueil' : d.enLigne ? 'en ligne, hors accueil' : 'plus en ligne'} · {jour(d.maj)}
                    </p>
                    {d.url && <p className="mt-2"><a href={d.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Voir l’annonce</a></p>}
                  </div>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-base font-semibold">Modèles disponibles ({KINDS.length - 1})</h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">Les dessins de base, ici avec une valeur d’exemple. Chaque bien mis en avant reprend l’un d’eux, à sa mesure.</p>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {KINDS.filter(([k]) => k !== 'aucun').map(([k, nom]) => (
                <li key={k} className="flex flex-col border border-stone-200 bg-white">
                  <Cadre kind={k} valeur={EXEMPLE[k] || null} />
                  <p className="p-4 text-sm font-semibold">{nom}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
