/**
 * Makes web-sized copies of paper figures.
 *
 *   figures-original/<name>.(png|jpg|jpeg|webp|tif|pdf)  →  public/images/research/<name>.png       (≤2000 px)
 *                                                         →  public/images/research/<name>-1000.png  (≤1000 px, for cards)
 *
 * - Two sizes: 2000 px (paper pages, retina) and 1000 px (cards). The site picks one via srcset.
 * - Flattens transparency onto white (paper figures assume a white page).
 * - Saves as palette PNG: crisp for diagrams/plots, small, and works as a social preview image.
 * - PDFs are rasterised first with `pdftocairo` (ships with MiKTeX / poppler); first page only.
 *
 * Run: node scripts/optimize-figures.mjs            (all files)
 *      node scripts/optimize-figures.mjs audiotetris (just one)
 * figures-original/ is git-ignored, so full-resolution files stay on your machine only.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const srcDir = join(root, 'figures-original');
const outDir = join(root, 'public/images/research');
const only = process.argv[2];
const SIZES = [{ suffix: '', width: 2000 }, { suffix: '-1000', width: 1000 }];

for (const file of readdirSync(srcDir)) {
  const ext = extname(file).toLowerCase();
  const name = basename(file, extname(file));
  if (only && name !== only) continue;
  if (!['.png', '.jpg', '.jpeg', '.webp', '.tif', '.tiff', '.pdf'].includes(ext)) continue;

  let input = join(srcDir, file);
  let tmp;
  if (ext === '.pdf') {
    tmp = mkdtempSync(join(tmpdir(), 'fig-'));
    execFileSync('pdftocairo', ['-png', '-r', '300', '-singlefile', '-f', '1', '-l', '1', input, join(tmp, 'page')]);
    input = join(tmp, 'page.png');
  }

  for (const { suffix, width: maxW } of SIZES) {
    const out = join(outDir, `${name}${suffix}.png`);
    await sharp(input, { limitInputPixels: false })
      .flatten({ background: '#ffffff' })
      .resize({ width: maxW, withoutEnlargement: true })
      .png({ palette: true, quality: 90, compressionLevel: 9, effort: 10 })
      .toFile(out);
    const { width, height } = await sharp(out).metadata();
    console.log(`✓ ${file} → public/images/research/${name}${suffix}.png  ${width}×${height}  ${Math.round(statSync(out).size / 1024)} KB`);
  }
  if (tmp) rmSync(tmp, { recursive: true, force: true });
}
