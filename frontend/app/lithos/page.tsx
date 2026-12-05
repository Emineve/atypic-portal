import type { Metadata } from 'next';
import Lithos from './Lithos';

// Page de test (5 décembre 2026) : les dessins d'annonce en lithographies encadrées. Elle n'est liée depuis aucune page.
export const metadata: Metadata = {
  title: 'Les tirages d’art',
  description: 'Les dessins de Loftissime, encadrés.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Lithos />;
}
