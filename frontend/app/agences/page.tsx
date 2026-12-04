import SiteHeader from '../SiteHeader';
import Annuaire from './Annuaire';
import { getToutesAnnonces } from '../../lib/toutesAnnonces';
import { jourEnClair } from '../../lib/themeAnnonces';
import { NEWSLETTERS } from '../../lib/newsletters';
import { PHOTOS } from '../../lib/peaux';
import { partage } from '../../lib/partage';

// Les annonces viennent de la base : la page se rafraîchit toutes les dix minutes
export const revalidate = 600;

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };

export const metadata = {
  title: 'Toutes les agences de l’immobilier atypique · Loftissime',
  description: 'Les agences qui vendent des lofts, des ateliers, des péniches, des maisons d’architecte : leurs biens repérés par Loftissime, par thème et par lieu.',
  alternates: { canonical: '/agences' },
  ...partage('Toutes les agences de l’immobilier atypique · Loftissime', 'Les agences qui vendent des biens atypiques, par thème et par lieu.', '/opengraph-image.png'),
};

// La photo d'ouverture : un atelier baigné de lumière (libre de droits, déjà utilisée pour Établi)
const PHOTO = PHOTOS['etabli'];
const base = PHOTO.src.split('?')[0];

// Toutes les agences dont un bien est publié, avec leurs biens repérés, sur le modèle de la page Annonces.
// Chaque carte mène à ses biens sur la page Annonces et à son site. Lien dans le pied de page.
export default async function ToutesLesAgences() {
  const annonces = await getToutesAnnonces();
  const themes = NEWSLETTERS.filter((t) => annonces.some((a) => a.theme === t.slug)).map((t) => ({ slug: t.slug, nom: t.nom }));
  const pro = annonces.filter((a) => a.agence.trim().toLowerCase() !== 'particulier');
  const agences = new Set(pro.map((a) => a.agence)).size;
  const maj = jourEnClair(annonces.map((a) => a.maj || '').sort().pop());

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f2ee] font-sans text-[#1f1e1c]">
      <SiteHeader />

      <header className="relative flex min-h-[64vh] items-end bg-[#1f1e1c] text-white md:min-h-[72vh]">
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${base}?w=1920&q=78&auto=format&fit=crop`}
          srcSet={[828, 1280, 1920, 2560, 3840].map((w) => `${base}?w=${w}&q=78&auto=format&fit=crop ${w}w`).join(', ')}
          sizes="100vw"
          alt={PHOTO.alt}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/25" />
        <div className="relative w-full px-6 pb-12 pt-36 md:pb-16">
          <div className="mx-auto max-w-6xl">
            {/* le titre choisi par Evrard (1er décembre) ; le nombre d'agences passe dans la phrase dessous */}
            <h1 className="text-[3.6rem] leading-[0.86] sm:text-7xl md:text-8xl lg:text-[9.5rem]" style={TITRE}>
              Les agences qui ont du <span className="text-[#F6CF4E]">caractère</span>&nbsp;!
            </h1>
            <p className="mt-7 max-w-xl text-lg font-semibold leading-snug md:text-xl">
              {agences} agences qui vendent des lofts, des ateliers, des péniches, des maisons d’architecte : {pro.length} biens repérés chez elles en ce moment{maj ? `, mis à jour le ${maj}` : ''}.
            </p>
          </div>
        </div>
      </header>

      <Annuaire annonces={annonces} themes={themes} />

      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 bg-[#1f1e1c] px-6 py-8 text-[#f4f2ee] md:px-10 md:py-10">
          <div className="max-w-2xl">
            <p className="text-3xl leading-tight md:text-4xl" style={TITRE}>Vous êtes une agence ?</p>
            <p className="mt-3 text-lg leading-relaxed text-stone-300">
              Vous vendez des biens qui sortent de l’ordinaire et vous n’êtes pas encore ici ? Écrivez-nous, nous regarderons vos biens.
            </p>
          </div>
          <a href="mailto:contact@loftissime.fr?subject=Notre%20agence%20sur%20Loftissime" className="bg-[#F6CF4E] px-6 py-4 text-lg font-bold text-[#1f1e1c]">
            Nous écrire →
          </a>
        </div>
      </section>
    </div>
  );
}
