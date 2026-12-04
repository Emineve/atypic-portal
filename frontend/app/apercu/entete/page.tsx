export const metadata = { title: 'Aperçu : l’en-tête · loftissime.', robots: { index: false, follow: false } };

// Page de travail, cachée : l'en-tête actuel (A) et deux versions harmonisées avec les titres et les boutons des pages (B, C).
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em', wordSpacing: '0.12em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const LIENS = ['Annonces', 'Ressources', 'Financement', 'Pourquoi Loftissime'];

function Cadre({ lettre, titre, children }: { lettre: string; titre: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <p className="mb-3 px-6 text-base font-bold">{lettre} · {titre}</p>
      {children}
      {/* un bout de page dessous, pour juger l'ensemble */}
      <div className="px-6 pb-10 pt-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-xl font-semibold">Newsletter n° 2 · Brique</p>
          <p className="mt-2 text-6xl leading-none md:text-8xl" style={TITRE}>Lofts</p>
          <p className="mt-6 flex flex-wrap gap-3">
            <span className="bg-[#F6CF4E] px-6 py-4 text-lg font-bold">Recevoir ce numéro</span>
            <span className="border-2 border-[#1f1e1c] px-4 py-2.5 text-base font-bold">Voir l’annonce ↗</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function ApercuEntete() {
  return (
    <main className="min-h-screen bg-[#F4F2EE] pb-24 pt-10 font-sans text-[#1F1E1C]">
      <p className="px-6 text-lg text-stone-600">Trois en-têtes, avec « Annonces » ajouté au menu. Répondez A, B ou C.</p>

      <Cadre lettre="A" titre="Aujourd’hui">
        <nav className="border-b-[3px] border-[#1F1E1C] bg-[#F4F2EE]">
          <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-6 px-6">
            <span className="font-logo text-[2.25rem] font-semibold leading-none tracking-tight">loftissime.</span>
            <div className="flex items-center gap-8">
              <div className="hidden items-center gap-9 lg:flex">{LIENS.map((l) => <span key={l} className="whitespace-nowrap text-[15px] font-semibold">{l}</span>)}</div>
              <span className="whitespace-nowrap bg-[#F6CF4E] px-4 py-2.5 text-[15px] font-bold">Recevoir la newsletter</span>
            </div>
          </div>
        </nav>
      </Cadre>

      <Cadre lettre="B" titre="Menu et bouton dans la police des titres, logo inchangé">
        <nav className="border-b-[3px] border-[#1F1E1C] bg-[#F4F2EE]">
          <div className="mx-auto flex h-[80px] max-w-6xl items-center justify-between gap-6 px-6">
            <span className="font-logo text-[2.25rem] font-semibold leading-none tracking-tight">loftissime.</span>
            <div className="flex items-center gap-8">
              <div className="hidden items-center gap-8 lg:flex">{LIENS.map((l) => <span key={l} className="whitespace-nowrap text-[1.2rem]" style={GRAS}>{l}</span>)}</div>
              <span className="whitespace-nowrap bg-[#F6CF4E] px-6 py-3.5 text-[1.2rem]" style={GRAS}>Recevoir la newsletter</span>
            </div>
          </div>
        </nav>
      </Cadre>

      <Cadre lettre="C" titre="Tout dans la police des titres, logo compris (comme le grand « loftissime. » de l’accueil)">
        <nav className="border-b-[3px] border-[#1F1E1C] bg-[#F4F2EE]">
          <div className="mx-auto flex h-[80px] max-w-6xl items-center justify-between gap-6 px-6">
            <span className="text-[2.6rem] leading-none" style={{ ...TITRE, fontStretch: '68%', letterSpacing: '-0.03em' }}>loftissime.</span>
            <div className="flex items-center gap-8">
              <div className="hidden items-center gap-8 lg:flex">{LIENS.map((l) => <span key={l} className="whitespace-nowrap text-[1.2rem]" style={GRAS}>{l}</span>)}</div>
              <span className="whitespace-nowrap bg-[#F6CF4E] px-6 py-3.5 text-[1.2rem]" style={GRAS}>Recevoir la newsletter</span>
            </div>
          </div>
        </nav>
      </Cadre>
    </main>
  );
}
