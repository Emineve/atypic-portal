'use client';

import { useState } from 'react';
import { getSupabase } from '../../lib/supabase';

// Le formulaire de contact : on dit d'abord pourquoi on écrit (acheteur qui cherche un expert, professionnel qui veut
// devenir partenaire, agence…), puis son message et son e-mail. La demande est enregistrée par la fonction
// envoyer_contact de la base, qui prévient l'administrateur. Règles des formulaires du site : l'e-mail est obligatoire
// (astérisque), le téléphone n'est jamais demandé.

export const SUJETS: [string, string][] = [
  ['bien', 'Je cherche un bien atypique'],
  ['architecte', 'Je cherche un architecte d’intérieur'],
  ['entrepreneur', 'Je cherche un entrepreneur pour des travaux'],
  ['courtier', 'Je cherche un courtier'],
  ['notaire', 'J’ai une question pour un notaire'],
  ['partenaire', 'Je souhaite devenir partenaire'],
  ['agence', 'Je représente une agence'],
  ['autre', 'Autre demande'],
];

const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };

export default function Formulaire({ sujet }: { sujet?: string }) {
  const [choix, setChoix] = useState(SUJETS.some(([k]) => k === sujet) ? (sujet as string) : '');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [texte, setTexte] = useState('');
  const [accord, setAccord] = useState(false);
  const [etat, setEtat] = useState<'saisie' | 'envoi' | 'fait'>('saisie');
  const [message, setMessage] = useState('');

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (!choix) return setMessage('Dites-nous d’abord pourquoi vous nous écrivez.');
    if (texte.trim().length < 5) return setMessage('Écrivez votre message en quelques mots.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setMessage('Indiquez une adresse e-mail valide.');
    if (!accord) return setMessage('Cochez la case pour que nous puissions vous répondre.');
    setMessage('');
    setEtat('envoi');
    try {
      const libelle = SUJETS.find(([k]) => k === choix)?.[1] || choix;
      const { data, error } = await getSupabase().rpc('envoyer_contact', { p_email: email.trim(), p_nom: nom.trim(), p_sujet: libelle, p_message: texte.trim(), p_consent: true });
      if (error || data !== true) throw new Error('refus');
      setEtat('fait');
    } catch {
      setEtat('saisie');
      setMessage('Votre message n’a pas pu être envoyé. Réessayez dans un instant.');
    }
  }

  const champ = 'w-full border border-[#1f1e1c]/50 bg-white px-4 py-3 text-lg leading-snug text-[#1f1e1c] placeholder:text-[#6b6862] focus:border-[#1f1e1c] focus:outline-none focus:ring-4 focus:ring-[#F6CF4E]';

  if (etat === 'fait')
    return (
      <div className="border-l-4 border-[#F6CF4E] pl-4" role="status">
        <p className="text-2xl md:text-[1.7rem]" style={GRAS}>Merci, c’est bien reçu.</p>
        <p className="mt-2 text-lg leading-relaxed">Nous vous répondons à l’adresse {email.trim()}.</p>
      </div>
    );

  return (
    <form onSubmit={envoyer} noValidate>
      <fieldset>
        <legend className="text-xl font-bold">Pourquoi nous écrivez-vous{'\u00a0'}? *</legend>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SUJETS.map(([k, libelle]) => (
            <li key={k}>
              <button type="button" aria-pressed={choix === k} onClick={() => { setChoix(k); setMessage(''); }} className={`border px-3.5 py-2 text-base font-semibold ${choix === k ? 'border-[#F6CF4E] bg-[#F6CF4E]' : 'border-[#1f1e1c]/50 bg-white'}`}>
                {libelle}
              </button>
            </li>
          ))}
        </ul>
      </fieldset>
      <label htmlFor="contact-message" className="mt-7 block text-xl font-bold">Votre message *</label>
      <textarea id="contact-message" rows={5} maxLength={3000} value={texte} onChange={(e) => setTexte(e.target.value)} className={`${champ} mt-2 block`} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nom" className="block text-lg font-bold">Votre nom</label>
          <input id="contact-nom" type="text" autoComplete="name" maxLength={120} value={nom} onChange={(e) => setNom(e.target.value)} className={`${champ} mt-2`} />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-lg font-bold">Votre e-mail *</label>
          <input id="contact-email" type="email" inputMode="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@adresse.fr" className={`${champ} mt-2`} />
        </div>
      </div>
      <label className="mt-5 flex items-start gap-3 text-base leading-snug">
        <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
        <span>J’accepte que Loftissime utilise ces informations pour répondre à ma demande.</span>
      </label>
      {message && <p className="mt-4 inline-block bg-white px-3 py-1.5 text-base font-semibold text-[#9a3412]" role="alert">{message}</p>}
      <div className="mt-6">
        <button type="submit" disabled={etat === 'envoi'} className="bg-[#F6CF4E] px-7 py-3.5 text-lg font-extrabold text-[#1f1e1c] disabled:opacity-60 [@media(hover:hover)]:hover:bg-[#ffdf6b]">{etat === 'envoi' ? 'Envoi…' : 'Envoyer'}</button>
      </div>
    </form>
  );
}
