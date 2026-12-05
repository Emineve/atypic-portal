import { apercu } from '../../../lib/partage';
import { notFound } from 'next/navigation';
import Expert, { EXPERTS, type Metier } from '../Expert';

// Une page par métier, pour l'acheteur : /experts/architecte, /experts/entrepreneur, /experts/courtier, /experts/notaire.
export function generateStaticParams() {
  return Object.keys(EXPERTS).map((metier) => ({ metier }));
}

export function generateMetadata({ params }: { params: { metier: string } }) {
  const f = EXPERTS[params.metier as Metier];
  const titre = f ? `${f.nom} · Loftissime` : 'Nos experts · Loftissime';
  const phrase = f ? f.reseau : 'Un réseau d’experts triés sur le volet, qui connaissent l’immobilier atypique.';
  return {
    ...apercu(titre, phrase),
    title: titre,
    description: phrase,
    robots: { index: false, follow: false },
  };
}

export default function Page({ params }: { params: { metier: string } }) {
  if (!EXPERTS[params.metier as Metier]) notFound();
  return <Expert metier={params.metier as Metier} />;
}
