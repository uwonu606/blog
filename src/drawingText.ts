import { readFileSync } from "node:fs";
import { join } from "node:path";

const drawingLine = /^!\[[^\]]*\]\((\/drawings\/[^)\s]+\.drawio\.svg)\)$/;

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (name[0] === "#") {
      const code = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return String.fromCodePoint(code);
    }
    return entities[name.toLowerCase()] ?? whole;
  });
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function labelToText(label: string): string {
  const withoutTags = label.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "");
  return decodeEntities(withoutTags).replace(/\s+/g, " ").trim();
}

export function drawingLabels(drawingUrl: string): string[] {
  const svg = readFileSync(join("public", drawingUrl), "utf8");
  const embedded = svg.match(/^<svg\b[^>]*?\scontent="([^"]*)"/);
  if (!embedded) {
    throw new Error(`${drawingUrl} 에 draw.io 원본(content 속성)이 없다`);
  }
  const diagram = decodeEntities(embedded[1]);
  const labels = [...diagram.matchAll(/<mxCell\b[^>]*?\svalue="([^"]*)"/g)].map((cell) => labelToText(decodeEntities(cell[1])));
  return labels.filter((label) => label.length > 0);
}

export function drawingTextHtml(drawingUrl: string): string {
  const items = drawingLabels(drawingUrl).map((label) => `<li>${escapeHtml(label)}</li>`).join("");
  return `<details class="drawing-text"><summary>그림 속 글자</summary><ul>${items}</ul></details>`;
}

export function drawingUrlOfLine(line: string): string | undefined {
  return line.trim().match(drawingLine)?.[1];
}

export function withDrawingText(markdown: string): string {
  return markdown
    .split("\n")
    .map((line) => {
      const drawingUrl = drawingUrlOfLine(line);
      return drawingUrl ? `${line}\n\n${drawingTextHtml(drawingUrl)}` : line;
    })
    .join("\n");
}

interface MarkdownNode {
  type: string;
  url?: string;
  children?: readonly MarkdownNode[];
}

interface InsertingContext {
  insertAfter(node: MarkdownNode, newNode: { type: "html"; value: string }): void;
}

function lonelyDrawingUrl(paragraph: MarkdownNode): string | undefined {
  const [only, ...rest] = paragraph.children ?? [];
  if (rest.length > 0 || only?.type !== "image") return undefined;
  return only.url?.match(/^\/drawings\/.+\.drawio\.svg$/) ? only.url : undefined;
}

export const drawingTextPlugin = {
  name: "drawing-text",
  paragraph(node: MarkdownNode, context: InsertingContext) {
    const drawingUrl = lonelyDrawingUrl(node);
    if (drawingUrl) context.insertAfter(node, { type: "html", value: drawingTextHtml(drawingUrl) });
  },
};
