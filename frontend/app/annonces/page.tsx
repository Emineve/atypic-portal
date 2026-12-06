import SiteHeader from '../SiteHeader';
import Catalogue from './Catalogue';
import { getToutesAnnonces } from '../../lib/toutesAnnonces';
import { jourEnClair } from '../../lib/themeAnnonces';
import { NEWSLETTERS } from '../../lib/newsletters';
import { PHOTOS } from '../../lib/peaux';
import { partage } from '../../lib/partage';

// Les annonces viennent de la base : la page se rafraîchit toutes les dix minutes
export const revalidate = 600;

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };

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
  const maj = jourEnClair(annonces.map((a) => a.maj || '').sort().pop());

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f2ee] font-sans text-[#1f1e1c]">
      <SiteHeader />

      {/* « couv-photo » : dans l'habillage aéré à l'essai, la photo disparaît et le titre se pose sur le blanc (voir globals.css) */}
      <header className="couv-photo relative flex min-h-[64vh] items-end bg-[#1f1e1c] text-white md:min-h-[72vh]">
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
            {/* le nombre de biens fait le titre : c'est l'information, et elle se met à jour toute seule */}
            <h1 className="max-w-5xl text-[2.48rem] leading-[1.06] md:text-[4rem] lg:text-[5.2rem]" style={TITRE}>
              {annonces.length} biens atypiques à vendre
            </h1>
            <p className="mt-7 max-w-xl text-lg font-semibold leading-snug md:text-xl">
              {maj ? `Mis à jour le ${maj}.` : ''}
            </p>
          </div>
        </div>
      </header>

      <Catalogue annonces={annonces} themes={themes} />

      {/* après les annonces : ce que nos experts font pour un acheteur qui a repéré un bien (bloc clair, refait le 4 décembre 2026) */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl border-t-2 border-[#1f1e1c] pt-8 md:pt-10">
          <div className="grid gap-x-16 gap-y-6 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-3xl leading-tight md:text-4xl" style={TITRE}>Un bien vous plaît{' '}?</p>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-[#4a4843]">Avant de vous décider, nos experts vous aident à y voir clair.</p>
            </div>
            <ul className="border-t border-[#1f1e1c]/25">
              {[
                ['L’imaginer', 'avec un architecte d’intérieur', '/experts/architecte'],
                ['Chiffrer les travaux', 'avec un entrepreneur', '/experts/entrepreneur'],
                ['Le financer', 'avec un courtier', '/experts/courtier'],
                ['Lever les incertitudes', 'avec un notaire', '/experts/notaire'],
              ].map(([quoi, qui, href]) => (
                <li key={href} className="border-b border-[#1f1e1c]/25">
                  <a href={href} className="group flex items-baseline justify-between gap-4 py-4">
                    <span className="text-xl font-bold md:text-2xl">
                      {quoi} <span className="font-normal text-[#4a4843]">{qui}</span>
                    </span>
                    <span className="shrink-0 text-base font-semibold underline decoration-1 underline-offset-4 [@media(hover:hover)]:group-hover:decoration-2">Voir</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
