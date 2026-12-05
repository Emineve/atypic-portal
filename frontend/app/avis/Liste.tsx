import Etoiles from './Etoiles';
import { dateAvis, noteFr, type AvisPublic, type AvisPublics } from '../../lib/avis';

const GRAS: React.CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif', fontWeight: 500, letterSpacing: '-0.01em' };

// La note d'ensemble : la moyenne en grand, les étoiles, le nombre d'avis ; avec « barres », la répartition de 5 à 1.
export function Synthese({ a, barres = false }: { a: AvisPublics; barres?: boolean }) {
  if (!a.nombre || a.moyenne == null) return null;
  const max = Math.max(1, ...a.repartition);
  return (
    <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
      <div>
        <p className="text-[4rem] leading-none md:text-[5rem]" style={{ ...GRAS, fontWeight: 600, letterSpacing: '-0.04em' }}>{noteFr(a.moyenne)}</p>
        <Etoiles note={a.moyenne} taille={26} className="mt-2" />
        <p className="mt-2 text-base text-[#4a4843]">{a.nombre} avis</p>
      </div>
      {barres && (
        <ol className="min-w-[14rem] flex-1 space-y-1.5 md:max-w-sm" aria-label="Répartition des notes">
          {a.repartition.map((n, i) => (
            <li key={i} className="flex items-center gap-3 text-sm">
              <span className="w-3 text-right">{5 - i}</span>
              <span className="h-2.5 flex-1 bg-[#e3e0d9]"><span className="block h-full bg-[#F6CF4E]" style={{ width: `${(n / max) * 100}%` }} /></span>
              <span className="w-6 text-[#4a4843]">{n}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

// Un avis : la pastille à l'initiale, le nom abrégé, les étoiles et la date, le texte, puis la réponse de Loftissime s'il y en a une.
export function Carte({ v, court = false }: { v: AvisPublic; court?: boolean }) {
  return (
    <article className="flex h-full flex-col bg-white p-6">
      <header className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1f1e1c] text-lg font-semibold text-[#F6CF4E]">{v.nom.slice(0, 1).toUpperCase()}</span>
        <span className="min-w-0">
          <span className="block truncate text-lg leading-tight" style={GRAS}>{v.nom}</span>
          {v.ville && <span className="block truncate text-sm text-[#4a4843]">{v.ville}</span>}
        </span>
      </header>
      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <Etoiles note={v.note} taille={18} />
        <time dateTime={v.date} className="text-sm text-[#4a4843]">{dateAvis(v.date)}</time>
      </p>
      <p className={`mt-3 whitespace-pre-line text-lg leading-relaxed ${court ? 'line-clamp-6' : ''}`}>{v.texte}</p>
      {v.reponse && !court && (
        <div className="mt-5 border-l-4 border-[#F6CF4E] pl-4">
          <p className="text-sm font-semibold">Réponse de Loftissime</p>
          <p className="mt-1 whitespace-pre-line text-base leading-relaxed text-[#4a4843]">{v.reponse}</p>
        </div>
      )}
    </article>
  );
}
