'use client';

import { useEffect, useState } from 'react';
import Logo from '../../Logo';
import Done from '../../Done';
import { getSupabase } from '../../../lib/supabase';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Arrêt de l'alerte annonces (le mail hebdomadaire des nouveaux biens), sans quitter la newsletter.
// Un clic de confirmation, pour qu'un logiciel de messagerie qui ouvre les liens n'arrête rien par erreur.
export default function AnnoncesStopPage() {
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('t') || '';
    setToken(UUID.test(t) ? t : '');
  }, []);

  async function stop() {
    if (!token) return;
    setStatus('sending');
    try {
      const { error } = await getSupabase().rpc('stop_theme_alerts', { p_token: token });
      setStatus(error ? 'error' : 'done');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F2EE] text-[#1F1E1C] font-sans">
      <nav className="border-b border-stone-200 bg-white/90">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center">
          <Logo />
        </div>
      </nav>
      <main className="max-w-md mx-auto px-6 py-20">
        {status === 'done' ? (
          <Done title="Vous ne recevrez plus les annonces.">Vous restez abonné à la newsletter. Vous pouvez redemander les annonces à tout moment depuis la page Recevoir.</Done>
        ) : token === '' ? (
          <>
            <h1 className="font-serif text-3xl text-stone-900 leading-tight">Ce lien a déménagé sans laisser d’adresse.</h1>
            <p className="mt-4 text-stone-600 leading-relaxed">Ouvrez le lien « Ne plus recevoir ces annonces » depuis le dernier mail reçu.</p>
          </>
        ) : (
          <>
            <h1 className="font-serif text-3xl text-stone-900 leading-tight">Ne plus recevoir les annonces ?</h1>
            <p className="mt-4 text-stone-600 leading-relaxed">Un clic suffit. Vous restez abonné à la newsletter.</p>
            <button onClick={stop} disabled={status === 'sending' || token === null} className="mt-8 h-12 rounded-full bg-stone-900 px-7 text-sm font-medium text-[#F4F2EE] disabled:opacity-50">
              {status === 'sending' ? 'Un instant…' : 'Arrêter les annonces'}
            </button>
            {status === 'error' && <p role="alert" className="mt-4 text-sm text-red-700">L’arrêt n’a pas abouti. Réessayez dans un instant.</p>}
          </>
        )}
      </main>
    </div>
  );
}
