import { notFound, permanentRedirect } from 'next/navigation';
import ThemeVue from '../../lettre/ThemeVue';
import { NEWSLETTERS } from '../../../lib/newsletters';
import { partage } from '../../../lib/partage';
import { getAnnonces } from '../../../lib/themeAnnonces';

// les annonces viennent de la base : la page se rafraîchit toutes les dix minutes
export const revalidate = 600;


// La page d'un thème de l'année, ouverte depuis le calendrier de l'accueil.
export function generateStaticParams() {
  return NEWSLETTERS.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const theme = NEWSLETTERS.find((n) => n.slug === params.slug);
  if (!theme) return {};
  return {
    title: `${theme.nom}, newsletter n° ${theme.mois} · Loftissime`,
    description: `${theme.nom}, la newsletter n° ${theme.mois} de Loftissime. ${theme.sujet}`,
    alternates: { canonical: `/theme/${theme.slug}` },
    ...partage(`${theme.nom}, newsletter n° ${theme.mois} · Loftissime`, theme.sujet, `/og/theme-${theme.slug}.png`),
  };
}

export default async function ThemePage({ params }: { params: { slug: string } }) {
  // le thème de juillet s'est d'abord appelé « Pierre sèche » : son ancienne adresse mène à la nouvelle
  if (params.slug === 'pierre-seche') permanentRedirect('/theme/teck');
  const theme = NEWSLETTERS.find((n) => n.slug === params.slug);
  if (!theme) notFound();
  const annonces = await getAnnonces(theme.slug);
  return <ThemeVue theme={theme} annonces={annonces} source="numeros" />;
}
