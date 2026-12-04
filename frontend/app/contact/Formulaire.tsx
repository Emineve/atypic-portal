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
  const [fichiers, setFichiers] = useState<File[]>([]);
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
      // les pièces jointes partent d'abord dans le rangement du site ; le message porte ensuite leurs liens
      const pieces: string[] = [];
      if (fichiers.length) {
        const dossier = crypto.randomUUID();
        const rangement = getSupabase().storage.from('contact');
        for (const f of fichiers) {
          const nom = f.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(-100) || 'fichier';
          const chemin = `${dossier}/${nom}`;
          const { error: echec } = await rangement.upload(chemin, f, { contentType: f.type });
          if (echec) throw new Error('fichier');
          pieces.push(rangement.getPublicUrl(chemin).data.publicUrl);
        }
      }
      const libelle = SUJETS.find(([k]) => k === choix)?.[1] || choix;
      const { data, error } = await getSupabase().rpc('envoyer_contact', { p_email: email.trim(), p_nom: nom.trim(), p_sujet: libelle, p_message: texte.trim(), p_consent: true, p_pieces: pieces });
      if (error || data !== true) throw new Error('refus');
      setEtat('fait');
    } catch (e) {
      setEtat('saisie');
      setMessage(e instanceof Error && e.message === 'fichier' ? 'Un fichier n’a pas pu être joint. Vérifiez son format (photo ou PDF) et sa taille (10 Mo au plus).' : 'Votre message n’a pas pu être envoyé. Réessayez dans un instant.');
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
      {/* des photos ou des PDF à joindre : un plan, une annonce, un devis (cinq fichiers, 10 Mo chacun) */}
      <div className="mt-5">
        <label htmlFor="contact-fichiers" className="block text-lg font-bold">Joindre des photos ou des PDF</label>
        <input
          id="contact-fichiers"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif,application/pdf"
          onChange={(e) => {
            const choisis = Array.from(e.target.files || []);
            const trop = choisis.find((f) => f.size > 10 * 1024 * 1024);
            setMessage(trop ? `« ${trop.name} » dépasse 10 Mo.` : choisis.length > 5 ? 'Cinq fichiers au plus : seuls les cinq premiers seront joints.' : '');
            setFichiers(choisis.filter((f) => f.size <= 10 * 1024 * 1024).slice(0, 5));
          }}
          className="mt-2 block w-full text-base file:mr-4 file:cursor-pointer file:border file:border-[#1f1e1c]/50 file:bg-white file:px-4 file:py-2.5 file:text-base file:font-semibold file:text-[#1f1e1c]"
        />
        <p className="mt-1.5 text-base text-[#4a4843]">
          {fichiers.length ? fichiers.map((f) => f.name).join(', ') : 'Un plan, une annonce, un devis. Cinq fichiers au plus, 10 Mo chacun.'}
        </p>
      </div>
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
