import { apercu } from '../../lib/partage';
import SmartAlert from '../SmartAlert';
import Crumbs from '../Crumbs';
import SiteHeader from '../SiteHeader';
import Link from 'next/link';
import ModeEmploiSteps from './ModeEmploiSteps';

export const metadata = {
  ...apercu('Loftissime, mode d’emploi', 'Comment chercher, être accompagné et acheter un bien atypique avec Loftissime.'),
  title: 'Mode d’emploi · Loftissime',
  description:
    'Du premier clic à la visite : comment chercher, repérer et visiter un bien atypique sans passer à côté du vôtre.',
  alternates: { canonical: '/mode-d-emploi' },
};

export default function ModeEmploiPage() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] text-[#1F1E1C] font-sans">
      <SiteHeader />

      <header className="max-w-6xl mx-auto px-6 pt-8 md:pt-12 pb-10 md:pb-14">
        <div className="max-w-4xl">
        <Crumbs items={[{ label: 'Mode d’emploi' }]} />
        <h1 className="mt-6 text-4xl md:text-6xl font-serif tracking-tight text-stone-900 leading-[1.05]">
          Du premier clic à la visite. <span className="italic text-stone-500">Nous vous accompagnons.</span>
        </h1>
      </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <div className="max-w-5xl pb-24">
        <ModeEmploiSteps />
        <SmartAlert className="mt-14 md:mt-20" />
        <p className="mt-8">
          <Link href="/qui-sommes-nous" className="text-sm text-stone-600 underline underline-offset-4 decoration-stone-300 hover:text-stone-900">
            Qui sommes-nous
          </Link>
        </p>
      </div>
      </main>
    </div>
  );
}
