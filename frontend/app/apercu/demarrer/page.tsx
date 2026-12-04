import Link from 'next/link';
import SiteHeader from '../../SiteHeader';

// Page de travail, cachée : la page de démarrage, où mène le bouton « Commencer gratuitement » du nouvel accueil (/apercu/nouvel-accueil).
// Elle liste tout ce que Loftissime fait pour un acheteur, avant-première des biens comprise (demande d'Evrard, 3 décembre 2026).
// Maquette seulement : le bouton mène à l'abonnement existant, et plusieurs lignes décrivent des services qui restent à construire.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Aperçu : commencer · loftissime.',
  robots: { index: false, follow: false },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };

// Tout ce qui est compris, dans l'ordre d'un achat : le geste, puis une précision courte
const COMPRIS: [string, string][] = [
  ['Recevoir votre sélection de biens atypiques', 'Selon la recherche que vous nous décrivez.'],
  ['Voir des biens en avant-première', 'Ceux que les agences nous confient avant de les publier.'],
  ['Choisir un architecte d’intérieur et lui confier votre projet', 'Un premier échange pour imaginer le bien que vous avez repéré.'],
  ['Chiffrer les travaux avec l’un de nos entrepreneurs partenaires', 'Vous recevez un ordre de prix et une durée de travaux.'],
  ['Faire le point avec un notaire sur les points de vigilance, avant de formuler votre offre', ''],
  ['Suivre la masterclass', 'Sept leçons pour prendre tout de suite les bons réflexes.'],
  ['Recevoir la newsletter', 'Chaque mois, un rendez-vous incontournable avec nos experts.'],
  ['Accéder à tous nos articles sur l’immobilier atypique', 'Plus de 140 articles pour préparer votre achat.'],
];

export default function ApercuDemarrer() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f2ee] font-sans text-[#1f1e1c]">
      <SiteHeader apparait />
      <main className="px-6 pb-20 pt-10 md:pb-28 md:pt-16">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <Link href="/apercu/nouvel-accueil" className="text-lg font-semibold underline decoration-2 underline-offset-4">Retour</Link>
            <h1 className="mt-8 text-[3.1rem] leading-[0.92] md:text-[4.5rem] lg:text-[5.5rem]" style={TITRE}>Tout Loftissime, sans rien payer.</h1>
            <p className="mt-6 max-w-xl text-2xl font-semibold leading-tight md:text-3xl">Vous cherchez un bien atypique : voici tout ce que nous faisons pour vous, de la recherche à la signature.</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4a4843]">Loftissime est financé par ses partenaires, toujours nommés. Aucun ne paie pour être mieux placé ni pour obtenir vos coordonnées.</p>
          </div>

          <div className="border-[3px] border-[#1f1e1c] bg-white">
            <div className="flex items-end justify-between gap-6 border-b-[3px] border-[#1f1e1c] px-5 py-5 md:px-7">
              <h2 className="text-[1.7rem] leading-none md:text-[2rem]" style={GRAS}>Compris pour vous</h2>
              <p className="whitespace-nowrap text-[3rem] leading-[0.8] md:text-[4rem]" style={TITRE}>0 €</p>
            </div>
            <ul>
              {COMPRIS.map(([geste, detail]) => (
                <li key={geste} className="grid grid-cols-[1.7rem_1fr] gap-x-3 border-b border-[#c8c5be] px-5 py-4 md:px-7">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 items-center justify-center bg-[#F6CF4E] text-base font-black leading-none">✓</span>
                  <span>
                    <span className="block text-xl font-bold leading-snug">{geste}</span>
                    {detail && <span className="mt-0.5 block text-lg leading-snug text-[#4a4843]">{detail}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <div className="px-5 py-6 md:px-7">
              <Link href="/recevoir" className="block bg-[#F6CF4E] px-7 py-5 text-center text-xl font-extrabold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">Commencer</Link>
              <p className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-lg font-semibold"><span>Gratuit</span><span>Sans engagement</span><span>Sans carte bancaire</span></p>
              <p className="mt-3 text-center text-base text-[#4a4843]">Votre adresse ne sert qu’à vous écrire.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
