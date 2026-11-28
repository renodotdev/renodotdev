import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { isIndexable } from "@/lib/articles";

export const GET: APIRoute = async ({ site }) => {
  const articles = (await getCollection("articles")).filter(isIndexable);
  const paths = [
    "/",
    "/id",
    "/profile",
    "/id/profile",
    "/articles",
    ...articles.map((a) => `/articles/${a.id}`),
  ];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } }
  );
};
