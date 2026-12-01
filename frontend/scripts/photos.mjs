// Avant chaque build : les photos d'ouverture (lib/peaux.ts) sont téléchargées une fois depuis Unsplash et posées dans public/photos,
// en AVIF, à deux largeurs. Le site les sert alors lui-même, depuis le même domaine, sans fabrication d'image à la première visite.
// Si un téléchargement échoue, la photo reste servie depuis Unsplash : le build ne casse jamais pour une photo.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const racine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dossier = path.join(racine, 'public', 'photos');
const manifeste = path.join(racine, 'lib', 'photosLocales.json');
export const LARGEURS = [1080, 1920];
const QUALITE = 55;

const source = await readFile(path.join(racine, 'lib', 'peaux.ts'), 'utf8');
const debut = source.indexOf('export const PHOTOS');
const ids = [...new Set([...source.slice(debut).matchAll(/images\.unsplash\.com\/(photo-[0-9a-f-]+)/g)].map((m) => m[1]))];
await mkdir(dossier, { recursive: true });

const prets = {};
await Promise.all(
  ids.map(async (id) => {
    try {
      for (const w of LARGEURS) {
        const fichier = path.join(dossier, `${id}-${w}.avif`);
        if (!existsSync(fichier)) {
          const r = await fetch(`https://images.unsplash.com/${id}?w=${w}&q=${QUALITE}&fm=avif&fit=crop`, { signal: AbortSignal.timeout(20000) });
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          await writeFile(fichier, Buffer.from(await r.arrayBuffer()));
        }
      }
      prets[id] = LARGEURS;
    } catch (e) {
      console.warn(`photos : ${id} reste sur Unsplash (${e.message})`);
    }
  }),
);
await writeFile(manifeste, JSON.stringify(prets, null, 1) + '\n');
console.log(`photos : ${Object.keys(prets).length}/${ids.length} hébergées sur le site`);
