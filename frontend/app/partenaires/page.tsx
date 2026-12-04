import SiteHeader from '../SiteHeader';
import Croquis from '../experts/Croquis';
import { FICHES, GRAS, PARCOURS, TITRE, contact, type Role } from './Presentation';

// L'entrée des présentations aux partenaires, refaite le 4 décembre 2026 : ce que fait Loftissime pour l'acheteur,
// le parcours en cinq étapes, puis une carte par métier (architecte d'intérieur, entrepreneur, courtier, notaire).
export const metadata = {
  title: 'Partenaires · Loftissime',
  description: 'Architecte d’intérieur, entrepreneur du bâtiment, courtier, notaire : accompagnez avec Loftissime ceux qui achètent un bien atypique.',
  alternates: { canonical: '/partenaires' },
};

const ORDRE: Role[] = ['architecte', 'entrepreneur', 'courtier', 'notaire'];
const LARGEUR = 'mx-auto max-w-6xl';
const H2 = 'text-[2.6rem] leading-[0.95] md:text-[3.6rem] lg:text-[4.4rem]';

export default function Partenaires() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f2ee] font-sans text-[#1f1e1c]">
      <SiteHeader />

      <section className="px-6 pb-14 pt-12 md:pb-20 md:pt-20">
        <div className={LARGEUR}>
          <p className="text-xl font-semibold md:text-2xl">Partenaires</p>
          <h1 className="mt-4 max-w-5xl text-[3rem] leading-[0.92] md:text-[4.6rem] lg:text-[5.8rem]" style={TITRE}>Accompagnez avec nous ceux qui achètent un bien atypique.</h1>
          <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight md:mt-9 md:text-3xl">
            Un loft, un ancien atelier, une péniche, un bien à rénover : l’acheteur a besoin d’un expert à chaque étape. Loftissime les réunit en un réseau trié sur le volet, et vous présente au moment où il a besoin de vous.
          </p>
        </div>
      </section>

      {/* le parcours de l'acheteur, dans l'ordre */}
      <section className="bg-[#1f1e1c] px-6 py-14 text-[#f4f2ee] md:py-20" aria-labelledby="parcours">
        <div className={LARGEUR}>
          <h2 id="parcours" className={H2} style={TITRE}>Cinq étapes, un expert pour chacune</h2>
          <ol className="mt-10 grid border-[3px] border-[#f4f2ee] md:grid-cols-5">
            {PARCOURS.map(([quoi, qui], i) => (
              <li key={quoi} className="border-b-[3px] border-[#f4f2ee] px-4 py-4 last:border-b-0 md:border-b-0 md:border-r-[3px] md:px-5 md:py-6 md:last:border-r-0">
                <span className="block text-[2rem] leading-none text-[#F6CF4E] md:text-[2.6rem]" style={TITRE}>{i + 1}</span>
                <span className="mt-2 block text-[1.35rem] leading-tight md:text-[1.5rem]" style={GRAS}>{quoi}</span>
                <span className="mt-1 block text-base text-[#c8c5be]">{qui}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* une carte par métier */}
      <section className="px-6 py-14 md:py-20" aria-labelledby="metiers">
        <div className={LARGEUR}>
          <h2 id="metiers" className={H2} style={TITRE}>Votre présentation</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ORDRE.map((role) => {
              const f = FICHES[role];
              return (
                <li key={role} className="flex">
                  <a href={`/partenaires/${role}`} className="group flex w-full flex-col border-[3px] border-[#1f1e1c] bg-white">
                    <span className="block overflow-hidden border-b-[3px] border-[#1f1e1c]">
                      <Croquis kind={f.fusain} className="block w-full" />
                    </span>
                    <span className="flex flex-1 flex-col p-5">
                      <span className="text-[1.6rem] leading-tight" style={GRAS}>{f.court}</span>
                      <span className="mt-2 text-lg leading-snug text-[#4a4843]">{f.role}</span>
                      <span className="mt-auto pt-6 text-base font-bold underline decoration-2 underline-offset-4 [@media(hover:hover)]:group-hover:decoration-[#F6CF4E]">Voir la présentation</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-[#F6CF4E] px-6 py-14 md:py-20">
        <div className={`${LARGEUR} flex flex-wrap items-end justify-between gap-x-12 gap-y-8`}>
          <div className="min-w-0 flex-[1_1_30rem]">
            <h2 className={H2} style={TITRE}>Un autre métier ?</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">Diagnostiqueur, géomètre, assureur : si vous pensez que votre métier aide l’acheteur d’un bien atypique, écrivez-nous.</p>
          </div>
          <a href={contact('autre métier')} className="bg-[#1f1e1c] px-7 py-5 text-xl font-extrabold text-[#F4F2EE]">Écrire à Loftissime</a>
        </div>
      </section>
    </div>
  );
}
