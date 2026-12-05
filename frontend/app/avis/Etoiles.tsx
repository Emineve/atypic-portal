// Cinq étoiles, pleines jusqu'à la note. La note peut être décimale (moyenne) : l'étoile entamée est remplie en proportion.
const TRACE = 'M12 2.2l2.95 6.2 6.75.86-4.95 4.7 1.27 6.74L12 17.4l-6.02 3.3 1.27-6.74L2.3 9.26l6.75-.86z';

export default function Etoiles({ note, taille = 20, className = '' }: { note: number; taille?: number; className?: string }) {
  const libelle = `${String(Math.round(note * 10) / 10).replace('.', ',')} sur 5`;
  return (
    <span role="img" aria-label={libelle} className={`inline-flex items-center gap-0.5 align-middle ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const part = Math.max(0, Math.min(1, note - i));
        return (
          <span key={i} className="relative block" style={{ width: taille, height: taille }}>
            <svg viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true" className="absolute inset-0"><path d={TRACE} fill="#dcd9d2" /></svg>
            {part > 0 && (
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${part * 100}%` }}>
                <svg viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true"><path d={TRACE} fill="#F6CF4E" stroke="#1f1e1c" strokeWidth="0.9" strokeLinejoin="round" /></svg>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
