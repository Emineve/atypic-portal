'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Le menu du back-office, rangé en cinq familles (demande d'Evrard, 5 décembre 2026 : trop d'onglets sur une seule ligne).
// La première ligne porte les familles ; la seconde, les pages de la famille ouverte. Cliquer une famille ouvre sa première page.
const GROUPES: { label: string; pages: { href: string; label: string }[] }[] = [
  { label: 'Tableau de bord', pages: [{ href: '/admin', label: 'Tableau de bord' }] },
  { label: 'Acheteurs', pages: [{ href: '/admin/recherches', label: 'Recherches' }, { href: '/admin/contacts', label: 'Contacts' }, { href: '/admin/avis', label: 'Avis' }] },
  { label: 'Annonces', pages: [{ href: '/admin/veille', label: 'Repérées, à trier' }, { href: '/admin/annonces', label: 'En ligne' }] },
  { label: 'Réseau', pages: [{ href: '/admin/partenaires', label: 'Partenaires' }, { href: '/admin/agences', label: 'Agences' }] },
  { label: 'Contenus', pages: [{ href: '/admin/avant-premiere', label: 'La newsletter' }, { href: '/admin/inspiration', label: 'Inspiration' }, { href: '/admin/dessins', label: 'Dessins et tirages' }] },
];

export default function AdminNav() {
  const path = usePathname() || '';
  const ici = (href: string) => (href === '/admin' ? path === '/admin' : path.startsWith(href));
  const ouvert = GROUPES.find((g) => g.pages.some((p) => ici(p.href)));
  return (
    <nav className="bg-stone-900 text-white">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-6 overflow-x-auto px-6">
        <div className="flex items-center gap-7 whitespace-nowrap">
          <span className="text-[10px] uppercase tracking-widest text-stone-400">Back-office</span>
          {GROUPES.map((g) => (
            <Link key={g.label} href={g.pages[0].href} className={`text-xs uppercase tracking-wider ${g === ouvert ? 'text-white underline underline-offset-8' : 'text-stone-300 hover:text-white'}`}>
              {g.label}
            </Link>
          ))}
        </div>
        <a href="/" target="_blank" rel="noreferrer" className="whitespace-nowrap text-xs uppercase tracking-wider text-stone-300 hover:text-white">
          Voir le site
        </a>
      </div>
      {ouvert && ouvert.pages.length > 1 && (
        <div className="border-t border-stone-700 bg-stone-800">
          <div className="mx-auto flex h-11 max-w-7xl items-center gap-2 overflow-x-auto whitespace-nowrap px-6">
            {ouvert.pages.map((p) => (
              <Link key={p.href} href={p.href} aria-current={ici(p.href) ? 'page' : undefined} className={`px-3 py-1.5 text-sm ${ici(p.href) ? 'bg-white font-semibold text-stone-900' : 'text-stone-200 hover:text-white'}`}>
                {p.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
