'use client';

import { useEffect, useState } from 'react';
import { getSupabase } from '../../../lib/supabase';
import Mesure, { KINDS } from '../../lettre/Mesure';
import DessinTirage from '../../lithos/Dessin';
import { TIRAGES } from '../../../lib/tirages';
import { NEWSLETTERS } from '../../../lib/newsletters';
import { sujetCourt } from '../../../lib/themeArticles';

// Les dessins d'annonce (demande d'Evrard, 5 décembre 2026) : tous les croquis faits pour un bien, gardés ici même quand
// le bien n'est plus mis en avant, puis les modèles disponibles. Même clé que la page d'administration.
const KEY = 'singulier:admin-token';
const GRILLE = 'repeating-linear-gradient(0deg, transparent 0 23px, rgba(31,30,28,0.07) 23px 24px), repeating-linear-gradient(90deg, transparent 0 23px, rgba(31,30,28,0.07) 23px 24px)';
// une valeur d'exemple par modèle, pour le voir dessiné
const EXEMPLE: Record<string, number> = { hauteur: 4.5, verriere: 3, surface: 40, jardin: 60, vue: 6, etage: 6, fabrique: 0, maison: 3, terrasse: 18.5, triplex: 3, peniche: 0, villa: 0 };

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

// Un tirage d'art : un dessin proposé pour la page /lithos, rangé par thème. Evrard le met en ligne, le retire ou l'écarte ici.
interface Tirage {
  id: string;
  theme: string;
  croquis: string;
  valeur: number | null;
  note: string | null;
  titre: string;
  statut: 'propose' | 'en_ligne' | 'ecarte';
  bien: string | null;
  lieu: string | null;
  url: string | null;
}
const ETAT: Record<Tirage['statut'], string> = { propose: 'Proposé', en_ligne: 'En ligne', ecarte: 'Écarté' };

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
  const [tirages, setTirages] = useState<Tirage[] | null>(null);
  const [busy, setBusy] = useState('');
  const [voirEcartes, setVoirEcartes] = useState(false);

  async function chargerTirages(t: string) {
    const { data, error: e } = await getSupabase().rpc('admin_lithos_bo', { p_token: t });
    if (!e) setTirages((data as Tirage[]) || []);
  }
  async function maj(t: Tirage, champs: { statut?: Tirage['statut']; titre?: string }) {
    if (!token || busy) return;
    setBusy(t.id);
    await getSupabase().rpc('admin_litho_maj', { p_token: token, p_id: t.id, p_statut: champs.statut ?? null, p_titre: champs.titre ?? null });
    await chargerTirages(token);
    setBusy('');
  }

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
    chargerTirages(token);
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

            {tirages && (
              <>
                <h2 className="mt-12 text-base font-semibold">Tirages d’art, par thème ({tirages.filter((t) => t.statut === 'en_ligne').length} en ligne, {tirages.filter((t) => t.statut === 'propose').length} proposés)</h2>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600">
                  Trois dessins par thème, tracés un par un d’après des biens repérés. « Mettre en ligne » l’affiche sur la page <a href="/lithos" target="_blank" rel="noreferrer" className="underline underline-offset-2">/lithos</a>. Le nom écrit en bas à droite du dessin se corrige dans le champ, puis se valide en quittant le champ.{' '}
                  <button type="button" onClick={() => setVoirEcartes((v) => !v)} className="underline underline-offset-2">{voirEcartes ? 'Masquer les écartés' : `Voir les écartés (${tirages.filter((t) => t.statut === 'ecarte').length})`}</button>
                </p>
                {NEWSLETTERS.filter((n) => tirages.some((t) => t.theme === n.slug && (voirEcartes || t.statut !== 'ecarte'))).map((n) => (
                  <section key={n.slug} className="mt-8">
                    <h3 className="border-b border-stone-200 pb-2 text-sm font-semibold">{sujetCourt(n.slug) || n.slug}</h3>
                    <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {tirages.filter((t) => t.theme === n.slug && (voirEcartes || t.statut !== 'ecarte')).map((t) => (
                        <li key={t.id} className={`flex flex-col border bg-white ${t.statut === 'en_ligne' ? 'border-stone-900' : 'border-stone-200'} ${t.statut === 'ecarte' ? 'opacity-50' : ''}`}>
                          <span className="flex aspect-square items-center justify-center border-b border-stone-200 bg-white p-[7%]" style={{ backgroundImage: GRILLE, containerType: 'inline-size' }}>
                            <span className="block h-full w-full" style={{ filter: 'url(#main-levee)' }}>
                              <DessinTirage croquis={t.croquis} valeur={t.valeur} titre={t.titre} className="block h-full w-full" />
                            </span>
                          </span>
                          <div className="p-4 text-sm">
                            <p className="flex items-center justify-between gap-3">
                              <span className={`px-2 py-0.5 text-xs font-semibold ${t.statut === 'en_ligne' ? 'bg-[#F6CF4E]' : 'bg-stone-100'}`}>{ETAT[t.statut]}</span>
                              <span className="text-stone-500">{TIRAGES.some((x) => x.cle === t.croquis) ? 'Dessin original' : KINDS.find(([k]) => k === t.croquis)?.[1] || t.croquis}</span>
                            </p>
                            <label className="mt-3 block">
                              <span className="sr-only">Nom écrit sur le tirage</span>
                              <input
                                defaultValue={t.titre}
                                maxLength={90}
                                onBlur={(e) => {
                                  const v = e.target.value.trim();
                                  if (v.length >= 2 && v !== t.titre) maj(t, { titre: v });
                                }}
                                className="h-10 w-full border border-stone-300 bg-white px-2 text-sm outline-none focus:border-stone-900"
                              />
                            </label>
                            {t.bien && <p className="mt-2 text-stone-500">D’après : {t.bien}{t.lieu ? `, ${t.lieu}` : ''}</p>}
                            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                              {t.statut !== 'en_ligne' && <button type="button" disabled={busy === t.id} onClick={() => maj(t, { statut: 'en_ligne' })} className="font-semibold underline underline-offset-2">Mettre en ligne</button>}
                              {t.statut === 'en_ligne' && <button type="button" disabled={busy === t.id} onClick={() => maj(t, { statut: 'propose' })} className="underline underline-offset-2">Retirer</button>}
                              {t.statut === 'propose' && <button type="button" disabled={busy === t.id} onClick={() => maj(t, { statut: 'ecarte' })} className="text-stone-500 underline underline-offset-2">Écarter</button>}
                              {t.statut === 'ecarte' && <button type="button" disabled={busy === t.id} onClick={() => maj(t, { statut: 'propose' })} className="text-stone-500 underline underline-offset-2">Reprendre</button>}
                              {t.url && <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-stone-500 underline underline-offset-2">Voir l’annonce</a>}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </>
            )}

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
