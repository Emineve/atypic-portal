import { apercu } from '../../lib/partage';
import SiteHeader from '../SiteHeader';
import Formulaire from './Formulaire';

// La page de contact : un seul formulaire pour tout le monde (acheteur, professionnel, agence). Le lien peut porter
// le sujet (?sujet=courtier, ?sujet=partenaire…) pour que le bon choix soit déjà fait.
export const metadata = {
  ...apercu('Écrire à Loftissime', 'Une question, un projet d’achat, l’envie de rejoindre nos experts : nous vous répondons.'),
  title: 'Contactez-nous · Loftissime',
  description: 'Une question, un projet d’achat, l’envie de devenir partenaire : écrivez à Loftissime.',
  robots: { index: false, follow: false },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };

export default function Contact({ searchParams }: { searchParams?: { sujet?: string } }) {
  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: '#f4f2ee', color: '#1F1E1C' }}>
      <SiteHeader apparait />
      <main className="px-6 pb-20 pt-12 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-[2.24rem] leading-[1.06] md:text-[3.36rem]" style={TITRE}>Contactez-nous</h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug">Dites-nous qui vous êtes et ce que vous cherchez. Nous vous répondons par e-mail.</p>
          <div className="mt-10">
            <Formulaire sujet={typeof searchParams?.sujet === 'string' ? searchParams.sujet : undefined} />
          </div>
        </div>
      </main>
    </div>
  );
}
