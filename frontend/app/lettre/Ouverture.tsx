import type { Peau, PhotoOuverture } from '../../lib/peaux';

// L'ouverture d'une page : la photo du thème en plein écran quand il en a une, sinon le mur dessiné de sa matière.
// Sur une photo, le texte passe en blanc sur un voile sombre uni, sans bande ni crédit dessous (à la demande d'Evrard ; la licence Unsplash n'impose pas de crédit).
// Une photo Unsplash est servie à la taille exacte de l'écran (jusqu'à 3840 px pour les écrans Retina), sans surplus.
// Pour qu'elle arrive vite : elle passe en tête des téléchargements, la connexion au serveur d'images est ouverte d'avance,
// et pendant qu'elle charge on voit déjà la même photo en flou (une vignette de quelques Ko), jamais un fond vide.
const LARGEURS = [640, 828, 1080, 1280, 1600, 1920, 2240, 2560, 2880, 3840];
const base = (src: string) => src.split('?')[0];
function jeu(src: string): string | undefined {
  if (!src.includes('images.unsplash.com')) return undefined;
  return LARGEURS.map((w) => `${base(src)}?w=${w}&q=78&auto=format&fit=crop ${w}w`).join(', ');
}
const flou = (src: string) => (src.includes('images.unsplash.com') ? `url("${base(src)}?w=64&q=50&blur=40&auto=format")` : undefined);
// React 18 ne connaît pas encore fetchPriority : on passe l'attribut tel que le navigateur l'attend
const prioritaire = { fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>;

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
      <link rel="preconnect" href="https://images.unsplash.com" />
      <div className="relative flex min-h-[78vh] items-end bg-[#1f1e1c] bg-cover text-white" style={{ backgroundImage: flou(photo.src), backgroundPosition: photo.position || 'center' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          srcSet={jeu(photo.src)}
          sizes="100vw"
          alt={photo.alt}
          loading="eager"
          decoding="async"
          {...prioritaire}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: photo.position || 'center' }}
        />
        <div aria-hidden className="absolute inset-0 bg-black/40" />
        <div className="relative w-full px-6 pb-12 pt-40 md:pb-16">
          <div className="mx-auto max-w-6xl">{children}</div>
        </div>
      </div>
    </header>
  );
}
