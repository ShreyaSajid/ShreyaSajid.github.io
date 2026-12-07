/**
 * Regenerates the static image assets in public/:
 *   og.png (1200×630)          ← scripts/og.html, screenshotted with headless Chrome/Edge
 *   apple-touch-icon.png (180) ← public/favicon.svg
 *   favicon.ico (32)           ← public/favicon.svg
 *   images/profile-web.jpg     ← public/images/profile-new.jpeg (640 px wide, same proportions)
 *
 * Run: node scripts/make-assets.mjs   (set CHROME_PATH if your browser isn't found)
 * These files are committed, so CI never needs to run this.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const pub = (p) => join(root, 'public', p);

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ];
  return candidates.find((p) => p && existsSync(p));
}

// 1. OG image
const browser = findBrowser();
if (!browser) {
  console.warn('! No Chrome/Edge found (set CHROME_PATH). Skipping og.png.');
} else {
  const profileDir = mkdtempSync(join(tmpdir(), 'og-'));
  const out = join(profileDir, 'og.png');
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--allow-file-access-from-files',
    `--user-data-dir=${profileDir}`,
    '--window-size=1200,630',
    '--virtual-time-budget=3000',
    `--screenshot=${out}`,
    pathToFileURL(join(root, 'scripts/og.html')).href,
  ], { stdio: 'ignore' });
  await sharp(out).resize(1200, 630).png({ compressionLevel: 9, palette: true }).toFile(pub('og.png'));
  rmSync(profileDir, { recursive: true, force: true });
  console.log('✓ public/og.png');
}

// 2. Icons from favicon.svg
const svg = readFileSync(pub('favicon.svg'));
await sharp(svg, { density: 600 }).resize(180, 180).flatten({ background: '#191816' }).png().toFile(pub('apple-touch-icon.png'));
console.log('✓ public/apple-touch-icon.png');

// favicon.ico = ICO container holding one 32×32 PNG.
const png32 = await sharp(svg, { density: 300 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bpp
header.writeUInt32LE(png32.length, 14); // size
header.writeUInt32LE(22, 18); // offset
writeFileSync(pub('favicon.ico'), Buffer.concat([header, png32]));
console.log('✓ public/favicon.ico');

// 3. Web-sized copy of the profile photo for the intro (same proportions; the original is kept as is).
//    Source: the `photoSource` file below; output: public/images/profile-web.jpg (640 px wide).
const photoSource = pub('images/profile-new.jpeg');
if (existsSync(photoSource)) {
  await sharp(photoSource)
    .rotate() // respect camera orientation
    .resize({ width: 640, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(pub('images/profile-web.jpg'));
  console.log('✓ public/images/profile-web.jpg');
}
