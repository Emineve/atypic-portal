import { apercu } from '../../lib/partage';
import SiteHeader from '../SiteHeader';
import Abonnement from './Abonnement';

// La page d'abonnement à la newsletter : on y arrive par « Recevoir la newsletter » dans l'en-tête.
export const metadata = {
  ...apercu('Recevoir la newsletter de Loftissime', 'Chaque mois, un thème et un bien atypique visité avec nos experts.'),
  title: 'Recevoir la newsletter',
  description: 'Abonnez-vous à la newsletter de Loftissime : douze numéros par an, un thème par mois. Dites-nous les thèmes qui vous intéressent le plus.',
  alternates: { canonical: '/recevoir' },
};

// même dessin que le reste du site : titres étroits, angles droits, filets fins (harmonisation du 4 décembre 2026)
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] font-sans text-[#1F1E1C]">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:pt-20">
        <h1 className="text-[2.16rem] leading-[1.06] md:text-[3.04rem] lg:text-[3.68rem]" style={TITRE}>Recevoir la newsletter</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4a4843] md:mt-7 md:text-2xl md:leading-relaxed">
          Chaque mois, nos experts vous ouvrent les portes d’un bien atypique. En janvier, un loft à rénover intégralement.
        </p>
        <Abonnement />
      </main>
    </div>
  );
}
