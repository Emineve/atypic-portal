import type { Peau, PhotoOuverture } from '../../lib/peaux';

// L'ouverture d'une page : la photo du thème en plein écran quand il en a une, sinon le mur dessiné de sa matière.
// Sur une photo, le texte passe en blanc sur un voile sombre uni, et une bande de la matière souligne l'image.
export default function Ouverture({ peau, photo, children }: { peau: Peau; photo?: PhotoOuverture; children: React.ReactNode }) {
  if (!photo) {
    return (
      <header className="px-6 pb-14 pt-16 md:pb-20 md:pt-28" style={{ ...peau.mur, color: peau.surMur }}>
        <div className="mx-auto max-w-6xl">{children}</div>
      </header>
    );
  }
  return (
    <header>
      <div className="relative flex min-h-[78vh] items-end bg-[#1f1e1c] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: photo.position || 'center' }} />
        <div aria-hidden className="absolute inset-0 bg-black/40" />
        <div className="relative w-full px-6 pb-12 pt-40 md:pb-16">
          <div className="mx-auto max-w-6xl">{children}</div>
        </div>
      </div>
      <div className="flex h-12 items-center justify-end px-6 text-sm font-semibold md:h-14" style={{ ...peau.mur, color: peau.surMur }}>
        {photo.credit && <span className="px-2 py-0.5" style={{ backgroundColor: peau.papier, color: peau.encre }}>Photo : {photo.credit}</span>}
      </div>
    </header>
  );
}
