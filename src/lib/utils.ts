import type { CollectionEntry } from 'astro:content';
import { profile } from '~/data/profile';

/** True if a value is present and is not a "<TODO…>" placeholder. */
export function isSet(value: string | undefined | null): value is string {
  return typeof value === 'string' && value.trim() !== '' && !value.trim().startsWith('<TODO');
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "oct 2026" (lowercase, used in labels). Dates are read as UTC. */
export function monthYear(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** "2026-10-09" for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** "2026/10/09" for Google Scholar citation_publication_date. */
export function scholarDate(date: Date): string {
  return isoDate(date).replaceAll('-', '/');
}

export function isMe(author: string): boolean {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
  return profile.authorNames.some((n) => norm(n) === norm(author));
}

/** Author list without "<TODO" placeholders. */
export function cleanAuthors(authors: string[]): string[] {
  return authors.filter((a) => isSet(a));
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function sortResearch(entries: CollectionEntry<'research'>[]) {
  return [...entries].sort(
    (a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime(),
  );
}

export function sortByDateDesc<T extends { data: { date: Date } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Links shown on paper pages and cards, placeholders filtered out. */
export function paperLinks(d: CollectionEntry<'research'>['data']) {
  const links: { label: string; href: string }[] = [];
  if (isSet(d.arxiv)) links.push({ label: 'arXiv', href: `https://arxiv.org/abs/${d.arxiv}` });
  const pdf = isSet(d.pdf) ? d.pdf : isSet(d.arxiv) ? `https://arxiv.org/pdf/${d.arxiv}` : undefined;
  if (pdf) links.push({ label: 'PDF', href: pdf });
  if (isSet(d.doi)) links.push({ label: 'DOI', href: `https://doi.org/${d.doi}` });
  if (isSet(d.code)) links.push({ label: 'code', href: d.code });
  return links;
}

/** "Last, First and Last, First" for BibTeX. */
function bibAuthor(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return name;
  const last = parts.pop();
  return `${last}, ${parts.join(' ')}`;
}

export function bibtexFor(entry: CollectionEntry<'research'>): string {
  const d = entry.data;
  if (isSet(d.bibtex)) return d.bibtex.trim();
  const authors = cleanAuthors(d.authors);
  const firstLast = (authors[0] ?? 'anon').split(/\s+/).pop()!.toLowerCase().replace(/[^a-z]/g, '');
  const word = (d.shortTitle ?? d.title).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ')[0];
  const key = `${firstLast}${d.date.getUTCFullYear()}${word}`;
  const fields: [string, string][] = [
    ['title', `{${d.title}}`],
    ['author', `{${authors.map(bibAuthor).join(' and ')}}`],
  ];
  const isArxiv = isSet(d.arxiv) && !isSet(d.doi);
  if (isArxiv) {
    fields.push(['journal', `{arXiv preprint arXiv:${d.arxiv}}`]);
  } else {
    fields.push(['journal', `{${d.venue}}`]);
  }
  fields.push(['year', `{${d.date.getUTCFullYear()}}`]);
  if (isSet(d.doi)) fields.push(['doi', `{${d.doi}}`]);
  if (isSet(d.arxiv)) {
    fields.push(['eprint', `{${d.arxiv}}`], ['archivePrefix', '{arXiv}']);
  }
  const pad = Math.max(...fields.map(([k]) => k.length));
  return `@article{${key},\n${fields.map(([k, v]) => `  ${k.padEnd(pad)} = ${v}`).join(',\n')}\n}`;
}

/** Splits "text with [a link](https://…)" into plain and linked pieces, for profile text. */
export function parseLinks(text: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/* ---------- deterministic randomness for the token strips ---------- */

/** FNV-1a hash of a string → 32-bit seed. Same slug, same seed, every build. */
export function hashString(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32 PRNG. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
