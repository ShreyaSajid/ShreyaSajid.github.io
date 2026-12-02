/**
 * Regenerates the static image assets in public/:
 *   og.png (1200×630)          ← scripts/og.html, screenshotted with headless Chrome/Edge
 *   apple-touch-icon.png (180) ← public/favicon.svg
 *   favicon.ico (32)           ← public/favicon.svg
 *   images/profile.jpg         ← placeholder portrait (only if the file doesn't exist yet)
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

// 3. Placeholder profile photo (never overwrites a real one)
if (!existsSync(pub('images/profile.jpg'))) {
  const placeholder = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480">
    <rect width="480" height="480" fill="#f2f0eb"/>
    <circle cx="240" cy="190" r="78" fill="#e3e0d9"/>
    <path d="M90 480c10-96 72-150 150-150s140 54 150 150z" fill="#e3e0d9"/>
    <g transform="translate(372 372) scale(2.4)" fill="none" stroke-width="2.6" stroke-linecap="round">
      <rect width="32" height="32" rx="8" fill="#191816" stroke="none"/>
      <path stroke="#faf9f6" d="M13.6 11.6C12.8 10.6 11.6 10 10.2 10 8.2 10 6.8 11.1 6.8 12.7c0 3.9 7 2 7 5.9 0 1.8-1.5 2.9-3.7 2.9-1.6 0-3-.6-3.9-1.8"/>
      <path stroke="#ff7a5c" d="M25.2 11.6C24.4 10.6 23.2 10 21.8 10c-2 0-3.4 1.1-3.4 2.7 0 3.9 7 2 7 5.9 0 1.8-1.5 2.9-3.7 2.9-1.6 0-3-.6-3.9-1.8"/>
    </g>
  </svg>`;
  await sharp(Buffer.from(placeholder)).jpeg({ quality: 82, mozjpeg: true }).toFile(pub('images/profile.jpg'));
  console.log('✓ public/images/profile.jpg (placeholder)');
}
