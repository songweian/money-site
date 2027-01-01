import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { withLocale, type Lang } from './i18n';

export const PAGE_SIZE = 12;

export type SitePost = CollectionEntry<'posts'> | CollectionEntry<'enPosts'>;

export async function listPublishedPosts(lang: Lang): Promise<SitePost[]> {
  const collection = lang === 'en' ? 'enPosts' : 'posts';
  const posts = await getCollection(collection, ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function listEnglishIds(): Promise<Set<string>> {
  const posts = await getCollection('enPosts', ({ data }) => !data.draft);
  return new Set(posts.map((post) => post.id));
}

export function postHref(lang: Lang, id: string): string {
  return withLocale(lang, `/posts/${id}/`);
}

export function readPostBody(post: SitePost, lang: Lang): string {
  const dir = lang === 'en' ? 'src/content/en' : 'src/content/posts';
  const file = path.join(process.cwd(), dir, `${post.id}.md`);
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  return post.body ?? '';
}

export function relatedPosts(current: SitePost, all: SitePost[], lang: Lang, limit = 4) {
  const others = all.filter((post) => post.id !== current.id);
  const sameTopic = others.filter((post) => post.data.topic === current.data.topic);
  const tagged = others.filter(
    (post) =>
      post.data.topic !== current.data.topic &&
      (post.data.tags ?? []).some((tag) => (current.data.tags ?? []).includes(tag))
  );
  return [...sameTopic, ...tagged].slice(0, limit).map((post) => ({
    title: post.data.title,
    href: postHref(lang, post.id),
  }));
}

export function adjacentPosts(current: SitePost, sortedNewestFirst: SitePost[]) {
  const index = sortedNewestFirst.findIndex((post) => post.id === current.id);
  return {
    newer: index > 0 ? sortedNewestFirst[index - 1] : undefined,
    older: index >= 0 && index < sortedNewestFirst.length - 1 ? sortedNewestFirst[index + 1] : undefined,
  };
}

export function paginate<T>(items: T[], page: number, size = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / size) || 1);
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * size;
  return {
    items: items.slice(start, start + size),
    page: current,
    totalPages,
    total: items.length,
    hasPrev: current > 1,
    hasNext: current < totalPages,
  };
}

export function archivePageHref(lang: Lang, page: number): string {
  if (page <= 1) return withLocale(lang, '/posts/');
  return withLocale(lang, `/posts/page/${page}/`);
}
