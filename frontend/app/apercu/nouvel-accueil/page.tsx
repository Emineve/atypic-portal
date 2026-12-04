import Accueil from '../../lettre/Accueil';

// L'adresse de travail du nouvel accueil, gardée pour essayer une autre photo d'ouverture (?photo=photo-…, depuis /apercu/photos).
// L'accueil lui-même est en ligne à la racine du site.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Aperçu : l’accueil · loftissime.',
  robots: { index: false, follow: false },
};

export default function ApercuNouvelAccueil({ searchParams }: { searchParams?: { photo?: string } }) {
  return <Accueil searchParams={searchParams} />;
}
