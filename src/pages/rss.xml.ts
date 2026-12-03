import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { author } from "../site";
import { htmlPath } from "../articles";

export async function GET({ site }: APIContext) {
  const articles = [...(await getCollection("notes")), ...(await getCollection("work"))];
  articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return rss({
    title: `${author.realName} (@${author.id})`,
    description: author.about,
    site: site!,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.date,
      link: htmlPath(article),
    })),
    customData: "<language>ko</language>",
  });
}
