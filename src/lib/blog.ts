import { getCollection, type CollectionEntry } from 'astro:content';
import { sortByDateDesc } from './utils';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts are included in `astro dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return sortByDateDesc(posts);
}

/** "7 min read", at ~220 words a minute. Ignores frontmatter, JSX tags and link targets. */
export function readingTime(post: Post): string {
  const text = (post.body ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/^import .*$/gm, '');
  const words = text.split(/\s+/).filter((w) => /\w/.test(w)).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
