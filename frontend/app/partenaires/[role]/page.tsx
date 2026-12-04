import { notFound } from 'next/navigation';
import Presentation, { FICHES, type Role } from '../Presentation';
import { partage } from '../../../lib/partage';

// Une présentation par métier : /partenaires/architecte, /partenaires/entrepreneur, /partenaires/courtier, /partenaires/notaire.
// L'image de partage n'existe pas encore pour l'architecte : sa page reprend l'aperçu général du site.
const AVEC_IMAGE = ['notaire', 'courtier', 'entrepreneur'];
export function generateStaticParams() {
  return Object.keys(FICHES).map((role) => ({ role }));
}

export function generateMetadata({ params }: { params: { role: string } }) {
  const f = FICHES[params.role as Role];
  return {
    title: f ? `Présentation aux partenaires, ${f.metier} · Loftissime` : 'Présentation aux partenaires · Loftissime',
    description: 'Loftissime, aux côtés des acheteurs de biens atypiques : accompagnez avec nous ceux qui achètent un bien atypique.',
    robots: { index: false, follow: false },
    ...(f && AVEC_IMAGE.includes(params.role) ? partage(`Loftissime · Présentation aux partenaires, ${f.metier}`, 'Loftissime, aux côtés des acheteurs de biens atypiques : accompagnez avec nous ceux qui achètent un bien atypique.', `/og/partenaire-${params.role}.png`) : {}),
  };
}

export default function Page({ params }: { params: { role: string } }) {
  if (!FICHES[params.role as Role]) notFound();
  return <Presentation role={params.role as Role} />;
}
