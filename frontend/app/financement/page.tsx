import { apercu } from '../../lib/partage';
import SiteHeader from '../SiteHeader';
import BackLink from './BackLink';
import Simulator from './Simulator';
import { RATES } from '../../lib/rates';

export const metadata = {
  ...apercu('Financer un bien atypique', 'Simulez votre mensualité et consultez les taux du moment.'),
  title: 'Financement : simulateur de mensualité et taux du moment · Loftissime',
  description:
    'Estimez la mensualité de votre projet immobilier et consultez les taux de crédit du moment sur 15, 20 et 25 ans.',
  alternates: { canonical: '/financement' },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };
const H2 = 'text-[1.76rem] leading-[1.06] md:text-[2.4rem] lg:text-[2.72rem]';

function pct(n: number) {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function FinancementPage() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] text-[#1F1E1C] font-sans">
      {/* Sur téléphone, le retour à l'annonce passe sous l'en-tête, qui n'a pas la place de l'accueillir */}
      <SiteHeader back={<BackLink className="hidden sm:inline-flex" />} />

      {/* l'ouverture, claire comme sur les autres pages (4 décembre 2026) */}
      <header className="px-6 pb-2 pt-10 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <BackLink className="mb-8 flex sm:hidden" />
          <p className="text-xl font-semibold md:text-2xl">Financement</p>
          <h1 className="mt-4 text-[2.16rem] leading-[1.06] md:text-[3.04rem] lg:text-[3.68rem]" style={TITRE}>Combien par mois ?</h1>
          <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight md:mt-9 md:text-3xl">
            Estimez la mensualité d’un bien atypique, puis faites étudier votre projet par un courtier.
          </p>
        </div>
      </header>

      <main>
        <section id="simulateur" className="scroll-mt-24 px-6 py-12 md:py-16">
          <div className="mx-auto max-w-6xl">
            <Simulator />
          </div>
        </section>

        {RATES.publies && (
          <div className="bg-white px-6 py-14 md:py-20">
            <div className="mx-auto max-w-6xl">
        <section>
          <h2 className={H2} style={TITRE}>Les taux du mois</h2>
          <div className="mt-8 max-w-3xl overflow-hidden border border-[#1f1e1c]/40 bg-white">
            <table className="w-full table-fixed text-center">
              <thead>
                <tr className="text-sm text-stone-500">
                  <th className="px-4 py-3 text-left font-normal md:px-6">Dossier</th>
                  {RATES.byYears.map((r) => (
                    <th key={r.years} className="px-1 py-3 font-normal">{r.years} ans</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RATES.tiers.map((t, i) => (
                  <tr key={t.label} className={`border-t border-stone-200 ${i === RATES.tiers.length - 1 ? 'bg-[#F6CF4E]' : ''}`}>
                    <th scope="row" className="px-4 py-4 text-left text-sm font-medium leading-snug text-stone-900 md:px-6 md:text-base">{t.label}</th>
                    {t.rates.map((r, j) => (
                      <td key={j} className="px-1 py-4 font-serif text-base lining-nums tabular-nums [word-spacing:0] text-stone-900 whitespace-nowrap md:text-2xl">{pct(r)}&nbsp;%</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600">
            Taux relevés en {RATES.asOf} par notre courtier partenaire, hors assurance. Votre taux réel dépend de votre apport, de vos revenus et de la banque.
          </p>
        </section>
            </div>
          </div>
        )}

        <section className="px-6 py-14 md:py-20" aria-labelledby="reperes">
          <div className="mx-auto max-w-6xl">
            <h2 id="reperes" className={H2} style={TITRE}>À garder en tête</h2>
            <ul className="mt-8 max-w-3xl border-t-2 border-[#1f1e1c] text-lg leading-relaxed text-stone-700">
              <li className="border-b border-[#c8c5be] py-4">La mensualité comprend une estimation de l’assurance emprunteur. Elle ne comprend ni les frais de notaire, ni les frais de dossier.</li>
              <li className="border-b border-[#c8c5be] py-4">Les banques limitent en général l’endettement à 35 % des revenus, assurance comprise, sur 25 ans au plus.</li>
              <li className="border-b border-[#c8c5be] py-4">Un apport d’au moins 10 % du prix est le plus souvent attendu.</li>
              {RATES.publies && <li className="border-b border-[#c8c5be] py-4">Le taux d’usure, plafond légal assurance et frais compris, est de {pct(RATES.usury.rate)} % pour les {RATES.usury.label}.</li>}
            </ul>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-stone-600">
              Simulation indicative, sans valeur contractuelle : elle ne constitue ni une offre de prêt ni un conseil en financement. Un crédit vous
              engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
