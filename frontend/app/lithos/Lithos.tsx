'use client';

import { useEffect, useState } from 'react';
import { getSupabase } from '../../lib/supabase';
import Mesure from '../lettre/Mesure';
import { NEWSLETTERS } from '../../lib/newsletters';
import { sujetCourt } from '../../lib/themeArticles';

// Les lithos : chaque dessin fait pour un bien, sous passe-partout, dans un cadre noir ou blanc au choix.
// Page de test : ni prix ni format tant qu'Evrard ne les a pas fixés ; l'intérêt passe par la page Contact.
const TITRE: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.025em' };
const GRAS: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 500, letterSpacing: '-0.01em' };
const ENCRE = '#1f1e1c';
// Le format affiché sous chaque litho. Proposition du 5 décembre 2026, à confirmer par Evrard avant toute vente.
const FORMAT = 'Encadrée : 30 × 30 cm · dessin : 20 × 20 cm';
// La série. Proposition du 5 décembre 2026 (30 exemplaires), à confirmer par Evrard avant toute vente.
const SERIE = 'Série limitée à 30 exemplaires numérotés';
// papier millimétré : un trait fin tous les 6 px, un trait un peu plus marqué tous les 30 px
const MILLIMETRE = [
  'repeating-linear-gradient(0deg, transparent 0 29px, rgba(31,30,28,0.09) 29px 30px)',
  'repeating-linear-gradient(90deg, transparent 0 29px, rgba(31,30,28,0.09) 29px 30px)',
  'repeating-linear-gradient(0deg, transparent 0 5px, rgba(31,30,28,0.045) 5px 6px)',
  'repeating-linear-gradient(90deg, transparent 0 5px, rgba(31,30,28,0.045) 5px 6px)',
].join(', ');

interface Dessin {
  id: string;
  theme: string;
  croquis: string;
  valeur: number | null;
  note: string | null;
  titre: string;
}
type Cadre = 'noir' | 'blanc';

// « Je le veux » : on laisse son e-mail, et l'on est prévenu quand le tirage est prêt. Rien n'est vendu ici.
// La demande est rangée avec celles des tee-shirts (même table), sous un nom qui commence par « Tirage : ».
function Envie({ d, cadre }: { d: Dessin; cadre: Cadre }) {
  const [ouvert, setOuvert] = useState(false);
  const [email, setEmail] = useState('');
  const [etat, setEtat] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    setEtat('busy');
    try {
      const modele = `Tirage : ${d.titre}`.slice(0, 60);
      const { data, error } = await getSupabase().rpc('submit_tee_request', { p_email: email.trim(), p_model: modele, p_color: `cadre ${cadre}`, p_size: null, p_consent: true });
      setEtat(!error && data === true ? 'done' : 'error');
    } catch {
      setEtat('error');
    }
  }

  if (etat === 'done') return <span role="status" className="mt-4 block bg-[#F6CF4E] px-4 py-3 text-base font-semibold">C’est noté. Nous vous écrirons dès que le tirage sera prêt.</span>;
  if (!ouvert) {
    return (
      <span className="mt-4 block">
        <button type="button" onClick={() => setOuvert(true)} className="min-h-11 bg-[#F6CF4E] px-5 text-base font-bold [@media(hover:hover)]:hover:bg-[#ffdf6b]">Je le veux</button>
      </span>
    );
  }
  return (
    <form onSubmit={envoyer} className="mt-4">
      <label className="block">
        <span className="block text-base font-semibold">Votre e-mail</span>
        <input type="email" required autoFocus autoComplete="email" inputMode="email" placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 h-12 w-full border border-[#1f1e1c]/50 bg-white px-3 text-base outline-none focus-visible:ring-4 focus-visible:ring-[#F6CF4E]" />
      </label>
      <button type="submit" disabled={etat === 'busy'} className="mt-3 min-h-11 bg-[#1f1e1c] px-5 text-base font-bold text-[#F6CF4E] disabled:opacity-60">{etat === 'busy' ? 'Un instant…' : 'Prévenez-moi'}</button>
      <span className="mt-2 block text-sm leading-relaxed text-[#4a4843]">Cadre {cadre}. Votre adresse ne sert qu’à vous prévenir quand ce tirage sera prêt.</span>
      {etat === 'error' && <span role="alert" className="mt-2 block text-sm text-red-700">La demande n’est pas partie. Vérifiez votre adresse et réessayez.</span>}
    </form>
  );
}

// Le tableau lui-même : le cadre, le passe-partout et son biseau, puis la feuille. Sert à la vignette et à la vue agrandie.
function Encadre({ d, cadre }: { d: Dessin; cadre: Cadre }) {
  const noir = cadre === 'noir';
  return (
    <div
      className="p-[1.7%] transition-colors duration-300"
      style={{
        backgroundColor: noir ? ENCRE : '#ffffff',
        boxShadow: noir ? '0 18px 30px -18px rgba(31,30,28,0.55)' : '0 18px 30px -18px rgba(31,30,28,0.4), inset 0 0 0 1px rgba(31,30,28,0.14)',
      }}
    >
      {/* le passe-partout : clair dans le cadre noir, noir dans le cadre blanc */}
      <div className="p-[14%] transition-colors duration-300" style={{ backgroundColor: noir ? '#fbfaf7' : ENCRE, boxShadow: 'inset 0 0 0 1px rgba(31,30,28,0.08)' }}>
        {/* le biseau : la tranche du carton, coupée à 45°, claire en haut et à gauche, plus sombre en bas et à droite */}
        {/* Quatre pans coupés à 45°, qui se rejoignent en onglet aux angles (des bordures, pas un dégradé) : le pan du haut,
            tourné vers le bas, est dans l'ombre ; celui du bas reçoit la lumière. L'âme du carton est blanc cassé. */}
        <div
          style={{
            borderStyle: 'solid',
            borderWidth: 'clamp(2px, 0.55vw, 5px)',
            borderTopColor: '#cfcbc2',
            borderLeftColor: '#dedbd3',
            borderRightColor: '#f1efe9',
            borderBottomColor: '#fbfaf7',
          }}
        >
          {/* la feuille, en retrait derrière le carton, avec l'ombre portée du passe-partout en haut et à gauche */}
          <div className="relative bg-white p-[13%]" style={{ boxShadow: 'inset 0 2px 3px -1px rgba(31,30,28,0.28), inset 2px 0 3px -2px rgba(31,30,28,0.18)', backgroundImage: MILLIMETRE, containerType: 'inline-size' }}>
            <span className="mx-auto block aspect-square w-full" style={{ filter: 'url(#main-levee-litho)' }}>
              <Mesure kind={d.croquis} valeur={d.valeur} note={d.note} className="block h-full w-full" />
            </span>
            {/* le nom du bien, en petit, en bas à droite de la feuille ; il grandit avec elle */}
            <span className="absolute bottom-[3.5%] right-[4%] max-w-[88%] text-right italic leading-tight text-[#4a4843]" style={{ fontFamily: 'Georgia, serif', fontSize: '2.9cqw' }}>{d.titre}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Litho({ d, cadre, onZoom }: { d: Dessin; cadre: Cadre; onZoom: () => void }) {
  return (
    <figure className="m-0">
      <button type="button" onClick={onZoom} aria-label={`Agrandir : ${d.titre}`} className="block w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#F6CF4E]">
        <Encadre d={d} cadre={cadre} />
      </button>
      <figcaption className="mt-5">
        <span className="block text-[1.3rem] leading-tight" style={GRAS}>{d.titre}</span>
        <span className="mt-2 block text-base text-[#4a4843]">{FORMAT}</span>
        <span className="mt-0.5 block text-base text-[#4a4843]">{SERIE}</span>
        <span className="mt-3 block">
          <button type="button" onClick={onZoom} className="text-base font-medium underline decoration-1 underline-offset-4 [@media(hover:hover)]:hover:text-[#4a4843]">Agrandir</button>
        </span>
        <Envie d={d} cadre={cadre} />
      </figcaption>
    </figure>
  );
}

export default function Lithos() {
  const [liste, setListe] = useState<Dessin[] | null>(null);
  const [cadre, setCadre] = useState<Cadre>('noir');
  // la litho vue en grand ; Échap ou un clic à côté la referme
  const [zoom, setZoom] = useState<Dessin | null>(null);
  useEffect(() => {
    if (!zoom) return;
    const fermer = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', fermer);
    const avant = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', fermer);
      document.body.style.overflow = avant;
    };
  }, [zoom]);

  useEffect(() => {
    getSupabase()
      .rpc('lithos_public')
      .then(({ data }) => setListe(Array.isArray(data) ? (data as Dessin[]) : []));
  }, []);

  return (
    <div className="bg-[#F4F2EE] text-[#1f1e1c]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="main-levee-litho" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="b" />
          <feDisplacementMap in="SourceGraphic" in2="b" scale="2.2" />
        </filter>
      </svg>

      <section className="px-6 pb-6 pt-14 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-[2.4rem] leading-[1.05] md:text-[3.6rem]" style={TITRE}>Les tirages d’art</h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug md:text-[1.45rem]">
            Chaque bien que nous mettons en avant a son dessin, tracé à sa mesure. Les voici en tirages numérotés, encadrés sous passe-partout.
          </p>

          <fieldset className="mt-9">
            <legend className="text-base font-bold">Le cadre</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {(['noir', 'blanc'] as Cadre[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cadre === c}
                  onClick={() => setCadre(c)}
                  className={`inline-flex min-h-11 items-center gap-2.5 border border-[#1f1e1c]/50 px-4 text-base font-semibold transition-colors ${cadre === c ? 'bg-[#F6CF4E]' : 'bg-transparent [@media(hover:hover)]:hover:bg-white'}`}
                >
                  <span aria-hidden className="inline-block h-5 w-5 border border-[#1f1e1c]/50" style={{ backgroundColor: c === 'noir' ? ENCRE : '#fff' }} />
                  {c === 'noir' ? 'Noir, passe-partout clair' : 'Blanc, passe-partout noir'}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <section className="px-6 pb-16 pt-8 md:pb-24" aria-live="polite">
        <div className="mx-auto max-w-6xl">
          {liste && liste.length === 0 && <p className="text-lg text-[#4a4843]">Les premiers dessins arrivent.</p>}
          {/* rangés par thème, dans l'ordre des thèmes du site */}
          {NEWSLETTERS.filter((n) => (liste || []).some((d) => d.theme === n.slug)).map((n) => (
            <div key={n.slug} className="mb-16 last:mb-0">
              <h2 className="border-b border-[#1f1e1c]/30 pb-3 text-[1.6rem] leading-tight md:text-[2rem]" style={TITRE}>{sujetCourt(n.slug) || n.slug}</h2>
              <ul className="mt-8 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {(liste || []).filter((d) => d.theme === n.slug).map((d) => (
                  <li key={d.id}>
                    <Litho d={d} cadre={cadre} onZoom={() => setZoom(d)} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={zoom.titre} onClick={() => setZoom(null)} className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-[#F4F2EE]/95 p-4 md:p-8">
          <div className="w-[min(92vw,calc(100vh-7rem))]" onClick={(e) => e.stopPropagation()}>
            <Encadre d={zoom} cadre={cadre} />
          </div>
          <button type="button" autoFocus onClick={() => setZoom(null)} className="absolute right-4 top-4 min-h-11 border border-[#1f1e1c]/50 bg-white px-4 text-base font-semibold md:right-8 md:top-8">Fermer</button>
        </div>
      )}

      <section className="border-t border-[#1f1e1c]/20 px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="max-w-2xl text-lg leading-relaxed text-[#4a4843]">
            Les tirages sont en préparation ; le prix n’est pas encore fixé. « Je le veux » ne vous engage à rien : nous vous écrivons quand le vôtre est prêt.
          </p>
        </div>
      </section>
    </div>
  );
}
