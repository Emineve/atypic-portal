import { apercu } from '../../../lib/partage';
import type { Metadata } from 'next';
import Donner from './Donner';

// Le formulaire d'avis. Avec ?k=… (la clé du mail d'invitation), l'e-mail est déjà connu ; ?n=1 à 5 coche la note choisie dans le mail.
export const metadata: Metadata = {
  ...apercu('Votre avis sur Loftissime', 'Une note, quelques lignes : deux minutes pour nous dire comment s’est passée votre recherche.'),
  title: 'Donner mon avis',
  description: 'Votre avis sur Loftissime, en deux minutes.',
  robots: { index: false, follow: false },
};

export default function Page({ searchParams }: { searchParams?: { k?: string; n?: string } }) {
  const k = typeof searchParams?.k === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(searchParams.k) ? searchParams.k : null;
  const n = Number(searchParams?.n);
  return <Donner cle={k} noteInitiale={n >= 1 && n <= 5 ? Math.round(n) : 0} />;
}
