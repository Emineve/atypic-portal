'use client';

import HeaderLinks from './HeaderLinks';
import DemoBand from './DemoBand';
import { blackButtonOnScreen } from '../lib/blackButton';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Menu } from 'lucide-react';
import Logo from './Logo';
import MenuPanel from './MenuPanel';
import ModeEmploiBack from './ModeEmploiBack';
import { useSiteMode } from './SiteMode';

// Le menu du mode lettre : quatre entrées, à droite du logo sur ordinateur, sur une seconde ligne sur téléphone.
const LETTER_LINKS: { href: string; label: string }[] = [
  { href: '/annonces', label: 'Annonces' },
  { href: '/guide', label: 'Ressources' },
  { href: '/financement', label: 'Financement' },
  { href: '/qui-sommes-nous', label: 'Pourquoi Loftissime' },
];
// Menu et bouton dans la police des titres, aux proportions des boutons des pages
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const LETTER_LINK =
  'whitespace-nowrap text-[1.2rem] text-stone-900 bg-[linear-gradient(#1F1E1C,#1F1E1C)] bg-[position:0_100%] pb-[3px] bg-no-repeat transition-[background-size,color] duration-300 bg-[length:0%_2px] hover:bg-[length:100%_2px] focus-visible:bg-[length:100%_2px]';

const FAVORITES_KEY = 'singulier:favorites';

// En-tête commun aux pages intérieures : logo (retour à l'accueil), lien de retour vers une rubrique s'il y en a un, et le même menu que sur l'accueil,
// pour passer d'une rubrique à l'autre sans revenir à la liste des biens.
export default function SiteHeaderClient({
  backHref,
  backLabel,
  back,
  children,
  alert = true,
  newArticles = 0,
  wide = false,
  apparait = false,
}: {
  apparait?: boolean; // accueil : l'en-tête reste caché sur la photo d'ouverture et glisse en place une fois la page défilée
  wide?: boolean; // pages de listes d'annonces : même largeur que la grille
  backHref?: string;
  backLabel?: string;
  back?: React.ReactNode; // lien de retour sur mesure (ex. retour à l'annonce)
  children?: React.ReactNode; // lien supplémentaire propre à la page
  newArticles?: number; // derniers articles parus dans État des lieux
  alert?: boolean; // bouton « Créer mon alerte » (masqué sur les pages destinées aux agences)
}) {
  const [open, setOpen] = useState(false);
  // « Recevoir la newsletter » est toujours dans l'en-tête, sauf en haut des pages qui ouvrent sur la carte d'inscription :
  // là, il n'apparaît qu'une fois la page défilée, pour ne pas proposer deux fois la même chose.
  const [defile, setDefile] = useState(false);
  useEffect(() => {
    // sur la page d'abonnement elle-même, le lien ne s'affiche jamais
    // et tant qu'un bouton identique de la page est à l'écran (data-recevoir), celui de l'en-tête s'efface : jamais deux fois le même bouton
    const double = () =>
      Array.from(document.querySelectorAll('[data-recevoir]')).some((e) => {
        const r = e.getBoundingClientRect();
        return r.bottom > 64 && r.top < window.innerHeight;
      });
    const voir = () => setDefile(window.location.pathname !== '/recevoir' && (!document.getElementById('recevoir') || window.scrollY > 480) && !double());
    voir();
    window.addEventListener('scroll', voir, { passive: true });
    return () => window.removeEventListener('scroll', voir);
  }, []);
  const [visible, setVisible] = useState(!apparait);
  useEffect(() => {
    if (!apparait) return;
    const voir = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    voir();
    window.addEventListener('scroll', voir, { passive: true });
    return () => window.removeEventListener('scroll', voir);
  }, [apparait]);
  const [favs, setFavs] = useState(0);
  const [fab, setFab] = useState(false);
  const [fabOnDark, setFabOnDark] = useState(false); // le bouton passe au-dessus du pied de page sombre

  // « + Nouvelle alerte » : apparaît en bas de l'écran une fois la page entamée, s'efface à l'approche du pied de page
  useEffect(() => {
    if (!alert) return;
    const onScroll = () => {
      const y = window.scrollY;
      const left = document.documentElement.scrollHeight - y - window.innerHeight;
      // Pas deux invitations à la fois : il s'efface dès qu'un bloc « Créer mon alerte » de la page est à l'écran
      setFab(y > 500 && left > 80 && !blackButtonOnScreen());
      // Au-dessus du pied de page sombre, le bouton passe en blanc pour rester lisible
      const dark = document.querySelector('[data-dark-footer]');
      setFabOnDark(Boolean(dark && dark.getBoundingClientRect().top < window.innerHeight - 44));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [alert]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      setFavs(Array.isArray(list) ? list.length : 0);
    } catch {
      setFavs(0);
    }
  }, [open]);

  const mode = useSiteMode();
  // Mode lettre : trois entrées, pas de menu, pas d'alerte
  if (mode === 'lettre')
    return (
      <>
        <DemoBand />
        <nav
          aria-label="Navigation principale"
          className={`${apparait ? `fixed inset-x-0 transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}` : 'sticky'} top-0 z-50 border-b-[3px] border-[#1F1E1C] bg-[#F4F2EE]`}
        >
          <div className="max-w-6xl mx-auto px-6 h-[64px] md:h-[80px] flex items-center justify-between gap-6">
            <Logo titre className="text-[2.2rem] md:text-[2.6rem]" />
            <div className="flex items-center gap-8">
              <div className="hidden lg:flex items-center gap-8">
                {LETTER_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} className={LETTER_LINK} style={GRAS}>{l.label}</Link>
                ))}
              </div>
              <a href="/recevoir" aria-hidden={!defile} tabIndex={defile ? 0 : -1} className={`${defile ? 'opacity-100' : 'pointer-events-none opacity-0'} transition-opacity duration-300 whitespace-nowrap bg-[#F6CF4E] px-4 py-2.5 text-base text-[#1F1E1C] md:px-6 md:py-3.5 md:text-[1.2rem] [@media(hover:hover)]:hover:bg-[#ffdf6b]`} style={GRAS}>
                Recevoir la newsletter
              </a>
            </div>
          </div>
        </nav>
      </>
    );

  return (
    <>
      <DemoBand />
      <nav className="border-b border-stone-200 bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className={`${wide ? 'max-w-7xl' : 'max-w-6xl'} mx-auto px-6 h-16 flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-10">
            <Logo />
            <HeaderLinks />
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <ModeEmploiBack />
            {back ??
              (backHref && backLabel ? (
                <Link href={backHref} className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-stone-500 hover:text-stone-900 transition whitespace-nowrap">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {backLabel}
                </Link>
              ) : null)}
            {children}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              className="h-11 w-11 -mr-3 flex items-center justify-center text-stone-900 hover:text-stone-500 transition"
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>

      {alert && fab && !open && (
        <div data-fab className="fixed inset-x-0 z-40 flex justify-center px-6 pointer-events-none" style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}>
          <a
            href="/?alerte=1"
            className={`pointer-events-auto inline-flex h-12 items-center gap-2 pl-5 pr-6 rounded-full text-sm font-medium shadow-lg transition ${
              fabOnDark ? 'bg-white text-stone-900 hover:bg-stone-100' : 'bg-stone-900 text-[#F4F2EE] hover:bg-stone-800'
            }`}
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            Nouvelle alerte
          </a>
        </div>
      )}

      {open && <MenuPanel onClose={() => setOpen(false)} favs={favs} articles={newArticles} />}
    </>
  );
}
