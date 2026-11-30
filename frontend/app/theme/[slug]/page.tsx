import { notFound } from 'next/navigation';
import ThemeVue from '../../lettre/ThemeVue';
import { MOIS, NEWSLETTERS } from '../../../lib/newsletters';
import { partage } from '../../../lib/partage';
import { getAnnonces } from '../../../lib/themeAnnonces';

// les annonces viennent de la base : la page se rafraîchit toutes les dix minutes
export const revalidate = 600;

const deMois = (m: number) => (/^[aeiouéèh]/i.test(MOIS[m - 1]) ? `d’${MOIS[m - 1]}` : `de ${MOIS[m - 1]}`);

// La page d'un thème de l'année, ouverte depuis le calendrier de l'accueil.
export function generateStaticParams() {
  return NEWSLETTERS.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const theme = NEWSLETTERS.find((n) => n.slug === params.slug);
  if (!theme) return {};
  return {
    title: `${theme.nom}, le numéro ${deMois(theme.mois)} · Loftissime`,
    description: `${theme.nom}, le thème ${deMois(theme.mois)} de la newsletter de Loftissime. ${theme.sujet}`,
    alternates: { canonical: `/theme/${theme.slug}` },
    ...partage(`${theme.nom}, le numéro ${deMois(theme.mois)} · Loftissime`, theme.sujet, `/og/theme-${theme.slug}.png`),
  };
}

export default async function ThemePage({ params }: { params: { slug: string } }) {
  const theme = NEWSLETTERS.find((n) => n.slug === params.slug);
  if (!theme) notFound();
  const annonces = await getAnnonces(theme.slug);
  return <ThemeVue theme={theme} annonces={annonces} source="numeros" />;
}
