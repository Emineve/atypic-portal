'use client';

import { useEffect, useState } from 'react';
import { getSupabase } from '../../lib/supabase';
import { formatPhone } from '../../lib/phone';
import { FIELD, LABEL } from '../../lib/form';

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.01em', wordSpacing: '0.12em' };

type Props = { price: number; down: number; years: number; monthly: number };

// Mise en relation avec un courtier : la demande arrive à Loftissime, qui la transmet au courtier, avec le bien et la simulation en cours.
export default function BrokerRequest({ price, down, years, monthly }: Props) {
  const [open, setOpen] = useState(false);
  const [listing, setListing] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('bien') || '';
    if (/^[0-9a-f-]{36}$/i.test(id)) setListing(id);
    // Lien « Être rappelé par un courtier » en haut de page : le formulaire s'ouvre directement
    const openFromHash = () => {
      if (window.location.hash === '#courtier') setOpen(true);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      const { data, error } = await getSupabase().rpc('submit_financing_request', {
        p_name: name,
        p_phone: phone || null,
        p_email: email,
        p_listing: listing,
        p_price: price > 0 ? Math.round(price) : null,
        p_down: price > 0 ? Math.round(down) : null,
        p_years: years,
        p_monthly: monthly > 0 ? Math.round(monthly) : null,
        p_consent: true, // l'envoi de la demande vaut accord, la phrase sous le bouton le précise
      });
      setStatus(!error && data === true ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  }

  const field = FIELD;
  const label = LABEL;
  const btn = 'inline-flex h-14 items-center px-8 bg-[#F6CF4E] text-stone-900 text-lg font-bold [@media(hover:hover)]:hover:bg-[#EFC22F] transition disabled:opacity-60';

  const points = [
    'Vous savez ce que vous pouvez emprunter avant de faire une offre.',
    'Il met les banques en concurrence pour vous.',
    'Il défend votre dossier, y compris pour un bien atypique.',
  ];

  return (
    <section id="courtier" aria-live="polite" className="scroll-mt-24 mt-14 border-t border-[#1f1e1c]/30 pt-10">
      {status === 'done' ? (
        <div className="max-w-2xl">
          <h2 className="text-[2.2rem] leading-[1] md:text-[3rem] lg:text-[3.4rem]" style={TITRE}>Votre demande est bien envoyée.</h2>
          <p className="mt-4 text-lg text-stone-600">Un courtier vous recontacte très vite pour étudier votre projet.</p>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[2.2rem] leading-[1] md:text-[3rem] lg:text-[3.4rem]" style={TITRE}>
              {listing ? 'Faites étudier le financement de ce bien.' : 'Faites étudier votre projet par un courtier.'}
            </h2>
            <p className="mt-4 text-lg text-stone-600">Laissez vos coordonnées, un courtier vous recontacte.</p>
            {!open && (
              <button type="button" onClick={() => setOpen(true)} className={`mt-8 ${btn}`}>
                Être contacté(e)
              </button>
            )}
            {open && (
            <form onSubmit={onSubmit} className="mt-8">
          <div className="grid max-w-md gap-4">
            <label className={label}>
              Prénom et nom *
              <input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} autoFocus />
            </label>
            <label className={label}>
              E-mail *
              <input required type="email" inputMode="email" autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="vous@exemple.fr" />
            </label>
            <label className={label}>
              Téléphone
              <input type="tel" inputMode="tel" autoComplete="tel" maxLength={40} value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} className={field} placeholder="06 12 34 56 78" />
            </label>
          </div>
          <div className="mt-8">
            <button type="submit" disabled={status === 'sending'} className={btn}>
              {status === 'sending' ? 'Envoi…' : 'Envoyer ma demande'}
            </button>
          </div>
          {status === 'error' && <p className="mt-4 text-sm text-red-700">L&apos;envoi n&apos;a pas fonctionné. Vérifiez votre e-mail et réessayez.</p>}
          <p className="mt-4 text-xs text-stone-500 leading-relaxed">
            En envoyant, vous acceptez que vos coordonnées{price > 0 ? ' et votre simulation' : ''} soient transmises à un courtier, qui vous recontacte au sujet de votre financement.{' '}
            <a href="/confidentialite" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-stone-900">Confidentialité</a>
          </p>
        </form>
      )}
          </div>
          <ul className="self-start border-t-2 border-stone-900">
            {points.map((t) => (
              <li key={t} className="border-b border-[#c8c5be] py-5 text-xl font-semibold leading-snug text-stone-900 md:text-2xl">
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
