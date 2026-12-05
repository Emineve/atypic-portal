import { apercu } from '../../lib/partage';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAvisPublics } from '../../lib/avis';
import { Carte, Synthese } from './Liste';

// Tous les avis en ligne (demande d'Evrard, 5 décembre 2026). Chaque avis est validé un à un dans le back-office avant d'apparaître ici.
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  ...apercu('Les avis sur Loftissime', 'Ce que disent celles et ceux qui ont cherché un bien atypique avec nous.'),
  title: 'Les avis',
  description: 'Ce que disent celles et ceux qui ont cherché un bien atypique avec Loftissime.',
  robots: { index: false, follow: false },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };
const BOUTON = 'inline-block bg-[#F6CF4E] px-6 py-3.5 text-lg font-bold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]';

export default async function Page() {
  const a = await getAvisPublics();
  return (
    <div className="bg-[#F4F2EE] text-[#1f1e1c]">
      <section className="px-6 pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-[2.4rem] leading-[1.05] md:text-[3.6rem]" style={TITRE}>Les avis</h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug md:text-[1.45rem]">Ce que disent celles et ceux qui ont cherché un bien atypique avec nous.</p>

          {a.nombre > 0 ? (
            <>
              <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
                <div className="min-w-0 flex-1"><Synthese a={a} barres /></div>
                <Link href="/avis/donner" className={BOUTON}>Donner mon avis</Link>
              </div>
              <ul className="mt-12 grid gap-6 md:grid-cols-2">
                {a.avis.map((v) => <li key={v.id}><Carte v={v} /></li>)}
              </ul>
            </>
          ) : (
            <div className="mt-10">
              <p className="max-w-2xl text-lg leading-relaxed text-[#4a4843]">Aucun avis n’est encore en ligne. Vous avez cherché un bien avec nous ? Le vôtre peut être le premier.</p>
              <Link href="/avis/donner" className={`${BOUTON} mt-6`}>Donner mon avis</Link>
            </div>
          )}

          <p className="mt-14 max-w-3xl border-t border-[#1f1e1c]/20 pt-6 text-base leading-relaxed text-[#4a4843]">
            Les avis sont déposés par des personnes qui ont été en contact avec Loftissime, sur invitation ou depuis cette page. Chacun est relu avant d’être publié, sous le prénom et l’initiale du nom de son auteur. Ils sont classés du plus récent au plus ancien. Aucune contrepartie n’est offerte en échange d’un avis.
          </p>
        </div>
      </section>
    </div>
  );
}
