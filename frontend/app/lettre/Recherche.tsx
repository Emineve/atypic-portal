'use client';

import { useEffect, useRef, useState } from 'react';
import { getSupabase } from '../../lib/supabase';

// La recherche de l'accueil : l'acheteur décrit le bien qu'il cherche avec ses mots, au clavier ou à la voix
// (dictée du navigateur, quand il la propose), puis laisse son e-mail pour recevoir les biens qui lui correspondent.
// Le bloc est volontairement discret (une ligne, pas de carte blanche) : Loftissime n'est pas un portail d'annonces
// (demande d'Evrard, 4 décembre 2026). Des exemples à toucher montrent ce qu'on peut écrire. La demande est enregistrée par la fonction
// enregistrer_recherche de la base, qui prévient aussi l'administrateur.
// Règles des formulaires du site : l'e-mail est obligatoire (astérisque), le téléphone n'est jamais demandé.

// Des exemples courts, cités en ligne sous le champ : on en touche un pour le reprendre
const EXEMPLES = [
  'Nous sommes une famille avec trois enfants en bas âge et nous cherchons une maison d’architecte avec jardin, à l’ouest de Paris.',
  'Couple sans enfant, amoureux des belles pierres, nous cherchons un ancien atelier ou un loft dans Paris, à rénover s’il le faut.',
  'Je recherche un bien atypique d’environ 120 m², lumineux, proche des commerces et d’un métro.',
];

const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };

// Après la première phrase, quatre questions de relance, une à la fois. On répond en écrivant ou en dictant,
// et on peut passer chacune : rien n'est obligatoire. Les réponses partent avec la recherche.
const QUESTIONS: { court: string; question: string; exemple: string }[] = [
  { court: 'Budget', question: 'Quel est votre budget, travaux compris ?', exemple: 'Autour de 900 000 €' },
  { court: 'Secteur', question: 'Dans quels quartiers ou quelles villes ?', exemple: 'Paris 10e, 11e, ou Montreuil' },
  { court: 'Travaux', question: 'Des travaux, cela vous va ?', exemple: 'Oui, même importants' },
  { court: 'Délai', question: 'Quand aimeriez-vous acheter ?', exemple: 'Dans les six mois' },
];

type Etape = 'saisie' | 'questions' | 'email' | 'envoi' | 'fait' | 'erreur';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Dictee = any;

export default function Recherche({ whatsapp }: { whatsapp?: string }) {
  const [texte, setTexte] = useState('');
  const [reponses, setReponses] = useState<string[]>(QUESTIONS.map(() => ''));
  const [q, setQ] = useState(0);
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

  // La dictée écrit dans le champ du moment : la recherche, ou la réponse à une question
  function dicter(depart: string, ecrire: (v: string) => void, max = 1500) {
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
    avant.current = depart.trim();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    r.onresult = (e: any) => {
      let dit = '';
      for (let i = 0; i < e.results.length; i += 1) dit += e.results[i][0].transcript;
      ecrire([avant.current, dit.trim()].filter(Boolean).join(' ').slice(0, max));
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
    setQ(0);
    setEtape('questions');
  }

  function repondre(i: number, v: string) {
    setReponses((r) => r.map((x, n) => (n === i ? v : x)));
  }

  // Question suivante, ou l'e-mail après la dernière ; « Passer » efface la réponse en cours
  function avancer(e: React.FormEvent | null, passer = false) {
    e?.preventDefault();
    if (ecoute) dictee.current?.stop();
    if (passer) repondre(q, '');
    setMessage('');
    if (q < QUESTIONS.length - 1) setQ(q + 1);
    else setEtape('email');
  }

  // Ce qui part : la phrase de départ, puis les réponses données
  const precisions = QUESTIONS.map((x, i) => (reponses[i].trim() ? `${x.court} : ${reponses[i].trim()}` : '')).filter(Boolean);
  const complet = [texte.trim(), ...precisions].join('\n').slice(0, 1500);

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
      const { data, error } = await getSupabase().rpc('enregistrer_recherche', { p_email: email.trim(), p_texte: complet, p_consent: true, p_source: 'accueil' });
      if (error || data !== true) throw new Error('refus');
      setEtape('fait');
    } catch {
      setEtape('erreur');
      setMessage('Votre recherche n’a pas pu être enregistrée. Réessayez dans un instant.');
    }
  }

  const champ = 'w-full border-2 border-[#1f1e1c] bg-white px-4 py-3 text-lg leading-snug text-[#1f1e1c] placeholder:text-[#6b6862] focus:outline-none focus:ring-4 focus:ring-[#F6CF4E]';
  const bouton = 'bg-[#F6CF4E] px-6 py-3 text-lg font-extrabold text-[#1f1e1c] disabled:opacity-60 [@media(hover:hover)]:hover:bg-[#ffdf6b]';
  const petit = 'underline decoration-1 underline-offset-4 [@media(hover:hover)]:hover:decoration-2';

  if (etape === 'fait')
    return (
      <div id="recherche" className="scroll-mt-24 border-l-4 border-[#F6CF4E] pl-4" role="status">
        <p className="text-2xl md:text-[1.7rem]" style={GRAS}>C’est noté.</p>
        <p className="mt-2 text-lg leading-relaxed">Nous avons bien reçu votre recherche. Vous recevrez régulièrement, à l’adresse {email.trim()}, les biens qui lui correspondent.</p>
      </div>
    );

  return (
    <div id="recherche" className="scroll-mt-24">
      {etape === 'saisie' ? (
        <form onSubmit={suite} noValidate>
          <label htmlFor="recherche-texte" className="sr-only">Décrivez le bien que vous cherchez</label>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
            <div className="relative flex-1">
              <textarea
                id="recherche-texte"
                rows={texte.length > 110 ? 3 : texte.length > 50 ? 2 : 1}
                value={texte}
                maxLength={1500}
                onChange={(e) => setTexte(e.target.value)}
                placeholder="Décrivez le bien que vous cherchez"
                className={`${champ} block resize-none ${dicteePossible ? 'pr-14' : ''}`}
              />
              {dicteePossible && (
                <button
                  type="button"
                  onClick={() => dicter(texte, setTexte)}
                  aria-pressed={ecoute}
                  aria-label={ecoute ? 'Arrêter la dictée' : 'Dicter ma recherche'}
                  className={`absolute right-1.5 top-1.5 flex h-10 w-10 items-center justify-center text-[#1f1e1c] ${ecoute ? 'bg-[#F6CF4E]' : '[@media(hover:hover)]:hover:bg-[#F6CF4E]'}`}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5.500 11a6.500 6.500 0 0013 0M12 17.500V21M8.500 21h7" />
                  </svg>
                </button>
              )}
            </div>
            <button type="submit" className={bouton}>Envoyer</button>
          </div>
          {ecoute && <p className="mt-2 text-base font-semibold" role="status">Je vous écoute. Touchez le micro pour arrêter.</p>}
          <p className="mt-3 text-base leading-relaxed">
            Par exemple :
            {EXEMPLES.map((ex) => (
              <button key={ex} type="button" onClick={() => { setTexte(ex); setMessage(''); }} className="mt-1.5 block text-left italic underline decoration-1 underline-offset-4 hover:decoration-2">« {ex} »</button>
            ))}
          </p>
          <p className="mt-1 text-base leading-relaxed">
            {whatsapp ? (
              <>
                Vous préférez parler{' '}? <a href={`https://wa.me/${whatsapp}`} className={petit}>Envoyez-nous un vocal sur WhatsApp</a>.
              </>
            ) : (
              <>Bientôt, vous pourrez aussi nous envoyer un vocal sur WhatsApp.</>
            )}
          </p>
        </form>
      ) : etape === 'questions' ? (
        <form onSubmit={avancer} noValidate>
          <p className="border-l-4 border-[#F6CF4E] pl-4 text-base leading-relaxed">
            « {texte.trim()} »{' '}
            <button type="button" onClick={() => { setEtape('saisie'); setMessage(''); }} className={petit}>Modifier</button>
          </p>
          <p className="mt-4 text-base">Pour affiner, question {q + 1} sur {QUESTIONS.length}</p>
          <label htmlFor="recherche-question" className="mt-1 block text-2xl leading-tight md:text-[1.7rem]" style={GRAS}>{QUESTIONS[q].question}</label>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
            <div className="relative flex-1">
              <input
                id="recherche-question"
                key={q}
                type="text"
                autoFocus
                value={reponses[q]}
                maxLength={300}
                onChange={(e) => repondre(q, e.target.value)}
                placeholder={QUESTIONS[q].exemple}
                className={`${champ} block ${dicteePossible ? 'pr-14' : ''}`}
              />
              {dicteePossible && (
                <button
                  type="button"
                  onClick={() => dicter(reponses[q], (v) => repondre(q, v), 300)}
                  aria-pressed={ecoute}
                  aria-label={ecoute ? 'Arrêter la dictée' : 'Dicter ma réponse'}
                  className={`absolute right-1.5 top-1.5 flex h-10 w-10 items-center justify-center text-[#1f1e1c] ${ecoute ? 'bg-[#F6CF4E]' : '[@media(hover:hover)]:hover:bg-[#F6CF4E]'}`}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5.500 11a6.500 6.500 0 0013 0M12 17.500V21M8.500 21h7" />
                  </svg>
                </button>
              )}
            </div>
            <button type="submit" className={bouton}>{q < QUESTIONS.length - 1 ? 'Suivant' : 'Terminer'}</button>
          </div>
          {ecoute && <p className="mt-2 text-base font-semibold" role="status">Je vous écoute. Touchez le micro pour arrêter.</p>}
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base">
            {q > 0 && <button type="button" onClick={() => { if (ecoute) dictee.current?.stop(); setQ(q - 1); }} className={petit}>Question précédente</button>}
            <button type="button" onClick={() => avancer(null, true)} className={petit}>Passer cette question</button>
          </p>
        </form>
      ) : (
        <form onSubmit={envoyer} noValidate>
          <div className="border-l-4 border-[#F6CF4E] pl-4 text-lg leading-relaxed">
            <p>« {texte.trim()} »</p>
            {precisions.length > 0 && <p className="text-base">{precisions.join(' ; ')}</p>}
            <button type="button" onClick={() => { setQ(0); setEtape('questions'); setMessage(''); }} className={`text-base ${petit}`}>Modifier</button>
          </div>
          <label htmlFor="recherche-email" className="mt-4 block text-lg font-bold">Où vous envoyer les biens{' '}? *</label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-stretch">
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
          <label className="mt-3 flex items-start gap-3 text-base leading-snug">
            <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
            <span>J’accepte que Loftissime m’écrive à cette adresse pour m’envoyer des biens qui correspondent à ma recherche. Je peux arrêter à tout moment.</span>
          </label>
        </form>
      )}
      {message && <p className="mt-3 inline-block bg-white px-3 py-1.5 text-base font-semibold text-[#9a3412]" role="alert">{message}</p>}
    </div>
  );
}
