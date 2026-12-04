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
];

const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };

// L'e-mail d'abord (pour ne perdre personne en route, demande d'Evrard) : la recherche est enregistrée dès qu'il est donné.
// Ensuite seulement, quatre questions de relance, une à la fois. On répond en écrivant ou en dictant, et on peut passer
// chacune. Les réponses complètent la recherche déjà enregistrée (fonction preciser_recherche).
// Avec la prop « preciser » (l'identifiant d'une recherche), le bloc commence directement aux questions : c'est la page
// vers laquelle un lien d'e-mail pourra renvoyer.
// « unique » : une seule étiquette à la fois (budget, travaux, délai) ; sans lui, on peut en cocher plusieurs (les villes).
// Les étiquettes évitent de taper : un toucher suffit (demande d'Evrard, 4 décembre 2026).
const QUESTIONS: { court: string; question: string; exemple: string; tags?: string[]; unique?: boolean }[] = [
  { court: 'Budget', question: 'Quel est votre budget, travaux compris ?', exemple: 'Autour de 900 000 €', unique: true, tags: ['Moins de 500 000 €', '500 000 à 800 000 €', '800 000 € à 1,2 M€', '1,2 à 2 M€', 'Plus de 2 M€'] },
  { court: 'Secteur', question: 'Où cherchez-vous ?', exemple: 'Une ville, un quartier, un code postal', tags: ['Proche de chez moi', 'Paris', 'Montreuil', 'Pantin', 'Saint-Ouen', 'Vincennes', 'Boulogne-Billancourt', 'Neuilly-sur-Seine', 'Levallois-Perret'] },
  { court: 'Travaux', question: 'Des travaux, cela vous va ?', exemple: 'Oui, même importants', unique: true, tags: ['Sans travaux', 'Un rafraîchissement, pas plus', 'Oui, même importants', 'Tout à refaire, pourquoi pas'] },
  { court: 'Délai', question: 'Quand aimeriez-vous acheter ?', exemple: 'Dans les six mois', unique: true, tags: ['Tout de suite', 'Dans les trois mois', 'Dans les six mois', 'Dans l’année', 'Rien ne presse'] },
];

// Ce que la phrase de départ dit déjà : on le reprend dans les questions, l'acheteur n'a plus qu'à confirmer ou corriger.
// Rien n'est inventé : seuls des mots présents dans sa phrase sont repris.
function deviner(phrase: string): string[] {
  const t = phrase.replace(/\u00a0/g, ' ');
  const budget = t.match(/(?:(?:moins de|autour de|environ|jusqu['’]à|maximum|max\.?|sous les?)\s+)?\d[\d .,]*\s?(?:M€|millions?(?: d['’]euros)?|k€|K€|€|euros?)/i)?.[0].trim() || '';
  const villes = (QUESTIONS[1].tags || []).filter((v) => v !== 'Proche de chez moi' && t.toLowerCase().includes(v.toLowerCase()));
  const arr = Array.from(t.matchAll(/\b(\d{1,2})\s?(?:er|e|è|ème|eme)\b(?!\s*étage)/gi)).map((m) => Number(m[1])).filter((n) => n >= 1 && n <= 20).map((n) => `Paris ${n}e`);
  const secteur = Array.from(new Set([...villes.filter((v) => !(v === 'Paris' && arr.length)), ...arr])).join(', ');
  const travaux = /sans travaux|pas de travaux|aucuns? travaux|refait à neuf/i.test(t) ? 'Sans travaux'
    : /tout à refaire|à rénover|gros travaux|travaux importants|ok pour (?:des |les )?travaux|travaux ne (?:me|nous) font pas peur/i.test(t) ? 'Oui, même importants'
    : /rafra[iî]ch/i.test(t) ? 'Un rafraîchissement, pas plus' : '';
  const mois = t.match(/(?:dans|sous|d['’]ici)\s+(?:les\s+)?(\d{1,2}|trois|six)\s+mois/i)?.[1];
  const delai = /tout de suite|rapidement|urgent|dès que possible|au plus vite/i.test(t) ? 'Tout de suite'
    : /dans l['’]année|d['’]ici (?:la )?fin (?:de l['’])?année/i.test(t) ? 'Dans l’année'
    : mois ? `Dans les ${mois} mois` : '';
  return [budget, secteur, travaux, delai];
}

type Etape = 'saisie' | 'email' | 'envoi' | 'questions' | 'fait' | 'erreur';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Dictee = any;

// « repli » : sur l'accueil, on ne montre d'abord qu'un bouton (« Je me lance ») ; le champ, l'exemple et la suite s'ouvrent au clic
// (demande d'Evrard, 4 décembre 2026). Un lien vers #recherche l'ouvre aussi.
export default function Recherche({ whatsapp, preciser, repli }: { whatsapp?: string; preciser?: string; repli?: boolean }) {
  const [ouvert, setOuvert] = useState(!repli);
  const [texte, setTexte] = useState('');
  const [reponses, setReponses] = useState<string[]>(QUESTIONS.map(() => ''));
  const [q, setQ] = useState(0);
  const [repris, setRepris] = useState<string[]>(QUESTIONS.map(() => ''));
  const [email, setEmail] = useState('');
  const [accord, setAccord] = useState(false);
  const [etape, setEtape] = useState<Etape>(preciser ? 'questions' : 'saisie');
  const [id, setId] = useState<string | null>(preciser || null);
  const [precise, setPrecise] = useState(false);
  const [message, setMessage] = useState('');
  const [dicteePossible, setDicteePossible] = useState(false);
  const [ecoute, setEcoute] = useState(false);
  const dictee = useRef<Dictee>(null);
  // le champ de la recherche grandit avec le texte, sans barre de défilement (il était laid en s'agrandissant)
  const zone = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = zone.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 4}px`;
  });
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

  // Une fois la recherche envoyée, la page le sait (attribut sur <html>, gardé d'une visite à l'autre) :
  // l'étape 1 du parcours de l'accueil se grise.
  useEffect(() => {
    try {
      if (window.localStorage.getItem('loftissime-recherche') === 'faite') document.documentElement.dataset.recherche = 'faite';
    } catch {
      // pas de stockage : l'étape reste simplement active
    }
  }, []);
  function marquerFaite() {
    document.documentElement.dataset.recherche = 'faite';
    try {
      window.localStorage.setItem('loftissime-recherche', 'faite');
    } catch {
      // sans stockage, l'étape se grise pour cette visite seulement
    }
  }

  // À chaque changement d'étape (e-mail, questions, confirmation), le bloc revient sous l'en-tête :
  // sans cela, sur mobile, la confirmation se retrouvait à moitié cachée (retour d'Evrard, 4 décembre 2026).
  const premiere = useRef(true);
  useEffect(() => {
    if (premiere.current) {
      premiere.current = false;
      return;
    }
    if (etape === 'envoi' || etape === 'erreur') return;
    document.getElementById('recherche')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [etape, q]);

  // un lien « Décrire ma recherche » (#recherche) ouvre le champ
  useEffect(() => {
    if (!repli) return;
    const voir = () => { if (window.location.hash === '#recherche') setOuvert(true); };
    voir();
    window.addEventListener('hashchange', voir);
    return () => window.removeEventListener('hashchange', voir);
  }, [repli]);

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

  // Les montants se lisent mieux avec une espace entre les milliers : 1000000 devient 1 000 000 (question du budget)
  function repondre(i: number, v: string) {
    const propre = i === 0 ? v.replace(/\d(?:[ \u00a0]?\d)+/g, (m) => m.replace(/[ \u00a0]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')) : v;
    setReponses((r) => r.map((x, n) => (n === i ? propre : x)));
  }

  const pareil = (a: string, b: string) => a.replace(/\u00a0/g, ' ').trim().toLowerCase() === b.replace(/\u00a0/g, ' ').trim().toLowerCase();
  // Les étiquettes d'une question (les villes, « Proche de chez moi ») : on touche pour ajouter à la réponse, on retouche pour retirer
  const choisis = reponses[q].split(',').map((x) => x.trim()).filter(Boolean);
  function basculer(tag: string) {
    if (QUESTIONS[q].unique) return repondre(q, pareil(reponses[q], tag) ? '' : tag);
    const reste = choisis.filter((x) => x.toLowerCase() !== tag.toLowerCase());
    repondre(q, (reste.length === choisis.length ? [...choisis, tag] : reste).join(', '));
  }

  // Question suivante ; après la dernière, les réponses données complètent la recherche déjà enregistrée
  async function avancer(e: React.FormEvent | null, passer = false) {
    e?.preventDefault();
    if (ecoute) dictee.current?.stop();
    const r = reponses.map((x, n) => (n === q && passer ? '' : x));
    if (passer) setReponses(r);
    setMessage('');
    if (q < QUESTIONS.length - 1) {
      setQ(q + 1);
      return;
    }
    const lignes = QUESTIONS.map((x, i) => (r[i].trim() ? `${x.court} : ${r[i].trim()}` : '')).filter(Boolean);
    if (lignes.length && id) {
      try {
        const { data, error } = await getSupabase().rpc('preciser_recherche', { p_id: id, p_precisions: lignes.join('\n') });
        if (error || data !== true) throw new Error('refus');
        setPrecise(true);
      } catch {
        setMessage('Vos précisions n’ont pas pu être enregistrées. Réessayez dans un instant.');
        return;
      }
    }
    setEtape('fait');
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
      const { data, error } = await getSupabase().rpc('enregistrer_recherche_id', { p_email: email.trim(), p_texte: texte.trim(), p_consent: true, p_source: 'accueil' });
      if (error || typeof data !== 'string') throw new Error('refus');
      setId(data);
      marquerFaite();
      setQ(0);
      const vus = deviner(texte);
      setRepris(vus);
      vus.forEach((v, n) => { if (v) repondre(n, v); });
      setEtape('questions');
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
      <div id="recherche" className="scroll-mt-28 md:scroll-mt-32" role="status">
        <div className="border-l-4 border-[#F6CF4E] pl-4">
          <p className="text-2xl md:text-[1.7rem]" style={GRAS}>{precise ? 'Merci, c’est précisé.' : 'C’est noté.'}</p>
          <p className="mt-2 text-lg leading-relaxed">
            {email.trim()
              ? `Vous recevrez régulièrement, à l’adresse ${email.trim()}, les biens qui correspondent à votre recherche.`
              : 'Vous recevrez régulièrement les biens qui correspondent à votre recherche.'}
          </p>
        </div>
        {/* la suite : ne pas laisser le visiteur sans rien à faire */}
        {repli && (
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
            <a href="#a-vendre" className={petit}>Voir nos coups de cœur du moment</a>
            <a href="#parcours" className={petit}>Découvrir nos experts</a>
          </p>
        )}
      </div>
    );

  if (!ouvert)
    return (
      <div id="recherche" className="scroll-mt-28 md:scroll-mt-32">
        <button type="button" onClick={() => setOuvert(true)} className="group inline-flex items-center gap-3 bg-[#F6CF4E] px-8 py-4 text-xl font-extrabold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">
          Je me lance
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 transition-transform [@media(hover:hover)]:group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
        </button>
      </div>
    );

  return (
    <div id="recherche" className="scroll-mt-28 md:scroll-mt-32">
      {etape === 'saisie' ? (
        <form onSubmit={suite} noValidate>
          <label htmlFor="recherche-texte" className="sr-only">Que cherchez-vous ?</label>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <div className="relative flex-1">
              <textarea
                id="recherche-texte"
                autoFocus={Boolean(repli)}
                ref={zone}
                rows={1}
                value={texte}
                maxLength={1500}
                onChange={(e) => setTexte(e.target.value)}
                placeholder="Je cherche un loft, un atelier…"
                className={`${champ} block resize-none overflow-hidden ${dicteePossible ? 'pr-14' : ''}`}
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
            <button type="submit" className={`${bouton} whitespace-nowrap sm:py-[0.9rem]`}>Lancer ma recherche</button>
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
          {email.trim() ? (
            <p className="border-l-4 border-[#F6CF4E] pl-4 text-lg leading-relaxed" role="status">
              <strong>C’est noté.</strong> Vous recevrez régulièrement, à l’adresse {email.trim()}, les biens qui correspondent à votre recherche.
            </p>
          ) : null}
          <p className="mt-4 text-base">Pour nous aider à mieux chercher, question {q + 1} sur {QUESTIONS.length}</p>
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
          {repris[q] && pareil(reponses[q], repris[q]) && <p className="mt-2 text-base">Repris de votre recherche. Corrigez si besoin.</p>}
          {QUESTIONS[q].tags && (
            <div className="mt-3">
              <ul className="flex flex-wrap gap-2">
                {QUESTIONS[q].tags.map((tag) => {
                  const pris = QUESTIONS[q].unique ? pareil(reponses[q], tag) : choisis.some((x) => x.toLowerCase() === tag.toLowerCase());
                  return (
                    <li key={tag}>
                      <button type="button" aria-pressed={pris} onClick={() => basculer(tag)} className={`border px-3 py-1.5 text-base font-semibold ${pris ? 'border-[#F6CF4E] bg-[#F6CF4E] text-[#1f1e1c]' : 'border-current bg-transparent'}`}>
                        {tag}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {choisis.some((x) => x.toLowerCase() === 'proche de chez moi') && <p className="mt-2 text-base">Ajoutez votre ville ou votre code postal, pour que nous sachions où chercher.</p>}
            </div>
          )}
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base">
            {q > 0 && <button type="button" onClick={() => { if (ecoute) dictee.current?.stop(); setQ(q - 1); }} className={petit}>Question précédente</button>}
            <button type="button" onClick={() => avancer(null, true)} className={petit}>Passer cette question</button>
          </p>
        </form>
      ) : (
        <form onSubmit={envoyer} noValidate>
          <p className="border-l-4 border-[#F6CF4E] pl-4 text-lg leading-relaxed">
            « {texte.trim()} »{' '}
            <button type="button" onClick={() => { setEtape('saisie'); setMessage(''); }} className={`text-base ${petit}`}>Modifier</button>
          </p>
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
