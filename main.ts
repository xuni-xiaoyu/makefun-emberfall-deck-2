// Emberfall — entry point for the make.fun roguelike deckbuilder bounty.
//
// The game itself is the static site under game/ (a single self-contained
// index.html: no build step, no network requests, plays offline in a desktop
// browser). This program hands the entry in: it copies game/ and screenshots/
// from beside this file into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the vendored
// make.fun library, which is the summary the judge reads.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, so a local run refuses exactly what the grader would:
// at most 4 screenshots of 256 KiB each, a bounded game/ tree, and a dossier
// text budget that shapes how much source the judge is shown.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const parsed = JSON.parse(new TextDecoder().decode(dossier)) as Record<string, unknown>;
  const images = Array.isArray(parsed.images) ? parsed.images.length : 0;
  console.log(`emberfall: dossier.json written (${dossier.length} bytes, ${images} images)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`emberfall: buildDossier refused this entry: ${err.message}`);
    console.error('Check game/ (plain files, index.html at its root, at most 1 MiB) and screenshots/ (3-4 PNG/JPEG, each at most 256 KiB).');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
