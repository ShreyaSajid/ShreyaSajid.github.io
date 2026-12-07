import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Where the CV PDF lives (drop the file at public/cv/ShreyaSajid_CV.pdf). */
export const CV_PDF = '/cv/ShreyaSajid_CV.pdf';

/** True once the PDF is in public/. Builds run from the project root, locally and in CI. */
export const hasCvPdf = existsSync(join(process.cwd(), 'public', CV_PDF));

/**
 * Where every "cv" link points: straight to the PDF when it exists,
 * otherwise to the /cv/ page (which shows the timeline instead).
 */
export const cvHref = hasCvPdf ? CV_PDF : '/cv/';
