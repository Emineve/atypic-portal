'use client';

import { useEffect, useRef, useState } from 'react';
import { getSupabase } from '../../lib/supabase';

// La recherche de l'accueil : l'acheteur décrit le bien qu'il cherche avec ses mots, au clavier ou à la voix
// (dictée du navigateur, quand il la propose), puis laisse son e-mail pour recevoir les biens qui lui ressemblent.
// Des exemples à toucher montrent ce qu'on peut écrire. La demande est enregistrée par la fonction
// enregistrer_recherche de la base, qui prévient aussi l'administrateur.
// Règles des formulaires du site : l'e-mail est obligatoire (astérisque), le téléphone n'est jamais demandé.

const EXEMPLES = [
  'Un loft de 80 m² à Paris ou à Montreuil, moins de 700 000 €',
  'Un ancien atelier d’artiste avec verrière, à rénover',
  'Un dernier étage avec terrasse, dans l’est de Paris',
  'Une péniche habitable en Île-de-France',
];

const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };

type Etape = 'saisie' | 'email' | 'envoi' | 'fait' | 'erreur';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Dictee = any;

export default function Recherche({ whatsapp }: { whatsapp?: string }) {
  const [texte, setTexte] = useState('');
  const [email, setEmail] = useState('');
  const [accord, setAccord] = useState(false);
  const [etape, setEtape] = useState<Etape>('saisie');
  const [message, setMessage] = useState('');
  const [dicteePossible, setDicteePossible] = useState(false);
  const [ecoute, setEcoute] = useState(false);
  const dictee = useRef<Dictee>(null);
  const avant = useRef(''); // le texte déjà saisi au moment où la dictée commence

  // La dictée n'existe pas dans tous les navigateurs : le micro ne s'affiche que là où elle marche
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    setDicteePossible(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    return () => {
      try {
        dictee.current?.stop();
      } catch {
        // rien à arrêter
      }
    };
  }, []);

  function dicter() {
    if (ecoute) {
      dictee.current?.stop();
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const Reco = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Reco) return;
    const r = new Reco();
    r.lang = 'fr-FR';
    r.interimResults = true;
    r.continuous = true;
    avant.current = texte.trim();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    r.onresult = (e: any) => {
      let dit = '';
      for (let i = 0; i < e.results.length; i += 1) dit += e.results[i][0].transcript;
      setTexte([avant.current, dit.trim()].filter(Boolean).join(' ').slice(0, 1500));
    };
    r.onend = () => setEcoute(false);
    r.onerror = () => {
      setEcoute(false);
      setMessage('La dictée n’a pas démarré. Vérifiez que le micro est autorisé, ou écrivez votre recherche.');
    };
    dictee.current = r;
    setMessage('');
    setEcoute(true);
    try {
      r.start();
    } catch {
      setEcoute(false);
    }
  }

  function suite(e: React.FormEvent) {
    e.preventDefault();
    if (ecoute) dictee.current?.stop();
    if (texte.trim().length < 10) {
      setMessage('Décrivez votre recherche en quelques mots : le lieu, le budget, ce qui vous fait envie.');
      return;
    }
    setMessage('');
    setEtape('email');
  }

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setMessage('Indiquez une adresse e-mail valide.');
      return;
    }
    if (!accord) {
      setMessage('Cochez la case pour que nous puissions vous écrire.');
      return;
    }
    setMessage('');
    setEtape('envoi');
    try {
      const { data, error } = await getSupabase().rpc('enregistrer_recherche', { p_email: email.trim(), p_texte: texte.trim(), p_consent: true, p_source: 'accueil' });
      if (error || data !== true) throw new Error('refus');
      setEtape('fait');
    } catch {
      setEtape('erreur');
      setMessage('Votre recherche n’a pas pu être enregistrée. Réessayez dans un instant.');
    }
  }

  const champ = 'w-full border-2 border-[#1f1e1c] bg-white px-4 py-3 text-lg text-[#1f1e1c] placeholder:text-[#8a877f] focus:outline-none focus:ring-4 focus:ring-[#F6CF4E]';
  const bouton = 'bg-[#F6CF4E] px-6 py-4 text-lg font-extrabold text-[#1f1e1c] disabled:opacity-60 md:text-xl [@media(hover:hover)]:hover:bg-[#ffdf6b]';

  if (etape === 'fait')
    return (
      <div id="recherche" className="scroll-mt-24 border-[3px] border-[#1f1e1c] bg-white p-5 text-[#1f1e1c] md:p-7" role="status">
        <p className="text-[1.7rem] leading-tight md:text-[2rem]" style={GRAS}>C’est noté.</p>
        <p className="mt-3 text-lg leading-relaxed">Nous avons bien reçu votre recherche. Vous recevrez à l’adresse {email.trim()} les biens qui lui ressemblent.</p>
        <p className="mt-4 border-l-4 border-[#F6CF4E] pl-4 text-lg leading-relaxed text-[#4a4843]">« {texte.trim()} »</p>
      </div>
    );

  return (
    <div id="recherche" className="scroll-mt-24 border-[3px] border-[#1f1e1c] bg-white p-4 text-[#1f1e1c] md:p-6">
      {etape === 'saisie' ? (
        <form onSubmit={suite} noValidate>
          <label htmlFor="recherche-texte" className="block text-lg font-bold md:text-xl">Décrivez le bien que vous cherchez</label>
          <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-stretch">
            <div className="relative flex-1">
              <textarea
                id="recherche-texte"
                rows={2}
                value={texte}
                maxLength={1500}
                onChange={(e) => setTexte(e.target.value)}
                placeholder={`Ex. : ${EXEMPLES[0]}`}
                className={`${champ} block h-full min-h-[4.5rem] resize-none ${dicteePossible ? 'pr-14' : ''}`}
              />
              {dicteePossible && (
                <button
                  type="button"
                  onClick={dicter}
                  aria-pressed={ecoute}
                  aria-label={ecoute ? 'Arrêter la dictée' : 'Dicter ma recherche'}
                  className={`absolute right-2 top-2 flex h-11 w-11 items-center justify-center border-2 border-[#1f1e1c] ${ecoute ? 'bg-[#F6CF4E]' : 'bg-white [@media(hover:hover)]:hover:bg-[#F6CF4E]'}`}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5.500 11a6.500 6.500 0 0013 0M12 17.500V21M8.500 21h7" />
                  </svg>
                </button>
              )}
            </div>
            <button type="submit" className={bouton}>Recevoir ma sélection</button>
          </div>
          {ecoute && <p className="mt-2 text-base font-semibold" role="status">Je vous écoute. Touchez le micro pour arrêter.</p>}
          <div className="mt-4">
            <p className="text-base text-[#4a4843]">Par exemple :</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {EXEMPLES.map((ex) => (
                <li key={ex}>
                  <button type="button" onClick={() => { setTexte(ex); setMessage(''); }} className="border border-[#1f1e1c] px-3 py-1.5 text-left text-base [@media(hover:hover)]:hover:bg-[#F6CF4E]">
                    {ex}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </form>
      ) : (
        <form onSubmit={envoyer} noValidate>
          <p className="text-base text-[#4a4843]">Votre recherche</p>
          <p className="mt-1 border-l-4 border-[#F6CF4E] pl-4 text-lg leading-relaxed">« {texte.trim()} »</p>
          <button type="button" onClick={() => { setEtape('saisie'); setMessage(''); }} className="mt-2 text-base font-semibold underline decoration-2 underline-offset-4">Modifier</button>
          <label htmlFor="recherche-email" className="mt-5 block text-lg font-bold md:text-xl">Où vous envoyer les biens ? *</label>
          <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-stretch">
            <input
              id="recherche-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@adresse.fr"
              className={`${champ} flex-1`}
            />
            <button type="submit" disabled={etape === 'envoi'} className={bouton}>{etape === 'envoi' ? 'Envoi…' : 'Recevoir ma sélection'}</button>
          </div>
          <label className="mt-4 flex items-start gap-3 text-base leading-snug">
            <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
            <span>J’accepte que Loftissime m’écrive à cette adresse pour m’envoyer des biens qui correspondent à ma recherche. Je peux arrêter à tout moment.</span>
          </label>
        </form>
      )}
      {message && <p className="mt-3 text-base font-semibold text-[#9a3412]" role="alert">{message}</p>}
      {etape === 'saisie' && (
        <p className="mt-4 border-t border-[#c8c5be] pt-3 text-base text-[#4a4843]">
          {whatsapp ? (
            <>
              Vous préférez parler ? <a href={`https://wa.me/${whatsapp}`} className="font-semibold text-[#1f1e1c] underline decoration-2 underline-offset-4">Envoyez-nous un vocal sur WhatsApp</a>
            </>
          ) : (
            'Vous préférez parler ? Bientôt, vous pourrez aussi nous envoyer un vocal sur WhatsApp.'
          )}
        </p>
      )}
    </div>
  );
}
