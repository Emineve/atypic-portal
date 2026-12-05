'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabase } from '../../../lib/supabase';
import { BUDGETS, budgetCourt, correspond, dansTranche, lireCriteres, type Criteres } from './criteres';
import { getToutesAnnonces, type AnnonceDuCatalogue } from '../../../lib/toutesAnnonces';

// Les recherches des acheteurs, et les biens à leur envoyer (demande d'Evrard, 4 décembre 2026).
// Pour chaque recherche : ce que l'acheteur a écrit, les biens proposés (avec la raison du choix), ceux déjà envoyés.
// On coche les biens à garder, on ajoute un mot si l'on veut, on regarde l'aperçu, puis on envoie : le mail part à l'acheteur.
// Les propositions sont déposées par la veille des sélections ; rien ne part sans validation ici.
// Même clé que la page d'administration : on se connecte d'abord sur /admin.
const KEY = 'singulier:admin-token';

interface Proposition {
  id: string;
  statut: 'proposee' | 'ecartee' | 'envoyee';
  raison: string | null;
  envoyee: string | null;
  type: string;
  lieu: string | null;
  surface: string | null;
  prix: string | null;
  agence: string | null;
  url: string | null;
  enLigne: boolean;
}
type Statut = 'active' | 'a_qualifier' | 'archivee';
const ONGLETS: [Statut, string][] = [['active', 'En cours'], ['a_qualifier', 'À qualifier'], ['archivee', 'Rangées']];

interface Recherche {
  id: string;
  email: string;
  texte: string;
  precisions: string | null;
  statut: Statut;
  nom: string | null;
  telephone: string | null;
  note: string | null;
  source: string | null;
  cree: string;
  propositions: Proposition[];
}

// Les filtres de la liste (demande d'Evrard, 5 décembre 2026) : budget, secteur, origine, ancienneté, téléphone, mot-clé.
// Les critères sont lus dans le texte de chaque demande, voir criteres.ts.
const VIDE = { mot: '', budget: '', secteur: '', origine: '', date: '', tel: false };
const DATES: [string, string, number, number][] = [['d1', 'Moins de 3 mois', 0, 3], ['d2', '3 à 12 mois', 3, 12], ['d3', 'Plus d’un an', 12, Infinity]];
const sansAccent = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const CHAMP = 'h-11 border border-stone-300 bg-white px-3 text-sm outline-none focus:border-stone-900';

const jour = (s: string) => {
  const [a, m, j] = s.slice(0, 10).split('-');
  return `${j}/${m}/${a}`;
};

export default function Recherches() {
  const [token, setToken] = useState<string | null>(null);
  const [liste, setListe] = useState<Recherche[] | null>(null);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState('');
  const [onglet, setOnglet] = useState<Statut>('active');
  const [coche, setCoche] = useState<Record<string, boolean>>({}); // par proposition ; cochée d'office tant qu'on n'y touche pas
  const [mots, setMots] = useState<Record<string, string>>({}); // le mot d'accompagnement, par recherche
  const [apercu, setApercu] = useState<{ id: string; html: string } | null>(null);

  useEffect(() => {
    try {
      setToken(sessionStorage.getItem(KEY) || '');
    } catch {
      setToken('');
    }
  }, []);

  const load = useCallback(async (t: string) => {
    setError('');
    const { data, error: e } = await getSupabase().rpc('admin_recherches_bo', { p_token: t });
    if (e) {
      setError('Accès refusé ou erreur. Reconnectez-vous sur la page Administration.');
      setListe(null);
      return;
    }
    setListe((data as Recherche[]) || []);
  }, []);

  useEffect(() => {
    if (token) load(token);
  }, [token, load]);

  const retenues = (r: Recherche) => r.propositions.filter((p) => p.statut === 'proposee' && p.enLigne && p.url && coche[p.id] !== false).map((p) => p.id);

  async function ranger(r: Recherche, statut: Statut) {
    if (!token || busy) return;
    setBusy(r.id);
    await getSupabase().rpc('admin_recherche_statut', { p_token: token, p_id: r.id, p_statut: statut });
    await load(token);
    setBusy('');
  }

  async function ecarter(p: Proposition, statut: 'proposee' | 'ecartee') {
    if (!token || busy) return;
    setBusy(p.id);
    await getSupabase().rpc('admin_proposition_statut', { p_token: token, p_id: p.id, p_statut: statut });
    await load(token);
    setBusy('');
  }

  async function voir(r: Recherche) {
    if (!token) return;
    const { data, error: e } = await getSupabase().rpc('admin_apercu_selection', { p_token: token, p_recherche: r.id, p_propositions: retenues(r), p_mot: mots[r.id] || null });
    if (e || typeof data !== 'string') return setError('L’aperçu n’a pas pu être préparé.');
    setApercu({ id: r.id, html: data });
  }

  async function envoyer(r: Recherche) {
    if (!token || busy) return;
    const ids = retenues(r);
    if (!ids.length) return;
    if (!window.confirm(`Envoyer ${ids.length > 1 ? `ces ${ids.length} biens` : 'ce bien'} à ${r.email} ?`)) return;
    setBusy(r.id);
    setError('');
    setInfo('');
    const { data, error: e } = await getSupabase().rpc('admin_envoyer_selection', { p_token: token, p_recherche: r.id, p_propositions: ids, p_mot: mots[r.id] || null });
    if (e || !data) setError('La sélection n’est pas partie. Réessayez.');
    else {
      setInfo(`Sélection envoyée à ${r.email} (${data} bien${Number(data) > 1 ? 's' : ''}).`);
      setApercu(null);
      setMots((m) => ({ ...m, [r.id]: '' }));
    }
    await load(token);
    setBusy('');
  }

  const [f, setF] = useState(VIDE);
  // les biens en ligne, pour montrer sur chaque fiche « À qualifier » ceux qui correspondent (affichage seul, aucun envoi)
  const [biens, setBiens] = useState<(AnnonceDuCatalogue & { euros: number })[]>([]);
  useEffect(() => {
    if (!token) return;
    getToutesAnnonces()
      .then((l) => setBiens(l.map((a) => ({ ...a, euros: Number(((a.prix || '').replace(/[\s\u00a0\u202f]/g, '').match(/(\d{4,})€/) || [])[1]) || 0 }))))
      .catch(() => setBiens([]));
  }, [token]);
  const criteres = useMemo(() => {
    const m = new Map<string, Criteres>();
    const now = Date.now();
    (liste || []).forEach((r) => m.set(r.id, lireCriteres(r, now)));
    return m;
  }, [liste]);
  const delOnglet = (liste || []).filter((r) => r.statut === onglet);
  const compte = (lire: (c: Criteres) => string[]) => {
    const n = new Map<string, number>();
    delOnglet.forEach((r) => lire(criteres.get(r.id) as Criteres).forEach((k) => n.set(k, (n.get(k) || 0) + 1)));
    return n;
  };
  const secteurs = Array.from(compte((c) => (c.secteurs.length ? c.secteurs : ['nc']))).sort((a, b) => (a[0] === 'nc' ? 1 : b[0] === 'nc' ? -1 : parseInt(a[0]) - parseInt(b[0])));
  const origines = Array.from(compte((c) => [c.origine])).sort((a, b) => b[1] - a[1]);
  const filtrable = delOnglet.length > 6;
  const actif = filtrable && (f.mot.trim() !== '' || f.budget !== '' || f.secteur !== '' || f.origine !== '' || f.date !== '' || f.tel);
  const visibles = !actif
    ? delOnglet
    : delOnglet.filter((r) => {
        const c = criteres.get(r.id) as Criteres;
        if (f.budget && !dansTranche(c, f.budget)) return false;
        if (f.secteur && !(f.secteur === 'nc' ? c.secteurs.length === 0 : c.secteurs.includes(f.secteur))) return false;
        if (f.origine && c.origine !== f.origine) return false;
        if (f.date) {
          const d = DATES.find((x) => x[0] === f.date);
          if (d && !(c.mois >= d[2] && c.mois < d[3])) return false;
        }
        if (f.tel && !r.telephone) return false;
        if (f.mot.trim()) {
          const foin = sansAccent([r.nom, r.email, r.texte, r.note, r.precisions].filter(Boolean).join(' '));
          if (!sansAccent(f.mot).split(/\s+/).filter(Boolean).every((m) => foin.includes(m))) return false;
        }
        return true;
      });
  const nombre = (s: Statut) => (liste || []).filter((r) => r.statut === s).length;

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <h1 className="font-serif text-xl">Recherches des acheteurs</h1>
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
        {info && <p role="status" className="mb-4 border-l-4 border-[#F6CF4E] bg-white px-4 py-3 text-sm font-medium">{info}</p>}

        {liste && (
          <>
            <p className="max-w-3xl text-sm leading-relaxed text-stone-600">
              Cochez les biens à envoyer, ajoutez un mot si vous le souhaitez, regardez l’aperçu, puis envoyez. Rien ne part sans vous. Les nouveaux biens qui correspondent à une recherche arrivent ici, en attente de votre validation.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {ONGLETS.map(([o, nom]) => (
                <button key={o} type="button" onClick={() => { setOnglet(o); setF(VIDE); }} aria-pressed={onglet === o} className={`h-11 rounded-full border px-4 text-sm ${onglet === o ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-stone-900'}`}>
                  {nom} ({nombre(o)})
                </button>
              ))}
            </div>

            {onglet === 'a_qualifier' && (
              <p className="mt-5 max-w-3xl border-l-4 border-[#F6CF4E] bg-white px-4 py-3 text-sm leading-relaxed">
                Ces acheteurs viennent de votre boîte mail : ils se sont positionnés sur un de vos biens. Leur profil est déduit de cette demande, ils n’ont rien écrit à Loftissime. Tant qu’une fiche reste ici, aucun envoi n’est possible et aucun bien n’est proposé. « Passer en cours » la bascule, une fois l’accord de l’acheteur obtenu.
              </p>
            )}
            {filtrable && (
              <div className="mt-6 border border-stone-200 bg-white p-4">
                <div className="flex flex-wrap items-end gap-3">
                  <label className="min-w-[14rem] flex-1 text-sm font-medium">
                    Mot-clé
                    <input type="search" value={f.mot} onChange={(e) => setF({ ...f, mot: e.target.value })} placeholder="Nom, loft, terrasse, Auteuil…" className={`${CHAMP} mt-1 block w-full font-normal`} />
                  </label>
                  <label className="text-sm font-medium">
                    Budget
                    <select value={f.budget} onChange={(e) => setF({ ...f, budget: e.target.value })} className={`${CHAMP} mt-1 block font-normal`}>
                      <option value="">Tous</option>
                      {BUDGETS.map((b) => <option key={b[0]} value={b[0]}>{b[1]}</option>)}
                      <option value="nc">Non précisé</option>
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Secteur
                    <select value={f.secteur} onChange={(e) => setF({ ...f, secteur: e.target.value })} className={`${CHAMP} mt-1 block font-normal`}>
                      <option value="">Tous</option>
                      {secteurs.map(([k, n]) => <option key={k} value={k}>{k === 'nc' ? 'Non précisé' : `Paris ${k}`} ({n})</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Origine
                    <select value={f.origine} onChange={(e) => setF({ ...f, origine: e.target.value })} className={`${CHAMP} mt-1 block font-normal`}>
                      <option value="">Toutes</option>
                      {origines.map(([k, n]) => <option key={k} value={k}>{k} ({n})</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Demande
                    <select value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={`${CHAMP} mt-1 block font-normal`}>
                      <option value="">Toutes dates</option>
                      {DATES.map((d) => <option key={d[0]} value={d[0]}>{d[1]}</option>)}
                    </select>
                  </label>
                  <label className="flex h-11 items-center gap-2 text-sm">
                    <input type="checkbox" checked={f.tel} onChange={(e) => setF({ ...f, tel: e.target.checked })} className="h-5 w-5 accent-stone-900" />
                    Avec téléphone
                  </label>
                </div>
                <p role="status" className="mt-3 text-sm text-stone-600">
                  {actif ? `${visibles.length} sur ${delOnglet.length}` : `${delOnglet.length} demandes`}
                  {actif && <> · <button type="button" onClick={() => setF(VIDE)} className="underline underline-offset-2 hover:text-stone-900">Effacer les filtres</button></>}
                </p>
              </div>
            )}
            {visibles.length === 0 && actif && <p className="mt-8 text-sm text-stone-600">Aucune demande ne correspond à ces filtres.</p>}
            {visibles.length === 0 && !actif && <p className="mt-8 text-sm text-stone-600">{onglet === 'active' ? 'Aucune recherche en cours.' : onglet === 'a_qualifier' ? 'Aucun acheteur à qualifier.' : 'Aucune recherche rangée.'}</p>}

            <ul className="mt-6 space-y-6">
              {visibles.map((r) => {
                const aValider = r.propositions.filter((p) => p.statut === 'proposee');
                const envoyees = r.propositions.filter((p) => p.statut === 'envoyee');
                const ecartees = r.propositions.filter((p) => p.statut === 'ecartee');
                const ids = retenues(r);
                return (
                  <li key={r.id} className="border border-stone-200 bg-white">
                    <div className="border-b border-stone-200 p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <p className="font-medium">
                          {r.nom ? `${r.nom} · ` : ''}
                          <a href={`mailto:${r.email}`} className="underline underline-offset-2">{r.email}</a>
                          {r.telephone ? <> · <a href={`tel:${r.telephone.replace(/\s/g, '')}`} className="underline underline-offset-2">{r.telephone}</a></> : null}
                        </p>
                        <p className="text-sm text-stone-500">{r.source === 'mail-ea' ? 'demande du' : 'reçue le'} {jour(r.cree)}</p>
                      </div>
                      <p className="mt-3 leading-relaxed">{r.texte}</p>
                      {r.source === 'mail-ea' && (() => {
                        const c = criteres.get(r.id);
                        if (!c) return null;
                        const ok = biens.filter((b) => correspond(c, { prix: b.euros, ville: b.ville, zone: b.zone }));
                        return (
                          <>
                            <p className="mt-2 text-sm font-medium text-stone-700">{[budgetCourt(c), c.secteurs.length ? `Paris ${c.secteurs.join(', ')}` : 'secteur non précisé', c.origine].join(' · ')}</p>
                            {ok.length > 0 && (
                              <details className="mt-2 text-sm">
                                <summary className="cursor-pointer font-semibold">Biens en ligne qui correspondent ({ok.length})</summary>
                                <ul className="mt-2 space-y-1 text-stone-600">
                                  {ok.slice(0, 8).map((b) => (
                                    <li key={b.url}>
                                      <a href={b.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{b.lieu}</a> · {b.type}{b.surface ? ` · ${b.surface}` : ''}{b.prix ? ` · ${b.prix}` : ''}
                                    </li>
                                  ))}
                                  {ok.length > 8 && <li>et {ok.length - 8} autres.</li>}
                                </ul>
                              </details>
                            )}
                          </>
                        );
                      })()}
                      {r.note && <p className="mt-2 text-sm leading-relaxed text-stone-500">{r.note}</p>}
                      {r.precisions && <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-stone-600">{r.precisions}</p>}
                      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                        {r.statut === 'a_qualifier' && (
                          <button
                            type="button"
                            disabled={busy === r.id}
                            onClick={() => {
                              if (window.confirm(`Passer ${r.nom || r.email} en cours ? Des biens lui seront proposés chaque soir, et rien ne part sans votre validation. À faire une fois son accord obtenu.`)) ranger(r, 'active');
                            }}
                            className="font-semibold underline underline-offset-2 hover:text-stone-600"
                          >
                            Passer en cours
                          </button>
                        )}
                        <button type="button" disabled={busy === r.id} onClick={() => ranger(r, r.statut !== 'archivee' ? 'archivee' : r.source === 'mail-ea' ? 'a_qualifier' : 'active')} className="text-stone-500 underline underline-offset-2 hover:text-stone-900">
                          {r.statut !== 'archivee' ? 'Ranger cette recherche' : r.source === 'mail-ea' ? 'Remettre à qualifier' : 'Remettre en cours'}
                        </button>
                      </p>
                    </div>

                    {r.statut === 'active' && (
                      <div className="p-5">
                        <h2 className="text-sm font-semibold">À valider ({aValider.length})</h2>
                        {aValider.length === 0 && <p className="mt-2 text-sm text-stone-600">Rien à valider pour l’instant. Les prochains biens qui correspondent apparaîtront ici.</p>}
                        <ul className="mt-3 space-y-3">
                          {aValider.map((p) => {
                            const envoyable = p.enLigne && !!p.url;
                            return (
                              <li key={p.id} className="flex gap-3 border border-stone-200 p-3">
                                <input type="checkbox" aria-label="Envoyer ce bien" disabled={!envoyable} checked={envoyable && coche[p.id] !== false} onChange={(e) => setCoche((c) => ({ ...c, [p.id]: e.target.checked }))} className="mt-1 h-5 w-5 shrink-0 accent-stone-900" />
                                <div className="min-w-0 flex-1">
                                  <p className="font-medium">{p.type}</p>
                                  <p className="text-sm text-stone-600">{[p.lieu, p.surface, p.prix, p.agence].filter(Boolean).join(' · ')}</p>
                                  {p.raison && <p className="mt-1 text-sm text-stone-500">Pourquoi : {p.raison}</p>}
                                  {!envoyable && <p className="mt-1 text-sm text-red-700">Ce bien n’est plus en ligne : il ne sera pas envoyé.</p>}
                                  <p className="mt-1.5 flex flex-wrap gap-x-5 text-sm">
                                    {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Voir l’annonce</a>}
                                    <button type="button" disabled={busy === p.id} onClick={() => ecarter(p, 'ecartee')} className="text-stone-500 underline underline-offset-2 hover:text-stone-900">Écarter</button>
                                  </p>
                                </div>
                              </li>
                            );
                          })}
                        </ul>

                        {aValider.length > 0 && (
                          <div className="mt-4">
                            <label htmlFor={`mot-${r.id}`} className="block text-sm font-semibold">Un mot pour l’accompagner</label>
                            <textarea id={`mot-${r.id}`} rows={3} maxLength={1200} value={mots[r.id] || ''} onChange={(e) => setMots((m) => ({ ...m, [r.id]: e.target.value }))} placeholder="Par exemple : Bonjour Marine, voici une première sélection. Dites-moi ce qui vous parle, et ce qui ne va pas." className="mt-1.5 block w-full border border-stone-300 bg-white px-3 py-2 text-sm leading-relaxed outline-none focus:border-stone-900" />
                            <div className="mt-3 flex flex-wrap items-center gap-3">
                              <button type="button" disabled={!ids.length} onClick={() => voir(r)} className="h-11 border border-stone-300 bg-white px-4 text-sm font-medium hover:border-stone-900 disabled:opacity-40">Voir l’aperçu du mail</button>
                              <button type="button" disabled={!ids.length || busy === r.id} onClick={() => envoyer(r)} className="h-11 bg-[#F6CF4E] px-5 text-sm font-semibold text-stone-900 hover:bg-[#EFC22F] disabled:opacity-40">
                                {busy === r.id ? 'Envoi…' : `Envoyer ${ids.length > 1 ? `les ${ids.length} biens cochés` : ids.length === 1 ? 'le bien coché' : 'la sélection'}`}
                              </button>
                            </div>
                            {apercu?.id === r.id && (
                              <div className="mt-4 border border-stone-300">
                                <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-3 py-2 text-sm">
                                  <span>Aperçu du mail qui partira à {r.email}</span>
                                  <button type="button" onClick={() => setApercu(null)} className="underline underline-offset-2">Fermer</button>
                                </div>
                                <iframe title="Aperçu du mail" srcDoc={apercu.html} sandbox="" className="h-[640px] w-full bg-white" />
                              </div>
                            )}
                          </div>
                        )}

                        {envoyees.length > 0 && (
                          <details className="mt-5 text-sm">
                            <summary className="cursor-pointer font-semibold">Déjà envoyés ({envoyees.length})</summary>
                            <ul className="mt-2 space-y-1 text-stone-600">
                              {envoyees.map((p) => (
                                <li key={p.id}>
                                  {p.envoyee ? `${jour(p.envoyee)} : ` : ''}
                                  {p.type}, {[p.lieu, p.prix].filter(Boolean).join(', ')}
                                </li>
                              ))}
                            </ul>
                          </details>
                        )}
                        {ecartees.length > 0 && (
                          <details className="mt-3 text-sm">
                            <summary className="cursor-pointer font-semibold">Écartés ({ecartees.length})</summary>
                            <ul className="mt-2 space-y-1 text-stone-600">
                              {ecartees.map((p) => (
                                <li key={p.id}>
                                  {p.type}, {[p.lieu, p.prix].filter(Boolean).join(', ')}{' '}
                                  <button type="button" disabled={busy === p.id} onClick={() => ecarter(p, 'proposee')} className="underline underline-offset-2">Reprendre</button>
                                </li>
                              ))}
                            </ul>
                          </details>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
