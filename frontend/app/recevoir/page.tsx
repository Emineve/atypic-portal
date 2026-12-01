import SiteHeader from '../SiteHeader';
import Abonnement from './Abonnement';

// La page d'abonnement à la newsletter : on y arrive par « Recevoir la newsletter » dans l'en-tête.
export const metadata = {
  title: 'Recevoir la newsletter',
  description: 'Abonnez-vous à la newsletter de Loftissime : douze numéros par an, un thème par mois. Dites-nous les thèmes qui vous intéressent le plus.',
  alternates: { canonical: '/recevoir' },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] font-sans text-[#1F1E1C]">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:pt-20">
        <h1 className="font-serif text-[2.6rem] leading-[1.02] tracking-tight text-stone-900 md:text-7xl">
          Recevoir <span className="italic text-stone-500">la newsletter.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700 md:mt-8 md:text-2xl md:leading-relaxed">
          Chaque mois, nos experts vous ouvrent les portes d’un bien atypique. Premier numéro en janvier.
        </p>
        <Abonnement />
      </main>
    </div>
  );
}
