'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Habillage « aéré », à l'essai sur tout le site (6 décembre 2026).
// On l'allume en ajoutant ?aere=1 à n'importe quelle adresse du site, sur l'appareil où l'on veut le voir ; il reste allumé de page en page.
// On l'éteint avec ?aere=0 ou le bouton « Revenir ». Les autres visiteurs ne voient rien de changé. Le back-office n'est jamais concerné.
const CLE = 'loftissime:aere';

export default function Habillage() {
  const chemin = usePathname() || '';
  const [actif, setActif] = useState(false);

  useEffect(() => {
    let on = false;
    try {
      on = localStorage.getItem(CLE) === '1';
    } catch {}
    const admin = chemin.startsWith('/admin');
    document.documentElement.classList.toggle('aere', on && !admin);
    setActif(on && !admin);
  }, [chemin]);

  if (!actif) return null;
  return (
    <div className="fixed bottom-4 left-4 z-[60] flex items-center gap-3 border border-[#1f1e1c]/30 bg-white px-3 py-2 text-sm text-[#1f1e1c] shadow-sm print:hidden">
      <span>Habillage aéré, à l’essai</span>
      <button
        type="button"
        className="underline underline-offset-2"
        onClick={() => {
          try {
            localStorage.removeItem(CLE);
          } catch {}
          document.documentElement.classList.remove('aere');
          setActif(false);
        }}
      >
        Revenir
      </button>
    </div>
  );
}
