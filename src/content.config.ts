import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Optional link/text fields accept "<TODO>" as a placeholder. Anything that
 * starts with "<TODO" is treated as "not set" and hidden on the site
 * (see `isSet` in src/lib/utils.ts).
 */
const optional = z.string().optional();

const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    /** Short title for cards and BibTeX keys, e.g. "AudioTETRIS". */
    shortTitle: optional,
    /** In publication order. Your name is highlighted automatically. */
    authors: z.array(z.string()).min(1),
    /** e.g. "arXiv preprint" or "Energy Sources, Part A". */
    venue: z.string(),
    /** Shorter venue for card labels, e.g. "arXiv". Falls back to `venue`. */
    venueShort: optional,
    /** e.g. "under review at ICLR 2027", "published". */
    status: optional,
    date: z.coerce.date(),
    oneLiner: z.string(),
    arxiv: optional, // arXiv id, e.g. "2610.13600"
    pdf: optional, // full URL, or a path under public/, e.g. "/papers/foo.pdf"
    code: optional,
    doi: optional,
    /** Paste a full BibTeX entry to override the auto-generated one. */
    bibtex: optional,
    /** Path under public/, e.g. "/images/research/audiotetris.png". Replaces the token strip. */
    image: optional,
    imageAlt: optional,
    featured: z.boolean().default(false),
    /** Lower numbers come first among featured papers. Ties sort newest first. */
    order: z.number().default(100),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    oneLiner: z.string(),
    link: optional,
    image: optional,
    imageAlt: optional,
    /** Which part of a photo stays in frame when it's cropped, as CSS object-position, e.g. 'center 80%'. */
    imagePosition: optional,
    order: z.number().default(100),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/news' }),
  schema: z.object({
    date: z.coerce.date(),
    text: z.string(),
    /** Optional link: internal ("/research/audiotetris/") or external URL. */
    link: optional,
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences: shown on cards, under the title, and as the search/social description. */
    description: z.string(),
    date: z.coerce.date(),
    /** Set when you revise a post substantially. */
    updated: z.coerce.date().optional(),
    /** Path under public/, e.g. "/images/blog/my-post/thumbnail.webp". Used on cards, the post header and social previews. */
    thumbnail: optional,
    thumbnailAlt: optional,
    tags: z.array(z.string()).default([]),
    /** Drafts show up in `npm run dev` but are left out of the built site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { research, projects, news, blog };
