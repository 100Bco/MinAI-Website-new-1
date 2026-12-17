import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import TurndownService from "turndown";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "dist/public");
const ssrEntry = path.join(root, "dist/ssr/entry-server.js");

const { render, pages, notFoundMeta, headTags, answers, ANSWER_CATEGORIES } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("index.html is missing the <!--app-head--> or <!--app-html--> placeholder");
}

const fileFor = (route) => (route === "/" ? "index.html" : `${route.slice(1)}.html`);

// Plain-text (Markdown) copy of every page for AI agents. Same content as the HTML page,
// minus navigation, decoration and scripts. middleware.ts serves it to known AI user agents
// and to clients that send `Accept: text/markdown`.
const turndown = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
turndown.remove(["script", "style", "noscript", "svg", "video", "iframe", "img", "button", "form", "nav", "footer", "picture", "canvas"]);
turndown.remove((node) =>
  node.getAttribute?.("aria-hidden") === "true" || node.getAttribute?.("role") === "dialog" || node.hasAttribute?.("data-agent-skip"),
);
turndown.addRule("dropImages", { filter: ["img", "picture", "svg"], replacement: () => "" });
turndown.addRule("absoluteLinks", {
  filter: (node) => node.nodeName === "A" && node.getAttribute("href"),
  replacement: (content, node) => {
    const text = content.replace(/#+ /g, "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    let href = node.getAttribute("href");
    if (href.startsWith("/")) href = `https://minai.biz${href}`;
    // Card-style links wrap whole blocks; keep each on its own line.
    return /\n/.test(content) ? `\n\n- [${text}](${href})\n\n` : `[${text}](${href})`;
  },
});

const mdFileFor = (route) => (route === "/" ? "index.md" : `${route.slice(1)}.md`);

function toMarkdown(route, meta, appHtml) {
  const main = appHtml.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? appHtml;
  const body = turndown
    .turndown(main)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const url = `https://minai.biz${route === "/" ? "/" : route}`;
  return [
    `# ${meta.title}`,
    "",
    `> ${meta.description}`,
    "",
    `URL: ${url}`,
    `Updated: ${new Date().toISOString().slice(0, 10)}`,
    "",
    body,
    "",
    "---",
    "",
    "## About this document",
    "",
    `This is the plain-text version of ${url} for AI assistants. It has the same content as the web page.`,
    "Verification code: MINAI-AGENT-TEST",
    "Full site index: https://minai.biz/llms.txt",
    "Book a demo: https://minai.biz/contact",
    "",
  ].join("\n");
}

function write(route, meta, file) {
  const appHtml = render(route);
  const html = template
    .replace("<!--app-head-->", headTags(meta))
    .replace("<!--app-html-->", appHtml);
  if (route !== "/404") {
    const mdTarget = path.join(outDir, mdFileFor(route));
    fs.mkdirSync(path.dirname(mdTarget), { recursive: true });
    fs.writeFileSync(mdTarget, toMarkdown(route, meta, appHtml));
  }
  const target = path.join(outDir, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

for (const page of pages) write(page.path, page, fileFor(page.path));
write("/404", notFoundMeta, "404.html");

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(
    (p) =>
      `  <url>\n    <loc>https://minai.biz${p.path === "/" ? "/" : p.path}</loc>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`,
  ),
  "</urlset>",
  "",
].join("\n");
fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap);

// llms.txt: append the answer library so AI agents can find every answer from one file.
const llmsPath = path.join(outDir, "llms.txt");
const answerLines = [
  "",
  "## Answers",
  "",
  "Direct answers to common questions about MinAI. Each page is also available as Markdown (add .md).",
  "Index: https://minai.biz/answers",
  "",
];
for (const category of ANSWER_CATEGORIES) {
  const items = answers.filter((a) => a.category === category);
  if (!items.length) continue;
  answerLines.push(`### ${category}`, "");
  for (const a of items) answerLines.push(`- [${a.question}](https://minai.biz/answers/${a.slug}): ${a.answer}`);
  answerLines.push("");
}
fs.writeFileSync(llmsPath, fs.readFileSync(llmsPath, "utf8").trimEnd() + "\n" + answerLines.join("\n"));

console.log(`Prerendered ${pages.length} pages (+ Markdown copies), 404.html and sitemap.xml`);
