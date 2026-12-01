import { Caveat, Homemade_Apple, Kalam } from 'next/font/google';

const caveat = Caveat({ subsets: ['latin'], weight: ['500', '700'], display: 'swap' });
const plume = Homemade_Apple({ subsets: ['latin'], weight: ['400'], display: 'swap' });
const kalam = Kalam({ subsets: ['latin'], weight: ['400', '700'], display: 'swap' });

export const metadata = { title: 'Aperçu : notre conviction · loftissime.', robots: { index: false, follow: false } };

// Page de travail, cachée : « Notre conviction » écrite à la main par le fondateur, en trois écritures.
const VARIANTES: { lettre: string; nom: string; font: string; taille: string; signature: string }[] = [
  { lettre: 'A', nom: 'Feutre (Caveat)', font: caveat.className, taille: 'text-[2.3rem] leading-[1.15] md:text-[3.4rem]', signature: 'text-5xl md:text-6xl' },
  { lettre: 'B', nom: 'Stylo plume (Homemade Apple)', font: plume.className, taille: 'text-[1.45rem] leading-[1.7] md:text-[2.1rem] md:leading-[1.7]', signature: 'text-3xl md:text-4xl' },
  { lettre: 'C', nom: 'Stylo bille (Kalam)', font: kalam.className, taille: 'text-[1.8rem] leading-[1.3] md:text-[2.6rem]', signature: 'text-4xl md:text-5xl' },
];

export default function ApercuConviction() {
  return (
    <main className="min-h-screen bg-[#F4F2EE] px-6 pb-24 pt-10 font-sans text-[#1F1E1C]">
      <div className="mx-auto max-w-6xl">
        <p className="text-lg text-stone-600">Trois écritures pour « Notre conviction ». Répondez A, B ou C.</p>
        {VARIANTES.map((v) => (
          <section key={v.lettre} className="mt-12">
            <p className="mb-3 text-base font-bold">{v.lettre} · {v.nom}</p>
            <div className="relative bg-[#F6CF4E] px-7 py-10 md:px-14 md:py-16">
              <p className="text-[15px] font-semibold text-stone-800">Le mot du fondateur</p>
              <p className={`mt-5 max-w-4xl text-stone-900 ${v.font} ${v.taille}`}>
                Habiter un lieu qui ne ressemble à aucun autre n’est pas réservé à quelques-uns. Il faut oser, faire ses comptes et être bien accompagné. Alors on y arrive.
              </p>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                <a href="/recevoir" className="inline-block bg-[#1F1E1C] px-6 py-4 text-[15px] font-extrabold text-white">Recevoir la newsletter</a>
                <p className="text-right">
                  <span className={`block -rotate-3 text-stone-900 ${v.font} ${v.signature}`}>Evrard</span>
                  <span className="mt-1 block text-[15px] text-stone-800">fondateur de Loftissime</span>
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
