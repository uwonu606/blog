import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { articleKinds } from "../site";
import { htmlPath, isoDate, lastChanged } from "../articles";

export async function GET({ site }: APIContext) {
  const articles = (await Promise.all(articleKinds.map((kind) => getCollection(kind)))).flat();
  const urls = [
    { loc: new URL("/", site), lastmod: undefined },
    { loc: new URL("/products/", site), lastmod: undefined },
    { loc: new URL("/about/", site), lastmod: undefined },
    ...articles.map((article) => ({
      loc: new URL(htmlPath(article), site),
      lastmod: isoDate(lastChanged(article)),
    })),
  ];
  const body = urls
    .map(({ loc, lastmod }) =>
      lastmod ? `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>` : `<url><loc>${loc}</loc></url>`,
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
