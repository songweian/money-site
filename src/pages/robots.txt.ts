import type { APIRoute } from 'astro';
import { site } from '../../site.config.mjs';

export const GET: APIRoute = () => {
  const sitemap = new URL('/sitemap-index.xml', site.url).toString();
  const llms = new URL('/llms.txt', site.url).toString();
  const body = `User-agent: *
Allow: /
Disallow: /search/

# 允许主流搜索与 AI 抓取（用于答案引擎引用）
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bytespider
Allow: /

User-agent: Baiduspider
Allow: /

Sitemap: ${sitemap}
# AI / LLM 站点说明
# ${llms}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
