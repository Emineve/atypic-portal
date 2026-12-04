import { PEAUX } from '../../../lib/peaux';

export const metadata = {
  title: 'Aperçu : les photos d’ouverture · loftissime.',
  robots: { index: false, follow: false },
};

// Page de travail, cachée : trois photos candidates par thème pour l'ouverture de sa page (et de l'accueil le mois venu).
// Toutes viennent d'Unsplash, sous licence gratuite (usage commercial permis, sans obligation de crédit ; on crédite quand même).
// Chaque vignette montre l'effet réel : la photo, le voile sombre, le nom du thème en blanc par-dessus.

type C = { p: string; credit: string };
// des vignettes légères (la page en affiche une soixantaine) ; « voir en grand » ouvre l'image en pleine taille
const U = (p: string, w = 1200, q = 75) => `https://images.unsplash.com/${p}?w=${w}&q=${q}&auto=format&fit=crop`;

const CANDIDATES: { slug: string; nom: string; mois: string; vise: string; photos: C[] }[] = [
  // pour l'ouverture du nouvel accueil : des intérieurs clairs et habités, dans l'esprit de « Parpaing D » qu'Evrard a aimé (4 décembre 2026)
  { slug: 'accueil-clair', nom: 'Accueil', mois: 'nouvel accueil', vise: 'un intérieur clair et habité, dans l’esprit de Parpaing D', photos: [
    { p: 'photo-1722942116102-0226bc5f5962', credit: 'Lisa Anna' },
    { p: 'photo-1721742121300-12f6e5e160d6', credit: 'Lisa Anna' },
    { p: 'photo-1721614666054-c6b614d443b8', credit: 'Lisa Anna' },
    { p: 'photo-1723640587099-5ca8edb55d21', credit: 'Alex Tyson' },
    { p: 'photo-1723257129578-a41a852d18ce', credit: 'Alex Tyson' },
    { p: 'photo-1723257126205-4129ab13eff1', credit: 'Alex Tyson' },
    { p: 'photo-1722348670841-06992f8f2011', credit: 'Alex Tyson' },
    { p: 'photo-1721614462174-45441eb700f1', credit: 'Alex Tyson' },
    { p: 'photo-1783628500870-d5380cf2fa5e', credit: 'Clay Banks' },
    { p: 'photo-1704428381312-0579346a779c', credit: 'Suzanne Rushton' },
    { p: 'photo-1704428381412-f748f49eb9a6', credit: 'Suzanne Rushton' },
    { p: 'photo-1668438712649-ffd85f756de5', credit: 'Lotus Design N Print' },
  ] },
  { slug: 'verriere', nom: 'Verrière', mois: 'mars', vise: 'la même verrière d’atelier que l’ancienne F, mais dans un loft habité (C est déjà prise)', photos: [
    { p: 'photo-1783990349147-906f62b882c1', credit: '' },
    { p: 'photo-1617817643768-8855fc457e3a', credit: '' },
    { p: 'photo-1759264244827-1dde5bee00a5', credit: '' },
    { p: 'photo-1625987108223-3b038bd134f9', credit: '' },
  ] },
  { slug: 'seconde-vie', nom: 'Seconde vie', mois: 'août', vise: 'nouvelles candidates : une ancienne fabrique ou une chapelle', photos: [
    { p: 'photo-1761034278174-bf8d69530182', credit: 'Kristian Gonzalez' },
    { p: 'photo-1779608993327-5531b0d41c69', credit: 'X F' },
    { p: 'photo-1551323729-3c94cd4db5e7', credit: 'Michelle Tresemer' },
    { p: 'photo-1718106455064-26559b6071fe', credit: 'Stephen Tafra' },
    { p: 'photo-1760169537635-ad543435470b', credit: '' },
    { p: 'photo-1788346824562-656520ae752d', credit: '' },
  ] },
  { slug: 'beton-cire', nom: 'Béton ciré', mois: 'janvier', vise: 'un plateau brut, vide, avec de la lumière', photos: [
    { p: 'photo-1791763259248-dc41a1e9f84c', credit: 'Jason Leung' },
    { p: 'photo-1628611225255-0c20f60f4316', credit: 'John Tuesday' },
    { p: 'photo-1569462993407-932bbcaee12a', credit: 'Arisa Chattasa' },
    { p: 'photo-1776090188651-a1ec2cf2bdb0', credit: '@summerobelisk' },
    { p: 'photo-1776090188612-a2dab458ce14', credit: '@summerobelisk' },
  ] },
  { slug: 'brique', nom: 'Brique', mois: 'février', vise: 'un loft aux murs de brique', photos: [
    { p: 'photo-1773069459487-3d2d7bb4532e', credit: 'Kai Damm-Jonas' },
    { p: 'photo-1650091009622-4cbe6def4d2e', credit: 'MAHZA D’BRATA' },
    { p: 'photo-1507149833265-60c372daea22', credit: 'Aaron Huber' },
    { p: 'photo-1651607826886-efd567ad54f2', credit: '@ashlynciara' },
    { p: 'photo-1610677420570-366cba5fbdbc', credit: '@labunsky' },
    { p: 'photo-1776812007560-564da574ba72', credit: 'Freddie Addery' },
    { p: 'photo-1788888884076-034557496427', credit: 'Mathias Reding' },
  ] },
  { slug: 'cour-pavee', nom: 'Cour pavée', mois: 'avril', vise: 'une cour parisienne derrière son porche', photos: [
    { p: 'photo-1774032472155-4cf285e8e647', credit: 'Thomas Leblanc' },
    { p: 'photo-1767022060502-d22ba7f5ad4c', credit: 'Alexis Presa' },
    { p: 'photo-1702506183913-4984987e5bf0', credit: 'Terry Granger' },
    { p: 'photo-1794192929028-e240db3a8d9f', credit: '@mikkuz' },
    { p: 'photo-1779121104776-ce8c1609c90c', credit: '@davelo' },
  ] },
  { slug: 'zinc', nom: 'Zinc', mois: 'mai', vise: 'les toits de Paris', photos: [
    { p: 'photo-1544244790-9aebdd40c942', credit: 'Francisco Mamani' },
    { p: 'photo-1610102747503-ee1ae1b8f110', credit: 'Datingjungle' },
    { p: 'photo-1679231926687-6bc6279e1e5b', credit: 'Timelab' },
    { p: 'photo-1632606469693-c2e669b6852c', credit: '@fionamurrayphoto' },
    { p: 'photo-1736026737511-2c503b4e946b', credit: '@rgreen' },
    { p: 'photo-1560153540-105885dbe450', credit: 'Svetlana Gumerova' },
    { p: 'photo-1481907392529-ff3288918f4d', credit: 'Chris Lawton' },
  ] },
  { slug: 'a-flot', nom: 'À flot', mois: 'juin', vise: 'une péniche sur la Seine', photos: [
    { p: 'photo-1706128462083-9808c6ab979f', credit: 'Dmitrii E.' },
    { p: 'photo-1650129297116-02d8d4a76bae', credit: 'Jay Kettle-Williams' },
    { p: 'photo-1583937210305-67183a60e597', credit: 'Robin Benzrihem' },
    { p: 'photo-1775919586857-6e6ce2da6abd', credit: '@anniespratt' },
    { p: 'photo-1772485801796-4dc8d082210f', credit: '@fffph' },
    { p: 'photo-1659033859310-5ab512453f0c', credit: 'Fabien Maurin' },
    { p: 'photo-1666204093726-3b9231f35ae1', credit: 'Oleksandr' },
  ] },
  { slug: 'teck', nom: 'Teck', mois: 'juillet', vise: 'une terrasse qui claque, au-dessus de la ville (deuxième série, 1er décembre)', photos: [
    { p: 'photo-1493246318656-5bfd4cfb29b8', credit: '@garrettpsystems' },
    { p: 'photo-1776363284806-873eeef565a7', credit: '@aalolens' },
    { p: 'photo-1776363116182-51694a04a1d5', credit: '@aalolens' },
    { p: 'photo-1560448204-444f743ef6e7', credit: '@fromitaly' },
    { p: 'photo-1613904970918-9a76f9de1a8e', credit: '@wanderfleur' },
    { p: 'photo-1749759426604-063b5effd7a1', credit: '@karroniz' },
  ] },
  { slug: 'etabli', nom: 'Établi', mois: 'septembre', vise: 'un atelier où l’on travaille', photos: [
    { p: 'photo-1597960194599-22929afc25b1', credit: 'Devin Berko' },
    { p: 'photo-1591285687558-632ddc5e026a', credit: 'Galeria Estação' },
    { p: 'photo-1788296817269-8df0458ab799', credit: 'HENG YIN' },
    { p: 'photo-1590880795696-20c7dfadacde', credit: '@adampatterson' },
    { p: 'photo-1579618215542-2ed5e10b65ed', credit: '@museumsvictoria' },
  ] },
  { slug: 'pilotis', nom: 'Pilotis', mois: 'octobre', vise: 'une maison d’architecte', photos: [
    { p: 'photo-1760485275913-158eb385d5b6', credit: 'valentin ciccarone' },
    { p: 'photo-1794778927605-809f9dbf8c91', credit: 'Antoine Pouligny' },
    { p: 'photo-1668379968601-9112cdb40df9', credit: 'Arch Stop' },
    { p: 'photo-1613490493576-7fde63acd811', credit: '@aviwerde' },
    { p: 'photo-1670589953882-b94c9cb380f5', credit: '@salmansaqib' },
    { p: 'photo-1759952135996-d2caddb87ebc', credit: 'Sue Winston' },
    { p: 'photo-1794778927768-99261b7eaa92', credit: 'Antoine Pouligny' },
  ] },
  { slug: 'parpaing', nom: 'Parpaing', mois: 'novembre', vise: 'un petit espace malin', photos: [
    { p: 'photo-1628394029749-ea3dcce4caa6', credit: 'Jed Owen' },
    { p: 'photo-1586711696425-561bb5fd9f81', credit: 'Andrea Davis' },
    { p: 'photo-1657222669925-a3c046866763', credit: 'Bram Van Oost' },
    { p: 'photo-1722942116153-ee3aa0fc2153', credit: '@lisaanna195' },
    { p: 'photo-1702014862053-946a122b920d', credit: '@aquilionproperty' },
    { p: 'photo-1591825729269-caeb344f6df2', credit: 'Andrea Davis' },
    { p: 'photo-1616878947099-1d84f74c434e', credit: 'TOH - Tiny Overland House' },
  ] },
  { slug: 'laiton', nom: 'Laiton', mois: 'décembre', vise: 'un intérieur d’hôtel particulier', photos: [
    { p: 'photo-1505409628601-edc9af17fda6', credit: 'yann maignan' },
    { p: 'photo-1785441513847-aa6a6576b99e', credit: 'The Metropolitan Museum of Art' },
    { p: 'photo-1785441513748-8ef7034a4424', credit: 'The Metropolitan Museum of Art' },
    { p: 'photo-1687877954051-3c24d2c60c7d', credit: '@jenniferyung' },
    { p: 'photo-1592229506151-845940174bb0', credit: '@reisetopia' },
  ] },
];

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };

export default function ApercuPhotos() {
  return (
    <main className="min-h-screen bg-[#1f1e1c] px-4 pb-24 pt-10 text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl md:text-6xl" style={TITRE}>Les photos d’ouverture</h1>
        <p className="mt-4 max-w-2xl text-lg">
          Jusqu’à sept candidates par thème. Chaque vignette montre l’effet sur la page : la photo, le voile sombre et le titre en blanc.
          Répondez par exemple « Béton ciré B, Brique A… ». Toutes viennent d’Unsplash, sous licence gratuite.
        </p>
        {CANDIDATES.map((t) => (
          <section key={t.slug} className="mt-14" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 700px' }}>
            <div className="flex flex-wrap items-baseline gap-x-4 border-b-4 pb-2" style={{ borderColor: PEAUX[t.slug]?.mur.backgroundColor as string || '#888' }}>
              <h2 className="text-3xl md:text-4xl" style={TITRE}>{t.nom}</h2>
              <p className="text-base text-white/70">{t.mois} · on cherche {t.vise}</p>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {t.photos.map((c, i) => (
                <figure key={c.p}>
                  <div className="relative flex aspect-[4/3] items-end overflow-hidden bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={U(c.p, 560, 55)} alt="" loading="lazy" decoding="async" width={560} height={420} className="absolute inset-0 h-full w-full object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-black/40" />
                    <span className="absolute left-0 top-0 bg-[#F6CF4E] px-3 py-1 text-2xl font-extrabold text-[#1f1e1c]">{'ABCDEFGHIJKLMNOP'[i]}</span>
                    <p className="relative p-4 text-4xl leading-none md:text-5xl" style={TITRE}>{t.nom}</p>
                  </div>
                  <figcaption className="mt-1.5 text-sm text-white/60">
                    <a href={U(c.p, 2400)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">voir en grand</a>
                    {' · '}<a href={`/apercu/nouvel-accueil?photo=${c.p}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">essayer sur l’accueil</a>
                    {c.credit && <> · photo : {c.credit}</>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
