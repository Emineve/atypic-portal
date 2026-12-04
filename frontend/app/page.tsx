import { getSupabase } from '../lib/supabase';
import { SITE_URL } from '../lib/site';
import HomeClient, { Listing } from './HomeClient';
import { articlesCount, publishedArticles } from '../lib/guide';
import { StoryCard } from './StoryCards';
import { getSiteMode } from '../lib/siteMode';
import Accueil from './lettre/Accueil';

// Page rendue côté serveur : les annonces sont dans le HTML (lisible par Google)
export const dynamic = 'force-dynamic';

export const metadata = {
  alternates: { canonical: '/' },
};

async function getListings(): Promise<Listing[]> {
  try {
    const { data } = await getSupabase().from('listings').select('*').eq('is_active', true);
    return (data as Listing[]) || [];
  } catch {
    return [];
  }
}

export default async function Page() {
  // Mode lettre : l'accueil accompagne l'acheteur (recherche, experts, coups de cœur, masterclass, newsletter)
  if ((await getSiteMode()) === 'lettre') return <Accueil />;

  const listings = await getListings();

  // Les histoires Insolite qui se glissent dans la liste : elles tournent chaque jour
  const day = Math.floor(Date.now() / 86400000);
  const insolite = publishedArticles().filter((a) => a.category === 'Insolite');
  const stories = insolite.length ? Array.from({ length: Math.min(4, insolite.length) }, (_, i) => insolite[(day + i * 7) % insolite.length]) : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: listings.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/biens/${l.id}`,
      name: l.title,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <HomeClient
        initialListings={listings}
        newArticles={articlesCount()}
        stories={stories.map((a) => <StoryCard key={a.slug} slug={a.slug} title={a.title} art={a.art} />)}
        orderSeed={Math.floor(Math.random() * 2147483647)}
      />
    </>
  );
}
