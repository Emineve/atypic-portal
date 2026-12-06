// Pied de page du mode lettre : la marque, deux liens, l'invitation à choisir ses newsletters, les mentions. Rien qui renvoie aux rubriques cachées.
export default function LetterFooter() {
  const link = 'text-stone-300 hover:text-[#F4F2EE] underline-offset-4 hover:underline decoration-[#F4F2EE]';
  return (
    <footer data-dark-footer className="bg-stone-900 text-[#F4F2EE]">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-10 md:pt-20">
        <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-10">
          <div>
            <a href="/" aria-label="Loftissime, retour à l'accueil" className="block text-4xl md:text-5xl leading-none text-[#F4F2EE]" style={{ fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.045em' }}>
              loftissime<span className="text-[#F6CF4E]">.</span>
            </a>
            <p className="mt-5 font-serif text-xl md:text-2xl leading-none">
              Acheter un bien <span className="text-[#F6CF4E]">atypique</span>, simplement
            </p>
          </div>
        </div>
        <nav aria-label="Loftissime" className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <a href="/recevoir" className={link}>Recevoir la newsletter</a>
          <a href="/annonces" className={link}>Toutes les annonces</a>
          <a href="/agences" className={link}>Toutes les agences</a>
          <a href="/guide" className={link}>Ressources</a>
          <a href="/qui-sommes-nous" className={link}>Qui sommes-nous</a>
          {/* « L'équipe » en dur, sans lien (demande d'Evrard, 3 décembre 2026) */}
          <span>L’équipe</span>
          <a href="/financement" className={link}>Financement</a>
          <a href="/partenaires" className={link}>Partenaires</a>
          <a href="/lithos" className={link}>Tirages d’art</a>
          <a href="/contact" className={link}>Contact</a>
        </nav>
        <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-700 pt-6 text-xs text-stone-500" aria-label="Informations légales">
          <span>© Loftissime</span>
          <a href="/mentions-legales" className="hover:text-[#F4F2EE]">Mentions légales</a>
          <a href="/confidentialite" className="hover:text-[#F4F2EE]">Confidentialité</a>
          <a href="/cgu" className="hover:text-[#F4F2EE]">Conditions d&apos;utilisation</a>
        </nav>
      </div>
    </footer>
  );
}
