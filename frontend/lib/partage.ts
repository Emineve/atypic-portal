// L'aperçu d'une page quand on en partage le lien (WhatsApp, LinkedIn, messageries).
// Une page qui fixe son image doit redonner titre et description : ils ne sont pas hérités.
export function partage(title: string, description: string, image: string) {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    openGraph: { type: 'website' as const, locale: 'fr_FR', siteName: 'Loftissime', title, description, images },
    twitter: { card: 'summary_large_image' as const, title, description, images: [image] },
  };
}

// Le message propre à une page quand on en partage le lien, sans changer l'image (celle du site est gardée).
// Demande d'Evrard du 5 décembre 2026 : chaque page a son titre et sa phrase, au lieu de ceux de l'accueil.
export function apercu(title: string, description: string) {
  return {
    openGraph: { type: 'website' as const, locale: 'fr_FR', siteName: 'Loftissime', title, description },
    twitter: { card: 'summary_large_image' as const, title, description },
  };
}
