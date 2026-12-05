import { apercu } from '../../../lib/partage';
import SiteHeader from '../../SiteHeader';
import Recherche from '../../lettre/Recherche';

// La page où l'on précise une recherche déjà enregistrée : quatre questions, une à la fois, à écrire ou à dicter.
// On y arrive par un lien qui porte l'identifiant de la recherche (?r=…), par exemple depuis un e-mail.
// Sans identifiant valable, on propose de décrire sa recherche depuis le début.
export const metadata = {
  ...apercu('Préciser ma recherche · Loftissime', 'Quelques précisions pour que nous cherchions mieux pour vous.'),
  title: 'Préciser ma recherche · Loftissime',
  robots: { index: false, follow: false },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };

export default function PreciserMaRecherche({ searchParams }: { searchParams?: { r?: string } }) {
  const r = typeof searchParams?.r === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(searchParams.r) ? searchParams.r : undefined;
  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: '#f4f2ee', color: '#1F1E1C' }}>
      <SiteHeader apparait />
      <main className="px-6 pb-20 pt-12 md:pt-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-[2.08rem] leading-[1.06] md:text-[3.2rem]" style={TITRE}>{r ? 'Précisez votre recherche' : 'Décrivez votre recherche'}</h1>
          <p className="mt-5 text-xl leading-snug">
            {r
              ? 'Quatre questions pour nous aider à mieux chercher. Vous pouvez écrire ou dicter, et passer celles qui ne vous parlent pas.'
              : 'Dites-nous ce que vous cherchez. Nous vous envoyons les biens qui correspondent.'}
          </p>
          <div className="mt-8">
            <Recherche preciser={r} />
          </div>
        </div>
      </main>
    </div>
  );
}
