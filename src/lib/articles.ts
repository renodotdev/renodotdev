import type { CollectionEntry } from "astro:content";

type Article = CollectionEntry<"articles">;

/** Reading time from the actual word count, not a claimed number. */
export const readMinutes = (article: Article) =>
  Math.max(1, Math.round((article.body ?? "").split(/\s+/).length / 200));

/**
 * The bulk "Prompt Tutorials" series stays readable on the site but is kept
 * out of search results, the sitemap and the homepage.
 */
export const isIndexable = (article: Article) =>
  !article.data.tags.includes("Prompt Tutorials");
