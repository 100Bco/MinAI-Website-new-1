import { next, rewrite } from "@vercel/functions";

/**
 * AI agents get the plain-text (Markdown) copy of the page they asked for; everyone else,
 * Googlebot included, gets the normal site. Both copies carry the same content: the Markdown
 * file is generated from the same render at build time (script/prerender.mjs), so this is a
 * lighter format, not different content.
 */
const AI_AGENTS: [RegExp, string][] = [
  // Live fetch for a user's question
  [/ChatGPT-User/i, "ChatGPT-User"],
  [/Claude-User/i, "Claude-User"],
  [/Perplexity-User/i, "Perplexity-User"],
  [/MistralAI-User/i, "MistralAI-User"],
  // AI search indexing
  [/OAI-SearchBot/i, "OAI-SearchBot"],
  [/Claude-SearchBot/i, "Claude-SearchBot"],
  [/PerplexityBot/i, "PerplexityBot"],
  [/DuckAssistBot/i, "DuckAssistBot"],
  // Training crawlers
  [/GPTBot/i, "GPTBot"],
  [/ClaudeBot|anthropic-ai/i, "ClaudeBot"],
  [/CCBot/i, "CCBot"],
  [/Bytespider/i, "Bytespider"],
  [/Meta-External(Agent|Fetcher)/i, "Meta-ExternalAgent"],
  [/Amazonbot/i, "Amazonbot"],
  [/cohere-ai/i, "cohere-ai"],
  [/Grok|xAI/i, "Grok"],
];

/**
 * TEMPORARY TEST (started 2026-12-18): AI assistants fetching a page live for a user's
 * question get a decoy page (public/agent-test.md) instead of the real Markdown copy, so we
 * can tell from their answer which version they read. Crawlers that build search indexes or
 * training data (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, ...) still get the real copy,
 * so the decoy is not stored long-term. Humans and Googlebot are unaffected.
 * Set to false to end the test.
 */
const DECOY_TEST = false;
const LIVE_FETCH_AGENTS = new Set(["ChatGPT-User", "Claude-User", "Perplexity-User", "MistralAI-User"]);

export const config = {
  // Page routes only: skip API, static assets and any path with a file extension.
  matcher: ["/", "/((?!api/|assets/|media/|og/|.*\\.).*)"],
};

export default function middleware(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  const wantsMarkdown = /text\/markdown/i.test(request.headers.get("accept") ?? "");
  const agent = AI_AGENTS.find(([re]) => re.test(ua))?.[1];

  if (!agent && !wantsMarkdown) {
    return next({ headers: { Vary: "User-Agent, Accept" } });
  }

  const url = new URL(request.url);
  const route = url.pathname.replace(/\/+$/, "") || "/";
  const decoy = DECOY_TEST && !!agent && LIVE_FETCH_AGENTS.has(agent);
  url.pathname = decoy ? "/agent-test.md" : route === "/" ? "/index.md" : `${route}.md`;

  // Shows up in Vercel runtime logs: which agent read which page.
  console.log(JSON.stringify({ event: "agent_visit", agent: agent ?? "accept:text/markdown", path: route, decoy }));

  return rewrite(url, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "User-Agent, Accept",
      Link: `<https://minai.biz${route === "/" ? "/" : route}>; rel="canonical"`,
      "X-Served-To": "ai-agent",
    },
  });
}
