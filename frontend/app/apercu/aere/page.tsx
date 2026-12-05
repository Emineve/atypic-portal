import Accueil from '../../lettre/Accueil';

// Aperçu « aéré » de l'accueil (demande d'Evrard, 5 décembre 2026 : le site est encore trop lourd, trop gras ;
// il doit évoquer un loft, de l'air et du volume). Même contenu que l'accueil, autre habillage : voir « .aere » dans globals.css.
// Pour essayer une photo plus claire : /apercu/aere?photo=photo-… (identifiant Unsplash).
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Aperçu aéré de l’accueil · Loftissime',
  robots: { index: false, follow: false },
};

export default function Page({ searchParams }: { searchParams?: { photo?: string } }) {
  return <Accueil searchParams={searchParams} aere />;
}
