'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { getSupabase } from '../../lib/supabase';
import { FIELD, LABEL } from '../../lib/form';
import { NEWSLETTERS } from '../../lib/newsletters';
import { sujetCourt } from '../../lib/themeArticles';

// La page d'abonnement : les thèmes qui intéressent le plus, puis l'e-mail juste au-dessus du bouton. On reçoit les douze numéros dans tous les cas ;
// les thèmes cochés nous disent quoi creuser. Un seul envoi, un seul bouton.

export default function Abonnement() {
  const [email, setEmail] = useState('');
  const [choix, setChoix] = useState<string[]>([]);
  // l'alerte annonces : un mail par semaine avec les nouveaux biens des thèmes cochés ; jamais cochée d'office
  const [annonces, setAnnonces] = useState(false);
  const [etat, setEtat] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');

  // Venu d'une page thème (« Recevoir ce numéro ») : ce thème arrive déjà coché, et la page s'ouvre sur la grille des thèmes
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('theme');
    if (!t || !NEWSLETTERS.some((n) => n.slug === t)) return;
    setChoix((c) => (c.includes(t) ? c : [...c, t]));
    requestAnimationFrame(() => document.getElementById('themes')?.scrollIntoView({ block: 'start' }));
  }, []);

  // Après l'envoi, le long formulaire laisse place à un court message : on ramène ce message en haut de l'écran, sous l'en-tête,
  // sinon on reste en bas de page et son début est caché.
  const merci = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (etat !== 'done') return;
    merci.current?.scrollIntoView({ block: 'start' });
    merci.current?.focus({ preventScroll: true });
  }, [etat]);

  const basculer = (slug: string) => setChoix((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : [...c, slug]));

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    setEtat('busy');
    try {
      const { data, error } = await getSupabase().rpc('subscribe_letters', { p_email: email, p_consent: true, p_letters: choix, p_source: 'lettre-recevoir', p_annonces: annonces });
      setEtat(!error && data === true ? 'done' : 'error');
    } catch {
      setEtat('error');
    }
  }

  if (etat === 'done') {
    const retenus = NEWSLETTERS.filter((n) => choix.includes(n.slug));
    return (
      <div ref={merci} tabIndex={-1} role="status" className="scroll-mt-28 outline-none md:scroll-mt-36 mt-10 rounded-[18px] border-2 border-stone-900 bg-white p-6 shadow-[6px_6px_0_#1F1E1C] md:mt-14 md:p-10">
        <p className="font-serif text-4xl italic leading-none text-stone-900 md:text-5xl">Bienvenue à bord !</p>
        <p className="mt-4 font-serif text-2xl leading-snug text-stone-900">Vous êtes des nôtres. Le premier numéro arrivera dans votre boîte mail en janvier.</p>
        {retenus.length > 0 && (
          <p className="mt-5 text-lg leading-relaxed text-stone-700">
            Vos thèmes : {retenus.map((n, i) => (
              <span key={n.slug}>
                {i > 0 && (i === retenus.length - 1 ? ' et ' : ', ')}
                <span className="italic text-stone-900">{n.nom}</span>
              </span>
            ))}
            .
          </p>
        )}
        {annonces && <p className="mt-5 text-lg leading-relaxed text-stone-700">Vous recevrez aussi, une fois par semaine, les nouvelles annonces de vos thèmes.</p>}
        <p className="mt-7 text-lg">
          <a href="/" className="underline decoration-stone-900 underline-offset-4 [@media(hover:hover)]:hover:decoration-[#F6CF4E]">Voir les douze thèmes →</a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} className="mt-10 md:mt-14">
      <fieldset id="themes" className="scroll-mt-24 border-t border-stone-900 pt-4 md:mt-16">
        <legend className="sr-only">Les thèmes qui vous intéressent le plus</legend>
        <div className="grid gap-x-12 gap-y-3 md:grid-cols-[1fr_1.2fr]">
          <h2 aria-hidden className="font-serif text-3xl leading-[1.1] md:text-4xl">
            Les thèmes <span className="italic text-stone-500">qui vous intéressent le plus.</span>
          </h2>
          <p className="text-lg leading-relaxed text-stone-700">Vous recevrez les douze numéros. Touchez vos préférés : ils nous disent quoi creuser pour vous.</p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NEWSLETTERS.map((n) => {
            const on = choix.includes(n.slug);
            return (
              <li key={n.slug}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => basculer(n.slug)}
                  className={`flex w-full items-center gap-4 rounded-[14px] border-2 p-3 text-left transition ${on ? 'border-stone-900 bg-[#F6CF4E] shadow-[4px_4px_0_#1F1E1C]' : 'border-stone-200 bg-white [@media(hover:hover)]:hover:border-stone-900'}`}
                >
                  <span aria-hidden className="block h-16 w-14 flex-none rounded-[8px] border-2 border-stone-900" style={n.matiere} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-xl italic leading-tight text-stone-900">{n.nom}</span>
                    <span className="mt-0.5 block text-[15px] leading-snug text-stone-700">{sujetCourt(n.slug)}</span>
                  </span>
                  <span aria-hidden className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border-2 ${on ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 text-transparent'}`}>
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {/* l'alerte annonces, en plus de la newsletter : une case à cocher, jamais cochée d'office */}
      <label className="mt-10 flex cursor-pointer items-start gap-4 border-2 border-stone-900 bg-white p-4 md:max-w-2xl">
        <input type="checkbox" checked={annonces} onChange={(e) => setAnnonces(e.target.checked)} className="mt-1 h-6 w-6 flex-none accent-[#1F1E1C]" />
        <span>
          <span className="block text-lg font-bold leading-snug text-stone-900">Recevoir aussi les nouvelles annonces de mes thèmes</span>
          <span className="mt-1 block text-base leading-snug text-stone-700">Un mail par semaine, seulement quand il y a du nouveau. {choix.length === 0 ? 'Sans thème coché, vous recevrez les annonces de tous les thèmes.' : 'Vous pouvez l’arrêter à tout moment, sans quitter la newsletter.'}</span>
        </span>
      </label>

      {/* l'e-mail juste au-dessus du bouton : on choisit ses thèmes, on donne son adresse, on s'abonne, sans remonter */}
      <div className="mt-10">
        <label className={`${LABEL} max-w-md`}>
          Votre e-mail <span aria-hidden="true">*</span>
          <input type="email" required autoComplete="email" inputMode="email" placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} className={`${FIELD} !h-14`} />
        </label>
        <button type="submit" disabled={etat === 'busy'} className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-stone-900 bg-[#F6CF4E] px-8 text-base font-semibold text-stone-900 shadow-[4px_4px_0_#1F1E1C] transition [@media(hover:hover)]:hover:bg-[#EFC22F] active:bg-[#EFC22F] disabled:opacity-50 sm:w-auto mt-5">
          {etat === 'busy' ? 'Inscription…' : 'Je m’abonne'}
          <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
        </button>
        <p className="mt-4 text-sm leading-relaxed text-stone-500">
          C’est gratuit. <a href="/confidentialite" className="underline underline-offset-2">Votre adresse reste privée</a>. Pas de spam, désinscription en un clic.
        </p>
        {etat === 'error' && <p role="alert" className="mt-3 text-sm text-red-700">L’inscription n’a pas abouti. Vérifiez votre adresse et réessayez.</p>}
      </div>
    </form>
  );
}
