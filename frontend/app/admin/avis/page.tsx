'use client';

import { useCallback, useEffect, useState } from 'react';
import { getSupabase } from '../../../lib/supabase';
import Etoiles from '../../avis/Etoiles';

// Les avis (demande d'Evrard, 5 décembre 2026) : on invite par mail, l'avis arrive ici, Evrard le met en ligne ou l'écarte.
// Rien n'est publié sans son geste. L'affichage sur l'accueil est un interrupteur à part.
// Même clé que la page d'administration.
const KEY = 'singulier:admin-token';

type Statut = 'invite' | 'recu' | 'en_ligne' | 'ecarte';
interface Avis {
  id: string;
  email: string | null;
  prenom: string | null;
  nom: string | null;
  ville: string | null;
  note: number | null;
  texte: string | null;
  reponse: string | null;
  origine: 'invitation' | 'libre';
  statut: Statut;
  invited_at: string | null;
  submitted_at: string | null;
}
const jour = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const RETOURS: Record<string, string> = {
  ok: 'Invitation envoyée.',
  essai: 'Essai envoyé à votre adresse.',
  email: 'Adresse e-mail invalide.',
  deja_avis: 'Cette personne a déjà déposé un avis.',
  sans_adresse: 'Aucune adresse d’administrateur n’est réglée pour l’essai.',
};

export default function AvisAdmin() {
  const [token, setToken] = useState<string | null>(null);
  const [liste, setListe] = useState<Avis[] | null>(null);
  const [accueil, setAccueil] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [prenom, setPrenom] = useState('');
  const [mot, setMot] = useState('');
  const [apercu, setApercu] = useState('');
  const [retour, setRetour] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      setToken(sessionStorage.getItem(KEY) || '');
    } catch {
      setToken('');
    }
  }, []);
  const load = useCallback(async (t: string) => {
    const { data, error: e } = await getSupabase().rpc('admin_avis_bo', { p_token: t });
    if (e) return setError('Accès refusé ou erreur. Reconnectez-vous sur la page Administration.');
    const d = data as { accueil: boolean; avis: Avis[] };
    setListe(d.avis || []);
    setAccueil(d.accueil === true);
  }, []);
  useEffect(() => {
    if (token) load(token);
  }, [token, load]);

  async function voir() {
    if (!token) return;
    const { data } = await getSupabase().rpc('admin_avis_apercu', { p_token: token, p_prenom: prenom || null, p_mot: mot || null });
    setApercu(typeof data === 'string' ? data : '');
  }
  async function inviter(essai: boolean, vers?: Avis) {
    if (!token) return;
    const adresse = vers ? vers.email || '' : email.trim();
    if (!essai && !window.confirm(`Envoyer l’invitation à ${adresse} ?`)) return;
    setBusy(true);
    setRetour('');
    const { data, error: e } = await getSupabase().rpc('admin_avis_inviter', { p_token: token, p_email: adresse, p_prenom: (vers ? vers.prenom : prenom) || null, p_mot: mot || null, p_essai: essai });
    setBusy(false);
    setRetour(e ? 'L’envoi a échoué.' : RETOURS[String(data)] || 'L’envoi a échoué.');
    if (!e && data === 'ok') {
      if (!vers) {
        setEmail('');
        setPrenom('');
      }
      await load(token);
    }
  }
  async function maj(a: Avis, champs: { statut?: Statut; reponse?: string }) {
    if (!token) return;
    await getSupabase().rpc('admin_avis_maj', { p_token: token, p_id: a.id, p_statut: champs.statut ?? null, p_reponse: champs.reponse ?? null });
    await load(token);
  }
  async function supprimer(a: Avis) {
    if (!token || !window.confirm(`Supprimer définitivement ${a.note ? 'cet avis' : 'cette invitation'} (${a.email || 'sans adresse'}) ? Cette action ne peut pas être annulée.`)) return;
    await getSupabase().rpc('admin_avis_supprimer', { p_token: token, p_id: a.id });
    await load(token);
  }
  async function basculer(on: boolean) {
    if (!token) return;
    setAccueil(on);
    await getSupabase().rpc('admin_avis_accueil', { p_token: token, p_on: on });
  }

  const champ = 'h-10 w-full border border-stone-300 bg-white px-2 text-sm outline-none focus:border-stone-900';
  const bouton = 'h-10 border border-stone-900 px-4 text-sm font-semibold disabled:opacity-50';
  const plein = 'h-10 bg-stone-900 px-4 text-sm font-semibold text-white disabled:opacity-50';
  const de = (s: Statut) => (liste || []).filter((a) => a.statut === s);
  const enLigne = de('en_ligne');

  function Fiche({ a }: { a: Avis }) {
    return (
      <li className="border border-stone-200 bg-white p-4 text-sm">
        <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span className="text-base font-semibold">{a.prenom} {a.nom}{a.ville ? `, ${a.ville}` : ''}</span>
          <span className="text-stone-500">{jour(a.submitted_at)} · {a.origine === 'libre' ? 'formulaire ouvert' : 'sur invitation'}</span>
        </p>
        <p className="mt-1 text-stone-500">{a.email} · publié sous « {a.prenom} {(a.nom || '').slice(0, 1).toUpperCase()}. »</p>
        <p className="mt-3"><Etoiles note={a.note || 0} taille={18} /></p>
        <p className="mt-2 whitespace-pre-line text-base leading-relaxed">{a.texte}</p>
        <label className="mt-4 block">
          <span className="text-xs font-semibold text-stone-500">Votre réponse, publiée sous l’avis (s’enregistre en quittant le champ)</span>
          <textarea defaultValue={a.reponse || ''} maxLength={800} rows={2} onBlur={(e) => e.target.value.trim() !== (a.reponse || '') && maj(a, { reponse: e.target.value })} className={`${champ} h-auto py-2`} />
        </label>
        <p className="mt-3 flex flex-wrap gap-2">
          {a.statut !== 'en_ligne' && <button type="button" onClick={() => maj(a, { statut: 'en_ligne' })} className={plein}>Mettre en ligne</button>}
          {a.statut === 'en_ligne' && <button type="button" onClick={() => maj(a, { statut: 'recu' })} className={bouton}>Retirer du site</button>}
          {a.statut === 'recu' && <button type="button" onClick={() => maj(a, { statut: 'ecarte' })} className={bouton}>Écarter</button>}
          {a.statut === 'ecarte' && <button type="button" onClick={() => supprimer(a)} className="h-10 px-2 text-sm text-red-700 underline underline-offset-2">Supprimer</button>}
        </p>
      </li>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <h1 className="font-serif text-xl">Avis</h1>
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
            <section className="border border-stone-200 bg-white p-4">
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked={accueil} onChange={(e) => basculer(e.target.checked)} className="mt-0.5 h-5 w-5 accent-stone-900" />
                <span>
                  <span className="block text-base font-semibold">Afficher les avis sur la page d’accueil</span>
                  <span className="mt-1 block leading-relaxed text-stone-600">
                    Décoché : rien n’apparaît sur l’accueil. Coché : la note moyenne et les trois derniers avis en ligne s’affichent, avec un lien vers tous les avis. {enLigne.length} avis en ligne pour l’instant.{' '}
                    <a href="/avis" target="_blank" rel="noreferrer" className="underline underline-offset-2">Voir la page de tous les avis</a>
                  </span>
                </span>
              </label>
            </section>

            <section className="mt-8">
              <h2 className="border-b border-stone-200 pb-2 text-base font-semibold">Inviter quelqu’un à donner son avis</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-600">
                Le mail part vers la personne à votre clic, avec un lien personnel vers le formulaire. Sans mot de votre part, un texte par défaut est utilisé. Lien du formulaire ouvert, à donner de vive voix ou par message : loftissime.fr/avis/donner
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label>
                  <span className="text-xs font-semibold text-stone-500">E-mail</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} className={champ} />
                </label>
                <label>
                  <span className="text-xs font-semibold text-stone-500">Prénom</span>
                  <input value={prenom} onChange={(e) => setPrenom(e.target.value)} maxLength={40} className={champ} />
                </label>
              </div>
              <label className="mt-3 block">
                <span className="text-xs font-semibold text-stone-500">Votre mot (remplace le texte par défaut)</span>
                <textarea value={mot} onChange={(e) => setMot(e.target.value)} maxLength={600} rows={3} className={`${champ} h-auto py-2`} />
              </label>
              <p className="mt-3 flex flex-wrap items-center gap-2">
                <button type="button" onClick={voir} className={bouton}>Voir le mail</button>
                <button type="button" disabled={busy} onClick={() => inviter(true)} className={bouton}>M’envoyer un essai</button>
                <button type="button" disabled={busy || !email.trim()} onClick={() => inviter(false)} className={plein}>{busy ? 'Envoi…' : 'Envoyer l’invitation'}</button>
                {retour && <span role="status" className="text-sm font-semibold">{retour}</span>}
              </p>
              {apercu && (
                <div className="mt-4">
                  <button type="button" onClick={() => setApercu('')} className="text-sm underline underline-offset-2">Fermer l’aperçu</button>
                  <iframe title="Aperçu du mail d’invitation" srcDoc={apercu} sandbox="" className="mt-2 h-[640px] w-full max-w-[640px] border border-stone-300 bg-white" />
                </div>
              )}
            </section>

            <section className="mt-10">
              <h2 className="border-b border-stone-200 pb-2 text-base font-semibold">À valider ({de('recu').length})</h2>
              {de('recu').length === 0 && <p className="mt-3 text-sm text-stone-600">Aucun avis en attente.</p>}
              <ul className="mt-4 grid gap-4">{de('recu').map((a) => <Fiche key={a.id} a={a} />)}</ul>
            </section>

            <section className="mt-10">
              <h2 className="border-b border-stone-200 pb-2 text-base font-semibold">En ligne ({enLigne.length})</h2>
              {enLigne.length === 0 && <p className="mt-3 text-sm text-stone-600">Aucun avis en ligne.</p>}
              <ul className="mt-4 grid gap-4">{enLigne.map((a) => <Fiche key={a.id} a={a} />)}</ul>
            </section>

            <section className="mt-10">
              <h2 className="border-b border-stone-200 pb-2 text-base font-semibold">Invitations sans réponse ({de('invite').length})</h2>
              {de('invite').length === 0 && <p className="mt-3 text-sm text-stone-600">Aucune invitation en attente.</p>}
              <ul className="mt-4 divide-y divide-stone-200 border-y border-stone-200 bg-white">
                {de('invite').map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 text-sm">
                    <span><span className="font-semibold">{a.prenom || 'Sans prénom'}</span> · {a.email} · invité le {jour(a.invited_at)}</span>
                    <span className="flex gap-4">
                      <button type="button" disabled={busy} onClick={() => inviter(false, a)} className="underline underline-offset-2">Relancer</button>
                      <button type="button" onClick={() => supprimer(a)} className="text-red-700 underline underline-offset-2">Supprimer</button>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {de('ecarte').length > 0 && (
              <section className="mt-10">
                <h2 className="border-b border-stone-200 pb-2 text-base font-semibold">Écartés ({de('ecarte').length})</h2>
                <ul className="mt-4 grid gap-4 opacity-70">{de('ecarte').map((a) => <Fiche key={a.id} a={a} />)}</ul>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
