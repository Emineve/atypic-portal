import { MOIS, NEWSLETTERS } from '../../../lib/newsletters';
import { CANDIDATES, srcUnsplash } from '../../../lib/photosCandidates';

// Page de travail, hors menu : les photos candidates pour l'ouverture de chaque thème, montrées avec le titre par-dessus.
export const metadata = { title: 'Photos d’ouverture : les candidates', robots: { index: false, follow: false } };

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };

export default function Page() {
  return (
    <main className="min-h-screen bg-[#1f1e1c] px-3 py-8 font-sans text-white md:px-8">
      <h1 className="text-4xl md:text-6xl" style={TITRE}>Photos d’ouverture : les candidates</h1>
      <p className="mt-3 max-w-2xl text-lg text-white/80">Trois photos par thème, repérées A, B, C. Dites-moi par exemple « Béton ciré A, Brique C ». Images libres de droits (Unsplash).</p>
      {NEWSLETTERS.map((n) => {
        const mois = MOIS[n.mois - 1];
        const deMois = /^[aeiouéèh]/i.test(mois) ? `d’${mois}` : `de ${mois}`;
        return (
          <section key={n.slug} className="mt-12">
            <h2 className="text-3xl md:text-4xl" style={TITRE}>{n.nom}</h2>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {(CANDIDATES[n.slug] || []).map((c, i) => (
                <figure key={c.id}>
                  <div className="relative flex aspect-[4/5] items-end overflow-hidden sm:aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={srcUnsplash(c.id, 1400)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-black/40" />
                    <div className="relative p-5">
                      <p className="text-base font-semibold">Le numéro {deMois}</p>
                      <p className="mt-1 text-6xl leading-[0.86] md:text-7xl" style={TITRE}>{n.nom}</p>
                      <p className="mt-3 text-lg font-semibold leading-tight">{n.sujet}</p>
                    </div>
                  </div>
                  <figcaption className="mt-2 text-base">
                    <span className="mr-2 bg-[#F6CF4E] px-2 py-0.5 font-extrabold text-[#1f1e1c]">{'ABC'[i]}</span>
                    <a href={`https://unsplash.com/@${c.par}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">@{c.par}</a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
