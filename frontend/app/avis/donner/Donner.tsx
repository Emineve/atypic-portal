'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase } from '../../../lib/supabase';

// Le formulaire d'avis : une note en étoiles, quelques lignes, le prénom et le nom (seule l'initiale est publiée).
// L'avis n'est pas publié à l'envoi : Evrard le valide dans le back-office.
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };
const TRACE = 'M12 2.2l2.95 6.2 6.75.86-4.95 4.7 1.27 6.74L12 17.4l-6.02 3.3 1.27-6.74L2.3 9.26l6.75-.86z';
const MOTS = ['', 'Décevant', 'Moyen', 'Bien', 'Très bien', 'Excellent'];
const CHAMP = 'mt-1.5 w-full border border-[#1f1e1c]/50 bg-white px-3 text-lg outline-none focus-visible:ring-4 focus-visible:ring-[#F6CF4E]';
const ERREURS: Record<string, string> = {
  note: 'Choisissez une note, de une à cinq étoiles.',
  texte: 'Écrivez quelques mots (dix caractères au moins).',
  nom: 'Indiquez votre prénom et votre nom.',
  email: 'Vérifiez votre adresse e-mail.',
  consentement: 'Cochez la case pour autoriser la publication.',
  deja: 'Un avis a déjà été déposé avec cette invitation ou cette adresse. Merci.',
  cle: 'Ce lien d’invitation n’est plus valable. Vous pouvez déposer votre avis en indiquant votre e-mail.',
  plus_tard: 'Trop d’avis reçus à la fois. Réessayez dans une heure.',
};

export default function Donner({ cle, noteInitiale }: { cle: string | null; noteInitiale: number }) {
  const [k, setK] = useState<string | null>(cle);
  const [note, setNote] = useState(noteInitiale);
  const [survol, setSurvol] = useState(0);
  const [texte, setTexte] = useState('');
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [ville, setVille] = useState('');
  const [email, setEmail] = useState('');
  const [accord, setAccord] = useState(false);
  const [etat, setEtat] = useState<'idle' | 'busy' | 'done' | 'deja'>('idle');
  const [erreur, setErreur] = useState('');

  // l'invitation : le prénom déjà connu, et l'avis déjà déposé le cas échéant
  useEffect(() => {
    if (!cle) return;
    getSupabase()
      .rpc('avis_invitation', { p_cle: cle })
      .then(({ data }) => {
        const d = data as { prenom: string | null; deja: boolean } | null;
        if (!d) setK(null);
        else if (d.deja) setEtat('deja');
        else if (d.prenom) setPrenom(d.prenom);
      });
  }, [cle]);

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (!note) return setErreur(ERREURS.note);
    setErreur('');
    setEtat('busy');
    try {
      const { data, error } = await getSupabase().rpc('submit_avis', { p_cle: k, p_note: note, p_texte: texte, p_prenom: prenom, p_nom: nom, p_ville: ville.trim() || null, p_email: k ? null : email, p_consent: accord });
      if (!error && data === 'ok') return setEtat('done');
      if (data === 'cle') setK(null);
      setErreur(ERREURS[String(data)] || 'L’avis n’est pas parti. Réessayez dans un instant.');
    } catch {
      setErreur('L’avis n’est pas parti. Réessayez dans un instant.');
    }
    setEtat('idle');
  }

  const montre = survol || note;
  return (
    <div className="bg-[#F4F2EE] text-[#1f1e1c]">
      <section className="px-6 pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="mx-auto max-w-2xl">
          {etat === 'done' || etat === 'deja' ? (
            <div role="status">
              <h1 className="text-[2.4rem] leading-[1.05] md:text-[3.2rem]" style={TITRE}>{etat === 'done' ? 'Merci pour votre avis.' : 'Votre avis est déjà chez nous.'}</h1>
              <p className="mt-5 text-xl leading-snug">{etat === 'done' ? 'Nous le relisons avant de le publier, sous votre prénom et l’initiale de votre nom.' : 'Merci d’avoir pris le temps de l’écrire.'}</p>
              <Link href="/" className="mt-8 inline-block bg-[#F6CF4E] px-6 py-3.5 text-lg font-bold [@media(hover:hover)]:hover:bg-[#ffdf6b]">Retour à l’accueil</Link>
            </div>
          ) : (
            <form onSubmit={envoyer}>
              <h1 className="text-[2.4rem] leading-[1.05] md:text-[3.2rem]" style={TITRE}>Donner mon avis</h1>
              <p className="mt-5 text-xl leading-snug">Comment s’est passée votre recherche avec Loftissime ?</p>

              <fieldset className="mt-10">
                <legend className="text-lg font-semibold">Votre note</legend>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <div className="flex" onMouseLeave={() => setSurvol(0)}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <label key={n} className="cursor-pointer p-1" onMouseEnter={() => setSurvol(n)}>
                        <input type="radio" name="note" value={n} checked={note === n} onChange={() => setNote(n)} className="peer sr-only" />
                        <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true" className="block peer-focus-visible:outline peer-focus-visible:outline-4 peer-focus-visible:outline-[#1f1e1c]">
                          <path d={TRACE} fill={n <= montre ? '#F6CF4E' : '#ffffff'} stroke="#1f1e1c" strokeWidth="1" strokeLinejoin="round" />
                        </svg>
                        <span className="sr-only">{n} sur 5, {MOTS[n]}</span>
                      </label>
                    ))}
                  </div>
                  <span aria-hidden="true" className="min-w-[6rem] text-lg font-semibold">{MOTS[montre]}</span>
                </div>
              </fieldset>

              <label className="mt-8 block">
                <span className="text-lg font-semibold">Votre avis</span>
                <textarea required minLength={10} maxLength={1500} rows={6} value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Ce qui vous a aidé, ce qui pourrait être mieux." className={`${CHAMP} py-3 leading-relaxed`} />
                <span className="mt-1 block text-sm text-[#4a4843]">{texte.length} / 1500</span>
              </label>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-lg font-semibold">Prénom</span>
                  <input required minLength={2} maxLength={40} autoComplete="given-name" value={prenom} onChange={(e) => setPrenom(e.target.value)} className={`${CHAMP} h-12`} />
                </label>
                <label className="block">
                  <span className="text-lg font-semibold">Nom</span>
                  <input required maxLength={60} autoComplete="family-name" value={nom} onChange={(e) => setNom(e.target.value)} className={`${CHAMP} h-12`} />
                  <span className="mt-1 block text-sm text-[#4a4843]">Seule l’initiale est publiée.</span>
                </label>
              </div>
              <label className="mt-5 block">
                <span className="text-lg font-semibold">Votre ville</span>
                <input maxLength={60} autoComplete="address-level2" value={ville} onChange={(e) => setVille(e.target.value)} className={`${CHAMP} h-12`} />
              </label>
              {!k && (
                <label className="mt-5 block">
                  <span className="text-lg font-semibold">Votre e-mail</span>
                  <input type="email" required maxLength={200} autoComplete="email" inputMode="email" placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} className={`${CHAMP} h-12`} />
                  <span className="mt-1 block text-sm text-[#4a4843]">Il n’est jamais publié. Il nous sert à vérifier que l’avis vient bien de vous.</span>
                </label>
              )}

              <label className="mt-8 flex items-start gap-3 text-base leading-relaxed">
                <input type="checkbox" required checked={accord} onChange={(e) => setAccord(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#1f1e1c]" />
                <span>J’accepte que mon avis soit publié sur loftissime.fr, avec mon prénom, l’initiale de mon nom et ma ville si je l’ai indiquée.</span>
              </label>

              {erreur && <p role="alert" className="mt-5 text-base font-semibold text-red-700">{erreur}</p>}
              <button type="submit" disabled={etat === 'busy'} className="mt-7 min-h-12 bg-[#1f1e1c] px-7 text-lg font-bold text-[#F6CF4E] disabled:opacity-60">{etat === 'busy' ? 'Un instant…' : 'Envoyer mon avis'}</button>
              <p className="mt-4 text-sm leading-relaxed text-[#4a4843]">Votre avis est relu avant publication. Pour le modifier ou le retirer ensuite, écrivez à contact@loftissime.fr.</p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
