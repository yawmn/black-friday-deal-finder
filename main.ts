// Black Friday Price Desk — entry program (Node 22, standard library only).
//
// What it does: stages this directory's app/ and screenshots/ into the
// output directory, then writes the dossier the judge reads —
// /output/dossier.json by default, or $MAKEFUN_OUTPUT_DIR elsewhere.
// The dossier is written directly, in one write, from the bytes the
// vendored make.fun library produces; no temporary file is ever created
// inside the output directory, so a second run writes byte-identical
// output. Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The scorer's caps: at most 4 screenshots of 256 KiB each, at most
// 993 files and directories in app/, at most 16 MiB of app files, and a
// 160 KiB text budget for the dossier's Load block and source outline.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function stage(sourceDir: string, targetDir: string, label: string): void {
  if (!existsSync(sourceDir)) {
    throw new Error(`main.ts: ${label} is missing (${sourceDir})`);
  }
  mkdirSync(targetDir, { recursive: true });
  cpSync(sourceDir, targetDir, { recursive: true });
}

function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    total += entry.isDirectory() ? countFiles(full) : 1;
  }
  return total;
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  stage(join(repoRoot, 'app'), join(outDir, 'app'), 'app/');
  stage(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), 'screenshots/');

  const appFiles = countFiles(join(outDir, 'app'));
  const shotFiles = readdirSync(join(outDir, 'screenshots')).filter((name) => !name.startsWith('.'));
  if (shotFiles.length === 0) {
    throw new Error('main.ts: screenshots/ is empty — at least one screenshot is required');
  }
  // The dossier only holds PNG and JPEG screenshots; anything else in
  // screenshots/ would be refused at build time, so refuse it here first.
  const badShot = shotFiles.find((name) => !/\.(png|jpe?g)$/i.test(name));
  if (badShot) {
    throw new Error(`main.ts: screenshots/${badShot} is not a PNG or JPEG file`);
  }
  // buildDossier needs the staged entry point; fail fast with a clear
  // message instead of letting the library report a missing index.
  if (!existsSync(join(outDir, 'app', 'index.html'))) {
    throw new Error('main.ts: staged app/index.html is missing');
  }

  // The dossier is written directly to its final path. buildDossier
  // reads the staged app/ and screenshots/ and returns canonical bytes.
  const dossier = buildDossier(outDir, DOSSIER_CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);

  const dossierBytes = statSync(join(outDir, 'dossier.json')).size;
  console.log(
    `Black Friday Price Desk: staged ${appFiles} app files and ${shotFiles.length} screenshots, ` +
      `wrote dossier.json (${dossierBytes} bytes).`,
  );
}

main();
