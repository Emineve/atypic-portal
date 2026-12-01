import SiteHeader from '../SiteHeader';
import Catalogue from './Catalogue';
import { getToutesAnnonces } from '../../lib/toutesAnnonces';
import { jourEnClair } from '../../lib/themeAnnonces';
import { NEWSLETTERS } from '../../lib/newsletters';
import { PHOTOS } from '../../lib/peaux';
import { partage } from '../../lib/partage';

// Les annonces viennent de la base : la page se rafraîchit toutes les dix minutes
export const revalidate = 600;

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };

export const metadata = {
  title: 'Toutes les annonces de biens atypiques · Loftissime',
  description: 'Lofts, ateliers d’artistes, péniches, derniers étages, maisons d’architecte : tous les biens atypiques repérés par Loftissime, par thème et par lieu. Chaque annonce mène au site de l’agence qui le vend.',
  alternates: { canonical: '/annonces' },
  ...partage('Toutes les annonces de biens atypiques · Loftissime', 'Tous les biens atypiques repérés par Loftissime, par thème et par lieu.', '/opengraph-image.png'),
};

// La photo d'ouverture : un loft ouvert par de grandes baies vitrées (libre de droits, déjà utilisée pour Verrière)
const PHOTO = PHOTOS['verriere'];
const base = PHOTO.src.split('?')[0];

// Toutes les annonces repérées, tous thèmes confondus. Chaque carte renvoie à l'annonce sur le site de l'agence
// (ou sur le site du particulier qui vend). Lien dans le pied de page.
export default async function ToutesLesAnnonces() {
  const annonces = await getToutesAnnonces();
  const themes = NEWSLETTERS.filter((t) => annonces.some((a) => a.theme === t.slug)).map((t) => ({ slug: t.slug, nom: t.nom }));
  const agences = new Set(annonces.filter((a) => a.agence.trim().toLowerCase() !== 'particulier').map((a) => a.agence)).size;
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
            <p className="text-lg font-semibold md:text-xl">{maj ? `Mis à jour le ${maj}` : 'Les biens repérés'}</p>
            <h1 className="mt-3 text-[3.4rem] leading-[0.88] sm:text-7xl md:text-8xl lg:text-[9.5rem]" style={TITRE}>
              Toutes
              <br />
              les annonces
            </h1>
            <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-3">
              <span className="text-7xl leading-[0.8] text-[#F6CF4E] md:text-9xl" style={TITRE}>{annonces.length}</span>
              <p className="max-w-md text-lg font-semibold leading-snug md:text-xl">
                biens atypiques à vendre en ce moment, chez {agences} agences et entre particuliers.
              </p>
            </div>
          </div>
        </div>
      </header>

      <Catalogue annonces={annonces} themes={themes} />

      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 bg-[#1f1e1c] px-6 py-8 text-[#f4f2ee] md:px-10 md:py-10">
          <div className="max-w-2xl">
            <p className="text-3xl leading-tight md:text-4xl" style={TITRE}>Un bien vous plaît ?</p>
            <p className="mt-3 text-lg leading-relaxed text-stone-300">
              Chaque bien est vendu par son agence ou par son propriétaire : le lien vous emmène sur l’annonce d’origine. Avant de visiter, voyez ce qu’il représenterait chaque mois.
            </p>
          </div>
          <a href="/financement" className="bg-[#F6CF4E] px-6 py-4 text-lg font-bold text-[#1f1e1c]">
            Faire mes comptes →
          </a>
        </div>
      </section>
    </div>
  );
}
