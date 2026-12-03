import Link from 'next/link';
import SiteHeader from '../../SiteHeader';
import { peauDe, slugDuMoment } from '../../../lib/peaux';

// Page de travail, cachée : l'offre aux acheteurs en trois rendez-vous (Trouver, Se projeter, Signer sereinement),
// telle que décrite par Evrard le 3 décembre 2026. Maquette seulement : le vocal WhatsApp, la sélection sur mesure
// et les échanges avec les partenaires n'existent pas encore, les boutons mènent aux pages existantes.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Aperçu : l’offre aux acheteurs · loftissime.',
  robots: { index: false, follow: false },
};

const TITRE: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 900, fontStretch: '72%', letterSpacing: '-0.015em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-titre), var(--font-sans), system-ui, sans-serif', fontWeight: 800, fontStretch: '82%' };
const H2 = 'text-[2.6rem] leading-[0.95] md:text-6xl lg:text-7xl';
const BLOC = 'px-6 py-16 md:py-24';
const LARGEUR = 'mx-auto max-w-6xl';

const SITUATIONS = [
  'Vous rêvez d’un loft ou d’un atelier, sans savoir par où commencer.',
  'Vous avez repéré un bien atypique, et vous peinez à imaginer ce qu’il peut devenir, à quel prix et en combien de temps.',
  'Vous souhaitez vous positionner sur un bien hors norme, et vous vous demandez quoi vérifier avant d’aller plus loin.',
];

// Les trois rendez-vous, dans l'ordre d'un achat : le verbe, le moment, ce qu'on reçoit, qui intervient, ce que cela coûte
const RENDEZ_VOUS: { verbe: string; moment: string; recu: string; qui: string; prix: string }[] = [
  {
    verbe: 'Trouver',
    moment: '« Je cherche. »',
    recu: 'Vous nous décrivez le bien que vous cherchez. Nous vous envoyons votre sélection, dès qu’un bien lui ressemble.',
    qui: 'Avec Loftissime',
    prix: 'Gratuit',
  },
  {
    verbe: 'Se projeter',
    moment: '« J’ai trouvé, mais j’ai du mal à me projeter. »',
    recu: 'L’architecte d’intérieur vous aide à imaginer ce que le bien peut devenir. L’entrepreneur vous donne ensuite un ordre de prix et une durée de travaux.',
    qui: 'Avec l’architecte et l’entrepreneur',
    prix: 'Premier échange offert',
  },
  {
    verbe: 'Signer sereinement',
    moment: '« J’ai besoin d’être rassuré. »',
    recu: 'Un point sur les documents du bien avec un notaire, avant de faire votre offre.',
    qui: 'Avec le notaire',
    prix: 'Premier échange offert',
  },
];

// Le détail de chaque rendez-vous, sur le même modèle : ce qu'on demande à l'acheteur, deux façons de le faire, trois étapes
const DETAILS: { verbe: string; titre: string; phrase: string; vocal: string; ecrit: string; href: string; etapes: [string, string][] }[] = [
  {
    verbe: 'Trouver',
    titre: 'Dites-nous ce que vous cherchez',
    phrase: 'Un bien atypique se raconte mieux qu’il ne se coche. Alors racontez-le-nous.',
    vocal: 'Envoyer un vocal sur WhatsApp',
    ecrit: 'Décrire ma recherche par écrit',
    href: '/annonces',
    etapes: [
      ['Vous décrivez', 'Un vocal de deux minutes, avec vos mots : le lieu, le budget, ce qui vous fait envie.'],
      ['Vous confirmez', 'Nous vous renvoyons votre recherche mise au propre. Vous corrigez si besoin.'],
      ['Vous recevez', 'Votre sélection arrive par e-mail, dès qu’un bien correspond.'],
    ],
  },
  {
    verbe: 'Se projeter',
    titre: 'Montrez-nous le bien que vous avez repéré',
    phrase: 'D’abord l’imaginer, ensuite le chiffrer. Notre architecte d’intérieur et notre entrepreneur regardent le bien avec vous.',
    vocal: 'Envoyer l’annonce sur WhatsApp',
    ecrit: 'Envoyer l’annonce par écrit',
    href: '/equipe',
    etapes: [
      ['Vous envoyez', 'L’annonce, le plan, vos photos, et ce que vous aimeriez faire du bien.'],
      ['L’architecte vous rappelle', 'Il vous aide à imaginer ce que le bien peut devenir. Ce premier échange est offert.'],
      ['Vous y voyez clair', 'Une idée du projet, puis, avec l’entrepreneur, un ordre de prix et une durée de travaux.'],
    ],
  },
  {
    verbe: 'Signer sereinement',
    titre: 'Posez vos questions avant de vous engager',
    phrase: 'Un bien hors norme a ses particularités. Autant les connaître avant de faire votre offre.',
    vocal: 'Poser ma question sur WhatsApp',
    ecrit: 'Poser ma question par écrit',
    href: '/equipe',
    etapes: [
      ['Vous envoyez', 'Votre question, et les documents que vous avez déjà : règlement de copropriété, diagnostics, procès-verbaux.'],
      ['Le notaire vous rappelle', 'Il fait le point avec vous sur ce bien. Ce premier échange est offert.'],
      ['Vous savez quoi vérifier', 'Les points à faire confirmer et les pièces à demander au vendeur, avant de signer.'],
    ],
  },
];

export default function ApercuOffre() {
  const peau = peauDe(slugDuMoment());
  const filet = { borderColor: peau.encre };

  return (
    <div className="min-h-screen overflow-x-clip font-sans" style={{ backgroundColor: peau.papier, color: peau.encre }}>
      <SiteHeader apparait />

      {/* la promesse : trois situations dans lesquelles l'acheteur se reconnaît */}
      <section className="px-6 pb-16 pt-12 md:pb-24 md:pt-20">
        <div className={LARGEUR}>
          <h1 className="max-w-5xl text-[3.1rem] leading-[0.92] md:text-[5rem] lg:text-[6.5rem]" style={TITRE}>Acheter un bien qui sort de l’ordinaire, bien accompagné.</h1>
          <ul className="mt-12 border-t-[3px] md:mt-16" style={filet}>
            {SITUATIONS.map((t) => (
              <li key={t} className="border-b py-5 text-[1.5rem] leading-[1.14] md:py-7 md:text-[2.2rem]" style={{ ...GRAS, ...filet }}>{t}</li>
            ))}
          </ul>
          <p className="mt-8 text-2xl font-semibold md:text-3xl">
            <span className="bg-[#F6CF4E] px-3 py-1 text-[#1f1e1c]">Loftissime est là pour ça.</span>
          </p>
        </div>
      </section>

      {/* les trois rendez-vous, numérotés parce qu'ils se suivent dans l'ordre d'un achat */}
      <section className={BLOC} aria-labelledby="rendez-vous" style={{ backgroundColor: peau.encre, color: peau.papier }}>
        <div className={LARGEUR}>
          <h2 id="rendez-vous" className={H2} style={TITRE}>Trois rendez-vous</h2>
          <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">Un pour chaque moment de votre achat. Vous prenez ceux dont vous avez besoin.</p>
          <ol className="mt-10 border-t-[3px] border-[#F6CF4E] md:mt-14">
            {RENDEZ_VOUS.map((r, i) => (
              <li key={r.verbe} className="grid grid-cols-[2.6rem_1fr] gap-x-4 gap-y-4 border-b py-8 md:grid-cols-[5rem_1fr_1.15fr] md:gap-x-10 md:py-10" style={{ borderColor: peau.gris }}>
                <span className="text-[2.4rem] leading-none text-[#F6CF4E] md:text-[3.6rem]" style={TITRE}>{i + 1}</span>
                <div>
                  <h3 className="text-[2.3rem] leading-[0.98] md:text-[3.4rem]" style={TITRE}>{r.verbe}</h3>
                  <p className="mt-3 text-xl md:text-2xl" style={{ color: peau.moyen }}>{r.moment}</p>
                </div>
                <div className="col-start-2 md:col-start-3">
                  <p className="text-xl leading-snug md:text-[1.4rem]">{r.recu}</p>
                  <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-lg">
                    <span className="bg-[#F6CF4E] px-2.5 py-1 font-bold text-[#1f1e1c]">{r.prix}</span>
                    <span style={{ color: peau.moyen }}>{r.qui}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* le détail des trois rendez-vous, sur le même modèle ; le fond alterne pour les séparer */}
      {DETAILS.map((d, i) => (
        <section key={d.verbe} className={BLOC} aria-labelledby={`detail-${i + 1}`} style={i === 1 ? { backgroundColor: peau.moyen } : undefined}>
          <div className={LARGEUR}>
            <p className="flex items-baseline gap-3 text-[1.7rem] leading-none md:text-[2.1rem]" style={GRAS}>
              <span className="bg-[#1f1e1c] px-3 py-1.5 text-[#F6CF4E]">{i + 1}</span>
              <span>{d.verbe}</span>
            </p>
            <h2 id={`detail-${i + 1}`} className={`mt-6 ${H2}`} style={TITRE}>{d.titre}</h2>
            <p className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-3xl">{d.phrase}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/recevoir" className="bg-[#F6CF4E] px-7 py-5 text-xl font-extrabold text-[#1f1e1c] [@media(hover:hover)]:hover:bg-[#ffdf6b]">
                {d.vocal}
              </Link>
              <Link href={d.href} className="border-2 px-7 py-5 text-xl font-extrabold" style={filet}>
                {d.ecrit}
              </Link>
            </div>
            <ol className="mt-12 grid gap-x-10 gap-y-8 md:mt-16 md:grid-cols-3">
              {d.etapes.map(([nom, texte], n) => (
                <li key={nom} className="border-t-[3px] pt-5" style={filet}>
                  <h3 className="text-[1.8rem] leading-none md:text-[2.1rem]" style={GRAS}>{n + 1}. {nom}</h3>
                  <p className="mt-3 text-lg leading-relaxed" style={{ color: peau.gris }}>{texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      {/* la masterclass : l'accompagnement gratuit, poussé le plus loin possible ; le financement y a sa leçon */}
      <section className={BLOC} aria-labelledby="masterclass" style={{ backgroundColor: '#F6CF4E', color: '#1f1e1c' }}>
        <div className={LARGEUR}>
          <h2 id="masterclass" className={H2} style={TITRE}>La masterclass</h2>
          <p className="mt-4 max-w-3xl text-2xl font-semibold leading-tight md:text-3xl">Il y a de fortes chances que nos experts aient déjà répondu à la question que vous vous posez.</p>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed">
            Sept leçons gratuites, par e-mail, de la première visite à la signature. L’architecte, l’entrepreneur, le courtier et le notaire y répondent, y compris sur le financement des travaux.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/apercu/positionnement#lecons" className="bg-[#1f1e1c] px-7 py-5 text-xl font-extrabold text-[#F4F2EE]">Voir les sept leçons</Link>
            <Link href="/guide" className="border-2 border-[#1f1e1c] px-7 py-5 text-xl font-extrabold">Découvrir tous nos conseils</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
