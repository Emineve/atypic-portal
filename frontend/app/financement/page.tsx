import SiteHeader from '../SiteHeader';
import BackLink from './BackLink';
import Simulator from './Simulator';
import { RATES } from '../../lib/rates';

export const metadata = {
  title: 'Financement : simulateur de mensualité et taux du moment · Loftissime',
  description:
    'Estimez la mensualité de votre projet immobilier et consultez les taux de crédit du moment sur 15, 20 et 25 ans.',
  alternates: { canonical: '/financement' },
};

function pct(n: number) {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function FinancementPage() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] text-[#1F1E1C] font-sans">
      {/* Sur téléphone, le retour à l'annonce passe sous l'en-tête, qui n'a pas la place de l'accueillir */}
      <SiteHeader back={<BackLink className="hidden sm:inline-flex" />} />

      {/* l'ouverture : un bloc sombre, le titre en très grand */}
      <header className="bg-[#1F1E1C] px-6 pb-12 pt-8 text-[#F4F2EE] md:pb-16 md:pt-12">
        <div className="mx-auto max-w-6xl">
          <BackLink className="mb-8 flex sm:hidden" />
          <p className="text-lg font-semibold md:text-xl">Financement</p>
          <h1 className="mt-3 font-serif text-[15vw] leading-[0.88] md:text-[7.5rem] lg:text-[9.5rem]">Combien par mois ?</h1>
          <p className="mt-7 max-w-2xl text-2xl font-semibold leading-tight md:text-[2rem]">
            Estimez la mensualité d’un bien atypique, puis faites étudier votre projet par un courtier.
          </p>
        </div>
      </header>

      <main>
        <section id="simulateur" className="scroll-mt-24 px-6 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <Simulator />
          </div>
        </section>

        {RATES.publies && (
          <div className="bg-[#C8C5BE] px-6 py-14 md:py-20">
            <div className="mx-auto max-w-6xl">
        <section>
          <h2 className="font-serif text-[2.6rem] leading-[0.95] text-stone-900 md:text-6xl">Les taux du mois</h2>
          <div className="mt-8 max-w-3xl overflow-hidden border-2 border-stone-900 bg-white">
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
            <h2 id="reperes" className="font-serif text-[2.6rem] leading-[0.95] text-stone-900 md:text-6xl">À garder en tête</h2>
            <ul className="mt-8 max-w-3xl border-t-[3px] border-stone-900 text-lg leading-relaxed text-stone-700">
              <li className="border-b border-stone-900 py-4">La mensualité comprend une estimation de l’assurance emprunteur. Elle ne comprend ni les frais de notaire, ni les frais de dossier.</li>
              <li className="border-b border-stone-900 py-4">Les banques limitent en général l’endettement à 35 % des revenus, assurance comprise, sur 25 ans au plus.</li>
              <li className="border-b border-stone-900 py-4">Un apport d’au moins 10 % du prix est le plus souvent attendu.</li>
              {RATES.publies && <li className="border-b border-stone-900 py-4">Le taux d’usure, plafond légal assurance et frais compris, est de {pct(RATES.usury.rate)} % pour les {RATES.usury.label}.</li>}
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
