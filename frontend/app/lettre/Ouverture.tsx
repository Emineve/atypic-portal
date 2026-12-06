import type { Peau, PhotoOuverture } from '../../lib/peaux';
import LOCALES from '../../lib/photosLocales.json';

// L'ouverture d'une page : la photo du thème en plein écran quand il en a une, sinon le mur dessiné de sa matière.
// Sur une photo, le texte passe en blanc sur un voile sombre uni, sans bande ni crédit dessous (à la demande d'Evrard ; la licence Unsplash n'impose pas de crédit).
// Pour qu'elle s'affiche vite (demande d'Evrard, 1er décembre) : la photo est hébergée sur le site lui-même, préparée d'avance en AVIF
// à 1080 et 1920 px (scripts/photos.mjs, avant chaque build), annoncée dès l'en-tête de la page et chargée en priorité.
// Le voile, un peu plus sombre, couvre la légère perte de définition. Si une photo n'a pas pu être préparée, elle vient d'Unsplash, à 1920 px au plus.
const LOCAL = LOCALES as Record<string, number[]>;
const idDe = (src: string) => (src.match(/photo-[0-9a-f-]+/) || [''])[0];
const unsplash = (src: string) => [1080, 1920].map((w) => `${src.split('?')[0]}?w=${w}&q=60&auto=format&fit=crop ${w}w`).join(', ');
function jeu(src: string): { srcSet?: string; local: boolean } {
  const id = idDe(src);
  if (id && LOCAL[id]) return { srcSet: LOCAL[id].map((w) => `/photos/${id}-${w}.avif ${w}w`).join(', '), local: true };
  return { srcSet: src.includes('images.unsplash.com') ? unsplash(src) : undefined, local: false };
}
// React 18 ne connaît pas encore fetchPriority : on passe l'attribut tel que le navigateur l'attend
const prioritaire = { fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>;
const prioritaireLien = { fetchpriority: 'high' } as React.LinkHTMLAttributes<HTMLLinkElement>;

// « voile » : la classe du voile posé sur la photo, quand celui par défaut (noir à 50 %) ne convient pas, par exemple sur une photo claire
// Habillage « aéré » (essai du 6 décembre 2026, voir globals.css) : le voile, le carton et la photo claire portent des classes « ouv-… ».
// Sans la classe « aere » sur la page, elles ne changent rien ; avec, le voile disparaît, le texte passe dans un carton blanc,
// et « photoClaire », si elle est fournie, remplace la photo (elle n'est chargée que si elle est affichée).
export default function Ouverture({ peau, photo, photoClaire, voile, children }: { peau: Peau; photo?: PhotoOuverture; photoClaire?: PhotoOuverture; voile?: string; children: React.ReactNode }) {
  if (!photo) {
    return (
      <header className="px-6 pb-14 pt-16 md:pb-20 md:pt-28" style={{ ...peau.mur, color: peau.surMur }}>
        <div className="mx-auto max-w-6xl">{children}</div>
      </header>
    );
  }
  const { srcSet, local } = jeu(photo.src);
  return (
    <header>
      {srcSet && <link rel="preload" as="image" imageSrcSet={srcSet} imageSizes="100vw" {...(local ? { type: 'image/avif' } : {})} {...prioritaireLien} />}
      <div className={`relative flex min-h-[78vh] items-end bg-[#1f1e1c] text-white ${photoClaire ? 'ouv-a-claire' : ''}`}>
        {local ? (
          <picture className="ouv-photo">
            <source type="image/avif" srcSet={srcSet} sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src.replace(/w=\d+&q=\d+/, 'w=1920&q=60')} alt={photo.alt} loading="eager" decoding="async" {...prioritaire} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: photo.position || 'center' }} />
          </picture>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.src} srcSet={srcSet} sizes="100vw" alt={photo.alt} loading="eager" decoding="async" {...prioritaire} className="ouv-photo absolute inset-0 h-full w-full object-cover" style={{ objectPosition: photo.position || 'center' }} />
        )}
        {photoClaire && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoClaire.src.replace(/w=\d+&q=\d+/, 'w=1920&q=70')} alt={photoClaire.alt} loading="lazy" decoding="async" className="ouv-photo-claire absolute inset-0 h-full w-full object-cover" style={{ objectPosition: photoClaire.position || 'center' }} />
        )}
        <div aria-hidden className={`ouv-voile absolute inset-0 ${voile || 'bg-black/50'}`} />
        <div className="relative w-full px-6 pb-12 pt-40 md:pb-16">
          <div className="mx-auto max-w-6xl">
            <div className="ouv-carton">{children}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
