import { getCollection, type CollectionEntry } from "astro:content";
import type { ArticleKind } from "./site";

export type Article = CollectionEntry<ArticleKind>;

export function lastChanged(article: Article): Date {
  return article.data.updated ?? article.data.date;
}

export function htmlPath(article: Article): string {
  return `/${article.collection}/${article.id}/`;
}

export function markdownPath(article: Article): string {
  return `/${article.collection}/${article.id}.md`;
}

export async function articlePaths(kind: ArticleKind) {
  const entries = await getCollection(kind);
  return entries.map((article) => ({ params: { slug: article.id }, props: { article } }));
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
