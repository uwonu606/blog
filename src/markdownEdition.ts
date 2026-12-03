import type { APIContext } from "astro";
import { author } from "./site";
import { withDrawingText } from "./drawingText";
import { type Article, htmlPath, isoDate, lastChanged } from "./articles";

export function markdownEdition({ props, site }: APIContext): Response {
  const article = (props as { article: Article }).article;
  const header = [
    `# ${article.data.title}`,
    "",
    `- 저자: ${author.realName} (@${author.id})`,
    `- 쓴 날: ${isoDate(article.data.date)}`,
    `- 고친 날: ${isoDate(lastChanged(article))}`,
    `- 원문: ${new URL(htmlPath(article), site)}`,
    "",
  ].join("\n");
  return new Response(`${header}\n${withDrawingText(article.body ?? "")}`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
