import type { AnnonceReperee } from '../../lib/themeAnnonces';
import type { Peau } from '../../lib/peaux';

// « En vente en ce moment » : les biens du thème repérés sur le marché, en cartes.
// Jamais la photo d'une annonce (droits) : chaque carte porte un liseré de la matière du thème.
// Pour l'acheteur, l'essentiel en un coup d'œil : où, quoi, combien, et le prix au mètre carré pour comparer.

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };

const NOMBRES = ['Zéro', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze'];
const enLettres = (n: number) => NOMBRES[n] || String(n);
const nb = (s?: string | null) => (s ? parseInt(s.replace(/[^\d]/g, ''), 10) || 0 : 0);
const euros = (n: number) => `${Math.round(n / 10) * 10}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';

export default function AnnoncesDuMoment({ annonces, peau, sujet, maj }: { annonces: AnnonceReperee[]; peau: Peau; sujet: string; maj?: string }) {
  const n = annonces.length;
  const filet = { borderColor: peau.encre };
  return (
    <section id="annonces" className="scroll-mt-20 px-6 py-16 md:py-24" aria-labelledby="titre-annonces">
      <div className="mx-auto max-w-6xl">
        <p className="text-lg font-semibold md:text-xl" style={{ color: peau.gris }}>{enLettres(n)} {n > 1 ? 'biens repérés' : 'bien repéré'} ce mois-ci</p>
        <h2 id="titre-annonces" className="mt-3 text-[2.6rem] leading-[0.95] md:text-6xl lg:text-7xl" style={TITRE}>
          À vendre en ce moment
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: peau.gris }}>
          Notre sélection du mois, repérée parmi les annonces des agences et des particuliers. L’essentiel en un coup d’œil, le prix au mètre carré pour comparer, et l’annonce complète en un clic.
          {maj ? ` Sélection mise à jour le ${maj}.` : ''}
        </p>

        <ol className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2">
          {annonces.map((a, i) => {
            const m2 = nb(a.surface);
            const prix = nb(a.prix);
            const parM2 = m2 && prix ? euros(prix / m2) : '';
            return (
              <li key={a.url} className="flex">
                <a href={a.url} target="_blank" rel="noopener noreferrer nofollow" className="group flex w-full flex-col border-[3px] bg-white" style={filet}>
                  <span aria-hidden className="flex h-12 items-center justify-between border-b-[3px] px-5" style={{ ...peau.mur, ...filet, color: peau.surMur }}>
                    <span className="text-3xl leading-none" style={TITRE}>{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-5 md:p-7">
                    <span className="block text-[1.7rem] leading-[1.05] md:text-[2.1rem]" style={GRAS}>{a.lieu}</span>
                    <span className="mt-3 block text-lg leading-snug" style={{ color: peau.gris }}>
                      {a.type}{a.travaux ? `, ${a.travaux}` : ''}
                    </span>
                    <span className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-7">
                      <span>
                        <span className="block text-[2rem] leading-none md:text-[2.4rem]" style={{ ...TITRE, wordSpacing: '0.16em', letterSpacing: '0' }}>{a.prix ? a.prix.replace(/\s/g, ' ') : 'Prix sur demande'}</span>
                        <span className="mt-2 block text-base font-semibold" style={{ color: peau.gris }}>
                          {[a.surface, parM2 && `${parM2} le m²`].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                      <span className="border-2 px-4 py-2.5 text-base font-bold [@media(hover:hover)]:group-hover:bg-[#F6CF4E] [@media(hover:hover)]:group-hover:text-[#1f1e1c]" style={filet}>
                        Voir le bien <span aria-hidden>↗</span>
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-[3px] px-6 py-6 md:mt-14 md:px-8" style={filet}>
          <p className="max-w-2xl text-xl font-semibold leading-snug md:text-2xl">Un bien vous plaît ? Avant de visiter, voyez ce qu’il représenterait chaque mois.</p>
          <a href="/financement" className="px-6 py-4 text-lg font-bold" style={{ backgroundColor: peau.encre, color: peau.papier }}>Faire mes comptes</a>
        </div>
      </div>
    </section>
  );
}
