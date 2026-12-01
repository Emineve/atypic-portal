import AnnoncesDuMoment from '../../lettre/AnnoncesDuMoment';
import { getAnnonces, jourEnClair } from '../../../lib/themeAnnonces';
import { peauDe } from '../../../lib/peaux';
import { sujetCourt } from '../../../lib/themeArticles';

export const metadata = { title: 'Aperçu : les annonces du moment · loftissime.', robots: { index: false, follow: false } };
export const revalidate = 600;

// Page de travail, cachée : la nouvelle présentation des annonces d'un thème, avant de la mettre sur les pages thème.
export default async function ApercuAnnonces({ searchParams }: { searchParams: { theme?: string } }) {
  const slug = searchParams.theme || 'beton-cire';
  const peau = peauDe(slug);
  const annonces = await getAnnonces(slug);
  const maj = jourEnClair(annonces.map((a) => a.maj || '').sort().pop());
  return (
    <main className="min-h-screen font-sans" style={{ backgroundColor: peau.papier, color: peau.encre }}>
      <AnnoncesDuMoment annonces={annonces} peau={peau} sujet={sujetCourt(slug)} maj={maj} />
    </main>
  );
}
